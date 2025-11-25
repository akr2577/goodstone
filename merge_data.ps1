# อ่านไฟล์ JSON
$goodstoneJson = Get-Content 'c:\xampp\htdocs\goodstone\goodstone.json' -Encoding UTF8 | ConvertFrom-Json
$stones601Json = Get-Content 'c:\xampp\htdocs\goodstone\601stones.json' -Encoding UTF8 | ConvertFrom-Json

# สร้าง hashtable จาก goodstone.json
$goodstoneMap = @{}
foreach ($stone in $goodstoneJson) {
    if ($stone.english_name) {
        $goodstoneMap[$stone.english_name] = $stone
    }
}

# แทนค่าใน 601stones.json
$updatedCount = 0
foreach ($stone in $stones601Json) {
    $englishName = $stone.english_name
    
    if ($goodstoneMap.ContainsKey($englishName)) {
        $gsStone = $goodstoneMap[$englishName]
        
        # แทนค่า colors - แปลงจากช่องว่างเป็นคอมม่า
        if ($gsStone.colors) {
            $stone.colors = $gsStone.colors -replace ' ', ','
        }
        
        # แทนค่า days
        if ($gsStone.days) {
            $stone.days = $gsStone.days -replace ' ', ','
        }
        
        # แทนค่า months
        if ($gsStone.months) {
            $stone.months = $gsStone.months -replace ' ', ','
        }
        
        # แทนค่า tzodiacs
        if ($gsStone.tzodiacs) {
            $stone.tzodiacs = $gsStone.tzodiacs -replace ' ', ','
        }
        
        # แทนค่า ezodiacs / goodAstrology
        if ($gsStone.goodAstrology) {
            if ($stone | Get-Member -Name "ezodiacs" -ErrorAction SilentlyContinue) {
                $stone.ezodiacs = $gsStone.goodAstrology -replace ' ', ','
            } else {
                $stone | Add-Member -NotePropertyName 'goodAstrology' -NotePropertyValue ($gsStone.goodAstrology -replace ' ', ',')
            }
        }
        
        $updatedCount++
        Write-Host "Updated: $englishName"
    }
}

# Save file
$stones601Json | ConvertTo-Json -Depth 100 | Set-Content 'c:\xampp\htdocs\goodstone\601stones.json' -Encoding UTF8

Write-Host "Done! Updated $updatedCount items"
