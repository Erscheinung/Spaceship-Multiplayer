import * as THREE from 'three';
import { KitBuilder, seeded } from '../kit.js';

// Horizontal rings project a painted cloud bank across the horizon and
// fold the bottom of the painting under the player. Alternating directions
// share exact edge texels at the joins.
export function bank(material,near){
  const k=new KitBuilder({inset:.026});
  const rings=near?[[1,178,22],[.5,172,-24],[.32,122,-40],[.16,70,-56],[0,0,-86]]:
    [[1,405,165],[.5,420,-9],[.3,347,-69],[.14,210,-132],[0,0,-182]];
  const sectors=4, steps=18;
  for(let j=0;j<sectors;j++) for(let i=0;i<steps;i++){
    const a=(j+i/steps)*2*Math.PI/sectors+(near?1.15:.57),b=a+2*Math.PI/(sectors*steps);
    const pt=(angle,r)=>[Math.sin(angle)*r[1],r[2],Math.cos(angle)*r[1]];
    const u=x=>j%2?1-x/steps:x/steps;
    for(let m=1;m<rings.length;m++){
      const low=rings[m],high=rings[m-1];
      k.quad(pt(a,low),pt(b,low),pt(b,high),pt(a,high),[0,4,6,4],[1,1,1],{rep:[u(i),low[0],u(i+1),high[0]]});
    }
  }
  const mesh=k.mesh(material,{shadow:false});
  mesh.frustumCulled=false; mesh.renderOrder=near?3:4;
  return mesh;
}

export function petals(scene,detail){
  const random=seeded(271), n=Math.round(920*detail), g=new THREE.BufferGeometry();
  const data=new Float32Array(n*3);
  for(let i=0;i<n*3;i++) data[i]=random();
  g.setAttribute('position',new THREE.BufferAttribute(data,3));
  const uniforms={clock:{value:0},night:{value:0}};
  const mat=new THREE.ShaderMaterial({uniforms,
    vertexShader:`
      uniform float clock;
      varying float phase;
      void main(){
        phase=position.y*370.+clock*2.;
        vec3 p=position*vec3(85.,38.,85.);
        p.x+=clock*1.75+.64*cos(phase*.74);
        p.z+=.75*sin(phase*.6);
        p.y-=clock*1.1+.45*sin(phase);
        p=mod(p-cameraPosition+vec3(42.5,19.,42.5),vec3(85.,38.,85.))-vec3(42.5,19.,42.5);
        vec4 view=viewMatrix*vec4(cameraPosition+p,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(112./max(1.,-view.z),.0,14.)*(1.-smoothstep(28.,42.,length(p)));
      }`,
    fragmentShader:`
      uniform float night;
      varying float phase;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        vec2 axis=vec2(cos(phase),sin(phase));
        vec2 q=vec2(dot(uv,axis),dot(uv,vec2(-axis.y,axis.x)));
        if(length(q*vec2(1.,1.4+abs(sin(phase))))>.49) discard;
        gl_FragColor=vec4(vec3(1.,.34+q.y,.56)*(1.-night*.46),1.);
        #include <colorspace_fragment>
      }`});
  const mesh=new THREE.Points(g,mat); mesh.frustumCulled=false; scene.add(mesh);
  return {update(t,night){uniforms.clock.value=t;uniforms.night.value=night;},dispose(){mesh.removeFromParent();g.dispose();mat.dispose();}};
}
