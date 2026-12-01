const $=id=>document.getElementById(id),cv=$('c'),mm=$('mm').getContext('2d');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
const NE=()=>ONE?2:8,DM_BOT_HP=160,MAP=380,ZR=[170,110,65,32,12,0],ZD=[1,3,5,8,12,20];
const WP=[{n:'مسدس',d:14,r:.4,rng:60,pel:1,sp:.02,c:0xdddddd},{n:'رشاش',d:8,r:.11,rng:55,pel:1,sp:.05,c:0xe8873a},{n:'شوزن',d:7,r:.85,rng:28,pel:6,sp:.14,c:0xd9453b},{n:'قناصة x8',d:150,h:1110,r:1.3,rng:130,pel:1,sp:0,c:0xa070d8},{n:'ديزرت إيغل',d:42,r:.5,rng:70,pel:1,sp:.015,c:0xffd24a},{n:'UMP',d:9,r:.085,rng:50,pel:1,sp:.05,c:0x5ec8d8},{n:'M500',d:85,h:258,r:.9,rng:55,pel:1,sp:.008,c:0xc79a5a},{n:'ميني شوتغن',d:6,r:.7,rng:24,pel:8,sp:.17,c:0xe05a3a},{n:'SKORP',d:9,r:.07,rng:42,pel:1,sp:.06,c:0x66d9a0},{n:'VSS',d:26,r:.15,rng:80,pel:1,sp:.018,c:0x8aa0c8}];
const COL=[0xe07a5f,0x81b0d4,0xb79ad6,0xd4d17f,0x7fd4b0];
const R=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new THREE.Scene();S.background=new THREE.Color(0x9fd0ee);S.fog=new THREE.Fog(0xbfe0f2,90,300);
const cam=new THREE.PerspectiveCamera(65,1,.1,300);
S.add(new THREE.HemisphereLight(0xffffff,0x6a7a60,.95));const sun=new THREE.DirectionalLight(0xffffff,.6);sun.position.set(50,100,30);S.add(sun);
let W,H;const G=$('g');function rs(){W=G.clientWidth;H=G.clientHeight;R.setSize(W,H);cam.aspect=W/H;cam.fov=W/H<1?85:65;cam.updateProjectionMatrix()}addEventListener('resize',rs);rs();
addEventListener('contextmenu',e=>e.preventDefault());
const BOX=new THREE.BoxGeometry(1,1,1),CYL=new THREE.CylinderGeometry(.45,.45,1.4,10),SPH=new THREE.SphereGeometry(.3,10,8),CONE=new THREE.ConeGeometry(2,5,8),TRK=new THREE.CylinderGeometry(.3,.4,1.5,6),OCT=new THREE.OctahedronGeometry(.5);
const SK=new THREE.MeshLambertMaterial({color:0xf0c8a0}),GUN=new THREE.MeshLambertMaterial({color:0x222222}),LEAF=new THREE.MeshLambertMaterial({color:0x2f5a3a}),BARK=new THREE.MeshLambertMaterial({color:0x5a4030}),TM=new THREE.LineBasicMaterial({color:0xffe9a8});
let revHold=false,revBusy=false,revNear=null,hf=0,nades=[],CS=false,ONE=false,csPh='',csT=0,csRound=0,csScore=[0,0],csInc=0,csBanner='',AR={x0:0,x1:0,z0:0,z1:0},RM=null,MR=null,myLead=null,lastGo=0,pendingSeed=0,mSeed=0,pushT=0,invK=0,invSeen={},zr=Math.random,ldrag=null,lrot=0,lt=0,LS,lcam,lchar,curMode='br',HL=[],matchT=0,houses=[],runOn=false,scoped=false,scT=0,scLock=false,scZ=2,lastSig='',dropT=25,drops=0,world,ents,boxes,trees,walls,pick,tr,zone,zm,P,alive,state='idle',endT=0,last=0,tt=0;
function hitB(x,z,m){for(const b of boxes)if(x>b.x1-m&&x<b.x2+m&&z>b.z1-m&&z<b.z2+m)return true;for(const o of trees)if(Math.hypot(x-o.x,z-o.z)<o.r+m)return true;return false}
function spot(m){let x,z,i=0;do{x=rnd(10,MAP-10);z=rnd(10,MAP-10)}while((hitB(x,z,m)||Math.hypot(x-MAP/2,z-MAP/2)>MAP/2-30)&&i++<80);return{x,z}}
function newTarget(){const z=zone,tr2=ZR[z.ph],d=zr()*Math.max(z.r-tr2,0)*.8,a=zr()*6.28;z.tr=tr2;z.tcx=clamp(z.cx+Math.cos(a)*d,tr2,MAP-tr2);z.tcz=clamp(z.cz+Math.sin(a)*d,tr2,MAP-tr2)}
function outfit(g){const add=(geo,c,x,y,z,sx,sy,sz,rx)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.scale.set(sx,sy,sz);if(rx)m.rotation.x=rx;g.add(m)};
  add(CYL,0x24304a,0,.4,0,1.05,.45,1.05);add(BOX,0x3a5a40,0,1.3,-.42,.55,.75,.25);add(CYL,0xd9453b,0,2.05,0,.8,.14,.8);add(BOX,0xd9453b,0,2,.3,.5,.05,.3);add(new THREE.TorusGeometry(.4,.08,6,14),0xffffff,0,1.5,0,1,1,1,Math.PI/2)}
function mkMesh(c,p){const g=new THREE.Group(),b=new THREE.Mesh(CYL,new THREE.MeshLambertMaterial({color:c}));b.position.y=.8;g.add(b);const h=new THREE.Mesh(SPH,SK);h.position.y=1.8;g.add(h);const gn=new THREE.Mesh(BOX,GUN);gn.scale.set(.15,.15,.9);gn.position.set(.35,1.2,.55);g.add(gn);if(p)outfit(g);return g}
function addPick(x,z,t,w){let m;if(t==='hp')m=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x6fcf97}));else if(t==='sh')m=new THREE.Mesh(OCT,new THREE.MeshLambertMaterial({color:0x4aa3e8}));else{m=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:WP[w].c}));m.scale.set(1.1,.4,.4)}if(t==='hp')m.scale.set(.7,.7,.7);m.position.set(x,1,z);world.add(m);pick.push({x,z,t,w,m})}
function addBox(x1,z1,x2,z2,h,c){boxes.push({x1,x2,z1,z2});const m=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:c}));m.scale.set(x2-x1,h,z2-z1);m.position.set((x1+x2)/2,h/2,(z1+z2)/2);world.add(m)}
function wallSeg(x1,z1,x2,z2,door,c){
  const along=(z2-z1>x2-x1)?'z':'x',L=along==='z'?z2-z1:x2-x1,a0=along==='z'?z1:x1,ops=[];
  if(door)ops.push([.28*L-2,.28*L+2,'d']);ops.push([.72*L-1.9,.72*L+1.9,'w']);ops.sort((p,q)=>p[0]-q[0]);
  const seg=(s,e,y0,y1,col)=>{if(e-s<.05)return null;const bx=along==='z'?{x1,x2,z1:a0+s,z2:a0+e}:{x1:a0+s,x2:a0+e,z1,z2},h=y1-y0,m=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:col}));m.scale.set(bx.x2-bx.x1,h,bx.z2-bx.z1);m.position.set((bx.x1+bx.x2)/2,y0+h/2,(bx.z1+bx.z2)/2);world.add(m);return bx};
  let cur=0;for(const o of ops){const s=Math.max(cur,o[0]),e=o[1],f=seg(cur,s,0,3.2,c);if(f)boxes.push(f);
    if(o[2]==='d')seg(s,e,2.5,3.2,0x5a4030);else{seg(s,e,0,1,c);seg(s,e,2.4,3.2,c);const wb=along==='z'?{x1,x2,z1:a0+s,z2:a0+e}:{x1:a0+s,x2:a0+e,z1,z2};wb.win=true;boxes.push(wb)}
    cur=e}
  const last=seg(cur,L,0,3.2,c);if(last)boxes.push(last)}
function house(x,z,w,d,c){const t=.5,s=Math.floor(rnd(0,4));
  wallSeg(x,z,x+w,z+t,s===0,c);wallSeg(x,z+d-t,x+w,z+d,s===1,c);wallSeg(x,z+t,x+t,z+d-t,s===2,c);wallSeg(x+w-t,z+t,x+w,z+d-t,s===3,c);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(w-2*t,d-2*t),new THREE.MeshLambertMaterial({color:0xb9a98a}));f.rotation.x=-Math.PI/2;f.position.set(x+w/2,.04,z+d/2);world.add(f);const rf=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x8a4b3a}));rf.scale.set(w+.4,.35,d+.4);rf.position.set(x+w/2,3.4,z+d/2);world.add(rf);houses.push({x1:x,x2:x+w,z1:z,z2:z+d,r:rf});
  if(!CS&&Math.random()<.7){const k=Math.random();addPick(x+w/2,z+d/2,Math.random()<.75?'w':'sh',[1,1,2,3,4,4,5,5][Math.floor(k*8)])}}
function reset0(){
  if(world)S.remove(world);world=new THREE.Group();S.add(world);
  ents=[];boxes=[];trees=[];houses=[];matchT=0;nades=[];walls=[];pick=[];tr=[];endT=0;dropT=25;drops=0;
  HL=[];for(let i=0;i<(CS?0:9);i++)HL.push([rnd(50,MAP-50),rnd(50,MAP-50),rnd(22,42),rnd(3,6)]);{const gg=new THREE.PlaneGeometry(MAP+60,MAP+60,100,100);gg.rotateX(-Math.PI/2);const ps=gg.attributes.position,cl=[];for(let i=0;i<ps.count;i++){const x=ps.getX(i)+MAP/2,z=ps.getZ(i)+MAP/2,d=Math.hypot(x-MAP/2,z-MAP/2),h=gh(x,z);ps.setXYZ(i,x,h,z);const c=new THREE.Color(d>MAP/2-34?0xdccb9a:h>1.4?0x6a8a50:0x7a9a62);cl.push(c.r,c.g,c.b)}gg.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));gg.computeVertexNormals();world.add(new THREE.Mesh(gg,new THREE.MeshLambertMaterial({vertexColors:true})))}
  const o=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshLambertMaterial({color:0x2f86c0}));o.rotation.x=-Math.PI/2;o.position.set(MAP/2,-.7,MAP/2);world.add(o);
  const gr=new THREE.GridHelper(MAP,24,0x000000,0x000000);gr.material.transparent=true;gr.material.opacity=.1;
  const hs=[];for(let i=0,n=0;i<(CS?(ONE?8:15):22)&&n<(CS?4000:400);n++){const x=CS?rnd(AR.x0+36,AR.x1-50):rnd(15,MAP-30),z=CS?rnd(AR.z0+6,AR.z1-20):rnd(15,MAP-30);if((!CS&&Math.hypot(x+6-MAP/2,z+6-MAP/2)>MAP/2-34)||gh(x,z)>.5||gh(x+12,z+12)>.5||hs.some(h=>Math.hypot(h[0]-x,h[1]-z)<(CS?19:24)))continue;hs.push([x,z]);house(x,z,rnd(10,14),rnd(10,14),[0xa89478,0x8e9aa6,0xb08a6e][i%3]);i++}
  for(let i=0;i<(CS?500:80);i++){const x=rnd(5,MAP-5),z=rnd(5,MAP-5);if(hitB(x,z,3)||Math.hypot(x-MAP/2,z-MAP/2)>MAP/2-30||(CS&&(!inAR(x,z)||x<AR.x0+34||x>AR.x1-34)))continue;if(CS&&trees.length>40)break;trees.push({x,z,r:.6});const t=new THREE.Mesh(TRK,BARK);t.position.set(x,.75+gh(x,z),z);const c=new THREE.Mesh(CONE,LEAF);c.position.set(x,4+gh(x,z),z);c.scale.setScalar(rnd(.8,1.2));world.add(t,c)}
  for(let i=0;i<(CS?300:14);i++){const x=rnd(8,MAP-8),z=rnd(8,MAP-8);if(hitB(x,z,2.5)||Math.hypot(x-MAP/2,z-MAP/2)>MAP/2-30||(CS&&(!inAR(x,z)||x<AR.x0+34||x>AR.x1-34)))continue;if(CS&&trees.length>52)break;trees.push({x,z,r:1});for(let k=0;k<3;k++){const t=new THREE.Mesh(TIRE,TM2);t.position.set(x,.3+k*.55+gh(x,z),z);world.add(t)}}
  zone={cx:MAP/2,cz:MAP/2,r:CS?1e5:270,ph:0,s:CS?'end':'wait',t:45,dur:1,fx:0,fz:0,fr:0,tr:0,tcx:0,tcz:0};newTarget();if(CS){zone.tcx=MAP/2;zone.tcz=MAP/2;zone.tr=90}
  zm=new THREE.Mesh(new THREE.CylinderGeometry(1,1,50,48,1,true),new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));zm.position.y=25;world.add(zm);zm.visible=!CS;
  for(let i=0;i<(CS?NE():51);i++){const p=CS?{x:AR.x0+20,z:MAP/2}:spot(2),m=mkMesh2(i?COL[i%5]:0xf5d020,!i);m.visible=false;world.add(m);ents.push({x:p.x,z:p.z,hp:i?(ONE?DM_BOT_HP:100):200,mx:i?(ONE?DM_BOT_HP:100):200,st:0,jt:rnd(1.5,11.5),pcol:i?COL[i%5]:0xffffff,sk:0,bst:0,mk:2,pose:0,inv:CS?[0]:(i?[0,[1,2,4,5][Math.floor(Math.random()*4)]]:[0,5]),nm:i?'لاعب '+i:'أنت',y:0,vy:0,sh:0,w:0,cd:0,ang:rnd(0,6.28),bot:i>0,alive:true,kills:0,t:0,gx:p.x,gz:p.z,str:1,aim:0,wl:CS?0:3,wcd:0,wt:0,m})}
  P=ents[0];alive=CS?NE():51;for(const e of ents)e.w=CS?0:e.inv[1];if(CS){pl=null}else mkPlane();P.team=1;P.rs={0:Infinity,1:90,2:24,3:15,4:35,5:120};(prof.sq||[]).map(id=>(prof.fr||[]).find(f=>f.id===id)).filter(f=>f&&!ONE&&!(RM&&partyPeers().some(p=>String(p.presence.u)===f.id))).forEach((f,i)=>{const a=ents[i+1];a.team=1;a.ally=true;a.nm=f.name;a.m.add(tagSprite(i+2));a.tagged=true});
  for(let i=0;i<(CS?0:110);i++){const p=spot(1),q=Math.random();let t='hp',w=0;if(q>.35&&q<.6)t='sh';else if(q>=.6){t='w';const k=Math.random();w=[1,1,2,3,4,4,5,5][Math.floor(k*8)]}addPick(p.x,p.z,t,w)}
  if(CS)csInit();
}
function col(e){const r=.6;for(const b of boxes){const cx=clamp(e.x,b.x1,b.x2),cz=clamp(e.z,b.z1,b.z2),dx=e.x-cx,dz=e.z-cz,d=Math.hypot(dx,dz);if(d<r){if(d>0){e.x=cx+dx/d*r;e.z=cz+dz/d*r}else e.x=b.x2+r}}
  for(const o of trees){const dx=e.x-o.x,dz=e.z-o.z,d=Math.hypot(dx,dz),m=r+o.r;if(d<m&&d>0){e.x=o.x+dx/d*m;e.z=o.z+dz/d*m}}}
