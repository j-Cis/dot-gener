// @project-metadata
// Path: site/client/scena-3d/obiekty-dziedziny.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener
import { BufferGeometry, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments } from "three";
import { krokSiatki } from "@/site/client/scena-3d/dziedzina.ts";
import { OSIE } from "@/site/common/geom3d/osie.ts";
/**
 * Obiekty dziedziny (nazwa jak w Desmos 3D: „domain objects”) — pudło, osie, delikatne przekątne i siatka płaszczyzny
 * z = 0. Współrzędne są w jednostkach danych; skalę do pudła sceny nadaje grupa nadrzędna (scena.ts).
 */ /** Kolory osi x, y, z — czerwony, zielony i niebieski (osie.md). */ export const KOLORY_OSI = [
  "#c4433f",
  "#388c46",
  "#2d70b3"
];
const KOLOR_PUDLA = "#8a8b98";
/** Krycie krawędzi pudła — to samo mają krawędzie ośmiościanu z punktów ścianowych. */ const KRYCIE_PUDLA = 0.7;
const KOLOR_SIATKI = "#3a3c4a";
/** Kolor kresek-cięć przez wierzchołki pudła (przekątnych ścian) — delikatny szary. */ const KOLOR_PRZEKATNYCH = "#9a9cab";
/** Kolory osi u, v, w — jak emoji z oznaczeń: ⬜ biały, 🟫 brązowy, 🟨 żółty (te same co punkty pU, pV, pW). */ const KOLORY_UVW = {
  u: "#dedede",
  v: "#9b5e3b",
  w: "#e0b329"
};
/**
 * Kolory osi przez środki krawędzi (osie.md): odcienie koloru osi układu, do której są prostopadłe — i, j ⊥ x
 * (czerwone), m, n ⊥ y (zielone), p, q ⊥ z (niebieskie); jaśniejszy dla i, m, p, ciemniejszy dla j, n, q.
 */ const KOLORY_KRAWEDZIOWYCH = {
  i: "#e07b77",
  j: "#962f2b",
  m: "#6bb876",
  n: "#25693a",
  p: "#6aa1d8",
  q: "#1d4f85"
};
/** Kolor cienkich kresek przez połowy krawędzi pudła — szary, bo każda łączy końce dwóch różnych osi i … q. */ const KOLOR_POLOW = "#7d8597";
/** Kolor przekątnej t — fiolet, odróżnialny od kolorów osi x, y, z. */ const KOLOR_T = "#a24bff";
/** Wygląd delikatnych osi (wszystkie z puli osie.ts poza x, y, z): [kolor, krycie]. Przekątna t jest wyraźniejsza. */ const WYGLAD_PRZEKATNYCH = {
  t: [
    KOLOR_T,
    0.8
  ],
  u: [
    KOLORY_UVW.u,
    0.35
  ],
  v: [
    KOLORY_UVW.v,
    0.35
  ],
  w: [
    KOLORY_UVW.w,
    0.35
  ],
  i: [
    KOLORY_KRAWEDZIOWYCH.i,
    0.3
  ],
  j: [
    KOLORY_KRAWEDZIOWYCH.j,
    0.3
  ],
  m: [
    KOLORY_KRAWEDZIOWYCH.m,
    0.3
  ],
  n: [
    KOLORY_KRAWEDZIOWYCH.n,
    0.3
  ],
  p: [
    KOLORY_KRAWEDZIOWYCH.p,
    0.3
  ],
  q: [
    KOLORY_KRAWEDZIOWYCH.q,
    0.3
  ]
};
/**
 * Delikatne osie przez początek układu (pula w osie.ts): przekątne pudła t, u, v, w i — parami, w płaszczyznach
 * układu — kierunki przekątnych ścian: p, q w XY, m, n w XZ, i, j w YZ. Każda prosta biegnie w obie strony;
 * nazwa stoi przy końcu „+” (v = [−1, −1, 1] to ta sama prosta co [1, 1, −1]).
 */ export const PRZEKATNE = Object.keys(WYGLAD_PRZEKATNYCH).map((n)=>[
    n,
    OSIE[n],
    ...WYGLAD_PRZEKATNYCH[n]
  ]);
const zawiera = ([a, b], v)=>a <= v && v <= b;
function linie(odcinki, kolor, krycie = 1) {
  const geometria = new BufferGeometry();
  geometria.setAttribute("position", new Float32BufferAttribute(odcinki, 3));
  return new LineSegments(geometria, new LineBasicMaterial({
    color: kolor,
    transparent: krycie < 1,
    opacity: krycie
  }));
}
/** 12 krawędzi pudła. */ function pudlo([[x0, x1], [y0, y1], [z0, z1]]) {
  const wynik = [];
  for (const y of [
    y0,
    y1
  ])for (const z of [
    z0,
    z1
  ])wynik.push(x0, y, z, x1, y, z);
  for (const x of [
    x0,
    x1
  ])for (const z of [
    z0,
    z1
  ])wynik.push(x, y0, z, x, y1, z);
  for (const x of [
    x0,
    x1
  ])for (const y of [
    y0,
    y1
  ])wynik.push(x, y, z0, x, y, z1);
  return wynik;
}
/**
 * Krycie cienkich kresek-cięć pudła. Kreski przez połowy krawędzi (KOLOR_POLOW) i kreski przez wierzchołki
 * (KOLOR_PRZEKATNYCH) są szare.
 */ const KRYCIE_CIEC = 0.25;
