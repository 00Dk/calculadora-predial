# Conferência com as normas – 05 e 06/12/2026

O texto oficial das normas ABNT é pago e não estava disponível. A conferência usou fontes que **reproduzem as tabelas e os itens da norma**, e os números foram comparados por programa quando possível.

Legenda: **Confere** = igual à fonte · **Corrigido** = estava errado ou impreciso e foi ajustado · **Fonte secundária** = só há confirmação em material que cita a norma · **Não é norma** = prática ou bibliografia, e o site avisa.

## Fontes

- [P] Prysmian, *Guia de dimensionamento de cabos para baixa tensão*, Rev9 (reproduz as tabelas da NBR 5410:2004): https://br.prysmian.com/sites/default/files/atoms/files/Guia_de_Dimensionamento-Baixa_Tensao_Rev9.pdf
- [U] UFV, Aula 6 – Previsão de cargas (imagens do texto da NBR 5410:2004, itens 9.5.2.1 e 9.5.2.2): https://gesep.ufv.br/wp-content/uploads/2021/07/Aula-6-previsaodecargas.pdf
- [E] Elektro, *Instalações elétricas residenciais*, parte 2 (exigências de DR da NBR 5410): https://www.coe.ufrj.br/~kleber/INST_ELET_RES_PARTE_02.pdf
- [T] UFPB, TCC Igor Melo Vidal, 2024 (NBR 5626:1998 Anexo A e NBR 5626:2020): https://repositorio.ufpb.br/jspui/bitstream/123456789/35984/1/2024_1_TCC_Igor_Melo_Vidal.pdf
- [S] Sienge e O Setor Elétrico (situação da revisão da NBR 5410): https://sienge.com.br/blog/nbr-5410/ · https://www.osetoreletrico.com.br/?p=165324
- [C] CBIC, boletim de normas técnicas ago–set/2026: https://cbic.org.br/inovacao/wp-content/uploads/sites/23/2026/09/boletim-de-normas-tecnicas-setor-da-construcao-civil-ago-e-set26.pdf
- [W] WEG, *Soluções integradas para instalações elétricas* (minidisjuntores NBR NM 60898): https://static.weg.net/medias/downloadcenter/hec/h5f/WEG-solucoes-integradas-para-instalacoes-eletricas-50009824-pt.pdf
- [Si] Siemens, catálogo de minidisjuntores 5SL/5SY/5SP, jan/2022: https://assets.new.siemens.com/siemens/assets/api/uuid:5e2a000b-6c1f-43be-853e-1799db7956e2/catalogo-minidisjuntores-janeiro-2022-net.pdf
- [Ti] Tigre, ficha técnica Linha Soldável, jul/2025 (NBR 5648): https://tigresite.s3.amazonaws.com/2025/08/FT_Linha-Soldavel.pdf
- [OS] O Setor Elétrico, *A divisão da instalação em circuitos conforme a ABNT NBR 5410:2004*: https://www.osetoreletrico.com.br/a-divisao-da-instalacao-em-circuitos-conforme-a-abnt-nbr-54102004/

## Elétrica – NBR 5410:2004 (vigente; o 2º projeto de revisão esteve em consulta nacional até 15/10/2026 [C])

