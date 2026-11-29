// The village is assembled from original geometry. Repeating timbers, foliage,
// roof tiles and stones share a small number of GPU draw calls.
export function seeded(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function buildKit(T, parent) {
  const buckets = new Map();
  const shape = {
    box: new T.BoxGeometry(1, 1, 1),
    roof: gableGeometry(T),
    cone: new T.ConeGeometry(1, 1, 8),
    pine: new T.ConeGeometry(1, 1, 9),
    cylinder: new T.CylinderGeometry(1, 1, 1, 12),
    tapered: new T.CylinderGeometry(.78, 1, 1, 8),
    rock: new T.IcosahedronGeometry(1, 0),
    leaf: new T.IcosahedronGeometry(1, 1),
    grass: grassGeometry(T),
  };
  const matrix = new T.Object3D();
  const tint = new T.Color();
  const solid = new T.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
  const foliage = new T.MeshLambertMaterial({ color: 0xffffff, flatShading: true, side: T.DoubleSide });
  function put(key, x, y, z, sx, sy, sz, color, rx = 0, ry = 0, rz = 0) {
    let records = buckets.get(key);
    if (!records) buckets.set(key, records = []);
    matrix.position.set(x, y, z);
    matrix.rotation.set(rx, ry, rz);
    matrix.scale.set(sx, sy, sz);
    matrix.updateMatrix();
    records.push(matrix.matrix.clone(), color);
  }
  const box = (...args) => put('box', ...args);
  function beam(x1,y1,z1,x2,y2,z2,width,depth,color) {
    const delta = new T.Vector3(x2-x1,y2-y1,z2-z1);
    matrix.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);
    matrix.quaternion.setFromUnitVectors(new T.Vector3(0,1,0), delta.clone().normalize());
    matrix.scale.set(width,delta.length(),depth);
    matrix.updateMatrix();
    if (!buckets.has('box')) buckets.set('box',[]);
    buckets.get('box').push(matrix.matrix.clone(), color);
  }
  function finish() {
    const meshes = [];
    for (const [key, records] of buckets) {
      const mesh = new T.InstancedMesh(shape[key], key === 'grass' ? foliage : solid, records.length / 2);
      for (let i = 0; i < records.length; i += 2) {
        mesh.setMatrixAt(i / 2, records[i]);
        mesh.setColorAt(i / 2, tint.set(records[i + 1]));
      }
      mesh.castShadow = key !== 'grass';
      mesh.receiveShadow = true;
      mesh.computeBoundingSphere();
      parent.add(mesh);
      meshes.push(mesh);
    }
    return meshes;
  }
  function release() {
    for (const geometry of Object.values(shape)) geometry.dispose();
    solid.dispose();
    foliage.dispose();
  }
  return {put, box, beam, finish, release};
}

function gableGeometry(T) {
  // A closed triangular prism with ridge parallel to Z.
  const a = [-.5,0,.5], b = [.5,0,.5], c = [0,1,.5];
  const d = [-.5,0,-.5], e = [.5,0,-.5], f = [0,1,-.5];
  const points = [a,b,c,e,d,f,d,a,c,d,c,f,b,e,f,b,f,c,d,e,b,d,b,a];
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
  g.computeVertexNormals();
  return g;
}

function grassGeometry(T) {
  const points = [
    -.4,0,0,-.26,0,.04,-.48,.72,.04,
    -.17,0,.05,.02,0,0,-.20,1,.04,
    .05,0,0,.22,0,-.04,.36,.80,-.12,
    -.04,0,-.18,.12,0,-.14,.02,.62,-.32,
  ];
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.computeVertexNormals();
  return g;
}

export function sign(T, parent, x, y, z, width, height, title, bg = '#24453b', fg = '#f9e7c2', yaw = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = Math.max(70,Math.round(640 * height / width));
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  const margin = canvas.height * .095;
  ctx.strokeStyle = fg;
  ctx.globalAlpha = .69;
  ctx.lineWidth = Math.max(1.5,canvas.height * .014);
  ctx.strokeRect(margin,margin,canvas.width-2*margin,canvas.height-2*margin);
  ctx.globalAlpha = 1;
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold ' + Math.round(canvas.height * .50) + 'px Georgia, serif';
  ctx.fillText(title,canvas.width/2,canvas.height*.53,canvas.width-4*margin);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  const mesh = new T.Mesh(new T.PlaneGeometry(width,height), new T.MeshLambertMaterial({map:tex}));
  mesh.position.set(x,y,z);
  mesh.rotation.y = yaw;
  parent.add(mesh);
  return mesh;
}
