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
    const stones601 = JSON.parse(s601Content);

    // สร้าง set ของ IDs ใน 601stones.json
    const ids601 = new Set(stones601.map(x => x.id));

    // หา IDs ที่ใน goodstone.json แต่ไม่มีใน 601stones.json
    const missing = [];
    goodstones.forEach(stone => {
        if (!ids601.has(stone.id)) {
            missing.push({
                name: stone.english_name,
                id: stone.id
            });
        }
    });

    console.log('=== Data Completeness Check ===\n');
    console.log('Total entries in goodstone.json:', goodstones.length);
    console.log('Total entries in 601stones.json:', stones601.length);
    console.log('\nMissing IDs in 601stones.json:');
    
    if (missing.length === 0) {
        console.log('✓ ไม่มี - ครบถ้วนแล้ว!!');
        console.log('\n✓✓✓ ข้อมูลใน goodstone.json ปรากฎครบถ้วนบน 601stones.json ✓✓✓');
    } else {
        console.log('✗ ยังไม่ครบถ้วน:');
        missing.forEach(m => {
            console.log(`  - ${m.name} (ID: ${m.id})`);
        });
    }

    console.log('\n=== Summary ===');
    console.log(`Coverage: ${(goodstones.length - missing.length)}/${goodstones.length} (${Math.round((goodstones.length - missing.length) / goodstones.length * 100)}%)`);

} catch (err) {
    console.error('Error:', err.message);
}