function mv(e,dx,dz,dt,sp){const l=Math.hypot(dx,dz);e.spd=Math.min(l,1)*sp;if(l>1){dx/=l;dz/=l}e.x=clamp(e.x+dx*sp*dt,2,MAP-2);e.z=clamp(e.z+dz*sp*dt,2,MAP-2);if(CS){e.x=clamp(e.x,AR.x0+2,AR.x1-2);e.z=clamp(e.z,AR.z0+2,AR.z1-2)}else{const ox=e.x-MAP/2,oz=e.z-MAP/2,od=Math.hypot(ox,oz);if(od>MAP/2-14){e.x=MAP/2+ox/od*(MAP/2-14);e.z=MAP/2+oz/od*(MAP/2-14)}}col(e)}
function rb(ox,oz,dx,dz,b){let t0=0,t1=1e9;
  if(Math.abs(dx)<1e-9){if(ox<b.x1||ox>b.x2)return Infinity}else{let a=(b.x1-ox)/dx,c=(b.x2-ox)/dx;if(a>c)[a,c]=[c,a];t0=Math.max(t0,a);t1=Math.min(t1,c)}
  if(Math.abs(dz)<1e-9){if(oz<b.z1||oz>b.z2)return Infinity}else{let a=(b.z1-oz)/dz,c=(b.z2-oz)/dz;if(a>c)[a,c]=[c,a];t0=Math.max(t0,a);t1=Math.min(t1,c)}
  return t0<=t1?t0:Infinity}
function rc(ox,oz,dx,dz,cx,cz,r){const fx=cx-ox,fz=cz-oz,tc=fx*dx+fz*dz;if(tc<0)return Infinity;const d2=fx*fx+fz*fz-tc*tc;if(d2>r*r)return Infinity;return Math.max(tc-Math.sqrt(r*r-d2),0)}
function cast(ox,oz,dx,dz,range,ign,oy,pa){oy=oy||1.3;pa=pa||0;let best=range,hit=null;
  for(const b of boxes){const t=rb(ox,oz,dx,dz,b);if(t<best){if(b.win){const y=oy+Math.tan(pa)*t;if(y>1&&y<2.5)continue}best=t;hit=b}}
  for(const o of trees){const t=rc(ox,oz,dx,dz,o.x,o.z,o.r);if(t<best){best=t;hit=o}}
  for(const e of ents){if(e===ign||!e.alive||e.y>.6)continue;const t=rc(ox,oz,dx,dz,e.x,e.z,e.pose===2?.35:.6);if(t<best){best=t;hit=e}}
  return{t:best,h:hit}}
function tracer(a,b,c,d,e,f){const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(a,b,c),new THREE.Vector3(d,e,f)]),m=new THREE.Line(g,TM);world.add(m);tr.push({m,t:.07})}
function wdmg(w,d){w.hp-=d;w.mesh.material.opacity=.2+.4*Math.max(w.hp,0)/120;if(w.hp<=0)rmWall(w)}
function rmWall(w){world.remove(w.mesh);boxes.splice(boxes.indexOf(w),1);walls.splice(walls.indexOf(w),1)}
function placeWall(e){
  if(e.wl<1||e.wcd>0||!e.alive||e.kn)return;e.wl--;e.wcd=.8;if(e===P)snd(500,.15,'sawtooth',.04);
  const dx=Math.sin(e.ang),dz=Math.cos(e.ang),ax=Math.abs(dz)>Math.abs(dx),w=ax?4.6:.5,d=ax?.5:4.6,cx=e.x+dx*3,cz=e.z+dz*3;
  const m=new THREE.Mesh(BOX,new THREE.MeshPhongMaterial({color:0x9fe3ff,transparent:true,opacity:.6,shininess:90,specular:0xffffff,depthWrite:false}));m.scale.set(w,2.6,d);m.position.set(cx,1.3,cz);
  const ed=new THREE.LineSegments(new THREE.EdgesGeometry(BOX),new THREE.LineBasicMaterial({color:0xffffff}));m.add(ed);world.add(m);
  const b={x1:cx-w/2,x2:cx+w/2,z1:cz-d/2,z2:cz+d/2,wall:true,hp:120,mesh:m};boxes.push(b);walls.push(b);if(walls.length>36)rmWall(walls[0]);
}
function dmg(e,d,by){
  if(!e.alive||e.prot>0||e.remote)return;if(by===P&&e!==P)P.dd=(P.dd||0)+d;if(e.bot&&by){e.hurt=1;e.last=by}if(e===P&&by){snd(110,.12,'sawtooth',.08);try{navigator.vibrate(40)}catch(_){}$('hit').style.opacity=1;setTimeout(()=>$('hit').style.opacity=0,120)}
  if(e.kn){e.kh-=d;if(e.kh>0)return;e.hp=0}else{if(e.sh>0){const a=Math.min(e.sh,d);e.sh-=a;d-=a}e.hp-=d}
  if(e.hp<=0&&!e.kn&&canKnock(e)){knock(e,by);return}
  if(e.hp<=0){e.kn=false;e.alive=false;world.remove(e.m);if(by){by.kills++;if(CS)by.coin=(by.coin||0)+150;feed(by.nm+' أقصى '+e.nm);if(by===P){killSnd();skull()}}else feed(e.nm+' سقط خارج المنطقة');if(e===P){P.rank=alive;P.dt=(P.dt||0)+1;if(matchT<REV&&!P.revived&&!CS)feed('💔 ستُحيا بعد 3 ثوانٍ ❤')}alive--;if(!CS){if(e.w>0)addPick(e.x,e.z,'w',e.w);else addPick(e.x,e.z,'hp',0)}}
}
function shoot(e){
  if(e.cd>0||e.kn)return;const w=WP[e.w];if(!e.bot){e.am=e.am||{};if(e.rl>0)return;if(e.am[e.w]===undefined)e.am[e.w]=MAG[e.w];if(e.am[e.w]<=0){reload(e);return}e.am[e.w]--}e.cd=w.r;let a=e.ang,pa=(e.pit||0)+(e.rcl||0);if(e===P){e.rcl=Math.min((e.rcl||0)+RC[e.w]*rnd(.8,1.2),.25);e.ang+=rnd(-.5,.5)*RC[e.w]}if(e===P)gun(e.w,1);else if(Math.hypot(e.x-P.x,e.z-P.z)<45)gun(e.w,.3);if(e.gm){const f=new THREE.Mesh(BOX,FL);f.scale.set(.18,.18,.3);f.position.set(0,0,.75);e.gm.add(f);setTimeout(()=>{if(e.gm)e.gm.remove(f)},45)}
  if(!e.bot){let bd=scoped?.05:.2,ba=null,bdist=1,bo=null;for(const o of ents){if(o===e||!o.alive||(e.team&&o.team===e.team))continue;const dx=o.x-e.x,dz=o.z-e.z;if(Math.hypot(dx,dz)>w.rng)continue;const oa=Math.atan2(dx,dz),df=Math.abs(Math.atan2(Math.sin(oa-a),Math.cos(oa-a)));if(df<bd){bd=df;ba=oa;bdist=Math.max(Math.hypot(dx,dz),1);bo=o}}if(ba!==null)a=ba+(scoped?rnd(-.45,.45)/bdist:0);if(bo){const k=bo.kn?.4:[1,.8,.5][bo.pose||0],gy=gh(e.x,e.z)+e.y+1.3,ty=gh(bo.x,bo.z)+bo.y,hp=Math.atan2(ty+1.9*k-gy,bdist),bp=Math.atan2(ty+1*k-gy,bdist),mp=e.pit||0;pa=(mp>bp+.03&&mp<hp+.35)?hp:(Math.abs(mp-bp)<.18?bp:mp);pa+=(e.rcl||0)*.4}}
  let tot=0,tg=null,hdf=false;for(let i=0;i<w.pel;i++){const aa=a+rnd(-w.sp,w.sp),dx=Math.sin(aa),dz=Math.cos(aa),r=cast(e.x,e.z,dx,dz,w.rng,e,1.3+gh(e.x,e.z)+e.y,pa),h=r.h;let d=w.d*(e.bot&&w.d<100?.9:1);let miss=!!(h&&h.alive!==undefined&&e.team&&h.team===e.team);if(!miss&&h&&h.alive!==undefined){const k=h.kn?.4:[1,.8,.5][h.pose||0],hy=1.3+gh(e.x,e.z)+e.y+Math.tan(pa)*r.t-(gh(h.x,h.z)+h.y);if(hy>2.3*k||hy<.05)miss=true;else if(hy>1.55*k){d=w.h||(e.bot?d*1.4:d*1.6);if(h.hm)d*=.6;hdf=true;if(e===P)P.hs=(P.hs||0)+1}}
    if(h&&!miss){if(h.alive!==undefined){dmg(h,d,e);tot+=d;tg=h}else if(h.wall)wdmg(h,d)}
    tracer(e.x+dx*.8,1.3+e.y,e.z+dz*.8,e.x+dx*r.t,1.3+e.y+Math.tan(pa)*r.t,e.z+dz*r.t)}if(tot&&e===P)dnum(tg.x,tg.z,tot,hdf);
}
const _v=new THREE.Vector3();function dnum(x,z,n,hd){snd(hd?1500:900,.06,'triangle',.07);_v.set(x,2.4,z).project(cam);if(_v.z>1)return;const d=document.createElement('div');d.className='dn';d.textContent='-'+Math.round(n)+(hd?' 💀':'');if(hd){d.style.color='#ff4a3d';d.style.fontSize='32px'}d.style.left=(_v.x*.5+.5)*W+'px';d.style.top=(-_v.y*.5+.5)*H+'px';G.appendChild(d);setTimeout(()=>d.remove(),700)}
let AC;function snd(f,d,ty,v){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=ty||'square';o.frequency.value=f;g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(t+d)}catch(_){}}
function feed(t){const d=document.createElement('div');d.className='fd';d.textContent=t;const f=$('feed');f.appendChild(d);while(f.children.length>4)f.firstChild.remove();setTimeout(()=>d.remove(),4000)}
function airdrop(){drops++;let x,z,i=0;do{const a=zr()*6.28,d=zr()*Math.max(zone.r*.6,4);x=clamp(zone.cx+Math.cos(a)*d,8,MAP-8);z=clamp(zone.cz+Math.sin(a)*d,8,MAP-8)}while(hitB(x,z,2)&&i++<40);addPick(x,z,'c',3);const k=pick[pick.length-1];k.m.material.color.set(0xffd24a);k.m.scale.set(1.6,1.6,1.6);k.crate=true;const bm=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,50,6),new THREE.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.35}));bm.position.y=15;k.m.add(bm);feed('📦 سقط صندوق إمداد! راقبه على الخريطة');snd(520,.3,'triangle',.07)}
const RC=[.03,.02,.07,.12,.09,.015,.12,.06,.02,.025],SC=[[],[2,4],[],[2,4,8],[],[2,4],[],[],[2,4],[2,4]],REV=300,MAG=[12,30,6,5,7,30,6,5,20,15],TIRE=new THREE.CylinderGeometry(.9,.9,.5,12),TM2=new THREE.MeshLambertMaterial({color:0x1e1e20}),PY=110,CAN=new THREE.SphereGeometry(2.4,12,6,0,6.283,0,1.5708);let pl,NB;
const IC=['<path d="M10 6h32v8H27l-2 10h-9l2-10H10z"/>','<path d="M4 8h42v7H35l-2 11h-8l2-11H4z"/><rect x="46" y="9" width="14" height="4"/>','<rect x="2" y="9" width="46" height="4"/><path d="M26 13h24l8 3-2 5H44l-2-3H26z"/>','<rect x="2" y="12" width="58" height="3"/><rect x="16" y="6" width="22" height="5" rx="2"/><path d="M42 10h16l4 12h-8z"/>','<path d="M6 5h46v10H31l-2 10H19l2-10H6z"/>','<path d="M6 8h36v7H35l-1 11h-8l1-11H6z"/><rect x="42" y="9" width="14" height="4"/><rect x="1" y="8" width="5" height="8"/>','<path d="M8 6h34v7h-8l-3 12H20l3-12H8z"/><rect x="42" y="7" width="12" height="4"/>','<rect x="4" y="9" width="36" height="4"/><path d="M22 13h20l6 3-2 5H38l-2-3H22z"/>','<path d="M12 8h30v6H34l-1 11h-7l1-11H12z"/><rect x="4" y="9" width="8" height="4"/>','<rect x="2" y="11" width="50" height="3"/><rect x="14" y="7" width="18" height="4" rx="2"/><path d="M40 9h14l5 12h-8z"/>'];
function icon(i){return '<svg viewBox="0 0 64 28">'+IC[i]+'</svg>'}
function renderWB(){$('wb').innerHTML=P.inv.map(i=>'<div class="sl'+(i===P.w?' on':'')+'" data-i="'+i+'">'+icon(i)+'<b>'+(P.rs&&P.rs[i]!==undefined?(P.rs[i]===Infinity?'∞':P.rs[i]):'')+'</b></div>').join('')+'<div class="sl" data-i="m"><span>👊</span><b>∞</b></div>'}
function gun(w,v){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,c=[[.07,2500,.5,220],[.045,3000,.35,200],[.28,900,.9,110],[.5,1200,1,130],[.15,1500,.8,160],[.04,3200,.3,260],[.6,1100,1,120],[.3,950,.9,110],[.045,3000,.33,210],[.1,2200,.25,300]][w];
  if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),o=AC.createOscillator(),og=AC.createGain();
  s.buffer=NB;f.type='lowpass';f.frequency.value=c[1];g.gain.setValueAtTime(c[2]*v*.5,t);g.gain.exponentialRampToValueAtTime(.001,t+c[0]);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+c[0]);
  o.frequency.setValueAtTime(c[3],t);o.frequency.exponentialRampToValueAtTime(40,t+c[0]);og.gain.setValueAtTime(c[2]*v*.3,t);og.gain.exponentialRampToValueAtTime(.001,t+c[0]);o.connect(og);og.connect(AC.destination);o.start(t);o.stop(t+c[0])}catch(_){}}
