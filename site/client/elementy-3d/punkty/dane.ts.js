// @project-metadata
// Path: site/client/elementy-3d/punkty/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/** Grupy menu — jak kolumny i wiersze pierwszej tabeli z ściany.html. Każdy punkt jest w dokładnie jednej grupie. */ export const GRUPY_PUNKTOW = [
  [
    "Środek",
    [
      "p0"
    ]
  ],
  [
    "Wierzchołki ośmiościanu (środki ścian sześcianu)",
    [
      "pZ⁺",
      "pZ⁻",
      "pY⁺",
      "pY⁻",
      "pX⁺",
      "pX⁻"
    ]
  ],
  [
    "Wierzchołki sześcianu",
    [
      "pR⁺",
      "pR⁻",
      "pK⁺",
      "pK⁻",
      "pG⁺",
      "pG⁻",
      "pE⁺",
      "pE⁻"
    ]
  ],
  [
    "Środki ścian ośmiościanu (±1/3)",
    [
      "pW⁺",
      "pW⁻",
      "pV⁺",
      "pV⁻",
      "pU⁺",
      "pU⁻",
      "pT⁺",
      "pT⁻"
    ]
  ],
  [
    "Środki ścian ścięć/faz (±2/3)",
    [
      "pS⁺",
      "pS⁻",
      "pL⁺",
      "pL⁻",
      "pH⁺",
      "pH⁻",
      "pF⁺",
      "pF⁻"
    ]
  ],
  [
    "Środki krawędzi sześcianu",
    [
      "pP⁺",
      "pP⁻",
      "pQ⁺",
      "pQ⁻",
      "pM⁺",
      "pM⁻",
      "pN⁺",
      "pN⁻",
      "pI⁺",
      "pI⁻",
      "pJ⁺",
      "pJ⁻"
    ]
  ],
  [
    "Środki krawędzi ośmiościanu (⁰)",
    [
      "pWˣ⁰",
      "pWʸ⁰",
      "pWᶻ⁰",
      "pVˣ⁰",
      "pVʸ⁰",
      "pVᶻ⁰",
      "pUˣ⁰",
      "pUʸ⁰",
      "pUᶻ⁰",
      "pTˣ⁰",
      "pTʸ⁰",
      "pTᶻ⁰"
    ]
  ],
  [
    "Środki krawędzi faz",
    [
      "pSᶻ⁺",
      "pSʸ⁺",
      "pSˣ⁺",
      "pSᶻ⁻",
      "pSʸ⁻",
      "pSˣ⁻",
      "pLᶻ⁺",
      "pLʸ⁺",
      "pLˣ⁺",
      "pLᶻ⁻",
      "pLʸ⁻",
      "pLˣ⁻",
      "pHᶻ⁺",
      "pHʸ⁺",
      "pHˣ⁺",
      "pHᶻ⁻",
      "pHʸ⁻",
      "pHˣ⁻",
      "pFᶻ⁺",
      "pFʸ⁺",
      "pFˣ⁺",
      "pFᶻ⁻",
      "pFʸ⁻",
      "pFˣ⁻"
    ]
  ]
];
/**
 * Promień kuli punktu w jednostkach osi: na start, najmniejszy, największy i krok suwaka. Największy jest mniejszy
 * od połowy najmniejszej odległości między punktami (0.41 dla sześcianu ±1), więc kule się nie stykają.
 */ export const WIELKOSC_PUNKTU = [
  0.08,
  0.03,
  0.2,
  0.01
];
/** Obrys kuli: o ile większy od kuli i jaki ma kolor — żeby ciemne punkty (np. p0) były widoczne na ciemnym tle. */ export const SKALA_OBRYSU = 1.3;
export const KOLOR_OBRYSU = "#e6e6ee";
/** O ile pikseli nad punktem stoi jego nazwa. */ export const NAZWA_NAD_PUNKTEM = 26;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvZGFuZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB0eXBlIHsgTmF6d2FQdW5rdHUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuXG4vKiogR3J1cGEgdyBtZW51IHB1bmt0w7N3OiBbdHl0dcWCLCBwdW5rdHkgcG8ga29sZWldLiAqL1xuZXhwb3J0IHR5cGUgR3J1cGFQdW5rdG93ID0gcmVhZG9ubHkgWyB0eXR1bDogc3RyaW5nLCBwdW5rdHk6IHJlYWRvbmx5IE5hendhUHVua3R1W10gXTtcblxuLyoqIEdydXB5IG1lbnUg4oCUIGphayBrb2x1bW55IGkgd2llcnN6ZSBwaWVyd3N6ZWogdGFiZWxpIHogxZtjaWFueS5odG1sLiBLYcW8ZHkgcHVua3QgamVzdCB3IGRva8WCYWRuaWUgamVkbmVqIGdydXBpZS4gKi9cbmV4cG9ydCBjb25zdCBHUlVQWV9QVU5LVE9XOiByZWFkb25seSBHcnVwYVB1bmt0b3dbXSA9IFtcblx0WyBcIsWacm9kZWtcIiwgWyBcInAwXCIgXSBdLFxuXHRbIFwiV2llcnpjaG/FgmtpIG/Fm21pb8WbY2lhbnUgKMWbcm9ka2kgxZtjaWFuIHN6ZcWbY2lhbnUpXCIsIFsgXCJwWuKBulwiLCBcInBa4oG7XCIsIFwicFnigbpcIiwgXCJwWeKBu1wiLCBcInBY4oG6XCIsIFwicFjigbtcIiBdIF0sXG5cdFsgXCJXaWVyemNob8WCa2kgc3plxZtjaWFudVwiLCBbIFwicFLigbpcIiwgXCJwUuKBu1wiLCBcInBL4oG6XCIsIFwicEvigbtcIiwgXCJwR+KBulwiLCBcInBH4oG7XCIsIFwicEXigbpcIiwgXCJwReKBu1wiIF0gXSxcblx0WyBcIsWacm9ka2kgxZtjaWFuIG/Fm21pb8WbY2lhbnUgKMKxMS8zKVwiLCBbIFwicFfigbpcIiwgXCJwV+KBu1wiLCBcInBW4oG6XCIsIFwicFbigbtcIiwgXCJwVeKBulwiLCBcInBV4oG7XCIsIFwicFTigbpcIiwgXCJwVOKBu1wiIF0gXSxcblx0WyBcIsWacm9ka2kgxZtjaWFuIMWbY2nEmcSHL2ZheiAowrEyLzMpXCIsIFsgXCJwU+KBulwiLCBcInBT4oG7XCIsIFwicEzigbpcIiwgXCJwTOKBu1wiLCBcInBI4oG6XCIsIFwicEjigbtcIiwgXCJwRuKBulwiLCBcInBG4oG7XCIgXSBdLFxuXHRbIFwixZpyb2RraSBrcmF3xJlkemkgc3plxZtjaWFudVwiLCBbIFwicFDigbpcIiwgXCJwUOKBu1wiLCBcInBR4oG6XCIsIFwicFHigbtcIiwgXCJwTeKBulwiLCBcInBN4oG7XCIsIFwicE7igbpcIiwgXCJwTuKBu1wiLCBcInBJ4oG6XCIsIFwicEnigbtcIiwgXCJwSuKBulwiLCBcInBK4oG7XCIgXSBdLFxuXHRbIFwixZpyb2RraSBrcmF3xJlkemkgb8WbbWlvxZtjaWFudSAo4oGwKVwiLCBbIFwicFfLo+KBsFwiLCBcInBXyrjigbBcIiwgXCJwV+G2u+KBsFwiLCBcInBWy6PigbBcIiwgXCJwVsq44oGwXCIsIFwicFbhtrvigbBcIiwgXCJwVcuj4oGwXCIsIFwicFXKuOKBsFwiLCBcInBV4ba74oGwXCIsIFwicFTLo+KBsFwiLCBcInBUyrjigbBcIiwgXCJwVOG2u+KBsFwiIF0gXSxcblx0WyBcIsWacm9ka2kga3Jhd8SZZHppIGZhelwiLCBbXG5cdFx0XCJwU+G2u+KBulwiLFxuXHRcdFwicFPKuOKBulwiLFxuXHRcdFwicFPLo+KBulwiLFxuXHRcdFwicFPhtrvigbtcIixcblx0XHRcInBTyrjigbtcIixcblx0XHRcInBTy6PigbtcIixcblx0XHRcInBM4ba74oG6XCIsXG5cdFx0XCJwTMq44oG6XCIsXG5cdFx0XCJwTMuj4oG6XCIsXG5cdFx0XCJwTOG2u+KBu1wiLFxuXHRcdFwicEzKuOKBu1wiLFxuXHRcdFwicEzLo+KBu1wiLFxuXHRcdFwicEjhtrvigbpcIixcblx0XHRcInBIyrjigbpcIixcblx0XHRcInBIy6PigbpcIixcblx0XHRcInBI4ba74oG7XCIsXG5cdFx0XCJwSMq44oG7XCIsXG5cdFx0XCJwSMuj4oG7XCIsXG5cdFx0XCJwRuG2u+KBulwiLFxuXHRcdFwicEbKuOKBulwiLFxuXHRcdFwicEbLo+KBulwiLFxuXHRcdFwicEbhtrvigbtcIixcblx0XHRcInBGyrjigbtcIixcblx0XHRcInBGy6PigbtcIixcblx0XSBdLFxuXTtcblxuLyoqXG4gKiBQcm9taWXFhCBrdWxpIHB1bmt0dSB3IGplZG5vc3RrYWNoIG9zaTogbmEgc3RhcnQsIG5ham1uaWVqc3p5LCBuYWp3acSZa3N6eSBpIGtyb2sgc3V3YWthLiBOYWp3acSZa3N6eSBqZXN0IG1uaWVqc3p5XG4gKiBvZCBwb8WCb3d5IG5ham1uaWVqc3plaiBvZGxlZ8WCb8WbY2kgbWnEmWR6eSBwdW5rdGFtaSAoMC40MSBkbGEgc3plxZtjaWFudSDCsTEpLCB3acSZYyBrdWxlIHNpxJkgbmllIHN0eWthasSFLlxuICovXG5leHBvcnQgY29uc3QgV0lFTEtPU0NfUFVOS1RVID0gWyAwLjA4LCAwLjAzLCAwLjIsIDAuMDEgXSBhcyBjb25zdCBzYXRpc2ZpZXMgcmVhZG9ubHkgWyBzdGFydDogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIsIGtyb2s6IG51bWJlciBdO1xuXG4vKiogT2JyeXMga3VsaTogbyBpbGUgd2nEmWtzenkgb2Qga3VsaSBpIGpha2kgbWEga29sb3Ig4oCUIMW8ZWJ5IGNpZW1uZSBwdW5rdHkgKG5wLiBwMCkgYnnFgnkgd2lkb2N6bmUgbmEgY2llbW55bSB0bGUuICovXG5leHBvcnQgY29uc3QgU0tBTEFfT0JSWVNVID0gMS4zO1xuZXhwb3J0IGNvbnN0IEtPTE9SX09CUllTVSA9IFwiI2U2ZTZlZVwiO1xuXG4vKiogTyBpbGUgcGlrc2VsaSBuYWQgcHVua3RlbSBzdG9pIGplZ28gbmF6d2EuICovXG5leHBvcnQgY29uc3QgTkFaV0FfTkFEX1BVTktURU0gPSAyNjtcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsK0NBQStDO0FBQy9DLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBT2pELG1IQUFtSCxHQUNuSCxPQUFPLE1BQU0sZ0JBQXlDO0VBQ3JEO0lBQUU7SUFBVTtNQUFFO0tBQU07R0FBRTtFQUN0QjtJQUFFO0lBQW9EO01BQUU7TUFBTztNQUFPO01BQU87TUFBTztNQUFPO0tBQU87R0FBRTtFQUNwRztJQUFFO0lBQXlCO01BQUU7TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztLQUFPO0dBQUU7RUFDdkY7SUFBRTtJQUFtQztNQUFFO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87S0FBTztHQUFFO0VBQ2pHO0lBQUU7SUFBaUM7TUFBRTtNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO0tBQU87R0FBRTtFQUMvRjtJQUFFO0lBQTZCO01BQUU7TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO0tBQU87R0FBRTtFQUN2SDtJQUFFO0lBQW1DO01BQUU7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO0tBQVE7R0FBRTtFQUN6STtJQUFFO0lBQXVCO01BQ3hCO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtLQUNBO0dBQUU7Q0FDSCxDQUFDO0FBRUY7OztDQUdDLEdBQ0QsT0FBTyxNQUFNLGtCQUFrQjtFQUFFO0VBQU07RUFBTTtFQUFLO0NBQU0sQ0FBdUY7QUFFL0ksa0hBQWtILEdBQ2xILE9BQU8sTUFBTSxlQUFlLElBQUk7QUFDaEMsT0FBTyxNQUFNLGVBQWUsVUFBVTtBQUV0QywrQ0FBK0MsR0FDL0MsT0FBTyxNQUFNLG9CQUFvQixHQUFHIn0=