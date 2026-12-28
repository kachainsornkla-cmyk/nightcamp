/* data-rune-borders.js — Nightcamp Rune Roll & Border/Grade Rules
 * Verified directly from game_db/scripts/cas/:
 *   - 10070fe45791.js (bl_runes.js) lines 21-103, 158-225, 806-808
 *   - 4d433df6c855.js (bl_runes.js copy) lines 158-225
 *   - 39a78cdb81fe.js (online/runepouch.js) lines 1-4, 46-112
 *   - 3501bbc89015.js (central market runeMark) line 648
 *   - 949fb30e9f23.js (storage/bag runeMark) line 172
 *
 * NOTE: The game has EXACTLY 3 rune border/grade tiers: ทอง (gold), ปกติ (plain), ต่ำ (grey).
 * There is no red/purple/blue border tier for skill runes in the client code.
 */
(function () {
  'use strict';

  const RUNE_ROLL = {
    lo: -0.25,     // worst roll (-25%)
    hi: 0.10,      // best roll (+10%)
    luck: 0.10,    // 10% chance to land in [luckLo, hi]
    luckLo: 0.05,  // lucky floor (+5%, exact gold cutoff)
    merge: 0.10,   // 10% chance per roll on merge to re-roll in [mean, hi]
  };

  const RUNE_COST = {
    merge: [0, 0, 2000, 10000],     // 3x tier t-1 -> 1x tier t (I->II: 2,000, II->III: 10,000)
    unsock: [0, 500, 2000, 8000],   // remove rune from skill slot (I: 500, II: 2,000, III: 8,000)
    reroll: [0, 0, 0, 30000],       // 3x tier III -> 1x tier III fresh rolls (Papa Moo)
  };

  const EPS = 1e-9;

  // Ordered best -> worst
  const TIERS = [
    {
      key: 'gold',
      label: 'ทอง',
      minRoll: 0.05,
      maxRoll: 0.10,
      minPct: 5,
      maxPct: 10,
      oddsPct: 10,
      oddsFraction: '1 / 10 (10%)',
      conditionText: 'q ≥ +5% (ถึง +10%)',
      color: '#a86c00',
      borderHex: '#a86c00',
      bgHex: '#ffeec2',
      badgeBg: '#ffeec2',
      badgeBorder: '#a86c0055',
      darkTextHex: '#ffd166',
      darkBgHex: 'rgba(255, 209, 102, 0.16)',
      darkBorderHex: 'rgba(255, 209, 102, 0.55)',
    },
    {
      key: 'plain',
      label: 'ปกติ',
      minRoll: 0,
      maxRoll: 0.05,
      minPct: 0,
      maxPct: 5,
      oddsPct: 15,
      oddsFraction: '3 / 20 (15%)',
      conditionText: '0% ≤ q < +5%',
      color: '#2f7d45',
      borderHex: '#2f7d45',
      bgHex: '#e2f4e5',
      badgeBg: '#e2f4e5',
      badgeBorder: '#2f7d4555',
      darkTextHex: '#5eead4',
      darkBgHex: 'rgba(47, 125, 69, 0.22)',
      darkBorderHex: 'rgba(94, 234, 212, 0.45)',
    },
    {
      key: 'grey',
      label: 'ต่ำ',
      minRoll: -0.25,
      maxRoll: 0,
      minPct: -25,
      maxPct: 0,
      oddsPct: 75,
      oddsFraction: '3 / 4 (75%)',
      conditionText: '-25% ≤ q < 0%',
      color: '#6b7080',
      borderHex: '#6b7080',
      bgHex: '#e8eaef',
      badgeBg: '#e8eaef',
      badgeBorder: '#6b708055',
      darkTextHex: '#cbd5e1',
      darkBgHex: 'rgba(107, 112, 128, 0.22)',
      darkBorderHex: 'rgba(148, 163, 184, 0.40)',
    },
  ];

  // Helper: apply exact game rolled() formula from bl_runes.js lines 166-172
  function rolledValue(base, q, mode, side) {
    if (!(base > 0 || base < 0)) return base;
    const f = side === 'bad' ? 1 - (q || 0) : 1 + (q || 0);
    return mode === 'mul' ? base * f : 1 + (base - 1) * f;
  }

  // Exact cutoffs [minVal, plainVal, goldVal, maxVal] for a rune field given base, mode, side
  function cutoffsForBase(base, mode, side) {
    const at = (q) => rolledValue(base, q, mode || 'mul', side || 'bonus');
    return {
      base,
      mode: mode || 'mul',
      side: side || 'bonus',
      min: at(RUNE_ROLL.lo),         // q = -0.25
      plain: at(0),                  // q = 0
      gold: at(RUNE_ROLL.luckLo),    // q = +0.05
      max: at(RUNE_ROLL.hi),         // q = +0.10
    };
  }

  // Grade a raw roll decimal q in [-0.25, +0.10] (matches rollGrade in bl_runes.js:219-224)
  function gradeFromRoll(q) {
    if (q == null || Number.isNaN(Number(q))) {
      return {
        label: 'คงที่',
        key: 'fixed',
        pct: null,
        q: null,
        oddsPct: null,
        color: '#64748b',
        borderHex: '#64748b',
        bgHex: '#e2e8f0',
        darkTextHex: '#cbd5e1',
        darkBgHex: 'rgba(100, 116, 139, 0.2)',
        darkBorderHex: 'rgba(148, 163, 184, 0.35)',
        nextCutoffRoll: null,
        nextCutoffLabel: null,
      };
    }
    const nq = Number(q);
    let tier;
    let nextCutoffRoll = null;
    let nextCutoffLabel = null;
    if (nq >= RUNE_ROLL.luckLo - EPS) {
      tier = TIERS[0]; // gold
      nextCutoffRoll = nq < RUNE_ROLL.hi - EPS ? RUNE_ROLL.hi : null;
      nextCutoffLabel = nextCutoffRoll != null ? 'สูงสุด' : null;
    } else if (nq >= -EPS) {
      tier = TIERS[1]; // plain
      nextCutoffRoll = RUNE_ROLL.luckLo;
      nextCutoffLabel = 'ทอง';
    } else {
      tier = TIERS[2]; // grey
      nextCutoffRoll = 0;
      nextCutoffLabel = 'ปกติ';
    }
    return {
      label: tier.label,
      key: tier.key,
      pct: Math.round(nq * 1000) / 10,
      q: nq,
      oddsPct: tier.oddsPct,
      color: tier.color,
      borderHex: tier.borderHex,
      bgHex: tier.bgHex,
      darkTextHex: tier.darkTextHex,
      darkBgHex: tier.darkBgHex,
      darkBorderHex: tier.darkBorderHex,
      nextCutoffRoll,
      nextCutoffLabel,
    };
  }

  // Exact linear classifier from (value, min, max) where:
  //   min corresponds to q = RUNE_ROLL.lo (-0.25, worst roll)
  //   max corresponds to q = RUNE_ROLL.hi (+0.10, best roll)
  // Works for both ascending (e.g. dmg 30% -> 44%) and descending (e.g. cd 0.775 -> 0.67) ranges.
  function classify(value, min, max) {
    const v = Number(value);
    const loV = Number(min);
    const hiV = Number(max);
    if (
      !Number.isFinite(v) ||
      !Number.isFinite(loV) ||
      !Number.isFinite(hiV) ||
      Math.abs(hiV - loV) < EPS
    ) {
      return {
        label: 'คงที่',
        key: 'fixed',
        pct: null,
        q: null,
        rangePct: null,
        oddsPct: null,
        color: '#64748b',
        borderHex: '#64748b',
        bgHex: '#e2e8f0',
        darkTextHex: '#cbd5e1',
        darkBgHex: 'rgba(100, 116, 139, 0.2)',
        darkBorderHex: 'rgba(148, 163, 184, 0.35)',
        nextCutoffValue: null,
        nextCutoffLabel: null,
        toGoldValue: null,
        toMaxValue: null,
        deltaToGold: null,
        deltaToMax: null,
        outOfRange: false,
      };
    }

    const span = hiV - loV;
    const rollSpan = RUNE_ROLL.hi - RUNE_ROLL.lo; // 0.35
    const t = (v - loV) / span;                    // 0 at min (lo), 1 at max (hi)
    const q = RUNE_ROLL.lo + t * rollSpan;

    const plainVal = loV + ((0 - RUNE_ROLL.lo) / rollSpan) * span;
    const goldVal = loV + ((RUNE_ROLL.luckLo - RUNE_ROLL.lo) / rollSpan) * span;

    const g = gradeFromRoll(q);
    let nextCutoffValue = null;
    if (g.key === 'grey') nextCutoffValue = plainVal;
    else if (g.key === 'plain') nextCutoffValue = goldVal;
    else if (g.key === 'gold' && q < RUNE_ROLL.hi - EPS) nextCutoffValue = hiV;

    return {
      label: g.label,
      key: g.key,
      pct: Math.round(q * 1000) / 10,          // exact roll % in [-25, +10]
      q,                                        // exact roll decimal in [-0.25, +0.10]
      rangePct: Math.round(t * 1000) / 10,     // 0%..100% position between min and max
      oddsPct: g.oddsPct,
      color: g.color,
      borderHex: g.borderHex,
      bgHex: g.bgHex,
      darkTextHex: g.darkTextHex,
      darkBgHex: g.darkBgHex,
      darkBorderHex: g.darkBorderHex,
      nextCutoffValue,
      nextCutoffLabel: g.nextCutoffLabel,
      plainValue: plainVal,
      goldValue: goldVal,
      maxValue: hiV,
      toGoldValue: goldVal,
      toMaxValue: hiV,
      deltaToGold: q >= RUNE_ROLL.luckLo - EPS ? 0 : goldVal - v,
      deltaToMax: q >= RUNE_ROLL.hi - EPS ? 0 : hiV - v,
      outOfRange: t < -EPS || t > 1 + EPS,
    };
  }

  window.NC_RUNE_BORDERS = {
    verifiedSource: [
      'game_db/scripts/cas/10070fe45791.js (bl_runes.js): lines 21-103 (RUNES.roll), 158-163 (RUNE_COST, RUNE_ROLL), 166-172 (rolled), 218-225 (rollGrade), 806-808 (NC.BL exports)',
      'game_db/scripts/cas/4d433df6c855.js (bl_runes.js copy): identical RUNE_ROLL & rollGrade',
      'game_db/scripts/cas/39a78cdb81fe.js (online/runepouch.js): lines 1-4 (roll rules), 98-102 (GRADE colors/labels: gold/plain/grey)',
      'game_db/scripts/cas/3501bbc89015.js:648 & 949fb30e9f23.js:172 (runeMark dot uses NC.RunePouch.gradeCol)',
    ],
    formulaText:
      'f = (side === "bad" ? 1 - q : 1 + q);  mode === "mul" ? base * f : 1 + (base - 1) * f  |  Grade: q ≥ +5% = ทอง, 0% ≤ q < +5% = ปกติ, q < 0% = ต่ำ',
    distributionNote:
      'การทอยไม่ใช่ Uniform เดี่ยวและไม่ใช่ Triangular — แต่เป็น Piecewise Uniform 2 ช่วง (อิสระต่อกันระหว่างโบนัส qb และข้อเสีย qd): โอกาส 90% ตกในช่วง [-25%, +5%) และโอกาส 10% (luck = 0.1) ตกในช่วง [+5%, +10%] ส่งผลให้ค่าเฉลี่ยอยู่ที่ -8.25% และโอกาสได้สีกรอบจากทอยใหม่คือ ต่ำ 75% (0.9×5/6) · ปกติ 15% (0.9×1/6) · ทอง 10% — เมื่อรวมรูน 3 ชิ้นเป็นขั้นถัดไป ระบบจะนำค่าทอยของ 3 ชิ้นมาหาค่าเฉลี่ย และมีโอกาส 10% (merge = 0.1) ต่อค่าทอยที่จะสุ่มใหม่ระหว่างค่าเฉลี่ยกับ +10%',
    runeRoll: RUNE_ROLL,
    runeCost: RUNE_COST,
    thresholds: {
      lo: RUNE_ROLL.lo,
      plain: 0,
      gold: RUNE_ROLL.luckLo,
      hi: RUNE_ROLL.hi,
      mean: -0.0825,
      luckChance: RUNE_ROLL.luck,
      mergeRerollChance: RUNE_ROLL.merge,
      odds: {
        grey: 0.75,
        plain: 0.15,
        gold: 0.10,
      },
    },
    tiers: TIERS,
    perRuneOverrides: {
      fixedNoRoll: ['pull', 'thornstab', 'bloodspread'],
      fixedNoRollNote:
        'ไม่มีฟิลด์ roll ใน bl_runes.js — rollGrade() คืนค่าว่าง ("") ไม่มีกรอบ/แท็กสีคุณภาพ',
      drawbackOnlyGradedByQd: ['split', 'pierce'],
      drawbackOnlyNote:
        'ไม่มีค่า bonus — rollGrade() ตัดสินสีจาก qd (ลดโทษข้อเสีย) โดยใช้ badMode: "down"',
      tierSpecificExceptions: {
        rush: {
          tiersNoRoll: [1, 2],
          note: 'รูนพุ่ง ขั้น I และ II มี k = 1 (ไม่มีดาเมจโบนัสให้ทอย) rollText() จึงข้ามข้อความโบนัส จะมีผลทอยเฉพาะขั้น III (k = 1.15)',
        },
      },
      tierScalingNote:
        'ช่วงทอย [-25%, +10%], เกณฑ์ตัดสี (ทอง ≥ +5%, ปกติ 0%..+5%, ต่ำ < 0%) และโอกาสออก (75% / 15% / 10%) เหมือนกันทุกขั้น I / II / III ต่างกันเฉพาะค่าฐานของแต่ละรูนในแต่ละขั้น',
      clashPairs: {
        bounce: 'rapidbounce',
        rapidbounce: 'bounce',
        note: 'ใส่คู่กันในสกิลเดียวกัน รูนสะท้อนจะไม่เด้ง',
      },
    },
    helpers: {
      rolledValue,
      cutoffsForBase,
      gradeFromRoll,
      classify,
    },
  };
})();
