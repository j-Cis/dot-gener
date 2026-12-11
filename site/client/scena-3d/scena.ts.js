// @project-metadata
// Path: site/client/scena-3d/scena.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { AmbientLight, DirectionalLight, Group, Scene, Vector3, WebGLRenderer } from "three";
import { ustawKamere } from "@/site/client/scena-3d/kamera.ts";
import { KOLORY_OSI, obiektyDziedziny, odcinekOsi, przekatna, PRZEKATNE } from "@/site/client/scena-3d/obiekty-dziedziny.ts";
import { orientacja } from "@/site/client/scena-3d/orientacja.ts";
import { rozsunNapisy } from "@/site/client/scena-3d/rozsun-napisy.ts";
import { zwolnij } from "@/site/client/scena-3d/zwolnij.ts";
/**
 * Scena 3D na dwóch płótnach, jak w Desmos 3D: płótno WebGL2 (three.js) rysuje bryły i linie, a leżące nad nim
 * płótno 2D — napisy. Klatkę rysuje się na żądanie (po zmianie stanu), nie w ciągłej pętli.
 *
 * Budowa sceny: `obrotowa` (macierz: obrót × skala) → `swiat` (przesunięcie środka dziedziny do 0) → obiekty
 * w jednostkach danych. Skala sprowadza dziedzinę do sześcianu [−2, 2]³, więc pudło ma zawsze ten sam rozmiar.
 * Obiekty dziedziny (pudło, osie, siatka) buduje sama scena; obiekty elementów (element-sceny.ts) dostaje gotowe
 * przez `ustawElement` i nie wie, czym są; tak samo ich napisy — przez `ustawNapisy`. Światło jest związane z kamerą,
 * więc oświetlenie nie zmienia się przy obracaniu.
 */ /** Bok pudła w jednostkach sceny. */ const BOK = 4;
