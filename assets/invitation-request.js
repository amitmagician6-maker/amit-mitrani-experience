const $=selector=>document.querySelector(selector);
const params=new URLSearchParams(location.search),access=params.get("access")||"",form=$("#request-form"),status=$("#request-status"),freeText=$("#free-text"),photoInput=$("#photos"),photoName=$("#photo-name"),photoThumbs=$("#photo-thumbs"),submit=form.querySelector('button[type="submit"]'),photoHint=$("#photo-hint"),photoLabel=$("#photo-picker-label"),contactName=$("#contact-name"),contactPhone=$("#contact-phone");
const MAX_ORIGINAL_FILE_BYTES=10*1024*1024,MAX_ORIGINAL_TOTAL_BYTES=18*1024*1024,MAX_PHOTOS=8;
const clean=value=>String(value||"").trim();
const ACCESS_OK=/^[A-Za-z0-9_-]{40,100}$/.test(access);
const normalizePhone=value=>{let digits=String(value||"").replace(/[^\d+]/g,"");if(digits.startsWith("+972"))digits="0"+digits.slice(4);else if(digits.startsWith("972")&&digits.length===12)digits="0"+digits.slice(3);digits=digits.replace(/\D/g,"");return /^05\d{8}$/.test(digits)?digits:""};
const celebrantCount=()=>Math.min(5,Math.max(1,Number(form.querySelector('input[name="celebrantCount"]:checked')?.value)||1));
const updatePhotoWording=()=>{
  const multi=celebrantCount()>1;
  photoHint.textContent=multi?"צרפו תמונה משותפת של כולם יחד, או תמונות נפרדות של כל חוגג/ת, ואנחנו נערוך אותן להזמנה אחת":"צרפו תמונה של החוגג/ת";
  photoLabel.textContent=multi?"צירוף תמונות של החוגגים":"צירוף תמונה של החוגג/ת";
  if(!(photoInput.files||[]).length)photoName.textContent=multi?"לא נבחרו תמונות של החוגגים":"לא נבחרה תמונה של החוגג/ת";
};
form.querySelectorAll('input[name="celebrantCount"]').forEach(input=>input.addEventListener("change",updatePhotoWording));
if(!ACCESS_OK){$("#access-warning").hidden=false;$("#chat").hidden=true}
const extensionType=file=>{const type=String(file.type||"").toLowerCase();if(["image/jpeg","image/png","image/webp","image/heic","image/heif"].includes(type))return type;return /\.(heic|heif)$/i.test(file.name)?"image/heic":""};
const photoError=files=>{
  if(files.length>MAX_PHOTOS)return `אפשר לצרף עד ${MAX_PHOTOS} תמונות.`;
  if(files.some(file=>!extensionType(file)))return "אפשר לצרף תמונה מסוג JPG, PNG, WEBP או תמונת iPhone. בחרו תמונה אחרת.";
  if(files.some(file=>file.size>MAX_ORIGINAL_FILE_BYTES))return "אחת התמונות גדולה מ־10MB. בחרו תמונה קטנה יותר.";
  if(files.reduce((sum,file)=>sum+file.size,0)>MAX_ORIGINAL_TOTAL_BYTES)return "סך התמונות גדול מ־18MB. בחרו תמונות קטנות יותר או פחות תמונות.";
  return "";
};
let thumbUrls=[];
const showPhotos=()=>{
  const files=[...(photoInput.files||[])],error=photoError(files);
  thumbUrls.forEach(url=>URL.revokeObjectURL(url));thumbUrls=[];photoThumbs.innerHTML="";
  photoName.classList.toggle("file-error",Boolean(error));
  if(error){photoName.textContent=error;return}
  photoName.textContent=!files.length?(celebrantCount()>1?"לא נבחרו תמונות של החוגגים":"לא נבחרה תמונה של החוגג/ת"):files.length===1?`נבחרה תמונה: ${files[0].name}`:`נבחרו ${files.length} תמונות`;
  files.forEach(file=>{
    if(/^image\/(heic|heif)$/.test(extensionType(file)))return;
    const url=URL.createObjectURL(file);thumbUrls.push(url);
    const img=document.createElement("img");img.src=url;img.alt="התמונה שנבחרה";photoThumbs.appendChild(img);
  });
};
photoInput.addEventListener("change",showPhotos);
const toBase64=file=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result||"").split(",")[1]||"");reader.onerror=reader.onabort=reject;reader.readAsDataURL(file)});
const imageToPayload=async file=>{const originalType=extensionType(file),isHeic=/^image\/(heic|heif)$/.test(originalType);if(!originalType)throw new Error("אפשר לצרף תמונה מסוג JPG, PNG, WEBP או תמונת iPhone.");if(file.size>MAX_ORIGINAL_FILE_BYTES)throw new Error("אחת התמונות גדולה מ־10MB. בחרו תמונה קטנה יותר.");const originalData=await toBase64(file);try{const source=await createImageBitmap(file),scale=Math.min(1,1400/Math.max(source.width,source.height)),canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(source.width*scale));canvas.height=Math.max(1,Math.round(source.height*scale));canvas.getContext("2d").drawImage(source,0,0,canvas.width,canvas.height);let data="",quality=.84;for(let i=0;i<5;i+=1){data=canvas.toDataURL("image/jpeg",quality).split(",")[1];if(data.length<=360000)break;quality-=.12}if(data.length>420000)throw new Error("אחת התמונות גדולה מדי. נסו תמונה אחרת.");return{name:file.name.slice(0,100),contentType:"image/jpeg",data,childIndex:null,original:{name:file.name.slice(0,100),contentType:originalType,data:originalData}}}catch(error){if(!isHeic)throw new Error("לא הצלחנו לפתוח את התמונה. נסו תמונה אחרת.");if(file.size>3*1024*1024)throw new Error("תמונת ה‑iPhone גדולה מדי. בחרו תמונה אחרת או גרסה קטנה יותר.");return{name:file.name.slice(0,100),contentType:originalType,data:originalData,childIndex:null,original:{name:file.name.slice(0,100),contentType:originalType,data:originalData}}}};
const whatsappDetailsUrl=(text,name,phone)=>`https://wa.me/972523416151?text=${encodeURIComponent(`היי עמית, מילאנו את הפרטים להזמנה הדיגיטלית 🎉\nמספר חוגגים: ${celebrantCount()}\n${text}\nאיש קשר: ${name}\nטלפון: ${phone}\nמצרפים כאן את התמונות 👇`)}`;
const whatsappConfirmUrl=name=>`https://wa.me/972523416151?text=${encodeURIComponent(`היי עמית, מילאנו את הפרטים להזמנה הדיגיטלית 🎉\nאיש קשר: ${name}`)}`;
const showSuccess=(mode,text,name,phone)=>{
  const title=$("#done-title"),lead=$("#done-lead"),next=$("#done-next"),button=$("#done-whatsapp"),check=document.querySelector(".done-check");
  if(mode==="expired"){
    title.textContent="הקישור האישי פג תוקף";
    lead.textContent="אבל הפרטים שלכם לא אבדו.";
    next.textContent="לחצו לשליחת הודעת וואטסאפ לעמית עם כל הפרטים שמילאתם, וצרפו שם את התמונות, וההזמנה תיכנס להכנה.";
    button.textContent="שליחת הפרטים לעמית בוואטסאפ";
    button.href=whatsappDetailsUrl(text,name,phone);
    if(check)check.textContent="!";
  }else if(mode==="direct"){
    title.textContent="הפרטים נשלחו! 🎉";
    lead.textContent="ההזמנה הדיגיטלית שלכם כבר בהכנה.";
    next.textContent="אפשר לשלוח לעמית אישור קצר בוואטסאפ:";
    button.textContent="אישור לעמית בוואטסאפ";
    button.href=whatsappConfirmUrl(name);
    if(check)check.textContent="✓";
  }else{
    title.textContent="השליחה מכאן לא עברה";
    lead.textContent="אבל הפרטים שלכם לא אבדו.";
    next.textContent="לחצו לשליחת הודעת וואטסאפ לעמית עם כל הפרטים שמילאתם, וצרפו שם את התמונות, וההזמנה תיכנס להכנה.";
    button.textContent="שליחת הפרטים לעמית בוואטסאפ";
    button.href=whatsappDetailsUrl(text,name,phone);
    if(check)check.textContent="!";
  }
  button.classList.remove("whatsapp-button-secondary");
  $("#request-card").hidden=true;
  $("#request-done").hidden=false;
  window.scrollTo({top:0,behavior:"smooth"});
};
form.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!ACCESS_OK){$("#access-warning").hidden=false;$("#chat").hidden=true;return}
  const text=clean(freeText.value).slice(0,2000),name=clean(contactName.value).slice(0,40),phone=normalizePhone(contactPhone.value),files=[...(photoInput.files||[])];
  if(!text){status.textContent="כתבו בבקשה את הפרטים לפני השליחה.";freeText.focus();return}
  if(!name){status.textContent="מלאו בבקשה את השם הפרטי שלכם, שיופיע בהזמנה כאיש קשר.";contactName.focus();return}
  if(!phone){status.textContent="מלאו בבקשה טלפון נייד תקין, לדוגמה 050-1234567.";contactPhone.focus();return}
  if(!files.length){status.textContent=celebrantCount()>1?"צרפו בבקשה תמונה משותפת של החוגגים, או תמונות נפרדות של כל חוגג/ת.":"צרפו בבקשה תמונה של החוגג/ת.";return}
  const error=photoError(files);
  if(error){status.textContent=error;return}
  submit.disabled=true;status.textContent="שולחים לעמית…";
  try{
    const images=await Promise.all(files.map(imageToPayload));
    let response;
    try{
      response=await fetch("https://me-west1-amit-mitrani-crm.cloudfunctions.net/submitSimpleInvitationRequest",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({access,celebrantCount:celebrantCount(),contactName:name,contactPhone:phone,freeText:text,images})});
    }catch(networkError){
      status.textContent="";
      showSuccess("whatsapp",text,name,phone);
      return;
    }
    if(response.ok){status.textContent="";showSuccess("direct",text,name,phone);return}
    const serverMessage=(await response.json().catch(()=>({}))).message||"";
    if(response.status===404||response.status===405||response.status>=500){
      status.textContent="";
      showSuccess("whatsapp",text,name,phone);
      return;
    }
    if(response.status===403||/קישור/.test(serverMessage)){
      status.textContent="";
      showSuccess("expired",text,name,phone);
      return;
    }
    status.textContent=serverMessage||"לא הצלחנו לשלוח. נסו שוב.";
  }catch(error){
    console.error(error);
    status.textContent=error.message||"לא הצלחנו לשלוח. נסו שוב.";
  }finally{submit.disabled=false}
});
