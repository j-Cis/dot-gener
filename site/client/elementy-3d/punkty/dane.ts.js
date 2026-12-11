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
    "Środki ścian ośmiościanu (″, ±1/3)",
    [
      "pW⁺″",
      "pW⁻″",
      "pV⁺″",
      "pV⁻″",
      "pU⁺″",
      "pU⁻″",
      "pT⁺″",
      "pT⁻″"
    ]
  ],
  [
    "Środki cięć (′, ±2/3)",
    [
      "pW⁺′",
      "pW⁻′",
      "pV⁺′",
      "pV⁻′",
      "pU⁺′",
      "pU⁻′",
      "pT⁺′",
      "pT⁻′"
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
    "Punkty ᶻ (z = 1, 0, −1)",
    [
      "pWᶻ⁺",
      "pVᶻ⁺",
      "pUᶻ⁺",
      "pTᶻ⁺",
      "pWᶻ⁰",
      "pVᶻ⁰",
      "pUᶻ⁰",
      "pTᶻ⁰",
      "pWᶻ⁻",
      "pVᶻ⁻",
      "pUᶻ⁻",
      "pTᶻ⁻"
    ]
  ],
  [
    "Punkty ʸ (y = 1, 0, −1)",
    [
      "pWʸ⁺",
      "pVʸ⁺",
      "pUʸ⁺",
      "pTʸ⁺",
      "pWʸ⁰",
      "pVʸ⁰",
      "pUʸ⁰",
      "pTʸ⁰",
      "pWʸ⁻",
      "pVʸ⁻",
      "pUʸ⁻",
      "pTʸ⁻"
    ]
  ],
  [
    "Punkty ˣ (x = 1, 0, −1)",
    [
      "pWˣ⁺",
      "pVˣ⁺",
      "pUˣ⁺",
      "pTˣ⁺",
      "pWˣ⁰",
      "pVˣ⁰",
      "pUˣ⁰",
      "pTˣ⁰",
      "pWˣ⁻",
      "pVˣ⁻",
      "pUˣ⁻",
      "pTˣ⁻"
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvZGFuZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB0eXBlIHsgTmF6d2FQdW5rdHUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuXG4vKiogR3J1cGEgdyBtZW51IHB1bmt0w7N3OiBbdHl0dcWCLCBwdW5rdHkgcG8ga29sZWldLiAqL1xuZXhwb3J0IHR5cGUgR3J1cGFQdW5rdG93ID0gcmVhZG9ubHkgWyB0eXR1bDogc3RyaW5nLCBwdW5rdHk6IHJlYWRvbmx5IE5hendhUHVua3R1W10gXTtcblxuLyoqIEdydXB5IG1lbnUg4oCUIGphayBrb2x1bW55IGkgd2llcnN6ZSBwaWVyd3N6ZWogdGFiZWxpIHogxZtjaWFueS5odG1sLiBLYcW8ZHkgcHVua3QgamVzdCB3IGRva8WCYWRuaWUgamVkbmVqIGdydXBpZS4gKi9cbmV4cG9ydCBjb25zdCBHUlVQWV9QVU5LVE9XOiByZWFkb25seSBHcnVwYVB1bmt0b3dbXSA9IFtcblx0WyBcIsWacm9kZWtcIiwgWyBcInAwXCIgXSBdLFxuXHRbIFwiV2llcnpjaG/FgmtpIG/Fm21pb8WbY2lhbnUgKMWbcm9ka2kgxZtjaWFuIHN6ZcWbY2lhbnUpXCIsIFsgXCJwWuKBulwiLCBcInBa4oG7XCIsIFwicFnigbpcIiwgXCJwWeKBu1wiLCBcInBY4oG6XCIsIFwicFjigbtcIiBdIF0sXG5cdFsgXCJXaWVyemNob8WCa2kgc3plxZtjaWFudVwiLCBbIFwicFfigbpcIiwgXCJwV+KBu1wiLCBcInBW4oG6XCIsIFwicFbigbtcIiwgXCJwVeKBulwiLCBcInBV4oG7XCIsIFwicFTigbpcIiwgXCJwVOKBu1wiIF0gXSxcblx0WyBcIsWacm9ka2kgxZtjaWFuIG/Fm21pb8WbY2lhbnUgKOKAsywgwrExLzMpXCIsIFsgXCJwV+KBuuKAs1wiLCBcInBX4oG74oCzXCIsIFwicFbigbrigLNcIiwgXCJwVuKBu+KAs1wiLCBcInBV4oG64oCzXCIsIFwicFXigbvigLNcIiwgXCJwVOKBuuKAs1wiLCBcInBU4oG74oCzXCIgXSBdLFxuXHRbIFwixZpyb2RraSBjacSZxIcgKOKAsiwgwrEyLzMpXCIsIFsgXCJwV+KBuuKAslwiLCBcInBX4oG74oCyXCIsIFwicFbigbrigLJcIiwgXCJwVuKBu+KAslwiLCBcInBV4oG64oCyXCIsIFwicFXigbvigLJcIiwgXCJwVOKBuuKAslwiLCBcInBU4oG74oCyXCIgXSBdLFxuXHRbIFwixZpyb2RraSBrcmF3xJlkemkgc3plxZtjaWFudVwiLCBbIFwicFDigbpcIiwgXCJwUOKBu1wiLCBcInBR4oG6XCIsIFwicFHigbtcIiwgXCJwTeKBulwiLCBcInBN4oG7XCIsIFwicE7igbpcIiwgXCJwTuKBu1wiLCBcInBJ4oG6XCIsIFwicEnigbtcIiwgXCJwSuKBulwiLCBcInBK4oG7XCIgXSBdLFxuXHRbIFwiUHVua3R5IOG2uyAoeiA9IDEsIDAsIOKIkjEpXCIsIFsgXCJwV+G2u+KBulwiLCBcInBW4ba74oG6XCIsIFwicFXhtrvigbpcIiwgXCJwVOG2u+KBulwiLCBcInBX4ba74oGwXCIsIFwicFbhtrvigbBcIiwgXCJwVeG2u+KBsFwiLCBcInBU4ba74oGwXCIsIFwicFfhtrvigbtcIiwgXCJwVuG2u+KBu1wiLCBcInBV4ba74oG7XCIsIFwicFThtrvigbtcIiBdIF0sXG5cdFsgXCJQdW5rdHkgyrggKHkgPSAxLCAwLCDiiJIxKVwiLCBbIFwicFfKuOKBulwiLCBcInBWyrjigbpcIiwgXCJwVcq44oG6XCIsIFwicFTKuOKBulwiLCBcInBXyrjigbBcIiwgXCJwVsq44oGwXCIsIFwicFXKuOKBsFwiLCBcInBUyrjigbBcIiwgXCJwV8q44oG7XCIsIFwicFbKuOKBu1wiLCBcInBVyrjigbtcIiwgXCJwVMq44oG7XCIgXSBdLFxuXHRbIFwiUHVua3R5IMujICh4ID0gMSwgMCwg4oiSMSlcIiwgWyBcInBXy6PigbpcIiwgXCJwVsuj4oG6XCIsIFwicFXLo+KBulwiLCBcInBUy6PigbpcIiwgXCJwV8uj4oGwXCIsIFwicFbLo+KBsFwiLCBcInBVy6PigbBcIiwgXCJwVMuj4oGwXCIsIFwicFfLo+KBu1wiLCBcInBWy6PigbtcIiwgXCJwVcuj4oG7XCIsIFwicFTLo+KBu1wiIF0gXSxcbl07XG5cbi8qKlxuICogUHJvbWllxYQga3VsaSBwdW5rdHUgdyBqZWRub3N0a2FjaCBvc2k6IG5hIHN0YXJ0LCBuYWptbmllanN6eSwgbmFqd2nEmWtzenkgaSBrcm9rIHN1d2FrYS4gTmFqd2nEmWtzenkgamVzdCBtbmllanN6eVxuICogb2QgcG/Fgm93eSBuYWptbmllanN6ZWogb2RsZWfFgm/Fm2NpIG1pxJlkenkgcHVua3RhbWkgKDAuNDEgZGxhIHN6ZcWbY2lhbnUgwrExKSwgd2nEmWMga3VsZSBzacSZIG5pZSBzdHlrYWrEhS5cbiAqL1xuZXhwb3J0IGNvbnN0IFdJRUxLT1NDX1BVTktUVSA9IFsgMC4wOCwgMC4wMywgMC4yLCAwLjAxIF0gYXMgY29uc3Qgc2F0aXNmaWVzIHJlYWRvbmx5IFsgc3RhcnQ6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyLCBrcm9rOiBudW1iZXIgXTtcblxuLyoqIE9icnlzIGt1bGk6IG8gaWxlIHdpxJlrc3p5IG9kIGt1bGkgaSBqYWtpIG1hIGtvbG9yIOKAlCDFvGVieSBjaWVtbmUgcHVua3R5IChucC4gcDApIGJ5xYJ5IHdpZG9jem5lIG5hIGNpZW1ueW0gdGxlLiAqL1xuZXhwb3J0IGNvbnN0IFNLQUxBX09CUllTVSA9IDEuMztcbmV4cG9ydCBjb25zdCBLT0xPUl9PQlJZU1UgPSBcIiNlNmU2ZWVcIjtcblxuLyoqIE8gaWxlIHBpa3NlbGkgbmFkIHB1bmt0ZW0gc3RvaSBqZWdvIG5hendhLiAqL1xuZXhwb3J0IGNvbnN0IE5BWldBX05BRF9QVU5LVEVNID0gMjY7XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLCtDQUErQztBQUMvQyw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQU9qRCxtSEFBbUgsR0FDbkgsT0FBTyxNQUFNLGdCQUF5QztFQUNyRDtJQUFFO0lBQVU7TUFBRTtLQUFNO0dBQUU7RUFDdEI7SUFBRTtJQUFvRDtNQUFFO01BQU87TUFBTztNQUFPO01BQU87TUFBTztLQUFPO0dBQUU7RUFDcEc7SUFBRTtJQUF5QjtNQUFFO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87S0FBTztHQUFFO0VBQ3ZGO0lBQUU7SUFBc0M7TUFBRTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO0tBQVE7R0FBRTtFQUM1RztJQUFFO0lBQXlCO01BQUU7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtLQUFRO0dBQUU7RUFDL0Y7SUFBRTtJQUE2QjtNQUFFO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztLQUFPO0dBQUU7RUFDdkg7SUFBRTtJQUEyQjtNQUFFO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtLQUFRO0dBQUU7RUFDakk7SUFBRTtJQUEyQjtNQUFFO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtLQUFRO0dBQUU7RUFDakk7SUFBRTtJQUEyQjtNQUFFO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtLQUFRO0dBQUU7Q0FDakksQ0FBQztBQUVGOzs7Q0FHQyxHQUNELE9BQU8sTUFBTSxrQkFBa0I7RUFBRTtFQUFNO0VBQU07RUFBSztDQUFNLENBQXVGO0FBRS9JLGtIQUFrSCxHQUNsSCxPQUFPLE1BQU0sZUFBZSxJQUFJO0FBQ2hDLE9BQU8sTUFBTSxlQUFlLFVBQVU7QUFFdEMsK0NBQStDLEdBQy9DLE9BQU8sTUFBTSxvQkFBb0IsR0FBRyJ9