| Item | Resultado | Fonte |
|---|---|---|
| Tabela 36 – capacidade de condução, cobre/PVC, métodos A1 a D, 1,5 a 120 mm² (144 valores, no site e na planilha) | Confere, 144 de 144 | [P] p. 9 |
| Tabela 40 – fatores de temperatura, PVC, ar e solo | Confere | [P] p. 14 |
| Tabela 42 – fatores de agrupamento (ref. 1, feixe/eletroduto) | Confere | [P] p. 15 |
| Descrição dos métodos A1, A2, B1, B2, C, D | Confere | [P] p. 7 |
| Seção mínima: iluminação 1,5 mm², força e tomadas 2,5 mm² | Confere | [P] p. 5 |
| Neutro igual à fase; neutro menor só em trifásico equilibrado acima de 25 mm², mesmo metal, neutro protegido e 3ª harmônica até 15 % (6.2.6.2) | Confere; neutro **acrescentado** no resultado, com o neutro reduzido como opção | [P] p. 5 |
| Terra (PE): igual à fase até 16 mm², 16 mm² até 35, metade acima, na seção padronizada mais próxima (Tabela 58) | Confere; **acrescentado** no resultado | [P] p. 6 |
| Terra fora do eletroduto ou do cabo das fases: mínimo 2,5 mm² com proteção mecânica e 4 mm² sem | **Acrescentado** no resultado e nas perguntas | [P] p. 6 |
| Limites de queda: 4 % terminais, 5 % do ponto de entrega em BT, 7 % de transformador/gerador | Confere; descrição do 5 % e do 7 % **corrigida** (estava simplificada) | [P] p. 20 |
| Coeficiente de temperatura do cobre 0,00393/°C, condutor a 70 °C | Confere | [P] p. 21 |
| Ib ≤ In ≤ Iz e I2 ≤ 1,45 Iz (5.3.4.1) | Fonte secundária, confere; texto do site **completado** com a NBR NM 60898 (curvas de disparo com 1,13 e 1,45 × In) | material da UDESC, [Si] p. 5 e 17 |
| Iluminação: 100 VA até 6 m²; +60 VA por 4 m² inteiros (9.5.2.1.2) | Confere | [U] p. 16 |
| Número de tomadas por cômodo (9.5.2.2.1) | Confere | [U] p. 23–24 |
| Potência das tomadas: 600 VA até 3 pontos, 2 se mais de 6 no conjunto; 100 VA nos demais (9.5.2.2.2) | **Corrigido**: a regra dos 2 pontos é opcional ("admite-se"); o site aplicava sempre. Agora usa 3 por padrão, como os exemplos Elektro e Schneider, com opção para 2 | [U] p. 25 e 28 |
| Chuveiro/aquecedor ligado sem tomada (9.5.2.3) | **Corrigido** (o site chamava de "tomada") | [U] p. 25 |
| Locais que exigem DR 30 mA | **Corrigido** (lista estava incompleta: faltavam pontos em locais com banheira ou chuveiro e tomadas internas que alimentam equipamentos externos) | [E] p. 62 |
| Queda de tensão | **Corrigido** em 05/12/2026: agora usa o método completo (R da NBR NM 280 a 70 °C, reatância e FP). O método antigo, com cobre puro, dava queda até ~13 % menor que a real com cabo flexível | [P] p. 21–24 |
| Disjuntor entre a corrente de projeto e a capacidade do cabo (Ib ≤ In ≤ Iz) | **Acrescentado**: o resultado mostra o maior disjuntor que o cabo aceita | [P], [Si] |
| Comprimento máximo do circuito pela queda de tensão | **Acrescentado** no resultado | [P] p. 21–24 |
| Seis critérios de seção (6.2.6.1.2): mínima, capacidade, queda, sobrecarga, curto-circuito e choque | O site confere os quatro primeiros. Curto-circuito (5.3.5) e seccionamento automático (5.1.2.2.4) dependem da impedância da rede: a página avisa | [P] p. 4 |
| Alumínio (6.2.3.8): nunca em residência nem em local BD4; comércio só a partir de 50 mm² em local BD1; indústria a partir de 16 mm² com subestação ou fonte própria; sempre com pessoas qualificadas | **Acrescentado** na queda de tensão (aviso no resultado e pergunta) | [P] p. 4 |
| Método D (eletroduto enterrado): só cabo com cobertura (Tabela 33); solo de 2,5 K·m/W a 0,7 m; eletrodutos lado a lado pela Tabela 45 | **Acrescentado** aviso no resultado e pergunta. A calculadora não aplica a Tabela 45 e avisa | [P] p. 7–8 e 17–18 |
| DR de 30 mA (5.1.3.2.2) lembrado no resultado | **Acrescentado** | [E] p. 62 |
| Divisão em circuitos (9.5.3): equipamento acima de 10 A em circuito próprio; tomadas de cozinha e lavanderia em circuitos exclusivos | **Acrescentado** na previsão de cargas | [OS] |
| Faixas de desequilíbrio (10 % / 20 %) no quadro de cargas | Não é norma; o site avisa | – |

