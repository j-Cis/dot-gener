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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid3lib3IuanMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXMiOlsicHJvamVjdHMvc2l0ZS9tb2RzL2QzL2l0ZW1zL3dzcG9sbmUvd3lib3IudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsb0JBQW9CO0FBQ3BCLDBDQUEwQztBQUMxQyw2QkFBNkI7QUFDN0IsK0NBQStDO0FBQy9DLGlEQUFpRDtBQUVqRCxPQUFPLEVBQUUsUUFBUSxFQUFFLE1BQU0sY0FBYyxDQUFDO0FBRXhDOzs7Ozs7O0dBT0c7QUFDSCxNQUFNLFVBQVUsUUFBUSxDQUN2QixVQUFVLEdBQTZCLENBQUUsQ0FBQyxFQUFHLEVBQUUsQ0FBQyxDQUFFLENBQUMsQ0FBRTtJQUVyRCxNQUFNLENBQUUsT0FBTyxFQUFFLFVBQVUsQ0FBRSxHQUFHLFFBQVEsQ0FBa0IsR0FBRyxFQUFFLENBQUMsSUFBSSxHQUFHLEVBQUUsQ0FBRSxDQUFDO0lBQzVFLE1BQU0sUUFBUSxHQUFHLENBQUUsQ0FBSSxFQUFHLEVBQUUsQ0FDM0IsVUFBVSxDQUFFLENBQUUsQ0FBQyxFQUFHLEVBQUU7UUFDbkIsTUFBTSxJQUFJLEdBQUcsSUFBSSxHQUFHLENBQUUsQ0FBQyxDQUFFLENBQUM7UUFDMUIsSUFBSyxJQUFJLENBQUMsR0FBRyxDQUFFLENBQUMsQ0FBRTtZQUFHLElBQUksQ0FBQyxNQUFNLENBQUUsQ0FBQyxDQUFFLENBQUM7YUFDakMsQ0FBQztZQUNMLEtBQU0sTUFBTSxDQUFDLElBQUksVUFBVSxDQUFFLENBQUMsQ0FBRTtnQkFBRyxJQUFJLENBQUMsTUFBTSxDQUFFLENBQUMsQ0FBRSxDQUFDO1lBQ3BELElBQUksQ0FBQyxHQUFHLENBQUUsQ0FBQyxDQUFFLENBQUM7UUFDZixDQUFDO1FBQ0QsT0FBTyxJQUFJLENBQUM7SUFDYixDQUFDLENBQUUsQ0FBQztJQUNMLE1BQU0sS0FBSyxHQUFHLENBQUUsS0FBbUIsRUFBRSxLQUFjLEVBQUcsRUFBRSxDQUN2RCxVQUFVLENBQUUsQ0FBRSxDQUFDLEVBQUcsRUFBRTtRQUNuQixNQUFNLElBQUksR0FBRyxJQUFJLEdBQUcsQ0FBRSxDQUFDLENBQUUsQ0FBQztRQUMxQixLQUFNLE1BQU0sQ0FBQyxJQUFJLEtBQUssRUFBRyxDQUFDO1lBQ3pCLElBQUssQ0FBQyxLQUFLO2dCQUFHLElBQUksQ0FBQyxNQUFNLENBQUUsQ0FBQyxDQUFFLENBQUM7aUJBQzFCLElBQUssQ0FBQyxVQUFVLENBQUUsQ0FBQyxDQUFFLENBQUMsSUFBSSxDQUFFLENBQUUsQ0FBQyxFQUFHLEVBQUUsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFFLENBQUMsQ0FBRSxDQUFFO2dCQUFHLElBQUksQ0FBQyxHQUFHLENBQUUsQ0FBQyxDQUFFLENBQUM7UUFDM0UsQ0FBQztRQUNELE9BQU8sSUFBSSxDQUFDO0lBQ2IsQ0FBQyxDQUFFLENBQUM7SUFDTCxPQUFPLENBQUUsT0FBTyxFQUFFLFFBQVEsRUFBRSxLQUFLLENBQUUsQ0FBQztBQUNyQyxDQUFDIiwic291cmNlc0NvbnRlbnQiOlsiLy8gQHByb2plY3QtbWV0YWRhdGFcbi8vIFBhdGg6IGNvZGUvZWxlbWVudHktM2Qvd3Nwb2xuZS93eWJvci50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IHVzZVN0YXRlIH0gZnJvbSBcInByZWFjdC9ob29rc1wiO1xuXG4vKipcbiAqIFd5YsOzciB3IG1lbnUgem5hY3puaWvDs3c6IHpiacOzciB3eWJyYW55Y2gsIHByemXFgsSFY3plbmllIGplZG5lZ28gaSBwb2themFuaWUgYWxibyBzY2hvd2FuaWUgY2HFgmVqIGxpc3R5IChncnVweSxcbiAqIHdzenlzdGtpY2gpLiBLYcW8ZGEgem1pYW5hIHR3b3J6eSBub3d5IHpiacOzciwgd2nEmWMgZWZla3R5IHphbGXFvG5lIG9kIHd5Ym9ydSB3aWR6xIUgasSFIG9kIHJhenUuXG4gKlxuICogYHJvd25vd2F6bmVgIChucC4gaW5uZSBuYXp3eSB0ZWdvIHNhbWVnbyBvZGNpbmthKSB3eWtsdWN6YWrEhSBzacSZOiBuYXJheiBtb8W8ZSBiecSHIHd5YnJhbmEgdHlsa28gamVkbmEgeiBuaWNoLlxuICogV3licmFuaWUgamVkbmVqIGNob3dhIHBvem9zdGHFgmUsIGEgcG9rYXphbmllIGxpc3R5IHd5YmllcmEgeiBrYcW8ZGVnbyB6ZXN0YXd1IHBpZXJ3c3rEhSBqZWogbmF6d8SZIOKAlCBjaHliYSDFvGUga3TDs3JhxZtcbiAqIHogemVzdGF3dSBqZXN0IGp1xbwgd3licmFuYS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVzZVd5Ym9yPFQ+KFxuXHRyb3dub3dhem5lOiAoIG46IFQgKSA9PiByZWFkb25seSBUW10gPSAoIG4gKSA9PiBbIG4gXSxcbik6IHJlYWRvbmx5IFsgd3licmFuZTogUmVhZG9ubHlTZXQ8VD4sIHByemVsYWN6OiAoIG46IFQgKSA9PiB2b2lkLCB1c3RhdzogKCBsaXN0YTogcmVhZG9ubHkgVFtdLCBwb2thejogYm9vbGVhbiApID0+IHZvaWQgXSB7XG5cdGNvbnN0IFsgd3licmFuZSwgc2V0V3licmFuZSBdID0gdXNlU3RhdGU8UmVhZG9ubHlTZXQ8VD4+KCAoKSA9PiBuZXcgU2V0KCkgKTtcblx0Y29uc3QgcHJ6ZWxhY3ogPSAoIG46IFQgKSA9PlxuXHRcdHNldFd5YnJhbmUoICggdyApID0+IHtcblx0XHRcdGNvbnN0IG5vd2UgPSBuZXcgU2V0KCB3ICk7XG5cdFx0XHRpZiAoIG5vd2UuaGFzKCBuICkgKSBub3dlLmRlbGV0ZSggbiApO1xuXHRcdFx0ZWxzZSB7XG5cdFx0XHRcdGZvciAoIGNvbnN0IHIgb2Ygcm93bm93YXpuZSggbiApICkgbm93ZS5kZWxldGUoIHIgKTtcblx0XHRcdFx0bm93ZS5hZGQoIG4gKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBub3dlO1xuXHRcdH0gKTtcblx0Y29uc3QgdXN0YXcgPSAoIGxpc3RhOiByZWFkb25seSBUW10sIHBva2F6OiBib29sZWFuICkgPT5cblx0XHRzZXRXeWJyYW5lKCAoIHcgKSA9PiB7XG5cdFx0XHRjb25zdCBub3dlID0gbmV3IFNldCggdyApO1xuXHRcdFx0Zm9yICggY29uc3QgbiBvZiBsaXN0YSApIHtcblx0XHRcdFx0aWYgKCAhcG9rYXogKSBub3dlLmRlbGV0ZSggbiApO1xuXHRcdFx0XHRlbHNlIGlmICggIXJvd25vd2F6bmUoIG4gKS5zb21lKCAoIHIgKSA9PiBub3dlLmhhcyggciApICkgKSBub3dlLmFkZCggbiApO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIG5vd2U7XG5cdFx0fSApO1xuXHRyZXR1cm4gWyB3eWJyYW5lLCBwcnplbGFjeiwgdXN0YXcgXTtcbn1cbiJdfQ==