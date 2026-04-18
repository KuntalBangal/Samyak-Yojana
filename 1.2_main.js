/* ── Cursor ── */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});;
(function animRing() {
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
})();
document.querySelectorAll('a,button,.lang-tag,.lang-pill').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width='56px'; ring.style.height='56px'; ring.style.borderColor='rgba(245,184,0,0.8)'; });
  el.addEventListener('mouseleave', () => { ring.style.width='36px'; ring.style.height='36px'; ring.style.borderColor='rgba(245,184,0,0.5)'; });
});
 
/* ── Particle Canvas ── */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize(); window.addEventListener('resize', resize);
for (let i = 0; i < 55; i++) {
  particles.push({
    x: Math.random()*1200, y: Math.random()*800,
    vx: (Math.random()-0.5)*0.3, vy: (Math.random()-0.5)*0.3,
    r: Math.random()*1.8+0.4, a: Math.random()*0.5+0.1
  });
}
function drawParticles() {
  ctx.clearRect(0,0,W,H);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x<0) p.x=W; if (p.x>W) p.x=0;
    if (p.y<0) p.y=H; if (p.y>H) p.y=0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(245,184,0,${p.a})`;
    ctx.fill();
  });
  // Connect nearby
  for (let i = 0; i < particles.length; i++) {
    for (let j = i+1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx+dy*dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(245,184,0,${0.06*(1-dist/130)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();
 
/* ── Navbar scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});
 
/* ── Scroll reveal ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
 
/* ── Counter animation ── */
function animCounter(el, target, suffix='') {
  let start = 0;
  const dur = 1800, step = 16;
  const inc = target / (dur / step);
  const timer = setInterval(() => {
    start += inc;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start) + suffix;
  }, step);
}
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-target]').forEach(el => {
        const t = +el.dataset.target;
        const suffix = el.dataset.target === '100' ? '%' : '+';
        animCounter(el, t, suffix);
      });
      statsObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
statsObs.observe(document.querySelector('.stats-bar'));
 
/* ── Multilingual ── */
const content = {
  en: {
    eyebrow: 'AI-Powered Government Scheme Finder',
    hero1: 'Samyak', hero2: 'Yojana',
    heroSub: 'Find the right government schemes for you in seconds. Enter your profile and let AI do the work.',
    heroBtn1: 'Start Exploring →', heroBtn2: 'How it works',
    howTitle: 'Three steps to your scheme',
    howSub: 'No paperwork, no confusion. Just tell us about yourself and get instant AI-curated results.',
    s1t: 'Enter your profile', s1b: 'Share your name, age, category, state and annual income. Takes under 60 seconds.',
    s2t: 'AI analyses eligibility', s2b: 'Our AI cross-references hundreds of central and state-level schemes to find your best matches.',
    s3t: 'Get schemes + documents', s3b: 'See a personalised list of schemes you qualify for, plus the exact documents needed to apply.',
    s4t: 'Apply with confidence', s4b: 'Direct links to official portals. No middlemen, no agents. 100% free guidance.',
    featTitle: 'Built for every Indian citizen', featSub: 'From rural farmers to urban students — Samyak Yojana works for everyone.',
    f1t: 'Smart Eligibility Matching', f1b: 'AI reads your profile and surfaces only the schemes you qualify for — no irrelevant results.',
    f2t: 'Multilingual Responses', f2b: 'Get results in English, Hindi, Bengali and more Indian languages.',
    f3t: 'Document Checklist', f3b: 'Know exactly what to carry before visiting any government office.',
    f4t: 'Private & Secure', f4b: "We don't store your data. Everything runs in your browser.",
    langTitle: 'Speaks your language', langSub: 'Samyak Yojana responds in the language you choose — breaking barriers for every citizen.',
    testiTitle: 'Making a real difference',
    ctaTitle: 'Ready to find your schemes?', ctaSub: "It's free, instant and AI-powered. No registration required.",
    ctaBtn: 'Start Exploring →'
  },
  hi: {
    eyebrow: 'AI-संचालित सरकारी योजना खोजक',
    hero1: 'सम्यक', hero2: 'योजना',
    heroSub: 'अपने लिए सही सरकारी योजनाएं सेकंडों में खोजें। प्रोफ़ाइल दर्ज करें और AI को काम करने दें।',
    heroBtn1: 'अन्वेषण शुरू करें →', heroBtn2: 'यह कैसे काम करता है',
    howTitle: 'तीन चरणों में अपनी योजना पाएं',
    howSub: 'कोई कागजात नहीं, कोई भ्रम नहीं। बस अपने बारे में बताएं और तुरंत परिणाम पाएं।',
    s1t: 'अपनी प्रोफ़ाइल दर्ज करें', s1b: 'नाम, आयु, श्रेणी, राज्य और वार्षिक आय साझा करें। 60 सेकंड से कम समय।',
    s2t: 'AI पात्रता का विश्लेषण करता है', s2b: 'हमारी AI सैकड़ों केंद्रीय और राज्य स्तरीय योजनाओं की जांच करती है।',
    s3t: 'योजनाएं + दस्तावेज़ पाएं', s3b: 'योग्य योजनाओं की व्यक्तिगत सूची और आवश्यक दस्तावेज़ देखें।',
    s4t: 'आत्मविश्वास के साथ आवेदन करें', s4b: 'सरकारी पोर्टल के सीधे लिंक। कोई बिचौलिया नहीं, 100% मुफ़्त।',
    featTitle: 'हर भारतीय नागरिक के लिए', featSub: 'ग्रामीण किसान से शहरी छात्र तक — सम्यक योजना सबके लिए काम करती है।',
    f1t: 'स्मार्ट पात्रता मिलान', f1b: 'AI केवल वही योजनाएं दिखाता है जिनके लिए आप पात्र हैं।',
    f2t: 'बहुभाषी प्रतिक्रियाएं', f2b: 'हिंदी, बंगाली और अन्य भाषाओं में परिणाम पाएं।',
    f3t: 'दस्तावेज़ चेकलिस्ट', f3b: 'जानें कि सरकारी कार्यालय जाने से पहले क्या ले जाना है।',
    f4t: 'निजी और सुरक्षित', f4b: 'हम आपका डेटा संग्रहीत नहीं करते। सब कुछ आपके ब्राउज़र में।',
    langTitle: 'आपकी भाषा बोलता है', langSub: 'सम्यक योजना आपकी चुनी भाषा में जवाब देता है।',
    testiTitle: 'वास्तविक बदलाव लाना',
    ctaTitle: 'अपनी योजनाएं खोजने के लिए तैयार हैं?', ctaSub: 'यह मुफ़्त, तत्काल और AI-संचालित है।',
    ctaBtn: 'अन्वेषण शुरू करें →'
  },
  bn: {
    eyebrow: 'AI-চালিত সরকারি প্রকল্প অনুসন্ধানকারী',
    hero1: 'সম্যক', hero2: 'যোজনা',
    heroSub: 'সেকেন্ডের মধ্যে আপনার জন্য সঠিক সরকারি প্রকল্প খুঁজুন। প্রোফাইল দিন এবং AI কে কাজ করতে দিন।',
    heroBtn1: 'অন্বেষণ শুরু করুন →', heroBtn2: 'কিভাবে কাজ করে',
    howTitle: 'তিন ধাপে আপনার প্রকল্প পান',
    howSub: 'কোনো কাগজপত্র নেই, কোনো বিভ্রান্তি নেই। শুধু আপনার সম্পর্কে বলুন।',
    s1t: 'প্রোফাইল দিন', s1b: 'নাম, বয়স, বিভাগ, রাজ্য এবং বার্ষিক আয় দিন। ৬০ সেকেন্ডেরও কম সময়।',
    s2t: 'AI যোগ্যতা বিশ্লেষণ করে', s2b: 'আমাদের AI শত শত কেন্দ্রীয় ও রাজ্য প্রকল্পের সাথে মিলিয়ে দেখে।',
    s3t: 'প্রকল্প + নথি পান', s3b: 'যোগ্য প্রকল্পের তালিকা এবং প্রয়োজনীয় নথি দেখুন।',
    s4t: 'আত্মবিশ্বাসের সাথে আবেদন করুন', s4b: 'সরকারি পোর্টালের সরাসরি লিঙ্ক। ১০০% বিনামূল্যে।',
    featTitle: 'প্রতিটি ভারতীয় নাগরিকের জন্য', featSub: 'গ্রামীণ কৃষক থেকে শহুরে ছাত্র — সকলের জন্য।',
    f1t: 'স্মার্ট যোগ্যতা মিলান', f1b: 'AI শুধুমাত্র সেই প্রকল্পগুলি দেখায় যার জন্য আপনি যোগ্য।',
    f2t: 'বহুভাষিক প্রতিক্রিয়া', f2b: 'বাংলা, হিন্দি এবং অন্যান্য ভাষায় ফলাফল পান।',
    f3t: 'নথির চেকলিস্ট', f3b: 'সরকারি অফিসে যাওয়ার আগে কী নিতে হবে জানুন।',
    f4t: 'ব্যক্তিগত ও নিরাপদ', f4b: 'আমরা আপনার ডেটা সংরক্ষণ করি না।',
    langTitle: 'আপনার ভাষায় কথা বলে', langSub: 'সম্যক যোজনা আপনার বেছে নেওয়া ভাষায় উত্তর দেয়।',
    testiTitle: 'বাস্তব পরিবর্তন আনছে',
    ctaTitle: 'আপনার প্রকল্প খুঁজতে প্রস্তুত?', ctaSub: 'বিনামূল্যে, তাৎক্ষণিক এবং AI-চালিত।',
    ctaBtn: 'অন্বেষণ শুরু করুন →'
  }
};
 
function setLang(l, btn) {
  document.querySelectorAll('.lang-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const t = content[l];
  const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
  set('eyebrow-text', t.eyebrow);
  set('hero-title-1', t.hero1); set('hero-title-2', t.hero2);
  set('hero-sub', t.heroSub);
  set('hero-btn1', t.heroBtn1); set('hero-btn2', t.heroBtn2);
  set('how-title', t.howTitle); set('how-sub', t.howSub);
  set('step1-title', t.s1t); set('step1-body', t.s1b);
  set('step2-title', t.s2t); set('step2-body', t.s2b);
  set('step3-title', t.s3t); set('step3-body', t.s3b);
  set('step4-title', t.s4t); set('step4-body', t.s4b);
  set('feat-title', t.featTitle); set('feat-sub', t.featSub);
  set('f1-title', t.f1t); set('f1-body', t.f1b);
  set('f2-title', t.f2t); set('f2-body', t.f2b);
  set('f3-title', t.f3t); set('f3-body', t.f3b);
  set('f4-title', t.f4t); set('f4-body', t.f4b);
  set('lang-title', t.langTitle); set('lang-sub', t.langSub);
  set('testi-title', t.testiTitle);
  set('cta-title', t.ctaTitle); set('cta-sub', t.ctaSub); set('cta-btn', t.ctaBtn);
}
/*async function fetchSchemes() {
  const income = prompt("Enter your income:");
  const category = prompt("Enter category (SC/ST/OBC/General):");

  const res = await fetch("http://localhost:5000/api/match", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ income: Number(income), category })
  });

  const data = await res.json();

  showResults(data);
}*/
function showResults(data) {
  let html = "";

  if (data.length === 0) {
    html = "<p>No schemes found</p>";
  } else {
    data.forEach(s => {
      html += `
        <div style="background:#fff; color:#000; padding:15px; margin:10px; border-radius:10px;">
          <h3>${s.name}</h3>
          <p>${s.description}</p>
          <b>${s.benefit}</b>
        </div>
      `;
    });
  }

  document.body.innerHTML += html;
}