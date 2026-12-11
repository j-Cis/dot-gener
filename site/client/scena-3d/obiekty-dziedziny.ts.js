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
/** Kolor przekątnych u, v, w — delikatny szary. */ const KOLOR_PRZEKATNYCH = "#9a9cab";
/**
 * Kolory osi przez środki krawędzi (osie.md): odcienie koloru osi układu, przy której leżą — jaśniejszy dla sumy
 * (i = x + y, m = y + z, p = z + x), ciemniejszy dla różnicy (j = x − z, n = y − x, q = z − y).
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
    KOLOR_PRZEKATNYCH,
    0.35
  ],
  v: [
    KOLOR_PRZEKATNYCH,
    0.35
  ],
  w: [
    KOLOR_PRZEKATNYCH,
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
 * układu — kierunki przekątnych ścian: i, n w XY, j, p w XZ, m, q w YZ. Każda prosta biegnie w obie strony;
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
 * Krycie cienkich kresek-cięć pudła. Kreski przez połowy krawędzi są szare (KOLOR_POLOW), kreski przez wierzchołki
 * mają kolor osi u, v, w.
 */ const KRYCIE_CIEC = 0.25;
const polowa = ([a, b])=>(a + b) / 2;
/**
 * 24 kreski łączące połowy krawędzi pudła. Przy każdym z 8 wierzchołków schodzą się 3 krawędzie; ich połowy łączymy
 * w trójkąt (np. przy pT⁺: pI⁺, pM⁺, pP⁺). To cięcia pudła płaszczyznami T±², U±², V±², W±² (środki pA±′).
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
 * Cięcia pudła płaszczyznami T±¹, U±¹, V±¹, W±¹ (środki pA±″). Każda z nich przechodzi przez 3 wierzchołki pudła:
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
 * w płaszczyznach T±¹, U±¹, V±¹, W±¹ (środki ścian to pA±″).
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpdGUvY2xpZW50L3NjZW5hLTNkL29iaWVrdHktZHppZWR6aW55LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIEBwcm9qZWN0LW1ldGFkYXRhXG4vLyBQYXRoOiBzaXRlL2NsaWVudC9zY2VuYS0zZC9vYmlla3R5LWR6aWVkemlueS50c1xuLy8gQXV0aG9yOiBKYW4gUm9tYW4gQ2lzb3dza2lcbi8vIE9SQ0lEOiBodHRwczovL29yY2lkLm9yZy8wMDA5LTAwMDktMjkwNy0zNzkyXG4vLyBSZXBvc2l0b3J5OiBodHRwczovL2dpdGh1Yi5jb20vai1DaXMvZG90LWdlbmVyXG5cbmltcG9ydCB7IEJ1ZmZlckdlb21ldHJ5LCBGbG9hdDMyQnVmZmVyQXR0cmlidXRlLCBHcm91cCwgTGluZUJhc2ljTWF0ZXJpYWwsIExpbmVTZWdtZW50cyB9IGZyb20gXCJ0aHJlZVwiO1xuaW1wb3J0IHsgdHlwZSBEemllZHppbmEsIGtyb2tTaWF0a2ksIHR5cGUgUHJ6ZWR6aWFsIH0gZnJvbSBcIkAvc2l0ZS9jbGllbnQvc2NlbmEtM2QvZHppZWR6aW5hLnRzXCI7XG5pbXBvcnQgdHlwZSB7IFVzdGF3aWVuaWEzRCB9IGZyb20gXCJAL3NpdGUvY2xpZW50L3NjZW5hLTNkL3VzdGF3aWVuaWEudHNcIjtcbmltcG9ydCB7IHR5cGUgTmF6d2FPc2ksIE9TSUUgfSBmcm9tIFwiQC9zaXRlL2NvbW1vbi9nZW9tM2Qvb3NpZS50c1wiO1xuaW1wb3J0IHR5cGUgeyBXZWt0b3IzIH0gZnJvbSBcIkAvc2l0ZS9jb21tb24vZ2VvbTNkL3dla3RvcjMudHNcIjtcblxuLyoqXG4gKiBPYmlla3R5IGR6aWVkemlueSAobmF6d2EgamFrIHcgRGVzbW9zIDNEOiDigJ5kb21haW4gb2JqZWN0c+KAnSkg4oCUIHB1ZMWCbywgb3NpZSwgZGVsaWthdG5lIHByemVrxIV0bmUgaSBzaWF0a2EgcMWCYXN6Y3p5em55XG4gKiB6ID0gMC4gV3Nww7PFgnJ6xJlkbmUgc8SFIHcgamVkbm9zdGthY2ggZGFueWNoOyBza2FsxJkgZG8gcHVkxYJhIHNjZW55IG5hZGFqZSBncnVwYSBuYWRyesSZZG5hIChzY2VuYS50cykuXG4gKi9cblxuLyoqIEtvbG9yeSBvc2kgeCwgeSwgeiDigJQgY3plcndvbnksIHppZWxvbnkgaSBuaWViaWVza2kgKG9zaWUubWQpLiAqL1xuZXhwb3J0IGNvbnN0IEtPTE9SWV9PU0kgPSBbIFwiI2M0NDMzZlwiLCBcIiMzODhjNDZcIiwgXCIjMmQ3MGIzXCIgXSBhcyBjb25zdCBzYXRpc2ZpZXMgcmVhZG9ubHkgWyB4OiBzdHJpbmcsIHk6IHN0cmluZywgejogc3RyaW5nIF07XG5jb25zdCBLT0xPUl9QVURMQSA9IFwiIzhhOGI5OFwiO1xuLyoqIEtyeWNpZSBrcmF3xJlkemkgcHVkxYJhIOKAlCB0byBzYW1vIG1hasSFIGtyYXfEmWR6aWUgb8WbbWlvxZtjaWFudSB6IHB1bmt0w7N3IMWbY2lhbm93eWNoLiAqL1xuY29uc3QgS1JZQ0lFX1BVRExBID0gMC43O1xuY29uc3QgS09MT1JfU0lBVEtJID0gXCIjM2EzYzRhXCI7XG4vKiogS29sb3IgcHJ6ZWvEhXRueWNoIHUsIHYsIHcg4oCUIGRlbGlrYXRueSBzemFyeS4gKi9cbmNvbnN0IEtPTE9SX1BSWkVLQVROWUNIID0gXCIjOWE5Y2FiXCI7XG4vKipcbiAqIEtvbG9yeSBvc2kgcHJ6ZXogxZtyb2RraSBrcmF3xJlkemkgKG9zaWUubWQpOiBvZGNpZW5pZSBrb2xvcnUgb3NpIHVrxYJhZHUsIHByenkga3TDs3JlaiBsZcW8xIUg4oCUIGphxZtuaWVqc3p5IGRsYSBzdW15XG4gKiAoaSA9IHggKyB5LCBtID0geSArIHosIHAgPSB6ICsgeCksIGNpZW1uaWVqc3p5IGRsYSByw7PFvG5pY3kgKGogPSB4IOKIkiB6LCBuID0geSDiiJIgeCwgcSA9IHog4oiSIHkpLlxuICovXG5jb25zdCBLT0xPUllfS1JBV0VEWklPV1lDSCA9IHtcblx0aTogXCIjZTA3Yjc3XCIsXG5cdGo6IFwiIzk2MmYyYlwiLFxuXHRtOiBcIiM2YmI4NzZcIixcblx0bjogXCIjMjU2OTNhXCIsXG5cdHA6IFwiIzZhYTFkOFwiLFxuXHRxOiBcIiMxZDRmODVcIixcbn0gYXMgY29uc3Qgc2F0aXNmaWVzIHsgcmVhZG9ubHkgW04gaW4gXCJpXCIgfCBcImpcIiB8IFwibVwiIHwgXCJuXCIgfCBcInBcIiB8IFwicVwiXTogc3RyaW5nIH07XG4vKiogS29sb3IgY2llbmtpY2gga3Jlc2VrIHByemV6IHBvxYJvd3kga3Jhd8SZZHppIHB1ZMWCYSDigJQgc3phcnksIGJvIGthxbxkYSDFgsSFY3p5IGtvxYRjZSBkd8OzY2ggcsOzxbxueWNoIG9zaSBpIOKApiBxLiAqL1xuY29uc3QgS09MT1JfUE9MT1cgPSBcIiM3ZDg1OTdcIjtcbi8qKiBLb2xvciBwcnpla8SFdG5laiB0IOKAlCBmaW9sZXQsIG9kcsOzxbxuaWFsbnkgb2Qga29sb3LDs3cgb3NpIHgsIHksIHouICovXG5jb25zdCBLT0xPUl9UID0gXCIjYTI0YmZmXCI7XG5cbi8qKiBQcnpla8SFdG5hOiBbbmF6d2EsIGtpZXJ1bmVrIHcgamVkbm9zdGthY2ggZGFueWNoLCBrb2xvciwga3J5Y2llIGxpbmlpXS4gKi9cbmV4cG9ydCB0eXBlIFByemVrYXRuYSA9IHJlYWRvbmx5IFsgbmF6d2E6IE5hendhT3NpLCBraWVydW5lazogV2VrdG9yMywga29sb3I6IHN0cmluZywga3J5Y2llOiBudW1iZXIgXTtcblxuLyoqIFd5Z2zEhWQgZGVsaWthdG55Y2ggb3NpICh3c3p5c3RraWUgeiBwdWxpIG9zaWUudHMgcG96YSB4LCB5LCB6KTogW2tvbG9yLCBrcnljaWVdLiBQcnpla8SFdG5hIHQgamVzdCB3eXJhxbpuaWVqc3phLiAqL1xuY29uc3QgV1lHTEFEX1BSWkVLQVROWUNIOiB7IHJlYWRvbmx5IFtOIGluIEV4Y2x1ZGU8TmF6d2FPc2ksIFwieFwiIHwgXCJ5XCIgfCBcInpcIj5dOiByZWFkb25seSBbIGtvbG9yOiBzdHJpbmcsIGtyeWNpZTogbnVtYmVyIF0gfSA9IHtcblx0dDogWyBLT0xPUl9ULCAwLjggXSxcblx0dTogWyBLT0xPUl9QUlpFS0FUTllDSCwgMC4zNSBdLFxuXHR2OiBbIEtPTE9SX1BSWkVLQVROWUNILCAwLjM1IF0sXG5cdHc6IFsgS09MT1JfUFJaRUtBVE5ZQ0gsIDAuMzUgXSxcblx0aTogWyBLT0xPUllfS1JBV0VEWklPV1lDSC5pLCAwLjMgXSxcblx0ajogWyBLT0xPUllfS1JBV0VEWklPV1lDSC5qLCAwLjMgXSxcblx0bTogWyBLT0xPUllfS1JBV0VEWklPV1lDSC5tLCAwLjMgXSxcblx0bjogWyBLT0xPUllfS1JBV0VEWklPV1lDSC5uLCAwLjMgXSxcblx0cDogWyBLT0xPUllfS1JBV0VEWklPV1lDSC5wLCAwLjMgXSxcblx0cTogWyBLT0xPUllfS1JBV0VEWklPV1lDSC5xLCAwLjMgXSxcbn07XG5cbi8qKlxuICogRGVsaWthdG5lIG9zaWUgcHJ6ZXogcG9jesSFdGVrIHVrxYJhZHUgKHB1bGEgdyBvc2llLnRzKTogcHJ6ZWvEhXRuZSBwdWTFgmEgdCwgdSwgdiwgdyBpIOKAlCBwYXJhbWksIHcgcMWCYXN6Y3p5em5hY2hcbiAqIHVrxYJhZHUg4oCUIGtpZXJ1bmtpIHByemVrxIV0bnljaCDFm2NpYW46IGksIG4gdyBYWSwgaiwgcCB3IFhaLCBtLCBxIHcgWVouIEthxbxkYSBwcm9zdGEgYmllZ25pZSB3IG9iaWUgc3Ryb255O1xuICogbmF6d2Egc3RvaSBwcnp5IGtvxYRjdSDigJ4r4oCdICh2ID0gW+KIkjEsIOKIkjEsIDFdIHRvIHRhIHNhbWEgcHJvc3RhIGNvIFsxLCAxLCDiiJIxXSkuXG4gKi9cbmV4cG9ydCBjb25zdCBQUlpFS0FUTkU6IHJlYWRvbmx5IFByemVrYXRuYVtdID0gKCBPYmplY3Qua2V5cyggV1lHTEFEX1BSWkVLQVROWUNIICkgYXMgKGtleW9mIHR5cGVvZiBXWUdMQURfUFJaRUtBVE5ZQ0gpW10gKS5tYXAoICggbiApID0+IFtcblx0bixcblx0T1NJRVtuXSxcblx0Li4uV1lHTEFEX1BSWkVLQVROWUNIW25dLFxuXSApO1xuXG4vKiogT2RjaW5raSBqYWtvIHDFgmFza2EgbGlzdGEgd3Nww7PFgnJ6xJlkbnljaDogeDEsIHkxLCB6MSwgeDIsIHkyLCB6Miwg4oCmICovXG50eXBlIE9kY2lua2kgPSBudW1iZXJbXTtcblxuY29uc3QgemF3aWVyYSA9ICggWyBhLCBiIF06IFByemVkemlhbCwgdjogbnVtYmVyICk6IGJvb2xlYW4gPT4gYSA8PSB2ICYmIHYgPD0gYjtcblxuZnVuY3Rpb24gbGluaWUoIG9kY2lua2k6IE9kY2lua2ksIGtvbG9yOiBzdHJpbmcsIGtyeWNpZSA9IDEgKTogTGluZVNlZ21lbnRzIHtcblx0Y29uc3QgZ2VvbWV0cmlhID0gbmV3IEJ1ZmZlckdlb21ldHJ5KCk7XG5cdGdlb21ldHJpYS5zZXRBdHRyaWJ1dGUoIFwicG9zaXRpb25cIiwgbmV3IEZsb2F0MzJCdWZmZXJBdHRyaWJ1dGUoIG9kY2lua2ksIDMgKSApO1xuXHRyZXR1cm4gbmV3IExpbmVTZWdtZW50cyggZ2VvbWV0cmlhLCBuZXcgTGluZUJhc2ljTWF0ZXJpYWwoIHsgY29sb3I6IGtvbG9yLCB0cmFuc3BhcmVudDoga3J5Y2llIDwgMSwgb3BhY2l0eToga3J5Y2llIH0gKSApO1xufVxuXG4vKiogMTIga3Jhd8SZZHppIHB1ZMWCYS4gKi9cbmZ1bmN0aW9uIHB1ZGxvKCBbIFsgeDAsIHgxIF0sIFsgeTAsIHkxIF0sIFsgejAsIHoxIF0gXTogRHppZWR6aW5hICk6IE9kY2lua2kge1xuXHRjb25zdCB3eW5pazogT2RjaW5raSA9IFtdO1xuXHRmb3IgKCBjb25zdCB5IG9mIFsgeTAsIHkxIF0gKSBmb3IgKCBjb25zdCB6IG9mIFsgejAsIHoxIF0gKSB3eW5pay5wdXNoKCB4MCwgeSwgeiwgeDEsIHksIHogKTtcblx0Zm9yICggY29uc3QgeCBvZiBbIHgwLCB4MSBdICkgZm9yICggY29uc3QgeiBvZiBbIHowLCB6MSBdICkgd3luaWsucHVzaCggeCwgeTAsIHosIHgsIHkxLCB6ICk7XG5cdGZvciAoIGNvbnN0IHggb2YgWyB4MCwgeDEgXSApIGZvciAoIGNvbnN0IHkgb2YgWyB5MCwgeTEgXSApIHd5bmlrLnB1c2goIHgsIHksIHowLCB4LCB5LCB6MSApO1xuXHRyZXR1cm4gd3luaWs7XG59XG5cbi8qKlxuICogS3J5Y2llIGNpZW5raWNoIGtyZXNlay1jacSZxIcgcHVkxYJhLiBLcmVza2kgcHJ6ZXogcG/Fgm93eSBrcmF3xJlkemkgc8SFIHN6YXJlIChLT0xPUl9QT0xPVyksIGtyZXNraSBwcnpleiB3aWVyemNob8WCa2lcbiAqIG1hasSFIGtvbG9yIG9zaSB1LCB2LCB3LlxuICovXG5jb25zdCBLUllDSUVfQ0lFQyA9IDAuMjU7XG5cbmNvbnN0IHBvbG93YSA9ICggWyBhLCBiIF06IFByemVkemlhbCApOiBudW1iZXIgPT4gKCBhICsgYiApIC8gMjtcblxuLyoqXG4gKiAyNCBrcmVza2kgxYLEhWN6xIVjZSBwb8WCb3d5IGtyYXfEmWR6aSBwdWTFgmEuIFByenkga2HFvGR5bSB6IDggd2llcnpjaG/FgmvDs3cgc2Nob2R6xIUgc2nEmSAzIGtyYXfEmWR6aWU7IGljaCBwb8WCb3d5IMWCxIVjenlteVxuICogdyB0csOzamvEhXQgKG5wLiBwcnp5IHBU4oG6OiBwSeKBuiwgcE3igbosIHBQ4oG6KS4gVG8gY2nEmWNpYSBwdWTFgmEgcMWCYXN6Y3p5em5hbWkgVMKxwrIsIFXCscKyLCBWwrHCsiwgV8KxwrIgKMWbcm9ka2kgcEHCseKAsikuXG4gKiBLYcW8ZGEga3Jlc2thIGxlxbx5IG5hIMWbY2lhbmllIHB1ZMWCYSwgYSA0IGtyZXNraSBqZWRuZWogxZtjaWFueSB0d29yesSFIGt3YWRyYXQgd3Bpc2FueSB3IHTEmSDFm2NpYW7EmS5cbiAqL1xuZnVuY3Rpb24gcG9sb3d5S3Jhd2VkemkoIFsgeCwgeSwgeiBdOiBEemllZHppbmEgKTogT2RjaW5raSB7XG5cdGNvbnN0IHd5bmlrOiBPZGNpbmtpID0gW107XG5cdGNvbnN0IHN4ID0gcG9sb3dhKCB4ICksIHN5ID0gcG9sb3dhKCB5ICksIHN6ID0gcG9sb3dhKCB6ICk7XG5cdGZvciAoIGNvbnN0IGEgb2YgeCApIHtcblx0XHRmb3IgKCBjb25zdCBiIG9mIHkgKSB7XG5cdFx0XHRmb3IgKCBjb25zdCBjIG9mIHogKSB7XG5cdFx0XHRcdC8vIHBvxYJvd3kga3Jhd8SZZHppIHd5Y2hvZHrEhWN5Y2ggeiB3aWVyemNob8WCa2EgKGEsIGIsIGMpOiB3emTFgnXFvCB4LCB3emTFgnXFvCB5IGkgd3pkxYJ1xbwgelxuXHRcdFx0XHRjb25zdCBweCA9IFsgc3gsIGIsIGMgXSwgcHkgPSBbIGEsIHN5LCBjIF0sIHB6ID0gWyBhLCBiLCBzeiBdO1xuXHRcdFx0XHR3eW5pay5wdXNoKCAuLi5weCwgLi4ucHksIC4uLnB5LCAuLi5weiwgLi4ucHosIC4uLnB4ICk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiB3eW5paztcbn1cblxuLyoqXG4gKiBDacSZY2lhIHB1ZMWCYSBwxYJhc3pjenl6bmFtaSBUwrHCuSwgVcKxwrksIFbCscK5LCBXwrHCuSAoxZtyb2RraSBwQcKx4oCzKS4gS2HFvGRhIHogbmljaCBwcnplY2hvZHppIHByemV6IDMgd2llcnpjaG/FgmtpIHB1ZMWCYTpcbiAqIHPEhXNpYWTDs3cgamVkbmVnbyB3aWVyemNob8WCa2EgcG8ga3Jhd8SZZHppYWNoIChucC4gVOKBusK5IHByemV6IHBV4oG7LCBwVuKBuywgcFfigbsg4oCUIHPEhXNpYWTDs3cgcFTigbopLiBUbmllIHdpxJljIHB1ZMWCb1xuICogdyB0csOzamvEhXQsIGt0w7NyZWdvIGJva2kgdG8gcHJ6ZWvEhXRuZSDFm2NpYW4uIDggdHLDs2prxIV0w7N3IG1hIDI0IGJva2ksIGFsZSBrYcW8ZGEgcHJ6ZWvEhXRuYSDFm2NpYW55IG5hbGXFvHkgZG8gZHfDs2NoXG4gKiB0YWtpY2ggcMWCYXN6Y3p5em4g4oCUIHJ5c3VqZW15IHdpxJljIDEyIHLDs8W8bnljaCBrcmVzZWs6IG9iaWUgcHJ6ZWvEhXRuZSBrYcW8ZGVqIMWbY2lhbnkuIFJhemVtIHRvIGtyYXfEmWR6aWUgZHfDs2NoXG4gKiBjendvcm/Fm2NpYW7Ds3cgZm9yZW1ueWNoOiBwVOKBuiBwVeKBuiBwVuKBuiBwV+KBuiBpIHBU4oG7IHBV4oG7IHBW4oG7IHBX4oG7LlxuICovXG5mdW5jdGlvbiBjaWVjaWFQcnpleldpZXJ6Y2hvbGtpKCBbIHgsIHksIHogXTogRHppZWR6aW5hICk6IE9kY2lua2kge1xuXHRjb25zdCBbIHgwLCB4MSBdID0geCwgWyB5MCwgeTEgXSA9IHksIFsgejAsIHoxIF0gPSB6O1xuXHRjb25zdCB3eW5pazogT2RjaW5raSA9IFtdO1xuXHRmb3IgKCBjb25zdCBhIG9mIHggKSB3eW5pay5wdXNoKCBhLCB5MCwgejAsIGEsIHkxLCB6MSwgYSwgeTAsIHoxLCBhLCB5MSwgejAgKTsgLy8gxZtjaWFueSB4ID0gYVxuXHRmb3IgKCBjb25zdCBiIG9mIHkgKSB3eW5pay5wdXNoKCB4MCwgYiwgejAsIHgxLCBiLCB6MSwgeDAsIGIsIHoxLCB4MSwgYiwgejAgKTsgLy8gxZtjaWFueSB5ID0gYlxuXHRmb3IgKCBjb25zdCBjIG9mIHogKSB3eW5pay5wdXNoKCB4MCwgeTAsIGMsIHgxLCB5MSwgYywgeDAsIHkxLCBjLCB4MSwgeTAsIGMgKTsgLy8gxZtjaWFueSB6ID0gY1xuXHRyZXR1cm4gd3luaWs7XG59XG5cbi8qKlxuICogMTIga3Jhd8SZZHppIG/Fm21pb8WbY2lhbnUgZm9yZW1uZWdvIHogcHVua3TDs3cgxZtjaWFub3d5Y2ggcHVkxYJhIChwWMKxLCBwWcKxLCBwWsKxKToga2HFvGR5IHB1bmt0IMWCxIVjenlteSB6IGN6dGVyZW1hXG4gKiBwb3pvc3RhxYJ5bWkgcG96YSBwcnplY2l3bGVnxYJ5bS4gUG/Fgm93eSB0eWNoIGtyYXfEmWR6aSB0byBwdW5rdHkgcEnCseKAsiDigKYgcFHCseKAsiwgYSDFm2NpYW55IG/Fm21pb8WbY2lhbnUgbGXFvMSFXG4gKiB3IHDFgmFzemN6eXpuYWNoIFTCscK5LCBVwrHCuSwgVsKxwrksIFfCscK5ICjFm3JvZGtpIMWbY2lhbiB0byBwQcKx4oCzKS5cbiAqL1xuZnVuY3Rpb24gb3NtaW9zY2lhbiggWyB4LCB5LCB6IF06IER6aWVkemluYSApOiBPZGNpbmtpIHtcblx0Y29uc3Qgc3ggPSBwb2xvd2EoIHggKSwgc3kgPSBwb2xvd2EoIHkgKSwgc3ogPSBwb2xvd2EoIHogKTtcblx0LyoqIFBhcnkgcHJ6ZWNpd2xlZ8WCeWNoIHB1bmt0w7N3IMWbY2lhbm93eWNoOiBuYSBvc2kgeCwgeSBpIHouICovXG5cdGNvbnN0IHBhcnk6IHJlYWRvbmx5IChyZWFkb25seSBbIFdla3RvcjMsIFdla3RvcjMgXSlbXSA9IFtcblx0XHRbIFsgeFswXSwgc3ksIHN6IF0sIFsgeFsxXSwgc3ksIHN6IF0gXSxcblx0XHRbIFsgc3gsIHlbMF0sIHN6IF0sIFsgc3gsIHlbMV0sIHN6IF0gXSxcblx0XHRbIFsgc3gsIHN5LCB6WzBdIF0sIFsgc3gsIHN5LCB6WzFdIF0gXSxcblx0XTtcblx0Y29uc3Qgd3luaWs6IE9kY2lua2kgPSBbXTtcblx0cGFyeS5mb3JFYWNoKCAoIHBhcmEsIGkgKSA9PiB7XG5cdFx0Zm9yICggY29uc3QgaW5uYSBvZiBwYXJ5LnNsaWNlKCBpICsgMSApICkgZm9yICggY29uc3QgYSBvZiBwYXJhICkgZm9yICggY29uc3QgYiBvZiBpbm5hICkgd3luaWsucHVzaCggLi4uYSwgLi4uYiApO1xuXHR9ICk7XG5cdHJldHVybiB3eW5paztcbn1cblxuLyoqIFdpZWxva3JvdG5vxZtjaSBrcm9rdSBsZcW8xIVjZSB3IHByemVkemlhbGUuICovXG5mdW5jdGlvbiBwb2R6aWFsa2EoIHA6IFByemVkemlhbCApOiBudW1iZXJbXSB7XG5cdGNvbnN0IGtyb2sgPSBrcm9rU2lhdGtpKCBwICk7XG5cdGNvbnN0IHd5bmlrOiBudW1iZXJbXSA9IFtdO1xuXHRmb3IgKCBsZXQgaSA9IE1hdGguY2VpbCggcFswXSAvIGtyb2sgKTsgaSAqIGtyb2sgPD0gcFsxXTsgaSsrICkgd3luaWsucHVzaCggaSAqIGtyb2sgKTtcblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKiogU2lhdGthIG5hIHDFgmFzemN6ecW6bmllIHogPSAwIChiZXogbGluaWkgb3NpIOKAlCB0ZSByeXN1amUgYG9zaWVgKS4gKi9cbmZ1bmN0aW9uIHNpYXRrYSggWyB4LCB5IF06IER6aWVkemluYSApOiBPZGNpbmtpIHtcblx0Y29uc3Qgd3luaWs6IE9kY2lua2kgPSBbXTtcblx0Zm9yICggY29uc3QgdiBvZiBwb2R6aWFsa2EoIHggKSApIGlmICggdiAhPT0gMCApIHd5bmlrLnB1c2goIHYsIHlbMF0sIDAsIHYsIHlbMV0sIDAgKTtcblx0Zm9yICggY29uc3QgdiBvZiBwb2R6aWFsa2EoIHkgKSApIGlmICggdiAhPT0gMCApIHd5bmlrLnB1c2goIHhbMF0sIHYsIDAsIHhbMV0sIHYsIDAgKTtcblx0cmV0dXJuIHd5bmlrO1xufVxuXG4vKiogT2RjaW5layBvc2kgYGlgICgwID0geCwgMSA9IHksIDIgPSB6KSBhbGJvIG51bGwsIGdkeSBvxZsgbmllIHByemVjaG9kemkgcHJ6ZXogcHVkxYJvLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9kY2luZWtPc2koIGQ6IER6aWVkemluYSwgaTogMCB8IDEgfCAyICk6IE9kY2lua2kgfCBudWxsIHtcblx0Y29uc3QgcG96b3N0YWxlID0gZC5maWx0ZXIoICggXywgaiApID0+IGogIT09IGkgKTtcblx0aWYgKCAhcG96b3N0YWxlLmV2ZXJ5KCAoIHAgKSA9PiB6YXdpZXJhKCBwLCAwICkgKSApIHJldHVybiBudWxsO1xuXHRjb25zdCBbIGEsIGIgXSA9IGRbaV07XG5cdGNvbnN0IHAwID0gWyAwLCAwLCAwIF0sIHAxID0gWyAwLCAwLCAwIF07XG5cdHAwW2ldID0gYTtcblx0cDFbaV0gPSBiO1xuXHRyZXR1cm4gWyAuLi5wMCwgLi4ucDEgXTtcbn1cblxuLyoqXG4gKiBQcm9zdGEgcHJ6ZXogcG9jesSFdGVrIHVrxYJhZHUgbyBraWVydW5rdSBga2AsIHByenljacSZdGEgZG8gcHVkxYJhOyBudWxsLCBnZHkgcHVkxYJhIG5pZSBwcnplY2luYS5cbiAqIERsYSBrYcW8ZGVqIG9zaSBpIHoga1tpXSDiiaAgMCBwYXJhbWV0ciB0IG11c2kgc3BlxYJuaWHEhyBtaW4g4omkIHTCt2tbaV0g4omkIG1heCDigJQgY3rEmcWbxIcgd3Nww7NsbmEgdHljaCBwcnplZHppYcWCw7N3IHRvIG9kY2luZWsuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwcnpla2F0bmEoIGQ6IER6aWVkemluYSwgazogcmVhZG9ubHkgWyBudW1iZXIsIG51bWJlciwgbnVtYmVyIF0gKTogT2RjaW5raSB8IG51bGwge1xuXHRsZXQgb2QgPSAtSW5maW5pdHksIGRvVCA9IEluZmluaXR5O1xuXHRmb3IgKCBjb25zdCBpIG9mIFsgMCwgMSwgMiBdIGFzIGNvbnN0ICkge1xuXHRcdGNvbnN0IFsgYSwgYiBdID0gZFtpXTtcblx0XHRjb25zdCBzID0ga1tpXTtcblx0XHRpZiAoIHMgPT09IDAgKSB7XG5cdFx0XHRpZiAoICF6YXdpZXJhKCBkW2ldLCAwICkgKSByZXR1cm4gbnVsbDtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRvZCA9IE1hdGgubWF4KCBvZCwgTWF0aC5taW4oIGEgLyBzLCBiIC8gcyApICk7XG5cdFx0ZG9UID0gTWF0aC5taW4oIGRvVCwgTWF0aC5tYXgoIGEgLyBzLCBiIC8gcyApICk7XG5cdH1cblx0aWYgKCAhKCBvZCA8IGRvVCApICkgcmV0dXJuIG51bGw7XG5cdHJldHVybiBbIG9kICoga1swXSwgb2QgKiBrWzFdLCBvZCAqIGtbMl0sIGRvVCAqIGtbMF0sIGRvVCAqIGtbMV0sIGRvVCAqIGtbMl0gXTtcbn1cblxuLyoqIEdydXBhIG9iaWVrdMOzdyBkemllZHppbnkgd2VkxYJ1ZyB1c3Rhd2llxYQuIFp3YWxuaWFqIGrEhSBwcnpleiBgendvbG5pamAgKHp3b2xuaWoudHMpLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9iaWVrdHlEemllZHppbnkoIGQ6IER6aWVkemluYSwgdTogVXN0YXdpZW5pYTNEICk6IEdyb3VwIHtcblx0Y29uc3QgZ3J1cGEgPSBuZXcgR3JvdXAoKTtcblx0aWYgKCB1LnB1ZGxvICkgZ3J1cGEuYWRkKCBsaW5pZSggcHVkbG8oIGQgKSwgS09MT1JfUFVETEEsIEtSWUNJRV9QVURMQSApICk7XG5cdGlmICggdS5vc21pb3NjaWFuICkgZ3J1cGEuYWRkKCBsaW5pZSggb3NtaW9zY2lhbiggZCApLCBLT0xPUl9QVURMQSwgS1JZQ0lFX1BVRExBICkgKTtcblx0aWYgKCB1LnBvbG93eUtyYXdlZHppICkgZ3J1cGEuYWRkKCBsaW5pZSggcG9sb3d5S3Jhd2VkemkoIGQgKSwgS09MT1JfUE9MT1csIEtSWUNJRV9DSUVDICkgKTtcblx0aWYgKCB1LmNpZWNpYVByemV6V2llcnpjaG9sa2kgKSBncnVwYS5hZGQoIGxpbmllKCBjaWVjaWFQcnpleldpZXJ6Y2hvbGtpKCBkICksIEtPTE9SX1BSWkVLQVROWUNILCBLUllDSUVfQ0lFQyApICk7XG5cdGlmICggdS5wbGFzemN6eXpuYSAmJiB6YXdpZXJhKCBkWzJdLCAwICkgKSBncnVwYS5hZGQoIGxpbmllKCBzaWF0a2EoIGQgKSwgS09MT1JfU0lBVEtJICkgKTtcblx0aWYgKCB1LnByemVrYXRuZSApIHtcblx0XHRmb3IgKCBjb25zdCBbICwga2llcnVuZWssIGtvbG9yLCBrcnljaWUgXSBvZiBQUlpFS0FUTkUgKSB7XG5cdFx0XHRjb25zdCBvZGNpbmVrID0gcHJ6ZWthdG5hKCBkLCBraWVydW5layApO1xuXHRcdFx0aWYgKCBvZGNpbmVrICkgZ3J1cGEuYWRkKCBsaW5pZSggb2RjaW5laywga29sb3IsIGtyeWNpZSApICk7XG5cdFx0fVxuXHR9XG5cdGlmICggdS5vc2llICkge1xuXHRcdGZvciAoIGNvbnN0IGkgb2YgWyAwLCAxLCAyIF0gYXMgY29uc3QgKSB7XG5cdFx0XHRjb25zdCBvZGNpbmVrID0gb2RjaW5la09zaSggZCwgaSApO1xuXHRcdFx0aWYgKCBvZGNpbmVrICkgZ3J1cGEuYWRkKCBsaW5pZSggb2RjaW5laywgS09MT1JZX09TSVtpXSApICk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBncnVwYTtcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQkFBb0I7QUFDcEIsa0RBQWtEO0FBQ2xELDZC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