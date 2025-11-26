const fs = require('fs');

// Levenshtein distance function (วัดความแตกต่างของสตริง)
function levenshteinDistance(str1, str2) {
    const track = Array(str2.length + 1).fill(null).map(() =>
        Array(str1.length + 1).fill(null));
    
    for (let i = 0; i <= str1.length; i += 1) {
        track[0][i] = i;
    }
    for (let j = 0; j <= str2.length; j += 1) {
        track[j][0] = j;
    }
    
    for (let j = 1; j <= str2.length; j += 1) {
        for (let i = 1; i <= str1.length; i += 1) {
            const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
            track[j][i] = Math.min(
                track[j][i - 1] + 1,
                track[j - 1][i] + 1,
                track[j - 1][i - 1] + indicator
            );
        }
    }
    
    return track[str2.length][str1.length];
}

try {
    // อ่าน 601stones.json
    let content601 = fs.readFileSync('601stones.json', 'utf-8');
    if (content601.charCodeAt(0) === 0xFEFF) {
        content601 = content601.slice(1);
    }
    const stones601 = JSON.parse(content601);

    // สร้าน list ชื่อหินทั้งหมดใน 601stones.json
    const names601 = stones601.map(s => s.english_name);

    // อ่าน goodstone.json
    let contentGood = fs.readFileSync('goodstone.json', 'utf-8');
    if (contentGood.charCodeAt(0) === 0xFEFF) {
        contentGood = contentGood.slice(1);
    }
    const goodstones = JSON.parse(contentGood);

    // หา 14 รายการที่ id ยังว่าง
    const unmatchedStones = goodstones.filter(stone => stone.id === '');

    console.log(`\nFound ${unmatchedStones.length} unmatched stones. Finding closest matches...\n`);

    const suggestions = [];
    unmatchedStones.forEach(stone => {
        const goodName = stone.english_name;
        
        // หาระยะห่างจากทุกชื่อใน 601stones.json
        const distances = names601.map((name601, idx) => ({
            name: name601,
            id: stones601[idx].id,
            distance: levenshteinDistance(goodName.toLowerCase(), name601.toLowerCase())
        }));

        // เรียงลำดับและเอา 3 อันที่ใกล้ที่สุด
        distances.sort((a, b) => a.distance - b.distance);
        const top3 = distances.slice(0, 3);

        suggestions.push({
            goodName,
            matches: top3
        });
    });

    // แสดงผลแนะนำ
    suggestions.forEach(sugg => {
        console.log(`${sugg.goodName}:`);
        sugg.matches.forEach((match, idx) => {
            console.log(`  ${idx + 1}. "${match.name}" (id: ${match.id}, distance: ${match.distance})`);
        });
        console.log();
    });

} catch (err) {
    console.error('Error:', err.message);
}
