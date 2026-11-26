// Projects as listed on behance.net/redouanemeziane (Nov 2026).
const B = 'https://www.behance.net/gallery/';
const projects = [
  ['Visual Crew Promotional Teaser', '240956661/Visual-Crew-Promotional-Teaser', 'visual-crew'],
  ['Super Mario Bros Animation', '240935605/Super-Mario-Bros-Animation', 'mario'],
  ['Djezzy 5G', '240934321/Djezzy-5G', 'djezzy'],
  ['Showreel', '240335579/Showreel', 'showreel'],
  ['Algeria Game Challenge X', '204215329/Algeria-Game-Challenge-X', 'agcx'],
  ['Social Media Reels', '217595435/Social-Media-Reels', 'social-reels'],
  ['Animated Posts', '240334993/Animated-Posts', 'animated-posts'],
  ['Full Motion Reels', '230311947/Full-motion-Reels', 'full-motion'],
  ['Logo Animations', '208161505/Logo-Animations', 'logo-anim'],
  ['Reels — Edits', '214896521/REELS-edits', 'reels-edits'],
];

document.getElementById('grid').innerHTML = projects.map(([t, p, img], i) => `
  <a class="tile" href="${B + p}" target="_blank" rel="noopener">
    <img src="img/${img}.png" alt="${t}" loading="lazy" width="404" height="316">
    <span class="num">${String(i + 1).padStart(2, '0')}</span>
    <span class="name">${t}</span>
  </a>`).join('');

document.getElementById('layer-list').innerHTML = projects
  .map(([t, p]) => `<li><a href="${B + p}" target="_blank" rel="noopener">${t}</a></li>`).join('');

document.getElementById('y').textContent = new Date().getFullYear();
