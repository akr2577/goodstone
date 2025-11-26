# Check which goodstones have not been updated in 601stones.json

# Read goodstone.json
$goodstone = Get-Content goodstone.json | ConvertFrom-Json
$goodstoneNames = $goodstone | ForEach-Object { $_.english_name }

# Read 601stones.json
$allStones = Get-Content 601stones.json | ConvertFrom-Json

# Find which goodstones exist in 601stones
$foundInAllStones = @()
$notFoundInAllStones = @()

$goodstoneNames | ForEach-Object {
    $stoneName = $_
    $found = $allStones | Where-Object { $_.english_name -eq $stoneName }
    
    if ($found) {
        $foundInAllStones += $stoneName
    } else {
        $notFoundInAllStones += $stoneName
    }
}

# Find which goodstones found in 601stones but with empty colors (not updated)
$foundButNotUpdated = @()
$foundInAllStones | ForEach-Object {
    $stoneName = $_
    $stone = $allStones | Where-Object { $_.english_name -eq $stoneName } | Select-Object -First 1
    
    if ([string]::IsNullOrWhiteSpace($stone.colors)) {
        $foundButNotUpdated += $stoneName
    }
}

# Display results
Write-Host "========================================" -ForegroundColor Green
Write-Host "GOODSTONE UPDATE ANALYSIS" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "Total goodstones in goodstone.json: $($goodstoneNames.Count)" -ForegroundColor Cyan
Write-Host ""

Write-Host "--- ANALYSIS ---" -ForegroundColor Yellow
Write-Host "1. Found in 601stones.json: $($foundInAllStones.Count)"
Write-Host "2. NOT found in 601stones.json: $($notFoundInAllStones.Count)"
Write-Host "3. Found but NOT updated (empty colors): $($foundButNotUpdated.Count)"
Write-Host ""

if ($notFoundInAllStones.Count -gt 0) {
    Write-Host "=== Goodstones NOT found in 601stones.json ===" -ForegroundColor Red
    $notFoundInAllStones | Sort-Object | ForEach-Object {
        Write-Host " - $_" -ForegroundColor Red
    }
    Write-Host ""
}

if ($foundButNotUpdated.Count -gt 0) {
    Write-Host "=== Goodstones found but NOT updated (empty colors field) ===" -ForegroundColor Magenta
    $foundButNotUpdated | Sort-Object | ForEach-Object {
        Write-Host " - $_" -ForegroundColor Magenta
    }
    Write-Host ""
}

if ($notFoundInAllStones.Count -eq 0 -and $foundButNotUpdated.Count -eq 0) {
    Write-Host "All goodstones are properly updated in 601stones.json!" -ForegroundColor Green
}

Write-Host "========================================" -ForegroundColor Green
