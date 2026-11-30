/* 보육 업무 수첩: 보육사업안내 메뉴와 첫 화면 크기 조정 */
(() => {
  'use strict';
  const app = document.getElementById('app');
  if (!app) return;

  const style = document.createElement('style');
  style.textContent = `
    .hero:not(.compact) { min-height: 135px; padding: 22px 28px; gap: 7px; }
    .hero:not(.compact) h1 { font-size: clamp(1.8rem, 4vw, 2.65rem); }
    .guide-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 14px 0; }
    .guide-label { display: inline-block; padding: 9px 14px; border-radius: 8px; background: var(--deep); color: white; cursor: pointer; }
    .guide-label:focus-within { outline: 3px solid #338675; outline-offset: 3px; }
    .guide-file { max-width: 100%; }
    .guide-frame { display: block; width: 100%; height: 75vh; min-height: 420px; border: 1px solid var(--line); border-radius: 8px; }
    .guide-note { margin-top: 10px; }
    @media (max-width: 430px) {
      .hero:not(.compact) { min-height: 112px; padding: 16px 18px; }
      .hero:not(.compact) h1 { font-size: 1.8rem; }
      .guide-frame { height: 60vh; min-height: 320px; }
    }
  `;
  document.head.appendChild(style);
  let pdfUrl = null;
  function releasePdf() {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    pdfUrl = null;
  }
  function updateGuide() {
    const view = location.hash.slice(1);
    if (view === 'guide') {
      releasePdf();
      app.innerHTML = `
        <a class="back" href="#home">← 업무 수첩</a>
        <section class="hero compact"><h1>보육사업안내</h1><p>보육사업안내 PDF를 열어 업무에 참고합니다.</p></section>
        <section class="panel">
          <h2>보육사업안내 PDF 보기</h2>
          <p class="muted">공식 보육사업안내 PDF를 PC에서 선택해 주세요. 적용 연도와 최신 개정 여부를 확인해 주세요.</p>
          <div class="guide-actions">
            <label class="guide-label">PDF 파일 선택 <input class="guide-file" type="file" accept="application/pdf,.pdf" aria-label="보육사업안내 PDF 파일 선택"></label>
            <span id="guide-name" class="muted">선택된 파일이 없습니다.</span>
          </div>
          <p class="fine">선택한 파일은 브라우저에서만 열리며 서버로 전송하거나 저장하지 않습니다. 화면을 나가면 다시 선택해 주세요.</p>
          <div id="guide-content"></div>
        </section>`;
      const input = app.querySelector('.guide-file');
      const filename = document.getElementById('guide-name');
      const content = document.getElementById('guide-content');
      input.addEventListener('change', () => {
        releasePdf();
        content.replaceChildren();
        const file = input.files && input.files[0];
        if (!file) { filename.textContent = '선택된 파일이 없습니다.'; return; }
        if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
          filename.textContent = 'PDF 파일을 선택해 주세요.';
          input.value = '';
          return;
        }
        filename.textContent = file.name;
        pdfUrl = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = pdfUrl;
        link.target = '_blank';
        link.rel = 'noopener';
        link.className = 'back';
        link.textContent = 'PDF를 새 창에서 열기';
        const note = document.createElement('p');
        note.className = 'fine guide-note';
        note.textContent = '화면에 표시되지 않으면 위의 새 창 열기를 이용해 주세요.';
        const frame = document.createElement('iframe');
        frame.className = 'guide-frame';
        frame.title = '선택한 보육사업안내 PDF';
        frame.src = pdfUrl;
        content.append(link, note, frame);
      });
      return;
    }
    releasePdf();
    if (view !== '' && view !== 'home') return;
    const tiles = app.querySelector('.tiles');
    if (!tiles || tiles.querySelector('[href="#guide"]')) return;
    const tile = document.createElement('a');
    tile.className = 'tile';
    tile.href = '#guide';
    tile.innerHTML = '<span class="tile-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 7h4M3 12h4M3 17h4m5-9h5m-5 4h5"/></svg></span><h2>보육사업안내</h2><p>보육사업안내 PDF 열어 보기</p><strong>안내서 확인하기</strong>';
    tiles.appendChild(tile);
  }
  window.addEventListener('hashchange', updateGuide);
  window.addEventListener('pagehide', releasePdf);
  updateGuide();
})();
