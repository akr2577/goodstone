param(
    [string]$InputFile = "goodstone.json"
)

# Read the JSON file with UTF-8 encoding
$json = Get-Content -Path $InputFile -Raw | ConvertFrom-Json

# Add ID field to each entry (empty string as placeholder)
foreach ($entry in $json) {
    if (-not ($entry | Get-Member -Name "id" -ErrorAction SilentlyContinue)) {
        $entry | Add-Member -NotePropertyName "id" -NotePropertyValue ""
    }
}

# Convert to JSON with proper indentation
$jsonOutput = $json | ConvertTo-Json -Depth 10

# Write back to file with UTF-8 encoding (no BOM)
$Utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($InputFile, $jsonOutput, $Utf8NoBom)

Write-Host "Successfully added 'id' field to $($json.Count) gemstones"
Write-Host "File: $InputFile"
