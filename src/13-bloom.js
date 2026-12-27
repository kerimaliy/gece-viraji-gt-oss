function createBloom(webgl) {
  // Offscreen color is sampled later. Its depth can stay in tile memory.
  const gl = webgl.getContext();
  const depthOnly = [gl.DEPTH_ATTACHMENT];
  const canvasDepth = [gl.DEPTH];
  const discardDepth = (canvas = false) =>
    gl.invalidateFramebuffer(gl.FRAMEBUFFER, canvas ? canvasDepth : depthOnly);
  const A = new Gt(1, 1),
    e = webgl.extensions.has("EXT_color_buffer_float"),
    heat={value:new W()},clock={value:0},
    t = { value: 0 },
    n = { value: 0 };
  function a(d) {
    const M = d && e ? Un : yt;
    A.texture.type !== M && (A.dispose(), (A.texture.type = M), (n.value = M === Un ? 1 : 0));
  }
  const g = () => new Gt(1, 1, { depthBuffer: !1 }),
    i = g(),
    r = g(),
    f = new Ai(-1, 1, 1, -1, 0, 1),
    // One oversized triangle avoids the diagonal seam's helper fragments on
    // all four fullscreen passes. The vertex shader writes clip space.
    triangle = new ke(),
    I = new le(triangle),
    C = { value: 0 },
    o = new GA();
  triangle.setAttribute("position", new Ee(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  triangle.setAttribute("uv", new Ee(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
  I.frustumCulled = false;
  function c(d) {
    return new Dt({
      uniforms: {
        grading: C,
        grade: hg.grade,
        adapt: hg.adaptation,
        rush: t,heat,clock,
        hdr: n,
        source: { value: null },
        stepUV: { value: o },
        base: { value: A.texture },
      },
      depthWrite: !1,
      depthTest: !1,
      vertexShader: "varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `varying vec2 v;
        uniform vec3 heat;uniform float clock;uniform vec2 stepUV;uniform float grading,rush,hdr,adapt;uniform vec3 grade;
        uniform sampler2D base,source;
        vec3 sampleAt(vec2 d){return textureLod(source,v+stepUV*d,0.).rgb;}
        void main(){${d}}`,
    });
  }
  // Render targets only have level zero. Avoid implicit derivatives inside the motion branch.
  const l = c(`
    vec3 c=(sampleAt(vec2(-1.))+sampleAt(vec2(1.))+sampleAt(vec2(1.,-1.))+sampleAt(vec2(-1.,1.)))*.25;
    gl_FragColor=vec4(c*smoothstep(.22,.8,max(max(c.r,c.g),c.b)),1.);`),
    v = c(`
    vec3 c=.227*sampleAt(vec2(0.));
    c+=.316*(sampleAt(vec2(1.385))+sampleAt(vec2(-1.385)));
    c+=.0705*(sampleAt(vec2(3.231))+sampleAt(vec2(-3.231)));
    gl_FragColor=vec4(c,1.);`),
    w = c(`
    vec2 uv=v;
    if(heat.z>.01) {
      vec2 local=(v-heat.xy)*vec2(5.,12.);
      float plume=max(0.,1.-dot(local,local));
      if(plume>0.) uv.y+=.003*plume*heat.z*sin(231.*v.x+clock*28.+8.*sin(v.y*84.));
    }
    vec3 image=textureLod(base,uv,0.).rgb;
    vec2 axis=v-vec2(.5,.54);
    float speed=smoothstep(.23,.55,abs(axis.x)+.12*abs(axis.y))*rush;
    if(speed>.015) {
      vec2 dv=axis*(.013*speed);
      image=.54*image+.28*textureLod(base,v-dv,0.).rgb+.18*textureLod(base,v-2.*dv,0.).rgb;
    }
    image+=textureLod(source,v,0.).rgb*.235;
    image*=mix(vec3(1.),grade,.71)*adapt;
    if(hdr>.5){
      vec3 highlights=max(vec3(0.),image-.65);
      image=min(image,vec3(.65))+highlights/(1.+highlights*2.5);
    }
    gl_FragColor=vec4(image,1.);
    if(grading>0.){
      vec2 d=v-.5;
      vec3 c=gl_FragColor.rgb;
      float lum=dot(c,vec3(.2126,.7152,.0722));
      c=mix(vec3(lum),c,.96);
      c=mix(c*vec3(.84,.96,1.05),c*vec3(1.04,1.01,.94),smoothstep(.02,.68,lum));
      gl_FragColor.rgb=max(vec3(0.),(c-.003)*(1.025-.49*dot(d,d))+.004);
    }
    #include <colorspace_fragment>
  `);
  function B(d, M, Q, m, N) {
    (o.set(m / M.width, N / M.height),
      (d.uniforms.source.value = M.texture),
      (I.material = d),
      webgl.setRenderTarget(Q),
      webgl.render(I, f));
  }
  function z(d, M) {
    if (coverage) {
      coverage.dispose();
      coverage = null;
    }
    const { width: Q, height: m } = webgl.domElement;
    if (Q !== A.width || m !== A.height || r.width === 1) {
      A.setSize(Q, m);
      for (const N of [r, i]) N.setSize(Math.ceil(Q / 4), Math.ceil(m / 4));
    }
    (webgl.setRenderTarget(A),
      webgl.render(d, M),
      discardDepth(),
      // Each fullscreen pass overwrites every pixel and does not read depth.
      (webgl.autoClear = false),
      B(l, A, i, 1, 1),
      B(v, i, r, 1, 0),
      B(v, r, i, 0, 1),
      B(w, i, null, 0, 0),
      (webgl.autoClear = true));
  }
  // Switching off bloom in a context created without default MSAA:
  // resolve scene coverage into an sRGB target, then copy once.
  let coverage;
  const copy = c("gl_FragColor=textureLod(source,v,0.);\n#include <colorspace_fragment>");
  function antialias(scene, camera) {
    const { width, height } = webgl.domElement;
    if (!coverage) {
      coverage = new Gt(width, height, { samples: Math.min(4, webgl.capabilities.maxSamples) });
      coverage.texture.colorSpace = ve;
      coverage.resolveDepthBuffer = false;
    }
    coverage.setSize(width, height);
    webgl.setRenderTarget(coverage);
    webgl.render(scene, camera);
    webgl.autoClear = false;
    B(copy, coverage, null, 0, 0);
    webgl.autoClear = true;
  }
  function p() {
    for (const d of [A, r, i]) d.dispose();
    A.setSize(1, 1);
    r.setSize(1, 1);
    i.setSize(1, 1);
  }
  return { draw: z, antialias, discardDepth, release: p, grading: C, dynamicRange: a, heat,clock,rush: t };
}
