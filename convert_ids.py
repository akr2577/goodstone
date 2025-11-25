import json

# อ่านไฟล์ lookup
with open('c:\\xampp\\htdocs\\goodstone\\lookup_colors.json', 'r', encoding='utf-8') as f:
    colors_data = json.load(f)
with open('c:\\xampp\\htdocs\\goodstone\\lookup_days.json', 'r', encoding='utf-8') as f:
    days_data = json.load(f)
with open('c:\\xampp\\htdocs\\goodstone\\lookup_months.json', 'r', encoding='utf-8') as f:
    months_data = json.load(f)
with open('c:\\xampp\\htdocs\\goodstone\\lookup_tzodiacs.json', 'r', encoding='utf-8') as f:
    tzodiacs_data = json.load(f)
with open('c:\\xampp\\htdocs\\goodstone\\lookup_ezodiacs.json', 'r', encoding='utf-8') as f:
    ezodiacs_data = json.load(f)

# สร้าง mapping
color_map = {item['name']: str(item['id']) for item in colors_data}
day_map = {item['name']: str(item['id']) for item in days_data}
month_map = {item['name']: str(item['id']) for item in months_data}
tzodiac_map = {item['name']: str(item['id']) for item in tzodiacs_data}
ezodiac_map = {item['name']: str(item['id']) for item in ezodiacs_data}

# อ่าน goodstone.json
with open('c:\\xampp\\htdocs\\goodstone\\goodstone.json', 'r', encoding='utf-8') as f:
    goodstone_data = json.load(f)

# ฟังชันแปลง
def convert_values(field, mapping):
    items = field.split()
    result = []
    for item in items:
        if item in mapping:
            result.append(mapping[item])
        else:
            try:
                int(item)
                result.append(item)
            except:
                pass
    return ' '.join(result) if result else field

# แทนค่า
for stone in goodstone_data:
    if 'colors' in stone and stone['colors']:
        stone['colors'] = convert_values(stone['colors'], color_map)
    if 'days' in stone and stone['days']:
        stone['days'] = convert_values(stone['days'], day_map)
    if 'months' in stone and stone['months']:
        stone['months'] = convert_values(stone['months'], month_map)
    if 'tzodiacs' in stone and stone['tzodiacs']:
        stone['tzodiacs'] = convert_values(stone['tzodiacs'], tzodiac_map)
    if 'goodAstrology' in stone and stone['goodAstrology']:
        stone['goodAstrology'] = convert_values(stone['goodAstrology'], ezodiac_map)

# เขียนไปไฟล์ใหม่ก่อน
with open('c:\\xampp\\htdocs\\goodstone\\goodstone_converted.json', 'w', encoding='utf-8') as f:
    json.dump(goodstone_data, f, ensure_ascii=False, indent=4)

print('ไฟล์ goodstone_converted.json สร้างเสร็จแล้ว!')

# แทนที่ไฟล์เดิม
import os
if os.path.exists('c:\\xampp\\htdocs\\goodstone\\goodstone_converted.json'):
    if os.path.exists('c:\\xampp\\htdocs\\goodstone\\goodstone.json'):
        os.remove('c:\\xampp\\htdocs\\goodstone\\goodstone.json')
    os.rename('c:\\xampp\\htdocs\\goodstone\\goodstone_converted.json', 'c:\\xampp\\htdocs\\goodstone\\goodstone.json')
    print('✓ แทนที่ไฟล์เดิมเสร็จแล้ว!')
