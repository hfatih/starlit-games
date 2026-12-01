import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { cars, type CarKind } from './cars';

type Point = [number, number, number];
const dark='#202431', rubber='#23252b', ivory='#fff0cf', chrome='#bdc7c5', recess='#272936';
const mix=(a:string,b:string,t:number)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
const vector=(p: Point)=>new T.Vector3(...p);

// Keep a car's opaque surfaces in one draw call. Vertex colours preserve panel work,
// trim and wheel markings without a material switch for each detail.
class Parts {
  private geometries:T.BufferGeometry[]=[];
  add(g:T.BufferGeometry,c:string,p:Point=[0,0,0],rot:Point=[0,0,0]) {
    const geo=g.index ? g.toNonIndexed() : g;
    if(geo!==g) g.dispose();
    const transform=new T.Matrix4().compose(vector(p),new T.Quaternion().setFromEuler(new T.Euler(...rot)),new T.Vector3(1,1,1));
    geo.applyMatrix4(transform);
    for(const key of Object.keys(geo.attributes)) if(key!=='position' && key!=='normal')geo.deleteAttribute(key);
    if(!geo.hasAttribute('normal'))geo.computeVertexNormals();
    const rgb=new T.Color(c), colors=new Float32Array(geo.getAttribute('position').count*3);
    for(let i=0;i<colors.length;i+=3){ colors[i]=rgb.r;colors[i+1]=rgb.g;colors[i+2]=rgb.b; }
    geo.setAttribute('color',new T.BufferAttribute(colors,3));this.geometries.push(geo);
  }
  box(p:Point,size:Point,c:string,rot:Point=[0,0,0]){this.add(new T.BoxGeometry(...size),c,p,rot);}
  quad(a:Point,b:Point,c:Point,d:Point,color:string){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...d,...b,...c,...d],3));
    this.add(g,color);
  }
  cylinder(p:Point,r:number,r2:number,h:number,rot:Point,c:string,n=18){
    this.add(new T.CylinderGeometry(r,r2,h,n),c,p,rot);
  }
  beam(a:Point,b:Point,r:number,c:string,n=6){
    const direction=vector(b).sub(vector(a));
    const geo=new T.CylinderGeometry(r,r,direction.length(),n);
    geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize()));
    this.add(geo,c,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]);
  }
  finish(){
    const result=mergeGeometries(this.geometries)!;
    this.geometries.forEach(g=>g.dispose());this.geometries=[];
    return result;
  }
}

type Profile = { length:number; width:number; axle:number; radius:number; roof:number; winBack:number; roofBack:number; roofFront:number; winFront:number; sill:number; tail:number; nose:number };
const profiles:Record<CarKind,Profile>={
  rally:{length:4.22,width:1.94,axle:1.26,radius:.36,roof:1.43,winBack:-1.44,roofBack:-.72,roofFront:.21,winFront:.91,sill:.86,tail:.81,nose:.76},
  hatch:{length:3.55,width:1.86,axle:1.17,radius:.355,roof:1.54,winBack:-1.58,roofBack:-1.32,roofFront:.21,winFront:.85,sill:.90,tail:.94,nose:.76},
  roadster:{length:3.78,width:1.76,axle:1.15,radius:.33,roof:1.10,winBack:-.92,roofBack:-.74,roofFront:.05,winFront:.46,sill:.70,tail:.66,nose:.62},
  pickup:{length:4.72,width:2.00,axle:1.43,radius:.443,roof:1.78,winBack:-.28,roofBack:-.20,roofFront:.56,winFront:.96,sill:1.11,tail:1.08,nose:1.07},
  muscle:{length:4.75,width:2.02,axle:1.44,radius:.374,roof:1.30,winBack:-1.75,roofBack:-.88,roofFront:.04,winFront:.73,sill:.86,tail:.83,nose:.80},
  buggy:{length:3.60,width:2.00,axle:1.22,radius:.420,roof:1.59,winBack:-.65,roofBack:-.46,roofFront:.14,winFront:.51,sill:.71,tail:.68,nose:.66},
  gt:{length:4.47,width:2.02,axle:1.32,radius:.365,roof:1.18,winBack:-1.0,roofBack:-.51,roofFront:.23,winFront:1.01,sill:.73,tail:.76,nose:.54},
};
const at=(a:Point,b:Point,t:number):Point=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const cardigits=['1110111','0010010','1011101','1011011','0111010','1101011','1101111','1010010','1111111','1111011'];
function numerals(parts:Parts,digits:string,p:Point,scale:number,face:'tail'|'left'|'right',color:string) {
  const bars=[[0,2,1.5,.36],[-.85,1,.35,1.65],[.85,1,.35,1.65],[0,0,1.5,.36],[-.85,-1,.35,1.65],[.85,-1,.35,1.65],[0,-2,1.5,.36]];
  [...digits].forEach((digit,idx)=>{
    [...cardigits[Number(digit)]].forEach((bit,k)=>{
      if(bit!=='1')return;
      const [x,y,w,h]=bars[k],u=(x+2.9*(idx-(digits.length-1)/2))*scale;
      if(face==='tail')parts.box([p[0]-u,p[1]+y*scale,p[2]],[w*scale,h*scale,.006],color);
      else parts.box([p[0],p[1]+y*scale,p[2]+(face==='right'?-u:u)],[.006,h*scale,w*scale],color);
    });
  });
}

