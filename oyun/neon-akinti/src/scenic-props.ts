import { Scenery, v, TAU, type Vec } from './scenic-kit';

export function pine(b:Scenery,p:Vec,h:number,turn:number,snow=false) {
  b.pole.add(p.clone().add(v(0,h*.25,0)),v(h*.081,h*.52,h*.081),'#72573d',turn);
  const greens=snow?['#244f51','#346865','#477c76']:['#234d3b','#39684b','#588459'];
  for(let j=0;j<3;j++){
    const width=h*(.47-j*.085), height=h*(.53-j*.065);
    const base=p.clone().add(v(j*.04,h*(.37+j*.195),0));
    b.cone.add(base,v(width,height,width),greens[j],turn+j*.53);
    if(snow) b.cone.add(base.clone().add(v(0,.085*height,0)),v(width*.87,height*.91,width*.87),'#def1ed',turn+j*.53);
  }
}
export function palm(b:Scenery,p:Vec,h:number,a:number) {
  const bend=v(Math.cos(a)*h*.09,0,Math.sin(a)*h*.09);
  const mid=p.clone().add(v(0,h*.48,0)).addScaledVector(bend,.23), crown=p.clone().add(v(0,h,0)).add(bend);
  b.beam(p,mid,h*.052,h*.052,'#8f674a',true);b.beam(mid,crown,h*.044,h*.044,'#a87e50',true);
  for(let j=0;j<8;j++){
    const rad=a+j*TAU/8, len=h*(.36+.065*(j%3));
    b.leaf.add(crown,v(len*.39,len*.86,len),['#397950','#2f7547','#5b9056'][j%3],rad);
  }
  b.oval.add(crown,v(h*.11,h*.115,h*.12),'#88774a');
}
export function broadleaf(b:Scenery,p:Vec,h:number,a:number) {
  b.pole.add(p.clone().add(v(0,h*.28,0)),v(h*.087,h*.56,h*.087),'#6f6043',a);
  b.rock.add(p.clone().add(v(0,h*.69,0)),v(h*.71,h*.60,h*.75),'#7c9551',a);
  b.rock.add(p.clone().add(v(h*.13,h*.64,-h*.11)),v(h*.57,h*.52,h*.62),'#66844c',a+.7);
}
export function cypress(b:Scenery,p:Vec,h:number,a:number) {
  b.pole.add(p.clone().add(v(0,h*.30,0)),v(.35,h*.60,.35),'#705c47');
  b.oval.add(p.clone().add(v(0,h*.55,0)),v(h*.21,h*.93,h*.21),'#436b47',a);
}
function localPoint(p:Vec,turn:number,x:number,y:number,z:number) {
  return v(p.x+Math.cos(turn)*x+Math.sin(turn)*z,p.y+y,p.z-Math.sin(turn)*x+Math.cos(turn)*z);
}
export function cottage(b:Scenery,p:Vec,turn:number,w:number,h:number,d:number,walls:string,roofColor:string,trim:string) {
  const at=(x:number,y:number,z:number)=>localPoint(p,turn,x,y,z);
  b.box.add(at(0,h*.5,0),v(w,h,d),walls,turn);
  b.box.add(at(0,h*.075,0),v(w*1.021,h*.15,d*1.022),'#aa987f',turn);
  b.roof.add(at(0,h,0),v(w*1.16,w*.66,d*1.12),roofColor,turn);
  b.box.add(at(w*.25,h+w*.15,d*.24),v(w*.085,w*.32,w*.085),'#c8a684',turn);
  b.box.add(at(0,h*.22,-d*.506),v(w*.16,h*.44,.14),trim,turn);
  for(const side of [-1,1]){
    const x=side*w*.31;
    b.box.add(at(x,h*.61,-d*.513),v(w*.18,h*.27,.13),'#f8e3bc',turn);
    b.box.add(at(x,h*.61,-d*.523),v(w*.126,h*.22,.09),'#284b58',turn);
    for(const k of [-1,1]) b.box.add(at(x+k*w*.091,h*.61,-d*.528),v(w*.047,h*.265,.08),trim,turn);
    b.box.add(at(side*w*.507,h*.64,-d*.11),v(.15,h*.25,d*.19),trim,turn);
  }
}
export function lighthouse(b:Scenery,p:Vec,h:number) {
  const at=(y:number)=>p.clone().add(v(0,y,0));
  b.rock.add(at(-.84),v(h*1.05,4.6,h*.96),'#c69c74',.38);
  b.pole.add(at(1.1),v(h*.38,2.3,h*.38),'#f1e4d4');
  // Round stone tower tapering in painted bands to an iron lantern gallery.
  for(let j=0;j<5;j++){
    const dia=h*(.22-.017*j);
    b.pole.add(at(2+h*(.076+j*.148)),v(dia,h*.151,dia),j%2?'#c84f38':'#f6ecdd');
  }
  const top=2+.74*h;
  b.pole.add(at(top),v(h*.246,h*.036,h*.246),'#334f56');
  b.pole.add(at(top+.083*h),v(h*.126,h*.13,h*.126),'#ffcc73');
  for(let j=0;j<8;j++){
    const a=j*TAU/8;
    b.pole.add(p.clone().add(v(Math.cos(a)*h*.069,top+h*.075,Math.sin(a)*h*.069)),v(.19,h*.15,.19),'#314d54');
  }
  b.cone.add(at(top+h*.18),v(h*.217,h*.114,h*.217),'#913f31');
  b.pole.add(at(top+h*.26),v(.22,h*.12,.22),'#354a4e');
  b.box.add(p.clone().add(v(0,h*.43,-h*.092)),v(h*.042,h*.091,.14),'#294c5c');
  cottage(b,p.clone().add(v(h*.22,0,0)),.2,h*.33,h*.17,h*.39,'#eee1c4','#b85e3d','#336665');
}
export function boat(b:Scenery,p:Vec,len:number,a:number,accent:string) {
  const at=(x:number,y:number,z:number)=>localPoint(p,a,x,y,z);
  b.oval.add(at(0,.42,0),v(len*.35,len*.13,len),'#fff2d2',a);
  b.oval.add(at(0,.54,0),v(len*.26,len*.12,len*.80),accent,a);
  b.pole.add(at(0,len*.43,0),v(.15,len*.85,.15),'#e8d5aa');
  // Thin triangular sails, with their feet horizontal on the boom.
  b.roof.add(at(0,len*.12,-len*.16),v(len*.39,len*1.24,.11),'#fdf0ce',a+.18);
}
export function logStack(b:Scenery,p:Vec,a:number,scale=1) {
  const at=(x:number,y:number,z:number)=>localPoint(p,a,x*scale,y*scale,z*scale);
  for(let row=0;row<3;row++)for(let j=0;j<4-row;j++){
    const x=j*1.03+row*.51-1.55, y=.49+row*.82, length=5.7+.45*Math.sin(j*.91+row);
    b.beam(at(x,y,-length/2),at(x,y,length/2),scale,scale,'#8b5937',true);
    for(const sign of [-1,1])b.beam(at(x,y,sign*length/2),at(x,y,sign*(length/2+.04)),.89*scale,.89*scale,'#e0ad71',true);
  }
}
export function mill(b:Scenery,p:Vec,a:number) {
  const at=(x:number,y:number,z:number)=>localPoint(p,a,x,y,z);
  cottage(b,p,a,11,5.1,14,'#935338','#514c44','#32514c');
  const hub=at(6,3.4,.5);
  b.beam(at(5.4,3.4,.5),at(6.8,3.4,.5),.41,.41,'#544837',true);
  for(let j=0;j<12;j++){
    const turn=j*TAU/12;
    const rim=at(6,3.4+3.2*Math.cos(turn),.5+3.2*Math.sin(turn));
    const next=at(6,3.4+3.2*Math.cos(turn+TAU/12),.5+3.2*Math.sin(turn+TAU/12));
    b.beam(hub,rim,.17,.17,'#725439');b.beam(rim,next,.32,.34,'#4c4637');
    b.box.add(rim,v(1.20,.35,.5),'#9c7954',a);
  }
  logStack(b,at(-8,0,-2),a+.34,1.3);
}
export function cactus(b:Scenery,p:Vec,h:number,a:number) {
  const at=(x:number,y:number,z:number)=>localPoint(p,a,x*h,y*h,z*h);
  b.pole.add(at(0,.49,0),v(h*.134,h*.98,h*.134),'#668561');
  b.oval.add(at(0,.98,0),v(h*.134,h*.13,h*.134),'#718f64');
  for(const s of [-1,1]){
    const start=s>0?.35:.52;
    b.beam(at(0,start,0),at(s*.24,start+.08,0),h*.098,h*.098,'#688761',true);
    b.beam(at(s*.24,start+.08,0),at(s*.24,start+.30,0),h*.097,h*.097,'#759365',true);
    b.oval.add(at(s*.24,start+.30,0),v(h*.095,h*.11,h*.095),'#769564');
  }
}
export function mesa(b:Scenery,p:Vec,w:number,h:number,d:number,turn:number) {
  b.rock.add(p.clone().add(v(0,h*.19,0)),v(w*1.68,h*.67,d*1.63),'#cf8054',turn);
  for(let j=0;j<4;j++) {
    const a=[.83,.73,.79,.66][j];
    b.pole.add(p.clone().add(v(w*(j%2)*.02,h*(.23+j*.176),0)),v(w*a,h*.19,d*a),
      ['#ad5944','#c67951','#aa5840','#ce8c63'][j],turn);
  }
  b.pole.add(p.clone().add(v(0,h*.848,0)),v(w*.70,h*.057,d*.70),'#e1a477',turn);
}
export function windmill(b:Scenery,p:Vec,a:number,h:number) {
  const at=(x:number,y:number,z:number)=>localPoint(p,a,x*h,y*h,z*h);
  b.pole.add(at(0,.42,0),v(h*.42,h*.84,h*.42),'#e4cd9d',a);
  b.cone.add(at(0,.95,0),v(h*.55,h*.33,h*.55),'#977051',a);
  const hub=at(0,.8,-.27);
  for(let j=0;j<4;j++){
    const ang=.53+j*Math.PI*.5, x=Math.sin(ang),y=Math.cos(ang);
    b.beam(hub,at(x*.58,.8+y*.58,-.27),.20,.20,'#685645');
    b.beam(at(x*.2,.8+y*.2,-.275),at(x*.57,.8+y*.57,-.275),h*.084,h*.062,'#f2e2b9');
  }
}
