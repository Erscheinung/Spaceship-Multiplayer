import * as THREE from 'three';
import { courseFrame } from '../course.js';
import { loadTexture, paintedMaterial, seeded } from './kit.js';
import { neighbourhood } from './postlands/islands.js';
import { viaduct } from './postlands/viaduct.js';
import { bank, petals } from './postlands/air.js';
import { landmark } from './postlands/landmarks.js';
import { createPostStop } from './postlands/stop.js';

const sky={
  dayZenith:0x001676,dayHorizon:0x46aaff,nightZenith:0x030725,nightHorizon:0x142952,
  sunset:0xff985b,sunsetZenith:0x5552b4,dayHemi:0xe3efff,dayGround:0xffdfda,
  nightHemi:0x93a8fa,nightGround:0xae73ba,moonSun:0x9aaeff,
  sunDay:2.52,hemiDay:1.83,sunNight:.85,hemiNight:.77,fogNear:40,fogFar:371,fogFarNight:350
};
function glaze(map,emissiveMap,gold,detail){
  const mat=paintedMaterial({map,emissiveMap,dayGlow:.044,nightGlow:2.15,alphaTest:.38});
  const base=mat.onBeforeCompile;
  mat.onBeforeCompile=shader=>{
    base(shader);
    shader.uniforms.golden=gold;
    shader.uniforms.falloff={value:detail<1?1.81:1};
    shader.fragmentShader='uniform float golden,falloff;\n'+shader.fragmentShader
      .replace('#include <alphatest_fragment>',`
        #include <alphatest_fragment>
        if(vMapUv.x<.75 && vMapUv.y<.5){
          vec3 cloud=diffuseColor.rgb;
          float l=cloud.r;
          cloud=mix(cloud,vec3(.57,.73,1.),.085);
          cloud+=vec3(.1,.077,.061)*l*l;
          vec3 sunset=mix(vec3(.19,.13,.4),vec3(1.26,.62,.32),l)+.4*pow(l,6.);
          vec3 moon=vec3(.014,.029,.094)+vec3(.095,.136,.27)*l*l+vec3(.27,.33,.44)*pow(l,11.);
          gl_FragColor=vec4(mix(mix(cloud,sunset,golden),moon,cityNight),1.);
          #include <colorspace_fragment>
          return;
        }`)
      .replace('#include <fog_fragment>',`
        #include <fog_fragment>
        float rangeSq=dot(vViewPosition,vViewPosition)*falloff;
        float altitude=cameraPosition.y-dot(vViewPosition,viewMatrix[1].xyz);
        if(rangeSq>64009. || altitude < -21.){

          float screen=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));
          float away=max(smoothstep(64009.,114244.,rangeSq), smoothstep(21.,43.,-altitude));
          // Sink into the haze first; only a pale ghost is left to dissolve.
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,vec3(dot(fogColor,vec3(.34)))*1.12+.05*(1.-cityNight),.6),smoothstep(0.,.62,away)*.55);
          #endif
          if(screen<smoothstep(.5,1.,away)) discard;
        }`)
      .replace('#include <opaque_fragment>',`
        if(vMapUv.x>.875 && vMapUv.y>.375 && vMapUv.y<.5) outgoingLight*=vColor;
        if(vMapUv.x>.75 && vMapUv.x<.875 && vMapUv.y<.125)
          outgoingLight+=vec3(.05,1.7,2.)*cityNight;
        if(vMapUv.x>.125 && vMapUv.x<.25 && vMapUv.y>.625 && vMapUv.y<.75){
          float transverse=abs((vMapUv.x-.1875)*16.88);
          float wet=pow(diffuseColor.r,3.);
          outgoingLight*=vec3(.83,.87,.96);
          outgoingLight+=cityNight*(vec3(.0,.17,.29)*exp(-transverse*15.)
             +wet*vec3(.36,.083,.095)*exp(-abs(transverse-.73)*10.));
          outgoingLight+=golden*wet*vec3(.7,.33,.05)*(.84-transverse*.4);
        }
        if((vMapUv.x<.5 && vMapUv.y>.5 && vMapUv.y<.625)||(vMapUv.x>.875 && vMapUv.y<.125)){
          outgoingLight+=cityNight*(totalEmissiveRadiance*2.12 + vec3(.062,.003,.031));
        }
        if(vMapUv.x>.5 && vMapUv.y>.5) outgoingLight+=cityNight*diffuseColor.rgb*.13;
        outgoingLight+=diffuseColor.rgb*vec3(.37,.09,.026)*golden;
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey=()=> 'postlands-glaze-1';
  return mat;
}

// One road period translates in Z. The islands are surveyed once in level
// world space, including the adjacent folds, and shared across all periods.
const period=1800, stride=courseFrame(period).z;
function settlements(detail,add){
  const random=seeded(981), sites=[], route=[];
  for(let d=-period;d<=period*2;d+=4) route.push(courseFrame(d));
  const prototypes=new Map(), shells=[];
  function plot(x,y,z,angle,side,size,id,far,linked){
    const c=Math.cos(angle)*side,s=-Math.sin(angle)*side;
    const span=id===6?68:linked?(id%2?53.92:67.92)*size:0;
    const r=id===6?14.6:18.7*size;
    for(let i=0;i<=Math.ceil(span/6);i++){
      const d=Math.min(i*6,span),X=x+c*d,Z=z+s*d;
      for(const f of route){
        if(Math.abs(f.x-X)>r+39 || Math.abs(f.z-Z)>r+39) continue;
        const margin=14.1+r+Math.abs(Math.sin(f.bank))*Math.min(30,Math.max(4,y+size*35-f.y));
        if((f.x-X)**2+(f.z-Z)**2<margin**2) return false;
      }
      for(const h of sites){
        const dz=Z-h.z;
        if(Math.abs(y-h.y)>80) continue;
        if((X-h.x)**2+(dz-stride*Math.round(dz/stride))**2<(r+h.r+2)**2) return false;
      }
    }
    for(let i=0;i<=Math.ceil(span/6);i++){
      const d=Math.min(i*6,span);
      sites.push({x:x+c*d,z:z+s*d,r,y});
    }
    const key=id+7*Number(far)+14*Number(linked);
    if(!prototypes.has(key)) prototypes.set(key,neighbourhood(id,detail,far,linked,shells));
    add(prototypes.get(key),x,y,z,angle,side,size);
    return true;
  }
  // Orchard, watch station, observatory, hanging gardens, pine and market.
  // Each encounter has one close bank. The opposite shore opens onto waterless sky.
  for(const [d,side] of [[276,-1],[1076,1],[1510,-1]]){
    const f=courseFrame(d),angle=Math.atan2(-f.forward.x,-f.forward.z);
    for(let offset=30;offset<=53;offset+=2){
      const x=f.x+side*(Math.cos(angle)*offset-Math.sin(angle)*32);
      const z=f.z-side*(Math.sin(angle)*offset+Math.cos(angle)*32);
      if(plot(x,f.y-4,z,angle-side*Math.PI/2,1,1,6,false,false)) break;
    }
  }
  const score=[
    [30,1,3,-7],[92,-1,5,-5],[184,1,3,-1],[160,-1,0,-7],[254,1,4,2],
    [367,1,1,-6],[415,-1,5,-5],[497,1,0,-5],[535,-1,4,-3],
    [625,1,2,-5],[725,-1,3,-4],[777,1,1,-4],[854,-1,0,-6],
    [921,1,4,-4],[982,-1,2,-3],[1111,-1,3,-2],[1170,-1,1,-6],
    [1228,1,0,-4],[1307,-1,4,-1],[1360,1,3,-7],[1425,1,2,-6],
    [1548,1,1,-3],[1610,-1,0,-6],[1684,-1,4,-3],[1760,1,3,-3]
  ];
  // Reserve the high saddle above the eastern switchback before placing
  // the lower orchard, so a spur cannot occupy the bridge landing.
  plot(208,93,-157,.06,1,.96,5,true,true);
  for(const [d,side,id,h] of score){
    const f=courseFrame(d), angle=Math.atan2(-f.forward.x,-f.forward.z);
    for(let a=33;a<=57;a+=2){
      if(plot(f.x+side*Math.cos(angle)*a,f.y+h,f.z-side*Math.sin(angle)*a,angle+side*(id===3?.29:.24),side,1,id,false,(id===3||id===2)&&a<43)) break;
    }
  }
  // A ridge of high towns cuts into the sky beyond the long straight.
  plot(312,44,-176,.09,1,1.12,4,true,false);
  plot(817,74,-173,-.74,1,1.39,2,false,true);
  plot(561,59,-212,2.92,1,1.35,2,true,true);
  // Higher satellites and island pairs occupy the negative space between folds.
  for(let i=0;i<210;i++){
    const x=random.range(-280,1050),z=random.range(stride,0),size=random.range(.64,1.13);
    const y=random.range(-5,59),id=i%6,angle=random.range(-2.8,2.8);
    if(i%3===0 && detail<1) continue;
    if(route.some(f=>(f.x-x)**2+(f.z-z)**2<67**2)) continue;
    plot(x,y,z,angle,1,size,id,true,i<57);
  }
}

export function createPostlands({scene,quality}){
  const detail=quality.detail, map=loadTexture('/textures/postlands.webp'), lights=loadTexture('/textures/postlands-lights.webp');
  const golden={value:0}, material=glaze(map,lights,golden,detail);
  const reach=detail<1?254:344;
  const geometries=new Set(), objects=[], batches=new Map();
  const frustum=new THREE.Frustum(), projection=new THREE.Matrix4(), test=new THREE.Sphere();
  function add(g,x,y,z,angle,side,size){
    if(!geometries.has(g)){g.computeBoundingSphere();geometries.add(g);}
    const mesh=new THREE.Mesh(g,material);
    mesh.position.set(x,y,z);mesh.rotation.y=angle;mesh.scale.set(size*side,size,size);
    mesh.receiveShadow=true;mesh.updateMatrix();
    const sphere=g.boundingSphere.clone().applyMatrix4(mesh.matrix);
    // Negative scales need Three's winding reversal. Factor mirror out of the
    // instance matrix and put it on a parent shared by the entire batch.
    const key=g.id*2+Number(side<0);
    if(!batches.has(key)) batches.set(key,{g,side,items:[]});
    if(side<0) for(const j of [0,4,8,12]) mesh.matrix.elements[j]*=-1;
    batches.get(key).items.push({matrix:mesh.matrix,sphere,z});
  }
  for(let i=0;i<period;i+=100) add(viaduct(i,detail),0,0,0,0,1,1);
  settlements(detail,add);
  for(const batch of batches.values()){
    const mesh=new THREE.InstancedMesh(batch.g,material,batch.items.length*2);
    mesh.receiveShadow=true; mesh.frustumCulled=false; mesh.scale.x=batch.side;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for(let i=0;i<batch.items.length;i++) mesh.setMatrixAt(i,batch.items[i].matrix);
    mesh.count=batch.items.length; batch.mesh=mesh; objects.push(batch); scene.add(mesh);
  }
  const horizon=bank(material,false),sea=bank(material,true),fall=petals(scene,detail);
  let stop;
  scene.add(horizon,sea);
  return {
    sky,ready:Promise.all([map.userData.ready,lights.userData.ready]),
    stop(){ return stop ??= createPostStop(material); },
    obstacle(piece){
      const group=landmark(piece,material,detail);
      group.traverse(obj=>{if(obj.geometry) geometries.add(obj.geometry);});
      return group;
    },
    update({time,night,gold,camera}){
      golden.value=gold;
      fall.update(time,night);
      const p=camera.position;
      horizon.position.copy(p);
      sea.position.set(p.x+16*Math.sin(p.x*.009),-18,p.z+16*Math.sin(p.z*.009));
      frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
      for(let i=0;i<objects.length;i++){
        const {mesh,items}=objects[i];
        let count=0;
        for(let k=0;k<items.length;k++){
          const {sphere:s,matrix,z}=items[k];
          const dx=s.center.x-p.x,dy=s.center.y-p.y;
          const cycle=Math.floor((p.z-s.center.z)/stride);
          for(let j=0;j<2;j++){
            const offset=(cycle+j)*stride, dz=s.center.z+offset-p.z;
            if(dx*dx+dy*dy+dz*dz>(reach+s.radius)**2) continue;
            test.copy(s);test.center.z+=offset;
            if(!frustum.intersectsSphere(test)) continue;
            matrix.elements[14]=z+offset;
            mesh.setMatrixAt(count++,matrix);
          }
        }
        mesh.count=count;
        if(count) mesh.instanceMatrix.needsUpdate=true;
      }
    },
    dispose(){
      stop?.dispose();
      for(const {mesh} of objects){mesh.removeFromParent();mesh.dispose();}
      horizon.removeFromParent();sea.removeFromParent();horizon.geometry.dispose();sea.geometry.dispose();
      fall.dispose();for(const g of geometries)g.dispose();
      material.gradientMap.dispose();material.dispose();map.dispose();lights.dispose();
    }
  };
}
