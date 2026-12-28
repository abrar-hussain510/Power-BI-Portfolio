/* Scroll-driven 3D world: a zig-zag road runs from the top to the bottom of the page. A lead truck follows your scroll;
   stations (store, forecast tower, warehouse, dock, container yard, AI hub, delivery house) appear along it. Three.js (open source). */
(function(){
 const cv=document.getElementById("world");if(!cv||!window.THREE)return;
 let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:innerWidth>800})}catch(e){cv.style.display="none";return}
 R.setPixelRatio(Math.min(devicePixelRatio,1.5));
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b0b0f);scene.fog=new THREE.Fog(0x0b0b0f,26,85);
 const cam=new THREE.PerspectiveCamera(55,1,.1,160);
 scene.add(new THREE.HemisphereLight(0xffffff,0x3a2c22,.95));
 const sun=new THREE.DirectionalLight(0xffffff,.8);sun.position.set(-12,24,10);scene.add(sun);
 const M=(c,r=.7,e)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:r},e?{emissive:e}:{}));
 const m={ground:M(0x16161c),road:M(0x2a2a32),line:M(0xe8e4dc),or:M(0xff6a1a,.5),dark:M(0x17171b),wall:M(0xeee9e1),box:M(0xc9985f,.8),box2:M(0xdcb47c,.8),white:M(0xf6f3ee,.6),glass:M(0x2a2a32,.2),black:M(0x0c0c0e),skin:M(0xe0b08a),pants:M(0x1f2a44),green:M(0x33333b),trunk:M(0x5b3d28),cyan:M(0xff9a5c,.3,0x1b8f99),lamp:M(0xfff1c0,.3,0xffd27a)};
 const W=new THREE.Group();scene.add(W);
 const add=(w,h,d,mt,x,y,z,p=W)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);o.position.set(x,y,z);p.add(o);return o};
 /* path */
 const P=[[0,0,6],[17,0,-22],[-17,0,-50],[17,0,-78],[-17,0,-106],[17,0,-134],[-17,0,-162],[0,0,-190]].map(a=>new THREE.Vector3(...a));
 const curve=new THREE.CatmullRomCurve3(P,false,"catmullrom",.5),LEN=curve.getLength();
 const at=(u,l=0,dir=1)=>{u=Math.min(1,Math.max(0,u));const p=curve.getPointAt(u),t=curve.getTangentAt(u).setY(0).normalize(),n=new THREE.Vector3(t.z,0,-t.x);return{p:p.clone().addScaledVector(n,l),t,n}};
 add(180,.2,260,m.ground,0,-.12,-92);
 /* road (instanced) */
 const N=Math.floor(LEN/1.1),seg=new THREE.InstancedMesh(new THREE.BoxGeometry(6,.06,1.25),m.road,N);
 const edge=new THREE.InstancedMesh(new THREE.BoxGeometry(.18,.08,1.25),m.or,N*2),dash=new THREE.InstancedMesh(new THREE.BoxGeometry(.2,.09,.55),m.line,N);
 const d=new THREE.Object3D();
 for(let i=0;i<N;i++){const a=at(i/(N-1));const ry=Math.atan2(a.t.x,a.t.z);
  d.rotation.set(0,ry,0);d.position.copy(a.p);d.position.y=.03;d.updateMatrix();seg.setMatrixAt(i,d.matrix);
  [-1,1].forEach((s,k)=>{d.position.copy(a.p).addScaledVector(a.n,s*2.9);d.position.y=.06;d.updateMatrix();edge.setMatrixAt(i*2+k,d.matrix)});
  d.position.copy(a.p);d.position.y=.07;d.scale.set(1,1,i%2?0.001:1);d.updateMatrix();dash.setMatrixAt(i,d.matrix);d.scale.set(1,1,1)}
 W.add(seg,edge,dash);
 /* trees */
 const samp=Array.from({length:240},(_,i)=>curve.getPointAt(i/239));let sd=9;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const treeG=new THREE.InstancedMesh(new THREE.BoxGeometry(1.3,1.6,1.3),m.green,160),trunkG=new THREE.InstancedMesh(new THREE.BoxGeometry(.25,1,.25),m.trunk,160);let tc=0;
 for(let k=0;k<900&&tc<160;k++){const x=(rn()-.5)*80,z=6-rn()*200;if(samp.some(p=>Math.hypot(p.x-x,p.z-z)<12))continue;d.rotation.set(0,rn()*3,0);d.position.set(x,1.7,z);d.updateMatrix();treeG.setMatrixAt(tc,d.matrix);d.position.set(x,.5,z);d.updateMatrix();trunkG.setMatrixAt(tc,d.matrix);tc++}
 treeG.count=trunkG.count=tc;W.add(treeG,trunkG);
 /* vehicles & people */
 const anim=[];
 function wheel(g,x,y,z,r){const w=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.3,14),m.black);w.rotation.z=Math.PI/2;w.position.set(x,y,z);g.add(w);return w}
 function truck(col){const g=new THREE.Group();add(1.6,1.7,3.4,m.white,0,1.15,-.5,g);add(1.62,.12,3.42,col,0,.4,-.5,g);add(1.5,1.2,1.1,col,0,.85,1.7,g);add(1.4,.45,.08,m.glass,0,1.2,2.27,g);
  g.w=[-1.2,.4,1.8].flatMap(z=>[-.85,.85].map(x=>wheel(g,x,.32,z,.32)));[-.5,.5].forEach(x=>add(.28,.2,.1,m.lamp,x,.6,2.28,g));return g}
 function van(col){const g=new THREE.Group();add(1.3,1.1,2,col,0,.9,-.2,g);add(1.25,.8,.9,col,0,.7,1.1,g);add(1.1,.4,.08,m.glass,0,1,1.57,g);g.w=[-.6,.9].flatMap(z=>[-.7,.7].map(x=>wheel(g,x,.26,z,.26)));[-.4,.4].forEach(x=>add(.24,.16,.1,m.lamp,x,.55,1.58,g));return g}
 const traffic=[];
 function addVeh(g,u,sp,dir,lane){g.userData={u,sp,dir,lane};W.add(g);traffic.push(g)}
 [[0.04,.0045,1],[.14,.0052,-1],[.25,.004,1],[.33,.0058,-1],[.44,.0046,1],[.52,.0049,-1],[.63,.0042,1],[.72,.0055,-1],[.82,.0047,1],[.92,.005,-1]].forEach(([u,sp,dir],i)=>addVeh(i%3===2?van(i%2?m.or:m.white):truck(i%2?m.or:m.dark),u,sp,dir,dir*1.5));
 const lead=truck(m.or);const trailer=add(1.7,1.9,4,m.white,0,1.25,-3.6,lead);add(1.72,.12,4,m.or,0,.4,-3.6,lead);W.add(lead);
 function person(vest,cargo){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.17,.19,.55,10),vest);b.position.y=.68;g.add(b);
  const h=new THREE.Mesh(new THREE.SphereGeometry(.15,12,10),m.skin);h.position.y=1.1;g.add(h);
  g.l1=add(.11,.42,.11,m.pants,-.08,.22,0,g);g.l2=add(.11,.42,.11,m.pants,.08,.22,0,g);if(cargo)g.cargo=add(.42,.34,.42,m.box,0,.85,.28,g);return g}
 function walker(g,a,b,sp,cargoBoth){W.add(g);anim.push(t=>{const k=((t*sp)%1)*2,f=k<1?k:2-k;g.position.lerpVectors(a,b,f);const dirv=k<1?1:-1;g.rotation.y=Math.atan2((b.x-a.x)*dirv,(b.z-a.z)*dirv);
   const s=Math.sin(t*9+sp*50)*.6;g.l1.rotation.x=s;g.l2.rotation.x=-s;g.position.y=Math.abs(s)*.05;if(g.cargo)g.cargo.visible=cargoBoth?true:k<1})}
 const V=(x,y,z)=>new THREE.Vector3(x,y,z);

 function labelTex(text,sub){const c=document.createElement("canvas");c.width=640;c.height=170;const x=c.getContext("2d");
  x.fillStyle="rgba(30,16,8,.82)";x.strokeStyle="rgba(255,106,26,.95)";x.lineWidth=4;const r=28;x.beginPath();x.roundRect(6,6,628,158,r);x.fill();x.stroke();
  x.fillStyle="#ff9a5c";x.font="600 30px system-ui,sans-serif";x.fillText(sub,34,60);x.fillStyle="#ffffff";x.font="700 52px system-ui,sans-serif";x.fillText(text,34,128);
  return new THREE.CanvasTexture(c)}
 function label(text,sub){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex(text,sub),transparent:true,depthWrite:false,fog:false}));sp.scale.set(8,2.1,1);return sp}
 const NAMES={ch1:["Retail store","SALES"],ch2:["Forecast tower","DEMAND PLANNING"],ch3:["Warehouse","INVENTORY"],ch4:["Dock & flow","WAREHOUSE"],ch5:["Container yard","LOGISTICS"],ch6:["Automation hub","AI & AUTOMATION"],end:["Delivered","CUSTOMER"]};
 const pc=500,pg=new THREE.BufferGeometry(),pa=new Float32Array(pc*3);for(let i=0;i<pc;i++){pa[i*3]=(Math.random()-.5)*90;pa[i*3+1]=Math.random()*26+2;pa[i*3+2]=6-Math.random()*200}
 pg.setAttribute("position",new THREE.BufferAttribute(pa,3));const parts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xff9a5c,size:.16,transparent:true,opacity:.7,depthWrite:false}));W.add(parts);
 /* stations */
 function station(u,side,off,build,key){const a=at(u,0);const g=new THREE.Group();g.position.copy(a.p).addScaledVector(a.n,side*off);
  g.userData.key=key;const to=a.n.clone().multiplyScalar(-side);g.rotation.y=Math.atan2(to.x,to.z);build(g,side);const nm=NAMES[key];let l=null;if(nm){l=label(nm[0],nm[1]);l.position.y=14;g.add(l)}
  const rm=new THREE.MeshBasicMaterial({color:0xff9a5c,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});const ring=new THREE.Mesh(new THREE.RingGeometry(6.2,6.8,56),rm);ring.rotation.x=-Math.PI/2;ring.position.y=.16;g.add(ring);
  const rd=new THREE.Mesh(new THREE.RingGeometry(3.3,3.8,48),rm.clone());rd.rotation.x=-Math.PI/2;rd.position.copy(a.p);rd.position.y=.14;W.add(rd);
  reg.push({key,u:u,l,ring,rd});W.add(g);return g}
 function shell(g,w,dp,h,doors){add(w,.15,dp,m.wall,0,.08,0,g);add(w,h,.3,m.wall,0,h/2,-dp/2,g);add(.3,h,dp,m.wall,-w/2,h/2,0,g);add(.3,h,dp,m.wall,w/2,h/2,0,g);add(w+.3,.18,.45,m.or,0,h+.04,-dp/2,g);
  if(doors)for(let i=0;i<doors;i++)add(2.2,1.5,.2,m.dark,-w/2+w*(i+.5)/doors,.85,dp/2-.2,g)}
 function racks(g,w,dp,rows){for(let i=0;i<rows;i++){const x=-w/2+1.5+i*(w-3)/(rows-1);for(let l=0;l<3;l++){add(1.8,.07,1,m.or,x,.7+l*.8,-dp/2+1,g);for(let b=0;b<3;b++)add(.5,.45,.6,(i+b+l)%2?m.box:m.box2,x-.6+b*.6,.99+l*.8,-dp/2+1,g)}[-.9,.9].forEach(dx=>add(.06,2.6,.06,m.dark,x+dx,1.3,-dp/2+1,g))}}
 const stations={};const reg=[];
 stations.ch1=build=>0; // placeholder
 const builders={
  ch1:g=>{shell(g,13,9,3.2);add(13,.9,.3,m.dark,0,.45,4.4,g);add(6,1,.15,m.dark,0,2.7,4.45,g);add(5.2,.5,.1,m.or,0,2.7,4.55,g);
   for(let i=0;i<20;i++)add(.34,.4,.34,[m.box,m.or,m.white][i%3],-4.8+(i%10)*1.05,1.2+Math.floor(i/10)*.8,-3.8,g);for(let i=0;i<3;i++)add(7,.12,.6,m.dark,0,.7+i*.8,-3.8,g);
   add(2.4,1,1,m.white,3.8,.55,1,g);
   [[-4,3,4,-2,.07,0xff6a1a],[3,3,-3,-2.5,.06,0xf6f3ee],[0,2.8,2,2.2,.05,0xffb27a],[-2,3,-3,-3,.09,0xdcdcdc]].forEach(([ax,az,bx,bz,sp,c])=>walker(person(M(c),true),V(ax,0,az),V(bx,0,bz),sp,true))},
  ch2:g=>{add(8,.15,8,m.wall,0,.08,0,g);add(1.6,9,1.6,m.dark,0,4.5,0,g);add(2.6,.4,2.6,m.or,0,9.2,0,g);const dish=new THREE.Group();dish.position.y=10.2;g.add(dish);add(3.2,.15,.6,m.cyan,0,0,0,dish);add(.15,1.2,.15,m.dark,0,-.6,0,dish);
   const ring=new THREE.Mesh(new THREE.TorusGeometry(3.2,.06,8,48),m.cyan);ring.rotation.x=Math.PI/2;ring.position.y=11.6;g.add(ring);
   const bars=[1,2.2,3.4,2.6,4.2].map((h,i)=>add(.5,h,.5,m.or,-2.4+i*1.2,h/2,3,g));
   anim.push(t=>{dish.rotation.y=t*1.2;ring.position.y=11.6+Math.sin(t)*.3;ring.rotation.z=t*.5;bars.forEach((b,i)=>{const s=1+.35*Math.sin(t*1.5+i);b.scale.y=s;b.position.y=b.geometry.parameters.height*s/2})})},
  ch3:g=>{shell(g,15,10,3.2);racks(g,15,10,5);walker(person(M(0xff6a1a),true),V(-4,0,3),V(-4,0,-3),.08,false);walker(person(M(0xffb347),true),V(2,0,3),V(2,0,-3),.07,false);
   const cnt=add(.9,.1,.9,m.cyan,5.5,.2,3,g);anim.push(t=>cnt.rotation.y=t)},
  ch4:g=>{shell(g,16,10,3.2,3);racks(g,16,10,4);
   const fk=new THREE.Group();g.add(fk);add(.9,.6,1.2,m.or,0,.5,0,fk);add(.6,.7,.12,m.dark,0,1,.55,fk);const fb=add(.5,.42,.5,m.box,0,.5,1.3,fk);add(.12,1.5,.5,m.dark,.3,.9,.65,fk);
   anim.push(t=>{fk.position.set(Math.sin(t*.5)*4,0,2.2);fk.rotation.y=Math.cos(t*.5)>0?Math.PI/2:-Math.PI/2;fb.position.y=.5+(Math.sin(t)+1)*.3});
   const belt=add(.9,.3,7,m.dark,5.5,.55,-.5,g);const bx=[0,1,2,3].map(i=>add(.5,.4,.5,m.box,5.5,.95,0,g));anim.push(t=>bx.forEach((b,i)=>b.position.z=-3.8+((i*1.8+t*1.2)%7.2)));
   for(let i=0;i<3;i++)walker(person(M(i%2?0xff6a1a:0xffb347),true),V(-5.5+i*5.5,0,4.6),V(-5.5+i*5.5+.8,0,-3),.06+i*.01,false)},
  ch5:g=>{add(12,.15,12,m.ground,0,.08,0,g);const cols=[0xff6a1a,0xf6f3ee,0xdcdcdc,0xffb27a,0xdcdcdc];
   for(let r=0;r<4;r++)for(let c=0;c<3;c++)for(let l=0;l<=(r+c)%3;l++)add(2.4,1.2,5,M(cols[(r*3+c+l)%5]),-4.4+r*2.9,.7+l*1.25,-1+c*0,g).position.z=-4+c*3.6;
   const cr=new THREE.Group();g.add(cr);[-6.5,6.5].forEach(x=>add(.3,6.5,.3,m.dark,x,3.3,0,cr));add(14,.4,.5,m.or,0,6.5,0,cr);const hook=add(.4,1,.4,m.dark,0,5.6,0,cr);const cont=add(2.2,1.1,4.4,M(0xff6a1a),0,4.4,0,cr);
   anim.push(t=>{cr.position.z=-2+Math.sin(t*.4)*4;hook.position.x=cont.position.x=Math.sin(t*.7)*3;cont.position.y=4.4+Math.sin(t*1.1)*.5})},
  ch6:g=>{add(9,.15,9,m.wall,0,.08,0,g);add(5,.4,5,m.dark,0,.3,0,g);const cube=add(2.6,2.6,2.6,m.cyan,0,3,0,g);const core=add(1.2,1.2,1.2,m.or,0,3,0,g);
   const rings=[0,1,2].map(i=>{const r=new THREE.Mesh(new THREE.TorusGeometry(2.4+i*.8,.05,8,64),m.cyan);r.position.y=3;g.add(r);return r});
   const dr=[0,1,2,3].map(()=>add(.5,.12,.5,m.or,0,5,0,g));
   anim.push(t=>{cube.rotation.set(t*.4,t*.6,0);core.rotation.y=-t;rings.forEach((r,i)=>{r.rotation.x=Math.PI/2+Math.sin(t*.5+i)*.5;r.rotation.y=t*(.3+i*.2)});dr.forEach((p,i)=>{const a=t*.9+i*1.57;p.position.set(Math.cos(a)*4,5+Math.sin(t*2+i)*.5,Math.sin(a)*4)})})},
  end:g=>{add(9,.15,9,m.wall,0,.08,0,g);add(5,3,4,m.wall,0,1.6,-1,g);add(5.6,.3,4.6,m.or,0,3.3,-1,g);add(1.2,2,.2,m.dark,0,1.1,1.05,g);add(1.4,.4,.1,m.or,0,2.4,1.15,g);
   const par=add(.8,.6,.8,m.box,1.6,.45,3.4,g);const cu=person(M(0xf6f3ee),false);cu.position.set(0,0,3.6);g.add(cu);anim.push(t=>{cu.l1.rotation.x=Math.sin(t*3)*.15;par.rotation.y=Math.sin(t)*.2})}
 };
 function layoutStations(){
  const secs=["ch1","ch2","ch3","ch4","ch5","ch6"],docH=document.documentElement.scrollHeight,vh=innerHeight,max=Math.max(1,docH-vh);
  secs.forEach((id,i)=>{const el=document.getElementById(id);if(!el)return;const u=Math.min(.97,Math.max(.03,(el.offsetTop+el.offsetHeight/2-vh/2)/max));
   const side=(i%2?1:-1);const g=station(u,side,15,builders[id],id);g.userData.u=u});
  station(1,-1,13,builders.end,'end');makeLinks();
 }
 let ready=false;
 function init(){if(ready)return;ready=true;layoutStations()}
 addEventListener("load",()=>setTimeout(init,300));
 function size(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=innerWidth/innerHeight<1?70:55;cam.updateProjectionMatrix()}
 addEventListener("resize",size);size();
 let sc=0,tgt=0;const upd=()=>{const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);tgt=Math.min(1,Math.max(0,scrollY/max))};addEventListener("scroll",upd,{passive:true});upd();

 const base={bg:new THREE.Color(0x0b0b0f),dayBg:new THREE.Color(0xd9d9de)};
 window.World={
  setLang(N){NAMES_CUR=N;reg.forEach(r=>{const nm=N[r.key];if(!nm||!r.l)return;r.l.material.map.dispose();r.l.material.map=labelTex(nm[0],nm[1]);r.l.material.needsUpdate=true})},
  setDay(b){dayMode=b;const c=b?base.dayBg:base.bg;scene.background=c;scene.fog.color.copy(c);scene.fog.near=b?40:26;scene.fog.far=b?120:85;
   scene.children.forEach(o=>{if(o.isHemisphereLight)o.intensity=b?1.5:.95;if(o.isDirectionalLight)o.intensity=b?1.2:.8});
   m.ground.color.set(b?0x44444c:0x16161c);m.road.color.set(b?0x3b3b44:0x2a2a32);m.lamp.emissiveIntensity=b?0:1;parts.visible=!b&&!liteMode},
  setLite(b){liteMode=b;R.setPixelRatio(b?.8:Math.min(devicePixelRatio,1.5));size();parts.visible=!b&&!dayMode;treeG.visible=trunkG.visible=!b}
 };

 const LINKS={ch1:["case-merchandising.html","Open the merchandising case"],ch2:["#labs","Open the forecast lab"],ch3:["supply-chain-interactive.html","Open the live dashboard"],ch4:["warehouse-3d.html","Open the 3D slotting explorer"],ch5:["case-freight.html","Open the freight case"],ch6:["case-retail-assistant.html","Open the AI assistant"],end:["#contact","Get in touch"]};
 const hudEl=document.getElementById("hudt"),tmpV=new THREE.Vector3();let hudN=0;
 function makeLinks(){reg.sort((a,b)=>a.u-b.u);reg.forEach(r=>{const L=LINKS[r.key];if(!L)return;const a=document.createElement("a");a.className="stn";a.href=L[0];a.dataset.en=L[1];document.body.appendChild(a);r.el=a})}
 function updLinks(){const tr=window.tr||(x=>x);
  reg.forEach(r=>{if(!r.el||!r.l)return;const x=(sc-r.u)/.022,pr=Math.exp(-x*x);
   if(pr>.4){const t=tr(r.el.dataset.en)+" →";if(r.el.textContent!==t)r.el.textContent=t;r.el.style.left="50%";r.el.style.top="82px";r.el.classList.add("on");return}
   r.el.classList.remove("on")});
  if(hudEl&&++hudN%8===0){const nx=reg.find(r=>r.u>sc+.01),NM=(window.LANG&&LANG()==="it"?{}:{}),pct=Math.round(sc*100);
   const nm=nx&&nx.l?(NAMES_CUR[nx.key]||[""])[0]:"";hudEl.textContent="🚚 "+pct+"% · "+(nx?tr("Next stop")+": "+tr(nm):tr("Delivered"))}}
 let NAMES_CUR=NAMES;
 const clock=new THREE.Clock(),still=matchMedia("(prefers-reduced-motion:reduce)").matches;let hid=false;document.addEventListener("visibilitychange",()=>hid=document.hidden);
 const cp=new THREE.Vector3(),ct=new THREE.Vector3();
 let liteMode=false,fr=0,dayMode=false;
 (function loop(){requestAnimationFrame(loop);if(hid)return;if(liteMode&&(++fr&1))return;const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
  sc+=(tgt-sc)*Math.min(1,dt*3.2);
  reg.forEach(r=>{const x=(sc-r.u)/.022,pr=Math.exp(-x*x);r.ring.material.opacity=.12+.75*pr;r.rd.material.opacity=.05+.85*pr;const k=1+.25*pr+.04*Math.sin(t*3);r.ring.scale.set(k,k,k);r.rd.scale.set(k,k,k);if(r.l){r.l.material.opacity=.6+.4*pr;const q=1+.12*pr;r.l.scale.set(8*q,2.1*q,1)}});
  // lead truck
  const L=at(sc,1.5),T=at(Math.min(1,sc+.002),1.5);lead.position.copy(L.p);lead.rotation.y=Math.atan2(T.p.x-L.p.x,T.p.z-L.p.z);lead.w.forEach(w=>w.rotation.x=-t*6);
  // camera behind & above
  const b=at(sc-.07,0),f=at(sc+.055,0);cp.copy(b.p);cp.y=22;ct.copy(f.p);ct.y=1;cam.position.lerp(cp,.12);cam.lookAt(ct);
  if(!still){traffic.forEach(v=>{const s=v.userData;s.u+=s.sp*s.dir*dt*1.0;if(s.u>1.02)s.u=-.02;if(s.u<-.02)s.u=1.02;const a=at(s.u,s.lane);v.position.copy(a.p);v.rotation.y=Math.atan2(a.t.x*s.dir,a.t.z*s.dir);v.w.forEach(w=>w.rotation.x-=dt*5*s.dir)});
   anim.forEach(fn=>fn(t));const pp=pg.attributes.position;for(let i=0;i<pc;i++){let y=pp.getY(i)+dt*.6;if(y>30)y=2;pp.setY(i,y)}pp.needsUpdate=true}
  updLinks();R.render(scene,cam)})();
})();
