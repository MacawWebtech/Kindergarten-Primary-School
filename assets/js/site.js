const homes=[['index.html','Home 1','Photo collage banner','grid'],['home2.html','Home 2','Deep teal, arch photo banner','arch']];
const links=[['about.html','About','About Us'],['admissions.html','Admissions','Admissions'],['classes.html','Classes','Classes & Curriculum'],['events.html','Events','Events & Gallery'],['blog.html','Blog','Blog'],['contact.html','Contact','Contact Us']];
const cur=location.pathname.split('/').pop()||'index.html';
const onParent=['parent-login.html','parent-dashboard.html'].includes(cur);
const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I={pin:ic('<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),phone:ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>'),mail:ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),clock:ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),fb:ic('<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/>'),ig:ic('<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".8"/>'),yt:ic('<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/>')};
const X={
 sun:'<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 moon:'<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 119.8 3.5a7 7 0 0010.7 10.7z"/></svg>',
 dir:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h11M4 12h8M4 18h11"/><path d="M17 9l4 3-4 3"/></svg>',
 check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 grid:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/></svg>',
 arch:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V11a7 7 0 0114 0v10z"/><path d="M9 21v-6a3 3 0 016 0v6"/></svg>'
};
const userIcon=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>`;
const mark=`<svg class="mark" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" style="fill:var(--c-tint-2)"/><g stroke="#319D93" stroke-width="3" stroke-linecap="round"><path d="M24 5v4M24 39v4M5 24h4M39 24h4M10.6 10.6l2.8 2.8M34.6 34.6l2.8 2.8M10.6 37.4l2.8-2.8M34.6 13.4l2.8-2.8"/></g><circle cx="24" cy="24" r="8" fill="#319D93"/><path d="M24 44V30M24 36c-4 0-7-2-7-6 4 0 7 2 7 6zM24 34c4 0 6-2 6-5-4 0-6 2-6 5z" fill="#1f6d65" stroke="#1f6d65" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const brand=`<a class="navbar-brand" href="index.html"><img class="brand-logo" src="../assets/images/logo.png" width="105" height="68" alt="SunnyRoots Kindergarten &amp; Primary School"></a>`;
document.getElementById('site-header').innerHTML=`<div class="topbar d-none d-md-block"><div class="container"><div class="grp"><span class="it">${I.phone}<a href="tel:+919876543210">+91 98765 43210</a></span><span class="it d-none d-lg-inline-flex">${I.mail}<a href="mailto:hello@sunnyroots.example">hello@sunnyroots.example</a></span></div><div class="grp"><span class="it">${I.clock}Office: Mon–Sat, 8:30 am–4:30 pm</span><a class="it d-none d-lg-inline-flex" href="contact.html#visit">${I.pin}Book a campus visit</a></div></div></div>
<nav class="navbar navbar-expand-xl" aria-label="Main"><div class="container">
${brand}
<div class="hdr-actions order-2 ms-auto ms-xl-0">
<button type="button" class="icon-btn theme-btn" id="theme-toggle" aria-label="Switch to dark mode" title="Dark / light mode">${X.moon}${X.sun}</button>
<button type="button" class="icon-btn dir-btn" id="dir-toggle" aria-label="Switch to right-to-left layout" title="Left-to-right / right-to-left"><span class="dir-txt"><span class="t-rtl">RTL</span><span class="t-ltr">LTR</span></span></button>
<a class="icon-btn ${onParent?'active':''}" href="parent-login.html" aria-label="Parent login and dashboard" title="Parent login" ${onParent?'aria-current="page"':''}>${userIcon}</a>
<a class="btn btn-cta d-none d-md-inline-flex" href="admissions.html#enquiry"><span class="d-xl-none d-xxl-inline">Apply for Admission</span><span class="d-none d-xl-inline d-xxl-none">Apply Now</span></a>
<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Open menu"><span class="navbar-toggler-icon"></span></button></div>
<div class="collapse navbar-collapse order-3 order-xl-1" id="nav"><ul class="navbar-nav">
<li class="nav-item dropdown"><a class="nav-link dropdown-toggle ${homes.some(h=>h[0]===cur)?'active':''}" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Home</a><ul class="dropdown-menu dd-home"><li class="dd-head" aria-hidden="true">Choose a homepage</li>${homes.map(([h,t,d,i])=>`<li><a class="dropdown-item dd-item ${h===cur?'active':''}" href="${h}" ${h===cur?'aria-current="page"':''}><span class="dd-ico">${X[i]}</span><span class="dd-txt"><b>${t}</b><small>${d}</small></span><span class="dd-check">${X.check}</span></a></li>`).join('')}</ul></li>
${links.map(([h,t,full])=>`<li class="nav-item"><a class="nav-link ${h===cur?'active':''}" ${h===cur?'aria-current="page"':''} href="${h}" title="${full}">${t}</a></li>`).join('')}
<li class="nav-item d-md-none mt-2"><a class="btn btn-cta w-100" href="admissions.html#enquiry">Apply for Admission</a></li></ul></div></div></nav>`;
// keep the header fully visible on scroll: hide only the top info bar (measured, 0 when it is not shown)
(function(){const h=document.getElementById('site-header'),t=h&&h.querySelector('.topbar');
const set=()=>h.style.setProperty('--topbar-h',(t&&t.offsetHeight?t.offsetHeight:0)+'px');
set();addEventListener('resize',set);addEventListener('load',set);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(set)})();
document.getElementById('site-footer').innerHTML=`<div class="container"><div class="row g-5">
<div class="col-lg-4">${brand}<p>A safe, joyful kindergarten and primary school for children aged 2½–11, in Hosur since 2004.</p>
<div class="f-social"><a href="#" aria-label="SunnyRoots on Facebook">${I.fb}</a><a href="#" aria-label="SunnyRoots on Instagram">${I.ig}</a><a href="#" aria-label="SunnyRoots on YouTube">${I.yt}</a></div></div>
<div class="col-6 col-lg-2"><h5>School</h5><ul class="f-links"><li><a href="index.html">Home</a></li><li><a href="about.html">About Us</a></li><li><a href="classes.html">Classes &amp; Curriculum</a></li><li><a href="events.html">Events &amp; Gallery</a></li></ul></div>
<div class="col-6 col-lg-2"><h5>Families</h5><ul class="f-links"><li><a href="admissions.html">Admissions</a></li><li><a href="contact.html#visit">Campus visit</a></li><li><a href="blog.html">Blog</a></li><li><a href="parent-login.html">Parent dashboard</a></li></ul></div>
<div class="col-lg-4"><h5>Visit us</h5>
<div class="f-row"><span class="f-ico">${I.pin}</span><span>12 Garden Road, Hosur,<br>Tamil Nadu 635109</span></div>
<div class="f-row"><span class="f-ico">${I.phone}</span><a href="tel:+919876543210">+91 98765 43210</a></div>
<div class="f-row"><span class="f-ico">${I.mail}</span><a href="mailto:hello@sunnyroots.example">hello@sunnyroots.example</a></div>
<div class="f-row"><span class="f-ico">${I.clock}</span><span>Office: Mon–Sat, 8:30 am–4:30 pm</span></div></div></div>
<div class="f-bottom"><span>© 2026 SunnyRoots School. Template content is placeholder; replace photos and text.</span><span><a href="contact.html">Contact</a></span></div></div>`;
// gallery filter
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-f]').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
document.querySelectorAll('.gal figure').forEach(f=>f.hidden=b.dataset.f!=='all'&&f.dataset.c!==b.dataset.f)});
// forms: validate + friendly confirmation (no server in template)
document.querySelectorAll('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
if(!f.checkValidity()){f.classList.add('was-validated');return}
f.innerHTML=`<div class="alert alert-success mb-0" role="status">${f.dataset.demo}</div>`}));

