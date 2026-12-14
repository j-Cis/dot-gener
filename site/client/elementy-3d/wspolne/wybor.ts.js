// @project-metadata
// Path: site/client/elementy-3d/wspolne/wybor.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { useState } from "preact/hooks";
/**
 * Wybór w menu znaczników: zbiór wybranych, przełączenie jednego i pokazanie albo schowanie całej listy (grupy,
 * wszystkich). Każda zmiana tworzy nowy zbiór, więc efekty zależne od wyboru widzą ją od razu.
 */ export function useWybor() {
  const [wybrane, setWybrane] = useState(()=>new Set());
  const przelacz = (n)=>setWybrane((w)=>{
      const nowe = new Set(w);
      if (nowe.has(n)) nowe.delete(n);
      else nowe.add(n);
      return nowe;
    });
  const ustaw = (lista, pokaz)=>setWybrane((w)=>{
      const nowe = new Set(w);
      for (const n of lista){
        if (pokaz) nowe.add(n);
        else nowe.delete(n);
      }
      return nowe;
    });
  return [
    wybrane,
    przelacz,
    ustaw
  ];
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvd3lib3IudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IHNpdGUvY2xpZW50L2VsZW1lbnR5LTNkL3dzcG9sbmUvd3lib3IudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgeyB1c2VTdGF0ZSB9IGZyb20gXCJwcmVhY3QvaG9va3NcIjtcblxuLyoqXG4gKiBXeWLDs3IgdyBtZW51IHpuYWN6bmlrw7N3OiB6YmnDs3Igd3licmFueWNoLCBwcnplxYLEhWN6ZW5pZSBqZWRuZWdvIGkgcG9rYXphbmllIGFsYm8gc2Nob3dhbmllIGNhxYJlaiBsaXN0eSAoZ3J1cHksXG4gKiB3c3p5c3RraWNoKS4gS2HFvGRhIHptaWFuYSB0d29yenkgbm93eSB6YmnDs3IsIHdpxJljIGVmZWt0eSB6YWxlxbxuZSBvZCB3eWJvcnUgd2lkesSFIGrEhSBvZCByYXp1LlxuICovXG5leHBvcnQgZnVuY3Rpb24gdXNlV3lib3I8VD4oKTogcmVhZG9ubHkgWyB3eWJyYW5lOiBSZWFkb25seVNldDxUPiwgcHJ6ZWxhY3o6ICggbjogVCApID0+IHZvaWQsIHVzdGF3OiAoIGxpc3RhOiByZWFkb25seSBUW10sIHBva2F6OiBib29sZWFuICkgPT4gdm9pZCBdIHtcblx0Y29uc3QgWyB3eWJyYW5lLCBzZXRXeWJyYW5lIF0gPSB1c2VTdGF0ZTxSZWFkb25seVNldDxUPj4oICgpID0+IG5ldyBTZXQoKSApO1xuXHRjb25zdCBwcnplbGFjeiA9ICggbjogVCApID0+XG5cdFx0c2V0V3licmFuZSggKCB3ICkgPT4ge1xuXHRcdFx0Y29uc3Qgbm93ZSA9IG5ldyBTZXQoIHcgKTtcblx0XHRcdGlmICggbm93ZS5oYXMoIG4gKSApIG5vd2UuZGVsZXRlKCBuICk7XG5cdFx0XHRlbHNlIG5vd2UuYWRkKCBuICk7XG5cdFx0XHRyZXR1cm4gbm93ZTtcblx0XHR9ICk7XG5cdGNvbnN0IHVzdGF3ID0gKCBsaXN0YTogcmVhZG9ubHkgVFtdLCBwb2thejogYm9vbGVhbiApID0+XG5cdFx0c2V0V3licmFuZSggKCB3ICkgPT4ge1xuXHRcdFx0Y29uc3Qgbm93ZSA9IG5ldyBTZXQoIHcgKTtcblx0XHRcdGZvciAoIGNvbnN0IG4gb2YgbGlzdGEgKSB7XG5cdFx0XHRcdGlmICggcG9rYXogKSBub3dlLmFkZCggbiApO1xuXHRcdFx0XHRlbHNlIG5vd2UuZGVsZXRlKCBuICk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbm93ZTtcblx0XHR9ICk7XG5cdHJldHVybiBbIHd5YnJhbmUsIHByemVsYWN6LCB1c3RhdyBdO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixpREFBaUQ7QUFDakQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxRQUFRLFFBQVEsZUFBZTtBQUV4Qzs7O0NBR0MsR0FDRCxPQUFPLFNBQVM7RUFDZixNQUFNLENBQUUsU0FBUyxXQUFZLEdBQUcsU0FBMEIsSUFBTSxJQUFJO0VBQ3BFLE1BQU0sV0FBVyxDQUFFLElBQ2xCLFdBQVksQ0FBRTtNQUNiLE1BQU0sT0FBTyxJQUFJLElBQUs7TUFDdEIsSUFBSyxLQUFLLEdBQUcsQ0FBRSxJQUFNLEtBQUssTUFBTSxDQUFFO1dBQzdCLEtBQUssR0FBRyxDQUFFO01BQ2YsT0FBTztJQUNSO0VBQ0QsTUFBTSxRQUFRLENBQUUsT0FBcUIsUUFDcEMsV0FBWSxDQUFFO01BQ2IsTUFBTSxPQUFPLElBQUksSUFBSztNQUN0QixLQUFNLE1BQU0sS0FBSyxNQUFRO1FBQ3hCLElBQUssT0FBUSxLQUFLLEdBQUcsQ0FBRTthQUNsQixLQUFLLE1BQU0sQ0FBRTtNQUNuQjtNQUNBLE9BQU87SUFDUjtFQUNELE9BQU87SUFBRTtJQUFTO0lBQVU7R0FBTztBQUNwQyJ9