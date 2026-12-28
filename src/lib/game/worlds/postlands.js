import * as THREE from 'three';
import { courseFrame } from '../course.js';
import { loadTexture, paintedMaterial, seeded } from './kit.js';
import { neighbourhood } from './postlands/islands.js';
import { viaduct } from './postlands/viaduct.js';
import { bank, petals } from './postlands/air.js';
import { landmark } from './postlands/landmarks.js';

const sky={
  dayZenith:0x003dae,dayHorizon:0x80c9ff,nightZenith:0x030725,nightHorizon:0x142952,
  sunset:0xff985b,sunsetZenith:0x5552b4,dayHemi:0xe3efff,dayGround:0xffdfda,
  nightHemi:0x93a8fa,nightGround:0xae73ba,moonSun:0x9aaeff,
  sunDay:2.52,hemiDay:1.83,sunNight:.85,hemiNight:.77,fogNear:34,fogFar:424,fogFarNight:400
};
function glaze(map,emissiveMap,gold){
  const mat=paintedMaterial({map,emissiveMap,dayGlow:.044,nightGlow:2.15,alphaTest:.38});
  const base=mat.onBeforeCompile;
  mat.onBeforeCompile=shader=>{
    base(shader);
    shader.uniforms.golden=gold;
    shader.fragmentShader='uniform float golden;\n'+shader.fragmentShader
      .replace('#include <alphatest_fragment>',`
        #include <alphatest_fragment>
        if(vMapUv.x<.75 && vMapUv.y<.5){
          vec3 cloud=diffuseColor.rgb;
          float l=cloud.r;
          cloud=mix(cloud,vec3(.56,.71,.96),.13);
          vec3 sunset=mix(vec3(.19,.13,.4),vec3(1.26,.62,.32),l)+.4*pow(l,6.);
          vec3 moon=vec3(.014,.029,.094)+vec3(.095,.136,.27)*l*l+vec3(.27,.33,.44)*pow(l,11.);
          gl_FragColor=vec4(mix(mix(cloud,sunset,golden),moon,cityNight),1.);
          #include <colorspace_fragment>
          return;
        }`)
      .replace('#include <fog_fragment>',`
        #include <fog_fragment>
        float rangeSq=dot(vViewPosition,vViewPosition);
        float altitude=cameraPosition.y-dot(vViewPosition,viewMatrix[1].xyz);
        if(rangeSq>64009. || altitude < -21.){

          float screen=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));
          if(screen<max(smoothstep(64009.,114244.,rangeSq), smoothstep(21.,43.,-altitude))) discard;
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
        if(vMapUv.x<.5 && vMapUv.y>.5 && vMapUv.y<.625){
          outgoingLight+=cityNight*(totalEmissiveRadiance*1.6 + vec3(.046,.002,.023));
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
  const prototypes=new Map();
  function plot(x,y,z,angle,side,size,id,far,linked){
    const c=Math.cos(angle)*side,s=-Math.sin(angle)*side;
    const span=linked?(id%2?43.7:57.7)*size:0;
    const r=10.4*size;
    for(let i=0;i<=Math.ceil(span/6);i++){
      const d=Math.min(i*6,span),X=x+c*d,Z=z+s*d;
      for(const f of route){
        if(Math.abs(f.x-X)>r+39 || Math.abs(f.z-Z)>r+39) continue;
        const margin=14.1+r+Math.abs(Math.sin(f.bank))*Math.min(30,Math.max(4,y+size*23-f.y));
        if((f.x-X)**2+(f.z-Z)**2<margin**2) return false;
      }
      for(const h of sites){
        const dz=Z-h.z;
        if((X-h.x)**2+(dz-stride*Math.round(dz/stride))**2<(r+h.r+2)**2) return false;
      }
    }
    for(let i=0;i<=Math.ceil(span/6);i++){
      const d=Math.min(i*6,span);
      sites.push({x:x+c*d,z:z+s*d,r});
    }
    const key=id+6*Number(far)+12*Number(linked);
    if(!prototypes.has(key)) prototypes.set(key,neighbourhood(id,detail,far,linked));
    add(prototypes.get(key),x,y,z,angle,side,size);
    return true;
  }
  // Orchard, watch station, observatory, hanging gardens, pine and market.
  // Each encounter has one close bank. The opposite shore opens onto waterless sky.
  const score=[
    [24,1,3,-7],[72,-1,5,-5],[149,-1,0,-3],[183,1,3,-1],[251,-1,2,-4],
    [300,-1,4,2],[356,1,1,-6],[409,-1,5,-5],[481,1,0,-5],[535,-1,4,-3],
    [609,1,2,-5],[655,1,5,-3],[717,-1,3,-4],[789,1,1,-4],[854,-1,0,-6],
    [921,1,4,-4],[982,-1,2,-3],[1030,1,5,-6],[1111,-1,3,-2],[1170,-1,1,-6],
    [1228,1,0,-4],[1307,-1,4,-1],[1360,1,3,-7],[1425,1,2,-6],[1481,-1,5,0],
    [1548,1,1,-3],[1610,-1,0,-6],[1684,-1,4,-3],[1760,1,3,-3]
  ];
  // Reserve the high saddle above the eastern switchback before placing
  // the lower orchard, so a spur cannot occupy the bridge landing.
  plot(213,85,-158,.06,1,1.16,5,false,true);
  for(const [d,side,id,h] of score){
    const f=courseFrame(d), angle=Math.atan2(-f.forward.x,-f.forward.z);
    for(let a=25;a<=46;a+=3){
      if(plot(f.x+side*Math.cos(angle)*a,f.y+h,f.z-side*Math.sin(angle)*a,angle+side*.34,side,1,id,false,(id===3||id===2)&&a<33)) break;
    }
  }
  // A ridge of high towns cuts into the sky beyond the long straight.
  plot(312,44,-176,.09,1,1.12,4,true,false);
  plot(817,74,-173,-.74,1,1.39,2,false,true);
  plot(561,59,-212,2.92,1,1.35,2,true,true);
  // Higher satellites and island pairs occupy the negative space between folds.
  for(let i=0;i<210;i++){
    const x=random.range(-280,1050),z=random.range(stride,0),size=random.range(.72,1.49);
    const y=random.range(-5,59),id=i%6,angle=random.range(-2.8,2.8);
    if(i%3===0 && detail<1) continue;
    if(route.some(f=>(f.x-x)**2+(f.z-z)**2<54**2)) continue;
    plot(x,y,z,angle,1,size,id,true,i<80);
  }
}

export function createPostlands({scene,quality}){
  const detail=quality.detail, map=loadTexture('/textures/postlands.webp'), lights=loadTexture('/textures/postlands-lights.webp');
  const golden={value:0}, material=glaze(map,lights,golden);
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
  scene.add(horizon,sea);
  return {
    sky,ready:Promise.all([map.userData.ready,lights.userData.ready]),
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
            if(dx*dx+dy*dy+dz*dz>(344+s.radius)**2) continue;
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
      for(const {mesh} of objects){mesh.removeFromParent();mesh.dispose();}
      horizon.removeFromParent();sea.removeFromParent();horizon.geometry.dispose();sea.geometry.dispose();
      fall.dispose();for(const g of geometries)g.dispose();
      material.gradientMap.dispose();material.dispose();map.dispose();lights.dispose();
    }
  };
}
