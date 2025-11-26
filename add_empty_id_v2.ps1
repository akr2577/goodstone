# Simple script to add empty "id" field to all goodstone entries

# Read the file line by line
$lines = Get-Content -Path "goodstone.json" -Encoding UTF8

$output = @()
$inEntry = $false
$braceCount = 0

foreach ($line in $lines) {
    $output += $line
    
    # Check if this is the last property line before closing brace
    # Look for lines that end with the pattern: "fieldname": "value" or "fieldname": "value",
    if ($line -match '^\s+"[^"]+"\s*:\s+' -and -not ($line -match ',\s*$') -and -not ($line -match '^\s+\}')) {
        # This is likely the last property in the object
        # Add the id field with empty value
        $indent = $line -replace '([^\S\n]+).*', '$1'
        $output += "$indent`"id`":  `"`""
    }
}

# Write back to file with UTF-8 no BOM
$Utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllLines("goodstone.json", $output, $Utf8NoBom)

Write-Host "Successfully added empty 'id' field to all entries"
Write-Host "Total lines processed: $($output.Count)"
