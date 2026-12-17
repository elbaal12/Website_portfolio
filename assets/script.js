document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const menu = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
function setMenu(open){
  if(!menu || !links) return;
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
if(menu && links){
  menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', e => { if(e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => {
    if(!links.contains(e.target) && !menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if(e.key !== 'Escape') return;
    if(links.classList.contains('open')){ setMenu(false); menu.focus(); }
  });
  window.matchMedia('(max-width: 1000px)').addEventListener('change', () => setMenu(false));
}
// Keep the active filter in the URL for refreshes, sharing and browser history.
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
function applyFilter(f){
  if(!filterButtons.some(b=>b.dataset.filter===f)) f='all';
  filterButtons.forEach(b=>{const active=b.dataset.filter===f;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  const orders={all:['lufthansa','research','ai','usmw','yan','kebbe'],program:['lufthansa','research','yan'],product:['lufthansa','yan','kebbe'],strategy:['research','lufthansa','yan','kebbe'],data:['ai','usmw','lufthansa','research'],engineering:['usmw','ai','lufthansa','research']};
  const grid=document.querySelector('.work-grid');
  const cards=Array.from(grid.querySelectorAll('.work-card'));
  const rank=orders[f]||orders.all;
  cards.sort((a,b)=>{const ai=rank.indexOf(a.dataset.project),bi=rank.indexOf(b.dataset.project);return (ai<0?99:ai)-(bi<0?99:bi);});
  cards.forEach(card=>{card.hidden=!(f==='all'||(card.dataset.tags||'').split(' ').includes(f));grid.append(card);});
  const summary=document.querySelector('.filter-summary');
  if(summary)summary.textContent=f==='all'?'All projects and the cross-project AI overview, in recommended reading order.':cards.filter(c=>!c.hidden).length+' relevant entries, ordered by relevance to '+filterButtons.find(b=>b.dataset.filter===f).textContent.toLowerCase()+'.';
}
function readFilter(){applyFilter(new URLSearchParams(location.search).get('focus')||'all');}
if(filterButtons.length){
  filterButtons.forEach(btn=>btn.addEventListener('click',()=>{
    const f=btn.dataset.filter;const url=new URL(location.href);
    if(f==='all')url.searchParams.delete('focus');else url.searchParams.set('focus',f);
    if(url.href!==location.href)history.pushState(null,'',url.href);
    applyFilter(f);
  }));
  window.addEventListener('popstate',readFilter);readFilter();
}
// A direct link to technical material should reveal any collapsed ancestor.
function revealAnchor(){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}if(!id)return;const target=document.getElementById(id);if(!target)return;let opened=false;for(let el=target.parentElement;el;el=el.parentElement){if(el.tagName==='DETAILS'&&!el.open){el.open=true;opened=true;}}if(opened)requestAnimationFrame(()=>target.scrollIntoView());}
window.addEventListener('hashchange',revealAnchor);revealAnchor();

// Keep the same case-study navigation on every device, with a compact default on smaller screens.
const toc=document.querySelector('.toc-details');
if(toc){const compact=window.matchMedia('(max-width: 900px)');const syncToc=()=>{toc.open=!compact.matches;};syncToc();compact.addEventListener('change',syncToc);toc.addEventListener('click',e=>{if(compact.matches&&e.target.closest('a'))toc.open=false;});}
