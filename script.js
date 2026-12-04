function captureAndOpenSpecies() {
  const flash=document.getElementById("cameraFlash");
  flash.classList.remove("active");
  void flash.offsetWidth;
  flash.classList.add("active");
  setTimeout(openSpeciesPopup,260)
}
function openSpeciesPopup() {
  document.getElementById("speciesPopup").style.display="flex"
}
function closeSpeciesPopup() {
  document.getElementById("speciesPopup").style.display="none"
}
document.getElementById("speciesPopup").addEventListener("click",function(event) {
  if(event.target===this) {
    closeSpeciesPopup()
  }
}
);
document.addEventListener("keydown",function(event) {
  if(event.key==="Escape") {
    closeSpeciesPopup()
  }
}
);
const tooltip=document.getElementById('gardenTooltip');
if(window.THREE) {
  const canvas=document.getElementById('gardenCanvas'),stage=canvas.parentElement;
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0x9be2ff);
  scene.fog=new THREE.Fog(0x9be2ff,18,45);
  const camera=new THREE.PerspectiveCamera(45,stage.clientWidth/stage.clientHeight,.1,100);
  let camAngle=.6,camPitch=.45,camDistance=14;
  function updateCamera() {
    camera.position.set(camDistance*Math.sin(camAngle)*Math.cos(camPitch),camDistance*Math.sin(camPitch)+1.5,camDistance*Math.cos(camAngle)*Math.cos(camPitch));
    camera.lookAt(0,1,0)
  }
  updateCamera();
  const renderer=new THREE.WebGLRenderer( {
    canvas,antialias:true
  }
  );
  renderer.setSize(stage.clientWidth,stage.clientHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=true;
  scene.add(new THREE.AmbientLight(0xffffff,.85));
  const sun=new THREE.DirectionalLight(0xfffbe0,1.1);
  sun.position.set(10,16,8);
  sun.castShadow=true;
  scene.add(sun);
  const ground=new THREE.Mesh(new THREE.CircleGeometry(14,48),new THREE.MeshStandardMaterial( {
    color:0x66cc66,roughness:.85
  }
  ));
  ground.rotation.x=-Math.PI/2;
  ground.receiveShadow=true;
  scene.add(ground);
  const pond=new THREE.Mesh(new THREE.CircleGeometry(2.4,32),new THREE.MeshStandardMaterial( {
    color:0x29b6f6,roughness:.15,metalness:.3
  }
  ));
  pond.rotation.x=-Math.PI/2;
  pond.position.set(-3.2,.02,2.2);
  scene.add(pond);
  const interactive=[],swaying=[],butterflies=[],dragonflies=[];
  function reg(m,label) {
    m.userData.label=label;
    interactive.push(m)
  }
  function createFern(x,z,scale=1,label='Tropical Fern Plant') {
    const g=new THREE.Group(),mat=new THREE.MeshStandardMaterial( {
      color:0x2ecc71,roughness:.6
    }
    );
    for(let i=0;i<6;i++) {
      const l=new THREE.Mesh(new THREE.ConeGeometry(.28*scale,1.3*scale,5),mat),a=(i/6)*Math.PI*2;
      l.position.set(Math.cos(a)*.25*scale,.55*scale,Math.sin(a)*.25*scale);
      l.rotation.z=-Math.cos(a)*.45;
      l.rotation.x=Math.sin(a)*.45;
      l.castShadow=true;
      reg(l,label);
      g.add(l)
    }
    g.position.set(x,0,z);
    scene.add(g);
    swaying.push( {
      group:g,phase:Math.random()*Math.PI*2
    }
    );
  }
  function createBush(x,z,scale=1,label='Flowering Shrub Bush') {
    const g=new THREE.Group(),mat=new THREE.MeshStandardMaterial( {
      color:0x27ae60,roughness:.65
    }
    );
    [[0,.45,0,.55],[.35,.35,.2,.38],[-.32,.38,-.2,.4],[.1,.35,-.35,.35]].forEach(([bx,by,bz,r])=> {
      const s=new THREE.Mesh(new THREE.SphereGeometry(r*scale,12,10),mat);
      s.position.set(bx*scale,by*scale,bz*scale);
      s.castShadow=true;
      reg(s,label);
      g.add(s)
    }
    );
    g.position.set(x,0,z);
    scene.add(g);
    swaying.push( {
      group:g,phase:Math.random()*Math.PI*2
    }
    );
  }
  function createPalm(x,z,scale=1,label='Garden Palm Plant') {
    const g=new THREE.Group(),trunk=new THREE.Mesh(new THREE.CylinderGeometry(.08*scale,.14*scale,1.9*scale,8),new THREE.MeshStandardMaterial( {
      color:0xa06b3b
    }
    ));
    trunk.position.y=.95*scale;
    trunk.castShadow=true;
    reg(trunk,label);
    g.add(trunk);
    const frondMat=new THREE.MeshStandardMaterial( {
      color:0x4cd137,side:THREE.DoubleSide
    }
    );
    for(let i=0;i<6;i++) {
      const f=new THREE.Mesh(new THREE.ConeGeometry(.22*scale,1.2*scale,4),frondMat),a=(i/6)*Math.PI*2;
      f.position.set(Math.cos(a)*.45*scale,1.85*scale,Math.sin(a)*.45*scale);
      f.rotation.z=-Math.cos(a)*1.1;
      f.rotation.x=Math.sin(a)*1.1;
      reg(f,label);
      g.add(f)
    }
    g.position.set(x,0,z);
    scene.add(g);
    swaying.push( {
      group:g,phase:Math.random()*Math.PI*2
    }
    );
  }
  function createSucculent(x,z,scale=1,label='Agave Rosette Plant') {
    const g=new THREE.Group(),mat=new THREE.MeshStandardMaterial( {
      color:0x1abc9c,roughness:.5
    }
    );
    for(let i=0;i<8;i++) {
      const l=new THREE.Mesh(new THREE.ConeGeometry(.18*scale,.9*scale,4),mat),a=(i/8)*Math.PI*2;
      l.position.set(Math.cos(a)*.22*scale,.35*scale,Math.sin(a)*.22*scale);
      l.rotation.z=-Math.cos(a)*.7;
      l.rotation.x=Math.sin(a)*.7;
      reg(l,label);
      g.add(l)
    }
    g.position.set(x,0,z);
    scene.add(g);
    swaying.push( {
      group:g,phase:Math.random()*Math.PI*2
    }
    );
  }
  function createFlowerPlant(x,z,petalColor,label) {
    const g=new THREE.Group(),stemMat=new THREE.MeshStandardMaterial( {
      color:0x44bd32
    }
    );
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(.05,.07,1.4,8),stemMat);
    stem.position.y=.7;
    stem.castShadow=true;
    reg(stem,label);
    g.add(stem);
    const leafGeo=new THREE.SphereGeometry(.22,8,6);
    leafGeo.scale(1.6,.25,.7);
    const l1=new THREE.Mesh(leafGeo,stemMat);
    l1.position.set(.22,.5,0);
    l1.rotation.z=.4;
    g.add(l1);
    const l2=new THREE.Mesh(leafGeo,stemMat);
    l2.position.set(-.22,.75,0);
    l2.rotation.z=-.4;
    g.add(l2);
    const head=new THREE.Group();
    head.position.y=1.45;
    const center=new THREE.Mesh(new THREE.SphereGeometry(.16,12,12),new THREE.MeshStandardMaterial( {
      color:0xff9f1a
    }
    ));
    reg(center,label);
    head.add(center);
    const petalGeo=new THREE.SphereGeometry(.2,10,8);
    petalGeo.scale(1.3,.3,.7);
    const petalMat=new THREE.MeshStandardMaterial( {
      color:petalColor,roughness:.35
    }
    );
    for(let i=0;i<6;i++) {
      const p=new THREE.Mesh(petalGeo,petalMat),a=(i/6)*Math.PI*2;
      p.position.set(Math.cos(a)*.26,0,Math.sin(a)*.26);
      p.rotation.y=-a;
      p.castShadow=true;
      reg(p,label);
      head.add(p)
    }
    g.add(head);
    g.position.set(x,0,z);
    scene.add(g);
    swaying.push( {
      group:g,phase:Math.random()*Math.PI*2
    }
    );
  }
  function createButterfly(color,radius,speed,yOffset,label) {
    const g=new THREE.Group(),bodyGeo=new THREE.CylinderGeometry(.03,.03,.35,8);
    bodyGeo.rotateX(Math.PI/2);
    const body=new THREE.Mesh(bodyGeo,new THREE.MeshStandardMaterial( {
      color:0x222222
    }
    ));
    reg(body,label);
    g.add(body);
    const wingGeo=new THREE.CircleGeometry(.26,12);
    wingGeo.scale(1.2,.85,1);
    const wingMat=new THREE.MeshStandardMaterial( {
      color,side:THREE.DoubleSide,roughness:.35
    }
    );
    const lw=new THREE.Mesh(wingGeo,wingMat);
    lw.position.set(-.18,0,0);
    lw.rotation.x=Math.PI/2;
    reg(lw,label);
    const rw=new THREE.Mesh(wingGeo,wingMat);
    rw.position.set(.18,0,0);
    rw.rotation.x=Math.PI/2;
    reg(rw,label);
    g.add(lw,rw);
    scene.add(g);
    butterflies.push( {
      group:g,lw,rw,radius,speed,yOffset,angle:Math.random()*Math.PI*2
    }
    );
  }
  function createDragonfly(color,radius,speed,yOffset,label) {
    const g=new THREE.Group(),bodyGeo=new THREE.CylinderGeometry(.025,.015,.75,8);
    bodyGeo.rotateX(Math.PI/2);
    const body=new THREE.Mesh(bodyGeo,new THREE.MeshStandardMaterial( {
      color,metalness:.6,roughness:.25
    }
    ));
    reg(body,label);
    g.add(body);
    const wingGeo=new THREE.PlaneGeometry(.45,.1),wingMat=new THREE.MeshStandardMaterial( {
      color:0xe0f7fa,transparent:true,opacity:.75,side:THREE.DoubleSide
    }
    ),wings=[];
    [[-.24,.03,.1],[.24,.03,.1],[-.22,.03,-.05],[.22,.03,-.05]].forEach(([wx,wy,wz],i)=> {
      const w=new THREE.Mesh(wingGeo,wingMat);
      w.position.set(wx,wy,wz);
      w.rotation.x=Math.PI/2;
      reg(w,label);
      g.add(w);
      wings.push( {
        mesh:w,side:i%2===0?-1:1
      }
      )
    }
    );
    scene.add(g);
    dragonflies.push( {
      group:g,wings,radius,speed,yOffset,angle:Math.random()*Math.PI*2
    }
    );
  }
  createFern(-4.5,-3,1.2,'Tropical Fern Plant');
  createBush(3.8,-3.5,1.1,'Garden Shrub Bush');
  createSucculent(4.6,2.4,1.2,'Agave Rosette Plant');
  createFern(-1.5,-4.5,.95,'Wild Fern Plant');
  createPalm(1.2,4.2,1.15,'Garden Palm Plant');
  createFlowerPlant(0,0,0xffdd00,'Yellow Canna Lily (Canna indica)');
  createFlowerPlant(2.2,1.5,0xff3b5c,'Hibiscus Flower Plant');
  createFlowerPlant(-2,-1.5,0xc74bff,'Purple Wildflower Plant');
  createFlowerPlant(2.8,-1.6,0xff8c00,'Marigold Flower Plant');
  createFlowerPlant(-.8,2.8,0xff5ca8,'Pink Ixora Flower Plant');
  createButterfly(0xffa500,3.2,.9,2.3,'Monarch Butterfly');
  createButterfly(0x00d2ff,2.4,-1.1,2.7,'Blue Mormon Butterfly');
  createButterfly(0xff1e8a,4,.75,2.1,'Crimson Rose Butterfly');
  createDragonfly(0x00e5ff,2.6,1.5,1.8,'Blue Dasher Dragonfly');
  createDragonfly(0x39e75f,3.5,-1.3,2.2,'Green Darner Dragonfly');
  let isDragging=false,prevX=0,prevY=0,dragDist=0;
  canvas.addEventListener('pointerdown',e=> {
    isDragging=true;prevX=e.clientX;prevY=e.clientY;dragDist=0
  }
  );
  window.addEventListener('pointermove',e=> {
    if(!isDragging)return;
    const dx=e.clientX-prevX,dy=e.clientY-prevY;
    dragDist+=Math.abs(dx)+Math.abs(dy);
    camAngle-=dx*.008;
    camPitch=Math.max(.15,Math.min(1.2,camPitch+dy*.006));
    prevX=e.clientX;
    prevY=e.clientY;
    updateCamera()
  }
  );
  window.addEventListener('pointerup',()=> {
    isDragging=false
  }
  );
  canvas.addEventListener('wheel',e=> {
    e.preventDefault();
    camDistance=Math.max(6,Math.min(22,camDistance+e.deltaY*.01));
    updateCamera()
  }
  , {
    passive:false
  }
  );
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
  canvas.addEventListener('click',e=> {
    if(dragDist>6)return;
    const r=canvas.getBoundingClientRect();
    pointer.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
    raycaster.setFromCamera(pointer,camera);
    const hits=raycaster.intersectObjects(interactive,false);
    if(hits.length&&tooltip)tooltip.textContent='🌿 Spotted: '+hits[0].object.userData.label
  }
  );
  new ResizeObserver(()=> {
    const w=stage.clientWidth,h=stage.clientHeight;
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false)
  }
  ).observe(stage);
  const clock=new THREE.Clock();
  function loop() {
    requestAnimationFrame(loop);
    const t=clock.getElapsedTime();
    swaying.forEach(( {
      group,phase
    }
    )=>group.rotation.z=Math.sin(t*1.5+phase)*.04);
    butterflies.forEach(b=> {
      const a=t*b.speed+b.angle;
      b.group.position.set(Math.cos(a)*b.radius,b.yOffset+Math.sin(t*3+b.angle)*.25,Math.sin(a*1.5)*(b.radius*.7));
      b.group.rotation.y=-a;
      const f=Math.sin(t*14+b.angle)*.75;b.lw.rotation.y=f;b.rw.rotation.y=-f
    }
    );
    dragonflies.forEach(d=> {
      const a=t*d.speed+d.angle;
      d.group.position.set(Math.cos(a)*d.radius-1.5,d.yOffset+Math.sin(t*5+d.angle)*.15,Math.sin(a)*d.radius+1);
      d.group.rotation.y=-a;
      const bz=Math.sin(t*32)*.45;
      d.wings.forEach(w=>w.mesh.rotation.y=bz*w.side)
    }
    );
    renderer.render(scene,camera)
  }
  loop();
}
else {
  tooltip.textContent='The interactive garden is unavailable right now.'
}
