/* ===== Footer year ===== */

document.getElementById('y').textContent = new Date().getFullYear();



/* ===== Home: typing effect (change the words here) ===== */

var words = ['Software Developer', 'Problem Solver', 'AI Enthusiast'];

var wi = 0, ci = 0, deleting = false;

var typedEl = document.getElementById('t');



(function tick() {

  var word = words[wi];

  ci += deleting ? -1 : 1;

  typedEl.textContent = word.slice(0, ci);



  if (!deleting && ci === word.length) {      // finished typing -> wait, then delete

    deleting = true;

    return setTimeout(tick, 1500);

  }

  if (deleting && ci === 0) {                 // finished deleting -> next word

    deleting = false;

    wi = (wi + 1) % words.length;

  }

  setTimeout(tick, deleting ? 45 : 95);

})();



/* ===== Scroll reveal: animation plays every time a section enters view ===== */

function toggleIn(entries, enterRatio) {

  entries.forEach(function (x) {

    if (x.intersectionRatio >= enterRatio) x.target.classList.add('in');

    else if (!x.isIntersecting) x.target.classList.remove('in');

  });

}

var revealObs = new IntersectionObserver(function (e) { toggleIn(e, 0.12); }, { threshold: [0, 0.12] });

document.querySelectorAll('.rv').forEach(function (s) { revealObs.observe(s); });



// Home section has its own observer

new IntersectionObserver(function (e) { toggleIn(e, 0.3); }, { threshold: [0, 0.3] })

  .observe(document.getElementById('home'));





/* ===== AUTOMATIC PROJECT & CERTIFICATE COUNTS ===== */



function updatePortfolioCounts() {

  var projectCount = document.querySelectorAll(

    '#portfolio .project-card'

  ).length;



  var certificateCount = document.querySelectorAll(

    '#p1 .certificate-card'

  ).length;



  var projectNumber = document.getElementById('project-count');

  var certificateNumber = document.getElementById('certificate-count');



  if (projectNumber) {

    projectNumber.dataset.to = projectCount;

    projectNumber.textContent = '0';

  }



  if (certificateNumber) {

    certificateNumber.dataset.to = certificateCount;

    certificateNumber.textContent = '0';

  }

}



updatePortfolioCounts();





/* ===== About: number count-up (set the target in data-to="..." in HTML) ===== */

var countObs = new IntersectionObserver(function (entries) {

  entries.forEach(function (x) {

    var el = x.target, to = +el.dataset.to;

    cancelAnimationFrame(el._raf);

    if (!x.isIntersecting) { el.textContent = 0; return; }

    var t0 = performance.now();

    (function step(t) {

      var k = Math.min((t - t0) / 1500, 1);                       // 1.5s duration

      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); // ease-out

      if (k < 1) el._raf = requestAnimationFrame(step);

    })(t0);

  });

}, { threshold: 0.6 });

document.querySelectorAll('.n').forEach(function (n) { countObs.observe(n); });



/* ===== Portfolio: tabs (Projects / Certificates / Tech Stack) ===== */

var tabs = document.querySelectorAll('.tab');

var indicator = document.getElementById('ind');

tabs.forEach(function (btn) {

  btn.onclick = function () {

    var i = +btn.dataset.i;

    tabs.forEach(function (t) { t.classList.toggle('on', t === btn); });

    indicator.style.transform = 'translateX(' + (i * 100) + '%)';

    document.querySelectorAll('.panel').forEach(function (p, k) {

      p.classList.toggle('on', k === i);

    });

  };

});





/* ===== Contact Form: Send Email using EmailJS ===== */



emailjs.init({

  publicKey: "saFW4l9lTV3-ocQ39"

});



var contactForm = document.getElementById("contact-form");

var sendBtn = document.getElementById("send");



contactForm.addEventListener("submit", async function (event) {

  event.preventDefault();



  var name = document.getElementById("cn").value.trim();

  var email = document.getElementById("ce").value.trim();

  var msg = document.getElementById("cm").value.trim();



  if (!name || !email || !msg) {

    [cn, ce, cm].forEach(function (field) {

      if (!field.value.trim()) {

        field.style.borderColor = "#ef4444";

        setTimeout(function () {

          field.style.borderColor = "";

        }, 1500);

      }

    });

    return;

  }



  var buttonText = sendBtn.querySelector("span");



  sendBtn.disabled = true;

  buttonText.textContent = "Sending...";



  try {

    await emailjs.sendForm(

      "service_coctpgn",

      "template_zoqj0dp",

      contactForm

    );



    sendBtn.classList.add("ok");

    buttonText.textContent = "Message Sent ✓";

    contactForm.reset();

  } catch (error) {

    console.error("Email error:", error);

    buttonText.textContent = "Failed - Try Again";

  } finally {

    setTimeout(function () {

      sendBtn.classList.remove("ok");

      buttonText.textContent = "Send Message";

      sendBtn.disabled = false;

    }, 2500);

  }

});





