import"./modulepreload-polyfill-P2Xu9kJm.js";var e=`./`,t=document.createElement(`video`).canPlayType(`video/mp4; codecs="hvc1"`)!==``,n=[{id:`hatch_wake`,label:`wake`},{id:`ball_catch`,label:`ball`},{id:`play`,label:`play`}],r=e=>e===`pre`||e===`hard`,i=e=>e===`hard`?`_h`:`_a`,a=document.createElement(`video`).canPlayType(`video/quicktime; codecs="hvc1"`)!==``&&/Apple/.test(navigator.vendor),o=`attribute vec2 a; varying vec2 uv; void main(){ uv = vec2(a.x, -a.y) * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }`,s=`precision mediump float;
uniform sampler2D vid; uniform sampler2D room;
uniform vec2 off; uniform vec2 scale; uniform vec2 shift; uniform vec2 px;
uniform vec4 crop; // pre-cut clip rect in frame uv: x, y, w, h
uniform float mode; uniform float lo; uniform float hi; uniform float spread; uniform float showMask;
varying vec2 uv;
// rough depth of the capsule room (same as the game's parallax): 1 far window, 0.5 plinth, 0 near walls/floor
float depth(vec2 p) {
  float edge = min(p.x, 1.0 - p.x);
  float back = (1.0 - smoothstep(0.50, 0.64, p.y)) * smoothstep(0.10, 0.30, edge);
  float side = 1.0 - smoothstep(0.0, 0.24, edge);
  float flr = smoothstep(0.74, 1.0, p.y);
  return clamp(0.5 + 0.5 * back - 0.45 * side - 0.5 * flr, 0.0, 1.0);
}
// how different the clip is from the empty room here. The room's lamps and plinth rings flicker in the
// clips (brightness only), so where either is very bright only the colour difference counts, not the
// brightness; his fur is mid-bright, so it still cuts.
uniform float lampCut;
float diffAt(vec2 p) {
  vec3 v = texture2D(vid, p).rgb, r = texture2D(room, p).rgb;
  float lv = dot(v, vec3(0.299, 0.587, 0.114)), lr = dot(r, vec3(0.299, 0.587, 0.114));
  vec3 cv = v - lv, cr = r - lr;
  float w = 1.0 - lampCut * smoothstep(0.55, 0.8, max(lv, lr));
  return length(cv - cr) * 1.6 + abs(lv - lr) * w;
}
void main() {
  vec2 p = shift + uv * scale;
  vec2 q = clamp(p - off * (depth(p) - 0.5), vec2(0.001), vec2(0.999));
  vec4 bg = texture2D(room, q);
  vec4 fg = texture2D(vid, p);
  float a;
  if (mode < 0.5) { gl_FragColor = fg; return; }
  if (mode > 2.5) {
    // pre-cut: the clip brings its own transparency and covers only its crop rect
    vec2 cq = (p - crop.xy) / crop.zw;
    fg = (cq.x < 0.0 || cq.y < 0.0 || cq.x > 1.0 || cq.y > 1.0) ? vec4(0.0) : texture2D(vid, cq);
    if (showMask > 0.5) { gl_FragColor = vec4(mix(bg.rgb * 0.25, vec3(1.0, 0.85, 0.3), fg.a), 1.0); return; }
    gl_FragColor = vec4(mix(bg.rgb, fg.rgb, fg.a), 1.0); return;
  }
  if (mode < 1.5) {
    // old oval (proto.css .px): centre 360,780 radius 300x330 in clip px, solid to 70 %
    vec2 d = (p * vec2(720.0, 1280.0) - vec2(360.0, 780.0)) / vec2(300.0, 330.0);
    a = 1.0 - smoothstep(0.7, 1.0, length(d));
  } else {
    // cut: average the difference over a small cross (kills compression noise), take the max over a
    // wider ring (grows the cut a little so fur tips and the soft shadow come along)
    float s = 0.0;
    s += diffAt(p);
    s += diffAt(p + vec2(px.x * 2.0, 0.0)); s += diffAt(p - vec2(px.x * 2.0, 0.0));
    s += diffAt(p + vec2(0.0, px.y * 2.0)); s += diffAt(p - vec2(0.0, px.y * 2.0));
    s /= 5.0;
    float m = s;
    for (int i = 0; i < 8; i++) {
      float an = float(i) * 0.785398;
      vec2 o = vec2(cos(an), sin(an)) * px * spread;
      m = max(m, diffAt(p + o) * 0.85);
    }
    a = smoothstep(lo, hi, m);
  }
  if (showMask > 0.5) { gl_FragColor = vec4(mix(bg.rgb * 0.25, vec3(1.0, 0.85, 0.3), a), 1.0); return; }
  gl_FragColor = vec4(mix(bg.rgb, fg.rgb, a), 1.0);
}`;document.head.insertAdjacentHTML(`beforeend`,`<style>
:root { color-scheme: dark; }
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; background: #0b0f26; color: #eef0ff; font: 14px/1.4 -apple-system, system-ui, sans-serif; overscroll-behavior: none; }
body { display: flex; flex-direction: column; height: 100dvh; max-width: 520px; margin: 0 auto; padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom); touch-action: none; user-select: none; -webkit-user-select: none; }
.bar { display: flex; gap: 6px; padding: 6px 10px; }
.bar button { flex: 1; border: 0; border-radius: 10px; padding: 8px 4px; background: #222a5c; color: #fff; font: 600 13px system-ui; }
.bar button.on { background: #ffd36b; color: #2a1b4d; }
.stage { position: relative; flex: 1; min-height: 0; container-type: size; }
/* always a vertical 9:16 phone screen, never stretched: the largest 9:16 box that fits the stage */
canvas { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: block; border-radius: 6px; width: min(100cqw, 100cqh * 9 / 16); height: min(100cqh, 100cqw * 16 / 9); }
.live { padding: 4px 10px; font: 12px ui-monospace, Menlo, monospace; color: #b9c2ff; }
.knobs { display: grid; grid-template-columns: auto 1fr auto; gap: 2px 8px; padding: 0 10px 6px; font: 12px ui-monospace, Menlo, monospace; align-items: center; }
.knobs input { width: 100%; }
.hint { position: absolute; left: 0; right: 0; bottom: 8px; text-align: center; font-size: 12px; opacity: .75; pointer-events: none; text-shadow: 0 1px 3px #000; }
a { color: #7fd3ff; }
</style>`),document.body.innerHTML=`
  <div class="bar" id="clips"></div>
  <div class="bar" id="modes"></div>
  <div class="stage" id="stage"><canvas id="c"></canvas><div class="hint">drag: turn the room · the clip loops</div></div>
  <div class="live" id="live">loading…</div>
  <div class="knobs">
    <span>cut from</span><input id="lo" type="range" min="0" max="0.3" step="0.005" value="0.19"><span id="loV"></span>
    <span>cut full</span><input id="hi" type="range" min="0.02" max="0.6" step="0.005" value="0.04"><span id="hiV"></span>
    <span>grow</span><input id="spread" type="range" min="0" max="16" step="0.5" value="8"><span id="spreadV"></span>
    <span>lamps</span><input id="lamp" type="range" min="0" max="1" step="0.05" value="0"><span id="lampV"></span>
  </div>
  <div class="bar"><button id="mask">show cut</button><button id="turn">auto-turn</button></div>
  <div class="live"><a href="lab.html">← lab 1: two-way video</a></div>
`;var c=e=>document.getElementById(e),l=c(`live`),u=`ball_catch`,d=`hard`,f=!1,p=!0,m=document.createElement(`video`);m.muted=!0,m.defaultMuted=!0,m.playsInline=!0,m.loop=!0,m.crossOrigin=`anonymous`,m.setAttribute(`playsinline`,``);var h=c(`c`),g=h.getContext(`webgl`,{alpha:!1,antialias:!1}),_=(e,t)=>{let n=g.createShader(e);return g.shaderSource(n,t),g.compileShader(n),g.getShaderParameter(n,g.COMPILE_STATUS)||(l.textContent=g.getShaderInfoLog(n)??`shader error`),n},v=g.createProgram();g.attachShader(v,_(g.VERTEX_SHADER,o)),g.attachShader(v,_(g.FRAGMENT_SHADER,s)),g.linkProgram(v),g.useProgram(v);var y=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,y),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);var b=g.getAttribLocation(v,`a`);g.enableVertexAttribArray(b),g.vertexAttribPointer(b,2,g.FLOAT,!1,0,0);var x=e=>g.getUniformLocation(v,e),S=e=>{let t=g.createTexture();return g.activeTexture(g.TEXTURE0+e),g.bindTexture(g.TEXTURE_2D,t),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),t},C=S(0),w=S(1);g.uniform1i(x(`vid`),0),g.uniform1i(x(`room`),1),g.uniform2f(x(`px`),1/720,1/1280);var T=new Image;T.onload=()=>{g.activeTexture(g.TEXTURE1),g.bindTexture(g.TEXTURE_2D,w),g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,T)},T.src=`${e}lab/room.jpg`;var E=()=>{let e=h.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1);h.width=Math.round(e.width*t),h.height=Math.round(e.height*t),g.viewport(0,0,h.width,h.height);let n=e.width/e.height,r=9/16,i=n<r?n/r:1,a=n<r?1:r/n;g.uniform2f(x(`scale`),i,a),g.uniform2f(x(`shift`),(1-i)/2,(1-a)/2)};E(),window.addEventListener(`resize`,E),new ResizeObserver(E).observe(h);var D={},O=[0,0,1,1];async function k(n){u=n,A(),l.textContent=`loading…`;let o=r(d)?`${n}${i(d)}.${a?`mov`:`webm`}`:`${n}${t?`.hevc`:``}.mp4`,s=await fetch(`${e}lab/${o}`,{cache:`no-store`});if(!s.ok){l.textContent=`no pre-cut file for ${n} yet`;return}let c=await s.blob();if(D[n]=c.size,O=[0,0,1,1],r(d)){let t=await(await fetch(`${e}lab/${n}${i(d)}.json`,{cache:`no-store`})).json();O=[t.x/720,t.y/1280,t.w/720,t.h/1280]}m.src=URL.createObjectURL(c),await m.play().catch(()=>{})}function A(){c(`clips`).innerHTML=n.map(e=>`<button data-c="${e.id}" class="${e.id===u?`on`:``}">${e.label}</button>`).join(``),c(`modes`).innerHTML=[`now`,`oval`,`cut`,`pre`,`hard`].map(e=>`<button data-m="${e}" class="${e===d?`on`:``}">${{now:`now (no turn)`,oval:`old oval`,cut:`cut live`,pre:`pre-cut soft`,hard:`pre-cut hard`}[e]}</button>`).join(``),c(`mask`).classList.toggle(`on`,f),c(`turn`).classList.toggle(`on`,p)}c(`clips`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&k(t.dataset.c)}),c(`modes`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let n=d;d=t.dataset.m,A(),(r(n)||r(d))&&k(u)}),c(`mask`).addEventListener(`click`,()=>{f=!f,A()}),c(`turn`).addEventListener(`click`,()=>{p=!p,A()});var j=e=>{let t=c(e),n=c(e+`V`),r=()=>{n.textContent=t.value};return t.addEventListener(`input`,r),r(),t},M=j(`lo`),N=j(`hi`),P=j(`spread`),F=j(`lamp`),I=c(`stage`),L=null,R={x:0,y:0};I.addEventListener(`pointerdown`,e=>{L={x:e.clientX,y:e.clientY},p=!1,A(),I.setPointerCapture(e.pointerId)}),I.addEventListener(`pointermove`,e=>{if(!L)return;let t=I.getBoundingClientRect();R={x:Math.max(-1,Math.min(1,(e.clientX-L.x)/(t.width*.35))),y:Math.max(-1,Math.min(1,(e.clientY-L.y)/(t.height*.25)))}});var z=()=>{L=null};I.addEventListener(`pointerup`,z),I.addEventListener(`pointercancel`,z);var B=0,V=performance.now(),H=0,U=.028;function W(){let e=performance.now();if(p&&(R={x:Math.sin(e/1100),y:.35*Math.sin(e/1700)}),m.readyState>=2){let e=performance.now();g.activeTexture(g.TEXTURE0),g.bindTexture(g.TEXTURE_2D,C),g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m),g.uniform2f(x(`off`),d===`now`?0:R.x*U,d===`now`?0:R.y*U),g.uniform4f(x(`crop`),O[0],O[1],O[2],O[3]),g.uniform1f(x(`mode`),d===`now`?0:d===`oval`?1:d===`cut`?2:3),g.uniform1f(x(`lo`),+M.value),g.uniform1f(x(`hi`),Math.max(+M.value+.005,+N.value)),g.uniform1f(x(`spread`),+P.value),g.uniform1f(x(`lampCut`),+F.value),g.uniform1f(x(`showMask`),+!!f),g.drawArrays(g.TRIANGLE_STRIP,0,4),H+=performance.now()-e,B++}e-V>1e3&&(l.textContent=`${(B*1e3/(e-V)).toFixed(0)} fps · draw ${(H/Math.max(1,B)).toFixed(1)} ms/frame · ${r(d)?a?`HEVC+alpha`:`VP9+alpha`:t?`HEVC`:`H.264`} ${((D[u]??0)/1048576).toFixed(2)} MB`,B=0,H=0,V=e),requestAnimationFrame(W)}A(),k(u),requestAnimationFrame(W);