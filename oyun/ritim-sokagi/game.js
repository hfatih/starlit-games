window.makeGame = function (api) {
  const beats=[0,1,2,3,0,2,1,3,3,1,2,0,2,3,1,0,0,1,3,2,1,0,2,3];
  const notes=beats.map((lane,i)=>({lane,at:2.3+i*.64,hit:false,miss:false}));
  const colors=['#83ffd1','#ff7788','#ffd557','#a494ff'];
  const letters=['A','S','D','F'], laneX=i=>146+106*i;
  let t=0, nextTick=1.02, score=0, combo=0, hits=0, last='İlk nota yaklaşıyor', feedback=0, audio, ended=false;
  const flashes=[0,0,0,0];
  function sound(freq,duration,gain,type) {
    if(!audio || audio.state!=='running')return;
    const osc=audio.createOscillator(),amp=audio.createGain(),now=audio.currentTime;
    osc.type=type;osc.frequency.value=freq;
    amp.gain.setValueAtTime(.0001,now);amp.gain.exponentialRampToValueAtTime(gain,now+.009);
    amp.gain.exponentialRampToValueAtTime(.0001,now+duration);
    osc.connect(amp);amp.connect(audio.destination);osc.start();osc.stop(now+duration+.01);
    osc.onended=()=>{osc.disconnect();amp.disconnect();};
  }
  function tap(lane) {
    if(ended)return;
    try{const Audio=window.AudioContext||window.webkitAudioContext;if(!audio&&Audio)audio=new Audio();if(audio?.state==='suspended')audio.resume().catch(()=>{});}catch{}
    flashes[lane]=.17; feedback=.48;
    const target=notes.find(n=>n.lane===lane&&!n.hit&&!n.miss&&Math.abs(n.at-t)<=.205);
    if(!target){last='Çizgiyi bekle';combo=0;return;}
    target.hit=true;hits++;combo++;
    const precise=Math.abs(target.at-t)<.1;
    score+=(precise?100:65)+Math.min(combo,8)*4;api.score(score);last=precise?'Tam vuruş!':'Yakaladın!';
    sound([261.63,329.63,392,466.16][lane],.18,.085,'triangle');
  }
  const label=(c,s,x,y,px,color,align='left')=>{c.fillStyle=color;c.textAlign=align;c.font='bold '+px+'px sans-serif';c.fillText(s,x,y);};
  function round(c,x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
  function speaker(c,x,y) {
    round(c,x,y,75,124,8,'#28263b');round(c,x+4,y+4,67,116,5,'#19192b');
    for(const [cy,r] of [[y+36,20],[y+83,30]]){c.fillStyle='#38334c';c.beginPath();c.arc(x+37,cy,r,0,Math.PI*2);c.fill();c.strokeStyle='#d18fcd';c.stroke();c.fillStyle='#15151e';c.beginPath();c.arc(x+37,cy,r*.55,0,Math.PI*2);c.fill();}
  }
  return {
    update(dt){if(ended)return;t+=dt;feedback=Math.max(0,feedback-dt);
      for(let i=0;i<4;i++)flashes[i]=Math.max(0,flashes[i]-dt);
      if(t>=nextTick){nextTick+=.64;sound(90,.055,.025,'sine');}
      for(const note of notes){if(!note.hit&&!note.miss&&t>note.at+.205){note.miss=true;combo=0;last='Nota geçti';feedback=.36;}}
      if(t>notes[notes.length-1].at+.65){ended=true;audio?.close().catch(()=>{});api.end(hits>=17,hits+' / 24 nota yakaladın. Hedef 17 nota.');}
    },
    draw(c){
      const sky=c.createLinearGradient(0,0,0,450);sky.addColorStop(0,'#15142d');sky.addColorStop(.64,'#4c2659');sky.addColorStop(1,'#251d38');c.fillStyle=sky;c.fillRect(0,0,720,450);
      for(let i=0;i<19;i++) {const x=i*39;const h=34+(i*101)%87;c.fillStyle=i%2?'#29223c':'#251e39';c.fillRect(x,245-h,38,h);c.fillStyle='#a9638c';for(let yy=0;yy<h-10;yy+=15)c.fillRect(x+9,241-h+yy,5,4);}
      speaker(c,27,264);speaker(c,619,264);
      c.fillStyle='#10101feb';c.fillRect(132,60,454,341);
      for(let i=0;i<4;i++){
        const x=laneX(i);round(c,x,61,101,338,5,i%2?'#292338':'#211f33');
        c.fillStyle=colors[i];c.globalAlpha=.17;c.fillRect(x,62,101,4);c.globalAlpha=1;
        round(c,x+2,361,97,36,7,flashes[i]?colors[i]:'#363047');label(c,letters[i],x+50,386,20,flashes[i]?'#222331':colors[i],'center');
      }
      for(const n of notes){if(n.hit||n.miss)continue;const y=344-(n.at-t)*163;if(y<70||y>367)continue;
        round(c,laneX(n.lane)+10,y-10,81,18,8,colors[n.lane]);round(c,laneX(n.lane)+22,y-7,57,3,2,'#fff8e5');}
      c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(140,344);c.lineTo(576,344);c.stroke();
      label(c,'RİTİM SOKAĞI',24,39,24,'#ffe6a4');label(c,hits+' / 24  •  Seri '+combo,696,39,17,'#e4d7f7','right');
      label(c,feedback?last:'Nota beyaz çizgiye gelince şeride dokun.',360,432,18,feedback?'#ffde94':'#d7bddb','center');
    },
    press(x,y){let i=Math.floor((x-146)/106);if(y>=61&&i>=0&&i<4)tap(i);},
    key(k){let i='asdf'.indexOf(k);if(i<0&&'1234'.includes(k)&&k.length===1)i=Number(k)-1;if(i>=0&&k.length===1)tap(i);}
  };
};
