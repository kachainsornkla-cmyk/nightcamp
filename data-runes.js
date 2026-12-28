// Generated from game_db/data/BL.json (77 runes) + CAS.json CDN iconUrl — do not guess values.
window.NC_RUNE_DATA = {
  "meta": {
    "version": "1.0",
    "source": "game_db/data/BL.json + ASSET_MANIFEST_SHOP.json + CLASSES.json + SKILLS.json",
    "totalRunes": 77,
    "runeCost": {
      "merge": [
        0,
        0,
        2000,
        10000
      ],
      "unsock": [
        0,
        500,
        2000,
        8000
      ],
      "reroll": [
        0,
        0,
        0,
        30000
      ]
    },
    "runeRoll": {
      "lo": -0.25,
      "hi": 0.1,
      "luck": 0.1,
      "luckLo": 0.05,
      "merge": 0.1
    },
    "runeRate": {
      "normal": 0.0015,
      "elite": 0.01,
      "boss": 0.08,
      "story": 0.1
    },
    "runeMax": 200,
    "runeBox": {
      "id": "bl_runebox",
      "name": "กล่องรูน",
      "desc": "เปิดเพื่อสุ่มรูนขั้น I หนึ่งอัน ทุกชนิดโอกาสเท่ากัน (ยกเว้นรูนดันโพรงเนื้อหนาม)",
      "rates": {
        "lo": 0.00001,
        "hi": 0.00005,
        "loLv": 1,
        "hiLv": 99,
        "mul": {
          "normal": 1,
          "elite": 25,
          "boss": 400,
          "story": 500
        }
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/e375345ff3c5.webp"
    },
    "fleshBox": {
      "id": "fl_runebox",
      "name": "กล่องรูนโพรง",
      "mob": {
        "easy": 0.005,
        "normal": 0.0075,
        "hard": 0.01
      },
      "boss": {
        "easy": 0.2,
        "normal": 0.3,
        "hard": 0.5
      },
      "craft": {
        "mats": {
          "mat_fl_lens": 3
        },
        "runesTier1": 2,
        "coins": 20000
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/ff5d811f4cf8.webp"
    },
    "autoNote": "เวทที่ร่ายอัตโนมัติร่ายเองไม่ทำให้รูนนี้ทำงาน (ทำงานเมื่อกดสกิลเอง)",
    "casBase": "https://cdn.nightcamp.app/cas/",
    "iconUrlPattern": "https://cdn.nightcamp.app/cas/<hash>.webp"
  },
  "categories": [
    {
      "id": "core",
      "th": "รูนสกิลพื้นฐาน",
      "en": "Core Skill Runes",
      "color": "#8ab4f8",
      "desc": "รูนจารึกสกิลหลัก 24 ชนิด ดรอปจากมอน อีลีท บอส และกล่องรูน"
    },
    {
      "id": "lowlife",
      "th": "รูนเลือดน้อย",
      "en": "Low-Life Runes",
      "color": "#e05252",
      "desc": "ทำงานเมื่อ HP ต่ำ (รวมผนึกโลหิตที่จำกัด HP ที่ 33%) ดรอปจากมอนสายเลือด/ปีศาจ"
    },
    {
      "id": "proj",
      "th": "รูนลูกยิง",
      "en": "Projectile Runes",
      "color": "#f5b041",
      "desc": "เสริมสกิลลูกยิงโดยเฉพาะ ดรอปจากมอน 3 ตระกูล (shoot / split / wave)"
    },
    {
      "id": "basic",
      "th": "รูนตีปกติ (AA)",
      "en": "Basic Attack Runes",
      "color": "#58d68d",
      "desc": "ใส่เฉพาะช่องรูนตีปกติ (แท็บรูนตีปกติ) ดรอปจากอีลีทเท่านั้น"
    },
    {
      "id": "flesh",
      "th": "รูนโพรงเนื้อหนาม",
      "en": "Flesh Dungeon Runes",
      "color": "#c0392b",
      "desc": "เฉพาะดันเจี้ยนรายวันโพรงเนื้อหนาม (กล่องรูนโพรง / คราฟต์ป๋าหมูหริ่ง) เล่นคู่กับแผลหนาม"
    },
    {
      "id": "proc",
      "th": "รูนโปรคธาตุ",
      "en": "Elemental Proc Runes (S2)",
      "color": "#76d7c4",
      "desc": "รูนสายโปรคธาตุ Season 2 สุ่มทำงานเมื่อร่ายสกิลโจมตี"
    },
    {
      "id": "spell",
      "th": "รูนเวทใหญ่โปรค",
      "en": "Spell Proc Runes (S2)",
      "color": "#af7ac5",
      "desc": "สุ่มปล่อยเวทใหญ่เมื่อร่ายสกิลโจมตี (Season 2)"
    },
    {
      "id": "gun",
      "th": "รูนสายมือปืน",
      "en": "Gunslinger Runes (S2)",
      "color": "#f0b27a",
      "desc": "เฉพาะอาชีพมือปืน / มือปืนเที่ยงคืน ตามชนิดปืน (ทุกปืน / ปืนพก / ลูกซอง)"
    },
    {
      "id": "ice",
      "th": "รูนจอมเวทน้ำแข็ง",
      "en": "Ice Mage Runes (S2)",
      "color": "#85c1e9",
      "desc": "เฉพาะสกิลประจำสายจอมเวทน้ำแข็ง / จ้าวเหมันต์"
    },
    {
      "id": "fire",
      "th": "รูนจอมเวทไฟ",
      "en": "Fire Mage Runes (S2)",
      "color": "#ff7043",
      "desc": "เฉพาะสายจอมเวทไฟ / จอมเวทดาวฤกษ์ (ถือคทาหรือออร์บ)"
    },
    {
      "id": "pierce",
      "th": "รูนเจาะเกราะ/เวท",
      "en": "Pierce Runes (S2)",
      "color": "#cfd8dc",
      "desc": "เจาะเกราะกายภาพ / เจาะเวท นับรวมในเพดานโบนัส +50% ต่อฮิต"
    }
  ],
  "classes": [
    {
      "id": "gunslinger",
      "th": "มือปืน",
      "tier": 2
    },
    {
      "id": "c3_outlaw",
      "th": "มือปืนเที่ยงคืน",
      "tier": 3
    },
    {
      "id": "firemage",
      "th": "จอมเวทไฟ",
      "tier": 2
    },
    {
      "id": "c3_starcore",
      "th": "จอมเวทดาวฤกษ์",
      "tier": 3
    },
    {
      "id": "icemage",
      "th": "จอมเวทน้ำแข็ง",
      "tier": 2
    },
    {
      "id": "c3_winterlord",
      "th": "จ้าวเหมันต์",
      "tier": 3
    }
  ],
  "slots": [
    {
      "id": "basic",
      "th": "ช่องรูนตีปกติ (AA)",
      "desc": "เฉพาะแท็บรูนตีปกติ ไม่ใส่ในสกิล (ช่องที่ 3 เปิดที่ Lv 90)"
    },
    {
      "id": "proj",
      "th": "ช่องสกิลลูกยิง",
      "desc": "สกิลยิง/โพรเจกไทล์"
    },
    {
      "id": "area",
      "th": "ช่องสกิลพื้นที่",
      "desc": "สกิล AoE / พื้นที่"
    },
    {
      "id": "melee",
      "th": "ช่องสกิลประชิด",
      "desc": "สกิลระยะประชิด / พุ่ง"
    },
    {
      "id": "attack",
      "th": "ช่องสกิลโจมตี",
      "desc": "สกิลโจมตีทุกชนิด"
    },
    {
      "id": "buff",
      "th": "ช่องสกิลบัฟ",
      "desc": "สกิลบัฟ"
    },
    {
      "id": "pet",
      "th": "ช่องสกิลเรียกสัตว์",
      "desc": "สกิลซัมมอน / เรียกสัตว์"
    },
    {
      "id": "any",
      "th": "ช่องสกิลทุกชนิด",
      "desc": "ใส่ได้กับสกิลทุกประเภท (ช่องเปิดที่ครึ่งเลเวลสูงสุดและเลเวลสูงสุด)"
    }
  ],
  "runes": [
    {
      "id": "split",
      "itemIds": [
        "bl_rune_split_1",
        "bl_rune_split_2",
        "bl_rune_split_3"
      ],
      "th": "รูนแยก",
      "en": "Split Rune",
      "category": "core",
      "on": "proj",
      "element": null,
      "desc": "I: ลูกยิง +1 · ดาเมจ −30% | II: ลูกยิง +2 · ดาเมจ −30% | III: ลูกยิง +2 · ดาเมจ −20%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_split_1",
          "text": "ลูกยิง +1 · ดาเมจ −30%",
          "k": 0.7,
          "extra": 1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_split_2",
          "text": "ลูกยิง +2 · ดาเมจ −30%",
          "k": 0.7,
          "extra": 2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_split_3",
          "text": "ลูกยิง +2 · ดาเมจ −20%",
          "k": 0.8,
          "extra": 2
        }
      ],
      "roll": {
        "bad": "k",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ลูกยิง"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": true,
      "source": "มอนตระกูล split (slime, magma_blob, ink_drop) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_split.png",
      "motif": {
        "shape": "arrows-split",
        "color": "#f5b041"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/bbd75e4beb2c.webp"
    },
    {
      "id": "pierce",
      "itemIds": [
        "bl_rune_pierce_1",
        "bl_rune_pierce_2",
        "bl_rune_pierce_3"
      ],
      "th": "รูนทะลุ",
      "en": "Pierce Rune",
      "category": "core",
      "on": "proj",
      "element": null,
      "desc": "I: ทะลุศัตรู · ดาเมจ −15% | II: ทะลุศัตรู · ดาเมจ −8% | III: ทะลุศัตรู เต็มแรง",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_pierce_1",
          "text": "ทะลุศัตรู · ดาเมจ −15%",
          "k": 0.85
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_pierce_2",
          "text": "ทะลุศัตรู · ดาเมจ −8%",
          "k": 0.92
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_pierce_3",
          "text": "ทะลุศัตรู เต็มแรง",
          "k": 1
        }
      ],
      "roll": {
        "bad": "k",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ลูกยิง"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล shoot (spit, shooter, archer, seed, scorpion) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_pierce.png",
      "motif": {
        "shape": "spear",
        "color": "#85c1e9"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/550e77ab928c.webp"
    },
    {
      "id": "bounce",
      "itemIds": [
        "bl_rune_bounce_1",
        "bl_rune_bounce_2",
        "bl_rune_bounce_3"
      ],
      "th": "รูนสะท้อน",
      "en": "Bounce Rune",
      "category": "core",
      "on": "proj",
      "element": null,
      "desc": "I: เด้งไปตัวถัดไป 1 ครั้ง 60% | II: เด้ง 2 ครั้ง 60% | III: เด้ง 3 ครั้ง 80%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_bounce_1",
          "text": "เด้งไปตัวถัดไป 1 ครั้ง 60%",
          "k": 0.6,
          "n2": 1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_bounce_2",
          "text": "เด้ง 2 ครั้ง 60%",
          "k": 0.6,
          "n2": 2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_bounce_3",
          "text": "เด้ง 3 ครั้ง 80%",
          "k": 0.8,
          "n2": 3
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ลูกยิง"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": "ใส่คู่กับรูนชิ่งรัวในสกิลเดียวกัน รูนนี้ไม่เด้ง",
      "autoNoTrigger": false,
      "source": "มอนตระกูล wave (ธาตุน้ำ) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_bounce.png",
      "motif": {
        "shape": "ricochet",
        "color": "#5dade2"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/5064fd07762a.webp"
    },
    {
      "id": "echo",
      "itemIds": [
        "bl_rune_echo_1",
        "bl_rune_echo_2",
        "bl_rune_echo_3"
      ],
      "th": "รูนก้อง",
      "en": "Echo Rune",
      "category": "core",
      "on": "attack",
      "element": null,
      "desc": "I: ร่ายซ้ำเองหลัง 0.6 วิ ดาเมจ 30% | II: ร่ายซ้ำ 40% | III: ร่ายซ้ำ 55%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_echo_1",
          "text": "ร่ายซ้ำเองหลัง 0.6 วิ ดาเมจ 30%",
          "k": 0.3
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_echo_2",
          "text": "ร่ายซ้ำ 40%",
          "k": 0.4
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_echo_3",
          "text": "ร่ายซ้ำ 55%",
          "k": 0.55
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": true,
      "source": "มอนตระกูล sonic (ค้างคาว bat*) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_echo.png",
      "motif": {
        "shape": "wave",
        "color": "#90caf9"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/59ab9c1d42ec.webp"
    },
    {
      "id": "wide",
      "itemIds": [
        "bl_rune_wide_1",
        "bl_rune_wide_2",
        "bl_rune_wide_3"
      ],
      "th": "รูนขยาย",
      "en": "Wide Rune",
      "category": "core",
      "on": "area",
      "element": null,
      "desc": "I: พื้นที่ +30% · ดาเมจ −10% | II: พื้นที่ +45% · ดาเมจ −10% | III: พื้นที่ +60% · ดาเมจ −5%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_wide_1",
          "text": "พื้นที่ +30% · ดาเมจ −10%",
          "k": 0.9,
          "s": 1.3
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_wide_2",
          "text": "พื้นที่ +45% · ดาเมจ −10%",
          "k": 0.9,
          "s": 1.45
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_wide_3",
          "text": "พื้นที่ +60% · ดาเมจ −5%",
          "k": 0.95,
          "s": 1.6
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "up",
        "bad": "k",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: พื้นที่"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล quake (ธาตุดิน) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_wide.png",
      "motif": {
        "shape": "expand",
        "color": "#82e0aa"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/3a0cc12580cd.webp"
    },
    {
      "id": "focus",
      "itemIds": [
        "bl_rune_focus_1",
        "bl_rune_focus_2",
        "bl_rune_focus_3"
      ],
      "th": "รูนหดแน่น",
      "en": "Focus Rune",
      "category": "core",
      "on": "area",
      "element": null,
      "desc": "I: พื้นที่ −40% · ดาเมจ +25% | II: ดาเมจ +35% | III: ดาเมจ +50%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_focus_1",
          "text": "พื้นที่ −40% · ดาเมจ +25%",
          "k": 1.25,
          "s": 0.6
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_focus_2",
          "text": "ดาเมจ +35%",
          "k": 1.35,
          "s": 0.6
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_focus_3",
          "text": "ดาเมจ +50%",
          "k": 1.5,
          "s": 0.6
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up",
        "bad": "s",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: พื้นที่"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนอีลีท (elite) 1% (สุ่ม 50/50 กับรูนประหาร) · กล่องรูน",
      "icon": "assets/shop/bl_rune_focus.png",
      "motif": {
        "shape": "target",
        "color": "#ff8a65"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/4bfb4e63bfa1.webp"
    },
    {
      "id": "linger",
      "itemIds": [
        "bl_rune_linger_1",
        "bl_rune_linger_2",
        "bl_rune_linger_3"
      ],
      "th": "รูนค้าง",
      "en": "Linger Rune",
      "category": "core",
      "on": "area",
      "element": null,
      "desc": "I: ทิ้งวงค้าง 2 วิ ตีทุกวิ 15% | II: ค้าง 3 วิ · 20% | III: ค้าง 4 วิ · 25%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_linger_1",
          "text": "ทิ้งวงค้าง 2 วิ ตีทุกวิ 15%",
          "k": 0.15,
          "d": 2
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_linger_2",
          "text": "ค้าง 3 วิ · 20%",
          "k": 0.2,
          "d": 3
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_linger_3",
          "text": "ค้าง 4 วิ · 25%",
          "k": 0.25,
          "d": 4
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: พื้นที่"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": true,
      "source": "มอนตระกูล spore (moth, spore, shroom, mushling) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_linger.png",
      "motif": {
        "shape": "ring",
        "color": "#a5d6a7"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/c28ad6f5b952.webp"
    },
    {
      "id": "pull",
      "itemIds": [
        "bl_rune_pull_1",
        "bl_rune_pull_2",
        "bl_rune_pull_3"
      ],
      "th": "รูนดูด",
      "en": "Pull Rune",
      "category": "core",
      "on": "area",
      "element": null,
      "desc": "I: ดูดศัตรูรอบจุดเล็งเข้ากลาง | II: ดูด + ช้า 2 วิ | III: ดูด + มึน 0.8 วิ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_pull_1",
          "text": "ดูดศัตรูรอบจุดเล็งเข้ากลาง"
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_pull_2",
          "text": "ดูด + ช้า 2 วิ"
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_pull_3",
          "text": "ดูด + มึน 0.8 วิ"
        }
      ],
      "roll": null,
      "rollRange": null,
      "slots": [
        "ช่องสกิล: พื้นที่"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล thread (puppet, thread, hand, string, scope) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_pull.png",
      "motif": {
        "shape": "vortex",
        "color": "#ce93d8"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/8ea320cfbbb9.webp"
    },
    {
      "id": "corpse",
      "itemIds": [
        "bl_rune_corpse_1",
        "bl_rune_corpse_2",
        "bl_rune_corpse_3"
      ],
      "th": "รูนระเบิดศพ",
      "en": "Corpse Burst Rune",
      "category": "core",
      "on": "attack",
      "element": null,
      "desc": "I: ตัวที่ตายจากสกิลนี้ระเบิด 50% ATK | II: ระเบิด 75% ATK | III: ระเบิด 100% ATK",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_corpse_1",
          "text": "ตัวที่ตายจากสกิลนี้ระเบิด 50% ATK",
          "k": 0.5
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_corpse_2",
          "text": "ระเบิด 75% ATK",
          "k": 0.75
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_corpse_3",
          "text": "ระเบิด 100% ATK",
          "k": 1
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล bomb (bomb, explod, coffin, puff, spring) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_corpse.png",
      "motif": {
        "shape": "burst",
        "color": "#ff7043"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/7305f5b240d2.webp"
    },
    {
      "id": "haste",
      "itemIds": [
        "bl_rune_haste_1",
        "bl_rune_haste_2",
        "bl_rune_haste_3"
      ],
      "th": "รูนเร็ว",
      "en": "Haste Rune",
      "category": "core",
      "on": "any",
      "element": null,
      "desc": "I: คูลดาวน์และดีเลย์ −15% · ดาเมจ −10% | II: −22% · ดาเมจ −10% | III: −30% · ดาเมจ −10%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_haste_1",
          "text": "คูลดาวน์และดีเลย์ −15% · ดาเมจ −10%",
          "dk": 0.9,
          "c": 0.85
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_haste_2",
          "text": "−22% · ดาเมจ −10%",
          "dk": 0.9,
          "c": 0.78
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_haste_3",
          "text": "−30% · ดาเมจ −10%",
          "dk": 0.9,
          "c": 0.7
        }
      ],
      "roll": {
        "bonus": "c",
        "bonusMode": "down",
        "bad": "dk",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล swoop / gust (นก, แมลงบิน, ธาตุลม) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_haste.png",
      "motif": {
        "shape": "bolt",
        "color": "#ffe082"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/c13af0f836c7.webp"
    },
    {
      "id": "heavy",
      "itemIds": [
        "bl_rune_heavy_1",
        "bl_rune_heavy_2",
        "bl_rune_heavy_3"
      ],
      "th": "รูนหนัก",
      "en": "Heavy Rune",
      "category": "core",
      "on": "attack",
      "element": null,
      "desc": "I: ดาเมจ +20% · ดีเลย์หลังร่าย +30% | II: ดาเมจ +30% · ดีเลย์ +30% | III: ดาเมจ +40% · ดีเลย์ +25%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_heavy_1",
          "text": "ดาเมจ +20% · ดีเลย์หลังร่าย +30%",
          "k": 1.2,
          "c": 1.3
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_heavy_2",
          "text": "ดาเมจ +30% · ดีเลย์ +30%",
          "k": 1.3,
          "c": 1.3
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_heavy_3",
          "text": "ดาเมจ +40% · ดีเลย์ +25%",
          "k": 1.4,
          "c": 1.25
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up",
        "bad": "c",
        "badMode": "up"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "บอสแมพ (map boss) 8% · กล่องรูน",
      "icon": "assets/shop/bl_rune_heavy.png",
      "motif": {
        "shape": "anvil",
        "color": "#b0bec5"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/e09fc661894e.webp"
    },
    {
      "id": "blood",
      "itemIds": [
        "bl_rune_blood_1",
        "bl_rune_blood_2",
        "bl_rune_blood_3"
      ],
      "th": "รูนเลือด",
      "en": "Blood Rune",
      "category": "core",
      "on": "any",
      "element": null,
      "desc": "I: ใช้ HP แทน SP (1 SP = 2 HP) · ดาเมจ +15% | II: ดาเมจ +20% | III: ดาเมจ +25% · 1 SP = 1.5 HP",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_blood_1",
          "text": "ใช้ HP แทน SP (1 SP = 2 HP) · ดาเมจ +15%",
          "k": 1.15,
          "hp": 2
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_blood_2",
          "text": "ดาเมจ +20%",
          "k": 1.2,
          "hp": 2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_blood_3",
          "text": "ดาเมจ +25% · 1 SP = 1.5 HP",
          "k": 1.25,
          "hp": 1.5
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up",
        "bad": "hp",
        "badMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "บอสเนื้อเรื่อง (story boss / sb_* / aurelion) 10% · กล่องรูน",
      "icon": "assets/shop/bl_rune_blood.png",
      "motif": {
        "shape": "drop",
        "color": "#ef5350"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/7972ecb90d68.webp"
    },
    {
      "id": "execute",
      "itemIds": [
        "bl_rune_execute_1",
        "bl_rune_execute_2",
        "bl_rune_execute_3"
      ],
      "th": "รูนประหาร",
      "en": "Execute Rune",
      "category": "core",
      "on": "attack",
      "element": null,
      "desc": "I: เป้าเลือดต่ำกว่า 30% ดาเมจ +30% | II: ต่ำกว่า 30% · +45% | III: ต่ำกว่า 35% · +60%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_execute_1",
          "text": "เป้าเลือดต่ำกว่า 30% ดาเมจ +30%",
          "k": 1.3,
          "at": 0.3
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_execute_2",
          "text": "ต่ำกว่า 30% · +45%",
          "k": 1.45,
          "at": 0.3
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_execute_3",
          "text": "ต่ำกว่า 35% · +60%",
          "k": 1.6,
          "at": 0.35
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนอีลีท (elite) 1% (สุ่ม 50/50 กับรูนหดแน่น) · กล่องรูน",
      "icon": "assets/shop/bl_rune_execute.png",
      "motif": {
        "shape": "blade",
        "color": "#e53935"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/8598048a790e.webp"
    },
    {
      "id": "corrode",
      "itemIds": [
        "bl_rune_corrode_1",
        "bl_rune_corrode_2",
        "bl_rune_corrode_3"
      ],
      "th": "รูนกัดกร่อน",
      "en": "Corrode Rune",
      "category": "core",
      "on": "attack",
      "element": null,
      "desc": "I: ติดพิษ 4 วิ | II: พิษแรงขึ้น | III: พิษแรงสุด",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_corrode_1",
          "text": "ติดพิษ 4 วิ",
          "k": 0.05
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_corrode_2",
          "text": "พิษแรงขึ้น",
          "k": 0.075
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_corrode_3",
          "text": "พิษแรงสุด",
          "k": 0.1
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล poison (ธาตุพิษ) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_corrode.png",
      "motif": {
        "shape": "flask",
        "color": "#9ccc65"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/10836a585615.webp"
    },
    {
      "id": "burn",
      "itemIds": [
        "bl_rune_burn_1",
        "bl_rune_burn_2",
        "bl_rune_burn_3"
      ],
      "th": "รูนเผา",
      "en": "Burn Rune",
      "category": "core",
      "on": "attack",
      "element": null,
      "desc": "I: ติดไฟ 3 วิ | II: ติดไฟ 4 วิ | III: ติดไฟ 5 วิ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_burn_1",
          "text": "ติดไฟ 3 วิ",
          "d": 3
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_burn_2",
          "text": "ติดไฟ 4 วิ",
          "d": 4
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_burn_3",
          "text": "ติดไฟ 5 วิ",
          "d": 5
        }
      ],
      "roll": {
        "bonus": "d",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล flame (ธาตุไฟ) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_burn.png",
      "motif": {
        "shape": "flame",
        "color": "#ff7043"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/cb2b3343c1e8.webp"
    },
    {
      "id": "curse",
      "itemIds": [
        "bl_rune_curse_1",
        "bl_rune_curse_2",
        "bl_rune_curse_3"
      ],
      "th": "รูนสาป",
      "en": "Curse Rune",
      "category": "core",
      "on": "attack",
      "element": null,
      "desc": "I: เป้ารับดาเมจทุกแหล่ง +8% 5 วิ | II: +12% | III: +16%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_curse_1",
          "text": "เป้ารับดาเมจทุกแหล่ง +8% 5 วิ",
          "k": 1.08
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_curse_2",
          "text": "+12%",
          "k": 1.12
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_curse_3",
          "text": "+16%",
          "k": 1.16
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล hex (ghost, undead, scarecrow, wisp, skeleton) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_curse.png",
      "motif": {
        "shape": "skull",
        "color": "#ba68c8"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/c9ac62fb819b.webp"
    },
    {
      "id": "skyfall",
      "itemIds": [
        "bl_rune_skyfall_1",
        "bl_rune_skyfall_2",
        "bl_rune_skyfall_3"
      ],
      "th": "รูนตกฟ้า",
      "en": "Skyfall Rune",
      "category": "core",
      "on": "attack",
      "element": null,
      "desc": "I: ดาวตกตามลงมา 1 ลูก 40% | II: 1 ลูก 60% | III: 2 ลูก 50%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_skyfall_1",
          "text": "ดาวตกตามลงมา 1 ลูก 40%",
          "k": 0.4,
          "n2": 1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_skyfall_2",
          "text": "1 ลูก 60%",
          "k": 0.6,
          "n2": 1
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_skyfall_3",
          "text": "2 ลูก 50%",
          "k": 0.5,
          "n2": 2
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": true,
      "source": "มอนตระกูล star (ธาตุแสง/holy) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_skyfall.png",
      "motif": {
        "shape": "star",
        "color": "#ffe082"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/a5deee5d80e7.webp"
    },
    {
      "id": "rush",
      "itemIds": [
        "bl_rune_rush_1",
        "bl_rune_rush_2",
        "bl_rune_rush_3"
      ],
      "th": "รูนพุ่ง",
      "en": "Rush Rune",
      "category": "core",
      "on": "melee",
      "element": null,
      "desc": "I: พุ่งหาเป้า 3 ช่องก่อนตี | II: พุ่ง 4 ช่อง | III: พุ่ง 5 ช่อง · ดาเมจ +15%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_rush_1",
          "text": "พุ่งหาเป้า 3 ช่องก่อนตี",
          "k": 1,
          "d": 120
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_rush_2",
          "text": "พุ่ง 4 ช่อง",
          "k": 1,
          "d": 160
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_rush_3",
          "text": "พุ่ง 5 ช่อง · ดาเมจ +15%",
          "k": 1.15,
          "d": 200
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ประชิด"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล charge (boar, rhino, ram, wolf, dino, beetle ฯลฯ) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_rush.png",
      "motif": {
        "shape": "dash",
        "color": "#ffd54f"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/735871bc2bc1.webp"
    },
    {
      "id": "ambush",
      "itemIds": [
        "bl_rune_ambush_1",
        "bl_rune_ambush_2",
        "bl_rune_ambush_3"
      ],
      "th": "รูนซุ่ม",
      "en": "Ambush Rune",
      "category": "core",
      "on": "melee",
      "element": null,
      "desc": "I: ตีแรกใส่ตัวที่ยังไม่สู้ +40% | II: +60% | III: +80%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_ambush_1",
          "text": "ตีแรกใส่ตัวที่ยังไม่สู้ +40%",
          "k": 1.4
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_ambush_2",
          "text": "+60%",
          "k": 1.6
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_ambush_3",
          "text": "+80%",
          "k": 1.8
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ประชิด"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล burrow (mole, worm, eel, root, dig, miner) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_ambush.png",
      "motif": {
        "shape": "dagger",
        "color": "#90a4ae"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/a01671e280ef.webp"
    },
    {
      "id": "stagger",
      "itemIds": [
        "bl_rune_stagger_1",
        "bl_rune_stagger_2",
        "bl_rune_stagger_3"
      ],
      "th": "รูนกระแทก",
      "en": "Stagger Rune",
      "category": "core",
      "on": "melee",
      "element": null,
      "desc": "I: มึน 0.4 วิ | II: มึน 0.6 วิ | III: มึน 0.8 วิ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_stagger_1",
          "text": "มึน 0.4 วิ",
          "d": 0.4
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_stagger_2",
          "text": "มึน 0.6 วิ",
          "d": 0.6
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_stagger_3",
          "text": "มึน 0.8 วิ",
          "d": 0.8
        }
      ],
      "roll": {
        "bonus": "d",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ประชิด"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล leap / strike (กบ, กระต่าย, อื่นๆ) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_stagger.png",
      "motif": {
        "shape": "hammer",
        "color": "#d4e157"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/3f38f7523b64.webp"
    },
    {
      "id": "pal",
      "itemIds": [
        "bl_rune_pal_1",
        "bl_rune_pal_2",
        "bl_rune_pal_3"
      ],
      "th": "รูนคู่หู",
      "en": "Companion Rune",
      "category": "core",
      "on": "pet",
      "element": null,
      "desc": "I: สัตว์ที่เรียกอยู่นานขึ้น 30% | II: +50% | III: +70%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_pal_1",
          "text": "สัตว์ที่เรียกอยู่นานขึ้น 30%",
          "k": 1.3
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_pal_2",
          "text": "+50%",
          "k": 1.5
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_pal_3",
          "text": "+70%",
          "k": 1.7
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: เรียกสัตว์"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล summon (mother, lead, alpha, queen) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_pal.png",
      "motif": {
        "shape": "paw",
        "color": "#aed581"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/7b7f43ce6eda.webp"
    },
    {
      "id": "share",
      "itemIds": [
        "bl_rune_share_1",
        "bl_rune_share_2",
        "bl_rune_share_3"
      ],
      "th": "รูนแบ่งปัน",
      "en": "Share Rune",
      "category": "core",
      "on": "buff",
      "element": null,
      "desc": "I: เพื่อนในปาร์ตี้รอบตัว 20 วิ: ตีแรงขึ้น 10% · โดนเบาลง 10% (มีบัพแบบเดียวกันที่แรงกว่าอยู่แล้ว: ไม่เพิ่ม) | II: ตีแรงขึ้น 13% · โดนเบาลง 13% | III: ตีแรงขึ้น 16% · โดนเบาลง 16%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_share_1",
          "text": "เพื่อนในปาร์ตี้รอบตัว 20 วิ: ตีแรงขึ้น 10% · โดนเบาลง 10% (มีบัพแบบเดียวกันที่แรงกว่าอยู่แล้ว: ไม่เพิ่ม)",
          "k": 0.5
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_share_2",
          "text": "ตีแรงขึ้น 13% · โดนเบาลง 13%",
          "k": 0.65
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_share_3",
          "text": "ตีแรงขึ้น 16% · โดนเบาลง 16%",
          "k": 0.8
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: บัฟ"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล heal (heal, nurse, doctor, repair) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_share.png",
      "motif": {
        "shape": "heart",
        "color": "#f48fb1"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/c28354cf96bb.webp"
    },
    {
      "id": "shell",
      "itemIds": [
        "bl_rune_shell_1",
        "bl_rune_shell_2",
        "bl_rune_shell_3"
      ],
      "th": "รูนเปลือก",
      "en": "Shell Rune",
      "category": "core",
      "on": "buff",
      "element": null,
      "desc": "I: บัฟแล้วได้โล่ 8% HP สูงสุด | II: โล่ 12% | III: โล่ 16%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_shell_1",
          "text": "บัฟแล้วได้โล่ 8% HP สูงสุด",
          "k": 0.08
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_shell_2",
          "text": "โล่ 12%",
          "k": 0.12
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_shell_3",
          "text": "โล่ 16%",
          "k": 0.16
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: บัฟ"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล shield (turtle, golem, guard, cabinet, warden) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_shell.png",
      "motif": {
        "shape": "shield",
        "color": "#80cbc4"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/c11b0c62f223.webp"
    },
    {
      "id": "moonrite",
      "itemIds": [
        "bl_rune_moonrite_1",
        "bl_rune_moonrite_2",
        "bl_rune_moonrite_3"
      ],
      "th": "รูนจันทร์",
      "en": "Moonrite Rune",
      "category": "core",
      "on": "any",
      "element": null,
      "desc": "I: กลางคืนดาเมจ +20% · กลางวัน −10% | II: กลางคืน +30% | III: กลางคืน +40%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_moonrite_1",
          "text": "กลางคืนดาเมจ +20% · กลางวัน −10%",
          "k": 1.2,
          "dk": 0.9
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_moonrite_2",
          "text": "กลางคืน +30%",
          "k": 1.3,
          "dk": 0.9
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_moonrite_3",
          "text": "กลางคืน +40%",
          "k": 1.4,
          "dk": 0.9
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up",
        "bad": "dk",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนตระกูล phase (ธาตุมืด/shadow, hollow, mist) 0.15% · กล่องรูน",
      "icon": "assets/shop/bl_rune_moonrite.png",
      "motif": {
        "shape": "moon",
        "color": "#9fa8da"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/d17f9e16f851.webp"
    },
    {
      "id": "boil",
      "itemIds": [
        "bl_rune_boil_1",
        "bl_rune_boil_2",
        "bl_rune_boil_3"
      ],
      "th": "รูนเลือดเดือด",
      "en": "Blood Boil Rune",
      "category": "lowlife",
      "on": "attack",
      "element": null,
      "desc": "I: HP ยิ่งน้อยยิ่งแรง สูงสุด +25% ที่ HP 25% · HP เกิน 80% ดาเมจ −10% | II: สูงสุด +35% ที่ HP 25% · HP เกิน 80% −10% | III: สูงสุด +45% ที่ HP 25% · HP เกิน 80% −10%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_boil_1",
          "text": "HP ยิ่งน้อยยิ่งแรง สูงสุด +25% ที่ HP 25% · HP เกิน 80% ดาเมจ −10%",
          "k": 1.25,
          "dk": 0.9,
          "at": 0.25,
          "hi": 0.8
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_boil_2",
          "text": "สูงสุด +35% ที่ HP 25% · HP เกิน 80% −10%",
          "k": 1.35,
          "dk": 0.9,
          "at": 0.25,
          "hi": 0.8
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_boil_3",
          "text": "สูงสุด +45% ที่ HP 25% · HP เกิน 80% −10%",
          "k": 1.45,
          "dk": 0.9,
          "at": 0.25,
          "hi": 0.8
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up",
        "bad": "dk",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนสายเลือด/ปีศาจ (bat*, mosquito, mud_leech*, root_crawler_crimson, *imp*, baphomet*) ทอยแยกเท่าโอกาสหลัก · กล่องรูน",
      "icon": "assets/shop/bl_rune_boil.png",
      "motif": {
        "shape": "flame-blood",
        "color": "#e53935"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/d626427839e1.webp"
    },
    {
      "id": "lastgasp",
      "itemIds": [
        "bl_rune_lastgasp_1",
        "bl_rune_lastgasp_2",
        "bl_rune_lastgasp_3"
      ],
      "th": "รูนเฮือกสุดท้าย",
      "en": "Last Gasp Rune",
      "category": "lowlife",
      "on": "any",
      "element": null,
      "desc": "I: HP ต่ำกว่า 35%: คูลดาวน์และดีเลย์ −20% | II: HP ต่ำกว่า 35% · −30% | III: HP ต่ำกว่า 35% · −40%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_lastgasp_1",
          "text": "HP ต่ำกว่า 35%: คูลดาวน์และดีเลย์ −20%",
          "c": 0.8,
          "at": 0.35
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_lastgasp_2",
          "text": "HP ต่ำกว่า 35% · −30%",
          "c": 0.7,
          "at": 0.35
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_lastgasp_3",
          "text": "HP ต่ำกว่า 35% · −40%",
          "c": 0.6,
          "at": 0.35
        }
      ],
      "roll": {
        "bonus": "c",
        "bonusMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนสายเลือด/ปีศาจ (bat*, mosquito, mud_leech*, root_crawler_crimson, *imp*, baphomet*) ทอยแยกเท่าโอกาสหลัก · กล่องรูน",
      "icon": "assets/shop/bl_rune_lastgasp.png",
      "motif": {
        "shape": "pulse",
        "color": "#ef5350"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/f13387e0e7b5.webp"
    },
    {
      "id": "bloodsip",
      "itemIds": [
        "bl_rune_bloodsip_1",
        "bl_rune_bloodsip_2",
        "bl_rune_bloodsip_3"
      ],
      "th": "รูนดื่มเลือดยามเจ็บ",
      "en": "Blood Sip Rune",
      "category": "lowlife",
      "on": "attack",
      "element": null,
      "desc": "I: HP ต่ำกว่า 50%: ดูดเลือด 0.3% ของดาเมจ | II: HP ต่ำกว่า 50% · ดูดเลือด 0.45% | III: HP ต่ำกว่า 50% · ดูดเลือด 0.6%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_bloodsip_1",
          "text": "HP ต่ำกว่า 50%: ดูดเลือด 0.3% ของดาเมจ",
          "k": 0.003,
          "at": 0.5
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_bloodsip_2",
          "text": "HP ต่ำกว่า 50% · ดูดเลือด 0.45%",
          "k": 0.0045,
          "at": 0.5
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_bloodsip_3",
          "text": "HP ต่ำกว่า 50% · ดูดเลือด 0.6%",
          "k": 0.006,
          "at": 0.5
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนสายเลือด/ปีศาจ (bat*, mosquito, mud_leech*, root_crawler_crimson, *imp*, baphomet*) ทอยแยกเท่าโอกาสหลัก · กล่องรูน",
      "icon": "assets/shop/bl_rune_bloodsip.png",
      "motif": {
        "shape": "fang",
        "color": "#c62828"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/01c1542664aa.webp"
    },
    {
      "id": "bloodward",
      "itemIds": [
        "bl_rune_bloodward_1",
        "bl_rune_bloodward_2",
        "bl_rune_bloodward_3"
      ],
      "th": "รูนเกราะเลือด",
      "en": "Blood Ward Rune",
      "category": "lowlife",
      "on": "any",
      "element": null,
      "desc": "I: HP ต่ำกว่า 40%: ใช้สกิลแล้วได้โล่ 5% ของ HP สูงสุด 8 วิ (ทุก 20 วิ) | II: HP ต่ำกว่า 40% · โล่ 8% (ทุก 20 วิ) | III: HP ต่ำกว่า 40% · โล่ 12% (ทุก 20 วิ)",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_bloodward_1",
          "text": "HP ต่ำกว่า 40%: ใช้สกิลแล้วได้โล่ 5% ของ HP สูงสุด 8 วิ (ทุก 20 วิ)",
          "k": 0.05,
          "d": 20,
          "at": 0.4
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_bloodward_2",
          "text": "HP ต่ำกว่า 40% · โล่ 8% (ทุก 20 วิ)",
          "k": 0.08,
          "d": 20,
          "at": 0.4
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_bloodward_3",
          "text": "HP ต่ำกว่า 40% · โล่ 12% (ทุก 20 วิ)",
          "k": 0.12,
          "d": 20,
          "at": 0.4
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนสายเลือด/ปีศาจ (bat*, mosquito, mud_leech*, root_crawler_crimson, *imp*, baphomet*) ทอยแยกเท่าโอกาสหลัก · กล่องรูน",
      "icon": "assets/shop/bl_rune_bloodward.png",
      "motif": {
        "shape": "shield-blood",
        "color": "#d32f2f"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/31cb094f4c27.webp"
    },
    {
      "id": "bloodseal",
      "itemIds": [
        "bl_rune_bloodseal_1",
        "bl_rune_bloodseal_2",
        "bl_rune_bloodseal_3"
      ],
      "th": "รูนผนึกโลหิต",
      "en": "Blood Seal Rune",
      "category": "lowlife",
      "on": "any",
      "element": null,
      "desc": "I: ใส่แล้ว HP ลดเหลือ 33% ทันที ฟื้นไม่เกินนั้น · ยาแดง/วาร์ปของ AUTO นับจาก 33% · สกิลนี้ดาเมจ +10% | II: HP ลดเหลือ 33% ทันที ฟื้นไม่เกินนั้น · ยาแดง/วาร์ป AUTO นับจาก 33% · สกิลนี้ +15% | III: HP ลดเหลือ 33% ทันที ฟื้นไม่เกินนั้น · ยาแดง/วาร์ป AUTO นับจาก 33% · สกิลนี้ +20%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_bloodseal_1",
          "text": "ใส่แล้ว HP ลดเหลือ 33% ทันที ฟื้นไม่เกินนั้น · ยาแดง/วาร์ปของ AUTO นับจาก 33% · สกิลนี้ดาเมจ +10%",
          "k": 1.1,
          "at": 0.33
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_bloodseal_2",
          "text": "HP ลดเหลือ 33% ทันที ฟื้นไม่เกินนั้น · ยาแดง/วาร์ป AUTO นับจาก 33% · สกิลนี้ +15%",
          "k": 1.15,
          "at": 0.33
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_bloodseal_3",
          "text": "HP ลดเหลือ 33% ทันที ฟื้นไม่เกินนั้น · ยาแดง/วาร์ป AUTO นับจาก 33% · สกิลนี้ +20%",
          "k": 1.2,
          "at": 0.33
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนสายเลือด/ปีศาจ (bat*, mosquito, mud_leech*, root_crawler_crimson, *imp*, baphomet*) ทอยแยกเท่าโอกาสหลัก · กล่องรูน",
      "icon": "assets/shop/bl_rune_bloodseal.png",
      "motif": {
        "shape": "seal",
        "color": "#b71c1c"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/c6e010795069.webp"
    },
    {
      "id": "farshot",
      "itemIds": [
        "bl_rune_farshot_1",
        "bl_rune_farshot_2",
        "bl_rune_farshot_3"
      ],
      "th": "รูนเล็งไกล",
      "en": "Farshot Rune",
      "category": "proj",
      "on": "proj",
      "element": null,
      "desc": "I: ยิ่งยิงไกลยิ่งแรง สูงสุด +26% ที่ระยะ 550 · ใกล้กว่า 150 ดาเมจ −10% | II: สูงสุด +36% ที่ระยะ 550 · ใกล้กว่า 150 −10% | III: สูงสุด +47% ที่ระยะ 550 · ใกล้กว่า 150 −10%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_farshot_1",
          "text": "ยิ่งยิงไกลยิ่งแรง สูงสุด +26% ที่ระยะ 550 · ใกล้กว่า 150 ดาเมจ −10%",
          "k": 1.26,
          "dk": 0.9,
          "d": 150,
          "at": 200,
          "hi": 550
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_farshot_2",
          "text": "สูงสุด +36% ที่ระยะ 550 · ใกล้กว่า 150 −10%",
          "k": 1.36,
          "dk": 0.9,
          "d": 150,
          "at": 200,
          "hi": 550
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_farshot_3",
          "text": "สูงสุด +47% ที่ระยะ 550 · ใกล้กว่า 150 −10%",
          "k": 1.47,
          "dk": 0.9,
          "d": 150,
          "at": 200,
          "hi": 550
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "up",
        "bad": "dk",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ลูกยิง"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนทั่วไป/อีลีท 3 ตระกูล (shoot, split, wave) ทอยแยกเท่าโอกาสหลัก (ไม่ตกจากบอส) · กล่องรูน",
      "icon": "assets/shop/bl_rune_farshot.png",
      "motif": {
        "shape": "crosshair",
        "color": "#f5b041"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/a7f875ab343f.webp"
    },
    {
      "id": "focusfire",
      "itemIds": [
        "bl_rune_focusfire_1",
        "bl_rune_focusfire_2",
        "bl_rune_focusfire_3"
      ],
      "th": "รูนรวมยิง",
      "en": "Focus Fire Rune",
      "category": "proj",
      "on": "proj",
      "element": null,
      "desc": "I: ลูกที่โดนมอนตัวเดิมซ้ำในการร่ายเดียว ขั้นละ +10% (3 ขั้น) · ลูกแรก −5% | II: ตัวเดิมซ้ำ ขั้นละ +16% (3 ขั้น) · ลูกแรก −5% | III: ตัวเดิมซ้ำ ขั้นละ +21% (3 ขั้น) · ลูกแรก −5%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_focusfire_1",
          "text": "ลูกที่โดนมอนตัวเดิมซ้ำในการร่ายเดียว ขั้นละ +10% (3 ขั้น) · ลูกแรก −5%",
          "k": 0.1,
          "dk": 0.95,
          "n2": 3
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_focusfire_2",
          "text": "ตัวเดิมซ้ำ ขั้นละ +16% (3 ขั้น) · ลูกแรก −5%",
          "k": 0.16,
          "dk": 0.95,
          "n2": 3
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_focusfire_3",
          "text": "ตัวเดิมซ้ำ ขั้นละ +21% (3 ขั้น) · ลูกแรก −5%",
          "k": 0.21,
          "dk": 0.95,
          "n2": 3
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul",
        "bad": "dk",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ลูกยิง"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนทั่วไป/อีลีท 3 ตระกูล (shoot, split, wave) ทอยแยกเท่าโอกาสหลัก (ไม่ตกจากบอส) · กล่องรูน",
      "icon": "assets/shop/bl_rune_focusfire.png",
      "motif": {
        "shape": "bullseye",
        "color": "#ff9800"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/6cfd3b91afe5.webp"
    },
    {
      "id": "cluster",
      "itemIds": [
        "bl_rune_cluster_1",
        "bl_rune_cluster_2",
        "bl_rune_cluster_3"
      ],
      "th": "รูนแตกปลาย",
      "en": "Cluster Rune",
      "category": "proj",
      "on": "proj",
      "element": null,
      "desc": "I: โดนตัวแรกแล้วแตก 3 สะเก็ดพุ่งไปข้างหลังเป้า สะเก็ดละ 32% | II: แตก 4 สะเก็ด สะเก็ดละ 39% | III: แตก 5 สะเก็ด สะเก็ดละ 46%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_cluster_1",
          "text": "โดนตัวแรกแล้วแตก 3 สะเก็ดพุ่งไปข้างหลังเป้า สะเก็ดละ 32%",
          "k": 0.32,
          "n2": 3
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_cluster_2",
          "text": "แตก 4 สะเก็ด สะเก็ดละ 39%",
          "k": 0.39,
          "n2": 4
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_cluster_3",
          "text": "แตก 5 สะเก็ด สะเก็ดละ 46%",
          "k": 0.46,
          "n2": 5
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ลูกยิง"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนทั่วไป/อีลีท 3 ตระกูล (shoot, split, wave) ทอยแยกเท่าโอกาสหลัก (ไม่ตกจากบอส) · กล่องรูน",
      "icon": "assets/shop/bl_rune_cluster.png",
      "motif": {
        "shape": "shards",
        "color": "#ffb74d"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/208f24141677.webp"
    },
    {
      "id": "boomerang",
      "itemIds": [
        "bl_rune_boomerang_1",
        "bl_rune_boomerang_2",
        "bl_rune_boomerang_3"
      ],
      "th": "รูนวกกลับ",
      "en": "Boomerang Rune",
      "category": "proj",
      "on": "proj",
      "element": null,
      "desc": "I: ลูกยิงวกกลับหาเรา ตีทุกตัวบนทางกลับ 45% | II: ทางกลับ 58% | III: ทางกลับ 72%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_boomerang_1",
          "text": "ลูกยิงวกกลับหาเรา ตีทุกตัวบนทางกลับ 45%",
          "k": 0.45
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_boomerang_2",
          "text": "ทางกลับ 58%",
          "k": 0.58
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_boomerang_3",
          "text": "ทางกลับ 72%",
          "k": 0.72
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ลูกยิง"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [
          {
            "id": "rp_return",
            "th": "ขว้างเคียววกกลับ"
          }
        ],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนทั่วไป/อีลีท 3 ตระกูล (shoot, split, wave) ทอยแยกเท่าโอกาสหลัก (ไม่ตกจากบอส) · กล่องรูน",
      "icon": "assets/shop/bl_rune_boomerang.png",
      "motif": {
        "shape": "boomerang",
        "color": "#ffd54f"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/51f9f71866ea.webp"
    },
    {
      "id": "rapidbounce",
      "itemIds": [
        "bl_rune_rapidbounce_1",
        "bl_rune_rapidbounce_2",
        "bl_rune_rapidbounce_3"
      ],
      "th": "รูนชิ่งรัว",
      "en": "Rapid Bounce Rune",
      "category": "proj",
      "on": "proj",
      "element": null,
      "desc": "I: ชิ่งรัว 5 ครั้ง เริ่ม 22% แรงและเร็วขึ้นทุกครั้ง · ฆ่าได้ชิ่งต่อ · ตัวเดียวเด้งพื้น 2 ครั้ง | II: ชิ่ง 7 ครั้ง เริ่ม 26% · ฆ่าได้ชิ่งต่อ · ตัวเดียวเด้งพื้น 2 ครั้ง | III: ชิ่ง 9 ครั้ง เริ่ม 30% · ฆ่าได้ชิ่งต่อ · ตัวเดียวเด้งพื้น 3 ครั้ง",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_rapidbounce_1",
          "text": "ชิ่งรัว 5 ครั้ง เริ่ม 22% แรงและเร็วขึ้นทุกครั้ง · ฆ่าได้ชิ่งต่อ · ตัวเดียวเด้งพื้น 2 ครั้ง",
          "k": 0.22,
          "n2": 5,
          "extra": 2
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_rapidbounce_2",
          "text": "ชิ่ง 7 ครั้ง เริ่ม 26% · ฆ่าได้ชิ่งต่อ · ตัวเดียวเด้งพื้น 2 ครั้ง",
          "k": 0.26,
          "n2": 7,
          "extra": 2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_rapidbounce_3",
          "text": "ชิ่ง 9 ครั้ง เริ่ม 30% · ฆ่าได้ชิ่งต่อ · ตัวเดียวเด้งพื้น 3 ครั้ง",
          "k": 0.3,
          "n2": 9,
          "extra": 3
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ลูกยิง"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": "ใส่คู่กับรูนสะท้อนในสกิลเดียวกัน รูนสะท้อนไม่เด้ง",
      "autoNoTrigger": false,
      "source": "มอนทั่วไป/อีลีท 3 ตระกูล (shoot, split, wave) ทอยแยกเท่าโอกาสหลัก (ไม่ตกจากบอส) · กล่องรูน",
      "icon": "assets/shop/bl_rune_rapidbounce.png",
      "motif": {
        "shape": "pinball",
        "color": "#ffca28"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/bfdb1e5d444c.webp"
    },
    {
      "id": "tempo",
      "itemIds": [
        "bl_rune_tempo_1",
        "bl_rune_tempo_2",
        "bl_rune_tempo_3"
      ],
      "th": "รูนเร่งจังหวะ",
      "en": "Tempo Rune",
      "category": "basic",
      "on": "basic",
      "element": null,
      "desc": "I: ตีเป้าเดิมติดกันเร็วขึ้น ขั้นละ +5% (5 ขั้น) · ไม่มีขั้น −5% | II: ขั้นละ +6.5% (5 ขั้น) · ไม่มีขั้น −5% | III: ขั้นละ +8% (5 ขั้น) · ไม่มีขั้น −5%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_tempo_1",
          "text": "ตีเป้าเดิมติดกันเร็วขึ้น ขั้นละ +5% (5 ขั้น) · ไม่มีขั้น −5%",
          "k": 0.05,
          "dk": 0.95,
          "n2": 5
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_tempo_2",
          "text": "ขั้นละ +6.5% (5 ขั้น) · ไม่มีขั้น −5%",
          "k": 0.065,
          "dk": 0.95,
          "n2": 5
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_tempo_3",
          "text": "ขั้นละ +8% (5 ขั้น) · ไม่มีขั้น −5%",
          "k": 0.08,
          "dk": 0.95,
          "n2": 5
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul",
        "bad": "dk",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องรูนตีปกติ (AA)"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนอีลีทเท่านั้น ทอยแยกเท่าโอกาสอีลีท (1%) · กล่องรูน",
      "icon": "assets/shop/bl_rune_tempo.png",
      "motif": {
        "shape": "metronome",
        "color": "#66bb6a"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/c83fcd50b5f7.webp"
    },
    {
      "id": "rend",
      "itemIds": [
        "bl_rune_rend_1",
        "bl_rune_rend_2",
        "bl_rune_rend_3"
      ],
      "th": "รูนบาดลึก",
      "en": "Rend Rune",
      "category": "basic",
      "on": "basic",
      "element": null,
      "desc": "I: ตีปกติซ้อนแผล เป้ารับตีปกติของเราเพิ่มชั้นละ 4% (5 ชั้น 4 วิ) | II: ชั้นละ 5% (5 ชั้น) | III: ชั้นละ 6.5% (5 ชั้น)",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_rend_1",
          "text": "ตีปกติซ้อนแผล เป้ารับตีปกติของเราเพิ่มชั้นละ 4% (5 ชั้น 4 วิ)",
          "k": 0.04,
          "n2": 5
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_rend_2",
          "text": "ชั้นละ 5% (5 ชั้น)",
          "k": 0.05,
          "n2": 5
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_rend_3",
          "text": "ชั้นละ 6.5% (5 ชั้น)",
          "k": 0.065,
          "n2": 5
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องรูนตีปกติ (AA)"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนอีลีทเท่านั้น ทอยแยกเท่าโอกาสอีลีท (1%) · กล่องรูน",
      "icon": "assets/shop/bl_rune_rend.png",
      "motif": {
        "shape": "claw",
        "color": "#81c784"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/dfbbc07a1afa.webp"
    },
    {
      "id": "splash",
      "itemIds": [
        "bl_rune_splash_1",
        "bl_rune_splash_2",
        "bl_rune_splash_3"
      ],
      "th": "รูนกระเซ็น",
      "en": "Splash Rune",
      "category": "basic",
      "on": "basic",
      "element": null,
      "desc": "I: ตีใกล้กระเซ็นรอบเป้า 32% · ยิงไกลทะลุไปอีก 1 ตัว 32% · เป้าหลัก −5% | II: กระเซ็น / ทะลุ 42% · เป้าหลัก −5% | III: กระเซ็น / ทะลุ 52% · เป้าหลัก −5%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_splash_1",
          "text": "ตีใกล้กระเซ็นรอบเป้า 32% · ยิงไกลทะลุไปอีก 1 ตัว 32% · เป้าหลัก −5%",
          "k": 0.32,
          "dk": 0.95
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_splash_2",
          "text": "กระเซ็น / ทะลุ 42% · เป้าหลัก −5%",
          "k": 0.42,
          "dk": 0.95
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_splash_3",
          "text": "กระเซ็น / ทะลุ 52% · เป้าหลัก −5%",
          "k": 0.52,
          "dk": 0.95
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul",
        "bad": "dk",
        "badMode": "down"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องรูนตีปกติ (AA)"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนอีลีทเท่านั้น ทอยแยกเท่าโอกาสอีลีท (1%) · กล่องรูน",
      "icon": "assets/shop/bl_rune_splash.png",
      "motif": {
        "shape": "splash",
        "color": "#4db6ac"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/0a106f417a96.webp"
    },
    {
      "id": "charge",
      "itemIds": [
        "bl_rune_charge_1",
        "bl_rune_charge_2",
        "bl_rune_charge_3"
      ],
      "th": "รูนสะสมพลัง",
      "en": "Charge Rune",
      "category": "basic",
      "on": "basic",
      "element": null,
      "desc": "I: ตีปกติ 4 ครั้งได้พลัง 1 ชั้น (3 ชั้น) สกิลถัดไปชั้นละ +10% | II: ชั้นละ +14% | III: ชั้นละ +18%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_charge_1",
          "text": "ตีปกติ 4 ครั้งได้พลัง 1 ชั้น (3 ชั้น) สกิลถัดไปชั้นละ +10%",
          "k": 0.1,
          "n2": 4,
          "extra": 3
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_charge_2",
          "text": "ชั้นละ +14%",
          "k": 0.14,
          "n2": 4,
          "extra": 3
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_charge_3",
          "text": "ชั้นละ +18%",
          "k": 0.18,
          "n2": 4,
          "extra": 3
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องรูนตีปกติ (AA)"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนอีลีทเท่านั้น ทอยแยกเท่าโอกาสอีลีท (1%) · กล่องรูน",
      "icon": "assets/shop/bl_rune_charge.png",
      "motif": {
        "shape": "battery",
        "color": "#aed581"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/8807044bc6d5.webp"
    },
    {
      "id": "skillrhythm",
      "itemIds": [
        "bl_rune_skillrhythm_1",
        "bl_rune_skillrhythm_2",
        "bl_rune_skillrhythm_3"
      ],
      "th": "รูนจังหวะสกิล",
      "en": "Skill Rhythm Rune",
      "category": "basic",
      "on": "basic",
      "element": null,
      "desc": "I: ตีปกติแต่ละครั้งลดคูลดาวน์สกิล 0.1 วิ (ไม่เกิน 1 วิ ต่อวินาที) | II: ลดคูล 0.15 วิ | III: ลดคูล 0.2 วิ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_skillrhythm_1",
          "text": "ตีปกติแต่ละครั้งลดคูลดาวน์สกิล 0.1 วิ (ไม่เกิน 1 วิ ต่อวินาที)",
          "c": 0.1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_skillrhythm_2",
          "text": "ลดคูล 0.15 วิ",
          "c": 0.15
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_skillrhythm_3",
          "text": "ลดคูล 0.2 วิ",
          "c": 0.2
        }
      ],
      "roll": {
        "bonus": "c",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องรูนตีปกติ (AA)"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนอีลีทเท่านั้น ทอยแยกเท่าโอกาสอีลีท (1%) · กล่องรูน",
      "icon": "assets/shop/bl_rune_skillrhythm.png",
      "motif": {
        "shape": "clock",
        "color": "#4dd0e1"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/392de4d322d5.webp"
    },
    {
      "id": "leech",
      "itemIds": [
        "bl_rune_leech_1",
        "bl_rune_leech_2",
        "bl_rune_leech_3"
      ],
      "th": "รูนดูดชีพ",
      "en": "Leech Rune",
      "category": "basic",
      "on": "basic",
      "element": null,
      "desc": "I: ตีปกติดูดเลือด 0.39% ของดาเมจ (ไม่เกิน 2.6% HP สูงสุดต่อวินาที) | II: ดูด 0.6% | III: ดูด 0.78%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_leech_1",
          "text": "ตีปกติดูดเลือด 0.39% ของดาเมจ (ไม่เกิน 2.6% HP สูงสุดต่อวินาที)",
          "k": 0.0039
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_leech_2",
          "text": "ดูด 0.6%",
          "k": 0.006
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_leech_3",
          "text": "ดูด 0.78%",
          "k": 0.0078
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องรูนตีปกติ (AA)"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "มอนอีลีทเท่านั้น ทอยแยกเท่าโอกาสอีลีท (1%) · กล่องรูน",
      "icon": "assets/shop/bl_rune_leech.png",
      "motif": {
        "shape": "drop-green",
        "color": "#26a69a"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/f17bc81e99f4.webp"
    },
    {
      "id": "thornstab",
      "itemIds": [
        "bl_rune_thornstab_1",
        "bl_rune_thornstab_2",
        "bl_rune_thornstab_3"
      ],
      "th": "รูนหนามปัก",
      "en": "Thorn Stab Rune",
      "category": "flesh",
      "on": "attack",
      "element": null,
      "desc": "I: ทุกเป้าที่สกิลนี้โดนติดแผลหนาม 1 ชั้น | II: ทุกเป้าที่โดนติดแผลหนาม 1 ชั้น | III: ทุกเป้าที่โดนติดแผลหนาม 2 ชั้น",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_thornstab_1",
          "text": "ทุกเป้าที่สกิลนี้โดนติดแผลหนาม 1 ชั้น",
          "n2": 1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_thornstab_2",
          "text": "ทุกเป้าที่โดนติดแผลหนาม 1 ชั้น",
          "n2": 1
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_thornstab_3",
          "text": "ทุกเป้าที่โดนติดแผลหนาม 2 ชั้น",
          "n2": 2
        }
      ],
      "roll": null,
      "rollRange": null,
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "ดันเจี้ยนรายวันโพรงเนื้อหนามเท่านั้น (กล่องรูนโพรง fl_runebox: มอน 0.5%/0.75%/1%, บอส 20%/30%/50%) · คราฟต์ที่ป๋าหมูหริ่ง (เลนส์ตาเนื้อ 3 + รูนขั้น I อื่น 2 + 20,000 เหรียญ)",
      "icon": "assets/shop/bl_rune_thornstab.png",
      "motif": {
        "shape": "thorn",
        "color": "#c0392b"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/7f1c62dc7b15.webp"
    },
    {
      "id": "deepcut",
      "itemIds": [
        "bl_rune_deepcut_1",
        "bl_rune_deepcut_2",
        "bl_rune_deepcut_3"
      ],
      "th": "รูนกรีดลึก",
      "en": "Deep Cut Rune",
      "category": "flesh",
      "on": "attack",
      "element": null,
      "desc": "I: สกิลนี้แรงขึ้น 4% ต่อชั้นแผลหนามบนเป้า (สูงสุด 10 ชั้น) | II: แรงขึ้น 6% ต่อชั้นแผล (สูงสุด 10 ชั้น) | III: แรงขึ้น 8% ต่อชั้นแผล (สูงสุด 10 ชั้น)",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_deepcut_1",
          "text": "สกิลนี้แรงขึ้น 4% ต่อชั้นแผลหนามบนเป้า (สูงสุด 10 ชั้น)",
          "k": 0.04,
          "n2": 10
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_deepcut_2",
          "text": "แรงขึ้น 6% ต่อชั้นแผล (สูงสุด 10 ชั้น)",
          "k": 0.06,
          "n2": 10
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_deepcut_3",
          "text": "แรงขึ้น 8% ต่อชั้นแผล (สูงสุด 10 ชั้น)",
          "k": 0.08,
          "n2": 10
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "ดันเจี้ยนรายวันโพรงเนื้อหนามเท่านั้น (กล่องรูนโพรง fl_runebox: มอน 0.5%/0.75%/1%, บอส 20%/30%/50%) · คราฟต์ที่ป๋าหมูหริ่ง (เลนส์ตาเนื้อ 3 + รูนขั้น I อื่น 2 + 20,000 เหรียญ)",
      "icon": "assets/shop/bl_rune_deepcut.png",
      "motif": {
        "shape": "slash-red",
        "color": "#e74c3c"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/db4849cb6f71.webp"
    },
    {
      "id": "woundburst",
      "itemIds": [
        "bl_rune_woundburst_1",
        "bl_rune_woundburst_2",
        "bl_rune_woundburst_3"
      ],
      "th": "รูนแผลระเบิด",
      "en": "Wound Burst Rune",
      "category": "flesh",
      "on": "area",
      "element": null,
      "desc": "I: เป้าที่มีแผลหนาม 6 ชั้นขึ้นไปแผลแตกทันที 100% ของ (ATK ฐาน + ATK อาวุธ) | II: แผล 6 ชั้นขึ้นไปแตกทันที 150% ของ (ATK ฐาน + ATK อาวุธ) | III: แผล 6 ชั้นขึ้นไปแตกทันที 200% ของ (ATK ฐาน + ATK อาวุธ)",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_woundburst_1",
          "text": "เป้าที่มีแผลหนาม 6 ชั้นขึ้นไปแผลแตกทันที 100% ของ (ATK ฐาน + ATK อาวุธ)",
          "k": 1,
          "at": 6
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_woundburst_2",
          "text": "แผล 6 ชั้นขึ้นไปแตกทันที 150% ของ (ATK ฐาน + ATK อาวุธ)",
          "k": 1.5,
          "at": 6
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_woundburst_3",
          "text": "แผล 6 ชั้นขึ้นไปแตกทันที 200% ของ (ATK ฐาน + ATK อาวุธ)",
          "k": 2,
          "at": 6
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: พื้นที่"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "ดันเจี้ยนรายวันโพรงเนื้อหนามเท่านั้น (กล่องรูนโพรง fl_runebox: มอน 0.5%/0.75%/1%, บอส 20%/30%/50%) · คราฟต์ที่ป๋าหมูหริ่ง (เลนส์ตาเนื้อ 3 + รูนขั้น I อื่น 2 + 20,000 เหรียญ)",
      "icon": "assets/shop/bl_rune_woundburst.png",
      "motif": {
        "shape": "burst-red",
        "color": "#ff5252"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/acb286eedde5.webp"
    },
    {
      "id": "bloodspread",
      "itemIds": [
        "bl_rune_bloodspread_1",
        "bl_rune_bloodspread_2",
        "bl_rune_bloodspread_3"
      ],
      "th": "รูนเลือดลาม",
      "en": "Blood Spread Rune",
      "category": "flesh",
      "on": "area",
      "element": null,
      "desc": "I: มอนที่ตายจากสกิลนี้ส่งแผลหนามทั้งหมดให้ 1 ตัวรอบ ๆ | II: ส่งแผลทั้งหมดให้ 2 ตัวรอบ ๆ | III: ส่งแผลทั้งหมดให้ 3 ตัวรอบ ๆ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_bloodspread_1",
          "text": "มอนที่ตายจากสกิลนี้ส่งแผลหนามทั้งหมดให้ 1 ตัวรอบ ๆ",
          "n2": 1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_bloodspread_2",
          "text": "ส่งแผลทั้งหมดให้ 2 ตัวรอบ ๆ",
          "n2": 2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_bloodspread_3",
          "text": "ส่งแผลทั้งหมดให้ 3 ตัวรอบ ๆ",
          "n2": 3
        }
      ],
      "roll": null,
      "rollRange": null,
      "slots": [
        "ช่องสกิล: พื้นที่"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "ดันเจี้ยนรายวันโพรงเนื้อหนามเท่านั้น (กล่องรูนโพรง fl_runebox: มอน 0.5%/0.75%/1%, บอส 20%/30%/50%) · คราฟต์ที่ป๋าหมูหริ่ง (เลนส์ตาเนื้อ 3 + รูนขั้น I อื่น 2 + 20,000 เหรียญ)",
      "icon": "assets/shop/bl_rune_bloodspread.png",
      "motif": {
        "shape": "spread",
        "color": "#d32f2f"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/9901b56797a7.webp"
    },
    {
      "id": "woundsip",
      "itemIds": [
        "bl_rune_woundsip_1",
        "bl_rune_woundsip_2",
        "bl_rune_woundsip_3"
      ],
      "th": "รูนดูดแผล",
      "en": "Wound Sip Rune",
      "category": "flesh",
      "on": "attack",
      "element": null,
      "desc": "I: ฟื้น HP 0.3% ต่อชั้นแผลหนามบนเป้าหลัก (สูงสุด 5% ต่อการร่าย) | II: ฟื้น HP 0.5% ต่อชั้นแผล (สูงสุด 5% ต่อการร่าย) | III: ฟื้น HP 0.7% ต่อชั้นแผล (สูงสุด 5% ต่อการร่าย)",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_woundsip_1",
          "text": "ฟื้น HP 0.3% ต่อชั้นแผลหนามบนเป้าหลัก (สูงสุด 5% ต่อการร่าย)",
          "k": 0.003,
          "hi": 0.05
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_woundsip_2",
          "text": "ฟื้น HP 0.5% ต่อชั้นแผล (สูงสุด 5% ต่อการร่าย)",
          "k": 0.005,
          "hi": 0.05
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_woundsip_3",
          "text": "ฟื้น HP 0.7% ต่อชั้นแผล (สูงสุด 5% ต่อการร่าย)",
          "k": 0.007,
          "hi": 0.05
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "ดันเจี้ยนรายวันโพรงเนื้อหนามเท่านั้น (กล่องรูนโพรง fl_runebox: มอน 0.5%/0.75%/1%, บอส 20%/30%/50%) · คราฟต์ที่ป๋าหมูหริ่ง (เลนส์ตาเนื้อ 3 + รูนขั้น I อื่น 2 + 20,000 เหรียญ)",
      "icon": "assets/shop/bl_rune_woundsip.png",
      "motif": {
        "shape": "fang-red",
        "color": "#ef5350"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/f420ba561cbc.webp"
    },
    {
      "id": "thornmantle",
      "itemIds": [
        "bl_rune_thornmantle_1",
        "bl_rune_thornmantle_2",
        "bl_rune_thornmantle_3"
      ],
      "th": "รูนหนามคลุม",
      "en": "Thorn Mantle Rune",
      "category": "flesh",
      "on": "buff",
      "element": null,
      "desc": "I: ระหว่างบัฟนี้ หนามตอบ +2 ชั้น · สะท้อน +5% | II: ระหว่างบัฟนี้ หนามตอบ +2 ชั้น · สะท้อน +8% | III: ระหว่างบัฟนี้ หนามตอบ +2 ชั้น · สะท้อน +10%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_thornmantle_1",
          "text": "ระหว่างบัฟนี้ หนามตอบ +2 ชั้น · สะท้อน +5%",
          "k": 5,
          "n2": 2
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_thornmantle_2",
          "text": "ระหว่างบัฟนี้ หนามตอบ +2 ชั้น · สะท้อน +8%",
          "k": 8,
          "n2": 2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_thornmantle_3",
          "text": "ระหว่างบัฟนี้ หนามตอบ +2 ชั้น · สะท้อน +10%",
          "k": 10,
          "n2": 2
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: บัฟ"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": null,
      "clash": null,
      "autoNoTrigger": false,
      "source": "ดันเจี้ยนรายวันโพรงเนื้อหนามเท่านั้น (กล่องรูนโพรง fl_runebox: มอน 0.5%/0.75%/1%, บอส 20%/30%/50%) · คราฟต์ที่ป๋าหมูหริ่ง (เลนส์ตาเนื้อ 3 + รูนขั้น I อื่น 2 + 20,000 เหรียญ)",
      "icon": "assets/shop/bl_rune_thornmantle.png",
      "motif": {
        "shape": "shield-thorn",
        "color": "#a93226"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/afe6c1a9ccf1.webp"
    },
    {
      "id": "arc",
      "itemIds": [
        "bl_rune_arc_1",
        "bl_rune_arc_2",
        "bl_rune_arc_3"
      ],
      "th": "รูนสายฟ้าแตก",
      "en": "Arc Lightning Rune",
      "category": "proc",
      "on": "attack",
      "element": "wind",
      "desc": "I: ร่ายแล้ว 35% สายฟ้าแตกไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 10% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 35% สายฟ้าแตกไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 16% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 35% สายฟ้าแตกไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 25% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_arc_1",
          "text": "ร่ายแล้ว 35% สายฟ้าแตกไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 10% เมื่อใส่ทุกสกิล",
          "s": 0.1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_arc_2",
          "text": "ร่ายแล้ว 35% สายฟ้าแตกไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 16% เมื่อใส่ทุกสกิล",
          "s": 0.16
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_arc_3",
          "text": "ร่ายแล้ว 35% สายฟ้าแตกไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 25% เมื่อใส่ทุกสกิล",
          "s": 0.25
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.35,
        "reach": 300,
        "el": "wind",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_arc.png",
      "motif": {
        "shape": "zap",
        "color": "#ffe878"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/76c3307bab4f.webp"
    },
    {
      "id": "wildfire",
      "itemIds": [
        "bl_rune_wildfire_1",
        "bl_rune_wildfire_2",
        "bl_rune_wildfire_3"
      ],
      "th": "รูนไฟลาม",
      "en": "Wildfire Rune",
      "category": "proc",
      "on": "attack",
      "element": "fire",
      "desc": "I: ตัวที่ตายจากสกิลนี้ ไฟลามไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | II: ตัวที่ตายจากสกิลนี้ ไฟลามไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล | III: ตัวที่ตายจากสกิลนี้ ไฟลามไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_wildfire_1",
          "text": "ตัวที่ตายจากสกิลนี้ ไฟลามไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_wildfire_2",
          "text": "ตัวที่ตายจากสกิลนี้ ไฟลามไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_wildfire_3",
          "text": "ตัวที่ตายจากสกิลนี้ ไฟลามไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "reach": 200,
        "el": "fire",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_wildfire.png",
      "motif": {
        "shape": "fire",
        "color": "#ff9040"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/e6bd761da5b0.webp"
    },
    {
      "id": "frostbite",
      "itemIds": [
        "bl_rune_frostbite_1",
        "bl_rune_frostbite_2",
        "bl_rune_frostbite_3"
      ],
      "th": "รูนฟรอสต์",
      "en": "Frostbite Rune",
      "category": "proc",
      "on": "attack",
      "element": "water",
      "desc": "I: ร่ายแล้ว 30% ความเย็นแตกรอบเป้า ช้าลง · ตีฝูงแรงขึ้นราว 8% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 30% ความเย็นแตกรอบเป้า ช้าลง · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 30% ความเย็นแตกรอบเป้า ช้าลง · ตีฝูงแรงขึ้นราว 18% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_frostbite_1",
          "text": "ร่ายแล้ว 30% ความเย็นแตกรอบเป้า ช้าลง · ตีฝูงแรงขึ้นราว 8% เมื่อใส่ทุกสกิล",
          "s": 0.08
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_frostbite_2",
          "text": "ร่ายแล้ว 30% ความเย็นแตกรอบเป้า ช้าลง · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_frostbite_3",
          "text": "ร่ายแล้ว 30% ความเย็นแตกรอบเป้า ช้าลง · ตีฝูงแรงขึ้นราว 18% เมื่อใส่ทุกสกิล",
          "s": 0.18
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.3,
        "r": 160,
        "el": "water",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_frostbite.png",
      "motif": {
        "shape": "snowflake",
        "color": "#a8dcff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/c1999e905ea6.webp"
    },
    {
      "id": "venom",
      "itemIds": [
        "bl_rune_venom_1",
        "bl_rune_venom_2",
        "bl_rune_venom_3"
      ],
      "th": "รูนพิษซ้อน",
      "en": "Venom Stack Rune",
      "category": "proc",
      "on": "attack",
      "element": "poison",
      "desc": "I: ร่ายแล้วพิษซ้อนบนเป้า สูงสุด 5 ชั้น · ตีเป้าเดียวแรงขึ้นราว 6% เมื่อใส่ทุกสกิล | II: ร่ายแล้วพิษซ้อนบนเป้า สูงสุด 5 ชั้น · ตีเป้าเดียวแรงขึ้นราว 10% เมื่อใส่ทุกสกิล | III: ร่ายแล้วพิษซ้อนบนเป้า สูงสุด 5 ชั้น · ตีเป้าเดียวแรงขึ้นราว 15% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_venom_1",
          "text": "ร่ายแล้วพิษซ้อนบนเป้า สูงสุด 5 ชั้น · ตีเป้าเดียวแรงขึ้นราว 6% เมื่อใส่ทุกสกิล",
          "s": 0.06
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_venom_2",
          "text": "ร่ายแล้วพิษซ้อนบนเป้า สูงสุด 5 ชั้น · ตีเป้าเดียวแรงขึ้นราว 10% เมื่อใส่ทุกสกิล",
          "s": 0.1
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_venom_3",
          "text": "ร่ายแล้วพิษซ้อนบนเป้า สูงสุด 5 ชั้น · ตีเป้าเดียวแรงขึ้นราว 15% เมื่อใส่ทุกสกิล",
          "s": 0.15
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "dur": 6,
        "el": "poison",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_venom.png",
      "motif": {
        "shape": "drop-poison",
        "color": "#96e65a"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/04cb9f8ff139.webp"
    },
    {
      "id": "shade",
      "itemIds": [
        "bl_rune_shade_1",
        "bl_rune_shade_2",
        "bl_rune_shade_3"
      ],
      "th": "รูนเงาตีซ้ำ",
      "en": "Shade Echo Rune",
      "category": "proc",
      "on": "attack",
      "element": "shadow",
      "desc": "I: ร่ายแล้ว 30% เงาตีเป้าซ้ำ · ตีเป้าเดียวแรงขึ้นราว 6% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 30% เงาตีเป้าซ้ำ · ตีเป้าเดียวแรงขึ้นราว 10% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 30% เงาตีเป้าซ้ำ · ตีเป้าเดียวแรงขึ้นราว 15% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_shade_1",
          "text": "ร่ายแล้ว 30% เงาตีเป้าซ้ำ · ตีเป้าเดียวแรงขึ้นราว 6% เมื่อใส่ทุกสกิล",
          "s": 0.06
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_shade_2",
          "text": "ร่ายแล้ว 30% เงาตีเป้าซ้ำ · ตีเป้าเดียวแรงขึ้นราว 10% เมื่อใส่ทุกสกิล",
          "s": 0.1
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_shade_3",
          "text": "ร่ายแล้ว 30% เงาตีเป้าซ้ำ · ตีเป้าเดียวแรงขึ้นราว 15% เมื่อใส่ทุกสกิล",
          "s": 0.15
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.3,
        "delay": 0.28,
        "el": "shadow",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_shade.png",
      "motif": {
        "shape": "shadow",
        "color": "#be78ff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/7f08a9f3898c.webp"
    },
    {
      "id": "trap",
      "itemIds": [
        "bl_rune_trap_1",
        "bl_rune_trap_2",
        "bl_rune_trap_3"
      ],
      "th": "รูนกับดัก",
      "en": "Trap Rune",
      "category": "proc",
      "on": "attack",
      "element": "earth",
      "desc": "I: ร่ายแล้ววางกับดักที่จุดเล็ง (ทุก 5 วิ) · ตีฝูงแรงขึ้นราว 8% | II: ร่ายแล้ววางกับดักที่จุดเล็ง (ทุก 5 วิ) · ตีฝูงแรงขึ้นราว 13% | III: ร่ายแล้ววางกับดักที่จุดเล็ง (ทุก 5 วิ) · ตีฝูงแรงขึ้นราว 20%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_trap_1",
          "text": "ร่ายแล้ววางกับดักที่จุดเล็ง (ทุก 5 วิ) · ตีฝูงแรงขึ้นราว 8%",
          "s": 0.08
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_trap_2",
          "text": "ร่ายแล้ววางกับดักที่จุดเล็ง (ทุก 5 วิ) · ตีฝูงแรงขึ้นราว 13%",
          "s": 0.13
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_trap_3",
          "text": "ร่ายแล้ววางกับดักที่จุดเล็ง (ทุก 5 วิ) · ตีฝูงแรงขึ้นราว 20%",
          "s": 0.2
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "r": 150,
        "life": 8,
        "trigger": 95,
        "el": "earth",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_trap.png",
      "motif": {
        "shape": "trap",
        "color": "#ffcd6e"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/bf0b60142e2c.webp"
    },
    {
      "id": "spmeteor",
      "itemIds": [
        "bl_rune_spmeteor_1",
        "bl_rune_spmeteor_2",
        "bl_rune_spmeteor_3"
      ],
      "th": "รูนอุกกาบาตถล่ม",
      "en": "Meteor Proc Rune",
      "category": "spell",
      "on": "attack",
      "element": "fire",
      "desc": "I: ร่ายแล้ว 10% อุกกาบาตถล่มตกใส่เป้า · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 10% อุกกาบาตถล่มตกใส่เป้า · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 10% อุกกาบาตถล่มตกใส่เป้า · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_spmeteor_1",
          "text": "ร่ายแล้ว 10% อุกกาบาตถล่มตกใส่เป้า · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_spmeteor_2",
          "text": "ร่ายแล้ว 10% อุกกาบาตถล่มตกใส่เป้า · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_spmeteor_3",
          "text": "ร่ายแล้ว 10% อุกกาบาตถล่มตกใส่เป้า · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.1,
        "r": 220,
        "delay": 0.9,
        "el": "fire",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_spmeteor.png",
      "motif": {
        "shape": "meteor",
        "color": "#ff7a3c"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/adf7cff61751.webp"
    },
    {
      "id": "spthunder",
      "itemIds": [
        "bl_rune_spthunder_1",
        "bl_rune_spthunder_2",
        "bl_rune_spthunder_3"
      ],
      "th": "รูนสายฟ้าฟาด",
      "en": "Thunder Proc Rune",
      "category": "spell",
      "on": "attack",
      "element": "wind",
      "desc": "I: ร่ายแล้ว 10% สายฟ้าฟาดเป้าและตัวข้างๆ · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 10% สายฟ้าฟาดเป้าและตัวข้างๆ · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 10% สายฟ้าฟาดเป้าและตัวข้างๆ · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_spthunder_1",
          "text": "ร่ายแล้ว 10% สายฟ้าฟาดเป้าและตัวข้างๆ · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_spthunder_2",
          "text": "ร่ายแล้ว 10% สายฟ้าฟาดเป้าและตัวข้างๆ · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_spthunder_3",
          "text": "ร่ายแล้ว 10% สายฟ้าฟาดเป้าและตัวข้างๆ · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.1,
        "r": 160,
        "delay": 0.15,
        "el": "wind",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_spthunder.png",
      "motif": {
        "shape": "lightning",
        "color": "#ffe85a"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/2f72f9b17a79.webp"
    },
    {
      "id": "spfrost",
      "itemIds": [
        "bl_rune_spfrost_1",
        "bl_rune_spfrost_2",
        "bl_rune_spfrost_3"
      ],
      "th": "รูนวงน้ำแข็ง",
      "en": "Frost Nova Proc Rune",
      "category": "spell",
      "on": "attack",
      "element": "water",
      "desc": "I: ร่ายแล้ว 10% วงน้ำแข็งแตกรอบตัว มอนช้าลง · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 10% วงน้ำแข็งแตกรอบตัว มอนช้าลง · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 10% วงน้ำแข็งแตกรอบตัว มอนช้าลง · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_spfrost_1",
          "text": "ร่ายแล้ว 10% วงน้ำแข็งแตกรอบตัว มอนช้าลง · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_spfrost_2",
          "text": "ร่ายแล้ว 10% วงน้ำแข็งแตกรอบตัว มอนช้าลง · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_spfrost_3",
          "text": "ร่ายแล้ว 10% วงน้ำแข็งแตกรอบตัว มอนช้าลง · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.1,
        "r": 240,
        "delay": 0.25,
        "el": "water",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_spfrost.png",
      "motif": {
        "shape": "ice-ring",
        "color": "#8ce1ff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/570a113a7d9e.webp"
    },
    {
      "id": "spquake",
      "itemIds": [
        "bl_rune_spquake_1",
        "bl_rune_spquake_2",
        "bl_rune_spquake_3"
      ],
      "th": "รูนหินแหลมพสุธา",
      "en": "Quake Proc Rune",
      "category": "spell",
      "on": "attack",
      "element": "earth",
      "desc": "I: ร่ายแล้ว 10% หินแหลมพุ่งใต้เป้า · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 10% หินแหลมพุ่งใต้เป้า · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 10% หินแหลมพุ่งใต้เป้า · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_spquake_1",
          "text": "ร่ายแล้ว 10% หินแหลมพุ่งใต้เป้า · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_spquake_2",
          "text": "ร่ายแล้ว 10% หินแหลมพุ่งใต้เป้า · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_spquake_3",
          "text": "ร่ายแล้ว 10% หินแหลมพุ่งใต้เป้า · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.1,
        "r": 150,
        "delay": 0.2,
        "el": "earth",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_spquake.png",
      "motif": {
        "shape": "quake",
        "color": "#e6af64"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/518d417d0ea4.webp"
    },
    {
      "id": "spmagnus",
      "itemIds": [
        "bl_rune_spmagnus_1",
        "bl_rune_spmagnus_2",
        "bl_rune_spmagnus_3"
      ],
      "th": "รูนวงเวทแสงขับมาร",
      "en": "Magnus Proc Rune",
      "category": "spell",
      "on": "attack",
      "element": "holy",
      "desc": "I: ร่ายแล้ว 10% วงเวทแสงขับมารใต้เป้า · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 10% วงเวทแสงขับมารใต้เป้า · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 10% วงเวทแสงขับมารใต้เป้า · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_spmagnus_1",
          "text": "ร่ายแล้ว 10% วงเวทแสงขับมารใต้เป้า · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_spmagnus_2",
          "text": "ร่ายแล้ว 10% วงเวทแสงขับมารใต้เป้า · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_spmagnus_3",
          "text": "ร่ายแล้ว 10% วงเวทแสงขับมารใต้เป้า · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.1,
        "r": 240,
        "delay": 0.5,
        "el": "holy",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_spmagnus.png",
      "motif": {
        "shape": "holy-cross",
        "color": "#fff0be"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/99437beaf3ba.webp"
    },
    {
      "id": "spwhirl",
      "itemIds": [
        "bl_rune_spwhirl_1",
        "bl_rune_spwhirl_2",
        "bl_rune_spwhirl_3"
      ],
      "th": "รูนดาบพายุหมุน",
      "en": "Whirlwind Proc Rune",
      "category": "spell",
      "on": "attack",
      "element": null,
      "desc": "I: ร่ายแล้ว 10% ดาบพายุหมุนรอบตัว (ธาตุอาวุธ) · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 10% ดาบพายุหมุนรอบตัว (ธาตุอาวุธ) · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 10% ดาบพายุหมุนรอบตัว (ธาตุอาวุธ) · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_spwhirl_1",
          "text": "ร่ายแล้ว 10% ดาบพายุหมุนรอบตัว (ธาตุอาวุธ) · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_spwhirl_2",
          "text": "ร่ายแล้ว 10% ดาบพายุหมุนรอบตัว (ธาตุอาวุธ) · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_spwhirl_3",
          "text": "ร่ายแล้ว 10% ดาบพายุหมุนรอบตัว (ธาตุอาวุธ) · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.1,
        "r": 190,
        "delay": 0.15,
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_spwhirl.png",
      "motif": {
        "shape": "whirlwind",
        "color": "#d7e6f5"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/6e7ddd31bc9b.webp"
    },
    {
      "id": "splord",
      "itemIds": [
        "bl_rune_splord_1",
        "bl_rune_splord_2",
        "bl_rune_splord_3"
      ],
      "th": "รูนเจ้าแห่งอสนี",
      "en": "Storm Lord Proc Rune",
      "category": "spell",
      "on": "attack",
      "element": "wind",
      "desc": "I: ร่ายแล้ว 10% ฟ้าผ่าหลายลูกรอบเป้า · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 10% ฟ้าผ่าหลายลูกรอบเป้า · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 10% ฟ้าผ่าหลายลูกรอบเป้า · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_splord_1",
          "text": "ร่ายแล้ว 10% ฟ้าผ่าหลายลูกรอบเป้า · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_splord_2",
          "text": "ร่ายแล้ว 10% ฟ้าผ่าหลายลูกรอบเป้า · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_splord_3",
          "text": "ร่ายแล้ว 10% ฟ้าผ่าหลายลูกรอบเป้า · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.1,
        "r": 260,
        "delay": 0.4,
        "el": "wind",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_splord.png",
      "motif": {
        "shape": "storm",
        "color": "#96a0ff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/03ff7ffeb41d.webp"
    },
    {
      "id": "spshadow",
      "itemIds": [
        "bl_rune_spshadow_1",
        "bl_rune_spshadow_2",
        "bl_rune_spshadow_3"
      ],
      "th": "รูนอุกกาบาตเงา",
      "en": "Shadow Meteor Proc Rune",
      "category": "spell",
      "on": "attack",
      "element": "shadow",
      "desc": "I: ร่ายแล้ว 10% อุกกาบาตเงาตกรอบตัว · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล | II: ร่ายแล้ว 10% อุกกาบาตเงาตกรอบตัว · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล | III: ร่ายแล้ว 10% อุกกาบาตเงาตกรอบตัว · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_spshadow_1",
          "text": "ร่ายแล้ว 10% อุกกาบาตเงาตกรอบตัว · ตีฝูงแรงขึ้นราว 12% เมื่อใส่ทุกสกิล",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_spshadow_2",
          "text": "ร่ายแล้ว 10% อุกกาบาตเงาตกรอบตัว · ตีฝูงแรงขึ้นราว 20% เมื่อใส่ทุกสกิล",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_spshadow_3",
          "text": "ร่ายแล้ว 10% อุกกาบาตเงาตกรอบตัว · ตีฝูงแรงขึ้นราว 30% เมื่อใส่ทุกสกิล",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "p": 0.1,
        "r": 220,
        "delay": 0.5,
        "el": "shadow",
        "proc": true,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_spshadow.png",
      "motif": {
        "shape": "meteor-dark",
        "color": "#aa6eff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/555da84e7a24.webp"
    },
    {
      "id": "grenade",
      "itemIds": [
        "bl_rune_grenade_1",
        "bl_rune_grenade_2",
        "bl_rune_grenade_3"
      ],
      "th": "รูนระเบิดมือ",
      "en": "Grenade Rune",
      "category": "gun",
      "on": "attack",
      "element": "fire",
      "desc": "I: ยิงแล้ว 30% ปาระเบิดมือใส่เป้า ระเบิดเป็นวง ติดไฟ · ตีฝูงแรงขึ้นราว 14% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ | II: ยิงแล้ว 30% ปาระเบิดมือใส่เป้า ระเบิดเป็นวง ติดไฟ · ตีฝูงแรงขึ้นราว 22% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ | III: ยิงแล้ว 30% ปาระเบิดมือใส่เป้า ระเบิดเป็นวง ติดไฟ · ตีฝูงแรงขึ้นราว 34% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_grenade_1",
          "text": "ยิงแล้ว 30% ปาระเบิดมือใส่เป้า ระเบิดเป็นวง ติดไฟ · ตีฝูงแรงขึ้นราว 14% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ",
          "s": 0.14
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_grenade_2",
          "text": "ยิงแล้ว 30% ปาระเบิดมือใส่เป้า ระเบิดเป็นวง ติดไฟ · ตีฝูงแรงขึ้นราว 22% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ",
          "s": 0.22
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_grenade_3",
          "text": "ยิงแล้ว 30% ปาระเบิดมือใส่เป้า ระเบิดเป็นวง ติดไฟ · ตีฝูงแรงขึ้นราว 34% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ",
          "s": 0.34
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "gunslinger",
            "th": "มือปืน"
          },
          {
            "id": "c3_outlaw",
            "th": "มือปืนเที่ยงคืน"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "ปืนทุกชนิด"
      },
      "params": {
        "p": 0.3,
        "r": 160,
        "delay": 0.35,
        "el": "fire",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_grenade.png",
      "motif": {
        "shape": "grenade",
        "color": "#ff9646"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/078fe848913f.webp"
    },
    {
      "id": "ricochet",
      "itemIds": [
        "bl_rune_ricochet_1",
        "bl_rune_ricochet_2",
        "bl_rune_ricochet_3"
      ],
      "th": "รูนกระสุนชิ่ง",
      "en": "Ricochet Rune",
      "category": "gun",
      "on": "attack",
      "element": "neutral",
      "desc": "I: ยิงแล้ว 40% กระสุนชิ่งไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 13% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ | II: ยิงแล้ว 40% กระสุนชิ่งไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 21% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ | III: ยิงแล้ว 40% กระสุนชิ่งไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 32% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_ricochet_1",
          "text": "ยิงแล้ว 40% กระสุนชิ่งไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 13% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ",
          "s": 0.13
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_ricochet_2",
          "text": "ยิงแล้ว 40% กระสุนชิ่งไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 21% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ",
          "s": 0.21
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_ricochet_3",
          "text": "ยิงแล้ว 40% กระสุนชิ่งไปตัวข้างๆ · ตีฝูงแรงขึ้นราว 32% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนทุกแบบ",
          "s": 0.32
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "gunslinger",
            "th": "มือปืน"
          },
          {
            "id": "c3_outlaw",
            "th": "มือปืนเที่ยงคืน"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "ปืนทุกชนิด"
      },
      "params": {
        "p": 0.4,
        "reach": 280,
        "el": "neutral",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_ricochet.png",
      "motif": {
        "shape": "bullet-bounce",
        "color": "#ffe296"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/baaacd76fdc5.webp"
    },
    {
      "id": "hollow",
      "itemIds": [
        "bl_rune_hollow_1",
        "bl_rune_hollow_2",
        "bl_rune_hollow_3"
      ],
      "th": "รูนหัวกระสุนระเบิด",
      "en": "Hollow Point Rune",
      "category": "gun",
      "on": "attack",
      "element": "fire",
      "desc": "I: ยิงทุกครั้ง นัดแรกที่โดนแตกเป็นวงเล็ก · ตีฝูงแรงขึ้นราว 10% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก | II: ยิงทุกครั้ง นัดแรกที่โดนแตกเป็นวงเล็ก · ตีฝูงแรงขึ้นราว 16% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก | III: ยิงทุกครั้ง นัดแรกที่โดนแตกเป็นวงเล็ก · ตีฝูงแรงขึ้นราว 25% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_hollow_1",
          "text": "ยิงทุกครั้ง นัดแรกที่โดนแตกเป็นวงเล็ก · ตีฝูงแรงขึ้นราว 10% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก",
          "s": 0.1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_hollow_2",
          "text": "ยิงทุกครั้ง นัดแรกที่โดนแตกเป็นวงเล็ก · ตีฝูงแรงขึ้นราว 16% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก",
          "s": 0.16
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_hollow_3",
          "text": "ยิงทุกครั้ง นัดแรกที่โดนแตกเป็นวงเล็ก · ตีฝูงแรงขึ้นราว 25% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก",
          "s": 0.25
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "gunslinger",
            "th": "มือปืน"
          },
          {
            "id": "c3_outlaw",
            "th": "มือปืนเที่ยงคืน"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "ปืนพก"
      },
      "params": {
        "p": 1,
        "r": 110,
        "el": "fire",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_hollow.png",
      "motif": {
        "shape": "bullet-burst",
        "color": "#ffbe5a"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/a52e87a051f7.webp"
    },
    {
      "id": "duel",
      "itemIds": [
        "bl_rune_duel_1",
        "bl_rune_duel_2",
        "bl_rune_duel_3"
      ],
      "th": "รูนดวลปืน",
      "en": "Duel Rune",
      "category": "gun",
      "on": "attack",
      "element": "neutral",
      "desc": "I: ยิงเป้าเดิมติดกัน 6 ครั้ง นัดที่ 6 เป็นนัดตัดสิน · ตีเป้าเดียวแรงขึ้นราว 9% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก | II: ยิงเป้าเดิมติดกัน 6 ครั้ง นัดที่ 6 เป็นนัดตัดสิน · ตีเป้าเดียวแรงขึ้นราว 14% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก | III: ยิงเป้าเดิมติดกัน 6 ครั้ง นัดที่ 6 เป็นนัดตัดสิน · ตีเป้าเดียวแรงขึ้นราว 22% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_duel_1",
          "text": "ยิงเป้าเดิมติดกัน 6 ครั้ง นัดที่ 6 เป็นนัดตัดสิน · ตีเป้าเดียวแรงขึ้นราว 9% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก",
          "s": 0.09
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_duel_2",
          "text": "ยิงเป้าเดิมติดกัน 6 ครั้ง นัดที่ 6 เป็นนัดตัดสิน · ตีเป้าเดียวแรงขึ้นราว 14% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก",
          "s": 0.14
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_duel_3",
          "text": "ยิงเป้าเดิมติดกัน 6 ครั้ง นัดที่ 6 เป็นนัดตัดสิน · ตีเป้าเดียวแรงขึ้นราว 22% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือปืนพก",
          "s": 0.22
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "gunslinger",
            "th": "มือปืน"
          },
          {
            "id": "c3_outlaw",
            "th": "มือปืนเที่ยงคืน"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "ปืนพก"
      },
      "params": {
        "el": "neutral",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_duel.png",
      "motif": {
        "shape": "pistol",
        "color": "#fff5d2"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/0733b3285d64.webp"
    },
    {
      "id": "dragon",
      "itemIds": [
        "bl_rune_dragon_1",
        "bl_rune_dragon_2",
        "bl_rune_dragon_3"
      ],
      "th": "รูนลูกปรายเพลิง",
      "en": "Dragon Breath Rune",
      "category": "gun",
      "on": "attack",
      "element": "fire",
      "desc": "I: ยิงทุกครั้ง ไฟพ่นหน้าปืนเป็นกรวย ติดไฟ · ตีฝูงแรงขึ้นราว 16% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง | II: ยิงทุกครั้ง ไฟพ่นหน้าปืนเป็นกรวย ติดไฟ · ตีฝูงแรงขึ้นราว 26% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง | III: ยิงทุกครั้ง ไฟพ่นหน้าปืนเป็นกรวย ติดไฟ · ตีฝูงแรงขึ้นราว 40% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_dragon_1",
          "text": "ยิงทุกครั้ง ไฟพ่นหน้าปืนเป็นกรวย ติดไฟ · ตีฝูงแรงขึ้นราว 16% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
          "s": 0.16
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_dragon_2",
          "text": "ยิงทุกครั้ง ไฟพ่นหน้าปืนเป็นกรวย ติดไฟ · ตีฝูงแรงขึ้นราว 26% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
          "s": 0.26
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_dragon_3",
          "text": "ยิงทุกครั้ง ไฟพ่นหน้าปืนเป็นกรวย ติดไฟ · ตีฝูงแรงขึ้นราว 40% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
          "s": 0.4
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "gunslinger",
            "th": "มือปืน"
          },
          {
            "id": "c3_outlaw",
            "th": "มือปืนเที่ยงคืน"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "ลูกซอง"
      },
      "params": {
        "p": 1,
        "r": 260,
        "arc": 0.6,
        "el": "fire",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_dragon.png",
      "motif": {
        "shape": "cone-fire",
        "color": "#ff7832"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/d66fe9f9af97.webp"
    },
    {
      "id": "barrel",
      "itemIds": [
        "bl_rune_barrel_1",
        "bl_rune_barrel_2",
        "bl_rune_barrel_3"
      ],
      "th": "รูนสองลำกล้อง",
      "en": "Double Barrel Rune",
      "category": "gun",
      "on": "attack",
      "element": "neutral",
      "desc": "I: ยิงแล้ว 35% ลำกล้องที่สองยิงตามใส่เป้า · ตีเป้าเดียวแรงขึ้นราว 12% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง | II: ยิงแล้ว 35% ลำกล้องที่สองยิงตามใส่เป้า · ตีเป้าเดียวแรงขึ้นราว 20% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง | III: ยิงแล้ว 35% ลำกล้องที่สองยิงตามใส่เป้า · ตีเป้าเดียวแรงขึ้นราว 30% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_barrel_1",
          "text": "ยิงแล้ว 35% ลำกล้องที่สองยิงตามใส่เป้า · ตีเป้าเดียวแรงขึ้นราว 12% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_barrel_2",
          "text": "ยิงแล้ว 35% ลำกล้องที่สองยิงตามใส่เป้า · ตีเป้าเดียวแรงขึ้นราว 20% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_barrel_3",
          "text": "ยิงแล้ว 35% ลำกล้องที่สองยิงตามใส่เป้า · ตีเป้าเดียวแรงขึ้นราว 30% เมื่อใส่ทุกสกิลปืน · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "gunslinger",
            "th": "มือปืน"
          },
          {
            "id": "c3_outlaw",
            "th": "มือปืนเที่ยงคืน"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "ลูกซอง"
      },
      "params": {
        "p": 0.35,
        "delay": 0.15,
        "el": "neutral",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_barrel.png",
      "motif": {
        "shape": "double-barrel",
        "color": "#e6e6f0"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/f0c87ed115f1.webp"
    },
    {
      "id": "recoil",
      "itemIds": [
        "bl_rune_recoil_1",
        "bl_rune_recoil_2",
        "bl_rune_recoil_3"
      ],
      "th": "รูนแรงถีบ",
      "en": "Recoil Rune",
      "category": "gun",
      "on": "attack",
      "element": "neutral",
      "desc": "I: ยิงโดนมอนในระยะ 160 มอนถอยหลัง เรารับดาเมจลดลง 8% นาน 2 วิ · ใช้ได้เฉพาะสายปืน ถือลูกซอง | II: ยิงโดนมอนในระยะ 160 มอนถอยหลัง เรารับดาเมจลดลง 12% นาน 2 วิ · ใช้ได้เฉพาะสายปืน ถือลูกซอง | III: ยิงโดนมอนในระยะ 160 มอนถอยหลัง เรารับดาเมจลดลง 16% นาน 2 วิ · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_recoil_1",
          "text": "ยิงโดนมอนในระยะ 160 มอนถอยหลัง เรารับดาเมจลดลง 8% นาน 2 วิ · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
          "g": 0.08
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_recoil_2",
          "text": "ยิงโดนมอนในระยะ 160 มอนถอยหลัง เรารับดาเมจลดลง 12% นาน 2 วิ · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
          "g": 0.12
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_recoil_3",
          "text": "ยิงโดนมอนในระยะ 160 มอนถอยหลัง เรารับดาเมจลดลง 16% นาน 2 วิ · ใช้ได้เฉพาะสายปืน ถือลูกซอง",
          "g": 0.16
        }
      ],
      "roll": {
        "bonus": "g",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "gunslinger",
            "th": "มือปืน"
          },
          {
            "id": "c3_outlaw",
            "th": "มือปืนเที่ยงคืน"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "ลูกซอง"
      },
      "params": {
        "r": 160,
        "dur": 2,
        "kb": 80,
        "el": "neutral",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_recoil.png",
      "motif": {
        "shape": "kick",
        "color": "#c8dcff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/3478be25b225.webp"
    },
    {
      "id": "icestorm",
      "itemIds": [
        "bl_rune_icestorm_1",
        "bl_rune_icestorm_2",
        "bl_rune_icestorm_3"
      ],
      "th": "รูนพายุคลั่ง",
      "en": "Ice Storm Rune",
      "category": "ice",
      "on": "any",
      "element": "water",
      "desc": "I: พายุหิมะตีตัวที่ติดเย็นเฉียบแรงขึ้น 20% · วงใหญ่ขึ้น 10% | II: พายุหิมะตีตัวที่ติดเย็นเฉียบแรงขึ้น 30% · วงใหญ่ขึ้น 15% | III: พายุหิมะตีตัวที่ติดเย็นเฉียบแรงขึ้น 40% · วงใหญ่ขึ้น 20%",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_icestorm_1",
          "text": "พายุหิมะตีตัวที่ติดเย็นเฉียบแรงขึ้น 20% · วงใหญ่ขึ้น 10%",
          "k": 0.2,
          "a": 1.1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_icestorm_2",
          "text": "พายุหิมะตีตัวที่ติดเย็นเฉียบแรงขึ้น 30% · วงใหญ่ขึ้น 15%",
          "k": 0.3,
          "a": 1.15
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_icestorm_3",
          "text": "พายุหิมะตีตัวที่ติดเย็นเฉียบแรงขึ้น 40% · วงใหญ่ขึ้น 20%",
          "k": 0.4,
          "a": 1.2
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล"
      ],
      "who": {
        "classes": [
          {
            "id": "icemage",
            "th": "จอมเวทน้ำแข็ง"
          },
          {
            "id": "c3_winterlord",
            "th": "จ้าวเหมันต์"
          }
        ],
        "skills": [
          {
            "id": "im_blizzard",
            "th": "พายุหิมะ"
          }
        ],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "el": "water",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_icestorm.png",
      "motif": {
        "shape": "blizzard",
        "color": "#aae1ff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/4843a86632aa.webp"
    },
    {
      "id": "icelance",
      "itemIds": [
        "bl_rune_icelance_1",
        "bl_rune_icelance_2",
        "bl_rune_icelance_3"
      ],
      "th": "รูนหอกเยือกแข็ง",
      "en": "Ice Lance Rune",
      "category": "ice",
      "on": "any",
      "element": "water",
      "desc": "I: หอกธารน้ำแข็งกว้างขึ้น 25% · ทุกตัวที่โดนติดเย็นเฉียบ 1 ชั้น | II: หอกธารน้ำแข็งกว้างขึ้น 40% · ทุกตัวที่โดนติดเย็นเฉียบ 1 ชั้น | III: หอกธารน้ำแข็งกว้างขึ้น 60% · ทุกตัวที่โดนติดเย็นเฉียบ 1 ชั้น",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_icelance_1",
          "text": "หอกธารน้ำแข็งกว้างขึ้น 25% · ทุกตัวที่โดนติดเย็นเฉียบ 1 ชั้น",
          "a": 1.25
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_icelance_2",
          "text": "หอกธารน้ำแข็งกว้างขึ้น 40% · ทุกตัวที่โดนติดเย็นเฉียบ 1 ชั้น",
          "a": 1.4
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_icelance_3",
          "text": "หอกธารน้ำแข็งกว้างขึ้น 60% · ทุกตัวที่โดนติดเย็นเฉียบ 1 ชั้น",
          "a": 1.6
        }
      ],
      "roll": {
        "bonus": "a",
        "bonusMode": "up"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล"
      ],
      "who": {
        "classes": [
          {
            "id": "icemage",
            "th": "จอมเวทน้ำแข็ง"
          },
          {
            "id": "c3_winterlord",
            "th": "จ้าวเหมันต์"
          }
        ],
        "skills": [
          {
            "id": "im_lance",
            "th": "หอกธารน้ำแข็ง"
          }
        ],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "el": "water",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_icelance.png",
      "motif": {
        "shape": "lance",
        "color": "#96ebff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/755d697e0734.webp"
    },
    {
      "id": "icecrack",
      "itemIds": [
        "bl_rune_icecrack_1",
        "bl_rune_icecrack_2",
        "bl_rune_icecrack_3"
      ],
      "th": "รูนผลึกร้าว",
      "en": "Ice Crack Rune",
      "category": "ice",
      "on": "any",
      "element": "water",
      "desc": "I: ผลึกระเบิดทุบตัวที่ติดเย็นเฉียบครบ 3 ชั้นได้ด้วยแม้ยังไม่แข็ง ดาเมจ 50% ของผลึกระเบิด | II: ผลึกระเบิดทุบตัวที่ติดเย็นเฉียบครบ 3 ชั้นได้ด้วยแม้ยังไม่แข็ง ดาเมจ 60% ของผลึกระเบิด | III: ผลึกระเบิดทุบตัวที่ติดเย็นเฉียบครบ 3 ชั้นได้ด้วยแม้ยังไม่แข็ง ดาเมจ 70% ของผลึกระเบิด",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_icecrack_1",
          "text": "ผลึกระเบิดทุบตัวที่ติดเย็นเฉียบครบ 3 ชั้นได้ด้วยแม้ยังไม่แข็ง ดาเมจ 50% ของผลึกระเบิด",
          "k": 0.5
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_icecrack_2",
          "text": "ผลึกระเบิดทุบตัวที่ติดเย็นเฉียบครบ 3 ชั้นได้ด้วยแม้ยังไม่แข็ง ดาเมจ 60% ของผลึกระเบิด",
          "k": 0.6
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_icecrack_3",
          "text": "ผลึกระเบิดทุบตัวที่ติดเย็นเฉียบครบ 3 ชั้นได้ด้วยแม้ยังไม่แข็ง ดาเมจ 70% ของผลึกระเบิด",
          "k": 0.7
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล"
      ],
      "who": {
        "classes": [
          {
            "id": "icemage",
            "th": "จอมเวทน้ำแข็ง"
          },
          {
            "id": "c3_winterlord",
            "th": "จ้าวเหมันต์"
          }
        ],
        "skills": [
          {
            "id": "im_burst",
            "th": "ผลึกระเบิด"
          }
        ],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "el": "water",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_icecrack.png",
      "motif": {
        "shape": "crystal",
        "color": "#d2f0ff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/b0318122e100.webp"
    },
    {
      "id": "iceshatter",
      "itemIds": [
        "bl_rune_iceshatter_1",
        "bl_rune_iceshatter_2",
        "bl_rune_iceshatter_3"
      ],
      "th": "รูนแตกลึก",
      "en": "Deep Shatter Rune",
      "category": "ice",
      "on": "any",
      "element": "water",
      "desc": "I: ทุบน้ำแข็งแรงขึ้น 15% · เศษน้ำแข็งเพิ่ม 1 ชิ้น | II: ทุบน้ำแข็งแรงขึ้น 25% · เศษน้ำแข็งเพิ่ม 1 ชิ้น | III: ทุบน้ำแข็งแรงขึ้น 35% · เศษน้ำแข็งเพิ่ม 2 ชิ้น",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_iceshatter_1",
          "text": "ทุบน้ำแข็งแรงขึ้น 15% · เศษน้ำแข็งเพิ่ม 1 ชิ้น",
          "k": 0.15,
          "x": 1
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_iceshatter_2",
          "text": "ทุบน้ำแข็งแรงขึ้น 25% · เศษน้ำแข็งเพิ่ม 1 ชิ้น",
          "k": 0.25,
          "x": 1
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_iceshatter_3",
          "text": "ทุบน้ำแข็งแรงขึ้น 35% · เศษน้ำแข็งเพิ่ม 2 ชิ้น",
          "k": 0.35,
          "x": 2
        }
      ],
      "roll": {
        "bonus": "k",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: ทุกสกิล",
        "สกิลติดตัว (เฉพาะทุบน้ำแข็ง)"
      ],
      "who": {
        "classes": [
          {
            "id": "icemage",
            "th": "จอมเวทน้ำแข็ง"
          },
          {
            "id": "c3_winterlord",
            "th": "จ้าวเหมันต์"
          }
        ],
        "skills": [
          {
            "id": "im_shatter",
            "th": "ทุบน้ำแข็ง"
          }
        ],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "el": "water",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_iceshatter.png",
      "motif": {
        "shape": "shatter",
        "color": "#78beff"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/c1ad57ab3f51.webp"
    },
    {
      "id": "lavapool",
      "itemIds": [
        "bl_rune_lavapool_1",
        "bl_rune_lavapool_2",
        "bl_rune_lavapool_3"
      ],
      "th": "รูนบ่อลาวา",
      "en": "Lava Pool Rune",
      "category": "fire",
      "on": "attack",
      "element": "fire",
      "desc": "I: ร่ายแล้ว 30% ทิ้งบ่อลาวาใต้เป้า 3 วิ ตัวที่ยืนในบ่อติดเผา · ตีฝูงแรงขึ้นราว 14% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ | II: ร่ายแล้ว 30% ทิ้งบ่อลาวาใต้เป้า 3 วิ ตัวที่ยืนในบ่อติดเผา · ตีฝูงแรงขึ้นราว 22% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ | III: ร่ายแล้ว 30% ทิ้งบ่อลาวาใต้เป้า 3 วิ ตัวที่ยืนในบ่อติดเผา · ตีฝูงแรงขึ้นราว 34% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_lavapool_1",
          "text": "ร่ายแล้ว 30% ทิ้งบ่อลาวาใต้เป้า 3 วิ ตัวที่ยืนในบ่อติดเผา · ตีฝูงแรงขึ้นราว 14% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ",
          "s": 0.14
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_lavapool_2",
          "text": "ร่ายแล้ว 30% ทิ้งบ่อลาวาใต้เป้า 3 วิ ตัวที่ยืนในบ่อติดเผา · ตีฝูงแรงขึ้นราว 22% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ",
          "s": 0.22
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_lavapool_3",
          "text": "ร่ายแล้ว 30% ทิ้งบ่อลาวาใต้เป้า 3 วิ ตัวที่ยืนในบ่อติดเผา · ตีฝูงแรงขึ้นราว 34% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ",
          "s": 0.34
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "firemage",
            "th": "จอมเวทไฟ"
          },
          {
            "id": "c3_starcore",
            "th": "จอมเวทดาวฤกษ์"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "คทาหรือออร์บ"
      },
      "params": {
        "p": 0.3,
        "r": 130,
        "dur": 3,
        "el": "fire",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_lavapool.png",
      "motif": {
        "shape": "lava",
        "color": "#ff6e28"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/698796b5bfbb.webp"
    },
    {
      "id": "flarejump",
      "itemIds": [
        "bl_rune_flarejump_1",
        "bl_rune_flarejump_2",
        "bl_rune_flarejump_3"
      ],
      "th": "รูนเปลวกระโดด",
      "en": "Flare Jump Rune",
      "category": "fire",
      "on": "attack",
      "element": "fire",
      "desc": "I: ร่ายแล้ว 40% เปลวไฟกระโดดจากเป้าไปตัวข้างๆ ติดเผา · ตีฝูงแรงขึ้นราว 13% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ | II: ร่ายแล้ว 40% เปลวไฟกระโดดจากเป้าไปตัวข้างๆ ติดเผา · ตีฝูงแรงขึ้นราว 21% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ | III: ร่ายแล้ว 40% เปลวไฟกระโดดจากเป้าไปตัวข้างๆ ติดเผา · ตีฝูงแรงขึ้นราว 32% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_flarejump_1",
          "text": "ร่ายแล้ว 40% เปลวไฟกระโดดจากเป้าไปตัวข้างๆ ติดเผา · ตีฝูงแรงขึ้นราว 13% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ",
          "s": 0.13
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_flarejump_2",
          "text": "ร่ายแล้ว 40% เปลวไฟกระโดดจากเป้าไปตัวข้างๆ ติดเผา · ตีฝูงแรงขึ้นราว 21% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ",
          "s": 0.21
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_flarejump_3",
          "text": "ร่ายแล้ว 40% เปลวไฟกระโดดจากเป้าไปตัวข้างๆ ติดเผา · ตีฝูงแรงขึ้นราว 32% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทาหรือออร์บ",
          "s": 0.32
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "firemage",
            "th": "จอมเวทไฟ"
          },
          {
            "id": "c3_starcore",
            "th": "จอมเวทดาวฤกษ์"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "คทาหรือออร์บ"
      },
      "params": {
        "p": 0.4,
        "reach": 260,
        "el": "fire",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_flarejump.png",
      "motif": {
        "shape": "flare",
        "color": "#ffaa3c"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/4d1a5d5b40f2.webp"
    },
    {
      "id": "minimeteor",
      "itemIds": [
        "bl_rune_minimeteor_1",
        "bl_rune_minimeteor_2",
        "bl_rune_minimeteor_3"
      ],
      "th": "รูนดาวตกเล็ก",
      "en": "Mini Meteor Rune",
      "category": "fire",
      "on": "attack",
      "element": "fire",
      "desc": "I: ร่ายแล้ว 25% อุกกาบาตลูกเล็กตกใส่เป้า ระเบิดเป็นวง ติดเผา · แรงขึ้นราว 12% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทา | II: ร่ายแล้ว 25% อุกกาบาตลูกเล็กตกใส่เป้า ระเบิดเป็นวง ติดเผา · แรงขึ้นราว 20% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทา | III: ร่ายแล้ว 25% อุกกาบาตลูกเล็กตกใส่เป้า ระเบิดเป็นวง ติดเผา · แรงขึ้นราว 30% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทา",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_minimeteor_1",
          "text": "ร่ายแล้ว 25% อุกกาบาตลูกเล็กตกใส่เป้า ระเบิดเป็นวง ติดเผา · แรงขึ้นราว 12% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทา",
          "s": 0.12
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_minimeteor_2",
          "text": "ร่ายแล้ว 25% อุกกาบาตลูกเล็กตกใส่เป้า ระเบิดเป็นวง ติดเผา · แรงขึ้นราว 20% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทา",
          "s": 0.2
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_minimeteor_3",
          "text": "ร่ายแล้ว 25% อุกกาบาตลูกเล็กตกใส่เป้า ระเบิดเป็นวง ติดเผา · แรงขึ้นราว 30% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือคทา",
          "s": 0.3
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "firemage",
            "th": "จอมเวทไฟ"
          },
          {
            "id": "c3_starcore",
            "th": "จอมเวทดาวฤกษ์"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "คทา"
      },
      "params": {
        "p": 0.25,
        "r": 140,
        "delay": 0.45,
        "el": "fire",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_minimeteor.png",
      "motif": {
        "shape": "meteor-sm",
        "color": "#ff5a28"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/ffa99db68be2.webp"
    },
    {
      "id": "firefan",
      "itemIds": [
        "bl_rune_firefan_1",
        "bl_rune_firefan_2",
        "bl_rune_firefan_3"
      ],
      "th": "รูนพัดเพลิง",
      "en": "Fire Fan Rune",
      "category": "fire",
      "on": "attack",
      "element": "fire",
      "desc": "I: ร่ายทุกครั้ง ไฟพัดเป็นกรวยไปทางเป้า ติดเผา · ตีฝูงแรงขึ้นราว 16% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือออร์บ | II: ร่ายทุกครั้ง ไฟพัดเป็นกรวยไปทางเป้า ติดเผา · ตีฝูงแรงขึ้นราว 26% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือออร์บ | III: ร่ายทุกครั้ง ไฟพัดเป็นกรวยไปทางเป้า ติดเผา · ตีฝูงแรงขึ้นราว 40% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือออร์บ",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_firefan_1",
          "text": "ร่ายทุกครั้ง ไฟพัดเป็นกรวยไปทางเป้า ติดเผา · ตีฝูงแรงขึ้นราว 16% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือออร์บ",
          "s": 0.16
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_firefan_2",
          "text": "ร่ายทุกครั้ง ไฟพัดเป็นกรวยไปทางเป้า ติดเผา · ตีฝูงแรงขึ้นราว 26% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือออร์บ",
          "s": 0.26
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_firefan_3",
          "text": "ร่ายทุกครั้ง ไฟพัดเป็นกรวยไปทางเป้า ติดเผา · ตีฝูงแรงขึ้นราว 40% เมื่อใส่ทุกสกิลไฟ · ใช้ได้เฉพาะสายจอมเวทไฟ ถือออร์บ",
          "s": 0.4
        }
      ],
      "roll": {
        "bonus": "s",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": [
          {
            "id": "firemage",
            "th": "จอมเวทไฟ"
          },
          {
            "id": "c3_starcore",
            "th": "จอมเวทดาวฤกษ์"
          }
        ],
        "skills": [],
        "excludeSkills": [],
        "weapon": "ออร์บ"
      },
      "params": {
        "p": 1,
        "r": 240,
        "arc": 0.55,
        "el": "fire",
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_firefan.png",
      "motif": {
        "shape": "fan-fire",
        "color": "#ff8c32"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/312afed016f5.webp"
    },
    {
      "id": "apierce",
      "itemIds": [
        "bl_rune_apierce_1",
        "bl_rune_apierce_2",
        "bl_rune_apierce_3"
      ],
      "th": "รูนเจาะเกราะ",
      "en": "Armor Pierce Rune",
      "category": "pierce",
      "on": "attack",
      "element": null,
      "desc": "I: เจาะเกราะ 15% (สกิลกาย) · นับในเพดานโบนัส +50% ต่อฮิต | II: เจาะเกราะ 25% (สกิลกาย) · นับในเพดานโบนัส +50% ต่อฮิต | III: เจาะเกราะ 35% (สกิลกาย) · นับในเพดานโบนัส +50% ต่อฮิต",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_apierce_1",
          "text": "เจาะเกราะ 15% (สกิลกาย) · นับในเพดานโบนัส +50% ต่อฮิต",
          "v": 15
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_apierce_2",
          "text": "เจาะเกราะ 25% (สกิลกาย) · นับในเพดานโบนัส +50% ต่อฮิต",
          "v": 25
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_apierce_3",
          "text": "เจาะเกราะ 35% (สกิลกาย) · นับในเพดานโบนัส +50% ต่อฮิต",
          "v": 35
        }
      ],
      "roll": {
        "bonus": "v",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_apierce.png",
      "motif": {
        "shape": "armor-break",
        "color": "#cfd8dc"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/a30fc83d0f26.webp"
    },
    {
      "id": "wpierce",
      "itemIds": [
        "bl_rune_wpierce_1",
        "bl_rune_wpierce_2",
        "bl_rune_wpierce_3"
      ],
      "th": "รูนเจาะเวท",
      "en": "Magic Pierce Rune",
      "category": "pierce",
      "on": "attack",
      "element": null,
      "desc": "I: เจาะเวท 15% (สกิลเวท) · นับในเพดานโบนัส +50% ต่อฮิต | II: เจาะเวท 25% (สกิลเวท) · นับในเพดานโบนัส +50% ต่อฮิต | III: เจาะเวท 35% (สกิลเวท) · นับในเพดานโบนัส +50% ต่อฮิต",
      "tiers": [
        {
          "tier": 1,
          "roman": "I",
          "itemId": "bl_rune_wpierce_1",
          "text": "เจาะเวท 15% (สกิลเวท) · นับในเพดานโบนัส +50% ต่อฮิต",
          "v": 15
        },
        {
          "tier": 2,
          "roman": "II",
          "itemId": "bl_rune_wpierce_2",
          "text": "เจาะเวท 25% (สกิลเวท) · นับในเพดานโบนัส +50% ต่อฮิต",
          "v": 25
        },
        {
          "tier": 3,
          "roman": "III",
          "itemId": "bl_rune_wpierce_3",
          "text": "เจาะเวท 35% (สกิลเวท) · นับในเพดานโบนัส +50% ต่อฮิต",
          "v": 35
        }
      ],
      "roll": {
        "bonus": "v",
        "bonusMode": "mul"
      },
      "rollRange": [
        -0.25,
        0.1
      ],
      "slots": [
        "ช่องสกิล: สกิลโจมตี"
      ],
      "who": {
        "classes": "all",
        "skills": [],
        "excludeSkills": [],
        "weapon": null
      },
      "params": {
        "proc": false,
        "s2": true
      },
      "clash": null,
      "autoNoTrigger": false,
      "source": "กล่องรูน (bl_runebox) / ดรอป Season 2",
      "icon": "assets/shop/bl_rune_wpierce.png",
      "motif": {
        "shape": "magic-break",
        "color": "#b39ddb"
      },
      "iconUrl": "https://cdn.nightcamp.app/cas/4736756d2dcf.webp"
    }
  ]
};
