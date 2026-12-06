# Calculadora Predial – guia

Site estático (HTML, CSS e JavaScript puro, sem servidor) com calculadoras de instalações prediais.
Objetivo: renda extra com anúncios, sem aparecer e com pouco tempo de manutenção.

## O que tem no site

| Página | Arquivo |
|---|---|
| Início | `index.html` |
| Bitola de cabo e disjuntor (NBR 5410) | `eletrica/cabo-e-disjuntor.html` |
| Queda de tensão | `eletrica/queda-de-tensao.html` |
| Previsão de cargas por cômodo | `eletrica/previsao-de-cargas.html` |
| Quadro de cargas e balanceamento | `eletrica/quadro-de-cargas.html` |
| Consumo de energia e custo na conta de luz | `eletrica/consumo-de-energia.html` |
| BTU de ar-condicionado | `climatizacao/btu-ar-condicionado.html` |
| Caixa d'água e reservatório | `hidraulica/reservatorio.html` |
| Diâmetro de água fria (método dos pesos) | `hidraulica/diametro-agua-fria.html` |
| Sobre, aviso legal, privacidade, 404 | raiz |

- Todas as contas ficam em `js/calculos.js`.
- Os testes ficam em `testes/index.html`: abra no navegador e confira se aparece "Todos os testes passaram".
- Nenhuma conta é enviada para servidor: tudo roda no navegador de quem usa.
- O `_config.yml` tira este guia e a `CONFERENCIA.md` do site publicado. Eles continuam no repositório, que é público: nada de dados pessoais aqui.

### Recursos de cada calculadora

- **Link do cálculo:** os valores digitados ficam no endereço da página. O botão "Copiar link deste cálculo" gera um link que abre a calculadora já preenchida (bom para mandar no WhatsApp da obra).
- **Imprimir ou salvar PDF:** imprime só o formulário e o resultado, com data e endereço no rodapé.
- **Barra de resultado no celular:** quando o resultado sai da tela, uma barra fixa embaixo mostra os números principais.
- **Passo a passo:** cada resultado mostra a conta e os critérios da norma usados.
- **Campos protegidos:** aceitam "4.400" e "2,5" do jeito brasileiro; valor impossível deixa o campo vermelho e o resultado diz o que conferir.
- **Outras calculadoras e data da conferência** no fim de cada página.

## Duas versões (decisão de 05/12/2026)

1. **Comercial (este site):** pública, com anúncios. **Não é instalável e não funciona sem internet**, de propósito: todo uso passa pela página com anúncios.
2. **Uso pessoal (depois):** cópia no servidor de casa, sem anúncios, instalável no celular e funcionando offline. Só começa depois que a versão comercial estiver pronta e publicada.

## Conferência com as normas

Feita em 05 e 06/12/2026: veja `CONFERENCIA.md` (o que confere, o que foi corrigido, o que foi acrescentado e o que só tem fonte secundária). As calculadoras também foram validadas com exercícios resolvidos (IFSC, UDESC, Manual Elektro/Pirelli, Guia Schneider, aula da USP), tabelas de fabricante (Prysmian), o manual de instalação de um chuveiro (Lorenzetti), uma questão de prova (EAGS 2015), um projeto publicado (REEC) e, no consumo de energia, a tabela da Eletrobras e o material da Secretaria de Educação de Goiás. Cada exemplo virou um teste automático (134 no total, com os da calculadora de consumo), e um teste sorteia 3.000 circuitos para conferir a norma em todos.

Antes de publicar, vale conferir cada calculadora com um caso conhecido da obra. Pontos que merecem atenção:

1. Tabela 36 (capacidade de condução), Tabela 40 (temperatura) e Tabela 42 (agrupamento) em `js/calculos.js`.
2. Queda de tensão: método completo (resistência da NBR NM 280 a 70 °C, reatância e fator de potência), conferido com a tabela do Guia Prysmian.
3. BTU: regra prática de 600 BTU/m² (800 com sol da tarde) mais 600 por pessoa extra e por aparelho.
4. Reservatório: consumos de 200 / 150 / 120 / 50 L por pessoa por dia.
5. Água fria: pesos e diâmetros internos do PVC soldável.
6. Consumo de energia: valores das bandeiras tarifárias citados na página (a ANEEL muda de tempos em tempos).

Se achar algo errado, peça a correção ao Claude: ele ajusta a conta e o teste junto.

## Padrão para toda calculadora ou função nova (decisão de 06/12/2026)

Nada novo vai para o site antes de cumprir tudo isto:

