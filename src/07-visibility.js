// Retain one draw per ribbon. Split the index list into spatial blocks once.
// The vertex buffers remain shared. A block is culled only if BOTH frusta
// miss its full world-space bounds. Re-upload only when the visible set changes.
function indexRibbon(geo, indicesPerBlock, low = 0, far = geo.index.count) {
  const attr = geo.index,
    complete = attr.array.slice(),
    position = geo.attributes.position;
  const point = new W(),
    blocks = [];
  // Keep the original order and the two draw-range boundaries used by
  // recovered tracks (crest occlusion and the distance-detail suffix).
  for (let i = 0; i < complete.length; ) {
    const boundary = i < low ? low : i < far ? far : complete.length;
    const end = Math.min(boundary, i + indicesPerBlock);
    let x = 0,
      y = 0,
      z = 0;
    for (let j = i; j < end; j++) {
      const v = complete[j];
      x += position.getX(v);
      y += position.getY(v);
      z += position.getZ(v);
    }
    const center = new W(x, y, z).multiplyScalar(1 / (end - i));
    let r = 0;
    for (let j = i; j < end; j++)
      r = Math.max(r, point.fromBufferAttribute(position, complete[j]).distanceToSquared(center));
    blocks.push({ center, radius: Math.sqrt(r) + 0.08, indices: complete.subarray(i, end), end, visible: true });
    i = end;
  }
  attr.setUsage(_c);
  geo.selectBlocks = (main, mirror) => {
    geo.visibleLow = geo.visibleFar = 0;
    let count = 0,
      dirty = Infinity;
    for (const chunk of blocks) {
      const draw = main.intersectsSphere(chunk) || !!mirror?.intersectsSphere(chunk);
      if (draw !== chunk.visible) {
        dirty = Math.min(dirty, count);
        chunk.visible = draw;
      }
      if (draw) {
        if (count >= dirty) attr.array.set(chunk.indices, count);
        count += chunk.indices.length;
      }
      if (chunk.end === low) geo.visibleLow = count;
      if (chunk.end === far) geo.visibleFar = count;
    }
    if (dirty < count) {
      attr.addUpdateRange(dirty, count - dirty);
      attr.needsUpdate = true;
    }
    geo.visibleTotal = count;
    geo.setDrawRange(0, count);
  };
  return geo;
}
