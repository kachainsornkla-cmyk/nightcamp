// Generated from game_db (Life.json, life_fish.js, CAS.json, Cook.json, LifeQuests.json, map scripts)
window.NC_FISH_DATA = {
  "meta": {
    "version": "1.0",
    "source": "game_db/data/Life.json + life_fish.js + CAS.json + Cook.json + LifeQuests.json + map scripts",
    "totalFish": 27,
    "totalEntries": 30,
    "totalSpots": 29,
    "totalWaters": 7,
    "maxLv": 30,
    "mentor": {
      "name": "ตานาก",
      "mapId": "homefarm",
      "mapName": "ฟาร์มหิ่งห้อย",
      "role": "ครูตกปลา · อัปเกรดคันเบ็ด · รับซื้อปลา · สมุดปลา"
    },
    "how": "ยืนริมน้ำ กด B หรือคลิกที่น้ำ กดค้างแล้วปล่อยเพื่อเหวี่ยง พอทุ่นจม \"!\" กดทันที แล้วกดค้าง/ปล่อยให้เข็มอยู่ในช่องเขียวจนได้ปลา"
  },
  "waterTypes": [
    {
      "id": "pond",
      "name": "บ่อและบึงทั่วไป",
      "color": "#5dade2",
      "spotCount": 22,
      "fishCount": 14,
      "rodMinTier": 1,
      "totalWeight": 56.87
    },
    {
      "id": "marsh",
      "name": "บึงกบลำธารใส",
      "color": "#58d68d",
      "spotCount": 1,
      "fishCount": 13,
      "rodMinTier": 1,
      "totalWeight": 56.35
    },
    {
      "id": "woods",
      "name": "บึงในป่าเห็ดเรืองแสง",
      "color": "#a569bd",
      "spotCount": 1,
      "fishCount": 6,
      "rodMinTier": 1,
      "totalWeight": 13.35
    },
    {
      "id": "grave",
      "name": "บ่อเนินสุสาน",
      "color": "#85929e",
      "spotCount": 1,
      "fishCount": 6,
      "rodMinTier": 1,
      "totalWeight": 15.35
    },
    {
      "id": "poison",
      "name": "หนองพิษป่าชายเลน",
      "color": "#82e0aa",
      "spotCount": 1,
      "fishCount": 7,
      "rodMinTier": 1,
      "totalWeight": 20.35
    },
    {
      "id": "lake",
      "name": "ทะเลสาบหมอกเงา",
      "color": "#85c1e9",
      "spotCount": 1,
      "fishCount": 16,
      "rodMinTier": 1,
      "totalWeight": 61.85
    },
    {
      "id": "lava",
      "name": "บ่อลาวาภูเขาไฟ",
      "color": "#ff7043",
      "spotCount": 2,
      "fishCount": 4,
      "rodMinTier": 3,
      "totalWeight": 13.7
    }
  ],
  "spots": [
    {
      "id": "homefarm",
      "mapId": "homefarm",
      "name": "ฟาร์มหิ่งห้อย",
      "lvText": "ปลอดภัย · ฟาร์มของเรา",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": true,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "isle",
      "mapId": "isle",
      "name": "เกาะกลางทะเลสาบ",
      "lvText": "Lv 84–92",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 6,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "pens",
      "mapId": "pens",
      "name": "คอกสัตว์ร้าง",
      "lvText": "Lv 10–18",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "salt",
      "mapId": "salt",
      "name": "ด่านสะพานเกลือ",
      "lvText": "Lv 36–48",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 2,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "marsh2",
      "mapId": "marsh2",
      "name": "ต้นลำธาร",
      "lvText": "Lv 20–28",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 3,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "road",
      "mapId": "road",
      "name": "ถนนผู้อพยพ",
      "lvText": "Lv 32–42",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "prime2",
      "mapId": "prime2",
      "name": "ทะเลสาบไข่มังกร",
      "lvText": "Lv 88–98 · บอส Lv 98",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 2,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "wind",
      "mapId": "wind",
      "name": "ทุ่งลมหวีดหน้าผา",
      "lvText": "Lv 42–52",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "meadow",
      "mapId": "meadow",
      "name": "ทุ่งหญ้าแสงจันทร์",
      "lvText": "Lv 8–18",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 3,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "marsh3",
      "mapId": "marsh3",
      "name": "น้ำตกหิ่งห้อย",
      "lvText": "Lv 26–34 · บอส Lv 34",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 2,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "prime",
      "mapId": "prime",
      "name": "ป่าดึกดำบรรพ์",
      "lvText": "Lv 88–99",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 3,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "dark",
      "mapId": "dark",
      "name": "ป่าใต้ที่มืดสนิท",
      "lvText": "Lv 86–96",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 3,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "burnt",
      "mapId": "burnt",
      "name": "ป่าไหม้ถ่านคุ",
      "lvText": "Lv 35–45",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "canyon",
      "mapId": "canyon",
      "name": "ผาหินแดง",
      "lvText": "Lv 60–72",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "peak",
      "mapId": "peak",
      "name": "ยอดเขาหมอกเหนือ",
      "lvText": "Lv 46–58",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "canal",
      "mapId": "canal",
      "name": "ย่านริมคลอง",
      "lvText": "Lv 74–86",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 4,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "cathedral",
      "mapId": "cathedral",
      "name": "ย่านวิหาร",
      "lvText": "Lv 92–99",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "swamp2",
      "mapId": "swamp2",
      "name": "รากต้นแม่พิษ",
      "lvText": "Lv 56–66",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 3,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "farm",
      "mapId": "farm",
      "name": "ไร่ฟักทอง",
      "lvText": "Lv 1–10",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 2,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "farm2",
      "mapId": "farm2",
      "name": "ไร่ร้างหลังเขา",
      "lvText": "Lv 10–18",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "graveyard2",
      "mapId": "graveyard2",
      "name": "สุสานเก่าหลังเนิน",
      "lvText": "Lv 28–38",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "nroad",
      "mapId": "nroad",
      "name": "เส้นทางขึ้นเหนือ",
      "lvText": "Lv 60–72",
      "water": "pond",
      "waterName": "บ่อและบึงทั่วไป",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_goldfish",
        "fs_bluegill",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_moonkoi",
        "fs_meteor",
        "fs_lilyking",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "marsh",
      "mapId": "marsh",
      "name": "บึงกบลำธารใส",
      "lvText": "Lv 12–24",
      "water": "marsh",
      "waterName": "บึงกบลำธารใส",
      "pondCount": 8,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_crab",
        "fs_frogfish",
        "fs_carp",
        "fs_catfish",
        "fs_lilyfish",
        "fs_eel",
        "fs_meteor",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "woods",
      "mapId": "woods",
      "name": "ป่าเห็ดเรืองแสง",
      "lvText": "Lv 25–40 · บอส Lv 50",
      "water": "woods",
      "waterName": "บึงในป่าเห็ดเรืองแสง",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_glowfish",
        "fs_lantern",
        "fs_meteor",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "grave",
      "mapId": "grave",
      "name": "เนินสุสานโบสถ์ร้าง",
      "lvText": "Lv 18–30",
      "water": "grave",
      "waterName": "บ่อเนินสุสาน",
      "pondCount": 1,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_bone",
        "fs_ghost",
        "fs_meteor",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "swamp",
      "mapId": "swamp",
      "name": "หนองพิษป่าชายเลน",
      "lvText": "Lv 50–62",
      "water": "poison",
      "waterName": "หนองพิษป่าชายเลน",
      "pondCount": 6,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_eel",
        "fs_slimefish",
        "fs_puffer",
        "fs_meteor",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "lake",
      "mapId": "lake",
      "name": "ทะเลสาบหมอกเงา",
      "lvText": "Lv 78–90",
      "water": "lake",
      "waterName": "ทะเลสาบหมอกเงา",
      "pondCount": 4,
      "hasGlow": false,
      "safe": false,
      "rodMinTier": 1,
      "lvReq": 1,
      "fishIds": [
        "fs_minnow",
        "fs_shrimp",
        "fs_perch",
        "fs_bluegill",
        "fs_crab",
        "fs_carp",
        "fs_moonkoi",
        "fs_lantern",
        "fs_trout",
        "fs_pike",
        "fs_meteor",
        "fs_mistray",
        "fs_lakeshadow",
        "fs_boot",
        "fs_weed",
        "fs_chest"
      ]
    },
    {
      "id": "volcano",
      "mapId": "volcano",
      "name": "ภูเขาไฟหลับ",
      "lvText": "Lv 70–82",
      "water": "lava",
      "waterName": "บ่อลาวาภูเขาไฟ",
      "pondCount": 5,
      "hasGlow": true,
      "safe": false,
      "rodMinTier": 3,
      "lvReq": 18,
      "fishIds": [
        "fs_ember",
        "fs_lavafish",
        "fs_magmadragon",
        "fs_chest"
      ]
    },
    {
      "id": "canyon2",
      "mapId": "canyon2",
      "name": "เหมืองลึกผลึกส้ม",
      "lvText": "Lv 62–72",
      "water": "lava",
      "waterName": "บ่อลาวาภูเขาไฟ",
      "pondCount": 2,
      "hasGlow": true,
      "safe": false,
      "rodMinTier": 3,
      "lvReq": 18,
      "fishIds": [
        "fs_ember",
        "fs_lavafish",
        "fs_magmadragon",
        "fs_chest"
      ]
    }
  ],
  "fish": [
    {
      "id": "fs_minnow",
      "name": "ปลาซิวเงิน",
      "en": "Silver Minnow",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 4,
      "lv": 1,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 10,
      "sizeMin": 5,
      "sizeMax": 9,
      "fight": 1,
      "xp": 6,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "pond",
        "marsh",
        "lake"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "บึงกบลำธารใส",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.7
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 16.2
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 10,
          "basePct": 17.6
        }
      ],
      "desc": "ปลาตัวจิ๋วสีเงิน ว่ายกันเป็นฝูงใต้ใบบัว",
      "uses": [
        "ทำอาหาร: ปลาเสียบไม้ย่าง ×2 (ดาเมจที่รับ −6%)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/9cdeecb4b2fb.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_shrimp",
      "name": "กุ้งฝอยใส",
      "en": "Glass Shrimp",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 6,
      "lv": 1,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 6,
      "sizeMin": 3,
      "sizeMax": 6,
      "fight": 0.8,
      "xp": 5,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "marsh",
        "pond",
        "lake"
      ],
      "waterNames": [
        "บึงกบลำธารใส",
        "บ่อและบึงทั่วไป",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 9.7
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 6,
          "basePct": 10.6
        }
      ],
      "desc": "กุ้งตัวใสจิ๋ว ทอดกรอบอร่อย",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/45ea5808535a.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_perch",
      "name": "ปลาเพิร์ชลายทาง",
      "en": "Striped Perch",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 8,
      "lv": 1,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 8,
      "sizeMin": 12,
      "sizeMax": 24,
      "fight": 1.5,
      "xp": 9,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "pond",
        "lake",
        "marsh"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "ทะเลสาบหมอกเงา",
        "บึงกบลำธารใส"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.2
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 12.9
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 8,
          "basePct": 14.1
        }
      ],
      "desc": "ปลาลายทางครีบส้ม กินเหยื่อไม่เลือก",
      "uses": [
        "ทำอาหาร: ปลาเสียบไม้ย่าง ×1 (ดาเมจที่รับ −6%)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/c291d502f9da.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_goldfish",
      "name": "ปลาทองหางพวง",
      "en": "Fantail Goldfish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 12,
      "lv": 2,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 5,
      "sizeMin": 8,
      "sizeMax": 15,
      "fight": 1,
      "xp": 10,
      "when": 2,
      "whenTh": "กลางวัน",
      "waters": [
        "pond"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "กลางวัน · Lv 2+",
          "weight": 5,
          "basePct": 8.8
        }
      ],
      "desc": "ปลาทองแก้มป่อง หางพวงพลิ้วไหว ชอบแดดอุ่น ๆ",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/899d87ae0837.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_bluegill",
      "name": "ปลาแก้มฟ้า",
      "en": "Bluegill",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 10,
      "lv": 3,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 7,
      "sizeMin": 10,
      "sizeMax": 20,
      "fight": 1.5,
      "xp": 10,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "pond",
        "lake"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 11.3
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 7,
          "basePct": 12.3
        }
      ],
      "desc": "ปลาตัวกลมแบน แก้มสีฟ้าสดใส",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/268d35875e0c.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_crab",
      "name": "ปูแม่น้ำ",
      "en": "River Crab",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 16,
      "lv": 3,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 4,
      "sizeMin": 6,
      "sizeMax": 14,
      "fight": 1.5,
      "xp": 12,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "marsh",
        "lake"
      ],
      "waterNames": [
        "บึงกบลำธารใส",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 4,
          "basePct": 7.1
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · Lv 3+",
          "weight": 4,
          "basePct": 6.5
        }
      ],
      "desc": "ปูตัวแดงชูก้ามขู่ หนีบเบ็ดแน่นไม่ยอมปล่อย",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/e7c90440388c.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_frogfish",
      "name": "ปลาหัวกบ",
      "en": "Frogfish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 20,
      "lv": 4,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 5,
      "sizeMin": 15,
      "sizeMax": 30,
      "fight": 2,
      "xp": 16,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "marsh"
      ],
      "waterNames": [
        "บึงกบลำธารใส"
      ],
      "spots": [
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 4+",
          "weight": 5,
          "basePct": 8.9
        }
      ],
      "desc": "ปลาหน้าตาเหมือนกบ ตาโปนยิ้มกว้าง",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/6cb007ea514d.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_carp",
      "name": "ปลาคาร์ปทอง",
      "en": "Golden Carp",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 18,
      "lv": 5,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 6,
      "sizeMin": 25,
      "sizeMax": 60,
      "fight": 2.5,
      "xp": 16,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "pond",
        "marsh",
        "lake"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "บึงกบลำธารใส",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 9.7
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · Lv 5+",
          "weight": 6,
          "basePct": 10.6
        }
      ],
      "desc": "ปลาคาร์ปอ้วนเกล็ดทองวาว มีหนวดเล็ก ๆ",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/bc48b088adb1.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_catfish",
      "name": "ปลาดุกหนวดยาว",
      "en": "Long-whisker Catfish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 22,
      "lv": 6,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 5,
      "sizeMin": 30,
      "sizeMax": 70,
      "fight": 3,
      "xp": 20,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "marsh",
        "pond"
      ],
      "waterNames": [
        "บึงกบลำธารใส",
        "บ่อและบึงทั่วไป"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.9
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 5,
          "basePct": 8.8
        }
      ],
      "desc": "ปลาดุกปากกว้างหนวดยาว ชอบว่ายตอนมืด",
      "uses": [
        "ทำอาหาร: หม้อไฟรวมมิตร ×2 (ATK & MATK +8%)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/0dbd7255ffb7.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_lilyfish",
      "name": "ปลาใบบัว",
      "en": "Lilypad Fish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 26,
      "lv": 8,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 3,
      "sizeMin": 18,
      "sizeMax": 35,
      "fight": 2,
      "xp": 22,
      "when": 2,
      "whenTh": "กลางวัน",
      "waters": [
        "pond",
        "marsh"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "บึงกบลำธารใส"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "กลางวัน · Lv 8+",
          "weight": 3,
          "basePct": 5.3
        }
      ],
      "desc": "ครีบกับหลังเหมือนใบบัว มีดอกบัวตูมบนหัว ซ่อนตัวเก่ง",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/ad9837f22a4f.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_bone",
      "name": "ปลากระดูก",
      "en": "Bone Fish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 30,
      "lv": 8,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 6,
      "sizeMin": 20,
      "sizeMax": 45,
      "fight": 2.5,
      "xp": 24,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "grave"
      ],
      "waterNames": [
        "บ่อเนินสุสาน"
      ],
      "spots": [
        {
          "mapId": "grave",
          "name": "เนินสุสานโบสถ์ร้าง",
          "water": "grave",
          "waterName": "บ่อเนินสุสาน",
          "lvText": "Lv 18–30",
          "safe": false,
          "cond": "ทุกเวลา · Lv 8+",
          "weight": 6,
          "basePct": 39.1
        }
      ],
      "desc": "โครงกระดูกปลาที่ยังว่ายได้ ตาเรืองแสงสีเขียว",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/e784ee6d54a5.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_eel",
      "name": "ปลาไหลลายเขียว",
      "en": "Green Eel",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 28,
      "lv": 9,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 4,
      "sizeMin": 40,
      "sizeMax": 90,
      "fight": 3.5,
      "xp": 26,
      "when": 1,
      "whenTh": "กลางคืน",
      "waters": [
        "marsh",
        "poison"
      ],
      "waterNames": [
        "บึงกบลำธารใส",
        "หนองพิษป่าชายเลน"
      ],
      "spots": [
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "กลางคืน · Lv 9+",
          "weight": 4,
          "basePct": 7.1
        },
        {
          "mapId": "swamp",
          "name": "หนองพิษป่าชายเลน",
          "water": "poison",
          "waterName": "หนองพิษป่าชายเลน",
          "lvText": "Lv 50–62",
          "safe": false,
          "cond": "กลางคืน · Lv 9+",
          "weight": 4,
          "basePct": 19.7
        }
      ],
      "desc": "ปลาไหลตัวยาวลื่น ดิ้นเก่งมาก",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/311c07930707.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_glowfish",
      "name": "ปลาเห็ดเรืองแสง",
      "en": "Glow Shroom Fish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 34,
      "lv": 10,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 6,
      "sizeMin": 18,
      "sizeMax": 40,
      "fight": 2.5,
      "xp": 28,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "woods"
      ],
      "waterNames": [
        "บึงในป่าเห็ดเรืองแสง"
      ],
      "spots": [
        {
          "mapId": "woods",
          "name": "ป่าเห็ดเรืองแสง",
          "water": "woods",
          "waterName": "บึงในป่าเห็ดเรืองแสง",
          "lvText": "Lv 25–40 · บอส Lv 50",
          "safe": false,
          "cond": "ทุกเวลา · Lv 10+",
          "weight": 6,
          "basePct": 44.9
        }
      ],
      "desc": "มีหมวกเห็ดเรืองแสงบนหัว จุดฟ้าเรืองทั้งตัว",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/accfb81ab37d.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_moonkoi",
      "name": "ปลาคาร์ปแสงจันทร์",
      "en": "Moonlight Koi",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 70,
      "lv": 12,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 1.4,
      "sizeMin": 40,
      "sizeMax": 80,
      "fight": 3,
      "xp": 45,
      "when": 1,
      "whenTh": "กลางคืน",
      "waters": [
        "pond",
        "lake"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.3
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "กลางคืน · Lv 12+",
          "weight": 1.4,
          "basePct": 2.5
        }
      ],
      "desc": "ปลาคาร์ปสีขาวลายเงินอมฟ้า เรืองแสงเบา ๆ ใต้แสงจันทร์",
      "uses": [
        "ทำอาหาร: สตูว์จันทร์เพ็ญ ×1 (ดาเมจที่รับ −10% · ฟื้น HP +30%)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/e69d0c80c2af.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_ghost",
      "name": "ปลาผีใส",
      "en": "Ghost Fish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 55,
      "lv": 12,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 4,
      "sizeMin": 25,
      "sizeMax": 50,
      "fight": 3,
      "xp": 38,
      "when": 1,
      "whenTh": "กลางคืน",
      "waters": [
        "grave"
      ],
      "waterNames": [
        "บ่อเนินสุสาน"
      ],
      "spots": [
        {
          "mapId": "grave",
          "name": "เนินสุสานโบสถ์ร้าง",
          "water": "grave",
          "waterName": "บ่อเนินสุสาน",
          "lvText": "Lv 18–30",
          "safe": false,
          "cond": "กลางคืน · Lv 12+",
          "weight": 4,
          "basePct": 26.1
        }
      ],
      "desc": "ปลาใสจนเห็นทะลุ ออกมาว่ายเฉพาะกลางดึก",
      "uses": [
        "อัปเกรด คันเบ็ดเงินจันทร์ ×2 (Lv 16)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/97e9434eea97.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_lantern",
      "name": "ปลาโคมไฟ",
      "en": "Lantern Fish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 60,
      "lv": 14,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 2,
      "sizeMin": 20,
      "sizeMax": 45,
      "fight": 3,
      "xp": 40,
      "when": 1,
      "whenTh": "กลางคืน",
      "waters": [
        "woods",
        "lake"
      ],
      "waterNames": [
        "บึงในป่าเห็ดเรืองแสง",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "woods",
          "name": "ป่าเห็ดเรืองแสง",
          "water": "woods",
          "waterName": "บึงในป่าเห็ดเรืองแสง",
          "lvText": "Lv 25–40 · บอส Lv 50",
          "safe": false,
          "cond": "กลางคืน · Lv 14+",
          "weight": 2,
          "basePct": 15
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "กลางคืน · Lv 14+",
          "weight": 2,
          "basePct": 3.2
        }
      ],
      "desc": "ปลาปากกว้างมีโคมไฟดวงเล็กห้อยหน้าหัว",
      "uses": [
        "อัปเกรด คันเบ็ดดาวตก ×3 (Lv 24)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/b7c57939d320.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_slimefish",
      "name": "ปลาวุ้นพิษ",
      "en": "Poison Slime Fish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 40,
      "lv": 14,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 6,
      "sizeMin": 20,
      "sizeMax": 40,
      "fight": 3,
      "xp": 34,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "poison"
      ],
      "waterNames": [
        "หนองพิษป่าชายเลน"
      ],
      "spots": [
        {
          "mapId": "swamp",
          "name": "หนองพิษป่าชายเลน",
          "water": "poison",
          "waterName": "หนองพิษป่าชายเลน",
          "lvText": "Lv 50–62",
          "safe": false,
          "cond": "ทุกเวลา · Lv 14+",
          "weight": 6,
          "basePct": 29.5
        }
      ],
      "desc": "สไลม์รูปปลาสีเขียวสด มีก้างปลาอยู่ข้างใน",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/18e529a435e1.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_trout",
      "name": "ปลาเทราต์สายรุ้ง",
      "en": "Rainbow Trout",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 45,
      "lv": 15,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 6,
      "sizeMin": 30,
      "sizeMax": 60,
      "fight": 3,
      "xp": 38,
      "when": 2,
      "whenTh": "กลางวัน",
      "waters": [
        "lake"
      ],
      "waterNames": [
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "กลางวัน · Lv 15+",
          "weight": 6,
          "basePct": 9.7
        }
      ],
      "desc": "ปลาเทราต์ตัวเพรียว มีแถบสีรุ้งอมชมพูข้างลำตัว",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/94d539c66974.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_puffer",
      "name": "ปลาปักเป้าพิษ",
      "en": "Toxic Puffer",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 48,
      "lv": 16,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 5,
      "sizeMin": 15,
      "sizeMax": 30,
      "fight": 3.5,
      "xp": 40,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "poison"
      ],
      "waterNames": [
        "หนองพิษป่าชายเลน"
      ],
      "spots": [
        {
          "mapId": "swamp",
          "name": "หนองพิษป่าชายเลน",
          "water": "poison",
          "waterName": "หนองพิษป่าชายเลน",
          "lvText": "Lv 50–62",
          "safe": false,
          "cond": "ทุกเวลา · Lv 16+",
          "weight": 5,
          "basePct": 24.6
        }
      ],
      "desc": "ปลาปักเป้าสีม่วงเขียว พองตัวเป็นลูกหนาม",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/094075e65daa.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_pike",
      "name": "ปลาไพค์เขี้ยวเงิน",
      "en": "Silver-fang Pike",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 65,
      "lv": 18,
      "rodTier": 2,
      "rodName": "คันเบ็ดไม้หลิว",
      "weight": 4,
      "sizeMin": 60,
      "sizeMax": 120,
      "fight": 4,
      "xp": 52,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "lake"
      ],
      "waterNames": [
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 18+",
          "weight": 4,
          "basePct": 6.5
        }
      ],
      "desc": "นักล่าปากยาวฟันคมเต็มปาก ดึงแรงมาก",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/5645fb187ca2.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_meteor",
      "name": "ปลาดาวตก",
      "en": "Meteor Fish",
      "rarity": "rare",
      "rarityTh": "หายาก",
      "isJunk": false,
      "isLegend": false,
      "isRare": true,
      "price": 400,
      "lv": 18,
      "rodTier": 2,
      "rodName": "คันเบ็ดไม้หลิว",
      "weight": 0.25,
      "sizeMin": 40,
      "sizeMax": 80,
      "fight": 4.5,
      "xp": 150,
      "when": 1,
      "whenTh": "กลางคืน",
      "waters": [
        "pond",
        "marsh",
        "woods",
        "grave",
        "poison",
        "lake"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "บึงกบลำธารใส",
        "บึงในป่าเห็ดเรืองแสง",
        "บ่อเนินสุสาน",
        "หนองพิษป่าชายเลน",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "woods",
          "name": "ป่าเห็ดเรืองแสง",
          "water": "woods",
          "waterName": "บึงในป่าเห็ดเรืองแสง",
          "lvText": "Lv 25–40 · บอส Lv 50",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 1.9
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "grave",
          "name": "เนินสุสานโบสถ์ร้าง",
          "water": "grave",
          "waterName": "บ่อเนินสุสาน",
          "lvText": "Lv 18–30",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 1.6
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "swamp",
          "name": "หนองพิษป่าชายเลน",
          "water": "poison",
          "waterName": "หนองพิษป่าชายเลน",
          "lvText": "Lv 50–62",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 1.2
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 18+",
          "weight": 0.25,
          "basePct": 0.4
        }
      ],
      "desc": "ปลาสีครามมีดาวทองระยิบทั้งตัว หางเหมือนดาวหาง หายากมาก",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/2f0ba0c20836.webp",
      "motif": {
        "color": "#ffd54f"
      }
    },
    {
      "id": "fs_mistray",
      "name": "ปลากระเบนหมอก",
      "en": "Mist Ray",
      "rarity": "rare",
      "rarityTh": "หายาก",
      "isJunk": false,
      "isLegend": false,
      "isRare": true,
      "price": 90,
      "lv": 20,
      "rodTier": 2,
      "rodName": "คันเบ็ดไม้หลิว",
      "weight": 2,
      "sizeMin": 60,
      "sizeMax": 140,
      "fight": 4.5,
      "xp": 70,
      "when": 1,
      "whenTh": "กลางคืน",
      "waters": [
        "lake"
      ],
      "waterNames": [
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 2 · Lv 20+",
          "weight": 2,
          "basePct": 3.2
        }
      ],
      "desc": "กระเบนสีเทาม่วง ขอบปีกฟุ้งเป็นหมอก",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/951d3c85c50d.webp",
      "motif": {
        "color": "#ffd54f"
      }
    },
    {
      "id": "fs_ember",
      "name": "ปลาถ่านคุ",
      "en": "Ember Fish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 80,
      "lv": 20,
      "rodTier": 3,
      "rodName": "คันเบ็ดเงินจันทร์",
      "weight": 7,
      "sizeMin": 12,
      "sizeMax": 25,
      "fight": 3,
      "xp": 60,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "lava"
      ],
      "waterNames": [
        "บ่อลาวาภูเขาไฟ"
      ],
      "spots": [
        {
          "mapId": "volcano",
          "name": "ภูเขาไฟหลับ",
          "water": "lava",
          "waterName": "บ่อลาวาภูเขาไฟ",
          "lvText": "Lv 70–82",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 3 · Lv 20+",
          "weight": 7,
          "basePct": 51.1
        },
        {
          "mapId": "canyon2",
          "name": "เหมืองลึกผลึกส้ม",
          "water": "lava",
          "waterName": "บ่อลาวาภูเขาไฟ",
          "lvText": "Lv 62–72",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 3 · Lv 20+",
          "weight": 7,
          "basePct": 51.1
        }
      ],
      "desc": "ปลาดำสนิท ท้องเรืองส้ม ครีบเหมือนเปลวไฟ",
      "uses": [
        "เควสตกปลา P3 (ต้องการ 10 ตัว · 2,000 เหรียญ)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/6420b2edaa29.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_lavafish",
      "name": "ปลาลาวา",
      "en": "Lava Fish",
      "rarity": "common",
      "rarityTh": "ทั่วไป",
      "isJunk": false,
      "isLegend": false,
      "isRare": false,
      "price": 110,
      "lv": 22,
      "rodTier": 3,
      "rodName": "คันเบ็ดเงินจันทร์",
      "weight": 6,
      "sizeMin": 30,
      "sizeMax": 70,
      "fight": 4,
      "xp": 80,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "lava"
      ],
      "waterNames": [
        "บ่อลาวาภูเขาไฟ"
      ],
      "spots": [
        {
          "mapId": "volcano",
          "name": "ภูเขาไฟหลับ",
          "water": "lava",
          "waterName": "บ่อลาวาภูเขาไฟ",
          "lvText": "Lv 70–82",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 3 · Lv 22+",
          "weight": 6,
          "basePct": 43.8
        },
        {
          "mapId": "canyon2",
          "name": "เหมืองลึกผลึกส้ม",
          "water": "lava",
          "waterName": "บ่อลาวาภูเขาไฟ",
          "lvText": "Lv 62–72",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 3 · Lv 22+",
          "weight": 6,
          "basePct": 43.8
        }
      ],
      "desc": "ปลาหินภูเขาไฟ รอยร้าวลาวาเรืองแสงทั้งตัว",
      "uses": [
        "เควสตกปลา P3 (ต้องการ 10 ตัว · 2,000 เหรียญ)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/a900de79f209.webp",
      "motif": {
        "color": "#8ab4f8"
      }
    },
    {
      "id": "fs_lilyking",
      "name": "ราชาปลาบึงบัว",
      "en": "Lily Pond King",
      "rarity": "legend",
      "rarityTh": "ปลาเจ้าถิ่น",
      "isJunk": false,
      "isLegend": true,
      "isRare": false,
      "price": 1500,
      "lv": 20,
      "rodTier": 2,
      "rodName": "คันเบ็ดไม้หลิว",
      "weight": 0.12,
      "sizeMin": 120,
      "sizeMax": 200,
      "fight": 5,
      "xp": 400,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "pond"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · เบ็ดขั้น 2 · Lv 20+",
          "weight": 0.12,
          "basePct": 0.2
        }
      ],
      "desc": "ปลาคาร์ปทองยักษ์ ใบบัวกับดอกบัวงอกบนหลัง เจ้าแห่งบึงบัว",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/d07d6f60db9e.webp",
      "motif": {
        "color": "#ff7043"
      }
    },
    {
      "id": "fs_lakeshadow",
      "name": "เงาใต้ทะเลสาบหมอก",
      "en": "Mist Lake Shadow",
      "rarity": "legend",
      "rarityTh": "ปลาเจ้าถิ่น",
      "isJunk": false,
      "isLegend": true,
      "isRare": false,
      "price": 2500,
      "lv": 26,
      "rodTier": 3,
      "rodName": "คันเบ็ดเงินจันทร์",
      "weight": 0.1,
      "sizeMin": 200,
      "sizeMax": 320,
      "fight": 5.5,
      "xp": 600,
      "when": 1,
      "whenTh": "กลางคืน",
      "waters": [
        "lake"
      ],
      "waterNames": [
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "กลางคืน · เบ็ดขั้น 3 · Lv 26+",
          "weight": 0.1,
          "basePct": 0.2
        }
      ],
      "desc": "ปลาโบราณตัวมหึมา มีหมอกห่อหุ้ม ตาเรืองแสงซีด",
      "uses": [
        "ขายให้ตานากหรือลุงโกโก้"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/85ff265a95a9.webp",
      "motif": {
        "color": "#ff7043"
      }
    },
    {
      "id": "fs_magmadragon",
      "name": "ปลามังกรลาวา",
      "en": "Magma Dragonfish",
      "rarity": "legend",
      "rarityTh": "ปลาเจ้าถิ่น",
      "isJunk": false,
      "isLegend": true,
      "isRare": false,
      "price": 3000,
      "lv": 28,
      "rodTier": 4,
      "rodName": "คันเบ็ดดาวตก",
      "weight": 0.1,
      "sizeMin": 150,
      "sizeMax": 260,
      "fight": 6,
      "xp": 700,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "lava"
      ],
      "waterNames": [
        "บ่อลาวาภูเขาไฟ"
      ],
      "spots": [
        {
          "mapId": "volcano",
          "name": "ภูเขาไฟหลับ",
          "water": "lava",
          "waterName": "บ่อลาวาภูเขาไฟ",
          "lvText": "Lv 70–82",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 4 · Lv 28+",
          "weight": 0.1,
          "basePct": 0.7
        },
        {
          "mapId": "canyon2",
          "name": "เหมืองลึกผลึกส้ม",
          "water": "lava",
          "waterName": "บ่อลาวาภูเขาไฟ",
          "lvText": "Lv 62–72",
          "safe": false,
          "cond": "ทุกเวลา · เบ็ดขั้น 4 · Lv 28+",
          "weight": 0.1,
          "basePct": 0.7
        }
      ],
      "desc": "ปลามังกรหินภูเขาไฟ ลาวาไหลเป็นครีบ",
      "uses": [
        "เควสตกปลา P4 (ต้องการ 1 ตัว · 3,000 เหรียญ)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/06ff5920e63f.webp",
      "motif": {
        "color": "#ff7043"
      }
    },
    {
      "id": "fs_boot",
      "name": "รองเท้าบูทเก่า",
      "en": "Old Boot",
      "rarity": "junk",
      "rarityTh": "ของติดเบ็ด",
      "isJunk": true,
      "isLegend": false,
      "isRare": false,
      "price": 1,
      "lv": 1,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 2,
      "sizeMin": 0,
      "sizeMax": 0,
      "fight": 0.6,
      "xp": 2,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "pond",
        "marsh",
        "woods",
        "grave",
        "poison",
        "lake"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "บึงกบลำธารใส",
        "บึงในป่าเห็ดเรืองแสง",
        "บ่อเนินสุสาน",
        "หนองพิษป่าชายเลน",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "woods",
          "name": "ป่าเห็ดเรืองแสง",
          "water": "woods",
          "waterName": "บึงในป่าเห็ดเรืองแสง",
          "lvText": "Lv 25–40 · บอส Lv 50",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 15
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "grave",
          "name": "เนินสุสานโบสถ์ร้าง",
          "water": "grave",
          "waterName": "บ่อเนินสุสาน",
          "lvText": "Lv 18–30",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 13
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "swamp",
          "name": "หนองพิษป่าชายเลน",
          "water": "poison",
          "waterName": "หนองพิษป่าชายเลน",
          "lvText": "Lv 50–62",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 9.8
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.2
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2,
          "basePct": 3.5
        }
      ],
      "desc": "รองเท้าบูทหนังเปียกโชก มีรูด้วย ใครทิ้งไว้เนี่ย",
      "uses": [
        "ตานากไม่รับซื้อ"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/f5e427389551.webp",
      "motif": {
        "color": "#90a4ae"
      }
    },
    {
      "id": "fs_weed",
      "name": "สาหร่ายพันกัน",
      "en": "Tangled Weed",
      "rarity": "junk",
      "rarityTh": "ของติดเบ็ด",
      "isJunk": true,
      "isLegend": false,
      "isRare": false,
      "price": 1,
      "lv": 1,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 2.5,
      "sizeMin": 0,
      "sizeMax": 0,
      "fight": 0.5,
      "xp": 2,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "pond",
        "marsh",
        "woods",
        "grave",
        "poison",
        "lake"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "บึงกบลำธารใส",
        "บึงในป่าเห็ดเรืองแสง",
        "บ่อเนินสุสาน",
        "หนองพิษป่าชายเลน",
        "ทะเลสาบหมอกเงา"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "woods",
          "name": "ป่าเห็ดเรืองแสง",
          "water": "woods",
          "waterName": "บึงในป่าเห็ดเรืองแสง",
          "lvText": "Lv 25–40 · บอส Lv 50",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 18.7
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "grave",
          "name": "เนินสุสานโบสถ์ร้าง",
          "water": "grave",
          "waterName": "บ่อเนินสุสาน",
          "lvText": "Lv 18–30",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 16.3
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "swamp",
          "name": "หนองพิษป่าชายเลน",
          "water": "poison",
          "waterName": "หนองพิษป่าชายเลน",
          "lvText": "Lv 50–62",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 12.3
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · Lv 1+",
          "weight": 2.5,
          "basePct": 4.4
        }
      ],
      "desc": "สาหร่ายเขียวพันเบ็ดมาเป็นก้อน",
      "uses": [
        "ตานากไม่รับซื้อ"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/3181cc44c06e.webp",
      "motif": {
        "color": "#90a4ae"
      }
    },
    {
      "id": "fs_chest",
      "name": "หีบสมบัติจมน้ำ",
      "en": "Sunken Treasure Chest",
      "rarity": "rare",
      "rarityTh": "หายาก",
      "isJunk": true,
      "isLegend": false,
      "isRare": true,
      "price": 0,
      "lv": 6,
      "rodTier": 1,
      "rodName": "คันเบ็ดไม้ไผ่",
      "weight": 0.6,
      "sizeMin": 0,
      "sizeMax": 0,
      "fight": 2.5,
      "xp": 20,
      "when": 0,
      "whenTh": "ทุกเวลา",
      "waters": [
        "pond",
        "marsh",
        "woods",
        "grave",
        "poison",
        "lake",
        "lava"
      ],
      "waterNames": [
        "บ่อและบึงทั่วไป",
        "บึงกบลำธารใส",
        "บึงในป่าเห็ดเรืองแสง",
        "บ่อเนินสุสาน",
        "หนองพิษป่าชายเลน",
        "ทะเลสาบหมอกเงา",
        "บ่อลาวาภูเขาไฟ"
      ],
      "spots": [
        {
          "mapId": "meadow",
          "name": "ทุ่งหญ้าแสงจันทร์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 8–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "woods",
          "name": "ป่าเห็ดเรืองแสง",
          "water": "woods",
          "waterName": "บึงในป่าเห็ดเรืองแสง",
          "lvText": "Lv 25–40 · บอส Lv 50",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 4.5
        },
        {
          "mapId": "canyon",
          "name": "ผาหินแดง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "farm",
          "name": "ไร่ฟักทอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 1–10",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "marsh",
          "name": "บึงกบลำธารใส",
          "water": "marsh",
          "waterName": "บึงกบลำธารใส",
          "lvText": "Lv 12–24",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "grave",
          "name": "เนินสุสานโบสถ์ร้าง",
          "water": "grave",
          "waterName": "บ่อเนินสุสาน",
          "lvText": "Lv 18–30",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 3.9
        },
        {
          "mapId": "burnt",
          "name": "ป่าไหม้ถ่านคุ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 35–45",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "wind",
          "name": "ทุ่งลมหวีดหน้าผา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 42–52",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "prime",
          "name": "ป่าดึกดำบรรพ์",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "swamp",
          "name": "หนองพิษป่าชายเลน",
          "water": "poison",
          "waterName": "หนองพิษป่าชายเลน",
          "lvText": "Lv 50–62",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 2.9
        },
        {
          "mapId": "lake",
          "name": "ทะเลสาบหมอกเงา",
          "water": "lake",
          "waterName": "ทะเลสาบหมอกเงา",
          "lvText": "Lv 78–90",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1
        },
        {
          "mapId": "volcano",
          "name": "ภูเขาไฟหลับ",
          "water": "lava",
          "waterName": "บ่อลาวาภูเขาไฟ",
          "lvText": "Lv 70–82",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 4.4
        },
        {
          "mapId": "road",
          "name": "ถนนผู้อพยพ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 32–42",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "salt",
          "name": "ด่านสะพานเกลือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 36–48",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "peak",
          "name": "ยอดเขาหมอกเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 46–58",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "nroad",
          "name": "เส้นทางขึ้นเหนือ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 60–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "canal",
          "name": "ย่านริมคลอง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 74–86",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "isle",
          "name": "เกาะกลางทะเลสาบ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 84–92",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "dark",
          "name": "ป่าใต้ที่มืดสนิท",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 86–96",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "cathedral",
          "name": "ย่านวิหาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 92–99",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "farm2",
          "name": "ไร่ร้างหลังเขา",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "marsh2",
          "name": "ต้นลำธาร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 20–28",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "marsh3",
          "name": "น้ำตกหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 26–34 · บอส Lv 34",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "graveyard2",
          "name": "สุสานเก่าหลังเนิน",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 28–38",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "swamp2",
          "name": "รากต้นแม่พิษ",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 56–66",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "canyon2",
          "name": "เหมืองลึกผลึกส้ม",
          "water": "lava",
          "waterName": "บ่อลาวาภูเขาไฟ",
          "lvText": "Lv 62–72",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 4.4
        },
        {
          "mapId": "prime2",
          "name": "ทะเลสาบไข่มังกร",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 88–98 · บอส Lv 98",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "pens",
          "name": "คอกสัตว์ร้าง",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "Lv 10–18",
          "safe": false,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        },
        {
          "mapId": "homefarm",
          "name": "ฟาร์มหิ่งห้อย",
          "water": "pond",
          "waterName": "บ่อและบึงทั่วไป",
          "lvText": "ปลอดภัย · ฟาร์มของเรา",
          "safe": true,
          "cond": "ทุกเวลา · Lv 6+",
          "weight": 0.6,
          "basePct": 1.1
        }
      ],
      "desc": "หีบไม้คาดเหล็ก มีเหรียญทองโผล่ออกมา",
      "uses": [
        "เปิดรับ 60–140 เหรียญ (คูณตาม Lv) · โอกาส 25% ได้อัญมณี (lf_ruby/sapphire/emerald/topaz/amethyst)"
      ],
      "iconUrl": "https://cdn.nightcamp.app/cas/12c1ebc192b0.webp",
      "motif": {
        "color": "#ffd54f"
      }
    }
  ],
  "rods": [
    {
      "tier": 1,
      "id": "t_rod1",
      "name": "คันเบ็ดไม้ไผ่",
      "lvReq": 1,
      "coins": 0,
      "mats": [],
      "note": "คันเบ็ดเริ่มต้น",
      "iconUrl": "https://cdn.nightcamp.app/cas/02cf46a3b296.webp"
    },
    {
      "tier": 2,
      "id": "t_rod2",
      "name": "คันเบ็ดไม้หลิว",
      "lvReq": 8,
      "coins": 1000,
      "mats": [
        {
          "id": "lf_willow",
          "name": "ไม้หลิว",
          "qty": 6
        },
        {
          "id": "lf_copper",
          "name": "แร่ทองแดง",
          "qty": 6
        }
      ],
      "note": "ช่องสายพอดีกว้างขึ้น +4%",
      "iconUrl": "https://cdn.nightcamp.app/cas/c47f3c55930a.webp"
    },
    {
      "tier": 3,
      "id": "t_rod3",
      "name": "คันเบ็ดเงินจันทร์",
      "lvReq": 16,
      "coins": 10000,
      "mats": [
        {
          "id": "lf_moonsilver",
          "name": "เงินจันทร์",
          "qty": 6
        },
        {
          "id": "lf_silverwood",
          "name": "ไม้เงิน",
          "qty": 4
        },
        {
          "id": "fs_ghost",
          "name": "ปลาผีใส",
          "qty": 2
        }
      ],
      "note": "ใช้ตกปลาในบ่อลาวาได้",
      "iconUrl": "https://cdn.nightcamp.app/cas/5dd0829ee539.webp"
    },
    {
      "tier": 4,
      "id": "t_rod4",
      "name": "คันเบ็ดดาวตก",
      "lvReq": 24,
      "coins": 60000,
      "mats": [
        {
          "id": "lf_starore",
          "name": "แร่ดาวตก",
          "qty": 4
        },
        {
          "id": "lf_moonwood",
          "name": "ไม้จันทร์",
          "qty": 6
        },
        {
          "id": "fs_lantern",
          "name": "ปลาโคมไฟ",
          "qty": 3
        }
      ],
      "note": "ขั้นสูงสุด ตกปลามังกรลาวาได้",
      "iconUrl": "https://cdn.nightcamp.app/cas/d2be4fb3b149.webp"
    }
  ],
  "perks": [
    {
      "lv": 5,
      "text": "ปลากินเบ็ดเร็วขึ้น"
    },
    {
      "lv": 10,
      "text": "บางทีได้ปลา 2 ตัว"
    },
    {
      "lv": 15,
      "text": "ช่องสายพอดีกว้างขึ้น"
    },
    {
      "lv": 20,
      "text": "ปลาหายากออกบ่อยขึ้น"
    },
    {
      "lv": 25,
      "text": "ปลาเจ้าถิ่นยอมกินเบ็ดบ่อยขึ้น"
    },
    {
      "lv": 30,
      "text": "ปรมาจารย์: สายไม่ขาดง่าย ปลาไม่หลุดง่าย"
    }
  ],
  "notes": [
    "ยืนริมน้ำ กด B หรือคลิกที่น้ำ กดค้างเพื่อเหวี่ยง (ยิ่งเหวี่ยงไกลยิ่งได้ปลาตัวโตและเพิ่มโอกาสปลาหายาก ×1.6 ที่พลังเต็ม)",
    "พอทุ่นจมขึ้นเครื่องหมาย ! ให้กดทันที จากนั้นกดค้างดึง/ปล่อยผ่อน ให้เข็มอยู่ในช่องสีเขียวจนปลาขึ้น",
    "นอกแมพปลอดภัย มีโอกาส 3.5% ที่มอนสเตอร์ (ปู/เต่า/กบ) จะกระโดดขึ้นมาจากน้ำแทนปลา (ไม่เกิดกับปลาเจ้าถิ่น)",
    "บ่อลาวา (ภูเขาไฟหลับ, เหมืองลึกผลึกส้ม) ต้องใช้คันเบ็ดเงินจันทร์ (ขั้น 3) ขึ้นไป และไม่มีรองเท้าบูท/สาหร่าย",
    "สกิลตกปลา Lv 20 เพิ่มโอกาสปลาหายาก +50% · Lv 25 เพิ่มโอกาสปลาเจ้าถิ่น ×2 · Lv 10 มีโอกาสได้ปลา 2 ตัว (20%)",
    "หมายเหตุสำคัญ: เฉพาะแมพที่มี biome เฉพาะ (marsh/woods/grave/swamp/lake) หรือบ่อเรืองแสง (glow = lava) เท่านั้นที่ให้ปลาพิเศษ แมพอื่นทั้งหมดรวมถึง marsh2/swamp2/graveyard2 จะนับเป็นบ่อและบึงทั่วไป (pond)",
    "เปอร์เซ็นต์ (%) ในตารางคำนวณจากน้ำหนักสุ่มพื้นฐาน (weight) เมื่อปลดล็อกปลาครบทั้งบ่อ (ยังไม่รวมตัวคูณกลางวัน/กลางคืนหรือ Lv 20/25)"
  ]
};
