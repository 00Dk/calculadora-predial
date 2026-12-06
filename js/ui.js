/* Ajudantes de tela usados por todas as calculadoras. */
(function (raiz) {
  'use strict';

  // Número no formato brasileiro (vírgula decimal)
  function fmt(n, casas) {
    if (n == null || !isFinite(n)) return '–';
    var c = casas == null ? 2 : casas;
    return Number(n).toLocaleString('pt-BR', { minimumFractionDigits: c, maximumFractionDigits: c });
  }

  // Lê um número escrito do jeito brasileiro ou não:
  // "2,5" = 2,5; "4.400" e "1.000.000" = milhar; "4.400,5" = 4400,5; "2.5" = 2,5.
  // Qualquer outra coisa (letras, "1e5", dois sinais) vira NaN.
  function lerNumero(texto) {
    var v = String(texto == null ? '' : texto).trim().replace(/\s/g, '');
    if (v === '') return NaN;
    if (v.indexOf(',') >= 0) {
      if (!/^-?\d{1,3}(\.\d{3})*(,\d+)?$/.test(v) && !/^-?\d*,\d+$/.test(v) && !/^-?\d+,?$/.test(v)) return NaN;
      v = v.replace(/\./g, '').replace(',', '.');
    } else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(v)) {
      v = v.replace(/\./g, '');
    } else if (!/^-?(\d+\.?\d*|\.\d+)$/.test(v)) {
      return NaN;
    }
    return Number(v);
  }
  function num(id) {
    var el = typeof id === 'string' ? document.getElementById(id) : id;
    return el ? lerNumero(el.value) : NaN;
  }

  // Confere todos os campos numéricos do formulário (os que têm inputmode):
  // número válido, sem sinal de menos, dentro de min/max e inteiro quando
  // inputmode="numeric". Devolve a lista de campos com problema.
  function nomeDoCampo(el) {
    var rot = (el.labels && el.labels[0] && el.labels[0].textContent) || el.getAttribute('aria-label') || el.id;
    var tr = el.closest && el.closest('tr');
    var nome = tr && tr.querySelector('.nome');
    return rot + (nome && nome.value ? ' (' + nome.value + ')' : '');
  }
  function conferirCampos(form) {
    var ruins = [];
    Array.prototype.forEach.call(form.querySelectorAll('input[inputmode]'), function (el) {
      var t = String(el.value).trim(), n = lerNumero(t), motivo = '';
      if (t !== '') {
        var min = el.getAttribute('min'), max = el.getAttribute('max');
        if (isNaN(n)) motivo = 'não é um número';
        else if (n < 0) motivo = 'não pode ser negativo';
        else if (el.getAttribute('inputmode') === 'numeric' && n % 1) motivo = 'precisa ser um número inteiro';
        else if (min != null && n < Number(min)) motivo = 'o mínimo é ' + fmtCurto(Number(min));
        else if (max != null && n > Number(max)) motivo = 'o máximo é ' + fmtCurto(Number(max));
      }
      el.classList.toggle('invalido', !!motivo);
      if (motivo) { el.setAttribute('aria-invalid', 'true'); ruins.push(nomeDoCampo(el) + ': ' + motivo); }
      else el.removeAttribute('aria-invalid');
    });
    return ruins;
  }
  function fmtCurto(n) { return Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 2 }); }

  function val(id) { return document.getElementById(id).value; }

  // chave = true: número que aparece na barra fixa do celular
  function numero(rotulo, valor, chave) {
    return '<div class="numero' + (chave ? ' chave' : '') + '"><span>' + rotulo + '</span><strong>' + valor + '</strong></div>';
  }

  function selo(tipo, texto) { return '<span class="selo ' + tipo + '">' + texto + '</span>'; }

  // Mostra o resultado. Sem erro, acrescenta os botões de link e impressão
  // e atualiza a barra fixa com os dois primeiros números.
  function mostrar(html, erro) {
    var r = document.getElementById('resultado');
    r.className = 'resultado' + (erro ? ' erro' : '');
    if (!erro) {
      var agora = new Date();
      html += '<div class="acoes"><button type="button" data-acao="link">Copiar link deste cálculo</button>' +
        '<button type="button" data-acao="imprimir">Imprimir ou salvar PDF</button></div>' +
        '<p class="so-impressao">Calculado em ' + agora.toLocaleDateString('pt-BR') + ' às ' + agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) +
        ' na Calculadora Predial: ' + escapar(location.href) + '</p>';
    }
    r.innerHTML = html;
    atualizarBarra(erro ? null : r);
  }

  // ---- Barra fixa com o resultado (celular: o resultado fica longe do campo) ----
  var barra = null, resultadoVisivel = true;
  function atualizarBarra(r) {
    if (!barra) {
      barra = document.createElement('a');
      barra.className = 'barra-resultado';
      barra.href = '#resultado';
      barra.setAttribute('aria-hidden', 'true');
      barra.tabIndex = -1;
      document.body.appendChild(barra);
      var alvo = document.getElementById('resultado');
      if ('IntersectionObserver' in raiz) {
        new IntersectionObserver(function (e) { resultadoVisivel = e[0].isIntersecting; mostrarBarra(); }).observe(alvo);
      }
    }
    var nums = r ? r.querySelectorAll('.numero.chave') : [];
    if (r && !nums.length) nums = r.querySelectorAll('.numero');
    var partes = [];
    for (var i = 0; i < nums.length && i < 2; i++) {
      var rot = nums[i].querySelector('span'), v = nums[i].querySelector('strong');
      if (rot && v) partes.push(rot.textContent + ': <b>' + escapar(v.firstChild ? v.firstChild.textContent : v.textContent) + '</b>');
    }
    barra.innerHTML = partes.length ? partes.join(' · ') + ' <span>ver ↓</span>' : '';
    mostrarBarra();
  }
  function mostrarBarra() { if (barra) barra.classList.toggle('visivel', !!barra.innerHTML && !resultadoVisivel); }

  // ---- Estado do formulário no endereço (link para compartilhar) ----
  function chave(el) { return el.id || (el.dataset && el.dataset.peca ? 'p_' + el.dataset.peca : null); }
  function lerEstado(form, opcoes) {
    var e = new URLSearchParams();
    Array.prototype.forEach.call(form.querySelectorAll('input, select'), function (el) {
      var k = chave(el);
      if (!k || (opcoes.linhas && opcoes.linhas.corpo.contains(el))) return;
      e.set(k, el.type === 'checkbox' ? (el.checked ? '1' : '0') : el.value);
    });
    if (opcoes.linhas) {
      var linhas = Array.prototype.map.call(opcoes.linhas.corpo.rows, function (tr) {
        return Array.prototype.map.call(tr.querySelectorAll('input, select'), function (el) { return el.value; });
      });
      e.set('linhas', JSON.stringify(linhas));
    }
    return e.toString();
  }
  function aplicarEstado(form, opcoes, texto) {
    var e;
    try { e = new URLSearchParams(texto); } catch (x) { return; }
    var algum = false;
    Array.prototype.forEach.call(form.querySelectorAll('input, select'), function (el) {
      var k = chave(el);
      if (!k || !e.has(k)) return;
      if (el.type === 'checkbox') el.checked = e.get(k) === '1';
      else if (el.tagName === 'SELECT') {
        // valor que não existe na lista (link alterado): fica o que estava
        var antes = el.value;
        el.value = e.get(k);
        if (el.selectedIndex < 0) el.value = antes;
      } else el.value = e.get(k).slice(0, 60);
      if (el.tagName === 'SELECT') el.dispatchEvent(new Event('change'));
      algum = true;
    });
    if (opcoes.linhas && e.has('linhas')) {
      try {
        var linhas = JSON.parse(e.get('linhas'));
        if (Array.isArray(linhas)) {
          opcoes.linhas.corpo.innerHTML = '';
          linhas.forEach(function (v) { if (Array.isArray(v)) opcoes.linhas.adicionar.apply(null, v.map(String)); });
          algum = true;
        }
      } catch (x) { /* link incompleto: fica o exemplo */ }
    }
    return algum;
  }

  function copiar(texto, botao) {
    function ok() { var t = botao.textContent; botao.textContent = 'Link copiado!'; setTimeout(function () { botao.textContent = t; }, 2000); }
    if (navigator.clipboard && raiz.isSecureContext) navigator.clipboard.writeText(texto).then(ok, function () { prompt('Copie o link:', texto); });
    else prompt('Copie o link:', texto);
  }

  function escapar(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Recalcula a cada mudança no formulário e guarda os valores no endereço.
  // opcoes.linhas = { corpo: <tbody>, adicionar: function(valores...) } para tabelas com linhas.
  function aoMudar(formId, fn, opcoes) {
    opcoes = opcoes || {};
    var f = document.getElementById(formId);
    if (location.hash.length > 1) aplicarEstado(f, opcoes, location.hash.slice(1));
    function rodar() {
      var ruins = conferirCampos(f);
      if (ruins.length) {
        mostrar('<p>Confira ' + (ruins.length > 1 ? 'estes campos' : 'este campo') + ':</p><ul>' +
          ruins.map(function (r) { return '<li>' + escapar(r) + '</li>'; }).join('') +
          '</ul><p>Use só números, com vírgula para decimais (por exemplo, 2,5) e ponto, se quiser, para milhar (4.400).</p>', true);
      } else fn();
      if (raiz.history && history.replaceState) history.replaceState(null, '', '#' + lerEstado(f, opcoes));
    }
    f.addEventListener('input', rodar);
    f.addEventListener('change', rodar);
    f.addEventListener('submit', function (e) { e.preventDefault(); rodar(); });
    f.addEventListener('click', function (e) { if (e.target.tagName === 'BUTTON') setTimeout(rodar, 0); });
    document.getElementById('resultado').addEventListener('click', function (e) {
      var acao = e.target.getAttribute && e.target.getAttribute('data-acao');
      if (acao === 'link') copiar(location.href, e.target);
      if (acao === 'imprimir') raiz.print();
    });
    rodar();
  }

  raiz.UI = { fmt: fmt, num: num, lerNumero: lerNumero, conferirCampos: conferirCampos, val: val, numero: numero, selo: selo, mostrar: mostrar, escapar: escapar, aoMudar: aoMudar };
})(this);
