#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import sys

def main():
    # Read goodstone.json
    with open('goodstone.json', 'r', encoding='utf-8') as f:
        goodstones = json.load(f)
    
    # Read 601stones.json
    with open('601stones.json', 'r', encoding='utf-8') as f:
        all_stones = json.load(f)
    
    # Create a mapping of stone names to whether they exist in 601stones.json
    matched_count = 0
    unmatched_stones = []
    
    print("=" * 50)
    print("ANALYZING GOODSTONE ENTRIES")
    print("=" * 50)
    print()
    
    # Add numeric IDs based on index
    for idx, goodstone in enumerate(goodstones, start=1):
        stone_name = goodstone.get('english_name', '')
        
        # Check if this stone exists in 601stones.json (with comma-separated IDs)
        found = False
        for stone in all_stones:
            if stone.get('english_name') == stone_name:
                # Check if colors field has comma-separated IDs (already updated)
                colors = stone.get('colors', '')
                if ',' in colors:
                    goodstone['id'] = idx
                    found = True
                    matched_count += 1
                    break
        
        if not found:
            goodstone['id'] = ''
            unmatched_stones.append(stone_name)
    
    # Save to goodstone.json with proper UTF-8 encoding
    with open('goodstone.json', 'w', encoding='utf-8') as f:
        json.dump(goodstones, f, ensure_ascii=False, indent=4)
    
    print(f"Total entries: {len(goodstones)}")
    print(f"Matched (with numeric ID): {matched_count}")
    print(f"Unmatched (empty ID): {len(unmatched_stones)}")
    print()
    
    if unmatched_stones:
        print("=" * 50)
        print("UNMATCHED STONES (without ID)")
        print("=" * 50)
        for stone in unmatched_stones:
            print(f"  - {stone}")
    
    print()
    print("Successfully updated goodstone.json with numeric IDs")
    print()
    print("ID Mapping Examples:")
    for i in range(min(5, len(goodstones))):
        stone = goodstones[i]
        print(f"  {i+1}. {stone['english_name']}: id={stone['id']}")

if __name__ == '__main__':
    main()
