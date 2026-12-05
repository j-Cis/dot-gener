// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
/**
 * Kierunki, na których może leżeć wybrany wierzchołek bryły. Prosta przez środek i ten wierzchołek staje się osią
 * obrotu bryły; obrót wokół niej ustawia suwak.
 */ export const KIERUNKI = [
  [
    1,
    0,
    0
  ],
  [
    0,
    1,
    0
  ],
  [
    0,
    0,
    1
  ],
  [
    1,
    1,
    1
  ],
  [
    -1,
    1,
    1
  ],
  [
    1,
    -1,
    1
  ],
  [
    1,
    1,
    -1
  ],
  [
    1,
    0,
    1
  ],
  [
    -1,
    0,
    1
  ],
  [
    0,
    1,
    1
  ],
  [
    0,
    -1,
    1
  ],
  [
    1,
    1,
    0
  ],
  [
    -1,
    1,
    0
  ]
];
/** Kierunek na start: wierzchołek na osi z, czyli „do góry”. */ export const KIERUNEK_DOMYSLNY = 2;
/** Kolory brył — różne od kolorów osi (czerwony, zielony, niebieski). */ export const KOLORY = {
  czworoscian: "#fa7e19",
  szescian: "#9b6cf0",
  osmioscian: "#1fb5a8",
  dwunastoscian: "#e05bb5",
  dwudziestoscian: "#e3c13b"
};
/**
 * Odcień kul i belek względem koloru bryły — przesunięcie jasności w HSL (−1…1): kule jaśniejsze, belki ciemniejsze,
 * żeby węzły nie zlewały się z krawędziami.
 */ export const JASNOSC_KUL = 0.16;
