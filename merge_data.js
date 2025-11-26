const fs = require('fs');

try {
    // อ่านไฟล์ทั้งสอง
    let goodContent = fs.readFileSync('goodstone.json', 'utf-8');
    if (goodContent.charCodeAt(0) === 0xFEFF) {
        goodContent = goodContent.slice(1);
    }
    const goodstones = JSON.parse(goodContent);

    let s601Content = fs.readFileSync('601stones.json', 'utf-8');
    if (s601Content.charCodeAt(0) === 0xFEFF) {
        s601Content = s601Content.slice(1);
    }
    let stones601 = JSON.parse(s601Content);

    console.log('=== Merging goodstone.json data into 601stones.json ===\n');

    // สร้าง map ของ 601stones.json โดย ID
    const s601Map = {};
    stones601.forEach(stone => {
        s601Map[stone.id] = stone;
    });

    // ตรวจสอบและอัปเดต
    const updates = [];
    const mismatches = [];

    goodstones.forEach(goodStone => {
        const id = goodStone.id;
        
        if (s601Map[id]) {
            const s601Stone = s601Map[id];
            
            // ตรวจสอบว่าข้อมูลตรงกันหรือไม่
            const mismatch = {};
            let hasMismatch = false;

            // ตรวจสอบ fields ที่อาจต่างกัน
            ['english_name', 'thai_name', 'other_name', 'description', 'groups', 'colors', 'days', 'months', 'tzodiacs', 'ezodiacs'].forEach(field => {
                if (goodStone[field] && s601Stone[field]) {
                    if (String(goodStone[field]) !== String(s601Stone[field])) {
                        mismatch[field] = {
                            goodstone: goodStone[field],
                            s601: s601Stone[field]
                        };
                        hasMismatch = true;
                    }
                }
            });

            if (hasMismatch) {
                mismatches.push({
                    id: id,
                    name: goodStone.english_name,
                    differences: mismatch
                });
            }

            // อัปเดตข้อมูลจาก goodstone.json
            s601Stone.english_name = goodStone.english_name;
            s601Stone.thai_name = goodStone.thai_name;
            s601Stone.other_name = goodStone.other_name;
            s601Stone.description = goodStone.description;
            s601Stone.groups = goodStone.groups;
            s601Stone.colors = goodStone.colors;
            s601Stone.days = goodStone.days;
            s601Stone.months = goodStone.months;
            s601Stone.tzodiacs = goodStone.tzodiacs;
            s601Stone.ezodiacs = goodStone.ezodiacs;

            updates.push({
                id: id,
                name: goodStone.english_name
            });
        }
    });

    // บันทึก 601stones.json
    const output = JSON.stringify(stones601, null, 4);
    fs.writeFileSync('601stones.json', output, 'utf-8');

    console.log(`✓ Updated ${updates.length} entries in 601stones.json`);
    
    if (mismatches.length > 0) {
        console.log(`\n⚠ Found ${mismatches.length} data mismatches:`);
        mismatches.forEach(mismatch => {
            console.log(`\n  ID ${mismatch.id}: ${mismatch.name}`);
            Object.keys(mismatch.differences).forEach(field => {
                console.log(`    ${field}:`);
                console.log(`      goodstone: ${mismatch.differences[field].goodstone}`);
                console.log(`      601stones: ${mismatch.differences[field].s601}`);
            });
        });
        console.log('\n  → All have been corrected to match goodstone.json');
    } else {
        console.log('\n✓ All data matches perfectly between goodstone.json and 601stones.json');
    }

    console.log(`\n✓ File saved successfully!`);

} catch (err) {
    console.error('Error:', err.message);
}