function reload(e){if(e.rl>0||e.bot)return;e.am=e.am||{};if((e.am[e.w]===undefined?MAG[e.w]:e.am[e.w])>=MAG[e.w])return;if(e.rs&&e.rs[e.w]<=0){feed('لا توجد ذخيرة احتياطية');return}e.rl=1.6;e.rw=e.w}
function mvStick(e){let dx=e.clientX-mp.ox,dy=e.clientY-mp.oy;const l=Math.hypot(dx,dy);if(l>55){dx*=55/l;dy*=55/l}jx=dx/55;jy=dy/55;$('jk').style.transform='translate('+dx+'px,'+dy+'px)'}
function anim(e,dt){e.ph=(e.ph||0)+(e.spd||0)*dt*1.3;const lg=e.m.userData.lg;if(lg){const s=Math.sin(e.ph)*Math.min((e.spd||0)/8,1)*.9;lg[0].rotation.x=s;lg[1].rotation.x=-s}e.m.rotation.order='YXZ';e.m.rotation.x=e.kn?1.05:0;e.m.scale.y=e.kn?.7:[1,.8,.5][e.pose||0];e.spd=0}
function gh(x,z){let h=0;for(const q of HL)h+=q[3]*Math.exp(-((x-q[0])**2+(z-q[1])**2)/(q[2]*q[2]));const d=Math.hypot(x-MAP/2,z-MAP/2);if(d>MAP/2-30)h-=((d-(MAP/2-30))/30)**2*2.2;return h}
function fmt(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function respawn(){P.kn=false;P.revived=true;const p=spot(2);P.x=zone.cx;P.z=zone.cz;P.hp=P.mx;P.sh=0;P.alive=true;P.st=1;P.y=PY;P.vy=0;P.pose=0;P.inv=[0,5];P.w=5;P.gw=-1;P.am={};P.rs={0:Infinity,1:90,2:24,3:15,4:35,5:120};P.rl=0;P.prot=8;P.mk=Math.max(P.mk,1);P.m.visible=true;world.add(P.m);jmp(P);alive++;endT=0;scoped=false;scLock=false;lastSig='';feed('❤ أحييت وسط المنطقة وتسقط بالمظلة')}
const DEF={name:'بطل',lv:1,xp:0,gold:1500,gems:100,br:{rp:0},cs:{rp:0},dm:{rp:0},wins:0,kills:0,matches:0,fr:[],sq:[]},TIERS=[['برونز','#b8743d',0],['فضي','#c9d3dc',200],['ذهبي','#f2c14e',500],['بلاتيني','#5ec8d8',900],['ألماسي','#6aa9ff',1400],['هيروي','#ff6b5a',2000],['جراند ماستر','#c084fc',2800]];
let prof;try{prof=Object.assign({},DEF,JSON.parse(localStorage.getItem('arena_prof_v1')||'{}'))}catch(_){prof=Object.assign({},DEF)}
function save(){try{localStorage.setItem('arena_prof_v1',JSON.stringify(prof))}catch(_){}}
function rankOf(rp){let i=0;while(i<TIERS.length-1&&rp>=TIERS[i+1][2])i++;const lo=TIERS[i][2],hi=TIERS[i+1]?TIERS[i+1][2]:lo+600,sub=Math.min(2,Math.floor((rp-lo)/((hi-lo)/3)));return{n:TIERS[i][0],c:TIERS[i][1],s:['I','II','III'][sub],lo,hi}}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}
function award(win){if(CS)return awardCS(win);const k=P.kills,r=win?1:(P.rank||51),xp=Math.round(40+k*25+(P.dd||0)/25+(win?150:0)+(51-r)*2),gold=60+k*15+(win?250:0),d=win?60:r<=5?35:r<=10?15:r<=25?0:-10,rp=d+(d!==0?k*3:Math.min(k,3));
  prof.xp+=xp;while(prof.xp>=prof.lv*120){prof.xp-=prof.lv*120;prof.lv++}prof.gold+=gold;prof.br.rp=Math.max(0,prof.br.rp+rp);prof.matches++;prof.kills+=k;if(win)prof.wins++;save();const a=rankOf(prof.br.rp);
  return '+'+xp+' خبرة · +'+gold+' ذهب · '+(rp>=0?'+':'')+rp+' نقاط تصنيف<br>التصنيف: '+a.n+' '+a.s}
function updateLobbyUI(){if(!prof.id){prof.id=genId();save()}$('pid').textContent='ID: '+prof.id+' 📋';$('pname').value=prof.name;$('lvt').textContent='Lv.'+prof.lv;$('xpb').style.width=Math.min(100,prof.xp/(prof.lv*120)*100)+'%';$('gold').textContent=prof.gold.toLocaleString('en');$('gems').textContent=prof.gems.toLocaleString('en');
  prof.dm=prof.dm||{rp:0};const m=prof[curMode],r=rankOf(m.rp);$('rkb').style.setProperty('--c',r.c);$('rkb').textContent=r.s;$('rkn').textContent=r.n+' '+r.s;$('rkm').textContent=({br:'باتل رويال',cs:'كلاش سكواد',dm:'مبارزة 1 ضد 1'}[curMode])+' · '+m.rp+' نقطة';const f=$('rkf');f.style.setProperty('--c',r.c);f.style.width=Math.min(100,(m.rp-r.lo)/(r.hi-r.lo)*100)+'%'}
function initLobby(){
  LS=new THREE.Scene();lcam=new THREE.PerspectiveCamera(30,1,.1,50);lcam.position.set(0,1.35,6.4);lcam.lookAt(0,1.15,0);
  LS.add(new THREE.HemisphereLight(0xffe2c0,0x331a10,.9));const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(3,4,5);LS.add(dl);const rim=new THREE.DirectionalLight(0xff9a3c,.9);rim.position.set(-4,2,-3);LS.add(rim);
  lchar=mkMesh2(0xf5d020,true);setGun({m:lchar,w:5});LS.add(lchar);
  const pd=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.2,.12,32),new THREE.MeshLambertMaterial({color:0x2a1a14,emissive:0x552200}));pd.position.y=-.06;LS.add(pd);
  const rg=new THREE.Mesh(new THREE.TorusGeometry(1.15,.04,8,48),new THREE.MeshBasicMaterial({color:0xffb347}));rg.rotation.x=Math.PI/2;rg.position.y=.02;LS.add(rg);
  if(!prof.se||prof.se<Date.now()){prof.se=Date.now()+30*864e5;save()}
  document.querySelectorAll('.mn,.tb,.fr,.ic span,.cur u').forEach(b=>b.onclick=()=>toast('قريباً — نكمله بعد اللوبي'));
  document.querySelectorAll('.md').forEach(b=>b.onclick=()=>{curMode=b.dataset.m;document.querySelectorAll('.md').forEach(x=>x.classList.toggle('on',x===b));updateLobbyUI()});
  $('pname').onchange=()=>{prof.name=($('pname').value||'بطل').slice(0,14);save();pushLobby()};$('start').onclick=onStart;$('go').onclick=goLobby;$('fsb').onclick=goFull;$('stb').onclick=openUIEd;uiInit();$('addf').onclick=()=>{$('fm').classList.remove('hide');setTimeout(()=>$('fid').focus(),50)};$('fok').onclick=addFriend;$('fno').onclick=()=>$('fm').classList.add('hide');$('pid').onclick=copyId;$('onc').onclick=openOnl;$('olc').onclick=()=>$('olp').classList.add('hide');$('fid').onkeydown=e=>{if(e.key==='Enter')addFriend()};
  state='lobby';$('g').classList.add('lb');rs();updateLobbyUI();renderFriends();initOnline()}
function goLobby(){leaveMatch();mSeed=0;state='lobby';scoped=false;try{document.exitPointerLock()}catch(_){}$('ov').classList.add('hide');$('lobby').classList.remove('hide');$('g').classList.remove('pl');$('g').classList.add('lb');updateLobbyUI()}
function fsq(){try{const e=document.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;if(f){const r=f.call(e);if(r&&r.catch)r.catch(()=>{})}}catch(_){}}
function goFull(){fsq();setTimeout(()=>{if(!document.fullscreenElement&&!document.webkitFullscreenElement)toast('الشاشة الكاملة غير متاحة هنا — افتح الرابط في المتصفح مباشرة')},400)}
const FC=['#e07a5f','#81b0d4','#b79ad6','#7fd4b0','#d4d17f','#f2a33a'];let lteam=[];
function genId(){return String(Math.floor(1e8+Math.random()*9e8))}
function renderFriendsOld(){const l=$('fl');l.innerHTML='';
  for(const f of prof.fr){const d=document.createElement('div'),inq=prof.sq.includes(f.id);d.className='fr'+(inq?' in':'');d.style.setProperty('--c',f.c);d.innerHTML='<i></i><span>'+f.name+'<small>ID ..'+f.id.slice(-4)+(inq?' · في فريقك':' · اضغط للدعوة')+'</small></span><em></em>';d.onclick=()=>toggleSquad(f.id);l.appendChild(d)}
  if(!prof.fr.length)l.innerHTML='<div class="fr" style="--c:#555"><i></i><span>أضف صديقاً بـ ID</span></div>';
  const q=$('squad');q.innerHTML='<span>فريقك</span><div class="sq f" style="--c:#f5d020;color:#222">أنا</div>';
  for(let i=0;i<3;i++){const id=prof.sq[i],f=prof.fr.find(x=>x.id===id),d=document.createElement('div');d.className='sq'+(f?' f':'');if(f){d.style.setProperty('--c',f.c);d.textContent=f.name.slice(-2);d.title=f.name;d.onclick=()=>toggleSquad(f.id)}else{d.textContent='+';d.onclick=()=>toast('أضف صديقاً ثم اضغط عليه لدعوته')}q.appendChild(d)}
  lobbyTeam()}
function toggleSquad(id){const i=prof.sq.indexOf(id);if(i>=0){prof.sq.splice(i,1);toast('أُزيل من الفريق')}else if(prof.sq.length>=3)toast('الفريق ممتلئ (4 لاعبين)');else{prof.sq.push(id);toast('انضم الصديق إلى فريقك ✓')}save();renderFriends()}
function addFriend(){const v=$('fid').value.trim();if(!/^\d{9}$/.test(v)){toast('ID غير صحيح: يجب أن يكون 9 أرقام');return}if(v===prof.id){toast('هذا ID حسابك أنت');return}if(prof.fr.some(f=>f.id===v)){toast('هذا الصديق مضاف مسبقاً');return}
  prof.fr.push({id:v,name:'لاعب_'+v.slice(-4),c:FC[prof.fr.length%FC.length]});save();$('fm').classList.add('hide');$('fid').value='';renderFriends();toast('تمت الإضافة — اضغط عليه لدعوته للفريق')}