/* ===== Top scroll-progress bar ===== */

var bar = document.getElementById('bar'), ticking = false;

addEventListener('scroll', function () {

  if (ticking) return;

  ticking = true;

  requestAnimationFrame(function () {

    var h = document.documentElement;

    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100) + '%';

    ticking = false;

  });

}, { passive: true });



/* ===== Cards: mouse-follow glow ===== */

document.addEventListener('pointermove', function (e) {

  var card = e.target.closest && e.target.closest('.pc,.sc,.tk');

  if (!card) return;

  var r = card.getBoundingClientRect();

  card.style.setProperty('--mx', (e.clientX - r.left) + 'px');

  card.style.setProperty('--my', (e.clientY - r.top) + 'px');

});



/* ===== Text animation: split [data-split] text into words ===== */

function splitWords(el) {

  var i = 0;

  (function walk(node) {

    Array.prototype.slice.call(node.childNodes).forEach(function (c) {

      if (c.nodeType === 3) {                                   // text node

        var frag = document.createDocumentFragment();

        c.textContent.split(/(\s+)/).forEach(function (t) {

          if (!t) return;

          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }

          var wrap = document.createElement('span'), inner = document.createElement('span');

          wrap.className = 'w';

          inner.className = 'wi';

          inner.style.setProperty('--i', i++);

          inner.textContent = t;

          wrap.appendChild(inner);

          frag.appendChild(wrap);

        });

        node.replaceChild(frag, c);

      } else if (c.nodeType === 1 && c.tagName !== 'BR') {      // element -> go deeper

        walk(c);

      }

    });

  })(el);

}

document.querySelectorAll('[data-split]').forEach(splitWords);



/* ===== Mobile menu (hamburger) ===== */

var nav = document.querySelector('nav'), burger = document.getElementById('burger');

burger.onclick = function () {

  var open = nav.classList.toggle('open');

  burger.setAttribute('aria-expanded', open);

};

document.querySelectorAll('nav ul a').forEach(function (a) {

  a.addEventListener('click', function () {

    nav.classList.remove('open');

    burger.setAttribute('aria-expanded', 'false');

  });

});



/* ===== Navbar: highlight the link of the section in view ===== */

var navLinks = document.querySelectorAll('nav ul a');

var spy = new IntersectionObserver(function (entries) {

  entries.forEach(function (x) {

    if (x.isIntersecting) {

      navLinks.forEach(function (a) {

        a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id);

      });

    }

  });

}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('section').forEach(function (s) { spy.observe(s); });



/* ===== Certificate PDF Viewer ===== */



function openCertificate(pdfPath) {

  var modal = document.getElementById('certificateModal');

  var frame = document.getElementById('certificateFrame');



  frame.src = pdfPath;

  modal.classList.add('show');



  document.body.style.overflow = 'hidden';

}



function closeCertificate() {

  var modal = document.getElementById('certificateModal');

  var frame = document.getElementById('certificateFrame');



  modal.classList.remove('show');

  frame.src = '';



  document.body.style.overflow = '';

}



/* Close when clicking outside certificate */

document.getElementById('certificateModal').addEventListener('click', function (e) {

  if (e.target === this) {

    closeCertificate();

  }

});



/* Close with Escape key */

document.addEventListener('keydown', function (e) {

  if (e.key === 'Escape') {

    closeCertificate();

  }

});



/* ===================================================*

*   PROJECT DETAILS PAGE*

*   Each project below = one details page.*

*   The key (e.g. 'project-one') must match the Details link in index.html:*

*   <a class="det" href="#project/project-one" data-project="project-one">*

*   =================================================== */