/** O ile (część szerokości przedziału) napis osi wychodzi poza pudło. */ const ODSUNIECIE_NAPISU = 0.08;
const NAZWY_OSI = [
  "x",
  "y",
  "z"
];
/** Wysokość czcionki napisów w pikselach CSS i najmniejsza przerwa między napisami rozsuniętymi w rzędzie. */ const ROZMIAR_NAPISU = 16;
const ODSTEP_NAPISOW = 4;
/** Znacznik (napis elementu z tłem): margines tekstu w poziomie, wysokość, promień rogów i kolor ramki — w pikselach CSS. */ const MARGINES_ZNACZNIKA = 5;
const WYSOKOSC_ZNACZNIKA = ROZMIAR_NAPISU + 6;
const ROGI_ZNACZNIKA = 4;
const RAMKA_ZNACZNIKA = "#444444";
const srodek = ([a, b])=>(a + b) / 2;
export function utworzScene(plotno, napisy) {
  const renderer = new WebGLRenderer({
    canvas: plotno,
    antialias: true,
    alpha: true
  });
  renderer.setClearColor(0x000000, 0); // tło daje CSS wyspy
  const scena = new Scene();
  const obrotowa = new Group();
  obrotowa.matrixAutoUpdate = false;
  const swiat = new Group();
  scena.add(obrotowa);
  obrotowa.add(swiat);
  const elementy = new Group();
  swiat.add(elementy);
  const wstawione = new Map();
  const napisyElementow = new Map();
  // światło w układzie kamery (kamera na −X, patrzy wzdłuż +X): z przodu, z góry i z boku
  scena.add(new AmbientLight(0xffffff, 0.9));
  const swiatlo = new DirectionalLight(0xffffff, 2.2);
  swiatlo.position.set(-1, 0.6, 1.2);
  scena.add(swiatlo);
  const ctx = napisy.getContext("2d");
  let kamera = null;
  let obiekty = null;
  /** Dziedzina i ustawienia, z których zbudowano `obiekty` — przebudowa tylko po ich zmianie. */ let zbudowaneZ = null;
  let szerokosc = 1, wysokosc = 1, dpr = 1;
  function odswiezObiekty(d, u) {
    if (zbudowaneZ !== null && zbudowaneZ[0] === d && zbudowaneZ[1] === u) return;
    zbudowaneZ = [
      d,
      u
    ];
    if (obiekty !== null) {
      swiat.remove(obiekty);
      zwolnij(obiekty);
    }
    obiekty = obiektyDziedziny(d, u);
    swiat.add(obiekty);
  }
  /** Punkt w jednostkach danych → piksele CSS na płótnie (po narysowaniu klatki, gdy macierze są aktualne). */ function naEkran(x, y, z, k) {
    const v = new Vector3(x, y, z).applyMatrix4(swiat.matrixWorld).project(k);
    return [
      (v.x + 1) / 2 * szerokosc,
      (1 - v.y) / 2 * wysokosc
    ];
  }
  function rysujNapisy(d, u, k) {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, szerokosc, wysokosc);
    ctx.font = `italic ${ROZMIAR_NAPISU}px 'Times New Roman', serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lista = [];
    if (u.etykietyOsi) {
      // osie x, y, z: nazwa za pudłem, na przedłużeniu osi
      for (const i of [
        0,
        1,
        2
      ]){
        if (!u.osie || odcinekOsi(d, i) === null) continue;
        const p = [
          0,
          0,
          0
        ];
        const [a, b] = d[i];
        p[i] = b + (b - a) * ODSUNIECIE_NAPISU;
        lista.push([
          NAZWY_OSI[i],
          KOLORY_OSI[i],
          ...naEkran(p[0] ?? 0, p[1] ?? 0, p[2] ?? 0, k),
          null
        ]);
      }
      // pozostałe osie puli (t … q): nazwa za końcem „+”, w kierunku osi
      if (u.przekatne) {
        for (const [nazwa, kierunek, kolor] of PRZEKATNE){
          const odcinek = przekatna(d, kierunek);
          if (odcinek === null) continue;
          const [, , , x = 0, y = 0, z = 0] = odcinek;
          const dalej = 1 + ODSUNIECIE_NAPISU;
          lista.push([
            nazwa,
            kolor,
            ...naEkran(x * dalej, y * dalej, z * dalej, k),
            null
          ]);
        }
      }
    }
    // napisy elementów: nad swoim punktem
    for (const napisy of napisyElementow.values()){
      for (const [tekst, kolor, [x, y, z], tlo, nad] of napisy){
        const [sx, sy] = naEkran(x, y, z, k);
        lista.push([
          tekst,
          kolor,
          sx,
          sy - nad,
          tlo
        ]);
      }
    }
    if (lista.length === 0) return;
    const szerokoscNapisu = (tekst, tlo)=>ctx.measureText(tekst).width + (tlo === null ? 0 : 2 * MARGINES_ZNACZNIKA);
    const wysokoscNapisu = lista.some((n)=>n[4] !== null) ? WYSOKOSC_ZNACZNIKA : ROZMIAR_NAPISU;
    // napisy, które w tym rzucie wypadają w tym samym miejscu, stają obok siebie
    const srodki = rozsunNapisy(lista.map(([tekst, , x, y, tlo])=>[
        szerokoscNapisu(tekst, tlo),
        x,
        y
      ]), [
      szerokosc,
      wysokosc
    ], wysokoscNapisu, ODSTEP_NAPISOW);
    lista.forEach(([tekst, kolor, , , tlo], i)=>{
      const [x, y] = srodki[i] ?? [
        0,
        0
      ];
      if (tlo !== null) {
        const w = szerokoscNapisu(tekst, tlo);
        ctx.beginPath();
        ctx.roundRect(x - w / 2, y - WYSOKOSC_ZNACZNIKA / 2, w, WYSOKOSC_ZNACZNIKA, ROGI_ZNACZNIKA);
        ctx.fillStyle = tlo;
        ctx.fill();
        ctx.strokeStyle = RAMKA_ZNACZNIKA;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.fillStyle = kolor;
      ctx.fillText(tekst, x, y);
    });
  }
  return {
    rysuj ({ nawigacja: n, dziedzina, ustawienia }) {
      odswiezObiekty(dziedzina, ustawienia);
      const [x, y, z] = dziedzina;
      obrotowa.matrix.copy(orientacja(n.obrot, n.odchylenie, n.rotacja)).scale(new Vector3(BOK / (x[1] - x[0]), BOK / (y[1] - y[0]), BOK / (z[1] - z[0])));
      obrotowa.matrixWorldNeedsUpdate = true;
      swiat.position.set(-srodek(x), -srodek(y), -srodek(z));
      kamera = ustawKamere(kamera, n.rzut, szerokosc / wysokosc, 2 ** n.zoom);
      renderer.render(scena, kamera);
      rysujNapisy(dziedzina, ustawienia, kamera);
    },
    rozmiar (w, h, gestosc) {
      szerokosc = Math.max(1, w);
      wysokosc = Math.max(1, h);
      dpr = gestosc;
      renderer.setPixelRatio(dpr);
      renderer.setSize(szerokosc, wysokosc, false); // rozmiar CSS ustala układ wyspy
      napisy.width = Math.round(szerokosc * dpr);
      napisy.height = Math.round(wysokosc * dpr);
    },
    ustawElement (klucz, obiekt) {
      const stary = wstawione.get(klucz);
      if (stary === obiekt) return;
      if (stary !== undefined) {
        elementy.remove(stary);
        zwolnij(stary);
        wstawione.delete(klucz);
      }
      if (obiekt !== null) {
        elementy.add(obiekt);
        wstawione.set(klucz, obiekt);
      }
    },
    ustawNapisy (klucz, napisy) {
      if (napisy === null) napisyElementow.delete(klucz);
      else napisyElementow.set(klucz, napisy);
    },
    zwolnij () {
      if (obiekty !== null) zwolnij(obiekty);
      zwolnij(elementy);
      wstawione.clear();
      napisyElementow.clear();
      renderer.dispose();
    }
  };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL3NjZW5hLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9zY2VuYS0zZC9zY2VuYS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IEFtYmllbnRMaWdodCwgRGlyZWN0aW9uYWxMaWdodCwgR3JvdXAsIHR5cGUgT2JqZWN0M0QsIFNjZW5lLCBWZWN0b3IzLCBXZWJHTFJlbmRlcmVyIH0gZnJvbSBcInRocmVlXCI7XG5pbXBvcnQgdHlwZSB7IER6aWVkemluYSwgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IE5hcGlzRWxlbWVudHUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9lbGVtZW50LXNjZW55LnRzXCI7XG5pbXBvcnQgeyB0eXBlIEthbWVyYSwgdXN0YXdLYW1lcmUgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9rYW1lcmEudHNcIjtcbmltcG9ydCB0eXBlIHsgTmF3aWdhY2phM0QgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9uYXdpZ2FjamEudHNcIjtcbmltcG9ydCB7IEtPTE9SWV9PU0ksIG9iaWVrdHlEemllZHppbnksIG9kY2luZWtPc2ksIHByemVrYXRuYSwgUFJaRUtBVE5FIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2Qvb2JpZWt0eS1kemllZHppbnkudHNcIjtcbmltcG9ydCB7IG9yaWVudGFjamEgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9vcmllbnRhY2phLnRzXCI7XG5pbXBvcnQgeyByb3pzdW5OYXBpc3kgfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC9yb3pzdW4tbmFwaXN5LnRzXCI7XG5pbXBvcnQgdHlwZSB7IFVzdGF3aWVuaWEzRCB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3VzdGF3aWVuaWEudHNcIjtcbmltcG9ydCB7IHp3b2xuaWogfSBmcm9tIFwiQC9zaXRlL2NsaWVudC9zY2VuYS0zZC96d29sbmlqLnRzXCI7XG5cbi8qKlxuICogU2NlbmEgM0QgbmEgZHfDs2NoIHDFgsOzdG5hY2gsIGphayB3IERlc21vcyAzRDogcMWCw7N0bm8gV2ViR0wyICh0aHJlZS5qcykgcnlzdWplIGJyecWCeSBpIGxpbmllLCBhIGxlxbzEhWNlIG5hZCBuaW1cbiAqIHDFgsOzdG5vIDJEIOKAlCBuYXBpc3kuIEtsYXRrxJkgcnlzdWplIHNpxJkgbmEgxbzEhWRhbmllIChwbyB6bWlhbmllIHN0YW51KSwgbmllIHcgY2nEhWfFgmVqIHDEmXRsaS5cbiAqXG4gKiBCdWRvd2Egc2Nlbnk6IGBvYnJvdG93YWAgKG1hY2llcno6IG9icsOzdCDDlyBza2FsYSkg4oaSIGBzd2lhdGAgKHByemVzdW5pxJljaWUgxZtyb2RrYSBkemllZHppbnkgZG8gMCkg4oaSIG9iaWVrdHlcbiAqIHcgamVkbm9zdGthY2ggZGFueWNoLiBTa2FsYSBzcHJvd2FkemEgZHppZWR6aW7EmSBkbyBzemXFm2NpYW51IFviiJIyLCAyXcKzLCB3acSZYyBwdWTFgm8gbWEgemF3c3plIHRlbiBzYW0gcm96bWlhci5cbiAqIE9iaWVrdHkgZHppZWR6aW55IChwdWTFgm8sIG9zaWUsIHNpYXRrYSkgYnVkdWplIHNhbWEgc2NlbmE7IG9iaWVrdHkgZWxlbWVudMOzdyAoZWxlbWVudC1zY2VueS50cykgZG9zdGFqZSBnb3Rvd2VcbiAqIHByemV6IGB1c3Rhd0VsZW1lbnRgIGkgbmllIHdpZSwgY3p5bSBzxIU7IHRhayBzYW1vIGljaCBuYXBpc3kg4oCUIHByemV6IGB1c3Rhd05hcGlzeWAuIMWad2lhdMWCbyBqZXN0IHp3acSFemFuZSB6IGthbWVyxIUsXG4gKiB3acSZYyBvxZt3aWV0bGVuaWUgbmllIHptaWVuaWEgc2nEmSBwcnp5IG9icmFjYW5pdS5cbiAqL1xuXG4vKiogQm9rIHB1ZMWCYSB3IGplZG5vc3RrYWNoIHNjZW55LiAqL1xuY29uc3QgQk9LID0gNDtcbi8qKiBPIGlsZSAoY3rEmcWbxIcgc3plcm9rb8WbY2kgcHJ6ZWR6aWHFgnUpIG5hcGlzIG9zaSB3eWNob2R6aSBwb3phIHB1ZMWCby4gKi9cbmNvbnN0IE9EU1VOSUVDSUVfTkFQSVNVID0gMC4wODtcbmNvbnN0IE5BWldZX09TSSA9IFsgXCJ4XCIsIFwieVwiLCBcInpcIiBdIGFzIGNvbnN0O1xuLyoqIFd5c29rb8WbxIcgY3pjaW9ua2kgbmFwaXPDs3cgdyBwaWtzZWxhY2ggQ1NTIGkgbmFqbW5pZWpzemEgcHJ6ZXJ3YSBtacSZZHp5IG5hcGlzYW1pIHJvenN1bmnEmXR5bWkgdyByesSZZHppZS4gKi9cbmNvbnN0IFJPWk1JQVJfTkFQSVNVID0gMTY7XG5jb25zdCBPRFNURVBfTkFQSVNPVyA9IDQ7XG5cbi8qKiBabmFjem5payAobmFwaXMgZWxlbWVudHUgeiB0xYJlbSk6IG1hcmdpbmVzIHRla3N0dSB3IHBvemlvbWllLCB3eXNva2/Fm8SHLCBwcm9taWXFhCByb2fDs3cgaSBrb2xvciByYW1raSDigJQgdyBwaWtzZWxhY2ggQ1NTLiAqL1xuY29uc3QgTUFSR0lORVNfWk5BQ1pOSUtBID0gNTtcbmNvbnN0IFdZU09LT1NDX1pOQUNaTklLQSA9IFJPWk1JQVJfTkFQSVNVICsgNjtcbmNvbnN0IFJPR0lfWk5BQ1pOSUtBID0gNDtcbmNvbnN0IFJBTUtBX1pOQUNaTklLQSA9IFwiIzQ0NDQ0NFwiO1xuXG4vKiogTmFwaXMgcHJ6ZWQgcm96c3VuacSZY2llbTogdGVrc3QsIGtvbG9yLCBwdW5rdCB6YWN6ZXBpZW5pYSBuYSBla3JhbmllIChwaWtzZWxlIENTUykgaSB0xYJvIChudWxsIOKAlCBzYW0gdGVrc3QpLiAqL1xudHlwZSBOYXBpc05hRWtyYW5pZSA9IHJlYWRvbmx5IFsgdGVrc3Q6IHN0cmluZywga29sb3I6IHN0cmluZywgeDogbnVtYmVyLCB5OiBudW1iZXIsIHRsbzogc3RyaW5nIHwgbnVsbCBdO1xuXG4vKiogV3N6eXN0a28sIG9kIGN6ZWdvIHphbGXFvHkga2xhdGthLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTdGFuU2Nlbnkge1xuXHRyZWFkb25seSBuYXdpZ2FjamE6IE5hd2lnYWNqYTNEO1xuXHRyZWFkb25seSBkemllZHppbmE6IER6aWVkemluYTtcblx0cmVhZG9ubHkgdXN0YXdpZW5pYTogVXN0YXdpZW5pYTNEO1xufVxuXG4vKiogU2NlbmE7IGBLYCDigJQga2x1Y3plIGVsZW1lbnTDs3csIGt0w7NyZSBtb8W8bmEgdyBuaWVqIHVtaWXFm2NpxIcuICovXG5leHBvcnQgaW50ZXJmYWNlIFNjZW5hM0Q8SyBleHRlbmRzIHN0cmluZz4ge1xuXHQvKiogUnlzdWplIGtsYXRrxJkuICovXG5cdHJ5c3VqKCBzdGFuOiBTdGFuU2NlbnkgKTogdm9pZDtcblx0LyoqIE5vd3kgcm96bWlhciB3IHBpa3NlbGFjaCBDU1M7IGBkcHJgIOKAlCBnxJlzdG/Fm8SHIHBpa3NlbGkgZWtyYW51IChkZXZpY2VQaXhlbFJhdGlvKS4gKi9cblx0cm96bWlhciggc3plcm9rb3NjOiBudW1iZXIsIHd5c29rb3NjOiBudW1iZXIsIGRwcjogbnVtYmVyICk6IHZvaWQ7XG5cdC8qKiBXc3Rhd2lhLCB6YXN0xJlwdWplIGFsYm8gdXN1d2EgKG51bGwpIG9iaWVrdCBlbGVtZW50dSBga2x1Y3pgOyBwb3ByemVkbmkgb2JpZWt0IHp3YWxuaWEuIFJ5c293YcSHIHRyemViYSBvc29ibm8uICovXG5cdHVzdGF3RWxlbWVudCgga2x1Y3o6IEssIG9iaWVrdDogT2JqZWN0M0QgfCBudWxsICk6IHZvaWQ7XG5cdC8qKiBVc3Rhd2lhLCB6YXN0xJlwdWplIGFsYm8gdXN1d2EgKG51bGwpIG5hcGlzeSBlbGVtZW50dSBga2x1Y3pgLiBSeXNvd2HEhyB0cnplYmEgb3NvYm5vLiAqL1xuXHR1c3Rhd05hcGlzeSgga2x1Y3o6IEssIG5hcGlzeTogcmVhZG9ubHkgTmFwaXNFbGVtZW50dVtdIHwgbnVsbCApOiB2b2lkO1xuXHQvKiogWndhbG5pYSBwYW1pxJnEhyBrYXJ0eSBncmFmaWN6bmVqICh0YWvFvGUgb2JpZWt0eSBlbGVtZW50w7N3KSBpIGtvbnRla3N0IFdlYkdMLiAqL1xuXHR6d29sbmlqKCk6IHZvaWQ7XG59XG5cbmNvbnN0IHNyb2RlayA9ICggWyBhLCBiIF06IFByemVkemlhbCApOiBudW1iZXIgPT4gKCBhICsgYiApIC8gMjtcblxuZXhwb3J0IGZ1bmN0aW9uIHV0d29yelNjZW5lPEsgZXh0ZW5kcyBzdHJpbmc+KCBwbG90bm86IEhUTUxDYW52YXNFbGVtZW50LCBuYXBpc3k6IEhUTUxDYW52YXNFbGVtZW50ICk6IFNjZW5hM0Q8Sz4ge1xuXHRjb25zdCByZW5kZXJlciA9IG5ldyBXZWJHTFJlbmRlcmVyKCB7IGNhbnZhczogcGxvdG5vLCBhbnRpYWxpYXM6IHRydWUsIGFscGhhOiB0cnVlIH0gKTtcblx0cmVuZGVyZXIuc2V0Q2xlYXJDb2xvciggMHgwMDAwMDAsIDAgKTsgLy8gdMWCbyBkYWplIENTUyB3eXNweVxuXHRjb25zdCBzY2VuYSA9IG5ldyBTY2VuZSgpO1xuXHRjb25zdCBvYnJvdG93YSA9IG5ldyBHcm91cCgpO1xuXHRvYnJvdG93YS5tYXRyaXhBdXRvVXBkYXRlID0gZmFsc2U7XG5cdGNvbnN0IHN3aWF0ID0gbmV3IEdyb3VwKCk7XG5cdHNjZW5hLmFkZCggb2Jyb3Rvd2EgKTtcblx0b2Jyb3Rvd2EuYWRkKCBzd2lhdCApO1xuXHRjb25zdCBlbGVtZW50eSA9IG5ldyBHcm91cCgpO1xuXHRzd2lhdC5hZGQoIGVsZW1lbnR5ICk7XG5cdGNvbnN0IHdzdGF3aW9uZSA9IG5ldyBNYXA8SywgT2JqZWN0M0Q+KCk7XG5cdGNvbnN0IG5hcGlzeUVsZW1lbnRvdyA9IG5ldyBNYXA8SywgcmVhZG9ubHkgTmFwaXNFbGVtZW50dVtdPigpO1xuXG5cdC8vIMWbd2lhdMWCbyB3IHVrxYJhZHppZSBrYW1lcnkgKGthbWVyYSBuYSDiiJJYLCBwYXRyenkgd3pkxYJ1xbwgK1gpOiB6IHByem9kdSwgeiBnw7NyeSBpIHogYm9rdVxuXHRzY2VuYS5hZGQoIG5ldyBBbWJpZW50TGlnaHQoIDB4ZmZmZmZmLCAwLjkgKSApO1xuXHRjb25zdCBzd2lhdGxvID0gbmV3IERpcmVjdGlvbmFsTGlnaHQoIDB4ZmZmZmZmLCAyLjIgKTtcblx0c3dpYXRsby5wb3NpdGlvbi5zZXQoIC0xLCAwLjYsIDEuMiApO1xuXHRzY2VuYS5hZGQoIHN3aWF0bG8gKTtcblx0Y29uc3QgY3R4ID0gbmFwaXN5LmdldENvbnRleHQoIFwiMmRcIiApO1xuXG5cdGxldCBrYW1lcmE6IEthbWVyYSB8IG51bGwgPSBudWxsO1xuXHRsZXQgb2JpZWt0eTogR3JvdXAgfCBudWxsID0gbnVsbDtcblx0LyoqIER6aWVkemluYSBpIHVzdGF3aWVuaWEsIHoga3TDs3J5Y2ggemJ1ZG93YW5vIGBvYmlla3R5YCDigJQgcHJ6ZWJ1ZG93YSB0eWxrbyBwbyBpY2ggem1pYW5pZS4gKi9cblx0bGV0IHpidWRvd2FuZVo6IHJlYWRvbmx5IFsgRHppZWR6aW5hLCBVc3Rhd2llbmlhM0QgXSB8IG51bGwgPSBudWxsO1xuXHRsZXQgc3plcm9rb3NjID0gMSwgd3lzb2tvc2MgPSAxLCBkcHIgPSAxO1xuXG5cdGZ1bmN0aW9uIG9kc3dpZXpPYmlla3R5KCBkOiBEemllZHppbmEsIHU6IFVzdGF3aWVuaWEzRCApOiB2b2lkIHtcblx0XHRpZiAoIHpidWRvd2FuZVogIT09IG51bGwgJiYgemJ1ZG93YW5lWlswXSA9PT0gZCAmJiB6YnVkb3dhbmVaWzFdID09PSB1ICkgcmV0dXJuO1xuXHRcdHpidWRvd2FuZVogPSBbIGQsIHUgXTtcblx0XHRpZiAoIG9iaWVrdHkgIT09IG51bGwgKSB7XG5cdFx0XHRzd2lhdC5yZW1vdmUoIG9iaWVrdHkgKTtcblx0XHRcdHp3b2xuaWooIG9iaWVrdHkgKTtcblx0XHR9XG5cdFx0b2JpZWt0eSA9IG9iaWVrdHlEemllZHppbnkoIGQsIHUgKTtcblx0XHRzd2lhdC5hZGQoIG9iaWVrdHkgKTtcblx0fVxuXG5cdC8qKiBQdW5rdCB3IGplZG5vc3RrYWNoIGRhbnljaCDihpIgcGlrc2VsZSBDU1MgbmEgcMWCw7N0bmllIChwbyBuYXJ5c293YW5pdSBrbGF0a2ksIGdkeSBtYWNpZXJ6ZSBzxIUgYWt0dWFsbmUpLiAqL1xuXHRmdW5jdGlvbiBuYUVrcmFuKCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBrOiBLYW1lcmEgKTogcmVhZG9ubHkgWyB4OiBudW1iZXIsIHk6IG51bWJlciBdIHtcblx0XHRjb25zdCB2ID0gbmV3IFZlY3RvcjMoIHgsIHksIHogKS5hcHBseU1hdHJpeDQoIHN3aWF0Lm1hdHJpeFdvcmxkICkucHJvamVjdCggayApO1xuXHRcdHJldHVybiBbICggdi54ICsgMSApIC8gMiAqIHN6ZXJva29zYywgKCAxIC0gdi55ICkgLyAyICogd3lzb2tvc2MgXTtcblx0fVxuXG5cdGZ1bmN0aW9uIHJ5c3VqTmFwaXN5KCBkOiBEemllZHppbmEsIHU6IFVzdGF3aWVuaWEzRCwgazogS2FtZXJhICk6IHZvaWQge1xuXHRcdGlmICggIWN0eCApIHJldHVybjtcblx0XHRjdHguc2V0VHJhbnNmb3JtKCBkcHIsIDAsIDAsIGRwciwgMCwgMCApO1xuXHRcdGN0eC5jbGVhclJlY3QoIDAsIDAsIHN6ZXJva29zYywgd3lzb2tvc2MgKTtcblx0XHRjdHguZm9udCA9IGBpdGFsaWMgJHtST1pNSUFSX05BUElTVX1weCAnVGltZXMgTmV3IFJvbWFuJywgc2VyaWZgO1xuXHRcdGN0eC50ZXh0QWxpZ24gPSBcImNlbnRlclwiO1xuXHRcdGN0eC50ZXh0QmFzZWxpbmUgPSBcIm1pZGRsZVwiO1xuXHRcdGNvbnN0IGxpc3RhOiBOYXBpc05hRWtyYW5pZVtdID0gW107XG5cdFx0aWYgKCB1LmV0eWtpZXR5T3NpICkge1xuXHRcdFx0Ly8gb3NpZSB4LCB5LCB6OiBuYXp3YSB6YSBwdWTFgmVtLCBuYSBwcnplZMWCdcW8ZW5pdSBvc2lcblx0XHRcdGZvciAoIGNvbnN0IGkgb2YgWyAwLCAxLCAyIF0gYXMgY29uc3QgKSB7XG5cdFx0XHRcdGlmICggIXUub3NpZSB8fCBvZGNpbmVrT3NpKCBkLCBpICkgPT09IG51bGwgKSBjb250aW51ZTtcblx0XHRcdFx0Y29uc3QgcCA9IFsgMCwgMCwgMCBdO1xuXHRcdFx0XHRjb25zdCBbIGEsIGIgXSA9IGRbaV07XG5cdFx0XHRcdHBbaV0gPSBiICsgKCBiIC0gYSApICogT0RTVU5JRUNJRV9OQVBJU1U7XG5cdFx0XHRcdGxpc3RhLnB1c2goIFsgTkFaV1lfT1NJW2ldLCBLT0xPUllfT1NJW2ldLCAuLi5uYUVrcmFuKCBwWzBdID8/IDAsIHBbMV0gPz8gMCwgcFsyXSA/PyAwLCBrICksIG51bGwgXSApO1xuXHRcdFx0fVxuXHRcdFx0Ly8gcG96b3N0YcWCZSBvc2llIHB1bGkgKHQg4oCmIHEpOiBuYXp3YSB6YSBrb8WEY2VtIOKAnivigJ0sIHcga2llcnVua3Ugb3NpXG5cdFx0XHRpZiAoIHUucHJ6ZWthdG5lICkge1xuXHRcdFx0XHRmb3IgKCBjb25zdCBbIG5hendhLCBraWVydW5laywga29sb3IgXSBvZiBQUlpFS0FUTkUgKSB7XG5cdFx0XHRcdFx0Y29uc3Qgb2RjaW5layA9IHByemVrYXRuYSggZCwga2llcnVuZWsgKTtcblx0XHRcdFx0XHRpZiAoIG9kY2luZWsgPT09IG51bGwgKSBjb250aW51ZTtcblx0XHRcdFx0XHRjb25zdCBbICwgLCAsIHggPSAwLCB5ID0gMCwgeiA9IDAgXSA9IG9kY2luZWs7XG5cdFx0XHRcdFx0Y29uc3QgZGFsZWogPSAxICsgT0RTVU5JRUNJRV9OQVBJU1U7XG5cdFx0XHRcdFx0bGlzdGEucHVzaCggWyBuYXp3YSwga29sb3IsIC4uLm5hRWtyYW4oIHggKiBkYWxlaiwgeSAqIGRhbGVqLCB6ICogZGFsZWosIGsgKSwgbnVsbCBdICk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdFx0Ly8gbmFwaXN5IGVsZW1lbnTDs3c6IG5hZCBzd29pbSBwdW5rdGVtXG5cdFx0Zm9yICggY29uc3QgbmFwaXN5IG9mIG5hcGlzeUVsZW1lbnRvdy52YWx1ZXMoKSApIHtcblx0XHRcdGZvciAoIGNvbnN0IFsgdGVrc3QsIGtvbG9yLCBbIHgsIHksIHogXSwgdGxvLCBuYWQgXSBvZiBuYXBpc3kgKSB7XG5cdFx0XHRcdGNvbnN0IFsgc3gsIHN5IF0gPSBuYUVrcmFuKCB4LCB5LCB6LCBrICk7XG5cdFx0XHRcdGxpc3RhLnB1c2goIFsgdGVrc3QsIGtvbG9yLCBzeCwgc3kgLSBuYWQsIHRsbyBdICk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGlmICggbGlzdGEubGVuZ3RoID09PSAwICkgcmV0dXJuO1xuXHRcdGNvbnN0IHN6ZXJva29zY05hcGlzdSA9ICggdGVrc3Q6IHN0cmluZywgdGxvOiBzdHJpbmcgfCBudWxsICkgPT4gY3R4Lm1lYXN1cmVUZXh0KCB0ZWtzdCApLndpZHRoICsgKCB0bG8gPT09IG51bGwgPyAwIDogMiAqIE1BUkdJTkVTX1pOQUNaTklLQSApO1xuXHRcdGNvbnN0IHd5c29rb3NjTmFwaXN1ID0gbGlzdGEuc29tZSggKCBuICkgPT4gbls0XSAhPT0gbnVsbCApID8gV1lTT0tPU0NfWk5BQ1pOSUtBIDogUk9aTUlBUl9OQVBJU1U7XG5cdFx0Ly8gbmFwaXN5LCBrdMOzcmUgdyB0eW0gcnp1Y2llIHd5cGFkYWrEhSB3IHR5bSBzYW15bSBtaWVqc2N1LCBzdGFqxIUgb2JvayBzaWViaWVcblx0XHRjb25zdCBzcm9ka2kgPSByb3pzdW5OYXBpc3koXG5cdFx0XHRsaXN0YS5tYXAoICggWyB0ZWtzdCwgLCB4LCB5LCB0bG8gXSApID0+IFsgc3plcm9rb3NjTmFwaXN1KCB0ZWtzdCwgdGxvICksIHgsIHkgXSApLFxuXHRcdFx0WyBzemVyb2tvc2MsIHd5c29rb3NjIF0sXG5cdFx0XHR3eXNva29zY05hcGlzdSxcblx0XHRcdE9EU1RFUF9OQVBJU09XLFxuXHRcdCk7XG5cdFx0bGlzdGEuZm9yRWFjaCggKCBbIHRla3N0LCBrb2xvciwgLCAsIHRsbyBdLCBpICkgPT4ge1xuXHRcdFx0Y29uc3QgWyB4LCB5IF0gPSBzcm9ka2lbaV0gPz8gWyAwLCAwIF07XG5cdFx0XHRpZiAoIHRsbyAhPT0gbnVsbCApIHtcblx0XHRcdFx0Y29uc3QgdyA9IHN6ZXJva29zY05hcGlzdSggdGVrc3QsIHRsbyApO1xuXHRcdFx0XHRjdHguYmVnaW5QYXRoKCk7XG5cdFx0XHRcdGN0eC5yb3VuZFJlY3QoIHggLSB3IC8gMiwgeSAtIFdZU09LT1NDX1pOQUNaTklLQSAvIDIsIHcsIFdZU09LT1NDX1pOQUNaTklLQSwgUk9HSV9aTkFDWk5JS0EgKTtcblx0XHRcdFx0Y3R4LmZpbGxTdHlsZSA9IHRsbztcblx0XHRcdFx0Y3R4LmZpbGwoKTtcblx0XHRcdFx0Y3R4LnN0cm9rZVN0eWxlID0gUkFNS0FfWk5BQ1pOSUtBO1xuXHRcdFx0XHRjdHgubGluZVdpZHRoID0gMTtcblx0XHRcdFx0Y3R4LnN0cm9rZSgpO1xuXHRcdFx0fVxuXHRcdFx0Y3R4LmZpbGxTdHlsZSA9IGtvbG9yO1xuXHRcdFx0Y3R4LmZpbGxUZXh0KCB0ZWtzdCwgeCwgeSApO1xuXHRcdH0gKTtcblx0fVxuXG5cdHJldHVybiB7XG5cdFx0cnlzdWooIHsgbmF3aWdhY2phOiBuLCBkemllZHppbmEsIHVzdGF3aWVuaWEgfSApIHtcblx0XHRcdG9kc3dpZXpPYmlla3R5KCBkemllZHppbmEsIHVzdGF3aWVuaWEgKTtcblx0XHRcdGNvbnN0IFsgeCwgeSwgeiBdID0gZHppZWR6aW5hO1xuXHRcdFx0b2Jyb3Rvd2EubWF0cml4LmNvcHkoIG9yaWVudGFjamEoIG4ub2Jyb3QsIG4ub2RjaHlsZW5pZSwgbi5yb3RhY2phICkgKVxuXHRcdFx0XHQuc2NhbGUoIG5ldyBWZWN0b3IzKCBCT0sgLyAoIHhbMV0gLSB4WzBdICksIEJPSyAvICggeVsxXSAtIHlbMF0gKSwgQk9LIC8gKCB6WzFdIC0gelswXSApICkgKTtcblx0XHRcdG9icm90b3dhLm1hdHJpeFdvcmxkTmVlZHNVcGRhdGUgPSB0cnVlO1xuXHRcdFx0c3dpYXQucG9zaXRpb24uc2V0KCAtc3JvZGVrKCB4ICksIC1zcm9kZWsoIHkgKSwgLXNyb2RlayggeiApICk7XG5cdFx0XHRrYW1lcmEgPSB1c3Rhd0thbWVyZSgga2FtZXJhLCBuLnJ6dXQsIHN6ZXJva29zYyAvIHd5c29rb3NjLCAyICoqIG4uem9vbSApO1xuXHRcdFx0cmVuZGVyZXIucmVuZGVyKCBzY2VuYSwga2FtZXJhICk7XG5cdFx0XHRyeXN1ak5hcGlzeSggZHppZWR6aW5hLCB1c3Rhd2llbmlhLCBrYW1lcmEgKTtcblx0XHR9LFxuXHRcdHJvem1pYXIoIHcsIGgsIGdlc3Rvc2MgKSB7XG5cdFx0XHRzemVyb2tvc2MgPSBNYXRoLm1heCggMSwgdyApO1xuXHRcdFx0d3lzb2tvc2MgPSBNYXRoLm1heCggMSwgaCApO1xuXHRcdFx0ZHByID0gZ2VzdG9zYztcblx0XHRcdHJlbmRlcmVyLnNldFBpeGVsUmF0aW8oIGRwciApO1xuXHRcdFx0cmVuZGVyZXIuc2V0U2l6ZSggc3plcm9rb3NjLCB3eXNva29zYywgZmFsc2UgKTsgLy8gcm96bWlhciBDU1MgdXN0YWxhIHVrxYJhZCB3eXNweVxuXHRcdFx0bmFwaXN5LndpZHRoID0gTWF0aC5yb3VuZCggc3plcm9rb3NjICogZHByICk7XG5cdFx0XHRuYXBpc3kuaGVpZ2h0ID0gTWF0aC5yb3VuZCggd3lzb2tvc2MgKiBkcHIgKTtcblx0XHR9LFxuXHRcdHVzdGF3RWxlbWVudCgga2x1Y3osIG9iaWVrdCApIHtcblx0XHRcdGNvbnN0IHN0YXJ5ID0gd3N0YXdpb25lLmdldCgga2x1Y3ogKTtcblx0XHRcdGlmICggc3RhcnkgPT09IG9iaWVrdCApIHJldHVybjtcblx0XHRcdGlmICggc3RhcnkgIT09IHVuZGVmaW5lZCApIHtcblx0XHRcdFx0ZWxlbWVudHkucmVtb3ZlKCBzdGFyeSApO1xuXHRcdFx0XHR6d29sbmlqKCBzdGFyeSApO1xuXHRcdFx0XHR3c3Rhd2lvbmUuZGVsZXRlKCBrbHVjeiApO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCBvYmlla3QgIT09IG51bGwgKSB7XG5cdFx0XHRcdGVsZW1lbnR5LmFkZCggb2JpZWt0ICk7XG5cdFx0XHRcdHdzdGF3aW9uZS5zZXQoIGtsdWN6LCBvYmlla3QgKTtcblx0XHRcdH1cblx0XHR9LFxuXHRcdHVzdGF3TmFwaXN5KCBrbHVjeiwgbmFwaXN5ICkge1xuXHRcdFx0aWYgKCBuYXBpc3kgPT09IG51bGwgKSBuYXBpc3lFbGVtZW50b3cuZGVsZXRlKCBrbHVjeiApO1xuXHRcdFx0ZWxzZSBuYXBpc3lFbGVtZW50b3cuc2V0KCBrbHVjeiwgbmFwaXN5ICk7XG5cdFx0fSxcblx0XHR6d29sbmlqKCkge1xuXHRcdFx0aWYgKCBvYmlla3R5ICE9PSBudWxsICkgendvbG5paiggb2JpZWt0eSApO1xuXHRcdFx0endvbG5paiggZWxlbWVudHkgKTtcblx0XHRcdHdzdGF3aW9uZS5jbGVhcigpO1xuXHRcdFx0bmFwaXN5RWxlbWVudG93LmNsZWFyKCk7XG5cdFx0XHRyZW5kZXJlci5kaXNwb3NlKCk7XG5cdFx0fSxcblx0fTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsc0NBQXNDO0FBQ3RDLDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsWUFBWSxFQUFFLGdCQUFnQixFQUFFLEtBQUssRUFBaUIsS0FBSyxFQUFFLE9BQU8sRUFBRSxhQUFhLFFBQVEsUUFBUTtBQUc1RyxTQUFzQixXQUFXLFFBQVEsbUNBQW1DO0FBRTVFLFNBQVMsVUFBVSxFQUFFLGdCQUFnQixFQUFFLFVBQVUsRUFBRSxTQUFTLEVBQUUsU0FBUyxRQUFRLDhDQUE4QztBQUM3SCxTQUFTLFVBQVUsUUFBUSx1Q0FBdUM7QUFDbEUsU0FBUyxZQUFZLFFBQVEsMENBQTBDO0FBRXZFLFNBQVMsT0FBTyxRQUFRLG9DQUFvQztBQUU1RDs7Ozs7Ozs7O0NBU0MsR0FFRCxtQ0FBbUMsR0FDbkMsTUFBTSxNQUFNO0FBQ1osdUVBQXVFLEdBQ3ZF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