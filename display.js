(() => {
  const toggle = document.getElementById('display-mode');
  const viewport = document.querySelector('meta[name=viewport]');
  const normal = viewport.content;
  const key = 'madrasetna:desktop';
  function apply(wide) {
    document.documentElement.classList.toggle('wide', wide);
    viewport.content = wide ? 'width=800' : normal;
    toggle.textContent = wide ? 'عرض الموبايل' : 'عرض سطح المكتب';
  }
  function restore() {
    try { apply(sessionStorage.getItem(key) === 'yes'); }
    catch { apply(false); }
  }
  toggle.onclick = () => {
    const wide = !document.documentElement.classList.contains('wide');
    apply(wide);
    try { sessionStorage.setItem(key, wide ? 'yes' : 'no'); } catch {}
  };
  restore();
  addEventListener('pageshow', event => { if (event.persisted) restore(); });
})();
