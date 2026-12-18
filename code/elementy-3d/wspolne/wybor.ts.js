// @project-metadata
// Path: code/elementy-3d/wspolne/wybor.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { useState } from "preact/hooks";
/**
 * Wybór w menu znaczników: zbiór wybranych, przełączenie jednego i pokazanie albo schowanie całej listy (grupy,
 * wszystkich). Każda zmiana tworzy nowy zbiór, więc efekty zależne od wyboru widzą ją od razu.
 *
 * `rownowazne` (np. inne nazwy tego samego odcinka) wykluczają się: naraz może być wybrana tylko jedna z nich.
 * Wybranie jednej chowa pozostałe, a pokazanie listy wybiera z każdego zestawu pierwszą jej nazwę — chyba że któraś
 * z zestawu jest już wybrana.
 */
export function useWybor(rownowazne = (n) => [n]) {
    const [wybrane, setWybrane] = useState(() => new Set());
    const przelacz = (n) => setWybrane((w) => {
        const nowe = new Set(w);
        if (nowe.has(n))
            nowe.delete(n);
        else {
            for (const r of rownowazne(n))
                nowe.delete(r);
            nowe.add(n);
        }
        return nowe;
    });
    const ustaw = (lista, pokaz) => setWybrane((w) => {
        const nowe = new Set(w);
        for (const n of lista) {
            if (!pokaz)
                nowe.delete(n);
            else if (!rownowazne(n).some((r) => nowe.has(r)))
                nowe.add(n);
        }
        return nowe;
    });
    return [wybrane, przelacz, ustaw];
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3lib3IuanMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXMiOlsiY29kZS9lbGVtZW50eS0zZC93c3BvbG5lL3d5Ym9yLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQiwwQ0FBMEM7QUFDMUMsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsT0FBTyxFQUFFLFFBQVEsRUFBRSxNQUFNLGNBQWMsQ0FBQztBQUV4Qzs7Ozs7OztHQU9HO0FBQ0gsTUFBTSxVQUFVLFFBQVEsQ0FDdkIsVUFBVSxHQUE2QixDQUFFLENBQUMsRUFBRyxFQUFFLENBQUMsQ0FBRSxDQUFDLENBQUU7SUFFckQsTUFBTSxDQUFFLE9BQU8sRUFBRSxVQUFVLENBQUUsR0FBRyxRQUFRLENBQWtCLEdBQUcsRUFBRSxDQUFDLElBQUksR0FBRyxFQUFFLENBQUUsQ0FBQztJQUM1RSxNQUFNLFFBQVEsR0FBRyxDQUFFLENBQUksRUFBRyxFQUFFLENBQzNCLFVBQVUsQ0FBRSxDQUFFLENBQUMsRUFBRyxFQUFFO1FBQ25CLE1BQU0sSUFBSSxHQUFHLElBQUksR0FBRyxDQUFFLENBQUMsQ0FBRSxDQUFDO1FBQzFCLElBQUssSUFBSSxDQUFDLEdBQUcsQ0FBRSxDQUFDLENBQUU7WUFBRyxJQUFJLENBQUMsTUFBTSxDQUFFLENBQUMsQ0FBRSxDQUFDO2FBQ2pDLENBQUM7WUFDTCxLQUFNLE1BQU0sQ0FBQyxJQUFJLFVBQVUsQ0FBRSxDQUFDLENBQUU7Z0JBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBRSxDQUFDLENBQUUsQ0FBQztZQUNwRCxJQUFJLENBQUMsR0FBRyxDQUFFLENBQUMsQ0FBRSxDQUFDO1FBQ2YsQ0FBQztRQUNELE9BQU8sSUFBSSxDQUFDO0lBQ2IsQ0FBQyxDQUFFLENBQUM7SUFDTCxNQUFNLEtBQUssR0FBRyxDQUFFLEtBQW1CLEVBQUUsS0FBYyxFQUFHLEVBQUUsQ0FDdkQsVUFBVSxDQUFFLENBQUUsQ0FBQyxFQUFHLEVBQUU7UUFDbkIsTUFBTSxJQUFJLEdBQUcsSUFBSSxHQUFHLENBQUUsQ0FBQyxDQUFFLENBQUM7UUFDMUIsS0FBTSxNQUFNLENBQUMsSUFBSSxLQUFLLEVBQUcsQ0FBQztZQUN6QixJQUFLLENBQUMsS0FBSztnQkFBRyxJQUFJLENBQUMsTUFBTSxDQUFFLENBQUMsQ0FBRSxDQUFDO2lCQUMxQixJQUFLLENBQUMsVUFBVSxDQUFFLENBQUMsQ0FBRSxDQUFDLElBQUksQ0FBRSxDQUFFLENBQUMsRUFBRyxFQUFFLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBRSxDQUFDLENBQUUsQ0FBRTtnQkFBRyxJQUFJLENBQUMsR0FBRyxDQUFFLENBQUMsQ0FBRSxDQUFDO1FBQzNFLENBQUM7UUFDRCxPQUFPLElBQUksQ0FBQztJQUNiLENBQUMsQ0FBRSxDQUFDO0lBQ0wsT0FBTyxDQUFFLE9BQU8sRUFBRSxRQUFRLEVBQUUsS0FBSyxDQUFFLENBQUM7QUFDckMsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBjb2RlL2VsZW1lbnR5LTNkL3dzcG9sbmUvd3lib3IudHNcbi8vIEF1dGhvcjogSmFuIFJvbWFuIENpc293c2tpXG4vLyBPUkNJRDogaHR0cHM6Ly9vcmNpZC5vcmcvMDAwOS0wMDA5LTI5MDctMzc5MlxuLy8gUmVwb3NpdG9yeTogaHR0cHM6Ly9naXRodWIuY29tL2otQ2lzL2RvdC1nZW5lclxuXG5pbXBvcnQgeyB1c2VTdGF0ZSB9IGZyb20gXCJwcmVhY3QvaG9va3NcIjtcblxuLyoqXG4gKiBXeWLDs3IgdyBtZW51IHpuYWN6bmlrw7N3OiB6YmnDs3Igd3licmFueWNoLCBwcnplxYLEhWN6ZW5pZSBqZWRuZWdvIGkgcG9rYXphbmllIGFsYm8gc2Nob3dhbmllIGNhxYJlaiBsaXN0eSAoZ3J1cHksXG4gKiB3c3p5c3RraWNoKS4gS2HFvGRhIHptaWFuYSB0d29yenkgbm93eSB6YmnDs3IsIHdpxJljIGVmZWt0eSB6YWxlxbxuZSBvZCB3eWJvcnUgd2lkesSFIGrEhSBvZCByYXp1LlxuICpcbiAqIGByb3dub3dhem5lYCAobnAuIGlubmUgbmF6d3kgdGVnbyBzYW1lZ28gb2RjaW5rYSkgd3lrbHVjemFqxIUgc2nEmTogbmFyYXogbW/FvGUgYnnEhyB3eWJyYW5hIHR5bGtvIGplZG5hIHogbmljaC5cbiAqIFd5YnJhbmllIGplZG5laiBjaG93YSBwb3pvc3RhxYJlLCBhIHBva2F6YW5pZSBsaXN0eSB3eWJpZXJhIHoga2HFvGRlZ28gemVzdGF3dSBwaWVyd3N6xIUgamVqIG5henfEmSDigJQgY2h5YmEgxbxlIGt0w7NyYcWbXG4gKiB6IHplc3Rhd3UgamVzdCBqdcW8IHd5YnJhbmEuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB1c2VXeWJvcjxUPihcblx0cm93bm93YXpuZTogKCBuOiBUICkgPT4gcmVhZG9ubHkgVFtdID0gKCBuICkgPT4gWyBuIF0sXG4pOiByZWFkb25seSBbIHd5YnJhbmU6IFJlYWRvbmx5U2V0PFQ+LCBwcnplbGFjejogKCBuOiBUICkgPT4gdm9pZCwgdXN0YXc6ICggbGlzdGE6IHJlYWRvbmx5IFRbXSwgcG9rYXo6IGJvb2xlYW4gKSA9PiB2b2lkIF0ge1xuXHRjb25zdCBbIHd5YnJhbmUsIHNldFd5YnJhbmUgXSA9IHVzZVN0YXRlPFJlYWRvbmx5U2V0PFQ+PiggKCkgPT4gbmV3IFNldCgpICk7XG5cdGNvbnN0IHByemVsYWN6ID0gKCBuOiBUICkgPT5cblx0XHRzZXRXeWJyYW5lKCAoIHcgKSA9PiB7XG5cdFx0XHRjb25zdCBub3dlID0gbmV3IFNldCggdyApO1xuXHRcdFx0aWYgKCBub3dlLmhhcyggbiApICkgbm93ZS5kZWxldGUoIG4gKTtcblx0XHRcdGVsc2Uge1xuXHRcdFx0XHRmb3IgKCBjb25zdCByIG9mIHJvd25vd2F6bmUoIG4gKSApIG5vd2UuZGVsZXRlKCByICk7XG5cdFx0XHRcdG5vd2UuYWRkKCBuICk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbm93ZTtcblx0XHR9ICk7XG5cdGNvbnN0IHVzdGF3ID0gKCBsaXN0YTogcmVhZG9ubHkgVFtdLCBwb2thejogYm9vbGVhbiApID0+XG5cdFx0c2V0V3licmFuZSggKCB3ICkgPT4ge1xuXHRcdFx0Y29uc3Qgbm93ZSA9IG5ldyBTZXQoIHcgKTtcblx0XHRcdGZvciAoIGNvbnN0IG4gb2YgbGlzdGEgKSB7XG5cdFx0XHRcdGlmICggIXBva2F6ICkgbm93ZS5kZWxldGUoIG4gKTtcblx0XHRcdFx0ZWxzZSBpZiAoICFyb3dub3dhem5lKCBuICkuc29tZSggKCByICkgPT4gbm93ZS5oYXMoIHIgKSApICkgbm93ZS5hZGQoIG4gKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBub3dlO1xuXHRcdH0gKTtcblx0cmV0dXJuIFsgd3licmFuZSwgcHJ6ZWxhY3osIHVzdGF3IF07XG59XG4iXX0=