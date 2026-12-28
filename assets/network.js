/* Animated 3D logistics network: road, trucks, vans, workers, forklift, warehouse, store. Open-source Three.js. */
(function(){
 const cv=document.getElementById("net"),box=document.getElementById("netbox");if(!cv||!window.THREE)return;
 let renderer;try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){cv.style.display="none";return}
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x0f0f14);scene.fog=new THREE.Fog(0x0f0f14,34,70);
 const cam=new THREE.PerspectiveCamera(38,1,.1,150);
 scene.add(new THREE.HemisphereLight(0xffffff,0x3a2c22,.95));
 const sun=new THREE.DirectionalLight(0xffffff,.85);sun.position.set(-10,18,12);scene.add(sun);
 const M=(c,r=.7)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
 const m={ground:M(0x1b1b21),road:M(0x2d2d35),line:M(0xe8e4dc),wall:M(0xf0ebe3),or:M(0xff6a1a,.5),dark:M(0x17171b),box:M(0xc9985f,.8),box2:M(0xdcb47c,.8),white:M(0xf6f3ee,.6),glass:M(0x20303a,.2),black:M(0x0c0c0e),skin:M(0xe0b08a),pants:M(0x1f2a44),green:M(0x2f6b45)};
 const W=new THREE.Group();scene.add(W);
 const add=(w,h,d,mt,x,y,z,p=W)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);o.position.set(x,y,z);p.add(o);return o};
 add(90,.2,40,m.ground,0,-.1,0);
 add(90,.05,5.2,m.road,0,.03,3);                       // road
 for(let x=-44;x<44;x+=2.4)add(1.1,.02,.12,m.line,x,.07,3);
 add(90,.04,.12,m.or,0,.06,.4);add(90,.04,.12,m.or,0,.06,5.6);
 add(90,.04,3,M(0x24242b),0,.03,-.2);                  // yard
 // warehouse (cutaway)
 const WX=-9;add(11,.15,8,m.wall,WX,.08,-5.2);add(11,3,.3,m.wall,WX,1.5,-9.2);add(.3,3,8,m.wall,WX-5.5,1.5,-5.2);add(11.2,.15,.4,m.or,WX,3.05,-9.2);
 add(11,1,.3,m.wall,WX,.5,-1.2);
 [-3.5,0,3.5].forEach(dx=>{add(2.2,.12,.12,m.or,WX+dx,1.95,-1.2);add(2.2,1.4,.2,m.dark,WX+dx,.8,-1.22)}); // dock doors
 for(let i=0;i<5;i++){const x=WX-4.4+i*2.1;for(let l=0;l<3;l++){add(1.8,.06,.9,m.or,x,.7+l*.75,-8.5);for(let b=0;b<3;b++)add(.5,.42,.55,(i+b+l)%2?m.box:m.box2,x-.6+b*.6,.97+l*.75,-8.5)}[[-.9],[.9]].forEach(([dx])=>[-.4,.4].forEach(dz=>add(.06,2.5,.06,m.dark,x+dx,1.3,-8.5+dz)))}
 // store
 const SX=11;add(10,.15,8,m.wall,SX,.08,-5.2);add(10,3,.3,m.wall,SX,1.5,-9.2);add(.3,3,8,m.wall,SX+5,1.5,-5.2);add(10,.8,.3,m.dark,SX,.4,-1.2);
 add(5,1.2,.15,m.dark,SX,2.6,-1.1);add(4.4,.5,.1,m.or,SX,2.6,-1.0);add(10.2,.15,.4,m.or,SX,3.05,-9.2);
 for(let i=0;i<3;i++){add(6,1.6,.6,m.dark,SX,.85,-8.4+i*0);}
 for(let i=0;i<18;i++)add(.3,.35,.3,[m.box,m.or,m.white][i%3],SX-2.7+(i%9)*.65,1.2+Math.floor(i/9)*.6,-8.2);
 add(2.2,.9,.9,m.white,SX+1.5,.5,-3);add(.5,.4,.05,m.dark,SX+1.5,1.1,-3);
 // trees / signs
 for(let i=0;i<14;i++){const x=-34+i*5.2+(i%3);if(x>-16&&x<18)continue;add(.2,1,.2,M(0x5b3d28),x,.5,-6+(i%4)*1.2);add(1.2,1.4,1.2,m.green,x,1.6,-6+(i%4)*1.2)}
 // vehicles
 function wheel(p,x,z,r=.3){const w=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.25,14),m.black);w.rotation.x=Math.PI/2;w.position.set(x,r,z);p.add(w);return w}
 function truck(col){const g=new THREE.Group();add(3.2,1.7,1.5,m.white,-.4,1.15,0,g);add(1,1.2,1.4,col,1.7,.85,0,g);add(.4,.45,1.42,m.glass,1.95,1.15,0,g);add(3.22,.12,1.52,col,-.4,.35,0,g);
  g.wheels=[-1.3,.1,1.8].flatMap(x=>[-.7,.7].map(z=>wheel(g,x,z)));return g}
 function van(col){const g=new THREE.Group();add(1.9,1.1,1.2,col,0,.9,0,g);add(.9,.8,1.18,col,1.1,.7,0,g);add(.35,.4,1.2,m.glass,1.35,.95,0,g);g.wheels=[-.6,.9].flatMap(x=>[-.55,.55].map(z=>wheel(g,x,z,.25)));return g}
 const veh=[];
 function spawn(g,dir,lane,speed,stopX){g.userData={dir,speed,stopX,wait:0,done:false};g.position.set(dir<0?40:-40,0,lane);g.rotation.y=dir<0?Math.PI:0;
  // model faces +x; for dir<0 flip (rotation y=PI) so cab leads towards -x
  W.add(g);veh.push(g)}
 spawn(truck(m.or),-1,1.6,3.2,WX+0);spawn(truck(m.dark),-1,1.6,3.0,null);spawn(van(m.or),-1,1.6,3.8,SX);
 spawn(truck(m.or),1,4.4,2.8,null);spawn(van(m.white),1,4.4,3.6,null);spawn(truck(m.dark),1,4.4,3.3,null);
 veh[0].position.x=22;veh[1].position.x=-6;veh[2].position.x=40;veh[3].position.x=-30;veh[4].position.x=-8;veh[5].position.x=10;
 // workers
 function person(vest){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.16,.18,.5,10),vest);b.position.y=.62;g.add(b);
  const h=new THREE.Mesh(new THREE.SphereGeometry(.14,12,10),m.skin);h.position.y=1.0;g.add(h);
  const hat=new THREE.Mesh(new THREE.SphereGeometry(.15,12,6,0,Math.PI*2,0,Math.PI/2),m.or);hat.position.y=1.05;g.add(hat);
  const l1=add(.1,.4,.1,m.pants,-.07,.2,0,g),l2=add(.1,.4,.1,m.pants,.07,.2,0,g);g.legs=[l1,l2];
  g.cargo=add(.4,.32,.4,m.box,0,.78,.3,g);return g}
 const workers=[];
 const docks=[WX-3.5,WX,WX+3.5];
 for(let i=0;i<7;i++){const p=person(M(i%2?0xff6a1a:0xffb347));W.add(p);
  workers.push({p,a:new THREE.Vector3(docks[i%3]+(i%2?.6:-.6),0,-.6),b:new THREE.Vector3(WX-4+(i%5)*2,0,-7.5),t:i/7,sp:.09+i*.006,carry:i%2===0})}
 // forklift
 const fk=new THREE.Group();W.add(fk);add(1,.55,.75,m.or,0,.45,0,fk);add(.12,1.5,.6,m.dark,.58,.9,0,fk);add(.75,.05,.55,m.dark,.95,.3,0,fk);const fb=add(.5,.42,.5,m.box,.95,.58,0,fk);add(.6,.7,.5,m.dark,-.1,.95,0,fk);wheel(fk,-.3,-.4,.22);wheel(fk,-.3,.4,.22);wheel(fk,.35,-.4,.2);wheel(fk,.35,.4,.2);
 // store customer
 const cust=person(M(0x3a6fd8));cust.cargo.visible=true;W.add(cust);
 // fit
 let px=0,py=0,vis=true;
 box.addEventListener("pointermove",e=>{const r=box.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5});
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(box);
 function size(){const w=box.clientWidth,h=box.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.2?58:38;cam.updateProjectionMatrix()}
 addEventListener("resize",size);size();
 // live counters
 let inb=14,out=22;const ci=document.getElementById("ncIn"),co=document.getElementById("ncOut"),cs=document.getElementById("ncSt");
 setInterval(()=>{if(!vis)return;if(Math.random()<.6)inb++;else out++;ci&&(ci.textContent=inb);co&&(co.textContent=out)},1800);
 const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const clock=new THREE.Clock();
 (function loop(){requestAnimationFrame(loop);if(!vis)return;const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
  if(!still){
  veh.forEach(v=>{const u=v.userData;
   if(u.wait>0){u.wait-=dt;if(u.wait<=0)u.done=true}else{
    if(u.stopX!=null&&!u.done&&Math.abs(v.position.x-u.stopX)<.25){u.wait=4.2;if(u===veh[0].userData)cs&&(cs.textContent="Unloading at dock 2")}
    else{v.position.x+=u.dir*u.speed*dt;v.wheels.forEach(w=>w.rotation.z-=u.speed*dt*3);}}
   if(v.position.x<-42||v.position.x>42){v.position.x=u.dir<0?42:-42;u.done=false}});
  workers.forEach(w=>{w.t+=w.sp*dt;const k=(w.t%1)*2,f=k<1?k:2-k;
   w.p.position.lerpVectors(w.a,w.b,f);const dir=k<1?1:-1;w.p.rotation.y=Math.atan2((w.b.x-w.a.x)*dir,(w.b.z-w.a.z)*dir);
   w.p.legs[0].rotation.x=Math.sin(t*9+w.sp*100)*.6;w.p.legs[1].rotation.x=-Math.sin(t*9+w.sp*100)*.6;w.p.position.y=Math.abs(Math.sin(t*9+w.sp*100))*.04;
   w.p.cargo.visible=(w.carry?k<1:k>=1)});
  const fx=WX+3+Math.sin(t*.45)*3.2;fk.position.set(fx,0,-4.6);fk.rotation.y=Math.cos(t*.45)>0?0:Math.PI;fb.position.y=.58+(Math.sin(t*.9)+1)*.18;
  const ct=(t*.06)%1,ck=ct*2,cf=ck<1?ck:2-ck;cust.position.set(SX-1+cf*-.2-1.2+cf*4,0,-1.8+(1-cf)*-3.2+ (cf*3.2));cust.rotation.y=ck<1?Math.PI*.3:-Math.PI*.7;cust.legs[0].rotation.x=Math.sin(t*8)*.6;cust.legs[1].rotation.x=-Math.sin(t*8)*.6;
  }
  const az=still?0:Math.sin(t*.12)*.18+px*.25;
  cam.position.set(Math.sin(az)*30,13+py*3,Math.cos(az)*30-4);cam.lookAt(0,.2,1.6);
  renderer.render(scene,cam)})();
})();
