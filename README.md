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

## Onde editar

| O quê | Onde |
| --- | --- |
| Página inicial | `site/berzerk.com.br/index.html` |
| Servidor (porta, rotas) | `server.js` |

Páginas que não foram copiadas (produtos, coleções) caem na página inicial.