## Hidráulica – NBR 5626:2020 (vigente; substituiu a NBR 5626:1998 e a NBR 7198:1993 [T])

| Item | Resultado | Fonte |
|---|---|---|
| Pesos relativos e vazões de projeto (Anexo A da NBR 5626:1998) | Confere; **acrescentados** bebedouro (nome corrigido), mictório sem sifão e torneira elétrica | [T] p. 26–27 |
| Q = 0,3 × √ΣP; trecho com uma peça usa a vazão da peça | Confere; regra da peça única **acrescentada** | [T] p. 26 |
| O site dizia que o método dos pesos é da norma atual | **Corrigido**: a NBR 5626:2020 deixa o método a critério do projetista; o dos pesos segue reconhecido | [T] p. 13 |
| Velocidade máxima 3 m/s | É da edição de 1998 (**corrigido** no texto); acrescentado o limite contra ruído 14 × √D (Creder), que agora é o padrão | [T] p. 22–23 |
| Diâmetros internos do PVC soldável (DN 20 a 110) | Confere: externo e espessura da NBR 5648 na ficha do fabricante | [T] p. 23, [Ti] p. 1 |
| Reserva mínima de 24 h de consumo | Fonte secundária (o texto antigo "1 dia, até 3 dias" foi **ajustado**) | engenharia360 |
| Consumo por pessoa (200/150/120/50 L) | Não é norma: bibliografia (Macintyre, Creder); o site avisa | – |
| Divisão 60 % inferior / 40 % superior | Não é norma: prática de projeto; o site diz "é comum" | – |

## Outros

| Item | Resultado |
|---|---|
| BTU 600/800 por m² + 600 por pessoa e aparelho | Não é norma ABNT; o site avisa e indica a NBR 16401-1 (**nova edição de 11/2024**; o site citava a de 2008) para o cálculo completo |
| Esgoto: declividade 2 % até DN 75 e 1 % a partir de DN 100 (NBR 8160) | Fonte secundária, confere |
| NBR 10898 (iluminação de emergência) | Edição vigente de 2023 |
| NBR 10844 (águas pluviais) | Sem substituta encontrada; edição de 1989 |
| Lei 13.589/2018 (PMOC) | Confere (planalto.gov.br) |
| Checklist citava NBR 7198 para água quente | **Corrigido** para NBR 5626:2020 |

## Normas complementares (compatibilização) – 05/12/2026

Normas e regulamentos que andam junto com as NBR usadas no site e nas planilhas. Nenhum conflito com as contas; os ajustes foram de texto e de referência.

