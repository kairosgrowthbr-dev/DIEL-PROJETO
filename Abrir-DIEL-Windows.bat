@echo off
chcp 65001 >nul
title Projeto DIEL
cd /d "%~dp0"

echo.
echo  ===  Projeto DIEL  ===
echo.

rem 1) Baixa a versao mais nova do GitHub (sem internet, abre a que ja esta na pasta).
where git >nul 2>nul
if %errorlevel%==0 (
  if exist ".git" (
    echo  Baixando novidades do GitHub...
    git pull --ff-only
    if errorlevel 1 echo  [aviso] Nao deu para atualizar. Abrindo a versao que ja esta na pasta.
    echo.
  )
) else (
  echo  [aviso] Git nao instalado: abrindo a versao que ja esta na pasta.
  echo.
)

rem 2) Confere o Node.js.
where node >nul 2>nul
if not %errorlevel%==0 (
  echo  O Node.js nao esta instalado. Baixe em https://nodejs.org ^(versao LTS^),
  echo  instale e de dois cliques neste atalho de novo.
  echo.
  pause
  exit /b 1
)

rem 3) Abre o navegador e sobe o servidor (localhost e IP da rede para o MacBook).
start "" "http://localhost:3000"
echo  Se o Windows perguntar sobre o firewall, marque "Redes privadas" e clique em Permitir:
echo  e isso que deixa o MacBook abrir o site pelo IP.
echo  Para parar: feche esta janela ou aperte Ctrl+C.
echo.
node server.js
pause