function coachwork(parts:Parts,kind:CarKind,paint:string,no:number) {
  const p=profiles[kind], L=p.length/2,W=p.width/2;
  const number=String(no).padStart(2,'0').slice(-2);
  if (kind==='buggy') { buggyFrame(parts,paint,number); return; }
  const skirt=kind==='pickup'?.50:kind==='gt'?.21:.29, well=p.radius+.046;
  const sideAt=(z:number)=>W*(1-.09*Math.pow(Math.abs(z/L),3));
  const topAt=(z:number)=>z<0 ? T.MathUtils.lerp(p.sill,p.tail,Math.pow(-z/L,2)) : T.MathUtils.lerp(p.sill,p.nose,Math.pow(z/L,1.65));
  const wheelAt=(z:number)=>Math.min(Math.abs(z-p.axle),Math.abs(z+p.axle));
  const lowAt=(z:number)=>{
    const dz=wheelAt(z);
    return dz<well ? p.radius+Math.sqrt(Math.max(0,well*well-dz*dz)) : skirt;
  };
  // Folding the flank around each tyre leaves an open wheel arch, even side-on.
  const span=new Set<number>([-L,-L+.09,-L+.25,-.63,0,.63,L-.25,L-.09,L]);
  // Restrict the deck to the boot lip and bonnet around an open cockpit or cargo box.
  const opening=kind==='roadster'?{rear:-.88,front:.45,halfWidth:.63}:
    kind==='pickup'?{rear:-L+.11,front:p.winBack-.06,halfWidth:.79}:null;
  if(opening){span.add(opening.rear);span.add(opening.front);}
  for(const center of [-p.axle,p.axle]){
    span.add(center-well-.012);span.add(center+well+.012);
    for(let i=0;i<=12;i++)span.add(center+well*Math.cos(i*Math.PI/12));
  }
  const rings=[...span].sort((a,b)=>a-b);
  function edge(z:number,sign:number) {
    const w=sideAt(z),top=topAt(z),low=lowAt(z), fender=Math.max(top-.105,low+.068);
    return [[sign*w*.80,top,z],[sign*w*.925,top+.021,z],[sign*w,fender,z],[sign*w*.985,low,z],[sign*(w-.185),low+.015,z]] as Point[];
  }
  for(let i=0;i+1<rings.length;i++) {
    const z=rings[i],z2=rings[i+1];
    const l=edge(z,-1),r=edge(z,1),l2=edge(z2,-1),r2=edge(z2,1);
    const inOpening=opening && z>=opening.rear && z2<=opening.front;
    if(inOpening){
      for(const sign of [-1,1]){
        const a=sign>0?r:l, b=sign>0?r2:l2;
        const w=sign*opening.halfWidth;
        parts.quad(a[0],b[0],[w,topAt(z2),z2],[w,topAt(z),z],paint);
        parts.quad([w,topAt(z),z],[w,topAt(z2),z2],[w,skirt+.14,z2],[w,skirt+.14,z],kind==='pickup'?mix(paint,dark,.55):'#493a32');
      }
    }else parts.quad(l[0],l2[0],r2[0],r[0],paint);
    for(const side of [-1,1]){
      const a=side===1?r:l,b=side===1?r2:l2;
      for(let j=0;j<4;j++) {
        const c=j===3?dark:j===1?mix(paint,ivory,.07):paint;
        if(side===1)parts.quad(a[j],b[j],b[j+1],a[j+1],c);
        else parts.quad(a[j+1],b[j+1],b[j],a[j],c);
      }
    }
    // The ivory ribbon follows the metal over both the boot and the bonnet.
    if((z2<=p.winBack || z>=p.winFront) && (kind==='rally'||kind==='gt'||kind==='muscle')){
      const stripes=kind==='gt'?[[-.23,-.085],[.085,.23]]:[[-.20,.045],[.07,.095]];
      for(const [x1,x2] of stripes)
        parts.quad([x1,topAt(z)+.005,z],[x1,topAt(z2)+.005,z2],[x2,topAt(z2)+.005,z2],[x2,topAt(z)+.005,z],ivory);
    }
  }
  for(const sign of [-1,1]){
    const z=L*sign,w=sideAt(z),top=topAt(z);
    parts.quad([-w*.985,skirt,z],[w*.985,skirt,z],[w,top-.09,z],[-w,top-.09,z],paint);
    parts.quad([-w,top-.09,z],[w,top-.09,z],[w*.8,top,z],[-w*.8,top,z],paint);
    for(const a of [-p.axle,p.axle]){
      for(let j=0;j<12;j++){
        const ring=(k:number):Point=>{
          const t=k*Math.PI/12,z=a+well*Math.cos(t);
          return [sign*(sideAt(z)+.006),p.radius+well*Math.sin(t),z];
        };
        parts.beam(ring(j),ring(j+1),.023,kind==='gt'?paint:dark,4);
      }
    }
  }
  parts.box([0,skirt+.10,0],[p.width-.41,.18,p.length-.11],dark);
  if(kind==='roadster'){roadsterTrim(parts,p,paint,number);return;}
  if(kind==='pickup'){pickupTrim(parts,p,paint,number);return;}
  if(kind==='muscle'){muscleTrim(parts,p,paint,number);return;}
  const cm=kind==='rally'?.80:kind==='gt'?.88:.86;
  const cw=W*(kind==='gt'?.92:.88),rw=cw*cm,deck=p.sill+.024,rt=p.roof-.038;
  const rearB=(s:number):Point=>[s*cw,deck,p.winBack],rearT=(s:number):Point=>[s*rw,rt,p.roofBack];
  const frontB=(s:number):Point=>[s*cw,deck,p.winFront],frontT=(s:number):Point=>[s*rw,rt,p.roofFront];
  const window=(a:Point,b:Point,c:Point,d:Point,side:boolean)=>{
    // A graded sky tint gives windows a reflection even in the unlit paddock.
    const bottom=side?'#253b49':'#304b59',top=side?'#405b6c':'#6b91a3';
    const line=.72, loL=at(a,d,line),loR=at(b,c,line);
    parts.quad(a,b,loR,loL,bottom);parts.quad(loL,loR,c,d,top);
    parts.beam(a,b,.024,kind==='rally'?chrome:dark);
    parts.beam(d,c,.031,paint);parts.beam(a,d,.043,paint);parts.beam(b,c,.043,paint);
  };
  window(frontB(1),frontB(-1),frontT(-1),frontT(1),false);
  window(rearB(-1),rearB(1),rearT(1),rearT(-1),false);
  for(let j=1;j<=4;j++){
    const y=j*.16,a=at(rearB(-1),rearT(-1),y),b=at(rearB(1),rearT(1),y);
    a[2]-=.007;b[2]-=.007;parts.beam(a,b,.005,'#70858a',4);
  }
  for(const s of [-1,1]){
    window(rearB(s),frontB(s),frontT(s),rearT(s),true);
    parts.beam(at(rearB(s),frontB(s),.43),at(rearT(s),frontT(s),.41),kind==='hatch'?.057:.037,kind==='rally'?chrome:dark,5);
    const atSide=sideAt(0);
    parts.box([s*(atSide-.014),.45,0],[.052,.075,p.axle*1.37],kind==='gt'?dark:ivory);
    parts.box([s*atSide,.755,-.23],[.032,.033,.16],chrome);
    const mirror=frontB(s);
    parts.beam([mirror[0],p.sill+.055,mirror[2]-.17],[s*(W+.065),p.sill+.142,mirror[2]-.21],.025,dark);
    parts.box([s*(W+.09),p.sill+.156,mirror[2]-.215],[.14,.10,.19],kind==='rally'?chrome:paint);
    parts.box([s*(W+.089),p.sill+.157,mirror[2]-.314],[.113,.073,.01],'#657f8a');
    const badgeX=s*(atSide+.02),badgeY=kind==='gt'?.54:.605;
    parts.cylinder([badgeX,badgeY,0],.192,.192,.013,[0,0,Math.PI/2],ivory,20);
    numerals(parts,number,[badgeX+s*.014,badgeY,0],.040,s>0?'right':'left','#26313b');
  }
  const roofColor=kind==='hatch'?'#f5edcf':paint;
  parts.box([0,p.roof-.026,(p.roofBack+p.roofFront)/2],[rw*2,.069,p.roofFront-p.roofBack+.032],roofColor);
  if(kind!=='hatch') {
    const z=(p.roofBack+p.roofFront)/2,d=p.roofFront-p.roofBack+.025;
    for(const x of kind==='gt'?[-.16,.16]:[-.077,.084])parts.box([x,p.roof+.012,z],[kind==='gt'?.14:x<0?.25:.028,.008,d],ivory);
  }
  // Split bumpers, lamps and rear panels give each silhouette its own face.
  const rear=-L-.018,nose=L+.018;
  const light=(x:number,y:number,z:number,r:number,color:string)=>{
    parts.cylinder([x,y,z],r+.031,r+.031,.06,[Math.PI/2,0,0],dark,16);
    parts.cylinder([x,y,z+Math.sign(z)*.040],r,r,.032,[Math.PI/2,0,0],color,16);
  };
  parts.box([0,skirt+.043,rear],[p.width*.91,.10,.12],kind==='rally'?chrome:dark);
  parts.box([0,skirt+.043,nose],[p.width*.91,.10,.12],kind==='rally'?chrome:dark);
  parts.box([0,p.nose-.18,nose],[p.width*.70,.17,.04],recess);
  for(let j=0;j<3;j++)parts.box([0,p.nose-.235+j*.047,nose+.026],[p.width*.62,.012,.016],chrome);
  parts.box([0,p.tail-.23,rear],[.61,.187,.045],ivory);
  parts.box([.269,p.tail-.231,rear-.025],[.054,.164,.01],'#38618a');
  numerals(parts, '06'+number,[0,p.tail-.23,rear-.03],.024,'tail',dark);
  for(const s of [-1,1]){
    if(kind==='rally'){
      light(s*.7,p.nose-.11,nose,.128,'#fff3cf');
      light(s*.32,p.nose-.19,nose+.083,.103,'#ffd979');
      parts.box([s*.645,p.tail-.12,rear],[.42,.14,.052],dark);
      parts.box([s*.68,p.tail-.12,rear-.03],[.23,.095,.039],'#df3026');
      parts.box([s*.519,p.tail-.12,rear-.031],[.08,.095,.04],'#ffac39');
      parts.box([s*.6,skirt+.055,rear-.07],[.09,.16,.082],dark);
      parts.box([s*.84,.225,-p.axle-.32],[.24,.25,.052],'#30323a');
    }else if(kind==='hatch'){
      parts.box([s*.63,p.nose-.13,nose+.024],[.32,.176,.058],ivory);
      parts.box([s*.76,p.tail-.16,rear-.024],[.174,.30,.055],dark);
      parts.box([s*.76,p.tail-.10,rear-.061],[.14,.14,.045],'#f04337');
      parts.box([s*.76,p.tail-.235,rear-.061],[.14,.083,.045],'#ff9c3b');
      parts.box([s*.83,.286,0],[.12,.13,1.62],dark);
    }else{
      parts.box([s*.64,p.nose-.095,nose+.024],[.38,.06,.057],'#f0fcf5',[0,0,-s*.10]);
      for(const x of [.55,.79])light(s*x,p.tail-.14,rear,.071,'#ff493c');
      parts.box([s*.72,p.tail+.12,-L+.235],[.064,.27,.13],dark);
      for(let j=0;j<3;j++)parts.box([s*.67,p.tail+.024,-1.64+j*.075],[.31,.02,.027],recess);
    }
  }
  if(kind==='gt')parts.box([0,p.tail+.256,-L+.19],[1.89,.076,.255],dark,[-.11,0,0]);
  if(kind==='hatch')parts.box([0,p.roof-.01,p.roofBack-.105],[1.49,.078,.26],paint,[.11,0,0]);
  if(kind==='rally'){
    parts.box([0,p.tail+.043,-L+.105],[1.43,.096,.14],paint,[-.12,0,0]);
    for(const s of [-1,1])parts.box([s*.29,p.sill+.008,1.03],[.32,.022,.07],dark);
  }
  for(const x of kind==='gt'?[-.48,.48]:[-.57]){
    parts.cylinder([x,.25,rear-.06],.075,.078,.19,[Math.PI/2,0,0],chrome,12);
    parts.cylinder([x,.25,rear-.162],.052,.052,.01,[Math.PI/2,0,0],dark,12);
  }
}

