import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type Ring = [z: number, halfWidth: number, top: number, bottom: number];
type Materials = Record<string, T.Material>;

function paint(color: number, metalness: number, roughness: number) {
  return new T.MeshStandardMaterial({ color, metalness, roughness, flatShading: true });
}

// Faceted longitudinal sections give the body shoulders, a flat deck and a keel.
function fairing(stations: Ring[]) {
  const coords: number[] = [];
  const corners = stations.map(([z,w,t,b]) => [
    [-w*.69,t,z], [w*.69,t,z], [w,(t+b)*.5+.045,z], [w*.79,b+.02,z],
    [w*.35,b,z], [-w*.35,b,z], [-w*.79,b+.02,z], [-w,(t+b)*.5+.045,z],
  ]);
  const tri = (a: number[], b: number[], c: number[]) => coords.push(...a,...b,...c);
  for (let j=1; j<corners.length; j++) {
    const p = corners[j-1], q = corners[j];
    for (let k=0; k<8; k++) {
      const n=(k+1)%8;
      tri(p[k],q[k],p[n]); tri(p[n],q[k],q[n]);
    }
  }
  const tail = corners[0], nose = corners[corners.length-1];
  for (let k=1; k<7; k++) {
    tri(tail[0],tail[k],tail[k+1]);
    tri(nose[0],nose[k+1],nose[k]);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  g.computeVertexNormals();
  return g;
}

function glowTexture() {
  const c=document.createElement('canvas');
  c.width=c.height=64;
  const ctx=c.getContext('2d')!;
  const grad=ctx.createRadialGradient(32,32,1,32,32,32);
  grad.addColorStop(0,'rgba(255,255,255,.92)');
  grad.addColorStop(.22,'rgba(255,255,255,.64)');
  grad.addColorStop(.52,'rgba(255,255,255,.14)');
  grad.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=grad;ctx.fillRect(0,0,64,64);
  return new T.CanvasTexture(c);
}

// Two narrow pools of engine light break into ripples on the wet asphalt.
// The whole footprint fits in a single textured quad, including at low quality.
function wetReflection(cold: boolean) {
  const size=128;
  const pixels=new Uint8Array(size*size*4);
  const warm=cold ? [74,218,255] : [255,126,39];
  for(let j=0;j<size;j++){
    const z=j/(size-1)*4.8-2.4;
    for(let i=0;i<size;i++){
      const x=i/(size-1)*4.6-2.3;
      const ripple=Math.sin(z*49+1.8*Math.sin(x*7)+Math.sin(z*13));
      const across=Math.abs(x)-(1.0+.033*Math.sin(z*19));
      const band=Math.exp(-across*across/(.07+.045*Math.max(0,-z)));
      const foreAft=(z-.26)/(z>.26?.75:1.32);
      const hot=band*Math.exp(-foreAft*foreAft)*(.52+.48*Math.pow(Math.abs(ripple),5));
      const cool=.22*Math.exp(-((Math.abs(x)-1.08)**2)/.14-((z-1.16)**2)/.58);
      const strength=hot+cool;
      const k=(j*size+i)*4;
      if(strength<.002)continue;
      pixels[k]=(warm[0]*hot+36*cool)/strength;
      pixels[k+1]=(warm[1]*hot+207*cool)/strength;
      pixels[k+2]=(warm[2]*hot+232*cool)/strength;
      pixels[k+3]=Math.min(1,strength)*255;
    }
  }
  const image=new T.DataTexture(pixels,size,size);
  image.colorSpace=T.SRGBColorSpace;
  image.magFilter=T.LinearFilter;
  image.minFilter=T.LinearMipmapLinearFilter;
  image.generateMipmaps=true;
  image.needsUpdate=true;
  return image;
}

export function createVehicle(ghost=false) {
  const group=new T.Group(), body=new T.Group();
  group.rotation.order='YXZ';
  group.add(body);
  const materials:Materials=ghost ? {} : {
    shell:paint(0xb6c3c8,.42,.34), light:paint(0xdce0db,.34,.37),
    dark:paint(0x202c37,.48,.37), base:paint(0x34434c,.52,.36),
    glass:new T.MeshPhysicalMaterial({color:0x194853,metalness:.32,roughness:.18,clearcoat:1,
      emissive:0x0e2831,emissiveIntensity:.65,flatShading:true}),
    trim:paint(0xa2b6bc,.53,.28), stripe:paint(0xff641d,.24,.35),
    red:new T.MeshBasicMaterial({color:0xff6838}), white:new T.MeshBasicMaterial({color:0xbcf7ff}),
    core:new T.MeshBasicMaterial({color:0xffbb69}), ring:new T.MeshBasicMaterial({color:0xff7531}),
  };
  const batches=new Map<string,T.BufferGeometry[]>();
  const aux=new T.Object3D();
  const add=(g:T.BufferGeometry,m:string,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{
    aux.position.set(x,y,z);aux.rotation.set(rx,ry,rz);aux.updateMatrix();
    g.applyMatrix4(aux.matrix);
    const flat=g.index ? g.toNonIndexed() : g;
    if(flat!==g)g.dispose();
    if(flat.hasAttribute('uv'))flat.deleteAttribute('uv');
    const materialKey=ghost?'ghost':m;
    let list=batches.get(materialKey);
    if(!list)batches.set(materialKey,list=[]);
    list.push(flat);
  };
  const box=(x:number,y:number,z:number,w:number,h:number,d:number,m:string,rx=0,ry=0,rz=0)=>
    add(new T.BoxGeometry(w,h,d),m,x,y,z,rx,ry,rz);
  const shell=(sections:Ring[],m:string,x=0,y=0,z=0)=>add(fairing(sections),m,x,y,z);
  const jet=(x:number,y:number,z:number,r1:number,r2:number,h:number,m:string)=>
    add(new T.CylinderGeometry(r1,r2,h,12),m,x,y,z,Math.PI/2);
  const ring=(x:number,y:number,z:number,r:number,t:number,m:string)=>
    add(new T.TorusGeometry(r,t,4,16),m,x,y,z);
  // Undercut graphite chassis and layered upper hull.
  shell([[-1.72,.51,.08,-.18],[-1.35,.84,.20,-.21],[.20,.85,.18,-.26],
         [1.38,.62,.08,-.23],[2.28,.19,-.06,-.15]],'dark');
  shell([[-1.58,.56,.205,-.03],[-1.22,.77,.26,-.02],[-.43,.80,.30,-.01],
         [.42,.72,.255,-.04],[1.34,.56,.15,-.09],[2.20,.19,.015,-.08]],'shell');
  // Canopy is framed by a second, slightly larger coaming.
  shell([[-.85,.43,.285,.22],[-.40,.54,.54,.21],[.26,.45,.49,.20],[.95,.235,.219,.16]],'dark');
  shell([[-.74,.37,.305,.26],[-.40,.46,.54,.28],[.20,.40,.50,.26],[.84,.18,.235,.205]],'glass');
  box(0,.524,-.17,.049,.023,.64,'dark',.062);
  for(const side of [-1,1]){
    box(side*.385,.394,-.54,.043,.04,.41,'trim',-.53,side*.10);
    box(side*.314,.366,.47,.041,.035,.66,'trim',.37,side*-.30);
    // Matte panel breaks, top louvers, and a brushed metal edge.
    box(side*.51,.23,.65,.025,.02,.52,'dark',.11,side*-.09);
    for(let j=0;j<6;j++){
      box(side*.47,.256,-1.13+j*.078,.23,.025,.030,'dark',-.05,side*-.22);
    }
    box(side*.71,.055,-.20,.072,.065,1.28,'base',.035,side*-.028);
    box(side*.56,.020,1.15,.045,.048,.62,'dark',.095,side*-.25);
    box(side*.305,.066,1.68,.22,.039,.075,'white',.10,side*.24);
  }
  // One warm racing stripe follows the nose taper and continues aft of the canopy.
  box(.19,.123,1.47,.12,.018,1.30,'stripe',.151,.046);
  box(.19,.265,-1.08,.12,.017,.62,'stripe',-.075);
  box(.19,.219,-1.50,.12,.015,.14,'stripe',-.10);
  // Number 07 as painted stencil segments, on the broad port shoulder.
  const glyph=(x:number,z:number,s:string)=>{
    const layout=[ [0,.088,.074,.014],[.038,.044,.014,.072],[.038,-.044,.014,.072],
      [0,-.088,.074,.014],[-.038,-.044,.014,.072],[-.038,.044,.014,.072] ];
    for(const k of s){
      const [dx,dz,w,d]=layout[Number(k)];
      box(x+dx,.251+dz*.058,z+dz,w,.009,d,'dark',-.058);
    }
  };
  glyph(-.22,-1.18,'012345');glyph(-.31,-1.18,'012');

  for (const side of [-1,1]) {
    const x=side*.99;
    // Tapered outboard pods carry separate heat shields, intakes and exposed thrust rings.
    box(side*.78,-.01,-.56,.40,.12,.65,'base',.045,side*.18);
    box(side*.78,-.016,.60,.42,.08,.29,'trim',.06,side*-.22);
    shell([[-1.69,.22,.12,-.18],[-1.27,.30,.23,-.20],[-.41,.29,.21,-.21],
           [.46,.226,.10,-.18],[1.14,.08,-.02,-.12]],'base',x);
    shell([[-1.32,.237,.23,.085],[-1.03,.27,.256,.06],[-.32,.21,.19,.06],
           [.51,.14,.094,.012],[1.07,.061,.012,-.035]],'light',x);
    for(let j=0;j<4;j++){
      box(x,.239+j*.001,-1.15+j*.085,.30,.028,.039,'dark',.025,side*.11);
    }
    box(x+side*.20,.11,-.77,.034,.041,.54,'stripe',.05);
    box(x+side*.265,.00,-.76,.023,.042,.42,'white');
    box(x,.095,.47,.20,.032,.17,'dark',.09);
    for(let j=0;j<3;j++)box(x-.06+j*.06,.114,.47,.015,.011,.13,'trim',.09);
    jet(x,-.03,-1.57,.23,.195,.42,'dark');
    jet(x,-.03,-1.74,.237,.229,.075,'trim');
    jet(x,-.03,-1.79,.217,.208,.08,'dark');
    ring(x,-.03,-1.838,.168,.026,'ring');
    jet(x,-.03,-1.834,.146,.142,.012,'core');
    ring(x,-.03,-1.853,.074,.016,'ring');
    for(let h=0;h<8;h++){
      const a=h*Math.PI/4;
      box(x+Math.sin(a)*.201,-.03+Math.cos(a)*.201,-1.79,.037,.034,.123,'base',0,0,-a);
    }
    // Serrated heat vanes and a small rear running light.
    for(let j=0;j<4;j++)box(x+side*.19,-.06,-1.25+j*.103,.095,.11,.037,'dark',0,side*-.28);
    box(side*.47,.127,-1.651,.37,.052,.06,'red');
    box(side*.45,.308,-1.315,.07,.38,.20,'dark',-.30);
    box(side*.45,.426,-1.393,.08,.09,.19,'trim',-.30);
  }
  // Rear stabilizer is hollow underneath so its silhouette reads from the chase camera.
  shell([[-1.67,1.14,.53,.475],[-1.51,1.16,.54,.47],[-1.34,.96,.51,.45]],'dark');
  box(.17,.539,-1.50,.12,.018,.32,'stripe',.024);
  for(const side of [-1,1]){
    box(side*1.12,.52,-1.52,.038,.19,.40,'base',.06,side*.075,side*-.10);
    box(side*1.13,.51,-1.686,.052,.105,.03,'red',.06,0,side*-.10);
  }
  // A few short, unlit strokes on exposed bevels suggest worn paint.
  for(let j=0;j<5;j++) {
    box(-.46+j*.038,.170+j*.002,1.14-j*.021,.026,.009,.09,'trim',.14,-.35);
  }

  const ghostMat=ghost ? new T.MeshBasicMaterial({color:0x99dce9,transparent:true,opacity:.17,depthWrite:false}) : null;
  for(const [key,list] of batches){
    const geom=mergeGeometries(list,false)!;
    list.forEach(part=>part.dispose());
    const mesh=new T.Mesh(geom,ghostMat || materials[key]);
    mesh.castShadow=!ghost;
    mesh.receiveShadow=false;
    body.add(mesh);
    if(ghost){
      const lines=new T.LineSegments(new T.EdgesGeometry(geom,32),new T.LineBasicMaterial({
        color:0xc7f8ff,transparent:true,opacity:.36,depthWrite:false}));
      body.add(lines);
    }
  }
  const plumes:T.Mesh[]=[];
  const halos:T.Sprite[]=[];
  let spill:T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>|undefined;
  let reflections: [T.DataTexture,T.DataTexture] | undefined;
  if(!ghost) {
    const texture=glowTexture();
    const plumeMat=new T.MeshBasicMaterial({color:0xff893c,transparent:true,opacity:.43,
      blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
    const glowMat=new T.SpriteMaterial({color:0xff8734,map:texture,transparent:true,opacity:.61,
      blending:T.AdditiveBlending,depthWrite:false});
    const plumeGeometry=new T.ConeGeometry(.132,1,12,1,true);
    plumeGeometry.rotateX(-Math.PI/2);
    plumeGeometry.translate(0,0,-.5);
    for(const x of [-.99,.99]){
      const flame=new T.Mesh(plumeGeometry,plumeMat);
      flame.position.set(x,-.03,-1.855);
      body.add(flame);plumes.push(flame);
      const halo=new T.Sprite(glowMat);
      halo.position.set(x,-.03,-1.89);
      body.add(halo);halos.push(halo);
    }
    const shade=new T.Mesh(new T.PlaneGeometry(4.3,6.3),
      new T.MeshBasicMaterial({map:texture,color:0x000710,transparent:true,opacity:.91,depthWrite:false}));
    shade.rotation.x=-Math.PI/2;shade.position.y=-.745;shade.renderOrder=1;group.add(shade);
    reflections=[wetReflection(false), wetReflection(true)];
    spill=new T.Mesh(new T.PlaneGeometry(4.6,4.8),new T.MeshBasicMaterial({
      map:reflections[0],transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}));
    spill.rotation.x=-Math.PI/2;spill.position.set(0,-.733,-1.92);
    spill.renderOrder=2;group.add(spill);
  }
  function update(time:number,speed:number,drift:boolean,turbo:boolean,roll=0) {
    body.position.y=.028*Math.sin(time*2.8);
    body.rotation.z=roll;
    if(ghost)return;
    const rate=Math.min(1,Math.abs(speed)/68);
    const strength=.16+rate*.52+(turbo?.84:0)+(drift?.10:0);
    for(let p=0;p<2;p++){
      plumes[p].scale.z=strength*(.95+.05*Math.sin(time*31+p*2));
      halos[p].scale.setScalar(.66+strength*.36);
    }
    const hot=turbo ? 0x6ef7ff : 0xff8036;
    (materials.ring as T.MeshBasicMaterial).color.setHex(hot);
    (materials.core as T.MeshBasicMaterial).color.setHex(turbo?0xdffeff:0xffc477);
    (plumes[0].material as T.MeshBasicMaterial).color.setHex(hot);
    halos[0].material.color.setHex(hot);
    if(spill&&reflections){
      spill.material.map=reflections[turbo?1:0];
      spill.material.opacity=.55+rate*.1+(turbo?.18:0);
    }
  }
  update(0,0,false,false);
  return {group,update};
}
