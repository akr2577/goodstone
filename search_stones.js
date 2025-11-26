const fs = require('fs');

try {
    let content = fs.readFileSync('601stones.json', 'utf-8');
    if (content.charCodeAt(0) === 0xFEFF) {
        content = content.slice(1);
    }
    const stones601 = JSON.parse(content);

    // ค้นหา entries ที่เกี่ยวข้องกับ 14 รายการที่ยังไม่มี id
    const searchTerms = [
        'Howlite', 'Agate', 'Angelite', 'Black Onyx', 'Black Rutilated',
        'Green Aventurine', 'Pearl', 'Pink Sapphire', 'Ruby', 'Topaz', 'Tourmaline', 'Sapphire'
    ];

    console.log('Searching for relevant entries in 601stones.json:\n');

    searchTerms.forEach(term => {
        const matches = stones601.filter(s => 
            s.english_name.toLowerCase().includes(term.toLowerCase())
        );
        
        if (matches.length > 0) {
            console.log(`\n${term}:`);
            matches.forEach(m => {
                console.log(`  id: ${m.id} - ${m.english_name}`);
            });
        }
    });

} catch (err) {
    console.error('Error:', err.message);
}