var PROJECTS = {

'project-one': {

  title: 'AI Resume Analyzer & ATS',



  desc: 'An AI-powered full-stack application that analyzes resumes, evaluates ATS compatibility, and helps improve resumes.',



  image: 'resume-dashboard.png',


gallery: [
  'resume-dashboard.png',
    'resume-info.png',
  'resume-analysis.png',
  'resume-result.png',
  'resume-ats.png'
],



  live: 'https://ai-resume-analyzer-ats-km74.vercel.app/',



  github: 'https://github.com/PradeepKumar7662/ai-resume-analyzer-ATS',



  tech: [

    'React.js',

    'JavaScript',

    'Tailwind CSS',

    'Node.js',

    'MongoDB',

    'Vercel'

  ],



  features: [

    '📄 Resume Analysis – Analyze resumes and review key details.',

    '🎯 ATS Compatibility – Evaluate resume structure for ATS readability.',

    '🤖 AI-Powered Insights – Get suggestions to improve your resume.',

    '🔐 Secure Authentication – Access personalized resume features.',

    '📱 Responsive Design – Works smoothly on mobile, tablet, and desktop.',

    '🚀 Live Deployment – Deployed on Vercel for easy access.'

  ]

},



'project-two': {

  title: 'Real-Time Chat App',



  desc: 'A full-stack real-time chat app with secure authentication, instant messaging, and image sharing.',



  image: 'chat-app.png',
  gallery: [
    'chat-app.png',
    'chat-app.png',
    'chat-app.png',
    'chat-app.png',
    'chat-app.png'
  ],



  live: 'https://chat-application-real-time766.vercel.app/',



  github: 'https://github.com/PradeepKumar7662/Chat-Application-Real-Time',



  tech: [

    'React',

    'Node.js',

    'Express.js',

    'MongoDB',

    'Socket.IO',

    'Tailwind CSS',

    'Vercel',

    'Railway'

  ],



  features: [

    '💬 Real-Time Messaging – Send and receive messages instantly.',

    '🔐 Secure Authentication – Protected login and signup.',

    '🖼️ Image Sharing – Share images in conversations.',

    '👥 Contacts & Chats – View contacts and manage conversations.',

    '❤️ Message Reactions – React to messages with emojis.',

    '🗑️ Message Deletion – Delete messages for yourself or everyone.',

    '📱 Responsive UI – Smooth experience on mobile and desktop.',

    '🚀 Live Deployment – Frontend on Vercel and backend on Railway.'

  ]

},



 
'project-three': {

  title: 'AI Course Generator',

  desc: 'An AI-powered course creation platform that helps users generate complete, structured online courses with chapters and learning content in seconds using Google Gemini AI. Users can manage their courses, explore learning content, and access premium features through subscriptions.',

  image: 'Course-deshboard.png',

  gallery: [
    'Course-deshboard.png',
    'course-desh.png',
    'course-create.png',
    'course-details.png',
    'course-learn.png',
    'course-chapters.png',
    'course-start.png',
    'course-content.png',
    'course-login.png',
    'course-upgrade.png'


  ],

  live: 'https://ai-course-generatorai.vercel.app/',

  github: 'https://github.com/PradeepKumar7662/AI-Course-Generator.ai',

  tech: [
    'Next.js',
    'React',
    'Tailwind CSS',
    'Gemini AI',
    'Clerk',
    'Neon PostgreSQL',
    'Drizzle ORM',
    'Razorpay',
    'Cloudflare'
  ],

  features: [

    '🤖 AI Course Generation – Generate complete courses automatically using Google Gemini AI.',

    '📚 Structured Learning – Automatically create course chapters and detailed learning content.',

    '🔐 Secure Authentication – User registration and login powered by Clerk.',

    '🗄️ Database Management – Store and manage course information using Neon PostgreSQL and Drizzle ORM.',

    '💳 Pro Subscription – Monthly and yearly subscription plans integrated with Razorpay.',

    '🎨 Dynamic Course Banners – Generate attractive course banners using Cloudflare.',

    '📊 Course Dashboard – Create, manage, explore and access generated courses.',

    '🆓 Free & Pro Plans – Free course generation with premium unlimited access.'
  ]

}
};


var pd = document.getElementById('pd'), pdFromClick = false;

var IC = {

  back: '<svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',

  chev: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',

  code: '<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',

  layers: '<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5"/></svg>',

  ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',

  gh: '<svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',

  star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3-5.6-3.1-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/></svg>',

  cube: '<svg viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/></svg>'

};



function esc(s) {

  return String(s).replace(/[&<>"]/g, function (c) {

    return { '&': '&', '<': '<', '>': '>', '"': '"' }[c];

  });

}



