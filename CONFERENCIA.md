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

## Conversor AWG ↔ mm² e corrente de motor – 06/12/2026

Fontes desta seção (consultadas em 06/12/2026):

- [AS] ASTM B258-02, *Standard Nominal Diameters and Cross-Sectional Areas of AWG Sizes of Solid Round Wires*: Tabela 1, itens 4 a 6 e Nota Explicativa 1 (cópia publicada pela Altana): https://www.altanatubes.com.br/Blog/AWG/ASTM-B258.pdf. A edição atual é a B258-18 (reafirmada em 2026); a lei do AWG e a tabela não mudaram.
- [LT] Lapp Tannehill (fabricante), *Solid Conductor AWG Dimensions Chart*: https://www.lapptannehill.com/resources/technical-information/solid-conductor-awg-dimensions-chart
- [P] Guia Prysmian Rev9, Tabela 18 (seções da NBR NM 280), p. 23; seção mínima da NBR 5410 (Tabela 47), p. 5.
- [W22] WEG, *W22 – Motor Elétrico Trifásico*, catálogo técnico mercado Brasil, cód. 50023622, rev. 43, 11/2026: https://static.weg.net/medias/downloadcenter/he2/h18/WEG-WMO-W22-50023622-pt.pdf
- [MPW] WEG, *Disjuntores-motores MPW*, cód. 50009822/41 (12/2023): https://static.weg.net/medias/downloadcenter/h1b/h43/WEG-disjuntores-motores-linha-mpw-50009822-catalogo-portugues-br-dc.pdf
- [W] e [Si]: catálogos de minidisjuntores já listados no início.

| Item | Resultado | Fonte |
|---|---|---|
| Lei do AWG: 36 AWG = 5 mils e 4/0 = 460 mils, 39 passos; d = 0,127 × 92^((36 − n)/39) mm | Confere | [AS] Nota 1 |
| Diâmetro arredondado a 0,1 mil; área em cmil = d²; mm² = d² × 5,067 × 10⁻⁴ | Confere. O site arredonda igual à norma: as 28 bitolas de 4/0 a 24 batem exatamente em mils, cmil e mm² | [AS] itens 4 a 6 e Tabela 1 |
| Diâmetro em mm da Tabela 1 | A até 0,01 mm. No 19 AWG, a cópia traz 0,904 mm, mas 35,9 mils = 0,912 mm (provável erro de digitação; o site usa a conta) | [AS] |
| Tabela do fabricante (mils e cmil) | Iguais à ASTM nas 28 bitolas. A página do fabricante escreve "1/10" no lugar de 1/0 | [LT] |
| Diâmetro só vale para fio sólido | Confere: o fabricante avisa que não se aplica a cabo encordoado | [LT] |
| 1 kcmil = 0,5067 mm² | Confere (mm² = cmil × 5,067 × 10⁻⁴) | [AS] |
| Seção métrica mais próxima | Série de 1,5 a 630 mm² da NBR NM 280. Abaixo de 1,5 mm² (16 a 24 AWG) o site diz que não há seção de circuito da NBR 5410. A "mais próxima" pode ser menor que o AWG (1 AWG → 35 mm², 1/0 → 50, 4/0 → 95): o site mostra também a "igual ou maior" e o aviso de que não são equivalentes | [P] p. 5 e 23 |
| Cabo importado: usar a seção real e, nas tabelas da NBR 5410, a seção métrica igual ou menor | Não é norma: regra a favor da segurança, escrita como tal na página | – |
| Rendimento, fp, Ip/In e In do W22 IR3 Premium, IV polos, 60 Hz, 40 potências (0,16 a 750 cv) | Copiados da tabela de dados elétricos. A linha repetida de 1,5 kW (carcaça L90S/L) ficou de fora | [W22] p. 34 |
| I = P ÷ (√3 × V × η × fp) | Confere com o catálogo a até 0,5 % nas 40 potências (o catálogo arredonda a corrente para 2 a 3 algarismos) | [W22] p. 34 |
| In em outras tensões: 440→380 × 1,158; 440→220 × 2; 220→380 × 0,579; 220→440 × 0,5 | Confere: a fórmula fica a até 0,6 % nos 120 casos (40 motores × 3 tensões) | [W22] p. 34 |
| IR2 | Não há mais tabela IR2: a Portaria Interministerial nº 1, de 29/06/2017, exige rendimento mínimo IR3. A página explica e manda usar a placa de motor antigo | [W22] p. 2–3 |
| NBR 17094: tolerâncias (corrente de partida até +20 %, sem limite inferior; rendimento e fp com tolerância) | Citado só o que o catálogo reproduz; o site soma os 20 % na partida para escolher a curva do disjuntor | [W22] p. 21 |
| Ajuste do relé térmico: FS até 1,15 → In × FS; FS ≥ 1,15 → (In × FS) − 5 % | Confere. Na sobreposição (FS = 1,15) o site usa o valor menor | [W22] p. 18, Tabela 11.1 |
| Disjuntor-motor: disparo de curto-circuito fixo em 13 × a corrente máxima | Confere | [MPW] p. 13 |
| Curvas: B 3–5 × In, C 5–10 × In, D 10–20 × In; curva D para motores | Confere | [W] p. 6, [Si] |
| Monofásico | O catálogo W22 é só trifásico: para monofásico o site pede rendimento e fp da placa e não inventa valor típico | – |

Validação (cada exemplo virou teste em `testes/index.html`; 48 testes novos, 182 no total, todos passando):

