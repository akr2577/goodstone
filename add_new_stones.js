const fs = require('fs');

try {
    // อ่าน 601stones.json
    let content = fs.readFileSync('601stones.json', 'utf-8');
    if (content.charCodeAt(0) === 0xFEFF) {
        content = content.slice(1);
    }
    const stones601 = JSON.parse(content);

    // ค้นหา id สูงสุด
    const maxId = Math.max(...stones601.map(s => s.id));
    console.log(`Current max ID in 601stones.json: ${maxId}`);
    console.log(`\nNew entries will start from ID: ${maxId + 1}`);

    // ข้อมูลสำหรับ 5 รายการใหม่
    const newStones = [
        {
            "english_name": "Sapphire",
            "thai_name": "แซฟไฟร์",
            "other_name": "ไพลิน Blue Sapphire นิลกาฬ บุษราคัม Yellow Sapphire",
            "description": "อัญมณีแห่งความภักดีและปัญญา เป็นหินแห่งสติปัญญา มีสีน้ำเงิน เหลือง และสีต่างๆ ช่วยเพิ่มความสามารถในการตัดสินใจ ลดความสับสน",
            "shistory": "ใช้เป็นเครื่องประดับและสัญลักษณ์อำนาจในสมัยกลาง รอมันและโบราณ",
            "scareful": "หลีกเลี่ยงการทำความสะอาดด้วยคลื่นเสียงสูง",
            "sborn": "พบในหินแกรนิต หินเมตามอร์ฟิก ประเทศไทย เคมพูชา",
            "snowmake": "ไทย กัมพูชา บัลแกเรีย รัสเซีย",
            "sobserv": "ของแท้มีสีเข้มและใส ปลอมมักสีสม่ำเสมอ",
            "shardness": 9,
            "spower": 3,
            "colors": "4,57,2,9,6",
            "days": "2,7,6,4,5",
            "months": "1,2,3,4,9,10",
            "tzodiacs": "7,8,1,2,6",
            "ezodiacs": "4,2,6,9,10,8",
            "chakra": "6",
            "element": 5,
            "numerology": "3,6",
            "groups": "1,2,5",
            "usage": "1,3",
            "cleansing": "2",
            "rarity": 2,
            "price_range": 4
        },
        {
            "english_name": "Pink Sapphire",
            "thai_name": "พิงค์ แซฟไฟร์",
            "other_name": "แซฟไฟร์สีชมพู พลอยสีชมพู",
            "description": "อัญมณีแห่งความรักและความเมตตา มีสีชมพูอ่อนถึงเข้ม ช่วยเยียวยาหัวใจและดึงดูดความรัก",
            "shistory": "ใช้เป็นเครื่องประดับหลวงในสมัยกลาง",
            "scareful": "หลีกเลี่ยงการทำความสะอาดด้วยคลื่นเสียง",
            "sborn": "พบในหินแกรนิตมเตามอร์ฟิก ประเทศไทย",
            "snowmake": "ไทย บัลแกเรีย รัสเซีย",
            "sobserv": "ของแท้มีสีชมพูและใส ปลอมมักสีจางหรือเข้มเกิน",
            "shardness": 9,
            "spower": 2,
            "colors": "7",
            "days": "2,7,6,4",
            "months": "1,2,3,4",
            "tzodiacs": "7,8,1,2",
            "ezodiacs": "4,2,6,9",
            "chakra": "4",
            "element": 3,
            "numerology": "2,6",
            "groups": "1,2",
            "usage": "1,4",
            "cleansing": "2",
            "rarity": 2,
            "price_range": 4
        },
        {
            "english_name": "Black Onyx",
            "thai_name": "แบล็คโอนิกซ์",
            "other_name": "นิลดำ โอนิกซ์สีดำ",
            "description": "หินแห่งการปกป้องและอำนาจ มีสีดำและเงา ช่วยปัดเป่าพลังงานลบ ป้องกันคุณไสย",
            "shistory": "ใช้เป็นเครื่องป้องกัน โทเทมในอีจิปต์และบาบิโลน",
            "scareful": "ไม่ควรแช่น้ำนาน อาจเสื่อมสภาพ",
            "sborn": "พบในหินอัคนีและตะกอน ประเทศอินเดีย บราซิล",
            "snowmake": "อินเดีย บราซิล แอฟริกา",
            "sobserv": "ของแท้มีสีดำล้วนและเงา ปลอมอาจมีรอยบรรทัด",
            "shardness": 7,
            "spower": 2,
            "colors": "10",
            "days": "8,3,5,7,6",
            "months": "7,8,9,10,11,12",
            "tzodiacs": "5,6,7,9,10",
            "ezodiacs": "5,4,10,8,12,7",
            "chakra": "1",
            "element": 5,
            "numerology": "8",
            "groups": "4,5,6",
            "usage": "1,2",
            "cleansing": "3",
            "rarity": 1,
            "price_range": 1
        },
        {
            "english_name": "Angelite",
            "thai_name": "แองเจไลต์",
            "other_name": "หินทูตสวรรค์ แองจีไลต์",
            "description": "หินแห่งการสื่อสารกับพลังงานเบื้องสูง นำพาความสงบและเชื่อมต่อกับเทวดา",
            "shistory": "ใช้ในการสื่อสารจิตวิญญาณ",
            "scareful": "ไม่ควรแช่น้ำนาน อาจรองรับน้ำและเสื่อมสภาพ",
            "sborn": "พบในหินตะกอน ประเทศเปรู",
            "snowmake": "เปรู สเปน เยอรมนี",
            "sobserv": "ของแท้มีสีน้ำเงินอ่อน ปลอมอาจใสเกิน",
            "shardness": 3,
            "spower": 2,
            "colors": "3,9",
            "days": "6,4,5,7",
            "months": "3,4,9,10",
            "tzodiacs": "1,2,7,6",
            "ezodiacs": "6,9,10,8",
            "chakra": "5,6",
            "element": 1,
            "numerology": "3",
            "groups": "2,5",
            "usage": "1,3",
            "cleansing": "2",
            "rarity": 2,
            "price_range": 2
        },
        {
            "english_name": "Pearl",
            "thai_name": "ไข่มุก",
            "other_name": "มุกดา มุกน้ำจืด มุกดำ",
            "description": "อัญมณีแห่งความบริสุทธิ์และความร่ำรวย สัญลักษณ์ของความอ่อนโยน เกิดจากตัวหอยนางแววและหอยอื่นๆ",
            "shistory": "ใช้เป็นเครื่องประดับหลวงมาหลายศตวรรษ",
            "scareful": "ต้องเก็บในที่ชื้น อาจแห้งและแตกเสียหาย",
            "sborn": "เกิดจากหอยมุก ทะเล น้ำจืด",
            "snowmake": "ญี่ปุ่น ประเทศไทย ออสเตรเลีย จีน",
            "sobserv": "ของแท้มีมังกรและขุ่มน้อย ปลอมอาจสีสม่ำเสมอ",
            "shardness": 2,
            "spower": 2,
            "colors": "9,7,10,15,19",
            "days": "2,7,6,4",
            "months": "1,2,3,4",
            "tzodiacs": "7,8,1,2",
            "ezodiacs": "4,2,6,9",
            "chakra": "4,6",
            "element": 3,
            "numerology": "7",
            "groups": "1,2",
            "usage": "1,4",
            "cleansing": "2",
            "rarity": 1,
            "price_range": 2
        }
    ];

    // เพิ่ม id
    let nextId = maxId + 1;
    const newEntries = newStones.map(stone => {
        return {
            "id": nextId++,
            ...stone
        };
    });

    // เพิ่มเข้า array
    stones601.push(...newEntries);

    // บันทึก
    const output = JSON.stringify(stones601, null, 4);
    fs.writeFileSync('601stones.json', output, 'utf-8');

    console.log(`\n✓ Successfully added ${newEntries.length} new stone entries!`);
    console.log(`\nNew entries:`);
    newEntries.forEach(stone => {
        console.log(`  ID ${stone.id}: ${stone.english_name}`);
    });

} catch (err) {
    console.error('Error:', err.message);
}
