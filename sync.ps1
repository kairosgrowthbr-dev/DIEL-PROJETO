# Sincroniza o projeto DIEL com o GitHub (Windows).
# Envia mudanças locais e baixa as do MacBook. Rodado pelo Agendador de Tarefas a cada 2 min.
$ErrorActionPreference = 'Continue'
Set-Location -LiteralPath $PSScriptRoot
$log = Join-Path $PSScriptRoot '.sync.log'
function Write-SyncLog($m) { "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') $m" | Out-File -FilePath $log -Append -Encoding utf8 }

git add -A 2>$null
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
  git commit -q -m "auto-sync: $env:COMPUTERNAME $(Get-Date -Format 'yyyy-MM-dd HH:mm')" 2>$null
  Write-SyncLog 'commit local criado'
}
git pull -q --rebase --autostash origin main 2>$null
if ($LASTEXITCODE -ne 0) {
  git rebase --abort 2>$null
  Write-SyncLog 'CONFLITO no pull - resolver manualmente'
  exit 1
}
git push -q origin main 2>$null
if ($LASTEXITCODE -ne 0) { Write-SyncLog 'falha no push' }
