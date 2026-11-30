import test from "node:test";
import assert from "node:assert/strict";
import {createOfficeHandler} from "../office-handler.mjs";
const owner={email:"amitmagician6@gmail.com",email_verified:true,firebase:{sign_in_provider:"google.com"}};
function setup(claims=owner){
 let loaded=0,saved=0;
 const office={agents:[{id:"manager",lead:true,tools:false,providerId:"demo"}],providers:[{id:"demo",kind:"demo",apiKey:"secret-should-never-leak"}]};
 const handle=createOfficeHandler({verifyToken:async t=>{if(t==="invalid")throw Error();return claims;},load:async()=>{loaded++;return structuredClone(office);},save:async()=>saved++,loadHistory:async()=>({events:[],agents:{}}),publicOffice:o=>({...o,providers:o.providers.map(({apiKey,...p})=>({...p,hasKey:!!apiKey}))})});
 async function request({token="valid",method="GET",route="/api/office",body,origin="https://amitgic.co.il"}={}){
  const response={code:200,headers:{},set(k,v){this.headers[k]=v;},status(n){this.code=n;return this;},json(data){this.data=data;return this;}};
  await handle({headers:{...(token?{authorization:"Bearer "+token}:{}),origin},method,query:{route},body},response);return response;
 }
 return {request,get loaded(){return loaded},get saved(){return saved}};
}
test("anonymous cannot read private office and storage is untouched",async()=>{const x=setup(),r=await x.request({token:""});assert.equal(r.code,401);assert.equal(x.loaded,0);});
test("forged or expired token is rejected before reading data",async()=>{const x=setup(),r=await x.request({token:"invalid"});assert.equal(r.code,401);assert.equal(x.loaded,0);});
test("other verified Google account cannot read office",async()=>{const x=setup({...owner,email:"customer@example.com"}),r=await x.request();assert.equal(r.code,403);assert.equal(x.loaded,0);});
test("unverified owner email is rejected",async()=>{const x=setup({...owner,email_verified:false});assert.equal((await x.request()).code,403);assert.equal(x.loaded,0);});
test("non Google authentication cannot enter",async()=>{const x=setup({...owner,firebase:{sign_in_provider:"password"}});assert.equal((await x.request()).code,403);});
test("owner reads sanitized data with no caching",async()=>{const x=setup(),r=await x.request();assert.equal(r.code,200);assert.equal(r.data.providers[0].apiKey,undefined);assert.equal(r.headers["Cache-Control"],"no-store, private");});
test("cross origin requests are denied even with owner token",async()=>{const x=setup();assert.equal((await x.request({origin:"https://attacker.example"})).code,403);assert.equal(x.loaded,0);});
test("anonymous cannot mutate providers or messages",async()=>{for(const route of ["/api/providers","/api/message"]){const x=setup();assert.equal((await x.request({token:"",method:"POST",route,body:{apiKey:"x"}})).code,401);assert.equal(x.saved,0);}});
test("remote computer tools cannot be enabled",async()=>{const x=setup();assert.equal((await x.request({method:"PUT",route:"/api/agents/manager",body:{tools:true}})).code,400);assert.equal(x.saved,0);});
test("provider URL cannot target internal services",async()=>{const x=setup();assert.equal((await x.request({method:"POST",route:"/api/providers",body:{kind:"openai",baseUrl:"http://169.254.169.254/"}})).code,400);assert.equal(x.saved,0);});
test("unconnected AI is reported as unconnected",async()=>{const x=setup();assert.equal((await x.request({method:"POST",route:"/api/message",body:{text:"hello"}})).code,409);});
