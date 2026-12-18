// @project-metadata
// Path: code/elementy-3d/punkty/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/** Grupy menu — rodzaje punktów z projects/GRID3D/ŹRÓDŁO_NAZW.html, w kolejności z tego pliku. Każdy punkt jest w dokładnie jednej grupie. */
export const GRUPY_PUNKTOW = [
    ["Środek", ["p0"]],
    ["Wierzchołki ośmiościanu (środki ścian sześcianu)", ["pZ⁺", "pZ⁻", "pY⁺", "pY⁻", "pX⁺", "pX⁻"]],
    ["Wierzchołki sześcianu", ["pU″⁺", "pU″⁻", "pW″⁺", "pW″⁻", "pV″⁺", "pV″⁻", "pT″⁺", "pT″⁻"]],
    ["Środki krawędzi sześcianu", ["pE⁺", "pE⁻", "pF⁺", "pF⁻", "pK⁺", "pK⁻", "pL⁺", "pL⁻", "pR⁺", "pR⁻", "pS⁺", "pS⁻"]],
    ["Środki ścian ośmiościanu (±1/3)", ["pU⁺", "pU⁻", "pW⁺", "pW⁻", "pV⁺", "pV⁻", "pT⁺", "pT⁻"]],
    ["Środki ścian faz (±2/3)", ["pU′⁺", "pU′⁻", "pW′⁺", "pW′⁻", "pV′⁺", "pV′⁻", "pT′⁺", "pT′⁻"]],
    ["Środki krawędzi ośmiościanu (⁰)", ["pUˣ⁰", "pUʸ⁰", "pUᶻ⁰", "pWˣ⁰", "pWʸ⁰", "pWᶻ⁰", "pVˣ⁰", "pVʸ⁰", "pVᶻ⁰", "pTˣ⁰", "pTʸ⁰", "pTᶻ⁰"]],
    ["Środki krawędzi faz", [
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
            "pA⁻",
        ]],
];
/**
 * Promień kuli punktu w jednostkach osi: na start, najmniejszy, największy i krok suwaka. Największy jest mniejszy
 * od połowy najmniejszej odległości między punktami (0.41 dla sześcianu ±1), więc kule się nie stykają.
 */
