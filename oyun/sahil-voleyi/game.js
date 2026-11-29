window.makeGame = function(api) {
  const limit = x=>Math.max(97,Math.min(620,x));
  let ownX=356, rivalX=356, walkTo=356, aimX=136, wins=0, losses=0, volley=0, elapsed=0, wait=.7, flight, finished=false, toast='Servise hazırlan';
  function send(ours, target) {
    const start=ours?ownX:rivalX;
    flight={ours,x:start,tx:limit(target),t:0,duration:ours?1.04:1.27};
  }
  function point(player) {
    if(player) wins++; else losses++;
    api.score(wins*100);
    flight=null;wait=1;volley=0;
    toast=player?'Sayı senin!':'Rakip sayı aldı';
    if(wins===5||losses===5){finished=true;api.end(wins===5,'Set sonucu '+wins+' – '+losses+'.');}
  }
  function update(dt){
    if(finished)return;
    elapsed+=dt;
    let steer=Number(api.keys.has('d')||api.keys.has('arrowright'))-Number(api.keys.has('a')||api.keys.has('arrowleft'));
    if(steer)walkTo=limit(ownX+steer*420*dt);
    ownX+=Math.sign(walkTo-ownX)*Math.min(Math.abs(walkTo-ownX),dt*430);
    if(!flight){wait-=dt;if(wait<=0)send(false,[180,490,350,550,243][(wins+losses)%5]);return;}
    const b=flight;
    let rivalTarget=b.ours?b.tx:360;
    const speed=b.ours?134:87;
    rivalX+=Math.sign(rivalTarget-rivalX)*Math.min(Math.abs(rivalTarget-rivalX),dt*speed);
    b.t+=dt;
    if(b.t<b.duration)return;
    if(b.ours) {
      if(Math.abs(rivalX-b.tx)>54)point(true);
      else {volley++;send(false,[168,529,267,601,171,362,489][(volley+losses+wins)%7]);}
    }else{
      if(Math.abs(ownX-b.tx)>61)point(false);
      else {send(true,aimX);toast='Top karşı tarafta';}
    }
  }
  function draw(c) {
    const rect=(x,y,w,h,s)=>{c.fillStyle=s;c.fillRect(x,y,w,h);};
    const ellipse=(x,y,a,b,s)=>{c.fillStyle=s;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill();};
    const line=(x,y,X,Y,s,n=2)=>{c.strokeStyle=s;c.lineWidth=n;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();};
    const label=(s,x,y,sz,col)=>{c.fillStyle=col;c.font='bold '+sz+'px system-ui';c.fillText(s,x,y);};
    const ocean=c.createLinearGradient(0,0,0,170);ocean.addColorStop(0,'#174c75');ocean.addColorStop(1,'#73dbcd');c.fillStyle=ocean;c.fillRect(0,0,720,200);
    for(let i=0;i<42;i++){const x=(i*97+elapsed*7)%750-20,y=15+(i*17)%103;line(x,y,x+10+i%17,y,'#beefe688',2);}
    c.fillStyle='#fbdb9b';c.beginPath();c.moveTo(0,121);c.quadraticCurveTo(140,89,315,115);c.quadraticCurveTo(530,146,720,105);c.lineTo(720,450);c.lineTo(0,450);c.fill();
    for(let i=0;i<75;i++)rect((i*79)%720,128+(i*47)%265,3,1.5,'#d99f69');
    rect(73,130,574,255,'#edb877');c.strokeStyle='#fff6ce';c.lineWidth=4;c.strokeRect(74,131,572,252);
    for(let x=67;x<655;x+=13)line(x,212,x,233,'#4c6965',1);
    for(let y=212;y<=233;y+=7)line(67,y,655,y,'#467670',1);
    line(65,212,655,212,'#fff5d4',4);line(67,206,67,245,'#ae674c',6);line(655,206,655,245,'#ae674c',6);
    const player=(x,y,jersey,hair)=>{
      ellipse(x,y+12,24,7,'#744d493d');ellipse(x,y-1,15,16,jersey);line(x-13,y-3,x-23,y-10,'#b57450',5);line(x+13,y-3,x+23,y-10,'#b57450',5);ellipse(x,y-18,10,11,'#d79a65');ellipse(x,y-24,10,6,hair);
    };
    player(rivalX,158,'#ff6d68','#69404d');player(ownX,349,'#147c90','#3f3448');
    c.strokeStyle='#f34c66';c.lineWidth=2;c.beginPath();c.ellipse(aimX,146,18,7,0,0,Math.PI*2);c.stroke();
    line(aimX-8,146,aimX+8,146,'#f34c66');line(aimX,141,aimX,151,'#f34c66');
    if(flight){
      const b=flight, p=Math.min(1,b.t/b.duration), x=b.x+(b.tx-b.x)*p;
      const ground=b.ours?339-188*p:151+188*p;
      c.strokeStyle=b.ours?'#db664b':'#126a7c';c.lineWidth=3;c.beginPath();c.ellipse(b.tx,b.ours?151:339,21,7,0,0,Math.PI*2);c.stroke();
      ellipse(x,ground,13,4,'#77594e66');
      const y=ground-23-Math.sin(p*Math.PI)*96;
      ellipse(x,y,11,11,'#fff4be');c.save();c.translate(x,y);c.rotate(b.t*4);c.strokeStyle='#36a0ae';c.lineWidth=3;c.beginPath();c.arc(-6,-4,10,-.9,1.1);c.stroke();c.restore();
    }
    rect(14,12,228,37,'#184757');label('PLAJ SETİ     '+wins+'   —   '+losses,27,38,18,'#fff2ce');
    rect(0,403,720,47,'#234f59');label(!flight?toast:'Alt saha: hareket   ·   Üst saha: vuruş hedefi',18,433,17,'#fff3cf');
  }
  function press(x,y){if(y<220)aimX=limit(x);else walkTo=limit(x);}
  return {update,draw,press,move(x,y,down){if(down)press(x,y);},key(k){if(k==='z')aimX=110;if(k==='x')aimX=610;}};
};