function lobbyTeamOld(){for(const m of lteam)LS.remove(m);lteam=[];const pos=[[-1.5,-.3],[1.5,-.3],[-2.9,-.9]];prof.sq.slice(0,3).forEach((id,i)=>{const f=prof.fr.find(x=>x.id===id);if(!f)return;const m=mkMesh2(parseInt(f.c.slice(1),16),false);setGun({m,w:1});m.position.set(pos[i][0],0,pos[i][1]);m.rotation.y=.3-pos[i][0]*.12;LS.add(m);lteam.push(m)})}
function copyId(){try{navigator.clipboard.writeText(prof.id)}catch(_){}toast('تم نسخ ID: '+prof.id)}
function mb(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function reset(){zr=mSeed?mb(mSeed^12345):Math.random;const R0=Math.random;if(mSeed)Math.random=mb(mSeed);try{reset0()}finally{Math.random=R0}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function hc(id){return FC[(parseInt(String(id).slice(-3),10)||0)%FC.length]}
let gameSocket=null,lobbyPeersCache=[],matchPeersCache=[],onlineTimer=null;
function others(){return RM?RM.peers().filter(p=>!p.isMe&&p.presence&&/^\d{9}$/.test(String(p.presence.u))):[]}
function partyPeers(){return others().filter(p=>p.presence.u!==prof.id&&(p.presence.u===myLead||p.presence.lead===myLead))}
function pushLobby(){if(!RM)return;const r=rankOf(prof.br.rp);RM.presence({u:prof.id,n:prof.name,lv:prof.lv,rk:r.n+' '+r.s,lead:myLead||prof.id,st:(state==='play'||state==='over')?'m':'l'}).catch(()=>{})}
function makePeer(d){return {peer:d.peer,isMe:!!d.isMe,presence:d.presence||{}}}
async function initOnline(){
  try{
    if(typeof window.io!=='function'){toast('تعذر تحميل مكتبة الاتصال');return}
    if(!GAME_CONFIG.SERVER_URL){const el=$('onc');if(el)el.textContent='📴 أوفلاين';return}
    gameSocket=window.io(GAME_CONFIG.SERVER_URL,{transports:['websocket','polling']});
    const emitPresence=data=>new Promise(resolve=>{if(!gameSocket||!gameSocket.connected){resolve(false);return}gameSocket.emit('lobby:presence',data,()=>resolve(true))});
    RM={
      peers:()=>lobbyPeersCache,
      presence:data=>emitPresence(data),
      onPeers:fn=>{RM._onPeers=fn},
      join:async roomName=>{
        if(MR)MR.leave();
        gameSocket.emit('match:join',{room:String(roomName)});
        MR={
          peers:()=>matchPeersCache,
          presence:data=>new Promise(resolve=>{if(!gameSocket||!gameSocket.connected){resolve(false);return}gameSocket.emit('match:presence',data,()=>resolve(true))}),
          onPeers:fn=>{MR._onPeers=fn},
          leave:()=>{if(gameSocket&&gameSocket.connected)gameSocket.emit('match:leave');matchPeersCache=[];MR=null}
        };
        return MR;
      }
    };
    gameSocket.on('connect',()=>{myLead=myLead||prof.id;pushLobby();if(MR&&mSeed)gameSocket.emit('match:join',{room:'m'+mSeed})});
    gameSocket.on('lobby:snapshot',list=>{lobbyPeersCache=(list||[]).map(makePeer);if(RM&&RM._onPeers)RM._onPeers();else lobbyPeers()});
    gameSocket.on('match:snapshot',list=>{matchPeersCache=(list||[]).map(makePeer);if(MR&&MR._onPeers)MR._onPeers();else matchPeers()});
    gameSocket.on('match:joined',()=>{if(MR&&MR._onPeers)MR._onPeers();else matchPeers()});
    gameSocket.on('connect_error',()=>{const el=$('onc');if(el)el.textContent='🌐 غير متصل'});
    gameSocket.on('disconnect',()=>{lobbyPeersCache=[];matchPeersCache=[];const el=$('onc');if(el)el.textContent='🌐 انقطع الاتصال'});
    RM.onPeers(()=>lobbyPeers());
    if(onlineTimer)clearInterval(onlineTimer);onlineTimer=setInterval(pushLobby,5000);
    if(gameSocket.connected)pushLobby();
  }catch(e){toast('فشل الاتصال بالسيرفر')}
}
function lobbyPeers(){if(!RM)return;const ps=others();$('onc').textContent='🌐 '+(ps.length+1);let ch=false;
  for(const f of prof.fr){const p=ps.find(x=>String(x.presence.u)===f.id);if(p&&p.presence.n){const nn=String(p.presence.n).slice(0,14);if(f.name!==nn){f.name=nn;ch=true}}}if(ch)save();
  for(const p of ps){const iv=p.presence.inv;if(iv&&iv.to===prof.id&&invSeen[p.presence.u]!==iv.k){invSeen[p.presence.u]=iv.k;if(state==='lobby'&&Date.now()-iv.k<60000)showInv(p)}}
  if(state==='lobby'&&myLead!==prof.id){const L=ps.find(x=>x.presence.u===myLead);if(!L){myLead=prof.id;pushLobby()}else if(L.presence.go&&L.presence.go.k!==lastGo){lastGo=L.presence.go.k;pendingSeed=L.presence.go.s|0;startGame()}}
  if(state==='lobby'){renderFriends();renderOnl()}}
function showInv(p){const b=$('inv');b.innerHTML='';const t=document.createElement('span');t.textContent=(p.presence.n||'لاعب')+' يدعوك إلى فريقه';const a=document.createElement('button');a.textContent='قبول';a.onclick=()=>{myLead=p.presence.u;lastGo=(p.presence.go&&p.presence.go.k)||0;pushLobby();b.classList.add('hide');toast('انضممت إلى الفريق ✓');renderFriends()};const r=document.createElement('button');r.textContent='رفض';r.onclick=()=>b.classList.add('hide');b.append(t,a,r);b.classList.remove('hide');setTimeout(()=>b.classList.add('hide'),20000)}
function inviteFriend(f){RM.presence({inv:{to:f.id,k:Date.now()}}).catch(()=>{});toast('تم إرسال الدعوة إلى '+f.name)}
function friendClick(f){if(RM&&others().some(x=>String(x.presence.u)===f.id)){if(partyPeers().some(x=>String(x.presence.u)===f.id))toast('هو في فريقك بالفعل');else inviteFriend(f)}else toggleSquad(f.id)}
function renderFriends(){const l=$('fl');l.innerHTML='';const ps=others();
  for(const f of prof.fr){const on=ps.some(x=>String(x.presence.u)===f.id),inq=prof.sq.includes(f.id),inp=partyPeers().some(x=>String(x.presence.u)===f.id),d=document.createElement('div');d.className='fr'+(inq||inp?' in':'');d.style.setProperty('--c',f.c);d.innerHTML='<i></i><span>'+esc(f.name)+'<small>ID ..'+esc(f.id.slice(-4))+(inp?' · في الفريق':on?' · متصل — اضغط للدعوة':inq?' · حليف':' · غير متصل')+'</small></span><em></em>';d.lastChild.style.background=on?'var(--ok)':'#777';d.onclick=()=>friendClick(f);l.appendChild(d)}
  if(!prof.fr.length)l.innerHTML='<div class="fr" style="--c:#555"><i></i><span>أضف صديقاً بـ ID</span></div>';
  const q=$('squad');q.innerHTML='<span>فريقك</span>';const me=document.createElement('div');me.className='sq f';me.style.cssText='--c:#3a8bff;color:#fff';me.textContent='1';me.onclick=()=>{if(myLead&&myLead!==prof.id){myLead=prof.id;pushLobby();toast('غادرت الفريق');renderFriends()}};q.appendChild(me);
  const slots=[];for(const p of partyPeers())slots.push({n:p.presence.n||'لاعب',c:hc(p.presence.u),live:1,id:String(p.presence.u)});for(const id of prof.sq){const f=prof.fr.find(x=>x.id===id);if(f&&!slots.some(s=>s.id===id))slots.push({n:f.name,c:f.c,id})}
  for(let i=0;i<3;i++){const s=slots[i],d=document.createElement('div');d.className='sq'+(s?' f':'');if(s){d.style.setProperty('--c',SLOTC[i+1]);d.style.color=i===0?'#222':'#fff';d.textContent=String(i+2);d.title=s.n+(s.live?' (متصل)':'');if(!s.live)d.onclick=()=>toggleSquad(s.id)}else{d.textContent='+';d.onclick=()=>toast('ادعُ صديقاً متصلاً من قائمة الأصدقاء')}q.appendChild(d)}
  lobbyTeam(slots)}
function lobbyTeam(slots){if(!LS)return;for(const m of lteam)LS.remove(m);lteam=[];const pos=[[-1.5,-.3],[1.5,-.3],[-2.9,-.9]];(slots||[]).slice(0,3).forEach((s,i)=>{const m=mkMesh2(parseInt(SLOTC[i+1].slice(1),16),false);setGun({m,w:1});m.position.set(pos[i][0],0,pos[i][1]);m.rotation.y=.3-pos[i][0]*.12;LS.add(m);lteam.push(m)})}
function openOnl(){if(!RM){toast('اتصل بسيرفر Termux أولاً');return}$('olp').classList.remove('hide');renderOnl()}
function renderOnl(){const l=$('oll');if(!l||$('olp').classList.contains('hide'))return;l.innerHTML='';const ps=others();if(!ps.length){l.innerHTML='<div class="ol">لا أحد آخر متصل الآن</div>';return}
  for(const p of ps){const d=p.presence,row=document.createElement('div');row.className='ol';row.innerHTML='<span>'+esc(d.n||'لاعب')+' <small>Lv.'+(d.lv|0)+' · '+esc(d.rk||'')+' · ID ..'+esc(String(d.u).slice(-4))+'</small></span>';
    if(!prof.fr.some(f=>f.id===String(d.u))){const b=document.createElement('button');b.textContent='➕ صديق';b.onclick=()=>{prof.fr.push({id:String(d.u),name:String(d.n||'لاعب').slice(0,14),c:hc(d.u)});save();renderFriends();renderOnl();toast('تمت إضافة '+(d.n||'لاعب'))};row.appendChild(b)}l.appendChild(row)}}
function onStart(){if(RM&&myLead&&myLead!==prof.id&&others().some(x=>x.presence.u===myLead)){toast('قائد الفريق هو من يبدأ المباراة');return}
  if(RM&&curMode==='br'&&partyPeers().length){const s=1+Math.floor(Math.random()*1e9);RM.presence({go:{k:Date.now(),s}}).catch(()=>{});pendingSeed=s}startGame()}
async function joinMatch(){leaveMatch();if(!RM||!mSeed)return;try{MR=await RM.join('m'+mSeed);MR.onPeers(()=>matchPeers())}catch(_){MR=null}}
function leaveMatch(){try{if(MR)MR.leave()}catch(_){}MR=null;matchPeersCache=[]}
function matchPeers(){if(!MR||!ents)return;const ps=MR.peers().filter(p=>!p.isMe&&p.presence&&p.presence.u),keep=new Set();
  for(const p of ps){keep.add(p.peer);let e=ents.find(x=>x.remote&&x.pk===p.peer);const d=p.presence;
    if(!e){const m=mkMesh2(parseInt(String(d.c||'#81b0d4').slice(1),16)||0x81b0d4,false);world.add(m);m.add(tagSprite(Math.min(4,ents.filter(x=>x.team===1).length+1)));e={remote:true,pk:p.peer,x:+d.x||0,z:+d.z||0,y:0,ang:0,hp:200,mx:200,sh:0,w:1,inv:[0],cd:0,alive:true,st:2,team:1,ally:true,bot:false,nm:String(d.n||'لاعب').slice(0,14),m,kills:0,pose:0,mk:0,tx:+d.x||0,tz:+d.z||0};ents.push(e);alive++;feed('🟢 انضم '+e.nm+' إلى المباراة')}
    e.tx=+d.x||0;e.tz=+d.z||0;e.ty=+d.y||0;e.tang=+d.a||0;e.pose=d.p|0;if(WP[d.w|0])e.w=d.w|0;e.hp=+d.h||0;
    if(d.al===0&&e.alive){e.alive=false;e.m.visible=false;alive--}else if(d.al===1&&!e.alive){e.alive=true;e.m.visible=true;alive++}}
  for(const e of ents.slice()){if(e.remote&&!keep.has(e.pk)){world.remove(e.m);ents.splice(ents.indexOf(e),1);if(e.alive)alive--;feed('🔴 غادر '+e.nm)}}}
function rmUpdate(e,dt){const k=Math.min(1,dt*12),px=e.x,pz=e.z;e.x+=(e.tx-e.x)*k;e.z+=(e.tz-e.z)*k;e.y+=((e.ty||0)-e.y)*k;e.ang+=Math.atan2(Math.sin(e.tang-e.ang),Math.cos(e.tang-e.ang))*k;e.spd=Math.hypot(e.x-px,e.z-pz)/Math.max(dt,.001);if(e.alive){e.m.position.set(e.x,e.y+gh(e.x,e.z),e.z);e.m.rotation.y=e.ang;if(e.gw!==e.w)setGun(e);anim(e,dt)}}
function lobbyFrame(dt){lchar.rotation.y=.3+lrot;lchar.position.y=Math.sin(Date.now()/900)*.012;if(Math.abs(lcam.aspect-W/H)>.001){lcam.aspect=W/H;lcam.updateProjectionMatrix()}
  const n=Date.now();if(n-lt>500){lt=n;const s=Math.max(0,Math.floor((prof.se-n)/1000)),pd=v=>String(v).padStart(2,'0');$('stm').textContent=Math.floor(s/86400)+'ي '+pd(Math.floor(s%86400/3600))+':'+pd(Math.floor(s%3600/60))+':'+pd(s%60)}R.render(LS,lcam)}
function melee(){if(state!=='play'||P.st!==2||!P.alive||P.mcd>0||P.kn)return;P.mcd=.6;let b=null,bd=2.8;for(const o of ents){if(o===P||!o.alive||o.st<2||(P.team&&o.team===P.team))continue;const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz),aa=Math.atan2(dx,dz),df=Math.abs(Math.atan2(Math.sin(aa-P.ang),Math.cos(aa-P.ang)));if(d<bd&&df<1){b=o;bd=d}}snd(180,.08,'sawtooth',.06);if(b){const dm=b.kn?999:35;dmg(b,dm,P);dnum(b.x,b.z,Math.min(dm,100),false)}}
const SHOP=[{w:7,p:200},{w:6,p:250},{w:8,p:400},{w:5,p:600},{w:4,p:700},{w:9,p:900},{w:2,p:1000},{w:1,p:1300},{w:3,p:2200}],EQ=[{k:'ice',n:'جدار جليد',e:'🧊',p:300,max:5},{k:'hm',n:'خوذة',e:'⛑️',p:600},{k:'ar',n:'درع',e:'🦺',p:600},{k:'gr',n:'قنبلة',e:'💣',p:450,max:2}];
function inAR(x,z){return x>AR.x0+6&&x<AR.x1-6&&z>AR.z0+6&&z<AR.z1-6}
function buy(e,it){
  if(it.k===undefined){if(e.inv.includes(it.w)||(e.coin||0)<it.p)return false;if(e.inv.length>=4)e.inv[e.inv.indexOf(e.w)]=it.w;else e.inv.push(it.w);e.w=it.w;e.coin-=it.p;e.am=e.am||{};e.am[it.w]=MAG[it.w];e.rs=e.rs||{};e.rs[it.w]=MAG[it.w]*3;return true}
  if((e.coin||0)<it.p)return false;
  if(it.k==='ice'){if((e.wl||0)>=it.max)return false;e.wl=(e.wl||0)+1}else if(it.k==='hm'){if(e.hm)return false;e.hm=true}else if(it.k==='ar'){if(e.sh>=100)return false;e.sh=100}else if(it.k==='gr'){if((e.gr||0)>=it.max)return false;e.gr=(e.gr||0)+1}
  e.coin-=it.p;return true}
function botBuy(b){let best=null;for(const s of SHOP)if(s.p<=b.coin&&!b.inv.includes(s.w)&&(s.w!==3||Math.random()<.5)&&Math.random()<.85)best=s;if(best)buy(b,best);if(b.coin>=600&&!b.hm&&Math.random()<.5)buy(b,EQ[1]);if(b.coin>=600&&b.sh<100&&Math.random()<.6)buy(b,EQ[2]);if(b.coin>=450&&Math.random()<.35)buy(b,EQ[3]);if(b.coin>=300&&(b.wl||0)<2)buy(b,EQ[0])}
function renderShop(){const w=$('shw'),q=$('she');w.innerHTML='';q.innerHTML='';$('shc').textContent='🪙 '+(P.coin|0);
  for(const s of SHOP){const own=P.inv.includes(s.w),d=document.createElement('div'),W2=WP[s.w];d.className='it'+(own?' own':((P.coin||0)<s.p?' no':''));d.innerHTML=icon(s.w)+'<span>'+esc(W2.n)+'</span><span class="pr">'+(own?'✓ مملوك':'🪙 '+s.p)+'</span><small>ضرر '+W2.d+(W2.pel>1?'×'+W2.pel:'')+(W2.h?' · رأس '+W2.h:'')+'</small>';d.onclick=()=>{if(own){P.w=s.w;renderShop();return}if(buy(P,s)){snd(660,.1,'sine',.07);renderShop()}else toast('رصيدك لا يكفي')};w.appendChild(d)}
  for(const it of EQ){const cnt=it.k==='ice'?(P.wl||0)+'/'+it.max:it.k==='gr'?(P.gr||0)+'/'+it.max:it.k==='hm'?(P.hm?'✓':''):(P.sh>=100?'✓':''),d=document.createElement('div');d.className='it'+((P.coin||0)<it.p?' no':'');d.innerHTML='<span style="font-size:22px">'+it.e+'</span><span>'+it.n+' '+cnt+'</span><span class="pr">🪙 '+it.p+'</span>';d.onclick=()=>{if(buy(P,it)){snd(660,.1,'sine',.07);renderShop()}else toast((P.coin||0)<it.p?'رصيدك لا يكفي':'وصلت للحد الأقصى')};q.appendChild(d)}}
function openShop(){$('shop').classList.remove('hide');renderShop()}
function closeShop(){$('shop').classList.add('hide')}
function csInit(){csRound=0;csScore=[0,0];csPh='';
  for(let i=0;i<NE();i++){const e=ents[i];e.st=2;e.y=0;e.coin=500;e.team=ONE?(i?2:1):(i<4?1:2);e.ally=!ONE&&i>0&&i<4;e.kills=0;e.wl=0;e.gr=0;e.hm=false;e.sh=0;e.inv=[0];e.w=0;e.am={};e.rs=i?{}:{0:Infinity};e.m.visible=true;e.pose=0;if(ONE?i>0:i>=4)e.nm=ONE?'الخصم':'عدو '+(i-3)}
  for(let i=1;i<(ONE?1:4);i++)if(!ents[i].tagged){ents[i].m.add(tagSprite(i+1));ents[i].tagged=true}
  const zn=(x1,x2,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,16),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.35}));m.rotation.x=-Math.PI/2;m.position.set((x1+x2)/2,.08,MAP/2);world.add(m)};
  zn(AR.x0+2,AR.x0+22,0x3a8bff);zn(AR.x1-22,AR.x1-2,0xff4a3a);
  addBox(AR.x0-1,AR.z0-1,AR.x1+1,AR.z0,2.6,0x55606a);addBox(AR.x0-1,AR.z1,AR.x1+1,AR.z1+1,2.6,0x55606a);addBox(AR.x0-1,AR.z0,AR.x0,AR.z1,2.6,0x55606a);addBox(AR.x1,AR.z0,AR.x1+1,AR.z1,2.6,0x55606a);
  csStartRound()}