1. **Testes** em `testes/index.html`: casos calculados à mão, exemplos resolvidos de fontes reais (apostilas de universidade, manuais de fabricante, questões de prova, órgãos oficiais) e tentativas de quebrar (texto, vazio, negativo, valor absurdo, "4.400", "2,5", link alterado com código). Todos passando.
2. **Norma e fontes:** conferência com a norma vigente e fontes pesquisadas, registradas numa seção própria da `CONFERENCIA.md`. Nada de norma inventada; o que a calculadora não confere fica avisado na página.
3. **Design:** só as classes que já existem no `css/estilo.css` (sem CSS novo nem `style=`), com os números principais em `UI.numero(..., true)`. Conferido no celular e no computador.
4. **Página completa:** explicação da fórmula, exemplo resolvido, perguntas frequentes, "Outras calculadoras", aviso, data da conferência, card na página inicial e `sitemap.xml`.
5. **Envio** (push) só com o seu OK.

## Plano de evolução para ganhar dinheiro (revisto em 06/12/2026)

### Como o dinheiro entra

- **Anúncios (Google AdSense):** pagam por mil páginas vistas. O Google não publica valores; blogs brasileiros estimam de R$ 3 a R$ 35 por mil páginas, conforme o nicho [1][2]. Para planejar, use o valor baixo:

  | Páginas vistas por mês | Valor baixo (R$ 3 por mil) | Valor alto (R$ 35 por mil) |
  |---|---|---|
  | 10 mil | R$ 30 | R$ 350 |
  | 50 mil | R$ 150 | R$ 1.750 |
  | 100 mil | R$ 300 | R$ 3.500 |

- **Afiliados:** comissão quando alguém compra pelo link do site. Na Amazon, 8 % em Ferramentas, Construção e Reforma, Casa e Eletrônicos [3].
- **Tempo:** site novo demora para aparecer no Google. Conte com poucas visitas nos primeiros 3 a 6 meses. O Google só paga quando o saldo chega a US$ 100 [4].

### Resumo das fases

| Fase | Começa quando | Termina quando | Custo |
|---|---|---|---|
| 0. Publicar | Você der o OK | Site no ar e enviado ao Google | R$ 0 (ou o domínio) |
| 1. Conteúdo e visitas | Logo depois de publicar | 15 páginas úteis e o Google mostrando o site | R$ 0 |
| 2. Anúncios (AdSense) | Domínio próprio + 15 páginas + site aparecendo no Google | AdSense aprovado e anúncios no ar | R$ 0 |
| 3. Afiliados | Cerca de 3 mil visitas por mês | Links de afiliado nos resultados | R$ 0 |
| 4. Crescer | Sempre, a partir do 6º mês | – | R$ 0 |

### Fase 0 – Publicar

**Situação:** publicado grátis em 06/12/2026, em https://00dk.github.io/calculadora-predial/. Falta o passo 3 (Search Console).

O Claude faz, com o seu OK:

1. Cria o repositório público `calculadora-predial` na sua conta do GitHub, envia os arquivos e liga o GitHub Pages (grátis). O perfil do GitHub (00Dk) não mostra o seu nome, e os commits usam o e-mail privado do GitHub. O repositório público começa com um histórico novo. O histórico de desenvolvimento fica só no notebook, no ramo `historico-local`, que nunca vai para o GitHub.
2. Se você comprar um domínio: cria o arquivo `CNAME`, troca os endereços do site (inclusive os caminhos da página 404 e do `robots.txt`) e passa os registros de DNS prontos para copiar.

Você faz:

3. Entra no **Google Search Console** (grátis) com a sua conta Google, adiciona o site e envia o `sitemap.xml`. Isso faz o Google achar as páginas mais rápido.
4. Opcional: **Cloudflare Web Analytics** (grátis, sem cookies) para contar visitas [5]. O Search Console já mostra cliques e buscas do Google.

**Decisão sua: domínio.** O AdSense não aceita o endereço `github.io`: só aceita domínio próprio ou subdomínio de parceiros de hospedagem, como o Blogger [6].

| Opção | Custo | A favor | Contra |
|---|---|---|---|
| Só `00dk.github.io/calculadora-predial` | R$ 0 | Grátis | Não serve para o AdSense. Trocar de endereço depois faz o Google reaprender o site |
| `.com.br` no registro.br | Cerca de R$ 40 por ano | Barato, endereço brasileiro | O seu nome fica público na consulta do domínio (WHOIS); o registro.br não oferece privacidade para pessoa física [7] |
| `.com` na Cloudflare | Cerca de US$ 10 a 11 por ano, preço de custo, no cartão internacional (com IOF) | Esconde os seus dados no WHOIS, de graça [8] | Cobrança em dólar |

Recomendação: `.com` na Cloudflare já na publicação, para não aparecer e não trocar de endereço depois. Confira o preço na hora da compra.

