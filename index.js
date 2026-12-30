const ID = 'toril-atlas-mobile-test';
let modal, previousFocus;
function attachMenu() {
  const menu = document.getElementById('extensionsMenu');
  if (!menu || document.getElementById(ID)) return;
  const entry = document.createElement('div');
  entry.id=ID;entry.className='list-group-item flex-container flexGap5 interactable';entry.tabIndex=0;entry.setAttribute('role','button');
  const icon=document.createElement('i');icon.className='fa-solid fa-globe';icon.setAttribute('aria-hidden','true');
  const label=document.createElement('span');label.textContent='Атлас Торила';entry.append(icon,label);
  entry.addEventListener('click',openAtlas);entry.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openAtlas()}});
  menu.append(entry);
}
function closeAtlas(){if(!modal)return;modal.remove();modal=null;previousFocus?.focus();previousFocus=null;}
function openAtlas(){
  if(modal)return;previousFocus=document.activeElement;
  modal=document.createElement('section');modal.id=ID+'-overlay';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Атлас Торила');
  const header=document.createElement('header');const title=document.createElement('span');title.textContent='Атлас Торила · тест';
  const close=document.createElement('button');close.type='button';close.className='menu_button';close.setAttribute('aria-label','Закрыть Атлас');close.textContent='✕ Закрыть';close.addEventListener('click',closeAtlas);header.append(title,close);
  const frame=document.createElement('iframe');frame.title='Атлас Торила и энциклопедия';frame.setAttribute('sandbox','allow-scripts allow-same-origin');frame.src=new URL('./atlas/current.html?design=observatory',import.meta.url).href;modal.append(header,frame);document.body.append(modal);close.focus();
}
function init(){attachMenu();if(!document.getElementById(ID)){const observer=new MutationObserver(()=>{attachMenu();if(document.getElementById(ID))observer.disconnect()});observer.observe(document.body,{childList:true,subtree:true});}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal)closeAtlas()});
