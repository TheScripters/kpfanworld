<#
.SYNOPSIS
    Loads the part files written by export-sqlserver.ps1 into D1, in order. Stops at the first failure.

.EXAMPLE
    pwsh scripts/import-d1.ps1
    pwsh scripts/import-d1.ps1 -Remote
#>
param(
    [string] $InDir = (Join-Path $PSScriptRoot '..\.data\import'),
    [switch] $Remote
)

$ErrorActionPreference = 'Stop'

$parts = Get-ChildItem $InDir -Filter '*.sql' | Sort-Object Name
if (-not $parts) { throw "No part files in $InDir. Run export-sqlserver.ps1 first." }
$target = if ($Remote) { '--remote' } else { '--local' }

Push-Location (Join-Path $PSScriptRoot '..')
try {
    foreach ($part in $parts) {
        Write-Host "Loading $($part.Name)"
        $output = npx wrangler d1 execute DB $target --yes --file $part.FullName 2>&1
        if ($LASTEXITCODE -ne 0) {
            $output | Write-Host
            throw "Import failed at $($part.Name). Fix the cause and re-run; the first part clears the tables."
        }
    }
} finally {
    Pop-Location
}
Write-Host "Loaded $($parts.Count) part files."
