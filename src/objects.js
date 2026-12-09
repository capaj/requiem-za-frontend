// Still lifes for the stage. The lettering lives on the objects, so it follows
// their perspective and remains part of the image during camera moves.
export function createObjects(T, kind) {
  const root = new T.Group();
  const materials = new Map();
  const warm = '#d6c9a6';
  const cream = '#e9dfbf';
  const teal = '#163a36';
  const jade = '#a5e5a7';
  const dark = '#26322d';

  function mat(color, options = {}) {
    if (typeof color !== 'string') return color;
    const key = color + JSON.stringify(options);
    if (!materials.has(key)) {
      materials.set(key, new T.MeshStandardMaterial({color, roughness: 0.75, ...options}));
    }
    return materials.get(key);
  }

  function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
    const obj = new T.Mesh(geometry, mat(material));
    obj.position.set(x, y, z);
    obj.castShadow = true;
    obj.receiveShadow = true;
    parent.add(obj);
    return obj;
  }

  function box(parent, width, height, depth, material, x, y, z) {
    return mesh(parent, new T.BoxGeometry(width, height, depth), material, x, y, z);
  }

  function texture(width, height, paint) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    paint(canvas.getContext('2d'), width, height);
    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  function print(parent, w, h, x, y, z, bg, ink, label) {
    const map = texture(768, 128, (c, cw, ch) => {
      if (bg) { c.fillStyle = bg; c.fillRect(0, 0, cw, ch); }
      c.fillStyle = ink;
      c.font = 'bold 78px monospace';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(label, cw / 2, ch * .53, cw - 34);
    });
    return mesh(parent, new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({map, transparent: !bg, depthWrite: !!bg, toneMapped: false}), x, y, z);
  }

  function roundPoints(w, h, radius) {
    const r = Math.min(radius, w / 2, h / 2);
    const points = [];
    const corners = [[w/2-r,-h/2+r,-90],[w/2-r,h/2-r,0],[-w/2+r,h/2-r,90],[-w/2+r,-h/2+r,180]];
    for (const [cx,cy,a] of corners) {
      for (let k = 0; k <= 6; k++) {
        const theta = (a + k * 15) * Math.PI / 180;
        points.push([cx + r * Math.cos(theta), cy + r * Math.sin(theta)]);
      }
    }
    return points;
  }

  // Each cross-section is [width,height,radius,depth,vertical offset].
  // Explicit section profiles give the CRT its tapered rear and inset glass.
  function loft(parent, sections, material, x=0,y=0,z=0) {
    const verts = [], uv = [], ix = [];
    const w = Math.max(...sections.map(s=>s[0]));
    const h = Math.max(...sections.map(s=>s[1]));
    const rings = sections.map(([sw, sh, sr, sz, sy=0]) =>
      roundPoints(sw, sh, sr).map(([px, py]) => [px, py + sy, sz]));
    const len = rings[0].length;
    for (const ring of rings) for (const [px,py,pz] of ring) {
      verts.push(px,py,pz); uv.push(.5+px/w,.5+py/h);
    }
    for (let row=0; row<rings.length-1; row++) {
      for (let i=0;i<len;i++) {
        const a=row*len+i, b=row*len+(i+1)%len;
        ix.push(a,b,b+len, a,b+len,a+len);
      }
    }
    for (const row of [0, rings.length - 1]) {
      const section=sections[row], offset=verts.length/3;
      // Split cap vertices preserve the flat broad panels and moulded edges.
      for (const [px,py,pz] of rings[row]) {
        verts.push(px,py,pz); uv.push(.5+px/w,.5+py/h);
      }
      verts.push(0,section[4] || 0,section[3]); uv.push(.5,.5+(section[4] || 0)/h);
      for (let i=0;i<len;i++) {
        const a=offset+i,b=offset+(i+1)%len,c=offset+len;
        if (row===0) ix.push(b,a,c); else ix.push(a,b,c);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(verts,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(ix); g.computeVertexNormals();
    return mesh(parent,g,material,x,y,z);
  }

  function joinedBoxes(parent, entries, material) {
    const prototype = new T.BoxGeometry(1,1,1);
    const inst = new T.InstancedMesh(prototype, mat(material), entries.length);
    const transform = new T.Object3D();
    entries.forEach(([x,y,z,w,h,d],i)=>{
      transform.position.set(x,y,z); transform.scale.set(w,h,d);
      transform.updateMatrix(); inst.setMatrixAt(i,transform.matrix);
    });
    inst.castShadow=true; inst.receiveShadow=true; parent.add(inst);
    return inst;
  }

  function display(mode) {
    const map = texture(768,576,(c,w,h)=>{
      const glow = c.createRadialGradient(w*.44,h*.42,10,w*.5,h*.5,w*.75);
      glow.addColorStop(0,'#24443c'); glow.addColorStop(.75,'#142e2b'); glow.addColorStop(1,'#101e1c');
      c.fillStyle=glow; c.fillRect(0,0,w,h);
      if (mode==='table') {
        c.strokeStyle=jade; c.lineWidth=7;
        c.strokeRect(82,78,604,420); c.strokeRect(95,91,578,83);
        c.strokeRect(95,185,162,298); c.strokeRect(269,185,404,298);
        c.fillStyle='#639d79';
        for(let i=0;i<4;i++) c.fillRect(305,233+i*52,260-i*31,9);
      } else if (mode==='ie') {
        c.textAlign='center'; c.textBaseline='middle';
        c.font='bold italic 450px Georgia, serif'; c.fillStyle='#94cfde';
        c.fillText('e',w*.48,h*.42);
        c.strokeStyle='#dcc985'; c.lineWidth=19;
        c.beginPath(); c.ellipse(w*.5,h*.51,204,55,-.58,0,Math.PI*2); c.stroke();
      } else {
        c.fillStyle=jade;
        c.lineCap='square'; c.lineJoin='miter'; c.strokeStyle=jade; c.lineWidth=22;
        c.beginPath(); c.moveTo(279,210); c.lineTo(188,285); c.lineTo(279,360);
        c.moveTo(417,177); c.lineTo(351,391);
        c.moveTo(474,210); c.lineTo(565,285); c.lineTo(474,360); c.stroke();
        c.fillRect(575,371,58,13);
      }
      c.fillStyle='rgba(2,17,14,.17)';
      for(let y=0;y<h;y+=5)c.fillRect(0,y,w,1);
      const glare=c.createLinearGradient(0,0,w*.65,h);
      glare.addColorStop(0,'rgba(228,246,224,.105)'); glare.addColorStop(.45,'rgba(228,246,224,0)');
      c.fillStyle=glare; c.fillRect(0,0,w,h);
    });
    const glass = new T.MeshBasicMaterial({map,toneMapped:false});
    const warmup = {value: 4};
    glass.onBeforeCompile = shader => {
      shader.uniforms.crtTime = warmup;
      shader.fragmentShader = 'uniform float crtTime;\n' + shader.fragmentShader.replace(
        '#include <map_fragment>',
        `#include <map_fragment>
         float phosphor = smoothstep(0.0, 0.67, crtTime);
         float scan = 1.0 - smoothstep(0.0, 0.09, abs(vMapUv.y - (0.98 - crtTime * 1.12)));
         diffuseColor.rgb *= 0.37 + 0.63 * phosphor;
         diffuseColor.rgb += vec3(0.022, 0.050, 0.029) * scan;`
      );
    };
    root.userData.pose = t => { warmup.value = t; };
    return glass;
  }

  function computer(mode) {
    const desk=new T.Group();
    root.add(desk);
    // Desktop base and swivelling collar, cut from the same ivory plastic.
    loft(desk,[[2.32,.15,.07,-1.05],[2.45,.22,.08,-.95],[2.45,.22,.08,.91],[2.35,.17,.05,1]],warm,0,-.96,0);
    loft(desk,[[2.58,.38,.09,-1.02],[2.68,.44,.10,-.96],[2.68,.44,.09,.96],[2.59,.38,.07,1.02]],cream,0,-.69,0);
    box(desk,.76,.047,.018,dark,.60,-.63,1.03);
    box(desk,.20,.048,.03,'#a3977b',.85,-.745,1.036);
    joinedBoxes(desk,Array.from({length:6},(_,i)=>[-.99+i*.117,-.69,1.027,.046,.17,.012]),'#897d66');
    mesh(desk,new T.CylinderGeometry(.76,.90,.20,36),warm,0,-.43,-.02);
    const monitor=new T.Group(); desk.add(monitor);
    monitor.position.set(0,.59,-.01);
    loft(monitor,[[1.69,1.38,.17,-1.16,.05],[1.86,1.48,.18,-1.07,.06],
      [2.46,1.92,.14,-.32,.04],[2.63,2.03,.13,.47,0],[2.63,2.03,.13,.74,0],[2.54,1.96,.14,.80,0]],warm);
    loft(monitor,[[2.59,1.99,.11,.808],[2.63,2.02,.13,.83],[2.64,2.02,.13,.92],[2.56,1.95,.13,.99]],cream);
    loft(monitor,[[2.28,1.60,.15,.99],[2.21,1.54,.15,1.033],[2.14,1.49,.14,1.044]],'#a49b7f',0,.065);
    loft(monitor,[[2.13,1.48,.14,1.044],[2.07,1.43,.14,1.067]],'#273a33',0,.065);
    // Convex face: the smaller forward rings continue the texture across the glass.
    loft(monitor,[[2.065,1.416,.145,1.07],[1.92,1.32,.18,1.09],[1.48,1.04,.17,1.115],[.98,.67,.16,1.125]],display(mode),0,.065);
    print(monitor,.43,.077,-.92,-.832,1.002,'#36463d','#e3d9bf','TERMINAL');
    mesh(monitor,new T.CylinderGeometry(.038,.038,.018,12),mat('#a9db76',{emissive:'#579342',emissiveIntensity:.75}),.77,-.837,1.009).rotation.x=Math.PI/2;
    loft(monitor,[[.18,.08,.025,.99],[.18,.08,.025,1.026]],'#978d72',1,-.84);
    // Louver slots track the taper instead of floating above the side panel.
    const vents=[];
    for(let i=0;i<12;i++) {
      const z=-.85+i*.076;
      const xpos=z<-.32 ? .93+((z+1.07)/.75)*.30 : 1.23+((z+.32)/.79)*.085;
      for(let j=0;j<3;j++) vents.push([xpos+.004,.55-j*.145,z,.019,.088,.045]);
    }
    joinedBoxes(monitor,vents,'#746f5a');
    const keyboard=new T.Group(); desk.add(keyboard);
    keyboard.position.set(-.13,-1.015,1.67); keyboard.rotation.x=.065;
    loft(keyboard,[[2.59,.13,.055,-.44],[2.65,.17,.06,-.40],[2.65,.17,.057,.40],[2.58,.12,.05,.45]],warm);
    box(keyboard,2.42,.025,.69,'#796f5c',0,.089,-.018);
    const keys=[], alt=[];
    for(let r=0;r<4;r++) {
      const z=-.27+r*.166;
      for(let col=0;col<13;col++) {
        if(r===3&&col>=2&&col<=7)continue;
        const x=-1.11+col*.182+(r%2)*.018;
        (col>=11 || (r===3&&col<=1) ? alt : keys).push([x,.145,z,.157,.098,.133]);
      }
    }
    keys.push([-.30,.145,.228,1.057,.098,.133]);
    joinedBoxes(keyboard,keys,'#e8debf'); joinedBoxes(keyboard,alt,'#b6ac8f');
    const legends=texture(1024,256,(c,cw,ch)=>{
      c.fillStyle='#645f4d'; c.textAlign='center'; c.textBaseline='middle';
      c.font='600 23px monospace';
      const rows=['1234567890−+←','QWERTYUIOP[]↵','ASDFGHJKL;↑→·','⇧◆      ,./▴▸'];
      rows.forEach((row,r)=>Array.from(row).forEach((value,col)=>{
        const x=-1.11+col*.182+(r%2)*.018;
        const z=-.27+r*.166;
        c.fillText(value,(x/2.60+.5)*cw,(z/.74+.5)*ch);
      }));
    });
    const keyPrint=mesh(keyboard,new T.PlaneGeometry(2.60,.74),
      new T.MeshBasicMaterial({map:legends,transparent:true,depthWrite:false}),0,.195,0);
    keyPrint.castShadow=false; keyPrint.rotation.x=-Math.PI/2;
    desk.position.y=-.16;
    desk.position.z=-.15;
    desk.rotation.y=-.02;
  }

  function wreath() {
    const stand=new T.Group();root.add(stand);
    const hoop=new T.TorusGeometry(1.18,.135,10,54);
    mesh(stand,hoop,'#324e41',0,.13,0);
    for(const x of [-.48,.48]){
      const leg=box(stand,.07,2.63,.075,'#8b7551',x,-.43,-.16);leg.rotation.z=x*.54;
    }
    const leafCount=112;
    const leaves=new T.InstancedMesh(new T.SphereGeometry(1,7,5),mat('#ffffff'),leafCount);
    const buds=new T.InstancedMesh(new T.IcosahedronGeometry(.096,1),mat('#e8dfbd'),24);
    const centers=new T.InstancedMesh(new T.IcosahedronGeometry(.045,0),mat('#ba9d67'),8);
    const obj=new T.Object3D();
    const hues=['#4c6956','#76917b','#334f42','#a1ab81','#758766'];
    for(let i=0;i<leafCount;i++){
      const a=i*Math.PI*2/leafCount, spread=i%2===0?1:-1;
      obj.position.set((1.18+spread*.118)*Math.cos(a),.13+(1.18+spread*.118)*Math.sin(a),.15+(i%3)*.019);
      obj.scale.set(.23,.079,.045);obj.rotation.set(.13*spread,.18*spread,a+spread*.61);
      obj.updateMatrix(); leaves.setMatrixAt(i,obj.matrix); leaves.setColorAt(i,new T.Color(hues[i%hues.length]));
    }
    for(let i=0;i<8;i++){
      const a=.44+i*.785, x=1.18*Math.cos(a),y=.13+1.18*Math.sin(a);
      for(let j=0;j<3;j++){
        const b=j*2.094;
        obj.position.set(x+.056*Math.cos(b),y+.056*Math.sin(b),.24);
        obj.scale.set(1,1,.7); obj.rotation.set(0,0,0);obj.updateMatrix(); buds.setMatrixAt(i*3+j,obj.matrix);
      }
      obj.position.set(x,y,.314);obj.updateMatrix();centers.setMatrixAt(i,obj.matrix);
    }
    for(const inst of [leaves,buds,centers]){inst.castShadow=true;stand.add(inst);}
    const ribbon=new T.Group();stand.add(ribbon);ribbon.position.set(0,-.23,.35);ribbon.rotation.z=-.21;
    box(ribbon,2.70,.40,.03,'#e0d3ad',0,0,0);
    print(ribbon,2.60,.29,0,0,.018,'#e0d3ad','#263d33','DÍKY ZA VŠECHNO, IE6');
    for(const dir of [-1,1]){
      const tip=box(ribbon,.33,.73,.028,'#c5b893',dir*1.22,-.25,-.032);tip.rotation.z=dir*.31;
    }
    stand.rotation.y=.32;
    root.userData.pose = t => {
      const sway = t >= 3.5 ? 0 : Math.exp(-1.75*t) * Math.cos(5.4*t);
      ribbon.rotation.z = -.21 + .071*sway;
      ribbon.rotation.y = .042*sway;
    };
  }

  function packages() {
    const pile=[];
    const parcel=(x,y,z,w,h,d,rot,tone,label)=>{
      const p=new T.Group();root.add(p);p.position.set(x,y,z);p.rotation.y=rot;
      pile.push({item:p, y, rot});
      box(p,w,h,d,tone,0,0,0);
      box(p,.23,.009,d+.018,'#b49c6c',.01,h/2+.0045,0);
      box(p,.23,h*.31,.009,'#b49c6c',.01,h*.345,d/2+.008);
      print(p,w*.73,h*.20,0,-h*.15,d/2+.012,'#e0d9bf','#28382f',label);
    };
    parcel(-.57,-1.02,.23,1.74,.78,1.39,.03,'#bda37d','node_modules/');
    parcel(.94,-.95,-.41,1.35,.93,1.28,-.12,'#b3936a','node_modules/');
    parcel(-.46,-.28,.16,1.53,.70,1.15,-.09,'#d1ba92','dependencies');
    parcel(.80,-.14,-.38,1.24,.67,1.08,.10,'#c9b18a','node_modules/');
    parcel(-.26,.43,.05,1.63,.72,1.04,.11,'#bda37d','node_modules/');
    parcel(-.37,1.04,.08,1.12,.50,.96,-.10,'#d2bc98','left-pad');
    root.userData.pose = t => {
      pile.forEach(({item,y,rot}, i) => {
        const local = t - i*.31;
        item.visible = local >= 0;
        const fall = Math.min(1, Math.max(0,local/.41));
        const after = Math.max(0,local-.41);
        const bounce = after>.65 ? 0 : Math.exp(-8.7*after)*Math.abs(Math.sin(17*after));
        const offset = .77*(1-fall*fall) + .15*bounce;
        item.position.y = y+offset;
        item.rotation.y = rot + (i%2 ? 1 : -1)*(.09*(1-fall) + .035*bounce);
      });
    };
  }

  function server() {
    const rack=new T.Group();root.add(rack);rack.rotation.y=.10;
    const indicators=[];
    const unlit=new T.Color('#47564c'), ready=new T.Color(jade), activity=new T.Color('#c5ac6d');
    for(let n=0;n<4;n++) {
      const y=-1+n*.60;
      loft(rack,[[2.84,.49,.06,-.90],[2.94,.53,.06,-.84],[2.94,.53,.06,.80],[2.88,.49,.055,.87]],n%2===0?'#46554f':'#58645b',0,y);
      const grilles=[];
      for(let row=0;row<3;row++)for(let c=0;c<15;c++)
        grilles.push([-.61+c*.111,y+.122-row*.119,.876,.072,.038,.016]);
      joinedBoxes(rack,grilles,'#1e302c');
      for(const x of [-1.24,1.25]) box(rack,.085,.30,.10,'#a5a49a',x,y,.906);
      const power=mat(jade).clone(), io=mat('#ab9856').clone();
      power.emissive.set('#88c283'); io.emissive.set('#c9a951');
      box(rack,.075,.06,.018,power,-.99,y+.065,.88);
      box(rack,.075,.06,.018,io,-.99,y-.04,.88);
      indicators.push({power,io});
    }
    root.userData.pose = t => {
      indicators.forEach(({power,io},i) => {
        const local=t-(3-i)*.26;
        const lit=Math.min(1,Math.max(0,(local-.10)*9));
        const pending=local>.25 && local<1.15;
        const blink=pending ? .5+.5*Math.cos((local-.25)*20) : 1;
        power.color.lerpColors(unlit,ready,lit);
        power.emissiveIntensity=.45*lit;
        io.color.lerpColors(unlit,activity,lit*blink);
        io.emissiveIntensity=.28*lit*blink;
      });
    };
    root.userData.pose(4);
  }

  function horse() {
    // A carved wooden rocking horse. The body is one profile cut from a board
    // and rounded at every edge, the legs are carved into its flanks and splay
    // out to two bow rockers. A dark mane, a tail of loose strands, a red
    // saddle and bridle, and a handle peg through the head.
    const grain = texture(512, 512, (c, w, h) => {
      c.fillStyle = '#c38d5d'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 34; i++) {
        const y0 = (i * 151) % h, wave = 3 + (i % 5);
        c.strokeStyle = i % 3 ? 'rgba(112, 64, 30, .17)' : 'rgba(246, 206, 156, .16)';
        c.lineWidth = 1.5 + (i % 4) * 1.2;
        c.beginPath();
        for (let x = 0; x <= w; x += 8) c.lineTo(x, y0 + wave * Math.sin(x / w * Math.PI * 4 + i));
        c.stroke();
      }
    });
    grain.wrapS = grain.wrapT = T.RepeatWrapping;
    grain.repeat.set(1.3, 1.3);
    const wood = new T.MeshStandardMaterial({color: '#ffffff', map: grain, roughness: .55});
    const rockerWood = new T.MeshStandardMaterial({color: '#a87c5c', map: grain, roughness: .6});
    const hair = mat('#3a2a1f', {roughness: .85});
    const leather = mat('#ba472c', {roughness: .5});
    const brass = mat('#c9a24f', {roughness: .35, metalness: .45});

    const pivot = new T.Group(); root.add(pivot);
    pivot.position.y = -1.26; pivot.rotation.y = .05;
    const toy = new T.Group(); pivot.add(toy); toy.position.y = 1.26;
    root.userData.pose = t => {
      pivot.rotation.z = t >= 3.8 ? 0 : .12 * Math.exp(-1.12 * t) * Math.cos(5.5 * t);
    };

    const carve = (shape, depth, material, bevel, x = 0, y = 0, z = 0) => {
      const g = new T.ExtrudeGeometry(shape, {depth, curveSegments: 20, bevelEnabled: true,
        bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5});
      g.translate(0, 0, -depth / 2);
      return mesh(toy, g, material, x, y, z);
    };
    const tube = (points, radius, material, closed = false) => mesh(toy, new T.TubeGeometry(
      new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)), closed), 48, radius, 8, closed), material);

    // Body, neck and head in one profile, x towards the muzzle. The neck and
    // head are then pressed thinner than the barrel, as a carver would shape them.
    const body = new T.Shape();
    body.moveTo(-0.94, 0.16);
    body.bezierCurveTo(-0.86, 0.36, -0.58, 0.38, -0.40, 0.31);
    body.quadraticCurveTo(-0.08, 0.20, 0.24, 0.31);
    body.bezierCurveTo(0.42, 0.38, 0.48, 0.86, 0.66, 1.10);
    body.bezierCurveTo(0.74, 1.21, 0.84, 1.29, 0.94, 1.29);
    body.bezierCurveTo(1.12, 1.27, 1.32, 1.08, 1.44, 0.92);
    body.bezierCurveTo(1.52, 0.82, 1.48, 0.70, 1.38, 0.69);
    body.bezierCurveTo(1.26, 0.68, 1.14, 0.74, 1.04, 0.78);
    body.bezierCurveTo(0.90, 0.66, 0.78, 0.34, 0.72, 0.06);
    body.bezierCurveTo(0.70, -0.14, 0.58, -0.27, 0.40, -0.28);
    body.quadraticCurveTo(-0.12, -0.37, -0.62, -0.26);
    body.bezierCurveTo(-0.88, -0.20, -1.02, 0.00, -0.94, 0.16);
    const half = .21, edge = .07;
    const taper = (x, y) => {
      const k = Math.min(1, Math.max(0, (x * .6 + y * .8 - .55) / .6));
      return 1 - .3 * k * k * (3 - 2 * k);
    };
    const halfAt = (x, y) => half * taper(x, y);
    const carvedBody = carve(body, 2 * (half - edge), wood, edge).geometry;
    const position = carvedBody.attributes.position, normal = carvedBody.attributes.normal;
    for (let i = 0; i < position.count; i++) {
      const f = taper(position.getX(i), position.getY(i));
      position.setZ(i, position.getZ(i) * f);
      const n = new T.Vector3(normal.getX(i), normal.getY(i), normal.getZ(i) / f).normalize();
      normal.setXYZ(i, n.x, n.y, n.z);
    }
    const outline = body.getPoints(40);
    const span = x => {
      const ys = [];
      outline.forEach((a, i) => {
        const b = outline[(i + 1) % outline.length];
        if ((a.x - x) * (b.x - x) <= 0 && a.x !== b.x) ys.push(a.y + (b.y - a.y) * (x - a.x) / (b.x - a.x));
      });
      return [Math.min(...ys) - edge, Math.max(...ys) + edge];
    };

    // Rockers: two bows of one circle, rounded at the tips, with a slat at each end.
    const R = 3.6, band = .12, cy = -1.26 + R, phi = Math.asin(1.45 / R);
    const onRocker = (x, r) => cy - Math.sqrt(r * r - x * x);
    const bow = new T.Shape();
    const tip = a => [Math.cos(a) * (R - band / 2), cy + Math.sin(a) * (R - band / 2)];
    const right = -Math.PI / 2 + phi, left = -Math.PI / 2 - phi;
    bow.absarc(0, cy, R, left, right, false);
    bow.absarc(...tip(right), band / 2, right, right + Math.PI, false);
    bow.absarc(0, cy, R - band, right, left, true);
    bow.absarc(...tip(left), band / 2, left + Math.PI, left + 2 * Math.PI, false);
    for (const side of [-1, 1]) carve(bow, .06, rockerWood, .03, 0, 0, side * .27);
    for (const x of [-1.24, 1.24]) {
      const slat = box(toy, .16, .05, .66, rockerWood, x, onRocker(x, R - band) + .02, 0);
      slat.rotation.z = Math.atan(x / Math.sqrt((R - band) ** 2 - x * x));
    }

    // Legs start deep in the body, stand proud of the flanks like carved
    // thighs and end in dark hooves on the rockers.
    const legShape = length => {
      const s = new T.Shape();
      s.moveTo(-0.15, 0.16);
      s.bezierCurveTo(-0.16, -0.25 * length, -0.06, -0.5 * length, -0.058, -length);
      s.lineTo(0.058, -length);
      s.bezierCurveTo(0.06, -0.55 * length, 0.14, -0.3 * length, 0.14, 0.16);
      s.closePath();
      return s;
    };
    const down = new T.Vector3(0, -1, 0);
    for (const [ax, ay, bx] of [[0.40, -0.04, 0.98], [-0.60, -0.02, -1.02]]) for (const side of [-1, 1]) {
      const a = new T.Vector3(ax, ay, side * .16);
      const b = new T.Vector3(bx, onRocker(bx, R - band) + .1, side * .27);
      const dir = b.clone().sub(a), length = dir.length();
      dir.normalize();
      const leg = carve(legShape(length), .07, wood, .035);
      leg.position.copy(a);
      leg.quaternion.setFromUnitVectors(down, dir);
      const hoof = mesh(toy, new T.CylinderGeometry(.07, .085, .11, 20), mat('#2e2924', {roughness: .5}));
      hoof.position.copy(b).addScaledVector(dir, .045);
      hoof.quaternion.setFromUnitVectors(down, dir);
    }

    // Mane along the crest, scalloped, with a forelock between the ears.
    const crest = new T.CurvePath();
    crest.add(new T.CubicBezierCurve(new T.Vector2(0.24, 0.31), new T.Vector2(0.42, 0.38), new T.Vector2(0.48, 0.86), new T.Vector2(0.66, 1.10)));
    crest.add(new T.CubicBezierCurve(new T.Vector2(0.66, 1.10), new T.Vector2(0.74, 1.21), new T.Vector2(0.84, 1.29), new T.Vector2(0.94, 1.29)));
    const outer = [], inner = [];
    for (let i = 0; i <= 48; i++) {
      const t = .14 + i / 48 * .8, p = crest.getPointAt(t), d = crest.getTangentAt(t);
      const n = new T.Vector2(-d.y, d.x), taper = Math.sin(Math.PI * i / 48) ** .6;
      const reach = edge + (.06 + .07 * Math.abs(Math.sin(i / 48 * Math.PI * 6))) * taper;
      outer.push(p.clone().addScaledVector(n, reach));
      inner.unshift(p.clone().addScaledVector(n, -.06));
    }
    carve(new T.Shape([...outer, ...inner]), .2, hair, .03);
    const forelock = new T.Shape();
    forelock.moveTo(0, 0);
    forelock.bezierCurveTo(0.08, 0.08, 0.20, 0.02, 0.24, -0.14);
    forelock.bezierCurveTo(0.16, -0.08, 0.06, -0.10, -0.02, -0.08);
    forelock.closePath();
    carve(forelock, .1, hair, .03, 0.94, 1.36, 0);

    // Ears and eyes.
    const ear = new T.Shape();
    ear.moveTo(-0.055, 0);
    ear.quadraticCurveTo(-0.075, 0.14, 0, 0.25);
    ear.quadraticCurveTo(0.075, 0.14, 0.055, 0);
    ear.closePath();
    for (const side of [-1, 1]) {
      const e = carve(ear, .03, wood, .02, 0.90, 1.25, side * .08);
      e.rotation.set(side * .22, 0, -.3);
      const eye = mesh(toy, new T.SphereGeometry(.055, 20, 14), mat('#1d1914', {roughness: .2}), 1.12, 1.09, side * (halfAt(1.12, 1.09) - .008));
      eye.scale.set(1, 1.15, .55);
      mesh(toy, new T.SphereGeometry(.014, 10, 8), mat('#fbf6ea', {roughness: .3}), 1.135, 1.115, side * (halfAt(1.12, 1.09) + .018));
      const nostril = mesh(toy, new T.SphereGeometry(.028, 14, 10), mat('#4a3426', {roughness: .6}), 1.44, 0.83, side * (halfAt(1.44, 0.83) - .004));
      nostril.scale.set(.7, 1, .35);
      nostril.rotation.z = -.5;
    }

    // Bridle: a noseband around the muzzle, cheek straps to the poll, a brass
    // ring at the mouth and reins that sag back to the saddle.
    const nx = 1.3, [low, high] = span(nx), mid = (low + high) / 2, nz = halfAt(nx, mid) + .014;
    const ring = [];
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      ring.push([nx, mid + (high - mid + .014) * Math.sign(s) * Math.abs(s) ** .35, nz * Math.sign(c) * Math.abs(c) ** .35]);
    }
    tube(ring, .022, leather, true);
    // The headstall runs from the noseband up the cheek and over the poll.
    const px = 0.86, [, poll] = span(px), pz = halfAt(px, poll) + .014;
    for (const side of [-1, 1]) {
      tube([[nx, mid, side * nz], [(nx + px) / 2 + .02, (mid + poll) / 2, side * (nz + pz) / 2],
        [px + .015, poll - .1, side * pz], [px, poll - .01, side * pz * .55], [px, poll + .015, 0]], .02, leather);
      mesh(toy, new T.TorusGeometry(.045, .012, 10, 24), brass, nx + .03, low + .1, side * (nz + .008));
      tube([[nx + .03, low + .1, side * (nz + .02)], [0.86, 0.46, side * .25], [0.46, 0.48, side * .24], [0.32, 0.53, side * .23]], .015, leather);
    }

    // Saddle on a green cloth with a cream edge, and a stirrup on each side.
    const seat = new T.Shape();
    seat.moveTo(-0.50, 0.26);
    seat.bezierCurveTo(-0.54, 0.44, -0.48, 0.54, -0.40, 0.53);
    seat.bezierCurveTo(-0.28, 0.44, 0.04, 0.41, 0.18, 0.45);
    seat.bezierCurveTo(0.26, 0.48, 0.30, 0.58, 0.36, 0.55);
    seat.bezierCurveTo(0.40, 0.48, 0.36, 0.34, 0.30, 0.26);
    seat.closePath();
    carve(seat, .36, leather, .035);
    const cloth = (w, h, r) => new T.Shape(roundPoints(w, h, r).map(([x, y]) => new T.Vector2(x, y)));
    for (const side of [-1, 1]) {
      carve(cloth(.80, .36, .12), .008, mat(cream), .008, -0.08, 0.12, side * (half + .01));
      carve(cloth(.72, .29, .09), .008, mat('#1c3d35', {roughness: .7}), .008, -0.08, 0.13, side * (half + .022));
      box(toy, .04, .30, .012, leather, -0.04, 0.11, side * (half + .04));
      mesh(toy, new T.TorusGeometry(.06, .014, 10, 28), brass, -0.04, -0.09, side * (half + .045));
    }

    // Tail of loose strands from the rump.
    for (let i = 0; i < 9; i++) {
      const z = (i - 4) * .022, fall = i * .03;
      tube([[-0.88, 0.17 - (i % 3) * .02, z * .5], [-1.10, 0.20 - fall * .4, z],
        [-1.25, -0.10 - fall, z * 1.4], [-1.22 + (i % 4) * .025, -0.50 - fall, z * 1.7]], .028, hair);
    }
  }

  function glasses() {
    // Black acetate glasses lie open on the table, seen from the wearer's side.
    // The right lens carries the display with the answer from the MCP demo.
    const acetate = mat('#2c2a26', {roughness: .36});
    const steel = mat('#a8a69c', {metalness: .55, roughness: .32});
    const glass = new T.MeshStandardMaterial({color: '#5f7a76', roughness: .08, transparent: true, opacity: .3, depthWrite: false});
    const pair = new T.Group(); root.add(pair);
    const lensW = 1.4, lensH = 1, radius = .26, rim = .095, depth = .12, centre = .95;
    // Each lens widens slightly towards the brow, as on a classic acetate frame.
    const outline = (w, h, r, lift = 0) => roundPoints(w, h, r)
      .map(([x, y]) => new T.Vector2(x * (1 + .13 * y / h), y + lift));
    for (const side of [-1, 1]) {
      const front = new T.Shape(outline(lensW + rim * 2, lensH + rim * 2 + .08, radius + rim, .04));
      front.holes.push(new T.Path(outline(lensW, lensH, radius)));
      const geometry = new T.ExtrudeGeometry(front, {depth, bevelEnabled: true, bevelThickness: .018, bevelSize: .018, bevelSegments: 2, curveSegments: 4});
      geometry.translate(0, 0, -depth / 2);
      mesh(pair, geometry, acetate, side * centre, 0, 0);
      const lens = mesh(pair, new T.ShapeGeometry(new T.Shape(outline(lensW + .03, lensH + .03, radius))), glass, side * centre, 0, -.01);
      lens.castShadow = false;
      const hingeX = side * (centre + (lensW / 2 + rim) * 1.06);
      box(pair, .1, .15, .16, steel, hingeX, .3, .1);
      // Flat acetate temples slope back from the hinge, and the ear bends
      // reach the table, so the pair stands on its rims and temple tips.
      const arm = box(pair, .07, .14, 2.2, acetate, hingeX, .25, 1.25);
      arm.rotation.x = .12;
      const tip = box(pair, .07, .13, .9, acetate, hingeX, -.23, 2.63);
      tip.rotation.x = .9;
    }
    box(pair, .42, .12, .11, acetate, 0, .3, 0);
    for (const side of [-1, 1]) {
      const pad = mesh(pair, new T.SphereGeometry(.07, 10, 8), mat('#d8d4c4', {roughness: .3}), side * .2, -.18, .11);
      pad.scale.set(.55, 1.1, .7);
    }
    // The waveguide display sits low in the right lens and faces the wearer.
    const display = texture(512, 256, (c, w, h) => {
      c.fillStyle = 'rgba(13, 38, 33, .78)';
      c.beginPath(); c.roundRect(6, 6, w - 12, h - 12, 34); c.fill();
      c.strokeStyle = 'rgba(165, 229, 167, .55)'; c.lineWidth = 4; c.stroke();
      c.fillStyle = jade;
      c.beginPath(); c.arc(54, 76, 13, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e9f5dd';
      c.textBaseline = 'middle';
      c.font = '500 60px "DM Sans", Arial, sans-serif';
      c.fillText('Přes dvůr.', 88, 80, w - 110);
      c.fillText('Zvonek SÁL.', 88, 168, w - 110);
    });
    const hud = mesh(pair, new T.PlaneGeometry(.92, .46),
      new T.MeshBasicMaterial({map: display, transparent: true, depthWrite: false, toneMapped: false}), centre + .07, -.17, .07);
    hud.castShadow = false;
    hud.renderOrder = 2;
    pair.rotation.y = .42;
    // The display wakes a moment after the cut, like the CRT on the cover.
    root.userData.pose = t => {
      const on = Math.min(1, Math.max(0, (t - .35) / .5));
      hud.material.opacity = on * on * (3 - 2 * on);
    };
  }

  if (kind === 'wreath') wreath();
  else if (kind === 'packages') packages();
  else if (kind === 'server') server();
  else if (kind === 'horse') horse();
  else if (kind === 'glasses') glasses();
  else computer(kind);
  return root;
}
