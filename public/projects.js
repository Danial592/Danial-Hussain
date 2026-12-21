// Live websites. Naya project: [category, name, link]
(() => {
  const sites = [
    ['Park', 'Mountain Top Park', 'https://mountaintoppark.com/'],
    ['IT', 'NovaMind SMC', 'https://novamindsmc.com/'],
    ['Spa', 'Bare Face by Rozi', 'https://barefacebyrozi.com/'],
    ['Tax services', 'Rideshare Tax', 'https://rideshare.tax/'],
    ['Real estate', 'Fulton Property Rentals', 'https://fultonpropertyrentals.com/']
  ];
  document.head.insertAdjacentHTML('beforeend', `<style>
.filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px}
.filters button{background:none;color:#f5f5f5;border:1px solid #242424;border-radius:99px;padding:8px 18px;font:600 12px Sora,sans-serif;cursor:pointer}
.filters button[aria-pressed=true]{background:#1e9bff;border-color:#1e9bff}
.sites{display:grid;grid-template-columns:repeat(3,1fr);gap:32px 18px;margin-bottom:64px}
.site[hidden]{display:none}
.frame{border:1px solid #242424;border-radius:10px;overflow:hidden;background:#161616;transition:.2s}
.frame b{display:block;text-align:center;padding:5px;font:10px 'JetBrains Mono',monospace;color:#8a8a8a}
.frame img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;object-position:top}
.site:hover .frame{border-color:#1e9bff;box-shadow:0 0 40px #1e9bff33;translate:0 -4px}
.site small{display:block;margin-top:12px}.site strong{display:flex;justify-content:space-between}
@media(max-width:1000px){.sites{grid-template-columns:1fr 1fr}}
@media(max-width:650px){.sites{grid-template-columns:1fr}}
</style>`);
  const cats = ['All', ...new Set(sites.map(s => s[0]))];
  const cards = sites.map(([c, n, url]) => `<a class="site" data-cat="${c}" href="${url}" target="_blank" rel="noopener">
<div class="frame"><b>${new URL(url).hostname}</b><img loading="lazy" alt="${n} website" src="https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=900&h=675"></div>
<small>${c}</small><strong>${n}<span>↗</span></strong></a>`).join('');
  document.querySelector('#work h2').insertAdjacentHTML('afterend',
    `<div class="filters">${cats.map(c => `<button aria-pressed="${c === 'All'}">${c}</button>`).join('')}</div><div class="sites">${cards}</div>`);
  const bar = document.querySelector('.filters');
  bar.onclick = e => {
    if (e.target.tagName !== 'BUTTON') return;
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === e.target));
    document.querySelectorAll('.site').forEach(s => s.hidden = e.target.textContent !== 'All' && s.dataset.cat !== e.target.textContent);
  };
})();
