(()=>{
const videos=[
{id:'ssXUIojBz1o',poster:'assets/video-posters/adult-story-1-ssXUIojBz1o.webp',thumb:'assets/video-posters/adult-thumb-1-ssXUIojBz1o.webp',title:'עמית מיטרני במופע לקהל בוגר'},
{id:'wHy5r6ORg-8',poster:'assets/video-posters/adult-story-2-wHy5r6ORg-8.webp',thumb:'assets/video-posters/adult-thumb-2-wHy5r6ORg-8.webp',title:'קסמים ואמנות חושים באירוע חברה'},
{id:'kNBIzGt_Ur0',poster:'assets/video-posters/adult-story-3-kNBIzGt_Ur0.webp',thumb:'assets/video-posters/adult-thumb-3-kNBIzGt_Ur0.webp',title:'רגע בלתי נשכח במופע'},
{id:'H2FnxTajopo',poster:'assets/video-posters/adult-story-4-H2FnxTajopo.webp',thumb:'assets/video-posters/adult-thumb-4-H2FnxTajopo.webp',title:'טלפתיה ואמנות חושים מול קהל'},
{id:'IlPv23NVk1I',poster:'assets/video-posters/adult-story-5-IlPv23NVk1I.webp',thumb:'assets/video-posters/adult-thumb-5-IlPv23NVk1I.webp',title:'תגובות הקהל ברגעי הסיום'},
{id:'THbIq6-QgUk',poster:'assets/video-posters/adult-story-6-THbIq6-QgUk.webp',thumb:'assets/video-posters/adult-thumb-6-THbIq6-QgUk.webp',title:'האנרגיה שנשארת בחדר'},
{id:'-WdN4KHotTE',poster:'assets/video-posters/adult-story-7--WdN4KHotTE.webp',thumb:'assets/video-posters/adult-thumb-7--WdN4KHotTE.webp',title:'הרגע שבו הקהל נשאר בלי מילים'}];
const copy={companies:{eyebrow:'אירועים עסקיים בפעולה',title:'רגעים אמיתיים מאירועי חברות',intro:'טעימות קצרות מהמופע, מהמפגש עם העובדים ומהאנרגיה שנוצרת בחדר.'},adults:{eyebrow:'רגעים אמיתיים מהאירוע',title:'כשהמופע פוגש את הקהל',intro:'הצצה לקצב, להפתעה ולאנרגיה שנוצרת בין עמית לקהל לאורך הערב.'},mitzvah:{eyebrow:'חוויה לכל המשפחה',title:'כשהנוער והמבוגרים נשאבים לאותו רגע',intro:'מבחר קטעים שממחיש איך המופע מתחבר לקהל רב־גילאי בלי להרגיש ילדותי.'},brit:{eyebrow:'תוכן שמתאים לכל האורחים',title:'קסמים שמחברים בין הדורות',intro:'רגעים קצרים שמראים כיצד גם המבוגרים וגם המשפחה נכנסים יחד לחוויה.'}};
const contexts={'shows-for-companies.html':'companies','mentalist-adult-parties.html':'adults','magician-bar-bat-mitzvah.html':'mitzvah','magician-brit-brita.html':'brit'},pageContext=contexts[location.pathname.split('/').pop()];
if(!document.querySelector('[data-adult-video-stories]')){const legacy=document.querySelector('.experience');if(legacy){const oldSection=legacy.closest('section'),section=document.createElement('section'),shell=document.createElement('div'),mount=document.createElement('div');shell.className='shell';mount.dataset.adultVideoStories='';mount.dataset.context=pageContext||'adults';shell.appendChild(mount);section.appendChild(shell);if(pageContext==='adults')document.querySelector('.hero')?.after(section);else if(pageContext==='companies')document.querySelector('#answers')?.after(section);else oldSection.before(section);oldSection.hidden=true}}
if(pageContext==='companies')document.querySelectorAll('.more-media').forEach(element=>element.hidden=true);
document.querySelectorAll('[data-adult-video-stories]').forEach(root=>{const text=copy[root.dataset.context]||copy.adults;let active=0;root.className='adult-video-stories';root.innerHTML=`<div class="adult-video-stories__head"><div class="adult-video-stories__eyebrow">${text.eyebrow}</div><h2>${text.title}</h2><p class="adult-video-stories__intro">${text.intro}</p></div><div class="adult-video-stories__layout"><div class="adult-video-stories__meta"><div aria-live="polite"><div class="adult-video-stories__count"></div><h3 class="adult-video-stories__title"></h3></div><div class="adult-video-stories__actions"><button class="adult-video-stories__arrow" type="button" data-prev aria-label="הסרטון הקודם">→ הקודם</button><button class="adult-video-stories__arrow" type="button" data-next aria-label="הסרטון הבא">הבא ←</button></div><p style="margin:8px 0 0">← החליקו על הסרטון כדי לדפדף →</p></div><div class="adult-video-stories__player"></div></div>`;
const player=root.querySelector('.adult-video-stories__player'),count=root.querySelector('.adult-video-stories__count'),title=root.querySelector('.adult-video-stories__title');
function renderPoster(video){player.innerHTML=`<button class="adult-video-stories__play" type="button" aria-label="הפעלת הסרטון המלא: ${video.title}"><img src="${video.poster}" alt="" width="430" height="661"></button><a class="adult-video-stories__fallback" href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener">לצפייה בסרטון המלא ב-YouTube</a>`;player.querySelector('.adult-video-stories__play').addEventListener('click',event=>{const iframe=document.createElement('iframe');iframe.src=`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&autoplay=1`;iframe.title=video.title;iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';event.currentTarget.replaceWith(iframe);iframe.focus()},{once:true})}
function show(index){
  active=(index+videos.length)%videos.length;
  const video=videos[active];
  renderPoster(video);
  count.textContent=`סרטון ${active+1} מתוך ${videos.length}`;
  title.textContent=video.title;
}
let touchStart;
let suppressClickUntil=0;
player.style.touchAction='pan-y pinch-zoom';
player.addEventListener('touchstart',event=>{
  const touch=event.touches[0];
  touchStart=event.touches.length===1?{x:touch.clientX,y:touch.clientY}:null;
},{passive:true});
player.addEventListener('touchcancel',()=>{touchStart=null},{passive:true});
player.addEventListener('touchend',event=>{
  if(!touchStart)return;
  const touch=event.changedTouches[0];
  const x=touch.clientX-touchStart.x,y=touch.clientY-touchStart.y;
  touchStart=null;
  if(Math.abs(x)<45||Math.abs(x)<Math.abs(y)*1.5)return;
  suppressClickUntil=Date.now()+450;
  show(active+(x<0?1:-1));
},{passive:true});
player.addEventListener('click',event=>{
  if(event.detail!==0&&Date.now()<suppressClickUntil){event.preventDefault();event.stopImmediatePropagation()}
},true);
root.querySelector('[data-prev]').addEventListener('click',()=>show(active-1));
root.querySelector('[data-next]').addEventListener('click',()=>show(active+1));
show(0);
});
})();