function renderProject(p) {
  var chips = p.tech.map(function (t) { return '<span class="pd-chip">' + IC.cube + esc(t) + '</span>'; }).join('');
  var items = p.features.map(function (f, i) { return '<li style="--i:' + i + '">' + esc(f) + '</li>'; }).join('');
  var pic = p.image
    ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + ' screenshot">'
    : '<div class="pd-ph">' + esc(p.title) + '</div>';

  // Use only screenshot files that are actually listed in this project's gallery.
  var galleryImages = Array.isArray(p.gallery) && p.gallery.length
    ? p.gallery
    : (p.image ? [p.image] : []);
  var galleryCards = galleryImages.map(function (image, i) {
    return '<div class="pd-shot"><img src="' + esc(image) + '" alt="' + esc(p.title) + ' demo screenshot ' + (i + 1) + '" loading="lazy"></div>';
  }).join('');
  // Duplicate the strip once so the CSS animation can loop smoothly.
  var demo = galleryCards
    ? '<section class="pd-demo pd-a" aria-label="Project demo screenshots" style="--d:.75s">' +
        '<div class="pd-demo-heading"><div><span class="pd-demo-kicker">PROJECT PREVIEW</span><h2>Project Demo Screenshots</h2><p>Take a closer look at the project interface.</p></div></div>' +
        '<div class="pd-demo-window"><div class="pd-demo-track">' + galleryCards + galleryCards + '</div></div>' +
      '</section>'
    : '';

  return '' +
    '<div class="pd-top"><div class="pd-wrap">' +
      '<button class="pd-back" id="pd-back" type="button">' + IC.back + 'Back</button>' +
      '<div class="pd-crumb">Projects ' + IC.chev + '<b>' + esc(p.title) + '</b></div>' +
    '</div></div>' +
    '<div class="pd-wrap pd-grid">' +
      '<div class="pd-l">' +
        '<div class="pd-title pd-a" style="--d:.1s">' + esc(p.title) + '</div>' +
        '<div class="pd-bar pd-a" style="--d:.2s"></div>' +
        '<p class="pd-desc pd-a" style="--d:.3s">' + esc(p.desc) + '</p>' +
        '<div class="pd-stats pd-a" style="--d:.4s">' +

  '<div class="pd-stat">' +
    '<div class="pd-ic">' + IC.code + '</div>' +
    '<div>' +
      '<b class="pd-count" data-to="' + p.tech.length + '">0</b>' +
      '<span>Total Technologies</span>' +
    '</div>' +
  '</div>' +

  '<div class="pd-stat">' +
    '<div class="pd-ic p">' + IC.layers + '</div>' +
    '<div>' +
      '<b class="pd-count" data-to="' + p.features.length + '">0</b>' +
      '<span>Key Features</span>' +
    '</div>' +
  '</div>' +

'</div>' +
        '<div class="pd-btns pd-a" style="--d:.5s">' +
          '<a class="pd-btn" href="' + esc(p.live) + '" target="_blank" rel="noopener">' + IC.ext + 'Live Demo</a>' +
          '<a class="pd-btn" href="' + esc(p.github) + '" target="_blank" rel="noopener">' + IC.gh + 'Github</a>' +
        '</div>' +
        '<div class="pd-h pd-a" style="--d:.6s">' + IC.code + 'Technologies Used</div>' +
        '<div class="pd-tech pd-a" style="--d:.65s">' + chips + '</div>' +
      '</div>' +
      '<div class="pd-r">' +
        '<div class="pd-img pd-a" style="--d:.25s">' + pic + '</div>' +
        '<div class="pd-feat pd-a" style="--d:.45s"><div class="pd-fh">' + IC.star + 'Key Features</div><ul>' + items + '</ul></div>' +
      '</div>' +
    '</div>' +
    demo;
}
function openProject(key) {

  var p = PROJECTS[key];

  if (!p) { closeProject(); return; }

  pd.innerHTML = renderProject(p);

  pd.scrollTop = 0;

  void pd.offsetWidth;                                   // restart the animations

  pd.classList.add('open');

  pd.setAttribute('aria-hidden', 'false');

  document.documentElement.style.overflow = 'hidden';    // stop page scroll behind

  document.getElementById('pd-back').focus();

}



function closeProject() {

  pd.classList.remove('open');

  pd.setAttribute('aria-hidden', 'true');

  document.documentElement.style.overflow = '';

}



function goBack() {                                      // back to exactly where you were

  if (pdFromClick) { pdFromClick = false; history.back(); }

  else location.hash = '#portfolio';                     // opened by direct link

}



function routeProject() {                                // URL decides what is shown

  var m = location.hash.match(/^#project\/([\w-]+)/);

  if (m) openProject(m[1]); else closeProject();

}



addEventListener('hashchange', routeProject);

document.addEventListener('click', function (e) {

  if (e.target.closest('[data-project]')) pdFromClick = true;

  if (e.target.closest('#pd-back')) goBack();

});

document.addEventListener('keydown', function (e) {

  if (e.key === 'Escape' && pd.classList.contains('open')) goBack();

});

routeProject();                                          // supports opening via #project/... link





/* ===== SECTION-WISE TEXT ANIMATIONS ===== */

(() => {

  const initTextAnimations = () => {

    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    ).matches;



    if (reducedMotion) return;



    document.body.classList.add('pro-text-animations');



    const groups = [

      {

        section: '#home, #hero, .hero-section',

        selectors: 'h1, .sub',

        animation: 'anim-hero'

      },

      {

        section: '#about',

        selectors: 'h2, .bio, .stats .sc',

        animation: 'anim-about'

      },

      {

        section: '#skills',

        selectors: 'h2, .tk, .skill-card',

        animation: 'anim-skill'

      },

      {

        section: '#portfolio',

        selectors: 'h2, .panel .pc h3, .panel .pc p',

        animation: 'anim-project'

      },

      {

        section: '#portfolio #p1',

        selectors: '.pc.cert h3, .pc.cert p',

        animation: 'anim-certificate'

      },

      {

        section: '#contact',

        selectors: 'h2, p, a',

        animation: 'anim-contact'

      }

    ];



    const animated = new Set();



    groups.forEach((group) => {

      document.querySelectorAll(group.section).forEach((section) => {

        section.querySelectorAll(group.selectors).forEach((element) => {

          // Preserve existing split-text animations.

          if (

            element.closest('nav') ||

            element.matches('[data-split]') ||

            element.closest('[data-split]') ||

            animated.has(element)

          ) {

            return;

          }



          animated.add(element);

          element.classList.add('pro-text-anim', group.animation);



          const siblings = Array.from(

            section.querySelectorAll(group.selectors)

          );



          element.style.setProperty(

            '--text-delay',

            `${Math.min(siblings.indexOf(element), 5) * 90}ms`

          );

        });

      });

    });



    // Reveal only when elements enter the viewport.

    const observer = new IntersectionObserver(

      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add('is-visible');

            observer.unobserve(entry.target);

          }

        });

      },

      {

        threshold: 0.12,

        rootMargin: '0px 0px -35px 0px'

      }

    );



    animated.forEach((element) => observer.observe(element));

  };



  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initTextAnimations,

      { once: true }

    );

  } else {

    initTextAnimations();

  }

})();