function csStartRound(){csRound++;csPh='shop';csT=csRound===1?25:18;const zc=MAP/2;
  for(let i=0;i<NE();i++){const e=ents[i],t=(ONE?i===0:i<4)?1:0,k=i%4,ox=[0,0,6,6][k]*(t?-1:1),oz=ONE?0:[-5,5,-5,5][k];
    e.kn=false;e.rv=0;e.kt=0;e.coin=Math.max(e.coin||0,csAmt());if(csRound>1&&!e.alive){e.inv=[0];e.w=0;e.hm=false;e.gr=0;e.wl=0;e.sh=0}
    if(!e.alive){e.alive=true;world.add(e.m)}
    e.x=(t?AR.x1-9:AR.x0+9)+ox;e.z=zc+oz;e.ang=t?-Math.PI/2:Math.PI/2;e.hp=e.mx;e.y=0;e.vy=0;e.pose=0;e.rl=0;e.cd=0;e.prot=0;e.hurt=0;e.mem=null;e.m.visible=true;e.am={};for(const w of e.inv)e.am[w]=MAG[w];e.m.position.set(e.x,0,e.z);e.m.rotation.y=e.ang}
  P.pit=0;P.rcl=0;alive=NE();endT=0;scoped=false;scLock=false;lastSig='';
  for(let i=1;i<NE();i++)botBuy(ents[i]);
  openShop();feed('🛒 متجر الجولة '+csRound+' — اشترِ أسلحتك')}
function csFight(){csPh='fight';csT=ONE?90:120;csInc=0;closeShop();feed('⚔️ بدأت الجولة '+csRound);snd(520,.3,'triangle',.07)}
function csTick(dt){
  if(csPh==='shop'){csT-=dt;$('sht').textContent=Math.ceil(csT)+' ث';for(const e of ents)if(e.gw!==e.w)setGun(e);if(csT<=0)csFight()}
  else if(csPh==='fight'){csT-=dt;csInc+=dt;if(csInc>=1){csInc-=1;for(const e of ents)if(e.alive)e.coin=(e.coin||0)+2}
    const a1=ents.filter(e=>e.team===1&&e.alive&&!e.kn).length,a2=ents.filter(e=>e.team===2&&e.alive&&!e.kn).length;if(a1===0||a2===0||csT<=0)csEnd(a1,a2)}
  else if(csPh==='end'){csT-=dt;if(csT<=0){if(csScore[0]>=(ONE?3:4)||csScore[1]>=(ONE?3:4)){csPh='over';finish(csScore[0]>csScore[1])}else csStartRound()}}}
function csEnd(a1,a2){let w=0;if(a1>0&&a2===0)w=1;else if(a2>0&&a1===0)w=2;else if(a1>0&&a2>0){const h1=ents.filter(e=>e.team===1&&e.alive).reduce((s,e)=>s+e.hp,0),h2=ents.filter(e=>e.team===2&&e.alive).reduce((s,e)=>s+e.hp,0);w=a1!==a2?(a1>a2?1:2):(h1>h2?1:h2>h1?2:0)}
  if(w)csScore[w-1]++;csPh='end';csT=4;csBanner=w===1?(ONE?'✅ فزت بالجولة ':'✅ فاز فريقك بالجولة ')+csRound:w===2?(ONE?'❌ خسرت الجولة ':'❌ خسر فريقك الجولة ')+csRound:'تعادل بالجولة '+csRound;feed(csBanner+' ('+csScore[0]+'–'+csScore[1]+')');snd(w===1?900:200,.4,'triangle',.08)}
function csAmt(){return(csRound>=7||(csScore[0]>=3&&csScore[1]>=3))?9999:[500,1100,2200][Math.min(csRound,3)-1]}
function csText(){return csPh==='shop'?'🛒 الجولة '+csRound+' — المتجر '+Math.ceil(csT)+'ث':csPh==='fight'?'الجولة '+csRound+' · '+csScore[0]+'–'+csScore[1]+' · '+fmt(csT):csBanner}
function awardCS(win){const k=P.kills,xp=Math.round(60+k*20+(win?120:0)+(P.dd||0)/40),gold=80+k*10+(win?200:0),rp=win?35:-20;prof.xp+=xp;while(prof.xp>=prof.lv*120){prof.xp-=prof.lv*120;prof.lv++}prof.gold+=gold;const MK0=ONE?'dm':'cs';prof[MK0]=prof[MK0]||{rp:0};prof[MK0].rp=Math.max(0,prof[MK0].rp+rp);prof.matches++;prof.kills+=k;if(win)prof.wins++;save();const a=rankOf(prof[MK0].rp);return '+'+xp+' خبرة · +'+gold+' ذهب · '+(rp>=0?'+':'')+rp+' نقاط تصنيف<br>التصنيف: '+a.n+' '+a.s}
function throwNade(e){if(!(e.gr>0)||!e.alive||e.st!==2||e.kn)return;e.gr--;const sp=16,m=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),new THREE.MeshLambertMaterial({color:0x3a4a2a}));world.add(m);nades.push({x:e.x,z:e.z,y:1.4,vx:Math.sin(e.ang)*sp,vz:Math.cos(e.ang)*sp,vy:5+Math.tan(e.pit||0)*sp,t:2.2,m,by:e});snd(300,.1,'square',.05)}
function nadeStep(dt){for(let i=nades.length-1;i>=0;i--){const n=nades[i];n.t-=dt;n.vy-=18*dt;n.x+=n.vx*dt;n.z+=n.vz*dt;n.y+=n.vy*dt;const g=gh(n.x,n.z)+.2;if(n.y<g){n.y=g;n.vy*=-.35;n.vx*=.6;n.vz*=.6}
    for(const b of boxes){if(n.x>b.x1&&n.x<b.x2&&n.z>b.z1&&n.z<b.z2&&!(b.win&&n.y>1&&n.y<2.5)){n.x-=n.vx*dt;n.z-=n.vz*dt;n.vx*=-.4;n.vz*=-.4;break}}
    n.m.position.set(n.x,n.y,n.z);if(n.t<=0){explode(n);world.remove(n.m);nades.splice(i,1)}}}
function explode(n){snd(90,.4,'sawtooth',.14);const f=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:0xffb347,transparent:true,opacity:.7}));f.position.set(n.x,n.y,n.z);f.scale.setScalar(5);world.add(f);setTimeout(()=>world.remove(f),160);
  for(const o of ents){if(!o.alive||o.st<2||o.remote)continue;const d=Math.hypot(o.x-n.x,o.z-n.z);if(d<7){if(n.by.team&&o.team===n.by.team&&o!==n.by)continue;const dm=Math.round(120*(1-d/7)+10);dmg(o,dm,n.by);if(n.by===P)dnum(o.x,o.z,dm,false)}}}
