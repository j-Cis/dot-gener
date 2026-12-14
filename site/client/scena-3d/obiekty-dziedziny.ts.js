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
 * w trójkąt (np. przy pT″⁺: pE⁺, pL⁺, pR⁺). To cięcia pudła płaszczyznami T±², U±², V±², W±² (środki pT′±, pU′±, pV′±, pW′±).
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
 * Cięcia pudła płaszczyznami T±¹, U±¹, V±¹, W±¹ (środki pT±, pU±, pV±, pW±). Każda z nich przechodzi przez 3 wierzchołki pudła:
 * sąsiadów jednego wierzchołka po krawędziach (np. T⁺¹ przez pU″⁻, pV″⁻, pW″⁻ — sąsiadów pT″⁺). Tnie więc pudło
 * w trójkąt, którego boki to przekątne ścian. 8 trójkątów ma 24 boki, ale każda przekątna ściany należy do dwóch
 * takich płaszczyzn — rysujemy więc 12 różnych kresek: obie przekątne każdej ściany. Razem to krawędzie dwóch
 * czworościanów foremnych: pT″⁺ pU″⁺ pV″⁺ pW″⁺ i pT″⁻ pU″⁻ pV″⁻ pW″⁻.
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
 * pozostałymi poza przeciwległym. Połowy tych krawędzi to punkty pTˣ⁰ … pWᶻ⁰, a ściany ośmiościanu leżą
 * w płaszczyznach T±¹, U±¹, V±¹, W±¹ (środki ścian to pT±, pU±, pV±, pW±).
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL29iaWVrdHktZHppZWR6aW55LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9zY2VuYS0zZC9vYmlla3R5LWR6aWVkemlueS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IEJ1ZmZlckdlb21ldHJ5LCBGbG9hdDMyQnVmZmVyQXR0cmlidXRlLCBHcm91cCwgTGluZUJhc2ljTWF0ZXJpYWwsIExpbmVTZWdtZW50cyB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHsgdHlwZSBEemllZHppbmEsIGtyb2tTaWF0a2ksIHR5cGUgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IFVzdGF3aWVuaWEzRCB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3VzdGF3aWVuaWEudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF6d2FPc2ksIE9TSUUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBPYmlla3R5IGR6aWVkemlueSAobmF6d2EgamFrIHcgRGVzbW9zIDNEOiDigJ5kb21haW4gb2JqZWN0c+KAnSkg4oCUIHB1ZMWCbywgb3NpZSwgZGVsaWthdG5lIHByemVrxIV0bmUgaSBzaWF0a2EgcMWCYXN6Y3p5em55XG4gKiB6ID0gMC4gV3Nww7PFgnJ6xJlkbmUgc8SFIHcgamVkbm9zdGthY2ggZGFueWNoOyBza2FsxJkgZG8gcHVkxYJhIHNjZW55IG5hZGFqZSBncnVwYSBuYWRyesSZZG5hIChzY2VuYS50cykuXG4gKi9cblxuLyoqIEtvbG9yeSBvc2kgeCwgeSwgeiDigJQgY3plcndvbnksIHppZWxvbnkgaSBuaWViaWVza2kgKG9zaWUubWQpLiAqL1xuZXhwb3J0IGNvbnN0IEtPTE9SWV9PU0kgPSBbIFwiI2M0NDMzZlwiLCBcIiMzODhjNDZcIiwgXCIjMmQ3MGIzXCIgXSBhcyBjb25zdCBzYXRpc2ZpZXMgcmVhZG9ubHkgWyB4OiBzdHJpbmcsIHk6IHN0cmluZywgejogc3RyaW5nIF07XG5jb25zdCBLT0xPUl9QVURMQSA9IFwiIzhhOGI5OFwiO1xuLyoqIEtyeWNpZSBrcmF3xJlkemkgcHVkxYJhIOKAlCB0byBzYW1vIG1hasSFIGtyYXfEmWR6aWUgb8WbbWlvxZtjaWFudSB6IHB1bmt0w7N3IMWbY2lhbm93eWNoLiAqL1xuY29uc3QgS1JZQ0lFX1BVRExBID0gMC43O1xuY29uc3QgS09MT1JfU0lBVEtJID0gXCIjM2EzYzRhXCI7XG4vKiogS29sb3Iga3Jlc2VrLWNpxJnEhyBwcnpleiB3aWVyemNob8WCa2kgcHVkxYJhIChwcnpla8SFdG55Y2ggxZtjaWFuKSDigJQgZGVsaWthdG55IHN6YXJ5LiAqL1xuY29uc3QgS09MT1JfUFJaRUtBVE5ZQ0ggPSBcIiM5YTljYWJcIjtcbi8qKiBLb2xvcnkgb3NpIHUsIHYsIHcg4oCUIGphayBlbW9qaSB6IG96bmFjemXFhDog4qycIGJpYcWCeSwg8J+fqyBicsSFem93eSwg8J+fqCDFvMOzxYJ0eSAodGUgc2FtZSBjbyBwdW5rdHkgcFUsIHBWLCBwVykuICovXG5jb25zdCBLT0xPUllfVVZXID0geyB1OiBcIiNkZWRlZGVcIiwgdjogXCIjOWI1ZTNiXCIsIHc6IFwiI2UwYjMyOVwiIH0gYXMgY29uc3Qgc2F0aXNmaWVzIHsgcmVhZG9ubHkgW04gaW4gXCJ1XCIgfCBcInZcIiB8IFwid1wiXTogc3RyaW5nIH07XG4vKipcbiAqIEtvbG9yeSBvc2kgcHJ6ZXogxZtyb2RraSBrcmF3xJlkemkgKG9zaWUubWQpOiBvZGNpZW5pZSBrb2xvcnUgb3NpIHVrxYJhZHUsIGRvIGt0w7NyZWogc8SFIHByb3N0b3BhZMWCZSDigJQgaSwgaiDiiqUgeFxuICogKGN6ZXJ3b25lKSwgbSwgbiDiiqUgeSAoemllbG9uZSksIHAsIHEg4oqlIHogKG5pZWJpZXNraWUpOyBqYcWbbmllanN6eSBkbGEgaSwgbSwgcCwgY2llbW5pZWpzenkgZGxhIGosIG4sIHEuXG4gKi9cbmNvbnN0IEtPTE9SWV9LUkFXRURaSU9XWUNIID0ge1xuXHRpOiBcIiNlMDdiNzdcIixcblx0ajogXCIjOTYyZjJiXCIsXG5cdG06IFwiIzZiYjg3NlwiLFxuXHRuOiBcIiMyNTY5M2FcIixcblx0cDogXCIjNmFhMWQ4XCIsXG5cdHE6IFwiIzFkNGY4NVwiLFxufSBhcyBjb25zdCBzYXRpc2ZpZXMgeyByZWFkb25seSBbTiBpbiBcImlcIiB8IFwialwiIHwgXCJtXCIgfCBcIm5cIiB8IFwicFwiIHwgXCJxXCJdOiBzdHJpbmcgfTtcbi8qKiBLb2xvciBjaWVua2ljaCBrcmVzZWsgcHJ6ZXogcG/Fgm93eSBrcmF3xJlkemkgcHVkxYJhIOKAlCBzemFyeSwgYm8ga2HFvGRhIMWCxIVjenkga2/FhGNlIGR3w7NjaCByw7PFvG55Y2ggb3NpIGkg4oCmIHEuICovXG5jb25zdCBLT0xPUl9QT0xPVyA9IFwiIzdkODU5N1wiO1xuLyoqIEtvbG9yIHByemVrxIV0bmVqIHQg4oCUIGZpb2xldCwgb2Ryw7PFvG5pYWxueSBvZCBrb2xvcsOzdyBvc2kgeCwgeSwgei4gKi9cbmNvbnN0IEtPTE9SX1QgPSBcIiNhMjRiZmZcIjtcblxuLyoqIFByemVrxIV0bmE6IFtuYXp3YSwga2llcnVuZWsgdyBqZWRub3N0a2FjaCBkYW55Y2gsIGtvbG9yLCBrcnljaWUgbGluaWldLiAqL1xuZXhwb3J0IHR5cGUgUHJ6ZWthdG5hID0gcmVhZG9ubHkgWyBuYXp3YTogTmF6d2FPc2ksIGtpZXJ1bmVrOiBXZWt0b3IzLCBrb2xvcjogc3RyaW5nLCBrcnljaWU6IG51bWJlciBdO1xuXG4vKiogV3lnbMSFZCBkZWxpa2F0bnljaCBvc2kgKHdzenlzdGtpZSB6IHB1bGkgb3NpZS50cyBwb3phIHgsIHksIHopOiBba29sb3IsIGtyeWNpZV0uIFByemVrxIV0bmEgdCBqZXN0IHd5cmHFum5pZWpzemEuICovXG5jb25zdCBXWUdMQURfUFJaRUtBVE5ZQ0g6IHsgcmVhZG9ubHkgW04gaW4gRXhjbHVkZTxOYXp3YU9zaSwgXCJ4XCIgfCBcInlcIiB8IFwielwiPl06IHJlYWRvbmx5IFsga29sb3I6IHN0cmluZywga3J5Y2llOiBudW1iZXIgXSB9ID0ge1xuXHR0OiBbIEtPTE9SX1QsIDAuOCBdLFxuXHR1OiBbIEtPTE9SWV9VVlcudSwgMC4zNSBdLFxuXHR2OiBbIEtPTE9SWV9VVlcudiwgMC4zNSBdLFxuXHR3OiBbIEtPTE9SWV9VVlcudywgMC4zNSBdLFxuXHRpOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILmksIDAuMyBdLFxuXHRqOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILmosIDAuMyBdLFxuXHRtOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILm0sIDAuMyBdLFxuXHRuOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILm4sIDAuMyBdLFxuXHRwOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILnAsIDAuMyBdLFxuXHRxOiBbIEtPTE9SWV9LUkFXRURaSU9XWUNILnEsIDAuMyBdLFxufTtcblxuLyoqXG4gKiBEZWxpa2F0bmUgb3NpZSBwcnpleiBwb2N6xIV0ZWsgdWvFgmFkdSAocHVsYSB3IG9zaWUudHMpOiBwcnpla8SFdG5lIHB1ZMWCYSB0LCB1LCB2LCB3IGkg4oCUIHBhcmFtaSwgdyBwxYJhc3pjenl6bmFjaFxuICogdWvFgmFkdSDigJQga2llcnVua2kgcHJ6ZWvEhXRueWNoIMWbY2lhbjogcCwgcSB3IFhZLCBtLCBuIHcgWFosIGksIGogdyBZWi4gS2HFvGRhIHByb3N0YSBiaWVnbmllIHcgb2JpZSBzdHJvbnk7XG4gKiBuYXp3YSBzdG9pIHByenkga2/FhGN1IOKAnivigJ0gKHYgPSBb4oiSMSwg4oiSMSwgMV0gdG8gdGEgc2FtYSBwcm9zdGEgY28gWzEsIDEsIOKIkjFdKS5cbiAqL1xuZXhwb3J0IGNvbnN0IFBSWkVLQVRORTogcmVhZG9ubHkgUHJ6ZWthdG5hW10gPSAoIE9iamVjdC5rZXlzKCBXWUdMQURfUFJaRUtBVE5ZQ0ggKSBhcyAoa2V5b2YgdHlwZW9mIFdZR0xBRF9QUlpFS0FUTllDSClbXSApLm1hcCggKCBuICkgPT4gW1xuXHRuLFxuXHRPU0lFW25dLFxuXHQuLi5XWUdMQURfUFJaRUtBVE5ZQ0hbbl0sXG5dICk7XG5cbi8qKiBPZGNpbmtpIGpha28gcMWCYXNrYSBsaXN0YSB3c3DDs8WCcnrEmWRueWNoOiB4MSwgeTEsIHoxLCB4MiwgeTIsIHoyLCDigKYgKi9cbnR5cGUgT2RjaW5raSA9IG51bWJlcltdO1xuXG5jb25zdCB6YXdpZXJhID0gKCBbIGEsIGIgXTogUHJ6ZWR6aWFsLCB2OiBudW1iZXIgKTogYm9vbGVhbiA9PiBhIDw9IHYgJiYgdiA8PSBiO1xuXG5mdW5jdGlvbiBsaW5pZSggb2RjaW5raTogT2RjaW5raSwga29sb3I6IHN0cmluZywga3J5Y2llID0gMSApOiBMaW5lU2VnbWVudHMge1xuXHRjb25zdCBnZW9tZXRyaWEgPSBuZXcgQnVmZmVyR2VvbWV0cnkoKTtcblx0Z2VvbWV0cmlhLnNldEF0dHJpYnV0ZSggXCJwb3NpdGlvblwiLCBuZXcgRmxvYXQzMkJ1ZmZlckF0dHJpYnV0ZSggb2RjaW5raSwgMyApICk7XG5cdHJldHVybiBuZXcgTGluZVNlZ21lbnRzKCBnZW9tZXRyaWEsIG5ldyBMaW5lQmFzaWNNYXRlcmlhbCggeyBjb2xvcjoga29sb3IsIHRyYW5zcGFyZW50OiBrcnljaWUgPCAxLCBvcGFjaXR5OiBrcnljaWUgfSApICk7XG59XG5cbi8qKiAxMiBrcmF3xJlkemkgcHVkxYJhLiAqL1xuZnVuY3Rpb24gcHVkbG8oIFsgWyB4MCwgeDEgXSwgWyB5MCwgeTEgXSwgWyB6MCwgejEgXSBdOiBEemllZHppbmEgKTogT2RjaW5raSB7XG5cdGNvbnN0IHd5bmlrOiBPZGNpbmtpID0gW107XG5cdGZvciAoIGNvbnN0IHkgb2YgWyB5MCwgeTEgXSApIGZvciAoIGNvbnN0IHogb2YgWyB6MCwgejEgXSApIHd5bmlrLnB1c2goIHgwLCB5LCB6LCB4MSwgeSwgeiApO1xuXHRmb3IgKCBjb25zdCB4IG9mIFsgeDAsIHgxIF0gKSBmb3IgKCBjb25zdCB6IG9mIFsgejAsIHoxIF0gKSB3eW5pay5wdXNoKCB4LCB5MCwgeiwgeCwgeTEsIHogKTtcblx0Zm9yICggY29uc3QgeCBvZiBbIHgwLCB4MSBdICkgZm9yICggY29uc3QgeSBvZiBbIHkwLCB5MSBdICkgd3luaWsucHVzaCggeCwgeSwgejAsIHgsIHksIHoxICk7XG5cdHJldHVybiB3eW5paztcbn1cblxuLyoqXG4gKiBLcnljaWUgY2llbmtpY2gga3Jlc2VrLWNpxJnEhyBwdWTFgmEuIEtyZXNraSBwcnpleiBwb8WCb3d5IGtyYXfEmWR6aSAoS09MT1JfUE9MT1cpIGkga3Jlc2tpIHByemV6IHdpZXJ6Y2hvxYJraVxuICogKEtPTE9SX1BSWkVLQVROWUNIKSBzxIUgc3phcmUuXG4gKi9cbmNvbnN0IEtSWUNJRV9DSUVDID0gMC4yNTtcblxuY29uc3QgcG9sb3dhID0gKCBbIGEsIGIgXTogUHJ6ZWR6aWFsICk6IG51bWJlciA9PiAoIGEgKyBiICkgLyAyO1xuXG4vKipcbiAqIDI0IGtyZXNraSDFgsSFY3rEhWNlIHBvxYJvd3kga3Jhd8SZZHppIHB1ZMWCYS4gUHJ6eSBrYcW8ZHltIHogOCB3aWVyemNob8WCa8OzdyBzY2hvZHrEhSBzacSZIDMga3Jhd8SZZHppZTsgaWNoIHBvxYJvd3kgxYLEhWN6eW15XG4gKiB3IHRyw7Nqa8SFdCAobnAuIHByenkgcFTigLPigbo6IHBF4oG6LCBwTOKBuiwgcFLigbopLiBUbyBjacSZY2lhIHB1ZMWCYSBwxYJhc3pjenl6bmFtaSBUwrHCsiwgVcKxwrIsIFbCscKyLCBXwrHCsiAoxZtyb2RraSBwVOKAssKxLCBwVeKAssKxLCBwVuKAssKxLCBwV+KAssKxKS5cbiAqIEthxbxkYSBrcmVza2EgbGXFvHkgbmEgxZtjaWFuaWUgcHVkxYJhLCBhIDQga3Jlc2tpIGplZG5laiDFm2NpYW55IHR3b3J6xIUga3dhZHJhdCB3cGlzYW55IHcgdMSZIMWbY2lhbsSZLlxuICovXG5mdW5jdGlvbiBwb2xvd3lLcmF3ZWR6aSggWyB4LCB5LCB6IF06IER6aWVkemluYSApOiBPZGNpbmtpIHtcblx0Y29uc3Qgd3luaWs6IE9kY2lua2kgPSBbXTtcblx0Y29uc3Qgc3ggPSBwb2xvd2EoIHggKSwgc3kgPSBwb2xvd2EoIHkgKSwgc3ogPSBwb2xvd2EoIHogKTtcblx0Zm9yICggY29uc3QgYSBvZiB4ICkge1xuXHRcdGZvciAoIGNvbnN0IGIgb2YgeSApIHtcblx0XHRcdGZvciAoIGNvbnN0IGMgb2YgeiApIHtcblx0XHRcdFx0Ly8gcG/Fgm93eSBrcmF3xJlkemkgd3ljaG9kesSFY3ljaCB6IHdpZXJ6Y2hvxYJrYSAoYSwgYiwgYyk6IHd6ZMWCdcW8IHgsIHd6ZMWCdcW8IHkgaSB3emTFgnXFvCB6XG5cdFx0XHRcdGNvbnN0IHB4ID0gWyBzeCwgYiwgYyBdLCBweSA9IFsgYSwgc3ksIGMgXSwgcHogPSBbIGEsIGIsIHN6IF07XG5cdFx0XHRcdHd5bmlrLnB1c2goIC4uLnB4LCAuLi5weSwgLi4ucHksIC4uLnB6LCAuLi5weiwgLi4ucHggKTtcblx0XHRcdH1cblx0XHR9XG5cdH1cblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKipcbiAqIENpxJljaWEgcHVkxYJhIHDFgmFzemN6eXpuYW1pIFTCscK5LCBVwrHCuSwgVsKxwrksIFfCscK5ICjFm3JvZGtpIHBUwrEsIHBVwrEsIHBWwrEsIHBXwrEpLiBLYcW8ZGEgeiBuaWNoIHByemVjaG9kemkgcHJ6ZXogMyB3aWVyemNob8WCa2kgcHVkxYJhOlxuICogc8SFc2lhZMOzdyBqZWRuZWdvIHdpZXJ6Y2hvxYJrYSBwbyBrcmF3xJlkemlhY2ggKG5wLiBU4oG6wrkgcHJ6ZXogcFXigLPigbssIHBW4oCz4oG7LCBwV+KAs+KBuyDigJQgc8SFc2lhZMOzdyBwVOKAs+KBuikuIFRuaWUgd2nEmWMgcHVkxYJvXG4gKiB3IHRyw7Nqa8SFdCwga3TDs3JlZ28gYm9raSB0byBwcnpla8SFdG5lIMWbY2lhbi4gOCB0csOzamvEhXTDs3cgbWEgMjQgYm9raSwgYWxlIGthxbxkYSBwcnpla8SFdG5hIMWbY2lhbnkgbmFsZcW8eSBkbyBkd8OzY2hcbiAqIHRha2ljaCBwxYJhc3pjenl6biDigJQgcnlzdWplbXkgd2nEmWMgMTIgcsOzxbxueWNoIGtyZXNlazogb2JpZSBwcnpla8SFdG5lIGthxbxkZWogxZtjaWFueS4gUmF6ZW0gdG8ga3Jhd8SZZHppZSBkd8OzY2hcbiAqIGN6d29yb8WbY2lhbsOzdyBmb3JlbW55Y2g6IHBU4oCz4oG6IHBV4oCz4oG6IHBW4oCz4oG6IHBX4oCz4oG6IGkgcFTigLPigbsgcFXigLPigbsgcFbigLPigbsgcFfigLPigbsuXG4gKi9cbmZ1bmN0aW9uIGNpZWNpYVByemV6V2llcnpjaG9sa2koIFsgeCwgeSwgeiBdOiBEemllZHppbmEgKTogT2RjaW5raSB7XG5cdGNvbnN0IFsgeDAsIHgxIF0gPSB4LCBbIHkwLCB5MSBdID0geSwgWyB6MCwgejEgXSA9IHo7XG5cdGNvbnN0IHd5bmlrOiBPZGNpbmtpID0gW107XG5cdGZvciAoIGNvbnN0IGEgb2YgeCApIHd5bmlrLnB1c2goIGEsIHkwLCB6MCwgYSwgeTEsIHoxLCBhLCB5MCwgejEsIGEsIHkxLCB6MCApOyAvLyDFm2NpYW55IHggPSBhXG5cdGZvciAoIGNvbnN0IGIgb2YgeSApIHd5bmlrLnB1c2goIHgwLCBiLCB6MCwgeDEsIGIsIHoxLCB4MCwgYiwgejEsIHgxLCBiLCB6MCApOyAvLyDFm2NpYW55IHkgPSBiXG5cdGZvciAoIGNvbnN0IGMgb2YgeiApIHd5bmlrLnB1c2goIHgwLCB5MCwgYywgeDEsIHkxLCBjLCB4MCwgeTEsIGMsIHgxLCB5MCwgYyApOyAvLyDFm2NpYW55IHogPSBjXG5cdHJldHVybiB3eW5paztcbn1cblxuLyoqXG4gKiAxMiBrcmF3xJlkemkgb8WbbWlvxZtjaWFudSBmb3JlbW5lZ28geiBwdW5rdMOzdyDFm2NpYW5vd3ljaCBwdWTFgmEgKHBYwrEsIHBZwrEsIHBawrEpOiBrYcW8ZHkgcHVua3QgxYLEhWN6eW15IHogY3p0ZXJlbWFcbiAqIHBvem9zdGHFgnltaSBwb3phIHByemVjaXdsZWfFgnltLiBQb8WCb3d5IHR5Y2gga3Jhd8SZZHppIHRvIHB1bmt0eSBwVMuj4oGwIOKApiBwV+G2u+KBsCwgYSDFm2NpYW55IG/Fm21pb8WbY2lhbnUgbGXFvMSFXG4gKiB3IHDFgmFzemN6eXpuYWNoIFTCscK5LCBVwrHCuSwgVsKxwrksIFfCscK5ICjFm3JvZGtpIMWbY2lhbiB0byBwVMKxLCBwVcKxLCBwVsKxLCBwV8KxKS5cbiAqL1xuZnVuY3Rpb24gb3NtaW9zY2lhbiggWyB4LCB5LCB6IF06IER6aWVkemluYSApOiBPZGNpbmtpIHtcblx0Y29uc3Qgc3ggPSBwb2xvd2EoIHggKSwgc3kgPSBwb2xvd2EoIHkgKSwgc3ogPSBwb2xvd2EoIHogKTtcblx0LyoqIFBhcnkgcHJ6ZWNpd2xlZ8WCeWNoIHB1bmt0w7N3IMWbY2lhbm93eWNoOiBuYSBvc2kgeCwgeSBpIHouICovXG5cdGNvbnN0IHBhcnk6IHJlYWRvbmx5IChyZWFkb25seSBbIFdla3RvcjMsIFdla3RvcjMgXSlbXSA9IFtcblx0XHRbIFsgeFswXSwgc3ksIHN6IF0sIFsgeFsxXSwgc3ksIHN6IF0gXSxcblx0XHRbIFsgc3gsIHlbMF0sIHN6IF0sIFsgc3gsIHlbMV0sIHN6IF0gXSxcblx0XHRbIFsgc3gsIHN5LCB6WzBdIF0sIFsgc3gsIHN5LCB6WzFdIF0gXSxcblx0XTtcblx0Y29uc3Qgd3luaWs6IE9kY2lua2kgPSBbXTtcblx0cGFyeS5mb3JFYWNoKCAoIHBhcmEsIGkgKSA9PiB7XG5cdFx0Zm9yICggY29uc3QgaW5uYSBvZiBwYXJ5LnNsaWNlKCBpICsgMSApICkgZm9yICggY29uc3QgYSBvZiBwYXJhICkgZm9yICggY29uc3QgYiBvZiBpbm5hICkgd3luaWsucHVzaCggLi4uYSwgLi4uYiApO1xuXHR9ICk7XG5cdHJldHVybiB3eW5paztcbn1cblxuLyoqIFdpZWxva3JvdG5vxZtjaSBrcm9rdSBsZcW8xIVjZSB3IHByemVkemlhbGUuICovXG5mdW5jdGlvbiBwb2R6aWFsa2EoIHA6IFByemVkemlhbCApOiBudW1iZXJbXSB7XG5cdGNvbnN0IGtyb2sgPSBrcm9rU2lhdGtpKCBwICk7XG5cdGNvbnN0IHd5bmlrOiBudW1iZXJbXSA9IFtdO1xuXHRmb3IgKCBsZXQgaSA9IE1hdGguY2VpbCggcFswXSAvIGtyb2sgKTsgaSAqIGtyb2sgPD0gcFsxXTsgaSsrICkgd3luaWsucHVzaCggaSAqIGtyb2sgKTtcblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKiogU2lhdGthIG5hIHDFgmFzemN6ecW6bmllIHogPSAwIChiZXogbGluaWkgb3NpIOKAlCB0ZSByeXN1amUgYG9zaWVgKS4gKi9cbmZ1bmN0aW9uIHNpYXRrYSggWyB4LCB5IF06IER6aWVkemluYSApOiBPZGNpbmtpIHtcblx0Y29uc3Qgd3luaWs6IE9kY2lua2kgPSBbXTtcblx0Zm9yICggY29uc3QgdiBvZiBwb2R6aWFsa2EoIHggKSApIGlmICggdiAhPT0gMCApIHd5bmlrLnB1c2goIHYsIHlbMF0sIDAsIHYsIHlbMV0sIDAgKTtcblx0Zm9yICggY29uc3QgdiBvZiBwb2R6aWFsa2EoIHkgKSApIGlmICggdiAhPT0gMCApIHd5bmlrLnB1c2goIHhbMF0sIHYsIDAsIHhbMV0sIHYsIDAgKTtcblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKiogT2RjaW5layBvc2kgYGlgICgwID0geCwgMSA9IHksIDIgPSB6KSBhbGJvIG51bGwsIGdkeSBvxZsgbmllIHByemVjaG9kemkgcHJ6ZXogcHVkxYJvLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9kY2luZWtPc2koIGQ6IER6aWVkemluYSwgaTogMCB8IDEgfCAyICk6IE9kY2lua2kgfCBudWxsIHtcblx0Y29uc3QgcG96b3N0YWxlID0gZC5maWx0ZXIoICggXywgaiApID0+IGogIT09IGkgKTtcblx0aWYgKCAhcG96b3N0YWxlLmV2ZXJ5KCAoIHAgKSA9PiB6YXdpZXJhKCBwLCAwICkgKSApIHJldHVybiBudWxsO1xuXHRjb25zdCBbIGEsIGIgXSA9IGRbaV07XG5cdGNvbnN0IHAwID0gWyAwLCAwLCAwIF0sIHAxID0gWyAwLCAwLCAwIF07XG5cdHAwW2ldID0gYTtcblx0cDFbaV0gPSBiO1xuXHRyZXR1cm4gWyAuLi5wMCwgLi4ucDEgXTtcbn1cblxuLyoqXG4gKiBQcm9zdGEgcHJ6ZXogcG9jesSFdGVrIHVrxYJhZHUgbyBraWVydW5rdSBga2AsIHByenljacSZdGEgZG8gcHVkxYJhOyBudWxsLCBnZHkgcHVkxYJhIG5pZSBwcnplY2luYS5cbiAqIERsYSBrYcW8ZGVqIG9zaSBpIHoga1tpXSDiiaAgMCBwYXJhbWV0ciB0IG11c2kgc3BlxYJuaWHEhyBtaW4g4omkIHTCt2tbaV0g4omkIG1heCDigJQgY3rEmcWbxIcgd3Nww7NsbmEgdHljaCBwcnplZHppYcWCw7N3IHRvIG9kY2luZWsuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwcnpla2F0bmEoIGQ6IER6aWVkemluYSwgazogcmVhZG9ubHkgWyBudW1iZXIsIG51bWJlciwgbnVtYmVyIF0gKTogT2RjaW5raSB8IG51bGwge1xuXHRsZXQgb2QgPSAtSW5maW5pdHksIGRvVCA9IEluZmluaXR5O1xuXHRmb3IgKCBjb25zdCBpIG9mIFsgMCwgMSwgMiBdIGFzIGNvbnN0ICkge1xuXHRcdGNvbnN0IFsgYSwgYiBdID0gZFtpXTtcblx0XHRjb25zdCBzID0ga1tpXTtcblx0XHRpZiAoIHMgPT09IDAgKSB7XG5cdFx0XHRpZiAoICF6YXdpZXJhKCBkW2ldLCAwICkgKSByZXR1cm4gbnVsbDtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRvZCA9IE1hdGgubWF4KCBvZCwgTWF0aC5taW4oIGEgLyBzLCBiIC8gcyApICk7XG5cdFx0ZG9UID0gTWF0aC5taW4oIGRvVCwgTWF0aC5tYXgoIGEgLyBzLCBiIC8gcyApICk7XG5cdH1cblx0aWYgKCAhKCBvZCA8IGRvVCApICkgcmV0dXJuIG51bGw7XG5cdHJldHVybiBbIG9kICoga1swXSwgb2QgKiBrWzFdLCBvZCAqIGtbMl0sIGRvVCAqIGtbMF0sIGRvVCAqIGtbMV0sIGRvVCAqIGtbMl0gXTtcbn1cblxuLyoqIEdydXBhIG9iaWVrdMOzdyBkemllZHppbnkgd2VkxYJ1ZyB1c3Rhd2llxYQuIFp3YWxuaWFqIGrEhSBwcnpleiBgendvbG5pamAgKHp3b2xuaWoudHMpLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9iaWVrdHlEemllZHppbnkoIGQ6IER6aWVkemluYSwgdTogVXN0YXdpZW5pYTNEICk6IEdyb3VwIHtcblx0Y29uc3QgZ3J1cGEgPSBuZXcgR3JvdXAoKTtcblx0aWYgKCB1LnB1ZGxvICkgZ3J1cGEuYWRkKCBsaW5pZSggcHVkbG8oIGQgKSwgS09MT1JfUFVETEEsIEtSWUNJRV9QVURMQSApICk7XG5cdGlmICggdS5vc21pb3NjaWFuICkgZ3J1cGEuYWRkKCBsaW5pZSggb3NtaW9zY2lhbiggZCApLCBLT0xPUl9QVURMQSwgS1JZQ0lFX1BVRExBICkgKTtcblx0aWYgKCB1LnBvbG93eUtyYXdlZHppICkgZ3J1cGEuYWRkKCBsaW5pZSggcG9sb3d5S3Jhd2VkemkoIGQgKSwgS09MT1JfUE9MT1csIEtSWUNJRV9DSUVDICkgKTtcblx0aWYgKCB1LmNpZWNpYVByemV6V2llcnpjaG9sa2kgKSBncnVwYS5hZGQoIGxpbmllKCBjaWVjaWFQcnpleldpZXJ6Y2hvbGtpKCBkICksIEtPTE9SX1BSWkVLQVROWUNILCBLUllDSUVfQ0lFQyApICk7XG5cdGlmICggdS5wbGFzemN6eXpuYSAmJiB6YXdpZXJhKCBkWzJdLCAwICkgKSBncnVwYS5hZGQoIGxpbmllKCBzaWF0a2EoIGQgKSwgS09MT1JfU0lBVEtJICkgKTtcblx0aWYgKCB1LnByemVrYXRuZSApIHtcblx0XHRmb3IgKCBjb25zdCBbICwga2llcnVuZWssIGtvbG9yLCBrcnljaWUgXSBvZiBQUlpFS0FUTkUgKSB7XG5cdFx0XHRjb25zdCBvZGNpbmVrID0gcHJ6ZWthdG5hKCBkLCBraWVydW5layApO1xuXHRcdFx0aWYgKCBvZGNpbmVrICkgZ3J1cGEuYWRkKCBsaW5pZSggb2RjaW5laywga29sb3IsIGtyeWNpZSApICk7XG5cdFx0fVxuXHR9XG5cdGlmICggdS5vc2llICkge1xuXHRcdGZvciAoIGNvbnN0IGkgb2YgWyAwLCAxLCAyIF0gYXMgY29uc3QgKSB7XG5cdFx0XHRjb25zdCBvZGNpbmVrID0gb2RjaW5la09zaSggZCwgaSApO1xuXHRcdFx0aWYgKCBvZGNpbmVrICkgZ3J1cGEuYWRkKCBsaW5pZSggb2RjaW5laywgS09MT1JZX09TSVtpXSApICk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBncnVwYTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsa0RBQWtEO0FBQ2xELDZCQUE2QjtBQUM3QiwrQ0FBK0M7QUFDL0MsaURBQWlEO0FBRWpELFNBQVMsY0FBYyxFQUFFLHNCQUFzQixFQUFFLEtBQUssRUFBRSxpQkFBaUIsRUFBRSxZQUFZLFFBQVEsUUFBUTtBQUN2RyxTQUF5QixVQUFVLFFBQXdCLHNDQUFzQztBQUVqRyxTQUF3QixJQUFJLFFBQVEsK0JBQStCO0FBR25FOzs7Q0FHQyxHQUVELGtFQUFrRSxHQUNsRSxPQUFPLE1BQU0sYUFBYTtFQUFFO0VBQVc7RUFBVztDQUFXLENBQWlFO0FBQzlILE1BQU0sY0FBYztBQUNwQixxRkFBcUYsR0FDckYsTUFBTSxlQUFlO0FBQ3JCLE1BQU0sZUFBZTtBQUNyQixxRkFBcUYsR0FDckYsTUFBTSxvQkFBb0I7QUFDMUIsNkdBQTZHLEdBQzdHLE1BQU0sYUFBYTtFQUFFLEdBQUc7RUFBVyxHQUFHO0VBQVcsR0FBRztBQUFVO0FBQzlEOzs7Q0FHQyxHQUNELE1BQU0sdUJBQXVCO0VBQzVCLEdBQUc7RUFDSCxHQUFHO0VBQ0gsR0FBRztFQUNILEdBQUc7RUFDSCxHQUFHO0VBQ0gsR0FBRztBQUNKO0FBQ0EsNkdBQTZHLEdBQzdHLE1BQU0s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