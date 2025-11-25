# อ่านไฟล์ lookup
$colors_data = Get-Content 'c:\xampp\htdocs\goodstone\lookup_colors.json' -Encoding UTF8 | ConvertFrom-Json
$days_data = Get-Content 'c:\xampp\htdocs\goodstone\lookup_days.json' -Encoding UTF8 | ConvertFrom-Json
$months_data = Get-Content 'c:\xampp\htdocs\goodstone\lookup_months.json' -Encoding UTF8 | ConvertFrom-Json
$tzodiacs_data = Get-Content 'c:\xampp\htdocs\goodstone\lookup_tzodiacs.json' -Encoding UTF8 | ConvertFrom-Json
$ezodiacs_data = Get-Content 'c:\xampp\htdocs\goodstone\lookup_ezodiacs.json' -Encoding UTF8 | ConvertFrom-Json

# สร้าง hash table สำหรับ mapping
$color_map = @{}
$day_map = @{}
$month_map = @{}
$tzodiac_map = @{}
$ezodiac_map = @{}

foreach ($item in $colors_data) {
    $color_map[$item.name] = [string]$item.id
}

foreach ($item in $days_data) {
    $day_map[$item.name] = [string]$item.id
}

foreach ($item in $months_data) {
    $month_map[$item.name] = [string]$item.id
}

foreach ($item in $tzodiacs_data) {
    $tzodiac_map[$item.name] = [string]$item.id
}

foreach ($item in $ezodiacs_data) {
    $ezodiac_map[$item.name] = [string]$item.id
}

# อ่าน goodstone.json
$goodstone_data = Get-Content 'c:\xampp\htdocs\goodstone\goodstone.json' -Encoding UTF8 | ConvertFrom-Json

# ฟังชันแปลงค่า
function Convert-Values {
    param(
        [string]$field,
        [hashtable]$mapping
    )
    
    $items = $field -split ' '
    $result = @()
    
    foreach ($item in $items) {
        if ($mapping.ContainsKey($item)) {
            $result += $mapping[$item]
        } elseif ($item -match '^\d+$') {
            $result += $item
        }
    }
    
    if ($result.Count -gt 0) {
        return $result -join ' '
    }
    return $field
}

# แปลงค่า
foreach ($stone in $goodstone_data) {
    if ($stone.colors) {
        $stone.colors = Convert-Values $stone.colors $color_map
    }
    if ($stone.days) {
        $stone.days = Convert-Values $stone.days $day_map
    }
    if ($stone.months) {
        $stone.months = Convert-Values $stone.months $month_map
    }
    if ($stone.tzodiacs) {
        $stone.tzodiacs = Convert-Values $stone.tzodiacs $tzodiac_map
    }
    if ($stone.goodAstrology) {
        $stone.goodAstrology = Convert-Values $stone.goodAstrology $ezodiac_map
    }
}

# เขียนไปไฟล์ goodstone_converted.json
$goodstone_data | ConvertTo-Json -Depth 100 | Out-File -FilePath 'c:\xampp\htdocs\goodstone\goodstone_converted.json' -Encoding UTF8

Write-Host "✓ ไฟล์ goodstone_converted.json สร้างเสร็จแล้ว!"

# แทนที่ไฟล์เดิม
if (Test-Path 'c:\xampp\htdocs\goodstone\goodstone_converted.json') {
    Remove-Item -Path 'c:\xampp\htdocs\goodstone\goodstone.json' -Force
    Rename-Item -Path 'c:\xampp\htdocs\goodstone\goodstone_converted.json' -NewName 'goodstone.json'
    Write-Host "✓ แทนที่ไฟล์เดิมเสร็จแล้ว!"
} else {
    Write-Host "❌ ข้อผิดพลาด: ไม่สามารถสร้างไฟล์แปลงได้"
}