export const JASNOSC_BELEK = -0.1;
/**
 * Węzły zakotwiczone — dla diagnostyki mają inny odcień niż pozostałe kule: pierwszy (na kierunku „1. wierzchołek na”)
 * jest prawie biały, drugi (na kierunku „2. wierzchołek na”) jasny i przesunięty w barwie.
 */ export const ODCIEN_KOTWICY_1 = [
  0,
  -0.2,
  0.32
];
export const ODCIEN_KOTWICY_2 = [
  0.12,
  0,
  0.2
];
/** Promień kuli wierzchołka (w jednostkach osi; promień sfery opisanej na bryle to 1). */ export const PROMIEN_KULI = 0.045;
/** Promień belki krawędzi. */ export const PROMIEN_BELKI = 0.015;
/** Krycie ścian: bardzo przezroczyste, tylko delikatnie widoczne. */ export const KRYCIE_SCIAN = 0.08;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL2JyeWx5LXBsYXRvbnNraWUvZGFuZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvYnJ5bHktcGxhdG9uc2tpZS9kYW5lLnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHR5cGUgeyBLbHVjekJyeWx5UGxhdG9uc2tpZWogfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2QvYnJ5bHktcGxhdG9uc2tpZS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBLaWVydW5raSwgbmEga3TDs3J5Y2ggbW/FvGUgbGXFvGXEhyB3eWJyYW55IHdpZXJ6Y2hvxYJlayBicnnFgnkuIFByb3N0YSBwcnpleiDFm3JvZGVrIGkgdGVuIHdpZXJ6Y2hvxYJlayBzdGFqZSBzacSZIG9zacSFXG4gKiBvYnJvdHUgYnJ5xYJ5OyBvYnLDs3Qgd29rw7PFgiBuaWVqIHVzdGF3aWEgc3V3YWsuXG4gKi9cbmV4cG9ydCBjb25zdCBLSUVSVU5LSSA9IFtcblx0WyAxLCAwLCAwIF0sXG5cdFsgMCwgMSwgMCBdLFxuXHRbIDAsIDAsIDEgXSxcblx0WyAxLCAxLCAxIF0sXG5cdFsgLTEsIDEsIDEgXSxcblx0WyAxLCAtMSwgMSBdLFxuXHRbIDEsIDEsIC0xIF0sXG5cdFsgMSwgMCwgMSBdLFxuXHRbIC0xLCAwLCAxIF0sXG5cdFsgMCwgMSwgMSBdLFxuXHRbIDAsIC0xLCAxIF0sXG5cdFsgMSwgMSwgMCBdLFxuXHRbIC0xLCAxLCAwIF0sXG5dIGFzIGNvbnN0IHNhdGlzZmllcyByZWFkb25seSBXZWt0b3IzW107XG5cbi8qKiBLaWVydW5layBuYSBzdGFydDogd2llcnpjaG/FgmVrIG5hIG9zaSB6LCBjenlsaSDigJ5kbyBnw7NyeeKAnS4gKi9cbmV4cG9ydCBjb25zdCBLSUVSVU5FS19ET01ZU0xOWSA9IDI7XG5cbi8qKiBLb2xvcnkgYnJ5xYIg4oCUIHLDs8W8bmUgb2Qga29sb3LDs3cgb3NpIChjemVyd29ueSwgemllbG9ueSwgbmllYmllc2tpKS4gKi9cbmV4cG9ydCBjb25zdCBLT0xPUlk6IHsgcmVhZG9ubHkgW0sgaW4gS2x1Y3pCcnlseVBsYXRvbnNraWVqXTogc3RyaW5nIH0gPSB7XG5cdGN6d29yb3NjaWFuOiBcIiNmYTdlMTlcIixcblx0c3plc2NpYW46IFwiIzliNmNmMFwiLFxuXHRvc21pb3NjaWFuOiBcIiMxZmI1YThcIixcblx0ZHd1bmFzdG9zY2lhbjogXCIjZTA1YmI1XCIsXG5cdGR3dWR6aWVzdG9zY2lhbjogXCIjZTNjMTNiXCIsXG59O1xuXG4vKipcbiAqIE9kY2llxYQga3VsIGkgYmVsZWsgd3pnbMSZZGVtIGtvbG9ydSBicnnFgnkg4oCUIHByemVzdW5pxJljaWUgamFzbm/Fm2NpIHcgSFNMICjiiJIx4oCmMSk6IGt1bGUgamHFm25pZWpzemUsIGJlbGtpIGNpZW1uaWVqc3plLFxuICogxbxlYnkgd8SZesWCeSBuaWUgemxld2HFgnkgc2nEmSB6IGtyYXfEmWR6aWFtaS5cbiAqL1xuZXhwb3J0IGNvbnN0IEpBU05PU0NfS1VMID0gMC4xNjtcbmV4cG9ydCBjb25zdCBKQVNOT1NDX0JFTEVLID0gLTAuMTtcblxuLyoqIFByemVzdW5pxJljaWUgb2RjaWVuaWEgdyBIU0w6IFtiYXJ3YSwgbmFzeWNlbmllLCBqYXNub8WbxIddLCBrYcW8ZGUg4oiSMeKApjEgKGJhcndhOiAxID0gcGXFgm5lIGtvxYJvKS4gKi9cbmV4cG9ydCB0eXBlIFByemVzdW5pZWNpZUhTTCA9IHJlYWRvbmx5IFsgYmFyd2E6IG51bWJlciwgbmFzeWNlbmllOiBudW1iZXIsIGphc25vc2M6IG51bWJlciBdO1xuXG4vKipcbiAqIFfEmXrFgnkgemFrb3R3aWN6b25lIOKAlCBkbGEgZGlhZ25vc3R5a2kgbWFqxIUgaW5ueSBvZGNpZcWEIG5pxbwgcG96b3N0YcWCZSBrdWxlOiBwaWVyd3N6eSAobmEga2llcnVua3Ug4oCeMS4gd2llcnpjaG/FgmVrIG5h4oCdKVxuICogamVzdCBwcmF3aWUgYmlhxYJ5LCBkcnVnaSAobmEga2llcnVua3Ug4oCeMi4gd2llcnpjaG/FgmVrIG5h4oCdKSBqYXNueSBpIHByemVzdW5pxJl0eSB3IGJhcndpZS5cbiAqL1xuZXhwb3J0IGNvbnN0IE9EQ0lFTl9LT1RXSUNZXzE6IFByemVzdW5pZWNpZUhTTCA9IFsgMCwgLTAuMiwgMC4zMiBdO1xuZXhwb3J0IGNvbnN0IE9EQ0lFTl9LT1RXSUNZXzI6IFByemVzdW5pZWNpZUhTTCA9IFsgMC4xMiwgMCwgMC4yIF07XG5cbi8qKiBQcm9taWXFhCBrdWxpIHdpZXJ6Y2hvxYJrYSAodyBqZWRub3N0a2FjaCBvc2k7IHByb21pZcWEIHNmZXJ5IG9waXNhbmVqIG5hIGJyeWxlIHRvIDEpLiAqL1xuZXhwb3J0IGNvbnN0IFBST01JRU5fS1VMSSA9IDAuMDQ1O1xuLyoqIFByb21pZcWEIGJlbGtpIGtyYXfEmWR6aS4gKi9cbmV4cG9ydCBjb25zdCBQUk9NSUVOX0JFTEtJID0gMC4wMTU7XG4vKiogS3J5Y2llIMWbY2lhbjogYmFyZHpvIHByemV6cm9jenlzdGUsIHR5bGtvIGRlbGlrYXRuaWUgd2lkb2N6bmUuICovXG5leHBvcnQgY29uc3QgS1JZQ0lFX1NDSUFOID0gMC4wODtcbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIseURBQXlEO0FBQ3pELDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBS2pEOzs7Q0FHQyxHQUNELE9BQU8sTUFBTSxXQUFXO0VBQ3ZCO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDWDtJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ1g7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNYO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDWDtJQUFFLENBQUM7SUFBRztJQUFHO0dBQUc7RUFDWjtJQUFFO0lBQUcsQ0FBQztJQUFHO0dBQUc7RUFDWjtJQUFFO0lBQUc7SUFBRyxDQUFDO0dBQUc7RUFDWjtJQUFFO0lBQUc7SUFBRztHQUFHO0VBQ1g7SUFBRSxDQUFDO0lBQUc7SUFBRztHQUFHO0VBQ1o7SUFBRTtJQUFHO0lBQUc7R0FBRztFQUNYO0lBQUU7SUFBRyxDQUFDO0lBQUc7R0FBRztFQUNaO0lBQUU7SUFBRztJQUFHO0dBQUc7RUFDWDtJQUFFLENBQUM7SUFBRztJQUFHO0dBQUc7Q0FDWixDQUF1QztBQUV4Qyw4REFBOEQsR0FDOUQsT0FBTyxNQUFNLG9CQUFvQixFQUFFO0FBRW5DLHVFQUF1RSxHQUN2RSxPQUFPLE1BQU0sU0FBNEQ7RUFDeEUsYUFBYTtFQUNiLFVBQVU7RUFDVixZQUFZO0VBQ1osZUFBZTtFQUNmLGlCQUFpQjtBQUNsQixFQUFFO0FBRUY7OztDQUdDLEdBQ0QsT0FBTyxNQUFNLGNBQWMsS0FBSztBQUNoQyxPQUFPLE1BQU0sZ0JBQWdCLENBQUMsSUFBSTtBQUtsQzs7O0NBR0MsR0FDRCxPQUFPLE1BQU0sbUJBQW9DO0VBQUU7RUFBRyxDQUFDO0VBQUs7Q0FBTSxDQUFDO0FBQ25FLE9BQU8sTUFBTSxtQkFBb0M7RUFBRTtFQUFNO0VBQUc7Q0FBSyxDQUFDO0FBRWxFLHdGQUF3RixHQUN4RixPQUFPLE1BQU0sZUFBZSxNQUFNO0FBQ2xDLDRCQUE0QixHQUM1QixPQUFPLE1BQU0sZ0JBQWdCLE1BQU07QUFDbkMsbUVBQW1FLEdBQ25FLE9BQU8sTUFBTSxlQUFlLEtBQUsifQ==