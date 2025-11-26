#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function main() {
    try {
        // Read goodstone.json and remove BOM if present
        let content = fs.readFileSync('goodstone.json', 'utf-8');
        if (content.charCodeAt(0) === 0xFEFF) {
            content = content.slice(1);
        }
        const goodstones = JSON.parse(content);
        
        // Read 601stones.json
        const allStones = JSON.parse(fs.readFileSync('601stones.json', 'utf-8'));
        
        let matchedCount = 0;
        const unmatchedStones = [];
        
        console.log('='.repeat(50));
        console.log('ANALYZING GOODSTONE ENTRIES');
        console.log('='.repeat(50));
        console.log();
        
        // Add numeric IDs based on index
        goodstones.forEach((goodstone, idx) => {
            const stoneIndex = idx + 1;
            const stoneName = goodstone.english_name || '';
            
            // Check if this stone exists in 601stones.json with comma-separated IDs
            let found = false;
            for (const stone of allStones) {
                if (stone.english_name === stoneName) {
                    // Check if colors field has comma-separated IDs (already updated)
                    const colors = stone.colors || '';
                    if (colors.includes(',')) {
                        goodstone.id = stoneIndex;
                        found = true;
                        matchedCount++;
                        break;
                    }
                }
            }
            
            if (!found) {
                goodstone.id = '';
                unmatchedStones.push(stoneName);
            }
        });
        
        // Save to goodstone.json with proper UTF-8 encoding
        fs.writeFileSync('goodstone.json', JSON.stringify(goodstones, null, 4), 'utf-8');
        
        console.log(`Total entries: ${goodstones.length}`);
        console.log(`Matched (with numeric ID): ${matchedCount}`);
        console.log(`Unmatched (empty ID): ${unmatchedStones.length}`);
        console.log();
        
        if (unmatchedStones.length > 0) {
            console.log('='.repeat(50));
            console.log('UNMATCHED STONES (without ID)');
            console.log('='.repeat(50));
            unmatchedStones.forEach(stone => {
                console.log(`  - ${stone}`);
            });
        }
        
        console.log();
        console.log('Successfully updated goodstone.json with numeric IDs');
        console.log();
        console.log('ID Mapping Examples:');
        for (let i = 0; i < Math.min(5, goodstones.length); i++) {
            const stone = goodstones[i];
            console.log(`  ${i + 1}. ${stone.english_name}: id=${stone.id}`);
        }
        
    } catch (err) {
        console.error('Error:', err.message);
        process.exit(1);
    }
}

main();
