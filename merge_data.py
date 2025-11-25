import json

# อ่านไฟล์ทั้งสอง
with open('c:\\xampp\\htdocs\\goodstone\\goodstone.json', 'r', encoding='utf-8') as f:
    goodstone_data = json.load(f)

with open('c:\\xampp\\htdocs\\goodstone\\601stones.json', 'r', encoding='utf-8') as f:
    stones_601_data = json.load(f)

# สร้าง mapping จาก goodstone.json โดยใช้ english_name เป็น key
goodstone_map = {}
for stone in goodstone_data:
    english_name = stone.get('english_name', '')
    if english_name:
        goodstone_map[english_name] = stone

# แทนค่าใน 601stones.json
updated_count = 0
for stone in stones_601_data:
    english_name = stone.get('english_name', '')
    
    if english_name in goodstone_map:
        gs_stone = goodstone_map[english_name]
        
        # แทนค่า colors - แปลงจากช่องว่างเป็นคอมม่า
        if 'colors' in gs_stone and gs_stone['colors']:
            stone['colors'] = gs_stone['colors'].replace(' ', ',')
        
        # แทนค่า days - แปลงจากช่องว่างเป็นคอมม่า
        if 'days' in gs_stone and gs_stone['days']:
            stone['days'] = gs_stone['days'].replace(' ', ',')
        
        # แทนค่า months - แปลงจากช่องว่างเป็นคอมม่า
        if 'months' in gs_stone and gs_stone['months']:
            stone['months'] = gs_stone['months'].replace(' ', ',')
        
        # แทนค่า tzodiacs - แปลงจากช่องว่างเป็นคอมม่า
        if 'tzodiacs' in gs_stone and gs_stone['tzodiacs']:
            stone['tzodiacs'] = gs_stone['tzodiacs'].replace(' ', ',')
        
        # แทนค่า goodAstrology (ezodiacs) - แปลงจากช่องว่างเป็นคอมม่า
        if 'goodAstrology' in gs_stone and gs_stone['goodAstrology']:
            # โดยปกติ 601stones.json ใช้ฟิลด์ ezodiacs แทน goodAstrology
            if 'ezodiacs' in stone:
                stone['ezodiacs'] = gs_stone['goodAstrology'].replace(' ', ',')
            else:
                # ถ้าไม่มี ให้สร้างใหม่
                stone['goodAstrology'] = gs_stone['goodAstrology'].replace(' ', ',')
        
        updated_count += 1
        print(f"✓ อัปเดต: {english_name}")

# เขียนกลับไปยัง 601stones.json
with open('c:\\xampp\\htdocs\\goodstone\\601stones.json', 'w', encoding='utf-8') as f:
    json.dump(stones_601_data, f, ensure_ascii=False, indent=4)

print(f'\n✅ เสร็จแล้ว! อัปเดต {updated_count} รายการ')
