import { randomUUID } from "node:crypto";
const OWNER="amitmagician6@gmail.com";
const ORIGINS=new Set(["https://amitgic.co.il","https://www.amitgic.co.il"]);
const PROVIDER_URLS=new Set(["https://api.openai.com/v1","https://openrouter.ai/api/v1","https://api.anthropic.com"]);
const fail=(status,message)=>Object.assign(new Error(message),{status});
const cleanText=(x,max=10000)=>typeof x==="string"?x.trim().slice(0,max):"";
function providerPatch(body,previous={}){
 const kind=body.kind??previous.kind;
 if(!["demo","openai","anthropic"].includes(kind))throw fail(400,"סוג מנוע לא נתמך");
 const baseUrl=cleanText(body.baseUrl??previous.baseUrl??(kind==="anthropic"?"https://api.anthropic.com":"https://api.openai.com/v1"),200).replace(/\/+$/,"");
 if(kind!=="demo" && !PROVIDER_URLS.has(baseUrl))throw fail(400,"בחרו כתובת רשמית של OpenAI, Anthropic או OpenRouter");
 return {...previous,kind,name:cleanText(body.name??previous.name,100),baseUrl,...(body.apiKey?{apiKey:cleanText(body.apiKey,1024)}:{})};
}
function sanitizedOffice(office,publicOffice){
 const result=publicOffice(office);
 result.settings={workspace:"",autoApprove:false,imageProviderId:"",imageModel:""};
 result.agents=result.agents.map(a=>({...a,tools:false}));
 return result;
}
function compactEvents(events){
 const out=[];
 for(const event of events){
  if(event.type==="delta"){
   const prior=out.findLast(e=>e.type==="delta"&&e.runId===event.runId&&e.agentId===event.agentId);
   if(prior)prior.text+=event.text;else out.push({...event});
  }else out.push(event);
 }
 return out;
}
export function createOfficeHandler(deps){
 return async function(request,response){
  response.set("Cache-Control","no-store, private");
  response.set("X-Robots-Tag","noindex, nofollow, noarchive");
  response.set("Vary","Origin, Authorization");
  try{
   const origin=request.headers.origin;
   if(origin&&!ORIGINS.has(origin))throw fail(403,"המקור אינו מורשה");
   const bearer=String(request.headers.authorization||"").match(/^Bearer (.+)$/i);
   if(!bearer)throw fail(401,"נדרשת התחברות");
   let user;
   try{user=await deps.verifyToken(bearer[1]);}catch{throw fail(401,"ההתחברות פגה או אינה תקינה");}
   if(user.email?.toLowerCase()!==OWNER||user.email_verified!==true||user.firebase?.sign_in_provider!=="google.com")throw fail(403,"אין הרשאה לחשבון הזה");
   const route=String(request.query.route||"");
   if(!/^\/api\/[a-z/0-9-]+$/i.test(route))throw fail(404,"הפעולה לא נמצאה");
   if(Buffer.byteLength(JSON.stringify(request.body??{}))>100000)throw fail(413,"הבקשה גדולה מדי");
   const office=await deps.load();
   if(!office)throw fail(503,"המשרד עדיין בהכנה");
   for(const a of office.agents)a.tools=false;
   const body=request.body&&typeof request.body==="object"&&!Array.isArray(request.body)?request.body:{};
   const method=request.method;
   const parts=route.split("/").filter(Boolean).slice(1);
   const [resource,id,sub]=parts;
   const stateEvent=()=>({type:"office",office:sanitizedOffice(office,deps.publicOffice)});
   if(method==="GET"&&resource==="office"&&parts.length===1)return response.json(stateEvent().office);
   if(method==="GET"&&resource==="history"&&parts.length===1){const h=await deps.loadHistory();return response.json({events:h.events||[]});}
   if(method==="POST"&&resource==="message"&&parts.length===1){
    const text=cleanText(body.text,6000);
    if(!text||String(body.text).length>6000)throw fail(400,"כתבו בקשה עד 6,000 תווים");
    const target=body.target==null?null:cleanText(body.target,100);
    if(target&&!office.agents.some(a=>a.id===target))throw fail(400,"העובד לא נמצא");
    const chosen=office.agents.find(a=>a.id===target)||office.agents.find(a=>a.lead)||office.agents[0];
    const provider=office.providers.find(p=>p.id===chosen?.providerId);
    if(!provider||provider.kind==="demo"||!provider.apiKey)throw fail(409,"המשרד מאובטח ומוכן. כדי שהעובדים יבצעו משימות, יש לחבר מנוע AI בלשונית חיבור AI.");
    const h=await deps.loadHistory(),history=new deps.History();
    for(const a of office.agents)if(Array.isArray(h.agents?.[a.id]))history.push(a.id,...h.agents[a.id].slice(-12));
    const events=[];
    const runId=await deps.runMessage(office,text,target,e=>events.push(e),{history});
    const compact=compactEvents(events);
    const old=(h.events||[]);const ids=[...new Set([...old,...compact].filter(e=>e.runId).map(e=>e.runId))].slice(-12);
    let retained=[...old,...compact].filter(e=>ids.includes(e.runId));
    while(JSON.stringify(retained).length>250000&&retained.length){const first=retained[0].runId;retained=retained.filter(e=>e.runId!==first);}
    await deps.saveHistory({events:retained,agents:Object.fromEntries(office.agents.map(a=>[a.id,history.get(a.id).slice(-12)]))});
    return response.json({runId,events:compact});
   }
   if(resource==="agents"&&!sub){
    if(method==="POST"&&!id){
     if(office.agents.length>=12)throw fail(400,"אפשר עד 12 עובדים");
     const base=office.agents[0];const used=new Set(office.agents.map(a=>a.seat));let seat=0;while(used.has(seat))seat++;
     office.agents.push({...base,id:randomUUID(),name:cleanText(body.name||"עובד חדש",60),role:cleanText(body.role||"תפקיד חדש",120),prompt:cleanText(body.prompt,18000),lead:false,tools:false,seat,appearance:{...base.appearance}});
    }else if(method==="PUT"&&id){
     const a=office.agents.find(a=>a.id===id);if(!a)throw fail(404,"העובד לא נמצא");
     for(const k of ["name","role","prompt","model","providerId"])if(typeof body[k]==="string")a[k]=cleanText(body[k],k==="prompt"?18000:120);
     if(!office.providers.some(p=>p.id===a.providerId))throw fail(400,"המנוע לא נמצא");
     if(body.tools===true)throw fail(400,"כלי מחשב אינם זמינים בגרסה המקוונת");
     if(Number.isInteger(body.seat)&&body.seat>=0&&body.seat<20)a.seat=body.seat;
     if(body.appearance){for(const k of ["skin","hair","shirt","pants"])if(/^#[a-f0-9]{6}$/i.test(body.appearance[k]||""))a.appearance[k]=body.appearance[k];
      if(["short","long","bun","cap","bald","curly"].includes(body.appearance.hairStyle))a.appearance.hairStyle=body.appearance.hairStyle;
      if(["none","glasses","headphones"].includes(body.appearance.accessory))a.appearance.accessory=body.appearance.accessory;}
     if(body.lead){for(const other of office.agents)other.lead=other.id===id;}
    }else if(method==="DELETE"&&id){if(office.agents.length<=1)throw fail(400,"צריך לפחות עובד אחד");office.agents=office.agents.filter(a=>a.id!==id);if(!office.agents.some(a=>a.lead))office.agents[0].lead=true;}
    else throw fail(405,"הפעולה אינה נתמכת");
    await deps.save(office);return response.json({ok:true,events:[stateEvent()]});
   }
   if(resource==="providers"&&!sub){
    if(method==="POST"&&!id){if(office.providers.length>=8)throw fail(400,"יותר מדי מנועים");office.providers.push({...providerPatch(body),id:randomUUID()});}
    else if(method==="PUT"&&id){const i=office.providers.findIndex(p=>p.id===id);if(i<0)throw fail(404,"המנוע לא נמצא");office.providers[i]=providerPatch(body,office.providers[i]);}
    else if(method==="DELETE"&&id){if(office.agents.some(a=>a.providerId===id))throw fail(400,"המנוע משויך לעובד");office.providers=office.providers.filter(p=>p.id!==id);}
    else throw fail(405,"הפעולה אינה נתמכת");
    await deps.save(office);return response.json({ok:true,events:[stateEvent()]});
   }
   if(method==="PUT"&&resource==="layout"&&parts.length===1){
    const l=body;
    if(!Array.isArray(l.seats)||l.seats.length>24||l.background!=="/office/office/office-bg.png")throw fail(400,"פריסת משרד לא תקינה");
    if(l.width!==1672||l.height!==940||!l.seats.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.y>=0&&p.x<=1672&&p.y<=940))throw fail(400,"מיקום שולחן לא תקין");
    office.layout={...office.layout,seats:l.seats.map(p=>({x:p.x,y:p.y}))};await deps.save(office);return response.json({ok:true,events:[stateEvent()]});
   }
   if(resource==="settings")throw fail(400,"כלי מחשב ויצירת תמונות אינם מופעלים בגרסה הזו");
   throw fail(404,"הפעולה אינה זמינה בגרסה המקוונת");
  }catch(error){
   const status=error.status||500;
   if(status===500)console.error("officeApi failed",error.name);
   return response.status(status).json({error:status===500?"אירעה שגיאה בשרת. נסו שוב.":error.message});
  }
 };
}
