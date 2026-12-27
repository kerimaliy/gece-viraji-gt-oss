// Drag in the uncovered part of the track. Pedals, steering and the toolbar
// continue to own their own pointers. Angle is relative to the chase heading.
function createOrbit(canvas) {
  let id = null,
    x = 0,
    y = 0,
    lastTap = -1000,
    travel = 0;
  let yaw = 0,
    pitch = 0.22,
    goalYaw = 0,
    goalPitch = 0.22;
  function cancel() {
    id = null;
    lastTap = -1000;
  }
  function reset() {
    cancel();
    yaw = goalYaw = 0;
    pitch = goalPitch = 0.22;
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (screenState.mode !== "play" || On !== 5 || id != null || e.button !== 0) return;
    id = e.pointerId;
    x = e.clientX;
    y = e.clientY;
    travel = 0;
    canvas.setPointerCapture(id);
    e.preventDefault();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (id !== e.pointerId) return;
    const dx = e.clientX - x,
      dy = e.clientY - y;
    x = e.clientX;
    y = e.clientY;
    travel += Math.abs(dx) + Math.abs(dy);
    goalYaw += (dx * 7.8) / innerWidth;
    goalPitch = xe(goalPitch + (dy * 2.35) / innerHeight, -0.06, 1.31);
  });
  canvas.addEventListener("pointerup", (e) => {
    if (id !== e.pointerId) return;
    if (travel < 9 && e.timeStamp - lastTap < 310) {
      goalYaw = yaw + ka(-yaw);
      goalPitch = 0.22;
      lastTap = -1000;
    } else lastTap = travel < 9 ? e.timeStamp : -1000;
    id = null;
  });
  for (const name of ["pointercancel", "lostpointercapture"])
    canvas.addEventListener(name, (e) => {
      if (id === e.pointerId) cancel();
    });
  return {
    cancel,
    reset,
    place(camera, look, u, heading, dt) {
      const ease = 1 - Math.exp(-19 * Math.min(0.1, dt));
      yaw += (goalYaw - yaw) * ease;
      pitch += (goalPitch - pitch) * ease;
      const az = heading + yaw,
        radius = 6.5 + xe(u.speed * 0.011, 0, 0.62),
        horizontal = radius * Math.cos(pitch),
        origin = heightAt(u.z);
      let x = u.x - Math.sin(az) * horizontal,
        z = u.z + Math.cos(az) * horizontal;
      // Stay above nearby walls and under a closed tunnel's ceiling.
      const across = Math.abs(u.side + Math.sin(headingAt(u.index) - az) * horizontal);
      const lift = routeIndex === cityId ? 0 : ba.smoothstep(across, 8.8, 11.8) * 1.45;
      const roof = routeIndex === 5 && u.index > 14 && u.index < 76;
      const altitude = xe(1.13 + radius * Math.sin(pitch) + lift, 0.73, roof ? 4.6 : 10);
      camera.position.set(x, heightAt(z) + altitude, z);
      look.set(u.x, origin + 1.02, u.z);
      camera.fov = 54 + xe(u.speed * 0.12, 0, 6);
    },
  };
}
