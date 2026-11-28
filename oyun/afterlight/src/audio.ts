const sounds:Record<string,[number,number,number,number,number]> = {
  foot:[.16,370,55,.18,.92], wet:[.23,805,58,.16,.88], land:[.26,183,43,.28,1.2],
  loot:[.47,1638,70,.18,2.5], build:[.42,916,89,.30,1.8], craft:[.51,1020,147,.18,2.2],
  door:[.37,585,72,.17,3.8], ui:[.17,1910,510,.08,4],
  melee:[.20,589,53,.24,2.1], bow:[.23,1914,109,.24,2], pistol:[.28,1682,64,.62,1],
  shotgun:[.42,997,43,.71,.85], rifle:[.32,1198,89,.59,1.3], reload:[.42,2211,108,.19,2],
  hurt:[.27,211,50,.42,1.1], infected:[.68,341,66,.25,2.8], attack:[.31,449,53,.29,2.1],
  alarm:[1.1,710,174,.29,6], thunder:[1.96,171,35,.54,1.3], radio:[.77,2822,619,.22,1.3],
  horn:[.46,772,204,.43,8], pain:[.28,392,79,.21,1.7], water:[.54,893,262,.19,1.1],
  bird:[.41,3210,1341,.063,5], click:[.12,2502,118,.14,1.6],
};
export class Audio {
  private context:AudioContext|null=null;
  private master?:GainNode;
  private ambient?:GainNode;
  private filter?:BiquadFilterNode;
  private engine?:OscillatorNode;
  private engineMix?:GainNode;
  private noise?:AudioBuffer;
  private volume=.62;
  private enabled=false;
  next=5;
  async start() {
    if(!this.context){
      this.context=new AudioContext();
      const c=this.context;
      this.master=c.createGain();
      this.master.gain.value=this.volume;
      this.master.connect(c.createDynamicsCompressor()).connect(c.destination);
      this.noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate);
      const samples=this.noise.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
      const wash=c.createBufferSource();wash.buffer=this.noise;wash.loop=true;wash.start();
      this.filter=c.createBiquadFilter();this.filter.type='lowpass';this.filter.frequency.value=510;
      this.ambient=c.createGain();this.ambient.gain.value=.0001;
      wash.connect(this.filter).connect(this.ambient).connect(this.master);
      this.engine=c.createOscillator();this.engine.type='triangle';this.engine.frequency.value=32;
      this.engineMix=c.createGain();this.engineMix.gain.value=0;
      this.engine.connect(this.engineMix).connect(this.master);this.engine.start();
    }
    if(this.context.state==='suspended')await this.context.resume();
  }
  setVolume(volume:number) {this.volume=volume;if(this.context)this.master?.gain.setTargetAtTime(volume,this.context.currentTime,.06);}
  play(enabled:boolean) {this.enabled=enabled;if(this.context&&!enabled){this.ambient?.gain.setTargetAtTime(.0001,this.context.currentTime,.13);this.engineMix?.gain.setTargetAtTime(0,this.context.currentTime,.13);}}
  cue(id:string,x?:number,z?:number,loud=1){
    const c=this.context,w=sounds[id];
    if(!c||!w||c.state!=='running')return;
    const [duration,f,hz,volume,q]=w,t=c.currentTime;
    const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();
    source.buffer=this.noise!;source.playbackRate.value=.86+Math.random()*.27;
    filter.type='bandpass';filter.frequency.setValueAtTime(f,t);filter.frequency.exponentialRampToValueAtTime(Math.max(35,f*.43),t+duration);filter.Q.value=q;
    source.connect(filter).connect(gain);
    const tone=c.createOscillator(),tg=c.createGain();
    tone.type=['horn','alarm','infected'].includes(id)?'sawtooth':'sine';
    tone.frequency.setValueAtTime(hz*1.2,t);tone.frequency.exponentialRampToValueAtTime(hz,t+duration);
    tg.gain.value=['foot','land','wet','radio','loot'].includes(id)?.035:.23;
    tone.connect(tg).connect(gain);
    gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(volume*loud,t+.013);gain.gain.exponentialRampToValueAtTime(.001,t+duration);
    if(x!==undefined&&z!==undefined){
      const p=c.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=3;p.rolloffFactor=1.2;
      p.positionX.value=x;p.positionY.value=.9;p.positionZ.value=z;
      gain.connect(p).connect(this.master!);
    } else gain.connect(this.master!);
    source.start(t,Math.random()*.55,duration);
    tone.start(t);tone.stop(t+duration);
  }
  update(time:number,x:number,y:number,z:number,yaw:number,indoor:boolean,wet:number,wind:number,speed:number|null){
    if(!this.context||!this.enabled)return;
    const c=this.context,l=c.listener;
    l.positionX.value=x;l.positionY.value=y;l.positionZ.value=z;l.forwardX.value=-Math.sin(yaw);l.forwardZ.value=-Math.cos(yaw);l.upY.value=1;
    this.ambient?.gain.setTargetAtTime((.021+wet*.19+wind*.078)*(indoor?.50:1),c.currentTime,.48);
    this.filter?.frequency.setTargetAtTime(indoor?225:470+wet*1840,c.currentTime,.57);
    this.engineMix?.gain.setTargetAtTime(speed===null?0:.12+Math.min(.15,Math.abs(speed)*.01),c.currentTime,.14);
    this.engine?.frequency.setTargetAtTime(34+Math.abs(speed||0)*4.8,c.currentTime,.12);
    if(time>this.next){
      this.next=time+7+Math.random()*10;
      if(wet<.26&&!indoor)this.cue('bird',x+(Math.random()-.5)*21,z+6,.67);
    }
  }
}
