// @project-metadata
// Path: site/client/elementy-3d/punkty/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/** Grupy menu — rodzaje punktów z projects/GRID3D/ŹRÓDŁO_NAZW.html, w kolejności z tego pliku. Każdy punkt jest w dokładnie jednej grupie. */ export const GRUPY_PUNKTOW = [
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
      "pU″⁺",
      "pU″⁻",
      "pW″⁺",
      "pW″⁻",
      "pV″⁺",
      "pV″⁻",
      "pT″⁺",
      "pT″⁻"
    ]
  ],
  [
    "Środki krawędzi sześcianu",
    [
      "pE⁺",
      "pE⁻",
      "pF⁺",
      "pF⁻",
      "pK⁺",
      "pK⁻",
      "pL⁺",
      "pL⁻",
      "pR⁺",
      "pR⁻",
      "pS⁺",
      "pS⁻"
    ]
  ],
  [
    "Środki ścian ośmiościanu (±1/3)",
    [
      "pU⁺",
      "pU⁻",
      "pW⁺",
      "pW⁻",
      "pV⁺",
      "pV⁻",
      "pT⁺",
      "pT⁻"
    ]
  ],
  [
    "Środki ścian faz (±2/3)",
    [
      "pU′⁺",
      "pU′⁻",
      "pW′⁺",
      "pW′⁻",
      "pV′⁺",
      "pV′⁻",
      "pT′⁺",
      "pT′⁻"
    ]
  ],
  [
    "Środki krawędzi ośmiościanu (⁰)",
    [
      "pUˣ⁰",
      "pUʸ⁰",
      "pUᶻ⁰",
      "pWˣ⁰",
      "pWʸ⁰",
      "pWᶻ⁰",
      "pVˣ⁰",
      "pVʸ⁰",
      "pVᶻ⁰",
      "pTˣ⁰",
      "pTʸ⁰",
      "pTᶻ⁰"
    ]
  ],
  [
    "Środki krawędzi faz",
    [
      "pN⁺",
      "pH⁺",
      "pB⁺",
      "pN⁻",
      "pH⁻",
      "pB⁻",
      "pQ⁺",
      "pJ⁺",
      "pD⁺",
      "pQ⁻",
      "pJ⁻",
      "pD⁻",
      "pP⁺",
      "pI⁺",
      "pC⁺",
      "pP⁻",
      "pI⁻",
      "pC⁻",
      "pM⁺",
      "pG⁺",
      "pA⁺",
      "pM⁻",
      "pG⁻",
      "pA⁻"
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvZGFuZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB0eXBlIHsgTmF6d2FQdW5rdHUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuXG4vKiogR3J1cGEgdyBtZW51IHB1bmt0w7N3OiBbdHl0dcWCLCBwdW5rdHkgcG8ga29sZWldLiAqL1xuZXhwb3J0IHR5cGUgR3J1cGFQdW5rdG93ID0gcmVhZG9ubHkgWyB0eXR1bDogc3RyaW5nLCBwdW5rdHk6IHJlYWRvbmx5IE5hendhUHVua3R1W10gXTtcblxuLyoqIEdydXB5IG1lbnUg4oCUIHJvZHphamUgcHVua3TDs3cgeiBwcm9qZWN0cy9HUklEM0QvxblSw5NExYFPX05BWlcuaHRtbCwgdyBrb2xlam5vxZtjaSB6IHRlZ28gcGxpa3UuIEthxbxkeSBwdW5rdCBqZXN0IHcgZG9rxYJhZG5pZSBqZWRuZWogZ3J1cGllLiAqL1xuZXhwb3J0IGNvbnN0IEdSVVBZX1BVTktUT1c6IHJlYWRvbmx5IEdydXBhUHVua3Rvd1tdID0gW1xuXHRbIFwixZpyb2Rla1wiLCBbIFwicDBcIiBdIF0sXG5cdFsgXCJXaWVyemNob8WCa2kgb8WbbWlvxZtjaWFudSAoxZtyb2RraSDFm2NpYW4gc3plxZtjaWFudSlcIiwgWyBcInBa4oG6XCIsIFwicFrigbtcIiwgXCJwWeKBulwiLCBcInBZ4oG7XCIsIFwicFjigbpcIiwgXCJwWOKBu1wiIF0gXSxcblx0WyBcIldpZXJ6Y2hvxYJraSBzemXFm2NpYW51XCIsIFsgXCJwVeKAs+KBulwiLCBcInBV4oCz4oG7XCIsIFwicFfigLPigbpcIiwgXCJwV+KAs+KBu1wiLCBcInBW4oCz4oG6XCIsIFwicFbigLPigbtcIiwgXCJwVOKAs+KBulwiLCBcInBU4oCz4oG7XCIgXSBdLFxuXHRbIFwixZpyb2RraSBrcmF3xJlkemkgc3plxZtjaWFudVwiLCBbIFwicEXigbpcIiwgXCJwReKBu1wiLCBcInBG4oG6XCIsIFwicEbigbtcIiwgXCJwS+KBulwiLCBcInBL4oG7XCIsIFwicEzigbpcIiwgXCJwTOKBu1wiLCBcInBS4oG6XCIsIFwicFLigbtcIiwgXCJwU+KBulwiLCBcInBT4oG7XCIgXSBdLFxuXHRbIFwixZpyb2RraSDFm2NpYW4gb8WbbWlvxZtjaWFudSAowrExLzMpXCIsIFsgXCJwVeKBulwiLCBcInBV4oG7XCIsIFwicFfigbpcIiwgXCJwV+KBu1wiLCBcInBW4oG6XCIsIFwicFbigbtcIiwgXCJwVOKBulwiLCBcInBU4oG7XCIgXSBdLFxuXHRbIFwixZpyb2RraSDFm2NpYW4gZmF6ICjCsTIvMylcIiwgWyBcInBV4oCy4oG6XCIsIFwicFXigLLigbtcIiwgXCJwV+KAsuKBulwiLCBcInBX4oCy4oG7XCIsIFwicFbigLLigbpcIiwgXCJwVuKAsuKBu1wiLCBcInBU4oCy4oG6XCIsIFwicFTigLLigbtcIiBdIF0sXG5cdFsgXCLFmnJvZGtpIGtyYXfEmWR6aSBvxZttaW/Fm2NpYW51ICjigbApXCIsIFsgXCJwVcuj4oGwXCIsIFwicFXKuOKBsFwiLCBcInBV4ba74oGwXCIsIFwicFfLo+KBsFwiLCBcInBXyrjigbBcIiwgXCJwV+G2u+KBsFwiLCBcInBWy6PigbBcIiwgXCJwVsq44oGwXCIsIFwicFbhtrvigbBcIiwgXCJwVMuj4oGwXCIsIFwicFTKuOKBsFwiLCBcInBU4ba74oGwXCIgXSBdLFxuXHRbIFwixZpyb2RraSBrcmF3xJlkemkgZmF6XCIsIFtcblx0XHRcInBO4oG6XCIsXG5cdFx0XCJwSOKBulwiLFxuXHRcdFwicELigbpcIixcblx0XHRcInBO4oG7XCIsXG5cdFx0XCJwSOKBu1wiLFxuXHRcdFwicELigbtcIixcblx0XHRcInBR4oG6XCIsXG5cdFx0XCJwSuKBulwiLFxuXHRcdFwicETigbpcIixcblx0XHRcInBR4oG7XCIsXG5cdFx0XCJwSuKBu1wiLFxuXHRcdFwicETigbtcIixcblx0XHRcInBQ4oG6XCIsXG5cdFx0XCJwSeKBulwiLFxuXHRcdFwicEPigbpcIixcblx0XHRcInBQ4oG7XCIsXG5cdFx0XCJwSeKBu1wiLFxuXHRcdFwicEPigbtcIixcblx0XHRcInBN4oG6XCIsXG5cdFx0XCJwR+KBulwiLFxuXHRcdFwicEHigbpcIixcblx0XHRcInBN4oG7XCIsXG5cdFx0XCJwR+KBu1wiLFxuXHRcdFwicEHigbtcIixcblx0XSBdLFxuXTtcblxuLyoqXG4gKiBQcm9taWXFhCBrdWxpIHB1bmt0dSB3IGplZG5vc3RrYWNoIG9zaTogbmEgc3RhcnQsIG5ham1uaWVqc3p5LCBuYWp3acSZa3N6eSBpIGtyb2sgc3V3YWthLiBOYWp3acSZa3N6eSBqZXN0IG1uaWVqc3p5XG4gKiBvZCBwb8WCb3d5IG5ham1uaWVqc3plaiBvZGxlZ8WCb8WbY2kgbWnEmWR6eSBwdW5rdGFtaSAoMC40MSBkbGEgc3plxZtjaWFudSDCsTEpLCB3acSZYyBrdWxlIHNpxJkgbmllIHN0eWthasSFLlxuICovXG5leHBvcnQgY29uc3QgV0lFTEtPU0NfUFVOS1RVID0gWyAwLjA4LCAwLjAzLCAwLjIsIDAuMDEgXSBhcyBjb25zdCBzYXRpc2ZpZXMgcmVhZG9ubHkgWyBzdGFydDogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIsIGtyb2s6IG51bWJlciBdO1xuXG4vKiogT2JyeXMga3VsaTogbyBpbGUgd2nEmWtzenkgb2Qga3VsaSBpIGpha2kgbWEga29sb3Ig4oCUIMW8ZWJ5IGNpZW1uZSBwdW5rdHkgKG5wLiBwMCkgYnnFgnkgd2lkb2N6bmUgbmEgY2llbW55bSB0bGUuICovXG5leHBvcnQgY29uc3QgU0tBTEFfT0JSWVNVID0gMS4zO1xuZXhwb3J0IGNvbnN0IEtPTE9SX09CUllTVSA9IFwiI2U2ZTZlZVwiO1xuXG4vKiogTyBpbGUgcGlrc2VsaSBuYWQgcHVua3RlbSBzdG9pIGplZ28gbmF6d2EuICovXG5leHBvcnQgY29uc3QgTkFaV0FfTkFEX1BVTktURU0gPSAyNjtcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsK0NBQStDO0FBQy9DLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBT2pELDRJQUE0SSxHQUM1SSxPQUFPLE1BQU0sZ0JBQXlDO0VBQ3JEO0lBQUU7SUFBVTtNQUFFO0tBQU07R0FBRTtFQUN0QjtJQUFFO0lBQW9EO01BQUU7TUFBTztNQUFPO01BQU87TUFBTztNQUFPO0tBQU87R0FBRTtFQUNwRztJQUFFO0lBQXlCO01BQUU7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtLQUFRO0dBQUU7RUFDL0Y7SUFBRTtJQUE2QjtNQUFFO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztLQUFPO0dBQUU7RUFDdkg7SUFBRTtJQUFtQztNQUFFO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87S0FBTztHQUFFO0VBQ2pHO0lBQUU7SUFBMkI7TUFBRTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO0tBQVE7R0FBRTtFQUNqRztJQUFFO0lBQW1DO01BQUU7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO0tBQVE7R0FBRTtFQUN6STtJQUFFO0lBQXVCO01BQ3hCO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtLQUNBO0dBQUU7Q0FDSCxDQUFDO0FBRUY7OztDQUdDLEdBQ0QsT0FBTyxNQUFNLGtCQUFrQjtFQUFFO0VBQU07RUFBTTtFQUFLO0NBQU0sQ0FBdUY7QUFFL0ksa0hBQWtILEdBQ2xILE9BQU8sTUFBTSxlQUFlLElBQUk7QUFDaEMsT0FBTyxNQUFNLGVBQWUsVUFBVTtBQUV0QywrQ0FBK0MsR0FDL0MsT0FBTyxNQUFNLG9CQUFvQixHQUFHIn0=