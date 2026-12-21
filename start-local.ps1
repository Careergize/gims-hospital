$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$env:PATH = "$PSScriptRoot\.local\node-v22.24.0-win-x64;$env:PATH"
$useMysql = (Get-Content -LiteralPath .env -ErrorAction SilentlyContinue) -match '^GIMS_BACKEND=mysql\s*$'
if ($useMysql) {
$mysqlRoot = "$PSScriptRoot\.local\mysql-8.4.0-winx64"
$dbRunning = Get-NetTCPConnection -LocalPort 3307 -State Listen -ErrorAction SilentlyContinue
if (-not $dbRunning) {
    Start-Process "$mysqlRoot\bin\mysqld.exe" -ArgumentList "--defaults-file=$PSScriptRoot\.local\mysql.ini" -WindowStyle Hidden
    $ready = $false
    for ($attempt = 0; $attempt -lt 60; $attempt++) {
        & "$mysqlRoot\bin\mysqladmin.exe" --protocol=TCP --host=127.0.0.1 --port=3307 --user=gims_app ping --silent 2>$null
        if ($LASTEXITCODE -eq 0) { $ready = $true; break }
        Start-Sleep -Seconds 1
    }
    if (-not $ready) { throw 'Local MySQL did not start. Check .local/mysql-data/*.err.' }
}
}
if (Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue) {
    Write-Host 'The site is already running at http://localhost:3000'
    return
}
& node --env-file-if-exists=.env --watch server.mjs --dev