const SLOTC=['#3a8bff','#f2c14e','#4cd964','#a05cf0'],_v2=new THREE.Vector3();
function tagSprite(n){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle=SLOTC[n-1]||'#fff';x.beginPath();x.arc(32,32,28,0,6.29);x.fill();x.lineWidth=4;x.strokeStyle='#fff';x.stroke();x.fillStyle=n===2?'#222':'#fff';x.font='bold 36px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(n),32,34);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));s.scale.set(.9,.9,1);s.position.y=2.9;return s}
function canKnock(e){return !!(e.team&&ents.some(o=>o!==e&&o.team===e.team&&o.alive&&!o.kn))}
function knock(e,by){e.kn=true;e.kt=30;e.kh=100;e.hp=1;e.rv=0;e.kby=by||null;e.pose=0;e.cd=0;if(e===P){scoped=false;scLock=false;revHold=false}feed('🩸 '+e.nm+' سقط مصاباً'+(by&&by!==e?' بيد '+by.nm:''));if(e===P||by===P)snd(150,.3,'sawtooth',.09)}
function reviveLogic(dt){revBusy=false;revNear=null;if(!P.alive||P.kn||P.st!==2)return;let t=null,bd=2.6;for(const o of ents){if(o!==P&&o.alive&&o.kn&&o.team&&o.team===P.team){const d=Math.hypot(o.x-P.x,o.z-P.z);if(d<bd){bd=d;t=o}}}revNear=t;if(t&&(revHold||K.KeyJ)){t.rvf=true;revBusy=true}}
function knLabel(){const el=$('rvc');let t=null,bd=45;if(P.alive)for(const o of ents){if(o!==P&&o.alive&&o.kn&&o.team&&o.team===P.team){if(o.rv>0){t=o;break}const d=Math.hypot(o.x-P.x,o.z-P.z);if(d<bd){bd=d;t=o}}}
  if(!t){el.style.display='none';return}_v2.set(t.x,t.y+gh(t.x,t.z)+1.5,t.z).project(cam);if(_v2.z>1){el.style.display='none';return}el.style.display='block';el.style.left=(_v2.x*.5+.5)*W+'px';el.style.top=(-_v2.y*.5+.5)*H+'px';el.textContent=t.rv>0?'❤ '+Math.max(0,3-t.rv).toFixed(1):'🩸 '+Math.ceil(t.kt)+'ث'}
function updSq(){const el=$('sqh'),tm=ents.filter(e=>e.team===1&&(e===P||e.ally||e.remote));if(tm.length<2){el.innerHTML='';return}el.innerHTML=tm.slice(0,4).map((e,i)=>'<div class="tm" style="--c:'+SLOTC[i]+'"><i>'+(i+1)+'</i><span>'+esc(e===P?'أنت':e.nm)+'</span><u><b style="width:'+(e.alive?Math.max(0,(e.kn?e.kt/30:e.hp/e.mx)*100):0)+'%"></b></u>'+(e.kn?'<em>🩸</em>':'')+(!e.alive?'<em>💀</em>':'')+'</div>').join('')}
let uiJ=[12,72],uiSel=null,uiDrag=null,uiEd=false,uiBak=null;
const UIB=['fire','jp','scb','cr','pr','sw','sk','mk','rn','wall','kn','gr'],UDEF={fire:[82,62],jp:[93,48],scb:[70,42],cr:[94,84],pr:[84,86],sw:[62,58],sk:[72,84],mk:[30,86],rn:[24,52],wall:[13,47],kn:[11,25],gr:[24,28]};
function uiObj(){return prof.ui=prof.ui||{pos:{},sc:{},joy:[12,72]}}
function applyUI(){const u=prof.ui||{};for(const id of UIB){const e=$(id),p=(u.pos&&u.pos[id])||UDEF[id],s=(u.sc&&u.sc[id])||1;e.style.left=p[0]+'%';e.style.top=p[1]+'%';e.style.transform='translate(-50%,-50%) scale('+s+')'}uiJ=u.joy||[12,72];$('jb').style.left=uiJ[0]+'%';$('jb').style.top=uiJ[1]+'%'}
function selUI(id){uiSel=id;for(const k of UIB.concat(['jb']))$(k).classList.toggle('sel',k===id);const u=uiObj();$('uesz').value=Math.round(((u.sc&&u.sc[id])||1)*100);$('uesz').disabled=!id||id==='jb'}
function openUIEd(){uiBak=JSON.stringify(prof.ui||null);uiEd=true;$('lobby').classList.add('hide');$('g').classList.add('pl','ed');$('ued').classList.remove('hide');applyUI();selUI(null)}
function closeUIEd(keep){uiEd=false;uiDrag=null;if(!keep){prof.ui=JSON.parse(uiBak||'null')}else save();$('g').classList.remove('pl','ed');$('ued').classList.add('hide');$('lobby').classList.remove('hide');for(const k of UIB.concat(['jb']))$(k).classList.remove('sel');applyUI()}
function uiInit(){
  for(const id of UIB.concat(['jb'])){const el=$(id);
    el.addEventListener('pointerdown',ev=>{if(!uiEd)return;ev.stopImmediatePropagation();ev.preventDefault();uiDrag={id,pid:ev.pointerId};try{el.setPointerCapture(ev.pointerId)}catch(_){}selUI(id)},true);
    el.addEventListener('pointermove',ev=>{if(!uiEd||!uiDrag||uiDrag.pid!==ev.pointerId||uiDrag.id!==id)return;ev.stopImmediatePropagation();const r=G.getBoundingClientRect(),x=+clamp((ev.clientX-r.left)/r.width*100,4,96).toFixed(1),y=+clamp((ev.clientY-r.top)/r.height*100,6,94).toFixed(1),u=uiObj();if(id==='jb')u.joy=[x,y];else u.pos[id]=[x,y];applyUI()},true);
    const up=ev=>{if(uiEd&&uiDrag&&uiDrag.pid===ev.pointerId){ev.stopImmediatePropagation();uiDrag=null}};el.addEventListener('pointerup',up,true);el.addEventListener('pointercancel',up,true)}
  $('uesz').oninput=()=>{if(!uiSel||uiSel==='jb')return;uiObj().sc[uiSel]=+$('uesz').value/100;applyUI()};
  $('uers').onclick=()=>{prof.ui=null;applyUI();selUI(null);toast('عادت الأزرار لأماكنها الافتراضية')};
  $('uecn').onclick=()=>closeUIEd(false);$('uesv').onclick=()=>{closeUIEd(true);toast('تم حفظ تخصيص الأزرار ✓')};
  applyUI()}
function skull(){const d=document.createElement('div');d.className='skull';d.textContent='💀';G.appendChild(d);setTimeout(()=>d.remove(),900)}
function killSnd(){snd(700,.08,'square',.07);setTimeout(()=>snd(1000,.1,'square',.07),90);setTimeout(()=>snd(1500,.2,'triangle',.09),190)}
const FL=new THREE.MeshBasicMaterial({color:0xffe08a}),GP=[[[.08,.12,.35,0,0,.1,0x222222],[.07,.18,.1,0,-.14,-.02,0x222222]],[[.1,.14,.65,0,0,.15,0x2a2a2a],[.07,.25,.1,0,-.18,.1,0x111111],[.08,.1,.3,0,0,-.35,0x3a2a1a]],[[.08,.08,1,0,0,.3,0x333333],[.1,.1,.3,0,-.06,.25,0x5a3a1a],[.09,.12,.4,0,0,-.35,0x5a3a1a]],[[.07,.07,1.3,0,0,.4,0x222222],[.09,.09,.4,0,.1,.1,0x111111],[.1,.14,.5,0,-.02,-.35,0x333333]],[[.1,.14,.45,0,0,.12,0x9a9a9a],[.08,.2,.1,0,-.16,-.05,0x333333]],[[.1,.14,.55,0,0,.1,0x2a4a5a],[.07,.25,.1,0,-.18,.05,0x111111],[.06,.1,.25,0,0,-.3,0x222222]],[[.09,.12,.4,0,0,.1,0x6a5a3a],[.07,.18,.1,0,-.14,-.02,0x3a2a1a]],[[.09,.09,.55,0,0,.2,0x333333],[.1,.1,.3,0,-.06,.15,0x5a3a1a],[.09,.12,.35,0,0,-.3,0x5a3a1a]],[[.09,.13,.5,0,0,.12,0x2a3a30],[.07,.24,.1,0,-.17,.06,0x111111],[.06,.1,.22,0,0,-.28,0x222222]],[[.07,.1,.95,0,0,.3,0x333a44],[.09,.1,.35,0,.1,.05,0x222222],[.1,.14,.45,0,-.02,-.32,0x2a2f38]]];
function setGun(e){if(e.gm)e.m.remove(e.gm);const g=new THREE.Group();for(const p of GP[e.w]){const m=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:p[6]}));m.scale.set(p[0],p[1],p[2]);m.position.set(p[3],p[4],p[5]);g.add(m)}g.position.set(.14,1.28,.5);e.m.add(g);e.gm=g;e.gw=e.w}
function skill(e){if(e.sk>0||!e.alive||e.st<2||e.kn)return;e.sk=30;e.hp=Math.min(e.mx,e.hp+60);e.bst=4;if(e===P){feed('✨ مهارة الإنعاش: +60 صحة وسرعة');snd(880,.25,'sine',.07)}}
function mkMesh2(c,p){const g=new THREE.Group(),hL=new THREE.Group(),hR=new THREE.Group(),iL=new THREE.Group(),iR=new THREE.Group(),a=(geo,col,x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:col}));m.position.set(x,y,z);m.scale.set(sx,sy,sz);(Math.abs(Math.abs(x)-.17)<.01?(x<0?iL:iR):g).add(m)},pt=p?0xe8e8e8:[0x3b3b44,0x2f4a6a,0x5a4a32,0x4a5a3a,0x6a2f2f][Math.floor(Math.random()*5)],sk=0xf0c8a0;
  a(BOX,pt,-.17,.45,0,.3,.9,.3);a(BOX,pt,.17,.45,0,.3,.9,.3);a(BOX,0x222222,-.17,.08,.06,.32,.16,.42);a(BOX,0x222222,.17,.08,.06,.32,.16,.42);a(BOX,c,0,1.25,0,.7,.75,.38);const L=(x1,y1,z1,x2,y2,z2,t,col)=>{const m=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:col})),v=new THREE.Vector3(x2-x1,y2-y1,z2-z1);m.scale.set(t,t,v.length());m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(m.position.clone().add(v));g.add(m)};L(.46,1.5,0,.5,1.2,.15,.22,c);L(.5,1.2,.15,.24,1.28,.45,.17,sk);L(-.46,1.5,0,-.5,1.2,.2,.22,c);L(-.5,1.2,.2,0,1.3,.85,.17,sk);a(SPH,sk,0,1.85,0,1,1,1);a(SPH,p?0x6b3a1e:0x222222,0,1.93,-.04,1.08,.7,1.08);
  if(p){a(CYL,0xe9dcc0,0,2.08,0,1.15,.05,1.15);a(CYL,0xe9dcc0,0,2.19,0,.74,.2,.74);a(CYL,0x3a3a3a,0,2.12,0,.77,.06,.77);a(BOX,0xf0c8a0,-.17,.2,0,.32,.4,.32);a(BOX,0xf0c8a0,.17,.2,0,.32,.4,.32);a(BOX,0x2b2b30,-.17,.78,0,.32,.32,.32);a(BOX,0x2b2b30,.17,.78,0,.32,.32,.32);a(BOX,0x2a6fd0,0,1.63,0,.4,.07,.42);a(BOX,0xf09a10,0,.95,.01,.72,.22,.4);}else{const r=Math.floor(Math.random()*4);if(r===0)a(CYL,[0xd9453b,0x2a6fd0,0x222222][Math.floor(Math.random()*3)],0,2.1,0,.8,.14,.8);else if(r===1)a(SPH,0x2a2a2a,0,2,0,1.12,.6,1.12);else if(r===2)a(SPH,0x4a5a3a,0,2,0,1.2,.8,1.2);if(Math.random()<.5)a(BOX,0x2f3e57,0,1.3,.02,.74,.5,.42);if(Math.random()<.35)a(BOX,0x3a5a40,0,1.3,-.4,.5,.7,.25)}hL.position.y=.9;iL.position.y=-.9;hL.add(iL);hR.position.y=.9;iR.position.y=-.9;hR.add(iR);g.add(hL,hR);g.userData.lg=[hL,hR];
  return g}
function mkPlane(){const a=rnd(0,6.28),dx=Math.sin(a),dz=Math.cos(a),g=new THREE.Group(),M=new THREE.MeshLambertMaterial({color:0xdde3e8}),b=(x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(BOX,M);m.position.set(x,y,z);m.scale.set(sx,sy,sz);g.add(m)};
  b(0,0,0,3,3,16);b(0,0,0,22,.5,4);b(0,1.8,-7,.5,3,3);b(0,0,-7.5,8,.4,2.5);world.add(g);
  pl={x:MAP/2-dx*MAP*.6,z:MAP/2-dz*MAP*.6,dx,dz,v:MAP*1.2/13,t:0,on:true,m:g};g.position.set(pl.x,PY,pl.z);g.rotation.y=a;P.ang=a}