| Exemplo usado | Resultado |
|---|---|
| Tabela 1 da ASTM B258, 28 bitolas | Iguais em mils, cmil e mm²; diâmetro em mm a até 0,01 mm |
| Tabela Lapp Tannehill, 11 bitolas | Iguais |
| Contas à mão: 12 AWG = 2,053 mm e 3,31 mm²; a cada 3 AWG a área cai à metade (razão 2,005) | Iguais |
| Catálogo WEG W22 IR3, 40 motores na tensão do catálogo e 120 casos em 220/380/440 V | Até 0,5 % e 0,6 % |
| 12 motores um a um (1 cv a 250 cv, em 220, 380 e 440 V) | Iguais ao catálogo a até 0,6 % |
| Contas à mão: 5 cv em 380 V = 8,11 A e partida 70,5 A; monofásico 1 cv, 220 V, η 70 %, fp 0,75 = 6,37 A | Iguais |
| Em cv, a corrente sai 2 % abaixo do catálogo (1 cv = 0,7355 kW; o catálogo usa 0,75 kW) | A página explica e manda digitar em kW para bater |
| Tentativas de quebrar: AWG inexistente (5/0, 25, 0, 2/1, texto, código), mm² zero, negativo ou infinito, "2,5" e "1.000", potência, tensão, rendimento, fp, Ip/In e FS absurdos, unidade inexistente, potência de 1e308 | Erro com o campo certo, ou leitura certa do número |
| Links alterados com código nas duas páginas (o teste abre as páginas de verdade) | O código não roda; campo errado fica vermelho; seleção inválida volta ao padrão |
| Link "calcular o cabo" leva a potência puxada da rede (P ÷ η): a calculadora de cabo dá a mesma corrente | Igual (conferido também no navegador: 20 cv em 220 V → 51,2 A nas duas) |

## Cabo e disjuntor para chuveiro (tabela por potência) – 06/12/2026

Página `eletrica/chuveiro-cabo-e-disjuntor.html`. A tabela não tem número digitado: cada linha sai de `Calc.chuveiro`, que chama `Calc.dimensionar` (já conferida acima) com hipóteses fixas: método B1, 30 °C, um circuito no eletroduto, cobre/PVC, fator de potência 1, queda de 4 %, cabo flexível (classe 5) e rígido (classe 2). 127 V fase-neutro; 220 V fase-fase (fase-neutro dá o mesmo cabo, disjuntor e distância).

Fontes desta seção (consultadas em 06/12/2026):

- [LA] Lorenzetti, manual das duchas Advanced (abr/2024, 372800 REV. B): https://www.lorenzetti.com.br/manuais/advanced/manual.pdf
- [LS] Lorenzetti, manual da Loren Shower Ultra (372553 REV. E): https://www.lorenzetti.com.br/manuais/lorenshower/manual.pdf
- [LF] Lorenzetti, manual da ducha Futura (372441 REV. G): https://www.lorenzetti.com.br/manuais/futura/manual.pdf
- [LT] Lorenzetti, manual das duchas Top Jet e Top Jet Turbo: https://www.lorenzetti.com.br/manuais/topjet/manual.pdf
- [LQ] Lorenzetti, manual da linha Acqua Ultra (tabela em imagem): https://www.lorenzetti.com.br/manuais/acquaultra/index.html
- [LD] Lorenzetti, manual da Ducha Fashion: https://www.lorenzetti.com.br/manuais/duchafashion/manual.pdf
- [FE] Fame, manuais das duchas Evidence 4 temperaturas e Evidence Eletrônica ("AL 0219 – instrução para internet"). O site da Fame aponta os manuais para um endereço interno; as cópias lidas estão no site de peças Canal da Peça: https://bd-sp.canaldapeca.com.br/Fame/Manual%20de%20Instru%C3%A7%C3%A3o/3223_1.pdf e https://bd-sp.canaldapeca.com.br/Fame/Manual%20de%20Instru%C3%A7%C3%A3o/3390_1.pdf
- [FC] Fame, ficha do Chuveiro Compacta Eletrônico 220 V 7.800 W: https://www.fame.com.br/produto/chuveiro-compacta-eletronico-220v-7800w-white-4479
- [AV] AECweb, torneira elétrica Lorenzetti Versátil (127 V 4.500 W e 220 V 5.500 W), só para confirmar que existe aparelho de 4.500 W em 127 V: https://www.aecweb.com.br/produto/torneira-eletrica-versatil/137487
- [N1] Normas.com.br, ficha da ABNT NBR 16305 (*Aparelhos elétricos fixos de aquecimento instantâneo de água – Requisitos de desempenho e segurança*), citada nos manuais para distâncias maiores: https://normas.com.br/visualizar/abnt-nbr-nm/34393/abnt-nbr16305-aparelhos-eletricos-fixos-de-aquecimento-instantaneo-de-agua-requisitos-de-desempenho-e-seguranca

| Item | Resultado | Fonte |
|---|---|---|
| Cabo de todas as 30 linhas de 9 tabelas de fabricante (Lorenzetti: 23; Fame: 7) | Igual à calculadora em todas | [LA] [LS] [LF] [LT] [LQ] [LD] [FE] [FC] |
| Disjuntor do manual | Sempre entre o indicado e o maior que o cabo aceita (Ib ≤ In ≤ Iz). O 30 A do Advanced 6.400 W virou 32 A no Top Jet 6.400 W, igual à calculadora | idem |
| Distância máxima, Lorenzetti (cabo rígido) | Diferença de até 3 % em todas; a Acqua Ultra arredonda para metro inteiro (26 m × 26,8 m) | [LA] [LS] [LF] [LT] [LQ] [LD] |
| Distância máxima, Fame | 3.200 W/127 V e 7.800 W/220 V: até 3 %. 3.200 W/220 V: Fame 33 m, calculadora 34,1 m. 6.800 W/220 V: Fame 32 m, calculadora e Lorenzetti 25,8 m. 5.400 W/127 V: Fame 29 m, calculadora 27,2 m. A Fame mede até o "quadro de medição" e não diz o critério; a página manda usar a menor | [FE] [FC] |
| Potências em 127 V | Manuais: chuveiros até 5.500 W (5.000 e 5.500 W Lorenzetti, 5.400 W Fame); torneira de 4.500 W [AV]. 6.400 a 7.800 W só em 220 V. A página avisa quando a potência digitada não foi achada em 127 V | [LA] [LS] [LF] [LT] [LQ] [LD] [FE] [AV] |
| Circuito exclusivo (9.5.3: equipamento acima de 10 A em circuito próprio) | Confere com [OS]; os manuais pedem "linha direta e exclusiva do quadro" | [OS], [LA] |
| DR de 30 mA em locais com banheira ou chuveiro (5.1.3.2.2) | Confere com [E]; os manuais pedem DR e terra no fio verde; o Advanced lista "aterramento inadequado" e "mais de um aparelho no circuito" como causas de DR desarmando | [E], [LA] [LD] [FE] |
| Sem plugue nem tomada | Dos manuais, não da NBR 5410 | [LA] [LD] [FE] |
| Distância maior que a da tabela: "Tabela 2 da ABNT NBR 16305:2014" | Citado pelos manuais Lorenzetti; a norma não foi lida (é paga). A página manda aumentar o cabo pela calculadora completa | [LA] [N1] |

