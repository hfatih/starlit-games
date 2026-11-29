import {arrangement,hz} from './arrangements.js';

const settingsDefault={master:.75,music:.45,effects:.8,mute:false};
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const palettes={
  menu:[[530,650,.065,'sine']],confirm:[[465,690,.075,'triangle'],[720,880,.11,'sine']],
  countdown:[[420,420,.15,'square']],go:[[590,1170,.32,'triangle']],lap:[[523,784,.11,'triangle'],[784,1046,.2,'sine']],
  finalLap:[[523,659,.11,'triangle'],[659,880,.11,'triangle'],[880,1046,.22,'sine']],
  coin:[[900,1300,.068,'sine'],[1340,1660,.085,'sine']],token:[[580,820,.1,'sine'],[770,1170,.1,'sine'],[1170,1630,.18,'sine']],
  pickup:[[310,580,.08,'triangle'],[526,980,.11,'triangle']],
  boost:[[110,360,.28,'sawtooth'],[330,660,.16,'triangle']],
  jump:[[170,470,.18,'sine']],land:[[105,43,.13,'triangle']],
  drift:[[620,390,.11,'sawtooth']],charge:[[550,880,.12,'sine']],respawn:[[160,250,.1,'triangle'],[250,590,.22,'sine']],
  hit:[[145,60,.23,'sawtooth']],collision:[[98,37,.19,'triangle']],shortcut:[[470,710,.12,'sine'],[710,940,.12,'sine']],
  eliminated:[[330,220,.2,'triangle'],[220,140,.3,'triangle']],finish:[[523,659,.12,'triangle'],[659,784,.12,'triangle'],[784,1046,.29,'triangle']],
  defeat:[[440,392,.17,'triangle'],[392,294,.24,'sine']],horn:[[246,249,.26,'sawtooth']],
  roulette:[[460,508,.08,'square']],trick:[[550,880,.12,'triangle']],victory:[[523,659,.12,'triangle'],[659,784,.12,'triangle'],[784,1046,.29,'triangle']],
  start:[[480,980,.31,'triangle']]
};
const waves=['triangle','sine','square','sawtooth'];
function hash(text) {
  let result=17;
  for (const ch of String(text)) result=(result*31+ch.charCodeAt(0))>>>0;
  return result;
}

