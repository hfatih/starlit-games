import * as T from 'three';
import {Parts,tint,seeded} from './geometry.js';

import {PARTS} from '../data/index.js';
const chosenColor=(group,selection,fallback)=>typeof selection==='string' && selection.startsWith('#')?selection:PARTS[group]?.find(p=>p.id===selection)?.color||fallback;
const ink='#182331',metal='#c7d0d4',tire='#181d27',darkRubber='#292f3c';
function bodyHull() {
  const pts=[
    [-.72,.18,-1], [.72,.18,-1], [.86,.18,-.62], [.74,.18,.79],[.46,.18,1.27],[-.46,.18,1.27],[-.74,.18,.79],[-.86,.18,-.62]
  ];
  const upper=pts.map(([x,,z])=>[x*.84,z>.5?.39:.56,z*.94]);
  const positions=[];
  const tri=(a,b,c)=>positions.push(...a,...b,...c);
  for(let i=0;i<8;i++) {
    const j=(i+1)%8;
    tri(pts[i],upper[i],upper[j]);tri(pts[i],upper[j],pts[j]);
    tri([0,.49,0],upper[j],upper[i]);tri([0,.18,0],pts[i],pts[j]);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.computeVertexNormals();
  return g;
}
const hull=bodyHull();

const enabled=v=>v!==false && !['none','off','yok','Yok','stock-off'].includes(v);
function variant(v) { return Math.floor(seeded(String(v??''))()*17); }
function stripe(parts,color,offset,width) {
  parts.add('box',color,offset,.439,.78,width,.024,.83,.17);
}
function wheelMesh(width,radius,accent,style) {
  const group=new T.Group(),p=new Parts();
  p.add('drum',tire,0,0,0,radius*2,width,radius*2,0,0,Math.PI/2);
  for(const sign of [-1,1]) {
    p.add('drum',darkRubber,sign*width*.45,0,0,radius*1.94,width*.18,radius*1.94,0,0,Math.PI/2);
    p.add('drum',metal,sign*width*.55,0,0,radius*1.35,.032,radius*1.35,0,0,Math.PI/2);
    p.add('drum',ink,sign*width*.59,0,0,radius*1.12,.037,radius*1.12,0,0,Math.PI/2);
    for(let i=0;i<(style%3)+4;i++){
      const a=i*Math.PI/((style%3)+4);
      p.add('box',i%2?metal:accent,sign*width*.67,0,0,.034,radius*.99,.045,a);
    }
    p.add('drum',accent,sign*width*.68,0,0,radius*.39,.053,radius*.39,0,0,Math.PI/2);
  }
  p.finish(group); return group;
}
function driver(character={}) {
  const root=new T.Group(),p=new Parts();
  const id=character.id || character.name || 'nova',v=variant(id),c=character.color||'#ff7f62',a=character.accent||'#f7efd8';
  const type=String(character.shape||'').toLowerCase();
  p.add('ball',tint(c,.53),0,.65,-.12,.76,.76,.64);
  p.add('ball',c,0,.82,-.12,.76,.51,.56);
  p.add('box',a,.04,.84,.133,.12,.28,.045);
  for(const s of [-1,1]) {
    p.add('ball',c,s*.35,.82,.04,.25,.3,.36,-.76,0,s*.38);
    p.add('ball',ink,s*.31,.77,.23,.19,.17,.18);
  }
  const robot=/robot|android|golem/.test(type);
  const animal=/fox|hare|otter|ibex|hawk|turtle/.test(type);
  p.add(robot?'box':type==='crystal'?'gem':'ball',c,0,1.25,-.12,.8,robot?.63:.82,.73);
  if(robot) {
    p.add('box',ink,0,1.32,.253,.69,.25,.08);
    for(const side of [-1,1]) p.add('box',a,side*.17,1.32,.297,.15,.072,.02,0,0,0,true);
  } else if(animal) {
    const fox=type==='fox',fur=character.fur || (fox?'#c67b4c':c);
    p.add('ball',fur,0,1.21,.056,.69,.55,.55);
    p.add('ball','#ffe4b4',0,1.14,.26,.52,.24,.27);
    p.add('ball','#342c32',0,1.17,.39,.114,.080,.066);
    for(const side of [-1,1]) {
      p.add('ball',ink,side*.19,1.31,.245,.34,.22,.12,0,side*.19);
      p.add('ball',character.visor==='amber'?'#eca04c':'#92c7ca',side*.19,1.32,.281,.258,.154,.10,0,side*.20);
    }
    p.add('box',a,0,1.607,-.1,.104,.078,.35);
  } else {
    p.add('ball',ink,0,1.28,.037,.79,.455,.52);
    p.add('ball','#83e5db',-.135,1.36,.233,.30,.075,.10,0,-.13,.09);
    p.add('ball',a,0,1.595,-.095,.13,.103,.46);
  }
  const ears=String(character.ears||'').toLowerCase();
  if(['pointed','long','horns','round','fins'].includes(ears)||type==='fox') {
    for(const side of [-1,1]) {
      const shape=ears==='round'?'ball':ears==='long'?'leaf':'cone';
      const color=ears==='horns'?'#ebd3a7':character.fur||(type==='fox'?'#c67b4c':c);
      const h=ears==='long'?.57:ears==='round'?.20:.38;
      p.add(shape,color,side*.28,1.59+h*.21,-.13,.23,h,.19,0,0,-side*.22);
      if(type==='fox')p.add('cone','#f7dcaf',side*.28,1.62+h*.20,-.03,.125,h*.62,.05,0,0,-side*.22);
    }
  } else if(ears==='antenna') {
    p.add('pole',ink,-.29,1.65,-.12,.038,.33,.038,0,0,.24);
    p.add('ball',a,-.33,1.82,-.12,.14,.14,.14);
  } else if(ears==='spikes'||ears==='crest') {
    for(let i=0;i<3;i++) p.add('cone',a,0,1.65-i*.04,-.34+i*.16,.13,.2,.15,.16);
  }
  for(const s of [-1,1]) {
    p.add('drum',ink,s*.36,1.23,-.15,.24,.09,.24,0,0,Math.PI/2);
    p.add('drum',a,s*.414,1.23,-.15,.13,.018,.13,0,0,Math.PI/2);
  }
  p.finish(root); root.userData.pose=v; return root;
}

export function makeKart(build={}) {
  const kart=typeof build.kart==='object'&&build.kart?build.kart:{id:build.kart};
  const character=typeof build.character==='object'&&build.character?build.character:{id:build.character,color:build.color};
  const wheelStyle=variant(build.wheels==='stock'?kart.wheelStyle:build.wheels||kart.wheelStyle);
  const c=chosenColor('paint',build.paint,kart.color||build.color||'#ed624b');
  const a=kart.accent||'#ffdb8d';
  const accent=chosenColor('neon',build.neon,'#79fff1');
  const root=new T.Group(),chassis=new T.Group(),p=new Parts();
  root.add(chassis);
  const hover=/hover|plasma|orbital/i.test(kart.shape+' '+kart.wheelStyle+' '+kart.id);
  const heavy=/monster|buggy|heavy|truck|rally/i.test(kart.shape+' '+kart.id);
  const carWidth=(kart.width||1.86)/1.86;
  const carLength=(kart.length||3.05)/3.05;
  p.add(hull,c,0,.05,0,carWidth,1,carLength);
  p.add('box',ink,0,.25,-.07,carWidth*1.64,.18,carLength*1.94);
  p.add('box',tint(c,.64),0,.56,-.68,1.06,.3,.55);
  if(['formula','needle','streamliner'].includes(kart.shape)){
    p.add('ball',c,0,.48,.80,.69,.33,1.51);
    p.add('box',a,0,.22,1.35,1.8,.09,.28);
  } else if(['pod','retro','compact'].includes(kart.shape)){
    p.add('ball',c,0,.49,.71,1.16,.40,1.05);
  } else if(['wagon','truck','electric'].includes(kart.shape)){
    p.add('box',c,0,.56,.72,1.15,.28,.72,.12);
  }
  // Cockpit, suspension members and a miniature steering wheel.
  p.add('ball',ink,0,.52,-.12,.86,.31,.95);
  p.add('box','#372e3c',0,.67,-.42,.68,.48,.18,-.12);
  p.add('ring',ink,0,.77,.29,.46,.46,.46,-.58);
  p.add('box',metal,0,.69,.28,.04,.25,.12,.33);
  for(const s of [-1,1]){
    p.add('box',c,s*.73*carWidth,.47,-.20,.26,.24,1.45);
    p.add('box',ink,s*.836*carWidth,.48,-.25,.07,.125,.56);
    for(let i=0;i<3;i++) p.add('box',metal,s*.878*carWidth,.5,-.44+i*.15,.025,.088,.056,.26);
    p.add('box',c,s*.52,.42,.90,.35,.18,.46,.22,s*.2);
    p.add('box','#ffedb5',s*.50,.415,1.102,.21,.092,.10,0,s*.22,0,true);
    p.add('box',ink,s*.62,.355,-.9,.38,.15,.22);
    p.add('box','#fc4e5c',s*.62,.38,-1.022,.24,.072,.038,0,0,0,true);
    p.add('box',metal,s*.31,.55,-.93,.14,.17,.3);
    if(build.neon&&build.neon!=='stock'&&enabled(build.neon)) p.add('box',accent,s*.788,.235,.01,.042,.043,1.32,0,0,0,true);
  }
  p.add('box',ink,0,.35,1.24,.75,.105,.145);
  if(build.decal==='stripes'){stripe(p,a,-.11,.104);stripe(p,a,.11,.104);}
  if(build.decal==='checks')for(let i=0;i<5;i++)for(let j=0;j<2;j++){
    if((i+j)%2===0)p.add('box',a,(j-.5)*.14,.481-i*.013,.55+i*.134,.14,.029,.134,.16);
  }
  if(heavy) {
    p.add('box',metal,0,.35,1.22,1.60,.14,.18);
    for(const s of [-1,1])p.add('box',ink,s*.51,.98,-.5,.10,.85,.10,-.09);
    p.add('box',ink,0,1.42,-.54,1.14,.11,.11);
  }
  if(enabled(build.spoiler)) {
    const extra=build.spoiler==='wing'?.24:0;
    if(build.spoiler==='fin')p.add('box',c,0,1.00,-.87,.11,.80,.50,-.35);
    else {
      for(const side of [-1,1])p.add('box',metal,side*.36,.72+extra/2,-.91,.075,.38+extra,.09,-.2);
      p.add('box',c,0,.94+extra,-.99,1.68+extra,.105,.36,-.08);
      for(const side of [-1,1])p.add('box',a,side*(.84+extra/2),.99+extra,-.99,.064,.22,.37,-.08);
    }
  }
  const pipes=build.exhaust==='twin'?[-.3,.3]:[0],diam=build.exhaust==='flare'?.35:.22;
  for(const x of pipes){
    p.add('drum',metal,x,.42,-1.065,diam,.32,diam,Math.PI/2);
    p.add('drum',ink,x,.42,-1.234,diam*.72,.022,diam*.72,Math.PI/2);
  }
  if(build.engine==='ion')p.add('gem',a,0,.85,-.71,.46,.38,.46,0,0,0,true);
  else if(build.engine==='rotary')p.add('drum',metal,0,.77,-.70,.37,.25,.37);
  else for(let i=0;i<4;i++)p.add('box',metal,-.21+i*.13,.73,-.68,.053,.074,.31);
  p.finish(chassis);
  const pilot=driver(character);
  chassis.add(pilot);
  const wheels=[];
  for (const z of [-.72,.73]) for(const s of [-1,1]) {
    const pivot=new T.Group(),r=hover?.25:heavy?.385:z<0?.345:.30;
    let mesh;
    if(hover){
      mesh=new T.Group();const pod=new Parts();
      pod.add('ball',tint(c,.65),0,0,0,.46,.39,.91);
      pod.add('ring',a,0,-.08,0,.48,.75,.81,Math.PI/2,0,0,true);
      pod.finish(mesh);
    }else mesh=wheelMesh((z<0?.36:.29)*(build.wheels==='chunky'?1.35:1),r,build.wheels==='ring'?metal:a,wheelStyle);
    pivot.position.set(s*(z<0?.88:.82)*carWidth,r,z*carLength);
    pivot.add(mesh);chassis.add(pivot);wheels.push({pivot,mesh,front:z>0});
  }
  const flame=new T.Group(),fire=new Parts(),trail=build.trail;
  for(const s of [-1,1]) {
    const flameC=chosenColor('trail',trail,'#63fff2');
    fire.add('cone',flameC,s*.275,.42,-1.6,.16,.8,.16,-Math.PI/2,0,0,true);
    fire.add('cone','#fff1aa',s*.275,.42,-1.42,.1,.46,.1,-Math.PI/2,0,0,true);
  }
  fire.finish(flame);chassis.add(flame);flame.visible=false;
  const shield=new T.Mesh(new T.IcosahedronGeometry(1.25,1),new T.MeshBasicMaterial({color:accent,wireframe:true,transparent:true,opacity:.28}));
  shield.position.y=.72;shield.visible=false;root.add(shield);
  return {root,chassis,pilot,wheels,flame,shield,hover};
}

export function animateKart(model,r,dt,time,mode='race') {
  const speed=r.speed||0, steer=r.steer||0;
  model.root.position.set(r.x||0,r.y||0,r.z||0);
  model.root.rotation.y=r.heading||0;
  const drift=r.drift||r.driftLevel||0;
  model.chassis.rotation.z=T.MathUtils.damp(model.chassis.rotation.z,-steer*Math.min(.095,Math.abs(speed)*.003)*(drift?1.5:1),12,dt);
  model.chassis.rotation.x=-(r.slope||0) + (r.air>0?Math.min(.12,r.air*.03):0);
  if (r.trick && r.air>.1) model.chassis.rotation.z+=Math.sin(time*8)*.32;
  model.chassis.position.y=(model.hover?.085:0)+Math.sin(time*(mode==='garage'?2:18))*(model.hover?.045:Math.min(.024,Math.abs(speed)*.0006));
  model.flame.visible=r.boost>0;
  model.flame.scale.x=1+Math.sin(time*45)*.11;
  model.shield.visible=r.shield>0 || r.veil>0;
  if(model.shield.visible)model.shield.rotation.y=time;
  for(const wheel of model.wheels){
    if(wheel.front)wheel.pivot.rotation.y=steer*.43;
    if(!model.hover) wheel.mesh.rotation.x+=speed*dt*2.8;
  }
  const pose=model.pilot.userData.pose;
  model.pilot.rotation.z=steer*.085;
  if(mode==='results') {
    model.pilot.position.y=r.position<=3?Math.abs(Math.sin(time*(3+pose%4)))*.16:0;
    model.pilot.rotation.x=r.position<=3?0:-.18+Math.sin(time*2+pose)*.03;
    model.pilot.rotation.z=Math.sin(time*3+pose)*.09;
  } else if(mode==='countdown') {
    model.pilot.rotation.y=Math.sin(time*(1.1+pose%3*.2)+pose)*.16;
  } else { model.pilot.rotation.y=0;model.pilot.rotation.x=0;model.pilot.position.y=0; }
}