Testes (25 novos em `testes/index.html`; 159 no total, todos passando): contas à mão (7.500 W/220 V, 5.500 W/127 V, 4.500 W/220 V), tabela igual a `Calc.dimensionar` linha por linha, Ib ≤ In ≤ Iz e queda de exatamente 4 % no comprimento máximo em todas as linhas, 17 linhas dos manuais Lorenzetti (as 6 do Advanced já tinham teste) e 7 da Fame, tentativas de quebrar (texto, vazio, negativo, fora de 1.000–12.000 W, tensão 110/380 V, "7.500", link com código, tensão inexistente no link) e a página de verdade: link preenchido, tabela igual ao cálculo, linha marcada e link para a calculadora completa abrindo com o mesmo cabo e disjuntor.

## Eletroduto pela taxa de ocupação – 06/12/2026

Fontes desta seção (consultadas em 06/12/2026):

- [UD26] UDESC, Fergütz, *Instalações Elétricas – Projeto Residencial, Módulo III* (agosto/2026): https://www.udesc.br/arquivos/udesc/id_cpmenu/9731/projeto_residencial_3_v8_26_SPR1_17854414825896_9731.pdf
- [CB] Cobrecom, catálogo de produtos (PDF de 29/04/2026): https://www.cobrecom.com.br/pca/arquivos/f0e472943eda0b5d776de6242599dc36.pdf
- [SX] Prysmian, folheto *Cabo Sintenax Flex 0,6/1kV* (LV_006, rodapé LV_006_01): https://br.prysmian.com/sites/br.prysmian.com/files/media/documents/LV_006_02_PT_Sintenax_1kV.pdf
- [TR] Tigre, ficha técnica *Eletroduto de PVC Rígido Roscável* (outubro/2013): https://tigresite.s3.amazonaws.com/fichastecnica/default/files/produtos/ficha-tecnica/ft_pt_eletroduto-roscavel_7.PDF
- [TF] Tigre, ficha técnica *Tigreflex* (julho/2025): https://tigresite.s3.amazonaws.com/2025/08/FT_Tigreflex-Amarelo-2025-1-1.pdf
- [TFR] Tigre, ficha técnica *Tigreflex Reforçado* (2025, rev. 5): https://tigresite.s3.amazonaws.com/2025/10/FT_Tigreflex-Reforcado-2025_Rev-5.pdf
- [AM] Amanco Wavin, ficha técnica *Eletroduto Rígido* (FTC000033, rev. dez/2024): https://mediahub.wavin.com/m/2159cf9811cfe732/original/-FT-Eletroduto-Soldavel-e-Roscavel.pdf
- [N15] Target, ABNT NBR 15465 (edição 06/2020, Emenda 1 de 2025): https://normas.com.br/visualizar/abnt-nbr-nm/26420/abnt-nbr15465-sistemas-de-eletrodutos-plasticos-para-instalacoes-eletricas-de-baixa-tensao-requisitos-de-desempenho
- [E] Manual Elektro/Pirelli, parte 2, p. 103 (tabela de tamanho de eletroduto), já listado acima.

| Item | Resultado | Fonte |
|---|---|---|
| Taxa de ocupação máxima: 53 % com um condutor, 31 % com dois, 40 % com três ou mais; área pelo diâmetro externo do cabo e área útil pelo diâmetro interno do eletroduto (NBR 5410:2004, 6.2.11.1.6) | Fonte secundária, confere; a apostila cita o número do item | [UD26] p. 28 |
| Trecho contínuo sem caixa: 15 m dentro e 30 m fora da edificação, menos 3 m por curva de 90° | Fonte secundária, confere. A apostila põe a regra no item 6.2.11.1, sem o número do subitem; o site cita "item 6.2.11.1" | [UD26] p. 30 |
| Área inacessível: um tamanho acima para cada 6 m, ou fração, a mais | Fonte secundária, confere; exemplo de 23 m (25 → 40 mm) virou teste | [UD26] p. 31 |
| No máximo 3 curvas de 90° (até 270°) entre caixas, caixa e ponta ou duas pontas; curva por dobramento sem reduzir o diâmetro interno | Fonte secundária, confere. O site não sugere eletroduto maior quando há mais de 3 curvas | [UD26] p. 31 |
| Só produtos vendidos como eletroduto, não propagantes de chama; só condutor isolado ou cabo dentro; nu só o de aterramento | Fonte secundária, confere (texto na página) | [UD26] p. 30 |
| NBR 15465 (eletrodutos plásticos) | Edição de 2020 com Emenda 1 de 2025; as fichas da Tigre e da Amanco citam a NBR 15465 | [N15], [TR], [AM] p. 2 |
| Diâmetro externo, 750 V flexível: 1,5 = 2,8; 2,5 = 3,45; 4 = 3,9; 6 = 4,55; 10 = 5,9; 16 = 6,8; 25 = 8,9; 35 = 10,0; 50 = 12,3; 70 = 14,0; 95 = 16,0; 120 = 17,8; 150 = 19,8; 185 = 22,0; 240 = 24,4 mm | Copiado do catálogo (Flexicom 450/750 V) | [CB] p. 16 |
| Diâmetro externo, 750 V rígido: fio Plasticom 1,5 = 2,8; 2,5 = 3,3; 4 = 3,7 mm; cabo Plasticom classe 2 de 6 a 240 mm² (6 = 4,7 … 240 = 24,0 mm) | Copiado do catálogo. Em 6 e 10 mm² o fio é mais fino (4,3 e 5,4 mm): o site usa o cabo, do lado seguro | [CB] p. 15 |
| Diâmetro externo, 0,6/1 kV flexível (Sintenax Flex unipolar, PVC): 1,5 = 5,0 … 240 = 29,1 mm | Copiado do folheto | [SX] p. 4 |
| Diâmetro externo, 0,6/1 kV rígido (Gteprom Rígido HEPR, classe 2): 6 = 6,4 … 240 = 26,4 mm | Copiado do catálogo; não há rígido de 0,6/1 kV abaixo de 6 mm² nele, e o site pede o diâmetro do cabo nesse caso | [CB] p. 17 |
| Diâmetro interno do roscável: ½" 16,4; ¾" 21,3; 1" 27,5; 1¼" 36,1; 1½" 41,4; 2" 52,8; 2½" 67,1; 3" 79,6; 4" 103,1 mm | Copiado da ficha. A Amanco dá diâmetro externo médio e parede: a conta dá 16,4 / 21,6 / 27,5 / 35,9 / 41,4 / 52,7 / 67,3 / 79,6 / 103,9 mm, diferença de até 0,8 mm | [TR] p. 1, [AM] p. 9 |
| Diâmetro interno do corrugado: amarelo 15,0 / 19,5 / 25,7 mm; reforçado 14,6 / 18,6 / 25,4 mm (DN 20, 25 e 32) | Copiado das fichas | [TF] p. 3, [TFR] p. 3 |
| DN × rosca do roscável (½" = 20 … 3" = 85; 4" = 110) | Confere com a tabela da apostila (até 3") | [UD26] p. 29 |
| Folga para cabos futuros (multiplicar a área por 1,3 a 1,4) | Não é norma: boa prática da apostila; o site deixa opcional e avisa | [UD26] p. 29 |

