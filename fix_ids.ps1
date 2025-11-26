# Read goodstone.json with proper encoding
$content = Get-Content -Path goodstone.json -Encoding UTF8 -Raw

# Remove BOM if present
if ($content.StartsWith([char]0xFEFF)) {
    $content = $content.Substring(1)
}

# Parse JSON carefully
try {
    $goodstones = $content | ConvertFrom-Json
    Write-Host "Successfully parsed goodstone.json with $($goodstones.Count) entries"
} catch {
    Write-Host "Error parsing goodstone.json: $_"
    exit 1
}

# Read 601stones.json
$allStones = Get-Content -Path "601stones.json" -Encoding UTF8 -Raw | ConvertFrom-Json

$matchedCount = 0
$unmatchedStones = @()

Write-Host "Analyzing entries..."

# Add numeric IDs
for ($i = 0; $i -lt $goodstones.Count; $i++) {
    $stoneIndex = $i + 1
    $stoneName = $goodstones[$i].english_name
    
    # Look for match in 601stones
    $found = $false
    foreach ($stone in $allStones) {
        if ($stone.english_name -eq $stoneName) {
            # Check if already updated (has comma-separated IDs)
            $colors = $stone.colors -as [string]
            if ($colors -like "*,*") {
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

# Save back to file with UTF-8 no BOM
$Utf8NoBom = New-Object System.Text.UTF8Encoding $false
$jsonOutput = ConvertTo-Json -InputObject $goodstones -Depth 10

# Write file
$outputPath = "goodstone.json"
$writer = New-Object System.IO.StreamWriter($outputPath, $false, $Utf8NoBom)
$writer.Write($jsonOutput)
$writer.Close()

Write-Host ""
Write-Host "======================================"
Write-Host "RESULTS"
Write-Host "======================================"
Write-Host "Total entries: $($goodstones.Count)"
Write-Host "Matched: $matchedCount"
Write-Host "Unmatched: $($unmatchedStones.Count)"
Write-Host ""

Write-Host "Successfully updated goodstone.json"
