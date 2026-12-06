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

  var api = {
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
    SECOES_ELETRODUTO: SECOES_ELETRODUTO, ELETRODUTOS: ELETRODUTOS, TRECHO_MAX: TRECHO_MAX, CURVAS_MAX: CURVAS_MAX, eletroduto: eletroduto
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.Calc = api;
})(this);