Validação (cada exemplo virou teste em `testes/index.html`; 36 testes de eletroduto, 170 no total, todos passando):

| Exemplo usado | Resultado |
|---|---|
| Tabela de área útil de eletrodutos da apostila (9 eletrodutos × total, 53 %, 31 % e 40 %) [UD26] p. 29 | Iguais (36 valores, diferença até 0,1 mm² do arredondamento) |
| Exemplo resolvido: 3 × 1,5 + 2 × 2,5 + 3 × 4 mm², 76,8 mm² → 20 mm; com folga de 30 %, 99,84 mm² → 25 mm [UD26] p. 29 | Iguais, com as áreas da apostila e também com o catálogo Cobrecom (73,0 mm², ½", 34,6 %) |
| Trecho de 23 m em área inacessível: 25 mm → 40 mm [UD26] p. 31 | Igual |
| Manual Elektro: 6 condutores de 4 mm² → 20 mm [E] p. 103 | Igual |
| Tabela do Manual Elektro, 106 casos com 3 a 10 condutores [E] p. 103 | Igual em 79, maior em 25 (o livro é de cabos de outra época) e menor em 2: 7 × 4 mm² e 9 × 2,5 mm² dão ½" no site e 25 mm no livro. Conta: 7 × π × 3,7² ÷ 4 = 75,3 mm², abaixo dos 84,5 mm² (40 % do ½" Tigre): o site está certo com os cabos e o eletroduto atuais. A coluna de 2 condutores ficou de fora: o livro usa 40 % e a norma pede 31 % |
| Contas à mão: 2 cabos de 6,5 mm (66,4 mm²) passam de 31 % do ½" e vão para ¾"; 1 cabo de 240 mm² 0,6/1 kV vai para 1½" (49,4 %); 6 × 4 mm² pede DN 25 no corrugado; 6 × 25 mm² não cabe em corrugado | Iguais |
| Tentativas de quebrar: quantidade negativa, quebrada, acima de 1.000 ou texto; diâmetro zero, negativo, acima de 100 mm ou infinito; seção fora do catálogo; folga, curvas e comprimento inválidos; 1.000 cabos de 240 mm²; "2,8" e "1.000" | Erro com a linha do cabo, ou leitura certa do número, ou "nenhum eletroduto serve" |
| Link alterado com código no tipo de cabo, no diâmetro e no tipo de eletroduto (o teste abre a página de verdade) | O código não roda; os selects voltam ao padrão e os campos errados ficam vermelhos |

Limites que a página avisa: diâmetros mudam de uma marca para outra (o 0,6/1 kV de 4 mm² tem 6,5 mm na Prysmian, com PVC, e 5,7 mm na Cobrecom, com HEPR), por isso há a coluna para digitar o diâmetro; não confere eletroduto metálico, PEAD, eletrocalha nem perfilado.

## Queda de tensão total (alimentador + circuito terminal) – 06/12/2026

Página `eletrica/queda-de-tensao-total.html`, função `quedaTensaoTotal` em `js/calculos.js`. Cada trecho usa a mesma `quedaTensao` (método completo, já conferido com a Tabela 19 do Guia Prysmian) e as quedas percentuais são somadas.

Fontes desta seção (consultadas em 06/12/2026):

- [P] Guia Prysmian Rev9, p. 20 (já listado em "Fontes"): reproduz o item 6.2.7 da NBR 5410:2004 com os casos A a D e as notas 1 e 2.
- [UD2] UDESC, Fergütz, *Instalações Elétricas – Projeto Residencial, Módulo III* (versão v8_26), p. 11: cópia do slide do curso Target sobre o item 6.2.7, com o texto das alíneas a) a d) e a frase "Em nenhum caso a queda de tensão nos circuitos terminais pode ser superior a 4 %" (6.2.7.2); p. 13: divisão sugerida por trecho: https://www.udesc.br/arquivos/udesc/id_cpmenu/9731/projeto_residencial_3_v8_26_SPR1_17854414825896_9731.pdf
- [PM] Prysmian, *Manual Prysmian de Instalações Elétricas* (2010), cap. VI, p. 60 (critério da queda de tensão, exemplos I e III): https://br.prysmian.com/sites/default/files/atoms/files/Manual_Instalacoes_Eletricas.pdf
- [EN] AES Eletropaulo (Enel SP), *Fascículo Condições Gerais – empreendimentos particulares*, item 9.5 e Tabela B.5: queda na barra = queda na barra anterior + queda no trecho: https://www.enel.com.br/content/dam/enel-br/one-hub-brasil---2018/sp/fasciculo-rede-distribuicao-aerea-e-subterranea/Fasc%C3%ADculo%20Condi%C3%A7%C3%B5es%20Gerais%20-%20rev.00.pdf

