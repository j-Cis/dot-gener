// @project-metadata
// Path: site/client/elementy-3d/odcinki/zapis.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { ODCINKI_SZESCIANU } from "@/site/common/geom3d/odcinki-szescianu.ts";
import { ulamek } from "@/site/client/elementy-3d/punkty/zapis.ts";
/** Tekst znacznika i napisu na scenie: nazwa i inne nazwy tego odcinka (bez nazw odwrotnych), np. „wzy⁻⁺⁺ oct = tzy⁺⁺⁺ oct”. */ export function tekstOdcinka(n) {
  return [
    n,
    ...ODCINKI_SZESCIANU[n][3]
  ].join(" = ");
}
/** Opis po najechaniu: wszystkie nazwy, także odwrotne, i końce, np. „wz⁻ = uz⁻: (1, −1, −1) → (−1, 1, −1)”. */ export function opisOdcinka(n) {
  const [a, b, , takze, odwrotnie] = ODCINKI_SZESCIANU[n];
  return `${[
    n,
    ...takze,
    ...odwrotnie
  ].join(" = ")}: (${a.map(ulamek).join(", ")}) → (${b.map(ulamek).join(", ")})`;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL29kY2lua2kvemFwaXMudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL29kY2lua2kvemFwaXMudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgeyB0eXBlIE5hendhT2RjaW5rYSwgT0RDSU5LSV9TWkVTQ0lBTlUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb2RjaW5raS1zemVzY2lhbnUudHNcIjtcbmltcG9ydCB7IHVsYW1layB9IGZyb20gXCJAL3NpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3B1bmt0eS96YXBpcy50c1wiO1xuXG4vKiogVGVrc3Qgem5hY3puaWthIGkgbmFwaXN1IG5hIHNjZW5pZTogbmF6d2EgaSBpbm5lIG5hend5IHRlZ28gb2RjaW5rYSAoYmV6IG5hencgb2R3cm90bnljaCksIG5wLiDigJ53ennigbvigbrigbogb2N0ID0gdHp54oG64oG64oG6IG9jdOKAnS4gKi9cbmV4cG9ydCBmdW5jdGlvbiB0ZWtzdE9kY2lua2EoIG46IE5hendhT2RjaW5rYSApOiBzdHJpbmcge1xuXHRyZXR1cm4gWyBuLCAuLi5PRENJTktJX1NaRVNDSUFOVVtuXVszXSBdLmpvaW4oIFwiID0gXCIgKTtcbn1cblxuLyoqIE9waXMgcG8gbmFqZWNoYW5pdTogd3N6eXN0a2llIG5hend5LCB0YWvFvGUgb2R3cm90bmUsIGkga2/FhGNlLCBucC4g4oCed3rigbsgPSB1euKBuzogKDEsIOKIkjEsIOKIkjEpIOKGkiAo4oiSMSwgMSwg4oiSMSnigJ0uICovXG5leHBvcnQgZnVuY3Rpb24gb3Bpc09kY2lua2EoIG46IE5hendhT2RjaW5rYSApOiBzdHJpbmcge1xuXHRjb25zdCBbIGEsIGIsICwgdGFremUsIG9kd3JvdG5pZSBdID0gT0RDSU5LSV9TWkVTQ0lBTlVbbl07XG5cdHJldHVybiBgJHtbIG4sIC4uLnRha3plLCAuLi5vZHdyb3RuaWUgXS5qb2luKCBcIiA9IFwiICl9OiAoJHthLm1hcCggdWxhbWVrICkuam9pbiggXCIsIFwiICl9KSDihpIgKCR7Yi5tYXAoIHVsYW1layApLmpvaW4oIFwiLCBcIiApfSlgO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixpREFBaUQ7QUFDakQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBNEIsaUJBQWlCLFFBQVEsNENBQTRDO0FBQ2pHLFNBQVMsTUFBTSxRQUFRLDRDQUE0QztBQUVuRSw4SEFBOEgsR0FDOUgsT0FBTyxTQUFTLGFBQWMsQ0FBZTtFQUM1QyxPQUFPO0lBQUU7T0FBTSxpQkFBaUIsQ0FBQyxFQUFFLENBQUMsRUFBRTtHQUFFLENBQUMsSUFBSSxDQUFFO0FBQ2hEO0FBRUEsOEdBQThHLEdBQzlHLE9BQU8sU0FBUyxZQUFhLENBQWU7RUFDM0MsTUFBTSxDQUFFLEdBQUcsS0FBSyxPQUFPLFVBQVcsR0FBRyxpQkFBaUIsQ0FBQyxFQUFFO0VBQ3pELE9BQU8sR0FBRztJQUFFO09BQU07T0FBVTtHQUFXLENBQUMsSUFBSSxDQUFFLE9BQVEsR0FBRyxFQUFFLEVBQUUsR0FBRyxDQUFFLFFBQVMsSUFBSSxDQUFFLE1BQU8sS0FBSyxFQUFFLEVBQUUsR0FBRyxDQUFFLFFBQVMsSUFBSSxDQUFFLE1BQU8sQ0FBQyxDQUFDO0FBQy9IIn0=