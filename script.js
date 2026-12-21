const header=document.querySelector('.site-header');
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
const navLinks=[...nav.querySelectorAll('a[href^="#"]')];
function setHeader(){header.classList.toggle('scrolled',window.scrollY>24)}
setHeader();window.addEventListener('scroll',setHeader,{passive:true});
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('open',!open)});
navLinks.forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const sections=[...document.querySelectorAll('main section[id]')];
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id))}),{rootMargin:'-35% 0px -55%'});
sections.forEach(section=>sectionObserver.observe(section));
const glow=document.querySelector('.cursor-glow');
window.addEventListener('pointermove',event=>{glow.style.left=event.clientX+'px';glow.style.top=event.clientY+'px'},{passive:true});
const resumePath='Tanusree_Saha_ATS_Master_Resume.pdf';
async function downloadResume(event){
  event.preventDefault();const link=event.currentTarget;const label=link.innerHTML;link.textContent='Preparing PDF…';
  try{const response=await fetch(resumePath,{credentials:'same-origin'});if(!response.ok)throw new Error('Download unavailable');const blob=await response.blob();const url=URL.createObjectURL(blob);const anchor=document.createElement('a');anchor.href=url;anchor.download='Tanusree_Saha_ATS_Master_Resume.pdf';document.body.appendChild(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
  catch(error){window.open(resumePath,'_blank','noopener')}
  finally{link.innerHTML=label}
}
['resume-download','resume-download-footer'].forEach(id=>document.getElementById(id)?.addEventListener('click',downloadResume));
document.querySelector('#year').textContent=new Date().getFullYear();
