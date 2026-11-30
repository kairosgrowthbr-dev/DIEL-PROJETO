# Projeto DIEL

Site local (cópia estática de berzerk.com.br em `site/berzerk.com.br/`) servido por `server.js`, sem dependências.

## Abrir no Windows (e ver no MacBook pelo IP)

1. Instale o [Node.js](https://nodejs.org) (versão LTS) e o [Git](https://git-scm.com), uma vez só.
2. Baixe o projeto uma vez (no Prompt de Comando):
   ```bat
   git clone https://github.com/kairosgrowthbr-dev/DIEL-PROJETO.git
   ```
3. Dois cliques em **`Abrir-DIEL-Windows.bat`** dentro da pasta. Ele:
   - baixa as mudanças mais novas do GitHub;
   - sobe o site em **http://localhost:3000**;
   - mostra o endereço da rede (ex.: `http://192.168.0.102:3000`).
4. No MacBook (na mesma rede Wi-Fi), abra no navegador o endereço da rede que apareceu na janela.

Na primeira vez, o Windows pergunta sobre o firewall: marque **Redes privadas** e clique em **Permitir**.
Sem isso, o MacBook não consegue abrir o site pelo IP.

## Abrir no Mac

Dois cliques em **`Abrir-DIEL-Mac.command`** (na primeira vez: botão direito → Abrir).

## Pelo terminal

```bash
npm start            # http://localhost:3000 e http://<IP-da-rede>:3000
PORT=3001 npm start  # outra porta
```

## Catálogo de produtos

Os produtos do DIEL ficam em um arquivo só: `site/berzerk.com.br/diel/produtos.json`.

- **Vitrine na página inicial:** quando o arquivo tem produtos, as seções de produtos do site original somem e entra uma seção por categoria, com foto, nome, preço e parcelas. Com a lista vazia, a página inicial fica exatamente como está.
- **Página de cada produto:** clicar no cartão abre `/produto/<slug>`, com galeria (miniaturas no computador, deslizar com o dedo no celular, zoom ao passar o mouse), tamanho e cor, preço, parcelas, descrição e "Você também pode gostar". Links antigos `/products/<slug>` vão para ela.
- **Fotos:** em `site/berzerk.com.br/diel/fotos/<slug>/`, de preferência com fundo branco. A primeira foto da lista é a do cartão.
- **WhatsApp, parcelas e desconto no Pix:** `site/berzerk.com.br/diel/config.js`. Sem WhatsApp, o botão aparece como "Consultar disponibilidade".

Formato de cada produto e categoria: `site/berzerk.com.br/diel/LEIA-ME.md`.

## Onde editar

| O quê | Onde |
| --- | --- |
| Página inicial | `site/berzerk.com.br/index.html` |
| Produtos, preços e categorias | `site/berzerk.com.br/diel/produtos.json` |
| Fotos dos produtos | `site/berzerk.com.br/diel/fotos/<slug>/` |
| Visual da vitrine e da página de produto | `site/berzerk.com.br/diel/catalogo.css` e `produto.css` |
| Servidor (porta, rotas) | `server.js` |

Páginas que não foram copiadas (coleções etc.) caem na página inicial.
