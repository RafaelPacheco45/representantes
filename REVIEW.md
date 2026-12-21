# Revisão do portal de representantes

## Correções
- Textos JavaScript recuperados para UTF-8, sem alterar condições comerciais do contrato oficial.
- Contrato HTML tratado como documento, sem exibir head, CSS ou scripts; tipografia isolada das regras dos cards.
- Cadastro e login protegidos de submissões duplicadas. Aceite só aparece confirmado após resposta válida da API.
- Cadastro parcialmente concluído pode retomar o aceite sem criar outra conta, inclusive após recarregar ou entrar novamente.
- Painel exige sessão e contrato confirmado; validação de nome, e-mail e idade no formulário.
- Falhas no envio da foto são informadas; chave CPF PIX mascarada também quando recebida sem pontuação.

## Verificações
`npm ci && npm run check`: sintaxe e 15 testes de DOM/fluxo com API simulada, incluindo contrato, HTML inseguro, respostas fora de ordem, cadastro, retomada, login, treinamento, painel, indicação/QR e máscara PIX.

## Limitações
- Testes não criam usuários, aceites jurídicos, leads ou pagamentos reais.
- Chromium não iniciou neste ambiente por restrição de sandbox; não houve inspeção visual de screenshot.
- Backend requer revisão separada de autenticação e isolamento das contas de representantes. Esta alteração frontend não corrige vulnerabilidades do servidor.
- Nome digitado e idade são validados no navegador; validação/persistência no servidor deve ser avaliada separadamente.
- Não houve avaliação jurídica do contrato nem confirmação de conversão comercial/pagamento real.
- Commit e PR não comprovam implantação em produção.


## Nova experiência da rede comercial — 21/12/2026

- Identidade original preservada: fundo preto, azul #1a6bff, logo e banner AutoZap.
- Página inicial responsiva com GSAP/ScrollTrigger 3.15.1 locais, órbitas,
  cartões flutuantes, animações de rolagem e respeito a movimento reduzido.
- Academia original completa disponível sem CDN de fontes ou rastreamento.
- Cadastro, contrato, login, foto, indicações, bridge, comissões e PIX mantêm
  os endpoints e payloads originais. A chave de sessão autozap_token é preservada.
- Adicionados correção da assinatura, recarga do contrato, saída da conta,
  atualização do painel, download do QR e mensagens de falha sem saldo fictício.
- Arquivos JS/CSS versionados na entrada para evitar mistura com assets anteriores.

Validação antes da publicação: npm run check (15 testes), sintaxe dos scripts,
Chromium com GSAP, fontes e logo locais, quatro larguras (360–1440), Academia,
contrato real pela API e restauração/logout da sessão com respostas isoladas.
Nenhuma conta, indicação, venda ou transação oficial foi criada nos testes.
Login com conta real e pagamento real não foram executados.

Base anterior para reversão: 8181c510d430b38c56aae375e4aa06b2f1f8dcab.
