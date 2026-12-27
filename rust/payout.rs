// Local career credits, independent of the LAN wallet. Rows are score,
// finishing position (zero for drift), one-off mission bonus, earned credits.
#![no_std]

#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    core::arch::wasm32::unreachable()
}

static mut ROWS: [[f64; 4]; 64] = [[0.0; 4]; 64];

#[no_mangle]
pub extern "C" fn buffer() -> *mut f64 {
    core::ptr::addr_of_mut!(ROWS).cast()
}

#[no_mangle]
pub extern "C" fn payout_batch(count: usize) -> usize {
    if count > 64 {
        return 0;
    }
    // This module has a private, unshared memory and no imports. JS owns
    // these bounded rows between synchronous calls, Rust during this call.
    let rows = unsafe { core::slice::from_raw_parts_mut(buffer().cast::<[f64; 4]>(), count) };
    for row in rows {
        let base = match row[1] as i32 {
            1 => 600,
            2 => 420,
            3 => 300,
            4 => 180,
            _ => ((row[0] * 0.38) as u32).min(1000),
        };
        row[3] = base.saturating_add(row[2] as u32) as f64;
    }
    count
}
