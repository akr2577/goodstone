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

    // สร้าง map ของ 601stones.json
    const stonesMap = {};
    stones601.forEach(stone => {
        stonesMap[stone.id] = stone;
    });

    console.log('=== Detailed Coverage Analysis ===\n');

    // ตรวจสอบแต่ละ entry ใน goodstone.json
    const issues = [];
    const allGood = [];

    goodstones.forEach((goodStone, index) => {
        const id = goodStone.id;
        const name = goodStone.english_name;

        if (stonesMap[id]) {
            const stone601 = stonesMap[id];
            
            // ตรวจสอบว่าข้อมูลสำคัญตรงกันหรือไม่
            const issues_this = [];
            
            // ตรวจสอบ fields หลัก
            const criticalFields = ['english_name', 'thai_name', 'description'];
            criticalFields.forEach(field => {
                if (!goodStone[field]) {
                    issues_this.push(`missing ${field}`);
                }
                if (!stone601[field]) {
                    issues_this.push(`601stones missing ${field}`);
                }
            });

            if (issues_this.length === 0) {
                allGood.push({
                    id: id,
                    goodName: name,
                    s601Name: stone601.english_name,
                    match: name === stone601.english_name ? 'EXACT' : 'VARIANT'
                });
            } else {
                issues.push({
                    id: id,
                    goodName: name,
                    s601Name: stone601.english_name,
                    issues: issues_this
                });
            }
        } else {
            issues.push({
                id: id,
                goodName: name,
                s601Name: 'NOT FOUND',
                issues: ['ID does not exist in 601stones.json']
            });
        }
    });

    console.log(`Total goodstone entries: ${goodstones.length}`);
    console.log(`Entries with complete data: ${allGood.length}`);
    console.log(`Entries with issues: ${issues.length}`);

    if (issues.length > 0) {
        console.log('\n⚠ ISSUES FOUND:\n');
        issues.forEach(issue => {
            console.log(`ID ${issue.id}: ${issue.goodName}`);
            console.log(`  → 601stones: ${issue.s601Name}`);
            console.log(`  Issues: ${issue.issues.join(', ')}`);
            console.log();
        });
    } else {
        console.log('\n✓ All entries are complete!');
    }

    // ตรวจสอบ data fields ใน 601stones.json ที่ไม่มีใน goodstone.json
    console.log('\n=== Data Field Coverage ===\n');
    
    const goodFields = new Set();
    goodstones.forEach(stone => {
        Object.keys(stone).forEach(field => goodFields.add(field));
    });

    const s601Fields = new Set();
    stones601.forEach(stone => {
        Object.keys(stone).forEach(field => s601Fields.add(field));
    });

    console.log('Fields in goodstone.json:', Array.from(goodFields).sort().join(', '));
    console.log('\nFields in 601stones.json:', Array.from(s601Fields).sort().join(', '));

    const missingInGood = Array.from(s601Fields).filter(f => !goodFields.has(f));
    const extraInGood = Array.from(goodFields).filter(f => !s601Fields.has(f));

    console.log('\nFields in 601stones but not in goodstone:');
    console.log(missingInGood.join(', ') || 'None');

    console.log('\nFields in goodstone but not in 601stones:');
    console.log(extraInGood.join(', ') || 'None');

} catch (err) {
    console.error('Error:', err.message);
}
