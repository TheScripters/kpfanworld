<#
.SYNOPSIS
    Compares D1 row counts with the source counts written by export-sqlserver.ps1.

.EXAMPLE
    pwsh scripts/verify-import.ps1
    pwsh scripts/verify-import.ps1 -Remote
#>
param(
    [string] $CountsFile = (Join-Path $PSScriptRoot '..\.data\import\counts.json'),
    [switch] $Remote
)

$ErrorActionPreference = 'Stop'

$expected = Get-Content $CountsFile -Raw | ConvertFrom-Json -AsHashtable
# One row, one column per table. D1 caps the number of terms in a compound SELECT, so no UNION ALL.
$query = 'SELECT ' + ((@($expected.Keys) | ForEach-Object { "(SELECT COUNT(*) FROM `"$_`") AS `"$_`"" }) -join ', ')
$target = if ($Remote) { '--remote' } else { '--local' }

Push-Location (Join-Path $PSScriptRoot '..')
try {
    $json = npx wrangler d1 execute DB $target --json --command $query
    if ($LASTEXITCODE -ne 0) { throw "wrangler failed: $json" }
} finally {
    Pop-Location
}

$row = ($json | ConvertFrom-Json)[0].results[0]
$actual = @{}
foreach ($table in $expected.Keys) { $actual[$table] = [int]$row.$table }

$failed = $false
foreach ($table in $expected.Keys) {
    $ok = $actual[$table] -eq $expected[$table]
    if (-not $ok) { $failed = $true }
    Write-Host ("{0,-10} source {1,7}  d1 {2,7}  {3}" -f $table, $expected[$table], $actual[$table], $(if ($ok) { 'ok' } else { 'MISMATCH' }))
}
if ($failed) { exit 1 }
