(function (){
  // Note popup removed per user request.

  // --- Mobile-only warning: shows once per tab session when on mobile devices ---
  function isLikelyMobile() {
    try {
      if (typeof navigator === 'object' && navigator.userAgent) {
        if (/Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) return true;
      }
    } catch (e) {}
    try {
      if (window.matchMedia && window.matchMedia('(max-width: 820px)').matches) return true;
    } catch (e) {}
    return false;
  }

  function showMobileWarning() {
    try {
      if (sessionStorage.getItem('mobileWarningSeen')) return;
    } catch (e) {}

    if (!isLikelyMobile()) return;

    const overlay = document.createElement('div');
    overlay.id = 'mobile-warning-overlay';
    Object.assign(overlay.style, {
      position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.5)', display: 'flex',
      alignItems: 'center', justifyContent: 'center', zIndex: 999999, padding: '20px'
    });

    const card = document.createElement('div');
    Object.assign(card.style, {
      width: 'min(520px, 94%)', background: '#fffaf0', borderRadius: '12px', padding: '18px',
      boxShadow: '0 20px 50px rgba(0,0,0,0.35)', fontFamily: 'Arial, Helvetica, sans-serif', color: '#2a1b3a',
      borderLeft: '6px solid #6c24b0'
    });

    const title = document.createElement('div');
    title.textContent = 'Notice';
    Object.assign(title.style, { fontWeight: 800, background: '#6c24b0', color: '#FFD24A', display: 'inline-block', padding: '6px 10px', borderRadius: '6px', marginBottom: '10px' });

    const msg = document.createElement('p');
    msg.textContent = 'This website is not optimized for mobile devices. For the best experience, please visit this site on a desktop or laptop. You may continue, but some features or layouts may appear broken on small screens.';
    Object.assign(msg.style, { margin: '8px 0 14px 0', lineHeight: '1.45' });

    const actions = document.createElement('div');
    Object.assign(actions.style, { display: 'flex', justifyContent: 'flex-end', gap: '10px' });

    const continueBtn = document.createElement('button');
    continueBtn.textContent = 'Continue Anyway';
    Object.assign(continueBtn.style, { background: '#FFD24A', color: '#6c24b0', border: '2px solid #6c24b0', padding: '8px 12px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' });

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close Site';
    Object.assign(closeBtn.style, { background: 'transparent', color: '#6c24b0', border: '2px solid transparent', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 });

    actions.appendChild(closeBtn);
    actions.appendChild(continueBtn);
    card.appendChild(title);
    card.appendChild(msg);
    card.appendChild(actions);
    overlay.appendChild(card);
    document.documentElement.appendChild(overlay);

    // focus management
    continueBtn.focus();

    function dismiss(remember) {
      try { if (remember) sessionStorage.setItem('mobileWarningSeen','1'); } catch(e){}
      overlay.remove();
      document.removeEventListener('keydown', onKey);
    }

    function onKey(e){ if (e.key === 'Escape') dismiss(true); }

    continueBtn.addEventListener('click', function(){ dismiss(true); });
    closeBtn.addEventListener('click', function(){ try { window.close(); } catch(e) { dismiss(true); } });

    overlay.addEventListener('click', function(e){ if (e.target === overlay) dismiss(true); });
    document.addEventListener('keydown', onKey);
  }

  document.addEventListener('DOMContentLoaded', showMobileWarning);

})();
