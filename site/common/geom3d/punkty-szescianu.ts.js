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
 * Punkty ᶻ, ʸ, ˣ — nazwy z drafts/ŹRÓDŁO_NAZW.ts:
 * - pTᵃ⁰, pUᵃ⁰, pVᵃ⁰, pWᵃ⁰ — środki krawędzi ośmiościanu, na ścianie T⁺, U⁺, V⁺, W⁺; ᵃ to oś, na której punkt ma 0
 *   (np. pTᶻ⁰ = (1/2, 1/2, 0), w połowie drogi od p0 do pP⁺); kolor ściany ośmiościanu;
 * - pFᵃ±, pHᵃ±, pLᵃ±, pSᵃ± — środki krawędzi faz przy wierzchołkach pE±, pG±, pK±, pR±; ᵃ to oś ścianki sześcianu, na
 *   której leży krawędź, a znak to znak fazy (np. pSᶻ⁺ = (1/2, −1/2, −1), w połowie drogi od pR⁺ do pZ⁻); kolor osi ᵃ.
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
  "pWˣ⁰": [
    [
      0,
      -1 / 2,
      -1 / 2
    ],
    "w",
    "pI⁻′"
  ],
  "pWʸ⁰": [
    [
      1 / 2,
      0,
      -1 / 2
    ],
    "w",
    "pM⁻′"
  ],
  "pWᶻ⁰": [
    [
      1 / 2,
      -1 / 2,
      0
    ],
    "w",
    "pQ⁻′"
  ],
  "pVˣ⁰": [
    [
      0,
      -1 / 2,
      1 / 2
    ],
    "v",
    "pJ⁻′"
  ],
  "pVʸ⁰": [
    [
      -1 / 2,
      0,
      1 / 2
    ],
    "v",
    "pM⁺′"
  ],
  "pVᶻ⁰": [
    [
      -1 / 2,
      -1 / 2,
      0
    ],
    "v",
    "pP⁻′"
  ],
  "pUˣ⁰": [
    [
      0,
      1 / 2,
      -1 / 2
    ],
    "u",
    "pJ⁺′"
  ],
  "pUʸ⁰": [
    [
      -1 / 2,
      0,
      -1 / 2
    ],
    "u",
    "pN⁻′"
  ],
  "pUᶻ⁰": [
    [
      -1 / 2,
      1 / 2,
      0
    ],
    "u",
    "pQ⁺′"
  ],
  "pTˣ⁰": [
    [
      0,
      1 / 2,
      1 / 2
    ],
    "t",
    "pI⁺′"
  ],
  "pTʸ⁰": [
    [
      1 / 2,
      0,
      1 / 2
    ],
    "t",
    "pN⁺′"
  ],
  "pTᶻ⁰": [
    [
      1 / 2,
      1 / 2,
      0
    ],
    "t",
    "pP⁺′"
  ],
  "pSᶻ⁺": [
    [
      1 / 2,
      -1 / 2,
      -1
    ],
    "z",
    null
  ],
  "pSʸ⁺": [
    [
      1 / 2,
      -1,
      -1 / 2
    ],
    "y",
    null
  ],
  "pSˣ⁺": [
    [
      1,
      -1 / 2,
      -1 / 2
    ],
    "x",
    null
  ],
  "pSᶻ⁻": [
    [
      -1 / 2,
      1 / 2,
      1
    ],
    "z",
    null
  ],
  "pSʸ⁻": [
    [
      -1 / 2,
      1,
      1 / 2
    ],
    "y",
    null
  ],
  "pSˣ⁻": [
    [
      -1,
      1 / 2,
      1 / 2
    ],
    "x",
    null
  ],
  "pLᶻ⁺": [
    [
      -1 / 2,
      -1 / 2,
      1
    ],
    "z",
    null
  ],
  "pLʸ⁺": [
    [
      -1 / 2,
      -1,
      1 / 2
    ],
    "y",
    null
  ],
  "pLˣ⁺": [
    [
      -1,
      -1 / 2,
      1 / 2
    ],
    "x",
    null
  ],
  "pLᶻ⁻": [
    [
      1 / 2,
      1 / 2,
      -1
    ],
    "z",
    null
  ],
  "pLʸ⁻": [
    [
      1 / 2,
      1,
      -1 / 2
    ],
    "y",
    null
  ],
  "pLˣ⁻": [
    [
      1,
      1 / 2,
      -1 / 2
    ],
    "x",
    null
  ],
  "pHᶻ⁺": [
    [
      -1 / 2,
      1 / 2,
      -1
    ],
    "z",
    null
  ],
  "pHʸ⁺": [
    [
      -1 / 2,
      1,
      -1 / 2
    ],
    "y",
    null
  ],
  "pHˣ⁺": [
    [
      -1,
      1 / 2,
      -1 / 2
    ],
    "x",
    null
  ],
  "pHᶻ⁻": [
    [
      1 / 2,
      -1 / 2,
      1
    ],
    "z",
    null
  ],
  "pHʸ⁻": [
    [
      1 / 2,
      -1,
      1 / 2
    ],
    "y",
    null
  ],
  "pHˣ⁻": [
    [
      1,
      -1 / 2,
      1 / 2
    ],
    "x",
    null
  ],
  "pFᶻ⁺": [
    [
      1 / 2,
      1 / 2,
      1
    ],
    "z",
    null
  ],
  "pFʸ⁺": [
    [
      1 / 2,
      1,
      1 / 2
    ],
    "y",
    null
  ],
  "pFˣ⁺": [
    [
      1,
      1 / 2,
      1 / 2
    ],
    "x",
    null
  ],
  "pFᶻ⁻": [
    [
      -1 / 2,
      -1 / 2,
      -1
    ],
    "z",
    null
  ],
  "pFʸ⁻": [
    [
      -1 / 2,
      -1,
      -1 / 2
    ],
    "y",
    null
  ],
  "pFˣ⁻": [
    [
      -1,
      -1 / 2,
      -1 / 2
    ],
    "x",
    null
  ]
};
/** Nazwy punktów w kolejności tabeli. */ export const NAZWY_PUNKTOW = Object.keys(PUNKTY_SZESCIANU);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY29tbW9uL2dlb20zZC9wdW5rdHktc3plc2NpYW51LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB0eXBlIHsgTmF6d2FPc2kgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBSb2R6aW5hIHB1bmt0dTogxZtyb2RlayAo4oCeMOKAnSksIG/FmyB6IHB1bGkgKG9zaWUudHMpIGFsYm8gb8WbIHdpZXJ6Y2hvxYJrb3dhIHByenkgb3NpIHVrxYJhZHUgKG9kY2llbmllIOKAnnR64oCdIOKApiDigJ53eOKAnSB6IHRhYmVsaVxuICogxZtjaWFueS5odG1sOyB0ZXJheiDFvGFkZW4gcHVua3QgaWNoIG5pZSB1xbx5d2EpLiBPZCByb2R6aW55IHphbGXFvHkga29sb3IgcHVua3R1IOKAlCBqYWsgZW1vamkgdyBkcmFmdHMvxblSw5NExYFPX05BWlcudHMuXG4gKi9cbmV4cG9ydCB0eXBlIFJvZHppbmFQdW5rdHUgPSBcIjBcIiB8IE5hendhT3NpIHwgYCR7XCJ0XCIgfCBcInVcIiB8IFwidlwiIHwgXCJ3XCJ9JHtcInhcIiB8IFwieVwiIHwgXCJ6XCJ9YDtcblxuLyoqXG4gKiBOYXp3YW5lIHB1bmt0eSBzemXFm2NpYW51IG8gd2llcnpjaG/FgmthY2ggKMKxMSwgwrExLCDCsTEpIOKAlCB3ZWTFgnVnIHBpZXJ3c3plaiB0YWJlbGkgeiDFm2NpYW55Lmh0bWwsIHogbm93eW1pIGxpdGVyYW1pXG4gKiDFm3JvZGvDs3cga3Jhd8SZZHppIChwSSDigKYgcFEsIGphayB3IG9zaWUudHM6IHBB4oG6IHRvIMWbcm9kZWsga3Jhd8SZZHppIHLDs3dub2xlZ8WCZWogZG8gb3NpIHVrxYJhZHUgdyBrb2xvcnplIHB1bmt0dSk6XG4gKiBuYXp3YSDihpIgW3dzcMOzxYJyesSZZG5lLCByb2R6aW5hLCBkcnVnYSBuYXp3YV0uIERydWdhIG5hendhIHN0b2kgcHJ6eSBwdW5rdGFjaCwga3TDs3JlIHcgdGFiZWxpIG1hasSFIGR3aWUgbmF6d3lcbiAqIChucC4gcFThtrvigbAgPSBwUOKBuuKAsik7IHBvem9zdGHFgmUgbWFqxIUgbnVsbC5cbiAqXG4gKiBQdW5rdHkg4ba7LCDKuCwgy6Mg4oCUIG5hend5IHogZHJhZnRzL8W5UsOTRMWBT19OQVpXLnRzOlxuICogLSBwVOG1g+KBsCwgcFXhtYPigbAsIHBW4bWD4oGwLCBwV+G1g+KBsCDigJQgxZtyb2RraSBrcmF3xJlkemkgb8WbbWlvxZtjaWFudSwgbmEgxZtjaWFuaWUgVOKBuiwgVeKBuiwgVuKBuiwgV+KBujsg4bWDIHRvIG/FmywgbmEga3TDs3JlaiBwdW5rdCBtYSAwXG4gKiAgIChucC4gcFThtrvigbAgPSAoMS8yLCAxLzIsIDApLCB3IHBvxYJvd2llIGRyb2dpIG9kIHAwIGRvIHBQ4oG6KTsga29sb3IgxZtjaWFueSBvxZttaW/Fm2NpYW51O1xuICogLSBwRuG1g8KxLCBwSOG1g8KxLCBwTOG1g8KxLCBwU+G1g8KxIOKAlCDFm3JvZGtpIGtyYXfEmWR6aSBmYXogcHJ6eSB3aWVyemNob8WCa2FjaCBwRcKxLCBwR8KxLCBwS8KxLCBwUsKxOyDhtYMgdG8gb8WbIMWbY2lhbmtpIHN6ZcWbY2lhbnUsIG5hXG4gKiAgIGt0w7NyZWogbGXFvHkga3Jhd8SZZMW6LCBhIHpuYWsgdG8gem5hayBmYXp5IChucC4gcFPhtrvigbogPSAoMS8yLCDiiJIxLzIsIOKIkjEpLCB3IHBvxYJvd2llIGRyb2dpIG9kIHBS4oG6IGRvIHBa4oG7KTsga29sb3Igb3NpIOG1gy5cbiAqL1xuZXhwb3J0IGNvbnN0IFBVTktUWV9TWkVTQ0lBTlUgPSB7XG5cdHAwOiBbIFsgMCwgMCwgMCBdLCBcIjBcIiwgbnVsbCBdLFxuXHRcInBa4oG6XCI6IFsgWyAwLCAwLCAxIF0sIFwielwiLCBudWxsIF0sXG5cdFwicFnigbpcIjogWyBbIDAsIDEsIDAgXSwgXCJ5XCIsIG51bGwgXSxcblx0XCJwWOKBulwiOiBbIFsgMSwgMCwgMCBdLCBcInhcIiwgbnVsbCBdLFxuXHRcInBS4oG6XCI6IFsgWyAxLCAtMSwgLTEgXSwgXCJ3XCIsIG51bGwgXSxcblx0XCJwS+KBulwiOiBbIFsgLTEsIC0xLCAxIF0sIFwidlwiLCBudWxsIF0sXG5cdFwicEfigbpcIjogWyBbIC0xLCAxLCAtMSBdLCBcInVcIiwgbnVsbCBdLFxuXHRcInBF4oG6XCI6IFsgWyAxLCAxLCAxIF0sIFwidFwiLCBudWxsIF0sXG5cdFwicFrigbtcIjogWyBbIDAsIDAsIC0xIF0sIFwielwiLCBudWxsIF0sXG5cdFwicFnigbtcIjogWyBbIDAsIC0xLCAwIF0sIFwieVwiLCBudWxsIF0sXG5cdFwicFjigbtcIjogWyBbIC0xLCAwLCAwIF0sIFwieFwiLCBudWxsIF0sXG5cdFwicFLigbtcIjogWyBbIC0xLCAxLCAxIF0sIFwid1wiLCBudWxsIF0sXG5cdFwicEvigbtcIjogWyBbIDEsIDEsIC0xIF0sIFwidlwiLCBudWxsIF0sXG5cdFwicEfigbtcIjogWyBbIDEsIC0xLCAxIF0sIFwidVwiLCBudWxsIF0sXG5cdFwicEXigbtcIjogWyBbIC0xLCAtMSwgLTEgXSwgXCJ0XCIsIG51bGwgXSxcblx0XCJwV+KBulwiOiBbIFsgMSAvIDMsIC0xIC8gMywgLTEgLyAzIF0sIFwid1wiLCBudWxsIF0sXG5cdFwicFbigbpcIjogWyBbIC0xIC8gMywgLTEgLyAzLCAxIC8gMyBdLCBcInZcIiwgbnVsbCBdLFxuXHRcInBV4oG6XCI6IFsgWyAtMSAvIDMsIDEgLyAzLCAtMSAvIDMgXSwgXCJ1XCIsIG51bGwgXSxcblx0XCJwVOKBulwiOiBbIFsgMSAvIDMsIDEgLyAzLCAxIC8gMyBdLCBcInRcIiwgbnVsbCBdLFxuXHRcInBX4oG7XCI6IFsgWyAtMSAvIDMsIDEgLyAzLCAxIC8gMyBdLCBcIndcIiwgbnVsbCBdLFxuXHRcInBW4oG7XCI6IFsgWyAxIC8gMywgMSAvIDMsIC0xIC8gMyBdLCBcInZcIiwgbnVsbCBdLFxuXHRcInBV4oG7XCI6IFsgWyAxIC8gMywgLTEgLyAzLCAxIC8gMyBdLCBcInVcIiwgbnVsbCBdLFxuXHRcInBU4oG7XCI6IFsgWyAtMSAvIDMsIC0xIC8gMywgLTEgLyAzIF0sIFwidFwiLCBudWxsIF0sXG5cdFwicFPigbpcIjogWyBbIDIgLyAzLCAtMiAvIDMsIC0yIC8gMyBdLCBcIndcIiwgbnVsbCBdLFxuXHRcInBM4oG6XCI6IFsgWyAtMiAvIDMsIC0yIC8gMywgMiAvIDMgXSwgXCJ2XCIsIG51bGwgXSxcblx0XCJwSOKBulwiOiBbIFsgLTIgLyAzLCAyIC8gMywgLTIgLyAzIF0sIFwidVwiLCBudWxsIF0sXG5cdFwicEbigbpcIjogWyBbIDIgLyAzLCAyIC8gMywgMiAvIDMgXSwgXCJ0XCIsIG51bGwgXSxcblx0XCJwU+KBu1wiOiBbIFsgLTIgLyAzLCAyIC8gMywgMiAvIDMgXSwgXCJ3XCIsIG51bGwgXSxcblx0XCJwTOKBu1wiOiBbIFsgMiAvIDMsIDIgLyAzLCAtMiAvIDMgXSwgXCJ2XCIsIG51bGwgXSxcblx0XCJwSOKBu1wiOiBbIFsgMiAvIDMsIC0yIC8gMywgMiAvIDMgXSwgXCJ1XCIsIG51bGwgXSxcblx0XCJwRuKBu1wiOiBbIFsgLTIgLyAzLCAtMiAvIDMsIC0yIC8gMyBdLCBcInRcIiwgbnVsbCBdLFxuXHRcInBQ4oG6XCI6IFsgWyAxLCAxLCAwIF0sIFwicFwiLCBudWxsIF0sXG5cdFwicE3igbpcIjogWyBbIC0xLCAwLCAxIF0sIFwibVwiLCBudWxsIF0sXG5cdFwicEnigbpcIjogWyBbIDAsIDEsIDEgXSwgXCJpXCIsIG51bGwgXSxcblx0XCJwUeKBulwiOiBbIFsgLTEsIDEsIDAgXSwgXCJxXCIsIG51bGwgXSxcblx0XCJwTuKBulwiOiBbIFsgMSwgMCwgMSBdLCBcIm5cIiwgbnVsbCBdLFxuXHRcInBK4oG6XCI6IFsgWyAwLCAxLCAtMSBdLCBcImpcIiwgbnVsbCBdLFxuXHRcInBQ4oG7XCI6IFsgWyAtMSwgLTEsIDAgXSwgXCJwXCIsIG51bGwgXSxcblx0XCJwTeKBu1wiOiBbIFsgMSwgMCwgLTEgXSwgXCJtXCIsIG51bGwgXSxcblx0XCJwSeKBu1wiOiBbIFsgMCwgLTEsIC0xIF0sIFwiaVwiLCBudWxsIF0sXG5cdFwicFHigbtcIjogWyBbIDEsIC0xLCAwIF0sIFwicVwiLCBudWxsIF0sXG5cdFwicE7igbtcIjogWyBbIC0xLCAwLCAtMSBdLCBcIm5cIiwgbnVsbCBdLFxuXHRcInBK4oG7XCI6IFsgWyAwLCAtMSwgMSBdLCBcImpcIiwgbnVsbCBdLFxuXHRcInBXy6PigbBcIjogWyBbIDAsIC0xIC8gMiwgLTEgLyAyIF0sIFwid1wiLCBcInBJ4oG74oCyXCIgXSxcblx0XCJwV8q44oGwXCI6IFsgWyAxIC8gMiwgMCwgLTEgLyAyIF0sIFwid1wiLCBcInBN4oG74oCyXCIgXSxcblx0XCJwV+G2u+KBsFwiOiBbIFsgMSAvIDIsIC0xIC8gMiwgMCBdLCBcIndcIiwgXCJwUeKBu+KAslwiIF0sXG5cdFwicFbLo+KBsFwiOiBbIFsgMCwgLTEgLyAyLCAxIC8gMiBdLCBcInZcIiwgXCJwSuKBu+KAslwiIF0sXG5cdFwicFbKuOKBsFwiOiBbIFsgLTEgLyAyLCAwLCAxIC8gMiBdLCBcInZcIiwgXCJwTeKBuuKAslwiIF0sXG5cdFwicFbhtrvigbBcIjogWyBbIC0xIC8gMiwgLTEgLyAyLCAwIF0sIFwidlwiLCBcInBQ4oG74oCyXCIgXSxcblx0XCJwVcuj4oGwXCI6IFsgWyAwLCAxIC8gMiwgLTEgLyAyIF0sIFwidVwiLCBcInBK4oG64oCyXCIgXSxcblx0XCJwVcq44oGwXCI6IFsgWyAtMSAvIDIsIDAsIC0xIC8gMiBdLCBcInVcIiwgXCJwTuKBu+KAslwiIF0sXG5cdFwicFXhtrvigbBcIjogWyBbIC0xIC8gMiwgMSAvIDIsIDAgXSwgXCJ1XCIsIFwicFHigbrigLJcIiBdLFxuXHRcInBUy6PigbBcIjogWyBbIDAsIDEgLyAyLCAxIC8gMiBdLCBcInRcIiwgXCJwSeKBuuKAslwiIF0sXG5cdFwicFTKuOKBsFwiOiBbIFsgMSAvIDIsIDAsIDEgLyAyIF0sIFwidFwiLCBcInBO4oG64oCyXCIgXSxcblx0XCJwVOG2u+KBsFwiOiBbIFsgMSAvIDIsIDEgLyAyLCAwIF0sIFwidFwiLCBcInBQ4oG64oCyXCIgXSxcblx0XCJwU+G2u+KBulwiOiBbIFsgMSAvIDIsIC0xIC8gMiwgLTEgXSwgXCJ6XCIsIG51bGwgXSxcblx0XCJwU8q44oG6XCI6IFsgWyAxIC8gMiwgLTEsIC0xIC8gMiBdLCBcInlcIiwgbnVsbCBdLFxuXHRcInBTy6PigbpcIjogWyBbIDEsIC0xIC8gMiwgLTEgLyAyIF0sIFwieFwiLCBudWxsIF0sXG5cdFwicFPhtrvigbtcIjogWyBbIC0xIC8gMiwgMSAvIDIsIDEgXSwgXCJ6XCIsIG51bGwgXSxcblx0XCJwU8q44oG7XCI6IFsgWyAtMSAvIDIsIDEsIDEgLyAyIF0sIFwieVwiLCBudWxsIF0sXG5cdFwicFPLo+KBu1wiOiBbIFsgLTEsIDEgLyAyLCAxIC8gMiBdLCBcInhcIiwgbnVsbCBdLFxuXHRcInBM4ba74oG6XCI6IFsgWyAtMSAvIDIsIC0xIC8gMiwgMSBdLCBcInpcIiwgbnVsbCBdLFxuXHRcInBMyrjigbpcIjogWyBbIC0xIC8gMiwgLTEsIDEgLyAyIF0sIFwieVwiLCBudWxsIF0sXG5cdFwicEzLo+KBulwiOiBbIFsgLTEsIC0xIC8gMiwgMSAvIDIgXSwgXCJ4XCIsIG51bGwgXSxcblx0XCJwTOG2u+KBu1wiOiBbIFsgMSAvIDIsIDEgLyAyLCAtMSBdLCBcInpcIiwgbnVsbCBdLFxuXHRcInBMyrjigbtcIjogWyBbIDEgLyAyLCAxLCAtMSAvIDIgXSwgXCJ5XCIsIG51bGwgXSxcblx0XCJwTMuj4oG7XCI6IFsgWyAxLCAxIC8gMiwgLTEgLyAyIF0sIFwieFwiLCBudWxsIF0sXG5cdFwicEjhtrvigbpcIjogWyBbIC0xIC8gMiwgMSAvIDIsIC0xIF0sIFwielwiLCBudWxsIF0sXG5cdFwicEjKuOKBulwiOiBbIFsgLTEgLyAyLCAxLCAtMSAvIDIgXSwgXCJ5XCIsIG51bGwgXSxcblx0XCJwSMuj4oG6XCI6IFsgWyAtMSwgMSAvIDIsIC0xIC8gMiBdLCBcInhcIiwgbnVsbCBdLFxuXHRcInBI4ba74oG7XCI6IFsgWyAxIC8gMiwgLTEgLyAyLCAxIF0sIFwielwiLCBudWxsIF0sXG5cdFwicEjKuOKBu1wiOiBbIFsgMSAvIDIsIC0xLCAxIC8gMiBdLCBcInlcIiwgbnVsbCBdLFxuXHRcInBIy6PigbtcIjogWyBbIDEsIC0xIC8gMiwgMSAvIDIgXSwgXCJ4XCIsIG51bGwgXSxcblx0XCJwRuG2u+KBulwiOiBbIFsgMSAvIDIsIDEgLyAyLCAxIF0sIFwielwiLCBudWxsIF0sXG5cdFwicEbKuOKBulwiOiBbIFsgMSAvIDIsIDEsIDEgLyAyIF0sIFwieVwiLCBudWxsIF0sXG5cdFwicEbLo+KBulwiOiBbIFsgMSwgMSAvIDIsIDEgLyAyIF0sIFwieFwiLCBudWxsIF0sXG5cdFwicEbhtrvigbtcIjogWyBbIC0xIC8gMiwgLTEgLyAyLCAtMSBdLCBcInpcIiwgbnVsbCBdLFxuXHRcInBGyrjigbtcIjogWyBbIC0xIC8gMiwgLTEsIC0xIC8gMiBdLCBcInlcIiwgbnVsbCBdLFxuXHRcInBGy6PigbtcIjogWyBbIC0xLCAtMSAvIDIsIC0xIC8gMiBdLCBcInhcIiwgbnVsbCBdLFxufSBhcyBjb25zdCBzYXRpc2ZpZXMgUmVhZG9ubHk8UmVjb3JkPHN0cmluZywgcmVhZG9ubHkgWyB3c3BvbHJ6ZWRuZTogV2VrdG9yMywgcm9kemluYTogUm9kemluYVB1bmt0dSwgZHJ1Z2FOYXp3YTogc3RyaW5nIHwgbnVsbCBdPj47XG5cbmV4cG9ydCB0eXBlIE5hendhUHVua3R1ID0ga2V5b2YgdHlwZW9mIFBVTktUWV9TWkVTQ0lBTlU7XG5cbi8qKiBOYXp3eSBwdW5rdMOzdyB3IGtvbGVqbm/Fm2NpIHRhYmVsaS4gKi9cbmV4cG9ydCBjb25zdCBOQVpXWV9QVU5LVE9XID0gT2JqZWN0LmtleXMoIFBVTktUWV9TWkVTQ0lBTlUgKSBhcyBOYXp3YVB1bmt0dVtdO1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQiwrQ0FBK0M7QUFDL0MsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFXakQ7Ozs7Ozs7Ozs7O0NBV0MsR0FDRCxPQUFPLE1BQU0sbUJBQW1CO0VBQy9CLElBQUk7SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzlCLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbkMsT0FBTztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ25DLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbEMsT0FBTztJQUFFO01BQUU7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNsQyxPQUFPO0lBQUU7TUFBRSxDQUFDO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbEMsT0FBTztJQUFFO01BQUU7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNsQyxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ3BDLE9BQU87SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUMvQyxPQUFPO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDL0MsT0FBTztJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQy9DLE9BQU87SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzdDLE9BQU87SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDOUMsT0FBTztJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUM5QyxPQUFPO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzlDLE9BQU87SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2hELE9BQU87SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUMvQyxPQUFPO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDL0MsT0FBTztJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQy9DLE9BQU87SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzdDLE9BQU87SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDOUMsT0FBTztJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUM5QyxPQUFPO0lBQUU7TUFBRSxJQUFJO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzlDLE9BQU87SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2hELE9BQU87SUFBRTtNQUFFO01BQUc7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2pDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDbEMsT0FBTztJQUFFO01BQUU7TUFBRztNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDakMsT0FBTztJQUFFO01BQUUsQ0FBQztNQUFHO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNsQyxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNqQyxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRyxDQUFDO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRTtNQUFHO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFO01BQUcsQ0FBQztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLE9BQU87SUFBRTtNQUFFLENBQUM7TUFBRztNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUNuQyxPQUFPO0lBQUU7TUFBRTtNQUFHLENBQUM7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQ2xDLFFBQVE7SUFBRTtNQUFFO01BQUcsQ0FBQyxJQUFJO01BQUcsQ0FBQyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQVE7RUFDOUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHO01BQUcsQ0FBQyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQVE7RUFDN0MsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQVE7RUFDN0MsUUFBUTtJQUFFO01BQUU7TUFBRyxDQUFDLElBQUk7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQVE7RUFDN0MsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQVE7RUFDN0MsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsQ0FBQyxJQUFJO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBUTtFQUM5QyxRQUFRO0lBQUU7TUFBRTtNQUFHLElBQUk7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBUTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRztNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFRO0VBQzlDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFRO0VBQzdDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBUTtFQUM1QyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQVE7RUFDNUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFRO0VBQzVDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsSUFBSTtNQUFHLENBQUM7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUM1QyxRQUFRO0lBQUU7TUFBRTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFLENBQUM7TUFBRyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUcsQ0FBQztNQUFHLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUM1QyxRQUFRO0lBQUU7TUFBRSxDQUFDO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUcsQ0FBQztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRztNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLElBQUk7TUFBRyxDQUFDO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDNUMsUUFBUTtJQUFFO01BQUUsQ0FBQyxJQUFJO01BQUc7TUFBRyxDQUFDLElBQUk7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUM1QyxRQUFRO0lBQUU7TUFBRSxDQUFDO01BQUcsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzVDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDLElBQUk7TUFBRztLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxDQUFDO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFO01BQUcsQ0FBQyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzNDLFFBQVE7SUFBRTtNQUFFLElBQUk7TUFBRyxJQUFJO01BQUc7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUMxQyxRQUFRO0lBQUU7TUFBRSxJQUFJO01BQUc7TUFBRyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDMUMsUUFBUTtJQUFFO01BQUU7TUFBRyxJQUFJO01BQUcsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0VBQzFDLFFBQVE7SUFBRTtNQUFFLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtNQUFHLENBQUM7S0FBRztJQUFFO0lBQUs7R0FBTTtFQUM3QyxRQUFRO0lBQUU7TUFBRSxDQUFDLElBQUk7TUFBRyxDQUFDO01BQUcsQ0FBQyxJQUFJO0tBQUc7SUFBRTtJQUFLO0dBQU07RUFDN0MsUUFBUTtJQUFFO01BQUUsQ0FBQztNQUFHLENBQUMsSUFBSTtNQUFHLENBQUMsSUFBSTtLQUFHO0lBQUU7SUFBSztHQUFNO0FBQzlDLEVBQW9JO0FBSXBJLHVDQUF1QyxHQUN2QyxPQUFPLE1BQU0sZ0JBQWdCLE9BQU8sSUFBSSxDQUFFLGtCQUFvQyJ9