| Item | Resultado | Fonte |
|---|---|---|
| 6.2.7.1: em qualquer ponto de utilização, até 7 % a partir do transformador MT/BT próprio; 7 % a partir do transformador da distribuidora quando o ponto de entrega é nele; 5 % a partir do ponto de entrega nos demais casos de fornecimento em tensão secundária; 7 % a partir do gerador próprio | Confere (duas fontes com o mesmo texto). A página mostra os quatro casos; o campo junta os três casos de 7 % numa opção só | [P] p. 20, [UD2] p. 11 |
| Em nenhum caso a queda nos circuitos terminais passa de 4 % | Confere; a calculadora soma só os trechos marcados como circuito terminal | [P] p. 20, [UD2] p. 11 |
| Nota: nos casos de 7 %, linhas principais acima de 100 m podem ter +0,005 % por metro acima de 100 m, até +0,5 % | **Acrescentado**: a calculadora aplica sozinha, contando como linha principal a soma dos alimentadores, e mostra a conta. A fonte não define "linhas principais": essa leitura é do site e está explicada na página | [P] p. 20 |
| Queda total = soma das quedas dos trechos da origem até o último ponto do circuito terminal | Confere com o método por trecho da distribuidora e com o manual | [EN] item 9.5, [PM] p. 60 |
| Percentuais de trechos com sistemas diferentes (alimentador trifásico sobre 220 V e terminal monofásico sobre 127 V) somados direto | Confere com o manual (3 % + 2 % numa instalação 220/127 V). Vale com o alimentador equilibrado; a página avisa e manda lançar o alimentador de 2 fases + neutro como monofásico, do lado seguro | [PM] p. 60 |
| Divisão por trecho (1 % + 2 % + 2 % ou 2 % + 3 % + 2 %) | Não é norma: sugestão de apostila; a página diz que é escolha de projeto | [UD2] p. 13 |
| Partida de motores | Não conferida: a página avisa que a conta é em funcionamento normal | – |

Validação (cada exemplo virou teste em `testes/index.html`; 32 testes da queda total, 166 no total, todos passando):

| Exemplo usado | Resultado |
|---|---|
| Conta à mão (exemplo da página: 3 trechos, 1,0826 % + 1,8919 % + 2,4229 % = 5,40 %) | Iguais até a 4ª casa; sugere 6 mm² no chuveiro (total 4,59 %) |
| [PM] exemplo I: distribuição trifásica 220 V, 85 A, 100 m, FP 0,8, queda prevista 3 % (25 mm² = 5,1 %, 35 mm² = 3,78 %, 50 mm² = 2,94 %) | Mesma seção (50 mm²). Diferença até 6 % com cabo flexível e até 4 % com rígido: o manual usa a tabela do cabo rígido |
| [PM] exemplo III: terminal de tomadas 127 V, FP 0,95, queda prevista 2 %, cargas ao longo do circuito (4 trechos) | Iguais: 1,5 mm² passa de 2 % (2,02 %), 2,5 mm² dá 1,24 % (16,9 V/A·km do manual) |
| [PM] I + III em série | 4,07 % (manual: 2,94 + 1,24 = 4,18 %), atende aos 5 %; com o alimentador de 35 mm² passa (5,28 %) e a sugestão é 50 mm² |
| [UD2] divisões 1 + 2 + 2 % e 2 + 3 + 2 % | Fecham 5 % e 7 % e atendem; 2,1 % no fim já reprova |
| Tentativas de quebrar: corrente/comprimento negativos, zero, vazios, texto ou infinitos; tensão acima de 1.000 V; sistema inexistente; FP fora de 0,1–1; seção fora da tabela; alumínio abaixo de 16 mm²; alimentador depois do terminal; queda maior que a tensão; 1e300 A; "1.250" A e "2,5" m | Erro com o nome do trecho, aviso de "impossível" ou leitura certa do número |
| Sorteio de 2.000 cadeias (1 a 4 trechos, mono/bi/tri, 2 a 150 A, 3 a 120 m, 1,5 a 150 mm²) | Total = soma dos trechos e a seção indicada em "Resolve com" é sempre a menor que resolve |
| Link alterado (a página abre de verdade): código no nome, opção que não existe, corrente negativa, comprimento em texto, FP 7 | O código vira texto e não roda; opção inválida volta à padrão; campos errados ficam vermelhos |

## Energia solar: kWp e número de módulos – 06/12/2026

Fontes desta seção (consultadas em 06/12/2026):

- [CR] CRESESB/CEPEL, *Manual de Engenharia para Sistemas Fotovoltaicos*, ed. revisada, 2014: https://cresesb.cepel.br/index.php?section=publicacoes&task=livro&cid=481 (o PDF tem mais de 10 MB e não foi lido direto; a fórmula e a faixa de TD vêm da citação literal em [BO], com página)
- [SD] CRESESB, *SunData v3.0* (base: Atlas Brasileiro de Energia Solar, 2ª ed., INPE, 2017), ponto São Paulo 23,5° S 46,649° O: https://cresesb.cepel.br/index.php?section=sundata&latitude=-23.55&longitude=-46.63&lang=pt
- [AN] ANEEL, Resolução Normativa 1.000/2021, texto compilado (cópia da Cemig, ago/2025, com alterações das REN 1.059/2023 e 1.098/2024): https://www.cemig.com.br/wp-content/uploads/2025/08/ren20211000.pdf
- [L] Lei 14.300/2022 (marco legal da micro e minigeração distribuída): https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm
- [GD] ANEEL, *Micro e minigeração distribuída* (modificada em 09/06/2026): https://www.gov.br/aneel/pt-br/assuntos/geracao-distribuida
- [NB] NBR 16690:2019: O Setor Elétrico, https://www.osetoreletrico.com.br/?p=169102 e https://www.osetoreletrico.com.br/revisao-da-nbr-16690-incorporando-ainda-mais-seguranca-e-qualidade-as-instalacoes-fotovoltaicas-brasileiras/ ; Canal Solar, https://canalsolar.com.br/publicada-a-norma-brasileira-de-instalacoes-fotovoltaicas/
- [BO] Borba, T. M., TCC de Engenharia de Energias Renováveis, Universidade Federal do Ceará, 2020: https://repositorio.ufc.br/bitstream/riufc/62588/3/2020_tcc_tmborba.pdf
- [CS] Canal Solar, *Como calcular a quantidade de placas solares* (09/07/2025, atualizado em 19/09/2025): https://canalsolar.com.br/como-calcular-quantidade-de-placas-solares/
- [WG] WEG, folha de dados do módulo WPV 550 HMM0: https://static.weg.net/medias/downloadcenter/h13/he1/WEG-wpv-550-555-hmm0-datasheet-pt.pdf

