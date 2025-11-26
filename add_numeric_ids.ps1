# Add numeric IDs to goodstone.json while preserving UTF-8 encoding

# Read files with proper encoding
$goodstonesJson = [System.IO.File]::ReadAllText("goodstone.json", [System.Text.Encoding]::UTF8)
$allStonesJson = [System.IO.File]::ReadAllText("601stones.json", [System.Text.Encoding]::UTF8)

# Remove BOM if present
if ($goodstonesJson.StartsWith([char]0xFEFF)) {
    $goodstonesJson = $goodstonesJson.Substring(1)
}
if ($allStonesJson.StartsWith([char]0xFEFF)) {
    $allStonesJson = $allStonesJson.Substring(1)
}

# Parse JSON
$goodstones = $goodstonesJson | ConvertFrom-Json
$allStones = $allStonesJson | ConvertFrom-Json

$matchedCount = 0
$unmatchedStones = @()

Write-Host "======================================================"
Write-Host "ANALYZING GOODSTONE ENTRIES"
Write-Host "======================================================"
Write-Host ""

# Add numeric IDs based on index
for ($i = 0; $i -lt $goodstones.Count; $i++) {
    $stoneIndex = $i + 1
    $stoneName = $goodstones[$i].english_name
    
    # Check if this stone exists in 601stones with comma-separated IDs
    $found = $false
    foreach ($stone in $allStones) {
        if ($stone.english_name -eq $stoneName) {
            # Check if colors field has comma-separated IDs
            if ($stone.colors -like "*,*") {
                $goodstones[$i] | Add-Member -NotePropertyName "id" -NotePropertyValue $stoneIndex -Force
                $found = $true
                $matchedCount++
                break
            }
        }
    }
    
    if (-not $found) {
        $goodstones[$i] | Add-Member -NotePropertyName "id" -NotePropertyValue "" -Force
        $unmatchedStones += $stoneName
    }
}

# Convert back to JSON
$outputJson = $goodstones | ConvertTo-Json -Depth 10

# Write to file with UTF-8 encoding (no BOM)
$Utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText("goodstone.json", $outputJson, $Utf8NoBom)

Write-Host "Total entries: $($goodstones.Count)"
Write-Host "Matched (with numeric ID): $matchedCount"
Write-Host "Unmatched (empty ID): $($unmatchedStones.Count)"
Write-Host ""

if ($unmatchedStones.Count -gt 0) {
    Write-Host "======================================================"
    Write-Host "UNMATCHED STONES (without ID)"
    Write-Host "======================================================"
    foreach ($stone in $unmatchedStones) {
        Write-Host "  - $stone"
    }
}

Write-Host ""
Write-Host "Successfully updated goodstone.json with numeric IDs"
Write-Host ""
Write-Host "ID Mapping Examples:"
for ($i = 0; $i -lt [Math]::Min(5, $goodstones.Count); $i++) {
    Write-Host "  $($i + 1). $($goodstones[$i].english_name): id=$($goodstones[$i].id)"
}
