import { auth,db,storage } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { collection,deleteDoc,doc,getDocFromServer,onSnapshot,serverTimestamp,setDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
import { deleteObject,getDownloadURL,listAll,ref } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-storage.js";

const ADMIN="amitmagician6@gmail.com",$=selector=>document.querySelector(selector),safe=value=>String(value||"").trim();
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value.toUpperCase())))).map(x=>x.toString(16).padStart(2,"0")).join("");
const token=()=>btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
const lab=$("#lab"),locked=$("#lab-locked"),linkButton=$("#create-request-link"),linkResult=$("#request-link-result"),list=$("#request-list");
const date=value=>value?.toDate?new Intl.DateTimeFormat("he-IL",{dateStyle:"medium",timeStyle:"short"}).format(value.toDate()):"";
const escape=value=>safe(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));

const requestStatus=$("#request-action-status");
const deletingRequests=new Set();
let requests=[], renderVersion=0, stopListening;

const render=async()=>{
  const version=++renderVersion;
  if(!requests.length){list.innerHTML='<p class="empty">אין בקשות להצגה.</p>';return}
  const cards=await Promise.all(requests.map(async item=>{
    const children=Array.isArray(item.children)?item.children:[],images=Array.isArray(item.images)?item.images:[];
    const thumbs=await Promise.all(images.slice(0,4).map(async image=>{try{const url=await getDownloadURL(ref(storage,image.path));return /^image\/(heic|heif)$/.test(image.contentType||"")?`<a class="heic-file" href="${url}" target="_blank" rel="noopener">פתיחת תמונת iPhone</a>`:`<img src="${url}" alt="תמונה שנשלחה בבקשה">`}catch{return ""}}));
    const originals=await Promise.all(images.map(async(image,index)=>{if(!image.originalPath)return "";try{return `<a class="draft-action original-download" href="${await getDownloadURL(ref(storage,image.originalPath))}" target="_blank" rel="noopener">הורדת מקור ${index+1}</a>`}catch{return ""}}));
    const names=children.map(child=>child.name).filter(Boolean).join(" ו ")||"ללא שם";
    const house=item.houseNumber==="ללא מספר"?"":item.houseNumber,street=item.street&&item.street!==item.venueName?item.street:"",address=[item.venueName,street,house,item.city].filter(Boolean).join(", ");
    const isPublished=item.status==="published",isSimple=item.type==="simple"||Boolean(item.freeText);
    const action=isPublished
      ? '<span class="request-complete">הזמנה נוצרה</span>'
      : isSimple
        ? '<span class="request-complete">בקשה חופשית — רובי מכין מהטקסט</span>'
        : `<a class="draft-action" href="digital-invitation.html?request=${encodeURIComponent(item.id)}">יצירת טיוטת הזמנה</a>`;
    const deleteButton=`<button type="button" class="secondary" data-delete-request="${escape(item.id)}" ${deletingRequests.has(item.id)?"disabled":""}>מחיקת בקשה</button>`;
    const media=`${thumbs.some(Boolean)?`<div class="request-images">${thumbs.join("")}</div>`:""}${originals.some(Boolean)?`<div class="request-actions">${originals.join(" ")}</div>`:""}`;
    if(isSimple){
      return `<article class="request-item"><div><strong>בקשה חופשית</strong><small><b>מספר חוגגים:</b> ${Math.min(5,Math.max(1,Number(item.celebrantCount)||1))}</small>${item.contactName||item.contactPhone?`<small><b>איש קשר:</b> ${escape(item.contactName)}${item.contactPhone?`, <a href="tel:${escape(String(item.contactPhone).startsWith("0")?"+972"+String(item.contactPhone).slice(1):item.contactPhone)}">${escape(item.contactPhone)}</a>`:""}</small>`:""}<p class="free-text" style="white-space:pre-wrap;line-height:1.65">${escape(item.freeText)}</p>${media}<div class="request-actions request-workflow">${action}${deleteButton}</div></div><small>${date(item.createdAt)||"חדש"}<br>${images.length} תמונות</small></article>`;
    }
    return `<article class="request-item"><div><strong>${escape(names)}</strong><p>${escape(item.eventDate)} · ${escape(item.eventTime)} · ${escape(item.style||"ללא סגנון")}</p><small><b>כתובת:</b> ${escape(address)}${item.venueType?` — ${escape(item.venueType)}`:""}${item.venueDetails?`, ${escape(item.venueDetails)}`:""}</small>${item.notes?`<small><b>הערות:</b> ${escape(item.notes)}</small>`:""}<small><b>איש קשר:</b> ${escape(item.contactName)} · ${escape(item.contactPhone)}</small>${media}<div class="request-actions request-workflow">${action}${deleteButton}</div></div><small>${date(item.createdAt)||"חדש"}<br>${images.length} תמונות</small></article>`;
  }));
  if(version===renderVersion)list.innerHTML=cards.join("");
};
const listen=()=>onSnapshot(collection(db,"invitationRequests"),snapshot=>{
  requests=snapshot.docs.map(entry=>({...entry.data(),id:entry.id})).sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0));
  render();
},error=>{console.error(error);++renderVersion;list.innerHTML='<p class="empty">לא הצלחנו לטעון את הבקשות.</p>'});

