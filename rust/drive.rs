//! GT fixed-step solver. Rows follow the 39 doubles of the recovered ABI.
//! WebAssembly is single-threaded. Exports never retain a reference to JS memory.
use std::cell::UnsafeCell;

const N: usize = 640;
type Row = [f64; 39];
#[derive(Clone, Copy)]
struct Segment {
    x: f64,
    z: f64,
    dx: f64,
    dz: f64,
    inv: f64,
    angle: f64,
    nx: f64,
    nz: f64,
}
const ZERO: Segment = Segment {
    x: 0.,
    z: 0.,
    dx: 0.,
    dz: 0.,
    inv: 0.,
    angle: 0.,
    nx: 0.,
    nz: 0.,
};
thread_local! {
    static IO: UnsafeCell<[f64;1281]> = const { UnsafeCell::new([0.;1281]) };
    static ROAD: UnsafeCell<[Segment;N]> = const { UnsafeCell::new([ZERO;N]) };
}

#[no_mangle]
pub extern "C" fn buffer() -> *mut f64 {
    IO.with(|b| b.get().cast())
}

#[no_mangle]
pub extern "C" fn tune() {
    let a = unsafe { &mut *buffer().cast::<[f64; 11]>() };
    let [p, v, g, r, m, s, t, engine, gear, tyre, aero] = *a;
    a[0] = p * (m * (1. + engine * 0.056 + gear * 0.035 + aero * 0.015));
    a[1] = v * (s * (1. + aero * 0.045 + gear * 0.025));
    a[2] = g * (t * (1. + tyre * 0.055));
    a[3] = r * (1. + tyre * 0.04);
    a[4] = 0.007 / (s * (1. + aero * 0.04 + gear * 0.034));
}

#[no_mangle]
pub extern "C" fn route() {
    let p = unsafe { &*buffer().cast::<[f64; 1281]>() };
    ROAD.with(|road| {
        let path = unsafe { &mut *road.get() };
        for (i, s) in path.iter_mut().enumerate() {
            let j = 2 * ((i + 1) % N);
            let (x, z) = (p[2 * i], p[2 * i + 1]);
            let (dx, dz) = (p[j] - x, p[j + 1] - z);
            let angle = dx.atan2(-dz);
            *s = Segment {
                x,
                z,
                dx,
                dz,
                inv: 1. / (dx * dx + dz * dz).max(1e-12),
                angle,
                nx: angle.cos(),
                nz: angle.sin(),
            };
        }
    });
}
fn wrap(angle: f64) -> f64 {
    angle.sin().atan2(angle.cos())
}

fn clear_chain(a: &mut Row) {
    a[20] = 0.;
    a[21] = 1.;
    a[22] = 0.;
    a[24] = 0.;
    a[25] = 0.;
}

fn drift(a: &mut Row, hand: bool, dt: f64, extra: f64) {
    let angle = a[5].abs().to_degrees();
    let clean = a[26] <= 0. && a[8].abs() < 7.9 + extra;
    a[12] = 0.;
    if clean && a[4] > 9. && angle > 11. && angle < 68. {
        a[12] = 1.;
        if a[20] > 0. && (a[25] > 0.15 || a[5] * a[22] < 0.) {
            a[21] = (a[21] + 1.).min(5.);
        }
        a[24] = 0.;
        a[25] = 0.;
        a[22] = a[5].signum();
        a[20] += (angle - 7.) * dt * a[4] * 1.2 * a[21];
    } else if a[20] > 0. {
        a[25] += dt;
        a[24] = if clean && !hand && a[4] > 6. && angle < 8. {
            a[24] + dt
        } else {
            0.
        };
        if a[24] > 0.6 {
            a[27] = 1.15;
            a[28] = a[20].round();
            a[19] += a[28];
            a[17] = a[17].max(a[28]);
            clear_chain(a);
        } else if a[25] > 2. || a[4] < 4. {
            clear_chain(a);
        }
    }
}

// Inelastic impact in the tangent/normal frame. Grazing contact retains momentum.
// The restitution falls with impact speed. Always point away from the rail.
fn bounce(a: &mut Row, tangent: f64, side: f64) -> f64 {
    let theta = a[3] - tangent;
    let speed = a[4];
    let normal = speed * theta.sin().abs();
    let severity = (normal / 26.).min(1.);
    let along = speed * theta.cos() * (0.966 - 0.35 * severity);
    let out = (normal * (0.38 - 0.19 * severity) + 0.7).min(speed * 0.5);
    a[4] = (along * along + out * out).sqrt().min(speed * 0.985);
    a[3] = tangent + (-side * out).atan2(along);
    a[5] = side * severity * 0.21;
    a[2] = a[3] + a[5];
    a[6] = -side * (0.12 + severity * 0.74);
    a[7] *= 0.25;
    a[9] = 0.13 + severity * 0.34;
    severity
}
#[no_mangle]
pub extern "C" fn impact(tangent: f64, side: f64) -> f64 {
    bounce(unsafe { &mut *buffer().cast::<Row>() }, tangent, side)
}

