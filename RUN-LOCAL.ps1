$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error 'Use Node.js 20.19+, 22.13+, or 24+. Install a supported Node.js LTS, then run this script again.'
    exit 1
}
node scripts/dev-runner.mjs
exit $LASTEXITCODE
