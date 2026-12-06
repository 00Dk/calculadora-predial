/*
 * Cálculos da Calculadora Predial.
 * Só contas, sem tela: as páginas chamam estas funções e os testes
 * (testes/index.html) conferem os resultados.
 * Unidades: tensão em V, corrente em A, potência em W ou VA,
 * comprimento em m, seção em mm², vazão em L/s.
 */
(function (raiz) {
  'use strict';

  // ---------------------------------------------------------------
  // Elétrica: dados da NBR 5410
  // ---------------------------------------------------------------

  // Resistividade a 20 °C (Ω·mm²/m) e coeficiente de temperatura (1/°C)
  var RHO_20 = { cobre: 0.0172, aluminio: 0.0282 };

  // Número de verdade, finito e maior que zero (ou maior ou igual a zero)
  function positivo(x) { return typeof x === 'number' && isFinite(x) && x > 0; }
  function naoNegativo(x) { return typeof x === 'number' && isFinite(x) && x >= 0; }
  var TENSAO_MAX = 1000; // NBR 5410: baixa tensão, até 1.000 V em corrente alternada
  var ALFA = { cobre: 0.00393, aluminio: 0.00403 };

  var SECOES = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120];

  // Tabela 36 da NBR 5410:2004: capacidade de condução de corrente (A),
  // conferida em 05/12/2026 com a Tabela 7 do Guia de Dimensionamento Prysmian Rev9,
  // condutores de cobre, isolação PVC 70 °C, ambiente 30 °C (solo 20 °C).
  // Para cada seção: [2 condutores carregados, 3 condutores carregados].
  var TABELA_36 = {
    A1: { 1.5: [14.5, 13.5], 2.5: [19.5, 18], 4: [26, 24], 6: [34, 31], 10: [46, 42], 16: [61, 56], 25: [80, 73], 35: [99, 89], 50: [119, 108], 70: [151, 136], 95: [182, 164], 120: [210, 188] },
    A2: { 1.5: [14, 13], 2.5: [18.5, 17.5], 4: [25, 23], 6: [32, 29], 10: [43, 39], 16: [57, 52], 25: [75, 68], 35: [92, 83], 50: [110, 99], 70: [139, 125], 95: [167, 150], 120: [192, 172] },
    B1: { 1.5: [17.5, 15.5], 2.5: [24, 21], 4: [32, 28], 6: [41, 36], 10: [57, 50], 16: [76, 68], 25: [101, 89], 35: [125, 110], 50: [151, 134], 70: [192, 171], 95: [232, 207], 120: [269, 239] },
    B2: { 1.5: [16.5, 15], 2.5: [23, 20], 4: [30, 27], 6: [38, 34], 10: [52, 46], 16: [69, 62], 25: [90, 80], 35: [111, 99], 50: [133, 118], 70: [168, 149], 95: [201, 179], 120: [232, 206] },
    C: { 1.5: [19.5, 17.5], 2.5: [27, 24], 4: [36, 32], 6: [46, 41], 10: [63, 57], 16: [85, 76], 25: [112, 96], 35: [138, 119], 50: [168, 144], 70: [213, 184], 95: [258, 223], 120: [299, 259] },
    D: { 1.5: [22, 18], 2.5: [29, 24], 4: [38, 31], 6: [47, 39], 10: [63, 52], 16: [81, 67], 25: [104, 86], 35: [125, 103], 50: [148, 122], 70: [183, 151], 95: [216, 179], 120: [246, 203] }
  };

  var METODOS = {
    A1: 'A1 – condutores isolados em eletroduto embutido em parede termicamente isolante',
    A2: 'A2 – cabo multipolar em eletroduto embutido em parede termicamente isolante',
    B1: 'B1 – condutores isolados em eletroduto embutido em alvenaria ou aparente',
    B2: 'B2 – cabo multipolar em eletroduto embutido em alvenaria ou aparente',
    C: 'C – cabo uni ou multipolar fixado direto na parede ou em bandeja não perfurada',
    D: 'D – cabo em eletroduto enterrado no solo'
  };

  // Tabela 40: fator de correção de temperatura, isolação PVC
  var FCT_AMBIENTE = { 10: 1.22, 15: 1.17, 20: 1.12, 25: 1.06, 30: 1.00, 35: 0.94, 40: 0.87, 45: 0.79, 50: 0.71, 55: 0.61, 60: 0.50 };
  var FCT_SOLO = { 10: 1.10, 15: 1.05, 20: 1.00, 25: 0.95, 30: 0.89, 35: 0.84, 40: 0.77, 45: 0.71, 50: 0.63 };

  // Tabela 42 (referência 1): fator de agrupamento, circuitos em feixe/eletroduto
  function fatorAgrupamento(circuitos) {
    var n = Math.floor(Number(circuitos));
    if (!(n >= 1)) n = 1;
    if (n >= 20) return 0.38;
    if (n >= 16) return 0.41;
    if (n >= 12) return 0.45;
    if (n >= 9) return 0.50;
    return [1.00, 0.80, 0.70, 0.65, 0.60, 0.57, 0.54, 0.52][n - 1];
  }

  // Correntes nominais comerciais de disjuntores (A)
  var DISJUNTORES = [6, 10, 16, 20, 25, 32, 40, 50, 63, 70, 80, 100, 125];

  // Seção mínima (Tabela 47): iluminação 1,5 mm²; tomadas e força 2,5 mm²
  var SECAO_MINIMA = { iluminacao: 1.5, forca: 2.5 };

  function resistividade(material, temperatura) {
    var m = material || 'cobre';
    var t = temperatura == null ? 70 : temperatura;
    return RHO_20[m] * (1 + ALFA[m] * (t - 20));
  }

  // sistema: 'mono' (fase-neutro), 'bi' (fase-fase), 'tri' (trifásico)
  function corrente(sistema, potencia, tensao, fp) {
    var f = fp == null || (typeof fp === 'number' && isNaN(fp)) ? 1 : fp; // vazio = 1
    if (!positivo(potencia) || !positivo(tensao) || !(f > 0 && f <= 1)) return NaN;
    if (sistema === 'tri') return potencia / (Math.sqrt(3) * tensao * f);
    return potencia / (tensao * f);
  }

  // Resistência máxima em corrente contínua a 20 °C (Ω/km), NBR NM 280,
  // conferida com a Tabela 18 do Guia Prysmian Rev9.
  // Classe 2: fio ou cabo rígido; classe 5: cabo flexível.
  // O alumínio (classe 2) só é usado a partir de 16 mm² (NBR 5410, 6.2.3.8).
  var R20 = {
    cobre: {
      2: { 1.5: 12.1, 2.5: 7.41, 4: 4.61, 6: 3.08, 10: 1.83, 16: 1.15, 25: 0.727, 35: 0.524, 50: 0.387, 70: 0.268, 95: 0.193, 120: 0.153, 150: 0.124, 185: 0.0991, 240: 0.0754 },
      5: { 1.5: 13.3, 2.5: 7.98, 4: 4.95, 6: 3.30, 10: 1.91, 16: 1.21, 25: 0.780, 35: 0.554, 50: 0.386, 70: 0.272, 95: 0.206, 120: 0.161, 150: 0.129, 185: 0.106, 240: 0.0801 }
    },
    aluminio: {
      2: { 16: 1.91, 25: 1.20, 35: 0.868, 50: 0.641, 70: 0.443, 95: 0.320, 120: 0.253, 150: 0.206, 185: 0.164, 240: 0.125 }
    }
  };

  // Reatância indutiva (Ω/km), 60 Hz, condutores encostados (no mesmo
  // eletroduto ou em trifólio). Valores que reproduzem a Tabela 19 do
  // Guia Prysmian (queda em V/A·km para FP 0,80 e 0,95) com erro de até 2 %.
  function reatancia(secao) {
    if (secao <= 1.5) return 0.12;
    if (secao <= 16) return 0.11;
    if (secao <= 35) return 0.10;
    return 0.09;
  }

  // Queda de tensão pelo método completo (Guia Prysmian, item 6.2):
  // ΔV = k × I × L × (R cos φ + X sen φ), com R do condutor a 70 °C.
  // k = 2 no monofásico e bifásico, √3 no trifásico (% da tensão de linha).
  // p.classe: 5 (flexível, padrão) ou 2 (rígido); p.fp: fator de potência (padrão 1).
  function quedaTensao(p) {
    var m = p.material || 'cobre';
    var tabela = R20[m] && (R20[m][p.classe || 5] || R20[m][2]);
    var r20 = tabela && tabela[p.secao];
    if (r20 == null) return { erro: m === 'aluminio' ? 'Cabo de alumínio só a partir de 16 mm².' : 'Seção fora da tabela.' };
    if (!positivo(p.tensao) || !positivo(p.corrente) || !positivo(p.comprimento)) return { erro: 'Preencha tensão, corrente e comprimento com números maiores que zero.' };
    if (p.tensao > TENSAO_MAX) return { erro: 'A NBR 5410 vale para baixa tensão, até 1.000 V.' };
    var t = p.temperatura == null ? 70 : p.temperatura;
    var r = r20 * (1 + ALFA[m] * (t - 20));
    var x = reatancia(p.secao);
    var fp = p.fp > 0 && p.fp <= 1 ? p.fp : 1;
    var sen = Math.sqrt(1 - fp * fp);
    var k = p.sistema === 'tri' ? Math.sqrt(3) : 2;
    var unitaria = k * (r * fp + x * sen); // V/(A·km)
    var dv = unitaria * p.corrente * p.comprimento / 1000;
    // Queda igual ou maior que a própria tensão: a conta linear não vale e o cabo não serve
    return { volts: dv, percentual: dv / p.tensao * 100, r: r, x: x, unitaria: unitaria, impossivel: dv >= p.tensao };
  }

  // Maior capacidade de condução da Tabela 36 para a seção, no método de
  // instalação mais favorável (2 condutores carregados, 30 °C, sem agrupamento).
  // Corrente acima disso esquenta o cabo em qualquer instalação.
  function capacidadeMaxima(secao) {
    var max = null;
    Object.keys(TABELA_36).forEach(function (m) {
      var v = TABELA_36[m][secao];
      if (v && (max == null || v[0] > max)) max = v[0];
    });
    return max;
  }

  var SECOES_QUEDA = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240];

  // Menor seção que mantém a queda de tensão dentro do limite
  // (p.ate limita a maior seção procurada; padrão 240 mm²)
  function secaoPorQueda(p) {
    if (!positivo(p.quedaMaxima)) return null;
    for (var i = 0; i < SECOES_QUEDA.length; i++) {
      var s = SECOES_QUEDA[i];
      if (p.ate && s > p.ate) break;
      var q = quedaTensao({ sistema: p.sistema, tensao: p.tensao, corrente: p.corrente, comprimento: p.comprimento, secao: s, material: p.material, classe: p.classe, fp: p.fp, temperatura: p.temperatura });
      if (!q.erro && q.percentual <= p.quedaMaxima) return s;
    }
    return null;
  }

  function fatorTemperatura(metodo, temperatura) {
    var tabela = metodo === 'D' ? FCT_SOLO : FCT_AMBIENTE;
    return tabela[temperatura];
  }

  // Condutor neutro (NBR 5410, 6.2.6.2): igual à fase. Em circuito trifásico
  // equilibrado, com neutro protegido e harmônicas até 15 %, a norma admite
  // neutro menor quando a fase passa de 25 mm² (valores do Guia Prysmian).
  var NEUTRO_REDUZIDO = { 35: 25, 50: 25, 70: 35, 95: 50, 120: 70, 150: 70, 185: 95, 240: 120 };

  // Condutor de proteção (terra, PE), Tabela 58: igual à fase até 16 mm²;
  // 16 mm² para fases de 25 e 35 mm²; metade da fase acima disso, arredondada
  // para a seção padronizada mais próxima (no empate, a maior).
  function secaoPE(s) {
    if (s <= 16) return s;
    if (s <= 35) return 16;
    var alvo = s / 2, melhor = null;
    SECOES_QUEDA.forEach(function (x) {
      if (melhor == null || Math.abs(x - alvo) < Math.abs(melhor - alvo) || (Math.abs(x - alvo) === Math.abs(melhor - alvo) && x > melhor)) melhor = x;
    });
    return melhor;
  }

  function disjuntorPara(ib) {
    for (var i = 0; i < DISJUNTORES.length; i++) if (DISJUNTORES[i] >= ib) return DISJUNTORES[i];
    return null;
  }

  /*
   * Dimensiona cabo e disjuntor de um circuito.
   * p: { sistema, potencia, tensao, fp, metodo, temperatura, circuitos,
   *      comprimento, tipo ('iluminacao'|'forca'), quedaMaxima (%),
   *      classe (5 flexível | 2 rígido) }
   * Critérios: seção mínima, capacidade de condução corrigida (Iz),
   * proteção (Ib ≤ In ≤ Iz) e queda de tensão.
   */
  function dimensionar(p) {
    var ib = corrente(p.sistema, p.potencia, p.tensao, p.fp);
    if (!isFinite(ib)) return { erro: 'Preencha potência, tensão e fator de potência (entre 0,1 e 1) válidos.' };
    if (p.tensao > TENSAO_MAX) return { erro: 'A NBR 5410 vale para baixa tensão, até 1.000 V.' };
    if (!positivo(p.quedaMaxima)) return { erro: 'Informe a queda de tensão máxima (por exemplo, 4 %).' };
    if (p.quedaMaxima > 7) return { erro: 'A NBR 5410 admite no máximo 7 % de queda de tensão (4 % nos circuitos terminais).' };
    var temComprimento = p.comprimento != null && !(typeof p.comprimento === 'number' && isNaN(p.comprimento));
    if (temComprimento && !naoNegativo(p.comprimento)) return { erro: 'O comprimento precisa ser um número maior ou igual a zero.' };
    var condutores = p.sistema === 'tri' ? 3 : 2;
    var fct = fatorTemperatura(p.metodo, p.temperatura);
    if (fct == null) return { erro: 'Temperatura fora da tabela da norma.' };
    var fca = fatorAgrupamento(p.circuitos || 1);
    var minima = SECAO_MINIMA[p.tipo] || 2.5;
    var tabela = TABELA_36[p.metodo];
    if (!tabela) return { erro: 'Método de instalação inválido.' };
    var inominal = disjuntorPara(ib);
    if (inominal == null) return { erro: 'Corrente acima de 125 A: este circuito precisa de projeto.', corrente: ib };

    var porCapacidade = null, porProtecao = null, escolhida = null;
    for (var i = 0; i < SECOES.length; i++) {
      var s = SECOES[i];
      var iz = tabela[s][condutores - 2] * fct * fca;
      if (porCapacidade == null && iz >= ib) porCapacidade = s;
      if (porProtecao == null && iz >= inominal) porProtecao = s;
    }
    var verificaQueda = p.comprimento > 0;
    var porQueda = verificaQueda
      ? secaoPorQueda({ sistema: p.sistema, tensao: p.tensao, corrente: ib, comprimento: p.comprimento, quedaMaxima: p.quedaMaxima, fp: p.fp, classe: p.classe, temperatura: 70, ate: 120 })
      : minima;
    if (porProtecao == null || porQueda == null) {
      return { erro: 'Seria preciso cabo acima de 120 mm²: este circuito precisa de projeto.', corrente: ib };
    }
    escolhida = Math.max(minima, porProtecao, porQueda);
    var izFinal = tabela[escolhida][condutores - 2] * fct * fca;
    var queda = verificaQueda
      ? quedaTensao({ sistema: p.sistema, tensao: p.tensao, corrente: ib, comprimento: p.comprimento, secao: escolhida, fp: p.fp, classe: p.classe, temperatura: 70 })
      : null;
    // Maior disjuntor que o cabo escolhido ainda protege (In ≤ Iz): muitos
    // manuais de chuveiro pedem esse valor, que também atende à norma.
    var maior = inominal;
    DISJUNTORES.forEach(function (d) { if (d >= inominal && d <= izFinal + 1e-9) maior = d; });
    // Comprimento máximo do circuito com o cabo escolhido dentro da queda máxima
    var q1km = quedaTensao({ sistema: p.sistema, tensao: p.tensao, corrente: ib, comprimento: 1000, secao: escolhida, fp: p.fp, classe: p.classe, temperatura: 70 });
    var compMax = q1km.erro ? null : 1000 * p.quedaMaxima / q1km.percentual;
    var trifasico = p.sistema === 'tri';
    return {
      corrente: ib,
      condutoresCarregados: condutores,
      fct: fct,
      fca: fca,
      secaoMinima: minima,
      secaoCapacidade: porCapacidade,
      secaoProtecao: porProtecao,
      secaoQueda: porQueda,
      secao: escolhida,
      iz: izFinal,
      disjuntor: inominal,
      disjuntorMaximo: maior,
      queda: queda,
      quedaVerificada: verificaQueda,
      comprimentoMaximo: compMax,
      // bifásico (fase-fase) não tem neutro
      neutro: p.sistema === 'bi' ? null : escolhida,
      neutroReduzido: trifasico && escolhida > 25 ? NEUTRO_REDUZIDO[escolhida] : null,
      pe: secaoPE(escolhida)
    };
  }

  // ---------------------------------------------------------------
  // Elétrica: previsão de cargas por cômodo (NBR 5410, 9.5.2)
  // ---------------------------------------------------------------
  // tipos: 'banheiro', 'cozinha' (cozinha, copa, área de serviço,
  // lavanderia), 'sala' (sala, dormitório), 'varanda', 'outro'
  function iluminacaoVA(area) {
    if (!(area > 0)) return 0;
    if (area <= 6) return 100;
    return 100 + 60 * Math.floor((area - 6) / 4 + 1e-9);
  }

  function pontosTUG(tipo, area, perimetro) {
    switch (tipo) {
      case 'banheiro': return 1;
      case 'cozinha': return Math.ceil(perimetro / 3.5 - 1e-9);
      case 'sala': return Math.ceil(perimetro / 5 - 1e-9);
      case 'varanda': return 1;
      default:
        if (area <= 6) return 1;
        return Math.ceil(perimetro / 5 - 1e-9);
    }
  }

  // opcoes.reduzir: aplica a regra opcional da norma ("admite-se") de 600 VA
  // só em 2 tomadas por cômodo quando as áreas molhadas somam mais de 6.
  function previsaoCargas(comodos, opcoes) {
    if (!comodos || !comodos.length) return { erro: 'Adicione pelo menos um cômodo com as medidas.' };
    for (var i = 0; i < comodos.length; i++) {
      if (!positivo(comodos[i].largura) || !positivo(comodos[i].comprimento)) {
        return { erro: 'Confira as medidas do cômodo "' + (comodos[i].nome || (i + 1)) + '": largura e comprimento precisam ser maiores que zero.' };
      }
    }
    var molhados = 0;
    var linhas = comodos.map(function (c) {
      var area = c.largura * c.comprimento;
      var perimetro = 2 * (c.largura + c.comprimento);
      var pontos = pontosTUG(c.tipo, area, perimetro);
      if (c.tipo === 'banheiro' || c.tipo === 'cozinha') molhados += pontos;
      return { nome: c.nome, tipo: c.tipo, area: area, perimetro: perimetro, iluminacao: iluminacaoVA(area), pontos: pontos };
    });
    var reduzir = !!(opcoes && opcoes.reduzir);
    var limite600 = reduzir && molhados > 6 ? 2 : 3;
    var totIlum = 0, totTug = 0, totPontos = 0;
    linhas.forEach(function (l) {
      if (l.tipo === 'banheiro' || l.tipo === 'cozinha') {
        var com600 = Math.min(l.pontos, limite600);
        l.tug = com600 * 600 + (l.pontos - com600) * 100;
      } else {
        l.tug = l.pontos * 100;
      }
      totIlum += l.iluminacao; totTug += l.tug; totPontos += l.pontos;
    });
    return { comodos: linhas, iluminacao: totIlum, tug: totTug, pontos: totPontos, total: totIlum + totTug, limite600: limite600, molhados: molhados };
  }

  // ---------------------------------------------------------------
  // Elétrica: quadro de cargas com balanceamento de fases
  // ---------------------------------------------------------------
  // circuitos: [{ nome, potencia (VA), tipo: 'FN' | 'FF' | 'FFF' }]
  // fases: 2 (bifásico, A e B) ou 3 (trifásico, A, B e C)
  // Ângulo da tensão de cada fase (graus) e das tensões entre fases
  var ANGULO = { A: 0, B: -120, C: 120 };
  function fasor(modulo, graus) { var r = graus * Math.PI / 180; return [modulo * Math.cos(r), modulo * Math.sin(r)]; }

  function quadroCargas(circuitos, fases, tensaoFN) {
    for (var k = 0; k < circuitos.length; k++) {
      if (!naoNegativo(circuitos[k].potencia)) return { erro: 'Confira a potência do circuito "' + (circuitos[k].nome || (k + 1)) + '".' };
    }
    if (!positivo(tensaoFN)) return { erro: 'Escolha a tensão fase-neutro.' };
    var nomes = fases === 2 ? ['A', 'B'] : ['A', 'B', 'C'];
    var carga = {};
    nomes.forEach(function (f) { carga[f] = 0; });
    var ordem = circuitos.map(function (c, i) { return { c: c, i: i }; })
      .sort(function (a, b) {
        var pa = { FFF: 3, FF: 2, FN: 1 }[a.c.tipo], pb = { FFF: 3, FF: 2, FN: 1 }[b.c.tipo];
        return pb - pa || b.c.potencia - a.c.potencia;
      });
    var saida = new Array(circuitos.length);
    ordem.forEach(function (o) {
      var c = o.c, escolha;
      if (c.tipo === 'FFF') {
        if (fases !== 3) { saida[o.i] = { nome: c.nome, potencia: c.potencia, tipo: c.tipo, erro: 'Circuito trifásico pede quadro trifásico' }; return; }
        escolha = ['A', 'B', 'C'];
      } else if (c.tipo === 'FF') {
        var pares = fases === 2 ? [['A', 'B']] : [['A', 'B'], ['B', 'C'], ['C', 'A']];
        escolha = pares.reduce(function (m, par) {
          return carga[par[0]] + carga[par[1]] < carga[m[0]] + carga[m[1]] ? par : m;
        });
      } else {
        escolha = [nomes.reduce(function (m, f) { return carga[f] < carga[m] ? f : m; })];
      }
      escolha.forEach(function (f) { carga[f] += c.potencia / escolha.length; });
      saida[o.i] = { nome: c.nome, potencia: c.potencia, tipo: c.tipo, fases: escolha.join('') };
    });
    // Corrente de cada fase pela soma vetorial (fator de potência 1):
    // fase-neutro P/Vfn; fase-fase P/Vff na direção da tensão entre as fases;
    // trifásico P/(√3·Vff) em cada fase. O neutro leva a soma das fase-neutro.
    var vff = tensaoFN * Math.sqrt(3);
    var I = {}, neutro = [0, 0];
    nomes.forEach(function (f) { I[f] = [0, 0]; });
    function soma(f, v, sinal) { I[f][0] += sinal * v[0]; I[f][1] += sinal * v[1]; }
    saida.forEach(function (s) {
      if (!s || s.erro || !s.fases) return;
      var f = s.fases.split('');
      if (f.length === 1) {
        var v = fasor(s.potencia / tensaoFN, ANGULO[f[0]]);
        soma(f[0], v, 1); neutro[0] += v[0]; neutro[1] += v[1];
      } else if (f.length === 2) {
        // ângulo da tensão entre as fases X e Y = ângulo de (Vx − Vy)
        var vx = fasor(1, ANGULO[f[0]]), vy = fasor(1, ANGULO[f[1]]);
        var ang = Math.atan2(vx[1] - vy[1], vx[0] - vy[0]) * 180 / Math.PI;
        var i2 = fasor(s.potencia / vff, ang);
        soma(f[0], i2, 1); soma(f[1], i2, -1);
      } else {
        f.forEach(function (x) { soma(x, fasor(s.potencia / (Math.sqrt(3) * vff), ANGULO[x]), 1); });
      }
    });

    var valores = nomes.map(function (f) { return carga[f]; });
    var max = Math.max.apply(null, valores), min = Math.min.apply(null, valores);
    var total = valores.reduce(function (a, b) { return a + b; }, 0);
    var correntes = {};
    nomes.forEach(function (f) { correntes[f] = Math.sqrt(I[f][0] * I[f][0] + I[f][1] * I[f][1]); });
    return {
      circuitos: saida,
      cargaPorFase: carga,
      correntePorFase: correntes,
      correnteNeutro: Math.sqrt(neutro[0] * neutro[0] + neutro[1] * neutro[1]),
      total: total,
      desequilibrio: max > 0 ? (max - min) / max * 100 : 0
    };
  }

  // ---------------------------------------------------------------
  // Climatização: estimativa prática de BTU/h
  // ---------------------------------------------------------------
  var APARELHOS_AC = [7000, 9000, 12000, 18000, 22000, 24000, 30000, 36000, 48000, 60000];

  function btu(p) {
    if (!positivo(p.area)) return { erro: 'Informe a área do ambiente (maior que zero).' };
    var pessoas = p.pessoas == null || p.pessoas === '' || (typeof p.pessoas === 'number' && isNaN(p.pessoas)) ? 1 : p.pessoas;
    var aparelhos = p.eletronicos == null || p.eletronicos === '' || (typeof p.eletronicos === 'number' && isNaN(p.eletronicos)) ? 0 : p.eletronicos;
    if (!naoNegativo(pessoas) || !naoNegativo(aparelhos)) return { erro: 'Pessoas e aparelhos precisam ser números inteiros, sem sinal de menos.' };
    pessoas = Math.floor(pessoas); aparelhos = Math.floor(aparelhos);
    var porM2 = p.solTarde ? 800 : 600;
    var extrasPessoas = Math.max(0, pessoas - 1);
    var total = p.area * porM2 + extrasPessoas * 600 + aparelhos * 600;
    var sugerido = null;
    for (var i = 0; i < APARELHOS_AC.length; i++) if (APARELHOS_AC[i] >= total) { sugerido = APARELHOS_AC[i]; break; }
    return { btu: total, kw: total * 0.000293071, tr: total / 12000, sugerido: sugerido };
  }

  // ---------------------------------------------------------------
  // Hidráulica: reservatório de água fria
  // ---------------------------------------------------------------
  var CAIXAS = [310, 500, 1000, 1500, 2000, 3000, 5000, 10000, 15000, 20000];

  function reservatorio(p) {
    if (!(positivo(p.pessoas) && positivo(p.consumo) && positivo(p.dias))) return { erro: 'Informe pessoas, consumo e dias de reserva.' };
    var incendio = p.incendio == null || (typeof p.incendio === 'number' && isNaN(p.incendio)) ? 0 : p.incendio;
    if (!naoNegativo(incendio)) return { erro: 'A reserva de incêndio precisa ser um número maior ou igual a zero.' };
    var diario = p.pessoas * p.consumo;
    var total = diario * p.dias;
    var caixa = null;
    for (var i = 0; i < CAIXAS.length; i++) if (CAIXAS[i] >= total + incendio) { caixa = CAIXAS[i]; break; }
    return {
      diario: diario,
      total: total,
      inferior: total * 0.6,
      superior: total * 0.4 + incendio,
      totalComIncendio: total + incendio,
      caixaUnica: caixa
    };
  }

  // ---------------------------------------------------------------
  // Hidráulica: diâmetro de água fria pelo método dos pesos
  // ---------------------------------------------------------------
  // Pesos relativos e vazões de projeto (L/s) do Anexo A da NBR 5626:1998.
  // A NBR 5626:2020 deixa o método a critério do projetista; o método dos
  // pesos continua sendo um método empírico reconhecido.
  var PESOS = {
    bacia_caixa: { nome: 'Bacia sanitária com caixa de descarga', peso: 0.3, vazao: 0.15 },
    bacia_valvula: { nome: 'Bacia sanitária com válvula de descarga', peso: 32, vazao: 1.7 },
    banheira: { nome: 'Banheira (misturador, água fria)', peso: 1.0, vazao: 0.3 },
    bebedouro: { nome: 'Bebedouro', peso: 0.1, vazao: 0.1 },
    bide: { nome: 'Bidê (misturador, água fria)', peso: 0.1, vazao: 0.1 },
    chuveiro: { nome: 'Chuveiro ou ducha (misturador, água fria)', peso: 0.4, vazao: 0.2 },
    chuveiro_eletrico: { nome: 'Chuveiro elétrico', peso: 0.1, vazao: 0.1 },
    lava_louca: { nome: 'Máquina de lavar louça', peso: 1.0, vazao: 0.3 },
    lava_roupa: { nome: 'Máquina de lavar roupa', peso: 1.0, vazao: 0.3 },
    lavatorio: { nome: 'Lavatório (torneira ou misturador)', peso: 0.3, vazao: 0.15 },
    mictorio_valvula: { nome: 'Mictório cerâmico com sifão integrado (válvula)', peso: 2.8, vazao: 0.5 },
    mictorio_caixa: { nome: 'Mictório sem sifão integrado (caixa ou registro)', peso: 0.3, vazao: 0.15 },
    pia: { nome: 'Pia (torneira ou misturador)', peso: 0.7, vazao: 0.25 },
    pia_eletrica: { nome: 'Pia com torneira elétrica', peso: 0.1, vazao: 0.1 },
    tanque: { nome: 'Tanque', peso: 0.7, vazao: 0.25 },
    torneira_jardim: { nome: 'Torneira de jardim ou lavagem', peso: 0.4, vazao: 0.2 }
  };

  // PVC soldável: diâmetro nominal (mm), referência em polegadas e diâmetro interno (mm)
  var TUBOS_PVC = [
    { dn: 20, pol: '½"', di: 17.0 },
    { dn: 25, pol: '¾"', di: 21.6 },
    { dn: 32, pol: '1"', di: 27.8 },
    { dn: 40, pol: '1¼"', di: 35.2 },
    { dn: 50, pol: '1½"', di: 44.0 },
    { dn: 60, pol: '2"', di: 53.4 },
    { dn: 75, pol: '2½"', di: 66.6 },
    { dn: 85, pol: '3"', di: 75.6 },
    { dn: 110, pol: '4"', di: 97.8 }
  ];

  function velocidade(vazaoLs, diMm) {
    var area = Math.PI * Math.pow(diMm / 1000, 2) / 4;
    return (vazaoLs / 1000) / area;
  }

  // Velocidade máxima: número fixo (m/s) ou 'ruido' = 14 × √D (D interno em m,
  // critério de Creder contra ruído), sem passar de 3 m/s (NBR 5626:1998).
  function limiteVelocidade(vmax, diMm) {
    if (vmax === 'ruido') return Math.min(3, 14 * Math.sqrt(diMm / 1000));
    return vmax || 3;
  }

  function aguaFria(quantidades, vmax) {
    var soma = 0, pecas = 0, unica = null, ruim = null;
    Object.keys(quantidades).forEach(function (k) {
      var n = quantidades[k] == null || (typeof quantidades[k] === 'number' && isNaN(quantidades[k])) ? 0 : quantidades[k];
      if (!naoNegativo(n) || n % 1) { ruim = k; return; }
      if (PESOS[k] && n > 0) { soma += PESOS[k].peso * n; pecas += n; unica = k; }
    });
    if (ruim) return { erro: 'A quantidade de peças precisa ser um número inteiro (0, 1, 2…).' };
    // Trecho que atende uma só peça: vale a vazão de projeto da peça
    var q = pecas === 1 ? PESOS[unica].vazao : 0.3 * Math.sqrt(soma);
    var tubos = TUBOS_PVC.map(function (t) {
      var v = velocidade(q, t.di), lim = limiteVelocidade(vmax, t.di);
      return { dn: t.dn, pol: t.pol, di: t.di, velocidade: v, limite: lim, atende: v <= lim };
    });
    var escolhido = null;
    for (var i = 0; i < tubos.length; i++) if (tubos[i].atende) { escolhido = tubos[i]; break; }
    return { somaPesos: soma, pecas: pecas, pecaUnica: pecas === 1, vazao: q, tubos: tubos, tubo: soma > 0 ? escolhido : null };
  }

  // ---------------------------------------------------------------
  // Elétrica: consumo de energia e custo na conta de luz
  // ---------------------------------------------------------------
  // aparelhos: [{ nome, quantidade, potencia (W), horas (h por dia), dias (no mês) }]
  // kWh/mês = quantidade × potência × horas × dias ÷ 1000; custo = kWh × tarifa.
  // tarifa (R$/kWh) é digitada por quem usa; vazia = só o consumo.
  var TARIFA_MAX = 5; // R$/kWh: acima disso, quase certo que foi digitado em centavos

  function vazio(x) { return x == null || x === '' || (typeof x === 'number' && isNaN(x)); }

  function consumoEnergia(aparelhos, tarifa) {
    if (!aparelhos || !aparelhos.length) return { erro: 'Adicione pelo menos um aparelho.' };
    var semTarifa = vazio(tarifa);
    if (!semTarifa && !positivo(tarifa)) return { erro: 'A tarifa precisa ser um número maior que zero, em reais por kWh (por exemplo, 0,85).' };
    if (!semTarifa && tarifa > TARIFA_MAX) return { erro: 'Tarifa acima de R$ 5 por kWh: confira se digitou em reais (0,85) e não em centavos (85).' };
    var linhas = [], total = 0;
    for (var i = 0; i < aparelhos.length; i++) {
      var a = aparelhos[i], nome = '"' + (a.nome || (i + 1)) + '"';
      var qtd = vazio(a.quantidade) ? 1 : a.quantidade;
      if (!naoNegativo(qtd) || qtd % 1) return { erro: 'Confira a quantidade do aparelho ' + nome + ': precisa ser um número inteiro (1, 2, 3…).' };
      if (!positivo(a.potencia)) return { erro: 'Confira a potência do aparelho ' + nome + ': precisa ser maior que zero, em watts.' };
      if (!naoNegativo(a.horas) || a.horas > 24) return { erro: 'Confira as horas por dia do aparelho ' + nome + ': de 0 a 24.' };
      if (!naoNegativo(a.dias) || a.dias > 31) return { erro: 'Confira os dias de uso no mês do aparelho ' + nome + ': de 0 a 31.' };
      var kwh = qtd * a.potencia * a.horas * a.dias / 1000;
      if (!isFinite(kwh)) return { erro: 'Confira a potência e a quantidade do aparelho ' + nome + ': o consumo deu um número grande demais.' };
      total += kwh;
      linhas.push({ nome: a.nome, quantidade: qtd, potencia: a.potencia, horas: a.horas, dias: a.dias, kwh: kwh, custo: semTarifa ? null : kwh * tarifa });
    }
    linhas.forEach(function (l) { l.parcela = total > 0 ? l.kwh / total * 100 : 0; });
    return {
      aparelhos: linhas,
      kwh: total,
      tarifa: semTarifa ? null : tarifa,
      custo: semTarifa ? null : total * tarifa,
      custoAno: semTarifa ? null : total * tarifa * 12
    };
  }

  // ---------------------------------------------------------------
  // Elétrica: conversor AWG ↔ mm² (ASTM B258)
  // ---------------------------------------------------------------
  // Lei do AWG (ASTM B258, Nota Explicativa 1): 36 AWG = 5 mils e 4/0 = 460 mils,
  // com 39 passos entre eles: d = 5 × 92^((36 − n)/39) mils = 0,127 × 92^((36 − n)/39) mm.
  // 1/0 = 0, 2/0 = −1, 3/0 = −2, 4/0 = −3.
  // Arredondamento da Tabela 1: diâmetro em mils até 0,1 mil (item 5.2); área em
  // cmil = d² com os mesmos algarismos significativos do diâmetro (mínimo 3);
  // área em mm² = d² × 5,067 × 10⁻⁴ (item 6.1), com 3 algarismos (1 casa decimal acima de 100).
  var AWG = ['4/0', '3/0', '2/0', '1/0'];
  for (var g = 1; g <= 24; g++) AWG.push(String(g));

  // Seções métricas da NBR NM 280 (Tabela 18 do Guia Prysmian). A menor seção
  // de circuito da NBR 5410 é 1,5 mm² (Tabela 47).
  var SECOES_METRICAS = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630];
  var MM2_POR_KCMIL = 0.5067; // 1 kcmil = 1.000 cmil = 0,5067 mm²

  function algarismos(x, k) { return Number(Number(x).toPrecision(k)); }

  function awgNumero(awg) {
    var t = String(awg == null ? '' : awg).trim();
    var m = /^([1-4])\/0$/.exec(t);
    if (m) return 1 - Number(m[1]);
    if (/^\d{1,2}$/.test(t) && Number(t) >= 1 && Number(t) <= 24) return Number(t);
    return null;
  }

  // Seção métrica mais próxima (diferença em mm², empate para a maior) e a
  // menor seção métrica que não fica abaixo da área informada.
  function secaoMetrica(mm2) {
    if (!positivo(mm2)) return null;
    var proxima = null, igualOuMaior = null;
    if (mm2 >= SECOES_METRICAS[0]) {
      SECOES_METRICAS.forEach(function (s) {
        if (proxima == null || Math.abs(s - mm2) < Math.abs(proxima - mm2) || (Math.abs(s - mm2) === Math.abs(proxima - mm2) && s > proxima)) proxima = s;
      });
    }
    for (var i = 0; i < SECOES_METRICAS.length; i++) if (SECOES_METRICAS[i] >= mm2) { igualOuMaior = SECOES_METRICAS[i]; break; }
    return { proxima: proxima, igualOuMaior: igualOuMaior, abaixoDaMenor: mm2 < SECOES_METRICAS[0] };
  }

  function awgParaMm2(awg) {
    var n = awgNumero(awg);
    if (n == null) return { erro: 'Escolha um AWG da tabela (4/0 a 24).' };
    var fator = Math.pow(92, (36 - n) / 39);
    var dMil = Math.round(5 * fator * 10) / 10;
    var k = Math.max(3, dMil.toFixed(1).replace('.', '').replace(/^0+/, '').length);
    var area = dMil * dMil * 5.067e-4;
    var mm2 = area >= 100 ? Math.round(area * 10) / 10 : algarismos(area, 3);
    var dMm = 0.127 * fator;
    var nome = n <= 0 ? (1 - n) + '/0' : String(n);
    return {
      awg: nome, n: n,
      diametroMm: dMm, diametroMil: dMil, diametroPol: dMil / 1000,
      cmil: algarismos(dMil * dMil, k), mm2: mm2,
      mm2Formula: Math.PI / 4 * dMm * dMm,
      metrica: secaoMetrica(mm2)
    };
  }

  // mm² → AWG: o AWG de área mais próxima e o mais fino que não fica abaixo.
  function mm2ParaAwg(mm2) {
    if (!positivo(mm2)) return { erro: 'Digite a seção em mm², maior que zero (por exemplo, 2,5).' };
    var tabela = AWG.map(awgParaMm2);
    var maior = tabela[0], menor = tabela[tabela.length - 1];
    if (mm2 > maior.mm2) return { mm2: mm2, acima: true, kcmil: mm2 / MM2_POR_KCMIL, metrica: secaoMetrica(mm2) };
    var proximo = null, cobre = null;
    tabela.forEach(function (t) {
      if (proximo == null || Math.abs(t.mm2 - mm2) < Math.abs(proximo.mm2 - mm2) || (Math.abs(t.mm2 - mm2) === Math.abs(proximo.mm2 - mm2) && t.mm2 > proximo.mm2)) proximo = t;
      if (t.mm2 >= mm2) cobre = t; // a tabela vai do mais grosso ao mais fino: fica o mais fino que cobre
    });
    return { mm2: mm2, abaixo: mm2 < menor.mm2, proximo: proximo, igualOuMaior: cobre, metrica: secaoMetrica(mm2) };
  }

  // ---------------------------------------------------------------
  // Elétrica: corrente de motor de indução
  // ---------------------------------------------------------------
  // Catálogo WEG "W22 – Motor Elétrico Trifásico", mercado Brasil,
  // cód. 50023622, rev. 43, 11/2026, p. 34: W22 IR3 Premium, IV polos, 60 Hz.
  // [kW, cv, carcaça, Ip/In, rendimento a 100 % (%), fp a 100 %, fator de serviço,
  //  tensão da coluna In (V), In (A)]. A linha de 1,5 kW em carcaça L90S/L
  // (repetida no catálogo) ficou de fora.
  var MOTORES_WEG = [
    [0.12, 0.16, '63', 4.8, 66.0, 0.63, 1.25, 220, 0.76], [0.18, 0.25, '63', 5.0, 69.5, 0.69, 1.25, 220, 0.99],
    [0.25, 0.33, '63', 4.7, 73.4, 0.70, 1.25, 220, 1.28], [0.37, 0.5, '71', 5.1, 78.2, 0.70, 1.25, 220, 1.77],
    [0.55, 0.75, '71', 5.3, 79.0, 0.66, 1.25, 220, 2.77], [0.75, 1, '80', 7.3, 83.0, 0.82, 1.25, 220, 2.89],
    [1.1, 1.5, 'L80', 7.4, 84.0, 0.80, 1.25, 220, 4.30], [1.5, 2, 'L90S', 7.1, 86.5, 0.80, 1.25, 220, 5.69],
    [2.2, 3, 'L90S/L', 7.4, 87.5, 0.80, 1.25, 220, 8.25], [3, 4, '100L', 8.9, 89.5, 0.77, 1.25, 440, 5.71],
    [3.7, 5, 'L100L', 8.7, 89.5, 0.77, 1.25, 440, 7.04], [4.5, 6, '112M', 7.3, 89.5, 0.79, 1.25, 440, 8.35],
    [5.5, 7.5, 'L112M', 7.3, 91.0, 0.77, 1.25, 440, 10.3], [7.5, 10, '132S/M', 9.4, 91.7, 0.82, 1.25, 440, 13.1],
    [9.2, 12.5, '132S/M', 8.5, 92.4, 0.83, 1.25, 440, 15.7], [11, 15, '132M/L', 8.3, 92.4, 0.83, 1.25, 440, 18.8],
    [15, 20, '160M', 8.5, 93.0, 0.81, 1.25, 440, 26.1], [18.5, 25, '160L', 6.9, 93.6, 0.81, 1.25, 440, 32.0],
    [22, 30, '180M', 8.0, 93.6, 0.81, 1.25, 440, 38.1], [30, 40, '200M', 8.0, 94.1, 0.82, 1.25, 440, 51.0],
    [37, 50, '200L', 8.1, 94.5, 0.81, 1.25, 440, 63.4], [45, 60, '225S/M', 8.0, 95.0, 0.82, 1.25, 440, 75.8],
    [55, 75, '225S/M', 8.0, 95.4, 0.84, 1.25, 440, 90.1], [75, 100, '250S/M', 8.5, 95.4, 0.82, 1.25, 440, 126],
    [90, 125, '280S/M', 7.6, 95.4, 0.78, 1.25, 440, 159], [110, 150, '280S/M', 8.0, 95.8, 0.81, 1.25, 440, 186],
    [132, 175, '315S/M', 7.5, 96.2, 0.81, 1.25, 440, 222], [150, 200, '315S/M', 7.8, 96.2, 0.85, 1.25, 440, 241],
    [185, 250, '315S/M', 8.0, 96.2, 0.84, 1.25, 440, 300], [200, 270, '355M/L', 7.4, 96.2, 0.86, 1.15, 440, 317],
    [220, 300, '355M/L', 6.8, 96.2, 0.79, 1.15, 440, 380], [260, 350, '355M/L', 6.9, 96.2, 0.83, 1.15, 440, 427],
    [300, 400, '355M/L', 7.3, 96.2, 0.82, 1.15, 440, 499], [330, 450, '355M/L', 7.8, 96.2, 0.83, 1.15, 440, 542],
    [370, 500, '355M/L', 7.8, 96.2, 0.81, 1.15, 440, 623], [400, 550, '355M/L', 8.0, 96.2, 0.84, 1.15, 440, 650],
    [440, 600, '355M/L', 8.0, 96.6, 0.82, 1.15, 440, 729], [480, 650, '355A/B', 7.4, 96.6, 0.85, 1.00, 440, 767],
    [515, 700, '355A/B', 7.8, 96.6, 0.85, 1.00, 440, 823], [560, 750, '355A/B', 7.6, 96.6, 0.85, 1.00, 440, 895]
  ].map(function (l) { return { kw: l[0], cv: l[1], carcaca: l[2], ipIn: l[3], rendimento: l[4], fp: l[5], fs: l[6], tensao: l[7], corrente: l[8] }; });

  var W_POR = { kw: 1000, cv: 735.5, hp: 745.7 }; // 1 cv = 735,5 W; 1 hp = 745,7 W
  var TOLERANCIA_PARTIDA = 1.2; // NBR 17094: corrente de partida até +20 % (catálogo WEG, p. 21)

  // Linha do catálogo com a potência mais próxima (em kW); fora de 0,12 a 560 kW, nenhuma.
  function motorTipico(kw) {
    if (!positivo(kw) || kw < MOTORES_WEG[0].kw * 0.9 || kw > MOTORES_WEG[MOTORES_WEG.length - 1].kw * 1.1) return null;
    var m = null;
    MOTORES_WEG.forEach(function (l) { if (m == null || Math.abs(l.kw - kw) < Math.abs(m.kw - kw)) m = l; });
    return m;
  }

  /*
   * Corrente nominal e de partida de um motor de indução.
   * p: { potencia, unidade ('kw'|'cv'|'hp'), sistema ('tri'|'mono'), tensao (V; entre fases no trifásico),
   *      rendimento (% ; vazio = típico WEG), fp (vazio = típico), ipIn (vazio = típico), fs (vazio = típico) }
   * Trifásico: I = P ÷ (√3 × V × η × fp). Monofásico: I = P ÷ (V × η × fp).
   */
  function correnteMotor(p) {
    var mult = W_POR[p.unidade];
    if (!mult) return { erro: 'Escolha a unidade da potência (kW, cv ou hp).' };
    if (!positivo(p.potencia)) return { erro: 'Digite a potência do motor, maior que zero.' };
    if (!positivo(p.tensao)) return { erro: 'Digite a tensão, maior que zero.' };
    if (p.tensao > TENSAO_MAX) return { erro: 'A calculadora vale para baixa tensão, até 1.000 V.' };
    var tri = p.sistema !== 'mono';
    var w = p.potencia * mult, kw = w / 1000;
    if (!isFinite(w)) return { erro: 'Potência grande demais.' };
    var tipico = tri ? motorTipico(kw) : null;
    var falta = [];

    var rend = vazio(p.rendimento) ? (tipico ? tipico.rendimento : null) : p.rendimento;
    if (rend == null) falta.push('o rendimento');
    else if (!(typeof rend === 'number' && isFinite(rend) && rend > 0 && rend <= 100)) return { erro: 'O rendimento precisa ficar entre 30 % e 100 % (ou entre 0,3 e 1).' };
    else if (rend <= 1) rend = rend * 100; // digitado como fração (0,9 = 90 %)
    if (rend != null && rend < 30) return { erro: 'O rendimento precisa ficar entre 30 % e 100 % (ou entre 0,3 e 1).' };

    var fp = vazio(p.fp) ? (tipico ? tipico.fp : null) : p.fp;
    if (fp == null) falta.push('o fator de potência');
    else if (!(typeof fp === 'number' && fp >= 0.1 && fp <= 1)) return { erro: 'O fator de potência precisa ficar entre 0,1 e 1.' };

    var ipIn = vazio(p.ipIn) ? (tipico ? tipico.ipIn : null) : p.ipIn;
    if (ipIn != null && !(typeof ipIn === 'number' && ipIn >= 1 && ipIn <= 20)) return { erro: 'A relação Ip/In precisa ficar entre 1 e 20 (na placa costuma ficar entre 4 e 10).' };

    var fs = vazio(p.fs) ? (tipico ? tipico.fs : null) : p.fs;
    if (fs != null && !(typeof fs === 'number' && fs >= 1 && fs <= 2)) return { erro: 'O fator de serviço precisa ficar entre 1 e 2 (na placa, 1,00, 1,15 ou 1,25).' };

    if (falta.length) {
      return { erro: (tri ? 'Para motor acima de 750 cv ou abaixo de 0,16 cv, a calculadora não tem valores típicos: digite ' : 'Para motor monofásico, digite ') + falta.join(' e ') + ' da placa do motor.' };
    }

    var eta = rend / 100;
    var k = tri ? Math.sqrt(3) : 1;
    var i = w / (k * p.tensao * eta * fp);
    var ip = ipIn != null ? i * ipIn : null;
    var ipMax = ip != null ? ip * TOLERANCIA_PARTIDA : null;
    // Catálogo convertido para a tensão escolhida (WEG: In(380) = In(220) × 0,579 = In(440) × 1,158)
    var catalogo = null;
    if (tipico && Math.abs(tipico.kw - kw) / tipico.kw <= 0.025 && [220, 380, 440].indexOf(p.tensao) >= 0) {
      catalogo = { kw: tipico.kw, cv: tipico.cv, carcaca: tipico.carcaca, corrente: tipico.corrente * tipico.tensao / p.tensao, tensao: p.tensao };
    }
    return {
      potenciaW: w, kw: kw, trifasico: tri,
      rendimento: rend, fp: fp, ipIn: ipIn, fs: fs,
      origem: {
        rendimento: vazio(p.rendimento) ? 'catalogo' : 'digitado', fp: vazio(p.fp) ? 'catalogo' : 'digitado',
        ipIn: vazio(p.ipIn) ? (ipIn != null ? 'catalogo' : null) : 'digitado', fs: vazio(p.fs) ? (fs != null ? 'catalogo' : null) : 'digitado'
      },
      tipico: tipico, catalogo: catalogo,
      corrente: i,
      partida: ip, partidaMaxima: ipMax,
      absorvidaKw: kw / eta, absorvidaKva: kw / (eta * fp),
      // Relé térmico (catálogo W22, Tabela 11.1): FS até 1,15 → In × FS; FS ≥ 1,15 → In × FS − 5 %
      rele: fs != null ? (fs < 1.15 ? i * fs : i * fs * 0.95) : null,
      // Menor disjuntor cujo disparo magnético fica acima da partida (com a tolerância):
      // curva C dispara de 5 a 10 × In; curva D, de 10 a 20 × In
      disjuntorC: ipMax != null ? disjuntorPara(ipMax / 5) : null,
      disjuntorD: ipMax != null ? disjuntorPara(ipMax / 10) : null,
      minimoC: ipMax != null ? ipMax / 5 : null,
      minimoD: ipMax != null ? ipMax / 10 : null
    };
  }

  // ---------------------------------------------------------------
  // Elétrica: cabo e disjuntor para chuveiro e torneira elétrica
  // ---------------------------------------------------------------
  // Tabela pronta, sempre calculada por dimensionar() (nada digitado à mão).
  // Hipóteses: método B1 (eletroduto embutido na alvenaria), 30 °C, um
  // circuito no eletroduto (circuito exclusivo), fator de potência 1, queda
  // de 4 % (circuito terminal) e comprimento máximo com cabo flexível e rígido.
  // 127 V: fase-neutro. 220 V: fase-fase ou fase-neutro (o cabo, o disjuntor
  // e o comprimento são os mesmos; só muda se há neutro).
  var CHUVEIRO = {
    potencias: [4500, 5500, 6400, 6800, 7500, 7800],
    // Potências achadas em 127 V nos manuais e catálogos conferidos
    // (chuveiros de 5.500 W e torneiras de 4.500 W); as maiores só existem em 220 V.
    em127: [4500, 5500],
    tensoes: [127, 220],
    metodo: 'B1', temperatura: 30, circuitos: 1, quedaMaxima: 4,
    potenciaMinima: 1000, potenciaMaxima: 12000
  };

  function chuveiro(potencia, tensao) {
    if (!positivo(potencia)) return { erro: 'Informe a potência do aparelho, em watts (por exemplo, 5.500).' };
    if (potencia < CHUVEIRO.potenciaMinima || potencia > CHUVEIRO.potenciaMaxima) {
      return { erro: 'Chuveiros e torneiras elétricas ficam entre 1.000 e 12.000 W. Confira a potência na etiqueta do aparelho.' };
    }
    if (CHUVEIRO.tensoes.indexOf(tensao) < 0) return { erro: 'Escolha a tensão do aparelho: 127 V ou 220 V.' };
    var base = {
      sistema: tensao === 127 ? 'mono' : 'bi', potencia: potencia, tensao: tensao, fp: 1,
      metodo: CHUVEIRO.metodo, temperatura: CHUVEIRO.temperatura, circuitos: CHUVEIRO.circuitos,
      comprimento: 0, tipo: 'forca', quedaMaxima: CHUVEIRO.quedaMaxima
    };
    function com(classe) { var p = {}; for (var k in base) p[k] = base[k]; p.classe = classe; return dimensionar(p); }
    var flex = com(5), rig = com(2);
    if (flex.erro) return { erro: flex.erro, corrente: flex.corrente };
    return {
      potencia: potencia,
      tensao: tensao,
      sistema: base.sistema,
      corrente: flex.corrente,
      secao: flex.secao,
      iz: flex.iz,
      disjuntor: flex.disjuntor,
      disjuntorMaximo: flex.disjuntorMaximo,
      pe: flex.pe,
      neutro: tensao === 127 ? flex.secao : null, // em 220 V fase-fase não há neutro
      comprimentoFlexivel: flex.comprimentoMaximo,
      comprimentoRigido: rig.comprimentoMaximo,
      comum127: tensao === 220 || CHUVEIRO.em127.indexOf(potencia) >= 0,
      flexivel: flex,
      rigido: rig
    };
  }

  // Linhas da tabela pronta: 220 V com todas as potências; 127 V só com as que existem
  function tabelaChuveiro() {
    var linhas = [];
    CHUVEIRO.tensoes.slice().reverse().forEach(function (v) {
      CHUVEIRO.potencias.forEach(function (w) {
        if (v === 127 && CHUVEIRO.em127.indexOf(w) < 0) return;
        linhas.push(chuveiro(w, v));
      });
    });
    return linhas;
  }

  // ---------------------------------------------------------------
  // Elétrica: eletroduto pela taxa de ocupação (NBR 5410:2004, 6.2.11.1)
  // ---------------------------------------------------------------
  // Taxa máxima = soma das áreas externas dos cabos ÷ área útil (interna) do
  // eletroduto: 53 % com um cabo, 31 % com dois, 40 % com três ou mais (6.2.11.1.6).
  function taxaOcupacaoMaxima(n) { return n === 1 ? 53 : n === 2 ? 31 : 40; }

  function areaCirculo(diametro) { return Math.PI * diametro * diametro / 4; }

  // Diâmetro externo nominal (mm) de cabos unipolares de cobre, por seção (mm²),
  // tirado de catálogo de fabricante (conferido em 06/12/2026; ver CONFERENCIA.md).
  var CABOS_ELETRODUTO = {
    '750flex': {
      nome: 'Isolado 750 V flexível', curto: '750 V flexível',
      fonte: 'Cobrecom, cabo Flexicom 450/750 V (catálogo de 2026, p. 16)',
      d: { 1.5: 2.8, 2.5: 3.45, 4: 3.9, 6: 4.55, 10: 5.9, 16: 6.8, 25: 8.9, 35: 10.0, 50: 12.3, 70: 14.0, 95: 16.0, 120: 17.8, 150: 19.8, 185: 22.0, 240: 24.4 }
    },
    // Fio (classe 1) até 4 mm²; de 6 mm² em diante, cabo classe 2, que é o mais grosso dos dois
    '750rigido': {
      nome: 'Isolado 750 V rígido (fio ou cabo)', curto: '750 V rígido',
      fonte: 'Cobrecom, fio Plasticom (1,5 a 4 mm²) e cabo Plasticom 450/750 V (6 mm² em diante) (catálogo de 2026, p. 15)',
      d: { 1.5: 2.8, 2.5: 3.3, 4: 3.7, 6: 4.7, 10: 6.1, 16: 6.9, 25: 8.7, 35: 9.8, 50: 11.6, 70: 13.3, 95: 15.3, 120: 17.0, 150: 19.4, 185: 21.0, 240: 24.0 }
    },
    '1kvflex': {
      nome: 'Cabo 0,6/1 kV flexível (unipolar)', curto: '0,6/1 kV flexível',
      fonte: 'Prysmian, Sintenax Flex 0,6/1 kV unipolar (folheto LV_006, p. 4)',
      d: { 1.5: 5.0, 2.5: 5.4, 4: 6.5, 6: 7.1, 10: 8.0, 16: 9.6, 25: 11.0, 35: 13.1, 50: 14.7, 70: 16.4, 95: 18.7, 120: 21.1, 150: 22.7, 185: 24.8, 240: 29.1 }
    },
    // O catálogo só tem o rígido de 0,6/1 kV a partir de 6 mm²
    '1kvrigido': {
      nome: 'Cabo 0,6/1 kV rígido (unipolar)', curto: '0,6/1 kV rígido',
      fonte: 'Cobrecom, Gteprom Rígido HEPR 0,6/1 kV (catálogo de 2026, p. 17)',
      d: { 6: 6.4, 10: 7.2, 16: 8.4, 25: 10.4, 35: 11.6, 50: 13.2, 70: 15.0, 95: 17.2, 120: 19.1, 150: 21.2, 185: 23.3, 240: 26.4 }
    }
  };
  var SECOES_ELETRODUTO = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240];

  // Eletrodutos de PVC (NBR 15465): diâmetro nominal (DN), referência de rosca
  // e diâmetro interno (mm) da ficha técnica do fabricante.
  var ELETRODUTOS = {
    roscavel: {
      nome: 'PVC rígido roscável', fonte: 'Tigre, ficha técnica do eletroduto de PVC rígido roscável (out/2013), p. 1',
      lista: [{ dn: 20, pol: '½"', di: 16.4 }, { dn: 25, pol: '¾"', di: 21.3 }, { dn: 32, pol: '1"', di: 27.5 }, { dn: 40, pol: '1¼"', di: 36.1 },
        { dn: 50, pol: '1½"', di: 41.4 }, { dn: 60, pol: '2"', di: 52.8 }, { dn: 75, pol: '2½"', di: 67.1 }, { dn: 85, pol: '3"', di: 79.6 }, { dn: 110, pol: '4"', di: 103.1 }]
    },
    corrugado: {
      nome: 'Corrugado flexível amarelo (Tigreflex)', fonte: 'Tigre, ficha técnica Tigreflex (jul/2025), p. 3',
      lista: [{ dn: 20, pol: '½"', di: 15.0 }, { dn: 25, pol: '¾"', di: 19.5 }, { dn: 32, pol: '1"', di: 25.7 }]
    },
    reforcado: {
      nome: 'Corrugado flexível reforçado laranja (Tigreflex Reforçado)', fonte: 'Tigre, ficha técnica Tigreflex Reforçado (2025, rev. 5), p. 3',
      lista: [{ dn: 20, pol: '½"', di: 14.6 }, { dn: 25, pol: '¾"', di: 18.6 }, { dn: 32, pol: '1"', di: 25.4 }]
    }
  };

  // Item 6.2.11.1: trecho contínuo sem caixa até 15 m (dentro da edificação) ou
  // 30 m (fora), menos 3 m por curva de 90°; no máximo 3 curvas de 90° entre caixas.
  // Área inacessível (nota da norma): um tamanho de eletroduto acima para cada 6 m, ou fração, a mais.
  var TRECHO_MAX = { interno: 15, externo: 30 };
  var CURVAS_MAX = 3;
  var DIAMETRO_CABO_MAX = 100; // mm: nenhum cabo de baixa tensão chega perto disso

  // cabos: [{ quantidade, tipo, secao, diametro (opcional: o diâmetro externo do catálogo do seu cabo, em mm) }]
  // opcoes: { eletroduto: 'roscavel' | 'corrugado' | 'reforcado', folga (% de área a mais para cabos futuros),
  //           comprimento (m, trecho entre caixas; vazio = não confere), curvas (de 90°), local: 'interno' | 'externo' }
  function eletroduto(cabos, opcoes) {
    var o = opcoes || {};
    var tipoEl = ELETRODUTOS[o.eletroduto] ? o.eletroduto : 'roscavel';
    if (!cabos || !cabos.length) return { erro: 'Adicione pelo menos um cabo.' };
    var folga = vazio(o.folga) ? 0 : o.folga;
    if (!naoNegativo(folga) || folga > 100) return { erro: 'A folga para cabos futuros vai de 0 a 100 %.' };

    var linhas = [], n = 0, soma = 0;
    for (var i = 0; i < cabos.length; i++) {
      var c = cabos[i], nome = 'da linha ' + (i + 1);
      var qtd = vazio(c.quantidade) ? 1 : c.quantidade;
      if (!naoNegativo(qtd) || qtd % 1 || qtd > 1000) return { erro: 'Confira a quantidade de cabos ' + nome + ': número inteiro de 0 a 1.000.' };
      var cat = CABOS_ELETRODUTO[c.tipo];
      if (!cat) return { erro: 'Confira o tipo de cabo ' + nome + '.' };
      var dCat = cat.d[c.secao], d;
      if (!vazio(c.diametro)) {
        if (!positivo(c.diametro) || c.diametro > DIAMETRO_CABO_MAX) return { erro: 'Confira o diâmetro externo ' + nome + ': maior que zero e até ' + DIAMETRO_CABO_MAX + ' mm (ou deixe vazio para usar o do catálogo).' };
        d = c.diametro;
      } else {
        if (dCat == null) return { erro: 'O catálogo usado não tem ' + cat.curto + ' de ' + String(c.secao).replace('.', ',') + ' mm² (linha ' + (i + 1) + '). Escolha outra seção ou digite o diâmetro externo do seu cabo.' };
        d = dCat;
      }
      if (qtd === 0) continue;
      var a = areaCirculo(d);
      n += qtd; soma += qtd * a;
      linhas.push({ quantidade: qtd, tipo: c.tipo, secao: c.secao, diametro: d, informado: !vazio(c.diametro), area: a, areaTotal: qtd * a });
    }
    if (n === 0) return { erro: 'Informe pelo menos um cabo (quantidade maior que zero).' };

    var taxa = taxaOcupacaoMaxima(n);
    var exigida = soma * (1 + folga / 100);
    var tubos = ELETRODUTOS[tipoEl].lista.map(function (t) {
      var util = areaCirculo(t.di);
      return { dn: t.dn, pol: t.pol, di: t.di, area: util, ocupacao: soma / util * 100, ocupacaoComFolga: exigida / util * 100, atende: exigida <= util * taxa / 100 };
    });
    var idx = -1;
    for (var k = 0; k < tubos.length; k++) if (tubos[k].atende) { idx = k; break; }

    var r = {
      eletroduto: tipoEl, cabos: linhas, quantidade: n, taxaMaxima: taxa, areaCabos: soma, folga: folga, areaExigida: exigida,
      tubos: tubos, tubo: idx >= 0 ? tubos[idx] : null, trecho: null
    };

    // Trecho entre caixas (só confere se o comprimento for informado)
    var local = o.local === 'externo' ? 'externo' : 'interno';
    var curvas = vazio(o.curvas) ? 0 : o.curvas;
    if (!naoNegativo(curvas) || curvas % 1 || curvas > 20) return { erro: 'Confira o número de curvas de 90°: número inteiro de 0 a 20.' };
    var temComp = !vazio(o.comprimento);
    if (temComp && (!naoNegativo(o.comprimento) || o.comprimento > 10000)) return { erro: 'Confira o comprimento do trecho: de 0 a 10.000 m.' };
    var limite = Math.max(0, TRECHO_MAX[local] - 3 * curvas);
    var excesso = temComp ? Math.max(0, o.comprimento - limite) : 0;
    var passos = excesso > 0 ? Math.ceil(excesso / 6 - 1e-9) : 0;
    r.trecho = {
      local: local, curvas: curvas, curvasDemais: curvas > CURVAS_MAX, limite: limite,
      comprimento: temComp ? o.comprimento : null, conferido: temComp, excede: excesso > 0, excesso: excesso,
      tamanhosAcima: passos,
      // A saída da área inacessível vale só para o comprimento; o limite de curvas não tem exceção
      tuboAreaInacessivel: idx >= 0 && passos > 0 && curvas <= CURVAS_MAX ? (tubos[idx + passos] || null) : null
    };
    return r;
  }

  // ---------------------------------------------------------------
  // Elétrica: queda de tensão total (trechos em série, NBR 5410, 6.2.7)
  // ---------------------------------------------------------------
  // trechos: [{ nome, terminal (true = circuito terminal), sistema, tensao, corrente,
  //             comprimento, secao, material, classe, fp }], na ordem da origem até a carga.
  // opcoes.origem: 'entrega' (ponto de entrega em BT: 5 %) ou 'trafo' (transformador
  // próprio, transformador da distribuidora com o ponto de entrega nele, ou gerador
  // próprio: 7 %). Em nenhum caso o circuito terminal passa de 4 % (6.2.7).
  // Nota da norma (casos com 7 %): linhas principais com mais de 100 m podem ter
  // +0,005 % por metro acima de 100 m, até +0,5 %. Aqui, "linhas principais" =
  // soma dos comprimentos dos trechos que não são circuito terminal.
  var LIMITE_TERMINAL = 4;
  var LIMITE_ORIGEM = { entrega: 5, trafo: 7 };

  function limiteTotal(origem, linhaPrincipal) {
    var base = LIMITE_ORIGEM[origem];
    if (base == null) return null;
    var extra = origem === 'trafo' && linhaPrincipal > 100 ? Math.min(0.5, 0.005 * (linhaPrincipal - 100)) : 0;
    return { base: base, suplemento: extra, limite: base + extra };
  }

  function somarTrechos(lista) {
    var total = 0, terminal = 0, temTerminal = false;
    lista.forEach(function (t) { total += t.percentual; if (t.terminal) { terminal += t.percentual; temTerminal = true; } });
    return { total: total, terminal: temTerminal ? terminal : null };
  }

  function quedaTensaoTotal(trechos, opcoes) {
    opcoes = opcoes || {};
    if (!trechos || !trechos.length) return { erro: 'Adicione pelo menos um trecho.' };
    if (LIMITE_ORIGEM[opcoes.origem] == null) return { erro: 'Escolha de onde a queda é contada (ponto de entrega ou transformador/gerador).' };
    var linhas = [], viuTerminal = false, linhaPrincipal = 0;
    for (var i = 0; i < trechos.length; i++) {
      var t = trechos[i], nome = '"' + (t.nome || (i + 1)) + '"';
      if (t.sistema !== 'mono' && t.sistema !== 'bi' && t.sistema !== 'tri') return { erro: 'Escolha o sistema do trecho ' + nome + '.' };
      if (!vazio(t.fp) && !(typeof t.fp === 'number' && t.fp >= 0.1 && t.fp <= 1)) return { erro: 'Confira o fator de potência do trecho ' + nome + ': fica entre 0,1 e 1.' };
      if (!positivo(t.corrente)) return { erro: 'Confira a corrente do trecho ' + nome + ': precisa ser maior que zero, em ampères.' };
      if (!positivo(t.comprimento)) return { erro: 'Confira o comprimento do trecho ' + nome + ': precisa ser maior que zero, em metros.' };
      if (!positivo(t.tensao) || t.tensao > TENSAO_MAX) return { erro: 'Confira a tensão do trecho ' + nome + ': de 1 a 1.000 V (baixa tensão).' };
      if (t.terminal) viuTerminal = true;
      else if (viuTerminal) return { erro: 'O trecho ' + nome + ' é alimentador, mas vem depois de um circuito terminal. Ponha os trechos na ordem: da origem até a carga, com o circuito terminal no fim.' };
      var p = { sistema: t.sistema, tensao: t.tensao, corrente: t.corrente, comprimento: t.comprimento, secao: t.secao, material: t.material || 'cobre', classe: t.classe || 5, fp: vazio(t.fp) ? 1 : t.fp, temperatura: 70 };
      var q = quedaTensao(p);
      if (q.erro) return { erro: 'Trecho ' + nome + ': ' + q.erro };
      if (!isFinite(q.volts)) return { erro: 'Confira os valores do trecho ' + nome + ': a queda deu um número grande demais.' };
      var cap = p.material === 'cobre' ? capacidadeMaxima(p.secao) : null;
      if (!t.terminal) linhaPrincipal += t.comprimento;
      linhas.push({ nome: t.nome, terminal: !!t.terminal, p: p, queda: q, volts: q.volts, percentual: q.percentual, impossivel: q.impossivel, aquece: cap != null && t.corrente > cap, capacidadeMaxima: cap });
    }
    var lim = limiteTotal(opcoes.origem, linhaPrincipal);
    var soma = somarTrechos(linhas);
    var acumulado = 0, pesado = 0;
    linhas.forEach(function (l, k) {
      acumulado += l.percentual;
      l.acumulado = acumulado;
      l.parcela = soma.total > 0 ? l.percentual / soma.total * 100 : 0;
      if (l.percentual > linhas[pesado].percentual) pesado = k;
    });
    function atende(s) {
      return s.total <= lim.limite + 1e-9 && (s.terminal == null || s.terminal <= LIMITE_TERMINAL + 1e-9);
    }
    var okTotal = soma.total <= lim.limite + 1e-9;
    var okTerminal = soma.terminal == null ? null : soma.terminal <= LIMITE_TERMINAL + 1e-9;
    var impossivel = linhas.some(function (l) { return l.impossivel; }) || soma.total >= 100;

    // Para cada trecho: menor seção que resolve tudo mexendo só nele
    // (null = só esse trecho não resolve, mesmo com 240 mm²)
    linhas.forEach(function (l, k) {
      l.secaoQueResolve = null;
      if (atende(soma)) { l.secaoQueResolve = l.p.secao; return; }
      for (var j = 0; j < SECOES_QUEDA.length; j++) {
        var s = SECOES_QUEDA[j];
        if (s <= l.p.secao) continue;
        var q2 = quedaTensao({ sistema: l.p.sistema, tensao: l.p.tensao, corrente: l.p.corrente, comprimento: l.p.comprimento, secao: s, material: l.p.material, classe: l.p.classe, fp: l.p.fp, temperatura: 70 });
        if (q2.erro) continue;
        var nova = somarTrechos(linhas.map(function (x, m) { return m === k ? { terminal: x.terminal, percentual: q2.percentual } : x; }));
        if (atende(nova)) { l.secaoQueResolve = s; l.totalComSecao = nova.total; l.terminalComSecao = nova.terminal; break; }
      }
    });

    // Sugestão: o trecho que mais pesa entre os que podem resolver o problema
    // (se o terminal passou de 4 %, só os trechos do circuito terminal ajudam nisso)
    var sugestao = null;
    if (!atende(soma)) {
      var candidatos = linhas.map(function (l, k) { return k; }).filter(function (k) { return okTerminal === false ? linhas[k].terminal : true; });
      var alvo = candidatos.reduce(function (m, k) { return linhas[k].percentual > linhas[m].percentual ? k : m; }, candidatos[0]);
      var l = linhas[alvo];
      sugestao = { indice: alvo, de: l.p.secao, para: l.secaoQueResolve, total: l.totalComSecao, terminal: l.terminalComSecao };
    }

    return {
      trechos: linhas,
      total: soma.total,
      terminal: soma.terminal,
      alimentadores: soma.total - (soma.terminal || 0),
      limiteTotal: lim.limite,
      limiteBase: lim.base,
      suplemento: lim.suplemento,
      linhaPrincipal: linhaPrincipal,
      limiteTerminal: LIMITE_TERMINAL,
      atendeTotal: okTotal,
      atendeTerminal: okTerminal,
      atende: atende(soma) && !impossivel,
      impossivel: impossivel,
      maisPesado: pesado,
      sugestao: sugestao
    };
  }

  // ---------------------------------------------------------------
  // Elétrica: energia solar, potência (kWp) e número de módulos
  // ---------------------------------------------------------------
  // Manual de Engenharia para Sistemas Fotovoltaicos (CRESESB/CEPEL, 2014):
  // P (kWp) = (E ÷ TD) ÷ HSP, com E = consumo médio por dia (kWh/dia),
  // TD = taxa de desempenho e HSP = horas de sol pleno (média diária anual).
  // Custo de disponibilidade (REN ANEEL 1.000/2021, art. 291): 30, 50 ou 100 kWh.
  var DISPONIBILIDADE = [0, 30, 50, 100];
  var MICROGERACAO_KW = 75; // Lei 14.300/2022, art. 1º, XI
  var MINIGERACAO_KW = 5000; // Lei 14.300/2022, art. 1º, XIII (5 MW, fontes despacháveis; teto geral)
  function energiaSolar(o) {
    o = o || {};
    var disp = vazio(o.disponibilidade) ? 0 : Number(o.disponibilidade);
    var area = vazio(o.areaModulo) ? null : o.areaModulo;
    if (!positivo(o.consumo)) return { erro: 'O consumo precisa ser maior que zero, em kWh por mês (está na conta de luz).' };
    if (DISPONIBILIDADE.indexOf(disp) < 0) return { erro: 'Escolha o tipo de ligação para o desconto do custo de disponibilidade.' };
    if (!positivo(o.hsp) || o.hsp < 1 || o.hsp > 8) return { erro: 'As horas de sol pleno (HSP) precisam ficar entre 1 e 8 por dia. Pegue o valor da sua cidade no SunData (CRESESB), em kWh/m²·dia.' };
    if (!positivo(o.potenciaModulo) || o.potenciaModulo < 10 || o.potenciaModulo > 1000) return { erro: 'A potência do módulo precisa ficar entre 10 e 1.000 W (digite em watts: 550, e não 0,55).' };
    if (!positivo(o.td) || o.td < 50 || o.td > 95) return { erro: 'A taxa de desempenho precisa ficar entre 50 % e 95 % (o manual do CRESESB indica de 70 % a 80 %).' };
    if (area !== null && (!positivo(area) || area < 0.1 || area > 5)) return { erro: 'A área de cada módulo precisa ficar entre 0,1 e 5 m² (comprimento × largura, em metros).' };
    var mensal = o.consumo - disp;
    if (!(mensal > 0)) return { erro: 'O consumo (' + o.consumo + ' kWh) não passa do custo de disponibilidade (' + disp + ' kWh): a conta já fica no valor mínimo e o sistema não a reduziria.' };
    var diario = mensal / 30;
    var td = o.td / 100;
    var kwp = diario / td / o.hsp;
    if (!isFinite(kwp) || kwp > MINIGERACAO_KW) return { erro: 'Confira o consumo: o sistema passaria de 5 MW, o limite da minigeração distribuída (Lei 14.300/2022). Esta calculadora é para casas, comércios e pequenas indústrias.' };
    var modulos = Math.max(1, Math.ceil(kwp * 1000 / o.potenciaModulo - 1e-9));
    var kwpInstalado = modulos * o.potenciaModulo / 1000;
    var geracaoDia = kwpInstalado * o.hsp * td;
    return {
      consumo: o.consumo, disponibilidade: disp, energiaMes: mensal, energiaDia: diario,
      hsp: o.hsp, td: o.td, potenciaModulo: o.potenciaModulo,
      kwp: kwp, modulos: modulos, kwpInstalado: kwpInstalado,
      geracaoKwp: o.hsp * td * 30, geracaoDia: geracaoDia, geracaoMes: geracaoDia * 30,
      areaModulo: area, area: area === null ? null : modulos * area,
      tdFora: o.td < 70 || o.td > 80,
      minigeracao: kwpInstalado > MICROGERACAO_KW
    };
  }

  // ---------------------------------------------------------------
  // Incêndio: extintores pela IT 21/2025 do CBPMESP (São Paulo)
  // ---------------------------------------------------------------
  // Risco pela carga de incêndio: Decreto SP 69.118/2024, Anexo A, Tabela 3
  // (baixo até 300 MJ/m²; médio entre 300 e 1.200; alto acima de 1.200).
  // Os limites seguem as divisões I e J do decreto: "até 300" e "acima de 300 até 1.200".
  // Distância máxima de caminhamento: IT 21, Tabela 1 (25 / 20 / 15 m); sobrerrodas
  // com a metade a mais (4.1.5). Capacidades mínimas: 4.1.1 (portáteis) e 4.1.2 (sobrerrodas).
  var EXT_RISCOS = {
    baixo: { nome: 'Baixo', distancia: 25, faixa: 'até 300 MJ/m²' },
    medio: { nome: 'Médio', distancia: 20, faixa: 'acima de 300 até 1.200 MJ/m²' },
    alto: { nome: 'Alto', distancia: 15, faixa: 'acima de 1.200 MJ/m²' }
  };
  var EXT_PORTATEIS = [
    { agente: 'Água', capacidade: '2-A', classes: 'A' },
    { agente: 'Espuma mecânica', capacidade: '2-A : 10-B', classes: 'A e B' },
    { agente: 'Dióxido de carbono (CO₂)', capacidade: '5-B:C', classes: 'B e C' },
    { agente: 'Pó BC', capacidade: '20-B:C', classes: 'B e C' },
    { agente: 'Pó ABC', capacidade: '2-A : 20-B:C', classes: 'A, B e C' },
    { agente: 'Halogenado', capacidade: '5-B:C', classes: 'B e C' }
  ];
  var EXT_SOBRERRODAS = [
    { agente: 'Água', capacidade: '10-A' },
    { agente: 'Espuma mecânica', capacidade: '6-A : 40-B' },
    { agente: 'Dióxido de carbono (CO₂)', capacidade: '10-B:C' },
    { agente: 'Pó BC', capacidade: '80-B:C' },
    { agente: 'Pó ABC', capacidade: '6-A : 80-B:C' }
  ];
  var EXT_AREA_MAX = 1000000; // m² por pavimento: acima disso, quase certo que é erro de digitação

  function riscoPorCarga(carga) {
    if (!positivo(carga)) return null;
    return carga <= 300 ? 'baixo' : carga <= 1200 ? 'medio' : 'alto';
  }

  // Menor grade retangular de extintores que cobre um piso livre de L × W metros,
  // andando em linhas paralelas às paredes (caminho em "L"): cada extintor fica no
  // centro de um retângulo L/nx × W/ny, e o canto mais longe fica a
  // L/(2nx) + W/(2ny) de caminhada, que não pode passar da distância d.
  // É uma estimativa do site para planta livre, não uma regra da IT 21.
  function gradeExtintores(L, W, d) {
    var melhor = null, lim = Math.ceil(L / d) + 1;
    for (var nx = 1; nx <= lim; nx++) {
      var sobra = d - L / (2 * nx);
      if (sobra <= 1e-9) continue;
      var ny = Math.max(1, Math.ceil(W / (2 * sobra) - 1e-9));
      if (!melhor || nx * ny < melhor.total) {
        melhor = { nx: nx, ny: ny, total: nx * ny, celulaX: L / nx, celulaY: W / ny, maiorCaminho: L / (2 * nx) + W / (2 * ny) };
      }
    }
    return melhor;
  }

  // o: { area (m² do pavimento), comprimento (m, opcional), pavimentos,
  //      risco ('baixo' | 'medio' | 'alto' | 'carga'), carga (MJ/m², quando risco = 'carga'),
  //      predominante ('A' | 'B'), subdivisoes (partes do pavimento sem passagem entre si),
  //      posto (tanques de combustível enterrados), inflamaveis (manipula ou armazena
  //      explosivos ou líquidos inflamáveis ou combustíveis) }
  function extintores(o) {
    o = o || {};
    var area = o.area;
    if (!positivo(area)) return { erro: 'Digite a área do pavimento, em m² (maior que zero).' };
    if (area > EXT_AREA_MAX) return { erro: 'Área acima de 1.000.000 m² por pavimento: confira o número digitado.' };

    var risco = o.risco, carga = null;
    if (risco === 'carga' || vazio(risco)) {
      if (vazio(o.carga)) return { erro: 'Digite a carga de incêndio (MJ/m², da IT 14) ou escolha o risco direto na lista.' };
      if (!positivo(o.carga)) return { erro: 'A carga de incêndio precisa ser um número maior que zero, em MJ/m².' };
      if (o.carga > 100000) return { erro: 'Carga de incêndio acima de 100.000 MJ/m²: confira o número digitado.' };
      carga = o.carga;
      risco = riscoPorCarga(carga);
    }
    if (!Object.prototype.hasOwnProperty.call(EXT_RISCOS, risco)) return { erro: 'Escolha o risco: baixo, médio ou alto.' };
    var d = EXT_RISCOS[risco].distancia;

    var pav = vazio(o.pavimentos) ? 1 : o.pavimentos;
    if (!positivo(pav) || pav % 1 || pav > 200) return { erro: 'O número de pavimentos precisa ser inteiro, de 1 a 200.' };
    var sub = vazio(o.subdivisoes) ? 1 : o.subdivisoes;
    if (!positivo(sub) || sub % 1 || sub > 100) return { erro: 'As partes do pavimento sem passagem entre si precisam ser um número inteiro, de 1 a 100.' };
    var pred = o.predominante === 'B' ? 'B' : 'A';

    // Lados do pavimento: comprimento digitado ou quadrado com a mesma área
    var L, W, quadrado = vazio(o.comprimento);
    if (quadrado) { L = W = Math.sqrt(area); }
    else {
      if (!positivo(o.comprimento)) return { erro: 'O comprimento precisa ser maior que zero, em metros (ou deixe vazio).' };
      L = o.comprimento; W = area / L;
      if (W > L) { var t = L; L = W; W = t; }
      if (W < 1) return { erro: 'Com esse comprimento, a largura do pavimento daria menos de 1 m (área ÷ comprimento). Confira a área e o comprimento.' };
    }

    var grade = gradeExtintores(L, W, d);
    var minimoABC = sub > 1 ? 2 * sub : (area < 50 ? 1 : 2);   // 4.2.1.5, 4.2.1.5.1 e 4.2.1.7
    var minimoSeparado = 2 * sub;                               // 4.2.1.5 e 4.2.1.5.1
    var porABC = Math.max(minimoABC, grade.total);
    var porSeparado = Math.max(minimoSeparado, grade.total);
    // 4.2.1.8: intercalados, dois para o risco predominante e um para o secundário;
    // 4.2.1.5 e 4.2.1.5.1: pelo menos uma unidade de cada em cada parte do pavimento
    var secundario = Math.max(sub, Math.floor(porSeparado / 3));
    var extras = o.posto ? 2 : 0;                               // 4.2.1.12.4

    return {
      area: area, comprimento: L, largura: W, ladosEstimados: quadrado,
      risco: risco, riscoNome: EXT_RISCOS[risco].nome, carga: carga,
      distancia: d, distanciaSobrerrodas: d * 1.5,
      grade: grade, porDistancia: grade.total,
      minimoABC: minimoABC, minimoSeparado: minimoSeparado,
      pavimentos: pav, subdivisoes: sub, predominante: pred,
      porPavimento: porABC,
      separado: { total: porSeparado, predominante: porSeparado - secundario, secundario: secundario },
      extrasPosto: extras,
      totalABC: porABC * pav + extras,
      totalSeparado: porSeparado * pav + extras,
      sobrerrodasObrigatorio: risco === 'alto' && !!o.inflamaveis,   // 4.2.2.4
      inflamaveis: !!o.inflamaveis
    };
  }

  // ---------------------------------------------------------------
  // Hidráulica: perda de carga e pressão na tubulação de água fria
  // ---------------------------------------------------------------
  // Fair-Whipple-Hsiao para tubo liso (PVC, cobre), como na NBR 5626:1998:
  // J = 8,69 × 10^5 × Q^1,75 × D^-4,75 (J em m/m, Q em L/s, D interno em mm).
  // É a mesma fórmula escrita Q = 55,934 × J^0,571 × D^2,714 em unidades do SI.
  function fairWhipple(vazaoLs, diMm) {
    return 8.69e5 * Math.pow(vazaoLs, 1.75) * Math.pow(diMm, -4.75);
  }

  // Comprimentos equivalentes (m de tubo de PVC rígido) por DN, tabela
  // "Perdas de carga localizadas" da Tigre (Manual Técnico), conferida em 06/12/2026.
  var CONEXOES = [
    { chave: 'joelho90', nome: 'Joelho 90°' },
    { chave: 'joelho45', nome: 'Joelho 45°' },
    { chave: 'curva90', nome: 'Curva 90°' },
    { chave: 'curva45', nome: 'Curva 45°' },
    { chave: 'te_direto', nome: 'Tê 90° – passagem direta' },
    { chave: 'te_lado', nome: 'Tê 90° – saída de lado' },
    { chave: 'te_bilateral', nome: 'Tê 90° – saída bilateral' },
    { chave: 'entrada_normal', nome: 'Entrada normal (saída da caixa)' },
    { chave: 'entrada_borda', nome: 'Entrada de borda (saída da caixa)' },
    { chave: 'saida', nome: 'Saída de canalização' },
    { chave: 'valvula_pe', nome: 'Válvula de pé com crivo' },
    { chave: 'retencao_leve', nome: 'Válvula de retenção – tipo leve' },
    { chave: 'retencao_pesada', nome: 'Válvula de retenção – tipo pesado' },
    { chave: 'registro_globo', nome: 'Registro de globo aberto (registro de pressão)' },
    { chave: 'registro_gaveta', nome: 'Registro de gaveta aberto' },
    { chave: 'registro_angulo', nome: 'Registro de ângulo aberto' }
  ];
  var COMPR_EQUIV = {
    20: [1.1, 0.4, 0.4, 0.2, 0.7, 2.3, 2.3, 0.3, 0.9, 0.8, 8.1, 2.5, 3.6, 11.1, 0.1, 5.9],
    25: [1.2, 0.5, 0.5, 0.3, 0.8, 2.4, 2.4, 0.4, 1.0, 0.9, 9.5, 2.7, 4.1, 11.4, 0.2, 6.1],
    32: [1.5, 0.7, 0.6, 0.4, 0.9, 3.1, 3.1, 0.5, 1.2, 1.3, 13.3, 3.8, 5.8, 15.0, 0.3, 8.4],
    40: [2.0, 1.0, 0.7, 0.5, 1.5, 4.6, 4.6, 0.6, 1.8, 1.4, 15.5, 4.9, 7.4, 22.0, 0.4, 10.5],
    50: [3.2, 1.3, 1.2, 0.6, 2.2, 7.3, 7.3, 1.0, 2.3, 3.2, 18.3, 6.8, 9.1, 35.8, 0.7, 17.0],
    60: [3.4, 1.5, 1.3, 0.7, 2.3, 7.6, 7.6, 1.5, 2.8, 3.3, 23.7, 7.1, 10.8, 37.9, 0.8, 18.5],
    75: [3.7, 1.7, 1.4, 0.8, 2.4, 7.8, 7.8, 1.6, 3.3, 3.5, 25.0, 8.2, 12.5, 38.0, 0.9, 19.0],
    85: [3.9, 1.8, 1.5, 0.9, 2.5, 8.0, 8.0, 2.0, 3.7, 3.7, 26.8, 9.3, 14.2, 40.0, 0.9, 20.0],
    110: [4.3, 1.9, 1.6, 1.0, 2.6, 8.3, 8.3, 2.2, 4.0, 3.9, 28.6, 10.4, 16.0, 42.3, 1.0, 22.1]
  };

  // Limites da NBR 5626:2020, em metros de coluna d'água (a norma escreve 10 kPa = 1 mca)
  var PRESSAO_MIN_PONTO = 1;   // 6.9.2: pressão dinâmica no ponto de utilização, em qualquer caso
  var PRESSAO_MIN_REDE = 0.5;  // 6.9.3 e 6.9.4: qualquer ponto da rede
  var PRESSAO_MAX_ESTATICA = 40; // 6.9.5: pressão estática nos pontos de utilização
  var KPA_POR_MCA = 9.80665;

  // p: { vazao (L/s), dn (PVC soldável), di (mm, opcional: outro tubo liso),
  //      comprimento (m de tubo reto), conexoes: { chave: quantidade },
  //      desnivel (m, positivo = ponto abaixo do nível d'água ou do ponto de montante),
  //      pressaoMontante (mca, opcional), pressaoPeca (mca pedida pelo fabricante, opcional) }
  function perdaDeCarga(p) {
    var tubo = null;
    for (var i = 0; i < TUBOS_PVC.length; i++) if (TUBOS_PVC[i].dn === p.dn) tubo = TUBOS_PVC[i];
    if (!tubo) return { erro: 'Escolha um diâmetro da lista (DN 20 a DN 110).' };
    if (!positivo(p.vazao) || p.vazao > 100) return { erro: 'Informe a vazão em litros por segundo, maior que zero (por exemplo, 0,2 para um chuveiro).' };
    var di = vazio(p.di) ? tubo.di : p.di;
    if (!positivo(di) || di >= tubo.dn) return { erro: 'O diâmetro interno precisa ser maior que zero e menor que o externo (DN ' + tubo.dn + ' mm).' };
    var compr = vazio(p.comprimento) ? 0 : p.comprimento;
    if (!naoNegativo(compr) || compr > 10000) return { erro: 'O comprimento do tubo precisa ser de 0 a 10.000 m.' };
    if (typeof p.desnivel !== 'number' || !isFinite(p.desnivel) || Math.abs(p.desnivel) > 500) return { erro: 'Informe o desnível em metros (até 500 m).' };
    var montante = vazio(p.pressaoMontante) ? 0 : p.pressaoMontante;
    if (!naoNegativo(montante) || montante > 500) return { erro: 'A pressão a montante precisa ser de 0 a 500 mca (deixe vazio se a água vem direto da caixa).' };
    var peca = vazio(p.pressaoPeca) ? PRESSAO_MIN_PONTO : p.pressaoPeca;
    if (!positivo(peca) || peca > 100) return { erro: 'A pressão pedida pela peça precisa ser maior que zero, em mca (até 100).' };

    var conexoes = p.conexoes || {}, ruim = null;
    var qtds = CONEXOES.map(function (c) {
      var n = vazio(conexoes[c.chave]) ? 0 : conexoes[c.chave];
      if (!naoNegativo(n) || n % 1 || n > 1000) ruim = c.nome;
      return n;
    });
    if (ruim) return { erro: 'Confira a quantidade de "' + ruim + '": precisa ser um número inteiro (0, 1, 2…).' };

    function trecho(t, diT) {
      var leq = 0, linhas = [];
      CONEXOES.forEach(function (c, k) {
        if (qtds[k] > 0) {
          var un = COMPR_EQUIV[t.dn][k];
          leq += qtds[k] * un;
          linhas.push({ chave: c.chave, nome: c.nome, quantidade: qtds[k], unitario: un, total: qtds[k] * un });
        }
      });
      var j = fairWhipple(p.vazao, diT), lt = compr + leq, perda = j * lt;
      var dinamica = montante + p.desnivel - perda;
      return {
        dn: t.dn, pol: t.pol, di: diT, velocidade: velocidade(p.vazao, diT), limiteRuido: limiteVelocidade('ruido', diT),
        j: j, conexoes: linhas, leq: leq, lt: lt, perda: perda, pressaoDinamica: dinamica,
        atende: dinamica >= Math.max(peca, PRESSAO_MIN_PONTO) - 1e-9
      };
    }

    var r = trecho(tubo, di);
    var estatica = montante + p.desnivel;
    r.vazao = p.vazao;
    r.comprimento = compr;
    r.desnivel = p.desnivel;
    r.pressaoMontante = montante;
    r.pressaoEstatica = estatica;
    r.pressaoMinima = Math.max(peca, PRESSAO_MIN_PONTO);
    r.pecaAbaixoDaNorma = peca < PRESSAO_MIN_PONTO;
    r.atendeRede = r.pressaoDinamica >= PRESSAO_MIN_REDE - 1e-9;
    r.estaticaAlta = estatica > PRESSAO_MAX_ESTATICA + 1e-9;
    r.semPressao = r.pressaoDinamica < 0;
    // Mesmo trecho em todos os diâmetros de PVC soldável, para comparar
    r.porDiametro = vazio(p.di) ? TUBOS_PVC.map(function (t) { return trecho(t, t.di); }) : null;
    return r;
  }

  var api = {
    AWG: AWG, SECOES_METRICAS: SECOES_METRICAS, MM2_POR_KCMIL: MM2_POR_KCMIL, awgNumero: awgNumero, awgParaMm2: awgParaMm2,
    mm2ParaAwg: mm2ParaAwg, secaoMetrica: secaoMetrica,
    MOTORES_WEG: MOTORES_WEG, W_POR: W_POR, TOLERANCIA_PARTIDA: TOLERANCIA_PARTIDA, motorTipico: motorTipico, correnteMotor: correnteMotor,
    CHUVEIRO: CHUVEIRO, chuveiro: chuveiro, tabelaChuveiro: tabelaChuveiro,
    SECOES: SECOES, TABELA_36: TABELA_36, METODOS: METODOS, FCT_AMBIENTE: FCT_AMBIENTE, FCT_SOLO: FCT_SOLO,
    DISJUNTORES: DISJUNTORES, APARELHOS_AC: APARELHOS_AC, CAIXAS: CAIXAS, PESOS: PESOS, TUBOS_PVC: TUBOS_PVC,
    R20: R20, SECOES_QUEDA: SECOES_QUEDA, reatancia: reatancia, capacidadeMaxima: capacidadeMaxima, TENSAO_MAX: TENSAO_MAX,
    NEUTRO_REDUZIDO: NEUTRO_REDUZIDO, secaoPE: secaoPE,
    resistividade: resistividade, corrente: corrente, quedaTensao: quedaTensao, secaoPorQueda: secaoPorQueda,
    fatorAgrupamento: fatorAgrupamento, fatorTemperatura: fatorTemperatura, disjuntorPara: disjuntorPara,
    dimensionar: dimensionar, iluminacaoVA: iluminacaoVA, pontosTUG: pontosTUG, previsaoCargas: previsaoCargas,
    quadroCargas: quadroCargas, btu: btu, reservatorio: reservatorio, velocidade: velocidade,
    limiteVelocidade: limiteVelocidade, aguaFria: aguaFria, consumoEnergia: consumoEnergia, TARIFA_MAX: TARIFA_MAX,
    taxaOcupacaoMaxima: taxaOcupacaoMaxima, areaCirculo: areaCirculo, CABOS_ELETRODUTO: CABOS_ELETRODUTO,
    SECOES_ELETRODUTO: SECOES_ELETRODUTO, ELETRODUTOS: ELETRODUTOS, TRECHO_MAX: TRECHO_MAX, CURVAS_MAX: CURVAS_MAX, eletroduto: eletroduto,
    quedaTensaoTotal: quedaTensaoTotal, limiteTotal: limiteTotal, LIMITE_TERMINAL: LIMITE_TERMINAL,
    energiaSolar: energiaSolar, DISPONIBILIDADE: DISPONIBILIDADE, MICROGERACAO_KW: MICROGERACAO_KW, MINIGERACAO_KW: MINIGERACAO_KW,
    EXT_RISCOS: EXT_RISCOS, EXT_PORTATEIS: EXT_PORTATEIS, EXT_SOBRERRODAS: EXT_SOBRERRODAS,
    riscoPorCarga: riscoPorCarga, gradeExtintores: gradeExtintores, extintores: extintores,
    fairWhipple: fairWhipple, perdaDeCarga: perdaDeCarga, CONEXOES: CONEXOES, COMPR_EQUIV: COMPR_EQUIV, KPA_POR_MCA: KPA_POR_MCA,
    PRESSAO_MIN_PONTO: PRESSAO_MIN_PONTO, PRESSAO_MIN_REDE: PRESSAO_MIN_REDE, PRESSAO_MAX_ESTATICA: PRESSAO_MAX_ESTATICA
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.Calc = api;
})(this);
