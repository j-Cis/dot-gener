// @project-metadata
// Path: site/client/elementy-3d/punkty/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/** Grupy menu — rodzaje punktów z drafts/ŹRÓDŁO_NAZW.ts.txt, w kolejności z tego pliku. Każdy punkt jest w dokładnie jednej grupie. */ export const GRUPY_PUNKTOW = [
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
      "pW″⁺",
      "pW″⁻",
      "pV″⁺",
      "pV″⁻",
      "pU″⁺",
      "pU″⁻",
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
    "Środki ścian faz (±2/3)",
    [
      "pW′⁺",
      "pW′⁻",
      "pV′⁺",
      "pV′⁻",
      "pU′⁺",
      "pU′⁻",
      "pT′⁺",
      "pT′⁻"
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
      "pN⁺",
      "pH⁺",
      "pB⁺",
      "pN⁻",
      "pH⁻",
      "pB⁻",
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9lbGVtZW50eS0zZC9wdW5rdHkvZGFuZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB0eXBlIHsgTmF6d2FQdW5rdHUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvcHVua3R5LXN6ZXNjaWFudS50c1wiO1xuXG4vKiogR3J1cGEgdyBtZW51IHB1bmt0w7N3OiBbdHl0dcWCLCBwdW5rdHkgcG8ga29sZWldLiAqL1xuZXhwb3J0IHR5cGUgR3J1cGFQdW5rdG93ID0gcmVhZG9ubHkgWyB0eXR1bDogc3RyaW5nLCBwdW5rdHk6IHJlYWRvbmx5IE5hendhUHVua3R1W10gXTtcblxuLyoqIEdydXB5IG1lbnUg4oCUIHJvZHphamUgcHVua3TDs3cgeiBkcmFmdHMvxblSw5NExYFPX05BWlcudHMudHh0LCB3IGtvbGVqbm/Fm2NpIHogdGVnbyBwbGlrdS4gS2HFvGR5IHB1bmt0IGplc3QgdyBkb2vFgmFkbmllIGplZG5laiBncnVwaWUuICovXG5leHBvcnQgY29uc3QgR1JVUFlfUFVOS1RPVzogcmVhZG9ubHkgR3J1cGFQdW5rdG93W10gPSBbXG5cdFsgXCLFmnJvZGVrXCIsIFsgXCJwMFwiIF0gXSxcblx0WyBcIldpZXJ6Y2hvxYJraSBvxZttaW/Fm2NpYW51ICjFm3JvZGtpIMWbY2lhbiBzemXFm2NpYW51KVwiLCBbIFwicFrigbpcIiwgXCJwWuKBu1wiLCBcInBZ4oG6XCIsIFwicFnigbtcIiwgXCJwWOKBulwiLCBcInBY4oG7XCIgXSBdLFxuXHRbIFwiV2llcnpjaG/FgmtpIHN6ZcWbY2lhbnVcIiwgWyBcInBX4oCz4oG6XCIsIFwicFfigLPigbtcIiwgXCJwVuKAs+KBulwiLCBcInBW4oCz4oG7XCIsIFwicFXigLPigbpcIiwgXCJwVeKAs+KBu1wiLCBcInBU4oCz4oG6XCIsIFwicFTigLPigbtcIiBdIF0sXG5cdFsgXCLFmnJvZGtpIGtyYXfEmWR6aSBzemXFm2NpYW51XCIsIFsgXCJwReKBulwiLCBcInBF4oG7XCIsIFwicEbigbpcIiwgXCJwRuKBu1wiLCBcInBL4oG6XCIsIFwicEvigbtcIiwgXCJwTOKBulwiLCBcInBM4oG7XCIsIFwicFLigbpcIiwgXCJwUuKBu1wiLCBcInBT4oG6XCIsIFwicFPigbtcIiBdIF0sXG5cdFsgXCLFmnJvZGtpIMWbY2lhbiBvxZttaW/Fm2NpYW51ICjCsTEvMylcIiwgWyBcInBX4oG6XCIsIFwicFfigbtcIiwgXCJwVuKBulwiLCBcInBW4oG7XCIsIFwicFXigbpcIiwgXCJwVeKBu1wiLCBcInBU4oG6XCIsIFwicFTigbtcIiBdIF0sXG5cdFsgXCLFmnJvZGtpIMWbY2lhbiBmYXogKMKxMi8zKVwiLCBbIFwicFfigLLigbpcIiwgXCJwV+KAsuKBu1wiLCBcInBW4oCy4oG6XCIsIFwicFbigLLigbtcIiwgXCJwVeKAsuKBulwiLCBcInBV4oCy4oG7XCIsIFwicFTigLLigbpcIiwgXCJwVOKAsuKBu1wiIF0gXSxcblx0WyBcIsWacm9ka2kga3Jhd8SZZHppIG/Fm21pb8WbY2lhbnUgKOKBsClcIiwgWyBcInBXy6PigbBcIiwgXCJwV8q44oGwXCIsIFwicFfhtrvigbBcIiwgXCJwVsuj4oGwXCIsIFwicFbKuOKBsFwiLCBcInBW4ba74oGwXCIsIFwicFXLo+KBsFwiLCBcInBVyrjigbBcIiwgXCJwVeG2u+KBsFwiLCBcInBUy6PigbBcIiwgXCJwVMq44oGwXCIsIFwicFThtrvigbBcIiBdIF0sXG5cdFsgXCLFmnJvZGtpIGtyYXfEmWR6aSBmYXpcIiwgW1xuXHRcdFwicFHigbpcIixcblx0XHRcInBK4oG6XCIsXG5cdFx0XCJwROKBulwiLFxuXHRcdFwicFHigbtcIixcblx0XHRcInBK4oG7XCIsXG5cdFx0XCJwROKBu1wiLFxuXHRcdFwicFDigbpcIixcblx0XHRcInBJ4oG6XCIsXG5cdFx0XCJwQ+KBulwiLFxuXHRcdFwicFDigbtcIixcblx0XHRcInBJ4oG7XCIsXG5cdFx0XCJwQ+KBu1wiLFxuXHRcdFwicE7igbpcIixcblx0XHRcInBI4oG6XCIsXG5cdFx0XCJwQuKBulwiLFxuXHRcdFwicE7igbtcIixcblx0XHRcInBI4oG7XCIsXG5cdFx0XCJwQuKBu1wiLFxuXHRcdFwicE3igbpcIixcblx0XHRcInBH4oG6XCIsXG5cdFx0XCJwQeKBulwiLFxuXHRcdFwicE3igbtcIixcblx0XHRcInBH4oG7XCIsXG5cdFx0XCJwQeKBu1wiLFxuXHRdIF0sXG5dO1xuXG4vKipcbiAqIFByb21pZcWEIGt1bGkgcHVua3R1IHcgamVkbm9zdGthY2ggb3NpOiBuYSBzdGFydCwgbmFqbW5pZWpzenksIG5handpxJlrc3p5IGkga3JvayBzdXdha2EuIE5handpxJlrc3p5IGplc3QgbW5pZWpzenlcbiAqIG9kIHBvxYJvd3kgbmFqbW5pZWpzemVqIG9kbGVnxYJvxZtjaSBtacSZZHp5IHB1bmt0YW1pICgwLjQxIGRsYSBzemXFm2NpYW51IMKxMSksIHdpxJljIGt1bGUgc2nEmSBuaWUgc3R5a2FqxIUuXG4gKi9cbmV4cG9ydCBjb25zdCBXSUVMS09TQ19QVU5LVFUgPSBbIDAuMDgsIDAuMDMsIDAuMiwgMC4wMSBdIGFzIGNvbnN0IHNhdGlzZmllcyByZWFkb25seSBbIHN0YXJ0OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlciwga3JvazogbnVtYmVyIF07XG5cbi8qKiBPYnJ5cyBrdWxpOiBvIGlsZSB3acSZa3N6eSBvZCBrdWxpIGkgamFraSBtYSBrb2xvciDigJQgxbxlYnkgY2llbW5lIHB1bmt0eSAobnAuIHAwKSBiecWCeSB3aWRvY3puZSBuYSBjaWVtbnltIHRsZS4gKi9cbmV4cG9ydCBjb25zdCBTS0FMQV9PQlJZU1UgPSAxLjM7XG5leHBvcnQgY29uc3QgS09MT1JfT0JSWVNVID0gXCIjZTZlNmVlXCI7XG5cbi8qKiBPIGlsZSBwaWtzZWxpIG5hZCBwdW5rdGVtIHN0b2kgamVnbyBuYXp3YS4gKi9cbmV4cG9ydCBjb25zdCBOQVpXQV9OQURfUFVOS1RFTSA9IDI2O1xuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQiwrQ0FBK0M7QUFDL0MsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFPakQscUlBQXFJLEdBQ3JJLE9BQU8sTUFBTSxnQkFBeUM7RUFDckQ7SUFBRTtJQUFVO01BQUU7S0FBTTtHQUFFO0VBQ3RCO0lBQUU7SUFBb0Q7TUFBRTtNQUFPO01BQU87TUFBTztNQUFPO01BQU87S0FBTztHQUFFO0VBQ3BHO0lBQUU7SUFBeUI7TUFBRTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO0tBQVE7R0FBRTtFQUMvRjtJQUFFO0lBQTZCO01BQUU7TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztNQUFPO0tBQU87R0FBRTtFQUN2SDtJQUFFO0lBQW1DO01BQUU7TUFBTztNQUFPO01BQU87TUFBTztNQUFPO01BQU87TUFBTztLQUFPO0dBQUU7RUFDakc7SUFBRTtJQUEyQjtNQUFFO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7S0FBUTtHQUFFO0VBQ2pHO0lBQUU7SUFBbUM7TUFBRTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7TUFBUTtNQUFRO01BQVE7S0FBUTtHQUFFO0VBQ3pJO0lBQUU7SUFBdUI7TUFDeEI7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO01BQ0E7TUFDQTtNQUNBO0tBQ0E7R0FBRTtDQUNILENBQUM7QUFFRjs7O0NBR0MsR0FDRCxPQUFPLE1BQU0sa0JBQWtCO0VBQUU7RUFBTTtFQUFNO0VBQUs7Q0FBTSxDQUF1RjtBQUUvSSxrSEFBa0gsR0FDbEgsT0FBTyxNQUFNLGVBQWUsSUFBSTtBQUNoQyxPQUFPLE1BQU0sZUFBZSxVQUFVO0FBRXRDLCtDQUErQyxHQUMvQyxPQUFPLE1BQU0sb0JBQW9CLEdBQUcifQ==