/* ===== SECTION DESCRIPTION REVEAL ===== */



document.addEventListener('DOMContentLoaded', () => {

  const sections = [

    { selectors: ['#about'], animation: 'desc-about' },

    { selectors: ['#skills'], animation: 'desc-skills' },

    { selectors: ['#portfolio', '#projects'], animation: 'desc-projects' },

    { selectors: ['#certificates'], animation: 'desc-certificates' },

    { selectors: ['#contact'], animation: 'desc-contact' }

  ];



  const descriptions = new Set();



  sections.forEach(({ selectors, animation }) => {

    selectors.forEach(selector => {

      document.querySelectorAll(selector).forEach(section => {

        section.querySelectorAll('p').forEach(paragraph => {

          if (

            paragraph.closest('nav') ||

            paragraph.closest('.pc.cert') ||

            descriptions.has(paragraph)

          ) return;



          descriptions.add(paragraph);

          paragraph.classList.add('section-desc', animation);

        });

      });

    });

  });



  if (!('IntersectionObserver' in window)) {

    descriptions.forEach(el => el.classList.add('desc-visible'));

    return;

  }



  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('desc-visible');

        observer.unobserve(entry.target);

      }

    });

  }, { threshold: 0.15 });



  descriptions.forEach(el => observer.observe(el));

});





/* ===================================================*

*   PROJECT DETAILS: extra animations + mouse effects*

*   (paste at the VERY BOTTOM of script.js, after the project details code)*

*   =================================================== */

var gx = innerWidth * .6, gy = innerHeight * .3, cx = gx, cy = gy;   // cursor light position

var glowRaf = 0, pdObs = null;

var canHover = matchMedia('(hover:hover)').matches;                 // false on phones





/* ===== STATS COUNTER ANIMATION ===== */

function countTo(b) {

  cancelAnimationFrame(b._r);



  var to = Number(b.dataset.to) || 0;

  var t0 = performance.now();



  (function step(t) {

    var k = Math.min((t - t0) / 1200, 1);



    b.textContent = Math.round(

      to * (1 - Math.pow(1 - k, 3))

    );



    if (k < 1) {

      b._r = requestAnimationFrame(step);

    }

  })(t0);

}





function glowLoop() {                                               // light follows mouse smoothly

  cx += (gx - cx) * .08;

  cy += (gy - cy) * .08;

  var g = pd.querySelector('.pd-glow');

  if (g) g.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';

  glowRaf = requestAnimationFrame(glowLoop);

}



function stopFx() {

  cancelAnimationFrame(glowRaf);

  if (pdObs) { pdObs.disconnect(); pdObs = null; }

}



function enhanceProject() {

  stopFx();



  // footer at the bottom of the details page

  pd.insertAdjacentHTML('beforeend', '<footer class="pd-foot">\u00a9 ' + new Date().getFullYear() + ' - Pradeep Kumar | Full Stack Developer</footer>');



  // light that follows the cursor



  // light that follows the cursor

  var g = document.createElement('div');

  g.className = 'pd-glow';

  pd.insertBefore(g, pd.firstChild);



  // scroll progress line

  var prog = document.createElement('div');

  prog.className = 'pd-prog';

  pd.querySelector('.pd-top').appendChild(prog);



  // elements that get the cursor-following glow

  pd.querySelectorAll('.pd-stat,.pd-feat,.pd-img,.pd-chip,.pd-btn').forEach(function (el) {

    el.setAttribute('data-glow', '');

  });



  // chip order (for one-by-one pop)

  pd.querySelectorAll('.pd-chip').forEach(function (c, i) { c.style.setProperty('--i', i); });



 // Numbers count up from 0

pd.querySelectorAll('.pd-count').forEach(function (b) {

  b.textContent = '0';

});



  // description appears word by word

  var desc = pd.querySelector('.pd-desc');

  desc.classList.remove('pd-a');

  splitWords(desc);



  // animate each block when it scrolls into view (and again when you scroll back)
pdObs = new IntersectionObserver(function (entries) {

  entries.forEach(function (x) {

    var t = x.target;

    var isStats = t.classList.contains('pd-stats');

    if (x.intersectionRatio >= .15) {

      if (!t.classList.contains('in')) {

        t.classList.add('in');

        if (isStats) {

          t.querySelectorAll('.pd-count[data-to]').forEach(countTo);

        }

      }

    } else if (!x.isIntersecting) {

      t.classList.remove('in');

      if (isStats) {

        t.querySelectorAll('.pd-count[data-to]').forEach(function (b) {

          cancelAnimationFrame(b._r);

          b.textContent = '0';

        });

      }

    }

  });

}, { root: pd, threshold: [0, .15] });

pd.querySelectorAll('.pd-a, .pd-desc').forEach(function (el) {

  pdObs.observe(el);

});

  if (canHover) glowLoop(); else g.style.display = 'none';

}



