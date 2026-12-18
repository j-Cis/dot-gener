#[rustfmt::skip]
const DIRECTIONS2D: [(isize, isize); 8] = [
    (-1,  1), ( 0,  1), ( 1,  1),
    (-1,  0),           ( 1,  0),
    (-1, -1), ( 0, -1), ( 1, -1),
];

#[rustfmt::skip]
const DIRECTIONS3D: [(isize, isize, isize); 26] = [
    (-1,  1,  1), ( 0,  1,  1), ( 1,  1,  1),
    (-1,  0,  1), ( 0,  0,  1), ( 1,  0,  1),
    (-1, -1,  1), ( 0, -1,  1), ( 1, -1,  1),

    (-1,  1,  0), ( 0,  1,  0), ( 1,  1,  0),
    (-1,  0,  0),                 ( 1,  0,  0),
    (-1, -1,  0), ( 0, -1,  0), ( 1, -1,  0),

    (-1,  1, -1), ( 0,  1, -1), ( 1,  1, -1),
    (-1,  0, -1), ( 0,  0, -1), ( 1,  0, -1),
    (-1, -1, -1), ( 0, -1, -1), ( 1, -1, -1),
];

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum DirectionA {
    NW,
    N,
    NE,
    W,
    E,
    SW,
    S,
    SE,
}

#[rustfmt::skip]
const DIRECTIONS2DA: [(DirectionA, (isize, isize)); 8] = [
    (DirectionA::NW, (-1,  1)), (DirectionA::N, (-1,  0)), (DirectionA::NE, (-1, -1)),
    (DirectionA::W,  ( 0,  1)),                            (DirectionA::E,  ( 0, -1)),
    (DirectionA::SW, ( 1,  1)), (DirectionA::S, ( 1,  0)), (DirectionA::SE, ( 1, -1)),
];

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum DirectionB {
    M,
    N,
    K,
    W,
    E,
    V,
    S,
    F,
}

#[rustfmt::skip]
const DIRECTIONS2DB: [(DirectionB, (isize, isize)); 8] = [
    (DirectionB::M, (-1, -1)), (DirectionB::N, (-1,  0)), (DirectionB::K, (-1,  1)),
    (DirectionB::W,  ( 0, -1)),                           (DirectionB::E,  ( 0,  1)),
    (DirectionB::V, ( 1, -1)), (DirectionB::S, ( 1,  0)), (DirectionB::F, ( 1,  1)),
];
