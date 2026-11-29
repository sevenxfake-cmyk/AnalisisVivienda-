(() => {
  const sistema = window.matchMedia('(prefers-color-scheme: dark)');
  const clave = 'saratoga-tema';
  let preferencia;
  try { preferencia = localStorage.getItem(clave); } catch {}

  function aplicar() {
    const oscuro = preferencia === 'oscuro' ||
      (preferencia !== 'claro' && sistema.matches);
    document.documentElement.dataset.tema = oscuro ? 'oscuro' : 'claro';
    document.querySelector('#tema')?.setAttribute('aria-pressed', String(oscuro));
    window.dispatchEvent(new Event('cambio-tema'));
  }

  aplicar();
  sistema.addEventListener('change', aplicar);
  document.addEventListener('DOMContentLoaded', () => {
    aplicar();
    document.querySelector('#tema').addEventListener('click', () => {
      preferencia = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
      try { localStorage.setItem(clave, preferencia); } catch {}
      aplicar();
    });
  });
})();
