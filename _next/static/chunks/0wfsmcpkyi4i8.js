(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,87791,e=>{"use strict";let t=`
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,r=`
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,o=`
  uniform vec3 uSun;
  uniform float uTime;
  uniform sampler2D uSurface;
  uniform sampler2D uMasks;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    // Textures come from scripts/bake-planet.html; colour is stored as its square root.
    vec3 surface = texture2D(uSurface, vUv).rgb;
    float cities = texture2D(uMasks, vUv).g;
    float cloud = texture2D(uMasks, vec2(vUv.x - uTime * 0.0012, vUv.y)).r;
    vec3 color = mix(surface * surface, vec3(0.72, 0.7, 0.7), cloud * 0.5);

    vec3 n = normalize(vNormalW);
    vec3 view = normalize(cameraPosition - vWorld);
    float light = dot(n, uSun);
    float day = smoothstep(-0.12, 0.55, light);
    float rim = pow(1.0 - max(dot(n, view), 0.0), 3.0);

    vec3 night = vec3(1.0, 0.62, 0.25) * cities * (1.0 - cloud) * smoothstep(0.08, -0.2, light) * 0.9;
    vec3 lit = color * (0.008 + day * 1.05) + night;
    lit += vec3(0.32, 0.68, 1.0) * rim * (0.04 + day * 0.5);
    gl_FragColor = vec4(lit, 1.0);
    #include <colorspace_fragment>
  }
`,n=`
  uniform vec3 uSun;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vec3 n = normalize(vNormalW);
    vec3 view = normalize(cameraPosition - vWorld);
    float glow = pow(clamp(-dot(n, view) / 0.55, 0.0, 1.0), 3.2);
    float day = 0.12 + 0.88 * smoothstep(-0.45, 0.6, dot(n, uSun));
    gl_FragColor = vec4(vec3(0.3, 0.66, 1.0) * glow * day, glow * day);
  }
`;e.s(["atmosphereFragment",0,n,"planetFragment",0,o,"planetVertex",0,r,"worldVertex",0,t])},62806,e=>{"use strict";var t=e.i(42828),r=e.i(368),o=e.i(67512),n=e.i(90822),i=e.i(31772),a=e.i(70887),s=e.i(87791);let l=new a.Vector3(.75,.55,.55).normalize();function c(e){let t=new a.TextureLoader().load(`/assets/space/${e}.webp`);return t.wrapS=a.RepeatWrapping,t.anisotropy=4,t}function u({belt:e}){let o=(0,r.useRef)(null),d=(0,r.useRef)(null),v=(0,r.useRef)(null),h=(0,r.useRef)(null),p=(0,i.useThree)(e=>e.viewport),f=(0,r.useRef)(-1),x=(0,r.useMemo)(()=>c("surface"),[]),g=(0,r.useMemo)(()=>c("masks"),[]),y=(0,r.useMemo)(()=>({uSun:{value:l},uTime:{value:0},uSurface:{value:x},uMasks:{value:g}}),[x,g]),w=(0,r.useMemo)(()=>{let t=new Float32Array(3*e);for(let r=0;r<e;r++){let e=Math.random()*Math.PI*2,o=1.3+.32*Math.pow(Math.random(),1.6);t[3*r]=Math.cos(e)*o,t[3*r+1]=(Math.random()-.5)*.035,t[3*r+2]=Math.sin(e)*o}return t},[e]);return(0,n.useFrame)((e,t)=>{var r,n;let i;if(!o.current||!d.current||!h.current||!v.current)return;let s=Math.min(t,.05),l=function(){let e=window.scrollY,t=["mission","about","skills","experience","projects","services","achievements","contact"].map(t=>{let r=document.getElementById(t);return r?r.getBoundingClientRect().top+e:1/0}),r=0;for(let o=0;o<t.length;o++){if(e<t[o])return o+Math.max(0,(e-r)/(t[o]-r));r=t[o]}return t.length}();f.current=f.current<0?l:a.MathUtils.damp(f.current,l,5,s);let c=[(i=(r=p.width)<(n=p.height))?{x:.2*r,y:-n*(window.innerHeight<720?.44:.3),s:Math.min(.38*r,.17*n)}:{x:.24*r,y:-.05,s:Math.min(.19*r,.32*n)},{x:0,y:-(1.22*n),s:.8*n},i?{x:.42*r,y:.45*n,s:.075*n}:{x:.45*r,y:.4*n,s:.14*n},{x:.6*r,y:1.1*n,s:.1*n},{x:.6*r,y:1.1*n,s:.001},{x:0,y:-(1.9*n),s:.001},{x:0,y:-(1.9*n),s:.001},{x:0,y:-(1.9*n),s:.8*n},{x:0,y:-n*(r<n?1.32:1.2),s:.8*n}],u=Math.min(Math.floor(f.current),c.length-2),m=a.MathUtils.smoothstep(f.current-u,0,1),[x,g]=[c[u],c[u+1]];o.current.position.set(a.MathUtils.lerp(x.x,g.x,m)+.06*e.pointer.x,a.MathUtils.lerp(x.y,g.y,m)+.04*e.pointer.y,0),o.current.scale.setScalar(a.MathUtils.lerp(x.s,g.s,m)),y.uTime.value+=s,d.current.rotation.y+=.045*s,h.current.rotation.y+=.03*s,v.current.rotation.y+=.32*s;let w=f.current>2.9?0:Math.min(1,1.6*Math.abs(f.current-1)-.5);h.current.visible=v.current.visible=w>0,h.current.material.opacity=.85*Math.max(0,w)}),(0,t.jsxs)("group",{ref:o,rotation:[.32,0,-.38],children:[(0,t.jsxs)("mesh",{ref:d,children:[(0,t.jsx)("sphereGeometry",{args:[1,96,64]}),(0,t.jsx)("shaderMaterial",{uniforms:y,vertexShader:s.planetVertex,fragmentShader:s.planetFragment})]}),(0,t.jsxs)("mesh",{scale:1.16,children:[(0,t.jsx)("sphereGeometry",{args:[1,64,48]}),(0,t.jsx)("shaderMaterial",{uniforms:y,vertexShader:s.worldVertex,fragmentShader:s.atmosphereFragment,side:a.BackSide,blending:a.AdditiveBlending,transparent:!0,depthWrite:!1})]}),(0,t.jsxs)("points",{ref:h,children:[(0,t.jsx)("bufferGeometry",{children:(0,t.jsx)("bufferAttribute",{attach:"attributes-position",args:[w,3]})}),(0,t.jsx)("pointsMaterial",{color:"#f0c9a0",size:.022,transparent:!0,opacity:.85,depthWrite:!1})]}),(0,t.jsx)("group",{ref:v,rotation:[.5,0,.35],children:(0,t.jsx)(m,{})})]})}function m(){return(0,t.jsxs)("group",{position:[1.28,0,0],rotation:[.4,.5,.2],scale:.05,children:[(0,t.jsxs)("mesh",{children:[(0,t.jsx)("boxGeometry",{args:[.8,.8,1.2]}),(0,t.jsx)("meshStandardMaterial",{color:"#e9edf2",roughness:.5})]}),[-1.5,1.5].map(e=>(0,t.jsxs)("mesh",{position:[e,0,0],children:[(0,t.jsx)("boxGeometry",{args:[1.9,.06,.95]}),(0,t.jsx)("meshStandardMaterial",{color:"#3f74c9",roughness:.35,metalness:.4})]},e))]})}function d({count:e}){let o=(0,r.useRef)(null),[i,s]=(0,r.useMemo)(()=>{let t=new Float32Array(3*e),r=new Float32Array(3*e),o=["#ffffff","#bfe3ff","#ffd9ae"].map(e=>new a.Color(e));for(let n=0;n<e;n++)t[3*n]=(Math.random()-.5)*46,t[3*n+1]=(Math.random()-.5)*42,t[3*n+2]=-4-26*Math.random(),o[Math.floor(Math.random()*o.length)].clone().multiplyScalar(.35+.65*Math.random()).toArray(r,3*n);return[t,r]},[e]);return(0,n.useFrame)((e,t)=>{if(!o.current)return;let r=Math.min(window.scrollY/window.innerHeight*.55,8),n=Math.min(t,.05);o.current.position.y=a.MathUtils.damp(o.current.position.y,r,4,n),o.current.position.x=a.MathUtils.damp(o.current.position.x,-(.3*e.pointer.x),2,n)}),(0,t.jsxs)("points",{ref:o,children:[(0,t.jsxs)("bufferGeometry",{children:[(0,t.jsx)("bufferAttribute",{attach:"attributes-position",args:[i,3]}),(0,t.jsx)("bufferAttribute",{attach:"attributes-color",args:[s,3]})]}),(0,t.jsx)("pointsMaterial",{size:.075,vertexColors:!0,transparent:!0,depthWrite:!1})]})}e.s(["default",0,function({isMobile:e}){let[n,i]=(0,r.useState)(!0);return(0,r.useEffect)(()=>{let e=0,t=()=>{let t=document.getElementById("skills")?.getBoundingClientRect(),r=t&&t.top<-(.25*window.innerHeight)&&t.bottom>.5*window.innerHeight;window.clearTimeout(e),document.hidden||document.body.matches("[data-scroll-locked], [data-menu-open]")?i(!1):r?e=window.setTimeout(()=>i(!1),1500):i(!0)};t();let r=new MutationObserver(t);return r.observe(document.body,{attributeFilter:["data-scroll-locked","data-menu-open"]}),window.addEventListener("scroll",t,{passive:!0}),window.addEventListener("resize",t),document.addEventListener("visibilitychange",t),()=>{window.clearTimeout(e),r.disconnect(),window.removeEventListener("scroll",t),window.removeEventListener("resize",t),document.removeEventListener("visibilitychange",t)}},[]),(0,t.jsxs)(o.Canvas,{frameloop:n?"always":"never",dpr:[1,e?1.25:1.5],camera:{fov:35,position:[0,0,10],near:.1,far:60},gl:{alpha:!0,antialias:!0,powerPreference:"high-performance"},eventSource:"u"<typeof document?void 0:document.body,eventPrefix:"client",style:{pointerEvents:"none"},children:[(0,t.jsx)("ambientLight",{intensity:.25}),(0,t.jsx)("directionalLight",{position:l.toArray(),intensity:3}),(0,t.jsx)(d,{count:e?500:1300}),(0,t.jsx)(u,{belt:e?500:1400})]})}])},90926,e=>{e.n(e.i(62806))}]);