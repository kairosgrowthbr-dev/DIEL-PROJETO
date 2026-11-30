#!/bin/bash
# Projeto DIEL: atualiza pelo GitHub e abre o site no Mac (localhost e IP da rede).
cd "$(dirname "$0")" || exit 1
echo
echo "  ===  Projeto DIEL  ==="
echo

# 1) Baixa a versão mais nova do GitHub (sem internet, abre a que já está na pasta).
if command -v git >/dev/null 2>&1 && [ -d .git ]; then
  echo "  Baixando novidades do GitHub..."
  git pull --ff-only || echo "  [aviso] Não deu para atualizar. Abrindo a versão que já está na pasta."
  echo
fi

# 2) Confere o Node.js.
if ! command -v node >/dev/null 2>&1; then
  echo "  O Node.js não está instalado. Baixe em https://nodejs.org (versão LTS),"
  echo "  instale e dê dois cliques neste atalho de novo."
  read -r -p "  Aperte Enter para fechar."
  exit 1
fi

# 3) Abre o navegador e sobe o servidor.
(sleep 1; open "http://localhost:3000") &
echo "  Para parar: feche esta janela ou aperte Ctrl+C."
echo
node server.js