| Item | Resultado | Fonte |
|---|---|---|
| P (kWp) = (E ÷ TD) ÷ HSP; E = consumo diário médio anual (kWh/dia), HSP = média diária anual das horas de sol pleno | Confere, mesma fórmula (eq. 16 do TCC, citando o manual) | [CR] via [BO] p. 51 |
| TD "entre 70% e 80%" para sistemas residenciais ligados à rede, bem ventilados e sem sombra, no Brasil | Confere (citação literal de [CR] p. 329). Padrão do site: 75 %, o meio da faixa, como em [BO]. Aceita de 50 a 95 % e marca em amarelo fora de 70–80 % | [CR] via [BO] p. 30 e 50 |
| HSP = horas com irradiância de 1 kW/m² equivalentes à energia do dia (numericamente igual à irradiação em kWh/m²·dia) | Confere | [BO], [SD] |
| HSP de São Paulo: 4,45 (horizontal), 4,65 (inclinação igual à latitude, 24° N), 4,66 (maior média anual, 21° N) | Confere com o SunData; o site usa 4,65 de exemplo. O SunData chama os valores de indicativos | [SD] |
| Custo de disponibilidade: 30 kWh monofásico ou bifásico a dois condutores; 50 kWh bifásico a três condutores; 100 kWh trifásico | Confere (art. 291). O pedido falava em "mono/bi/tri": **corrigido** para a redação da resolução (bifásico a 2 condutores é 30 kWh). 50 % para SCEE com família no CadÚnico (art. 291, parágrafo único): não está na calculadora | [AN] |
| Quem participa do SCEE no grupo B paga, no mínimo, o custo de disponibilidade; a energia compensada só abate até a fatura chegar a ele | Confere (art. 290, § 5º, e art. 655-I, § 1º e § 2º, I) | [AN] |
| Descontar o custo de disponibilidade do consumo para não superdimensionar | Recomendação do método do CRESESB, citada em [BO] p. 48 ("GTES, 2014"). Opcional na calculadora ("Não descontar") | [BO] |
| Mês de 30 dias para passar de kWh/mês para kWh/dia | Igual a [BO] e [CS] | [BO], [CS] |
| Microgeração até 75 kW (CA); minigeração acima de 75 kW até 5 MW (despacháveis) ou 3 MW (não despacháveis) | Confere (art. 1º, XI e XIII). A calculadora avisa acima de 75 kW e recusa acima de 5 MW | [L] |
| Créditos valem 60 meses; os mais antigos são usados primeiro | Confere (art. 13) | [L] |
| Percentuais das componentes de distribuição sobre a energia compensada: 60 % em 2026, 75 % em 2027, 90 % em 2028; regra da ANEEL a partir de 2029; transição até 31/12/2045 para quem já tinha ou pediu acesso até 12 meses após a publicação | Confere (arts. 26 e 27). O site não calcula conta nem economia | [L] |
| Orçamento de conexão obrigatório para instalar micro ou minigeração em unidade existente; grátis; 15 dias sem obra na rede; norma técnica de cada distribuidora | Confere (arts. 63, VI; 64, I; 19) | [AN] |
| "Compete ao consumidor a iniciativa de instalação de micro ou minigeração distribuída"; regras consolidadas na REN 1.000/2021 | Confere | [GD] |
| NBR 16690:2019 (Instalações elétricas de arranjos fotovoltaicos – Requisitos de projeto), publicada em 03/10/2019, usada junto com a NBR 5410 | Fonte secundária: vigente, com revisão em andamento na ABNT (CB-003) | [NB] |
| Módulo de 550 W com 2.278 × 1.134 mm (2,58 m²), eficiência 21,3 % | Confere com a folha de dados (WEG WPV 550 HMM0; o Intelbras EMSH-550M HC tem a mesma medida). É só o valor de exemplo do campo | [WG] |
| Área: só a soma dos módulos | Conta simples. O "+30 % para a estrutura" de [BO] é estimativa do TCC, e o site diz isso | [BO] |
| Inversor, ligação dos módulos em série/paralelo, cabos, proteções, sombra, orientação e perdas por temperatura | Não calculados: a página avisa que a estimativa não substitui o projeto | – |

Validação (cada exemplo virou teste em `testes/index.html`; 28 testes de energia solar, 162 no total, todos passando):

| Exemplo usado | Resultado |
|---|---|
| TCC da UFC (Borba, 2020), Fortaleza, trifásico: 444,08 − 100 = 344,08 kWh/mês, 11,47 kWh/dia, HSP 5,59 (16° N, SunData), TD 75 %, módulo Jinko 335 W (1.956 × 992 mm) [BO] | Iguais: 2,7358 kWp (site 2,7357; o TCC arredondou E para 11,47), 9 módulos (3,015 kWp), 17,46 m². Geração de 12,64 kWh/dia contra 12,63 do TCC, que calcula pela área e eficiência do módulo. O TCC escreve "334,08" numa linha por erro de digitação; o resultado dele usa 344,08 |
| Canal Solar, Goiânia: média de 6 meses 496,6 kWh, 16,55 kWh/dia, 5,0 kWh/m²·dia × 85 % = 4,25, módulos de 410 W [CS] | 3,90 kWp (o artigo escreve 3,89, por arredondar a média) e as mesmas 10 placas. Os 85 % ficam acima da faixa do CRESESB, e o site mostra o aviso |
| Contas à mão (exemplo da página: SP, 350 kWh, monofásico, HSP 4,65, TD 75 %, 550 W, 2,58 m²) | Iguais: 3,06 kWp, 6 módulos, 3,30 kWp, 345 kWh/mês, 15,5 m² |
| Tentativas de quebrar: "4.400" e "4,65", consumo negativo/zero/texto/infinito, consumo abaixo do custo de disponibilidade, HSP em Wh (4.650), módulo em kW (0,55), TD em fração (0,75) ou 100 %, área em mm², ligação inexistente, consumo acima de 5 MW | Leitura certa do número ou erro que diz o que conferir. Potência exata (2,75 kWp com 550 W) não ganha módulo a mais |
| Link alterado com código no consumo, ligação "xyz", HSP negativa, módulo em texto e TD 200 (o teste abre a página de verdade) | O código vira texto e não roda; a ligação volta ao padrão; os campos errados ficam vermelhos. O teste precisa de servidor local |