export const WIELKOSC_PUNKTU = [0.08, 0.03, 0.2, 0.01];
/** Obrys kuli: o ile większy od kuli i jaki ma kolor — żeby ciemne punkty (np. p0) były widoczne na ciemnym tle. */
export const SKALA_OBRYSU = 1.3;
export const KOLOR_OBRYSU = "#e6e6ee";
/** O ile pikseli nad punktem stoi jego nazwa. */
export const NAZWA_NAD_PUNKTEM = 26;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGFuZS5qcyIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlcyI6WyJjb2RlL2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQix3Q0FBd0M7QUFDeEMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFPakQsOElBQThJO0FBQzlJLE1BQU0sQ0FBQyxNQUFNLGFBQWEsR0FBNEI7SUFDckQsQ0FBRSxRQUFRLEVBQUUsQ0FBRSxJQUFJLENBQUUsQ0FBRTtJQUN0QixDQUFFLGtEQUFrRCxFQUFFLENBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLENBQUUsQ0FBRTtJQUNwRyxDQUFFLHVCQUF1QixFQUFFLENBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sQ0FBRSxDQUFFO0lBQy9GLENBQUUsMkJBQTJCLEVBQUUsQ0FBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBRSxDQUFFO0lBQ3ZILENBQUUsaUNBQWlDLEVBQUUsQ0FBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxDQUFFLENBQUU7SUFDakcsQ0FBRSx5QkFBeUIsRUFBRSxDQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUUsQ0FBRTtJQUNqRyxDQUFFLGlDQUFpQyxFQUFFLENBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxNQUFNLENBQUUsQ0FBRTtJQUN6SSxDQUFFLHFCQUFxQixFQUFFO1lBQ3hCLEtBQUs7WUFDTCxLQUFLO1lBQ0wsS0FBSztZQUNMLEtBQUs7WUFDTCxLQUFLO1lBQ0wsS0FBSztZQUNMLEtBQUs7WUFDTCxLQUFLO1lBQ0wsS0FBSztZQUNMLEtBQUs7WUFDTCxLQUFLO1lBQ0wsS0FBSztZQUNMLEtBQUs7WUFDTCxLQUFLO1lBQ0wsS0FBSztZQUNMLEtBQUs7WUFDTCxLQUFLO1lBQ0wsS0FBSztZQUNMLEtBQUs7WUFDTCxLQUFLO1lBQ0wsS0FBSztZQUNMLEtBQUs7WUFDTCxLQUFLO1lBQ0wsS0FBSztTQUNMLENBQUU7Q0FDSCxDQUFDO0FBRUY7OztHQUdHO0FBQ0gsTUFBTSxDQUFDLE1BQU0sZUFBZSxHQUFHLENBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUUsSUFBSSxDQUF3RixDQUFDO0FBRS9JLG9IQUFvSDtBQUNwSCxNQUFNLENBQUMsTUFBTSxZQUFZLEdBQUcsR0FBRyxDQUFDO0FBQ2hDLE1BQU0sQ0FBQyxNQUFNLFlBQVksR0FBRyxTQUFTLENBQUM7QUFFdEMsaURBQWlEO0FBQ2pELE1BQU0sQ0FBQyxNQUFNLGlCQUFpQixHQUFHLEVBQUUsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBjb2RlL2VsZW1lbnR5LTNkL3B1bmt0eS9kYW5lLnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHR5cGUgeyBOYXp3YVB1bmt0dSB9IGZyb20gXCJAL2NvZGUvZ2VvbTNkL3B1bmt0eS1zemVzY2lhbnUudHNcIjtcblxuLyoqIEdydXBhIHcgbWVudSBwdW5rdMOzdzogW3R5dHXFgiwgcHVua3R5IHBvIGtvbGVpXS4gKi9cbmV4cG9ydCB0eXBlIEdydXBhUHVua3RvdyA9IHJlYWRvbmx5IFsgdHl0dWw6IHN0cmluZywgcHVua3R5OiByZWFkb25seSBOYXp3YVB1bmt0dVtdIF07XG5cbi8qKiBHcnVweSBtZW51IOKAlCByb2R6YWplIHB1bmt0w7N3IHogcHJvamVjdHMvR1JJRDNEL8W5UsOTRMWBT19OQVpXLmh0bWwsIHcga29sZWpub8WbY2kgeiB0ZWdvIHBsaWt1LiBLYcW8ZHkgcHVua3QgamVzdCB3IGRva8WCYWRuaWUgamVkbmVqIGdydXBpZS4gKi9cbmV4cG9ydCBjb25zdCBHUlVQWV9QVU5LVE9XOiByZWFkb25seSBHcnVwYVB1bmt0b3dbXSA9IFtcblx0WyBcIsWacm9kZWtcIiwgWyBcInAwXCIgXSBdLFxuXHRbIFwiV2llcnpjaG/FgmtpIG/Fm21pb8WbY2lhbnUgKMWbcm9ka2kgxZtjaWFuIHN6ZcWbY2lhbnUpXCIsIFsgXCJwWuKBulwiLCBcInBa4oG7XCIsIFwicFnigbpcIiwgXCJwWeKBu1wiLCBcInBY4oG6XCIsIFwicFjigbtcIiBdIF0sXG5cdFsgXCJXaWVyemNob8WCa2kgc3plxZtjaWFudVwiLCBbIFwicFXigLPigbpcIiwgXCJwVeKAs+KBu1wiLCBcInBX4oCz4oG6XCIsIFwicFfigLPigbtcIiwgXCJwVuKAs+KBulwiLCBcInBW4oCz4oG7XCIsIFwicFTigLPigbpcIiwgXCJwVOKAs+KBu1wiIF0gXSxcblx0WyBcIsWacm9ka2kga3Jhd8SZZHppIHN6ZcWbY2lhbnVcIiwgWyBcInBF4oG6XCIsIFwicEXigbtcIiwgXCJwRuKBulwiLCBcInBG4oG7XCIsIFwicEvigbpcIiwgXCJwS+KBu1wiLCBcInBM4oG6XCIsIFwicEzigbtcIiwgXCJwUuKBulwiLCBcInBS4oG7XCIsIFwicFPigbpcIiwgXCJwU+KBu1wiIF0gXSxcblx0WyBcIsWacm9ka2kgxZtjaWFuIG/Fm21pb8WbY2lhbnUgKMKxMS8zKVwiLCBbIFwicFXigbpcIiwgXCJwVeKBu1wiLCBcInBX4oG6XCIsIFwicFfigbtcIiwgXCJwVuKBulwiLCBcInBW4oG7XCIsIFwicFTigbpcIiwgXCJwVOKBu1wiIF0gXSxcblx0WyBcIsWacm9ka2kgxZtjaWFuIGZheiAowrEyLzMpXCIsIFsgXCJwVeKAsuKBulwiLCBcInBV4oCy4oG7XCIsIFwicFfigLLigbpcIiwgXCJwV+KAsuKBu1wiLCBcInBW4oCy4oG6XCIsIFwicFbigLLigbtcIiwgXCJwVOKAsuKBulwiLCBcInBU4oCy4oG7XCIgXSBdLFxuXHRbIFwixZpyb2RraSBrcmF3xJlkemkgb8WbbWlvxZtjaWFudSAo4oGwKVwiLCBbIFwicFXLo+KBsFwiLCBcInBVyrjigbBcIiwgXCJwVeG2u+KBsFwiLCBcInBXy6PigbBcIiwgXCJwV8q44oGwXCIsIFwicFfhtrvigbBcIiwgXCJwVsuj4oGwXCIsIFwicFbKuOKBsFwiLCBcInBW4ba74oGwXCIsIFwicFTLo+KBsFwiLCBcInBUyrjigbBcIiwgXCJwVOG2u+KBsFwiIF0gXSxcblx0WyBcIsWacm9ka2kga3Jhd8SZZHppIGZhelwiLCBbXG5cdFx0XCJwTuKBulwiLFxuXHRcdFwicEjigbpcIixcblx0XHRcInBC4oG6XCIsXG5cdFx0XCJwTuKBu1wiLFxuXHRcdFwicEjigbtcIixcblx0XHRcInBC4oG7XCIsXG5cdFx0XCJwUeKBulwiLFxuXHRcdFwicErigbpcIixcblx0XHRcInBE4oG6XCIsXG5cdFx0XCJwUeKBu1wiLFxuXHRcdFwicErigbtcIixcblx0XHRcInBE4oG7XCIsXG5cdFx0XCJwUOKBulwiLFxuXHRcdFwicEnigbpcIixcblx0XHRcInBD4oG6XCIsXG5cdFx0XCJwUOKBu1wiLFxuXHRcdFwicEnigbtcIixcblx0XHRcInBD4oG7XCIsXG5cdFx0XCJwTeKBulwiLFxuXHRcdFwicEfigbpcIixcblx0XHRcInBB4oG6XCIsXG5cdFx0XCJwTeKBu1wiLFxuXHRcdFwicEfigbtcIixcblx0XHRcInBB4oG7XCIsXG5cdF0gXSxcbl07XG5cbi8qKlxuICogUHJvbWllxYQga3VsaSBwdW5rdHUgdyBqZWRub3N0a2FjaCBvc2k6IG5hIHN0YXJ0LCBuYWptbmllanN6eSwgbmFqd2nEmWtzenkgaSBrcm9rIHN1d2FrYS4gTmFqd2nEmWtzenkgamVzdCBtbmllanN6eVxuICogb2QgcG/Fgm93eSBuYWptbmllanN6ZWogb2RsZWfFgm/Fm2NpIG1pxJlkenkgcHVua3RhbWkgKDAuNDEgZGxhIHN6ZcWbY2lhbnUgwrExKSwgd2nEmWMga3VsZSBzacSZIG5pZSBzdHlrYWrEhS5cbiAqL1xuZXhwb3J0IGNvbnN0IFdJRUxLT1NDX1BVTktUVSA9IFsgMC4wOCwgMC4wMywgMC4yLCAwLjAxIF0gYXMgY29uc3Qgc2F0aXNmaWVzIHJlYWRvbmx5IFsgc3RhcnQ6IG51bWJlciwgbWluOiBudW1iZXIsIG1heDogbnVtYmVyLCBrcm9rOiBudW1iZXIgXTtcblxuLyoqIE9icnlzIGt1bGk6IG8gaWxlIHdpxJlrc3p5IG9kIGt1bGkgaSBqYWtpIG1hIGtvbG9yIOKAlCDFvGVieSBjaWVtbmUgcHVua3R5IChucC4gcDApIGJ5xYJ5IHdpZG9jem5lIG5hIGNpZW1ueW0gdGxlLiAqL1xuZXhwb3J0IGNvbnN0IFNLQUxBX09CUllTVSA9IDEuMztcbmV4cG9ydCBjb25zdCBLT0xPUl9PQlJZU1UgPSBcIiNlNmU2ZWVcIjtcblxuLyoqIE8gaWxlIHBpa3NlbGkgbmFkIHB1bmt0ZW0gc3RvaSBqZWdvIG5hendhLiAqL1xuZXhwb3J0IGNvbnN0IE5BWldBX05BRF9QVU5LVEVNID0gMjY7XG4iXX0=