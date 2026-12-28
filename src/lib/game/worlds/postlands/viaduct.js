import { courseFrame } from '../../course.js';
import { Masonry } from './masonry.js';

const stone=[3,1], cream=[2,1], brass=[6,6], rail=[6,5], inlay=[6,7], deck=[1,2];
const shadow=[.52,.52,.65], marble=[.86,.93,1];
function point(f,x,y){
  return [f.x+x*f.right.x+y*f.up.x,f.y+x*f.right.y+y*f.up.y,f.z+x*f.right.z+y*f.up.z];
}

// A finite course period is baked once. Shared endpoints keep arch and coping
// registered through grade and bank changes, even on the inside of a hairpin.
export function viaduct(start,detail){
  const k=new Masonry();
  const divisions=detail<1?8:12;
  for(let i=0;i<5*divisions;i++){
    const j=i%divisions,u=j/divisions,v=(j+1)/divisions;
    const a=courseFrame(start+20*i/divisions), b=courseFrame(start+20*(i+1)/divisions);
    function strip(x,y,X,Y,t,c,rep){
      k.quad(point(a,x,y),point(a,X,Y),point(b,X,Y),point(b,x,y),t,c,rep?{rep}:undefined);
    }
    const begin=(i%(divisions/2))*2/divisions,end=begin+2/divisions;

    strip(-4.6,-4,4.6,-4,deck,marble,[0,begin,1,end]);
    strip(-.075,-3.974,.075,-3.974,inlay);
    const vault=t=>-5.6-10.8*(1-Math.sqrt(Math.max(0,1-(t*2-1)**2)));
    const h=vault(u),H=vault(v);
    for(const s of [-1,1]){
      const x=s*4.6, z=s*3.95;
      strip(s*3.53,-3.975,s*3.84,-3.975,brass);
      if(j===0 || j===divisions/2){
        const rivet=(x,z)=>{const p=point(a,s*x,-3.947);return [p[0]+a.forward.x*z,p[1]+a.forward.y*z,p[2]+a.forward.z*z];};
        k.quad(rivet(3.43,0),rivet(3.69,-.31),rivet(3.95,0),rivet(3.69,.31),brass);
      }
      strip(x,-4.8,x,-3.73,stone);
      strip(x,-3.73,s*4.34,-3.73,cream);
      strip(s*4.34,-3.73,s*4.34,-4,stone);
      strip(s*4.48,-3.73,s*4.48,-2.92,rail);
      strip(s*4.48,-2.92,s*4.48,-2.84,brass);
      strip(s*4.41,-2.84,s*4.55,-2.84,brass);
      strip(x,-4.8,z,-4.8,stone,shadow);
      k.quad(point(a,z,h),point(b,z,H),point(b,z,-4.8),point(a,z,-4.8),stone);
      k.quad(point(a,z*1.004,h),point(b,z*1.004,H),point(b,z*1.004,H+.51),point(a,z*1.004,h+.51),cream);
    }
    k.quad(point(a,-3.95,h),point(b,-3.95,H),point(b,3.95,H),point(a,3.95,h),stone,shadow);
    if(j===0){
      for(const side of [-1,1]){
        const x=4.48*side;
        // Small illuminated rail finials mark the beat of each arch.
        const v=(dx,y,dz)=>{
          const p=point(a,x+dx,y);
          return [p[0]+a.forward.x*dz,p[1]+a.forward.y*dz,p[2]+a.forward.z*dz];
        };
        for(const [y,Y,r,t,c] of [[-3.83,-2.69,.105,[7,6],marble],[-2.69,-2.33,.13,[7,4],[1,.48,.12]],[-2.33,-2.26,.16,brass,marble]]){
          for(const s of [-1,1]){
            k.quad(v(-r,y,r*s),v(r,y,r*s),v(r,Y,r*s),v(-r,Y,r*s),t,c);
            k.quad(v(r*s,y,r),v(r*s,y,-r),v(r*s,Y,-r),v(r*s,Y,r),t,c);
          }
        }
      }
      const corner=(s,t,y,width,depth)=>{
        const p=point(a,s*width,Math.max(y,-13));
        return [p[0]+a.forward.x*t*depth,p[1]+a.forward.y*t*depth+Math.min(0,y+13),p[2]+a.forward.z*t*depth];
      };
      for(const [r,d,y,R,D,Y] of [[3.91,1.26,-10.1,3.91,1.26,-16],[4.13,1.56,-16,4.13,1.56,-16.8],[4.13,1.56,-16.8,3.1,1.22,-18],[3.1,1.22,-18,2.64,1.14,-26],[2.64,1.14,-26,2.29,1.07,-34],[2.29,1.07,-34,1.18,.72,-69]]){
        for(const s of [-1,1]){
          k.quad(corner(s,-1,Y,R,D),corner(s,1,Y,R,D),corner(s,1,y,r,d),corner(s,-1,y,r,d),stone);
          k.quad(corner(1,s,Y,R,D),corner(-1,s,Y,R,D),corner(-1,s,y,r,d),corner(1,s,y,r,d),stone);
        }
      }
    }
  }
  return k.geometry();
}
