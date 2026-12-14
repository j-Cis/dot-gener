// @project-metadata
// Path: site/client/registries/for-island-3d.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { ElementSceny } from "@/site/client/scena-3d/element-sceny.ts";
import BrylyPlatonskie from "@/site/client/elementy-3d/bryly-platonskie/BrylyPlatonskie.tsx";
import Odcinki from "@/site/client/elementy-3d/odcinki/Odcinki.tsx";
import Punkty from "@/site/client/elementy-3d/punkty/Punkty.tsx";
import Scianki from "@/site/client/elementy-3d/scianki/Scianki.tsx";

/**
 * Wykaz elementów, które można umieścić na Kanwa3D: klucz → [tytuł sekcji w panelu, element].
 * Strona wybiera je kluczami w atrybucie `elements`; propsy wyspy idą przez JSON, więc wyspa nie dostanie komponentu
 * bezpośrednio — bierze go stąd. To jedyne miejsce, w którym kanwa styka się z konkretnymi elementami.
 */
export const ELEMENTY_3D = {
	"bryly-platonskie": [ "Bryły platońskie", BrylyPlatonskie ],
	punkty: [ "Punkty", Punkty ],
	odcinki: [ "Odcinki", Odcinki ],
	scianki: [ "Ścianki", Scianki ],
} as const satisfies Readonly<Record<string, readonly [ tytul: string, element: ElementSceny ]>>;

export type KluczElementu3D = keyof typeof ELEMENTY_3D;
