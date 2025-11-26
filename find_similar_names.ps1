# Read files
$goodstone = Get-Content goodstone.json | ConvertFrom-Json
$allStones = Get-Content 601stones.json | ConvertFrom-Json

# Missing goodstones
$missing = @(
    "Agate",
    "Angelite",
    "Black Onyx",
    "Black Rutilated Quartz",
    "Green Aventurine",
    "Howlite",
    "Pearl",
    "Pink Sapphire",
    "Ruby Zoisite",
    "Rutilated Quartz",
    "Sapphire",
    "Tiger Eye",
    "Topaz",
    "Tourmaline"
)

Write-Host "========================================"
Write-Host "CHECKING FOR SIMILAR NAMES"
Write-Host "========================================"
Write-Host ""

foreach ($missingName in $missing) {
    Write-Host "Searching for: $missingName"
    
    # Look for exact matches
    $exactMatch = $allStones | Where-Object { $_.english_name -eq $missingName }
    
    # Look for partial matches (contains the name)
    $partialMatches = $allStones | Where-Object { 
        ($_.english_name -like "*$missingName*") -or 
        ($missingName -like "*$($_.english_name)*")
    }
    
    if ($exactMatch) {
        Write-Host "  EXACT MATCH FOUND!"
        Write-Host "    Name: $($exactMatch[0].english_name)"
        Write-Host "    Colors: $($exactMatch[0].colors)"
    } elseif ($partialMatches) {
        Write-Host "  PARTIAL MATCHES FOUND:"
        $partialMatches | ForEach-Object {
            Write-Host "    - $($_.english_name)"
        }
    } else {
        Write-Host "  NO MATCH FOUND"
    }
    Write-Host ""
}

Write-Host "========================================"
Write-Host "END OF ANALYSIS"
Write-Host "========================================"
