#!/bin/bash
# Sincroniza o projeto DIEL com o GitHub (MacBook).
# Envia mudanças locais e baixa as do Windows. Rodado pelo launchd a cada 2 min.
cd "$(dirname "$0")" || exit 1
log=".sync.log"
stamp() { date '+%Y-%m-%d %H:%M:%S'; }

git add -A
if ! git diff --cached --quiet; then
  git commit -q -m "auto-sync: $(scutil --get ComputerName 2>/dev/null || hostname) $(date '+%Y-%m-%d %H:%M')"
  echo "$(stamp) commit local criado" >> "$log"
fi
if ! git pull -q --rebase --autostash origin main; then
  git rebase --abort 2>/dev/null
  echo "$(stamp) CONFLITO no pull - resolver manualmente" >> "$log"
  exit 1
fi
git push -q origin main || echo "$(stamp) falha no push" >> "$log"
