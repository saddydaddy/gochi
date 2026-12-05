import"./modulepreload-polyfill-P2Xu9kJm.js";var e=`./`,t=document.createElement(`video`).canPlayType(`video/mp4; codecs="hvc1"`)!==``,n=[{id:`g48`,label:`old`,note:`keyframe every 2 s`},{id:`g2`,label:`now`,note:`keyframe every 2nd frame`},{id:`g1`,label:`every`,note:`every frame a keyframe`}],r=24;document.head.insertAdjacentHTML(`beforeend`,`<style>
:root { color-scheme: dark; }
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; background: #0b0f26; color: #eef0ff; font: 14px/1.4 -apple-system, system-ui, sans-serif; overscroll-behavior: none; }
body { display: flex; flex-direction: column; height: 100dvh; padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom); touch-action: none; user-select: none; -webkit-user-select: none; }
.bar { display: flex; gap: 6px; padding: 8px 10px; flex-wrap: wrap; align-items: center; }
.bar button { flex: 1; min-width: 0; border: 0; border-radius: 10px; padding: 8px 4px; background: #222a5c; color: #fff; font: 600 13px system-ui; }
.bar button small { display: block; font-weight: 400; font-size: 10px; opacity: .7; }
.bar button.on { background: #ffd36b; color: #2a1b4d; }
.stage { position: relative; flex: 1; min-height: 0; display: grid; place-items: center; overflow: hidden; }
video { height: 100%; max-width: 100%; aspect-ratio: 9 / 16; object-fit: cover; background: #000; }
.hint { position: absolute; bottom: 10px; left: 0; right: 0; text-align: center; font-size: 12px; opacity: .75; pointer-events: none; }
.scrub { position: absolute; left: 10px; right: 10px; bottom: 34px; height: 4px; border-radius: 2px; background: rgba(255,255,255,.2); pointer-events: none; }
.scrub i { position: absolute; top: -4px; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; background: #ffd36b; }
.live { padding: 6px 10px; font: 12px ui-monospace, Menlo, monospace; color: #b9c2ff; }
table { width: calc(100% - 20px); margin: 0 10px 8px; border-collapse: collapse; font: 12px ui-monospace, Menlo, monospace; }
td, th { padding: 4px 6px; border-bottom: 1px solid #2c3366; text-align: right; }
td:first-child, th:first-child { text-align: left; }
th { color: #aab0d6; font-weight: 600; }
</style>`),document.body.innerHTML=`
  <div class="bar" id="variants"></div>
  <div class="stage" id="stage">
    <video id="v" muted playsinline preload="auto"></video>
    <div class="scrub"><i id="knob"></i></div>
    <div class="hint">drag left-right anywhere: the clip follows your finger both ways</div>
  </div>
  <div class="live" id="live">loading…</div>
  <div class="bar"><button id="measure">Measure this one</button><button id="all">Measure all 3</button></div>
  <div class="live"><a href="layers.html" style="color:#7fd3ff">→ lab 2: room as a separate layer</a></div>
  <table id="res"><tr><th>variant</th><th>size</th><th>seek avg</th><th>seek max</th><th>fps fwd</th><th>fps back</th></tr></table>
`;var i=e=>document.getElementById(e),a=i(`v`);a.muted=!0,a.defaultMuted=!0;var o=i(`live`),s=i(`knob`),c={},l=`g1`;async function u(n){if(c[n])return c[n];let r=await(await fetch(`${e}lab/egg_${n}${t?`.hevc`:``}.mp4`,{cache:`no-store`})).blob();return c[n]={url:URL.createObjectURL(r),size:r.size}}var d=e=>(e/1048576).toFixed(1)+` MB`;async function f(e){l=e,p(),o.textContent=`loading…`;let n=await u(e);a.src=n.url,await new Promise(e=>{a.onloadeddata=()=>e(),a.load()}),a.pause(),a.currentTime=0,o.textContent=`${t?`HEVC`:`H.264`} · ${d(n.size)} · ${a.duration.toFixed(1)} s · ready`}function p(){i(`variants`).innerHTML=n.map(e=>`<button data-id="${e.id}" class="${e.id===l?`on`:``}">${e.label}<small>${e.note}</small></button>`).join(``)}i(`variants`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&f(t.dataset.id)});var m=0,h=performance.now(),g=0,_=0,v=a.requestVideoFrameCallback?.bind(a),y=()=>{m++,v?.(y)};v?.(y),a.addEventListener(`seeked`,()=>{g&&=(_=performance.now()-g,0)});var b=-1,x=()=>{b>=0&&!a.seeking&&Math.abs(a.currentTime-b)>.5/r&&(g=performance.now(),a.currentTime=b);let e=performance.now();if(e-h>500){let t=m*1e3/(e-h);b>=0&&(o.textContent=`t ${a.currentTime.toFixed(2)} s · last seek ${_.toFixed(0)} ms · ${t.toFixed(0)} frames/s on screen`),m=0,h=e}a.duration&&(s.style.left=`${a.currentTime/a.duration*100}%`),requestAnimationFrame(x)};requestAnimationFrame(x);var S=null,C=0,w=i(`stage`);w.addEventListener(`pointerdown`,e=>{S=e.clientX,C=a.currentTime,w.setPointerCapture(e.pointerId)}),w.addEventListener(`pointermove`,e=>{if(S==null||!a.duration)return;let t=w.getBoundingClientRect().width;b=Math.max(0,Math.min(a.duration-.01,C+(e.clientX-S)/t*a.duration))});var T=()=>{S=null};w.addEventListener(`pointerup`,T),w.addEventListener(`pointercancel`,T);function E(e){return new Promise(t=>{let n=performance.now(),r=()=>{a.removeEventListener(`seeked`,r),t(performance.now()-n)};a.addEventListener(`seeked`,r),a.currentTime=e})}async function D(e,t){let n=e>0?0:a.duration-.05;await E(n);let i=0,o=()=>{i++,performance.now()<s&&v?.(o)},s=performance.now()+t;for(v?.(o);performance.now()<s;)n+=e/r,n<0&&(n=a.duration-.05),n>a.duration-.05&&(n=0),await E(n);return i*1e3/t}async function O(e){await f(e),o.textContent=`measuring ${e}…`;let t=[];for(let e=0;e<30;e++)t.push(await E(Math.random()*(a.duration-.1)));let r=await D(1,2e3),s=await D(-1,2e3),l=t.reduce((e,t)=>e+t,0)/t.length,u=Math.max(...t),p=document.createElement(`tr`);p.innerHTML=`<td>${n.find(t=>t.id===e).label}</td><td>${d(c[e].size)}</td><td>${l.toFixed(0)} ms</td><td>${u.toFixed(0)} ms</td><td>${r.toFixed(0)}</td><td>${s.toFixed(0)}</td>`,i(`res`).appendChild(p),o.textContent=`${e}: done (fps = frames per second it manages when stepped 1 frame at a time, forward / backward; 24 or more is enough)`}i(`measure`).addEventListener(`click`,()=>void O(l)),i(`all`).addEventListener(`click`,async()=>{for(let e of n)await O(e.id)}),f(`g1`);