### Fase 1 – Conteúdo e visitas (meses 1 a 6)

Meta: chegar a 15 páginas úteis e às primeiras visitas vindas do Google.

1. Uma ou duas calculadoras novas por mês, as mais buscadas primeiro:
   1. ~~Consumo de energia e custo na conta de luz (kWh × tarifa): buscas em alta [9].~~ Feita em 06/12/2026: `eletrica/consumo-de-energia.html`, sem tarifa embutida (quem usa digita a da conta).
   2. ~~Cabo e disjuntor para chuveiro~~ Feita em 06/12/2026: `eletrica/chuveiro-cabo-e-disjuntor.html` (4.500 a 7.800 W, conferida com 30 linhas de manuais Lorenzetti e Fame).
   3. ~~Eletroduto pela taxa de ocupação~~ Feita em 06/12/2026: `eletrica/eletroduto.html`.
   4. ~~Conversor AWG ↔ mm² e corrente de motor~~ Feitas em 06/12/2026: `eletrica/awg-para-mm2.html` (ASTM B258) e `eletrica/corrente-de-motor.html` (catálogo WEG W22 IR3).
   5. ~~Queda de tensão total~~ Feita em 06/12/2026: `eletrica/queda-de-tensao-total.html`.
   6. ~~Energia solar~~ Feita em 06/12/2026: `eletrica/energia-solar.html` (kWp, placas, geração e área). Ainda falta a queda de tensão em corrente contínua.
   7. ~~Extintores pela IT 21~~ Feita em 06/12/2026: `incendio/extintores.html` (IT 21/2025, área nova Incêndio).
   8. ~~Perda de carga em água fria~~ Feita em 06/12/2026: `hidraulica/perda-de-carga.html`.
2. ~~Páginas de tabela~~ Feitas em 06/12/2026: `eletrica/tabela-bitola-de-fio.html` e `eletrica/tabela-disjuntor-por-potencia.html`, geradas pelas funções testadas.
3. Divulgação sem aparecer: mandar o link do cálculo ("Copiar link deste cálculo") em grupos de obra quando ele resolver a dúvida de alguém.
4. Toda página nova entra com teste, fonte da norma, `sitemap.xml` e link na página inicial.

Situação em 06/12/2026: 18 calculadoras e tabelas, 379 testes passando. A meta de 15 páginas úteis foi atingida; falta o Google começar a mostrar o site (acompanhar no Search Console).

### Fase 2 – Anúncios (AdSense)

Não há mínimo oficial de visitas nem de idade do site. O Google pede 18 anos ou mais, conteúdo próprio e acesso ao HTML do site [6].

Antes de pedir:

- [ ] Você: cria um e-mail só do site (grátis) para a página de contato.
- [ ] Claude: página de contato e política de privacidade com o que o Google exige: aviso de que o Google e outros usam cookies para mostrar anúncios e como desligar anúncios personalizados [10].
- [ ] Você: cria a conta no AdSense e envia o site. O cadastro, os dados de pagamento e o CPF são seus: o Claude não preenche.
- [ ] Claude: coloca o código do AdSense e o `ads.txt` na raiz do domínio.
- [ ] Você: liga a mensagem de consentimento do próprio AdSense (grátis), que o Google exige para visitantes da Europa.

Depois da aprovação:

- **Onde ficam os anúncios:** depois do resultado, no meio da explicação e no fim da página. Nunca entre os campos e o resultado nem colado em botões: a política proíbe posições que causem clique sem querer [11].
- **Sem anúncio fixo no rodapé do celular** (anúncio âncora): ele cobriria a barra de resultado.
- **Seu nome:** na opção "visibilidade das informações do vendedor", "confidencial" tira o seu nome do arquivo público de vendedores do Google (sellers.json). O Google avisa que a receita pode cair [12]. Recomendação: começar como confidencial.
- **Pagamento:** o Google manda um PIN pelo correio para confirmar o endereço quando o saldo chega a US$ 10 e paga a partir de US$ 100 [4]. O dinheiro chega por transferência internacional, com câmbio e IOF.
- **Imposto:** escritórios de contabilidade orientam declarar a renda do AdSense no carnê-leão todo mês (DARF código 0190) [13]. Confirme com um contador antes do primeiro pagamento.
- **Proibido:** clicar nos próprios anúncios, por qualquer motivo, ou pedir que alguém clique, nem parentes. Isso fecha a conta [14].

### Fase 3 – Afiliados (a partir de cerca de 3 mil visitas por mês)

