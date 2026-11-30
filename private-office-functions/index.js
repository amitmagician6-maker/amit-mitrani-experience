import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { onRequest } from "firebase-functions/v2/https";
import { createOfficeHandler } from "./office-handler.mjs";
import { runMessage, History, publicOffice } from "./office-runtime.mjs";
initializeApp();const db=getFirestore();const state=db.collection("privateOffice").doc("owner");const runs=db.collection("privateOffice").doc("runs");
const handle=createOfficeHandler({
 verifyToken:token=>getAuth().verifyIdToken(token,true),
 load:async()=>{const d=await state.get();return d.exists?JSON.parse(d.data().payload):null;},
 save:async office=>{await state.set({payload:JSON.stringify(office)});},
 loadHistory:async()=>{const d=await runs.get();return d.exists?JSON.parse(d.data().payload):{events:[],agents:{}};},
 saveHistory:async h=>{await runs.set({payload:JSON.stringify(h)});},
 runMessage,History,publicOffice
});
export const officeApi=onRequest({region:"me-west1",invoker:"public",cors:["https://amitgic.co.il","https://www.amitgic.co.il"],timeoutSeconds:120,memory:"256MiB",maxInstances:1,concurrency:1},handle);