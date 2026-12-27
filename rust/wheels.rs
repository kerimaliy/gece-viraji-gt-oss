// Independent wheel channels FL, FR, RL, RR. One 30 Hz update per four engine ticks.
#![no_std]

#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    core::arch::wasm32::unreachable()
}

#[repr(C, align(16))]
struct Wheels {
    compression: [f32; 4], // travel about static ride height (m)
    velocity: [f32; 4],
    spin: [f32; 4], // signed longitudinal slip ratio
    heat: [f32; 4], // Celsius
    grip: [f32; 4],
    load: [f32; 4], // fraction of vehicle weight
    target: [f32; 4],
    drive: [f32; 4],
    brake: [f32; 4],
    lateral: [f32; 4],
    wear: [f32; 4],
    disc: [f32; 4],
}
static mut STATE: Wheels = unsafe { core::mem::zeroed() };
#[no_mangle]
pub extern "C" fn buffer() -> *mut u8 {
    (&raw mut STATE).cast()
}

#[no_mangle]
pub extern "C" fn solve(front: f32, surface: f32, speed: f32, ambient: f32) {
    // Single non-shared WASM instance. JS copies one complete state before calling.
    let w = unsafe { &mut *(&raw mut STATE) };
    let base = [
        front * 0.5,
        front * 0.5,
        (1. - front) * 0.5,
        (1. - front) * 0.5,
    ];
    let cooling = 0.011 + speed * 0.00052;
    for (i, rest) in base.iter().enumerate() {
        // Semi-implicit damped springs, 2.3 Hz, bounded bump and rebound.
        let equilibrium = (w.target[i] - rest) * 0.31;
        let v = w.velocity[i] * 0.35 + (equilibrium - w.compression[i]) * 7.;
        let x = (w.compression[i] + v / 30.).clamp(-0.067, 0.084);
        w.velocity[i] = v;
        w.compression[i] = x;
        let load = (rest + x / 0.31 + v * 0.12).max(0.);
        w.load[i] = load;
        let demand = w.drive[i] - w.brake[i];
        let slip = (demand / (load * surface + 0.025)).clamp(-3., 3.);
        let spin = w.spin[i] * 0.46 + slip * 0.54;
        w.spin[i] = spin;
        let scrub = spin * spin * 0.25 + w.lateral[i] * w.lateral[i];
        let temp = w.heat[i];
        let hot = (temp - 92.).max(0.);
        w.wear[i] =
            (w.wear[i] + speed * load * (0.01 + scrub) * (1. + hot * 0.025) / 36000.).min(1.);
        let disc = w.disc[i];
        w.disc[i] = (disc
            + (speed * w.brake[i] * 9. - (disc - ambient) * (0.044 + speed * 0.001)) / 30.)
            .clamp(0., 850.);
        w.heat[i] = (temp + (speed * scrub * load * 1.62 - (temp - ambient) * cooling) / 30.)
            .clamp(0., 142.);
    }
    let sum = w.load[0] + w.load[1] + w.load[2] + w.load[3];
    for i in 0..4 {
        let load = w.load[i] / sum.max(0.01);
        let cold = (68. - w.heat[i]).max(0.);
        let hot = (w.heat[i] - 92.).max(0.);
        let thermal = 1. - cold * 0.0012 - hot * 0.005;
        let excess = (w.spin[i].abs() - 0.7).max(0.);
        w.grip[i] =
            load * (1.075 - 0.3 * load) * thermal * (1. - 0.18 * excess) * (1. - 0.14 * w.wear[i]);
    }
}