function headlamp(parts:Parts,p:Point,r:number,lens:string) {
  const direction=Math.sign(p[2]);
  parts.cylinder(p,r+.022,r+.023,.078,[Math.PI/2,0,0],'#4c5052',14);
  parts.cylinder([p[0],p[1],p[2]+direction*.043],r,r,.016,[Math.PI/2,0,0],lens,14);
}
function doorRoundel(parts:Parts,x:number,y:number,z:number,number:string,r=.17) {
  for (const side of [-1,1]){
    parts.cylinder([side*x,y,z],r,r,.012,[0,0,Math.PI/2],ivory,18);
    numerals(parts,number,[side*(x+.009),y,z],r*.20,side>0?'right':'left',dark);
  }
}
function windowGlass(parts:Parts,a:Point,b:Point,c:Point,d:Point,frame:string) {
  const l=at(a,d,.67),r=at(b,c,.67);
  parts.quad(a,b,r,l,'#2c4956');parts.quad(l,r,c,d,'#7798a1');
  parts.beam(a,b,.020,frame);parts.beam(b,c,.028,frame);
  parts.beam(c,d,.026,frame);parts.beam(d,a,.028,frame);
}
function seats(parts:Parts,seatY:number,z:number,spacing:number,driverColor:string) {
  // Seat cushions, backs and a helmet make an open cockpit readable from chase view.
  for(const side of [-1,1]){
    const x=side*spacing;
    parts.box([x,seatY,z],[.45,.12,.43],'#4b403a');
    parts.box([x,seatY+.17,z-.20],[.43,.42,.105],'#805a48',[-.14,0,0]);
    parts.box([x,seatY+.395,z-.228],[.26,.12,.10],'#57423a');
  }
  const x=spacing;
  parts.box([x,seatY+.23,z],[.33,.32,.22],driverColor,[-.12,0,0]);
  for(const off of [-.092,.092]){
    parts.box([x+off,seatY+.24,z+.119],[.046,.27,.018],'#353c40',[-.12,0,0]);
    parts.beam([x+off*1.55,seatY+.30,z+.02],[x+off*1.65,seatY+.21,z+.27],.047,driverColor);
    parts.beam([x+off*1.65,seatY+.21,z+.27],[x+off*1.2,seatY+.27,z+.35],.045,'#473b36');
  }
  parts.add(new T.SphereGeometry(.17,12,8),ivory,[x,seatY+.54,z]);
  parts.box([x,seatY+.55,z+.116],[.266,.066,.083],'#314654',[-.12,0,0]);
  parts.add(new T.TorusGeometry(.137,.019,5,14),dark,[x,seatY+.27,z+.36],[-.42,0,0]);
  parts.beam([x,seatY+.27,z+.36],[x,seatY+.17,z+.48],.028,dark);
}
function roadsterTrim(parts:Parts,p:Profile,paint:string,number:string) {
  const end=p.length/2,w=p.width/2;
  parts.box([0,.43,-.18],[1.24,.09,1.30],'#725244');
  parts.box([0,.57,-.863],[1.20,.23,.045],'#4c3932');
  parts.box([0,.63,.432],[1.27,.18,.10],'#845b44');
  seats(parts,.47,-.31,.295,'#566b70');
  windowGlass(parts,[-.665,.727,.455],[.665,.727,.455],[.59,1.125,.285],[-.59,1.125,.285],chrome);
  // The windscreen is narrow, leaving the two seats and low rear deck exposed.
  for(const s of [-1,1]){
    parts.beam([s*.53,.72,.46],[s*.28,.736,.39],.013,dark);
    parts.beam([s*.66,.74,.34],[s*.785,.81,.32],.018,chrome);
    parts.cylinder([s*.80,.824,.32],.066,.053,.08,[0,0,Math.PI/2],chrome);
    parts.beam([s*.40,.73,-.68],[s*.40,.96,-.70],.025,chrome);
    parts.beam([s*.40,.96,-.70],[s*.18,.96,-.70],.025,chrome);
    parts.beam([s*.18,.96,-.70],[s*.18,.73,-.68],.025,chrome);
    parts.beam([s*.819,.635,.34],[s*.843,.637,-.55],.012,chrome);
    parts.beam([s*.84,.536,-.53],[s*.84,.536,-.43],.019,chrome);
    parts.box([s*.47,.317,-end-.085],[.34,.078,.11],chrome);
    parts.box([s*.52,.30,end+.065],[.34,.065,.116],chrome);
    headlamp(parts,[s*.679,.535,end+.027],.113,'#fff5d5');
    headlamp(parts,[s*.64,.537,-end-.017],.074,'#d83a2e');
    headlamp(parts,[s*.64,.402,-end-.020],.043,'#ffb14c');
    parts.beam([s*.44,.681,-1.05],[s*.44,.661,-1.59],.019,chrome);
  }
  // Open luggage rack with leather retaining straps on the boot.
  for(let cross=0;cross<4;cross++){
    const z=-1.08-cross*.153;
    parts.beam([-.46,.69,z],[.46,.69,z],.018,chrome);
  }
  for(const x of [-.24,.24])parts.box([x,.708,-1.307],[.044,.032,.55],'#915b35');
  parts.box([0,.43,end+.02],[.88,.16,.043],dark);
  for(const x of [-.32,-.16,0,.16,.32])parts.box([x,.43,end+.046],[.021,.12,.014],chrome);
  parts.box([0,.45,-end-.025],[.42,.13,.02],ivory);numerals(parts,'06'+number,[0,.451,-end-.04],.018,'tail',dark);
  for(const x of [-.122,.122])parts.box([x,.688,.80],[.13,.015,.056],chrome);
  doorRoundel(parts,w+.009,.49,-.09,number,.14);
}
function pickupTrim(parts:Parts,p:Profile,paint:string,number:string) {
  const end=p.length/2, w=p.width/2, bedBack=-end+.115, bedFront=p.winBack-.055;
  const bedY=.694, bedZ=(bedFront+bedBack)/2, bedLen=bedFront-bedBack;
  parts.box([0,bedY,bedZ],[1.58,.07,bedLen],'#7e6748');
  for(let i=-3;i<=3;i++)parts.box([i*.20,bedY+.037,bedZ],[.016,.007,bedLen-.02],'#49473a');
  // The back of the cabin is a vertical steel bulkhead, framing a sliding window.
  parts.box([0,1.00,p.winBack-.015],[1.63,.62,.054],paint);
  parts.box([0,.88,bedBack],[1.55,.34,.052],mix(paint,dark,.38));
  for(const side of [-1,1]){
    parts.box([side*.702,bedY+.10,-p.axle],[.16,.25,.75],mix(paint,dark,.42));
    parts.box([side*.82,1.105,bedZ],[.07,.054,bedLen],chrome);
    for(const z of [bedFront-.12,bedBack+.12]){
      parts.beam([side*.80,1.12,z],[side*.80,1.17,z],.018,dark);
      parts.beam([side*.80,1.17,z-.04],[side*.80,1.17,z+.04],.018,dark);
    }
  }
  const back=(s:number):Point=>[s*.80,1.25,p.winBack-.042],backTop=(s:number):Point=>[s*.754,1.69,p.roofBack];
  const front=(s:number):Point=>[s*.83,1.14,p.winFront],frontTop=(s:number):Point=>[s*.752,1.69,p.roofFront];
  windowGlass(parts,front(1),front(-1),frontTop(-1),frontTop(1),paint);
  windowGlass(parts,back(-1),back(1),backTop(1),backTop(-1),paint);
  parts.beam([0,1.245,p.winBack-.055],[0,1.69,p.roofBack-.012],.018,'#424a4f');
  for(const s of [-1,1]){
    windowGlass(parts,[s*.82,1.145,p.winBack],front(s),frontTop(s),backTop(s),paint);
    parts.box([s*.845,1.068,.08],[.045,.04,.17],chrome);
    parts.beam([s*.82,1.22,.69],[s*1.04,1.33,.69],.026,dark);
    parts.box([s*1.04,1.36,.71],[.14,.17,.1],dark);
    parts.box([s*.94,.47,.07],[.23,.077,1.55],chrome);
    parts.box([s*.89,.285,-1.78],[.25,.30,.065],rubber);
    parts.box([s*.72,.89,-end-.04],[.22,.31,.06],dark);
    parts.box([s*.72,.925,-end-.076],[.17,.14,.018],'#dd4336');
    parts.box([s*.72,.817,-end-.076],[.17,.058,.018],'#e9a044');
    parts.box([s*.70,.89,end+.041],[.295,.225,.07],ivory);
    parts.box([s*.76,.735,end+.044],[.18,.073,.06],'#e9a044');
  }
  parts.box([0,1.737,(p.roofBack+p.roofFront)/2],[1.67,.092,p.roofFront-p.roofBack+.15],mix(paint,ivory,.57));
  parts.box([0,.875,end+.027],[.95,.224,.07],dark);
  for(let i=0;i<4;i++)parts.box([0,.796+i*.050,end+.074],[.87,.016,.02],chrome);
  for(const z of [-end,end])parts.box([0,.545,z+Math.sign(z)*.08],[1.83,.13,.14],chrome);
  parts.box([0,.984,-end-.036],[.27,.045,.032],dark);
  parts.box([0,.747,-end-.022],[.48,.135,.048],ivory);numerals(parts,'06'+number,[0,.745,-end-.051],.019,'tail',dark);
  doorRoundel(parts,w+.012,.865,.24,number,.16);
}
function muscleTrim(parts:Parts,p:Profile,paint:string,number:string) {
  const end=p.length/2, rim='#a9acac', vinyl='#27272c';
  const rearLo=(s:number):Point=>[s*.83,.882,-1.77],rearHi=(s:number):Point=>[s*.67,1.292,-.89];
  const frontLo=(s:number):Point=>[s*.872,.873,.71],frontHi=(s:number):Point=>[s*.70,1.288,.10];
  windowGlass(parts,frontLo(1),frontLo(-1),frontHi(-1),frontHi(1),rim);
  windowGlass(parts,rearLo(-1),rearLo(1),rearHi(1),rearHi(-1),vinyl);
  parts.box([0,1.302,-.388],[1.415,.058,1.035],vinyl);
  for(const side of [-1,1]){
    parts.quad(rearLo(side),rearHi(side),[side*.68,1.30,-.63],[side*.86,.872,-.993],paint);
    windowGlass(parts,[side*.864,.873,-.993],frontLo(side),frontHi(side),[side*.68,1.30,-.63],rim);
    parts.beam([side*.855,.88,-.73],[side*.679,1.286,-.57],.023,vinyl);
    parts.box([side*.96,.756,-.24],[.035,.04,.16],chrome);
    parts.box([side*.976,.704,-.48],[.04,.07,1.09],vinyl,[.04,0,0]);
    parts.beam([side*.82,.88,.51],[side*.949,.944,.48],.023,chrome);
    parts.box([side*.99,.96,.48],[.13,.090,.167],paint);
    for(const d of [.53,.793])headlamp(parts,[side*d,.665,end+.01],.104,'#f7e6b5');
    for(let j=0;j<3;j++)parts.box([side*(.53+j*.11),.668,-end-.061],[.072,.17,.045],'#dd392d',[0,0,side*.12]);
    parts.box([side*.61,.38,-end-.06],[.48,.074,.12],chrome);
    parts.box([side*.57,.34,end+.064],[.54,.075,.12],chrome);
    parts.cylinder([side*.67,.229,-end-.08],.082,.08,.19,[Math.PI/2,0,0],chrome);
    parts.cylinder([side*.67,.229,-end-.182],.059,.058,.012,[Math.PI/2,0,0],dark);
  }
  // Black rear-window louvers and raised shaker intake distinguish it from the GT.
  for(let j=1;j<7;j++){
    const t=j/7,l=at(rearLo(-1),rearHi(-1),t),r=at(rearLo(1),rearHi(1),t);
    parts.box([0,l[1]+.009,l[2]-.017],[r[0]-l[0],.026,.112],vinyl,[.12,0,0]);
  }
  parts.box([0,.917,1.315],[.45,.124,.61],vinyl,[-.04,0,0]);
  parts.box([0,.93,1.628],[.37,.063,.024],recess);
  parts.box([0,.655,end+.013],[.81,.176,.068],vinyl);
  for(let j=0;j<4;j++)parts.box([0,.595+j*.042,end+.052],[.75,.008,.021],rim);
  parts.box([0,.69,-end-.029],[1.70,.23,.042],vinyl);
  parts.box([0,.61,-end-.063],[.44,.135,.032],ivory);numerals(parts,'06'+number,[0,.606,-end-.082],.017,'tail',dark);
}
function buggyFrame(parts:Parts,paint:string,number:string) {
  const frame='#414a4c',strut='#62686c',seat='#514a43';
  parts.box([0,.47,-.02],[1.07,.15,2.73],strut);
  parts.box([0,.56,-.055],[1.07,.07,1.24],'#6c5c48');
  seats(parts,.55,-.19,.268,'#a25c3b');
  // A visible boxer engine, intake and silencer sit behind the open cage.
  parts.box([0,.81,-1.12],[.54,.37,.61],'#636567');
  for(const side of [-1,1]){
    parts.box([side*.40,.835,-1.13],[.31,.26,.52],dark);
    for(let j=0;j<5;j++)parts.box([side*.41,.852,-1.31+j*.088],[.34,.267,.024],'#98a2a0');
    parts.beam([side*.37,.824,-1.355],[side*.26,.71,-1.59],.052,'#846c51');
    parts.beam([side*.26,.71,-1.59],[side*.23,.86,-1.63],.054,'#846c51');
    const lowBack:Point=[side*.59,.54,-1.64], lowFront:Point=[side*.57,.55,1.54];
    const hoop:Point=[side*.55,1.56,-.48], header:Point=[side*.48,1.51,.17], dash:Point=[side*.60,.92,.50];
    parts.beam(lowBack,lowFront,.058,frame);
    parts.beam(lowBack,hoop,.049,frame);
    parts.beam([side*.62,.58,-.58],hoop,.054,frame);
    parts.beam(hoop,header,.047,frame);parts.beam(header,dash,.047,frame);parts.beam(dash,lowFront,.039,frame);
    parts.beam([side*.62,.60,-.53],[side*.66,.85,.41],.044,paint);
    parts.beam([side*.66,.85,.41],dash,.044,paint);
    parts.quad([side*.63,.56,-.54],[side*.58,.556,.62],[side*.66,.840,.41],[side*.63,.682,-.44],paint);
    for(const z of [-1.22,1.22]){
      for(const off of [-.21,.21])parts.beam([side*.38,.52,z+off],[side*.88,.427,z],.036,strut);
      parts.beam([side*.5,.782,z-.12],[side*.88,.45,z],.051,'#31424c');
      const lower:Point=[side*.76,.55,z-.037], upper:Point=[side*.55,.737,z-.10];
      parts.beam(lower,upper,.071,'#c86239',8);
      for(let band=0;band<4;band++)parts.beam(at(lower,upper,band/4),at(lower,upper,band/4+.075),.074,seat,8);
    }
    headlamp(parts,[side*.47,.899,1.24],.123,'#ffe9b4');
    parts.beam([side*.48,.74,1.12],[side*.47,.89,1.24],.025,frame);
    headlamp(parts,[side*.49,.756,-1.655],.064,'#f04b3b');
    parts.beam([side*.58,.56,1.54],[side*.53,.672,1.69],.043,frame);
    parts.beam([side*.59,.54,-1.64],[side*.53,.69,-1.68],.043,frame);
  }
  parts.beam([-.55,1.56,-.48],[.55,1.56,-.48],.06,frame);
  parts.beam([-.48,1.51,.17],[.48,1.51,.17],.047,frame);
  parts.beam([-.55,1.56,-.48],[.48,1.51,.17],.034,frame);
  parts.beam([-.405,.815,-.82],[.48,1.46,-.49],.033,frame);
  parts.beam([.405,.815,-.82],[-.48,1.46,-.49],.033,frame);
  parts.beam([-.53,.672,1.69],[.53,.672,1.69],.044,frame);
  parts.beam([-.53,.69,-1.68],[.53,.69,-1.68],.046,frame);
  parts.beam([-.37,.90,-1.60],[.37,.90,-1.60],.077,chrome,12);
  parts.cylinder([0,1.07,-1.14],.12,.11,.17,[0,0,0],dark,12);
  parts.cylinder([0,1.164,-1.14],.14,.14,.033,[0,0,0],chrome,12);
  parts.quad([-.50,.89,.53],[.50,.89,.53],[.36,.726,1.44],[-.36,.726,1.44],paint);
  parts.quad([-.36,.726,1.44],[.36,.726,1.44],[.29,.59,1.49],[-.29,.59,1.49],paint);
  parts.quad([-.115,.897,.54],[.115,.897,.54],[.08,.730,1.43],[-.08,.730,1.43],ivory);
  parts.box([0,.831,.467],[1.06,.126,.088],frame);
  parts.box([0,.722,-1.704],[.36,.14,.032],ivory);numerals(parts,number,[0,.721,-1.723],.022,'tail',dark);
}

