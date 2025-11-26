const fs = require('fs');

try {
    // อ่านไฟล์ทั้งสอง
    let s601Content = fs.readFileSync('601stones.json', 'utf-8');
    if (s601Content.charCodeAt(0) === 0xFEFF) {
        s601Content = s601Content.slice(1);
    }
    const stones601 = JSON.parse(s601Content);

    let s606Content = fs.readFileSync('606stones.json', 'utf-8');
    if (s606Content.charCodeAt(0) === 0xFEFF) {
        s606Content = s606Content.slice(1);
    }
    const stones606 = JSON.parse(s606Content);

    // สร้าง map ของ 601stones.json โดย ID
    const s601Map = {};
    stones601.forEach(stone => {
        s601Map[stone.id] = stone;
    });

    console.log('=== Updating 606stones.json with complete fields ===\n');

    // อัปเดต 606stones.json ให้มีฟิลด์ครบถ้วน
    let updated = 0;
    stones606.forEach(stone606 => {
        const id = stone606.id;
        
        if (s601Map[id]) {
            const s601Stone = s601Map[id];
            
            // เพิ่มฟิลด์ที่ขาดหายไปจาก 601stones.json
            const fieldsToAdd = [
                'shistory', 'scareful', 'sborn', 'snowmake', 'sobserv',
                'shardness', 'spower', 'chakra', 'element', 'numerology',
                'usage', 'cleansing', 'rarity', 'price_range'
            ];

            fieldsToAdd.forEach(field => {
                if (s601Stone[field] !== undefined) {
                    stone606[field] = s601Stone[field];
                }
            });

            updated++;
        }
    });

    // บันทึก 606stones.json
    const output = JSON.stringify(stones606, null, 4);
    fs.writeFileSync('606stones.json', output, 'utf-8');

    console.log(`✓ Updated ${updated} entries in 606stones.json`);
    console.log('\n✓ Added fields:');
    console.log('  - shistory (ประวัติ)');
    console.log('  - scareful (วิธีเก็บรักษา)');
    console.log('  - sborn (เกิดจากไหน)');
    console.log('  - snowmake (ผลิตจากประเทศ)');
    console.log('  - sobserv (วิธีจำแนก)');
    console.log('  - shardness (ความแข็ง)');
    console.log('  - spower (พลังงาน)');
    console.log('  - chakra');
    console.log('  - element');
    console.log('  - numerology');
    console.log('  - usage (วิธีใช้)');
    console.log('  - cleansing (วิธีชำระล้าง)');
    console.log('  - rarity (ความหายาก)');
    console.log('  - price_range (ช่วงราคา)');

    console.log(`\n✓ File saved successfully!`);

} catch (err) {
    console.error('Error:', err.message);
}
