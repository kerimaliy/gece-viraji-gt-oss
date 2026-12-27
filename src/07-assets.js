// Source-only replacements for archived geometry, photo textures and lightmaps.
// No original binary geometry, model or image files are needed.
const Ce = new Ve({ vertexColors: true }),
  ae = new go({ vertexColors: true, shininess: 22, specular: 1316138 });
function proceduralSurface(size) {
  const buf=new Uint8Array(size*size*4);
  let seed=123456;
  for(let i=0;i<buf.length;i+=4){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const x=(i/4)%size,y=Math.floor(i/4/size);
    buf[i]=96+(seed&63);buf[i+1]=96+((seed>>>8)&63);
    buf[i+2]=Math.round(128+45*Math.sin(x*2*Math.PI/size)*Math.sin(y*4*Math.PI/size));
    buf[i+3]=85+((seed>>>16)&127);
  }
  return buf;
}
function proceduralSky(top,bottom){
  const canvas=document.createElement("canvas");canvas.width=512;canvas.height=256;
  const c=canvas.getContext("2d"),g=c.createLinearGradient(0,0,0,256);
  g.addColorStop(0,top);g.addColorStop(1,bottom);c.fillStyle=g;c.fillRect(0,0,512,256);
  for(let i=0;i<42;i++){
    const x=(i*97+31)%512,y=(i*29+5)%100;
    c.fillStyle="rgba(225,235,255,.19)";c.fillRect(x,y,1,1);
  }
  return canvas.toDataURL("image/png");
}
function coloredGeometry(geometry,color){
  // All merged parts use identical position/normal/color attributes.
  for(const key of Object.keys(geometry.attributes))if(!["position","normal"].includes(key))geometry.deleteAttribute(key);
  const n=geometry.attributes.position.count,c=new hA(color),a=new Float32Array(n*3);
  for(let i=0;i<n;i++)c.toArray(a,i*3);
  geometry.setAttribute("color",new Ee(a,3));
  return geometry;
}
function ossBox(x,y,z,w,h,d,color){
  return coloredGeometry(new hn().scale(w,h,d).translate(x,y,z),color);
}
function ossWheel(){
  const tyre=coloredGeometry(new hs(.255,.105,12,24).rotateY(Math.PI/2),0x151c22),
    rim=coloredGeometry(new hs(.185,.035,8,20).rotateY(Math.PI/2),0x8296a6);
  const parts=[tyre,rim];
  for(let j=0;j<5;j++)parts.push(coloredGeometry(new hn().scale(.12,.33,.045).rotateX(j*Math.PI/5),0xa1b5c9));
  return vo(parts);
}
const proceduralMeshes=new Map();
function unpackMeshes(id){
  if(proceduralMeshes.has(id))return proceduralMeshes.get(id);
  let result;
  if(id.startsWith("wheel"))result=[{type:"satin",g:ossWheel()}];
  else if(id.startsWith("car")){
    const number=Number(id.replace(/\D/g,""))||0,
      roof=[1.36,1.52,1.44,1.24,1.55][number%5], paint=0x010203;
    // Distinct unbranded procedural body shell, nose towards -Z.
    const body=[ossBox(0,.55,0,1.97,.45,4.38,paint),
      ossBox(0,.84,-1.42,1.83,.24,1.35,paint),
      ossBox(0,.87,1.50,1.84,.25,1.20,paint),
      ossBox(0,roof-.08,.1,1.56,.15,1.55,paint)];
    const glass=[ossBox(0,1.04,.10,1.48,.26,1.72,0x172935)];
    const trim=[ossBox(0,.27,0,1.9,.20,4.20,0x202630)];
    const leds=[];
    for(const sign of [-1,1]){
      leds.push(ossBox(sign*.64,.77,-2.2,.48,.13,.065,0xf1faff),ossBox(sign*.64,.77,2.2,.56,.13,.065,0xf13241));
      trim.push(ossBox(sign*.92,.38,0,.09,.16,1.88,0x151c26));
      if(id.includes("Bot"))for(const z of [-1.44,1.44])trim.push(ossBox(sign*.94,.36,z,.28,.65,.65,0x141922));
    }
    result=[{type:"paint",g:vo(body)},{type:"satin",g:vo([...glass,...trim])},{type:"leds",g:vo(leds)}];
  }else if(id.startsWith("wing"))result=[{type:"satin",g:vo([ossBox(0,1.18,1.95,2.05,.075,.31,0x242f3c),ossBox(-.48,1.05,1.95,.08,.25,.13,0x242f3c),ossBox(.48,1.05,1.95,.08,.25,.13,0x242f3c)])}];
  else if(id.startsWith("kit"))result=[{type:"satin",g:ossBox(0,.22,0,2.06,.12,4.32,0x222a32)}];
  else if(id.startsWith("light"))result=[{type:"flat",g:ossBox(0,.20,0,1.76,.04,2.8,0x37ffb8)}];
  else if(id.startsWith("exhaust"))result=[{type:"satin",g:ossBox(.65,.28,2.22,.15,.13,.22,0x78838b)}];
  else result=[];
  proceduralMeshes.set(id,result);return result;
}
function addScenery(id,root=new Ze()){
  if(id==="bridge"){
    const stone=0x394854;
    for(const x of [-28,28]){
      root.add(new le(ossBox(x,12,0,3.5,24,3.5,stone),Ce));
      root.add(new le(ossBox(x,23,0,6,1,5,0x7b8f95),Ce));
    }
    root.add(new le(ossBox(0,4,0,86,1.2,8,stone),Ce));
  }
  return root;
}
function loadSceneArt(renderer,scene,road,invalidate){
  const data=new Uint8Array(16*48*4);
  for(let i=0;i<data.length;i+=4){data[i]=24;data[i+1]=28;data[i+2]=37;data[i+3]=255;}
  const light=new Zg(data,16,48);light.needsUpdate=true;
  road.material.uniforms.irradiance.value=light;
  const ready=Promise.resolve().then(()=>{document.body.dataset.art="procedural";performance.mark("gv-art-ready");invalidate();});
  const matrix=new OA(),main=new ya(),mirror=new ya();
  function update(camera,view){camera.updateWorldMatrix(true,false);return view.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));}
  function cull(camera,track,time){
    const second=camera&&update(camera,mirror);
    if(trackScale!==1)for(const view of [main,second])if(view)for(const plane of view.planes){plane.normal.x*=trackScale;plane.normal.z*=trackScale;plane.normalize();}
    road.geometry.selectBlocks?.(main,null);
    const hills=track.userData.hills;
    if(hills?.visible)hills.geometry.selectBlocks(main,second);
    for(const group of track.children){group.userData.animate?.(time,main,second);group.cullInstances?.(main,second);}
  }
  return {layout:()=>{},frustum:camera=>update(camera,main),cull,ready};
}
