// @project-metadata
// Path: site/client/elementy-3d/punkty/zapis.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { PUNKTY_SZESCIANU } from "@/site/common/geom3d/punkty-szescianu.ts";
/** Liczba jak w tabeli: całkowita albo ułamek o mianowniku 2 lub 3 (np. −1/3); inne — dziesiętnie. */ export function ulamek(v) {
  for (const mianownik of [
    1,
    2,
    3
  ]){
    const licznik = Math.round(v * mianownik);
    if (Math.abs(v * mianownik - licznik) > 1e-9) continue;
    const znak = licznik < 0 ? "−" : "";
    return mianownik === 1 ? `${znak}${Math.abs(licznik)}` : `${znak}${Math.abs(licznik)}/${mianownik}`;
  }
  return String(v);
}
/** Opis punktu jak w tabeli: „pTᶻ⁰ = (1/2, 1/2, 0) = pI⁺′”. */ export function opisPunktu(n) {
  const [wsp, , drugaNazwa] = PUNKTY_SZESCIANU[n];
  return `${n} = (${wsp.map(ulamek).join(", ")})${drugaNazwa === null ? "" : ` = ${drugaNazwa}`}`;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS96YXBpcy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L3phcGlzLnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdHlwZSBOYXp3YVB1bmt0dSwgUFVOS1RZX1NaRVNDSUFOVSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9wdW5rdHktc3plc2NpYW51LnRzXCI7XG5cbi8qKiBMaWN6YmEgamFrIHcgdGFiZWxpOiBjYcWCa293aXRhIGFsYm8gdcWCYW1layBvIG1pYW5vd25pa3UgMiBsdWIgMyAobnAuIOKIkjEvMyk7IGlubmUg4oCUIGR6aWVzacSZdG5pZS4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1bGFtZWsoIHY6IG51bWJlciApOiBzdHJpbmcge1xuXHRmb3IgKCBjb25zdCBtaWFub3duaWsgb2YgWyAxLCAyLCAzIF0gKSB7XG5cdFx0Y29uc3QgbGljem5payA9IE1hdGgucm91bmQoIHYgKiBtaWFub3duaWsgKTtcblx0XHRpZiAoIE1hdGguYWJzKCB2ICogbWlhbm93bmlrIC0gbGljem5payApID4gMWUtOSApIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHpuYWsgPSBsaWN6bmlrIDwgMCA/IFwi4oiSXCIgOiBcIlwiO1xuXHRcdHJldHVybiBtaWFub3duaWsgPT09IDEgPyBgJHt6bmFrfSR7TWF0aC5hYnMoIGxpY3puaWsgKX1gIDogYCR7em5ha30ke01hdGguYWJzKCBsaWN6bmlrICl9LyR7bWlhbm93bmlrfWA7XG5cdH1cblx0cmV0dXJuIFN0cmluZyggdiApO1xufVxuXG4vKiogT3BpcyBwdW5rdHUgamFrIHcgdGFiZWxpOiDigJ5wVOG2u+KBsCA9ICgxLzIsIDEvMiwgMCkgPSBwSeKBuuKAsuKAnS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBvcGlzUHVua3R1KCBuOiBOYXp3YVB1bmt0dSApOiBzdHJpbmcge1xuXHRjb25zdCBbIHdzcCwgLCBkcnVnYU5hendhIF0gPSBQVU5LVFlfU1pFU0NJQU5VW25dO1xuXHRyZXR1cm4gYCR7bn0gPSAoJHt3c3AubWFwKCB1bGFtZWsgKS5qb2luKCBcIiwgXCIgKX0pJHtkcnVnYU5hendhID09PSBudWxsID8gXCJcIiA6IGAgPSAke2RydWdhTmF6d2F9YH1gO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixnREFBZ0Q7QUFDaEQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBMkIsZ0JBQWdCLFFBQVEsMkNBQTJDO0FBRTlGLG9HQUFvRyxHQUNwRyxPQUFPLFNBQVMsT0FBUSxDQUFTO0VBQ2hDLEtBQU0sTUFBTSxhQUFhO0lBQUU7SUFBRztJQUFHO0dBQUcsQ0FBRztJQUN0QyxNQUFNLFVBQVUsS0FBSyxLQUFLLENBQUUsSUFBSTtJQUNoQyxJQUFLLEtBQUssR0FBRyxDQUFFLElBQUksWUFBWSxXQUFZLE1BQU87SUFDbEQsTUFBTSxPQUFPLFVBQVUsSUFBSSxNQUFNO0lBQ2pDLE9BQU8sY0FBYyxJQUFJLEdBQUcsT0FBTyxLQUFLLEdBQUcsQ0FBRSxVQUFXLEdBQUcsR0FBRyxPQUFPLEtBQUssR0FBRyxDQUFFLFNBQVUsQ0FBQyxFQUFFLFdBQVc7RUFDeEc7RUFDQSxPQUFPLE9BQVE7QUFDaEI7QUFFQSw2REFBNkQsR0FDN0QsT0FBTyxTQUFTLFdBQVksQ0FBYztFQUN6QyxNQUFNLENBQUUsT0FBTyxXQUFZLEdBQUcsZ0JBQWdCLENBQUMsRUFBRTtFQUNqRCxPQUFPLEdBQUcsRUFBRSxJQUFJLEVBQUUsSUFBSSxHQUFHLENBQUUsUUFBUyxJQUFJLENBQUUsTUFBTyxDQUFDLEVBQUUsZUFBZSxPQUFPLEtBQUssQ0FBQyxHQUFHLEVBQUUsWUFBWSxFQUFFO0FBQ3BHIn0=