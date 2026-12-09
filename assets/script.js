document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const menu = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
const dropdown = document.querySelector('.nav-dropdown');
function closeDropdown(){ if(dropdown) dropdown.open = false; }
function setMenu(open){
  if(!menu || !links) return;
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  if(!open) closeDropdown();
}
if(menu && links){
  menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', e => { if(e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => {
    if(dropdown && !dropdown.contains(e.target)) closeDropdown();
    if(!links.contains(e.target) && !menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if(e.key !== 'Escape') return;
    if(dropdown?.open){ closeDropdown(); dropdown.querySelector('summary').focus(); }
    else if(links.classList.contains('open')){ setMenu(false); menu.focus(); }
  });
  window.matchMedia('(max-width: 1000px)').addEventListener('change', () => setMenu(false));
}
document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter-btn').forEach(b => {b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', String(b === btn));});
  const f = btn.dataset.filter;
  document.querySelectorAll('.work-card').forEach(card => {card.hidden = !(f === 'all' || (card.dataset.tags || '').split(' ').includes(f));});
}));
