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

    // เทียบชื่อและใส่ id
    let matched = 0;
    let unmatched = 0;
    const unmatchedList = [];

    goodstones.forEach((stone, index) => {
        const name = stone.english_name;
        if (nameToId[name]) {
            stone.id = nameToId[name];
            matched++;
        } else {
            stone.id = '';
            unmatched++;
            unmatchedList.push(name);
        }
    });

    // บันทึกไฟล์
    const output = JSON.stringify(goodstones, null, 4);
    fs.writeFileSync('goodstone.json', output, 'utf-8');

    console.log(`✓ Successfully matched IDs!`);
    console.log(`  Matched: ${matched} entries`);
    console.log(`  Unmatched (empty id): ${unmatched} entries`);
    console.log(`\nUnmatched stones:`);
    unmatchedList.forEach(name => console.log(`  - ${name}`));

} catch (err) {
    console.error('Error:', err.message);
}