Rever quando a ABNT publicar a revisão da NBR 16690 e quando a ANEEL mudar o faturamento do SCEE (a regra de 2029 do art. 17 da Lei 14.300).

## Extintores – IT 21/2025 do CBPMESP (São Paulo) – 06/12/2026

Fontes desta seção (consultadas em 06/12/2026):

- [IT21] CBPMESP, *Instrução Técnica nº 21/2025 – Sistema de proteção por extintores de incêndio*, Portaria CCB 003/800/25 (D.O.E. de 19/03/2025), situação "Em Vigor". Está no portal de legislação (Em Vigor → Instruções Técnicas → "IT Nº 21-25"), que mostra o PDF sem endereço direto: https://cbaplang.corpodebombeiros.sp.gov.br/internetCB/#/LegislacaoConsulta . Em 09/2026 o portal abriu consulta pública para revisar as ITs; a de 2025 continua valendo.
- [IT21-19] IT 21/2019, cópia da USP (para comparar; o texto de 2025 repete as capacidades, a Tabela 1 e as regras com a numeração 5.x virando 4.x): https://ffclrp.usp.br/dc.php?id=23
- [IT03] IT 03/2025 – Terminologia (classes de fogo A, B, C e D; extintor portátil e sobre rodas), mesmo portal.
- [IT14] IT 14/2025 – Carga de incêndio nas edificações e áreas de risco (Anexos A e B; enquadramento por similaridade no item 4.2), mesmo portal.
- [DEC] Decreto Estadual 69.118/2024, Anexo A, Tabela 3 (risco pela carga de incêndio) e tabelas de exigências: https://www.al.sp.gov.br/repositorio/legislacao/decreto/2024/decreto-69118-09.12.2024.html
- [TCC] Carvalho, É. O., *Análise do projeto técnico contra incêndio de uma escola de ensino médio*, TCC, USP, 2019: https://bdta.abcd.usp.br/directbitstream/ecd51335-d37b-46ff-b79a-6fc7d3f4f79d/
- [FB] FireBIM, *Como calcular e detalhar extintores no Revit*: https://firebim.com.br/como-calcular-extintor-detalhar-no-revit-ppci
- [PV] Prefeitura de Presidente Venceslau/SP, memorial de projeto de segurança contra incêndio (depósito J-3, 1.460,80 m²): https://www.presidentevenceslau.sp.gov.br/arquivo/baixar-publicacao?id=7326-19316

| Item | Resultado | Fonte |
|---|---|---|
| Tabela 1 – distância máxima de caminhamento: 25 m (baixo), 20 m (médio), 15 m (alto) | Confere | [IT21] |
| Sobre rodas: distância da Tabela 1 mais a metade (4.1.5) = 37,5 / 30 / 22,5 m | Confere (a conta é do site; a IT só diz "acrescidas da metade") | [IT21] |
| Capacidade mínima do portátil (4.1.1): água 2-A; espuma 2-A : 10-B; CO₂ 5-B:C; pó BC 20-B:C; pó ABC 2-A : 20-B:C; halogenado 5-B:C | Confere. A IT 21 de SP **não** muda a capacidade pelo risco (3-A ou 40-B por risco médio são da NBR 12693 e de outros estados); só avisa que o Corpo de Bombeiros pode exigir mais (4.1.3) | [IT21], [IT21-19] |
| Capacidade mínima do sobre rodas (4.1.2): água 10-A; espuma 6-A : 40-B; CO₂ 10-B:C; pó BC 80-B:C; pó ABC 6-A : 80-B:C | Confere | [IT21], [IT21-19] |
| Risco pela carga: baixo até 300 MJ/m²; médio entre 300 e 1.200; alto acima de 1.200 | Confere. Exatamente 300 MJ/m² entra como baixo e 1.200 como médio, como nas divisões I-1/I-2 e J-2/J-3 do decreto ("até 300", "acima de 300 até 1.200"). O TCC da USP enquadrou 300 MJ/m² como médio "por ser mais restritivo": a página explica | [DEC], [TCC] |
| Mínimo de 2 extintores por pavimento, um para A e outro para B e C, ou 2 de pó ABC (4.2.1.5) | Confere | [IT21] |
| Cada parte do pavimento sem passagem para as outras tem 2 (4.2.1.5.1, item novo de 2025) | Confere; **acrescentado** como campo | [IT21] |
| Um só extintor de pó ABC em edificação, mezanino ou pavimento com área inferior a 50 m² (4.2.1.7) | Confere: 49,99 m² aceita 1; 50 m² pede 2 | [IT21] |
| Pó ABC substitui os de classe A, B e C (4.2.1.6); tipos separados intercalados 2 para o risco predominante e 1 para o secundário (4.2.1.8) | Confere. Arredondamento do site: secundário = maior entre 1 e a parte inteira de total ÷ 3 (sequência P, P, S, P, P, S…) | [IT21] |
| Capacidade de um extintor só, sem somar dois menores, a não ser água e espuma (4.2.1.11) | Confere; está na página | [IT21] |
| Riscos específicos com extintores à parte (4.2.1.12, letras a a n); um extintor a até 5 m da entrada principal e das escadas (4.2.1.12.3); posto com tanques enterrados: mais 2 unidades (4.2.1.12.4) | Confere. O posto soma 2 no total; os riscos específicos não entram na conta e a página avisa | [IT21] |
| Instalação: suporte a no máximo 1,60 m; fundo a pelo menos 0,10 m; no piso entre 0,10 e 0,20 m; nunca em escada; sinalização pela IT 20 (4.2.1.1 a 4.2.1.4) | Confere | [IT21] |
| Sobre rodas: no máximo metade da área, alternado com portáteis; só com livre acesso; protege só o próprio piso; obrigatório no risco alto com explosivos ou líquidos inflamáveis ou combustíveis, salvo tanque enterrado (4.2.2.1 a 4.2.2.4) | Confere; aviso no resultado quando os dois campos estão marcados | [IT21] |
| Cozinha profissional: agente que faz saponificação (4.1.6) | Confere. "Classe K" é nome de comércio: a IT 03 não tem classe K de cozinha | [IT21], [IT03] |
| Classe C só com agente que não conduz eletricidade | Confere | [IT03] |
| Casa unifamiliar fora do regulamento | Confere | [DEC], [IT21-19] item 2.1 |
| Quantidade pela distância | **Não é da IT**: a IT 21 de SP não tem área por extintor, só a distância. O site estima com a menor grade retangular que cobre um pavimento livre andando paralelo às paredes (canto mais longe = metade do comprimento + metade da largura do retângulo de cada extintor). A página avisa que a planta real (paredes, portas, corredores) pode pedir mais e que o caminho tem de ser medido no projeto | – |

