import * as THREE from 'three';
import { createObjects } from './objects.js';
import { createField } from './field.js';
import graduates from './photos/class.webp';
import monday from './photos/monday.webp';

const stills = __STILLS__;
const photographs = {portrait20: graduates, portrait3: monday};
const subjects = { cover: 'crt', table: 'table', ie: 'ie', packages: 'packages', server: 'server', wreath: 'wreath', field: 'field', monday: 'field', portrait20: 'portrait20', portrait3: 'portrait3', horse: 'horse', glasses: 'glasses' };

export function createStage(visual) {
  const viewport = visual.querySelector('#viewport');
  const poster = visual.querySelector('img');
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-3, 3, 3, -3, .1, 80);
  const light = new THREE.DirectionalLight('#fff9ec', 2.05);
  light.position.set(-3.4, 9, 5.6);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  Object.assign(light.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  light.shadow.normalBias = .016;
  light.shadow.bias = -.0002;
  scene.add(light, new THREE.HemisphereLight('#fffaf0', '#ac9c85', 2.05));
  const fill = new THREE.DirectionalLight('#c1d5dd', .95);
  fill.position.set(6, 2, -3);
  scene.add(fill);
  // A large diffuse contact shadow grounds the tabletop miniatures without
  // cutting a hard silhouette at the edge of the transparent projection.
  const stamp = document.createElement('canvas');
  stamp.width = stamp.height = 128;
  const brush = stamp.getContext('2d');
  const penumbra = brush.createRadialGradient(64,64,3,64,64,64);
  penumbra.addColorStop(0,'rgba(65,53,34,.28)');
  penumbra.addColorStop(.5,'rgba(65,53,34,.17)');
  penumbra.addColorStop(.79,'rgba(65,53,34,.05)');
  penumbra.addColorStop(1,'rgba(65,53,34,0)');
  brush.fillStyle = penumbra;
  brush.fillRect(0,0,128,128);
  const shadowMap = new THREE.CanvasTexture(stamp);
  shadowMap.colorSpace = THREE.SRGBColorSpace;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false,toneMapped:false}));
  ground.rotation.x = -Math.PI / 2;
  ground.renderOrder = -1;
  scene.add(ground);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let gl;
  try {
    gl = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    gl.setClearColor(0x000000, 0);
    gl.setPixelRatio(Math.min(devicePixelRatio, 1.8));
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFShadowMap;
    viewport.append(gl.domElement);
    gl.domElement.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      gl = null;
      viewport.hidden = true;
      updatePoster();
    });
  } catch { viewport.hidden = true; }
  const cache = new Map();
  let key, active, beat, frame = 0, animationStart = 0, from = 0, target = 0, progress = 0;
  let bounds, width, height, previousKey;
  const direction = new THREE.Vector3(7,5,10).normalize();
  for (const source of Object.values(photographs)) {
    const image = new Image();
    image.src = source;
    image.decode().catch(() => {});
  }
  function updatePoster() {
    const name = key === 'field' ? 'field-' + beat.progress : key;
    const photograph = photographs[key];
    const source = photograph || (!gl && stills[name]);
    poster.hidden = !source;
    viewport.hidden = !gl || !!photograph;
    if (source) poster.src = source;
  }
  function resize() {
    if (!gl || !key || photographs[key]) return;
    width = viewport.clientWidth; height = viewport.clientHeight;
    if (!width || !height) return;
    gl.setSize(width, height, false);
    const aspect = width / height;
    const half = Math.max(bounds.h * .5, bounds.w * .5 / aspect) * 1.12;
    Object.assign(camera, { left:-half*aspect, right:half*aspect, top:half, bottom:-half });
    camera.updateProjectionMatrix();
    gl.render(scene,camera);
  }
  function frameSubject() {
    const axis = direction;
    const right = new THREE.Vector3().crossVectors(camera.up,axis).normalize();
    const up = new THREE.Vector3().crossVectors(axis,right).normalize();
    const xs = [], ys = [];
    const worldBox = new THREE.Box3();
    const corner = new THREE.Vector3();
    active.group.updateMatrixWorld(true);
    active.group.traverse(part => {
      if (!part.isMesh) return;
      if (part.isInstancedMesh) part.computeBoundingBox();
      else if (!part.geometry.boundingBox) part.geometry.computeBoundingBox();
      const box = part.isInstancedMesh ? part.boundingBox : part.geometry.boundingBox;
      for (const x of [box.min.x,box.max.x]) for (const y of [box.min.y,box.max.y]) for (const z of [box.min.z,box.max.z]) {
        corner.set(x,y,z).applyMatrix4(part.matrixWorld);
        xs.push(corner.dot(right)); ys.push(corner.dot(up)); worldBox.expandByPoint(corner);
      }
    });
    const left = Math.min(...xs), rightEdge = Math.max(...xs), base = Math.min(...ys), top = Math.max(...ys);
    // Frame the complete diorama once so the tractor can approach inside the shot.
    const focus = right.multiplyScalar((left + rightEdge)/2).addScaledVector(up,(base+top)/2);
    bounds = {w:rightEdge-left,h:top-base};
    camera.position.copy(focus).addScaledVector(axis,16);
    camera.lookAt(focus);
    const size = worldBox.getSize(new THREE.Vector3());
    ground.scale.set(size.x * 1.6, size.z * 1.6, 1);
    ground.position.set(
      (worldBox.min.x + worldBox.max.x) / 2 + size.x * .06,
      worldBox.min.y-.014, (worldBox.min.z + worldBox.max.z) / 2 - size.z * .045
    );
  }
  function draw(t) {
    if (!gl || !key || photographs[key]) return;
    const age = reduced.matches ? 60 : Math.max(0,(t-animationStart)/1000);
    const travelTime = beat.kind === 'monday' ? 1.4 : 12;
    const fraction = Math.min(1, age / travelTime);
    const eased = fraction * fraction * (3 - 2*fraction);
    progress = from + (target-from)*eased;
    active.update?.(progress);
    active.group.userData.pose?.(age);
    gl.render(scene,camera);
    if ((fraction < 1 && from !== target) || (active.group.userData.pose && age < 4)) {
      frame = requestAnimationFrame(draw);
    }
  }
  function show(next) {
    beat = next;
    previousKey = key;
    key = subjects[beat.kind];
    visual.hidden = !key;
    visual.dataset.subject = key || '';
    cancelAnimationFrame(frame);
    if (!key) return;
    updatePoster();
    if (!gl || photographs[key]) return;
    if (active && previousKey !== key) scene.remove(active.group);
    if (!cache.has(key)) {
      const item = key === 'field' ? createField(THREE) : {group: createObjects(THREE,key)};
      cache.set(key,item);
    }
    active = cache.get(key);
    scene.add(active.group);
    if (previousKey !== key) {
      active.group.userData.pose?.(4);
      if (active.update) active.update(1);
      frameSubject();
    }
    target = beat.progress ?? 0;
    from = key === 'field' && previousKey === key ? progress : target;
    if (beat.kind === 'monday' && previousKey === 'portrait3') from = .72;
    progress = from;
    if (active.update) active.update(from);
    resize();
    animationStart = performance.now();
    if (from !== target || active.group.userData.pose) draw(animationStart);
  }
  new ResizeObserver(resize).observe(viewport);
  return { show };
}
