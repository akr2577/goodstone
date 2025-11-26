const fs = require('fs');

try {
    // อ่าน 601stones.json
    let content601 = fs.readFileSync('601stones.json', 'utf-8');
    if (content601.charCodeAt(0) === 0xFEFF) {
        content601 = content601.slice(1);
    }
    const stones601 = JSON.parse(content601);

    // สร้าง mapping: english_name → id
    const nameToId = {};
    stones601.forEach(stone => {
        if (stone.english_name && stone.id) {
            nameToId[stone.english_name] = stone.id;
        }
    });

    // อ่าน goodstone.json
    let contentGood = fs.readFileSync('goodstone.json', 'utf-8');
    if (contentGood.charCodeAt(0) === 0xFEFF) {
        contentGood = contentGood.slice(1);
    }
    const goodstones = JSON.parse(contentGood);

    // Mapping สำหรับรายการที่ต้องใช้ variant names
    const manualMapping = {
        'Agate': 'Blue Lace Agate',           // ID 23
        'Angelite': 'Angelite',               // ID 605 (ใหม่)
        'Black Onyx': 'Black Onyx',           // ID 604 (ใหม่)
        'Black Rutilated Quartz': 'Rutile Quartz',  // ID 121
        'Green Aventurine': 'Green Aventurine (Raw)',  // ID 448
        'Howlite': 'White Howlite',           // ID 165
        'Pearl': 'Pearl',                     // ID 606 (ใหม่)
        'Pink Sapphire': 'Pink Sapphire',    // ID 603 (ใหม่)
        'Ruby Zoisite': 'Zoisite (Ruby)',    // ID 38
        'Rutilated Quartz': 'Rutile Quartz', // ID 121
        'Sapphire': 'Sapphire',               // ID 602 (ใหม่)
        'Tiger Eye': "Tiger's Eye",           // ID 3
        'Topaz': 'White Topaz',               // ID 65
        'Tourmaline': 'Black Tourmaline'      // ID 6
    };

    // อัปเดต goodstone.json
    let matched = 0;
    let unmatched = 0;
    const unmatchedList = [];

    goodstones.forEach((stone, index) => {
        const name = stone.english_name;
        
        // ตรวจสอบ manual mapping ก่อน
        let targetName = manualMapping[name];
        
        if (targetName && nameToId[targetName]) {
            stone.id = nameToId[targetName];
            matched++;
            console.log(`${name} → ${targetName} (ID: ${stone.id})`);
        } else {
            unmatched++;
            unmatchedList.push(name);
        }
    });

    // บันทึกไฟล์
    const output = JSON.stringify(goodstones, null, 4);
    fs.writeFileSync('goodstone.json', output, 'utf-8');

    console.log(`\n✓ Successfully updated IDs!`);
    console.log(`  Matched: ${matched} entries`);
    console.log(`  Unmatched: ${unmatched} entries`);
    
    if (unmatchedList.length > 0) {
        console.log(`\nUnmatched stones:`);
        unmatchedList.forEach(name => console.log(`  - ${name}`));
    }

} catch (err) {
    console.error('Error:', err.message);
}