// demo sign-in: validate, then open the parent dashboard
document.querySelectorAll('form[data-redirect]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
if(!f.checkValidity()){f.classList.add('was-validated');return}
location.href=f.dataset.redirect}));

// breadcrumb on inner page headers
document.querySelectorAll('.pagehead .container').forEach(c=>{const h=c.querySelector('h1');if(!h||c.querySelector('.crumb'))return;
const n=document.createElement('nav');n.className='crumb';n.setAttribute('aria-label','Breadcrumb');n.innerHTML=`<a href="index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">${h.textContent}</span>`;c.prepend(n)});

// theme + direction toggles (saved in localStorage, applied early by theme-init.js)
(function(){
 const root=document.documentElement,tb=document.getElementById('theme-toggle'),db=document.getElementById('dir-toggle');
 const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 const BS='https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap';
 function sync(){
  const dark=root.getAttribute('data-bs-theme')==='dark',rtl=root.getAttribute('dir')==='rtl';
  tb.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  db&&db.setAttribute('aria-label',rtl?'Switch to left-to-right layout':'Switch to right-to-left layout');
 }
 tb.addEventListener('click',()=>{const t=root.getAttribute('data-bs-theme')==='dark'?'light':'dark';root.setAttribute('data-bs-theme',t);save('sr-theme',t);sync()});
 db&&db.addEventListener('click',()=>{
  const rtl=root.getAttribute('dir')!=='rtl';
  // load the other Bootstrap build first, drop the old one when it is ready (no flash)
  const old=document.getElementById('bs-css'),nl=document.createElement('link');
  nl.rel='stylesheet';nl.href=BS+(rtl?'.rtl':'')+'.min.css';
  nl.onload=()=>{old&&old.remove();nl.id='bs-css'};
  old?old.after(nl):document.head.appendChild(nl);
  root.setAttribute('dir',rtl?'rtl':'ltr');save('sr-dir',rtl?'rtl':'ltr');sync();
 });
 sync();
})();

// scroll reveal for section content
(()=>{if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('main section .lead-in,main section .card-s,main section .quote,main section .steps li,main section .gal figure,main section .split .col-lg-6').forEach(el=>{el.classList.add('rv');io.observe(el)})})();

// back-to-top button
(()=>{const b=document.createElement('button');b.type='button';b.className='to-top';b.setAttribute('aria-label','Back to top');
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
b.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
document.body.appendChild(b);
const t=()=>b.classList.toggle('show',scrollY>400);addEventListener('scroll',t,{passive:true});t()})();

// show/hide password
document.querySelectorAll('.pw-toggle').forEach(b=>b.addEventListener('click',()=>{const i=b.parentElement.querySelector('input');const s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Hide':'Show';b.setAttribute('aria-pressed',s);b.setAttribute('aria-label',s?'Hide password':'Show password')}));