function jmp(e){e.st=1;e.m.visible=true;const pc=new THREE.Mesh(CAN,new THREE.MeshLambertMaterial({color:e.pcol,side:THREE.DoubleSide}));pc.position.y=5;e.m.add(pc);e.pc=pc;if(e===P)feed('🪂 اهبط بالمظلة، حرّك العصا لتوجيهك')}
function air(dt){
  if(pl&&pl.on){pl.t+=dt;pl.x+=pl.dx*pl.v*dt;pl.z+=pl.dz*pl.v*dt;pl.m.position.set(pl.x,PY,pl.z);if(pl.t>16){pl.on=false;pl.m.visible=false}}
  for(const e of ents){if(!e.alive||e.st>=2)continue;
    if(e.st===0){e.x=pl.x;e.z=pl.z;e.y=PY;if((e!==P&&(pl.t>e.jt||(e.ally&&P.st>0)))||(e===P&&pl.t>13))jmp(e)}
    else{e.y-=11*dt;if(e.ally&&P.alive){e.gx=P.x+Math.cos(e.jt*5)*6;e.gz=P.z+Math.sin(e.jt*5)*6}if(e.bot){const a=Math.atan2(e.gx-e.x,e.gz-e.z);if(Math.hypot(e.gx-e.x,e.gz-e.z)>2){e.x+=Math.sin(a)*14*dt;e.z+=Math.cos(a)*14*dt}e.ang=a}
      e.x=clamp(e.x,2,MAP-2);e.z=clamp(e.z,2,MAP-2);
      if(e.y<=0){e.y=0;e.st=2;e.vy=0;if(e.pc){e.m.remove(e.pc);e.pc=null}col(e);if(e===P)feed('هبطت! ابحث عن سلاح')}}}
}
function jump(e){if(e.kn)return;if(e.st===0){if(e===P)jmp(e);return}if(e.st===1)return;if(e.y<=.01&&e.alive){e.vy=8;e.pose=0}}
function swap(e){if(e.inv.length>1){e.w=e.inv[(e.inv.indexOf(e.w)+1)%e.inv.length];e.cd=.3}}
function turn(a,t,k){return a+Math.atan2(Math.sin(t-a),Math.cos(t-a))*k}
function ai(b,dt){b.stk=(b.stk||0)+dt;if(b.stk>1.2){if(Math.hypot(b.x-(b.lx||0),b.z-(b.lz||0))<1.5)b.t=0;b.lx=b.x;b.lz=b.z;b.stk=0}
  b.t-=dt;if(b.t<=0){b.t=rnd(1.5,3.5);const a=rnd(0,6.28),d=rnd(0,Math.max(zone.tr*.7,6));b.gx=zone.tcx+Math.cos(a)*d;b.gz=zone.tcz+Math.sin(a)*d;b.str=Math.random()<.5?1:-1}
  const w=WP[b.w],see=Math.min(w.rng,65);let tg=null,bd=1e9;
  for(const o of ents){if(o===b||!o.alive)continue;const d=Math.hypot(o.x-b.x,o.z-b.z);if(d<bd&&d<see&&cast(b.x,b.z,(o.x-b.x)/d,(o.z-b.z)/d,d,b).h===o){bd=d;tg=o}}
  let dx=0,dz=0;
  if(tg){const a=Math.atan2(tg.x-b.x,tg.z-b.z);b.ang=turn(b.ang,a,Math.min(1,dt*6));b.aim+=dt;
    if(b.aim>.3&&Math.abs(Math.atan2(Math.sin(a-b.ang),Math.cos(a-b.ang)))<.15)shoot(b);
    if(b.hp<60&&Math.random()<dt*1.5)placeWall(b);if(Math.random()<dt*.4)jump(b);
    if(bd>22){dx=Math.sin(a);dz=Math.cos(a)}else{dx=Math.cos(a)*b.str;dz=-Math.sin(a)*b.str}
  }else{b.aim=0;let tx=b.gx,tz=b.gz,bp=1e9;
    for(const p of pick){const d=Math.hypot(p.x-b.x,p.z-b.z);if(d<30&&d<bp&&(p.t!=='hp'||b.hp<90)){bp=d;tx=p.x;tz=p.z}}
    if(bp>=1e9){let hd=1e9;for(const o of ents){if(o===b||!o.alive||o.st<2)continue;const d=Math.hypot(o.x-b.x,o.z-b.z);if(d<hd&&d<110){hd=d;tx=o.x;tz=o.z}}}const a=Math.atan2(tx-b.x,tz-b.z);b.ang=turn(b.ang,a,Math.min(1,dt*5));if(Math.hypot(tx-b.x,tz-b.z)>1.2){dx=Math.sin(a);dz=Math.cos(a)}}
  mv(b,dx,dz,dt,6.5);
}
function scopeBtn(){if(state!=='play'||P.st!==2)return;const a=SC[P.w];if(!a.length){feed('هذا السلاح لا يقبل سكوب');return}if(!scLock){scLock=true;scZ=a[0]}else{const i=a.indexOf(scZ);if(i>=0&&i<a.length-1)scZ=a[i+1];else scLock=false}if(scLock)feed('🔭 سكوب '+scZ+'X')}
function ai2(b,dt){
  b.stk=(b.stk||0)+dt;if(b.stk>1.2){if(Math.hypot(b.x-(b.lx||0),b.z-(b.lz||0))<1.5)b.t=0;b.lx=b.x;b.lz=b.z;b.stk=0}
  b.t-=dt;b.hurt=(b.hurt||0)-dt;b.swT=(b.swT||0)-dt;b.hl=(b.hl||0)-dt;if(b.mem)b.mem.t-=dt;
  if(b.t<=0){b.t=rnd(.8,2.2);const a=rnd(0,6.28),d=rnd(0,Math.max(zone.tr*.7,6));b.gx=zone.tcx+Math.cos(a)*d;b.gz=zone.tcz+Math.sin(a)*d;b.str=-(b.str||1);if(Math.random()<.3)b.str*=-1}
  const w=WP[b.w],see=Math.min(Math.max(w.rng,60),90),oz=Math.hypot(b.x-zone.cx,b.z-zone.cz)>zone.r-10;
  let tg=null,bs=-1e9,bd=0;
  for(const o of ents){if(o===b||!o.alive||o.st<2||(b.team&&o.team===b.team))continue;const d=Math.hypot(o.x-b.x,o.z-b.z);if(d>see)continue;if(cast(b.x,b.z,(o.x-b.x)/d,(o.z-b.z)/d,d,b).h!==o)continue;const s=-d-(o.hp<50?25:0)+(o===P?10:0);if(s>bs){bs=s;tg=o;bd=d}}
  if(tg){b.mem={x:tg.x,z:tg.z,t:6};const kk=tg.kn?.4:[1,.8,.5][tg.pose||0];b.pit=Math.atan2((Math.random()<(b.w===3?.06:.12)?1.9:1)*kk+gh(tg.x,tg.z)+tg.y-(gh(b.x,b.z)+b.y+1.3),bd)+rnd(-.03,.03);if(b.swT<=0){const pf=bd<18?[2,7,8,5,6,9,1,4,0,3]:bd>70?[3,9,5,1,4,6,8,0,2,7]:[5,8,9,1,4,6,3,7,0,2];for(const i of pf)if(b.inv.includes(i)){if(b.w!==i){b.w=i;b.swT=2}break}}}
  else if(b.hurt>0&&b.last&&b.last.alive)b.mem={x:b.last.x,z:b.last.z,t:6};
  let dx=0,dz=0,sp=6.5;
  if(tg){const a=Math.atan2(tg.x-b.x,tg.z-b.z),er=bd*.003;b.ang=turn(b.ang,a+rnd(-er,er),Math.min(1,dt*7));b.aim+=dt;
    if(b.aim>.25&&Math.abs(Math.atan2(Math.sin(a-b.ang),Math.cos(a-b.ang)))<.12)shoot(b);
    if((b.hp<70||b.hurt>0)&&Math.random()<dt*1.2)placeWall(b);if(Math.random()<dt*.5)jump(b);if(b.gr>0&&bd>10&&bd<36&&Math.random()<dt*.12)throwNade(b);
    const near=bd<(b.w===2||b.w===7?15:b.w===3?50:28),far=bd>(b.w===3?90:55);
    if(oz){const za=Math.atan2(zone.cx-b.x,zone.cz-b.z);dx=Math.sin(za);dz=Math.cos(za);sp=8}
    else if(far||b.w===2||b.w===7){dx=Math.sin(a);dz=Math.cos(a);if(b.w===2||b.w===7)sp=8}
    else if(near){dx=Math.cos(a)*b.str-Math.sin(a)*.5;dz=-Math.sin(a)*b.str-Math.cos(a)*.5}
    else{dx=Math.cos(a)*b.str;dz=-Math.sin(a)*b.str}
  }else{b.aim=0;
    if(b.hp<b.mx*.6&&b.mk>0&&b.hl<=0&&!(b.hurt>0)){b.mk--;b.hp=Math.min(b.mx,b.hp+50);b.hl=6}
    let tx=b.gx,tz=b.gz,bp=1e9;
    for(const p of pick){const d=Math.hypot(p.x-b.x,p.z-b.z),want=p.t==='hp'?b.hp<90:p.t==='w'?!b.inv.includes(p.w):p.t==='sh'?b.sh<60:true;if(d<45&&d<bp&&want){bp=d;tx=p.x;tz=p.z}}
    if(bp>=1e9&&b.mem&&b.mem.t>0&&!oz){tx=b.mem.x;tz=b.mem.z}
    else if(bp>=1e9){let hd=1e9;for(const o of ents){if(o===b||!o.alive||o.st<2||(b.team&&o.team===b.team))continue;const d=Math.hypot(o.x-b.x,o.z-b.z);if(d<hd&&d<130){hd=d;tx=o.x;tz=o.z}}}
    if(oz&&bp>=1e9){tx=zone.cx;tz=zone.cz;sp=8}if(b.ally&&P.alive&&P.st===2){if(Math.hypot(P.x-b.x,P.z-b.z)>10){tx=P.x;tz=P.z}else{tx=b.x;tz=b.z}}
    {let kt=null,kd=60;for(const o of ents){if(o!==b&&o.alive&&o.kn&&b.team&&o.team===b.team){const d=Math.hypot(o.x-b.x,o.z-b.z);if(d<kd){kd=d;kt=o}}}if(kt){if(kd<2){kt.rvf=true;tx=b.x;tz=b.z}else{tx=kt.x;tz=kt.z}}}
    const a=Math.atan2(tx-b.x,tz-b.z);b.ang=turn(b.ang,a,Math.min(1,dt*5));if(Math.hypot(tx-b.x,tz-b.z)>1.2){dx=Math.sin(a);dz=Math.cos(a)}}
  mv(b,dx,dz,dt,sp)}
function usePick(e,p){if(p.t==='hp'){if(e.hp>=e.mx){if(e===P&&P.mk<5){P.mk++;return true}return false}e.hp=Math.min(e.mx,e.hp+40)}else if(p.t==='sh'){if(e.sh>=100)return false;e.sh=Math.min(100,e.sh+50)}else if(p.t==='c'){e.sh=100;e.hp=e.mx;if(!e.inv.includes(3)){if(e.inv.length>=4)e.inv[e.inv.indexOf(e.w)]=3;else e.inv.push(3)}e.w=3}else{if(e.inv.includes(p.w))return false;if(e.inv.length>=4)e.inv[e.inv.indexOf(e.w)]=p.w;else e.inv.push(p.w);e.w=p.w;if(e.rs)e.rs[p.w]=(e.rs[p.w]||0)+MAG[p.w]*2}return true}
const K={};let mlx=null,mp=null,lp=null,jx=0,jy=0,fireT=false,fireM=false;
addEventListener('keydown',e=>{K[e.code]=1;if(e.code==='KeyQ'&&state==='play')placeWall(P);if(e.code==='KeyE'&&state==='play')swap(P);if(e.code==='Space'&&state==='play'){jump(P);e.preventDefault()}if(e.code==='KeyF'&&state==='play')skill(P);if(e.code==='KeyG'&&state==='play')melee();if(e.code==='KeyH'&&state==='play')throwNade(P);if(e.code==='KeyR'&&state==='play')reload(P);if(e.code==='KeyZ'&&state==='play')scopeBtn();if(e.code==='KeyC'&&state==='play'&&P.st===2)P.pose=P.pose===1?0:1;if(e.code==='KeyV'&&state==='play'&&P.st===2)P.pose=P.pose===2?0:2;});addEventListener('keyup',e=>K[e.code]=0);
cv.addEventListener('pointerdown',e=>{if(state==='lobby'){ldrag={x:e.clientX,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}return}
  if(e.pointerType==='mouse'){if(document.pointerLockElement!==cv&&cv.requestPointerLock)cv.requestPointerLock();fireM=true;mlx=e.clientX;return}
  const lx=e.clientX-G.getBoundingClientRect().left;if((uiJ[0]<50?lx<W/2:lx>=W/2)&&!mp){{mp={id:e.pointerId,ox:G.getBoundingClientRect().left+W*uiJ[0]/100,oy:H*uiJ[1]/100};mvStick(e)}}
  else if(!lp)lp={id:e.pointerId,x:e.clientX,y:e.clientY};
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
});
cv.addEventListener('pointermove',e=>{if(state==='lobby'){if(ldrag&&ldrag.id===e.pointerId){lrot+=(e.clientX-ldrag.x)*.03;ldrag.x=e.clientX}return}
  if(e.pointerType==='mouse'){if(document.pointerLockElement===cv){P.ang-=e.movementX*(scoped?.0025/scZ:.0025);P.pit=clamp((P.pit||0)-e.movementY*(scoped?.002/scZ:.002),-.6,.8)}else if(fireM&&mlx!==null)P.ang-=(e.clientX-mlx)*.006;mlx=e.clientX;return}
  if(mp&&e.pointerId===mp.id){let dx=e.clientX-mp.ox,dy=e.clientY-mp.oy;const l=Math.hypot(dx,dy);if(l>55){dx*=55/l;dy*=55/l}jx=dx/55;jy=dy/55;$('jk').style.transform=`translate(${dx}px,${dy}px)`}
  if(lp&&e.pointerId===lp.id){P.ang-=(e.clientX-lp.x)*(scoped?.008/scZ:.008);lp.x=e.clientX;P.pit=clamp((P.pit||0)-(e.clientY-lp.y)*(scoped?.006/scZ:.006),-.6,.8);lp.y=e.clientY}
});
const up=e=>{if(state==='lobby'){ldrag=null;return}if(e.pointerType==='mouse'){fireM=false;return}if(mp&&e.pointerId===mp.id){mp=null;jx=jy=0;$('jk').style.transform=''}if(lp&&e.pointerId===lp.id)lp=null};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
const fb=$('fire');fb.addEventListener('pointerdown',e=>{fireT=true;fb.setPointerCapture(e.pointerId)});['pointerup','pointercancel'].forEach(n=>fb.addEventListener(n,()=>fireT=false));
$('wall').addEventListener('pointerdown',()=>{if(state==='play')placeWall(P)});$('sw').addEventListener('pointerdown',()=>{if(state==='play')swap(P)});$('jp').addEventListener('pointerdown',()=>{if(state==='play')jump(P)});$('scb').addEventListener('pointerdown',()=>scopeBtn());$('rn').addEventListener('pointerdown',()=>{runOn=!runOn});$('cr').addEventListener('pointerdown',()=>{if(state==='play'&&P.st===2)P.pose=P.pose===1?0:1});$('pr').addEventListener('pointerdown',()=>{if(state==='play'&&P.st===2)P.pose=P.pose===2?0:2});$('mk').addEventListener('pointerdown',()=>{if(state==='play'&&P.st===2&&P.mk>0&&P.hp<P.mx){P.mk--;P.hp=Math.min(P.mx,P.hp+60);snd(700,.2,'sine',.06)}});$('sk').addEventListener('pointerdown',()=>{if(state==='play')skill(P)});$('kn').addEventListener('pointerdown',()=>{if(state==='play')melee()});$('gr').addEventListener('pointerdown',()=>{if(state==='play'&&P.st===2)throwNade(P)});$('shgo').onclick=()=>{if(csPh==='shop')csT=0};$('rvb').addEventListener('pointerdown',()=>{revHold=true});['pointerup','pointercancel','pointerleave'].forEach(n=>$('rvb').addEventListener(n,()=>{revHold=false}));$('wp').addEventListener('pointerdown',()=>{if(state==='play')reload(P)});$('wb').addEventListener('pointerdown',e=>{const s=e.target.closest('.sl');if(s&&s.dataset.i==='m'){melee();return}if(s&&state==='play'&&P.st===2){P.w=+s.dataset.i;P.cd=.2;lastSig=''}});
function zupd(dt){const z=zone;if(z.s==='end')return;z.t-=dt;
  if(z.s==='wait'){if(z.t<=0){z.s='shr';z.t=z.dur=16;z.fx=z.cx;z.fz=z.cz;z.fr=z.r}}
  else{const k=1-Math.max(z.t,0)/z.dur;z.cx=z.fx+(z.tcx-z.fx)*k;z.cz=z.fz+(z.tcz-z.fz)*k;z.r=z.fr+(z.tr-z.fr)*k;
    if(z.t<=0){z.ph++;if(z.ph>=ZR.length){z.s='end';z.r=0}else{newTarget();z.s='wait';z.t=14}}}}
