const $ = s => document.querySelector(s);
const fill = (id, list, fn) => $(id).innerHTML = list.map(fn).join('');
fill('#projects', DATA.projects, ([n, c, url, img, d]) => `<a class="card project reveal" ${url ? `href="${url}" target="_blank"` : ''}><img src="${img}" alt="${n} design preview"><div class="info"><strong>${n}</strong><small>${c}</small><small>${d}</small>${url ? '<span>View project →</span>' : ''}</div></a>`);
fill('#expList', DATA.experience, ([y, r, c, d]) => `<article class="reveal"><small>${y}</small><h3>${r}</h3><strong>${c}</strong><p>${d}</p></article>`);
fill('#serviceList', DATA.services, ([t, n, d]) => `<article class="card pad reveal"><small>${t}</small><h3>${n}</h3><p>${d}</p><a href="#contact">Ask for a quote</a></article>`);
fill('#techList', DATA.tech, t => `<div><b>${t.slice(0, 2)}</b>${t}</div>`);
if (DATA.testimonials.length) {
  $('#reviews').hidden = false;
  fill('#reviewList', DATA.testimonials, ([q, n, r]) => `<article class="card pad quote reveal"><p><em>${q}</em></p><strong>${n}</strong><br><small>${r}</small></article>`);
}
fill('#social', Object.entries(DATA.social), ([n, u]) => `<a href="${u}">${n}</a>`);
document.querySelectorAll('.mail').forEach(a => a.href = 'mailto:' + DATA.email);
$('#year').textContent = new Date().getFullYear();
const menu = $('#menu'), links = $('#links');
const toggle = open => { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => toggle(!links.classList.contains('open'));
links.onclick = () => toggle(false);
addEventListener('mousemove', e => Object.assign($('.glow').style, { left: e.clientX + 'px', top: e.clientY + 'px' }));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }));
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Typing effect
const roles = ['Full Stack Web Developer', 'WordPress Developer', 'React Developer', 'AI Prompt Expert'];
let ri = 0, ci = 0, step = 1;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
(function type() {
  if (still) return;
  $('#typed').textContent = roles[ri].slice(0, ci += step);
  let wait = step > 0 ? 80 : 35;
  if (ci === roles[ri].length) { step = -1; wait = 1600; }
  else if (ci === 0) { step = 1; ri = (ri + 1) % roles.length; }
  setTimeout(type, wait);
})();
// AI neural network background
const cv = $('#net'), x = cv.getContext('2d');
let dots = [];
function size() {
  cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
  dots = Array.from({ length: Math.min(90, cv.width / 16) | 0 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, a: Math.random() - .5, b: Math.random() - .5 }));
}
function draw() {
  x.clearRect(0, 0, cv.width, cv.height);
  dots.forEach((d, i) => {
    d.x += d.a * .5; d.y += d.b * .5;
    if (d.x < 0 || d.x > cv.width) d.a *= -1;
    if (d.y < 0 || d.y > cv.height) d.b *= -1;
    x.fillStyle = '#a855f7'; x.fillRect(d.x, d.y, 2, 2);
    dots.slice(i + 1).forEach(e => {
      const k = Math.hypot(d.x - e.x, d.y - e.y);
      if (k < 130) { x.strokeStyle = `rgba(168,85,247,${(1 - k / 130) * .35})`; x.beginPath(); x.moveTo(d.x, d.y); x.lineTo(e.x, e.y); x.stroke(); }
    });
  });
  if (!still) requestAnimationFrame(draw);
}
addEventListener('resize', () => { size(); if (still) draw(); });
size(); draw();
