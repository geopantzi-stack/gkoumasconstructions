// Mobile menu
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if(burger && nav){
  burger.addEventListener('click',()=>{
    nav.classList.toggle('open');
    const spans = burger.querySelectorAll('span');
    if(nav.classList.contains('open')){
      spans[0].style.transform='rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity='0';
      spans[2].style.transform='rotate(-45deg) translate(5px,-5px)';
    } else {
      spans.forEach(s=>{s.style.transform='';s.style.opacity='';});
    }
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    burger.querySelectorAll('span').forEach(s=>{s.style.transform='';s.style.opacity='';});
  }));
}

// Sticky header shadow
const header = document.getElementById('header');
window.addEventListener('scroll',()=>{
  if(window.scrollY>20) header.style.boxShadow='0 4px 24px rgba(0,0,0,.10)';
  else header.style.boxShadow='none';
},{ passive:true });

// Fade-in on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
},{ threshold:0.12 });
document.querySelectorAll('.service,.project,.why__item,.about__text,.about__img,.stats__grid > div').forEach(el=>{
  el.classList.add('fade-in');
  io.observe(el);
});

// CSS for fade-in
const style = document.createElement('style');
style.textContent = '.fade-in{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease}.fade-in.visible{opacity:1;transform:none}';
document.head.appendChild(style);

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a:not(.nav__cta)');
window.addEventListener('scroll',()=>{
  let current='';
  sections.forEach(s=>{
    if(window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a=>{
    a.style.color = a.getAttribute('href')==='#'+current ? 'var(--primary)' : '';
  });
},{ passive:true });
