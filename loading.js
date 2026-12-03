/* Figma 939:44343: home skeleton, shared by first load and home navigation. */
(() => {
  const titles = ['Phim Mới Đổ Bộ','Đường Đua Phim Bộ','Vũ Trụ Rộng Lắm, Xem Đi Rồi Biết','Đã Bật Phim Là Không Ngồi Yên','Tim Có Chủ Chưa? Phim Có Rồi!','Xem Một Lần, Nghĩ Cả Đêm'];
  const block = (kind, phase = -1) => `<div class="loading-block ${kind}${phase < 0 ? '' : ' loading-phase-' + phase}"></div>`;
  const banners = () => `<div class="loading-banners">${block('loading-banner')}${block('loading-banner')}</div>`;
  let overlay, generation = 0, previousRoute, started = 0;
  function show() {
    if (overlay) return;
    started = performance.now();
    overlay = document.createElement('div');
    overlay.id = 'pageLoading';
    overlay.innerHTML = `<span class="loading-status" role="status">Đang tải phim…</span><div aria-hidden="true"><div class="loading-header"><img src="assets/loading-logo.png" alt="" width="112" height="48">${block('loading-menu')}${block('loading-search')}</div>${block('loading-hero',0)}<div class="loading-content"><h2>Tối nay xem gì ?</h2><div class="loading-categories">${[1,2,3,4,0,1].map(n=>block('loading-category',n)).join('')}</div>${banners()}${titles.map((title,row)=>`<section class="loading-section"><h2>${title}</h2><div class="loading-row">${[2,1,0,4,3,2,1,0].map(n=>`<div class="loading-card">${block('loading-poster',n)}${block('loading-caption')}</div>`).join('')}</div></section>${row < titles.length-1 ? banners() : ''}`).join('')}</div></div>`;
    document.body.append(overlay);
    document.documentElement.classList.add('page-loading');
    document.getElementById('main')?.setAttribute('aria-busy','true');
  }
  function hide() {
    overlay?.remove(); overlay = null;
    document.documentElement.classList.remove('page-loading');
    document.getElementById('main')?.removeAttribute('aria-busy');
  }
  const homeRoute = route => !route || route === 'home' || route === 'sponsor' || route === 'loading';
  window.syncPageLoading = () => {
    const route = location.hash.slice(1).split('?')[0];
    const token = ++generation;
    if (!homeRoute(route)) { previousRoute = route; hide(); return; }
    const shouldShow = overlay || !homeRoute(previousRoute ?? 'initial') || route === 'loading';
    previousRoute = route;
    if (!shouldShow) return;
    show();
    if (route === 'loading') return; // Shareable design preview; normal pages finish automatically.
    const images = [...document.querySelectorAll('#main img')].filter(img => img.getBoundingClientRect().top < innerHeight + 200);
    const ready = Promise.allSettled(images.map(img => img.decode ? img.decode() : Promise.resolve()));
    const minimum = new Promise(resolve => setTimeout(resolve, Math.max(0, 650 - (performance.now() - started))));
    Promise.all([Promise.race([ready,new Promise(resolve=>setTimeout(resolve,5000))]),minimum]).then(()=>{
      if (token === generation) hide();
    });
  };
  if (homeRoute(location.hash.slice(1).split('?')[0])) show();
  // A script/image failure must never trap visitors behind the loading state.
  setTimeout(()=>{if(location.hash.split('?')[0] !== '#loading') hide();},8000);
})();