Validação (cada exemplo virou teste em `testes/index.html`; 33 testes de extintores, 167 no total, todos passando):

| Exemplo usado | Resultado |
|---|---|
| Contas à mão: 30 × 20 m no risco médio = 2 (canto a 15 + 5 = 20 m); no risco alto = 3 (5 + 10 = 15 m; com 2, 17,5 m); 100 × 5 m médio = 3; 40 m² = 1 de pó ABC; 10 pavimentos + posto = 22 | Iguais |
| Escola do TCC da USP: 2.372 m², risco médio, 8 extintores instalados [TCC] | Igual: 8 (pavimento quadrado). Com 300 MJ/m² como risco baixo, como manda o decreto, a conta dá 4 |
| Loja de 100 m², 600 MJ/m² [FB] | Igual na opção pó ABC (2). Com tipos separados, o blog põe 3 (2 de água + 1 de pó BC); a IT pede no mínimo 2. O blog cita "3-A : 40-B:C" no risco médio, que não está na IT 21 de SP |
| Depósito de 1.460,80 m², risco médio [PV] | A calculadora dá 4 em planta livre; o projeto tem 7 na proteção geral (depósito e escritório separados) e 1 na casa de bombas. Mostra por que a página manda conferir na planta |
| Sorteio de 1.500 pavimentos (5 a 150 m, riscos baixo, médio e alto) | Em todos, o canto mais longe fica dentro da distância e nenhuma grade retangular tem menos extintores |
| Tentativas de quebrar: área zero, negativa, vazia, infinita, em texto ou acima de 1.000.000 m²; carga vazia, zero, negativa ou acima de 100.000 MJ/m²; risco inexistente ("toString", "__proto__"); pavimentos 0, 1,5, -2, 201; comprimento que deixa a largura abaixo de 1 m; "1.200" e "34,5" | Erro com o que conferir, ou leitura certa do número |
| Link alterado com código na área e no risco, pavimentos negativos e carga em texto (o teste abre a página de verdade) | O código não roda; o risco fica no padrão; os campos errados ficam vermelhos |

O que a calculadora não confere e a página avisa: o caminho real na planta, os riscos específicos (casa de bombas, quadros, cozinha profissional etc.), as ITs próprias de inflamáveis, GLP e gás natural (4.2.1.12.2) e as exigências que o Corpo de Bombeiros pode fazer na análise (4.1.3). Vale só em SP.

Rever quando sair a revisão das ITs (consulta pública aberta em 09/2026).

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

## Tabelas de consulta: bitola de fio por corrente e disjuntor por potência – 06/12/2026

Páginas `eletrica/tabela-bitola-de-fio.html` e `eletrica/tabela-disjuntor-por-potencia.html`. Nenhum número foi copiado à mão: as tabelas são geradas no navegador por `Calc.TABELA_36`, `Calc.DISJUNTORES` e `Calc.dimensionar`, as mesmas contas da calculadora de cabo e disjuntor.

Fontes: [P] p. 9 (Tabela 36), [W] e [Si] (série de disjuntores), [L] (chuveiros) e [EB] (potências de exemplo dos aparelhos). Torneira de 5.000 W: Manual Elektro [E].

| Item | Resultado |
|---|---|
| Capacidade de condução, cobre/PVC, B1, B2, C e D, 2 e 3 condutores, 1,5 a 120 mm² (96 células) | Igual a `Calc.TABELA_36` (já conferida com [P], 144 de 144); 7 células conferidas de novo com [P] no teste |
| Maior disjuntor por fio (B1, 2 condutores, 30 °C, um circuito): 16, 20, 32, 40, 50, 70, 100 e 125 A de 1,5 a 35 mm² | Confere (maior In ≤ Iz, item 5.3.4.1) |
| Disjuntor por potência: 17 potências de 1.000 a 10.000 W em 127 e 220 V; B1, 30 °C, um circuito, fp 1, cabo flexível | As 34 linhas batem com `Calc.dimensionar`; em todas, Ib ≤ In ≤ Iz, mínimo de 2,5 mm², nenhum fio menor serviria |
| Comprimento máximo (queda de 4 %) | Confere com a queda de tensão: até 4 % no comprimento indicado e acima de 4 % com 1 m a mais. Conta à mão: 5.500 W/220 V, 4 mm² = 29,7 m |
| Chuveiros do manual Lorenzetti Advanced | Mesmo fio nos 6 modelos; disjuntor do manual dentro da faixa aceita (30 A → 32 A na série atual) |
| Ar-condicionado e motores | Não é exato: a tabela usa fp 1; a página manda usar a corrente da placa ou a calculadora com o fator de potência |
| Circuito independente acima de 10 A (9.5.3) e DR no chuveiro (5.1.3.2.2) | Citados nas perguntas; confere com [OS] e [E] |

Fonte nova:

- [EB] Tabela *Consumo de energia dos aparelhos elétricos* (fonte Eletrobras; cópia da UNESP/IGCE, 2007): https://igce.rc.unesp.br/Home/ComissaoSupervisora-old/ConservacaodeEnergiaCICE/tabela_consumo.pdf. Potências usadas: ferro 1.000 W; ar-condicionado 7.500/12.000/15.000/18.000 BTU = 1.000/1.450/2.000/2.100 W; micro-ondas 1.200 W; secador grande 1.400 W; forno à resistência grande e lava-louças 1.500 W; aquecedor 1.550 W; boiler 100 L 2.030 W e 200 a 500 L 3.000 W; chuveiro, torneira e secadora grande 3.500 W; churrasqueira 3.800 W; sauna 5.000 W; fogão de 4 chapas 9.120 W.

Testes: 11 novos em `testes/index.html` (145 no total, todos passando). Os testes de página precisam de servidor local.

## O que ainda depende do texto oficial

- Comparar com o texto oficial das normas (empresas e bibliotecas de universidades costumam ter a coleção ABNT): itens marcados como "fonte secundária".
- Quando a nova NBR 5410 for publicada, rever DR, AFDD e as tabelas.
