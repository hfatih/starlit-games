import { makeTerrain, type WorldRequest, type WorldResponse } from './terrain';
self.addEventListener('message', (event:MessageEvent<WorldRequest>) => {
  const job=event.data;
  const mesh=makeTerrain(job.key,job.cx,job.cz,job.res);
  const response:WorldResponse={...job,mesh};
  (self as unknown as DedicatedWorkerGlobalScope).postMessage(response,[mesh.vertices.buffer,mesh.normals.buffer,mesh.colors.buffer,mesh.indices.buffer]);
});
