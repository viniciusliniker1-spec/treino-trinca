const CACHE='fitbuilding-20261216d';
const PRECACHE=["./", "index.html", "app.css", "app.js", "dieta.js", "data/alimentos.js", "data/exercicios.js", "data/plano.js", "data/planos.js", "data/instrucoes-en.json", "manifest.webmanifest", "icons/apple-touch-icon-v2.png", "icons/favicon-32-v2.png", "icons/brand-mark.png", "icons/brand-word.png", "icons/brand-lockup.png", "icons/brand-full.png", "icons/icon-192-v2.png", "icons/icon-512-v2.png", "icons/icon-maskable-512-v2.png", "img/fb-halteres.webp", "img/fb-anilhas.webp", "img/fb-tronco.webp", "img/fb-costas.webp", "img/fb-pernas-frente.webp", "img/fb-pernas-costas.webp", "img/Ab_Crunch_Machine-0.jpg", "img/Ab_Crunch_Machine-1.jpg", "img/Alternate_Incline_Dumbbell_Curl-0.jpg", "img/Alternate_Incline_Dumbbell_Curl-1.jpg", "img/Barbell_Bench_Press_-_Medium_Grip-0.jpg", "img/Barbell_Bench_Press_-_Medium_Grip-1.jpg", "img/Barbell_Full_Squat-0.jpg", "img/Barbell_Full_Squat-1.jpg", "img/Barbell_Hip_Thrust-0.jpg", "img/Barbell_Hip_Thrust-1.jpg", "img/Bent_Over_Barbell_Row-0.jpg", "img/Bent_Over_Barbell_Row-1.jpg", "img/Cable_Crossover-0.jpg", "img/Cable_Crossover-1.jpg", "img/Cable_Crunch-0.jpg", "img/Cable_Crunch-1.jpg", "img/Cable_Hammer_Curls_-_Rope_Attachment-0.jpg", "img/Cable_Hammer_Curls_-_Rope_Attachment-1.jpg", "img/Cable_Lying_Triceps_Extension-0.jpg", "img/Cable_Lying_Triceps_Extension-1.jpg", "img/Cable_Rope_Overhead_Triceps_Extension-0.jpg", "img/Cable_Rope_Overhead_Triceps_Extension-1.jpg", "img/Calf_Press_On_The_Leg_Press_Machine-0.jpg", "img/Calf_Press_On_The_Leg_Press_Machine-1.jpg", "img/Chin-Up-0.jpg", "img/Chin-Up-1.jpg", "img/Dumbbell_Shoulder_Press-0.jpg", "img/Dumbbell_Shoulder_Press-1.jpg", "img/EZ-Bar_Curl-0.jpg", "img/EZ-Bar_Curl-1.jpg", "img/Hack_Squat-0.jpg", "img/Hack_Squat-1.jpg", "img/Hammer_Curls-0.jpg", "img/Hammer_Curls-1.jpg", "img/Hanging_Leg_Raise-0.jpg", "img/Hanging_Leg_Raise-1.jpg", "img/Incline_Dumbbell_Press-0.jpg", "img/Incline_Dumbbell_Press-1.jpg", "img/Leg_Extensions-0.jpg", "img/Leg_Extensions-1.jpg", "img/Leg_Press-0.jpg", "img/Leg_Press-1.jpg", "img/Leverage_Iso_Row-0.jpg", "img/Leverage_Iso_Row-1.jpg", "img/Lying_Leg_Curls-0.jpg", "img/Lying_Leg_Curls-1.jpg", "img/Machine_Bench_Press-0.jpg", "img/Machine_Bench_Press-1.jpg", "img/Machine_Shoulder_Military_Press-0.jpg", "img/Machine_Shoulder_Military_Press-1.jpg", "img/Narrow_Stance_Leg_Press-0.jpg", "img/Narrow_Stance_Leg_Press-1.jpg", "img/One-Arm_Dumbbell_Row-0.jpg", "img/One-Arm_Dumbbell_Row-1.jpg", "img/One-Arm_Side_Laterals-0.jpg", "img/One-Arm_Side_Laterals-1.jpg", "img/Plank-0.jpg", "img/Plank-1.jpg", "img/Pullups-0.jpg", "img/Pullups-1.jpg", "img/Reverse_Machine_Flyes-0.jpg", "img/Reverse_Machine_Flyes-1.jpg", "img/Romanian_Deadlift-0.jpg", "img/Romanian_Deadlift-1.jpg", "img/Seated_Cable_Rows-0.jpg", "img/Seated_Cable_Rows-1.jpg", "img/Seated_Calf_Raise-0.jpg", "img/Seated_Calf_Raise-1.jpg", "img/Seated_Leg_Curl-0.jpg", "img/Seated_Leg_Curl-1.jpg", "img/Side_Lateral_Raise-0.jpg", "img/Side_Lateral_Raise-1.jpg", "img/Smith_Machine_Squat-0.jpg", "img/Smith_Machine_Squat-1.jpg", "img/Split_Squat_with_Dumbbells-0.jpg", "img/Split_Squat_with_Dumbbells-1.jpg", "img/Standing_Calf_Raises-0.jpg", "img/Standing_Calf_Raises-1.jpg", "img/Standing_Dumbbell_Triceps_Extension-0.jpg", "img/Standing_Dumbbell_Triceps_Extension-1.jpg", "img/Straight-Arm_Pulldown-0.jpg", "img/Straight-Arm_Pulldown-1.jpg", "img/Thigh_Abductor-0.jpg", "img/Thigh_Abductor-1.jpg", "img/Triceps_Pushdown_-_Rope_Attachment-0.jpg", "img/Triceps_Pushdown_-_Rope_Attachment-1.jpg", "img/Wide-Grip_Lat_Pulldown-0.jpg", "img/Wide-Grip_Lat_Pulldown-1.jpg"];
const IMGCACHE='trinca-img-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRECACHE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==IMGCACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));return res;}).catch(()=>caches.match('index.html')));return;}
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res;})));return;
  }
  if(u.hostname==='raw.githubusercontent.com'){
    e.respondWith(caches.open(IMGCACHE).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res;}))));return;
  }
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{c.put(r,res.clone());return res;}).catch(()=>hit);return hit||net;})));
  }
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const op=e.action==='plus'||e.action==='skip'?e.action:null;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    if(op) cs.forEach(c=>c.postMessage({type:'rest',op}));
    const c=cs[0];
    if(c&&'focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