function rim(kind:CarKind,r:number) {
  const builder=new Parts(), axis:Point=[0,0,-Math.PI/2];
  builder.cylinder([0,0,0],r*.93,r*.93,.278,axis,rubber,22);
  builder.cylinder([0,0,0],r,r,.195,axis,'#29292c',24);
  builder.cylinder([.114,0,0],r*.91,r,.046,axis,rubber,24);
  builder.cylinder([.142,0,0],r*.685,r*.72,.018,axis,chrome,22);
  builder.cylinder([.154,0,0],r*.565,r*.565,.01,axis,recess,20);
  const offroad=kind==='pickup'||kind==='buggy';
  if(offroad){
    // The tread blocks share the tyre mesh and rotate with the spokes.
    for(let i=0;i<22;i++){
      const a=i*Math.PI/11;
      for(const side of [-1,1]){
        builder.box([side*.072,Math.cos(a)*(r-.018),Math.sin(a)*(r-.018)],[.12,.032,.075],rubber,[a,side*.25,0]);
      }
    }
  }
  const n=kind==='rally'?8:kind==='gt'||kind==='muscle'||kind==='buggy'?5:6;
  for(let i=0;i<n;i++){
    const a=i*Math.PI*2/n;
    builder.box([.164,Math.cos(a)*r*.34,Math.sin(a)*r*.34],[.024,r*.58,r*(kind==='gt'?.13:.16)],kind==='buggy'?'#b5996f':kind==='muscle'||kind==='gt'?'#b7b3a7':kind==='pickup'?'#73756d':ivory,[a,0,0]);
  }
  builder.cylinder([.179,0,0],r*.18,r*.18,.028,axis,kind==='gt'?'#ed7e39':chrome,10);
  return builder.finish();
}