| Norma ou regulamento | Onde entra | Resultado |
|---|---|---|
| NBR NM 60898 (minidisjuntores) | Lista de disjuntores do site e da planilha | Confere: a série 6 a 125 A, inclusive 70 A, existe nos catálogos [W] p. 19 e [Si] p. 8. Curva B 3–5 × In e C 5–10 × In [W] p. 6. Página de cabo e disjuntor **acrescentada** |
| NBR 5648 (PVC soldável água fria) | Diâmetros internos da calculadora de água fria | Confere [Ti]. **Acrescentado** na página: PVC marrom só para água fria, 750 kPa a 20 °C, até 45 °C |
| NBR 5419:2026 (SPDA e DPS), publicada em 03/2026; a edição de 2015 só vale em casos de transição | Checklist (DPS e aterramento) e página de cabo e disjuntor | **Atualizado**: o checklist cita a edição de 2026 e pede DPS coordenado com o da entrada [O Setor Elétrico](https://www.osetoreletrico.com.br/?p=167303) |
| NR-10, nova redação (Portaria MTE 737, de 29/05/2026; vigência em 01/06/2027) | Checklist e página de cabo e disjuntor | **Acrescentado** item de aviso de risco e partes vivas protegidas no checklist [CBIC](https://cbic.org.br/nova-nr-10-atualiza-regras-para-gestao-dos-riscos-eletricos-e-entra-em-vigor-em-2027/) |
| NBR 14136 (plugues e tomadas) | Checklist | Já citada; mantida |
| Normas das distribuidoras (em SP, Enel: LIG BT e CNS-OMBR-MAT-23-1563) | Previsão de cargas e quadro de cargas | Compatível: o site já diz que carga instalada não é demanda e manda usar a norma da distribuidora |
| ANEEL PRODIST, Módulo 8 (faixas de tensão de fornecimento) | Queda de tensão | **Acrescentado**: a variação da rede não entra nos 4 %/5 %/7 % da NBR 5410 |
| NBR 13570 (afluência de público) e NBR 13534 (saúde) | Escopo da calculadora de cabo | **Acrescentado** aviso de que têm exigências a mais |
| NBR 16401-1:2024 (carga térmica) | BTU | **Corrigido** para a edição de 2024 [Target](https://www.normas.com.br/visualizar/genius-faq/12191/conforme-nbr16401-1-de-11-2024-como-executar-o-calculo-de-carga-termica) |
| Decreto SP 69.118/2024 e ITs do Corpo de Bombeiros de 2025 (substituiu o Decreto 63.911/2018) | Checklist, itens de incêndio | **Atualizado** para citar o decreto; em outros estados vale o regulamento local [ALESP](https://www.al.sp.gov.br/repositorio/legislacao/decreto/2024/decreto-69118-09.12.2024.html) |
| Lei 13.589/2018 (PMOC) | Checklist | Já citada; mantida |

## Validação com exemplos reais e questões de prova – 05/12/2026

Cada exemplo virou um teste automático em `testes/index.html` (110 testes na época; 134 desde 06/12/2026, com a calculadora de consumo, todos passando).

| Ferramenta | Exemplo usado | Resultado |
|---|---|---|
| Cabo e disjuntor | IFSC, exercícios resolvidos 1, 2, 3, 4 e 7 [IF] | Iguais: corrente, Iz, seção e disjuntor |
| Cabo e disjuntor | Manual Elektro/Pirelli, projeto residencial: circuitos 3, 11, 12 e distribuição [E] p. 87–98 | Mesma seção. Disjuntor 32 A em vez de 30 A e 63 A em vez de 70 A: o livro usa a série antiga (15, 30 A); a seção não muda |
| Queda de tensão | Tabela 19 do Guia Prysmian, 48 valores de V/A·km (mono e tri, FP 0,80 e 0,95) [P] p. 24 | Iguais com erro de até 2,5 % |
| Queda de tensão | IFSC, exercícios 5 e 6 [IF] | Iguais. No 5a o gabarito usou 25 m em vez de 45 m; com 45 m a resposta certa é 2,5 mm² |
| Queda de tensão e cabo | Apostila da UDESC, Projeto Residencial módulo III (Prof. Marcos Fergütz, 2024) [UD] | CCM trifásico 237 A, 20 m, 120 mm², FP 0,89: site 0,76 %, apostila 0,77 %. Chuveiro 4.400 W: 2,5 mm² sozinho e 4 mm² dividindo eletroduto, como na apostila. Chuveiro 6.400 W a 35 °C com 3 circuitos: 10 mm² e 32 A. As tabelas de watts × metros da apostila usam a resistividade a 20 °C; o site usa 70 °C e fica um pouco mais conservador |
| Cabo e disjuntor | Manual da ducha Lorenzetti Advanced: tabela de instalação de 6 modelos em 127 e 220 V (método B1, cabo rígido) [L] | Mesma seção nos 6. Distância máxima com diferença de até 2,5 %. O disjuntor do manual fica sempre entre a corrente de projeto e a capacidade do cabo; onde o manual pede 30 A, o site indica 32 A (série atual) |
| Previsão de cargas | Guia Schneider Electric, casa de 1 dormitório (via aula UFV) [U] p. 19 e 28 | Iguais: iluminação, nº de tomadas e 5.600 VA de TUG, depois da correção dos 600 VA |
| Quadro de cargas | Manual Elektro: 12 circuitos, 20.080 VA | Total igual; desequilíbrio entre fases abaixo de 1 % |
| BTU | Exemplo do site Zoom (12 m², sol da tarde, 2 pessoas, 1 TV) [Z] | Igual: 10.800 BTU/h |
| Reservatório | Material de aula da USP (moradia, 200 pessoas) e questão EAGS 2015 [Q] | USP igual. EAGS: total igual (20.160 L); a questão divide também a reserva de incêndio em 2/5 e 3/5, e o site põe o incêndio todo no superior. A página explica as duas formas |
| Diâmetro de água fria | Projeto publicado na revista REEC (2022), trechos A-B, B-C e G-H [R] | Vazões iguais. O artigo usa a fórmula também em trecho de uma peça só (0,19 L/s no chuveiro); o site usa a vazão da peça (0,20 L/s), como pede a NBR 5626:1998 |

Fontes da validação:

- [IF] IFSC, *Resolução dos exercícios sobre dimensionamento de condutores*, 2024: https://wiki.sj.ifsc.edu.br/images/f/fb/Resolucao_Exercicios_Dim_Condutores_2024.pdf
- [Z] Zoom, *Saiba como escolher ar-condicionado na capacidade certa*: https://www.zoom.com.br/ar-condicionado/deumzoom/saiba-como-escolher-ar-condicionado-na-potencia-certa
- [Q] Questão EAGS 2015 (Obras): https://militares.estrategia.com/public/questoes/Num-edificio-310952d0d66e
- [R] Ferreira et al., REEC v. 18, n. 2, 2022 (dimensionamento de rede de distribuição predial de água fria).
- [L] Lorenzetti, manual da ducha Advanced (tabela de instalação): https://www.lorenzetti.com.br/manuais/advanced/manual.pdf
- [UD] UDESC, Fergütz, *Instalações Elétricas – Projeto Residencial, Módulo III*, 2024: https://udesc.br/arquivos/udesc/id_cpmenu/9731/projeto_residencial_3_v8_24_17230518108571_9731.pdf

## Testes de robustez (tentativas de quebrar) – 06/12/2026

| Ataque | Antes | Agora |
|---|---|---|
| Potência digitada "4.400" (jeito brasileiro) | Lia 4,4 W e indicava disjuntor de 6 A para um chuveiro | Lê 4.400 W. Campos viraram texto e o site entende vírgula decimal e ponto de milhar |
| Texto, sinal de menos, número quebrado em campo inteiro, fora de mínimo/máximo | Alguns eram ignorados em silêncio | O campo fica vermelho e o resultado diz qual campo conferir |
| Cômodo ou circuito com medida/potência inválida | Linha sumia da soma sem aviso | Erro com o nome do cômodo ou do circuito |
| Queda maior que a própria tensão (100 A, 1 km, 1,5 mm²) | Mostrava tensão na carga negativa | Avisa que o cabo não serve |
| Corrente acima da capacidade do cabo na queda de tensão | Dizia só "atende ao limite" | Avisa que o cabo esquenta e manda para a calculadora de cabo |
| Cabo sem comprimento | Dizia "queda até 4 %: 2,5 mm²" sem ter conferido | Avisa "queda de tensão não conferida" |
| Queda máxima acima de 7 % ou tensão acima de 1.000 V | Aceitava | Erro (limites da NBR 5410) |
| Corrente por fase no quadro com circuitos fase-fase | Até 15 % abaixo do real (metade da potência ÷ tensão fase-neutro) | Soma vetorial: chuveiro de 5.500 W em 220 V = 25 A nas duas fases; mostra também a corrente no neutro |
| Link alterado com código (`<img onerror>`) nas linhas | Rodava o código na página | Valores escapados; o código vira texto e é recusado |
| Link com opção que não existe (sistema=xyz) | Ficava sem opção | Mantém a opção padrão |

Além disso, um teste sorteia 3.000 circuitos (sistemas, potências, métodos, temperaturas, agrupamentos, comprimentos) e confere em todos: Ib ≤ In ≤ Iz, queda dentro do limite e que nenhuma seção menor serviria.

## Consumo de energia e conta de luz – 06/12/2026

Fontes desta seção (consultadas em 06/12/2026):

- [AN1] ANEEL, *Bandeiras Tarifárias* (página modificada em 12/11/2026): https://www.gov.br/aneel/pt-br/assuntos/tarifas/bandeiras-tarifarias
- [AN2] ANEEL, *Custo da energia que chega aos consumidores*: https://www.gov.br/aneel/pt-br/assuntos/tarifas/entenda-a-tarifa/custo-da-energia-que-chega-aos-consumidores
- [EB] *Consumo de energia dos aparelhos elétricos*, tabela com fonte Eletrobras, cópia da UNESP/IGCE (2007): https://igce.rc.unesp.br/Home/ComissaoSupervisora-old/ConservacaodeEnergiaCICE/tabela_consumo.pdf
- [GO] Secretaria de Educação de Goiás, *Atividade 6, 8º ano: cálculo de consumo de energia elétrica* (2021): https://portal.educacao.go.gov.br/wp-content/uploads/2021/03/Atividade-6-8o-ano-CN-Calculo-de-consumo-de-energia-eletrica.pdf
- [AG] AGEMS (agência reguladora de MS), *Gastos com energia elétrica podem ser controlados estimando o consumo dos aparelhos* (23/07/2015): https://www.agems.ms.gov.br/gastos-com-energia-eletrica-podem-ser-controlados-estimando-o-consumo-dos-aparelhos/
- [DN] Diário do Nordeste, *Saiba o que significam as tarifas TE e TUSD das contas de energia* (22/01/2022): https://diariodonordeste.verdesmares.com.br/negocios/saiba-o-que-significam-as-tarifas-te-e-tusd-das-contas-de-energia-1.3175887
- [ID] Idec, *Conheça sua conta de luz*: https://idec.org.br/edasuaconta/a-conta
- [CB] Correio Braziliense, *Inmetro ensina como reduzir consumo de energia da geladeira* (14/01/2026): https://www.correiobraziliense.com.br/aqui/2026/01/14/inmetro-ensina-como-reduzir-consumo-de-energia-da-geladeira/

| Item | Resultado | Fonte |
|---|---|---|
| kWh/mês = W × horas por dia × dias ÷ 1.000 (a calculadora multiplica também pela quantidade); custo = kWh × tarifa | Confere, mesma fórmula | [AG], [GO] |
| Tarifa | Não vem embutida: quem usa digita a da própria conta. Acima de R$ 5/kWh o site avisa que pode ter sido digitada em centavos | – |
| Bandeiras: verde sem acréscimo; amarela R$ 0,01885/kWh; vermelha 1 R$ 0,04463/kWh; vermelha 2 R$ 0,07877/kWh; cor definida todo mês; desde 2015; não vale nos sistemas isolados | Confere com a página oficial. A ANEEL não diz se os valores incluem tributos, e o site não afirma isso | [AN1] |
| Tributos: PIS/COFINS (federal), ICMS (estadual), Contribuição para Iluminação Pública (municipal) | Confere | [AN2], [ID] |
| Bandeira cobrada na conta como valor adicional | Confere | [ID] |
| TUSD (uso do sistema de distribuição) e TE (energia) em linhas separadas na descrição do faturamento; não é cobrança em dobro | Fonte secundária (jornal, 2022). O site diz "muitas contas" e manda somar as duas | [DN] |
| Preço médio = total a pagar ÷ kWh do mês | Conta simples, sem fonte; o site avisa que sai um pouco acima da tarifa | – |
| Etiqueta do Inmetro (ENCE) da geladeira mostra o consumo mensal em kWh | Fonte secundária (jornal, 2026); o material de Goiás usa uma geladeira de 35,4 kWh/mês | [CB], [GO] |
| Ar-condicionado: potência × horas é estimativa pelo alto | Confere: a tabela da Eletrobras conta metade (1.000 W, 8 h, 30 dias = 120 kWh) | [EB] |

Validação (cada exemplo virou teste em `testes/index.html`; 24 testes de consumo, 134 no total, todos passando):

| Exemplo usado | Resultado |
|---|---|
| Tabela da Eletrobras, 15 aparelhos (chuveiro 3.500 W 40 min = 70 kWh, ferro, micro-ondas, lâmpadas, TV, ventilador, torneira, computador, aquecedor, secador, boiler, fogão de 4 chapas, bomba d'água) [EB] | Iguais (diferença até 0,005 kWh, do arredondamento da tabela) |
| Tabela da Eletrobras, ar-condicionado [EB] | A tabela dá metade da fórmula; o site explica e sugere lançar metade das horas |
| Goiás: LED 9 W 8 h = 2,16 kWh = R$ 1,18; chuveiro 4.600 W 4 × 10 min = 92 kWh = R$ 50,32; geladeira 35,4 kWh = R$ 19,36; questão 4 = R$ 0,52 [GO] | Iguais. O total do material (R$ 78,86) tem erro de soma: o certo é R$ 70,87 |
| Contas à mão (exemplo da página: 122,6 kWh, R$ 104,21) | Iguais |
| Tentativas de quebrar: texto, vazio, negativo, horas acima de 24, dias acima de 31, quantidade quebrada, tarifa zero, infinita ou em centavos, potência de 1e308 W, "4.400" e "0,85" | Erro com o nome do aparelho, ou leitura certa do número |
| Link alterado com código no nome do aparelho e na tarifa (o teste abre a página de verdade) | O código vira texto e não roda; campos errados ficam vermelhos. O teste precisa de servidor local |

Rever os valores das bandeiras quando a ANEEL mudar (a página da ANEEL mostra a data da última modificação).

## Perda de carga e pressão na água fria – 06/12/2026

Página `hidraulica/perda-de-carga.html`, função `Calc.perdaDeCarga` (reaproveita `TUBOS_PVC`, `velocidade` e `limiteVelocidade` da calculadora de diâmetro).

Fontes desta seção (consultadas em 06/12/2026):

- [N20] ABNT NBR 5626:2020, segunda edição, 29/06/2020, itens 6.8 e 6.9 (cópia do texto publicada em normadedesempenho.com.br): https://normadedesempenho.com.br/wp-content/uploads/2022/10/NBR-5626-2020.pdf
- [T] UFPB, TCC Igor Melo Vidal, 2024: equação (1), Tabela 4, Figura 5 (tabela da Tigre) e Apêndices A, E e H (dimensionamento completo, trecho por trecho): https://repositorio.ufpb.br/jspui/bitstream/123456789/35984/1/2024_1_TCC_Igor_Melo_Vidal.pdf
- [TG] Tigre, *Manual Técnico* (5ª ed., 2013), tabela "Perdas de carga localizadas – sua equivalência em metros de tubulação de PVC rígido", lida na Figura 5 de [T] (fonte: Tigre, 2016): https://tigrecombr-prod.s3.amazonaws.com/default/files/2019-08/Tigre_Manual+Tecnico.pdf
- [SZ] Prof. Suzuki, *Unidade Web*, aula 4: cálculo da perda de carga e da pressão dinâmica: https://www.suzuki.arq.br/unidadeweb/aula%204/aula4.htm

| Item | Resultado | Fonte |
|---|---|---|
| Fair-Whipple-Hsiao para tubo liso (PVC, cobre): J = 8,69 × 10⁵ × Q^1,75 × D^-4,75 (m/m, L/s, mm) | Confere; é a mesma fórmula de Q = 55,934 × J^0,571 × D^2,714 (SI), e há teste disso. Alguns materiais escrevem 0,000859 em vez de 0,000869 (cerca de 1 % abaixo): o site segue a constante de [T] | [T] p. 23 |
| A fórmula é da NBR 5626:1998 (Anexo A); a de 2020 não traz a fórmula | O site diz "a NBR 5626:1998 trazia a fórmula". Ela continua sendo usada na bibliografia e em [T] | [T], [N20] |
| Comprimentos equivalentes, 16 peças × 9 diâmetros (DN 20 a 110) | Confere, 144 de 144 (teste compara cada valor) | [TG] via [T] p. 23 |
| Pressão dinâmica no ponto de utilização: a necessária para a vazão de projeto e, em qualquer caso, pelo menos 10 kPa (1 mca) | Confere (6.9.1 e 6.9.2). A edição de 1998 aceitava 5 kPa na caixa de descarga; o texto de 2020 não traz essa exceção, e o site avisa | [N20] p. 22 |
| Pressão dinâmica em qualquer ponto da rede ≥ 5 kPa (0,5 mca), exceto trechos verticais da saída do reservatório elevado para o barrilete | Confere (6.9.3 e 6.9.4) | [N20] p. 22 |
| Pressão estática nos pontos de utilização ≤ 400 kPa (40 mca) | Confere (6.9.5) | [N20] p. 22 |
| Velocidade | **A edição de 2020 não fixa número**: pede limitar a velocidade contra ruído (NBR 10152) e golpe de aríete (6.8.1 e 6.8.3). Os 3 m/s aparecem só na nota do 6.8.3 ("limita a magnitude dos picos"). O site avisa acima de 3 m/s e acima de 14√D (Creder), sem tratar como erro | [N20] p. 21 |
| 10 kPa = 1 mca | A norma arredonda; a calculadora compara em mca e mostra kPa com 1 mca = 9,80665 kPa | [N20] |
| Registro de pressão do chuveiro lançado como registro de globo | Prática da bibliografia ([SZ] usa 11,40 m na coluna ¾"); o site diz isso no exemplo | [SZ] |
| Sobrepressão transitória de até 200 kPa | Não conferida no texto; a calculadora não usa | – |

Validação (cada exemplo virou teste em `testes/index.html`; 32 testes de perda de carga, 166 no total, todos passando):

| Exemplo usado | Resultado |
|---|---|
| Contas à mão: J(0,3 L/s; 17 mm) = 0,1511 m/m; escala Q^1,75 e D^-4,75; exemplo da página (chuveiro 0,2 L/s, 6 m, 5 peças, 2,5 m): DN 20 → perda 1,72 mca e 0,78 mca no ponto (não atende); DN 25 → 0,57 e 1,93 mca | Iguais |
| [T] Apêndice H, coluna AB (1,65 L/s, DN 40, Lt 8,30 m, desce 6,8 m) | J 0,094; perda 0,78; pressão 6,02 mca: iguais |
| [T] coluna KL (1,25 L/s, DN 32, 3,30 m, 8,55 mca + 2,4 m) | Perda 0,59; pressão 10,36 mca (TCC 10,37, arredondamento) |
| [T] ramal (0,32 L/s; 5,05 m), ponto (0,12 L/s; 6,50 m) e chuveiro (0,09 L/s; 15,10 m) | Iguais: 3,17 / 2,67 / 0,99 mca. O chuveiro fica abaixo de 1 mca nos dois |
| [T] ramal AB com hidrômetro (0,50 L/s, DN 25, 13,97 m) | Tubo 1,66 mca + hidrômetro 1,32 mca = 2,98 mca, pressão 2,02: iguais. A calculadora não inclui o hidrômetro e avisa |
| [SZ] banheiro com Ø 20 mm, coluna ¾" da tabela | Comprimentos equivalentes iguais (2,60 e 16,20 m). J a até 5 % do ábaco; perda total 0,90 mca (aula 0,93); chuveiro sem pressão nos dois (−0,15 e −0,18 mca) |
| Tentativas de quebrar: vazão zero, negativa, texto ou infinita; DN que não existe; Ø interno maior que o externo; comprimento negativo; desnível vazio ou acima de 500 m; conexão quebrada (1,5) ou negativa; "0,2" e "2,5" | Erro com o campo ou a peça, ou leitura certa |
| Link alterado (o teste abre a página de verdade): exemplo em DN 25 abre preenchido (0,57 e 1,93 mca); ponto acima da caixa avisa que a água não chega; código na vazão, DN "xyz", comprimento negativo e joelho quebrado | Valores certos; campos errados ficam vermelhos; DN volta ao padrão; o código não roda |

Falta: um exemplo resolvido de fabricante com o resultado final (o Manual Técnico da Tigre tem mais de 10 MB e não abriu para leitura). A tabela da Tigre foi conferida pela imagem reproduzida em [T].

## O que ainda depende do texto oficial

- Comparar com o texto oficial das normas (empresas e bibliotecas de universidades costumam ter a coleção ABNT): itens marcados como "fonte secundária".
- Quando a nova NBR 5410 for publicada, rever DR, AFDD e as tabelas.