list.addEventListener("click",async event=>{
  const button=event.target.closest("[data-delete-request]");
  const item=requests.find(request=>request.id===button?.dataset.deleteRequest);
  if(!item||deletingRequests.size||!/^[A-Za-z0-9]{20}$/.test(item.id))return;
  if(!confirm("למחוק לצמיתות את הבקשה ואת התמונות שהועלו אליה? אם פורסמה ממנה הזמנה, ההזמנה ואישורי ההגעה יישארו פעילים."))return;
  deletingRequests.add(item.id);
  button.disabled=true;
  requestStatus.textContent="מוחק את הבקשה ואת התמונות שלה…";
  try{
    const requestRef=doc(db,"invitationRequests",item.id);
    const current=await getDocFromServer(requestRef);
    if(!current.exists())throw new Error("Request no longer exists");
    const {items}=await listAll(ref(storage,`invitation-request-media/${item.id}`));
    const results=await Promise.allSettled(items.map(async file=>{
      try{await deleteObject(file)}catch(error){if(error.code!=="storage/object-not-found")throw error}
    }));
    const failed=results.find(result=>result.status==="rejected");
    if(failed)throw failed.reason;
    await deleteDoc(requestRef);
    requestStatus.textContent="הבקשה והתמונות שלה נמחקו.";
  }catch(error){
    console.error(error);
    requestStatus.textContent="המחיקה לא הושלמה. אפשר לנסות שוב.";
  }finally{
    deletingRequests.delete(item.id);
    button.disabled=false;
    render();
  }
});

linkButton.addEventListener("click",async()=>{
  linkButton.disabled=true;linkButton.textContent="מכין קישור…";
  try{const raw=token(),id=await hash(raw),expiresAt=new Date();expiresAt.setDate(expiresAt.getDate()+30);await setDoc(doc(db,"invitationRequestAccess",id),{active:true,used:false,expiresAt,createdAt:serverTimestamp()});const url=`${location.origin}/invitation-request.html?access=${encodeURIComponent(raw)}`;linkResult.hidden=false;linkResult.innerHTML=`<strong>הקישור האישי מוכן</strong><p>הקישור תקף ל־30 ימים ומתבטל אחרי שליחה מוצלחת אחת.</p><input readonly value="${escape(url)}" aria-label="קישור אישי למילוי פרטי הזמנה"><div class="request-link-actions"><button class="primary" type="button">העתקת הקישור</button><a class="secondary" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`היי, כדי להכין את ההזמנה הדיגיטלית, כתבו את הפרטים והעלו תמונה בקישור הזה:\n${url}`)}">שליחה ב־WhatsApp</a></div>`;linkResult.querySelector("button").onclick=async()=>{await navigator.clipboard.writeText(url);linkResult.querySelector("button").textContent="הקישור הועתק ✓"};}catch(error){console.error(error);alert("לא הצלחנו להכין קישור אישי.")}finally{linkButton.disabled=false;linkButton.textContent="יצירת קישור ללקוחה"}
});
$("#refresh-requests").addEventListener("click",()=>location.reload());
onAuthStateChanged(auth,user=>{const allowed=user?.email?.toLowerCase()===ADMIN;stopListening?.();++renderVersion;requests=[];locked.hidden=allowed;lab.hidden=!allowed;if(allowed){list.innerHTML='<p class="empty">טוען בקשות…</p>';stopListening=listen()}else{list.replaceChildren();locked.innerHTML="<h1>גישה למנהל בלבד</h1><p>יש לפתוח את העמוד דרך מערכת הניהול לאחר התחברות.</p>"}});