export class ArcadeAudio {
  constructor() {
    this.settings={...settingsDefault};
    this.ctx=null; this.timer=null; this.score=['menu',null]; this.step=0;
    this.isPaused=false; this.lastEffect=new Map(); this.motor=null;
  }
  async unlock() {
    const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
    if (!Audio) return false;
    try {
      if (!this.ctx || this.ctx.state==='closed') {
        const ctx=this.ctx=new Audio();
        this.master=ctx.createGain(); this.musicBus=ctx.createGain(); this.fxBus=ctx.createGain();
        const limiter=ctx.createDynamicsCompressor();
        limiter.threshold.value=-12; limiter.ratio.value=5;
        this.master.connect(limiter); limiter.connect(ctx.destination);
        this.musicBus.connect(this.master); this.fxBus.connect(this.master);
        const buf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
        const data=buf.getChannelData(0);
        let seed=17, last=0;
        for (let i=0;i<data.length;i++) {
          seed=(seed*16807)%2147483647;
          last=last*.18+((seed/2147483647)*2-1)*.82; data[i]=last;
        }
        this.noise=buf;
        this.configure(this.settings); this.next=ctx.currentTime+.04;
        this.timer=globalThis.setInterval(()=>this.schedule(),45);
      }
      if (this.ctx.state==='suspended') await this.ctx.resume();
      return this.ctx.state==='running';
    } catch { return false; }
  }
  configure(settings={}) {
    this.settings={...this.settings,...settings};
    if (!this.ctx) return;
    const now=this.ctx.currentTime,s=this.settings;
    this.master.gain.setTargetAtTime(s.mute?0:clamp(s.master,0,1),now,.025);
    this.fxBus.gain.setTargetAtTime(clamp(s.effects,0,1),now,.025);
    this.musicBus.gain.setTargetAtTime(clamp(s.music,0,1)*(this.isPaused?.45:1),now,.05);
  }
  music(kind='menu',track=null) {
    const id=typeof track==='string'?track:track?.id||null;
    if (this.score[0]===kind && this.score[1]===id) return;
    this.score=[kind,id]; this.step=0; this.next=(this.ctx?.currentTime||0)+.065;
    if (kind!=='race' && kind!=='battle') this.stopEngine();
  }
  pause(value=true) {
    this.isPaused=Boolean(value); this.configure();
    if (value) this.stopEngine();
  }
  tone(bus,when,f,to,duration,wave='sine',volume=.12,attack=.006) {
    if (!this.ctx) return;
    const osc=this.ctx.createOscillator(),gain=this.ctx.createGain();
    osc.type=wave;
    osc.frequency.setValueAtTime(Math.max(16,f),when);
    osc.frequency.exponentialRampToValueAtTime(Math.max(16,to),when+duration);
    gain.gain.setValueAtTime(.0001,when);
    gain.gain.exponentialRampToValueAtTime(Math.max(.001,volume),when+Math.min(attack,duration*.25));
    gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
    osc.connect(gain); gain.connect(bus);
    osc.onended=()=>{osc.disconnect();gain.disconnect();};
    osc.start(when);osc.stop(when+duration+.008);
  }
  hiss(bus,when,duration,frequency,volume) {
    const src=this.ctx.createBufferSource(),filter=this.ctx.createBiquadFilter(),gain=this.ctx.createGain();
    src.buffer=this.noise; filter.type='bandpass'; filter.frequency.value=frequency; filter.Q.value=.7;
    src.connect(filter);filter.connect(gain);gain.connect(bus);
    gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(volume,when+.005);
    gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
    src.onended=()=>{src.disconnect();filter.disconnect();gain.disconnect();};src.start(when);src.stop(when+duration);
  }
  schedule() {
    const ctx=this.ctx;
    if (!ctx || ctx.state!=='running' || !this.score[0]) return;
    const now=ctx.currentTime;
    if (this.next<now) this.next=now+.025;
    const [root,bpm,lead,chords]=arrangement(...this.score);
    const beat=60/bpm, bus=this.musicBus;
    while (this.next<now+.17) {
      const s=this.step%16,bar=Math.floor(this.step/16)%4,when=this.next,bass=root+chords[bar];
      if (!this.settings.mute && this.settings.music>0 && !globalThis.document?.hidden) {
        if (s%4===0) this.tone(bus,when,113,40,.14,'sine',.125);
        if (s===4 || s===12) this.hiss(bus,when,.11,1400,.095);
        if (s%2===0) this.hiss(bus,when,.042,s%4===0?6600:8100,.054);
        if ([0,3,6,8,11,14].includes(s)) {
          const note=hz(bass-12+(s===14?7:0));
          this.tone(bus,when,note,note,beat*.58,'triangle',.175);
        }
        if (s%2===0 && s!==12) {
          const degree=lead[(s/2+bar*2)%lead.length];
          const pitch=hz(root+12+degree);
          this.tone(bus,when,pitch,pitch,beat*.68,'triangle',s%4===0?.066:.049,.018);
          if (s===0 || s===8) this.tone(bus,when+.14,pitch,pitch,beat*.8,'sine',.032);
        }
        if (s===0) for (const n of [0,7,12]) {
          const f=hz(bass+n);
          this.tone(bus,when,f,f,beat*3.5,'sine',.028,.13);
        }
      }
      this.step++;this.next+=beat/4;
    }
  }
  sfx(type,detail) {
    if (!this.ctx || this.ctx.state!=='running' || this.settings.mute || this.settings.effects<=0) return;
    const now=this.ctx.currentTime, previous=this.lastEffect.get(type);
    if (previous!=null && now-previous<(type==='collision'?.20:.032)) return;
    this.lastEffect.set(type,now);
    let notes=palettes[type];
    if (type==='item') {
      const k=hash(detail||'orb'),f=190+(k%390),ratio=1.25+(k%9)*.12;
      notes=[[f,f*ratio,.08+(k%4)*.025,waves[k%4]],[f*1.5,f*ratio*.7,.19,waves[(k>>>2)%4]]];
    }
    if (type==='horn' && detail && detail!=='stock') {
      const base=160+hash(detail)%220;
      notes=[[base,base*1.01,.35,'sawtooth'],[base*1.34,base*1.35,.15,'triangle']];
    }
    if (type==='voice') {
      const frequency=240+hash(detail||'nova')%230;
      notes=[[frequency,frequency*1.45,.09,'triangle'],[frequency*1.15,frequency*.88,.12,'sine']];
    }
    if (!notes) return;
    let when=now+.004;
    const pitch=type==='charge'?1+(clamp(Number(detail)||1,1,3)-1)*.27:1;
    for (const [f,to,d,w] of notes) {
      this.tone(this.fxBus,when,f*pitch,to*pitch,d,w,w==='square'?.065:w==='sawtooth'?.095:.18);
      when+=d*.72;
    }
    if (['boost','land','collision','hit','drift'].includes(type)) this.hiss(this.fxBus,now+.004,type==='boost'?.37:.14,type==='drift'?2300:730,.18);
  }
  engine(speed=0,drift=0,boost=0) {
    if (!this.ctx || this.ctx.state!=='running' || this.isPaused || this.settings.mute) return;
    const now=this.ctx.currentTime;
    if (!this.motor) {
      const osc=this.ctx.createOscillator(),sub=this.ctx.createOscillator(),filter=this.ctx.createBiquadFilter();
      const gain=this.ctx.createGain(); gain.gain.value=.0001;
      osc.type='sawtooth';sub.type='triangle'; filter.type='lowpass';filter.Q.value=.55;
      osc.connect(filter);sub.connect(filter);filter.connect(gain);gain.connect(this.fxBus);
      osc.start();sub.start();
      const skid=this.ctx.createBufferSource(),band=this.ctx.createBiquadFilter(),skidLevel=this.ctx.createGain();
      skid.buffer=this.noise;skid.loop=true;band.type='bandpass';band.frequency.value=900;band.Q.value=2.1;
      skidLevel.gain.value=0;skid.connect(band);band.connect(skidLevel);skidLevel.connect(this.fxBus);skid.start();
      this.motor={osc,sub,filter,gain,skid,band,skidLevel};
    }
    const m=this.motor,s=clamp(Math.abs(speed),0,100);
    // Lower frequencies at simulated gear changes keep steady cruising comfortable.
    const rpm=38+Math.min(50,s)*1.85+(s%10)*2.8+(boost?24:0);
    m.osc.frequency.setTargetAtTime(rpm,now,.055);m.sub.frequency.setTargetAtTime(rpm*.503,now,.055);
    m.filter.frequency.setTargetAtTime(170+s*11+(boost?210:0),now,.07);
    m.gain.gain.setTargetAtTime(.03+s*.00045,now,.08);
    m.band.frequency.setTargetAtTime(780+s*22,now,.055);
    m.skidLevel.gain.setTargetAtTime(drift && s>5 ?.042+clamp(Number(drift),0,3)*.014:0,now,.05);
  }
  stopEngine() {
    if (!this.motor) return;
    const m=this.motor,now=this.ctx.currentTime;
    m.gain.gain.setTargetAtTime(.0001,now,.025);m.skidLevel.gain.setTargetAtTime(.0001,now,.025);
    for (const node of [m.osc,m.sub,m.skid]) node.stop(now+.09);
    m.osc.onended=()=>{for (const node of Object.values(m)) node.disconnect();};
    this.motor=null;
  }
  event(e) {
    if (!e) return;
    const type=e.type||e.kind;
    if (type==='countdown') return this.sfx(e.value===0||e.count===0?'go':'countdown');
    if (type==='finish') return this.sfx(e.position>3?'defeat':'finish');
    this.sfx(type,e.itemId||e.item||e.level);
  }
  async dispose() {
    this.stopEngine(); if (this.timer) clearInterval(this.timer);
    this.timer=null;
    if (this.ctx && this.ctx.state!=='closed') await this.ctx.close();
    this.ctx=null;
  }
}

export const audio=new ArcadeAudio();
