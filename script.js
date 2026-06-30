window.addEventListener('load',()=>{document.getElementById('preloader').classList.add('hide')});

const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>{navbar.classList.toggle('scrolled',window.scrollY>50)});

const navLinks=document.querySelectorAll('.nav-links a');
const sections=document.querySelectorAll('section[id]');
window.addEventListener('scroll',()=>{
    let current='';
    sections.forEach(section=>{
        const top=section.offsetTop-120;
        if(window.scrollY>=top) current=section.id;
    });
    navLinks.forEach(link=>{
        link.classList.toggle('active',link.getAttribute('href')==='#'+current);
    });
});

const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('navLinks');
menuToggle.addEventListener('click',()=>{
    nav.classList.toggle('open');
    menuToggle.innerHTML=nav.classList.contains('open')?'<i class="fas fa-times"></i>':'<i class="fas fa-bars"></i>';
});
document.querySelectorAll('.nav-links a').forEach(link=>{
    link.addEventListener('click',()=>{
        nav.classList.remove('open');
        menuToggle.innerHTML='<i class="fas fa-bars"></i>';
    });
});

const themeToggle=document.getElementById('themeToggle');
const body=document.body;
if(localStorage.getItem('shivjeeTheme')==='light'){body.classList.add('light');themeToggle.innerHTML='<i class="fas fa-moon"></i>';}
themeToggle.addEventListener('click',()=>{
    body.classList.toggle('light');
    const isLight=body.classList.contains('light');
    localStorage.setItem('shivjeeTheme',isLight?'light':'dark');
    themeToggle.innerHTML=isLight?'<i class="fas fa-moon"></i>':'<i class="fas fa-sun"></i>';
});

const backToTop=document.getElementById('backToTop');
window.addEventListener('scroll',()=>{backToTop.classList.toggle('visible',window.scrollY>500)});
backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

document.getElementById('contactForm').addEventListener('submit',(e)=>{
    e.preventDefault();
    alert('✅ धन्यवाद! तपाईंको सन्देश सफलतापूर्वक पठाइएको छ।');
    e.target.reset();
});

new Typed('.typing-text',{
    strings:['मुखिया','Mukhiya','सर','Sir'],
    typeSpeed:100,
    backSpeed:50,
    loop:true
});

new Typed('.typing-subtitle',{
    strings:['प्राविधिक सहायक | Technical Assistant','12+ Years Teaching','7+ Years Loksewa Training','Master Degree (Running)'],
    typeSpeed:80,
    backSpeed:40,
    loop:true
});

// Counter Animation
document.querySelectorAll('.counter').forEach(counter=>{
    const target=parseInt(counter.textContent);
    let current=0;
    const increment=target/40;
    const timer=setInterval(()=>{
        current+=increment;
        if(current>=target){counter.textContent=target+'+';clearInterval(timer);}
        else{counter.textContent=Math.floor(current)+'+';}
    },40);
});

// Scroll Reveal
document.querySelectorAll('.about-card, .exp-card, .work-card, .youtube-card, .contact-item').forEach(el=>{
    el.classList.add('reveal');
});
const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('active');}});
},{threshold:0.1});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

console.log('✅ Shivjee Mukhiya Portfolio Loaded!');
console.log('🚀 Unique Design - 20 Lakh+ Value');
