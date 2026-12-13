// @project-metadata
// Path: site/common/geom3d/punkty-szescianu.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Nazwane punkty sześcianu o wierzchołkach (±1, ±1, ±1) — według pierwszej tabeli z ściany.html, z nowymi literami
 * środków krawędzi (pI … pQ, jak w osie.ts: pA⁺ to środek krawędzi równoległej do osi układu w kolorze punktu):
 * nazwa → [współrzędne, rodzina, druga nazwa]. Druga nazwa stoi przy punktach, które w tabeli mają dwie nazwy
 * (np. pTᶻ⁰ = pP⁺′); pozostałe mają null.
 *
 * Reguła dla punktów ᶻ, ʸ, ˣ (sprawdzona na całej tabeli): pAᶻ⁺ = (A⁺ₓ/2, A⁺ᵧ/2, 1), pAᶻ⁰ = (A⁺ₓ/2, A⁺ᵧ/2, 0),
 * pAᶻ⁻ = −pAᶻ⁺, gdzie A⁺ to wierzchołek pT⁺, pU⁺, pV⁺ albo pW⁺; tak samo dla ʸ i ˣ.
 */ export const PUNKTY_SZESCIANU = {
  p0: [
    [
      0,
      0,
      0
    ],
    "0",
    null
  ],
  "pZ⁺": [
    [
      0,
      0,
      1
    ],
    "z",
    null
  ],
  "pY⁺": [
    [
      0,
      1,
      0
    ],
    "y",
    null
  ],
  "pX⁺": [
    [
      1,
      0,
      0
    ],
    "x",
    null
  ],
  "pW⁺": [
    [
      1,
      -1,
      -1
    ],
    "w",
    null
  ],
  "pV⁺": [
    [
      -1,
      -1,
      1
    ],
    "v",
    null
  ],
  "pU⁺": [
    [
      -1,
      1,
      -1
    ],
    "u",
    null
  ],
  "pT⁺": [
    [
      1,
      1,
      1
    ],
    "t",
    null
  ],
  "pZ⁻": [
    [
      0,
      0,
      -1
    ],
    "z",
    null
  ],
  "pY⁻": [
    [
      0,
      -1,
      0
    ],
    "y",
    null
  ],
  "pX⁻": [
    [
      -1,
      0,
      0
    ],
    "x",
    null
  ],
  "pW⁻": [
    [
      -1,
      1,
      1
    ],
    "w",
    null
  ],
  "pV⁻": [
    [
      1,
      1,
      -1
    ],
    "v",
    null
  ],
  "pU⁻": [
    [
      1,
      -1,
      1
    ],
    "u",
    null
  ],
  "pT⁻": [
    [
      -1,
      -1,
      -1
    ],
    "t",
    null
  ],
  "pW⁺″": [
    [
      1 / 3,
      -1 / 3,
      -1 / 3
    ],
    "w",
    null
  ],
  "pV⁺″": [
    [
      -1 / 3,
      -1 / 3,
      1 / 3
    ],
    "v",
    null
  ],
  "pU⁺″": [
    [
      -1 / 3,
      1 / 3,
      -1 / 3
    ],
    "u",
    null
  ],
  "pT⁺″": [
    [
      1 / 3,
      1 / 3,
      1 / 3
    ],
    "t",
    null
  ],
  "pW⁻″": [
    [
      -1 / 3,
      1 / 3,
      1 / 3
    ],
    "w",
    null
  ],
  "pV⁻″": [
    [
      1 / 3,
      1 / 3,
      -1 / 3
    ],
    "v",
    null
  ],
  "pU⁻″": [
    [
      1 / 3,
      -1 / 3,
      1 / 3
    ],
    "u",
    null
  ],
  "pT⁻″": [
    [
      -1 / 3,
      -1 / 3,
      -1 / 3
    ],
    "t",
    null
  ],
  "pW⁺′": [
    [
      2 / 3,
      -2 / 3,
      -2 / 3
    ],
    "w",
    null
  ],
  "pV⁺′": [
    [
      -2 / 3,
      -2 / 3,
      2 / 3
    ],
    "v",
    null
  ],
  "pU⁺′": [
    [
      -2 / 3,
      2 / 3,
      -2 / 3
    ],
    "u",
    null
  ],
  "pT⁺′": [
    [
      2 / 3,
      2 / 3,
      2 / 3
    ],
    "t",
    null
  ],
  "pW⁻′": [
    [
      -2 / 3,
      2 / 3,
      2 / 3
    ],
    "w",
    null
  ],
  "pV⁻′": [
    [
      2 / 3,
      2 / 3,
      -2 / 3
    ],
    "v",
    null
  ],
  "pU⁻′": [
    [
      2 / 3,
      -2 / 3,
      2 / 3
    ],
    "u",
    null
  ],
  "pT⁻′": [
    [
      -2 / 3,
      -2 / 3,
      -2 / 3
    ],
    "t",
    null
  ],
  "pP⁺": [
    [
      1,
      1,
      0
    ],
    "p",
    null
  ],
  "pM⁺": [
    [
      -1,
      0,
      1
    ],
    "m",
    null
  ],
  "pI⁺": [
    [
      0,
      1,
      1
    ],
    "i",
    null
  ],
  "pQ⁺": [
    [
      -1,
      1,
      0
    ],
    "q",
    null
  ],
  "pN⁺": [
    [
      1,
      0,
      1
    ],
    "n",
    null
  ],
  "pJ⁺": [
    [
      0,
      1,
      -1
    ],
    "j",
    null
  ],
  "pP⁻": [
    [
      -1,
      -1,
      0
    ],
    "p",
    null
  ],
  "pM⁻": [
    [
      1,
      0,
      -1
    ],
    "m",
    null
  ],
  "pI⁻": [
    [
      0,
      -1,
      -1
    ],
    "i",
    null
  ],
  "pQ⁻": [
    [
      1,
      -1,
      0
    ],
    "q",
    null
  ],
  "pN⁻": [
    [
      -1,
      0,
      -1
    ],
    "n",
    null
  ],
  "pJ⁻": [
    [
      0,
      -1,
      1
    ],
    "j",
    null
  ],
  "pWᶻ⁺": [
    [
      1 / 2,
      -1 / 2,
      1
    ],
    "wz",
    null
  ],
  "pVᶻ⁺": [
    [
      -1 / 2,
      -1 / 2,
      1
    ],
    "vz",
    null
  ],
  "pUᶻ⁺": [
    [
      -1 / 2,
      1 / 2,
      1
    ],
    "uz",
    null
  ],
  "pTᶻ⁺": [
    [
      1 / 2,
      1 / 2,
      1
    ],
    "tz",
    null
  ],
  "pWᶻ⁰": [
    [
      1 / 2,
      -1 / 2,
      0
    ],
    "wz",
    "pQ⁻′"
  ],
  "pVᶻ⁰": [
    [
      -1 / 2,
      -1 / 2,
      0
    ],
    "vz",
    "pP⁻′"
  ],
  "pUᶻ⁰": [
    [
      -1 / 2,
      1 / 2,
      0
    ],
    "uz",
    "pQ⁺′"
  ],
  "pTᶻ⁰": [
    [
      1 / 2,
      1 / 2,
      0
    ],
    "tz",
    "pP⁺′"
  ],
  "pWᶻ⁻": [
    [
      -1 / 2,
      1 / 2,
      -1
    ],
    "wz",
    null
  ],
  "pVᶻ⁻": [
    [
      1 / 2,
      1 / 2,
      -1
    ],
    "vz",
    null
  ],
  "pUᶻ⁻": [
    [
      1 / 2,
      -1 / 2,
      -1
    ],
    "uz",
    null
  ],
  "pTᶻ⁻": [
    [
      -1 / 2,
      -1 / 2,
      -1
    ],
    "tz",
    null
  ],
  "pWʸ⁺": [
    [
      1 / 2,
      1,
      -1 / 2
    ],
    "wy",
    null
  ],
  "pVʸ⁺": [
    [
      -1 / 2,
      1,
      1 / 2
    ],
    "vy",
    null
  ],
  "pUʸ⁺": [
    [
      -1 / 2,
      1,
      -1 / 2
    ],
    "uy",
    null
  ],
  "pTʸ⁺": [
    [
      1 / 2,
      1,
      1 / 2
    ],
    "ty",
    null
  ],
  "pWʸ⁰": [
    [
      1 / 2,
      0,
      -1 / 2
    ],
    "wy",
    "pM⁻′"
  ],
  "pVʸ⁰": [
    [
      -1 / 2,
      0,
      1 / 2
    ],
    "vy",
    "pM⁺′"
  ],
  "pUʸ⁰": [
    [
      -1 / 2,
      0,
      -1 / 2
    ],
    "uy",
    "pN⁻′"
  ],
  "pTʸ⁰": [
    [
      1 / 2,
      0,
      1 / 2
    ],
    "ty",
    "pN⁺′"
  ],
  "pWʸ⁻": [
    [
      -1 / 2,
      -1,
      1 / 2
    ],
    "wy",
    null
  ],
  "pVʸ⁻": [
    [
      1 / 2,
      -1,
      -1 / 2
    ],
    "vy",
    null
  ],
  "pUʸ⁻": [
    [
      1 / 2,
      -1,
      1 / 2
    ],
    "uy",
    null
  ],
  "pTʸ⁻": [
    [
      -1 / 2,
      -1,
      -1 / 2
    ],
    "ty",
    null
  ],
  "pWˣ⁺": [
    [
      1,
      -1 / 2,
      -1 / 2
    ],
    "wx",
    null
  ],
  "pVˣ⁺": [
    [
      1,
      -1 / 2,
      1 / 2
    ],
    "vx",
    null
  ],
  "pUˣ⁺": [
    [
      1,
      1 / 2,
      -1 / 2
    ],
    "ux",
    null
  ],
  "pTˣ⁺": [
    [
      1,
      1 / 2,
      1 / 2
    ],
    "tx",
    null
  ],
  "pWˣ⁰": [
    [
      0,
      -1 / 2,
      -1 / 2
    ],
    "wx",
    "pI⁻′"
  ],
  "pVˣ⁰": [
    [
      0,
      -1 / 2,
      1 / 2
    ],
    "vx",
    "pJ⁻′"
  ],
  "pUˣ⁰": [
    [
      0,
      1 / 2,
      -1 / 2
    ],
    "ux",
    "pJ⁺′"
  ],
  "pTˣ⁰": [
    [
      0,
      1 / 2,
      1 / 2
    ],
    "tx",
    "pI⁺′"
  ],
  "pWˣ⁻": [
    [
      -1,
      1 / 2,
      1 / 2
    ],
    "wx",
    null
  ],
  "pVˣ⁻": [
    [
      -1,
      1 / 2,
      -1 / 2
    ],
    "vx",
    null
  ],
  "pUˣ⁻": [
    [
      -1,
      -1 / 2,
      1 / 2
    ],
    "ux",
    null
  ],
  "pTˣ⁻": [
    [
      -1,
      -1 / 2,
      -1 / 2
    ],
    "tx",
    null
  ]
};
/** Nazwy punktów w kolejności tabeli. */ export const NAZWY_PUNKTOW = Object.keys(PUNKTY_SZESCIANU);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9wdW5rdHktc3plc2NpYW51LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB0eXBlIHsgTmF6d2FPc2kgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBSb2R6aW5hIHB1bmt0dTogxZtyb2RlayAo4oCeMOKAnSksIG/FmyB6IHB1bGkgKG9zaWUudHMpIGFsYm8gb8WbIHdpZXJ6Y2hvxYJrb3dhIHByenkgb3NpIHVrxYJhZHUgKG5wLiDigJ50euKAnSBkbGEgcFThtrvigbosIHBU4ba74oGwLFxuICogcFThtrvigbspLiBPZCByb2R6aW55IHphbGXFvHkga29sb3IgcHVua3R1ICjFm2NpYW55Lmh0bWwpLlxuICovXG5leHBvcnQgdHlwZSBSb2R6aW5hUHVua3R1ID0gXCIwXCIgfCBOYXp3YU9zaSB8IGAke1widFwiIHwgXCJ1XCIgfCBcInZcIiB8IFwid1wifSR7XCJ4XCIgfCBcInlcIiB8IFwielwifWA7XG5cbi8qKlxuICogTmF6d2FuZSBwdW5rdHkgc3plxZtjaWFudSBvIHdpZXJ6Y2hvxYJrYWNoICjCsTEsIMKxMSwgwrExKSDigJQgd2VkxYJ1ZyBwaWVyd3N6ZWogdGFiZWxpIHogxZtjaWFueS5odG1sLCB6IG5vd3ltaSBsaXRlcmFtaVxuICogxZtyb2Rrw7N3IGtyYXfEmWR6aSAocEkg4oCmIHBRLCBqYWsgdyBvc2llLnRzOiBwQeKBuiB0byDFm3JvZGVrIGtyYXfEmWR6aSByw7N3bm9sZWfFgmVqIGRvIG9zaSB1a8WCYWR1IHcga29sb3J6ZSBwdW5rdHUpOlxuICogbmF6d2Eg4oaSIFt3c3DDs8WCcnrEmWRuZSwgcm9kemluYSwgZHJ1Z2EgbmF6d2FdLiBEcnVnYSBuYXp3YSBzdG9pIHByenkgcHVua3RhY2gsIGt0w7NyZSB3IHRhYmVsaSBtYWrEhSBkd2llIG5hend5XG4gKiAobnAuIHBU4ba74oGwID0gcFDigbrigLIpOyBwb3pvc3RhxYJlIG1hasSFIG51bGwuXG4gKlxuICogUmVndcWCYSBkbGEgcHVua3TDs3cg4ba7LCDKuCwgy6MgKHNwcmF3ZHpvbmEgbmEgY2HFgmVqIHRhYmVsaSk6IHBB4ba74oG6ID0gKEHigbrigpMvMiwgQeKBuuG1py8yLCAxKSwgcEHhtrvigbAgPSAoQeKBuuKCky8yLCBB4oG64bWnLzIsIDApLFxuICogcEHhtrvigbsgPSDiiJJwQeG2u+KBuiwgZ2R6aWUgQeKBuiB0byB3aWVyemNob8WCZWsgcFTigbosIHBV4oG6LCBwVuKBuiBhbGJvIHBX4oG6OyB0YWsgc2FtbyBkbGEgyrggaSDLoy5cbiAqL1xuZXhwb3J0IGNvbnN0IFBVTktUWV9TWkVTQ0lBTlUgPSB7XG5cdHAwOiBbIFsgMCwgMCwgMCBdLCBcIjBcIiwgbnVsbCBdLFxuXHRcInBa4oG6XCI6IFsgWyAwLCAwLCAxIF0sIFwielwiLCBudWxsIF0sXG5cdFwicFnigbpcIjogWyBbIDAsIDEsIDAgXSwgXCJ5XCIsIG51bGwgXSxcblx0XCJwWOKBulwiOiBbIFsgMSwgMCwgMCBdLCBcInhcIiwgbnVsbCBdLFxuXHRcInBX4oG6XCI6IFsgWyAxLCAtMSwgLTEgXSwgXCJ3XCIsIG51bGwgXSxcblx0XCJwVuKBulwiOiBbIFsgLTEsIC0xLCAxIF0sIFwidlwiLCBudWxsIF0sXG5cdFwicFXigbpcIjogWyBbIC0xLCAxLCAtMSBdLCBcInVcIiwgbnVsbCBdLFxuXHRcInBU4oG6XCI6IFsgWyAxLCAxLCAxIF0sIFwidFwiLCBudWxsIF0sXG5cdFwicFrigbtcIjogWyBbIDAsIDAsIC0xIF0sIFwielwiLCBudWxsIF0sXG5cdFwicFnigbtcIjogWyBbIDAsIC0xLCAwIF0sIFwieVwiLCBudWxsIF0sXG5cdFwicFjigbtcIjogWyBbIC0xLCAwLCAwIF0sIFwieFwiLCBudWxsIF0sXG5cdFwicFfigbtcIjogWyBbIC0xLCAxLCAxIF0sIFwid1wiLCBudWxsIF0sXG5cdFwicFbigbtcIjogWyBbIDEsIDEsIC0xIF0sIFwidlwiLCBudWxsIF0sXG5cdFwicFXigbtcIjogWyBbIDEsIC0xLCAxIF0sIFwidVwiLCBudWxsIF0sXG5cdFwicFTigbtcIjogWyBbIC0xLCAtMSwgLTEgXSwgXCJ0XCIsIG51bGwgXSxcblx0XCJwV+KBuuKAs1wiOiBbIFsgMSAvIDMsIC0xIC8gMywgLTEgLyAzIF0sIFwid1wiLCBudWxsIF0sXG5cdFwicFbigbrigLNcIjogWyBbIC0xIC8gMywgLTEgLyAzLCAxIC8gMyBdLCBcInZcIiwgbnVsbCBdLFxuXHRcInBV4oG64oCzXCI6IFsgWyAtMSAvIDMsIDEgLyAzLCAtMSAvIDMgXSwgXCJ1XCIsIG51bGwgXSxcblx0XCJwVOKBuuKAs1wiOiBbIFsgMSAvIDMsIDEgLyAzLCAxIC8gMyBdLCBcInRcIiwgbnVsbCBdLFxuXHRcInBX4oG74oCzXCI6IFsgWyAtMSAvIDMsIDEgLyAzLCAxIC8gMyBdLCBcIndcIiwgbnVsbCBdLFxuXHRcInBW4oG74oCzXCI6IFsgWyAxIC8gMywgMSAvIDMsIC0xIC8gMyBdLCBcInZcIiwgbnVsbCBdLFxuXHRcInBV4oG74oCzXCI6IFsgWyAxIC8gMywgLTEgLyAzLCAxIC8gMyBdLCBcInVcIiwgbnVsbCBdLFxuXHRcInBU4oG74oCzXCI6IFsgWyAtMSAvIDMsIC0xIC8gMywgLTEgLyAzIF0sIFwidFwiLCBudWxsIF0sXG5cdFwicFfigbrigLJcIjogWyBbIDIgLyAzLCAtMiAvIDMsIC0yIC8gMyBdLCBcIndcIiwgbnVsbCBdLFxuXHRcInBW4oG64oCyXCI6IFsgWyAtMiAvIDMsIC0yIC8gMywgMiAvIDMgXSwgXCJ2XCIsIG51bGwgXSxcblx0XCJwVeKBuuKAslwiOiBbIFsgLTIgLyAzLCAyIC8gMywgLTIgLyAzIF0sIFwidVwiLCBudWxsIF0sXG5cdFwicFTigbrigLJcIjogWyBbIDIgLyAzLCAyIC8gMywgMiAvIDMgXSwgXCJ0XCIsIG51bGwgXSxcblx0XCJwV+KBu+KAslwiOiBbIFsgLTIgLyAzLCAyIC8gMywgMiAvIDMgXSwgXCJ3XCIsIG51bGwgXSxcblx0XCJwVuKBu+KAslwiOiBbIFsgMiAvIDMsIDIgLyAzLCAtMiAvIDMgXSwgXCJ2XCIsIG51bGwgXSxcblx0XCJwVeKBu+KAslwiOiBbIFsgMiAvIDMsIC0yIC8gMywgMiAvIDMgXSwgXCJ1XCIsIG51bGwgXSxcblx0XCJwVOKBu+KAslwiOiBbIFsgLTIgLyAzLCAtMiAvIDMsIC0yIC8gMyBdLCBcInRcIiwgbnVsbCBdLFxuXHRcInBQ4oG6XCI6IFsgWyAxLCAxLCAwIF0sIFwicFwiLCBudWxsIF0sXG5cdFwicE3igbpcIjogWyBbIC0xLCAwLCAxIF0sIFwibVwiLCBudWxsIF0sXG5cdFwicEnigbpcIjogWyBbIDAsIDEsIDEgXSwgXCJpXCIsIG51bGwgXSxcblx0XCJwUeKBulwiOiBbIFsgLTEsIDEsIDAgXSwgXCJxXCIsIG51bGwgXSxcblx0XCJwTuKBulwiOiBbIFsgMSwgMCwgMSBdLCBcIm5cIiwgbnVsbCBdLFxuXHRcInBK4oG6XCI6IFsgWyAwLCAxLCAtMSBdLCBcImpcIiwgbnVsbCBdLFxuXHRcInBQ4oG7XCI6IFsgWyAtMSwgLTEsIDAgXSwgXCJwXCIsIG51bGwgXSxcblx0XCJwTeKBu1wiOiBbIFsgMSwgMCwgLTEgXSwgXCJtXCIsIG51bGwgXSxcblx0XCJwSeKBu1wiOiBbIFsgMCwgLTEsIC0xIF0sIFwiaVwiLCBudWxsIF0sXG5cdFwicFHigbtcIjogWyBbIDEsIC0xLCAwIF0sIFwicVwiLCBudWxsIF0sXG5cdFwicE7igbtcIjogWyBbIC0xLCAwLCAtMSBdLCBcIm5cIiwgbnVsbCBdLFxuXHRcInBK4oG7XCI6IFsgWyAwLCAtMSwgMSBdLCBcImpcIiwgbnVsbCBdLFxuXHRcInBX4ba74oG6XCI6IFsgWyAxIC8gMiwgLTEgLyAyLCAxIF0sIFwid3pcIiwgbnVsbCBdLFxuXHRcInBW4ba74oG6XCI6IFsgWyAtMSAvIDIsIC0xIC8gMiwgMSBdLCBcInZ6XCIsIG51bGwgXSxcblx0XCJwVeG2u+KBulwiOiBbIFsgLTEgLyAyLCAxIC8gMiwgMSBdLCBcInV6XCIsIG51bGwgXSxcblx0XCJwVOG2u+KBulwiOiBbIFsgMSAvIDIsIDEgLyAyLCAxIF0sIFwidHpcIiwgbnVsbCBdLFxuXHRcInBX4ba74oGwXCI6IFsgWyAxIC8gMiwgLTEgLyAyLCAwIF0sIFwid3pcIiwgXCJwUeKBu+KAslwiIF0sXG5cdFwicFbhtrvigbBcIjogWyBbIC0xIC8gMiwgLTEgLyAyLCAwIF0sIFwidnpcIiwgXCJwUOKBu+KAslwiIF0sXG5cdFwicFXhtrvigbBcIjogWyBbIC0xIC8gMiwgMSAvIDIsIDAgXSwgXCJ1elwiLCBcInBR4oG64oCyXCIgXSxcblx0XCJwVOG2u+KBsFwiOiBbIFsgMSAvIDIsIDEgLyAyLCAwIF0sIFwidHpcIiwgXCJwUOKBuuKAslwiIF0sXG5cdFwicFfhtrvigbtcIjogWyBbIC0xIC8gMiwgMSAvIDIsIC0xIF0sIFwid3pcIiwgbnVsbCBdLFxuXHRcInBW4ba74oG7XCI6IFsgWyAxIC8gMiwgMSAvIDIsIC0xIF0sIFwidnpcIiwgbnVsbCBdLFxuXHRcInBV4ba74oG7XCI6IFsgWyAxIC8gMiwgLTEgLyAyLCAtMSBdLCBcInV6XCIsIG51bGwgXSxcblx0XCJwVOG2u+KBu1wiOiBbIFsgLTEgLyAyLCAtMSAvIDIsIC0xIF0sIFwidHpcIiwgbnVsbCBdLFxuXHRcInBXyrjigbpcIjogWyBbIDEgLyAyLCAxLCAtMSAvIDIgXSwgXCJ3eVwiLCBudWxsIF0sXG5cdFwicFbKuOKBulwiOiBbIFsgLTEgLyAyLCAxLCAxIC8gMiBdLCBcInZ5XCIsIG51bGwgXSxcblx0XCJwVcq44oG6XCI6IFsgWyAtMSAvIDIsIDEsIC0xIC8gMiBdLCBcInV5XCIsIG51bGwgXSxcblx0XCJwVMq44oG6XCI6IFsgWyAxIC8gMiwgMSwgMSAvIDIgXSwgXCJ0eVwiLCBudWxsIF0sXG5cdFwicFfKuOKBsFwiOiBbIFsgMSAvIDIsIDAsIC0xIC8gMiBdLCBcInd5XCIsIFwicE3igbvigLJcIiBdLFxuXHRcInBWyrjigbBcIjogWyBbIC0xIC8gMiwgMCwgMSAvIDIgXSwgXCJ2eVwiLCBcInBN4oG64oCyXCIgXSxcblx0XCJwVcq44oGwXCI6IFsgWyAtMSAvIDIsIDAsIC0xIC8gMiBdLCBcInV5XCIsIFwicE7igbvigLJcIiBdLFxuXHRcInBUyrjigbBcIjogWyBbIDEgLyAyLCAwLCAxIC8gMiBdLCBcInR5XCIsIFwicE7igbrigLJcIiBdLFxuXHRcInBXyrjigbtcIjogWyBbIC0xIC8gMiwgLTEsIDEgLyAyIF0sIFwid3lcIiwgbnVsbCBdLFxuXHRcInBWyrjigbtcIjogWyBbIDEgLyAyLCAtMSwgLTEgLyAyIF0sIFwidnlcIiwgbnVsbCBdLFxuXHRcInBVyrjigbtcIjogWyBbIDEgLyAyLCAtMSwgMSAvIDIgXSwgXCJ1eVwiLCBudWxsIF0sXG5cdFwicFTKuOKBu1wiOiBbIFsgLTEgLyAyLCAtMSwgLTEgLyAyIF0sIFwidHlcIiwgbnVsbCBdLFxuXHRcInBXy6PigbpcIjogWyBbIDEsIC0xIC8gMiwgLTEgLyAyIF0sIFwid3hcIiwgbnVsbCBdLFxuXHRcInBWy6PigbpcIjogWyBbIDEsIC0xIC8gMiwgMSAvIDIgXSwgXCJ2eFwiLCBudWxsIF0sXG5cdFwicFXLo+KBulwiOiBbIFsgMSwgMSAvIDIsIC0xIC8gMiBdLCBcInV4XCIsIG51bGwgXSxcblx0XCJwVMuj4oG6XCI6IFsgWyAxLCAxIC8gMiwgMSAvIDIgXSwgXCJ0eFwiLCBudWxsIF0sXG5cdFwicFfLo+KBsFwiOiBbIFsgMCwgLTEgLyAyLCAtMSAvIDIgXSwgXCJ3eFwiLCBcInBJ4oG74oCyXCIgXSxcblx0XCJwVsuj4oGwXCI6IFsgWyAwLCAtMSAvIDIsIDEgLyAyIF0sIFwidnhcIiwgXCJwSuKBu+KAslwiIF0sXG5cdFwicFXLo+KBsFwiOiBbIFsgMCwgMSAvIDIsIC0xIC8gMiBdLCBcInV4XCIsIFwicErigbrigLJcIiBdLFxuXHRcInBUy6PigbBcIjogWyBbIDAsIDEgLyAyLCAxIC8gMiBdLCBcInR4XCIsIFwicEnigbrigLJcIiBdLFxuXHRcInBXy6PigbtcIjogWyBbIC0xLCAxIC8gMiwgMSAvIDIgXSwgXCJ3eFwiLCBudWxsIF0sXG5cdFwicFbLo+KBu1wiOiBbIFsgLTEsIDEgLyAyLCAtMSAvIDIgXSwgXCJ2eFwiLCBudWxsIF0sXG5cdFwicFXLo+KBu1wiOiBbIFsgLTEsIC0xIC8gMiwgMSAvIDIgXSwgXCJ1eFwiLCBudWxsIF0sXG5cdFwicFTLo+KBu1wiOiBbIFsgLTEsIC0xIC8gMiwgLTEgLyAyIF0sIFwidHhcIiwgbnVsbCBdLFxufSBhcyBjb25zdCBzYXRpc2ZpZXMgUmVhZG9ubHk8UmVjb3JkPHN0cmluZywgcmVhZG9ubHkgWyB3c3BvbHJ6ZWRuZTogV2VrdG9yMywgcm9kemluYTogUm9kemluYVB1bmt0dSwgZHJ1Z2FOYXp3YTogc3RyaW5nIHwgbnVsbCBdPj47XG5cbmV4cG9ydCB0eXBlIE5hendhUHVua3R1ID0ga2V5b2YgdHlwZW9mIFBVTktUWV9TWkVTQ0lBTlU7XG5cbi8qKiBOYXp3eSBwdW5rdMOzdyB3IGtvbGVqbm/Fm2NpIHRhYmVsaS4gKi9cbmV4cG9ydCBjb25zdCBOQVpXWV9QVU5LVE9XID0gT2JqZWN0LmtleXMoIFBVTktUWV9TWkVTQ0lBTlUgKSBhcyBOYXp3YVB1bmt0dVtdO1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQiwrQ0FBK0M7QUFDL0MsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFXakQ7Ozs7Ozs7O0NBUUMsR0FDRCxPQUFPLE1BQU0sbUJBQW1CO0VBQy9CLElBQUk7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzlCLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbkMsT0FBTztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ25DLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbEMsT0FBTztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNsQyxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbEMsT0FBTztJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNsQyxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ3BDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNoRCxRQUFRO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDaEQsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2hELFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzlDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDL0MsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUMvQyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQy9DLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pELFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNoRCxRQUFRO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDaEQsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2hELFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzlDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDL0MsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUMvQyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQy9DLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pELE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbEMsT0FBTztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDakMsT0FBTztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNsQyxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNqQyxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDN0MsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQzlDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDL0MsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDOUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQzdDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDN0MsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUM7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDOUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHO01BQUcsQ0FBQyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDM0MsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHO01BQUcsQ0FBQyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDOUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDOUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQU07R0FBUTtFQUMvQyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDN0MsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsQ0FBQztNQUFHLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQztNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzdDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUM7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM5QyxRQUFRO0lBQUU7TUFBRTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzdDLFFBQVE7SUFBRTtNQUFFO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUMzQyxRQUFRO0lBQUU7TUFBRTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQy9DLFFBQVE7SUFBRTtNQUFFO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQzlDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQzlDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLElBQUk7S0FBRztJQUFFO0lBQU07R0FBUTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxDQUFDO01BQUcsSUFBSTtNQUFHLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM1QyxRQUFRO0lBQUU7TUFBRSxDQUFDO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzdDLFFBQVE7SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDN0MsUUFBUTtJQUFFO01BQUUsQ0FBQztNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0FBQy9DLEVBQW9JO0FBSXBJLHVDQUF1QyxHQUN2QyxPQUFPLE1BQU0sZ0JBQWdCLE9BQU8sSUFBSSxDQUFFLGtCQUFvQyJ9