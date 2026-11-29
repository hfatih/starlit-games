import type { Settings } from './save.ts'

/** Small synthesized cues keep the game self contained and work offline. */
export class GardenAudio {
  private context:AudioContext|null=null
  private settings:Settings
  private ambience:GainNode|null=null
  private lastHit=-Infinity
  constructor(settings:Settings){this.settings={...settings}}
  setSettings(settings:Settings){
    this.settings={...settings}
    if(this.ambience){const now=this.context?.currentTime??0;this.ambience.gain.setTargetAtTime(settings.muted?0:settings.volume*.34,now,.12)}
    if(this.context)this.context.resume().catch(()=>{})
  }
  unlock(){
    if(typeof window==='undefined'||!('AudioContext'in window))return
    try{this.context??=new AudioContext();if(this.context.state==='suspended')void this.context.resume();this.startAmbience()}catch{this.context=null}
  }
  private startAmbience(){
    const ctx=this.context;if(!ctx||this.ambience)return
    const output=ctx.createGain();output.gain.value=this.settings.muted?0:this.settings.volume*.34;output.connect(ctx.destination);this.ambience=output
    const samples=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),data=samples.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=(Math.random()-.5)*.12
    const rain=ctx.createBufferSource();rain.buffer=samples;rain.loop=true
    const rainFilter=ctx.createBiquadFilter();rainFilter.type='lowpass';rainFilter.frequency.value=1350
    const rainGain=ctx.createGain();rainGain.gain.value=.20;rain.connect(rainFilter);rainFilter.connect(rainGain);rainGain.connect(output);rain.start()
    const vent=ctx.createOscillator(),ventFilter=ctx.createBiquadFilter(),ventGain=ctx.createGain()
    vent.type='sine';vent.frequency.value=56;ventFilter.type='lowpass';ventFilter.frequency.value=145;ventGain.gain.value=.14;vent.connect(ventFilter);ventFilter.connect(ventGain);ventGain.connect(output);vent.start()
  }
  cue(kind:'plant-needle'|'plant-fern'|'plant-mushroom'|'upgrade'|'sell'|'wave'|'hit'|'escape'|'phase'|'win'|'loss'|'mirror'){
    if(this.settings.muted||this.settings.volume<=0)return
    this.unlock();const ctx=this.context;if(!ctx)return
    if(kind==='hit'){if(ctx.currentTime-this.lastHit<.14)return;this.lastHit=ctx.currentTime}
    const now=ctx.currentTime,master=ctx.createGain();master.gain.setValueAtTime(this.settings.volume*.14,now);master.gain.exponentialRampToValueAtTime(.0001,now+.32);master.connect(ctx.destination)
    const notes:Record<typeof kind,number[]>={
      'plant-needle':[440,660],'plant-fern':[392,523],'plant-mushroom':[330,494,660],
      upgrade:[392,523,784],sell:[350,262],wave:[294,440],hit:[620],escape:[180],phase:[155,207,311],win:[392,494,587,784],loss:[294,220],mirror:[440,554],
    }
    for(const [i,hz]of notes[kind].entries()){
      const osc=ctx.createOscillator(),gain=ctx.createGain(),start=now+i*.075
      osc.type=kind==='hit'?'triangle':'sine';osc.frequency.setValueAtTime(hz,start);gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(1,start+.012);gain.gain.exponentialRampToValueAtTime(.001,start+.20)
      osc.connect(gain);gain.connect(master);osc.start(start);osc.stop(start+.21)
    }
  }
  dispose(){this.ambience?.disconnect();this.ambience=null;void this.context?.close();this.context=null}
}