/* run enhanceProject every time a project opens, stop it when closed */

var _openProject = openProject, _closeProject = closeProject;

openProject = function (key) {

  _openProject(key);

  if (pd.classList.contains('open')) enhanceProject();

};

closeProject = function () {

  _closeProject();

  stopFx();

};

if (pd.classList.contains('open')) enhanceProject();                // page opened via #project/... link



/* ---- mouse: card glow + image tilt ---- */

pd.addEventListener('pointermove', function (e) {

  if (e.pointerType !== 'mouse') return;

  gx = e.clientX; gy = e.clientY;



  var el = e.target.closest('[data-glow]');

  if (el) {

    var r = el.getBoundingClientRect();

    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');

    el.style.setProperty('--my', (e.clientY - r.top) + 'px');

  }



  var img = e.target.closest('.pd-img');

  if (img) {

    var b = img.getBoundingClientRect();

    img.style.setProperty('--ry', (((e.clientX - b.left) / b.width - .5) * 10) + 'deg');

    img.style.setProperty('--rx', (-((e.clientY - b.top) / b.height - .5) * 10) + 'deg');

  }

});



pd.addEventListener('pointerout', function (e) {                    // image flat again when mouse leaves

  var img = e.target.closest && e.target.closest('.pd-img');

  if (img && !img.contains(e.relatedTarget)) {

    img.style.setProperty('--rx', '0deg');

    img.style.setProperty('--ry', '0deg');

  }

});



/* ---- top line shows how far you scrolled ---- */

pd.addEventListener('scroll', function () {

  var p = pd.querySelector('.pd-prog');

  if (p) p.style.width = (pd.scrollTop / (pd.scrollHeight - pd.clientHeight || 1) * 100) + '%';

}, { passive: true });



/* ===================================================*

*   PROJECT DETAILS: NEW text animation*

*   (paste at the VERY BOTTOM of script.js)*

*   =================================================== */

function alignTitle() {                                    // makes the gradient flow across all letters

  var t = pd.querySelector('.pd-title.fx');

  if (!t) return;

  var tr = t.getBoundingClientRect();

  t.querySelectorAll('.ch').forEach(function (c) {

    var r = c.getBoundingClientRect();

    c.style.setProperty('--x', (r.left - tr.left) + 'px');

    c.style.setProperty('--w', tr.width + 'px');

  });

}



function fancyText() {

  // project name -> letters

  var t = pd.querySelector('.pd-title');

  if (t && !t.classList.contains('fx')) {

    var text = t.textContent, n = 0, html = '';

    text.split(' ').forEach(function (word, wi, all) {

      html += '<span class="tw">';

      word.split('').forEach(function (ch) {

        html += '<span class="ch" style="--i:' + (n++) + '">' + esc(ch) + '</span>';

      });

      html += '</span>' + (wi < all.length - 1 ? ' ' : '');

      n++;                                                 // tiny pause between words

    });

    t.innerHTML = html;

    t.classList.add('fx');

    t.setAttribute('aria-label', text);

    alignTitle();

  }



  // description -> words

  var d = pd.querySelector('.pd-desc');

  if (d && !d.querySelector('.dw')) {

    d.innerHTML = d.textContent.trim().split(/\s+/).map(function (w, i) {

      return '<span class="dw" style="--i:' + i + '">' + esc(w) + '</span>';

    }).join(' ');

  }

}



var _enhanceProject = enhanceProject;

enhanceProject = function () {

  _enhanceProject();

  fancyText();

};

if (pd.classList.contains('open')) fancyText();            // page opened via #project/... link

addEventListener('resize', alignTitle);







// emailjs.init({

//   publicKey: "saFW4l9lTV3-ocQ39"

// });



// const contactForm = document.getElementById("contact-form");

// const contactButton = document.getElementById("send");

// const contactStatus = document.getElementById("contact-status");



// contactForm.addEventListener("submit", async function (event) {

//   event.preventDefault();



//   const buttonText = contactButton.querySelector("span");



//   contactButton.disabled = true;

//   buttonText.textContent = "Sending...";

//   contactStatus.textContent = "";



//   try {

//     await emailjs.sendForm(

//       "service_coctpgn",

//       "__ejs-test-mail-service__",

//       contactForm

//     );



//     contactStatus.textContent = "Message sent successfully!";

//     contactForm.reset();

