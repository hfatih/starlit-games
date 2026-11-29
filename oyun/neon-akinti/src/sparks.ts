import { BufferAttribute, BufferGeometry, LineBasicMaterial, LineSegments, Vector3 } from 'three';

export class Sparks {
  private readonly count = 12;
  private readonly origins = new Float32Array(3 * this.count);
  private readonly velocities = new Float32Array(3 * this.count);
  private readonly positions = new Float32Array(6 * this.count);
  private readonly buffer = new BufferAttribute(this.positions, 3);
  private age = 1;
  readonly lines = new LineSegments(new BufferGeometry(), new LineBasicMaterial({ color:0xffc077, transparent:true, opacity:.85, depthWrite:false }));
  constructor() {
    this.lines.geometry.setAttribute('position', this.buffer);
    this.lines.frustumCulled = false;
    this.lines.visible = false;
  }
  burst(origin: Vector3, yaw: number, side: number) {
    this.age = 0;
    const sign = Math.sign(side);
    for (let j=0; j<this.count; j++) {
      const i=j*3;
      this.origins[i]=origin.x-Math.cos(yaw)*sign*1.22;
      this.origins[i+1]=origin.y-.12;
      this.origins[i+2]=origin.z+Math.sin(yaw)*sign*1.22;
      const v=3+Math.random()*9;
      this.velocities[i]=-Math.sin(yaw)*v+(Math.random()-.5)*2;
      this.velocities[i+1]=1+Math.random()*4;
      this.velocities[i+2]=-Math.cos(yaw)*v+(Math.random()-.5)*2;
    }
  }
  update(dt: number) {
    this.age+=dt;
    this.lines.visible=this.age<.29;
    if (!this.lines.visible) return;
    for (let j=0;j<this.count;j++) {
      for(let end=0;end<2;end++) {
        const t=Math.max(0,this.age-end*.027);
        for(let axis=0;axis<3;axis++) this.positions[j*6+end*3+axis]=this.origins[j*3+axis]+this.velocities[j*3+axis]*t-(axis===1?10*t*t:0);
      }
    }
    this.buffer.needsUpdate=true;
  }
}
