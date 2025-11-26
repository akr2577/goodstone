# Add ID field to goodstone.json

# Read the JSON file
$goodstones = Get-Content -Raw goodstone.json | ConvertFrom-Json

# Add ID field to each entry
for ($i = 0; $i -lt $goodstones.Count; $i++) {
    $goodstones[$i] | Add-Member -NotePropertyName "id" -NotePropertyValue $goodstones[$i].english_name -Force
}

# Convert back to JSON with proper formatting
$json = $goodstones | ConvertTo-Json -Depth 10

# Write to file
$json | Set-Content goodstone.json

Write-Host "Successfully added 'id' field to all $($goodstones.Count) gemstones"
Write-Host "Sample entry:"
Write-Host $goodstones[0] | ConvertTo-Json
