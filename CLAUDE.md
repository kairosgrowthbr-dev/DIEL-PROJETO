# Black Dragons Suplementos — contexto do projeto

Este arquivo resume tudo o que foi decidido nas conversas com o dono do projeto (feitas no Windows e no MacBook).
O Claude Code lê este arquivo sozinho ao abrir a pasta. Mantenha-o atualizado quando algo importante mudar.

## O que é

- Site da loja de suplementos **Black Dragons** (Gramado e Canela, RS). A pasta e o repositório ainda se chamam DIEL.
- O CEO é o **Diel**. O número de WhatsApp dele é usado no site.
- Repositório: `https://github.com/kairosgrowthbr-dev/DIEL-PROJETO` (público), branch `main`.
- O site é feito e produzido pela **Dalas Marketing** (com um L só). O crédito fica no rodapé.

## Como rodar

```bash
npm start        # roda o build (prestart) e sobe o servidor em http://localhost:3000 (escuta em 0.0.0.0)
npm run build    # só regenera o site
```

- Node puro, sem dependências.
- `server.js` serve `site/diel/` primeiro e usa `site/berzerk.com.br/` só para os arquivos do banner do topo.
- No Windows, para o MacBook acessar `http://<ip-do-pc>:3000`, o firewall precisa liberar a porta 3000 no perfil Privado (o dono roda o comando como administrador).

## Estrutura

- `catalogo.json`: **fonte de tudo**. Contém loja, WhatsApp, atendente (Diel), crédito (Dalas), faixa, promoção, categorias e produtos (preço, `precoDe`, sabores, detalhe com resumo, descricao, paraQuem, combinaCom, beneficios, tabela, modo de uso e avisos).
- `scripts/build.js`: gera `site/diel/index.html` (home), `site/diel/produtos/index.html` (lista em colunas) e `site/diel/produto/<slug>/index.html` (25 páginas).
- `site/diel/assets/diel.css` e `diel.js`: visual e interações. A versão dos assets é um hash do conteúdo (ignora CRLF), então o build dá o mesmo resultado no Windows e no Mac.
- `site/diel/produtos/*.jpg`: fotos dos produtos. O `22-multibody` está sem foto.
- `site/diel/assets/diel.png`: foto do Diel. `dalas-asa.webp`: logo (asa) da Dalas Marketing.
- `site/berzerk.com.br/`: espelho antigo do site Berzerk. Só o 1º slide do banner é reaproveitado.
- `sync.ps1` / `sync.sh`: sincronização com o GitHub (add, commit, pull --rebase, push).
- Ficam fora do Git de propósito (repo público): `catalogodiel/` (fotos de WhatsApp do cliente), `/berzerk.com.br/`, `*.zip`.

## Como o site está hoje

- **Visual:** preto com vermelho vinho marcante e branco. Fontes Space Grotesk (títulos), Inter (texto) e Anton (faixas). Efeitos 3D.
- **Fundo do site todo:** névoa vinho em movimento, malha de pontinhos que acende onde o cursor passa (o dono **gosta** desse efeito de iluminar com o mouse; manter) e brasas subindo (brancas e vermelhas).
- **Cabeçalho:** só uma barra flutuante transparente (pílula), **sem vermelho** e **sem faixa preta acima**. Itens pequenos. No topo, uma barra de progresso vermelha que só aparece ao rolar e chega ao fim junto com a página.
- **Home:**
  1. Banner (só o slide "Oversized a partir de R$ 49,90", sem setas). Ainda é o banner antigo da Berzerk; o dono mandou manter por enquanto.
  2. Faixa branca, reta, na divisa com a apresentação, com letra condensada (estilo da faixa do banner) e mensagens curtas. **Não para no hover.**
  3. Apresentação: "**Força** (vermelho) para o seu treino. **Resultado** (vinho) na sua rotina.", botão "Conhecer os produtos" → `/produtos/`, números da loja e anel 3D de produtos com **raios** caindo e brilho vermelho embaixo.
  4. "Por que Black Dragons": bento interativo (leque 3D de produtos, tabela com laser e números contando, abas de objetivo).
  5. Categorias "Escolha o seu objetivo" (sem números 01/02, tamanho contido).
  6. Seção do Diel (CEO): foto **redonda** com anéis girando e botão **verde** "Conversar com o Diel agora".
  7. Faixa "Pronto para evoluir?" e o rodapé.