function update(dt){
  if(CS&&csPh!=='fight'){csTick(dt);return}
  reviveLogic(dt);tt+=dt;matchT+=dt;zupd(dt);air(dt);pushT-=dt;if(MR&&pushT<=0){pushT=.1;MR.presence({u:prof.id,n:prof.name,x:+P.x.toFixed(1),z:+P.z.toFixed(1),y:+P.y.toFixed(1),a:+P.ang.toFixed(2),p:P.pose||0,w:P.w,h:Math.round(P.hp),al:P.alive?1:0,c:'#f5d020'}).catch(()=>{})}dropT-=dt;if(dropT<=0&&drops<3&&!CS){dropT=40;airdrop()}
  if(P.alive){
    const f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-jy,r=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+jx,dx=Math.sin(P.ang),dz=Math.cos(P.ang);
    if(P.st===2)mv(P,dx*f-dz*r,dz*f+dx*r,dt,(((Math.hypot(jx,jy)>.9||K.ShiftLeft||runOn)&&!(fireT||fireM)&&!P.pose)?12.5:9)*(P.bst>0?1.35:1)*[1,.55,.3][P.pose||0]*(P.kn?.2:1)*(revBusy?0:1));else if(P.st===1){P.x=clamp(P.x+(dx*f-dz*r)*14*dt,2,MAP-2);P.z=clamp(P.z+(dz*f+dx*r)*14*dt,2,MAP-2)}
    {const fr=(fireT||fireM)&&P.st===2&&!P.kn;if(scLock&&!SC[P.w].length)scLock=false;if(scLock&&!SC[P.w].includes(scZ))scZ=SC[P.w][0];if(P.w===3&&P.st===2){if(fr){if(!scoped){scoped=true;if(!scLock)scZ=8;P.cd=Math.max(P.cd,.25)}scT=1.2}else{scT-=dt;if(scT<=0&&!scLock)scoped=false}}else{scoped=false}if(scLock&&P.st===2)scoped=true;if(fr)shoot(P)}
  }
  for(const e of ents){if(!e.alive)continue;
    if(e.remote){rmUpdate(e,dt);continue}if(e.kn){e.pose=0;e.kt-=dt;if(e.rvf){e.rvf=false;e.rv+=dt}else e.rv=0;if(!ents.some(o=>o!==e&&o.team===e.team&&o.alive&&!o.kn)){e.kh=0;dmg(e,1,e.kby)}else if(e.rv>=3){e.kn=false;e.hp=Math.round(e.mx*.3);e.rv=0;feed('💚 تم إنعاش '+e.nm)}else if(e.kt<=0){e.kh=0;dmg(e,1,e.kby)}if(e.alive){e.m.position.set(e.x,e.y+gh(e.x,e.z),e.z);e.m.rotation.y=e.ang;if(e.gw!==e.w)setGun(e);anim(e,dt)}continue}if(e.st<2){e.m.position.set(e.x,e.y+gh(e.x,e.z),e.z);e.m.rotation.y=e.ang;if(e.gw!==e.w)setGun(e);continue}e.cd-=dt;e.wcd-=dt;e.sk-=dt;e.bst-=dt;if(e.prot>0)e.prot-=dt;if(e.mcd>0)e.mcd-=dt;if(e.rcl>0)e.rcl*=Math.max(0,1-6*dt);if(e.rl>0){e.rl-=dt;if(e.rl<=0){const cur=e.am[e.rw]||0,need=MAG[e.rw]-cur,r=e.rs?e.rs[e.rw]:Infinity,tk=Math.min(need,r);e.am[e.rw]=cur+tk;if(e.rs&&e.rs[e.rw]!==Infinity)e.rs[e.rw]-=tk}}if(e.y>0||e.vy>0){e.vy-=22*dt;e.y=Math.max(0,e.y+e.vy*dt);if(e.y===0)e.vy=0}e.wt+=dt;if(!CS&&e.wt>8){e.wt=0;if(e.wl<5)e.wl++}
    if(e.bot)ai2(e,dt);
    if(Math.hypot(e.x-zone.cx,e.z-zone.cz)>zone.r)dmg(e,ZD[Math.min(zone.ph,5)]*dt,null);
    for(let i=pick.length-1;i>=0;i--){const p=pick[i];if(Math.hypot(p.x-e.x,p.z-e.z)<1.6&&usePick(e,p)){if(e===P)snd(660,.1,'sine',.06);if(p.crate)feed('أخذت صندوق الإمداد 📦');world.remove(p.m);pick.splice(i,1)}}
    e.m.position.set(e.x,e.y+gh(e.x,e.z),e.z);e.m.rotation.y=e.ang;if(e.gw!==e.w)setGun(e);anim(e,dt)}
  for(const p of pick){p.m.rotation.y+=dt*2;p.m.position.y=1+gh(p.x,p.z)+Math.sin(tt*3+p.x)*.15}
  nadeStep(dt);for(let i=tr.length-1;i>=0;i--){tr[i].t-=dt;if(tr[i].t<=0){world.remove(tr[i].m);tr[i].m.geometry.dispose();tr.splice(i,1)}}
  if(CS){csTick(dt)}else if(!P.alive){endT+=dt;if(matchT<REV&&!P.revived){if(endT>3)respawn()}else if(endT>1.8)finish(false)}else if(!ents.some(x=>x.alive&&x.team!==1))finish(true);
}
function finish(win){const aw=award(win);state='over';$('ttl').textContent=win?'فزت بالمباراة! 🏆':'انتهت المباراة';
  $('msg').innerHTML='<b>'+(CS?(ONE?(win?'🏆 فزت بالمبارزة ':'💔 خسرت المبارزة '):(win?'🏆 فاز فريقك ':'💔 خسر فريقك '))+csScore[0]+' - '+csScore[1]:(win?'🏆 فزت بالمباراة':'المركز '+P.rank+' من 51'))+'</b><br>الدمج الكلي: '+Math.round(P.dd||0)+'<br>الإقصاءات: '+P.kills+' · ضربات الرأس: '+(P.hs||0)+'<br>مرات الإحياء: '+(P.revived?1:0)+'<br>وقت المباراة: '+fmt(matchT)+'<br>الإحياء المتبقي: '+(matchT<REV?fmt(REV-matchT):'انتهى')+'<br>'+aw;
  $('go').textContent='العودة إلى اللوبي';$('ov').classList.remove('hide')}
function hud(){const z=zone;
  {const sg=P.inv.join()+'|'+P.w+'|'+Object.values(P.rs||{}).join();if(sg!==lastSig){lastSig=sg;renderWB()}}{const r=REV-matchT;$('rv').textContent=r>0&&!P.revived?'❤ الإحياء متاح (مرة واحدة): '+fmt(r):(P.revived?'💔 استُخدم الإحياء':'💔 انتهى الإحياء')}$('mkn').textContent=P.mk;if(CS){$('coin').textContent=P.coin|0;$('grn').textContent=P.gr|0}if(hf++%6===0)updSq();knLabel();$('rvb').style.display=revNear?'flex':'none';$('knb').style.display=P.kn?'block':'none';if(P.kn)$('knb').textContent=P.rv>0?'❤ جارٍ إنعاشك '+Math.max(0,3-P.rv).toFixed(1):'🩸 أنت مصاب — '+Math.ceil(P.kt)+'ث · أصدقاؤك سينعشونك';$('cr').style.background=P.pose===1?'#f2c14e66':'';$('pr').style.background=P.pose===2?'#f2c14e66':'';$('rn').style.background=runOn?'#6fcf9766':'';$('scb').style.background=scLock?'#ff7a6e66':'';$('scb').style.opacity=SC[P.w].length?1:.35;$('scb').lastChild.textContent=scLock?scZ+'X':(SC[P.w].length?SC[P.w][0]+'X':'—');$('skn').textContent=P.sk>0?Math.ceil(P.sk):'';{const am=P.am&&P.am[P.w]!==undefined?P.am[P.w]:MAG[P.w];$('amm').textContent=P.rl>0?'⟳':am+'/'+MAG[P.w];$('wpn2').textContent=P.rl>0?'إعادة التحميل':WP[P.w].n;$('rlbi').style.width=(P.rl>0?(1-P.rl/1.6)*100:100)+'%';$('wpi').innerHTML=IC[P.w]}$('alive').textContent=alive;$('kills').textContent=P.kills;$('hpb').style.width=Math.max(P.hp,0)/P.mx*100+'%';$('shb').style.width=P.sh+'%';{const w=WP[P.w];$('wn').textContent='HP '+Math.ceil(P.hp)+'/'+P.mx;$('swn').textContent=P.inv.length>1?WP[P.inv[(P.inv.indexOf(P.w)+1)%P.inv.length]].n:'—'}$('wc').textContent=P.wl;
  $('zt').textContent=CS?csText():z.s==='wait'?`⏳ تتقلص المنطقة الآمنة خلال ${Math.ceil(z.t)} ث`:z.s==='shr'?'⚠ تتقلص المنطقة الآمنة الآن':'المنطقة الأخيرة';
  const k=84/MAP;mm.clearRect(0,0,84,84);mm.fillStyle='#0009';mm.fillRect(0,0,84,84);mm.lineWidth=1.5;
  mm.strokeStyle='#ff7a6e';mm.beginPath();mm.arc(z.cx*k,z.cz*k,Math.max(z.r*k,0),0,6.3);mm.stroke();
  if(z.s==='wait'&&z.tr>0){mm.strokeStyle='#fff';mm.beginPath();mm.arc(z.tcx*k,z.tcz*k,z.tr*k,0,6.3);mm.stroke()}
  mm.fillStyle='#f2c14e';mm.beginPath();mm.arc(P.x*k,P.z*k,3.5,0,6.3);mm.fill();mm.fillStyle='#ffd24a';for(const p of pick)if(p.crate)mm.fillRect(p.x*k-3,p.z*k-3,6,6)}
function loop(t){requestAnimationFrame(loop);const dt=Math.min((t-last)/1000||0,.05);last=t;if(state==='lobby'){lobbyFrame(dt);return}if(state==='play')update(dt);
  const dx=Math.sin(P.ang),dz=Math.cos(P.ang);if(scoped){cam.position.set(P.x+dx*.3,1.85+P.y+gh(P.x,P.z),P.z+dz*.3);cam.lookAt(P.x+dx*60,1.4+P.y+gh(P.x,P.z)+Math.tan((P.pit||0)+(P.rcl||0))*60,P.z+dz*60)}else{const py=P.st===2?P.y*.6:P.y;if(P.st===2){cam.position.set(P.x-dx*4.2-dz*.9,2.7-[0,.4,.9][P.pose||0]+py+gh(P.x,P.z),P.z-dz*4.2+dx*.9);cam.lookAt(P.x+dx*18-dz*.9,1.5+P.y*.4+gh(P.x,P.z)+Math.tan((P.pit||0)+(P.rcl||0))*18,P.z+dz*18+dx*.9)}else{cam.position.set(P.x-dx*6,3.8+py,P.z-dz*6);cam.lookAt(P.x+dx*18,py-8,P.z+dz*18)}};
  const s=Math.max(zone.r,.01);zm.position.x=zone.cx;zm.position.z=zone.cz;zm.scale.set(s,1,s);
  for(const h of houses)h.r.visible=!(P.x>h.x1&&P.x<h.x2&&P.z>h.z1&&P.z<h.z2);if(!P.alive)scoped=false;if(P.alive&&P.st===2)P.m.visible=!scoped;const bf=W/H<1?85:65,tf=scoped?2*Math.atan(Math.tan(bf*Math.PI/360)/scZ)*180/Math.PI:bf;if(Math.abs(cam.fov-tf)>.1){cam.fov+=(tf-cam.fov)*.35;cam.updateProjectionMatrix()}$('sc').style.display=scoped?'block':'none';$('sc').className='z'+scZ;$('xh').style.display=scoped?'none':'';hud();R.render(S,cam)}
function startGame(){ONE=curMode==='dm';CS=curMode==='cs'||ONE;if(CS){if(ONE){AR.x0=MAP/2-72;AR.x1=MAP/2+72;AR.z0=MAP/2-46;AR.z1=MAP/2+46}else{AR.x0=MAP/2-120;AR.x1=MAP/2+120;AR.z0=MAP/2-65;AR.z1=MAP/2+65}}fsq();try{screen.orientation.lock('landscape').catch(()=>{})}catch(_){}mSeed=pendingSeed;pendingSeed=0;reset();joinMatch();if(!CS)feed('✈️ اضغط «قفز» للنزول من الطائرة');$('g').classList.toggle('cs',CS);state='play';$('lobby').classList.add('hide');$('g').classList.remove('lb');$('g').classList.add('pl');$('ov').classList.add('hide')}
reset();$('msg').textContent='';initLobby();requestAnimationFrame(loop);