//   } catch (error) {

//     console.error("Email sending failed:", error);

//     contactStatus.textContent =

//       "Message could not be sent. Please try again.";

//   } finally {

//     contactButton.disabled = false;

//     buttonText.textContent = "Send Message";

//   }

// });


/* /* ===================================================
   PROJECT DEMO GALLERY – JS  (v2 look)
   Isko script.js ke SABSE NEECHE paste karo.
   HTML alag se nahi chahiye: har project ki images alag hoti hain,
   isliye gallery ka HTML yahin se apne aap ban jata hai.
   Images script.js ke PROJECTS me `gallery: [...]` se aati hain.
   =================================================== */
(function () {
  const DELAY = 4500; // autoplay speed (ms). CSS me bhi 4500ms hai (demoFill)

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ARROW_L = '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>';
  const ARROW_R = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';

  /* ---------- 1) HTML ---------- */
  window.demoGalleryHTML = function (demos, name) {
    if (!demos || !demos.length) return '';
    const items = demos.map((d) => (typeof d === 'string' ? { src: d, caption: '' } : d));
    const slides = items.map((d, i) => `
      <figure class="demo__slide">
        <div class="demo__chrome"><i></i><i></i><i></i><span>${esc(name || 'project')}</span></div>
        <div class="demo__imgwrap"><img src="${esc(d.src)}" alt="${esc((name || 'Project') + ' demo ' + (i + 1))}" loading="lazy" draggable="false"></div>
        <figcaption>${esc(d.caption || '')}</figcaption>
      </figure>`).join('');

    return `
    <div class="demo${items.length < 2 ? ' demo--single' : ''}" role="region" aria-label="Project demo screenshots">
      <div class="demo__head">
        <h2 class="demo__title">Project Demo</h2>
        <p class="demo__sub">Swipe, use the arrows, or click an image to view it full screen.</p>
      </div>
      <div class="demo__stage">
        <button class="demo__btn demo__btn--prev" type="button" aria-label="Previous image">${ARROW_L}</button>
        <div class="demo__track" tabindex="0">${slides}</div>
        <button class="demo__btn demo__btn--next" type="button" aria-label="Next image">${ARROW_R}</button>
        <div class="demo__progress"><span></span></div>
      </div>
      <div class="demo__bar">
        <span class="demo__count"><b class="cur">1</b> / ${items.length}</span>
        <div class="demo__thumbs"></div>
        <button class="demo__play" type="button" aria-label="Pause slideshow">
          <svg class="i-pause" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
          <svg class="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>
    </div>`;
  };

  /* ---------- 2) Fullscreen viewer ---------- */
  function getLightbox() {
    let lb = document.getElementById('demoLb');
    if (lb) return lb;
    lb = document.createElement('div');
    lb.id = 'demoLb';
    lb.className = 'demo-lb';
    lb.innerHTML = '<button type="button" aria-label="Close">&times;</button><img alt="">';
    document.body.appendChild(lb);
    const close = () => lb.classList.remove('is-open');
    lb.addEventListener('click', close);
    // Esc: lightbox khula ho to sirf wahi band ho, project page nahi
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lb.classList.contains('is-open')) { e.stopPropagation(); close(); }
    }, true);
    return lb;
  }

  /* ---------- 3) Slider logic ---------- */
  window.initDemoGallery = function (root) {
    if (!root) return;
    const track = root.querySelector('.demo__track');
    const slides = Array.from(track.querySelectorAll('.demo__slide'));
    const n = slides.length;
    const prev = root.querySelector('.demo__btn--prev');
    const next = root.querySelector('.demo__btn--next');
    const thumbsEl = root.querySelector('.demo__thumbs');
    const curEl = root.querySelector('.demo__count .cur');
    const prog = root.querySelector('.demo__progress span');
    const playBtn = root.querySelector('.demo__play');
    const pdEl = root.closest('.pd');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let index = 0, timer = null, moved = false;
    let playing = !reduce && n > 1, visible = false, held = false;

    const thumbs = slides.map((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'demo__thumb';
      b.setAttribute('aria-label', 'Show image ' + (i + 1));
      b.innerHTML = '<img src="' + s.querySelector('img').getAttribute('src') + '" alt="">';
      b.addEventListener('click', () => { goTo(i); schedule(); });
      thumbsEl.appendChild(b);
      return b;
    });

    const slideLeft = (i) => slides[i].offsetLeft - (track.clientWidth - slides[i].clientWidth) / 2;

    function nearest() {
      const c = track.scrollLeft + track.clientWidth / 2;
      let best = 0, dist = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - c);
        if (d < dist) { dist = d; best = i; }
      });
      return best;
    }

    function update() {
      curEl.textContent = index + 1;
      prev.disabled = index === 0;
      next.disabled = index === n - 1;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
      thumbs.forEach((t, i) => t.classList.toggle('is-active', i === index));
      const a = thumbs[index];
      thumbsEl.scrollTo({ left: a.offsetLeft - thumbsEl.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' });
    }

    function goTo(i) {
      index = Math.max(0, Math.min(n - 1, i));
      track.scrollTo({ left: slideLeft(index), behavior: reduce ? 'auto' : 'smooth' });
      update();
    }

    function restartBar() { prog.classList.remove('run'); void prog.offsetWidth; }
    function schedule() {
      clearInterval(timer);
      restartBar();
      if (!(playing && visible && !held)) return;
      prog.classList.add('run');
      timer = setInterval(() => {
        if (!root.isConnected) { clearInterval(timer); return; }
        if (pdEl && !pdEl.classList.contains('open')) return; // details page band hai
        goTo(index === n - 1 ? 0 : index + 1);
        restartBar();
        prog.classList.add('run');
      }, DELAY);
    }

    playBtn.addEventListener('click', () => {
      playing = !playing;
      playBtn.classList.toggle('is-paused', !playing);
      playBtn.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
      schedule();
    });
    if (!playing) playBtn.classList.add('is-paused');

    prev.addEventListener('click', () => { goTo(index - 1); schedule(); });
    next.addEventListener('click', () => { goTo(index + 1); schedule(); });

    // mouse / touch rakhne par autoplay ruke
    root.addEventListener('mouseenter', () => { held = true; schedule(); });
    root.addEventListener('mouseleave', () => { held = false; schedule(); });
    root.addEventListener('touchstart', () => { held = true; schedule(); }, { passive: true });
    root.addEventListener('touchend', () => setTimeout(() => { held = false; schedule(); }, 2500), { passive: true });

    let st;
    track.addEventListener('scroll', () => {
      clearTimeout(st);
      st = setTimeout(() => { index = nearest(); update(); }, 70);
    });

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); schedule(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); schedule(); }
    });

    // mouse drag (desktop)
    let down = false, sx = 0, ss = 0;
    const cleanup = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    function onMove(e) {
      if (!root.isConnected) { cleanup(); return; }
      if (!down) return;
      const dx = e.pageX - sx;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = ss - dx;
    }
    function onUp() {
      if (!root.isConnected) { cleanup(); return; }
      if (!down) return;
      down = false;
      track.classList.remove('is-dragging');
      if (moved) { goTo(nearest()); schedule(); }
    }
    track.addEventListener('mousedown', (e) => {
      down = true; moved = false; sx = e.pageX; ss = track.scrollLeft;
      track.classList.add('is-dragging');
    });
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    // image click: side wali -> center me, center wali -> fullscreen
    slides.forEach((s, i) => {
      s.querySelector('img').addEventListener('click', (e) => {
        if (moved) return;
        if (i !== index) { goTo(i); schedule(); return; }
        const lb = getLightbox();
        lb.querySelector('img').src = e.target.currentSrc || e.target.src;
        lb.classList.add('is-open');
      });
    });

    // screen par aate hi reveal + autoplay, bahar jate hi ruk jaye
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        visible = en.isIntersecting;
        if (visible) {
          root.classList.add('is-visible');
          track.style.scrollBehavior = 'auto';
          track.scrollLeft = slideLeft(index);
          track.style.scrollBehavior = '';
        }
        schedule();
      });
    }, { root: pdEl || null, threshold: 0.2 });
    io.observe(root);

    window.addEventListener('resize', function onResize() {
      if (!root.isConnected) { window.removeEventListener('resize', onResize); return; }
      goTo(index);
    });

    update();
  };

  /* ---------- 4) Project page me apne aap jud jata hai ----------
     openProject() ko wrap karta hai. Existing code me kuch badalna nahi. */
  function addGallery(key) {
    const pdEl = document.getElementById('pd');
    const projects = window.PROJECTS;
    if (!pdEl || !projects || !projects[key] || !pdEl.classList.contains('open')) return;

    const p = projects[key];
    const images = Array.isArray(p.gallery) && p.gallery.length ? p.gallery : (p.image ? [p.image] : []);

    // purana auto-scroll demo (script.js wala) ya pichla gallery hata do
    pdEl.querySelectorAll('.pd-demo, .demo').forEach((el) => el.remove());

    const html = window.demoGalleryHTML(images, p.title);
    if (!html) return;

    const foot = pdEl.querySelector('.pd-foot');
    if (foot) foot.insertAdjacentHTML('beforebegin', html);
    else pdEl.insertAdjacentHTML('beforeend', html);

    window.initDemoGallery(pdEl.querySelector('.demo'));
  }

  const prevOpen = window.openProject;
  if (typeof prevOpen === 'function') {
    window.openProject = function (key) {
      prevOpen.apply(this, arguments);
      addGallery(key);
    };
    const m = location.hash.match(/^#project\/([\w-]+)/);
    if (m) addGallery(m[1]); // page seedha #project/... link se khula ho to
  } else {
    console.warn('demo-gallery: openProject nahi mila. Ye code script.js ke sabse neeche hona chahiye.');
  }
})();