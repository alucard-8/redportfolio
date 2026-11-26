// All projects, titles and media come from behance.net/redouanemeziane (Nov 2026).
const G = 'https://www.behance.net/gallery/';
const v = (id, p) => ({ v: `media/${p}-${id}.mp4`, poster: `media/${p}-${id}.jpg` });
const i = (f, p) => ({ i: `media/${p}-${f}` });

const projects = [
  { t: 'Visual Crew Promotional Teaser', url: '240956661/Visual-Crew-Promotional-Teaser', media: [
    v('4_yboqfoX2j', 'visualcrew'),
    i('23f49e240956661.694a73cda89b6.gif', 'visualcrew'), i('600deb240956661.694a73cda7abd.gif', 'visualcrew'),
    i('b275a1240956661.694a73cda75e7.gif', 'visualcrew'), i('bc1576240956661.694a73cda7ecf.gif', 'visualcrew'),
    i('7f154b240956661.694b05e196bc7.webp', 'visualcrew'), i('08a948240956661.694afc80eb859.webp', 'visualcrew'),
    i('8afab0240956661.694b0551c2ea3.png', 'visualcrew')] },
  { t: 'Super Mario Bros Animation', url: '240935605/Super-Mario-Bros-Animation', media: [
    v('R3YZqa4Qdr5', 'mario'),
    i('83f868240935605.6949fa98411e3.gif', 'mario'), i('77579f240935605.6949fa9841957.gif', 'mario'),
    i('74c220240935605.6949fa9842076.gif', 'mario'), i('70376e240935605.6949fa98429c6.gif', 'mario'),
    i('bb7a31240935605.694b0e637325a.png', 'mario'), i('f0505a240935605.694b0e637241a.png', 'mario'),
    i('445810240935605.694b0e6371657.png', 'mario')] },
  { t: 'Djezzy 5G', url: '240934321/Djezzy-5G', media: [
    v('9DjM6EvG6fp', 'djezzy'),
    i('326e8b240934321.694b0a553d63d.png', 'djezzy'), i('e86d55240934321.694b0a553e26d.png', 'djezzy'),
    i('fb0259240934321.694b0a553ed48.png', 'djezzy')] },
  { t: 'Algeria Game Challenge X', url: '204215329/Algeria-Game-Challenge-X', media: [
    v('FtxkwSvPawb', 'agcx'), v('8D8eDnG4Huw', 'agcx'), v('7b6sb6bAEwI', 'agcx')] },
  { t: 'Social Media Reels', url: '217595435/Social-Media-Reels', media: [v('Tb8nDsQgWhU', 'social')] },
  { t: 'Full Motion Reels', url: '230311947/Full-motion-Reels', media: [v('NJzPSrofRtg', 'fullmotion')] },
  { t: 'Reels — Edits', url: '214896521/REELS-edits', media: [v('Hr_JSogHFbj', 'reels'), v('C9HqiigjCMx', 'reels')] },
  { t: 'Logo Animations', url: '208161505/Logo-Animations', media: [
    v('5_9hBS4P3h4', 'logo'), v('9gVQt8hIAft', 'logo'), v('8YQpkrGyCZF', 'logo'),
    i('5e5927208161505.693c079e2c07b.png', 'logo'), i('a8b79c208161505.693c079e2cbfa.png', 'logo'),
    i('4f0f72208161505.693c079e2ba7a.png', 'logo'), i('d52581208161505.693c079e2c533.png', 'logo')] },
  { t: 'Animated Posts', url: '240334993/Animated-Posts', media: [{ i: 'media/animatedposts-cover.png' }] },
];

const pad = n => String(n).padStart(2, '0');
const cover = p => p.media[0].poster || p.media[0].i;
const nVid = p => p.media.filter(x => x.v).length;
const count = p => {
  const vids = nVid(p), imgs = p.media.length - vids;
  return [vids && `${vids} video${vids > 1 ? 's' : ''}`, imgs && `${imgs} still${imgs > 1 ? 's' : ''}`].filter(Boolean).join(' · ');
};
const el = x => x.v
  ? `<video src="${x.v}" poster="${x.poster}" muted loop playsinline preload="none"></video>`
  : `<img src="${x.i}" alt="" loading="lazy">`;

// SD-card index
document.getElementById('sd').innerHTML = projects.map((p, n) => `
  <a class="sd" href="#sc${n + 1}" style="--tilt:${(n % 3 - 1) * 2}deg">
    <span class="lock">Lock ▸</span>
    <span class="sd-label">
      <span class="sd-top">SC${pad(n + 1)}</span>
      <img src="${cover(p)}" alt="" loading="lazy">
      <span class="sd-name">${p.t}</span>
      <span class="sd-cap">${count(p)}</span>
    </span>
  </a>`).join('');

// Scenes: clapperboard header, lead video, stills on a film strip
document.getElementById('scenes').innerHTML = projects.map((p, n) => {
  const [lead, ...rest] = p.media;
  return `<section class="scene" id="sc${n + 1}">
    <div class="clap">
      <div class="clap-bar" aria-hidden="true"></div>
      <div class="slate">
        <div class="prod"><b>PROD.</b><h2>${p.t}</h2></div>
        <div class="cells">
          <div><b>SCENE</b><span>${pad(n + 1)}</span></div>
          <div><b>TAKE</b><span>${p.media.length}</span></div>
          <div><b>ROLL</b><span>${nVid(p) ? 'MOTION' : 'STILLS'}</span></div>
        </div>
      </div>
    </div>
    <div class="lead">${el(lead)}${lead.v ? '<p class="hand">tap for sound ↗</p>' : ''}</div>
    ${rest.length ? `<div class="film">${rest.map(x => `<figure class="frame">${el(x)}</figure>`).join('')}</div>` : ''}
    <a class="case" href="${G + p.url}" target="_blank" rel="noopener">// Full case study on Behance ↗</a>
  </section>`;
}).join('');

// Editor timeline at the bottom: one clip per project, click to jump
const track = document.getElementById('track');
track.insertAdjacentHTML('beforeend', projects.map((p, n) =>
  `<a href="#sc${n + 1}" style="flex:${p.media.length + 2}" title="${p.t}">${p.t}</a>`).join(''));

document.getElementById('ticker').textContent =
  (projects.map(p => p.t).join('  ✦  ') + '  ✦  ').repeat(2);

// Videos play only while on screen, to save battery and bandwidth.
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
}), { threshold: 0.25 });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll(still ? '.scene video' : '.scene video, .hero-vid').forEach(vid => io.observe(vid));

document.addEventListener('click', e => {
  const vid = e.target.closest('.scene video');
  if (vid) vid.muted = !vid.muted;
});

const hero = document.querySelector('.hero-vid'), snd = document.getElementById('sound');
snd.onclick = () => { hero.muted = !hero.muted; snd.textContent = hero.muted ? 'Sound off' : 'Sound on'; };

// Timecode and playhead follow scroll position (25 fps).
const tc = document.getElementById('tc'), ph = document.getElementById('ph');
let ticking = false;
const onScroll = () => {
  ticking = false;
  const f = Math.round(scrollY / 4), s = Math.floor(f / 25);
  tc.textContent = `00:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f % 25)}`;
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  ph.style.transform = `translateX(${scrollY / max * track.clientWidth}px)`;
};
addEventListener('scroll', () => { if (!ticking) ticking = true, requestAnimationFrame(onScroll); }, { passive: true });
onScroll();

if (still) hero.removeAttribute('autoplay'), hero.pause();
document.getElementById('y').textContent = new Date().getFullYear();
