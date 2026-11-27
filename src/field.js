// A small collection of wooden-looking miniatures, lit by the slide's stage.
function workshop(T) {
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const sphere = new T.SphereGeometry(1, 16, 12);
  const cylinder = new T.CylinderGeometry(1, 1, 1, 24);
  const cone = new T.ConeGeometry(1, 1, 10);
  const materials = new Map();
  const batches = new Map();
  const pen = new T.Object3D();
  function mark(shape, color, at, size, rotation = [0, 0, 0]) {
    let material = materials.get(color);
    if (!material) {
      material = new T.MeshStandardMaterial({ color, roughness: 0.83 });
      materials.set(color, material);
    }
    const key = shape.uuid + color;
    if (!batches.has(key)) batches.set(key, { shape, material, matrices: [] });
    pen.position.set(...at);
    pen.rotation.set(...rotation);
    pen.scale.set(...size);
    pen.updateMatrix();
    batches.get(key).matrices.push(pen.matrix.clone());
  }
  const box = (color, at, size, rotation) => mark(unitBox, color, at, size, rotation);
  const ball = (color, at, size, rotation) => mark(sphere, color, at, size, rotation);
  const drum = (color, at, r, h, rotation) => mark(cylinder, color, at, [r, h, r], rotation);
  const peak = (color, at, r, h, rotation) => mark(cone, color, at, [r, h, r], rotation);
  function rod(color, start, end, radius) {
    const a = new T.Vector3(...start);
    const b = new T.Vector3(...end);
    const direction = b.clone().sub(a);
    const angle = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), direction.clone().normalize());
    const rotation = new T.Euler().setFromQuaternion(angle);
    drum(color, a.lerp(b, 0.5).toArray(), radius, direction.length(), [rotation.x, rotation.y, rotation.z]);
  }
  function assemble() {
    const group = new T.Group();
    for (const { shape, material, matrices } of batches.values()) {
      const mesh = new T.InstancedMesh(shape, material, matrices.length);
      matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
  return { box, ball, drum, peak, rod, assemble };
}

function tractor(T) {
  const { box, ball, drum, rod, assemble } = workshop(T);
  const red = '#bd3c28', highlight = '#df5131', ivory = '#e9d5a4';
  const rubber = '#2b2e2b', bearing = '#584b3d', metal = '#514a43';
  const axle = [Math.PI / 2, 0, 0];

  function wheel(parts, z, radius, thickness) {
    const { drum, box } = parts;
    const side = Math.sign(z);
    drum(rubber, [0, 0, z], radius, thickness, axle);
    // Twin interleaved chevrons around the tyre.
    const teeth = radius > 0.3 ? 19 : 15;
    for (let i = 0; i < teeth; i++) {
      for (const half of [-1, 1]) {
        const theta = i * Math.PI * 2 / teeth + half * 0.042;
        const dx = Math.sin(theta), dy = Math.cos(theta);
        box('#3a3934', [dx * radius, dy * radius, z + half * thickness * 0.23],
          [radius * 0.205, 0.033, thickness * 0.57], [0, half * 0.22, -theta]);
      }
    }
    // Inset cream wheels, red hub, visible wheel bolts.
    const outer = z + side * (thickness / 2 + 0.005);
    drum(bearing, [0, 0, outer], radius * 0.68, 0.023, axle);
    drum(ivory, [0, 0, outer + side * 0.012], radius * 0.595, 0.028, axle);
    drum(red, [0, 0, outer + side * 0.034], radius * 0.30, 0.038, axle);
    drum(metal, [0, 0, outer + side * 0.062], radius * 0.11, 0.024, axle);
    for (let i = 0; i < 6; i++) {
      const angle = i * Math.PI / 3;
      drum('#c9b18c', [Math.cos(angle) * radius * 0.21, Math.sin(angle) * radius * 0.21, outer + side * 0.059], radius * 0.039, 0.011, axle);
    }
  }
  const rearWheels = workshop(T), frontWheels = workshop(T);
  const rearRadius = 0.52, frontRadius = 0.335;
  for (const side of [-1, 1]) {
    wheel(rearWheels, 0.41 * side, rearRadius, 0.225);
    wheel(frontWheels, 0.35 * side, frontRadius, 0.13);
    ball(red, [-0.60, 1.02, 0.414 * side], [0.45, 0.068, 0.14]);
    box(red, [-0.60, 0.90, 0.32 * side], [0.70, 0.26, 0.05]);
    box(metal, [-0.20, 0.42, 0.32 * side], [0.41, 0.04, 0.13]);
  }
  box(metal, [0.01, 0.40, 0], [1.75, 0.18, 0.35]);
  box('#932f21', [0.36, 0.675, 0], [0.96, 0.41, 0.44]);
  box(red, [0.36, 0.94, 0], [1.03, 0.30, 0.51]);
  ball(highlight, [0.36, 1.08, 0], [0.525, 0.11, 0.253]);
  box(ivory, [0.36, 0.905, 0], [1.00, 0.032, 0.523]);
  box(metal, [0.88, 0.91, 0], [0.032, 0.34, 0.38]);
  for (let i = 0; i < 7; i++) box(ivory, [0.904, 0.909, (i - 3) * 0.049], [0.015, 0.27, 0.013]);
  for (let i = 0; i < 6; i++) box('#832e22', [0.57 + i * 0.038, 1.01, 0.259], [0.015, 0.086, 0.008]);
  box('#373430', [-0.47, 0.88, 0], [0.31, 0.065, 0.35], [0, 0, -0.05]);
  box('#413c35', [-0.61, 0.98, 0], [0.05, 0.23, 0.32], [0, 0, 0.15]);
  rod(metal, [-0.46, 0.44, 0], [-0.46, 0.865, 0], 0.036);
  rod(metal, [-0.04, 0.65, 0], [-0.19, 1.09, 0], 0.025);
  const wheelCentre = [-0.19, 1.10, 0];
  for (let i = 0; i < 14; i++) {
    const ring = k => [wheelCentre[0] + 0.11 * Math.cos(k) , wheelCentre[1] + 0.045 * Math.cos(k), 0.155 * Math.sin(k)];
    rod(rubber, ring(i * Math.PI / 7), ring((i + 1) * Math.PI / 7), 0.015);
    if (i % 5 === 0) rod(metal, wheelCentre, ring(i * Math.PI / 7), 0.009);
  }
  drum(metal, [0.225, 1.36, -0.13], 0.036, 0.56);
  drum('#4c4439', [0.225, 1.45, -0.13], 0.064, 0.24);
  drum(rubber, [0.225, 1.65, -0.13], 0.056, 0.018, [0, 0, -0.13]);
  drum('#574937', [0.55, 1.19, 0.07], 0.039, 0.068);
  for (const s of [-1, 1]) {
    rod(metal, [0.64, 0.87, 0.20 * s], [0.70, 0.91, 0.32 * s], 0.025);
    ball(red, [0.70, 0.91, 0.326 * s], [0.094, 0.093, 0.08]);
    drum('#f7e5b9', [0.767, 0.91, 0.326 * s], 0.066, 0.035, [0, 0, Math.PI / 2]);
  }
  const group = assemble(), rear = rearWheels.assemble(), front = frontWheels.assemble();
  rear.position.set(-0.54, rearRadius + 0.017, 0);
  front.position.set(0.66, frontRadius + 0.017, 0);
  group.add(rear, front);
  function roll(distance) {
    rear.rotation.z = -distance / rearRadius;
    front.rotation.z = -distance / frontRadius;
  }
  return { group, roll };
}

function horseAndPlough(T) {
  const { box, ball, rod, peak, assemble } = workshop(T);
  const coat = '#995936', mane = '#4d352d', muzzle = '#bf8555';
  ball(coat, [-0.05, 0.54, 0], [0.49, 0.235, 0.161]);
  ball(coat, [0.34, 0.74, 0], [0.163, 0.325, 0.137], [0, 0, -0.52]);
  ball(mane, [0.24, 0.83, 0], [0.081, 0.235, 0.11], [0, 0, -0.54]);
  ball(coat, [0.53, 0.96, 0], [0.24, 0.136, 0.118], [0, 0, -0.34]);
  ball(muzzle, [0.696, 0.893, 0], [0.105, 0.087, 0.105]);
  for (const side of [-1, 1]) {
    peak(coat, [0.429, 1.126, 0.074 * side], 0.055, 0.2, [0.1 * side, 0, 0.22]);
    ball('#252622', [0.534, 1.002, 0.110 * side], [0.023, 0.023, 0.012]);
    ball(mane, [0.70, 0.916, 0.098 * side], [0.021, 0.013, 0.012]);
    for (const [hip, step] of [[0.22, 0.09], [-0.32, -0.07]]) {
      const z = 0.092 * side, stride = step * side;
      rod(coat, [hip, 0.51, z], [hip - stride, 0.24, z], 0.052);
      rod(coat, [hip - stride, 0.24, z], [hip + stride, 0.064, z], 0.033);
      box(mane, [hip + stride + 0.019, 0.04, z], [0.105, 0.067, 0.080]);
    }
    rod('#423a30', [0.28, 0.71, 0.146 * side], [-0.903, 0.27, 0.14 * side], 0.014);
    rod('#423a30', [0.25, 0.67, 0.15 * side], [0.17, 0.43, 0.14 * side], 0.027);
    rod('#443b32', [-1.19, 0.225, 0], [-1.54, 0.51, 0.122 * side], 0.019);
  }
  ball(mane, [-0.53, 0.38, 0], [0.071, 0.24, 0.08], [0, 0, -0.24]);
  rod('#70553c', [-0.88, 0.28, 0], [-1.34, 0.19, 0], 0.036);
  box('#68645b', [-1.25, 0.13, 0], [0.31, 0.06, 0.17], [0.35, 0.12, -0.38]);
  return assemble();
}

export function createField(T) {
  const { box, drum, rod, ball, assemble } = workshop(T);
  const soil = -0.39;
  box('#654733', [0, soil - 0.122, 0], [5.05, 0.244, 2.71]);
  box('#916742', [0, soil - 0.032, 0], [5.06, 0.095, 2.72]);
  box('#888856', [0, soil + 0.014, -0.98], [5.05, 0.044, 0.76]);
  for (let i = 0; i < 14; i++) {
    const z = -0.60 + i * 0.142;
    drum(i % 3 === 0 ? '#ac8450' : '#bd9257', [0, soil + 0.033, z], 0.063, 5.04, [0,0, Math.PI / 2]);
  }
  // Small industrial building with three sawtooth skylights on the horizon.
  const fx = -1.73, fz = -0.96;
  box('#ad7250', [fx, soil + 0.225, fz], [1.03,0.43,0.49]);
  for (let i = 0; i < 3; i++) {
    const x = fx - 0.337 + i * 0.337;
    box('#6d7c75', [x, soil + 0.47, fz], [0.354,0.048,0.54], [0,0,0.223]);
    box('#a29e7c', [x + 0.15, soil + 0.463, fz], [0.046,0.098,0.49]);
    for (let j = 0; j < 2; j++) {
      box('#66564b', [x + (j - 0.5) * 0.133, soil + 0.24, fz + 0.25], [0.112, 0.155, 0.01]);
      box('#b0bdac', [x + (j - 0.5) * 0.133, soil + 0.256, fz + 0.26], [0.079, 0.115, 0.012]);
    }
  }
  drum('#985c43', [fx - 0.52, soil + 0.53, fz - 0.12], 0.087, 1.03);
  drum('#734f3f', [fx - 0.52, soil + 1.04, fz - 0.12], 0.097, 0.055);
  for (let i = 0; i < 12; i++) {
    const x = -2.43 + i * 0.444;
    box('#9e835f', [x, soil + 0.17, -1.28], [0.045,0.34,0.045]);
  }
  box('#b69e74', [0, soil + 0.204, -1.28], [4.94,0.035,0.03]);
  box('#b69e74', [0, soil + 0.105, -1.28], [4.94,0.035,0.03]);
  const tree = 2.03;
  rod('#775538', [tree, soil, -1.03], [tree, soil + 0.56, -1.03], 0.045);
  ball('#7d8050', [tree, soil + 0.75, -1.03], [0.25,0.33,0.25]);
  ball('#93945b', [tree - 0.12, soil + 0.70, -0.99], [0.17,0.21,0.19]);
  // A few tufts give the scale without covering the plough lines.
  for (let i = 0; i < 31; i++) {
    const x = -2.42 + ((i * 83) % 100) / 100 * 4.84;
    const z = -1.18 + ((i * 43) % 97) / 97 * 0.49;
    box('#a7a16b', [x,soil + 0.080,z], [0.014,0.088,0.012], [0.1,0,0.25]);
  }
  const group = assemble(), horse = horseAndPlough(T), machine = tractor(T);
  group.name = 'Pole v Líšni';
  horse.scale.setScalar(0.85);
  horse.position.set(-1.13, soil + 0.082, -0.30);
  group.add(horse, machine.group);
  function update(progress) {
    const p = Math.max(0, Math.min(1, progress));
    const scale = 0.30 + 0.81 * p;
    machine.group.scale.setScalar(scale);
    machine.group.position.set(-2.13 + 3.44 * p, soil + 0.087, 0.13 + 0.57 * p);
    machine.group.rotation.y = -0.12;
    // Account for the apparent change in tyre radius during the approach.
    // Measure from the endpoint so the final wheel positions match the still.
    const distance = Math.hypot(3.44, 0.57) / 0.81 * Math.log(scale / 1.11);
    machine.roll(distance);
  }
  update(0);
  return { group, update };
}