- **Amazon Associados:** até 15 %, conforme a categoria; 8 % em Ferramentas, Construção e Reforma, Casa e Eletrônicos [3].
- **Mercado Livre Afiliados:** até 16 %, conforme o produto. Pede conta no Mercado Livre e redes sociais ativas [15].
- **Onde entram:** no resultado, com um link "ver preço" para o que a conta indicou (cabo, disjuntor, DR) e para ferramentas da obra (alicate amperímetro, multímetro).
- Todo link de afiliado com o aviso "link de afiliado: o site pode receber comissão".
- Os cadastros são seus. Faça só quando houver visitas: sem vendas, o link não rende.

### Fase 4 – Crescer (a partir do 6º mês)

- Ver no Search Console as buscas que já trazem visitas e criar páginas para elas.
- Atualizar as calculadoras quando sair a nova NBR 5410, e publicar uma página "o que muda" (atrai visitas).
- Redes que pagam mais que o AdSense, como Ezoic e Mediavine (Journey), pedem muito tráfego ou visitas de países como EUA e Europa [16]. Reavaliar só se o site passar de 50 mil páginas por mês.
- Versão de uso pessoal no servidor de casa (decisão de 05/12/2026).
- Venda de planilhas: adiada. As planilhas de uso pessoal estão no OneDrive, em `Área de Trabalho/Planilhas Engenharia`, fora deste repositório, de propósito.

### Quem faz o quê

- **Claude:** código, páginas novas com teste e fonte da norma, política de privacidade, `ads.txt`, configuração do domínio, revisões quando a norma mudar.
- **Você:** os OKs, a compra do domínio, as contas do Google (Search Console e AdSense), dados de pagamento e imposto, cadastros de afiliado e 10 minutos por mês olhando o Search Console.

### Regras que não podem ser quebradas

1. Conta certa acima de tudo: toda calculadora nova entra com teste e fonte, e erro encontrado é corrigido antes de qualquer outra coisa.
2. Nunca clicar nos próprios anúncios [14].
3. Anúncio longe de campos e botões [11].
4. Nenhum dado pessoal no site nem no repositório.

### Fontes (consultadas em 06/12/2026)

1. Kildary Oliver, *Quanto o Google AdSense paga por nicho*: https://kildaryoliver.com.br/quanto-o-google-adsense-paga-por-nicho/
2. Hafen Studios, *Quanto se ganha com AdSense*: https://hafenstudios.com/pt/blog/quanto-se-ganha-com-adsense.html
3. Amazon Associados, *Regulamento de Comissões Padrão*: https://associados.amazon.com.br/welcome/compensation
4. Ajuda do Google AdSense, *Limites mínimos de pagamento*: https://support.google.com/adsense/answer/1709871?hl=pt-BR
5. Cloudflare Web Analytics: https://www.cloudflare.com/web-analytics/
6. Ajuda do Google AdSense, *Requisitos de qualificação*: https://support.google.com/adsense/answer/9724?hl=pt-BR e *Como inserir o URL do seu site* (subdomínio só de parceiros de hospedagem): https://support.google.com/adsense/answer/2784438?hl=pt-BR
7. *Whois Registro.br: o que aparece hoje*: https://gerenciandoweb.com.br/whois-registro-br/ e *Privacidade em domínios .br*: https://manualdousuario.net/orbita-post/privacidade-em-dominios-br/
8. Cloudflare Registrar: https://www.cloudflare.com/products/registrar/
9. Canal Solar, buscas por cálculo de consumo de energia: https://canalsolar.com.br/buscas-google-calcular-consumo-de-energia/
10. Ajuda do Google AdSense, *Conteúdo obrigatório*: https://support.google.com/adsense/answer/1348695?hl=pt-BR
11. Ajuda do Google AdSense, *Políticas de posição de anúncios*: https://support.google.com/adsense/answer/1346295?hl=pt-BR
12. Ajuda do Google AdSense, *Fornecer as informações do vendedor com sellers.json*: https://support.google.com/adsense/answer/9889911?hl=pt-BR
13. Aexo Contábil, *Como declarar o Google AdSense no imposto de renda*: https://aexocontabil.com.br/como-declarar-google-adsense-imposto-de-renda/ e Omie, *O que é carnê-leão*: https://www.omie.com.br/blog/o-que-e-carne-leao-e-como-funciona/
14. Ajuda do Google AdSense, *Políticas do programa AdSense*: https://support.google.com/adsense/answer/48182?hl=pt-BR
15. Mercado Livre, *Programa de afiliados e criadores*: https://www.mercadolivre.com.br/l/afiliados-home
16. Mediavine, *Introducing Journey*: https://www.mediavine.com/blog/introducing-journey-new-ad-management/

## Testar no computador

O Claude roda um servidor local e abre `testes/index.html` no navegador. Teste falhando bloqueia a publicação.