const polowa = ([a, b])=>(a + b) / 2;
/**
 * 24 kreski łączące połowy krawędzi pudła. Przy każdym z 8 wierzchołków schodzą się 3 krawędzie; ich połowy łączymy
 * w trójkąt (np. przy pT⁺: pI⁺, pN⁺, pP⁺). To cięcia pudła płaszczyznami T±², U±², V±², W±² (środki pF±, pH±, pL±, pS±).
 * Każda kreska leży na ścianie pudła, a 4 kreski jednej ściany tworzą kwadrat wpisany w tę ścianę.
 */ function polowyKrawedzi([x, y, z]) {
  const wynik = [];
  const sx = polowa(x), sy = polowa(y), sz = polowa(z);
  for (const a of x){
    for (const b of y){
      for (const c of z){
        // połowy krawędzi wychodzących z wierzchołka (a, b, c): wzdłuż x, wzdłuż y i wzdłuż z
        const px = [
          sx,
          b,
          c
        ], py = [
          a,
          sy,
          c
        ], pz = [
          a,
          b,
          sz
        ];
        wynik.push(...px, ...py, ...py, ...pz, ...pz, ...px);
      }
    }
  }
  return wynik;
}
/**
 * Cięcia pudła płaszczyznami T±¹, U±¹, V±¹, W±¹ (środki pE±, pG±, pK±, pR±). Każda z nich przechodzi przez 3 wierzchołki pudła:
 * sąsiadów jednego wierzchołka po krawędziach (np. T⁺¹ przez pU⁻, pV⁻, pW⁻ — sąsiadów pT⁺). Tnie więc pudło
 * w trójkąt, którego boki to przekątne ścian. 8 trójkątów ma 24 boki, ale każda przekątna ściany należy do dwóch
 * takich płaszczyzn — rysujemy więc 12 różnych kresek: obie przekątne każdej ściany. Razem to krawędzie dwóch
 * czworościanów foremnych: pT⁺ pU⁺ pV⁺ pW⁺ i pT⁻ pU⁻ pV⁻ pW⁻.
 */ function cieciaPrzezWierzcholki([x, y, z]) {
  const [x0, x1] = x, [y0, y1] = y, [z0, z1] = z;
  const wynik = [];
  for (const a of x)wynik.push(a, y0, z0, a, y1, z1, a, y0, z1, a, y1, z0); // ściany x = a
  for (const b of y)wynik.push(x0, b, z0, x1, b, z1, x0, b, z1, x1, b, z0); // ściany y = b
  for (const c of z)wynik.push(x0, y0, c, x1, y1, c, x0, y1, c, x1, y0, c); // ściany z = c
  return wynik;
}
/**
 * 12 krawędzi ośmiościanu foremnego z punktów ścianowych pudła (pX±, pY±, pZ±): każdy punkt łączymy z czterema
 * pozostałymi poza przeciwległym. Połowy tych krawędzi to punkty pI±′ … pQ±′, a ściany ośmiościanu leżą
 * w płaszczyznach T±¹, U±¹, V±¹, W±¹ (środki ścian to pE±, pG±, pK±, pR±).
 */ function osmioscian([x, y, z]) {
  const sx = polowa(x), sy = polowa(y), sz = polowa(z);
  /** Pary przeciwległych punktów ścianowych: na osi x, y i z. */ const pary = [
    [
      [
        x[0],
        sy,
        sz
      ],
      [
        x[1],
        sy,
        sz
      ]
    ],
    [
      [
        sx,
        y[0],
        sz
      ],
      [
        sx,
        y[1],
        sz
      ]
    ],
    [
      [
        sx,
        sy,
        z[0]
      ],
      [
        sx,
        sy,
        z[1]
      ]
    ]
  ];
  const wynik = [];
  pary.forEach((para, i)=>{
    for (const inna of pary.slice(i + 1))for (const a of para)for (const b of inna)wynik.push(...a, ...b);
  });
  return wynik;
}
/** Wielokrotności kroku leżące w przedziale. */ function podzialka(p) {
  const krok = krokSiatki(p);
  const wynik = [];
  for(let i = Math.ceil(p[0] / krok); i * krok <= p[1]; i++)wynik.push(i * krok);
  return wynik;
}
/** Siatka na płaszczyźnie z = 0 (bez linii osi — te rysuje `osie`). */ function siatka([x, y]) {
  const wynik = [];
  for (const v of podzialka(x))if (v !== 0) wynik.push(v, y[0], 0, v, y[1], 0);
  for (const v of podzialka(y))if (v !== 0) wynik.push(x[0], v, 0, x[1], v, 0);
  return wynik;
}
/** Odcinek osi `i` (0 = x, 1 = y, 2 = z) albo null, gdy oś nie przechodzi przez pudło. */ export function odcinekOsi(d, i) {
  const pozostale = d.filter((_, j)=>j !== i);
  if (!pozostale.every((p)=>zawiera(p, 0))) return null;
  const [a, b] = d[i];
  const p0 = [
    0,
    0,
    0
  ], p1 = [
    0,
    0,
    0
  ];
  p0[i] = a;
  p1[i] = b;
  return [
    ...p0,
    ...p1
  ];
}
/**
 * Prosta przez początek układu o kierunku `k`, przycięta do pudła; null, gdy pudła nie przecina.
 * Dla każdej osi i z k[i] ≠ 0 parametr t musi spełniać min ≤ t·k[i] ≤ max — część wspólna tych przedziałów to odcinek.
 */ export function przekatna(d, k) {
  let od = -Infinity, doT = Infinity;
  for (const i of [
    0,
    1,
    2
  ]){
    const [a, b] = d[i];
    const s = k[i];
    if (s === 0) {
      if (!zawiera(d[i], 0)) return null;
      continue;
    }
    od = Math.max(od, Math.min(a / s, b / s));
    doT = Math.min(doT, Math.max(a / s, b / s));
  }
  if (!(od < doT)) return null;
  return [
    od * k[0],
    od * k[1],
    od * k[2],
    doT * k[0],
    doT * k[1],
    doT * k[2]
  ];
}
/** Grupa obiektów dziedziny według ustawień. Zwalniaj ją przez `zwolnij` (zwolnij.ts). */ export function obiektyDziedziny(d, u) {
  const grupa = new Group();
  if (u.pudlo) grupa.add(linie(pudlo(d), KOLOR_PUDLA, KRYCIE_PUDLA));
  if (u.osmioscian) grupa.add(linie(osmioscian(d), KOLOR_PUDLA, KRYCIE_PUDLA));
  if (u.polowyKrawedzi) grupa.add(linie(polowyKrawedzi(d), KOLOR_POLOW, KRYCIE_CIEC));
  if (u.cieciaPrzezWierzcholki) grupa.add(linie(cieciaPrzezWierzcholki(d), KOLOR_PRZEKATNYCH, KRYCIE_CIEC));
  if (u.plaszczyzna && zawiera(d[2], 0)) grupa.add(linie(siatka(d), KOLOR_SIATKI));
  if (u.przekatne) {
    for (const [, kierunek, kolor, krycie] of PRZEKATNE){
      const odcinek = przekatna(d, kierunek);
      if (odcinek) grupa.add(linie(odcinek, kolor, krycie));
    }
  }
  if (u.osie) {
    for (const i of [
      0,
      1,
      2
    ]){
      const odcinek = odcinekOsi(d, i);
      if (odcinek) grupa.add(linie(odcinek, KOLORY_OSI[i]));
    }
  }
  return grupa;
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL29iaWVrdHktZHppZWR6aW55LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9zY2VuYS0zZC9vYmlla3R5LWR6aWVkemlueS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IEJ1ZmZlckdlb21ldHJ5LCBGbG9hdDMyQnVmZmVyQXR0cmlidXRlLCBHcm91cCwgTGluZUJhc2ljTWF0ZXJpYWwsIExpbmVTZWdtZW50cyB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHsgdHlwZSBEemllZHppbmEsIGtyb2tTaWF0a2ksIHR5cGUgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IFVzdGF3aWVuaWEzRCB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3VzdGF3aWVuaWEudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF6d2FPc2ksIE9TSUUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBPYmlla3R5IGR6aWVkemlueSAobmF6d2EgamFrIHcgRGVzbW9zIDNEOiDigJ5kb21haW4gb2JqZWN0c+KAnSkg4oCUIHB1ZMWCbywgb3NpZSwgZGVsaWthdG5lIHByemVrxIV0bmUgaSBzaWF0a2EgcMWCYXN6Y3p5em55XG4gKiB6ID0gMC4gV3Nww7PFgnJ6xJlkbmUgc8SFIHcgamVkbm9zdGthY2ggZGFueWNoOyBza2FsxJkgZG8gcHVkxYJhIHNjZW55IG5hZGFqZSBncnVwYSBuYWRyesSZZG5hIChzY2VuYS50cykuXG4gKi9cblxuLyoqIEtvbG9yeSBvc2kgeCwgeSwgeiDigJQgY3plcndvbnksIHppZWxvbnkgaSBuaWViaWVza2kgKG9zaWUubWQpLiAqL1xuZXhwb3J0IGNvbnN0IEtPTE9SWV9PU0kgPSBbIFwiI2M0NDMzZlwiLCBcIiMzODhjNDZcIiwgXCIjMmQ3MGIzXCIgXSBhcyBjb25zdCBzYXRpc2ZpZXMgcmVhZG9ubHkgWyB4OiBzdHJpbmcsIHk6IHN0cmluZywgejogc3RyaW5nIF07XG5jb25zdCBLT0xPUl9QVURMQSA9IFwiIzhhOGI5OFwiO1xuLyoqIEtyeWNpZSBrcmF3xJlkemkgcHVkxYJhIOKAlCB0byBzYW1vIG1hasSFIGtyYXfEmWR6aWUgb8WbbWlvxZtjaWFudSB6IHB1bmt0w7N3IMWbY2lhbm93eWNoLiAqL1xuY29uc3QgS1JZQ0lFX1BVRExBID0gMC43O1xuY29uc3QgS09MT1JfU0lBVEtJID0gXCIjM2EzYzRhXCI7XG4vKiogS29sb3Iga3Jlc2VrLWNpxJnEhyBwcnpleiB3aWVyemNob8WCa2kgcHVkxYJhIChwcnpla8SFdG55Y2ggxZtjaWFuKSDigJQgZGVsaWthdG55IHN6YXJ5LiAqL1xuY29uc3QgS09MT1JfUFJaRUtBVE5ZQ0ggPSBcIiM5YTljYWJcIjtcbi8qKiBLb2xvcnkgb3NpIHUsIHYsIHcg4oCUIGphayBlbW9qaSB6IG96bmFjemXFhDog4qycIGJpYcWCeSwg8J+fqyBicsSFem93eSwg8J+fqCDFvMOzxYJ0eSAodGUgc2FtZSBjbyBwdW5rdHkgcFUsIHBWLCBwVykuICovXG5jb25zdCBLT0xPUllfVVZXID0geyB1OiBcIiNkZWRlZGVcIiwgdjogXCIjOWI1ZTNiXCIsIHc6IFwiI2UwYjMyOVwiIH0gYXMgY29uc3Qgc2F0aXNmaWVzIHsgcmVhZG9ubHkgW04gaW4gXCJ1XCIgfCBcInZcIiB8IFwid1wiXTogc3RyaW5nIH07XG4vKipcbiAqIEtvbG9yeSBvc2kgcHJ6ZXogxZtyb2RraSBrcmF3xJlkemkgKG9zaWUubWQpOiBvZGNpZW5pZSBrb2xvcnUgb3NpIHVrxYJhZHUsIGRvIGt0w7NyZWogc8SFIHByb3N0b3BhZMWCZSDigJQgaSwgaiDiiqUgeFxuICogKGN6ZXJ3b25lKSwgbSwgbiDiiqUgeSAoemllbG9uZSksIHAsIHEg4oqlIHogKG5pZWJpZXNraWUpOyBqYcWbbmllanN6eSBkbGEgaSwgbSwgcCwgY2llbW5pZWpzenkgZGxhIGosIG4sIHEuXG4gKi9cbmNvbnN0IEtPTE9SWV9LUkFXRURaSU9XWUNIID0ge1xuXHRpOiBcIiNlMDdiNzdcIixcblx0ajogXCIjOTYyZjJiXCIsXG5cdG06IFwiIzZiYjg3NlwiLFxuXHRuOiBcIiMyNTY5M2FcIixcblx0cDogXCIjNmFhMWQ4XCIsXG5cdHE6IFwiIzFkNGY4NVwiLFxufSBhcyBjb25zdCBzYXRpc2ZpZXMgeyByZWFkb25seSBbTiBpbiBcImlcIiB8IFwialwiIHwgXCJtXCIgfCBcIm5cIiB8IFwicFwiIHwgXCJxXCJdOiBzdHJpbmcgfTtcbi8qKiBLb2xvciBjaWVua2ljaCBrcmVzZWsgcHJ6ZXogcG/Fgm93eSBrcmF3xJlkemkgcHVkxYJhIOKAlCBzemFyeSwgYm8ga2HFvGRhIMWCxIVjenkga2/FhGNlIGR3w7NjaCByw7PFvG55Y2ggb3NpIGkg4oCmIHEuICovXG5jb25zdCBLT0xPUl9QT0xPVyA9IFwiIzdkODU5N1wiO1xuLyoqIEtvbG9yIHByemVrxIV0bmVqIHQg4oCUIGZpb2xldCwgb2Ryw7PFvG5pYWxueSBvZCBrb2xvcsOzdyBvc2kgeCwgeSwgei4gKi9cbmNvbnN0IEtPTE9SX1QgPSBcIiNhMjRiZmZcIjtcblxuLyoqIFByemVrxIV0bmE6IFtuYXp3YSwga2llcnVuZWsgdyBqZWRub3N0a2FjaCBkYW55Y2gsIGtvbG9yLCBrcnljaWUgbGluaWldLiAqL1xuZXhwb3J0IHR5cGUgUHJ6ZWthdG5hID0gcmVhZG9ubHkgWyBuYXp3YTogTmF6d2FPc2ksIGtpZXJ1bmVrOiBXZWt0b3IzLCBrb2xvcjogc3RyaW5nLCBrcnljaWU6IG51bWJlciBdO1xuXG4vKiogV3lnbMSFZCBkZWxpa2F0bnljaCBvc2kgKHdzenlzdGtpZSB6IHB1bGkgb3NpZS50cyBwb3phIHgsIHksIHopOiBba29sb3IsIGtyeWNpZV0uIFByemVrxIV0bmEgdCBqZXN0IHd5cmHFum5pZWpzemEuICovXG5jb25zdCBXWUdMQURfUFJaRUtBVE5ZQ0g6IHsgcmVhZG9ubHkgW04gaW4gRXhjbHVkZTxOYXp3YU9zaSwgXCJ4XCIgfCBcInlcIiB8IFwielwiPl06IHJlYWRvbmx5IFsga29sb3I6IHN0cmluZywga3J5Y2llOiBudW1iZXIgXSB9ID0ge1xuXHR0OiBbIEtPTE9SX1QsIDAuOCBdLFxuXHR1OiBbIEtPTE9SWV9VVlcudSwgMC4zNSBdLFxuXHR2OiBbIEtPTE9SWV9VVlcudiwgMC4zNSBdLFxuXHR3OiBbIEtPTE9SWV9VVlcudywgMC4zNSBdLFxuXHRpOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILmksIDAuMyBdLFxuXHRqOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILmosIDAuMyBdLFxuXHRtOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILm0sIDAuMyBdLFxuXHRuOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILm4sIDAuMyBdLFxuXHRwOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILnAsIDAuMyBdLFxuXHRxOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILnEsIDAuMyBdLFxufTtcblxuLyoqXG4gKiBEZWxpa2F0bmUgb3NpZSBwcnpleiBwb2N6xIV0ZWsgdWvFgmFkdSAocHVsYSB3IG9zaWUudHMpOiBwcnpla8SFdG5lIHB1ZMWCYSB0LCB1LCB2LCB3IGkg4oCUIHBhcmFtaSwgdyBwxYJhc3pjenl6bmFjaFxuICogdWvFgmFkdSDigJQga2llcnVua2kgcHJ6ZWvEhXRueWNoIMWbY2lhbjogcCwgcSB3IFhZLCBtLCBuIHcgWFosIGksIGogdyBZWi4gS2HFvGRhIHByb3N0YSBiaWVnbmllIHcgb2JpZSBzdHJvbnk7XG4gKiBuYXp3YSBzdG9pIHByenkga2/FhGN1IOKAnivigJ0gKHYgPSBb4oiSMSwg4oiSMSwgMV0gdG8gdGEgc2FtYSBwcm9zdGEgY28gWzEsIDEsIOKIkjFdKS5cbiAqL1xuZXhwb3J0IGNvbnN0IFBSWkVLQVRORTogcmVhZG9ubHkgUHJ6ZWthdG5hW10gPSAoIE9iamVjdC5rZXlzKCBXWUdMQURfUFJaRUtBVE5ZQ0ggKSBhcyAoa2V5b2YgdHlwZW9mIFdZR0xBRF9QUlpFS0FUTllDSClbXSApLm1hcCggKCBuICkgPT4gW1xuXHRuLFxuXHRPU0lFW25dLFxuXHQuLi5XWUdMQURfUFJaRUtBVE5ZQ0hbbl0sXG5dICk7XG5cbi8qKiBPZGNpbmtpIGpha28gcMWCYXNrYSBsaXN0YSB3c3DDs8WCcnrEmWRueWNoOiB4MSwgeTEsIHoxLCB4MiwgeTIsIHoyLCDigKYgKi9cbnR5cGUgT2RjaW5raSA9IG51bWJlcltdO1xuXG5jb25zdCB6YXdpZXJhID0gKCBbIGEsIGIgXTogUHJ6ZWR6aWFsLCB2OiBudW1iZXIgKTogYm9vbGVhbiA9PiBhIDw9IHYgJiYgdiA8PSBiO1xuXG5mdW5jdGlvbiBsaW5pZSggb2RjaW5raTogT2RjaW5raSwga29sb3I6IHN0cmluZywga3J5Y2llID0gMSApOiBMaW5lU2VnbWVudHMge1xuXHRjb25zdCBnZW9tZXRyaWEgPSBuZXcgQnVmZmVyR2VvbWV0cnkoKTtcblx0Z2VvbWV0cmlhLnNldEF0dHJpYnV0ZSggXCJwb3NpdGlvblwiLCBuZXcgRmxvYXQzMkJ1ZmZlckF0dHJpYnV0ZSggb2RjaW5raSwgMyApICk7XG5cdHJldHVybiBuZXcgTGluZVNlZ21lbnRzKCBnZW9tZXRyaWEsIG5ldyBMaW5lQmFzaWNNYXRlcmlhbCggeyBjb2xvcjoga29sb3IsIHRyYW5zcGFyZW50OiBrcnljaWUgPCAxLCBvcGFjaXR5OiBrcnljaWUgfSApICk7XG59XG5cbi8qKiAxMiBrcmF3xJlkemkgcHVkxYJhLiAqL1xuZnVuY3Rpb24gcHVkbG8oIFsgWyB4MCwgeDEgXSwgWyB5MCwgeTEgXSwgWyB6MCwgejEgXSBdOiBEemllZHppbmEgKTogT2RjaW5raSB7XG5cdGNvbnN0IHd5bmlrOiBPZGNpbmtpID0gW107XG5cdGZvciAoIGNvbnN0IHkgb2YgWyB5MCwgeTEgXSApIGZvciAoIGNvbnN0IHogb2YgWyB6MCwgejEgXSApIHd5bmlrLnB1c2goIHgwLCB5LCB6LCB4MSwgeSwgeiApO1xuXHRmb3IgKCBjb25zdCB4IG9mIFsgeDAsIHgxIF0gKSBmb3IgKCBjb25zdCB6IG9mIFsgejAsIHoxIF0gKSB3eW5pay5wdXNoKCB4LCB5MCwgeiwgeCwgeTEsIHogKTtcblx0Zm9yICggY29uc3QgeCBvZiBbIHgwLCB4MSBdICkgZm9yICggY29uc3QgeSBvZiBbIHkwLCB5MSBdICkgd3luaWsucHVzaCggeCwgeSwgejAsIHgsIHksIHoxICk7XG5cdHJldHVybiB3eW5paztcbn1cblxuLyoqXG4gKiBLcnljaWUgY2llbmtpY2gga3Jlc2VrLWNpxJnEhyBwdWTFgmEuIEtyZXNraSBwcnpleiBwb8WCb3d5IGtyYXfEmWR6aSAoS09MT1JfUE9MT1cpIGkga3Jlc2tpIHByemV6IHdpZXJ6Y2hvxYJraVxuICogKEtPTE9SX1BSWkVLQVROWUNIKSBzxIUgc3phcmUuXG4gKi9cbmNvbnN0IEtSWUNJRV9DSUVDID0gMC4yNTtcblxuY29uc3QgcG9sb3dhID0gKCBbIGEsIGIgXTogUHJ6ZWR6aWFsICk6IG51bWJlciA9PiAoIGEgKyBiICkgLyAyO1xuXG4vKipcbiAqIDI0IGtyZXNraSDFgsSFY3rEhWNlIHBvxYJvd3kga3Jhd8SZZHppIHB1ZMWCYS4gUHJ6eSBrYcW8ZHltIHogOCB3aWVyemNob8WCa8OzdyBzY2hvZHrEhSBzacSZIDMga3Jhd8SZZHppZTsgaWNoIHBvxYJvd3kgxYLEhWN6eW15XG4gKiB3IHRyw7Nqa8SFdCAobnAuIHByenkgcFTigbo6IHBJ4oG6LCBwTuKBuiwgcFDigbopLiBUbyBjacSZY2lhIHB1ZMWCYSBwxYJhc3pjenl6bmFtaSBUwrHCsiwgVcKxwrIsIFbCscKyLCBXwrHCsiAoxZtyb2RraSBwRsKxLCBwSMKxLCBwTMKxLCBwU8KxKS5cbiAqIEthxbxkYSBrcmVza2EgbGXFvHkgbmEgxZtjaWFuaWUgcHVkxYJhLCBhIDQga3Jlc2tpIGplZG5laiDFm2NpYW55IHR3b3J6xIUga3dhZHJhdCB3cGlzYW55IHcgdMSZIMWbY2lhbsSZLlxuICovXG5mdW5jdGlvbiBwb2xvd3lLcmF3ZWR6aSggWyB4LCB5LCB6IF06IER6aWVkemluYSApOiBPZGNpbmtpIHtcblx0Y29uc3Qgd3luaWs6IE9kY2lua2kgPSBbXTtcblx0Y29uc3Qgc3ggPSBwb2xvd2EoIHggKSwgc3kgPSBwb2xvd2EoIHkgKSwgc3ogPSBwb2xvd2EoIHogKTtcblx0Zm9yICggY29uc3QgYSBvZiB4ICkge1xuXHRcdGZvciAoIGNvbnN0IGIgb2YgeSApIHtcblx0XHRcdGZvciAoIGNvbnN0IGMgb2YgeiApIHtcblx0XHRcdFx0Ly8gcG/Fgm93eSBrcmF3xJlkemkgd3ljaG9kesSFY3ljaCB6IHdpZXJ6Y2hvxYJrYSAoYSwgYiwgYyk6IHd6ZMWCdcW8IHgsIHd6ZMWCdcW8IHkgaSB3emTFgnXFvCB6XG5cdFx0XHRcdGNvbnN0IHB4ID0gWyBzeCwgYiwgYyBdLCBweSA9IFsgYSwgc3ksIGMgXSwgcHogPSBbIGEsIGIsIHN6IF07XG5cdFx0XHRcdHd5bmlrLnB1c2goIC4uLnB4LCAuLi5weSwgLi4ucHksIC4uLnB6LCAuLi5weiwgLi4ucHggKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKipcbiAqIENpxJljaWEgcHVkxYJhIHDFgmFzemN6eXpuYW1pIFTCscK5LCBVwrHCuSwgVsKxwrksIFfCscK5ICjFm3JvZGtpIHBFwrEsIHBHwrEsIHBLwrEsIHBSwrEpLiBLYcW8ZGEgeiBuaWNoIHByemVjaG9kemkgcHJ6ZXogMyB3aWVyemNob8WCa2kgcHVkxYJhOlxuICogc8SFc2lhZMOzdyBqZWRuZWdvIHdpZXJ6Y2hvxYJrYSBwbyBrcmF3xJlkemlhY2ggKG5wLiBU4oG6wrkgcHJ6ZXogcFXigbssIHBW4oG7LCBwV+KBuyDigJQgc8SFc2lhZMOzdyBwVOKBuikuIFRuaWUgd2nEmWMgcHVkxYJvXG4gKiB3IHRyw7Nqa8SFdCwga3TDs3JlZ28gYm9raSB0byBwcnpla8SFdG5lIMWbY2lhbi4gOCB0csOzamvEhXTDs3cgbWEgMjQgYm9raSwgYWxlIGthxbxkYSBwcnpla8SFdG5hIMWbY2lhbnkgbmFsZcW8eSBkbyBkd8OzY2hcbiAqIHRha2ljaCBwxYJhc3pjenl6biDigJQgcnlzdWplbXkgd2nEmWMgMTIgcsOzxbxueWNoIGtyZXNlazogb2JpZSBwcnpla8SFdG5lIGthxbxkZWogxZtjaWFueS4gUmF6ZW0gdG8ga3Jhd8SZZHppZSBkd8OzY2hcbiAqIGN6d29yb8WbY2lhbsOzdyBmb3JlbW55Y2g6IHBU4oG6IHBV4oG6IHBW4oG6IHBX4oG6IGkgcFTigbsgcFXigbsgcFbigbsgcFfigbsuXG4gKi9cbmZ1bmN0aW9uIGNpZWNpYVByemV6V2llcnpjaG9sa2koIFsgeCwgeSwgeiBdOiBEemllZHppbmEgKTogT2RjaW5raSB7XG5cdGNvbnN0IFsgeDAsIHgxIF0gPSB4LCBbIHkwLCB5MSBdID0geSwgWyB6MCwgejEgXSA9IHo7XG5cdGNvbnN0IHd5bmlrOiBPZGNpbmtpID0gW107XG5cdGZvciAoIGNvbnN0IGEgb2YgeCApIHd5bmlrLnB1c2goIGEsIHkwLCB6MCwgYSwgeTEsIHoxLCBhLCB5MCwgejEsIGEsIHkxLCB6MCApOyAvLyDFm2NpYW55IHggPSBhXG5cdGZvciAoIGNvbnN0IGIgb2YgeSApIHd5bmlrLnB1c2goIHgwLCBiLCB6MCwgeDEsIGIsIHoxLCB4MCwgYiwgejEsIHgxLCBiLCB6MCApOyAvLyDFm2NpYW55IHkgPSBiXG5cdGZvciAoIGNvbnN0IGMgb2YgeiApIHd5bmlrLnB1c2goIHgwLCB5MCwgYywgeDEsIHkxLCBjLCB4MCwgeTEsIGMsIHgxLCB5MCwgYyApOyAvLyDFm2NpYW55IHogPSBjXG5cdHJldHVybiB3eW5paztcbn1cblxuLyoqXG4gKiAxMiBrcmF3xJlkemkgb8WbbWlvxZtjaWFudSBmb3JlbW5lZ28geiBwdW5rdMOzdyDFm2NpYW5vd3ljaCBwdWTFgmEgKHBYwrEsIHBZwrEsIHBawrEpOiBrYcW8ZHkgcHVua3QgxYLEhWN6eW15IHogY3p0ZXJlbWFcbiAqIHBvem9zdGHFgnltaSBwb3phIHByemVjaXdsZWfFgnltLiBQb8WCb3d5IHR5Y2gga3Jhd8SZZHppIHRvIHB1bmt0eSBwScKx4oCyIOKApiBwUcKx4oCyLCBhIMWbY2lhbnkgb8WbbWlvxZtjaWFudSBsZcW8xIVcbiAqIHcgcMWCYXN6Y3p5em5hY2ggVMKxwrksIFXCscK5LCBWwrHCuSwgV8KxwrkgKMWbcm9ka2kgxZtjaWFuIHRvIHBFwrEsIHBHwrEsIHBLwrEsIHBSwrEpLlxuICovXG5mdW5jdGlvbiBvc21pb3NjaWFuKCBbIHgsIHksIHogXTogRHppZWR6aW5hICk6IE9kY2lua2kge1xuXHRjb25zdCBzeCA9IHBvbG93YSggeCApLCBzeSA9IHBvbG93YSggeSApLCBzeiA9IHBvbG93YSggeiApO1xuXHQvKiogUGFyeSBwcnplY2l3bGVnxYJ5Y2ggcHVua3TDs3cgxZtjaWFub3d5Y2g6IG5hIG9zaSB4LCB5IGkgei4gKi9cblx0Y29uc3QgcGFyeTogcmVhZG9ubHkgKHJlYWRvbmx5IFsgV2VrdG9yMywgV2VrdG9yMyBdKVtdID0gW1xuXHRcdFsgWyB4WzBdLCBzeSwgc3ogXSwgWyB4WzFdLCBzeSwgc3ogXSBdLFxuXHRcdFsgWyBzeCwgeVswXSwgc3ogXSwgWyBzeCwgeVsxXSwgc3ogXSBdLFxuXHRcdFsgWyBzeCwgc3ksIHpbMF0gXSwgWyBzeCwgc3ksIHpbMV0gXSBdLFxuXHRdO1xuXHRjb25zdCB3eW5pazogT2RjaW5raSA9IFtdO1xuXHRwYXJ5LmZvckVhY2goICggcGFyYSwgaSApID0+IHtcblx0XHRmb3IgKCBjb25zdCBpbm5hIG9mIHBhcnkuc2xpY2UoIGkgKyAxICkgKSBmb3IgKCBjb25zdCBhIG9mIHBhcmEgKSBmb3IgKCBjb25zdCBiIG9mIGlubmEgKSB3eW5pay5wdXNoKCAuLi5hLCAuLi5iICk7XG5cdH0gKTtcblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKiogV2llbG9rcm90bm/Fm2NpIGtyb2t1IGxlxbzEhWNlIHcgcHJ6ZWR6aWFsZS4gKi9cbmZ1bmN0aW9uIHBvZHppYWxrYSggcDogUHJ6ZWR6aWFsICk6IG51bWJlcltdIHtcblx0Y29uc3Qga3JvayA9IGtyb2tTaWF0a2koIHAgKTtcblx0Y29uc3Qgd3luaWs6IG51bWJlcltdID0gW107XG5cdGZvciAoIGxldCBpID0gTWF0aC5jZWlsKCBwWzBdIC8ga3JvayApOyBpICoga3JvayA8PSBwWzFdOyBpKysgKSB3eW5pay5wdXNoKCBpICoga3JvayApO1xuXHRyZXR1cm4gd3luaWs7XG59XG5cbi8qKiBTaWF0a2EgbmEgcMWCYXN6Y3p5xbpuaWUgeiA9IDAgKGJleiBsaW5paSBvc2kg4oCUIHRlIHJ5c3VqZSBgb3NpZWApLiAqL1xuZnVuY3Rpb24gc2lhdGthKCBbIHgsIHkgXTogRHppZWR6aW5hICk6IE9kY2lua2kge1xuXHRjb25zdCB3eW5pazogT2RjaW5raSA9IFtdO1xuXHRmb3IgKCBjb25zdCB2IG9mIHBvZHppYWxrYSggeCApICkgaWYgKCB2ICE9PSAwICkgd3luaWsucHVzaCggdiwgeVswXSwgMCwgdiwgeVsxXSwgMCApO1xuXHRmb3IgKCBjb25zdCB2IG9mIHBvZHppYWxrYSggeSApICkgaWYgKCB2ICE9PSAwICkgd3luaWsucHVzaCggeFswXSwgdiwgMCwgeFsxXSwgdiwgMCApO1xuXHRyZXR1cm4gd3luaWs7XG59XG5cbi8qKiBPZGNpbmVrIG9zaSBgaWAgKDAgPSB4LCAxID0geSwgMiA9IHopIGFsYm8gbnVsbCwgZ2R5IG/FmyBuaWUgcHJ6ZWNob2R6aSBwcnpleiBwdWTFgm8uICovXG5leHBvcnQgZnVuY3Rpb24gb2RjaW5la09zaSggZDogRHppZWR6aW5hLCBpOiAwIHwgMSB8IDIgKTogT2RjaW5raSB8IG51bGwge1xuXHRjb25zdCBwb3pvc3RhbGUgPSBkLmZpbHRlciggKCBfLCBqICkgPT4gaiAhPT0gaSApO1xuXHRpZiAoICFwb3pvc3RhbGUuZXZlcnkoICggcCApID0+IHphd2llcmEoIHAsIDAgKSApICkgcmV0dXJuIG51bGw7XG5cdGNvbnN0IFsgYSwgYiBdID0gZFtpXTtcblx0Y29uc3QgcDAgPSBbIDAsIDAsIDAgXSwgcDEgPSBbIDAsIDAsIDAgXTtcblx0cDBbaV0gPSBhO1xuXHRwMVtpXSA9IGI7XG5cdHJldHVybiBbIC4uLnAwLCAuLi5wMSBdO1xufVxuXG4vKipcbiAqIFByb3N0YSBwcnpleiBwb2N6xIV0ZWsgdWvFgmFkdSBvIGtpZXJ1bmt1IGBrYCwgcHJ6eWNpxJl0YSBkbyBwdWTFgmE7IG51bGwsIGdkeSBwdWTFgmEgbmllIHByemVjaW5hLlxuICogRGxhIGthxbxkZWogb3NpIGkgeiBrW2ldIOKJoCAwIHBhcmFtZXRyIHQgbXVzaSBzcGXFgm5pYcSHIG1pbiDiiaQgdMK3a1tpXSDiiaQgbWF4IOKAlCBjesSZxZvEhyB3c3DDs2xuYSB0eWNoIHByemVkemlhxYLDs3cgdG8gb2RjaW5lay5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHByemVrYXRuYSggZDogRHppZWR6aW5hLCBrOiByZWFkb25seSBbIG51bWJlciwgbnVtYmVyLCBudW1iZXIgXSApOiBPZGNpbmtpIHwgbnVsbCB7XG5cdGxldCBvZCA9IC1JbmZpbml0eSwgZG9UID0gSW5maW5pdHk7XG5cdGZvciAoIGNvbnN0IGkgb2YgWyAwLCAxLCAyIF0gYXMgY29uc3QgKSB7XG5cdFx0Y29uc3QgWyBhLCBiIF0gPSBkW2ldO1xuXHRcdGNvbnN0IHMgPSBrW2ldO1xuXHRcdGlmICggcyA9PT0gMCApIHtcblx0XHRcdGlmICggIXphd2llcmEoIGRbaV0sIDAgKSApIHJldHVybiBudWxsO1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdG9kID0gTWF0aC5tYXgoIG9kLCBNYXRoLm1pbiggYSAvIHMsIGIgLyBzICkgKTtcblx0XHRkb1QgPSBNYXRoLm1pbiggZG9ULCBNYXRoLm1heCggYSAvIHMsIGIgLyBzICkgKTtcblx0fVxuXHRpZiAoICEoIG9kIDwgZG9UICkgKSByZXR1cm4gbnVsbDtcblx0cmV0dXJuIFsgb2QgKiBrWzBdLCBvZCAqIGtbMV0sIG9kICoga1syXSwgZG9UICoga1swXSwgZG9UICoga1sxXSwgZG9UICoga1syXSBdO1xufVxuXG4vKiogR3J1cGEgb2JpZWt0w7N3IGR6aWVkemlueSB3ZWTFgnVnIHVzdGF3aWXFhC4gWndhbG5pYWogasSFIHByemV6IGB6d29sbmlqYCAoendvbG5pai50cykuICovXG5leHBvcnQgZnVuY3Rpb24gb2JpZWt0eUR6aWVkemlueSggZDogRHppZWR6aW5hLCB1OiBVc3Rhd2llbmlhM0QgKTogR3JvdXAge1xuXHRjb25zdCBncnVwYSA9IG5ldyBHcm91cCgpO1xuXHRpZiAoIHUucHVkbG8gKSBncnVwYS5hZGQoIGxpbmllKCBwdWRsbyggZCApLCBLT0xPUl9QVURMQSwgS1JZQ0lFX1BVRExBICkgKTtcblx0aWYgKCB1Lm9zbWlvc2NpYW4gKSBncnVwYS5hZGQoIGxpbmllKCBvc21pb3NjaWFuKCBkICksIEtPTE9SX1BVRExBLCBLUllDSUVfUFVETEEgKSApO1xuXHRpZiAoIHUucG9sb3d5S3Jhd2VkemkgKSBncnVwYS5hZGQoIGxpbmllKCBwb2xvd3lLcmF3ZWR6aSggZCApLCBLT0xPUl9QT0xPVywgS1JZQ0lFX0NJRUMgKSApO1xuXHRpZiAoIHUuY2llY2lhUHJ6ZXpXaWVyemNob2xraSApIGdydXBhLmFkZCggbGluaWUoIGNpZWNpYVByemV6V2llcnpjaG9sa2koIGQgKSwgS09MT1JfUFJaRUtBVE5ZQ0gsIEtSWUNJRV9DSUVDICkgKTtcblx0aWYgKCB1LnBsYXN6Y3p5em5hICYmIHphd2llcmEoIGRbMl0sIDAgKSApIGdydXBhLmFkZCggbGluaWUoIHNpYXRrYSggZCApLCBLT0xPUl9TSUFUS0kgKSApO1xuXHRpZiAoIHUucHJ6ZWthdG5lICkge1xuXHRcdGZvciAoIGNvbnN0IFsgLCBraWVydW5laywga29sb3IsIGtyeWNpZSBdIG9mIFBSWkVLQVRORSApIHtcblx0XHRcdGNvbnN0IG9kY2luZWsgPSBwcnpla2F0bmEoIGQsIGtpZXJ1bmVrICk7XG5cdFx0XHRpZiAoIG9kY2luZWsgKSBncnVwYS5hZGQoIGxpbmllKCBvZGNpbmVrLCBrb2xvciwga3J5Y2llICkgKTtcblx0XHR9XG5cdH1cblx0aWYgKCB1Lm9zaWUgKSB7XG5cdFx0Zm9yICggY29uc3QgaSBvZiBbIDAsIDEsIDIgXSBhcyBjb25zdCApIHtcblx0XHRcdGNvbnN0IG9kY2luZWsgPSBvZGNpbmVrT3NpKCBkLCBpICk7XG5cdFx0XHRpZiAoIG9kY2luZWsgKSBncnVwYS5hZGQoIGxpbmllKCBvZGNpbmVrLCBLT0xPUllfT1NJW2ldICkgKTtcblx0XHR9XG5cdH1cblx0cmV0dXJuIGdydXBhO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG9CQUFvQjtBQUNwQixrREFBa0Q7QUFDbEQsNkJBQTZCO0FBQzdCLCtDQUErQztBQUMvQyxpREFBaUQ7QUFFakQsU0FBUyxjQUFjLEVBQUUsc0JBQXNCLEVBQUUsS0FBSyxFQUFFLGlCQUFpQixFQUFFLFlBQVksUUFBUSxRQUFRO0FBQ3ZHLFNBQXlCLFVBQVUsUUFBd0Isc0NBQXNDO0FBRWpHLFNBQXdCLElBQUksUUFBUSwrQkFBK0I7QUFHbkU7OztDQUdDLEdBRUQsa0VBQWtFLEdBQ2xFLE9BQU8sTUFBTSxhQUFhO0VBQUU7RUFBVztFQUFXO0NBQVcsQ0FBaUU7QUFDOUgsTUFBTSxjQUFjO0FBQ3BCLHFGQUFxRixHQUNyRixNQUFNLGVBQWU7QUFDckIsTUFBTSxlQUFlO0FBQ3JCLHFGQUFxRixHQUNyRixNQUFNLG9CQUFvQjtBQUMxQiw2R0FBNkcsR0FDN0csTUFBTSxhQUFhO0VBQUUsR0FBRztFQUFXLEdBQUc7RUFBVyxHQUFHO0FBQVU7QUFDOUQ7OztDQUdDLEdBQ0QsTUFBTSx1QkFBdUI7RUFDNUIsR0FBRztFQUNILEdBQUc7RUFDSCxHQUFHO0VBQ0gsR0FBRztFQUNILEdBQUc7RUFDSCxHQUFHO0FBQ0o7QUFDQSw2R0FBNkcsR0FDN0csTUFBTSxjQUFjO0FBQ3BCLHFFQUFxRSxHQUNyRSxNQUFNLFVBQVU7QUFLaEIsb0hBQW9ILEdBQ3BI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