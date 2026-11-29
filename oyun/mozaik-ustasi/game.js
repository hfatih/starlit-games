window.makeGame = function (api) {
  const patterns = [
    [0,1,0,2,3,2,0,1,0],
    [3,2,1,0,1,3,2,3,0],
    [0,2,3,1,0,2,3,1,0]
  ];
  const shifts = [[0,4],[2,3,1,5],[3,2,5,1,4,0]];
  const glaze = [['#1b767c','#b9efe2'],['#bd623c','#ffdf8f'],['#e8c98b','#32637a'],['#28557b','#d1dce3']];
  let level = 0, points = 0, board, history, elapsed = 0, wait = 0, finished = false;
  function rotate(a, n, direction) {
    const cells = n < 3 ? [3*n,3*n+1,3*n+2] : [n-3,n,n+3];
    const old = cells.map(i => a[i]);
    cells.forEach((i,j) => { a[i] = old[(j - direction + 3) % 3]; });
  }
  function setup() {
    board = patterns[level].slice();
    for (const n of shifts[level]) rotate(board,n,-1);
    history = []; wait = 0;
  }
  setup();
  function play(n) {
    if (wait || finished) return;
    history.push(board.slice()); rotate(board,n,1);
    if (board.every((v,i) => v===patterns[level][i])) {
      points += Math.max(40,160 - history.length*3); api.score(points); wait = .8;
    }
  }
  function undo() { if (!wait && !finished && history.length) board=history.pop(); }
  function tile(c,x,y,s,n) {
    c.save(); c.translate(x,y); c.scale(s/100,s/100);
    c.fillStyle='#4b392e'; c.fillRect(0,0,99,99);
    c.fillStyle=glaze[n][0]; c.fillRect(2,2,94,94);
    c.strokeStyle=glaze[n][1]; c.fillStyle=glaze[n][1]; c.lineWidth=2;
    c.strokeRect(7,7,84,84); c.translate(49,49);
    for(let a=0;a<4;a++) {
      c.beginPath();
      if(n===0){ c.moveTo(0,-4);c.quadraticCurveTo(-19,-17,0,-35);c.quadraticCurveTo(19,-17,0,-4); }
      if(n===1){ c.moveTo(-6,-5);c.lineTo(-16,-16);c.lineTo(0,-36);c.lineTo(16,-16);c.lineTo(6,-5); }
      if(n===2){ c.arc(0,-22,8,0,Math.PI*2); }
      if(n===3){ c.moveTo(-12,-7);c.lineTo(0,-35);c.lineTo(12,-7); }
      c.closePath(); c.fill(); c.beginPath();c.arc(30,-30,2,0,Math.PI*2);c.fill(); c.rotate(Math.PI/2);
    }
    c.fillStyle=glaze[n][0]; c.beginPath();c.arc(0,0,4,0,Math.PI*2);c.fill(); c.restore();
  }
  function text(c,t,x,y,size,color,align='left') {c.textAlign=align;c.fillStyle=color;c.font='bold '+size+'px sans-serif';c.fillText(t,x,y);}
  function button(c,x,y,w,h,t) {c.fillStyle='#365a51';c.fillRect(x,y,w,h);c.strokeStyle='#bdac78';c.strokeRect(x+2,y+2,w-4,h-4);text(c,t,x+w/2,y+h/2+5,15,'#fff0c3','center');}
  return {
    update(dt){elapsed+=dt;if(wait){wait=Math.max(0,wait-dt);if(!wait){if(level===2){finished=true;api.end(true,'Üç panoyu da atölye koleksiyonuna kazandırdın.');}else{level++;setup();}}}},
    draw(c) {
      c.fillStyle='#433830'; c.fillRect(0,0,720,450);
      for(let y=0;y<450;y+=23){c.strokeStyle=y%2?'#554238':'#3b312c';c.beginPath();c.moveTo(0,y);c.bezierCurveTo(210,y+6,515,y-5,720,y+1);c.stroke();}
      c.fillStyle='#202e2b';c.fillRect(0,0,720,48);
      text(c,'ÇİNİ ATÖLYESİ',22,32,21,'#ffdda0');text(c,'Pano '+(level+1)+' / 3',694,30,18,'#f3e4bd','right');
      text(c,'Ustanın deseni',40,103,21,'#ffe9c5');
      c.fillStyle='#d4bd93';c.fillRect(36,122,169,169);
      patterns[level].forEach((n,i)=>tile(c,41+(i%3)*53,127+Math.floor(i/3)*53,53,n));
      text(c,'Hamle  '+history.length,42,331,18,'#e3c894');button(c,38,349,164,40,'Geri al  ·  Z');
      for(let i=0;i<3;i++){button(c,308+i*81,64,77,36,'↓  '+(i+4));button(c,555,114+i*81,91,72,(i+1)+'  →');}
      c.fillStyle='#c8b185';c.fillRect(300,103,251,251);
      board.forEach((n,i)=>tile(c,304+(i%3)*81,107+Math.floor(i/3)*81,81,n));
      if(wait)text(c,'Desen tamam!',427,392,23,'#b6edc9','center');
      else text(c,'Satırı sağa veya sütunu aşağı kaydır.',451,391,17,'#f5ddbb','center');
      c.fillStyle='#302c28';c.fillRect(0,416,720,34);text(c,'Soldaki örnekle sağdaki dokuz çiniyi eşleştir.',360,439,16,'#f6dec2','center');
    },
    press(x,y){if(x>=38&&x<=202&&y>=349&&y<=389)undo();if(x>=308&&x<550&&y>=64&&y<=101)play(3+Math.floor((x-308)/81));if(x>=555&&x<=646&&y>=110&&y<353)play(Math.floor((y-110)/81));},
    key(k){if('123456'.includes(k)&&k.length===1)play(Number(k)-1);if(k==='z')undo();}
  };
};
