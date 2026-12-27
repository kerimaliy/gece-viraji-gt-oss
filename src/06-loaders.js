// Three.js BufferGeometryUtils subset; see THIRD_PARTY_NOTICES.md.
function vo(s, A = !1) {
  const e = s[0].index !== null,
    t = new Set(Object.keys(s[0].attributes)),
    n = new Set(Object.keys(s[0].morphAttributes)),
    a = {},
    g = {},
    i = s[0].morphTargetsRelative,
    r = new ke();
  let f = 0;
  for (let I = 0; I < s.length; ++I) {
    const C = s[I];
    let o = 0;
    if (e !== (C.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            I +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      );
    for (const c in C.attributes) {
      if (!t.has(c))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              I +
              '. All geometries must have compatible attributes; make sure "' +
              c +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (a[c] === void 0 && (a[c] = []), a[c].push(C.attributes[c]), o++);
    }
    if (o !== t.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            I +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      );
    if (i !== C.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            I +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      );
    for (const c in C.morphAttributes) {
      if (!n.has(c))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              I +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        );
      (g[c] === void 0 && (g[c] = []), g[c].push(C.morphAttributes[c]));
    }
    if (A) {
      let c;
      if (e) c = C.index.count;
      else if (C.attributes.position !== void 0) c = C.attributes.position.count;
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              I +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        );
      (r.addGroup(f, c, I), (f += c));
    }
  }
  if (e) {
    let I = 0;
    const C = [];
    for (let o = 0; o < s.length; ++o) {
      const c = s[o].index;
      for (let l = 0; l < c.count; ++l) C.push(c.getX(l) + I);
      I += s[o].attributes.position.count;
    }
    r.setIndex(C);
  }
  for (const I in a) {
    const C = fC(a[I]);
    if (!C)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + I + " attribute.",
        ),
        null
      );
    r.setAttribute(I, C);
  }
  for (const I in g) {
    const C = g[I][0].length;
    if (C === 0) break;
    ((r.morphAttributes = r.morphAttributes || {}), (r.morphAttributes[I] = []));
    for (let o = 0; o < C; ++o) {
      const c = [];
      for (let v = 0; v < g[I].length; ++v) c.push(g[I][v][o]);
      const l = fC(c);
      if (!l)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
              I +
              " morphAttribute.",
          ),
          null
        );
      r.morphAttributes[I].push(l);
    }
  }
  return r;
}
function fC(s) {
  let A,
    e,
    t,
    n = -1,
    a = 0;
  for (let f = 0; f < s.length; ++f) {
    const I = s[f];
    if ((A === void 0 && (A = I.array.constructor), A !== I.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      );
    if ((e === void 0 && (e = I.itemSize), e !== I.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      );
    if ((t === void 0 && (t = I.normalized), t !== I.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      );
    if ((n === -1 && (n = I.gpuType), n !== I.gpuType))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
        ),
        null
      );
    a += I.count * e;
  }
  const g = new A(a),
    i = new Ee(g, e, t);
  let r = 0;
  for (let f = 0; f < s.length; ++f) {
    const I = s[f];
    if (I.isInterleavedBufferAttribute) {
      const C = r / e;
      for (let o = 0, c = I.count; o < c; o++)
        for (let l = 0; l < e; l++) {
          const v = I.getComponent(o, l);
          i.setComponent(o + C, l, v);
        }
    } else g.set(I.array, r);
    r += I.count * e;
  }
  return (n !== void 0 && (i.gpuType = n), i);
}
