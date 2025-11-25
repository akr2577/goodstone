import json

# อ่านไฟล์ทั้งสอง
with open('c:\\xampp\\htdocs\\goodstone\\601stones.json', 'r', encoding='utf-8') as f:
    stones_601 = json.load(f)

with open('c:\\xampp\\htdocs\\goodstone\\goodstone.json', 'r', encoding='utf-8') as f:
    goodstone = json.load(f)

# สร้าง mapping จาก goodstone โดยใช้ english_name
goodstone_map = {}
for stone in goodstone:
    if 'english_name' in stone:
        goodstone_map[stone['english_name']] = stone

# ฟิลด์ที่ต้องการอัปเดต
fields_to_update = ['colors', 'days', 'months', 'tzodiacs', 'goodAstrology']

# อัปเดตข้อมูล
updated_count = 0
for stone in stones_601:
    if 'english_name' in stone and stone['english_name'] in goodstone_map:
        good_stone = goodstone_map[stone['english_name']]
        
        # อัปเดตฟิลด์ที่ระบุ
        for field in fields_to_update:
            if field in good_stone:
                # แปลง ID numbers ให้เป็น comma-separated format สำหรับ 601stones.json
                value = good_stone[field]
                if isinstance(value, str) and ' ' in value:
                    # แปลง space-separated เป็น comma-separated
                    stone[field] = ','.join(value.split())
                else:
                    stone[field] = value
        
        updated_count += 1

# บันทึกไฟล์
with open('c:\\xampp\\htdocs\\goodstone\\601stones.json', 'w', encoding='utf-8') as f:
    json.dump(stones_601, f, ensure_ascii=False, indent=4)

print(f'อัปเดตเสร็จแล้ว! {updated_count} รายการ')
print(f'ฟิลด์ที่อัปเดต: {", ".join(fields_to_update)}')