function footprint() {
  const size=32,bytes=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=(x+.5)/size*2-1,v=(y+.5)/size*2-1;
    const d=Math.pow(Math.abs(u),3.6)+Math.pow(Math.abs(v),4);
    bytes[(y*size+x)*4+3]=Math.round(175*(1-T.MathUtils.smoothstep(d,.31,1)));
  }
  const tex=new T.DataTexture(bytes,size,size);tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;tex.needsUpdate=true;
  return tex;
}

export function createVehicle(ghost=false,kind:CarKind='rally',color?:string,number=7) {
  const spec=profiles[kind], group=new T.Group(),body=new T.Group(), base=new T.Group();
  group.rotation.order='YXZ';group.name=kind;base.position.y=-.8;
  group.add(base);base.add(body);
  const sections=new Parts();coachwork(sections,kind,color??cars.find(c=>c.id===kind)!.color,number);
  const surface=ghost ? new T.MeshBasicMaterial({color:'#b6edf8',transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide}) :
    new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.085,side:T.DoubleSide});
  const shell=new T.Mesh(sections.finish(),surface);shell.castShadow=!ghost;body.add(shell);
  if(ghost)body.add(new T.LineSegments(new T.EdgesGeometry(shell.geometry,34),new T.LineBasicMaterial({color:'#e6f7ff',transparent:true,opacity:.34,depthWrite:false})));
  const wheels=new T.InstancedMesh(rim(kind,spec.radius),surface,4);wheels.castShadow=!ghost;
  wheels.instanceMatrix.setUsage(T.DynamicDrawUsage);base.add(wheels);
  // One soft footprint keeps contact readable with real-time shadows turned off.
  if(!ghost) {
    const shade=new T.Mesh(new T.PlaneGeometry(spec.width*1.22,spec.length*1.12),new T.MeshBasicMaterial({map:footprint(),transparent:true,opacity:.80,depthWrite:false}));
    shade.rotation.x=-Math.PI/2;shade.position.y=.046;shade.renderOrder=1;base.add(shade);
  }

  const axle=new T.Object3D();
  let previousTime=0,spin=0;
  function update(time:number,speed:number,drift:boolean,turbo:boolean,roll=0,steer=0) {
    const dt=T.MathUtils.clamp(time-previousTime,0,.16);previousTime=time;
    spin=(spin+speed*dt/spec.radius)%(Math.PI*2);
    const banking=T.MathUtils.clamp(roll*.27,-.055,.055);
    body.rotation.z=banking;body.rotation.x=turbo?-.009:0;
    body.position.y=Math.min(Math.abs(speed)/40,1)*.008*Math.sin(time*22);
    let i=0;
    for(const front of [-1,1]) for(const side of [-1,1]){
      axle.position.set(side*(spec.width*.5-.089),spec.radius,front*spec.axle);
      const turn=front===1?-T.MathUtils.clamp(steer||roll*4,-1,1)*(drift?.34:.25):0;
      axle.rotation.set(spin*(side===1?1:-1),turn+(side===1?0:Math.PI),0,'YXZ');
      axle.updateMatrix();wheels.setMatrixAt(i++,axle.matrix);
    }
    wheels.instanceMatrix.needsUpdate=true;
  }
  update(0,0,false,false);wheels.computeBoundingSphere();
  return {group,update};
}
