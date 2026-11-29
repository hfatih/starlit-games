// Small, vertex-coloured meshes share one material. Each rigid part is a single draw.
export function farmArt(T) {
  const geometry = {}
  const opaque = new T.MeshStandardMaterial({vertexColors:true, roughness:.9, flatShading:true})
  const grip = opaque.clone()
  grip.depthTest = false
  grip.depthWrite = false
  grip.fog = false
  const cube = new T.BoxGeometry(1,1,1)
  const sphere = new T.IcosahedronGeometry(.5,0)
  const rounded = new T.IcosahedronGeometry(.5,1)
  const stem = new T.CylinderGeometry(.5,.5,1,8)
  const cone = new T.ConeGeometry(.5,1,7)
  const frustum = new T.CylinderGeometry(.32,.5,1,8)
  const torus = new T.TorusGeometry(.36,.14,6,16)
  for (const [k,g] of Object.entries({cube,sphere,rounded,stem,cone,frustum,torus})) geometry[k]=g.index?g.toNonIndexed():g
  const neutral = '#e3d9ac'
  const wood = '#99613b'
  const dark = '#303d3b'
  const steel = '#a8b9b0'
  const leaf = '#53844b'
  const tmp = new T.Vector3(), n = new T.Vector3(), scale = new T.Vector3(), point = new T.Vector3(), rotation = new T.Quaternion(), euler = new T.Euler(), matrix = new T.Matrix4(), normals = new T.Matrix3()
  const colors = new Map()
  function batch(material=opaque) {
    const positions=[], faces=[], tint=[]
    function part(kind,x,y,z,w,h,d,color,rx=0,ry=0,rz=0) {
      if(!colors.has(color)) colors.set(color,new T.Color(color))
      const c=colors.get(color), shape=geometry[kind]
      matrix.compose(point.set(x,y,z),rotation.setFromEuler(euler.set(rx,ry,rz)),scale.set(w,h,d))
      normals.getNormalMatrix(matrix)
      const p=shape.attributes.position, norm=shape.attributes.normal
      for(let i=0;i<p.count;i++){
        tmp.fromBufferAttribute(p,i).applyMatrix4(matrix)
        n.fromBufferAttribute(norm,i).applyNormalMatrix(normals)
        positions.push(tmp.x,tmp.y,tmp.z)
        faces.push(n.x,n.y,n.z)
        tint.push(c.r,c.g,c.b)
      }
    }
    function mesh() {
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
      g.setAttribute('normal',new T.Float32BufferAttribute(faces,3))
      g.setAttribute('color',new T.Float32BufferAttribute(tint,3))
      g.computeBoundingSphere()
      const model = new T.Mesh(g,material)
      model.castShadow=material===opaque
      model.receiveShadow=material===opaque
      if(material===grip) model.renderOrder=20
      return model
    }
    return {part,mesh}
  }
  const groundColor=['#806647','#765738','#826447','#70543b']
  function field(plot) {
    const b=batch(), p=b.part
    const moist=plot.moisture>46
    const soil=plot.tilled||plot.crop
    p('cube',0,.032,0,2.57,.07,2.56,soil?(moist?'#694a32':'#93704b'):'#8f8356')
    for(let r=0;r<5;r++){
      const x=(r-2)*.48
      p('rounded',x,.065,0,.43,.12,2.53,soil?(moist?'#695039':groundColor[r%4]):'#91865b')
      if(soil) p('cube',x+.19,.069,0,.035,.025,2.39,moist?'#55412d':'#85603f')
    }
    if(!soil||plot.weeds>.08) {
      for(let i=0;i<10;i++) {
        const x=Math.sin(i*38.3+5)*1.1,z=Math.cos(i*24.4)*1.02
        p('cone',x,.13,z,.09,.18,.1,'#809747',0,i%4,.2)
        p('cone',x+.04,.12,z,.08,.16,.09,'#758548',0,i%7,-.3)
      }
    }
    if(plot.id===0||plot.id==='p0'||plot.id==='plot-0'){
      p('cube',-1.08,.24,1.15,.06,.45,.06,'#957348',0,0,.11)
      p('cube',-1.1,.39,1.15,.31,.13,.045,'#d6bc80',0,0,.11)
    }
    return b.mesh()
  }
  const grains=new Set(['wheat','barley','rice','oat','rye','corn'])
  const fruitTrees=new Set(['apple','pear','peach','cherry'])
  const headCrops=new Set(['lettuce','cabbage','broccoli','cauliflower','pumpkin','melon','watermelon','sugar_beet','cabbage','onion','garlic'])
  function plants(plot, entry) {
    const b=batch(),p=b.part, t=plot.growth, big=t>=.97, mid=t>=.4
    const id=plot.crop, col=entry?.color||'#d08b4e'
    const maturity=t<.22?.23:t<.4?.48:t<.72?.72:t<.97?.88:1
    const tree=fruitTrees.has(id), count=tree?2:3
    for(let i=0;i<count;i++) for(let j=0;j<count;j++) {
      const x=(i-(count-1)/2)*(tree?1.13:.7)+Math.sin(i*3+j*5)*.06
      const z=(j-(count-1)/2)*(tree?1.13:.7)+Math.sin(j*4+i*2)*.05
      const s=maturity*(.89+.13*Math.cos(i*3+j*2)), y=.08
      if(grains.has(id)) {
        for(let stalk=0;stalk<3;stalk++){
          const sx=x+(stalk-1)*.092, sz=z+Math.sin(stalk*2)*.075, h=s*(id==='corn'?1.45:1.07)*(1-.1*(stalk%2))
          p('stem',sx,y+h*.5,sz,.023,h,.023,big?'#ccad61':'#6e944b',0,0,(stalk-1)*.04)
          p('sphere',sx-.05*s,y+h*.36,sz,.09*s,h*.45,.075*s,big?'#ae9c54':'#71914d',0,0,.38)
          p('sphere',sx+.065*s,y+h*.55,sz,.095*s,h*.43,.07*s,big?'#d3b86f':'#71974a',0,0,-.43)
          if(mid) {
            p('frustum',sx,y+h,sz,.11*s,.25*s,.1*s,big?col:'#acc16a',0,0,-.14)
            p('cone',sx+.02*s,y+h+.14*s,sz,.065*s,.11*s,.06*s,big?'#eed08a':'#acc476')
          }
        }
      } else if(tree) {
        p('stem',x,y+.36*s,z,.12*s,.78*s,.13*s,wood)
        p('rounded',x,y+.96*s,z,.8*s,.9*s,.8*s,'#447844')
        p('sphere',x-.17*s,y+1.23*s,z,.5*s,.44*s,.6*s,'#658e4b')
        if(big) for(let f=0;f<5;f++)p('rounded',x+Math.cos(f*1.3)*.32*s,y+(.85+.2*(f%2))*s,z+Math.sin(f*1.3)*.31*s,.15,.15,.15,col)
      } else if(headCrops.has(id)) {
        for(let f=0;f<5;f++) {
          const a=f*1.256
          p('sphere',x+Math.sin(a)*.12*s,y+.12*s,z+Math.cos(a)*.12*s,.22*s,.3*s,.2*s,f%2?leaf:'#709448',Math.cos(a)*.65,a,-Math.sin(a)*.65)
        }
        p('rounded',x,y+.19*s,z,.41*s,.37*s,.41*s,big?col:'#689153')
        if(big)p('stem',x,y+.39*s,z,.045,.1,.04,leaf,0,0,.17)
      } else {
        const h=s*(id==='sunflower'?1.2:.57)
        p('stem',x,y+h*.5,z,.045*s,h,.045*s,leaf)
        for(let f=0;f<4;f++) {
          const a=f*1.75
          p('sphere',x+Math.sin(a)*.112*s,y+(f+2)*h*.13,z+Math.cos(a)*.112*s,.15*s,.32*s,.14*s,f%2?'#78a350':leaf,Math.cos(a)*.7,a,-Math.sin(a)*.7)
        }
        if(mid) {
          if(id==='sunflower') {
            p('rounded',x,y+h,z,.29*s,.29*s,.12*s,big?'#e6ae39':'#93a447')
            p('rounded',x,y+h,z+.055*s,.14*s,.145*s,.065*s,'#795c31')
          } else {
            for(let f=0;f<3;f++)p('rounded',x+Math.sin(f*2.1)*.12*s,y+h*(.65+.16*(f%2)),z+Math.cos(f*2.1)*.125*s,.15*s,.19*s,.15*s,big?col:'#8aa25a')
          }
        }
      }
    }
    return b.mesh()
  }
  function animal(species, index=0) {
    const b=batch(),p=b.part
    const bird=['chicken','duck','goose'].includes(species)
    if(bird) {
      const duck=species!=='chicken', goose=species==='goose', bodyColor=duck?(goose?'#eae4cb':'#9f7950'):(index%2?'#af764b':'#e7dac2')
      p('rounded',0,.42,0,.43,.44,.6,bodyColor)
      p('sphere',0,.49,.24,.34,.27,.38,bodyColor,.47)
      p('rounded',0,goose?.78:.65,-.22,.24,.27,.23,species==='duck'?'#367662':bodyColor)
      if(goose)p('stem',0,.63,-.21,.15,.34,.14,bodyColor,-.13)
      p('cone',0,goose?.76:.62,-.365,duck?.13:.115,.19,.089,'#e3ac51',-Math.PI/2)
      if(!duck){p('rounded',0,.79,-.205,.09,.12,.17,'#b34c3a');p('sphere',0,.57,-.29,.08,.12,.09,'#b54a3a')}
      for(const k of [-1,1]) {
        p('sphere',k*.109,goose?.81:.68,-.257,.038,.039,.034,dark)
        p('rounded',k*.18,.43,0,.13,.26,.4,duck?'#7c7153':'#c3ab85',-.25)
        p('stem',k*.083,.17,0,.032,.22,.032,'#ae8553')
        p('cube',k*.083,.063,-.03,.075,.03,.14,'#cf9952')
      }
    } else if(species==='bee'||species==='bees'){
      for(let i=0;i<3;i++) p('cube',0,.25+i*.19,0,.66,.17,.57,i%2?'#d6a656':'#b88f50')
      p('cube',0,.74,0,.76,.10,.67,'#769384')
      p('cube',0,.32,-.29,.32,.04,.06,'#5b4630')
      p('cube',0,.10,0,.62,.2,.54,wood)
    } else if(species==='rabbit'){
      p('rounded',0,.26,0,.4,.43,.53,'#ad9c88')
      p('rounded',0,.41,-.23,.29,.31,.31,'#baaa96')
      for(const k of [-1,1]){
        p('rounded',k*.063,.66,-.19,.094,.34,.08,'#ad9c88',-.13,0,-k*.07)
        p('rounded',k*.063,.66,-.224,.044,.25,.036,'#c99791',-.13,0,-k*.07)
        p('sphere',k*.117,.45,-.31,.038,.04,.036,dark)
      }
      p('sphere',0,.30,.29,.18,.18,.18,'#e5d8c1')
    } else {
      const cow=species==='cow', pig=species==='pig', horse=species==='horse', sheep=species==='sheep'
      const h=horse?1.18:cow?.96:pig?.49:.68, len=horse?1.8:cow?1.64:pig?.98:1.08
      const c=cow?'#dfd6b8':horse?'#9b6042':pig?'#cf9584':sheep?'#d6d2ba':'#bfa587'
      p('rounded',0,h,0,len*.52,len*.53,len,c)
      if(cow) for(const k of [-1,1]) {
        p('rounded',k*.325,h+.12,.13,.15,.43,.54,'#584c41',-.15)
        p('rounded',k*.33,h+.02,-.32,.15,.32,.36,'#54493e')
      }
      if(sheep) for(let i=0;i<5;i++)p('sphere',Math.sin(i*2)*.18,h+.14,Math.cos(i*2)*.30,.43,.38,.42,'#e0d9bd')
      for(const k of [-1,1])for(const j of [-1,1]){
        const l=h*.84
        p('frustum',k*len*.157,l*.54,j*len*.295,.15,l,.16,pig?'#bd8379':horse?'#78503b':c)
        p('rounded',k*len*.157,.08,j*len*.295-.025,.14,.14,.18,pig?'#825d53':'#4d4639')
      }
      const hy=h+(horse?.55:.2), hz=-len*.48
      p('rounded',0,(h+hy)/2,hz+.09,len*.30,horse?.85:.5,len*.34,c,-.35)
      p('rounded',0,hy,hz-.10,len*.32,len*.35,len*.42,c)
      p('rounded',0,hy-.09,hz-len*.24,len*.28,len*.20,len*.23,cow||pig?'#c99a86':horse?'#594b3c':'#9d8b73')
      for(const k of [-1,1]){
        p('sphere',k*len*.15,hy+.035,hz-.18,.05,.052,.055,'#322f27')
        p('sphere',k*len*.16,hy+len*.12,hz+.04,len*.19,len*.12,len*.12,c,0,0,k*.35)
        if(cow||species==='goat')p('cone',k*len*.085,hy+len*.2,hz+.02,.078,.20,.075,'#dbcdad',-.17,0,k*.25)
      }
      if(horse){
        p('rounded',0,hy+.09,hz+.10,.18,.46,.56,'#554437',-.6)
        p('rounded',0,h-.13,len*.49,.22,.78,.23,'#584737',-.20)
      }else if(!sheep)p('stem',0,h-.08,len*.47,.07,.42,.07,c,-.48)
    }
    return b.mesh()
  }
  function person(index=0) {
    const b=batch(),p=b.part, skin=['#b58464','#bf9270','#986e55'][index%3], shirt=['#7d9a80','#a9724d','#6d8da1','#bb9253'][index%4]
    for(const k of [-1,1]){
      p('frustum',k*.094,.41,0,.155,.60,.18,'#4c5b54')
      p('rounded',k*.094,.105,-.033,.195,.18,.28,'#594536')
      p('rounded',k*.234,1.09,0,.18,.37,.20,shirt,0,0,k*.10)
      p('rounded',k*.241,.83,-.008,.12,.25,.14,skin)
    }
    p('frustum',0,.98,0,.45,.55,.29,shirt)
    p('cube',0,.89,-.139,.225,.25,.045,'#4f6865')
    p('cube',0,.77,0,.38,.059,.28,'#68513c')
    p('rounded',0,1.44,0,.33,.39,.32,skin)
    p('rounded',0,1.45,-.153,.088,.10,.07,skin)
    p('rounded',0,1.53,.04,.34,.27,.31,'#5b4537')
    for(const k of [-1,1])p('sphere',k*.068,1.465,-.143,.025,.025,.015,dark)
    p('stem',0,1.606,0,.49,.043,.44,index%2?'#7d6850':'#c1a36a')
    p('frustum',0,1.685,0,.32,.13,.32,index%2?'#8b775a':'#ceb279')
    p('stem',0,1.636,0,.316,.038,.314,'#675740')
    return b.mesh()
  }
  function vehicle(type='tractor') {
    const truck=/truck|pickup|trailer|forklift/i.test(type)
    const b=batch(),p=b.part, frame=new T.Group()
    const c=truck?'#759c9e':/heavy|large|harvest|seeder/i.test(type)?'#aa7c42':'#62816a'
    p('cube',0,.63,0,1.08,.27,2.42,'#404b43')
    p('cube',0,.966,-.64,1.04,.60,1.44,c)
    p('cube',0,1.295,-.65,.96,.095,1.31,truck?'#8eafb0':'#819a70')
    p('cube',0,.97,-1.377,.77,.38,.052,'#374540')
    for(let k=-3;k<=3;k++)p('cube',k*.092,.97,-1.415,.026,.31,.029,'#a4b0a0')
    for(const k of [-1,1]){
      p('rounded',k*.425,1.23,-1.364,.155,.14,.07,'#e5d49a')
      p('cube',k*.63,1.095,.56,.46,.11,1.03,c)
      p('cube',k*.55,1.705,.78,.058,1.24,.061,'#465648')
      p('cube',k*.63,.67,.07,.25,.07,.42,'#889385')
    }
    p('cube',0,2.36,.51,1.52,.105,1.24,c)
    p('cube',0,2.43,.51,1.42,.05,1.17,'#a4ad81')
    p('cube',0,1.05,.43,.57,.13,.54,'#584c3d')
    p('cube',0,1.255,.70,.57,.37,.115,'#594f41',-.14)
    p('stem',-.36,1.70,-.70,.091,.75,.091,'#414a40')
    p('frustum',-.36,2.11,-.70,.12,.12,.12,'#535c51')
    p('stem',0,1.255,-.02,.069,.45,.069,'#424b42',-.45)
    p('torus',0,1.45,.02,.38,.38,.38,'#3c4239',-1.03)
    p('cube',0,.60,-1.50,1.32,.16,.18,'#979c87')
    if(truck) {
      p('cube',0,1.12,.94,1.26,.14,.91,c)
      for(const k of [-1,1]) p('cube',k*.59,1.35,.94,.065,.38,.91,c)
      p('cube',0,1.35,1.38,1.21,.38,.06,c)
    }
    if(type==='waterTruck'){
      p('stem',0,1.47,.83,.94,1.54,.94,'#9daea4',Math.PI/2)
      for(const z of [.27,1.34])p('stem',0,1.47,z,.99,.085,.99,'#697d74',Math.PI/2)
      p('stem',0,1.98,.88,.24,.09,.24,'#556f63')
    }else if(type==='seeder'){
      p('frustum',0,1.53,1.03,1.17,1.12,.89,'#b28b48')
      p('cube',0,2.10,1.03,1.20,.08,.93,'#d5b36a')
    }else if(type==='forklift'){
      for(const k of [-1,1]){
        p('cube',k*.39,1.08,-1.47,.095,2.06,.13,'#49514c')
        p('cube',k*.39,.23,-1.94,.14,.07,1.02,'#888e85')
      }
      p('cube',0,1.85,-1.47,.84,.13,.13,'#4d5650')
    }else if(type==='harvester'){
      p('cube',0,.48,-1.66,3.10,.40,.51,'#b79a54')
      for(let i=-5;i<=5;i++)p('cone',i*.276,.38,-2.10,.17,.51,.14,'#b6b6a4',-Math.PI/2)
      p('stem',0,.77,-1.81,.10,3.18,.10,'#615950',0,0,Math.PI/2)
    }else if(type==='truck'){
      p('cube',0,1.72,1.02,1.4,1.22,1.38,'#91aba0')
    }
    frame.add(b.mesh())
    const wheels=[]
    for(const k of [-1,1])for(const rear of [0,1]){
      const w=batch(),q=w.part, radius=rear?.64:.425
      q('stem',0,0,0,radius*1.99,.26,radius*1.99,'#343c35',0,0,Math.PI/2)
      for(let n=0;n<12;n++){
        const a=n*Math.PI/6
        q('cube',0,Math.cos(a)*radius*.98,Math.sin(a)*radius*.98,.31,.061,.14,'#41483e',a)
      }
      q('stem',k*.142,0,0,radius*1.06,.047,radius*1.06,'#b9b18a',0,0,Math.PI/2)
      q('stem',k*.177,0,0,radius*.48,.06,radius*.48,c,0,0,Math.PI/2)
      const wheel=w.mesh();wheel.position.set(k*(rear?.69:.62),radius,rear?.72:-.91);frame.add(wheel);wheels.push(wheel)
    }
    frame.userData.wheels=wheels
    return frame
  }
  function implement(type){
    const b=batch(),p=b.part
    p('cube',0,.40,1.53,.14,.15,.62,'#77786a')
    p('cube',0,.39,1.84,2.13,.11,.14,'#8c6547')
    if(type==='sprayer'){
      p('cube',0,.51,1.85,3.69,.07,.085,'#839b8e')
      for(let i=-3;i<=3;i++)p('frustum',i*.48,.43,1.85,.095,.09,.09,'#ab9d68')
    }else if(type==='seeder'){
      for(const k of [-1,0,1]){
        p('frustum',k*.67,.70,1.85,.56,.52,.38,'#ab8a4a')
        p('stem',k*.67,.29,1.85,.105,.40,.10,'#747d70')
      }
    }else{
      for(let i=-3;i<=3;i++){
        p('cube',i*.285,.24,1.89,.054,.38,.075,'#737c71',.36)
        p('cube',i*.285,.09,2.03,type==='harvester'?.20:.12,.06,.175,'#aaad99')
      }
    }
    return b.mesh()
  }
  function produce(species){
    const b=batch(),p=b.part
    if(species==='chicken'||species==='duck'){
      p('torus',0,.087,0,.39,.39,.27,'#a28750',Math.PI/2)
      for(const k of [-1,1])p('rounded',k*.057,.11,k*.026,.105,.14,.103,'#e2cba2',0,0,k*.21)
    }else{
      p('frustum',0,.19,0,.33,.32,.30,'#a3aca1')
      p('stem',0,.34,0,.255,.034,.245,'#d5d0a9')
      p('torus',0,.37,0,.29,.26,.13,'#7b887d')
    }
    return b.mesh()
  }
  function building(type) {
    const b=batch(),p=b.part
    if(type==='fishpond'){
      p('cube',0,.12,0,3.4,.23,3.1,'#8c8165')
      p('cube',0,.247,0,3.1,.032,2.8,'#71a8a7')
      for(const k of [-1,1]){p('rounded',k*.81,.27,-.42,.53,.03,.21,'#9cbcad');p('rounded',k*.83,.27,.7,.48,.025,.13,'#a2c6b6')}
    }else if(type==='composter'){
      p('rounded',0,.37,0,2.13,.81,1.91,'#69553c')
      for(const k of [-1,1])for(let i=0;i<4;i++){p('cube',k*1.03,.13+.18*i,0,.14,.14,2.12,'#9a805d');p('cube',0,.13+.18*i,k*1.04,2.08,.14,.13,'#a78b64')}
    }else if(/irrigation|sprinkler/.test(type)){
      p('stem',0,.58,0,.12,1.15,.12,steel)
      p('cube',0,1.14,0,1.34,.10,.09,'#8b9e92')
      for(const k of [-1,1])p('frustum',k*.61,1.21,0,.14,.15,.14,'#aa9162')
    } else if(/tower|silo/.test(type)) {
      p('stem',0,1.60,0,2.4,3.2,2.4,'#a6aca0')
      p('cone',0,3.55,0,2.6,.79,2.6,'#74887e')
      for(let i=0;i<4;i++)p('stem',0,.42+i*.76,0,2.44,.055,2.44,'#788b81')
    } else if(/fence/.test(type)){
      for(const k of [-1,1])p('cube',k*1.17,.48,0,.13,.96,.13,wood)
      for(const y of [.31,.71])p('cube',0,y,0,2.4,.11,.09,'#b48c5a')
    } else if(/greenhouse|hydroponic|vertical/.test(type)) {
      p('cube',0,.06,0,3.34,.14,3.48,'#a79677')
      for(const k of [-1,0,1]){
        for(const j of [-1,1])p('cube',j*1.52,.9,k*1.62,.10,1.8,.10,'#a9b9a8')
        for(const j of [-1,1])p('cube',j*.78,2.11,k*1.62,1.67,.08,.095,'#cbd0b6',0,0,-j*.39)
      }
      for(const k of [-1,1]){
        p('cube',k*1.52,1.7,0,.11,.09,3.37,'#acb9a9')
        p('cube',k*1.52,.78,0,.07,.87,3.21,'#97b5a9')
        p('cube',k*.74,2.18,0,1.56,.06,3.25,'#b9cfc0',0,0,-k*.39)
      }
      p('cube',0,2.49,0,.1,.09,3.4,'#ccd4bd')
      p('cube',0,.6,-1.57,2.92,1.12,.075,'#acc6b6')
      for(const k of [-1,1])p('cube',k*.52,.86,1.62,.08,1.68,.085,'#b3c1ad')
    } else {
      const siding=/coop|barn|stable/.test(type)?'#a5654c':'#68847e'
      p('cube',0,.90,0,2.9,1.79,3.2,siding)
      for(let i=0;i<9;i++)p('cube',-1.36+i*.34,.91,1.61,.021,1.77,.031,'#53695c')
      for(const k of [-1,1]) {
        p('cube',k*.83,2.01,0,1.82,.13,3.61,'#475b56',0,0,-k*.36)
        p('cube',k*1.42,.93,1.62,.094,1.86,.09,neutral)
      }
      p('cube',0,.74,1.622,.77,1.47,.055,'#5e5846')
      p('cube',0,1.50,1.66,.9,.09,.07,neutral)
      for(const k of [-1,1])p('cube',k*.4,.75,1.66,.063,1.50,.07,neutral)
      p('cube',.21,.70,1.70,.07,.055,.039,'#d1b57b')
      p('cube',-.92,1.11,1.64,.45,.46,.06,neutral)
      p('cube',-.92,1.12,1.68,.35,.35,.027,'#869c93')
      p('cube',-.92,1.12,1.71,.045,.37,.025,neutral)
    }
    if(type==='mill'){
      p('stem',0,2.43,1.68,.19,.22,.19,'#746c52',Math.PI/2)
      for(let i=0;i<4;i++){
        const a=i*Math.PI/2+.51
        p('cube',-.56*Math.sin(a),2.43+.56*Math.cos(a),1.80,.07,1.22,.07,wood,0,0,a)
        p('cube',-.87*Math.sin(a),2.43+.87*Math.cos(a),1.86,.23,.47,.038,'#ccb78c',0,0,a)
      }
    }else if(type==='bakery'||type==='preserver'||type==='workshop'){
      p('cube',.84,2.27,-.74,.43,1.16,.39,'#a07962')
      p('cube',.84,2.87,-.74,.53,.12,.49,'#b68b6f')
    }else if(type==='warehouse'){
      for(const k of [-1,1])p('cube',k*1.2,.33,1.83,.58,.63,.53,'#ad916e')
    }
    return b.mesh()
  }
  function held(tool) {
    const b=batch(grip),p=b.part
    // Facing local negative Z, the sleeve leaves the bottom right of the frame.
    const skin='#bb9270'
    p('rounded',.035,-.109,.12,.138,.27,.29,'#758c79',-.39,0,.10)
    p('frustum',.010,-.012,.025,.116,.083,.125,'#8fa288',-.71)
    p('rounded',-.008,.014,-.027,.10,.115,.127,skin,-.60,0,-.17)
    p('rounded',-.049,.045,-.037,.042,.052,.088,'#c99e79',-.45,0,-.27)
    if(tool==='hoe'||tool==='harvest'){
      p('stem',-.025,.147,-.083,.042,.515,.042,'#aa8054',-.46,0,.11)
      p('frustum',-.043,.36,-.19,.06,.105,.058,'#697b70',-.46,0,.11)
      if(tool==='hoe'){
        p('cube',-.037,.38,-.244,.14,.046,.139,steel,.22)
        p('cube',-.035,.345,-.308,.143,.10,.035,'#8f9c91',-.22)
      }else{
        p('cube',.012,.404,-.194,.144,.04,.034,steel,0,0,.23)
        p('cube',.103,.443,-.195,.074,.028,.028,'#c5cec0',0,0,.73)
      }
    }else if(tool==='water'){
      p('frustum',-.101,-.025,-.089,.235,.202,.19,'#758f88',0,0,.02)
      p('stem',-.101,.069,-.089,.239,.016,.186,'#a5b5a1')
      p('stem',-.101,.077,-.089,.181,.012,.128,'#4a655e')
      p('frustum',-.17,.049,-.19,.072,.23,.071,'#8da195',-.76,0,.52)
      p('frustum',-.209,.123,-.266,.10,.066,.10,'#afbbab',-.84,0,.51)
      p('torus',-.02,.044,-.062,.13,.186,.13,'#9baea1',0,.38)
    }else if(tool==='seed'){
      p('cube',-.027,.083,-.082,.134,.199,.036,'#d6b477',-.27,0,.13)
      p('cube',-.035,.117,-.057,.113,.045,.007,'#53735c',-.27,0,.13)
      p('rounded',-.025,.055,-.054,.05,.065,.01,'#96734d',-.27,0,.13)
    }
    return b.mesh()
  }
  function disposeObject(obj) {
    obj?.traverse(c=>{if(c.isMesh) c.geometry.dispose()})
  }
  return {field,plants,animal,produce,person,vehicle,implement,building,held,disposeObject,dispose() {
    for(const g of new Set([...Object.values(geometry),cube,sphere,rounded,stem,cone,frustum,torus]))g.dispose()
    opaque.dispose();grip.dispose()
  }}
}
