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
 * pAᶻ⁻ = −pAᶻ⁺, gdzie A⁺ to wierzchołek na końcu „+” osi a: pE⁺ dla pTᶻ, pG⁺ dla pUᶻ, pK⁺ dla pVᶻ, pR⁺ dla pWᶻ;
 * tak samo dla ʸ i ˣ.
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
  "pR⁺": [
    [
      1,
      -1,
      -1
    ],
    "w",
    null
  ],
  "pK⁺": [
    [
      -1,
      -1,
      1
    ],
    "v",
    null
  ],
  "pG⁺": [
    [
      -1,
      1,
      -1
    ],
    "u",
    null
  ],
  "pE⁺": [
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
  "pR⁻": [
    [
      -1,
      1,
      1
    ],
    "w",
    null
  ],
  "pK⁻": [
    [
      1,
      1,
      -1
    ],
    "v",
    null
  ],
  "pG⁻": [
    [
      1,
      -1,
      1
    ],
    "u",
    null
  ],
  "pE⁻": [
    [
      -1,
      -1,
      -1
    ],
    "t",
    null
  ],
  "pW⁺": [
    [
      1 / 3,
      -1 / 3,
      -1 / 3
    ],
    "w",
    null
  ],
  "pV⁺": [
    [
      -1 / 3,
      -1 / 3,
      1 / 3
    ],
    "v",
    null
  ],
  "pU⁺": [
    [
      -1 / 3,
      1 / 3,
      -1 / 3
    ],
    "u",
    null
  ],
  "pT⁺": [
    [
      1 / 3,
      1 / 3,
      1 / 3
    ],
    "t",
    null
  ],
  "pW⁻": [
    [
      -1 / 3,
      1 / 3,
      1 / 3
    ],
    "w",
    null
  ],
  "pV⁻": [
    [
      1 / 3,
      1 / 3,
      -1 / 3
    ],
    "v",
    null
  ],
  "pU⁻": [
    [
      1 / 3,
      -1 / 3,
      1 / 3
    ],
    "u",
    null
  ],
  "pT⁻": [
    [
      -1 / 3,
      -1 / 3,
      -1 / 3
    ],
    "t",
    null
  ],
  "pS⁺": [
    [
      2 / 3,
      -2 / 3,
      -2 / 3
    ],
    "w",
    null
  ],
  "pL⁺": [
    [
      -2 / 3,
      -2 / 3,
      2 / 3
    ],
    "v",
    null
  ],
  "pH⁺": [
    [
      -2 / 3,
      2 / 3,
      -2 / 3
    ],
    "u",
    null
  ],
  "pF⁺": [
    [
      2 / 3,
      2 / 3,
      2 / 3
    ],
    "t",
    null
  ],
  "pS⁻": [
    [
      -2 / 3,
      2 / 3,
      2 / 3
    ],
    "w",
    null
  ],
  "pL⁻": [
    [
      2 / 3,
      2 / 3,
      -2 / 3
    ],
    "v",
    null
  ],
  "pH⁻": [
    [
      2 / 3,
      -2 / 3,
      2 / 3
    ],
    "u",
    null
  ],
  "pF⁻": [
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9wdW5rdHktc3plc2NpYW51LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB0eXBlIHsgTmF6d2FPc2kgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBSb2R6aW5hIHB1bmt0dTogxZtyb2RlayAo4oCeMOKAnSksIG/FmyB6IHB1bGkgKG9zaWUudHMpIGFsYm8gb8WbIHdpZXJ6Y2hvxYJrb3dhIHByenkgb3NpIHVrxYJhZHUgKG5wLiDigJ50euKAnSBkbGEgcFThtrvigbosIHBU4ba74oGwLFxuICogcFThtrvigbspLiBPZCByb2R6aW55IHphbGXFvHkga29sb3IgcHVua3R1ICjFm2NpYW55Lmh0bWwpLlxuICovXG5leHBvcnQgdHlwZSBSb2R6aW5hUHVua3R1ID0gXCIwXCIgfCBOYXp3YU9zaSB8IGAke1widFwiIHwgXCJ1XCIgfCBcInZcIiB8IFwid1wifSR7XCJ4XCIgfCBcInlcIiB8IFwielwifWA7XG5cbi8qKlxuICogTmF6d2FuZSBwdW5rdHkgc3plxZtjaWFudSBvIHdpZXJ6Y2hvxYJrYWNoICjCsTEsIMKxMSwgwrExKSDigJQgd2VkxYJ1ZyBwaWVyd3N6ZWogdGFiZWxpIHogxZtjaWFueS5odG1sLCB6IG5vd3ltaSBsaXRlcmFtaVxuICogxZtyb2Rrw7N3IGtyYXfEmWR6aSAocEkg4oCmIHBRLCBqYWsgdyBvc2llLnRzOiBwQeKBuiB0byDFm3JvZGVrIGtyYXfEmWR6aSByw7N3bm9sZWfFgmVqIGRvIG9zaSB1a8WCYWR1IHcga29sb3J6ZSBwdW5rdHUpOlxuICogbmF6d2Eg4oaSIFt3c3DDs8WCcnrEmWRuZSwgcm9kemluYSwgZHJ1Z2EgbmF6d2FdLiBEcnVnYSBuYXp3YSBzdG9pIHByenkgcHVua3RhY2gsIGt0w7NyZSB3IHRhYmVsaSBtYWrEhSBkd2llIG5hend5XG4gKiAobnAuIHBU4ba74oGwID0gcFDigbrigLIpOyBwb3pvc3RhxYJlIG1hasSFIG51bGwuXG4gKlxuICogUmVndcWCYSBkbGEgcHVua3TDs3cg4ba7LCDKuCwgy6MgKHNwcmF3ZHpvbmEgbmEgY2HFgmVqIHRhYmVsaSk6IHBB4ba74oG6ID0gKEHigbrigpMvMiwgQeKBuuG1py8yLCAxKSwgcEHhtrvigbAgPSAoQeKBuuKCky8yLCBB4oG64bWnLzIsIDApLFxuICogcEHhtrvigbsgPSDiiJJwQeG2u+KBuiwgZ2R6aWUgQeKBuiB0byB3aWVyemNob8WCZWsgbmEga2/FhGN1IOKAnivigJ0gb3NpIGE6IHBF4oG6IGRsYSBwVOG2uywgcEfigbogZGxhIHBV4ba7LCBwS+KBuiBkbGEgcFbhtrssIHBS4oG6IGRsYSBwV+G2uztcbiAqIHRhayBzYW1vIGRsYSDKuCBpIMujLlxuICovXG5leHBvcnQgY29uc3QgUFVOS1RZX1NaRVNDSUFOVSA9IHtcblx0cDA6IFsgWyAwLCAwLCAwIF0sIFwiMFwiLCBudWxsIF0sXG5cdFwicFrigbpcIjogWyBbIDAsIDAsIDEgXSwgXCJ6XCIsIG51bGwgXSxcblx0XCJwWeKBulwiOiBbIFsgMCwgMSwgMCBdLCBcInlcIiwgbnVsbCBdLFxuXHRcInBY4oG6XCI6IFsgWyAxLCAwLCAwIF0sIFwieFwiLCBudWxsIF0sXG5cdFwicFLigbpcIjogWyBbIDEsIC0xLCAtMSBdLCBcIndcIiwgbnVsbCBdLFxuXHRcInBL4oG6XCI6IFsgWyAtMSwgLTEsIDEgXSwgXCJ2XCIsIG51bGwgXSxcblx0XCJwR+KBulwiOiBbIFsgLTEsIDEsIC0xIF0sIFwidVwiLCBudWxsIF0sXG5cdFwicEXigbpcIjogWyBbIDEsIDEsIDEgXSwgXCJ0XCIsIG51bGwgXSxcblx0XCJwWuKBu1wiOiBbIFsgMCwgMCwgLTEgXSwgXCJ6XCIsIG51bGwgXSxcblx0XCJwWeKBu1wiOiBbIFsgMCwgLTEsIDAgXSwgXCJ5XCIsIG51bGwgXSxcblx0XCJwWOKBu1wiOiBbIFsgLTEsIDAsIDAgXSwgXCJ4XCIsIG51bGwgXSxcblx0XCJwUuKBu1wiOiBbIFsgLTEsIDEsIDEgXSwgXCJ3XCIsIG51bGwgXSxcblx0XCJwS+KBu1wiOiBbIFsgMSwgMSwgLTEgXSwgXCJ2XCIsIG51bGwgXSxcblx0XCJwR+KBu1wiOiBbIFsgMSwgLTEsIDEgXSwgXCJ1XCIsIG51bGwgXSxcblx0XCJwReKBu1wiOiBbIFsgLTEsIC0xLCAtMSBdLCBcInRcIiwgbnVsbCBdLFxuXHRcInBX4oG6XCI6IFsgWyAxIC8gMywgLTEgLyAzLCAtMSAvIDMgXSwgXCJ3XCIsIG51bGwgXSxcblx0XCJwVuKBulwiOiBbIFsgLTEgLyAzLCAtMSAvIDMsIDEgLyAzIF0sIFwidlwiLCBudWxsIF0sXG5cdFwicFXigbpcIjogWyBbIC0xIC8gMywgMSAvIDMsIC0xIC8gMyBdLCBcInVcIiwgbnVsbCBdLFxuXHRcInBU4oG6XCI6IFsgWyAxIC8gMywgMSAvIDMsIDEgLyAzIF0sIFwidFwiLCBudWxsIF0sXG5cdFwicFfigbtcIjogWyBbIC0xIC8gMywgMSAvIDMsIDEgLyAzIF0sIFwid1wiLCBudWxsIF0sXG5cdFwicFbigbtcIjogWyBbIDEgLyAzLCAxIC8gMywgLTEgLyAzIF0sIFwidlwiLCBudWxsIF0sXG5cdFwicFXigbtcIjogWyBbIDEgLyAzLCAtMSAvIDMsIDEgLyAzIF0sIFwidVwiLCBudWxsIF0sXG5cdFwicFTigbtcIjogWyBbIC0xIC8gMywgLTEgLyAzLCAtMSAvIDMgXSwgXCJ0XCIsIG51bGwgXSxcblx0XCJwU+KBulwiOiBbIFsgMiAvIDMsIC0yIC8gMywgLTIgLyAzIF0sIFwid1wiLCBudWxsIF0sXG5cdFwicEzigbpcIjogWyBbIC0yIC8gMywgLTIgLyAzLCAyIC8gMyBdLCBcInZcIiwgbnVsbCBdLFxuXHRcInBI4oG6XCI6IFsgWyAtMiAvIDMsIDIgLyAzLCAtMiAvIDMgXSwgXCJ1XCIsIG51bGwgXSxcblx0XCJwRuKBulwiOiBbIFsgMiAvIDMsIDIgLyAzLCAyIC8gMyBdLCBcInRcIiwgbnVsbCBdLFxuXHRcInBT4oG7XCI6IFsgWyAtMiAvIDMsIDIgLyAzLCAyIC8gMyBdLCBcIndcIiwgbnVsbCBdLFxuXHRcInBM4oG7XCI6IFsgWyAyIC8gMywgMiAvIDMsIC0yIC8gMyBdLCBcInZcIiwgbnVsbCBdLFxuXHRcInBI4oG7XCI6IFsgWyAyIC8gMywgLTIgLyAzLCAyIC8gMyBdLCBcInVcIiwgbnVsbCBdLFxuXHRcInBG4oG7XCI6IFsgWyAtMiAvIDMsIC0yIC8gMywgLTIgLyAzIF0sIFwidFwiLCBudWxsIF0sXG5cdFwicFDigbpcIjogWyBbIDEsIDEsIDAgXSwgXCJwXCIsIG51bGwgXSxcblx0XCJwTeKBulwiOiBbIFsgLTEsIDAsIDEgXSwgXCJtXCIsIG51bGwgXSxcblx0XCJwSeKBulwiOiBbIFsgMCwgMSwgMSBdLCBcImlcIiwgbnVsbCBdLFxuXHRcInBR4oG6XCI6IFsgWyAtMSwgMSwgMCBdLCBcInFcIiwgbnVsbCBdLFxuXHRcInBO4oG6XCI6IFsgWyAxLCAwLCAxIF0sIFwiblwiLCBudWxsIF0sXG5cdFwicErigbpcIjogWyBbIDAsIDEsIC0xIF0sIFwialwiLCBudWxsIF0sXG5cdFwicFDigbtcIjogWyBbIC0xLCAtMSwgMCBdLCBcInBcIiwgbnVsbCBdLFxuXHRcInBN4oG7XCI6IFsgWyAxLCAwLCAtMSBdLCBcIm1cIiwgbnVsbCBdLFxuXHRcInBJ4oG7XCI6IFsgWyAwLCAtMSwgLTEgXSwgXCJpXCIsIG51bGwgXSxcblx0XCJwUeKBu1wiOiBbIFsgMSwgLTEsIDAgXSwgXCJxXCIsIG51bGwgXSxcblx0XCJwTuKBu1wiOiBbIFsgLTEsIDAsIC0xIF0sIFwiblwiLCBudWxsIF0sXG5cdFwicErigbtcIjogWyBbIDAsIC0xLCAxIF0sIFwialwiLCBudWxsIF0sXG5cdFwicFfhtrvigbpcIjogWyBbIDEgLyAyLCAtMSAvIDIsIDEgXSwgXCJ3elwiLCBudWxsIF0sXG5cdFwicFbhtrvigbpcIjogWyBbIC0xIC8gMiwgLTEgLyAyLCAxIF0sIFwidnpcIiwgbnVsbCBdLFxuXHRcInBV4ba74oG6XCI6IFsgWyAtMSAvIDIsIDEgLyAyLCAxIF0sIFwidXpcIiwgbnVsbCBdLFxuXHRcInBU4ba74oG6XCI6IFsgWyAxIC8gMiwgMSAvIDIsIDEgXSwgXCJ0elwiLCBudWxsIF0sXG5cdFwicFfhtrvigbBcIjogWyBbIDEgLyAyLCAtMSAvIDIsIDAgXSwgXCJ3elwiLCBcInBR4oG74oCyXCIgXSxcblx0XCJwVuG2u+KBsFwiOiBbIFsgLTEgLyAyLCAtMSAvIDIsIDAgXSwgXCJ2elwiLCBcInBQ4oG74oCyXCIgXSxcblx0XCJwVeG2u+KBsFwiOiBbIFsgLTEgLyAyLCAxIC8gMiwgMCBdLCBcInV6XCIsIFwicFHigbrigLJcIiBdLFxuXHRcInBU4ba74oGwXCI6IFsgWyAxIC8gMiwgMSAvIDIsIDAgXSwgXCJ0elwiLCBcInBQ4oG64oCyXCIgXSxcblx0XCJwV+G2u+KBu1wiOiBbIFsgLTEgLyAyLCAxIC8gMiwgLTEgXSwgXCJ3elwiLCBudWxsIF0sXG5cdFwicFbhtrvigbtcIjogWyBbIDEgLyAyLCAxIC8gMiwgLTEgXSwgXCJ2elwiLCBudWxsIF0sXG5cdFwicFXhtrvigbtcIjogWyBbIDEgLyAyLCAtMSAvIDIsIC0xIF0sIFwidXpcIiwgbnVsbCBdLFxuXHRcInBU4ba74oG7XCI6IFsgWyAtMSAvIDIsIC0xIC8gMiwgLTEgXSwgXCJ0elwiLCBudWxsIF0sXG5cdFwicFfKuOKBulwiOiBbIFsgMSAvIDIsIDEsIC0xIC8gMiBdLCBcInd5XCIsIG51bGwgXSxcblx0XCJwVsq44oG6XCI6IFsgWyAtMSAvIDIsIDEsIDEgLyAyIF0sIFwidnlcIiwgbnVsbCBdLFxuXHRcInBVyrjigbpcIjogWyBbIC0xIC8gMiwgMSwgLTEgLyAyIF0sIFwidXlcIiwgbnVsbCBdLFxuXHRcInBUyrjigbpcIjogWyBbIDEgLyAyLCAxLCAxIC8gMiBdLCBcInR5XCIsIG51bGwgXSxcblx0XCJwV8q44oGwXCI6IFsgWyAxIC8gMiwgMCwgLTEgLyAyIF0sIFwid3lcIiwgXCJwTeKBu+KAslwiIF0sXG5cdFwicFbKuOKBsFwiOiBbIFsgLTEgLyAyLCAwLCAxIC8gMiBdLCBcInZ5XCIsIFwicE3igbrigLJcIiBdLFxuXHRcInBVyrjigbBcIjogWyBbIC0xIC8gMiwgMCwgLTEgLyAyIF0sIFwidXlcIiwgXCJwTuKBu+KAslwiIF0sXG5cdFwicFTKuOKBsFwiOiBbIFsgMSAvIDIsIDAsIDEgLyAyIF0sIFwidHlcIiwgXCJwTuKBuuKAslwiIF0sXG5cdFwicFfKuOKBu1wiOiBbIFsgLTEgLyAyLCAtMSwgMSAvIDIgXSwgXCJ3eVwiLCBudWxsIF0sXG5cdFwicFbKuOKBu1wiOiBbIFsgMSAvIDIsIC0xLCAtMSAvIDIgXSwgXCJ2eVwiLCBudWxsIF0sXG5cdFwicFXKuOKBu1wiOiBbIFsgMSAvIDIsIC0xLCAxIC8gMiBdLCBcInV5XCIsIG51bGwgXSxcblx0XCJwVMq44oG7XCI6IFsgWyAtMSAvIDIsIC0xLCAtMSAvIDIgXSwgXCJ0eVwiLCBudWxsIF0sXG5cdFwicFfLo+KBulwiOiBbIFsgMSwgLTEgLyAyLCAtMSAvIDIgXSwgXCJ3eFwiLCBudWxsIF0sXG5cdFwicFbLo+KBulwiOiBbIFsgMSwgLTEgLyAyLCAxIC8gMiBdLCBcInZ4XCIsIG51bGwgXSxcblx0XCJwVcuj4oG6XCI6IFsgWyAxLCAxIC8gMiwgLTEgLyAyIF0sIFwidXhcIiwgbnVsbCBdLFxuXHRcInBUy6PigbpcIjogWyBbIDEsIDEgLyAyLCAxIC8gMiBdLCBcInR4XCIsIG51bGwgXSxcblx0XCJwV8uj4oGwXCI6IFsgWyAwLCAtMSAvIDIsIC0xIC8gMiBdLCBcInd4XCIsIFwicEnigbvigLJcIiBdLFxuXHRcInBWy6PigbBcIjogWyBbIDAsIC0xIC8gMiwgMSAvIDIgXSwgXCJ2eFwiLCBcInBK4oG74oCyXCIgXSxcblx0XCJwVcuj4oGwXCI6IFsgWyAwLCAxIC8gMiwgLTEgLyAyIF0sIFwidXhcIiwgXCJwSuKBuuKAslwiIF0sXG5cdFwicFTLo+KBsFwiOiBbIFsgMCwgMSAvIDIsIDEgLyAyIF0sIFwidHhcIiwgXCJwSeKBuuKAslwiIF0sXG5cdFwicFfLo+KBu1wiOiBbIFsgLTEsIDEgLyAyLCAxIC8gMiBdLCBcInd4XCIsIG51bGwgXSxcblx0XCJwVsuj4oG7XCI6IFsgWyAtMSwgMSAvIDIsIC0xIC8gMiBdLCBcInZ4XCIsIG51bGwgXSxcblx0XCJwVcuj4oG7XCI6IFsgWyAtMSwgLTEgLyAyLCAxIC8gMiBdLCBcInV4XCIsIG51bGwgXSxcblx0XCJwVMuj4oG7XCI6IFsgWyAtMSwgLTEgLyAyLCAtMSAvIDIgXSwgXCJ0eFwiLCBudWxsIF0sXG59IGFzIGNvbnN0IHNhdGlzZmllcyBSZWFkb25seTxSZWNvcmQ8c3RyaW5nLCByZWFkb25seSBbIHdzcG9scnplZG5lOiBXZWt0b3IzLCByb2R6aW5hOiBSb2R6aW5hUHVua3R1LCBkcnVnYU5hendhOiBzdHJpbmcgfCBudWxsIF0+PjtcblxuZXhwb3J0IHR5cGUgTmF6d2FQdW5rdHUgPSBrZXlvZiB0eXBlb2YgUFVOS1RZX1NaRVNDSUFOVTtcblxuLyoqIE5hend5IHB1bmt0w7N3IHcga29sZWpub8WbY2kgdGFiZWxpLiAqL1xuZXhwb3J0IGNvbnN0IE5BWldZX1BVTktUT1cgPSBPYmplY3Qua2V5cyggUFVOS1RZX1NaRVNDSUFOVSApIGFzIE5hendhUHVua3R1W107XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLCtDQUErQztBQUMvQyw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQVdqRDs7Ozs7Ozs7O0NBU0MsR0FDRCxPQUFPLE1BQU0sbUJBQW1CO0VBQy9CLElBQUk7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzlCLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbkMsT0FBTztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ25DLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbEMsT0FBTztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNsQyxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbEMsT0FBTztJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNsQyxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ3BDLE9BQU87SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUMvQyxPQUFPO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDL0MsT0FBTztJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQy9DLE9BQU87SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzdDLE9BQU87SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDOUMsT0FBTztJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUM5QyxPQUFPO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzlDLE9BQU87SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2hELE9BQU87SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUMvQyxPQUFPO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDL0MsT0FBTztJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQy9DLE9BQU87SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzdDLE9BQU87SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDOUMsT0FBTztJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUM5QyxPQUFPO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzlDLE9BQU87SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2hELE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbEMsT0FBTztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDakMsT0FBTztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNsQyxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNqQyxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDN0MsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQzlDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDL0MsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDOUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQzdDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDN0MsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUM7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDOUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHO01BQUcsQ0FBQyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDM0MsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHO01BQUcsQ0FBQyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDOUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDOUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQU07R0FBUTtFQUMvQyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQVE7RUFDN0MsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsQ0FBQztNQUFHLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQztNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzdDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUM7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM5QyxRQUFRO0lBQUU7TUFBRTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzdDLFFBQVE7SUFBRTtNQUFFO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUMzQyxRQUFRO0lBQUU7TUFBRTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQy9DLFFBQVE7SUFBRTtNQUFFO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQzlDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFRO0VBQzlDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLElBQUk7S0FBRztJQUFFO0lBQU07R0FBUTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxDQUFDO01BQUcsSUFBSTtNQUFHLElBQUk7S0FBRztJQUFFO0lBQU07R0FBTTtFQUM1QyxRQUFRO0lBQUU7TUFBRSxDQUFDO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0VBQzdDLFFBQVE7SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFNO0dBQU07RUFDN0MsUUFBUTtJQUFFO01BQUUsQ0FBQztNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBTTtHQUFNO0FBQy9DLEVBQW9JO0FBSXBJLHVDQUF1QyxHQUN2QyxPQUFPLE1BQU0sZ0JBQWdCLE9BQU8sSUFBSSxDQUFFLGtCQUFvQyJ9