- **/produtos/:** coluna de categorias à esquerda (vira barra no celular) e produtos por categoria, com busca e ordenação. No fim, o bloco "Tem dúvida?".
- **Página de produto:**
  - Imagem num card branco limpo **com efeito 3D** (gira com o mouse, flutua). O dono pediu para manter o 3D e **sem travar ou trocar de lado** (a inclinação é amortecida).
  - Faixa "Tele-entrega · Pedido rápido · Tudo explicado" passando embaixo da imagem.
  - Abas: Descrição ("Sobre o produto", "Para quem é", "Combina com", "Por que escolher [produto]"), Tabela nutricional (estilo rótulo com barras de %VD) e Modo de uso.
  - Depois, "Você também pode gostar" e o bloco "Tem dúvida? Precisa de ajuda?" com WhatsApp.
- **Carrinho** (salvo no navegador): abre na direita ao adicionar. "Finalizar pelo WhatsApp" manda o pedido pronto.
- **Chat simulado do Diel:** botão verde pequeno com o **logo do WhatsApp** (a foto do Diel só aparece dentro do chat). A conversa estilo WhatsApp muda conforme a página e termina num link real `wa.me`.
- **Rodapé:** crédito pequeno, numa linha própria e centralizada bem no fim do site: "Desenvolvido por" + logo pequena (asa da Dalas + "**Dalas**" com "Marketing" miúdo embaixo), com link para o site da Dalas. Sem cartão, sem botão, nada chamativo. Fica centralizado para a bolinha do WhatsApp não cobrir.

## Regras do dono (seguir sempre)

- **Todo botão de compra ou de WhatsApp é verde** (`#25d366`): adicionar ao carrinho, finalizar, chamar no WhatsApp.
- **Nada repetido** na página do produto: os destaques são motivos para escolher o produto, nunca especificações (tamanho, cápsulas, origem) que já aparecem em outro lugar.
- Nada da marca Berzerk no site (exceto o banner, que ainda vai ser trocado).
- Faixas passando: retas, discretas e **sem pausa no hover**.
- O dono fala em português, de forma bem informal (às vezes por voz). Interprete com boa vontade e confirme quando ficar ambíguo.

## Pendências e cuidados

- **Preços "de" (`precoDe`) são PROVISÓRIOS** em 8 produtos, a pedido do dono, por alguns dias. Os preços reais (`preco`) são os originais. Antes de publicar o site para clientes, trocar por preços reais ou apagar, porque preço riscado que a loja nunca cobrou é propaganda enganosa (CDC / Procon). O `_aviso` no `catalogo.json` e o build lembram disso.
- **WhatsApp:** `+55 54 98101-1660`. O dono "acha" que o número tem o 9; falta testar num celular de verdade.
- **Tabelas nutricionais e textos dos produtos** foram escritos pelo Claude como referência; conferir com os rótulos antes de publicar.
- **Logo da Black Dragons:** o dono vai mandar. Por enquanto o logo é texto.
- **Instagram:** ainda sem @.
- **Banner do topo:** ainda é a arte antiga (camisetas). Trocar quando houver arte da Black Dragons.
- **Fotos do Ramon Dino:** o dono pediu, mas não foram usadas (direito de imagem / sugere endosso). Só usar com fotos autorizadas.
- O repositório é **público**. A foto do Diel e o número estão nele.

## Sincronização Windows ↔ MacBook

- O GitHub é a cópia oficial. Antes de mexer: `git pull`. Depois: commit e `git push`.
- No Mac, a pasta usada foi `~/Desktop/DIEL PROJETO`. O agendamento automático (LaunchAgent com `sync.sh`) foi bloqueado pelo macOS por causa da pasta Desktop; liberar Acesso Total ao Disco para o `/bin/bash` ou mover o projeto para fora do Desktop.
- No Windows, a tarefa agendada "DIEL Sync" (`sync.ps1` a cada 2 min) depende do dono criá-la.
