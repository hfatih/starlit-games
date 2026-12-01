import type { CarKind } from './cars';

type EngineVoiceKind = 'rally' | 'hatch' | 'gt';

// A loop contains several complete four-stroke cycles, including their small cylinder-to-cylinder differences.
const ENGINES = {
  rally: { pulses:[1,.86,.96,.9], drift:[0,.010,-.008,.004], pipe:145, bite:.62, redline:6500, idle:930 },
  hatch: { pulses:[.94,1,.91,.96], drift:[0,.003,.002,-.003], pipe:203, bite:.84, redline:7350, idle:1020 },
  gt: { pulses:[.94,.84,1,.91,.83,.99], drift:[0,.007,-.006,.002,.005,-.004], pipe:111, bite:.47, redline:6950, idle:810 }
};
const referenceRpm=2880;
const ratios=[390,269,202,159,130,109];
const tau=Math.PI*2;
const masterVolume=.7;
const clamp=(v:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,v));

function randomStream(seed:number) {
  return () => {
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    return seed/2147483648-1;
  };
}

function firingLoop(ctx:BaseAudioContext, kind:EngineVoiceKind) {
  const rate=24000, cycles=12;
  const period=120/referenceRpm;
  const out=ctx.createBuffer(1,Math.round(rate*period*cycles),rate);
  const pcm=out.getChannelData(0), motor=ENGINES[kind];
  const rng=randomStream(Math.round(motor.pipe*657));
  for (let cycle=0;cycle<cycles;cycle++) {
    for (let c=0;c<motor.pulses.length;c++) {
      const offset=(cycle+(c+motor.drift[c]+rng()*.007)/motor.pulses.length)*period;
      const start=Math.round(offset*rate);
      const strength=motor.pulses[c]*(1+rng()*.10);
      const pipe=motor.pipe*(1+rng()*.027);
      let breath=0;
      for(let i=0;i<rate*.035;i++) {
        const t=i/rate;
        // The pressure wave has a sharp combustion edge, a resonant exhaust tail and turbulent air.
        const edge=1-Math.exp(-t*3600);
        const low=Math.exp(-t*147)*Math.sin(tau*pipe*t+.22);
        const bark=Math.exp(-t*345)*Math.sin(tau*pipe*3.8*t);
        breath=.62*breath+.38*rng();
        const air=.63*breath*Math.exp(-t*272);
        const at=(start+i+pcm.length)%pcm.length;
        pcm[at]+=edge*strength*(low+motor.bite*(bark+air));
      }
    }
  }
  let dc=0,peak=0;
  for(const sample of pcm) dc+=sample;
  dc/=pcm.length;
  for(let i=0;i<pcm.length;i++) {pcm[i]-=dc;peak=Math.max(peak,Math.abs(pcm[i]));}
  for(let i=0;i<pcm.length;i++) pcm[i]/=peak;
  return out;
}

function rollingLoop(ctx:BaseAudioContext) {
  const rate=24000, result=ctx.createBuffer(1,rate,rate), pcm=result.getChannelData(0);
  const random=randomStream(2609);
  let brown=0;
  for(let i=0;i<pcm.length;i++){
    brown=brown*.95+random()*.16;
    pcm[i]=brown+random()*.32;
  }
  return result;
}

function planksLoop(ctx:BaseAudioContext) {
  const rate=24000;
  const out=ctx.createBuffer(1,Math.round(rate*.78),rate), pcm=out.getChannelData(0);
  const random=randomStream(8401);
  // Unequal joints produce double knocks as front and rear axles cross each seam.
  for(const time of [.011,.109,.211,.276,.442,.531,.616,.716]){
    const offset=Math.floor(time*rate), size=.72+.25*random(), pitch=82+24*random();
    for(let i=0;i<rate*.045;i++){
      const t=i/rate;
      pcm[(offset+i)%pcm.length]+=size*(Math.sin(tau*pitch*t)*Math.exp(-t*83)+.45*random()*Math.exp(-t*370));
    }
  }
  return out;
}

