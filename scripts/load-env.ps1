$envFile = Join-Path $PSScriptRoot '..\.env'

if (-not (Test-Path $envFile)) {
  Write-Error ".env file not found: $envFile"
  exit 1
}

Get-Content $envFile | ForEach-Object {
  $line = $_.Trim()

  if (-not $line -or $line.StartsWith('#')) {
    return
  }

  $parts = $line -split '=', 2
  if ($parts.Length -ne 2) {
    return
  }

  $name = $parts[0].Trim()
  $value = $parts[1].Trim()

  [System.Environment]::SetEnvironmentVariable($name, $value, 'Process')
}

Write-Host 'Loaded .env into current PowerShell process.'
