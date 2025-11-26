#!/usr/bin/env node

const fs = require('fs');

try {
    // Read goodstone.json
    let content = fs.readFileSync('goodstone.json', 'utf-8');
    
    // Remove BOM if present
    if (content.charCodeAt(0) === 0xFEFF) {
        content = content.slice(1);
    }
    
    // Parse JSON
    const goodstones = JSON.parse(content);
    
    // Add empty id field to all entries
    goodstones.forEach((stone) => {
        if (!stone.hasOwnProperty('id')) {
            stone.id = '';
        }
    });
    
    // Write back with proper formatting
    const output = JSON.stringify(goodstones, null, 4);
    fs.writeFileSync('goodstone.json', output, 'utf-8');
    
    console.log(`Successfully added empty 'id' field to all ${goodstones.length} entries`);
    
    // Show first 3 entries
    console.log('\nFirst 3 entries (with id field):');
    for (let i = 0; i < 3 && i < goodstones.length; i++) {
        console.log(`${i+1}. ${goodstones[i].english_name}: id="${goodstones[i].id}"`);
    }
    
} catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
}
