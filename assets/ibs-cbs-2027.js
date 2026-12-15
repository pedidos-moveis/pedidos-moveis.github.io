(() => {
  const exemplo = document.querySelector('.exemplo-pedido');
  if (!exemplo) return;
  const caixas = exemplo.querySelector('select');
  const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  function atualizar() {
    const base = Number(caixas.value) * 100;
    const estado = base * 0.0005;
    const municipio = base * 0.0005;
    const cbs = base * 0.104;
    const total = base + estado + municipio + cbs;
    const valores = { base, estado, municipio, cbs, total, parcela: total / 2 };
    exemplo.querySelectorAll('[data-valor]').forEach(celula => {
      celula.textContent = reais.format(valores[celula.dataset.valor]);
    });
  }

  caixas.addEventListener('change', atualizar);
  atualizar();
  caixas.parentElement.hidden = false;
})();
