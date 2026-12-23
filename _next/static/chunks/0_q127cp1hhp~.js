(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,87791,e=>{"use strict";let t=`
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,a=`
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
`,r=`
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
`;e.s(["atmosphereFragment",0,r,"planetFragment",0,o,"planetVertex",0,a,"worldVertex",0,t])},4483,e=>{"use strict";var t=e.i(42828),a=e.i(368),o=e.i(52971),r=e.i(70887),n=e.i(87791),i=e.i(33961),l=e.i(75157);let s=1e3/31;e.s(["default",0,function({onReady:e,onSlow:c}){let v=(0,a.useRef)(null),[d,m]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{let t,a=v.current;if(!a)return;try{t=new o.WebGLRenderer({alpha:!0,antialias:!0})}catch{c();return}t.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),a.appendChild(t.domElement);let i=new r.Scene,l=new r.PerspectiveCamera(30,1,.1,20);l.position.z=1.8/Math.tan(r.MathUtils.degToRad(15));let d={uSun:{value:new r.Vector3(.75,.55,.55).normalize()},uTime:{value:0},uSurface:{value:null},uMasks:{value:null}},u=new r.Group;u.rotation.set(.32,0,-.38),i.add(u);let p=new r.Mesh(new r.SphereGeometry(1,48,32),new r.ShaderMaterial({uniforms:d,vertexShader:n.planetVertex,fragmentShader:n.planetFragment})),h=new r.Mesh(new r.SphereGeometry(1.16,32,24),new r.ShaderMaterial({uniforms:d,vertexShader:n.worldVertex,fragmentShader:n.atmosphereFragment,side:r.BackSide,blending:r.AdditiveBlending,transparent:!0,depthWrite:!1})),f=new Float32Array(1260);for(let e=0;e<f.length;e+=3){let t=Math.random()*Math.PI*2,a=1.3+.32*Math.pow(Math.random(),1.6);f.set([Math.cos(t)*a,(Math.random()-.5)*.035,Math.sin(t)*a],e)}let w=new r.Points(new r.BufferGeometry().setAttribute("position",new r.BufferAttribute(f,3)),new r.PointsMaterial({color:"#f0c9a0",size:.026,transparent:!0,opacity:.85,depthWrite:!1}));u.add(p,h,w);let g=0,y=0,M=!0,x=!1,b=!1,S=0,W=0,P=0,z=0,A=e=>{g=requestAnimationFrame(A);let a=e-y;if(a<s)return;y=e;let o=Math.min(a,100)/1e3;if(d.uTime.value+=o,p.rotation.y+=.09*o+S,w.rotation.y+=.05*o+.4*S,S*=.92,t.render(i,l),!P||a>400)P=e+1e3,W=0;else if(e>P){W++;let t=e-P;if(t>2e3){if(2===(z=t/W>55?z+1:0))return F();W=0,P=e}}},E=()=>{cancelAnimationFrame(g),W=P=0,y=performance.now(),!x||b||!M||document.hidden||document.body.matches("[data-scroll-locked], [data-menu-open]")||(g=requestAnimationFrame(A))},F=()=>{b=!0,cancelAnimationFrame(g),c()},k=()=>t.setSize(a.clientWidth,a.clientHeight);k();let L=new r.TextureLoader;Promise.all(["surface","masks"].map(e=>L.loadAsync(`/assets/space/${e}.webp`))).then(async([a,o])=>{if(!b){for(let e of[a,o])e.wrapS=r.RepeatWrapping;d.uSurface.value=a,d.uMasks.value=o,await t.compileAsync(i,l),b||(t.render(i,l),x=!0,m(!0),e(),E())}}).catch(F);let T=new IntersectionObserver(([e])=>{M=e.isIntersecting,E()});T.observe(a);let U=new MutationObserver(E);U.observe(document.body,{attributeFilter:["data-scroll-locked","data-menu-open"]});let R=new ResizeObserver(k);R.observe(a),t.domElement.addEventListener("webglcontextlost",F),document.addEventListener("visibilitychange",E);let N=null,C=e=>{let t=e.touches[0],o=a.getBoundingClientRect();N=M&&t.clientX>o.left&&t.clientY>o.top&&t.clientY<o.bottom&&!e.target.closest?.("a, button")?t.clientX:null},B=e=>{if(null===N)return;let t=e.touches[0].clientX;S=r.MathUtils.clamp(S+(t-N)*.0016,-.25,.25),N=t};return window.addEventListener("touchstart",C,{passive:!0}),window.addEventListener("touchmove",B,{passive:!0}),()=>{for(let e of(b=!0,cancelAnimationFrame(g),T.disconnect(),U.disconnect(),R.disconnect(),document.removeEventListener("visibilitychange",E),window.removeEventListener("touchstart",C),window.removeEventListener("touchmove",B),t.domElement.removeEventListener("webglcontextlost",F),[p,h,w]))e.geometry.dispose(),e.material.dispose();d.uSurface.value?.dispose(),d.uMasks.value?.dispose(),t.dispose(),t.forceContextLoss(),t.domElement.remove()}},[e,c]),(0,t.jsx)("div",{ref:v,"data-phone-planet":d?"on":"loading",className:(0,l.cn)(i.default.phonePlanet,d&&i.default.phonePlanetOn)})}])},57907,e=>{e.n(e.i(4483))}]);