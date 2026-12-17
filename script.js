const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
  menuBtn.textContent = isOpen ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const progress = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progress.style.width = percent + '%';
});

document.querySelectorAll('#filters button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('#filters button').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.project').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

/* Theme: system / light / dark */
(function(){
  const root=document.documentElement,btn=document.getElementById('themeBtn'),mq=matchMedia('(prefers-color-scheme: dark)');
  const icons={system:'◐',light:'☀',dark:'☾'};
  const apply=p=>{root.dataset.pref=p;root.dataset.theme=p==='dark'||(p==='system'&&mq.matches)?'dark':'light';btn.textContent=icons[p];btn.title=btn.ariaLabel='Theme: '+p};
  apply(root.dataset.pref||'system');
  btn.addEventListener('click',()=>{const n={system:'light',light:'dark',dark:'system'}[root.dataset.pref];try{localStorage.setItem('theme',n)}catch(e){}apply(n)});
  mq.addEventListener('change',()=>{if(root.dataset.pref==='system')apply('system')});
})();

/* Blur-in reveal on scroll */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const sel='.hero-text>*,.hero-art,.quick-stats,.section .eyebrow,.section-title,.section-note,.filters,.about-card,.about-copy>*,.skill,.project,.contact-inner>*,.big-socials a';
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.classList.add('in');setTimeout(()=>{el.classList.remove('reveal','in');el.style.transitionDelay=''},1600)}),{threshold:.12});
  document.querySelectorAll(sel).forEach(el=>{const i=[...el.parentElement.children].indexOf(el);el.style.transitionDelay=Math.min(i,6)*90+'ms';el.classList.add('reveal');io.observe(el)});
})();
