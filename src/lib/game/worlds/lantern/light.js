import { paintedMaterial, loadTexture } from '../kit.js';
import { surfaceLight } from '../../surfaces.js';

export const sky={
  dayZenith:0x227cdc,dayHorizon:0xcebfd7,nightZenith:0x031339,nightHorizon:0x264573,
  sunset:0xffc890,sunsetZenith:0x9884c0,dayHemi:0xc0dcff,dayGround:0xf1c6bd,
  nightHemi:0x90beff,nightGround:0x9c8aba,moonSun:0x9dbefc,
  noonSun:0xffe2ba,sunDay:3.18,sunNight:.7,hemiDay:1.89,hemiNight:.97,fogNear:58,fogFar:284,fogFarNight:232
};

export function enamel(pilot) {
  const map=loadTexture('/textures/lantern.webp',{anisotropy:4});
  const material=paintedMaterial({map,alphaTest:.37});
  material.defaultAttributeValues={bounce:[0,0]};
  material.customProgramCacheKey=()=> 'lantern-street';
  material.onBeforeCompile=shader=>{
    shader.uniforms.cityNight=surfaceLight.night;
    shader.uniforms.keel={value:pilot};
    // Dither only chase obstructions close to the pilot. Static district
    // vertices are already in world space, landmark clones have a local origin.
    shader.vertexShader='attribute vec2 bounce; varying vec2 pool; varying float clearance;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      pool=bounce;
      clearance=length(modelMatrix[3].xyz)<.1 || color.r>4. ? 1. :
        smoothstep(10.45,14.6,-modelViewMatrix[3].z);
    `);
    shader.fragmentShader='uniform vec3 keel; varying vec2 pool; varying float clearance; uniform float cityNight;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      if(clearance<1. && clearance<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))) discard;
      vec3 paint=diffuseColor.rgb;
      vec2 cell=vec2(vMapUv.x,1.-vMapUv.y)*6.;
      vec2 st=fract(cell);
      float tile=floor(cell.y)*6.+floor(cell.x);
      #include <color_fragment>
    `).replace('#include <opaque_fragment>',`
      float dusk=cityNight;
      vec3 bulb=vec3(1.,.405,.092);
      // Blue-grey glazing in the paintings doubles as an occupancy mask.
      if(tile<9.) {
        float pane=smoothstep(.004,.082,paint.b-paint.r)*smoothstep(.023,.13,paint.b);
        vec3 light=bulb*(.69+paint.b*2.07+.43*st.y);
        outgoingLight+=dusk*(pane*light+.10*paint*bulb);
        if(tile==3.)outgoingLight+=dusk*paint*vec3(1.48,.88,.48);
      }
      if(tile==20.) {
        // The gilt enamel dial keeps its own ivory ground on coloured housings.
        outgoingLight=paint*mix(vec3(.99,.99,.97),vec3(1.68,1.15,.61),dusk);
      } else if(tile==19. && vColor.b>2.) {
        outgoingLight=mix(vec3(.08,.21,.22)*paint.r,vec3(.03,.95,1.38)*paint.g,dusk+.18);
      } else if(tile==18.||tile==19.||tile==28.) {
        outgoingLight+=diffuseColor.rgb*mix(.24,2.58,dusk);
      }
      if(tile==24.||tile==25.||tile==26.||tile==15.||tile==16.||tile==30.)
         outgoingLight+=dusk*diffuseColor.rgb*vec3(.76,.41,.17);
      if(tile==16. && vColor.r>3.) {
        vec2 q=st-.5;
        float heart=max(0.,1.-dot(q,q)*3.06);
        vec3 glass=mix(vec3(.95,.59,.28),vec3(1.,.033,.009),dusk);
        outgoingLight=paint.r*(glass*(.45+1.56*heart)+vec3(1.,.55,.15)*heart*heart*heart*.9);
      }
      if(tile==35.||tile==9.) {
        float u=(st.x-.5)*2.;
        outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.33,.46,.21))),.35)*.86;
        float wav=paint.g-.54;
        float ripple=wav*.12+.014*sin(163.*st.y+paint.r*7.);
        float x=u+ripple;
        float band=exp(-abs(abs(x)-.55)*23.)+.65*exp(-abs(abs(x)-.86)*31.);
        float flame=exp(-abs(abs(x)-.73)*29.)*max(.1,cos(6.28*st.y));
        float gleam=.51+.48*sin(6.28*(st.y+u*.6));
        if(tile==9.){band*=.21; flame*=.23;}
        float center=exp(-abs(abs(x)-.10)*43.);
        float broken=smoothstep(.51,.86,paint.r)*(.57+.43*sin(62.*st.y+wav*11.));
        vec3 pools=mix(bulb,vec3(.09,.7,.94),smoothstep(.25,.7,-x));
        vec3 wet=outgoingLight*vec3(.22,.44,.66)+
          (.065+max(wav,0.)*.14)*vec3(.17,.33,.62)+
          (pools*band*(.31+gleam)+bulb*center*.85+vec3(1.,.056,.026)*flame)*broken*2.55;
        if(tile==35.) outgoingLight*=1.-.17*smoothstep(.58,1.,abs(u));
        outgoingLight=mix(outgoingLight,wet,dusk);
        if(tile==9.) outgoingLight*=.72;
        // Low, soft contact colour anchors the courier even in moonlight.
        vec3 delta=keel+vViewPosition;
        float lift=dot(delta,normal);
        vec3 foot=delta-normal*lift;
        foot.x*=.69;
        float shade=(1.-smoothstep(.5,2.16,length(foot)))*(1.-smoothstep(6.,19.,abs(lift)));
        outgoingLight*=1.-shade*.48;
      }
      outgoingLight+=dusk*paint*(pool.x*vec3(1.03,.38,.105)+pool.y*vec3(.013,.61,.75));
      #include <opaque_fragment>
    `).replace('#include <fog_fragment>',`
      if(vColor.r>4.) {
        if(tile==34.) {
          if(cityNight<.05) discard;
          vec3 d=inverseTransformDirection(-vViewPosition,viewMatrix);
          float h=pow(max(.0,d.y),.55);
          vec3 tint=mix(vec3(.022,.068,.17),vec3(.001,.006,.042),h);
          vec3 field=floor(d*366.);
          float spark=smoothstep(.992,1.,fract(sin(dot(field,vec3(34.,13.67,97.2)))*6417.22));
          tint+=spark*vec3(.51,.66,.79)*smoothstep(.12,.46,d.y);
          tint=mix(mix(vec3(.92,.76,.63),vec3(.37,.61,.95),h),tint,cityNight);
          gl_FragColor.rgb=tint+sqrt(paint)*vec3(.043,.13,.32)*cityNight*exp(-63.*(st.y-.5)*(st.y-.5));
        } else if(tile==23.)gl_FragColor.rgb=mix(paint*.62+.38,paint*vec3(.057,.16,.34),cityNight);
        else gl_FragColor.rgb=mix(paint*.41+vec3(.39,.49,.6),paint*vec3(.32,.47,.71)+smoothstep(.12,.4,paint.r-paint.b)*vec3(.94,.52,.16),cityNight);
        gl_FragColor=linearToOutputTexel(gl_FragColor);
      } else {
        #include <fog_fragment>
      }
    `);
  };
  return material;
}