interface Loop {
  source:AudioBufferSourceNode;
  filter:BiquadFilterNode;
  gain:GainNode;
}

export class RaceAudio {
  private ctx?:AudioContext;
  private master?:GainNode;
  private noise?:AudioBuffer;
  private readonly voices=new Map<CarKind,AudioBuffer>();
  private own?:Loop;
  private road?:Loop;
  private planks?:Loop;
  private slide?:Loop;
  private rival?:Loop;
  private kind:CarKind='rally';
  private gear=0;
  private shiftTime=-1;
  private lastUpdate=-1;
  private active=false;
  enabled=true;

  unlock(){
    if(!this.enabled) return;
    try {
      if(!this.ctx) this.build();
      if(this.ctx?.state==='suspended') void this.ctx.resume().catch(()=>{});
    }catch{ /* A missing audio device never interrupts a race. */ }
  }

  private loop(buffer:AudioBuffer,type:BiquadFilterType,hz:number,q:number):Loop {
    const ctx=this.ctx!, source=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), gain=ctx.createGain();
    source.buffer=buffer; source.loop=true; filter.type=type;
    filter.frequency.value=hz;filter.Q.value=q;gain.gain.value=0;
    source.connect(filter).connect(gain).connect(this.master!);
    source.start();
    return {source,filter,gain};
  }

  private build(){
    const ctx=this.ctx=new AudioContext();
    this.master=ctx.createGain();
    this.master.gain.value=masterVolume;
    const limiter=ctx.createDynamicsCompressor();
    limiter.threshold.value=-12;limiter.knee.value=8;limiter.ratio.value=4;
    this.master.connect(limiter).connect(ctx.destination);
    for(const kind of Object.keys(ENGINES) as EngineVoiceKind[]) this.voices.set(kind,firingLoop(ctx,kind));
    this.noise=rollingLoop(ctx);
    this.own=this.loop(this.voices.get(this.kind)!,'lowpass',1800,.67);
    this.rival=this.loop(this.voices.get('gt')!,'bandpass',640,.77);
    this.road=this.loop(this.noise,'lowpass',350,.68);
    this.slide=this.loop(this.noise,'bandpass',1250,5.8);
    this.planks=this.loop(planksLoop(ctx),'lowpass',970,.71);
  }

  toggle(value:boolean){
    this.enabled=value;
    if(value) this.unlock();
    const ctx=this.ctx;
    if(ctx) this.master!.gain.setTargetAtTime(value?masterVolume:0,ctx.currentTime,.022);
  }

  engine(speed:number,turbo:boolean,running:boolean,throttle=true,drift=false,wood=false,rivalProximity=0,carKind:EngineVoiceKind='rally',brake=false){
    const ctx=this.ctx;
    if(!ctx || !this.enabled) return;
    const t=ctx.currentTime;
    if (!running) {
      if (this.active) {
        for (const loop of [this.own!,this.rival!,this.slide!,this.road!,this.planks!]) loop.gain.gain.setTargetAtTime(0,t,.025);
        this.active=false; this.lastUpdate=-1;this.gear=0;this.shiftTime=-1;
      }
      return;
    }
    // Audio parameters follow continuous curves between physics/render updates.
    if(this.active && t-this.lastUpdate<.024) return;
    this.active=true;this.lastUpdate=t;
    if(carKind!==this.kind){
      const previous=this.own!;
      previous.gain.gain.setTargetAtTime(0,t,.011);
      previous.source.onended=()=>{previous.source.disconnect();previous.filter.disconnect();previous.gain.disconnect();};
      previous.source.stop(t+.05);
      this.kind=carKind;
      this.own=this.loop(this.voices.get(carKind)!,'lowpass',1700,.67);
    }
    const motor=ENGINES[carKind], current=Math.abs(speed), load=throttle||turbo;
    const shaftRpm=()=>motor.idle*.45+current*ratios[this.gear];
    const before=this.gear;
    if(t-this.shiftTime>.19){
      while(this.gear<ratios.length-1 && shaftRpm()>motor.redline*.93) this.gear++;
      while(this.gear>0 && shaftRpm()<motor.redline*.46) this.gear--;
      if(before!==this.gear && current>2) this.shiftTime=t;
    }
    const clutch=t-this.shiftTime<.092;
    const rpm=clamp(shaftRpm()+(load?210:0)+Math.sin(15*t)*19,motor.idle,motor.redline);
    const normalized=rpm/motor.redline;
    const own=this.own!;
    own.source.playbackRate.setTargetAtTime(rpm/referenceRpm,t,.048);
    own.filter.frequency.setTargetAtTime((load?1150:540)+normalized*(load?2300:900)+(turbo?330:0),t,.055);
    own.gain.gain.setTargetAtTime((.25+(load?.22:.08)+normalized*.06)*(clutch?.53:1),t,.029);
    this.road!.source.playbackRate.setTargetAtTime(.66+.013*current,t,.11);
    this.road!.filter.frequency.setTargetAtTime(150+current*(wood?8:16),t,.12);
    this.road!.gain.gain.setTargetAtTime(clamp(current/42,0,1)*(turbo?.22:wood?.065:.13),t,.075);
    this.planks!.source.playbackRate.setTargetAtTime(clamp(current/18,.19,3.8),t,.036);
    this.planks!.gain.gain.setTargetAtTime(wood?clamp(current/22,0,1)*.27:0,t,.04);
    const tireNoise = drift ? (wood ? .17 : .53) : brake ? clamp((current-7)/30,0,1)*(wood ? .07 : .16) : 0;
    const tireTone = drift ? 790+current*12+Math.sin(t*23)*80 : 620+current*9;
    this.slide!.filter.frequency.setTargetAtTime(tireTone,t,.038);
    this.slide!.gain.gain.setTargetAtTime(tireNoise,t,.036);
    const near=clamp(rivalProximity,0,1);
    this.rival!.source.playbackRate.setTargetAtTime(.78+normalized*1.02+near*.17,t,.15);
    this.rival!.filter.frequency.setTargetAtTime(425+near*510,t,.15);
    this.rival!.gain.gain.setTargetAtTime(near*.28,t,.11);
  }

  private tone(hz:number,delay:number,length:number,gain:number,endHz=hz){
    const ctx=this.ctx;
    if(!ctx||!this.enabled)return;
    const t=ctx.currentTime+delay,osc=ctx.createOscillator(),env=ctx.createGain();
    osc.type='sine';osc.frequency.setValueAtTime(hz,t);osc.frequency.exponentialRampToValueAtTime(endHz,t+length);
    env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(gain,t+.008);
    env.gain.exponentialRampToValueAtTime(.0001,t+length);
    osc.connect(env).connect(this.master!);
    osc.onended=()=>{osc.disconnect();env.disconnect();};
    osc.start(t);osc.stop(t+length+.01);
  }

  count(go=false){ this.tone(go?880:440,0,go?.34:.12,.15); }
  charge(){ this.tone(630,0,.17,.09,900); }
  item(){ this.tone(610,0,.1,.1); this.tone(920,.08,.16,.09); }
  finish(){ [392,494,587,784].forEach((hz,i)=>this.tone(hz,.11*i,.37,.13)); }
  scrape(){
    const ctx=this.ctx;
    if(!ctx||!this.enabled||!this.noise) return;
    const t=ctx.currentTime,src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),env=ctx.createGain();
    src.buffer=this.noise;filter.type='bandpass';filter.frequency.setValueAtTime(1540,t);
    filter.frequency.exponentialRampToValueAtTime(380,t+.22);filter.Q.value=.82;
    env.gain.setValueAtTime(.80,t);env.gain.exponentialRampToValueAtTime(.001,t+.25);
    src.connect(filter).connect(env).connect(this.master!);
    src.onended=()=>{src.disconnect();env.disconnect();filter.disconnect();};
    src.start(t, .11);src.stop(t+.27);
    this.tone(122,0,.11,.35,49);
  }
}
