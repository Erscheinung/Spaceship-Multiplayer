import { Vector3 } from 'three';
import { Block, districts, pose } from './lantern/blocks.js';
import { block, tram } from './lantern/market.js';
import { sky, enamel } from './lantern/light.js';
import { landmark } from './lantern/landmarks.js';
import { seeded } from './kit.js';
import { createStop } from './lantern/stop.js';


function streetcars(scene,material) {
  const body=new Block();
  tram(body,0,0,0);
  const lead=body.mesh(material);
  const cars=[lead,lead.clone()];
  for(const car of cars)scene.add(car);
  return {
    update(distance,time) {
      for(let i=0;i<2;i++) {
        const s=Math.floor(distance/360);
        const start=s*360;
        const left=i%2===0;
        let stop=start+(left?135:229);
        if(stop-distance>300)stop-=360;
        if(stop-distance< -60)stop+=360;
        const p=stop+(left?22:10)*Math.sin((time||0)*.245+(left?2.22:0));
        const car=cars[i];
        car.visible=p-distance> -24 && p-distance<248;
        if(car.visible)pose(car,p,left?-21.49:21.49,7.02);
      }
    },
    dispose(){for(const car of cars)car.removeFromParent();lead.geometry.dispose();}
  };
}

function heavens(material) {
  const b=new Block(), rng=seeded(125), remote=[6,1,1];
  for(let i=0;i<20;i++) {
    const a=i*Math.PI/10,r=rng.range(330,430);
    b.panel(Math.sin(a)*r,rng.range(7,72),-Math.cos(a)*r,rng.range(109,206),rng.range(70,126),23,remote,a);
  }
  // A sloping band of fine star dust passing above the roofscape.
  for(let j=0;j<8;j++) {
    const a=j*Math.PI/4,c=(j+1)*Math.PI/4;
    const ray=(angle,y)=>[Math.sin(angle)*448,y+105*Math.cos(angle-.15)-55,-Math.cos(angle)*448];
    const low=angle=>[Math.sin(angle)*360,-362,-Math.cos(angle)*360];
    b.face(low(a),low(c),ray(c,-102),ray(a,-102),34,remote,j%2,0,1-j%2,.002);
    b.face(ray(a,-102),ray(c,-102),ray(c,406),ray(a,406),34,remote,j%2,0,1-j%2,1);
    b.face(ray(a,406),ray(c,406),[0,590,0],[0,590,0],34,remote,j%2,.998,1-j%2,1);
  }
  const orbit=(a,k,h)=>[Math.sin(a)*k,137+110*Math.sin(a-1.23)+h,-Math.cos(a)*k];
  for(let i=0;i<96;i++) {
    const a=Math.PI*i/48,c=Math.PI*(i+1)/48;
    b.face(orbit(a,296,0),orbit(c,296,0),orbit(c,296,8),orbit(a,296,8),33,remote);
    b.face(orbit(a,317,0),orbit(c,317,0),orbit(c,296,0),orbit(a,296,0),33,remote);
    const p=orbit(a,296,8);
    if(i%3===0)b.beam(orbit(a,296,0),orbit(a,317,0),.85,33,remote);
    b.ring(p[0],p[1],p[2],i%4===0?1.87:.76,i%4===0?7.8:3.7,.15,4,33,remote);
  }
  const mesh=b.mesh(material,{shadow:false});mesh.frustumCulled=false;
  return mesh;
}

export function createLantern({scene, quality}) {
  const pilot=new Vector3();
  const material=enamel(pilot), detail=quality.detail>.75;
  const landmarks=[];
  let stop=null;
  const city=districts(scene,material,(b,i)=>{
    block(b,i,detail);
    if(i===2||i===12||i===7)tram(b,i<8?-21.37:21.37,7.05,i===7?-4:3);
  });
  const trains=streetcars(scene,material);
  const backdrop=heavens(material);
  scene.add(backdrop);
  return {
    sky,ready:material.map.userData.ready,
    obstacle(piece){
      const object=landmark(piece,material,quality.detail);
      object.visible=true;
      object.traverse(child=>{if(child.isMesh)landmarks.push(child.geometry);});
      return object;
    },
    stop(){ stop=createStop({material,detail:quality.detail}); return stop; },
    update({distance,camera,time,point}) {
      if(point)pilot.copy(point).applyMatrix4(camera.matrixWorldInverse);
      city.update(distance);
      trains.update(distance,time);
      backdrop.position.copy(camera.position);
    },
    dispose(){
      stop?.dispose();
      for(const geometry of landmarks)geometry.dispose();
      city.dispose();trains.dispose();backdrop.removeFromParent();backdrop.geometry.dispose();
      material.map.dispose();material.gradientMap.dispose();material.dispose();
    }
  };
}
