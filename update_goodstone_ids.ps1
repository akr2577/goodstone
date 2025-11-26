# Find matching entries between goodstone.json and 601stones.json
# and save the IDs that have been updated

# Read both files
$goodstones = Get-Content goodstone.json | ConvertFrom-Json
$allStones = Get-Content 601stones.json | ConvertFrom-Json

# Array to store matched IDs
$matchedIds = @()

Write-Host "========================================"
Write-Host "FINDING MATCHED ENTRIES"
Write-Host "========================================"
Write-Host ""

foreach ($goodstone in $goodstones) {
    $stoneName = $goodstone.english_name
    
    # Look for exact match in 601stones.json
    $match = $allStones | Where-Object { $_.english_name -eq $stoneName }
    
    if ($match) {
        # Check if this entry has been updated (has comma-separated IDs in colors field)
        if ($match.colors -like "*,*") {
            Write-Host "FOUND: $stoneName"
            $matchedIds += $stoneName
        }
    }
}

Write-Host ""
Write-Host "========================================"
Write-Host "RESULTS"
Write-Host "========================================"
Write-Host "Total matched and updated: $($matchedIds.Count)"
Write-Host ""

# Now update goodstone.json with the matched IDs
foreach ($goodstone in $goodstones) {
    if ($matchedIds -contains $goodstone.english_name) {
        $goodstone.id = $goodstone.english_name
    }
}

# Save the updated goodstone.json
$Utf8NoBom = New-Object System.Text.UTF8Encoding $false
$jsonOutput = $goodstones | ConvertTo-Json -Depth 10
[System.IO.File]::WriteAllText("goodstone.json", $jsonOutput, $Utf8NoBom)

Write-Host "Successfully updated 'id' field in goodstone.json"
Write-Host ""
Write-Host "=== Entries with ID set ==="
foreach ($id in $matchedIds) {
    Write-Host "  - $id"
}