fn advance(
    a: &mut Row,
    road: &[Segment; N],
    turn: f64,
    gas: f64,
    brake: f64,
    hand: bool,
    dt: f64,
    modern: bool,
    extra: f64,
) {
    a[14] = gas;
    a[13] = if hand { 1. } else { brake };
    a[10] += dt;
    a[27] -= dt;
    a[26] -= dt;
    a[9] -= dt;
    a[23] = (a[23] - dt).max(0.);
    let slide = hand && a[4] > 5.;
    let counter = turn * a[5] < -0.07;
    let grip = (if slide { a[34] } else { a[33] }) + if counter { 1.45 } else { 0. };
    let response = if counter { 18. } else { a[35] };
    a[7] += (turn - a[7]) * (1. - (-dt * response).exp());
    let thrust = if brake > 0. {
        -20. * brake
    } else {
        gas * a[32]
    };
    let resistance = a[5].abs() * 4. + (a[38] * (a[4] * a[4]) + 1.6);
    let speed =
        (a[4] + dt * (thrust - resistance - if slide { 5. } else { 0. })).clamp(0., a[37].max(0.));
    a[4] = speed;
    let yaw = (if slide { a[36] } else { 1. }) * a[7] * (speed / 9.).min(1.) * 2.16
        / (speed * 0.024 + 1.);
    a[6] += (1. - (-dt * if counter { 13. } else { 8. }).exp()) * (yaw - a[6]);
    a[2] += dt * a[6];
    a[3] += wrap(a[2] - a[3]) * (1. - (-dt * grip).exp());
    a[5] = wrap(a[2] - a[3]);
    a[0] += dt * a[3].sin() * speed;
    a[1] -= dt * a[3].cos() * speed;
    let old = a[11] as usize % N;
    let mut idx = old;
    let mut x = a[0] - road[idx].x;
    let mut z = a[1] - road[idx].z;
    let mut best = x * x + z * z + 1e-8;
    // Stay on this section even where different parts of a lap come close.
    for k in old + N - 6..=old + N + 6 {
        let j = k % N;
        let s = &road[j];
        let t = (((a[0] - s.x) * s.dx + (a[1] - s.z) * s.dz) * s.inv).clamp(0., 1.);
        let u = a[0]
            - if t >= 1. {
                road[(j + 1) % N].x
            } else {
                s.x + t * s.dx
            };
        let v = a[1]
            - if t >= 1. {
                road[(j + 1) % N].z
            } else {
                s.z + t * s.dz
            };
        let d = u * u + v * v;
        if d < best {
            best = d;
            idx = j;
            x = u;
            z = v;
        }
    }
    let s = &road[idx];
    a[11] = idx as f64;
    a[8] = x * s.nx + z * s.nz;
    a[16] += ((idx + 960 - old) % N) as f64 - 320.;
    let limit = 8.85 + extra - (a[2] - s.angle).sin().abs() * 1.25;
    if a[8].abs() > limit {
        let side = a[8].signum();
        let correction = side * (limit - 0.35) - a[8];
        a[0] += s.nx * correction;
        a[1] += s.nz * correction;
        if modern {
            // A narrowing turn can put the body outside the rail while the
            // velocity already points inwards. Depenetrate without another hit.
            let inward_turn = (-side * turn).max(0.);
            let closing = (a[3] - s.angle).sin() * side;
            a[8] += correction;
            if closing <= 0. || a[9] > 0. {
                if closing > 0. {
                    a[3] = s.angle + (-side * (0.05 + 0.09 * inward_turn)).atan2((a[3]-s.angle).cos());
                    a[2] = a[3];
                    a[5] = 0.;
                    a[6] = -side * inward_turn;
                }
                return;
            }
            bounce(a, s.angle, side);
            if inward_turn > 0. {
                a[7] = turn;
                a[6] -= side * inward_turn * 0.5;
            }
        } else {
            a[4] *= 0.49;
            a[3] = s.angle - 0.14 * side;
            a[2] = a[3];
            a[5..8].fill(0.);
            a[9] = 0.32;
        }
        clear_chain(a);
        a[26] = 1.;
        a[27] = if modern { 0.36 } else { 1.15 };
        a[28] = -1.;
        a[18] += 1.;
    }
    drift(a, hand, dt, extra);
}
#[no_mangle]
pub extern "C" fn run(modern: bool, turn: f64, bits: u32, dt: f64, ticks: u32, extra: f64) -> u32 {
    let a = unsafe { &mut *buffer().cast::<Row>() };
    let gas = if bits & 1 != 0 {
        1.
    } else {
        ((bits >> 8) & 255) as f64 / 255.
    };
    let brake = if bits & 2 != 0 {
        1.
    } else {
        ((bits >> 16) & 255) as f64 / 255.
    };
    ROAD.with(|r| {
        let road = unsafe { &*r.get() };
        for i in 0..ticks {
            advance(a, road, turn, gas, brake, bits & 4 != 0, dt, modern, extra);
            if a[23] <= 0. {
                return i + 1;
            }
        }
        ticks
    })
}
