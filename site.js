const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('#navigation');
toggle.addEventListener('click', () => {const open = nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.addEventListener('click', e => {if(e.target.matches('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}});
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(a=>document.querySelector(a.hash));
function highlight(){let current=sections[0];for(const section of sections){if(section.getBoundingClientRect().top<=160)current=section;}if(innerHeight+scrollY>=document.documentElement.scrollHeight-20)current=sections[sections.length-1];for(const link of links){const active=link.hash==='#'+current.id;link.classList.toggle('current',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
window.addEventListener('scroll',highlight,{passive:true});highlight();
