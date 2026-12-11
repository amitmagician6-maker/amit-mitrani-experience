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
document.querySelectorAll('[data-adult-video-stories]').forEach(root=>{
  const text=copy[root.dataset.context]||copy.adults;
  root.className='adult-video-stories';
  root.innerHTML=`<div class="adult-video-stories__head"><div class="adult-video-stories__eyebrow">${text.eyebrow}</div><h2>${text.title}</h2><p class="adult-video-stories__intro">${text.intro}</p></div><div class="show-video-track"></div>`;
  const track=root.querySelector('.show-video-track');
  videos.forEach(video=>{
    const slide=document.createElement('article');
    slide.className='show-video-slide';
    slide.innerHTML=`<div class="adult-video-stories__player"></div><h3>${video.title}</h3>`;
    const player=slide.firstElementChild;
    renderPoster(player,video);
    slide.addEventListener('show-video-inactive',()=>{if(player.querySelector('iframe'))renderPoster(player,video)});
    track.append(slide);
  });
  setupShowVideoCarousel(track);
});
function renderPoster(player,video){player.innerHTML=`<button class="adult-video-stories__play" type="button" aria-label="הפעלת הסרטון המלא: ${video.title}"><img src="${video.poster}" alt="" loading="lazy" width="430" height="661"></button><a class="adult-video-stories__fallback" href="https://www.youtube.com/watch?v=${video.id}" target="_blank" rel="noopener">לצפייה בסרטון המלא ב-YouTube</a>`;player.querySelector('.adult-video-stories__play').addEventListener('click',event=>{const iframe=document.createElement('iframe');iframe.src=`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&autoplay=1`;iframe.title=video.title;iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';event.currentTarget.replaceWith(iframe);iframe.focus()},{once:true})}
})();
