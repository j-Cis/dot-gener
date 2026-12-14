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
/** Opis punktu: „pTᶻ⁰ = (1/2, 1/2, 0)”. */ export function opisPunktu(n) {
  return `${n} = (${PUNKTY_SZESCIANU[n][0].map(ulamek).join(", ")})`;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS96YXBpcy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBAcHJvamVjdC1tZXRhZGF0YVxuLy8gUGF0aDogc2l0ZS9jbGllbnQvZWxlbWVudHktM2QvcHVua3R5L3phcGlzLnRzXG4vLyBBdXRob3I6IEphbiBSb21hbiBDaXNvd3NraVxuLy8gT1JDSUQ6IGh0dHBzOi8vb3JjaWQub3JnLzAwMDktMDAwOS0yOTA3LTM3OTJcbi8vIFJlcG9zaXRvcnk6IGh0dHBzOi8vZ2l0aHViLmNvbS9qLUNpcy9kb3QtZ2VuZXJcblxuaW1wb3J0IHsgdHlwZSBOYXp3YVB1bmt0dSwgUFVOS1RZX1NaRVNDSUFOVSB9IGZyb20gXCJAL3NpdGUvY29tbW9uL2dlb20zZC9wdW5rdHktc3plc2NpYW51LnRzXCI7XG5cbi8qKiBMaWN6YmEgamFrIHcgdGFiZWxpOiBjYcWCa293aXRhIGFsYm8gdcWCYW1layBvIG1pYW5vd25pa3UgMiBsdWIgMyAobnAuIOKIkjEvMyk7IGlubmUg4oCUIGR6aWVzacSZdG5pZS4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1bGFtZWsoIHY6IG51bWJlciApOiBzdHJpbmcge1xuXHRmb3IgKCBjb25zdCBtaWFub3duaWsgb2YgWyAxLCAyLCAzIF0gKSB7XG5cdFx0Y29uc3QgbGljem5payA9IE1hdGgucm91bmQoIHYgKiBtaWFub3duaWsgKTtcblx0XHRpZiAoIE1hdGguYWJzKCB2ICogbWlhbm93bmlrIC0gbGljem5payApID4gMWUtOSApIGNvbnRpbnVlO1xuXHRcdGNvbnN0IHpuYWsgPSBsaWN6bmlrIDwgMCA/IFwi4oiSXCIgOiBcIlwiO1xuXHRcdHJldHVybiBtaWFub3duaWsgPT09IDEgPyBgJHt6bmFrfSR7TWF0aC5hYnMoIGxpY3puaWsgKX1gIDogYCR7em5ha30ke01hdGguYWJzKCBsaWN6bmlrICl9LyR7bWlhbm93bmlrfWA7XG5cdH1cblx0cmV0dXJuIFN0cmluZyggdiApO1xufVxuXG4vKiogT3BpcyBwdW5rdHU6IOKAnnBU4ba74oGwID0gKDEvMiwgMS8yLCAwKeKAnS4gKi9cbmV4cG9ydCBmdW5jdGlvbiBvcGlzUHVua3R1KCBuOiBOYXp3YVB1bmt0dSApOiBzdHJpbmcge1xuXHRyZXR1cm4gYCR7bn0gPSAoJHtQVU5LVFlfU1pFU0NJQU5VW25dWzBdLm1hcCggdWxhbWVrICkuam9pbiggXCIsIFwiICl9KWA7XG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLGdEQUFnRDtBQUNoRCw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxTQUEyQixnQkFBZ0IsUUFBUSwyQ0FBMkM7QUFFOUYsb0dBQW9HLEdBQ3BHLE9BQU8sU0FBUyxPQUFRLENBQVM7RUFDaEMsS0FBTSxNQUFNLGFBQWE7SUFBRTtJQUFHO0lBQUc7R0FBRyxDQUFHO0lBQ3RDLE1BQU0sVUFBVSxLQUFLLEtBQUssQ0FBRSxJQUFJO0lBQ2hDLElBQUssS0FBSyxHQUFHLENBQUUsSUFBSSxZQUFZLFdBQVksTUFBTztJQUNsRCxNQUFNLE9BQU8sVUFBVSxJQUFJLE1BQU07SUFDakMsT0FBTyxjQUFjLElBQUksR0FBRyxPQUFPLEtBQUssR0FBRyxDQUFFLFVBQVcsR0FBRyxHQUFHLE9BQU8sS0FBSyxHQUFHLENBQUUsU0FBVSxDQUFDLEVBQUUsV0FBVztFQUN4RztFQUNBLE9BQU8sT0FBUTtBQUNoQjtBQUVBLHlDQUF5QyxHQUN6QyxPQUFPLFNBQVMsV0FBWSxDQUFjO0VBQ3pDLE9BQU8sR0FBRyxFQUFFLElBQUksRUFBRSxnQkFBZ0IsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEdBQUcsQ0FBRSxRQUFTLElBQUksQ0FBRSxNQUFPLENBQUMsQ0FBQztBQUN2RSJ9