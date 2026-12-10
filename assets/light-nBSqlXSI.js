import"./modulepreload-polyfill-P2Xu9kJm.js";/* empty css              */var e=[`morning`,`day`,`evening`],t={morning:`Morning`,day:`Day`,evening:`Evening`},n=134.5/720,r=303.5/1280,i=document.createElement(`style`);i.textContent=`
  html, body { margin: 0; height: 100%; background: #070a20; color: #fff; overflow: hidden; }
  .stage { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; }
  canvas { height: 100%; max-width: 100vw; aspect-ratio: 9 / 16; object-fit: contain; display: block; }
  .bar { position: fixed; left: 0; right: 0; bottom: calc(env(safe-area-inset-bottom) + 14px); display: flex; gap: 8px; justify-content: center; }
  .bar button { border: 0; border-radius: 99px; padding: 10px 16px; font-size: 18px; background: rgba(30,40,110,.8); color: #fff;
    font-family: 'Mocha Squishy', ui-rounded, sans-serif; }
  .bar button.on { background: #ffd36b; color: #3a1e00; }
`,document.head.append(i);var a=document.createElement(`div`);a.className=`stage`;var o=document.createElement(`canvas`);o.width=720,o.height=1280,a.append(o),document.body.append(a);var s=document.createElement(`div`);s.className=`bar`,document.body.append(s);var c=new URLSearchParams(location.search).get(`clip`)||`idle_suck`,l=document.createElement(`video`);Object.assign(l,{src:`./media/${c}.mp4`,muted:!0,loop:!0,autoplay:!0,playsInline:!0,crossOrigin:`anonymous`}),l.setAttribute(`playsinline`,``),l.play().catch(()=>{}),document.addEventListener(`pointerdown`,()=>l.play().catch(()=>{}),{once:!0});function u(e){let t=document.createElement(`canvas`);t.width=432,t.height=500;let n=t.getContext(`2d`),r=t.width,i=t.height,a=e=>{let t=n.createLinearGradient(0,0,0,i);e.forEach(([e,n])=>t.addColorStop(e,n)),n.fillStyle=t,n.fillRect(0,0,r,i)},o=(e,t,r,i)=>{n.save(),n.filter=`blur(${r*.18}px)`,n.fillStyle=i;for(let[i,a,o]of[[0,0,1],[.9,.15,.75],[-.85,.2,.7],[.35,-.35,.7],[-.35,-.25,.6]])n.beginPath(),n.ellipse(e+i*r,t+a*r,o*r*1.1,o*r*.75,0,0,7),n.fill();n.restore()};if(e===`morning`){a([[0,`#8fa6ef`],[.35,`#e7a9c8`],[.62,`#ffc59a`],[1,`#ffe2a0`]]);let e=r*.4,t=i*.5,s=n.createRadialGradient(e,t,0,e,t,r*.75);s.addColorStop(0,`rgba(255,236,170,1)`),s.addColorStop(.25,`rgba(255,190,110,.75)`),s.addColorStop(1,`rgba(255,170,120,0)`),n.fillStyle=s,n.fillRect(0,0,r,i),o(r*.8,i*.28,34,`rgba(255,200,215,.85)`),o(r*.12,i*.2,26,`rgba(255,210,225,.8)`),s=n.createRadialGradient(e,t,0,e,t,r*.2),s.addColorStop(0,`#fffbe8`),s.addColorStop(.72,`#fff0b0`),s.addColorStop(.86,`rgba(255,214,120,.9)`),s.addColorStop(1,`rgba(255,200,110,0)`),n.fillStyle=s,n.beginPath(),n.arc(e,t,r*.2,0,7),n.fill(),o(r*.62,i*.72,40,`rgba(255,190,150,.9)`),o(r*.18,i*.8,46,`rgba(255,180,150,.9)`)}else if(e===`day`){a([[0,`#3f8ff0`],[.5,`#7dbcff`],[1,`#cfe9ff`]]);let e=n.createRadialGradient(r*.75,i*.12,0,r*.75,i*.12,r*.6);e.addColorStop(0,`rgba(255,255,255,.55)`),e.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=e,n.fillRect(0,0,r,i),o(r*.25,i*.22,40,`rgba(255,255,255,.95)`),o(r*.8,i*.42,34,`rgba(255,255,255,.9)`),o(r*.35,i*.62,30,`rgba(250,252,255,.85)`),o(r*.75,i*.85,44,`rgba(255,255,255,.9)`)}else{a([[0,`#03051a`],[.55,`#0b1238`],[1,`#1c1a48`]]),n.fillStyle=`#fff`;let e=7,t=()=>(e=e*16807%2147483647)/2147483647;for(let e=0;e<70;e++)n.globalAlpha=.25+t()*.6,n.beginPath(),n.arc(t()*r,t()*i*.8,t()*1.6+.4,0,7),n.fill();n.globalAlpha=1,n.fillStyle=`#fff6d8`,n.beginPath(),n.arc(r*.72,i*.2,26,0,7),n.fill(),n.fillStyle=`#05081f`,n.beginPath(),n.arc(r*.72+11,i*.2-6,24,0,7),n.fill()}return t}var d=o.getContext(`webgl2`,{premultipliedAlpha:!1}),f=`#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0,1); }`,p=`#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D vid, plate, mask, sky0, sky1, sky2;
uniform vec3 w;
const vec3 LU = vec3(.299,.587,.114);
const vec4 WB = vec4(${n.toFixed(4)}, ${r.toFixed(4)}, ${.5930555555555556.toFixed(4)}, ${.38828124999999997.toFixed(4)});
float pool(vec2 c, vec2 r){ vec2 d = (uv - c) / r; return exp(-dot(d,d)); }
// each look relights a colour c (the frame, or the empty room behind it); panel = how much of a glowing panel is here
vec3 offOf(vec3 c){ return vec3(dot(c, LU)) * vec3(.50,.50,.56); }           // a switched-off frosted panel
vec3 lookM(vec3 c, vec4 k, float panel, float plinth){
  // MORNING — panels off, a big low sun in the window pours warm light into the room
  vec3 m = mix(c, offOf(c), panel * (1. - .35*plinth));
  m = mix(m, m * .6, k.a);
  m *= vec3(1.02, .93, .82);
  return m + c * vec3(1., .62, .32) * (.55 * pool(vec2(.42,.45), vec2(.42,.30)) + .30 * pool(vec2(.5,.80), vec2(.40,.12)));
}
vec3 lookD(vec3 c, vec4 k, float panel, float plinth){
  // DAY — panels off, cool diffuse daylight from the window
  vec3 d = mix(c, offOf(c), panel * (1. - .35*plinth));
  d = mix(d, d * .65, k.a);
  d = mix(vec3(dot(d, LU)), d, .80) * vec3(.93, 1.0, 1.12) * 1.10 + vec3(.02,.035,.06);
  return d + c * vec3(.55,.72,1.) * .28 * pool(vec2(.48,.44), vec2(.50,.42));
}
vec3 lookE(vec3 c, vec4 k, float panel, float plinth){
  // EVENING — dark room; 3 wall lamps (left 1, right 2) + the screen glow and light the walls around them
  vec3 e = mix(c, offOf(c), panel * (1. - k.b) * (1. - .5*plinth));
  e *= vec3(.30, .32, .48);
  vec3 lamp = vec3(1.0, .66, .34);
  e = mix(e, c * vec3(1.25, 1.02, .82), k.b);
  e = mix(e, c * vec3(1.1, 1.25, 1.45), k.a);
  float lp = pool(vec2(.115,.34), vec2(.11,.15)) + pool(vec2(.893,.328), vec2(.11,.15)) + pool(vec2(.889,.57), vec2(.11,.14));
  float lw = pool(vec2(.115,.34), vec2(.32,.32)) + pool(vec2(.893,.328), vec2(.32,.32)) + pool(vec2(.889,.57), vec2(.32,.30));
  e += c * lamp * (1.05 * lp + .30 * lw);
  e += c * vec3(.35,.6,1.) * (.95 * pool(vec2(.07,.18), vec2(.15,.12)) + .2 * pool(vec2(.07,.18), vec2(.35,.3)));
  return e + c * lamp * .22 * pool(vec2(.5,.66), vec2(.24,.20));   // the plinth glow reaches him a bit
}
void main(){
  vec2 px = vec2(1./720., 1./1280.);
  vec3 v = texture(vid, uv).rgb;
  vec3 p = texture(plate, uv).rgb;
  vec4 k = texture(mask, uv);
  // how much of this pixel is him (not the still room)? the difference to the empty room, over a little cross
  float d = 0.;
  for (int i = 0; i < 5; i++) {
    vec2 o2 = i==0 ? vec2(0) : i==1 ? vec2(2,0) : i==2 ? vec2(-2,0) : i==3 ? vec2(0,2) : vec2(0,-2);
    d += length(texture(vid, uv + o2*px).rgb - texture(plate, uv + o2*px).rgb);
  }
  float him = smoothstep(.06, .17, d / 5.);
  float room = 1. - him;
  float heFrac = smoothstep(.10, .70, length(v - p));          // soft fraction of him in a fur-edge pixel
  float bg = k.g * (1. - heFrac);                              // how much old window shows here
  float plinth = smoothstep(.66, .72, uv.y);
  vec4 kr = vec4(k.r * room, k.g, k.b, k.a * room);
  vec2 suv = (uv - WB.xy) / WB.zw;
  // relight the frame; in the window swap the old view for the new one, edges included (no halo round his fur):
  //   frame = he·F + (1-he)·oldWindow  →  he·look(F) + (1-he)·newSky ≈ look(frame) − bg·look(oldWindow) + bg·newSky
  vec3 m = lookM(v, kr, kr.r, plinth) + bg * (texture(sky0, suv).rgb - lookM(p, k, 0., plinth));
  vec3 dy = lookD(v, kr, kr.r, plinth) + bg * (texture(sky1, suv).rgb - lookD(p, k, 0., plinth));
  vec3 e = lookE(v, kr, kr.r, plinth) + bg * (texture(sky2, suv).rgb - lookE(p, k, 0., plinth));
  o = vec4(clamp(m * w.x + dy * w.y + e * w.z, 0., 1.), 1.);
}`;function m(e,t){let n=d.createShader(e);if(d.shaderSource(n,t),d.compileShader(n),!d.getShaderParameter(n,d.COMPILE_STATUS))throw Error(d.getShaderInfoLog(n)||`shader`);return n}var h=d.createProgram();if(d.attachShader(h,m(d.VERTEX_SHADER,f)),d.attachShader(h,m(d.FRAGMENT_SHADER,p)),d.linkProgram(h),!d.getProgramParameter(h,d.LINK_STATUS))throw Error(d.getProgramInfoLog(h)||`link`);d.useProgram(h);var g=d.createBuffer();d.bindBuffer(d.ARRAY_BUFFER,g),d.bufferData(d.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),d.STATIC_DRAW);var _=d.getAttribLocation(h,`p`);d.enableVertexAttribArray(_),d.vertexAttribPointer(_,2,d.FLOAT,!1,0,0);function v(e,t,n){let r=d.createTexture();return d.activeTexture(d.TEXTURE0+e),d.bindTexture(d.TEXTURE_2D,r),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,1,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),n&&d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,n),d.uniform1i(d.getUniformLocation(h,t),e),r}var y=v(0,`vid`),b=(e,t,n)=>{let r=v(t,n),i=new Image;i.onload=()=>{d.activeTexture(d.TEXTURE0+t),d.bindTexture(d.TEXTURE_2D,r),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,i)},i.src=e};b(`./ui/light/plate.png`,1,`plate`),b(`./ui/light/mask.png`,2,`mask`),e.forEach((e,t)=>v(3+t,`sky${t}`,u(e)));var x=d.getUniformLocation(h,`w`),S=()=>{let e=new Date().getHours();return e>=5&&e<11?`morning`:e>=11&&e<17?`day`:`evening`},C=new URLSearchParams(location.search).get(`t`),w=C&&e.includes(C)?C:S(),T=e.map(e=>+(e===w));function E(e){w=e,[...s.children].forEach(t=>t.classList.toggle(`on`,t.dataset.t===e))}for(let n of e){let e=document.createElement(`button`);e.textContent=t[n],e.dataset.t=n,e.onclick=()=>E(n),s.append(e)}E(w);var D=performance.now();function O(t){let n=Math.min(.1,(t-D)/1e3);D=t,e.forEach((e,t)=>{let r=+(e===w);T[t]+=Math.sign(r-T[t])*Math.min(Math.abs(r-T[t]),n/.8)});let r=T[0]+T[1]+T[2]||1;l.readyState>=2&&(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,y),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)),d.uniform3f(x,T[0]/r,T[1]/r,T[2]/r),d.viewport(0,0,o.width,o.height),d.drawArrays(d.TRIANGLE_STRIP,0,4),requestAnimationFrame(O)}requestAnimationFrame(O);