// @project-metadata
// Path: core/page/partial-hydration-runtime.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/mod-by-cis/tsx-web
import { hydrationBoundary } from "./error-boundary.ts";
import { showBrowserError } from "./dev-notices.ts";
import { SLOT_ATTR } from "./hydration.ts";
import { provideHljs } from "../pipes/libraries.ts";
import { h, providePreact } from "../preact/bridge.ts";
/**
 * Ożywia fragmenty strony, a nie całą stronę: <div data-hydration="/web/…/X.hydration.tsx"> dostaje domyślny eksport tego modułu.
 * Preact (i highlight.js, gdy ożywiany komponent używa Tec) podaje moduł startowy przeglądarki — core/loader/partial-hydration-modules.ts.
 * Każdy komponent ożywa osobno, w granicy błędów: błąd jednego (także przy wczytaniu modułu) nie zatrzymuje pozostałych.
 */
export async function runHydration(preact, hljs) {
    providePreact(preact);
    provideHljs(hljs);
    const components = document.querySelectorAll("[data-hydration]");
    const HydrationBoundary = hydrationBoundary(preact);
    await Promise.allSettled([...components].map(async (el) => {
        const src = el.dataset.hydration ?? "";
        const serverHtml = el.innerHTML;
        let mod;
        try {
            mod = await import(`../../../../../../../${src.slice(1)}`);
        }
        catch (error) {
            el.dataset.hydrationError = String(error);
            console.error(`tsx-web: nie udało się wczytać ${src}`, error);
            showBrowserError(src, error);
            return;
        }
        const props = JSON.parse(el.dataset.props ?? "{}");
        const slot = ownSlot(el);
        if (slot) {
            // Dzieci narysowane na serwerze wracają jako ten sam HTML: Preact nie rusza innerHTML
            // przy ożywianiu ani później, dopóki napis się nie zmieni.
            props.children = h("div", {
                [SLOT_ATTR]: "",
                style: "display:contents",
                dangerouslySetInnerHTML: { __html: slot.innerHTML },
            });
        }
        preact.hydrate(h(HydrationBoundary, { src, serverHtml }, h(mod.default, props)), el);
    }));
}
/** Miejsce na dzieci tego komponentu, a nie innego, zagnieżdżonego w środku. */
function ownSlot(el) {
    for (const s of el.querySelectorAll(`[${SLOT_ATTR}]`)) {
        if (s.closest("[data-hydration]") === el)
            return s;
    }
    return null;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFydGlhbC1oeWRyYXRpb24tcnVudGltZS5qcyIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlcyI6WyJAdHN4LXdlYi9jb3JlL3BhZ2UvcGFydGlhbC1oeWRyYXRpb24tcnVudGltZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsK0NBQStDO0FBQy9DLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0Msb0RBQW9EO0FBRXBELE9BQU8sRUFBRSxpQkFBaUIsRUFBRSxNQUFNLHFCQUFxQixDQUFDO0FBQ3hELE9BQU8sRUFBRSxnQkFBZ0IsRUFBRSxNQUFNLGtCQUFrQixDQUFDO0FBQ3BELE9BQU8sRUFBRSxTQUFTLEVBQUUsTUFBTSxnQkFBZ0IsQ0FBQztBQUMzQyxPQUFPLEVBQXFCLFdBQVcsRUFBRSxNQUFNLHVCQUF1QixDQUFDO0FBQ3ZFLE9BQU8sRUFBRSxDQUFDLEVBQXVCLGFBQWEsRUFBRSxNQUFNLHFCQUFxQixDQUFDO0FBRzVFOzs7O0dBSUc7QUFDSCxNQUFNLENBQUMsS0FBSyxVQUFVLFlBQVksQ0FBRSxNQUFzQixFQUFFLElBQW1CO0lBQzlFLGFBQWEsQ0FBRSxNQUFNLENBQUUsQ0FBQztJQUN4QixXQUFXLENBQUUsSUFBSSxDQUFFLENBQUM7SUFDcEIsTUFBTSxVQUFVLEdBQUcsUUFBUSxDQUFDLGdCQUFnQixDQUFlLGtCQUFrQixDQUFFLENBQUM7SUFDaEYsTUFBTSxpQkFBaUIsR0FBRyxpQkFBaUIsQ0FBRSxNQUFNLENBQUUsQ0FBQztJQUV0RCxNQUFNLE9BQU8sQ0FBQyxVQUFVLENBQUUsQ0FBRSxHQUFHLFVBQVUsQ0FBRSxDQUFDLEdBQUcsQ0FBRSxLQUFLLEVBQUcsRUFBRSxFQUFHLEVBQUU7UUFDL0QsTUFBTSxHQUFHLEdBQUcsRUFBRSxDQUFDLE9BQU8sQ0FBQyxTQUFTLElBQUksRUFBRSxDQUFDO1FBQ3ZDLE1BQU0sVUFBVSxHQUFHLEVBQUUsQ0FBQyxTQUFTLENBQUM7UUFDaEMsSUFBSSxHQUFtQyxDQUFDO1FBQ3hDLElBQUksQ0FBQztZQUNKLEdBQUcsR0FBRyxNQUFNLE1BQU0sQ0FBRSx3QkFBd0IsR0FBRyxDQUFDLEtBQUssQ0FBRSxDQUFDLENBQUUsRUFBRSxDQUFFLENBQUM7UUFDaEUsQ0FBQztRQUFDLE9BQVEsS0FBSyxFQUFHLENBQUM7WUFDbEIsRUFBRSxDQUFDLE9BQU8sQ0FBQyxjQUFjLEdBQUcsTUFBTSxDQUFFLEtBQUssQ0FBRSxDQUFDO1lBQzVDLE9BQU8sQ0FBQyxLQUFLLENBQUUsa0NBQWtDLEdBQUcsRUFBRSxFQUFFLEtBQUssQ0FBRSxDQUFDO1lBQ2hFLGdCQUFnQixDQUFFLEdBQUcsRUFBRSxLQUFLLENBQUUsQ0FBQztZQUMvQixPQUFPO1FBQ1IsQ0FBQztRQUNELE1BQU0sS0FBSyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUUsRUFBRSxDQUFDLE9BQU8sQ0FBQyxLQUFLLElBQUksSUFBSSxDQUFFLENBQUM7UUFDckQsTUFBTSxJQUFJLEdBQUcsT0FBTyxDQUFFLEVBQUUsQ0FBRSxDQUFDO1FBQzNCLElBQUssSUFBSSxFQUFHLENBQUM7WUFDWixzRkFBc0Y7WUFDdEYsMkRBQTJEO1lBQzNELEtBQUssQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFFLEtBQUssRUFBRTtnQkFDMUIsQ0FBQyxTQUFTLENBQUMsRUFBRSxFQUFFO2dCQUNmLEtBQUssRUFBRSxrQkFBa0I7Z0JBQ3pCLHVCQUF1QixFQUFFLEVBQUUsTUFBTSxFQUFFLElBQUksQ0FBQyxTQUFTLEVBQUU7YUFDbkQsQ0FBRSxDQUFDO1FBQ0wsQ0FBQztRQUNELE1BQU0sQ0FBQyxPQUFPLENBQUUsQ0FBQyxDQUFFLGlCQUFpQixFQUFFLEVBQUUsR0FBRyxFQUFFLFVBQVUsRUFBRSxFQUFFLENBQUMsQ0FBRSxHQUFHLENBQUMsT0FBTyxFQUFFLEtBQUssQ0FBRSxDQUFFLEVBQUUsRUFBRSxDQUFFLENBQUM7SUFDNUYsQ0FBQyxDQUFFLENBQUUsQ0FBQztBQUNQLENBQUM7QUFFRCxnRkFBZ0Y7QUFDaEYsU0FBUyxPQUFPLENBQUUsRUFBZTtJQUNoQyxLQUFNLE1BQU0sQ0FBQyxJQUFJLEVBQUUsQ0FBQyxnQkFBZ0IsQ0FBZSxJQUFJLFNBQVMsR0FBRyxDQUFFLEVBQUcsQ0FBQztRQUN4RSxJQUFLLENBQUMsQ0FBQyxPQUFPLENBQUUsa0JBQWtCLENBQUUsS0FBSyxFQUFFO1lBQUcsT0FBTyxDQUFDLENBQUM7SUFDeEQsQ0FBQztJQUNELE9BQU8sSUFBSSxDQUFDO0FBQ2IsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBjb3JlL3BhZ2UvcGFydGlhbC1oeWRyYXRpb24tcnVudGltZS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vbW9kLWJ5LWNpcy90c3gtd2ViXG5cbmltcG9ydCB7IGh5ZHJhdGlvbkJvdW5kYXJ5IH0gZnJvbSBcIi4vZXJyb3ItYm91bmRhcnkudHNcIjtcbmltcG9ydCB7IHNob3dCcm93c2VyRXJyb3IgfSBmcm9tIFwiLi9kZXYtbm90aWNlcy50c1wiO1xuaW1wb3J0IHsgU0xPVF9BVFRSIH0gZnJvbSBcIi4vaHlkcmF0aW9uLnRzXCI7XG5pbXBvcnQgeyB0eXBlIFByb3ZpZGVkSGxqcywgcHJvdmlkZUhsanMgfSBmcm9tIFwiLi4vcGlwZXMvbGlicmFyaWVzLnRzXCI7XG5pbXBvcnQgeyBoLCB0eXBlIFByb3ZpZGVkUHJlYWN0LCBwcm92aWRlUHJlYWN0IH0gZnJvbSBcIi4uL3ByZWFjdC9icmlkZ2UudHNcIjtcbmltcG9ydCB0eXBlIHsgRnVuY3Rpb25Db21wb25lbnQgfSBmcm9tIFwiLi4vcHJlYWN0L3R5cGVzLnRzXCI7XG5cbi8qKlxuICogT8W8eXdpYSBmcmFnbWVudHkgc3Ryb255LCBhIG5pZSBjYcWCxIUgc3Ryb27EmTogPGRpdiBkYXRhLWh5ZHJhdGlvbj1cIi93ZWIv4oCmL1guaHlkcmF0aW9uLnRzeFwiPiBkb3N0YWplIGRvbXnFm2xueSBla3Nwb3J0IHRlZ28gbW9kdcWCdS5cbiAqIFByZWFjdCAoaSBoaWdobGlnaHQuanMsIGdkeSBvxbx5d2lhbnkga29tcG9uZW50IHXFvHl3YSBUZWMpIHBvZGFqZSBtb2R1xYIgc3RhcnRvd3kgcHJ6ZWdsxIVkYXJraSDigJQgY29yZS9sb2FkZXIvcGFydGlhbC1oeWRyYXRpb24tbW9kdWxlcy50cy5cbiAqIEthxbxkeSBrb21wb25lbnQgb8W8eXdhIG9zb2JubywgdyBncmFuaWN5IGLFgsSZZMOzdzogYsWCxIVkIGplZG5lZ28gKHRha8W8ZSBwcnp5IHdjenl0YW5pdSBtb2R1xYJ1KSBuaWUgemF0cnp5bXVqZSBwb3pvc3RhxYJ5Y2guXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBydW5IeWRyYXRpb24oIHByZWFjdDogUHJvdmlkZWRQcmVhY3QsIGhsanM/OiBQcm92aWRlZEhsanMgKTogUHJvbWlzZTx2b2lkPiB7XG5cdHByb3ZpZGVQcmVhY3QoIHByZWFjdCApO1xuXHRwcm92aWRlSGxqcyggaGxqcyApO1xuXHRjb25zdCBjb21wb25lbnRzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oIFwiW2RhdGEtaHlkcmF0aW9uXVwiICk7XG5cdGNvbnN0IEh5ZHJhdGlvbkJvdW5kYXJ5ID0gaHlkcmF0aW9uQm91bmRhcnkoIHByZWFjdCApO1xuXG5cdGF3YWl0IFByb21pc2UuYWxsU2V0dGxlZCggWyAuLi5jb21wb25lbnRzIF0ubWFwKCBhc3luYyAoIGVsICkgPT4ge1xuXHRcdGNvbnN0IHNyYyA9IGVsLmRhdGFzZXQuaHlkcmF0aW9uID8/IFwiXCI7XG5cdFx0Y29uc3Qgc2VydmVySHRtbCA9IGVsLmlubmVySFRNTDtcblx0XHRsZXQgbW9kOiB7IGRlZmF1bHQ6IEZ1bmN0aW9uQ29tcG9uZW50IH07XG5cdFx0dHJ5IHtcblx0XHRcdG1vZCA9IGF3YWl0IGltcG9ydCggYC4uLy4uLy4uLy4uLy4uLy4uLy4uLyR7c3JjLnNsaWNlKCAxICl9YCApO1xuXHRcdH0gY2F0Y2ggKCBlcnJvciApIHtcblx0XHRcdGVsLmRhdGFzZXQuaHlkcmF0aW9uRXJyb3IgPSBTdHJpbmcoIGVycm9yICk7XG5cdFx0XHRjb25zb2xlLmVycm9yKCBgdHN4LXdlYjogbmllIHVkYcWCbyBzacSZIHdjenl0YcSHICR7c3JjfWAsIGVycm9yICk7XG5cdFx0XHRzaG93QnJvd3NlckVycm9yKCBzcmMsIGVycm9yICk7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNvbnN0IHByb3BzID0gSlNPTi5wYXJzZSggZWwuZGF0YXNldC5wcm9wcyA/PyBcInt9XCIgKTtcblx0XHRjb25zdCBzbG90ID0gb3duU2xvdCggZWwgKTtcblx0XHRpZiAoIHNsb3QgKSB7XG5cdFx0XHQvLyBEemllY2kgbmFyeXNvd2FuZSBuYSBzZXJ3ZXJ6ZSB3cmFjYWrEhSBqYWtvIHRlbiBzYW0gSFRNTDogUHJlYWN0IG5pZSBydXN6YSBpbm5lckhUTUxcblx0XHRcdC8vIHByenkgb8W8eXdpYW5pdSBhbmkgcMOzxbpuaWVqLCBkb3DDs2tpIG5hcGlzIHNpxJkgbmllIHptaWVuaS5cblx0XHRcdHByb3BzLmNoaWxkcmVuID0gaCggXCJkaXZcIiwge1xuXHRcdFx0XHRbU0xPVF9BVFRSXTogXCJcIixcblx0XHRcdFx0c3R5bGU6IFwiZGlzcGxheTpjb250ZW50c1wiLFxuXHRcdFx0XHRkYW5nZXJvdXNseVNldElubmVySFRNTDogeyBfX2h0bWw6IHNsb3QuaW5uZXJIVE1MIH0sXG5cdFx0XHR9ICk7XG5cdFx0fVxuXHRcdHByZWFjdC5oeWRyYXRlKCBoKCBIeWRyYXRpb25Cb3VuZGFyeSwgeyBzcmMsIHNlcnZlckh0bWwgfSwgaCggbW9kLmRlZmF1bHQsIHByb3BzICkgKSwgZWwgKTtcblx0fSApICk7XG59XG5cbi8qKiBNaWVqc2NlIG5hIGR6aWVjaSB0ZWdvIGtvbXBvbmVudHUsIGEgbmllIGlubmVnbywgemFnbmllxbxkxbxvbmVnbyB3IMWbcm9ka3UuICovXG5mdW5jdGlvbiBvd25TbG90KCBlbDogSFRNTEVsZW1lbnQgKTogSFRNTEVsZW1lbnQgfCBudWxsIHtcblx0Zm9yICggY29uc3QgcyBvZiBlbC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PiggYFske1NMT1RfQVRUUn1dYCApICkge1xuXHRcdGlmICggcy5jbG9zZXN0KCBcIltkYXRhLWh5ZHJhdGlvbl1cIiApID09PSBlbCApIHJldHVybiBzO1xuXHR9XG5cdHJldHVybiBudWxsO1xufVxuIl19