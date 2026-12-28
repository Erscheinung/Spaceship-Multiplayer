import{c as mf,N as bn,S as Qn,C as Ve,F as Mr,M as Bt,V as he,R as gf,a as kt,w as Ha,W as kr,b as an,d as mt,L as qi,H as Pn,U as Jn,D as Ct,B as en,e as yi,f as aa,p as vf,E as _f,g as it,P as Qi,A as xf,h as da,i as on,j as $o,k as Sr,l as ao,m as ro,n as Gl,o as Mf,q as _i,r as Zo,s as Sf,t as Ef,u as Oi,O as bf,v as Tf,x as Af,y as wf,z as Rf,G as yf,I as Cf,J as Pf,K as Df,Q as Lf,T as Uf,X as If,Y as Nf,Z as Ff,_ as Of,$ as Bf,a0 as Gf,a1 as Hf,a2 as ha,a3 as Si,a4 as Eo,a5 as zf,a6 as Ai,a7 as Vf,a8 as kf,a9 as Wf,aa as Xf,ab as Hl,ac as qf,ad as Yf,ae as Kf,af as $f,ag as je,ah as zl,ai as Vl,aj as Zf,ak as vt,al as $t,am as Ot,an as pt,ao as kl,ap as Dn,aq as _n,ar as jo,as as Wl,at as Xl,au as ql,av as ra,aw as jf,ax as Qf,ay as Jf,az as eu,aA as Yl,aB as Yn,aC as tu,aD as nu,aE as Kl,aF as $l,aG as iu,aH as Zl,aI as jl,aJ as pa,aK as ma,aL as ga,aM as va,aN as rt,aO as Wr,aP as Xr,aQ as qr,aR as Yr,aS as Kr,aT as $r,aU as Zr,aV as jr,aW as Qr,aX as Jr,aY as es,aZ as ts,a_ as ns,a$ as is,b0 as os,b1 as as,b2 as rs,b3 as ss,b4 as ls,b5 as cs,b6 as fs,b7 as us,b8 as ds,b9 as hs,ba as ps,bb as ms,bc as gs,bd as vs,be as za,bf as Va,bg as ka,bh as Wa,bi as Xa,bj as qa,bk as Ya,bl as ou,bm as _s,bn as au,bo as zo,bp as ru,bq as xs,br as Ms,bs as ei,bt as Ka,bu as $a,bv as su,bw as Ql,bx as so,by as sa,bz as lu,bA as cu,bB as Jl,bC as ec,bD as Ss,bE as Er,bF as Es,bG as tc,bH as lo,bI as Ci,bJ as nc,bK as Ui,bL as fu,bM as uu,bN as du,bO as bs,bP as Ht,bQ as hu,bR as ic,bS as oc,bT as ac,bU as rc,bV as sc,bW as lc,bX as cc,bY as fc,bZ as pu,b_ as mu,b$ as gu,c0 as vu,c1 as _u,c2 as xu,c3 as Mu,c4 as Su,c5 as Eu,c6 as Nt,c7 as bu,c8 as Tu,c9 as xt,ca as Au,cb as uc,cc as Za,cd as dc,ce as hc,cf as wu,cg as pc,ch as Ru,ci as yu,cj as Cu,ck as br,cl as Pu,cm as mc,cn as Lt,co as Du,cp as Tr,cq as gc,cr as vc,cs as co,ct as Lu,cu as Uu,cv as Iu,cw as Nu,cx as Fu,cy as _t,cz as un,cA as Ou,cB as Un,cC as wn,cD as Bu,cE as Gu,cF as _c,cG as xc,cH as Ji,cI as Mc,cJ as xi,cK as Hu,cL as zu,cM as Vu,cN as ja,cO as ku,cP as Ts,cQ as Wu,cR as Xu,cS as qu,cT as _a}from"./CuLgDs4D.js";function Sc(){let e=null,t=!1,n=null,i=null;function a(o,s){n(o,s),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){e=o}}}function Yu(e){const t=new WeakMap;function n(r,c){const l=r.array,u=r.usage,f=l.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,l,u),r.onUploadCallback();let h;if(l instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=e.HALF_FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=e.SHORT;else if(l instanceof Uint32Array)h=e.UNSIGNED_INT;else if(l instanceof Int32Array)h=e.INT;else if(l instanceof Int8Array)h=e.BYTE;else if(l instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:f}}function i(r,c,l){const u=c.array,f=c.updateRanges;if(e.bindBuffer(l,r),f.length===0)e.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const v=f[h];e.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(e.deleteBuffer(c.buffer),t.delete(r))}function s(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=t.get(r);(!u||u.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,n(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,r,c),l.version=r.version}}return{get:a,remove:o,update:s}}var Ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$u=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ed=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ld=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,vd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_d=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Td="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Id=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Hd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,th=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ih=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ah=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ch=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dh=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ph=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gh=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_h=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eh=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Th=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ah=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ch=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ph=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Uh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ih=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Nh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fh=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Oh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hh=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zh=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vh=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kh=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ep=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,np=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,up=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,pp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_p=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ep=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ap=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:Ku,alphahash_pars_fragment:$u,alphamap_fragment:Zu,alphamap_pars_fragment:ju,alphatest_fragment:Qu,alphatest_pars_fragment:Ju,aomap_fragment:ed,aomap_pars_fragment:td,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:od,beginnormal_vertex:ad,bsdfs:rd,iridescence_fragment:sd,bumpmap_pars_fragment:ld,clipping_planes_fragment:cd,clipping_planes_pars_fragment:fd,clipping_planes_pars_vertex:ud,clipping_planes_vertex:dd,color_fragment:hd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:vd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:xd,displacementmap_pars_vertex:Md,displacementmap_vertex:Sd,emissivemap_fragment:Ed,emissivemap_pars_fragment:bd,colorspace_fragment:Td,colorspace_pars_fragment:Ad,envmap_fragment:wd,envmap_common_pars_fragment:Rd,envmap_pars_fragment:yd,envmap_pars_vertex:Cd,envmap_physical_pars_fragment:Hd,envmap_vertex:Pd,fog_vertex:Dd,fog_pars_vertex:Ld,fog_fragment:Ud,fog_pars_fragment:Id,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:Fd,lights_lambert_fragment:Od,lights_lambert_pars_fragment:Bd,lights_pars_begin:Gd,lights_toon_fragment:zd,lights_toon_pars_fragment:Vd,lights_phong_fragment:kd,lights_phong_pars_fragment:Wd,lights_physical_fragment:Xd,lights_physical_pars_fragment:qd,lights_fragment_begin:Yd,lights_fragment_maps:Kd,lights_fragment_end:$d,logdepthbuf_fragment:Zd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:Jd,map_fragment:eh,map_pars_fragment:th,map_particle_fragment:nh,map_particle_pars_fragment:ih,metalnessmap_fragment:oh,metalnessmap_pars_fragment:ah,morphinstance_vertex:rh,morphcolor_vertex:sh,morphnormal_vertex:lh,morphtarget_pars_vertex:ch,morphtarget_vertex:fh,normal_fragment_begin:uh,normal_fragment_maps:dh,normal_pars_fragment:hh,normal_pars_vertex:ph,normal_vertex:mh,normalmap_pars_fragment:gh,clearcoat_normal_fragment_begin:vh,clearcoat_normal_fragment_maps:_h,clearcoat_pars_fragment:xh,iridescence_pars_fragment:Mh,opaque_fragment:Sh,packing:Eh,premultiplied_alpha_fragment:bh,project_vertex:Th,dithering_fragment:Ah,dithering_pars_fragment:wh,roughnessmap_fragment:Rh,roughnessmap_pars_fragment:yh,shadowmap_pars_fragment:Ch,shadowmap_pars_vertex:Ph,shadowmap_vertex:Dh,shadowmask_pars_fragment:Lh,skinbase_vertex:Uh,skinning_pars_vertex:Ih,skinning_vertex:Nh,skinnormal_vertex:Fh,specularmap_fragment:Oh,specularmap_pars_fragment:Bh,tonemapping_fragment:Gh,tonemapping_pars_fragment:Hh,transmission_fragment:zh,transmission_pars_fragment:Vh,uv_pars_fragment:kh,uv_pars_vertex:Wh,uv_vertex:Xh,worldpos_vertex:qh,background_vert:Yh,background_frag:Kh,backgroundCube_vert:$h,backgroundCube_frag:Zh,cube_vert:jh,cube_frag:Qh,depth_vert:Jh,depth_frag:ep,distanceRGBA_vert:tp,distanceRGBA_frag:np,equirect_vert:ip,equirect_frag:op,linedashed_vert:ap,linedashed_frag:rp,meshbasic_vert:sp,meshbasic_frag:lp,meshlambert_vert:cp,meshlambert_frag:fp,meshmatcap_vert:up,meshmatcap_frag:dp,meshnormal_vert:hp,meshnormal_frag:pp,meshphong_vert:mp,meshphong_frag:gp,meshphysical_vert:vp,meshphysical_frag:_p,meshtoon_vert:xp,meshtoon_frag:Mp,points_vert:Sp,points_frag:Ep,shadow_vert:bp,shadow_frag:Tp,sprite_vert:Ap,sprite_frag:wp},me={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},cn={basic:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ht([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ht([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ht([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ht([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ht([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ht([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ht([me.common,me.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ht([me.lights,me.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};cn.physical={uniforms:Ht([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const bo={r:0,b:0,g:0},Bn=new Er,Rp=new Bt;function yp(e,t,n,i,a,o,s){const r=new Ve(0);let c=o===!0?0:1,l,u,f=null,d=0,h=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?n:t).get(x)),x}function v(S){let x=!1;const R=g(S);R===null?m(r,c):R&&R.isColor&&(m(R,1),x=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function p(S,x){const R=g(x);R&&(R.isCubeTexture||R.mapping===sa)?(u===void 0&&(u=new pt(new ec(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Ss(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),Bn.copy(x.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(Bn)),u.material.toneMapped=mt.getTransfer(R.colorSpace)!==rt,(f!==R||d!==R.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,f=R,d=R.version,h=e.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new pt(new ra(2,2),new vt({name:"BackgroundMaterial",uniforms:Ss(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=mt.getTransfer(R.colorSpace)!==rt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,f=R,d=R.version,h=e.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,x){S.getRGB(bo,Jl(e)),i.buffers.color.setClear(bo.r,bo.g,bo.b,x,s)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(S,x=1){r.set(S),c=x,m(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(r,c)},render:v,addToRenderList:p,dispose:E}}function Cp(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=d(null);let o=a,s=!1;function r(_,A,y,L,U){let B=!1;const F=f(L,y,A);o!==F&&(o=F,l(o.object)),B=h(_,L,y,U),B&&g(_,L,y,U),U!==null&&t.update(U,e.ELEMENT_ARRAY_BUFFER),(B||s)&&(s=!1,x(_,A,y,L),U!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return e.createVertexArray()}function l(_){return e.bindVertexArray(_)}function u(_){return e.deleteVertexArray(_)}function f(_,A,y){const L=y.wireframe===!0;let U=i[_.id];U===void 0&&(U={},i[_.id]=U);let B=U[A.id];B===void 0&&(B={},U[A.id]=B);let F=B[L];return F===void 0&&(F=d(c()),B[L]=F),F}function d(_){const A=[],y=[],L=[];for(let U=0;U<n;U++)A[U]=0,y[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:y,attributeDivisors:L,object:_,attributes:{},index:null}}function h(_,A,y,L){const U=o.attributes,B=A.attributes;let F=0;const z=y.getAttributes();for(const I in z)if(z[I].location>=0){const Z=U[I];let J=B[I];if(J===void 0&&(I==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),I==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),Z===void 0||Z.attribute!==J||J&&Z.data!==J.data)return!0;F++}return o.attributesNum!==F||o.index!==L}function g(_,A,y,L){const U={},B=A.attributes;let F=0;const z=y.getAttributes();for(const I in z)if(z[I].location>=0){let Z=B[I];Z===void 0&&(I==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),I==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));const J={};J.attribute=Z,Z&&Z.data&&(J.data=Z.data),U[I]=J,F++}o.attributes=U,o.attributesNum=F,o.index=L}function v(){const _=o.newAttributes;for(let A=0,y=_.length;A<y;A++)_[A]=0}function p(_){m(_,0)}function m(_,A){const y=o.newAttributes,L=o.enabledAttributes,U=o.attributeDivisors;y[_]=1,L[_]===0&&(e.enableVertexAttribArray(_),L[_]=1),U[_]!==A&&(e.vertexAttribDivisor(_,A),U[_]=A)}function E(){const _=o.newAttributes,A=o.enabledAttributes;for(let y=0,L=A.length;y<L;y++)A[y]!==_[y]&&(e.disableVertexAttribArray(y),A[y]=0)}function S(_,A,y,L,U,B,F){F===!0?e.vertexAttribIPointer(_,A,y,U,B):e.vertexAttribPointer(_,A,y,L,U,B)}function x(_,A,y,L){v();const U=L.attributes,B=y.getAttributes(),F=A.defaultAttributeValues;for(const z in B){const I=B[z];if(I.location>=0){let k=U[z];if(k===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){const Z=k.normalized,J=k.itemSize,Se=t.get(k);if(Se===void 0)continue;const Ue=Se.buffer,Pe=Se.type,Be=Se.bytesPerElement,K=Pe===e.INT||Pe===e.UNSIGNED_INT||k.gpuType===Yl;if(k.isInterleavedBufferAttribute){const $=k.data,ve=$.stride,Ie=k.offset;if($.isInstancedInterleavedBuffer){for(let Ae=0;Ae<I.locationSize;Ae++)m(I.location+Ae,$.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ae=0;Ae<I.locationSize;Ae++)p(I.location+Ae);e.bindBuffer(e.ARRAY_BUFFER,Ue);for(let Ae=0;Ae<I.locationSize;Ae++)S(I.location+Ae,J/I.locationSize,Pe,Z,ve*Be,(Ie+J/I.locationSize*Ae)*Be,K)}else{if(k.isInstancedBufferAttribute){for(let $=0;$<I.locationSize;$++)m(I.location+$,k.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let $=0;$<I.locationSize;$++)p(I.location+$);e.bindBuffer(e.ARRAY_BUFFER,Ue);for(let $=0;$<I.locationSize;$++)S(I.location+$,J/I.locationSize,Pe,Z,J*Be,J/I.locationSize*$*Be,K)}}else if(F!==void 0){const Z=F[z];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(I.location,Z);break;case 3:e.vertexAttrib3fv(I.location,Z);break;case 4:e.vertexAttrib4fv(I.location,Z);break;default:e.vertexAttrib1fv(I.location,Z)}}}}E()}function R(){D();for(const _ in i){const A=i[_];for(const y in A){const L=A[y];for(const U in L)u(L[U].object),delete L[U];delete A[y]}delete i[_]}}function b(_){if(i[_.id]===void 0)return;const A=i[_.id];for(const y in A){const L=A[y];for(const U in L)u(L[U].object),delete L[U];delete A[y]}delete i[_.id]}function C(_){for(const A in i){const y=i[A];if(y[_.id]===void 0)continue;const L=y[_.id];for(const U in L)u(L[U].object),delete L[U];delete y[_.id]}}function D(){M(),s=!0,o!==a&&(o=a,l(o.object))}function M(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:r,reset:D,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:E}}function Pp(e,t,n){let i;function a(l){i=l}function o(l,u){e.drawArrays(i,l,u),n.update(u,i,1)}function s(l,u,f){f!==0&&(e.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function r(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];n.update(h,i,1)}function c(l,u,f,d){if(f===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)s(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];n.update(g,i,1)}}this.setMode=a,this.render=o,this.renderInstances=s,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function Dp(e,t,n,i){let a;function o(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(C){return!(C!==on&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const D=C===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Jn&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Yn&&!D)}function c(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:R,maxSamples:b}}function Lp(e){const t=this;let n=null,i=0,a=!1,o=!1;const s=new $f,r=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||a;return a=d,i=f.length,h},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=e.get(f);if(!a||g===null||g.length===0||o&&!p)o?u(null):l();else{const E=o?0:i,S=E*4;let x=m.clippingState||null;c.value=x,x=u(g,d,S,h);for(let R=0;R!==S;++R)x[R]=n[R];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,h,g){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=h+v*4,E=d.matrixWorldInverse;r.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,x=h;S!==v;++S,x+=4)s.copy(f[S]).applyMatrix4(E,r),s.normal.toArray(p,x),p[x+3]=s.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Up(e){let t=new WeakMap;function n(s,r){return r===Ka?s.mapping=lo:r===$a&&(s.mapping=Ci),s}function i(s){if(s&&s.isTexture){const r=s.mapping;if(r===Ka||r===$a)if(t.has(s)){const c=t.get(s).texture;return n(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const l=new su(c.height);return l.fromEquirectangularTexture(e,s),t.set(s,l),s.addEventListener("dispose",a),n(l.texture,s.mapping)}else return null}}return s}function a(s){const r=s.target;r.removeEventListener("dispose",a);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Ei=4,As=[.125,.215,.35,.446,.526,.582],qn=20,xa=new nc,ws=new Ve;let Ma=null,Sa=0,Ea=0,ba=!1;const kn=(1+Math.sqrt(5))/2,li=1/kn,Rs=[new he(-kn,li,0),new he(kn,li,0),new he(-li,0,kn),new he(li,0,kn),new he(0,kn,-li),new he(0,kn,li),new he(-1,1,-1),new he(1,1,-1),new he(-1,1,1),new he(1,1,1)],Ip=new he;class ys{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,a=100,o={}){const{size:s=256,position:r=Ip}=o;Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,a,c,r),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ds(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ps(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,Sa,Ea),this._renderer.xr.enabled=ba,t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===lo||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:Pn,format:on,colorSpace:aa,depthBuffer:!1},a=Cs(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cs(t,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Np(o)),this._blurMaterial=Fp(o,t,n)}return a}_compileMaterial(t){const n=new pt(this._lodPlanes[0],t);this._renderer.compile(n,xa)}_sceneToCubeUV(t,n,i,a,o){const c=new Qi(90,1,n,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(ws),f.toneMapping=bn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(a),f.clearDepth(),f.setRenderTarget(null));const v=new Ui({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new pt(new ec,v);let m=!1;const E=t.background;E?E.isColor&&(v.color.copy(E),t.background=null,m=!0):(v.color.copy(ws),m=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[S],o.y,o.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[S],o.z)):(c.up.set(0,l[S],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[S]));const R=this._cubeSize;To(a,x*R,S>2?R:0,R,R),f.setRenderTarget(a),m&&f.render(p,c),f.render(t,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=h,f.autoClear=d,t.background=E}_textureToCubeUV(t,n){const i=this._renderer,a=t.mapping===lo||t.mapping===Ci;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ds()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ps());const o=a?this._cubemapMaterial:this._equirectMaterial,s=new pt(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const c=this._cubeSize;To(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(s,xa)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let o=1;o<a;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Rs[(a-o-1)%Rs.length];this._blur(t,o-1,o,s,r)}n.autoClear=i}_blur(t,n,i,a,o){const s=this._pingPongRenderTarget;this._halfBlur(t,s,n,i,a,"latitudinal",o),this._halfBlur(s,t,i,i,a,"longitudinal",o)}_halfBlur(t,n,i,a,o,s,r){const c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new pt(this._lodPlanes[a],l),d=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*qn-1),v=o/g,p=isFinite(o)?1+Math.floor(u*v):qn;p>qn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${qn}`);const m=[];let E=0;for(let C=0;C<qn;++C){const D=C/v,M=Math.exp(-D*D/2);m.push(M),C===0?E+=M:C<p&&(E+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/E;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=s==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;const x=this._sizeLods[a],R=3*x*(a>S-Ei?a-S+Ei:0),b=4*(this._cubeSize-x);To(n,R,b,3*x,2*x),c.setRenderTarget(n),c.render(f,xa)}}function Np(e){const t=[],n=[],i=[];let a=e;const o=e-Ei+1+As.length;for(let s=0;s<o;s++){const r=Math.pow(2,a);n.push(r);let c=1/r;s>e-Ei?c=As[s-e+Ei-1]:s===0&&(c=0),i.push(c);const l=1/(r-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,p=2,m=1,E=new Float32Array(v*g*h),S=new Float32Array(p*g*h),x=new Float32Array(m*g*h);for(let b=0;b<h;b++){const C=b%3*2/3-1,D=b>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];E.set(M,v*g*b),S.set(d,p*g*b);const _=[b,b,b,b,b,b];x.set(_,m*g*b)}const R=new $t;R.setAttribute("position",new Ot(E,v)),R.setAttribute("uv",new Ot(S,p)),R.setAttribute("faceIndex",new Ot(x,m)),t.push(R),a>Ei&&a--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Cs(e,t,n){const i=new an(e,t,n);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function To(e,t,n,i,a){e.viewport.set(t,n,i,a),e.scissor.set(t,n,i,a)}function Fp(e,t,n){const i=new Float32Array(qn),a=new he(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ar(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ps(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ar(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ds(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ar(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ar(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Op(e){let t=new WeakMap,n=null;function i(r){if(r&&r.isTexture){const c=r.mapping,l=c===Ka||c===$a,u=c===lo||c===Ci;if(l||u){let f=t.get(r);const d=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return n===null&&(n=new ys(e)),f=l?n.fromEquirectangular(r,f):n.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),f.texture;if(f!==void 0)return f.texture;{const h=r.image;return l&&h&&h.height>0||u&&h&&a(h)?(n===null&&(n=new ys(e)),f=l?n.fromEquirectangular(r):n.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),r.addEventListener("dispose",o),f.texture):null}}}return r}function a(r){let c=0;const l=6;for(let u=0;u<l;u++)r[u]!==void 0&&c++;return c===l}function o(r){const c=r.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function s(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:s}}function Bp(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&Ha("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Gp(e,t,n,i){const a={},o=new WeakMap;function s(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",s),delete a[d.id];const h=o.get(d);h&&(t.remove(h),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function r(f,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,n.memory.geometries++),d}function c(f){const d=f.attributes;for(const h in d)t.update(d[h],e.ARRAY_BUFFER)}function l(f){const d=[],h=f.index,g=f.attributes.position;let v=0;if(h!==null){const E=h.array;v=h.version;for(let S=0,x=E.length;S<x;S+=3){const R=E[S+0],b=E[S+1],C=E[S+2];d.push(R,b,b,C,C,R)}}else if(g!==void 0){const E=g.array;v=g.version;for(let S=0,x=E.length/3-1;S<x;S+=3){const R=S+0,b=S+1,C=S+2;d.push(R,b,b,C,C,R)}}else return;const p=new(du(d)?fu:uu)(d,1);p.version=v;const m=o.get(f);m&&t.remove(m),o.set(f,p)}function u(f){const d=o.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return o.get(f)}return{get:r,update:c,getWireframeAttribute:u}}function Hp(e,t,n){let i;function a(d){i=d}let o,s;function r(d){o=d.type,s=d.bytesPerElement}function c(d,h){e.drawElements(i,h,o,d*s),n.update(h,i,1)}function l(d,h,g){g!==0&&(e.drawElementsInstanced(i,h,o,d*s,g),n.update(h,i,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=h[m];n.update(p,i,1)}function f(d,h,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/s,h[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,h,0,o,d,0,v,0,g);let m=0;for(let E=0;E<g;E++)m+=h[E]*v[E];n.update(m,i,1)}}this.setMode=a,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function zp(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,r){switch(n.calls++,s){case e.TRIANGLES:n.triangles+=r*(o/3);break;case e.LINES:n.lines+=r*(o/2);break;case e.LINE_STRIP:n.lines+=r*(o-1);break;case e.LINE_LOOP:n.lines+=r*o;break;case e.POINTS:n.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function Vp(e,t,n){const i=new WeakMap,a=new kt;function o(s,r,c){const l=s.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(r);if(d===void 0||d.count!==f){let M=function(){C.dispose(),i.delete(r),r.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const h=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],m=r.morphAttributes.normal||[],E=r.morphAttributes.color||[];let S=0;h===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let x=r.attributes.position.count*S,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const b=new Float32Array(x*R*4*f),C=new Ql(b,x,R,f);C.type=Yn,C.needsUpdate=!0;const D=S*4;for(let _=0;_<f;_++){const A=p[_],y=m[_],L=E[_],U=x*R*4*_;for(let B=0;B<A.count;B++){const F=B*D;h===!0&&(a.fromBufferAttribute(A,B),b[U+F+0]=a.x,b[U+F+1]=a.y,b[U+F+2]=a.z,b[U+F+3]=0),g===!0&&(a.fromBufferAttribute(y,B),b[U+F+4]=a.x,b[U+F+5]=a.y,b[U+F+6]=a.z,b[U+F+7]=0),v===!0&&(a.fromBufferAttribute(L,B),b[U+F+8]=a.x,b[U+F+9]=a.y,b[U+F+10]=a.z,b[U+F+11]=L.itemSize===4?a.w:1)}}d={count:f,texture:C,size:new it(x,R)},i.set(r,d),r.addEventListener("dispose",M)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",s.morphTexture,n);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];const g=r.morphTargetsRelative?1:1-h;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:o}}function kp(e,t,n,i){let a=new WeakMap;function o(c){const l=i.render.frame,u=c.geometry,f=t.get(c,u);if(a.get(f)!==l&&(t.update(f),a.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),a.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;a.get(d)!==l&&(d.update(),a.set(d,l))}return f}function s(){a=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:o,dispose:s}}const Ec=new gu,Ls=new Gl(1,1),bc=new Ql,Tc=new mu,Ac=new pu,Us=[],Is=[],Ns=new Float32Array(16),Fs=new Float32Array(9),Os=new Float32Array(4);function Ii(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let o=Us[a];if(o===void 0&&(o=new Float32Array(a),Us[a]=o),t!==0){i.toArray(o,0);for(let s=1,r=0;s!==t;++s)r+=n,e[s].toArray(o,r)}return o}function wt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Rt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function la(e,t){let n=Is[t];n===void 0&&(n=new Int32Array(t),Is[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Wp(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Xp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wt(n,t))return;e.uniform2fv(this.addr,t),Rt(n,t)}}function qp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wt(n,t))return;e.uniform3fv(this.addr,t),Rt(n,t)}}function Yp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wt(n,t))return;e.uniform4fv(this.addr,t),Rt(n,t)}}function Kp(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rt(n,t)}else{if(wt(n,i))return;Os.set(i),e.uniformMatrix2fv(this.addr,!1,Os),Rt(n,i)}}function $p(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rt(n,t)}else{if(wt(n,i))return;Fs.set(i),e.uniformMatrix3fv(this.addr,!1,Fs),Rt(n,i)}}function Zp(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(wt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rt(n,t)}else{if(wt(n,i))return;Ns.set(i),e.uniformMatrix4fv(this.addr,!1,Ns),Rt(n,i)}}function jp(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Qp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wt(n,t))return;e.uniform2iv(this.addr,t),Rt(n,t)}}function Jp(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wt(n,t))return;e.uniform3iv(this.addr,t),Rt(n,t)}}function e0(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wt(n,t))return;e.uniform4iv(this.addr,t),Rt(n,t)}}function t0(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function n0(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wt(n,t))return;e.uniform2uiv(this.addr,t),Rt(n,t)}}function i0(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wt(n,t))return;e.uniform3uiv(this.addr,t),Rt(n,t)}}function o0(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wt(n,t))return;e.uniform4uiv(this.addr,t),Rt(n,t)}}function a0(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let o;this.type===e.SAMPLER_2D_SHADOW?(Ls.compareFunction=Hl,o=Ls):o=Ec,n.setTexture2D(t||o,a)}function r0(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||Tc,a)}function s0(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(t||Ac,a)}function l0(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||bc,a)}function c0(e){switch(e){case 5126:return Wp;case 35664:return Xp;case 35665:return qp;case 35666:return Yp;case 35674:return Kp;case 35675:return $p;case 35676:return Zp;case 5124:case 35670:return jp;case 35667:case 35671:return Qp;case 35668:case 35672:return Jp;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return l0}}function f0(e,t){e.uniform1fv(this.addr,t)}function u0(e,t){const n=Ii(t,this.size,2);e.uniform2fv(this.addr,n)}function d0(e,t){const n=Ii(t,this.size,3);e.uniform3fv(this.addr,n)}function h0(e,t){const n=Ii(t,this.size,4);e.uniform4fv(this.addr,n)}function p0(e,t){const n=Ii(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m0(e,t){const n=Ii(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function g0(e,t){const n=Ii(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function v0(e,t){e.uniform1iv(this.addr,t)}function _0(e,t){e.uniform2iv(this.addr,t)}function x0(e,t){e.uniform3iv(this.addr,t)}function M0(e,t){e.uniform4iv(this.addr,t)}function S0(e,t){e.uniform1uiv(this.addr,t)}function E0(e,t){e.uniform2uiv(this.addr,t)}function b0(e,t){e.uniform3uiv(this.addr,t)}function T0(e,t){e.uniform4uiv(this.addr,t)}function A0(e,t,n){const i=this.cache,a=t.length,o=la(n,a);wt(i,o)||(e.uniform1iv(this.addr,o),Rt(i,o));for(let s=0;s!==a;++s)n.setTexture2D(t[s]||Ec,o[s])}function w0(e,t,n){const i=this.cache,a=t.length,o=la(n,a);wt(i,o)||(e.uniform1iv(this.addr,o),Rt(i,o));for(let s=0;s!==a;++s)n.setTexture3D(t[s]||Tc,o[s])}function R0(e,t,n){const i=this.cache,a=t.length,o=la(n,a);wt(i,o)||(e.uniform1iv(this.addr,o),Rt(i,o));for(let s=0;s!==a;++s)n.setTextureCube(t[s]||Ac,o[s])}function y0(e,t,n){const i=this.cache,a=t.length,o=la(n,a);wt(i,o)||(e.uniform1iv(this.addr,o),Rt(i,o));for(let s=0;s!==a;++s)n.setTexture2DArray(t[s]||bc,o[s])}function C0(e){switch(e){case 5126:return f0;case 35664:return u0;case 35665:return d0;case 35666:return h0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return v0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return M0;case 5125:return S0;case 36294:return E0;case 36295:return b0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return y0}}class P0{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=c0(n.type)}}class D0{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=C0(n.type)}}class L0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const a=this.seq;for(let o=0,s=a.length;o!==s;++o){const r=a[o];r.setValue(t,n[r.id],i)}}}const Ta=/(\w+)(\])?(\[|\.)?/g;function Bs(e,t){e.seq.push(t),e.map[t.id]=t}function U0(e,t,n){const i=e.name,a=i.length;for(Ta.lastIndex=0;;){const o=Ta.exec(i),s=Ta.lastIndex;let r=o[1];const c=o[2]==="]",l=o[3];if(c&&(r=r|0),l===void 0||l==="["&&s+2===a){Bs(n,l===void 0?new P0(r,e,t):new D0(r,e,t));break}else{let f=n.map[r];f===void 0&&(f=new L0(r),Bs(n,f)),n=f}}}class Vo{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(n,a),s=t.getUniformLocation(n,o.name);U0(o,s,this)}}setValue(t,n,i,a){const o=this.map[n];o!==void 0&&o.setValue(t,i,a)}setOptional(t,n,i){const a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let o=0,s=n.length;o!==s;++o){const r=n[o],c=i[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,a)}}static seqWithValue(t,n){const i=[];for(let a=0,o=t.length;a!==o;++a){const s=t[a];s.id in n&&i.push(s)}return i}}function Gs(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const I0=37297;let N0=0;function F0(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let s=a;s<o;s++){const r=s+1;i.push(`${r===t?">":" "} ${r}: ${n[s]}`)}return i.join(`
`)}const Hs=new je;function O0(e){mt._getMatrix(Hs,mt.workingColorSpace,e);const t=`mat3( ${Hs.elements.map(n=>n.toFixed(4))} )`;switch(mt.getTransfer(e)){case tc:return[t,"LinearTransferOETF"];case rt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function zs(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),o=(e.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return n.toUpperCase()+`

`+o+`

`+F0(e.getShaderSource(t),r)}else return o}function B0(e,t){const n=O0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function G0(e,t){let n;switch(t){case fc:n="Linear";break;case cc:n="Reinhard";break;case lc:n="Cineon";break;case sc:n="ACESFilmic";break;case rc:n="AgX";break;case ac:n="Neutral";break;case oc:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ao=new he;function H0(){mt.getLuminanceCoefficients(Ao);const e=Ao.x.toFixed(4),t=Ao.y.toFixed(4),n=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yi).join(`
`)}function V0(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function k0(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const o=e.getActiveAttrib(t,a),s=o.name;let r=1;o.type===e.FLOAT_MAT2&&(r=2),o.type===e.FLOAT_MAT3&&(r=3),o.type===e.FLOAT_MAT4&&(r=4),n[s]={type:o.type,location:e.getAttribLocation(t,s),locationSize:r}}return n}function Yi(e){return e!==""}function Vs(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ks(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(e){return e.replace(W0,q0)}const X0=new Map;function q0(e,t){let n=Ye[t];if(n===void 0){const i=X0.get(t);if(i!==void 0)n=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qa(n)}const Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ws(e){return e.replace(Y0,K0)}function K0(e,t,n,i){let a="";for(let o=parseInt(t);o<parseInt(n);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function Xs(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $0(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===ic?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function Z0(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case lo:case Ci:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j0(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Ci&&(t="ENVMAP_MODE_REFRACTION"),t}function Q0(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Mu:t="ENVMAP_BLENDING_MULTIPLY";break;case xu:t="ENVMAP_BLENDING_MIX";break;case _u:t="ENVMAP_BLENDING_ADD";break}return t}function J0(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function e1(e,t,n,i){const a=e.getContext(),o=n.defines;let s=n.vertexShader,r=n.fragmentShader;const c=$0(n),l=Z0(n),u=j0(n),f=Q0(n),d=J0(n),h=z0(n),g=V0(o),v=a.createProgram();let p,m,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Yi).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Yi).join(`
`),m.length>0&&(m+=`
`)):(p=[Xs(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),m=[Xs(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==bn?"#define TONE_MAPPING":"",n.toneMapping!==bn?Ye.tonemapping_pars_fragment:"",n.toneMapping!==bn?G0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,B0("linearToOutputTexel",n.outputColorSpace),H0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Yi).join(`
`)),s=Qa(s),s=Vs(s,n),s=ks(s,n),r=Qa(r),r=Vs(r,n),r=ks(r,n),s=Ws(s),r=Ws(r),n.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",n.glslVersion===bs?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===bs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=E+p+s,x=E+m+r,R=Gs(a,a.VERTEX_SHADER,S),b=Gs(a,a.FRAGMENT_SHADER,x);a.attachShader(v,R),a.attachShader(v,b),n.index0AttributeName!==void 0?a.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function C(A){if(e.debug.checkShaderErrors){const y=a.getProgramInfoLog(v)||"",L=a.getShaderInfoLog(R)||"",U=a.getShaderInfoLog(b)||"",B=y.trim(),F=L.trim(),z=U.trim();let I=!0,k=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,R,b);else{const Z=zs(a,R,"vertex"),J=zs(a,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+Z+`
`+J)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||z==="")&&(k=!1);k&&(A.diagnostics={runnable:I,programLog:B,vertexShader:{log:F,prefix:p},fragmentShader:{log:z,prefix:m}})}a.deleteShader(R),a.deleteShader(b),D=new Vo(a,v),M=k0(a,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=a.getProgramParameter(v,I0)),_},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=N0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=b,this}let t1=0;class n1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(n),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(t);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new i1(t),n.set(t,i)),i}}class i1{constructor(t){this.id=t1++,this.code=t,this.usedTimes=0}}function o1(e,t,n,i,a,o,s){const r=new hu,c=new n1,l=new Set,u=[],f=a.logarithmicDepthBuffer,d=a.vertexTextures;let h=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,_,A,y,L){const U=y.fog,B=L.geometry,F=M.isMeshStandardMaterial?y.environment:null,z=(M.isMeshStandardMaterial?n:t).get(M.envMap||F),I=z&&z.mapping===sa?z.image.height:null,k=g[M.type];M.precision!==null&&(h=a.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));const Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,J=Z!==void 0?Z.length:0;let Se=0;B.morphAttributes.position!==void 0&&(Se=1),B.morphAttributes.normal!==void 0&&(Se=2),B.morphAttributes.color!==void 0&&(Se=3);let Ue,Pe,Be,K;if(k){const Qe=cn[k];Ue=Qe.vertexShader,Pe=Qe.fragmentShader}else Ue=M.vertexShader,Pe=M.fragmentShader,c.update(M),Be=c.getVertexShaderID(M),K=c.getFragmentShaderID(M);const $=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),Ie=L.isInstancedMesh===!0,Ae=L.isBatchedMesh===!0,qe=!!M.map,et=!!M.matcap,N=!!z,ot=!!M.aoMap,se=!!M.lightMap,ee=!!M.bumpMap,le=!!M.normalMap,$e=!!M.displacementMap,ge=!!M.emissiveMap,pe=!!M.metalnessMap,ke=!!M.roughnessMap,Oe=M.anisotropy>0,P=M.clearcoat>0,T=M.dispersion>0,V=M.iridescence>0,q=M.sheen>0,j=M.transmission>0,Y=Oe&&!!M.anisotropyMap,xe=P&&!!M.clearcoatMap,ie=P&&!!M.clearcoatNormalMap,ne=P&&!!M.clearcoatRoughnessMap,Ee=V&&!!M.iridescenceMap,te=V&&!!M.iridescenceThicknessMap,fe=q&&!!M.sheenColorMap,De=q&&!!M.sheenRoughnessMap,Ce=!!M.specularMap,ue=!!M.specularColorMap,ze=!!M.specularIntensityMap,O=j&&!!M.transmissionMap,re=j&&!!M.thicknessMap,ce=!!M.gradientMap,Te=!!M.alphaMap,oe=M.alphaTest>0,Q=!!M.alphaHash,Re=!!M.extensions;let We=bn;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(We=e.toneMapping);const at={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:Ue,fragmentShader:Pe,defines:M.defines,customVertexShaderID:Be,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Ae,batchingColor:Ae&&L._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&L.instanceColor!==null,instancingMorph:Ie&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:aa,alphaToCoverage:!!M.alphaToCoverage,map:qe,matcap:et,envMap:N,envMapMode:N&&z.mapping,envMapCubeUVHeight:I,aoMap:ot,lightMap:se,bumpMap:ee,normalMap:le,displacementMap:d&&$e,emissiveMap:ge,normalMapObjectSpace:le&&M.normalMapType===cu,normalMapTangentSpace:le&&M.normalMapType===lu,metalnessMap:pe,roughnessMap:ke,anisotropy:Oe,anisotropyMap:Y,clearcoat:P,clearcoatMap:xe,clearcoatNormalMap:ie,clearcoatRoughnessMap:ne,dispersion:T,iridescence:V,iridescenceMap:Ee,iridescenceThicknessMap:te,sheen:q,sheenColorMap:fe,sheenRoughnessMap:De,specularMap:Ce,specularColorMap:ue,specularIntensityMap:ze,transmission:j,transmissionMap:O,thicknessMap:re,gradientMap:ce,opaque:M.transparent===!1&&M.blending===zo&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:oe,alphaHash:Q,combine:M.combine,mapUv:qe&&v(M.map.channel),aoMapUv:ot&&v(M.aoMap.channel),lightMapUv:se&&v(M.lightMap.channel),bumpMapUv:ee&&v(M.bumpMap.channel),normalMapUv:le&&v(M.normalMap.channel),displacementMapUv:$e&&v(M.displacementMap.channel),emissiveMapUv:ge&&v(M.emissiveMap.channel),metalnessMapUv:pe&&v(M.metalnessMap.channel),roughnessMapUv:ke&&v(M.roughnessMap.channel),anisotropyMapUv:Y&&v(M.anisotropyMap.channel),clearcoatMapUv:xe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&v(M.sheenRoughnessMap.channel),specularMapUv:Ce&&v(M.specularMap.channel),specularColorMapUv:ue&&v(M.specularColorMap.channel),specularIntensityMapUv:ze&&v(M.specularIntensityMap.channel),transmissionMapUv:O&&v(M.transmissionMap.channel),thicknessMapUv:re&&v(M.thicknessMap.channel),alphaMapUv:Te&&v(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(le||Oe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(qe||Te),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Se,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:We,decodeVideoTexture:qe&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ct,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Re&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&M.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function m(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)_.push(A),_.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(E(_,M),S(_,M),_.push(e.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function E(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),_.gradientMap&&r.enable(22),M.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),M.push(r.mask)}function x(M){const _=g[M.type];let A;if(_){const y=cn[_];A=so.clone(y.uniforms)}else A=M.uniforms;return A}function R(M,_){let A;for(let y=0,L=u.length;y<L;y++){const U=u[y];if(U.cacheKey===_){A=U,++A.usedTimes;break}}return A===void 0&&(A=new e1(e,_,M,o),u.push(A)),A}function b(M){if(--M.usedTimes===0){const _=u.indexOf(M);u[_]=u[u.length-1],u.pop(),M.destroy()}}function C(M){c.remove(M)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:R,releaseProgram:b,releaseShaderCache:C,programs:u,dispose:D}}function a1(){let e=new WeakMap;function t(s){return e.has(s)}function n(s){let r=e.get(s);return r===void 0&&(r={},e.set(s,r)),r}function i(s){e.delete(s)}function a(s,r,c){e.get(s)[r]=c}function o(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:o}}function r1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function qs(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ys(){const e=[];let t=0;const n=[],i=[],a=[];function o(){t=0,n.length=0,i.length=0,a.length=0}function s(f,d,h,g,v,p){let m=e[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},e[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=h,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=v,m.group=p),t++,m}function r(f,d,h,g,v,p){const m=s(f,d,h,g,v,p);h.transmission>0?i.push(m):h.transparent===!0?a.push(m):n.push(m)}function c(f,d,h,g,v,p){const m=s(f,d,h,g,v,p);h.transmission>0?i.unshift(m):h.transparent===!0?a.unshift(m):n.unshift(m)}function l(f,d){n.length>1&&n.sort(f||r1),i.length>1&&i.sort(d||qs),a.length>1&&a.sort(d||qs)}function u(){for(let f=t,d=e.length;f<d;f++){const h=e[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:a,init:o,push:r,unshift:c,finish:u,sort:l}}function s1(){let e=new WeakMap;function t(i,a){const o=e.get(i);let s;return o===void 0?(s=new Ys,e.set(i,[s])):a>=o.length?(s=new Ys,o.push(s)):s=o[a],s}function n(){e=new WeakMap}return{get:t,dispose:n}}function l1(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new he,color:new Ve};break;case"SpotLight":n={position:new he,direction:new he,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new he,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":n={direction:new he,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":n={color:new Ve,position:new he,halfWidth:new he,halfHeight:new he};break}return e[t.id]=n,n}}}function c1(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let f1=0;function u1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function d1(e){const t=new l1,n=c1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new he);const a=new he,o=new Bt,s=new Bt;function r(l){let u=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let h=0,g=0,v=0,p=0,m=0,E=0,S=0,x=0,R=0,b=0,C=0;l.sort(u1);for(let M=0,_=l.length;M<_;M++){const A=l[M],y=A.color,L=A.intensity,U=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=y.r*L,f+=y.g*L,d+=y.b*L;else if(A.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(A.sh.coefficients[F],L);C++}else if(A.isDirectionalLight){const F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const z=A.shadow,I=n.get(A);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.directionalShadow[h]=I,i.directionalShadowMap[h]=B,i.directionalShadowMatrix[h]=A.shadow.matrix,E++}i.directional[h]=F,h++}else if(A.isSpotLight){const F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(y).multiplyScalar(L),F.distance=U,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,i.spot[v]=F;const z=A.shadow;if(A.map&&(i.spotLightMap[R]=A.map,R++,z.updateMatrices(A),A.castShadow&&b++),i.spotLightMatrix[v]=z.matrix,A.castShadow){const I=n.get(A);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.spotShadow[v]=I,i.spotShadowMap[v]=B,x++}v++}else if(A.isRectAreaLight){const F=t.get(A);F.color.copy(y).multiplyScalar(L),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),i.rectArea[p]=F,p++}else if(A.isPointLight){const F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){const z=A.shadow,I=n.get(A);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,I.shadowCameraNear=z.camera.near,I.shadowCameraFar=z.camera.far,i.pointShadow[g]=I,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=A.shadow.matrix,S++}i.point[g]=F,g++}else if(A.isHemisphereLight){const F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(L),F.groundColor.copy(A.groundColor).multiplyScalar(L),i.hemi[m]=F,m++}}p>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const D=i.hash;(D.directionalLength!==h||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==p||D.hemiLength!==m||D.numDirectionalShadows!==E||D.numPointShadows!==S||D.numSpotShadows!==x||D.numSpotMaps!==R||D.numLightProbes!==C)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=C,D.directionalLength=h,D.pointLength=g,D.spotLength=v,D.rectAreaLength=p,D.hemiLength=m,D.numDirectionalShadows=E,D.numPointShadows=S,D.numSpotShadows=x,D.numSpotMaps=R,D.numLightProbes=C,i.version=f1++)}function c(l,u){let f=0,d=0,h=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){const S=l[m];if(S.isDirectionalLight){const x=i.directional[f];x.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(p),f++}else if(S.isSpotLight){const x=i.spot[h];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(p),h++}else if(S.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(p),s.identity(),o.copy(S.matrixWorld),o.premultiply(p),s.extractRotation(o),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),g++}else if(S.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:r,setupView:c,state:i}}function Ks(e){const t=new d1(e),n=[],i=[];function a(u){l.camera=u,n.length=0,i.length=0}function o(u){n.push(u)}function s(u){i.push(u)}function r(){t.setup(n)}function c(u){t.setupView(n,u)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:l,setupLights:r,setupLightsView:c,pushLight:o,pushShadow:s}}function h1(e){let t=new WeakMap;function n(a,o=0){const s=t.get(a);let r;return s===void 0?(r=new Ks(e),t.set(a,[r])):o>=s.length?(r=new Ks(e),s.push(r)):r=s[o],r}function i(){t=new WeakMap}return{get:n,dispose:i}}const p1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function g1(e,t,n){let i=new Mr;const a=new it,o=new it,s=new kt,r=new zl({depthPacking:Vl}),c=new Zf,l={},u=n.maxTextureSize,f={[yi]:en,[en]:yi,[Ct]:Ct},d=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:p1,fragmentShader:m1}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new $t;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kl;let m=this.type;this.render=function(b,C,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const M=e.getRenderTarget(),_=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),y=e.state;y.setBlending(Dn),y.buffers.depth.getReversed()===!0?y.buffers.color.setClear(0,0,0,0):y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);const L=m!==_n&&this.type===_n,U=m===_n&&this.type!==_n;for(let B=0,F=b.length;B<F;B++){const z=b[B],I=z.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;a.copy(I.mapSize);const k=I.getFrameExtents();if(a.multiply(k),o.copy(I.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(o.x=Math.floor(u/k.x),a.x=o.x*k.x,I.mapSize.x=o.x),a.y>u&&(o.y=Math.floor(u/k.y),a.y=o.y*k.y,I.mapSize.y=o.y)),I.map===null||L===!0||U===!0){const J=this.type!==_n?{minFilter:Ai,magFilter:Ai}:{};I.map!==null&&I.map.dispose(),I.map=new an(a.x,a.y,J),I.map.texture.name=z.name+".shadowMap",I.camera.updateProjectionMatrix()}e.setRenderTarget(I.map),e.clear();const Z=I.getViewportCount();for(let J=0;J<Z;J++){const Se=I.getViewport(J);s.set(o.x*Se.x,o.y*Se.y,o.x*Se.z,o.y*Se.w),y.viewport(s),I.updateMatrices(z,J),i=I.getFrustum(),x(C,D,I.camera,z,this.type)}I.isPointLightShadow!==!0&&this.type===_n&&E(I,D),I.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(M,_,A)};function E(b,C){const D=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new an(a.x,a.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(C,null,D,d,v,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(C,null,D,h,v,null)}function S(b,C,D,M){let _=null;const A=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)_=A;else if(_=D.isPointLight===!0?c:r,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const y=_.uuid,L=C.uuid;let U=l[y];U===void 0&&(U={},l[y]=U);let B=U[L];B===void 0&&(B=_.clone(),U[L]=B,C.addEventListener("dispose",R)),_=B}if(_.visible=C.visible,_.wireframe=C.wireframe,M===_n?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:f[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const y=e.properties.get(_);y.light=D}return _}function x(b,C,D,M,_){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===_n)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);const L=t.update(b),U=b.material;if(Array.isArray(U)){const B=L.groups;for(let F=0,z=B.length;F<z;F++){const I=B[F],k=U[I.materialIndex];if(k&&k.visible){const Z=S(b,k,M,_);b.onBeforeShadow(e,b,C,D,L,Z,I),e.renderBufferDirect(D,null,L,Z,b,I),b.onAfterShadow(e,b,C,D,L,Z,I)}}}else if(U.visible){const B=S(b,U,M,_);b.onBeforeShadow(e,b,C,D,L,B,null),e.renderBufferDirect(D,null,L,B,b,null),b.onAfterShadow(e,b,C,D,L,B,null)}}const y=b.children;for(let L=0,U=y.length;L<U;L++)x(y[L],C,D,M,_)}function R(b){b.target.removeEventListener("dispose",R);for(const D in l){const M=l[D],_=b.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const v1={[Ya]:qa,[Xa]:Va,[Wa]:za,[Zo]:ka,[qa]:Ya,[Va]:Xa,[za]:Wa,[ka]:Zo};function _1(e,t){function n(){let O=!1;const re=new kt;let ce=null;const Te=new kt(0,0,0,0);return{setMask:function(oe){ce!==oe&&!O&&(e.colorMask(oe,oe,oe,oe),ce=oe)},setLocked:function(oe){O=oe},setClear:function(oe,Q,Re,We,at){at===!0&&(oe*=We,Q*=We,Re*=We),re.set(oe,Q,Re,We),Te.equals(re)===!1&&(e.clearColor(oe,Q,Re,We),Te.copy(re))},reset:function(){O=!1,ce=null,Te.set(-1,0,0,0)}}}function i(){let O=!1,re=!1,ce=null,Te=null,oe=null;return{setReversed:function(Q){if(re!==Q){const Re=t.get("EXT_clip_control");Q?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),re=Q;const We=oe;oe=null,this.setClear(We)}},getReversed:function(){return re},setTest:function(Q){Q?$(e.DEPTH_TEST):ve(e.DEPTH_TEST)},setMask:function(Q){ce!==Q&&!O&&(e.depthMask(Q),ce=Q)},setFunc:function(Q){if(re&&(Q=v1[Q]),Te!==Q){switch(Q){case Ya:e.depthFunc(e.NEVER);break;case qa:e.depthFunc(e.ALWAYS);break;case Xa:e.depthFunc(e.LESS);break;case Zo:e.depthFunc(e.LEQUAL);break;case Wa:e.depthFunc(e.EQUAL);break;case ka:e.depthFunc(e.GEQUAL);break;case Va:e.depthFunc(e.GREATER);break;case za:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Te=Q}},setLocked:function(Q){O=Q},setClear:function(Q){oe!==Q&&(re&&(Q=1-Q),e.clearDepth(Q),oe=Q)},reset:function(){O=!1,ce=null,Te=null,oe=null,re=!1}}}function a(){let O=!1,re=null,ce=null,Te=null,oe=null,Q=null,Re=null,We=null,at=null;return{setTest:function(Qe){O||(Qe?$(e.STENCIL_TEST):ve(e.STENCIL_TEST))},setMask:function(Qe){re!==Qe&&!O&&(e.stencilMask(Qe),re=Qe)},setFunc:function(Qe,pn,sn){(ce!==Qe||Te!==pn||oe!==sn)&&(e.stencilFunc(Qe,pn,sn),ce=Qe,Te=pn,oe=sn)},setOp:function(Qe,pn,sn){(Q!==Qe||Re!==pn||We!==sn)&&(e.stencilOp(Qe,pn,sn),Q=Qe,Re=pn,We=sn)},setLocked:function(Qe){O=Qe},setClear:function(Qe){at!==Qe&&(e.clearStencil(Qe),at=Qe)},reset:function(){O=!1,re=null,ce=null,Te=null,oe=null,Q=null,Re=null,We=null,at=null}}}const o=new n,s=new i,r=new a,c=new WeakMap,l=new WeakMap;let u={},f={},d=new WeakMap,h=[],g=null,v=!1,p=null,m=null,E=null,S=null,x=null,R=null,b=null,C=new Ve(0,0,0),D=0,M=!1,_=null,A=null,y=null,L=null,U=null;const B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const I=e.getParameter(e.VERSION);I.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(I)[1]),F=z>=1):I.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),F=z>=2);let k=null,Z={};const J=e.getParameter(e.SCISSOR_BOX),Se=e.getParameter(e.VIEWPORT),Ue=new kt().fromArray(J),Pe=new kt().fromArray(Se);function Be(O,re,ce,Te){const oe=new Uint8Array(4),Q=e.createTexture();e.bindTexture(O,Q),e.texParameteri(O,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(O,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<ce;Re++)O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY?e.texImage3D(re,0,e.RGBA,1,1,Te,0,e.RGBA,e.UNSIGNED_BYTE,oe):e.texImage2D(re+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,oe);return Q}const K={};K[e.TEXTURE_2D]=Be(e.TEXTURE_2D,e.TEXTURE_2D,1),K[e.TEXTURE_CUBE_MAP]=Be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[e.TEXTURE_2D_ARRAY]=Be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),K[e.TEXTURE_3D]=Be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),r.setClear(0),$(e.DEPTH_TEST),s.setFunc(Zo),ee(!1),le(_s),$(e.CULL_FACE),ot(Dn);function $(O){u[O]!==!0&&(e.enable(O),u[O]=!0)}function ve(O){u[O]!==!1&&(e.disable(O),u[O]=!1)}function Ie(O,re){return f[O]!==re?(e.bindFramebuffer(O,re),f[O]=re,O===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=re),O===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=re),!0):!1}function Ae(O,re){let ce=h,Te=!1;if(O){ce=d.get(re),ce===void 0&&(ce=[],d.set(re,ce));const oe=O.textures;if(ce.length!==oe.length||ce[0]!==e.COLOR_ATTACHMENT0){for(let Q=0,Re=oe.length;Q<Re;Q++)ce[Q]=e.COLOR_ATTACHMENT0+Q;ce.length=oe.length,Te=!0}}else ce[0]!==e.BACK&&(ce[0]=e.BACK,Te=!0);Te&&e.drawBuffers(ce)}function qe(O){return g!==O?(e.useProgram(O),g=O,!0):!1}const et={[Oi]:e.FUNC_ADD,[Ef]:e.FUNC_SUBTRACT,[Sf]:e.FUNC_REVERSE_SUBTRACT};et[Su]=e.MIN,et[Eu]=e.MAX;const N={[Of]:e.ZERO,[Ff]:e.ONE,[Nf]:e.SRC_COLOR,[If]:e.SRC_ALPHA,[Uf]:e.SRC_ALPHA_SATURATE,[Lf]:e.DST_COLOR,[Df]:e.DST_ALPHA,[Pf]:e.ONE_MINUS_SRC_COLOR,[Cf]:e.ONE_MINUS_SRC_ALPHA,[yf]:e.ONE_MINUS_DST_COLOR,[Rf]:e.ONE_MINUS_DST_ALPHA,[wf]:e.CONSTANT_COLOR,[Af]:e.ONE_MINUS_CONSTANT_COLOR,[Tf]:e.CONSTANT_ALPHA,[bf]:e.ONE_MINUS_CONSTANT_ALPHA};function ot(O,re,ce,Te,oe,Q,Re,We,at,Qe){if(O===Dn){v===!0&&(ve(e.BLEND),v=!1);return}if(v===!1&&($(e.BLEND),v=!0),O!==ru){if(O!==p||Qe!==M){if((m!==Oi||x!==Oi)&&(e.blendEquation(e.FUNC_ADD),m=Oi,x=Oi),Qe)switch(O){case zo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ei:e.blendFunc(e.ONE,e.ONE);break;case Ms:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case xs:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case zo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ei:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ms:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xs:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,S=null,R=null,b=null,C.set(0,0,0),D=0,p=O,M=Qe}return}oe=oe||re,Q=Q||ce,Re=Re||Te,(re!==m||oe!==x)&&(e.blendEquationSeparate(et[re],et[oe]),m=re,x=oe),(ce!==E||Te!==S||Q!==R||Re!==b)&&(e.blendFuncSeparate(N[ce],N[Te],N[Q],N[Re]),E=ce,S=Te,R=Q,b=Re),(We.equals(C)===!1||at!==D)&&(e.blendColor(We.r,We.g,We.b,at),C.copy(We),D=at),p=O,M=!1}function se(O,re){O.side===Ct?ve(e.CULL_FACE):$(e.CULL_FACE);let ce=O.side===en;re&&(ce=!ce),ee(ce),O.blending===zo&&O.transparent===!1?ot(Dn):ot(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),o.setMask(O.colorWrite);const Te=O.stencilWrite;r.setTest(Te),Te&&(r.setMask(O.stencilWriteMask),r.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),r.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ge(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?$(e.SAMPLE_ALPHA_TO_COVERAGE):ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function ee(O){_!==O&&(O?e.frontFace(e.CW):e.frontFace(e.CCW),_=O)}function le(O){O!==ou?($(e.CULL_FACE),O!==A&&(O===_s?e.cullFace(e.BACK):O===au?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ve(e.CULL_FACE),A=O}function $e(O){O!==y&&(F&&e.lineWidth(O),y=O)}function ge(O,re,ce){O?($(e.POLYGON_OFFSET_FILL),(L!==re||U!==ce)&&(e.polygonOffset(re,ce),L=re,U=ce)):ve(e.POLYGON_OFFSET_FILL)}function pe(O){O?$(e.SCISSOR_TEST):ve(e.SCISSOR_TEST)}function ke(O){O===void 0&&(O=e.TEXTURE0+B-1),k!==O&&(e.activeTexture(O),k=O)}function Oe(O,re,ce){ce===void 0&&(k===null?ce=e.TEXTURE0+B-1:ce=k);let Te=Z[ce];Te===void 0&&(Te={type:void 0,texture:void 0},Z[ce]=Te),(Te.type!==O||Te.texture!==re)&&(k!==ce&&(e.activeTexture(ce),k=ce),e.bindTexture(O,re||K[O]),Te.type=O,Te.texture=re)}function P(){const O=Z[k];O!==void 0&&O.type!==void 0&&(e.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{e.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{e.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{e.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{e.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{e.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{e.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{e.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{e.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(O){Ue.equals(O)===!1&&(e.scissor(O.x,O.y,O.z,O.w),Ue.copy(O))}function De(O){Pe.equals(O)===!1&&(e.viewport(O.x,O.y,O.z,O.w),Pe.copy(O))}function Ce(O,re){let ce=l.get(re);ce===void 0&&(ce=new WeakMap,l.set(re,ce));let Te=ce.get(O);Te===void 0&&(Te=e.getUniformBlockIndex(re,O.name),ce.set(O,Te))}function ue(O,re){const Te=l.get(re).get(O);c.get(re)!==Te&&(e.uniformBlockBinding(re,Te,O.__bindingPointIndex),c.set(re,Te))}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},k=null,Z={},f={},d=new WeakMap,h=[],g=null,v=!1,p=null,m=null,E=null,S=null,x=null,R=null,b=null,C=new Ve(0,0,0),D=0,M=!1,_=null,A=null,y=null,L=null,U=null,Ue.set(0,0,e.canvas.width,e.canvas.height),Pe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),r.reset()}return{buffers:{color:o,depth:s,stencil:r},enable:$,disable:ve,bindFramebuffer:Ie,drawBuffers:Ae,useProgram:qe,setBlending:ot,setMaterial:se,setFlipSided:ee,setCullFace:le,setLineWidth:$e,setPolygonOffset:ge,setScissorTest:pe,activeTexture:ke,bindTexture:Oe,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:Ee,texImage3D:te,updateUBOMapping:Ce,uniformBlockBinding:ue,texStorage2D:ie,texStorage3D:ne,texSubImage2D:q,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:xe,scissor:fe,viewport:De,reset:ze}}function x1(e,t,n,i,a,o,s){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return h?new OffscreenCanvas(P,T):vu("canvas")}function v(P,T,V){let q=1;const j=Oe(P);if((j.width>V||j.height>V)&&(q=V/Math.max(j.width,j.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor(q*j.width),xe=Math.floor(q*j.height);f===void 0&&(f=g(Y,xe));const ie=T?g(Y,xe):f;return ie.width=Y,ie.height=xe,ie.getContext("2d").drawImage(P,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+xe+")."),ie}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){e.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(P,T,V,q,j=!1){if(P!==null){if(e[P]!==void 0)return e[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=T;if(T===e.RED&&(V===e.FLOAT&&(Y=e.R32F),V===e.HALF_FLOAT&&(Y=e.R16F),V===e.UNSIGNED_BYTE&&(Y=e.R8)),T===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(Y=e.R8UI),V===e.UNSIGNED_SHORT&&(Y=e.R16UI),V===e.UNSIGNED_INT&&(Y=e.R32UI),V===e.BYTE&&(Y=e.R8I),V===e.SHORT&&(Y=e.R16I),V===e.INT&&(Y=e.R32I)),T===e.RG&&(V===e.FLOAT&&(Y=e.RG32F),V===e.HALF_FLOAT&&(Y=e.RG16F),V===e.UNSIGNED_BYTE&&(Y=e.RG8)),T===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(Y=e.RG8UI),V===e.UNSIGNED_SHORT&&(Y=e.RG16UI),V===e.UNSIGNED_INT&&(Y=e.RG32UI),V===e.BYTE&&(Y=e.RG8I),V===e.SHORT&&(Y=e.RG16I),V===e.INT&&(Y=e.RG32I)),T===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),V===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),V===e.UNSIGNED_INT&&(Y=e.RGB32UI),V===e.BYTE&&(Y=e.RGB8I),V===e.SHORT&&(Y=e.RGB16I),V===e.INT&&(Y=e.RGB32I)),T===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),V===e.UNSIGNED_INT&&(Y=e.RGBA32UI),V===e.BYTE&&(Y=e.RGBA8I),V===e.SHORT&&(Y=e.RGBA16I),V===e.INT&&(Y=e.RGBA32I)),T===e.RGB&&(V===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),V===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),T===e.RGBA){const xe=j?tc:mt.getTransfer(q);V===e.FLOAT&&(Y=e.RGBA32F),V===e.HALF_FLOAT&&(Y=e.RGBA16F),V===e.UNSIGNED_BYTE&&(Y=xe===rt?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(P,T){let V;return P?T===null||T===ro||T===ao?V=e.DEPTH24_STENCIL8:T===Yn?V=e.DEPTH32F_STENCIL8:T===jo&&(V=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ro||T===ao?V=e.DEPTH_COMPONENT24:T===Yn?V=e.DEPTH_COMPONENT32F:T===jo&&(V=e.DEPTH_COMPONENT16),V}function R(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ai&&P.minFilter!==Si?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){const T=P.target;T.removeEventListener("dispose",b),D(T),T.isVideoTexture&&u.delete(T)}function C(P){const T=P.target;T.removeEventListener("dispose",C),_(T)}function D(P){const T=i.get(P);if(T.__webglInit===void 0)return;const V=P.source,q=d.get(V);if(q){const j=q[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(P),Object.keys(q).length===0&&d.delete(V)}i.remove(P)}function M(P){const T=i.get(P);e.deleteTexture(T.__webglTexture);const V=P.source,q=d.get(V);delete q[T.__cacheKey],s.memory.textures--}function _(P){const T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let j=0;j<T.__webglFramebuffer[q].length;j++)e.deleteFramebuffer(T.__webglFramebuffer[q][j]);else e.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)e.deleteFramebuffer(T.__webglFramebuffer[q]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=P.textures;for(let q=0,j=V.length;q<j;q++){const Y=i.get(V[q]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),s.memory.textures--),i.remove(V[q])}i.remove(P)}let A=0;function y(){A=0}function L(){const P=A;return P>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+a.maxTextures),A+=1,P}function U(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){const V=i.get(P);if(P.isVideoTexture&&pe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,P,T);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+T)}function F(P,T){const V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){K(V,P,T);return}n.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+T)}function z(P,T){const V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){K(V,P,T);return}n.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+T)}function I(P,T){const V=i.get(P);if(P.version>0&&V.__version!==P.version){$(V,P,T);return}n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+T)}const k={[Hf]:e.REPEAT,[Gf]:e.CLAMP_TO_EDGE,[Bf]:e.MIRRORED_REPEAT},Z={[Ai]:e.NEAREST,[zf]:e.NEAREST_MIPMAP_NEAREST,[Eo]:e.NEAREST_MIPMAP_LINEAR,[Si]:e.LINEAR,[ha]:e.LINEAR_MIPMAP_NEAREST,[qi]:e.LINEAR_MIPMAP_LINEAR},J={[Kf]:e.NEVER,[Yf]:e.ALWAYS,[qf]:e.LESS,[Hl]:e.LEQUAL,[Xf]:e.EQUAL,[Wf]:e.GEQUAL,[kf]:e.GREATER,[Vf]:e.NOTEQUAL};function Se(P,T){if(T.type===Yn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Si||T.magFilter===ha||T.magFilter===Eo||T.magFilter===qi||T.minFilter===Si||T.minFilter===ha||T.minFilter===Eo||T.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,k[T.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,k[T.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,k[T.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,Z[T.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ai||T.minFilter!==Eo&&T.minFilter!==qi||T.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ue(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));const q=T.source;let j=d.get(q);j===void 0&&(j={},d.set(q,j));const Y=U(T);if(Y!==P.__cacheKey){j[Y]===void 0&&(j[Y]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,V=!0),j[Y].usedTimes++;const xe=j[P.__cacheKey];xe!==void 0&&(j[P.__cacheKey].usedTimes--,xe.usedTimes===0&&M(T)),P.__cacheKey=Y,P.__webglTexture=j[Y].texture}return V}function Pe(P,T,V){return Math.floor(Math.floor(P/V)/T)}function Be(P,T,V,q){const Y=P.updateRanges;if(Y.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,V,q,T.data);else{Y.sort((te,fe)=>te.start-fe.start);let xe=0;for(let te=1;te<Y.length;te++){const fe=Y[xe],De=Y[te],Ce=fe.start+fe.count,ue=Pe(De.start,T.width,4),ze=Pe(fe.start,T.width,4);De.start<=Ce+1&&ue===ze&&Pe(De.start+De.count-1,T.width,4)===ue?fe.count=Math.max(fe.count,De.start+De.count-fe.start):(++xe,Y[xe]=De)}Y.length=xe+1;const ie=e.getParameter(e.UNPACK_ROW_LENGTH),ne=e.getParameter(e.UNPACK_SKIP_PIXELS),Ee=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let te=0,fe=Y.length;te<fe;te++){const De=Y[te],Ce=Math.floor(De.start/4),ue=Math.ceil(De.count/4),ze=Ce%T.width,O=Math.floor(Ce/T.width),re=ue,ce=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ze),e.pixelStorei(e.UNPACK_SKIP_ROWS,O),n.texSubImage2D(e.TEXTURE_2D,0,ze,O,re,ce,V,q,T.data)}P.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ie),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ee)}}function K(P,T,V){let q=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=e.TEXTURE_3D);const j=Ue(P,T),Y=T.source;n.bindTexture(q,P.__webglTexture,e.TEXTURE0+V);const xe=i.get(Y);if(Y.version!==xe.__version||j===!0){n.activeTexture(e.TEXTURE0+V);const ie=mt.getPrimaries(mt.workingColorSpace),ne=T.colorSpace===_i?null:mt.getPrimaries(T.colorSpace),Ee=T.colorSpace===_i||ie===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let te=v(T.image,!1,a.maxTextureSize);te=ke(T,te);const fe=o.convert(T.format,T.colorSpace),De=o.convert(T.type);let Ce=S(T.internalFormat,fe,De,T.colorSpace,T.isVideoTexture);Se(q,T);let ue;const ze=T.mipmaps,O=T.isVideoTexture!==!0,re=xe.__version===void 0||j===!0,ce=Y.dataReady,Te=R(T,te);if(T.isDepthTexture)Ce=x(T.format===$o,T.type),re&&(O?n.texStorage2D(e.TEXTURE_2D,1,Ce,te.width,te.height):n.texImage2D(e.TEXTURE_2D,0,Ce,te.width,te.height,0,fe,De,null));else if(T.isDataTexture)if(ze.length>0){O&&re&&n.texStorage2D(e.TEXTURE_2D,Te,Ce,ze[0].width,ze[0].height);for(let oe=0,Q=ze.length;oe<Q;oe++)ue=ze[oe],O?ce&&n.texSubImage2D(e.TEXTURE_2D,oe,0,0,ue.width,ue.height,fe,De,ue.data):n.texImage2D(e.TEXTURE_2D,oe,Ce,ue.width,ue.height,0,fe,De,ue.data);T.generateMipmaps=!1}else O?(re&&n.texStorage2D(e.TEXTURE_2D,Te,Ce,te.width,te.height),ce&&Be(T,te,fe,De)):n.texImage2D(e.TEXTURE_2D,0,Ce,te.width,te.height,0,fe,De,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&re&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Ce,ze[0].width,ze[0].height,te.depth);for(let oe=0,Q=ze.length;oe<Q;oe++)if(ue=ze[oe],T.format!==on)if(fe!==null)if(O){if(ce)if(T.layerUpdates.size>0){const Re=Es(ue.width,ue.height,T.format,T.type);for(const We of T.layerUpdates){const at=ue.data.subarray(We*Re/ue.data.BYTES_PER_ELEMENT,(We+1)*Re/ue.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,We,ue.width,ue.height,1,fe,at)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,ue.width,ue.height,te.depth,fe,ue.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,Ce,ue.width,ue.height,te.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ce&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,ue.width,ue.height,te.depth,fe,De,ue.data):n.texImage3D(e.TEXTURE_2D_ARRAY,oe,Ce,ue.width,ue.height,te.depth,0,fe,De,ue.data)}else{O&&re&&n.texStorage2D(e.TEXTURE_2D,Te,Ce,ze[0].width,ze[0].height);for(let oe=0,Q=ze.length;oe<Q;oe++)ue=ze[oe],T.format!==on?fe!==null?O?ce&&n.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,ue.width,ue.height,fe,ue.data):n.compressedTexImage2D(e.TEXTURE_2D,oe,Ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ce&&n.texSubImage2D(e.TEXTURE_2D,oe,0,0,ue.width,ue.height,fe,De,ue.data):n.texImage2D(e.TEXTURE_2D,oe,Ce,ue.width,ue.height,0,fe,De,ue.data)}else if(T.isDataArrayTexture)if(O){if(re&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Te,Ce,te.width,te.height,te.depth),ce)if(T.layerUpdates.size>0){const oe=Es(te.width,te.height,T.format,T.type);for(const Q of T.layerUpdates){const Re=te.data.subarray(Q*oe/te.data.BYTES_PER_ELEMENT,(Q+1)*oe/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Q,te.width,te.height,1,fe,De,Re)}T.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,De,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ce,te.width,te.height,te.depth,0,fe,De,te.data);else if(T.isData3DTexture)O?(re&&n.texStorage3D(e.TEXTURE_3D,Te,Ce,te.width,te.height,te.depth),ce&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,De,te.data)):n.texImage3D(e.TEXTURE_3D,0,Ce,te.width,te.height,te.depth,0,fe,De,te.data);else if(T.isFramebufferTexture){if(re)if(O)n.texStorage2D(e.TEXTURE_2D,Te,Ce,te.width,te.height);else{let oe=te.width,Q=te.height;for(let Re=0;Re<Te;Re++)n.texImage2D(e.TEXTURE_2D,Re,Ce,oe,Q,0,fe,De,null),oe>>=1,Q>>=1}}else if(ze.length>0){if(O&&re){const oe=Oe(ze[0]);n.texStorage2D(e.TEXTURE_2D,Te,Ce,oe.width,oe.height)}for(let oe=0,Q=ze.length;oe<Q;oe++)ue=ze[oe],O?ce&&n.texSubImage2D(e.TEXTURE_2D,oe,0,0,fe,De,ue):n.texImage2D(e.TEXTURE_2D,oe,Ce,fe,De,ue);T.generateMipmaps=!1}else if(O){if(re){const oe=Oe(te);n.texStorage2D(e.TEXTURE_2D,Te,Ce,oe.width,oe.height)}ce&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,De,te)}else n.texImage2D(e.TEXTURE_2D,0,Ce,fe,De,te);p(T)&&m(q),xe.__version=Y.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function $(P,T,V){if(T.image.length!==6)return;const q=Ue(P,T),j=T.source;n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+V);const Y=i.get(j);if(j.version!==Y.__version||q===!0){n.activeTexture(e.TEXTURE0+V);const xe=mt.getPrimaries(mt.workingColorSpace),ie=T.colorSpace===_i?null:mt.getPrimaries(T.colorSpace),ne=T.colorSpace===_i||xe===ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,te=T.image[0]&&T.image[0].isDataTexture,fe=[];for(let Q=0;Q<6;Q++)!Ee&&!te?fe[Q]=v(T.image[Q],!0,a.maxCubemapSize):fe[Q]=te?T.image[Q].image:T.image[Q],fe[Q]=ke(T,fe[Q]);const De=fe[0],Ce=o.convert(T.format,T.colorSpace),ue=o.convert(T.type),ze=S(T.internalFormat,Ce,ue,T.colorSpace),O=T.isVideoTexture!==!0,re=Y.__version===void 0||q===!0,ce=j.dataReady;let Te=R(T,De);Se(e.TEXTURE_CUBE_MAP,T);let oe;if(Ee){O&&re&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Te,ze,De.width,De.height);for(let Q=0;Q<6;Q++){oe=fe[Q].mipmaps;for(let Re=0;Re<oe.length;Re++){const We=oe[Re];T.format!==on?Ce!==null?O?ce&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,0,0,We.width,We.height,Ce,We.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,ze,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ce&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,0,0,We.width,We.height,Ce,ue,We.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,ze,We.width,We.height,0,Ce,ue,We.data)}}}else{if(oe=T.mipmaps,O&&re){oe.length>0&&Te++;const Q=Oe(fe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Te,ze,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(te){O?ce&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,fe[Q].width,fe[Q].height,Ce,ue,fe[Q].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ze,fe[Q].width,fe[Q].height,0,Ce,ue,fe[Q].data);for(let Re=0;Re<oe.length;Re++){const at=oe[Re].image[Q].image;O?ce&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,0,0,at.width,at.height,Ce,ue,at.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,ze,at.width,at.height,0,Ce,ue,at.data)}}else{O?ce&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ce,ue,fe[Q]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ze,Ce,ue,fe[Q]);for(let Re=0;Re<oe.length;Re++){const We=oe[Re];O?ce&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,0,0,Ce,ue,We.image[Q]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,ze,Ce,ue,We.image[Q])}}}p(T)&&m(e.TEXTURE_CUBE_MAP),Y.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ve(P,T,V,q,j,Y){const xe=o.convert(V.format,V.colorSpace),ie=o.convert(V.type),ne=S(V.internalFormat,xe,ie,V.colorSpace),Ee=i.get(T),te=i.get(V);if(te.__renderTarget=T,!Ee.__hasExternalTextures){const fe=Math.max(1,T.width>>Y),De=Math.max(1,T.height>>Y);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,Y,ne,fe,De,T.depth,0,xe,ie,null):n.texImage2D(j,Y,ne,fe,De,0,xe,ie,null)}n.bindFramebuffer(e.FRAMEBUFFER,P),ge(T)?r.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,j,te.__webglTexture,0,$e(T)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,q,j,te.__webglTexture,Y),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(P,T,V){if(e.bindRenderbuffer(e.RENDERBUFFER,P),T.depthBuffer){const q=T.depthTexture,j=q&&q.isDepthTexture?q.type:null,Y=x(T.stencilBuffer,j),xe=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=$e(T);ge(T)?r.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie,Y,T.width,T.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,Y,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,Y,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,P)}else{const q=T.textures;for(let j=0;j<q.length;j++){const Y=q[j],xe=o.convert(Y.format,Y.colorSpace),ie=o.convert(Y.type),ne=S(Y.internalFormat,xe,ie,Y.colorSpace),Ee=$e(T);V&&ge(T)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee,ne,T.width,T.height):ge(T)?r.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee,ne,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,ne,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ae(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const j=q.__webglTexture,Y=$e(T);if(T.depthTexture.format===Sr)ge(T)?r.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(T.depthTexture.format===$o)ge(T)?r.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function qe(P){const T=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){const j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",j)};q.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const q=P.texture.mipmaps;q&&q.length>0?Ae(T.__webglFramebuffer[0],P):Ae(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=e.createRenderbuffer(),Ie(T.__webglDepthbuffer[q],P,!1);else{const j=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Y)}}else{const q=P.texture.mipmaps;if(q&&q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),Ie(T.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Y)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function et(P,T,V){const q=i.get(P);T!==void 0&&ve(q.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&qe(P)}function N(P){const T=P.texture,V=i.get(P),q=i.get(T);P.addEventListener("dispose",C);const j=P.textures,Y=P.isWebGLCubeRenderTarget===!0,xe=j.length>1;if(xe||(q.__webglTexture===void 0&&(q.__webglTexture=e.createTexture()),q.__version=T.version,s.memory.textures++),Y){V.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[ie]=[];for(let ne=0;ne<T.mipmaps.length;ne++)V.__webglFramebuffer[ie][ne]=e.createFramebuffer()}else V.__webglFramebuffer[ie]=e.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)V.__webglFramebuffer[ie]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(xe)for(let ie=0,ne=j.length;ie<ne;ie++){const Ee=i.get(j[ie]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=e.createTexture(),s.memory.textures++)}if(P.samples>0&&ge(P)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ie=0;ie<j.length;ie++){const ne=j[ie];V.__webglColorRenderbuffer[ie]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[ie]);const Ee=o.convert(ne.format,ne.colorSpace),te=o.convert(ne.type),fe=S(ne.internalFormat,Ee,te,ne.colorSpace,P.isXRRenderTarget===!0),De=$e(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,De,fe,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,V.__webglColorRenderbuffer[ie])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),Ie(V.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),Se(e.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps&&T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)ve(V.__webglFramebuffer[ie][ne],P,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ne);else ve(V.__webglFramebuffer[ie],P,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);p(T)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(xe){for(let ie=0,ne=j.length;ie<ne;ie++){const Ee=j[ie],te=i.get(Ee);let fe=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(fe,te.__webglTexture),Se(fe,Ee),ve(V.__webglFramebuffer,P,Ee,e.COLOR_ATTACHMENT0+ie,fe,0),p(Ee)&&m(fe)}n.unbindTexture()}else{let ie=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ie,q.__webglTexture),Se(ie,T),T.mipmaps&&T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)ve(V.__webglFramebuffer[ne],P,T,e.COLOR_ATTACHMENT0,ie,ne);else ve(V.__webglFramebuffer,P,T,e.COLOR_ATTACHMENT0,ie,0);p(T)&&m(ie),n.unbindTexture()}P.depthBuffer&&qe(P)}function ot(P){const T=P.textures;for(let V=0,q=T.length;V<q;V++){const j=T[V];if(p(j)){const Y=E(P),xe=i.get(j).__webglTexture;n.bindTexture(Y,xe),m(Y),n.unbindTexture()}}}const se=[],ee=[];function le(P){if(P.samples>0){if(ge(P)===!1){const T=P.textures,V=P.width,q=P.height;let j=e.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(P),ie=T.length>1;if(ie)for(let Ee=0;Ee<T.length;Ee++)n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);const ne=P.texture.mipmaps;ne&&ne.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),ie){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Ee]);const te=i.get(T[Ee]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,te,0)}e.blitFramebuffer(0,0,V,q,0,0,V,q,j,e.NEAREST),c===!0&&(se.length=0,ee.length=0,se.push(e.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.resolveDepthBuffer===!1&&(se.push(Y),ee.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ee)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ie)for(let Ee=0;Ee<T.length;Ee++){n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Ee]);const te=i.get(T[Ee]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,te,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function $e(P){return Math.min(a.maxSamples,P.samples)}function ge(P){const T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(P){const T=s.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ke(P,T){const V=P.colorSpace,q=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==aa&&V!==_i&&(mt.getTransfer(V)===rt?(q!==on||j!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=y,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=I,this.rebindTextures=et,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ge}function M1(e,t){function n(i,a=_i){let o;const s=mt.getTransfer(a);if(i===Jn)return e.UNSIGNED_BYTE;if(i===Wl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===jf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Qf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jf)return e.BYTE;if(i===eu)return e.SHORT;if(i===jo)return e.UNSIGNED_SHORT;if(i===Yl)return e.INT;if(i===ro)return e.UNSIGNED_INT;if(i===Yn)return e.FLOAT;if(i===Pn)return e.HALF_FLOAT;if(i===tu)return e.ALPHA;if(i===nu)return e.RGB;if(i===on)return e.RGBA;if(i===Sr)return e.DEPTH_COMPONENT;if(i===$o)return e.DEPTH_STENCIL;if(i===Kl)return e.RED;if(i===$l)return e.RED_INTEGER;if(i===iu)return e.RG;if(i===Zl)return e.RG_INTEGER;if(i===jl)return e.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===va)if(s===rt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===pa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===pa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wr||i===Xr||i===qr||i===Yr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Wr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kr||i===$r||i===Zr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Kr||i===$r)return s===rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Zr)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jr||i===Qr||i===Jr||i===es||i===ts||i===ns||i===is||i===os||i===as||i===rs||i===ss||i===ls||i===cs||i===fs)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===jr)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qr)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jr)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===es)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ts)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ns)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===is)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===os)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===as)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rs)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ss)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ls)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cs)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fs)return s===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===us||i===ds||i===hs)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===us)return s===rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ds)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hs)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ps||i===ms||i===gs||i===vs)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===ps)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ms)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gs)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vs)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class b1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new ql(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new vt({vertexShader:S1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new pt(new ra(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T1 extends _f{constructor(t,n){super();const i=this;let a=null,o=1,s=null,r="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",p=new b1,m={},E=n.getContextAttributes();let S=null,x=null;const R=[],b=[],C=new it;let D=null;const M=new Qi;M.viewport=new kt;const _=new Qi;_.viewport=new kt;const A=[M,_],y=new xf;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let $=R[K];return $===void 0&&($=new da,R[K]=$),$.getTargetRaySpace()},this.getControllerGrip=function(K){let $=R[K];return $===void 0&&($=new da,R[K]=$),$.getGripSpace()},this.getHand=function(K){let $=R[K];return $===void 0&&($=new da,R[K]=$),$.getHandSpace()};function B(K){const $=b.indexOf(K.inputSource);if($===-1)return;const ve=R[$];ve!==void 0&&(ve.update(K.inputSource,K.frame,l||s),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){a.removeEventListener("select",B),a.removeEventListener("selectstart",B),a.removeEventListener("selectend",B),a.removeEventListener("squeeze",B),a.removeEventListener("squeezestart",B),a.removeEventListener("squeezeend",B),a.removeEventListener("end",F),a.removeEventListener("inputsourceschange",z);for(let K=0;K<R.length;K++){const $=b[K];$!==null&&(b[K]=null,R[K].disconnect($))}L=null,U=null,p.reset();for(const K in m)delete m[K];t.setRenderTarget(S),h=null,d=null,f=null,a=null,x=null,Be.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(a,n)),f},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(S=t.getRenderTarget(),a.addEventListener("select",B),a.addEventListener("selectstart",B),a.addEventListener("selectend",B),a.addEventListener("squeeze",B),a.addEventListener("squeezestart",B),a.addEventListener("squeezeend",B),a.addEventListener("end",F),a.addEventListener("inputsourceschange",z),E.xrCompatible!==!0&&await n.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ie=null,Ae=null;E.depth&&(Ae=E.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ve=E.stencil?$o:Sr,Ie=E.stencil?ao:ro);const qe={colorFormat:n.RGBA8,depthFormat:Ae,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(qe),a.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new an(d.textureWidth,d.textureHeight,{format:on,type:Jn,depthTexture:new Gl(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ve={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(a,n,ve),a.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new an(h.framebufferWidth,h.framebufferHeight,{format:on,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await a.requestReferenceSpace(r),Be.setContext(a),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(K){for(let $=0;$<K.removed.length;$++){const ve=K.removed[$],Ie=b.indexOf(ve);Ie>=0&&(b[Ie]=null,R[Ie].disconnect(ve))}for(let $=0;$<K.added.length;$++){const ve=K.added[$];let Ie=b.indexOf(ve);if(Ie===-1){for(let qe=0;qe<R.length;qe++)if(qe>=b.length){b.push(ve),Ie=qe;break}else if(b[qe]===null){b[qe]=ve,Ie=qe;break}if(Ie===-1)break}const Ae=R[Ie];Ae&&Ae.connect(ve)}}const I=new he,k=new he;function Z(K,$,ve){I.setFromMatrixPosition($.matrixWorld),k.setFromMatrixPosition(ve.matrixWorld);const Ie=I.distanceTo(k),Ae=$.projectionMatrix.elements,qe=ve.projectionMatrix.elements,et=Ae[14]/(Ae[10]-1),N=Ae[14]/(Ae[10]+1),ot=(Ae[9]+1)/Ae[5],se=(Ae[9]-1)/Ae[5],ee=(Ae[8]-1)/Ae[0],le=(qe[8]+1)/qe[0],$e=et*ee,ge=et*le,pe=Ie/(-ee+le),ke=pe*-ee;if($.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ke),K.translateZ(pe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ae[10]===-1)K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Oe=et+pe,P=N+pe,T=$e-ke,V=ge+(Ie-ke),q=ot*N/P*Oe,j=se*N/P*Oe;K.projectionMatrix.makePerspective(T,V,q,j,Oe,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,$){$===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices($.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let $=K.near,ve=K.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),y.near=_.near=M.near=$,y.far=_.far=M.far=ve,(L!==y.near||U!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,U=y.far),y.layers.mask=K.layers.mask|6,M.layers.mask=y.layers.mask&3,_.layers.mask=y.layers.mask&5;const Ie=K.parent,Ae=y.cameras;J(y,Ie);for(let qe=0;qe<Ae.length;qe++)J(Ae[qe],Ie);Ae.length===2?Z(y,M,_):y.projectionMatrix.copy(M.projectionMatrix),Se(K,y,Ie)};function Se(K,$,ve){ve===null?K.matrix.copy($.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply($.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Mf*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(y)},this.getCameraTexture=function(K){return m[K]};let Ue=null;function Pe(K,$){if(u=$.getViewerPose(l||s),g=$,u!==null){const ve=u.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let Ie=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,Ie=!0);for(let N=0;N<ve.length;N++){const ot=ve[N];let se=null;if(h!==null)se=h.getViewport(ot);else{const le=f.getViewSubImage(d,ot);se=le.viewport,N===0&&(t.setRenderTargetTextures(x,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(x))}let ee=A[N];ee===void 0&&(ee=new Qi,ee.layers.enable(N),ee.viewport=new kt,A[N]=ee),ee.matrix.fromArray(ot.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ot.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(se.x,se.y,se.width,se.height),N===0&&(y.matrix.copy(ee.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Ie===!0&&y.cameras.push(ee)}const Ae=a.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const N=f.getDepthInformation(ve[0]);N&&N.isValid&&N.texture&&p.init(N,a.renderState)}if(Ae&&Ae.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let N=0;N<ve.length;N++){const ot=ve[N].camera;if(ot){let se=m[ot];se||(se=new ql,m[ot]=se);const ee=f.getCameraImage(ot);se.sourceTexture=ee}}}}for(let ve=0;ve<R.length;ve++){const Ie=b[ve],Ae=R[ve];Ie!==null&&Ae!==void 0&&Ae.update(Ie,$,l||s)}Ue&&Ue(K,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const Be=new Sc;Be.setAnimationLoop(Pe),this.setAnimationLoop=function(K){Ue=K},this.dispose=function(){}}}const Gn=new Er,A1=new Bt;function w1(e,t){function n(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Jl(e)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function a(p,m,E,S,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),f(p,m)):m.isMeshPhongMaterial?(o(p,m),u(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,x)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(s(p,m),m.isLineDashedMaterial&&r(p,m)):m.isPointsMaterial?c(p,m,E,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const E=t.get(m),S=E.envMap,x=E.envMapRotation;S&&(p.envMap.value=S,Gn.copy(x),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),p.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Gn)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform))}function s(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform))}function r(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,E,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=S*.5,m.map&&(p.map.value=m.map,n(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,E){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const E=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function R1(e,t,n,i){let a={},o={},s=[];const r=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){const x=S.program;i.uniformBlockBinding(E,x)}function l(E,S){let x=a[E.id];x===void 0&&(g(E),x=u(E),a[E.id]=x,E.addEventListener("dispose",p));const R=S.program;i.updateUBOMapping(E,R);const b=t.render.frame;o[E.id]!==b&&(d(E),o[E.id]=b)}function u(E){const S=f();E.__bindingPointIndex=S;const x=e.createBuffer(),R=E.__size,b=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,R,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,S,x),x}function f(){for(let E=0;E<r;E++)if(s.indexOf(E)===-1)return s.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const S=a[E.id],x=E.uniforms,R=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let b=0,C=x.length;b<C;b++){const D=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,_=D.length;M<_;M++){const A=D[M];if(h(A,b,M,R)===!0){const y=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let B=0;B<L.length;B++){const F=L[B],z=v(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,e.bufferSubData(e.UNIFORM_BUFFER,y+U,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,U),U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,y,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(E,S,x,R){const b=E.value,C=S+"_"+x;if(R[C]===void 0)return typeof b=="number"||typeof b=="boolean"?R[C]=b:R[C]=b.clone(),!0;{const D=R[C];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return R[C]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function g(E){const S=E.uniforms;let x=0;const R=16;for(let C=0,D=S.length;C<D;C++){const M=Array.isArray(S[C])?S[C]:[S[C]];for(let _=0,A=M.length;_<A;_++){const y=M[_],L=Array.isArray(y.value)?y.value:[y.value];for(let U=0,B=L.length;U<B;U++){const F=L[U],z=v(F),I=x%R,k=I%z.boundary,Z=I+k;x+=k,Z!==0&&R-Z<z.storage&&(x+=R-Z),y.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=x,x+=z.storage}}}const b=x%R;return b>0&&(x+=R-b),E.__size=x,E.__cache={},this}function v(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function p(E){const S=E.target;S.removeEventListener("dispose",p);const x=s.indexOf(S.__bindingPointIndex);s.splice(x,1),e.deleteBuffer(a[S.id]),delete a[S.id],delete o[S.id]}function m(){for(const E in a)e.deleteBuffer(a[E]);s=[],a={},o={}}return{bind:c,update:l,dispose:m}}class y1{constructor(t={}){const{canvas:n=mf(),context:i=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=s;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const E=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let R=!1;this._outputColorSpace=Qn;let b=0,C=0,D=null,M=-1,_=null;const A=new kt,y=new kt;let L=null;const U=new Ve(0);let B=0,F=n.width,z=n.height,I=1,k=null,Z=null;const J=new kt(0,0,F,z),Se=new kt(0,0,F,z);let Ue=!1;const Pe=new Mr;let Be=!1,K=!1;const $=new Bt,ve=new he,Ie=new kt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function et(){return D===null?I:1}let N=i;function ot(w,G){return n.getContext(w,G)}try{const w={alpha:!0,depth:a,stencil:o,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${gf}`),n.addEventListener("webglcontextlost",ce,!1),n.addEventListener("webglcontextrestored",Te,!1),n.addEventListener("webglcontextcreationerror",oe,!1),N===null){const G="webgl2";if(N=ot(G,w),N===null)throw ot(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let se,ee,le,$e,ge,pe,ke,Oe,P,T,V,q,j,Y,xe,ie,ne,Ee,te,fe,De,Ce,ue,ze;function O(){se=new Bp(N),se.init(),Ce=new M1(N,se),ee=new Dp(N,se,t,Ce),le=new _1(N,se),ee.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),$e=new zp(N),ge=new a1,pe=new x1(N,se,le,ge,ee,Ce,$e),ke=new Up(x),Oe=new Op(x),P=new Yu(N),ue=new Cp(N,P),T=new Gp(N,P,$e,ue),V=new kp(N,T,P,$e),te=new Vp(N,ee,pe),ie=new Lp(ge),q=new o1(x,ke,Oe,se,ee,ue,ie),j=new w1(x,ge),Y=new s1,xe=new h1(se),Ee=new yp(x,ke,Oe,le,V,h,c),ne=new g1(x,V,ee),ze=new R1(N,$e,ee,le),fe=new Pp(N,se,$e),De=new Hp(N,se,$e),$e.programs=q.programs,x.capabilities=ee,x.extensions=se,x.properties=ge,x.renderLists=Y,x.shadowMap=ne,x.state=le,x.info=$e}O();const re=new T1(x,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(w){w!==void 0&&(I=w,this.setSize(F,z,!1))},this.getSize=function(w){return w.set(F,z)},this.setSize=function(w,G,W=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,z=G,n.width=Math.floor(w*I),n.height=Math.floor(G*I),W===!0&&(n.style.width=w+"px",n.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(F*I,z*I).floor()},this.setDrawingBufferSize=function(w,G,W){F=w,z=G,I=W,n.width=Math.floor(w*W),n.height=Math.floor(G*W),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(J)},this.setViewport=function(w,G,W,X){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,G,W,X),le.viewport(A.copy(J).multiplyScalar(I).round())},this.getScissor=function(w){return w.copy(Se)},this.setScissor=function(w,G,W,X){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,G,W,X),le.scissor(y.copy(Se).multiplyScalar(I).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(w){le.setScissorTest(Ue=w)},this.setOpaqueSort=function(w){k=w},this.setTransparentSort=function(w){Z=w},this.getClearColor=function(w){return w.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,W=!0){let X=0;if(w){let H=!1;if(D!==null){const ae=D.texture.format;H=ae===jl||ae===Zl||ae===$l}if(H){const ae=D.texture.type,_e=ae===Jn||ae===ro||ae===jo||ae===ao||ae===Wl||ae===Xl,we=Ee.getClearColor(),be=Ee.getClearAlpha(),Ge=we.r,He=we.g,Le=we.b;_e?(g[0]=Ge,g[1]=He,g[2]=Le,g[3]=be,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Ge,v[1]=He,v[2]=Le,v[3]=be,N.clearBufferiv(N.COLOR,0,v))}else X|=N.COLOR_BUFFER_BIT}G&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ce,!1),n.removeEventListener("webglcontextrestored",Te,!1),n.removeEventListener("webglcontextcreationerror",oe,!1),Ee.dispose(),Y.dispose(),xe.dispose(),ge.dispose(),ke.dispose(),Oe.dispose(),V.dispose(),ue.dispose(),ze.dispose(),q.dispose(),re.dispose(),re.removeEventListener("sessionstart",sn),re.removeEventListener("sessionend",Or),Fn.stop()};function ce(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=$e.autoReset,G=ne.enabled,W=ne.autoUpdate,X=ne.needsUpdate,H=ne.type;O(),$e.autoReset=w,ne.enabled=G,ne.autoUpdate=W,ne.needsUpdate=X,ne.type=H}function oe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){const G=w.target;G.removeEventListener("dispose",Q),Re(G)}function Re(w){We(w),ge.remove(w)}function We(w){const G=ge.get(w).programs;G!==void 0&&(G.forEach(function(W){q.releaseProgram(W)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,W,X,H,ae){G===null&&(G=Ae);const _e=H.isMesh&&H.matrixWorld.determinant()<0,we=cf(w,G,W,X,H);le.setMaterial(X,_e);let be=W.index,Ge=1;if(X.wireframe===!0){if(be=T.getWireframeAttribute(W),be===void 0)return;Ge=2}const He=W.drawRange,Le=W.attributes.position;let Ke=He.start*Ge,tt=(He.start+He.count)*Ge;ae!==null&&(Ke=Math.max(Ke,ae.start*Ge),tt=Math.min(tt,(ae.start+ae.count)*Ge)),be!==null?(Ke=Math.max(Ke,0),tt=Math.min(tt,be.count)):Le!=null&&(Ke=Math.max(Ke,0),tt=Math.min(tt,Le.count));const dt=tt-Ke;if(dt<0||dt===1/0)return;ue.setup(H,X,we,W,be);let st,nt=fe;if(be!==null&&(st=P.get(be),nt=De,nt.setIndex(st)),H.isMesh)X.wireframe===!0?(le.setLineWidth(X.wireframeLinewidth*et()),nt.setMode(N.LINES)):nt.setMode(N.TRIANGLES);else if(H.isLine){let Ne=X.linewidth;Ne===void 0&&(Ne=1),le.setLineWidth(Ne*et()),H.isLineSegments?nt.setMode(N.LINES):H.isLineLoop?nt.setMode(N.LINE_LOOP):nt.setMode(N.LINE_STRIP)}else H.isPoints?nt.setMode(N.POINTS):H.isSprite&&nt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ha("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))nt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ne=H._multiDrawStarts,lt=H._multiDrawCounts,Ze=H._multiDrawCount,qt=be?P.get(be).bytesPerElement:1,si=ge.get(X).currentProgram.getUniforms();for(let Yt=0;Yt<Ze;Yt++)si.setValue(N,"_gl_DrawID",Yt),nt.render(Ne[Yt]/qt,lt[Yt])}else if(H.isInstancedMesh)nt.renderInstances(Ke,dt,H.count);else if(W.isInstancedBufferGeometry){const Ne=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,lt=Math.min(W.instanceCount,Ne);nt.renderInstances(Ke,dt,lt)}else nt.render(Ke,dt)};function at(w,G,W){w.transparent===!0&&w.side===Ct&&w.forceSinglePass===!1?(w.side=en,w.needsUpdate=!0,So(w,G,W),w.side=yi,w.needsUpdate=!0,So(w,G,W),w.side=Ct):So(w,G,W)}this.compile=function(w,G,W=null){W===null&&(W=w),m=xe.get(W),m.init(G),S.push(m),W.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),w!==W&&w.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const X=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ae=H.material;if(ae)if(Array.isArray(ae))for(let _e=0;_e<ae.length;_e++){const we=ae[_e];at(we,W,H),X.add(we)}else at(ae,W,H),X.add(ae)}),m=S.pop(),X},this.compileAsync=function(w,G,W=null){const X=this.compile(w,G,W);return new Promise(H=>{function ae(){if(X.forEach(function(_e){ge.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){H(w);return}setTimeout(ae,10)}se.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Qe=null;function pn(w){Qe&&Qe(w)}function sn(){Fn.stop()}function Or(){Fn.start()}const Fn=new Sc;Fn.setAnimationLoop(pn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(w){Qe=w,re.setAnimationLoop(w),w===null?Fn.stop():Fn.start()},re.addEventListener("sessionstart",sn),re.addEventListener("sessionend",Or),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(G),G=re.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,G,D),m=xe.get(w,S.length),m.init(G),S.push(m),$.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Pe.setFromProjectionMatrix($,kr,G.reversedDepth),K=this.localClippingEnabled,Be=ie.init(this.clippingPlanes,K),p=Y.get(w,E.length),p.init(),E.push(p),re.enabled===!0&&re.isPresenting===!0){const ae=x.xr.getDepthSensingMesh();ae!==null&&fa(ae,G,-1/0,x.sortObjects)}fa(w,G,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(k,Z),qe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,qe&&Ee.addToRenderList(p,w),this.info.render.frame++,Be===!0&&ie.beginShadows();const W=m.state.shadowsArray;ne.render(W,w,G),Be===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,H=p.transmissive;if(m.setupLights(),G.isArrayCamera){const ae=G.cameras;if(H.length>0)for(let _e=0,we=ae.length;_e<we;_e++){const be=ae[_e];Gr(X,H,w,be)}qe&&Ee.render(w);for(let _e=0,we=ae.length;_e<we;_e++){const be=ae[_e];Br(p,w,be,be.viewport)}}else H.length>0&&Gr(X,H,w,G),qe&&Ee.render(w),Br(p,w,G);D!==null&&C===0&&(pe.updateMultisampleRenderTarget(D),pe.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(x,w,G),ue.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(m=S[S.length-1],Be===!0&&ie.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function fa(w,G,W,X){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Pe.intersectsSprite(w)){X&&Ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4($);const _e=V.update(w),we=w.material;we.visible&&p.push(w,_e,we,W,Ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Pe.intersectsObject(w))){const _e=V.update(w),we=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ie.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ie.copy(_e.boundingSphere.center)),Ie.applyMatrix4(w.matrixWorld).applyMatrix4($)),Array.isArray(we)){const be=_e.groups;for(let Ge=0,He=be.length;Ge<He;Ge++){const Le=be[Ge],Ke=we[Le.materialIndex];Ke&&Ke.visible&&p.push(w,_e,Ke,W,Ie.z,Le)}}else we.visible&&p.push(w,_e,we,W,Ie.z,null)}}const ae=w.children;for(let _e=0,we=ae.length;_e<we;_e++)fa(ae[_e],G,W,X)}function Br(w,G,W,X){const H=w.opaque,ae=w.transmissive,_e=w.transparent;m.setupLightsView(W),Be===!0&&ie.setGlobalState(x.clippingPlanes,W),X&&le.viewport(A.copy(X)),H.length>0&&Mo(H,G,W),ae.length>0&&Mo(ae,G,W),_e.length>0&&Mo(_e,G,W),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Gr(w,G,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new an(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Pn:Jn,minFilter:qi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const ae=m.state.transmissionRenderTarget[X.id],_e=X.viewport||A;ae.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);const we=x.getRenderTarget(),be=x.getActiveCubeFace(),Ge=x.getActiveMipmapLevel();x.setRenderTarget(ae),x.getClearColor(U),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),qe&&Ee.render(W);const He=x.toneMapping;x.toneMapping=bn;const Le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),Be===!0&&ie.setGlobalState(x.clippingPlanes,X),Mo(w,W,X),pe.updateMultisampleRenderTarget(ae),pe.updateRenderTargetMipmap(ae),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let tt=0,dt=G.length;tt<dt;tt++){const st=G[tt],nt=st.object,Ne=st.geometry,lt=st.material,Ze=st.group;if(lt.side===Ct&&nt.layers.test(X.layers)){const qt=lt.side;lt.side=en,lt.needsUpdate=!0,Hr(nt,W,X,Ne,lt,Ze),lt.side=qt,lt.needsUpdate=!0,Ke=!0}}Ke===!0&&(pe.updateMultisampleRenderTarget(ae),pe.updateRenderTargetMipmap(ae))}x.setRenderTarget(we,be,Ge),x.setClearColor(U,B),Le!==void 0&&(X.viewport=Le),x.toneMapping=He}function Mo(w,G,W){const X=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ae=w.length;H<ae;H++){const _e=w[H],we=_e.object,be=_e.geometry,Ge=_e.group;let He=_e.material;He.allowOverride===!0&&X!==null&&(He=X),we.layers.test(W.layers)&&Hr(we,G,W,be,He,Ge)}}function Hr(w,G,W,X,H,ae){w.onBeforeRender(x,G,W,X,H,ae),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(x,G,W,X,w,ae),H.transparent===!0&&H.side===Ct&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,x.renderBufferDirect(W,G,X,H,w,ae),H.side=yi,H.needsUpdate=!0,x.renderBufferDirect(W,G,X,H,w,ae),H.side=Ct):x.renderBufferDirect(W,G,X,H,w,ae),w.onAfterRender(x,G,W,X,H,ae)}function So(w,G,W){G.isScene!==!0&&(G=Ae);const X=ge.get(w),H=m.state.lights,ae=m.state.shadowsArray,_e=H.state.version,we=q.getParameters(w,H.state,ae,G,W),be=q.getProgramCacheKey(we);let Ge=X.programs;X.environment=w.isMeshStandardMaterial?G.environment:null,X.fog=G.fog,X.envMap=(w.isMeshStandardMaterial?Oe:ke).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",Q),Ge=new Map,X.programs=Ge);let He=Ge.get(be);if(He!==void 0){if(X.currentProgram===He&&X.lightsStateVersion===_e)return Vr(w,we),He}else we.uniforms=q.getUniforms(w),w.onBeforeCompile(we,x),He=q.acquireProgram(we,be),Ge.set(be,He),X.uniforms=we.uniforms;const Le=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Le.clippingPlanes=ie.uniform),Vr(w,we),X.needsLights=uf(w),X.lightsStateVersion=_e,X.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.lightProbe.value=H.state.probe,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.directionalShadowMap.value=H.state.directionalShadowMap,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotShadowMap.value=H.state.spotShadowMap,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMap.value=H.state.pointShadowMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=He,X.uniformsList=null,He}function zr(w){if(w.uniformsList===null){const G=w.currentProgram.getUniforms();w.uniformsList=Vo.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Vr(w,G){const W=ge.get(w);W.outputColorSpace=G.outputColorSpace,W.batching=G.batching,W.batchingColor=G.batchingColor,W.instancing=G.instancing,W.instancingColor=G.instancingColor,W.instancingMorph=G.instancingMorph,W.skinning=G.skinning,W.morphTargets=G.morphTargets,W.morphNormals=G.morphNormals,W.morphColors=G.morphColors,W.morphTargetsCount=G.morphTargetsCount,W.numClippingPlanes=G.numClippingPlanes,W.numIntersection=G.numClipIntersection,W.vertexAlphas=G.vertexAlphas,W.vertexTangents=G.vertexTangents,W.toneMapping=G.toneMapping}function cf(w,G,W,X,H){G.isScene!==!0&&(G=Ae),pe.resetTextureUnits();const ae=G.fog,_e=X.isMeshStandardMaterial?G.environment:null,we=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:aa,be=(X.isMeshStandardMaterial?Oe:ke).get(X.envMap||_e),Ge=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,tt=!!W.morphAttributes.color;let dt=bn;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(dt=x.toneMapping);const st=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nt=st!==void 0?st.length:0,Ne=ge.get(X),lt=m.state.lights;if(Be===!0&&(K===!0||w!==_)){const Ut=w===_&&X.id===M;ie.setState(X,w,Ut)}let Ze=!1;X.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==lt.state.version||Ne.outputColorSpace!==we||H.isBatchedMesh&&Ne.batching===!1||!H.isBatchedMesh&&Ne.batching===!0||H.isBatchedMesh&&Ne.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ne.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ne.instancing===!1||!H.isInstancedMesh&&Ne.instancing===!0||H.isSkinnedMesh&&Ne.skinning===!1||!H.isSkinnedMesh&&Ne.skinning===!0||H.isInstancedMesh&&Ne.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ne.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ne.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ne.instancingMorph===!1&&H.morphTexture!==null||Ne.envMap!==be||X.fog===!0&&Ne.fog!==ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ie.numPlanes||Ne.numIntersection!==ie.numIntersection)||Ne.vertexAlphas!==Ge||Ne.vertexTangents!==He||Ne.morphTargets!==Le||Ne.morphNormals!==Ke||Ne.morphColors!==tt||Ne.toneMapping!==dt||Ne.morphTargetsCount!==nt)&&(Ze=!0):(Ze=!0,Ne.__version=X.version);let qt=Ne.currentProgram;Ze===!0&&(qt=So(X,G,H));let si=!1,Yt=!1,Fi=!1;const ct=qt.getUniforms(),Zt=Ne.uniforms;if(le.useProgram(qt.program)&&(si=!0,Yt=!0,Fi=!0),X.id!==M&&(M=X.id,Yt=!0),si||_!==w){le.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ct.setValue(N,"projectionMatrix",w.projectionMatrix),ct.setValue(N,"viewMatrix",w.matrixWorldInverse);const Gt=ct.map.cameraPosition;Gt!==void 0&&Gt.setValue(N,ve.setFromMatrixPosition(w.matrixWorld)),ee.logarithmicDepthBuffer&&ct.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ct.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,Yt=!0,Fi=!0)}if(H.isSkinnedMesh){ct.setOptional(N,H,"bindMatrix"),ct.setOptional(N,H,"bindMatrixInverse");const Ut=H.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ct.setValue(N,"boneTexture",Ut.boneTexture,pe))}H.isBatchedMesh&&(ct.setOptional(N,H,"batchingTexture"),ct.setValue(N,"batchingTexture",H._matricesTexture,pe),ct.setOptional(N,H,"batchingIdTexture"),ct.setValue(N,"batchingIdTexture",H._indirectTexture,pe),ct.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&ct.setValue(N,"batchingColorTexture",H._colorsTexture,pe));const jt=W.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&te.update(H,W,qt),(Yt||Ne.receiveShadow!==H.receiveShadow)&&(Ne.receiveShadow=H.receiveShadow,ct.setValue(N,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Zt.envMap.value=be,Zt.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&G.environment!==null&&(Zt.envMapIntensity.value=G.environmentIntensity),Yt&&(ct.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ne.needsLights&&ff(Zt,Fi),ae&&X.fog===!0&&j.refreshFogUniforms(Zt,ae),j.refreshMaterialUniforms(Zt,X,I,z,m.state.transmissionRenderTarget[w.id]),Vo.upload(N,zr(Ne),Zt,pe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Vo.upload(N,zr(Ne),Zt,pe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ct.setValue(N,"center",H.center),ct.setValue(N,"modelViewMatrix",H.modelViewMatrix),ct.setValue(N,"normalMatrix",H.normalMatrix),ct.setValue(N,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ut=X.uniformsGroups;for(let Gt=0,ua=Ut.length;Gt<ua;Gt++){const On=Ut[Gt];ze.update(On,qt),ze.bind(On,qt)}}return qt}function ff(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function uf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,G,W){const X=ge.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ge.get(w.texture).__webglTexture=G,ge.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){const W=ge.get(w);W.__webglFramebuffer=G,W.__useDefaultFramebuffer=G===void 0};const df=N.createFramebuffer();this.setRenderTarget=function(w,G=0,W=0){D=w,b=G,C=W;let X=!0,H=null,ae=!1,_e=!1;if(w){const be=ge.get(w);if(be.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(be.__webglFramebuffer===void 0)pe.setupRenderTarget(w);else if(be.__hasExternalTextures)pe.rebindTextures(w,ge.get(w.texture).__webglTexture,ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Le=w.depthTexture;if(be.__boundDepthTexture!==Le){if(Le!==null&&ge.has(Le)&&(w.width!==Le.image.width||w.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(w)}}const Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(_e=!0);const He=ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[G])?H=He[G][W]:H=He[G],ae=!0):w.samples>0&&pe.useMultisampledRTT(w)===!1?H=ge.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[W]:H=He,A.copy(w.viewport),y.copy(w.scissor),L=w.scissorTest}else A.copy(J).multiplyScalar(I).floor(),y.copy(Se).multiplyScalar(I).floor(),L=Ue;if(W!==0&&(H=df),le.bindFramebuffer(N.FRAMEBUFFER,H)&&X&&le.drawBuffers(w,H),le.viewport(A),le.scissor(y),le.setScissorTest(L),ae){const be=ge.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,be.__webglTexture,W)}else if(_e){const be=G;for(let Ge=0;Ge<w.textures.length;Ge++){const He=ge.get(w.textures[Ge]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ge,He.__webglTexture,W,be)}}else if(w!==null&&W!==0){const be=ge.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(w,G,W,X,H,ae,_e,we=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){le.bindFramebuffer(N.FRAMEBUFFER,be);try{const Ge=w.textures[we],He=Ge.format,Le=Ge.type;if(!ee.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-X&&W>=0&&W<=w.height-H&&(w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+we),N.readPixels(G,W,X,H,Ce.convert(He),Ce.convert(Le),ae))}finally{const Ge=D!==null?ge.get(D).__webglFramebuffer:null;le.bindFramebuffer(N.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,G,W,X,H,ae,_e,we=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be)if(G>=0&&G<=w.width-X&&W>=0&&W<=w.height-H){le.bindFramebuffer(N.FRAMEBUFFER,be);const Ge=w.textures[we],He=Ge.format,Le=Ge.type;if(!ee.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.bufferData(N.PIXEL_PACK_BUFFER,ae.byteLength,N.STREAM_READ),w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+we),N.readPixels(G,W,X,H,Ce.convert(He),Ce.convert(Le),0);const tt=D!==null?ge.get(D).__webglFramebuffer:null;le.bindFramebuffer(N.FRAMEBUFFER,tt);const dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await vf(N,dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ae),N.deleteBuffer(Ke),N.deleteSync(dt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,W=0){const X=Math.pow(2,-W),H=Math.floor(w.image.width*X),ae=Math.floor(w.image.height*X),_e=G!==null?G.x:0,we=G!==null?G.y:0;pe.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,_e,we,H,ae),le.unbindTexture()};const hf=N.createFramebuffer(),pf=N.createFramebuffer();this.copyTextureToTexture=function(w,G,W=null,X=null,H=0,ae=null){ae===null&&(H!==0?(Ha("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=H,H=0):ae=0);let _e,we,be,Ge,He,Le,Ke,tt,dt;const st=w.isCompressedTexture?w.mipmaps[ae]:w.image;if(W!==null)_e=W.max.x-W.min.x,we=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Ge=W.min.x,He=W.min.y,Le=W.isBox3?W.min.z:0;else{const jt=Math.pow(2,-H);_e=Math.floor(st.width*jt),we=Math.floor(st.height*jt),w.isDataArrayTexture?be=st.depth:w.isData3DTexture?be=Math.floor(st.depth*jt):be=1,Ge=0,He=0,Le=0}X!==null?(Ke=X.x,tt=X.y,dt=X.z):(Ke=0,tt=0,dt=0);const nt=Ce.convert(G.format),Ne=Ce.convert(G.type);let lt;G.isData3DTexture?(pe.setTexture3D(G,0),lt=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(pe.setTexture2DArray(G,0),lt=N.TEXTURE_2D_ARRAY):(pe.setTexture2D(G,0),lt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const Ze=N.getParameter(N.UNPACK_ROW_LENGTH),qt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),si=N.getParameter(N.UNPACK_SKIP_PIXELS),Yt=N.getParameter(N.UNPACK_SKIP_ROWS),Fi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,st.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,st.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ge),N.pixelStorei(N.UNPACK_SKIP_ROWS,He),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Le);const ct=w.isDataArrayTexture||w.isData3DTexture,Zt=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){const jt=ge.get(w),Ut=ge.get(G),Gt=ge.get(jt.__renderTarget),ua=ge.get(Ut.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,Gt.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,ua.__webglFramebuffer);for(let On=0;On<be;On++)ct&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.get(w).__webglTexture,H,Le+On),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.get(G).__webglTexture,ae,dt+On)),N.blitFramebuffer(Ge,He,_e,we,Ke,tt,_e,we,N.DEPTH_BUFFER_BIT,N.NEAREST);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||ge.has(w)){const jt=ge.get(w),Ut=ge.get(G);le.bindFramebuffer(N.READ_FRAMEBUFFER,hf),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,pf);for(let Gt=0;Gt<be;Gt++)ct?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,jt.__webglTexture,H,Le+Gt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,jt.__webglTexture,H),Zt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.__webglTexture,ae,dt+Gt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ut.__webglTexture,ae),H!==0?N.blitFramebuffer(Ge,He,_e,we,Ke,tt,_e,we,N.COLOR_BUFFER_BIT,N.NEAREST):Zt?N.copyTexSubImage3D(lt,ae,Ke,tt,dt+Gt,Ge,He,_e,we):N.copyTexSubImage2D(lt,ae,Ke,tt,Ge,He,_e,we);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Zt?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(lt,ae,Ke,tt,dt,_e,we,be,nt,Ne,st.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(lt,ae,Ke,tt,dt,_e,we,be,nt,st.data):N.texSubImage3D(lt,ae,Ke,tt,dt,_e,we,be,nt,Ne,st):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ae,Ke,tt,_e,we,nt,Ne,st.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ae,Ke,tt,st.width,st.height,nt,st.data):N.texSubImage2D(N.TEXTURE_2D,ae,Ke,tt,_e,we,nt,Ne,st);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ze),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,si),N.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fi),ae===0&&G.generateMipmaps&&N.generateMipmap(lt),le.unbindTexture()},this.initRenderTarget=function(w){ge.get(w).__webglFramebuffer===void 0&&pe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pe.setTextureCube(w,0):w.isData3DTexture?pe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pe.setTexture2DArray(w,0):pe.setTexture2D(w,0),le.unbindTexture()},this.resetState=function(){b=0,C=0,D=null,le.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(t),n.unpackColorSpace=mt._getUnpackColorSpace()}}const ko={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ni{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const C1=new nc(-1,1,1,-1,0,1);class P1 extends $t{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}}const D1=new P1;class wr{constructor(t){this._mesh=new pt(D1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,C1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class wc extends Ni{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof vt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=so.clone(t.uniforms),this.material=new vt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new wr(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $s extends Ni{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const a=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let s,r;this.inverse?(s=0,r=1):(s=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),o.buffers.stencil.setFunc(a.ALWAYS,s,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(a.EQUAL,1,4294967295),o.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),o.buffers.stencil.setLocked(!0)}}class L1 extends Ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class U1{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new it);this._width=i.width,this._height=i.height,n=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wc(ko),this.copyPass.material.blending=Dn,this.clock=new bu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let a=0,o=this.passes.length;a<o;a++){const s=this.passes[a];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),s.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),s.needsSwap){if(i){const r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}$s!==void 0&&(s instanceof $s?i=!0:s instanceof L1&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class I1 extends Ni{constructor(t,n,i=null,a=null,o=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ve}render(t,n,i){const a=t.autoClear;t.autoClear=!1;let o,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),t.autoClear=a}}const N1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Pi extends Ni{constructor(t,n=1,i,a){super(),this.strength=n,this.radius=i,this.threshold=a,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new an(o,s,{type:Pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new an(o,s,{type:Pn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new an(o,s,{type:Pn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),s=Math.round(s/2)}const r=N1;this.highPassUniforms=so.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new it(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new he(1,1,1),new he(1,1,1),new he(1,1,1),new he(1,1,1),new he(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=so.clone(ko.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:ko.vertexShader,fragmentShader:ko.fragmentShader,blending:ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new Ui,this._fsQuad=new wr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),a=Math.round(n/2);this.renderTargetBright.setSize(i,a);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,a),this.renderTargetsVertical[o].setSize(i,a),this.separableBlurMaterials[o].uniforms.invSize.value=new it(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(t,n,i,a,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let r=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[c].uniforms.direction.value=Pi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Pi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),r=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=s}_getSeparableBlurMaterial(t){const n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new vt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new vt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Pi.BlurDirectionX=new it(1,0);Pi.BlurDirectionY=new it(0,1);const F1={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new it(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},wo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class O1 extends Ni{constructor(){super(),this.uniforms=so.clone(wo.uniforms),this.material=new Tu({name:wo.name,uniforms:this.uniforms,vertexShader:wo.vertexShader,fragmentShader:wo.fragmentShader}),this._fsQuad=new wr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===oc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function B1(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),o={},s={},r=e[0].morphTargetsRelative,c=new $t;let l=0;for(let u=0;u<e.length;++u){const f=e[u];let d=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(r!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in f.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.morphAttributes[h])}if(t){let h;if(n)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(n){let u=0;const f=[];for(let d=0;d<e.length;++d){const h=e[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=e[d].attributes.position.count}c.setIndex(f)}for(const u in o){const f=Zs(o[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in s){const f=s[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let v=0;v<s[u].length;++v)h.push(s[u][v][d]);const g=Zs(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Zs(e){let t,n,i,a=-1,o=0;for(let l=0;l<e.length;++l){const u=e[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*n}const s=new t(o),r=new Ot(s,n,i);let c=0;for(let l=0;l<e.length;++l){const u=e[l];if(u.isInterleavedBufferAttribute){const f=c/n;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<n;g++){const v=u.getComponent(d,g);r.setComponent(d+f,g,v)}}else s.set(u.array,c);c+=u.count*n}return a!==void 0&&(r.gpuType=a),r}const bi={cyan:1691101,magenta:15689083,orange:16753474},Wo=(e,t,n,i,a=0)=>new wu(e,t,5,28).applyMatrix4(new Bt().makeRotationFromEuler(new Er(n,i,a)));function Ja(e,t){const n=new pt(B1(e),t);return e.forEach(i=>i.dispose()),n}function js(e){const t=[];for(let i=0;i<14;i++){const a=1-2*(i+.5)/14,o=i*2.399963,s=Math.sqrt(1-a*a),r=Math.cos(o)*s,c=Math.sin(o)*s;t.push(r*.52,a*.52,c*.52,r,a,c)}const n=new $t;return n.setAttribute("position",new Nt(t,3)),new dc(n,new hc({color:new Ve(e).multiplyScalar(3),transparent:!0,depthWrite:!1}))}function Qs(e){const t=new xt,n=e%7*.4,i=new pt(new Au(.6,2),new vt({uniforms:{hot:{value:0}},vertexShader:"varying float rim;varying float high;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);rim=1.-abs(dot(n,normalize(p.xyz)));high=n.y;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform float hot;varying float rim;varying float high;void main(){vec3 c=mix(vec3(1.9,1.35,.55),vec3(1.25,.34,.06),smoothstep(.1,.8,rim));gl_FragColor=vec4(c*(.9+.16*high+hot*1.4),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),a=Ja([Wo(.92,.06,Math.PI/2,0),Wo(.92,.06,.5,n),Wo(.8,.035,1.1,n+1.7),new Za(.15).translate(0,.95,0),new Za(.15).translate(0,-.95,0)].map(o=>o.index?o.toNonIndexed():o),new uc({color:16766090,emissive:8010248,roughness:.35,metalness:.35}));return a.castShadow=!0,t.add(i,a),t}function Ro(e,t,n,i=0,a=0,o=0){const s=new pc(t*.56,t,n*.24,e),r=new Ru(t,n*.76,e);return s.translate(0,n*.12,0),r.rotateX(Math.PI).translate(0,-n*.38,0),[s,r].map(c=>{c.translate(0,n*.26,0).rotateZ(o).translate(i,a,0);const l=c.toNonIndexed();return c.dispose(),l.computeVertexNormals(),l})}function G1(e){return[[.98,.5,.3],[.84,.2,.26],[.62,-.06,.22]].map(([t,n,i],a)=>{const o=new yu(1,7,5);o.scale(t/2,i/2,.06),o.translate(t/2,0,0).rotateZ(n).translate(.36,.16-a*.13,-.06*a),e<0&&o.rotateY(Math.PI);const s=o.toNonIndexed();return o.dispose(),s})}function Aa(e){const t=e==="rate",n=new xt,i=t?Ro(6,.5,1.75):[...Ro(6,.36,1.35,0,.08),...Ro(6,.27,1,-.5,-.02,.5),...Ro(6,.27,1,.5,-.02,-.5)],a=Ja(i,new vt({uniforms:{tint:{value:new Ve(t?bi.cyan:bi.magenta)}},vertexShader:"varying vec3 n;varying vec3 v;varying float h;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(p.xyz);h=position.y;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 tint;varying vec3 n;varying vec3 v;varying float h;void main(){vec3 m=normalize(n);float facet=.5+.5*dot(m,normalize(vec3(-.55,.7,.45)));vec3 c=mix(tint*.12,tint*1.3,pow(facet,1.7));c+=tint*.22*smoothstep(-.9,.1,h)*(1.-facet);c+=vec3(1.,.97,.9)*(.9*smoothstep(.86,.97,facet)+.35*pow(1.-abs(dot(m,v)),3.));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),o=(l,u)=>{const f=new Ve(u),d=new Float32Array(l.attributes.position.count*3);for(let h=0;h<d.length;h+=3)f.toArray(d,h);return l.setAttribute("color",new Ot(d,3))},r=[o((l=>{const u=l.toNonIndexed();return l.dispose(),u})(Wo(t?.52:.4,.07,Math.PI/2,0).translate(0,t?.45:.43,0)),16762726),...[1,-1].flatMap(l=>G1(l).map((u,f)=>o(u,[16774364,16769972,16762726][f])))],c=Ja(r,new uc({vertexColors:!0,emissive:10519656,roughness:.5,metalness:.1}));return a.castShadow=c.castShadow=!0,n.add(a,c),n}function er(e){e.traverse(t=>{if(t.geometry?.dispose(),t.material)for(const n of Array.isArray(t.material)?t.material:[t.material])n.map?.dispose(),n.dispose()}),e.removeFromParent()}const wa=Object.freeze({high:Object.freeze({tier:"high",dpr:1.5,minDpr:1,shadow:1536,shadowEvery:1,bloom:!0,detail:1,far:420}),phone:Object.freeze({tier:"phone",dpr:1.5,minDpr:.8,shadow:1024,shadowEvery:2,bloom:!1,detail:.6,far:360})});function H1(e=globalThis){const t=e.location&&new URLSearchParams(e.location.search).get("quality");if(Object.hasOwn(wa,t??""))return wa[t];const n=e.matchMedia?.("(pointer: coarse)").matches??!1,i=Math.min(e.innerWidth??1280,e.innerHeight??800)<620,a=(e.navigator?.hardwareConcurrency??8)<=4||(e.navigator?.deviceMemory??8)<=4;return wa[n&&i||a?"phone":"high"]}function z1({max:e,min:t},n){let i=e,a=0,o=0;return{get ratio(){return i},sample(s,r=1e3/60){if(r=Math.max(1e3/60,r),s>80)return;a=s>r+3.8?a+s:Math.max(0,a-s*.6),o=s<r+1?o+s:0;let c=i;a>700?c=Math.max(t,i-.2):o>14e3&&(c=Math.min(e,i+.1)),(a>700||o>14e3)&&(a=0,o=0),Math.abs(c-i)>.001&&(i=c,n(i))}}}function V1(){const e=new Float64Array(24),t=new Float64Array(24);let n=0,i=0,a=1e3/60,o=1,s=0,r=12,c=!1,l=0;function u(){const f=Math.min(n,24);if(!(f<4)){t.fill(1/0);for(let d=0;d<f;d++)t[d]=e[d];a=t.sort()[Math.floor(f*.3)],o=Math.max(1,Math.floor(1e3/a/60+.08))}}return{get every(){return o},get refresh(){return a},get target(){return a*o},due(f){const d=f-i,h=d>2&&d<40;return i=f,s+=d,h&&!c&&(e[n++%24]=d,!r&&n%12===0&&u()),h&&c&&(l=d<a*.82?l+1:Math.max(0,l-1)),l>12&&(l=0,n=0,r=6),c=!1,r?(--r||u(),!1):s<(o-.5)*a?!1:(s=0,c=!0,!0)}}}const de=-4,ci=(e,t,n)=>new he(e,t,n);function vo(e=1){let t=e*2654435761>>>0;const n=()=>(t=t*1664525+1013904223>>>0,t/4294967296);return n.range=(i,a)=>i+n()*(a-i),n.pick=i=>i[Math.floor(n()*i.length)],n}let fi;function Rc({map:e=null,emissiveMap:t=null,dayGlow:n=.12,nightGlow:i=1.5,alphaTest:a=.45,doubleSide:o=!0}={}){fi||(fi=new br(new Uint8Array([126,126,196,255]),4,1,Kl),fi.magFilter=fi.minFilter=Ai,fi.needsUpdate=!0);const s=new Pu({map:e,emissiveMap:t,emissive:t?16777215:0,vertexColors:!0,gradientMap:fi.clone(),alphaTest:a,side:o?Ct:yi});return s.gradientMap.needsUpdate=!0,t&&(s.onBeforeCompile=r=>{r.uniforms.cityNight=mc.night,r.uniforms.glowRange={value:new it(n,i)},r.fragmentShader=`uniform float cityNight; uniform vec2 glowRange;
`+r.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= mix(glowRange.x, glowRange.y, cityNight);`)},s.customProgramCacheKey=()=>"world-painted-v1"),s}function tr(e,{srgb:t=!0,anisotropy:n=4}={}){let i;const a=new Promise(s=>{i=s}),o=new Cu().load(e.replace(/^\//,""),()=>i(!0),void 0,()=>i(!1));return t&&(o.colorSpace=Qn),o.anisotropy=n,o.userData.ready=a,o}class _o{constructor({grid:t=8,inset:n=.012}={}){this.grid=t,this.inset=n,this.p=[],this.n=[],this.u=[],this.c=[],this.matrix=null}uv(t,n,i){const a=this.inset,o=t[2]??1,s=t[3]??1,r=this.grid;return[(t[0]+a+n*(o-2*a))/r,1-(t[1]+s-a-i*(s-2*a))/r]}quad(t,n,i,a,o=[0,0],s=[1,1,1],{normal:r,rep:c=[0,0,1,1]}={}){let l=[t,n,i,a].map(d=>d.isVector3?d.clone():ci(...d));this.matrix&&(l=l.map(d=>d.applyMatrix4(this.matrix)));let u=r?ci(...r):l[1].clone().sub(l[0]).cross(l[3].clone().sub(l[0]));r&&this.matrix&&u.transformDirection(this.matrix),u.lengthSq()<1e-10&&(u=l[2].clone().sub(l[0]).cross(l[3].clone().sub(l[0]))),u.normalize();const f=[this.uv(o,c[0],c[1]),this.uv(o,c[2],c[1]),this.uv(o,c[2],c[3]),this.uv(o,c[0],c[3])];for(const d of[0,1,2,0,2,3])this.p.push(l[d].x,l[d].y,l[d].z),this.n.push(u.x,u.y,u.z),this.u.push(...f[d]),this.c.push(...s);return this}box(t,n,i,a,o,s,r,c,{top:l=r,bottom:u=!0}={}){const f=a/2,d=o/2,h=s/2,g=(...v)=>v.map(([p,m,E])=>ci(t+p,n+m,i+E));return this.quad(...g([-f,-d,h],[f,-d,h],[f,d,h],[-f,d,h]),r,c),this.quad(...g([f,-d,-h],[-f,-d,-h],[-f,d,-h],[f,d,-h]),r,c),this.quad(...g([f,-d,h],[f,-d,-h],[f,d,-h],[f,d,h]),r,c),this.quad(...g([-f,-d,-h],[-f,-d,h],[-f,d,h],[-f,d,-h]),r,c),this.quad(...g([-f,d,h],[f,d,h],[f,d,-h],[-f,d,-h]),l,c),u&&this.quad(...g([-f,-d,-h],[f,-d,-h],[f,-d,h],[-f,-d,h]),r,c),this}foliage(t,n,i,a,o,s,r,c,l,u=[1,1,1]){for(let f=0;f<s;f++){const d=l()*6.283,h=l()*2-1,g=Math.sqrt(1-h*h),v=ci(Math.cos(d)*g,h,Math.sin(d)*g),p=l.range(.72,1.05),m=ci(t+v.x*a*p,n+v.y*o*p,i+v.z*a*p),E=ci(l.range(-1,1),l.range(-.4,.4),l.range(-1,1)).normalize(),S=v.clone().cross(E).normalize().multiplyScalar(r*l.range(.7,1.2));E.copy(S).cross(v);const x=.84+.2*v.y;this.quad(m.clone().sub(E).sub(S),m.clone().add(E).sub(S),m.clone().add(E).add(S),m.clone().sub(E).add(S),c,u.map(R=>R*x),{normal:[v.x,v.y,v.z]})}return this}at(t,n){const i=this.matrix;return this.matrix=i?i.clone().multiply(t):t,n(this),this.matrix=i,this}get triangles(){return this.p.length/9}geometry(){const t=new $t;for(const[n,i,a]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])t.setAttribute(n,new Nt(i,a));return t}mesh(t,{shadow:n=!0}={}){const i=new pt(this.geometry(),t);return i.castShadow=i.receiveShadow=n,i}}new he;new he;new he;new Bt;const mn=Array.from({length:4},()=>new he),Bi=new he,Js=new he;class Di extends _o{constructor(){super({inset:.026}),this.vertices=0,this.p=new Float32Array(3*8192),this.n=new Float32Array(3*8192),this.c=new Float32Array(3*8192),this.u=new Float32Array(2*8192)}box(t,n,i,a,o,s,r,c){const l=t-a/2,u=t+a/2,f=n-o/2,d=n+o/2,h=i+s/2,g=i-s/2,v=[l,f,h],p=[u,f,h],m=[u,d,h],E=[l,d,h],S=[l,f,g],x=[u,f,g],R=[u,d,g],b=[l,d,g];return this.quad(v,p,m,E,r,c),this.quad(x,S,b,R,r,c),this.quad(p,x,R,m,r,c),this.quad(S,v,E,b,r,c),this.quad(E,m,R,b,r,c),this.quad(S,x,p,v,r,c),this}append(t,n=0){const i=t.vertices,a=this.vertices;for(;(a+i)*3>this.p.length;)this.grow();this.u.set(t.u.subarray(0,i*2),a*2);for(const o of["p","n","c"])this[o].set(t[o].subarray(0,i*3),a*3);if(this.vertices+=i,n)for(let o=a*3;o<this.vertices*3;o+=3)this.p[o]=n-this.p[o],this.p[o+2]*=-1,this.n[o]*=-1,this.n[o+2]*=-1}grow(){for(const t of["p","n","c","u"]){const n=new Float32Array(this[t].length*2);n.set(this[t]),this[t]=n}}quad(t,n,i,a,o,s,r){const c=this.vertices;c*3===this.p.length&&this.grow();const l=r?.rep,u=this.inset,f=(o[2]??1)-2*u,d=(o[3]??1)-2*u;for(let h=0;h<4;h++){const g=h===0?t:h===1?n:h===2?i:a,v=mn[h];g.isVector3?v.copy(g):v.fromArray(g),this.matrix&&v.applyMatrix4(this.matrix);const p=c+h;v.toArray(this.p,3*p);const m=h===1||h===2,E=h>=2;this.u[2*p]=(o[0]+u+f*(l?l[m?2:0]:Number(m)))/8,this.u[2*p+1]=1-(o[1]+u+d*(1-(l?l[E?3:1]:Number(E))))/8,this.c[3*p]=s?.[0]??1,this.c[3*p+1]=s?.[1]??1,this.c[3*p+2]=s?.[2]??1}Bi.subVectors(mn[1],mn[0]).cross(Js.subVectors(mn[3],mn[0])),Bi.lengthSq()<1e-10&&Bi.subVectors(mn[2],mn[0]).cross(Js.subVectors(mn[3],mn[0])),Bi.normalize();for(let h=0;h<4;h++)Bi.toArray(this.n,3*(c+h));return this.vertices+=4,this}geometry(){const t=new $t,n=new Uint16Array(this.vertices/4*6);for(let i=0,a=0;i<this.vertices;i+=4)n[a++]=i,n[a++]=i+1,n[a++]=i+2,n[a++]=i,n[a++]=i+2,n[a++]=i+3;t.setIndex(new Ot(n,1));for(const[i,a,o]of[["position","p",3],["normal","n",3],["color","c",3],["uv","u",2]])t.setAttribute(i,new Ot(this[a].slice(0,o*this.vertices),o));return t}}const ut=[3,1],dn=[2,1],Jt=[7,6],yc=[6,6],nn=[2,2],el=[0,2],ti=[6,5],fo=[4,2,2,2],Rr=[6,2,2,2],Ln=[1,1,1],Tn=[.52,.51,.64],k1=[[1,.94,.89],[1,1,1],[1,.91,.73],[.88,1,.92],[1,.8,.74],[1,.98,.92]],bt=(e,t,n,i=0)=>new Bt().makeRotationY(i).setPosition(e,t,n);function Xe(e,t,n,i,a,o,s,r=Ln){e.quad([t-a/2,n,i],[t+a/2,n,i],[t+a/2,n+o,i],[t-a/2,n+o,i],s,r)}function Wt(e,t,n,i,a,o,s,r,c=Ln,l=8,u=1){const f=(d,h,g)=>[t+Math.sin(Math.PI*2*d/l)*h,g,i+Math.cos(Math.PI*2*d/l)*h*u];for(let d=0;d<l;d++)e.quad(f(d,s,n-o),f(d+1,s,n-o),f(d+1,a,n),f(d,a,n),r,c)}function Xt(e,t,n,i,a,o,s,r){const c=r?5:7,l=(f,d,h)=>{const g=f*2*Math.PI/c+.31;return[t+s*d+Math.sin(g)*a*h,i-o*d,n+Math.cos(g)*a*h*.89]},u=r?[[0,1],[.57,.69],[1,.025]]:[[0,1],[.17,.93],[.25,.71],[.6,.62],[.65,.45],[.84,.34],[1,.025]];for(let f=1;f<u.length;f++){const d=u[f-1],h=u[f];for(let g=0;g<c;g++){const v=f===2||f===4?Tn:g%3===1?[.69,.63,.69]:[.86,.81,.86];e.quad(l(g,...h),l(g+1,...h),l(g+1,...d),l(g,...d),ut,v)}}}function Cc(e,t,n){const i=n?5:9,a=(o,s,r)=>{const c=o/i,l=Math.PI*c;return[-Math.cos(l)*t/2,r?0:-5.9+Math.sin(l)*4.64,s]};for(let o=0;o<i;o++){const s=a(o,0),r=a(o+1,0);e.quad(s,r,a(o+1,0,!0),a(o,0,!0),ut),e.quad(a(o,-1.08),a(o+1,-1.08),r,s,ut,Tn),n||e.quad([s[0],s[1],.04],[r[0],r[1],.04],[r[0],r[1]+.43,.04],[s[0],s[1]+.43,.04],dn)}}function W1(e,t,n,i){Wt(e,0,0,0,.001,.015,13.35,ut,Ln,10),Wt(e,0,-.015,0,13.35,.65,13.35,dn,Ln,10),Wt(e,0,-.665,0,13.35,.36,12.64,nn,Tn,10),Wt(e,0,-1,0,12.65,2.17,9.6,ut,Tn,10),Wt(e,0,-3.17,0,9.6,4.75,5.42,ut,Tn,10),Xt(e,0,0,-6,6.18,[18,27,22,26,32,19][t],t%2?2.48:-2.7,n),n||(Xt(e,-4.6,2.9,-4,2.82,13+t,-1.06,i),Xt(e,4.4,3.35,-4,2.52,20-t,1.16,i));for(let s=0;s<10;s++){const r=(s+.5)*2*Math.PI/10,c=7+(s*7+t*5)%14,l=!n&&s>=6;(!n||s%2===0)&&Xt(e,Math.sin(r)*8.61,Math.cos(r)*8.61,-1.1,2.93,c,-Math.sin(r)*2.9,!l||i),!(n&&s%3)&&e.at(bt(0,-.46,0,r),()=>e.at(bt(0,0,12.58),()=>{if(n||(Cc(e,7.72,i),Xt(e,3.83,-.64,-.47,1.03,5.94+(s*3+t)%7,-.57,!0),i||e.box(3.83,-4.98,-.57,1.59,.44,1.64,dn)),(s+t)%3!==0||t===3){const u=3.5+(s*5+t)%6+(t===3?4:0);Xe(e,2.85,.55-u,.36,4.46,u,fo,s%2?Ln:[.72,1,.75]),n||Xe(e,2.64,.13,.43,3.64,1.76,Rr)}}))}}function uo(e,t,n,i,a,o,s){const r=t/2+.38,c=n/2+.36,l=o?.04:c;for(const u of[-1,1])e.quad([u*r,i,u*c],[u*r,i,-u*c],[0,i+a,-u*l],[0,i+a,u*l],el,u===1?Ln:[.87,.8,.77]),e.quad([-u*r,i,u*c],[u*r,i,u*c],[0,i+a,u*l],[0,i+a,u*l],o?el:dn),e.quad([-u*r,i-.23,u*c],[u*r,i-.23,u*c],[u*r,i,u*c],[-u*r,i,u*c],nn),e.quad([u*r,i-.23,u*c],[u*r,i-.23,-u*c],[u*r,i,-u*c],[u*r,i,u*c],nn);e.quad([-r,i-.22,-c],[r,i-.22,-c],[r,i-.22,c],[-r,i-.22,c],nn,Tn),!o&&!s&&e.box(0,i+a,0,.22,.19,n+1,nn)}function tl(e,t,n,i){e.box(0,n-.14,.51,t+.28,.27,1.16,ut),Xe(e,0,n,1.075,t,1.09,ti);for(const a of[-1,1]){const o=a*t/2;e.quad([o,n,0],[o,n,1.08],[o,n+1.08,1.08],[o,n+1.08,0],ti),e.quad([o*.81,n-1.33,0],[o*.81,n-.26,.96],[o*.81,n-.26,0],[o*.81,n-.26,0],ut)}i&&Xe(e,-t*.21,n+.05,1.12,t*.58,1.42,Rr)}function Pc(e,t,n,i,a,o){const s=Math.ceil(o/1.18);for(let r=0;r<s;r++){const c=n+o*r/s;e.quad([t-a/2,c,i],[t+a/2,c,i],[t+a/2,c+o/s,i],[t-a/2,c+o/s,i],ut,Ln,{rep:[.17,.02,.17+a*.83,.98]})}}function nr(e,t,n,i,a,o,s,r,c=!1){const l=i*3.62,u=k1[a%6],f=a%3===0;for(let d=0;d<4;d++){const h=d%2?n:t;e.at(new Bt().makeRotationY(d*Math.PI/2).multiply(bt(0,0,(d%2?t:n)/2)),()=>{const g=h>6.7&&!o?2:1;for(let v=0;v<i;v++){const p=v*3.62,m=(a+d%3*2+(v===i-1&&i>2?1:0))%4;for(let E=0;E<g;E++){const S=v===0&&d!==2?[(a+d)%2,1]:[m,0];if(!o&&s===1&&v===1&&d===0&&g===1){const x=h*.34;Xe(e,0,p,.69,x*2,3.62,S,u);for(let R of[-1,1])e.quad([R*x,p,.69],[R*h/2,p,0],[R*h/2,p+3.62,0],[R*x,p+3.62,.69],dn,u);e.box(0,p,.29,h,.25,.97,ut),e.box(0,p+3.58,.31,h,.21,.99,nn)}else Xe(e,h*((E+.5)/g-.5),p,0,h/g,3.62,S,u)}}if(!(o||d===2)){if(i>2&&(a+d)%2&&tl(e,h*.65,l-3.52,!0),(d===0||(a+d)%3===0)&&tl(e,h*.86,3.68,!!(a%2)),(a+d)%4===1&&(e.quad([-h*.48,2.63,1.49],[h*.48,2.63,1.49],[h*.48,3.48,.01],[-h*.48,3.48,.01],[7,5]),Xe(e,0,2.35,1.48,.96*h,.29,[7,5])),d===0&&s===2){const v=a%4;e.box(0,1.81,.17,2.75,2.75,.31,nn),Xe(e,0,.47,.34,2.68,2.68,v===3?[7,7]:[v,3])}if(d===3&&s!==1){const v=h*.39;e.box(v,2.85,.36,.09,.13,.79,Jt),e.box(v,2.58,.63,.085,.54,.09,Jt),e.box(v,2.23,.63,.39,.62,.39,[7,4],[1,.52,.13]),e.box(v,2.54,.63,.55,.09,.55,nn),e.box(v,1.91,.63,.48,.09,.48,nn)}(a+d)%4===0&&Xe(e,-h*.23,-3.8,.09,h*.5,4.36,fo),d===0&&i>2&&Pc(e,.46*h,0,.03,.23,l)}})}if(e.box(0,.09,0,t+.38,.24,n+.39,ut),!o&&i>2&&e.box(0,l-3.68,0,t+.21,.17,n+.21,dn),r){e.box(0,l,0,t+.55,.43,n+.55,ut),e.box(0,l+.22,0,t+.23,.12,n+.23,nn);for(let d=0;d<4;d++)e.at(bt(0,0,0,d*Math.PI/2),()=>{const h=d%2?n:t;Xe(e,0,l+.23,(d%2?t:n)/2,h,1.14,ti),d!==2&&Xe(e,0,l-.73,(d%2?t:n)/2+.32,h*.79,1.72,fo)});yr(e,-.47,l+.26,.9,a===15?16:13,a===15,o)}else c?e.at(bt(0,0,0,Math.PI/2),()=>uo(e,n,t,l,1.56,f,o)):uo(e,t,n,l,f?1.9:1.25,f,o);!o&&a%2&&!r&&(e.box(-t*.28,l+.85,n*.21,.71,2.12,.73,ut),e.box(-t*.28,l+1.97,n*.21,.91,.22,.92,nn))}function yr(e,t,n,i,a,o,s){const r=o?[6,0,2,2]:[4,0,2,2];for(let c=0;c<(s?2:3);c++)e.at(bt(t,n-.12,i,c*Math.PI/(s?2:3)+.2),()=>{Xe(e,0,0,0,a,a*(o?.88:.93),r)})}function X1(e,t,n,i){for(let a=0;a<3;a++)e.at(bt(t,n,i,a*Math.PI*2/3),()=>{for(let o=0;o<5;o++){const s=1.51-.25*o,r=s-.25,c=o*2.3;e.quad([-s,c,s*.57],[-s+.16,c,s*.57],[-r+.16,c+2.3,r*.57],[-r,c+2.3,r*.57],Jt),e.quad([-s,c,s*.57],[s,c,s*.57],[s,c+.15,s*.57],[-s,c+.15,s*.57],Jt),e.quad([-s,c,s*.57],[-s+.14,c,s*.57],[r,c+2.3,r*.57],[r-.14,c+2.3,r*.57],Jt)}});e.box(t,n+12,i,.19,2,.19,Jt),e.box(t,n+13,i,.5,.57,.5,[7,4],[1,.08,.03])}function q1(e,t,n,i){Wt(e,t,n+1,i,2.43,1.17,2.43,ut);for(let a=0;a<5;a++){const o=a*Math.PI/10,s=(a+1)*Math.PI/10;Wt(e,t,n+1+Math.sin(s)*3,i,Math.cos(s)*2.7,(Math.sin(s)-Math.sin(o))*3,Math.cos(o)*2.7,dn,[.13,.59,.51],12)}e.box(t,n+4.31,i,.23,1.44,.23,yc)}const Y1=[[2,3,2,4,3,5,2,3,2],[3,2,3,2,4,3,5,2,3],[2,2,3,3,2,2,3,4,3],[2,3,2,3,5,2,3,4,2],[3,2,4,2,3,6,2,2,3],[2,2,2,4,2,3,4,2,4]],nl=[[-4.9,8.1,5.2,4.82,0],[2.5,8.45,6.94,5.42,1],[-8.8,1.94,4.81,5.54,1],[-2.86,1.65,5.61,6.36,3],[3.65,1.69,6.18,6.37,4],[-5.62,-5.47,5.85,6.24,5],[.63,-6.29,5.81,7.28,6],[6.78,-5.12,5.39,5.16,4],[9.32,2.71,4.16,5.49,2]];function Qo(e,t,n,i,a,o,s){const r=(c,l=0,u=0)=>{const f=c/10;return[t+(a-t)*f,n+(o-n)*f-4*f*(1-f)*1.26-l,i+(s-i)*f+u]};for(let c=0;c<10;c++)if(e.quad(r(c),r(c+1),r(c+1,-.075),r(c,-.075),Jt),c>0&&c<9&&c!==5){const l=c%3===0?1.1:1.84;e.quad(r(c,l,.52),r(c+.89,l-.11,.39),r(c+.89),r(c),dn,[[.51,.73,1],[1,.53,.61],[1,.91,.66],[1,1,1]][c%4])}}function K1(e){for(let t=0;t<14;t++){const n=t*.224,i=3.6-t*.43;e.quad([-.82,n,i],[.82,n,i],[.82,n+.224,i],[-.82,n+.224,i],ut),e.quad([-.82,n+.224,i],[.82,n+.224,i],[.82,n+.224,i-.43],[-.82,n+.224,i-.43],dn)}for(const t of[-.82,.82])e.quad([t,0,3.6],[t,0,-2.42],[t,3.13,-2.42],[t,.21,3.6],ut),e.quad([t,.2,3.6],[t,3.13,-2.42],[t,4.1,-2.42],[t,1.17,3.6],ti)}function $1(e,t,n,i){W1(e,t,n,i);const a=Y1[t];for(let o=0;o<nl.length;o++){const[s,r,c,l,u]=nl[o],f=a[o],d=u*(t===4?1.43:t===1?1.92:1.67),h=!n&&(o===0||o===1||o===2||!i&&(o===4||o===5)),g=o===(t===3||t===0||t===5?2:0),v=o===1?[0,2,1,3,0,1][t]:(t*3+o*5)%12;e.at(bt(s,0,r),()=>{d>0&&(e.box(0,d*.5,0,c+.08,d,l+.08,ut,Tn),!n&&d>3.5&&Xe(e,0,.11,l*.5+.056,c,Math.min(d,4.44),[0,1])),e.at(bt(0,d,0),()=>nr(e,c,l,f,v,!h,o===1?2:o===2?1:0,g,(o+t)%2===0)),t===1&&o===6&&X1(e,0,d+f*3.62+.55,0),t===2&&o===7&&q1(e,0,d+f*3.62+.56,0)})}if(!n){e.at(bt(-1.89,0,8.14).scale(new he(.75,1,1)),K1),e.box(-7.51,6.86,10.56,.12,.5,.52,Jt),e.box(5.94,6.8,11.18,.12,.54,.53,Jt),Qo(e,-7.52,6.98,10.66,5.94,6.8,11.28),i||Qo(e,-11.3,6.8,4.61,-8.64,11.42,-5.45);for(const o of[-1,1])e.box(o*6.32,1.07,10.61,.16,2.22,.16,Jt),Xe(e,o*6.32,.28,10.75,2.61,1.91,Rr)}if((t===3||t===4||t===1)&&yr(e,-9.5,0,-3.19,16.72,t!==4,n),!n&&(t===0||t===5)){const o=a[2]*3.62+1.67;e.at(bt(-9.05,o+4.2,2.8,.18),()=>{e.quad([-9.25,1,0],[0,0,0],[0,7,0],[-9.25,8,0],[4,0,2,2],Ln,{rep:[0,.28,.58,1]})})}}function Z1(e,t,n){const i=o=>Math.sin(Math.PI*o/t)*(n?6.18:1.55),a=o=>n?i(o)-.7:i(o)-1.22-6*(1-Math.sqrt(Math.max(0,1-(o%(t/3)/(t/6)-1)**2)));for(let o=0;o<24;o++){const s=o*t/24,r=s+t/24,c=i(s),l=i(r),u=n?[3,2]:ut;e.quad([s,c,1.24],[r,l,1.24],[r,l,-1.24],[s,c,-1.24],ut),e.quad([s,a(s),-1.24],[r,a(r),-1.24],[r,a(r),1.24],[s,a(s),1.24],u,Tn);for(const f of[-1,1]){const d=1.24*f;n&&o%3===0&&(e.box(s,c+.52,d,.18,1.56,.18,[3,2]),e.box(s,c+1.32,d,.24,.12,.24,yc),o%6===3&&(e.box(s,c-1,d,.06,.9,.06,Jt),e.box(s,c-1.57,d,.4,.52,.4,[7,4],[1,.39,.08]))),e.quad([s,a(s),d],[r,a(r),d],[r,l,d],[s,c,d],u),e.quad([s,c,d],[r,l,d],[r,l+1,d],[s,c+1,d],ti),e.quad([s,c+1,d],[r,l+1,d],[r,l+1.17,d],[s,c+1.17,d],u)}}if(!n)for(const o of[t/3,2*t/3])Wt(e,o,i(o)-1,0,1.65,5.9,1.37,ut),Wt(e,o,i(o)-6.9,0,1.54,6.1,.08,ut,Tn)}function j1(e,t){const n=[2,4,3,2,3,5,3,2,4,3];for(let i=0;i<10;i++){const a=i*7.2;e.at(bt(a,0,0),()=>{e.box(0,-.42,0,7.2,.84,12.8,ut),e.at(bt(0,-.59,6.35),()=>Cc(e,7.2,t)),Xt(e,3.6,-.9,-.64,5.38,19+i%3*5,-2,t),Xt(e,3.6,5.47,-.61,1.49,9+i%4,0,!0),Xe(e,0,0,6.34,7.2,1.1,ti),Xe(e,2.9,-4.28,6.48,3.82,5.41,fo),i===2||i===7?(yr(e,0,0,2.8,22,i===7,!1),e.at(bt(0,0,-4),()=>nr(e,5.6,4,2,i,!0,0,!1))):e.at(bt(0,0,i%2?-1.39:-.3),()=>nr(e,6.22,7.53,n[i],i,t&&i%3!==0,i===3||i===8?2:0,!1,i%2))})}Xt(e,-3.6,5.47,-.61,1.49,12,0,!0),Xt(e,-2.08,-.62,-.64,4.57,15,1.73,t);for(const i of[-3.54,68.34])e.quad([i,0,6.34],[i,0,-6.34],[i,1.1,-6.34],[i,1.1,6.34],ti),e.box(i,.6,6.31,.17,1.2,.18,Jt),e.box(i,1.36,6.31,.31,.44,.31,[7,4],[1,.47,.08]);Qo(e,10.17,8.62,3.42,19.45,6.6,3.56),Qo(e,45.41,9.33,4.18,54.65,7.36,3.58)}function Q1(e,t,n,i,a){function o(r,c){const l=r+(c?6:0);if(!a[l]){const u=new Di;$1(u,r,c,t<1),a[l]=u}return a[l]}const s=new Di;if(e===6)return j1(s,t<1),s.geometry();if(!i)return o(e,n).geometry();if(s.append(o(e,n)),i){const r=e%2?29:43,c=e%2?6.53:-.09;if(s.at(bt(12.46,c,0),()=>Z1(s,r,e%2)),e%2)for(const l of[12.34,r+12.58])s.box(l,3.21,0,1.47,6.42,2.45,ut),s.box(l,6.32,0,2.2,.4,3.35,dn),Xe(s,l,.15,1.27,1.43,4.9,[0,1]),Xe(s,l,4.79,1.72,2.62,2.3,fo);s.append(o((e+3)%6,!0),r+24.92)}return s.geometry()}const Hn=[3,1],il=[2,1],Gi=[6,6],J1=[6,5],em=[6,7],tm=[1,2],ol=[.52,.52,.65],Ra=[.86,.93,1];function Tt(e,t,n){return[e.x+t*e.right.x+n*e.up.x,e.y+t*e.right.y+n*e.up.y,e.z+t*e.right.z+n*e.up.z]}function nm(e,t){const n=new Di,i=t<1?8:12;for(let a=0;a<5*i;a++){let u=function(p,m,E,S,x,R,b){n.quad(Tt(c,p,m),Tt(c,E,S),Tt(l,E,S),Tt(l,p,m),x,R,b?{rep:b}:void 0)};const o=a%i,s=o/i,r=(o+1)/i,c=Lt(e+20*a/i),l=Lt(e+20*(a+1)/i),f=a%(i/2)*2/i,d=f+2/i;u(-4.6,-4,4.6,-4,tm,Ra,[0,f,1,d]),u(-.075,-3.974,.075,-3.974,em);const h=p=>-5.6-10.8*(1-Math.sqrt(Math.max(0,1-(p*2-1)**2))),g=h(s),v=h(r);for(const p of[-1,1]){const m=p*4.6,E=p*3.95;if(u(p*3.53,-3.975,p*3.84,-3.975,Gi),o===0||o===i/2){const S=(x,R)=>{const b=Tt(c,p*x,-3.947);return[b[0]+c.forward.x*R,b[1]+c.forward.y*R,b[2]+c.forward.z*R]};n.quad(S(3.43,0),S(3.69,-.31),S(3.95,0),S(3.69,.31),Gi)}u(m,-4.8,m,-3.73,Hn),u(m,-3.73,p*4.34,-3.73,il),u(p*4.34,-3.73,p*4.34,-4,Hn),u(p*4.48,-3.73,p*4.48,-2.92,J1),u(p*4.48,-2.92,p*4.48,-2.84,Gi),u(p*4.41,-2.84,p*4.55,-2.84,Gi),u(m,-4.8,E,-4.8,Hn,ol),n.quad(Tt(c,E,g),Tt(l,E,v),Tt(l,E,-4.8),Tt(c,E,-4.8),Hn),n.quad(Tt(c,E*1.004,g),Tt(l,E*1.004,v),Tt(l,E*1.004,v+.51),Tt(c,E*1.004,g+.51),il)}if(n.quad(Tt(c,-3.95,g),Tt(l,-3.95,v),Tt(l,3.95,v),Tt(c,3.95,g),Hn,ol),o===0){for(const m of[-1,1]){const E=4.48*m,S=(x,R,b)=>{const C=Tt(c,E+x,R);return[C[0]+c.forward.x*b,C[1]+c.forward.y*b,C[2]+c.forward.z*b]};for(const[x,R,b,C,D]of[[-3.83,-2.69,.105,[7,6],Ra],[-2.69,-2.33,.13,[7,4],[1,.48,.12]],[-2.33,-2.26,.16,Gi,Ra]])for(const M of[-1,1])n.quad(S(-b,x,b*M),S(b,x,b*M),S(b,R,b*M),S(-b,R,b*M),C,D),n.quad(S(b*M,x,b),S(b*M,x,-b),S(b*M,R,-b),S(b*M,R,b),C,D)}const p=(m,E,S,x,R)=>{const b=Tt(c,m*x,Math.max(S,-13));return[b[0]+c.forward.x*E*R,b[1]+c.forward.y*E*R+Math.min(0,S+13),b[2]+c.forward.z*E*R]};for(const[m,E,S,x,R,b]of[[3.91,1.26,-10.1,3.91,1.26,-16],[4.13,1.56,-16,4.13,1.56,-16.8],[4.13,1.56,-16.8,3.1,1.22,-18],[3.1,1.22,-18,2.64,1.14,-26],[2.64,1.14,-26,2.29,1.07,-34],[2.29,1.07,-34,1.18,.72,-69]])for(const C of[-1,1])n.quad(p(C,-1,b,x,R),p(C,1,b,x,R),p(C,1,S,m,E),p(C,-1,S,m,E),Hn),n.quad(p(1,C,b,x,R),p(-1,C,b,x,R),p(-1,C,S,m,E),p(1,C,S,m,E),Hn)}}return n.geometry()}function al(e,t){const n=new _o({inset:.026}),i=t?[[1,180,24],[.51,166,-24],[.405,129,-39],[.3,100,-49],[.185,73,-57],[.089,43,-66],[0,0,-78]]:[[1,405,195],[.5,420,-10],[.3,347,-69],[.14,210,-132],[0,0,-182]],a=t?6:4,o=24;for(let r=0;r<a;r++)for(let c=0;c<o;c++){const l=(r+c/o)*2*Math.PI/a+(t?1.15:.57),u=l+2*Math.PI/(a*o),f=(h,g)=>{const v=Math.sin(h*7+.4)*.44+Math.sin(h*3)*.56,p=Math.sin(13*h+5*g[0])*3.3+Math.sin(21*h-3*g[0])*1.34,m=g[2]+(t?(v*12+p)*Math.min(1,g[0]*5):v*48*g[0]);return[Math.sin(h)*g[1],m,Math.cos(h)*g[1]]},d=h=>r%2?1-h/o:h/o;for(let h=1;h<i.length;h++){const g=i[h],v=i[h-1];n.quad(f(l,g),f(u,g),f(u,v),f(l,v),[0,4,6,4],[1,1,1],{rep:[d(c),g[0],d(c+1),v[0]]})}}const s=n.mesh(e,{shadow:!1});return s.frustumCulled=!1,s.renderOrder=t?3:4,s}function im(e,t){const n=vo(271),i=Math.round(920*t),a=new $t,o=new Float32Array(i*3);for(let l=0;l<i*3;l++)o[l]=n();a.setAttribute("position",new Ot(o,3));const s={clock:{value:0},night:{value:0}},r=new vt({uniforms:s,vertexShader:`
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
      }`,fragmentShader:`
      uniform float night;
      varying float phase;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        vec2 axis=vec2(cos(phase),sin(phase));
        vec2 q=vec2(dot(uv,axis),dot(uv,vec2(-axis.y,axis.x)));
        if(length(q*vec2(1.,1.4+abs(sin(phase))))>.49) discard;
        gl_FragColor=vec4(vec3(1.,.34+q.y,.56)*(1.-night*.46),1.);
        #include <colorspace_fragment>
      }`}),c=new Du(a,r);return c.frustumCulled=!1,e.add(c),{update(l,u){s.clock.value=l,s.night.value=u},dispose(){c.removeFromParent(),a.dispose(),r.dispose()}}}const It=[3,1],An=[2,1],tn=[2,2],wi=[7,6],Kn=[6,6],Cr=[3,2],Pr=[7,4],eo=[6,2,2,2],om=[7,5],$n=[4,2,2,2],ir=[6,5],Sn=[1,1,1],Ki=[.92,.082,.038],Dr=[1,.49,.094],or=[.61,.64,.8];function Jo(e,t,n,i){for(let a=0;a<4;a++){const o=a%2?t:n;e.at(bt(0,0,0,a*Math.PI/2),()=>e.at(bt(0,0,o/2),()=>i(a,a%2?n:t)))}}function Lr(e,t,n,i){e.box(0,i,0,t+.43,.24,n+.43,It),e.box(0,i-.17,0,t+.22,.12,n+.22,tn)}function Ur(e,t,n,i){e.box(t,n+.48,i/2,.09,.11,i+.08,wi),e.box(t,n+.36,i,.09,.27,.09,wi),e.box(t,n,i,.4,.57,.37,Pr,Dr),e.box(t,n+.29,i,.51,.1,.46,tn),e.box(t,n-.29,i,.42,.1,.4,tn)}function Dc(e,t,n){const i=t*.51;e.box(0,-.32,0,t+.16,.65,n+.2,It),e.box(0,-.72,0,t-.09,.21,n-.07,tn),Wt(e,0,-.8,0,i*1.02,1.5,i*1.08,It,Sn,8,n/t),Xt(e,0,0,-2.1,i*1.12,19,t*.16,!1),Xt(e,-t*.3,n*.22,-1.9,i*.52,10.5,-.7,!0),Xt(e,t*.32,-n*.2,-1.9,i*.48,8,.6,!0),Xe(e,-t*.12,-3.6,n*.5+.16,t*.62,4.1,$n)}function am(e,t){const a=t?4:3,o=t?4.79:4.94;Dc(e,7,8),Jo(e,6.4,7.4,(s,r)=>{const c=s===0||s===(t?3:1);for(let l=0;l<a;l++){const u=l*o,d=(t?[[0,1],[1,0],[3,0],[0,0]]:[[1,1],[0,0],[2,0]])[l];if(l===0){const h=c?.56:.43;Xe(e,r*(h-1)*.5,u,0,r*h,o,[c?0:1,1]),Xe(e,r*h*.5,u,0,r*(1-h),o,[c?1:0,1])}else if((l+s)%3===0)Xe(e,0,u,0,r,o,[1,0]);else for(const h of[-1,1])Xe(e,h*r*.25,u,0,r*.5,o,h===1&&l===2&&t?[2,0]:d);for(const h of[-1,1])Pc(e,h*(r/2-.12),u,.027,.24,o);if(l>0&&(l+s)%2===1){const h=s%2?-.18*r:0,g=s%2?r*.58:r*.94;e.box(h,u+.17,.23,g,.22,.55,It),Xe(e,h,u+.25,.49,g,1.28,ir),e.box(h,u+1.51,.47,g,.068,.1,wi),Xe(e,h+g*.22,u+.39,.53,g*.48,1.48,eo);for(const v of[-1,1])e.box(h+v*g*.48,u+.88,.47,.078,1.28,.08,wi)}}if(s===1&&!t){for(const l of[-1,1]){const u=l*r*.25;e.box(u,o+1.05,.26,2.34,.4,.48,tn),Xe(e,u,o+.61,.52,2.4,1.65,eo)}Xe(e,-r*.39,o*2-4.06,.55,1.63,4.52,$n)}if(c){const l=-r*.22;e.box(l,1.96,.09,2.12,2.12,.17,tn),Xe(e,l,.95,.19,2.03,2.03,t?s===0?[2,3]:[0,3]:[3,3]),Ur(e,r*.078,3.57,.36),t||(e.box(r*.34,.9,.23,.83,1.8,.53,An,Ki),e.box(r*.34,1.8,.23,.95,.18,.56,Cr),e.box(r*.34,1.43,.51,.63,.14,.05,wi),e.box(r*.34,.51,.51,.56,.55,.05,Kn)),e.quad([.13*r,3.2,.53],[.46*r,3.2,.53],[.46*r,4.43,.02],[.13*r,4.43,.02],[7,5])}Xe(e,r*.29,o*2-2.64,.54,2.27,3.45,$n),(t||s===1)&&Xe(e,-r*.29,o*a-4.16,.52,2.75,4.74,$n)});for(let s=0;s<=a;s++)Lr(e,6.4,7.4,s*o);if(t){e.box(0,19.25,0,6.4+.1,.18,7.4+.1,It),Jo(e,6.4,7.4,(s,r)=>{Xe(e,0,19.32,.02,r,.89,ir),Xe(e,-r*.17,18.99,.14,r*.57,1.27,eo)});for(let s=0;s<3;s++)e.at(bt(-.21,19.24,.13,s*Math.PI/3+.18),()=>{e.quad([-5.45,0,0],[5.45,0,0],[5.45,5.66,0],[-5.45,5.66,0],[4,0,2,2],Sn,{rep:[0,.26,1,1]})})}else uo(e,6.28,7.24,14.91,1.26,!1,!1)}function rm(e){Wt(e,0,.02,0,.01,.02,5.36,[1,2],Sn,20),Wt(e,0,0,0,5.36,.59,5.36,It,Sn,20),Wt(e,0,-.59,0,5.36,2.44,3.24,It,or,20),Jo(e,5.47,6.48,(t,n)=>{Xe(e,0,0,0,n,4.73,[0,1]),Xe(e,0,4.73,0,n,2.74,[1,0]),Xe(e,0,7.47,0,n,4.51,[0,1],or);for(const i of[-1,1])e.box(i*(n*.5-.35),9.72,.18,.65,4.56,.46,It),Ur(e,i*(n*.5-.47),4.05,.37);e.box(0,10.76,.22,.13,1.78,.18,wi),Wt(e,0,10.64,.25,.45,1.51,1.19,Kn,Sn,12,.2),e.box(0,9.14,.26,2.52,.21,.41,Kn),e.box(0,8.84,.26,.37,.48,.28,Pr,Dr),Xe(e,0,7.52,.49,n,1.04,ir),Xe(e,-n*.31,5.67,.48,1.82,2.34,$n)});for(const t of[.16,4.72,7.46,11.92])Lr(e,5.47,6.48,t);uo(e,5.33,6.3,12.03,1.18,!0,!1)}function sm(e){Dc(e,5,6),Jo(e,4.62,5.55,(t,n)=>{Xe(e,0,0,0,n,4.05,[0,1]),Xe(e,0,4.05,0,n,5.63,t%2?[2,0]:[2,1]),t%2&&Xe(e,0,3.89,.31,3.42,1.51,eo)});for(const t of[.16,4,9.62])Lr(e,4.62,5.55,t);uo(e,4.33,5.31,9.71,1.46,!0,!1);for(let t=0;t<4;t++){const n=new Bt().makeRotationZ(.49+t*Math.PI/2).setPosition(0,7.05,3.14);e.at(n,()=>{e.box(0,1.42,0,.15,2.9,.12,tn),e.quad([.05,.5,.03],[1.02,.5,.03],[1.12,2.72,.03],[.05,2.72,.03],om),e.box(1.07,1.61,.03,.09,2.3,.08,tn);for(const i of[.5,1.24,1.98,2.74])e.box(.55,i,.06,1.1,.08,.07,tn)})}e.box(0,7.05,3.17,.62,.62,.36,Kn),e.box(0,7.05,3.37,.3,.3,.12,Cr)}function lm(e,t){const n=t?1.49:.79,i=24,a=r=>t?.94*Math.sin(r*Math.PI):0,o=r=>t?-1.67+a(r)*.43:-1.19,s=r=>t?-.07+.61*a(r):1.19;for(let r=0;r<i;r++){const c=r/i,l=(r+1)/i,u=30*c-15,f=30*l-15,d=s(c),h=s(l),g=t?An:It,v=t?Ki:Sn;e.quad([u,d,n],[f,h,n],[f,h,-n],[u,d,-n],t?tn:It),e.quad([u,o(c),-n],[f,o(l),-n],[f,o(l),n],[u,o(c),n],t?tn:It,or);for(const p of[-1,1]){let E=function(S,x,R,b,C,D=0){e.quad([u,S,m+p*D],[f,x,m+p*D],[f,x+R,m+p*D],[u,S+R,m+p*D],b,C)};const m=n*p;e.quad([u,o(c),m],[f,o(l),m],[f,h,m],[u,d,m],g,v),E(o(c),o(l),.17,t?Kn:An,Sn,.025),t?(E(d-.35,h-.35,.18,tn,Sn,.027),E(d+.41,h+.41,.12,An,Ki),E(d+.93,h+.93,.2,An,Ki),e.box(u,d+.52,m,.14,1.26,.15,An,Ki),r%3===0&&(e.box(u,d+1.12,m,.22,.17,.23,Kn),e.box(u,d-.71,m,.27,.31,.17,Pr,Dr))):(E(.79,.79,.26,An,Sn,.036),r%4===1&&Xe(e,u,.34,m+p*.13,1.82,1.16,eo),r%6===2&&Xe(e,u,-1.84,m+p*.15,1.68,2.65,$n))}}for(const r of[-1,1]){const c=r*14.56;e.box(c,-.25,0,1.32,3.38,2*n+.11,t?Cr:It),e.box(c,t?1.44:1.23,0,1.68,.24,2*n+.29,Kn),e.box(c,-1.67,0,1.63,.46,2*n+.29,It);for(let l=0;l<2;l++)e.box(c,-3.94-l*4.6,0,1.31,4.6,2*n,It);e.box(c,-6.24,0,1.63,.37,2*n+.29,An),e.box(c,-10.6,0,2.5,.7,2*n+1,It),Xt(e,c,0,-10.8,2.5,14,-r*1.1,!1),Xt(e,c+r*.9,.7,-10.8,1.25,6.5,r*.4,!0),Xe(e,c,-6.3,n+.23,1.8,5.36,$n),Ur(e,c,.15,n+.08)}}function cm(e,t){const n=new Di,i=new xt;e.kind==="gate"?lm(n,e.type==="redbridge"):n.at(bt(0,-4,0),()=>{e.type==="belltower"?rm(n):e.type==="windmill"?sm(n):am(n,e.type==="cherryhouse")});const a=n.mesh(t,{shadow:!1});return a.receiveShadow=!0,i.add(a),i}const Ft=Math.PI*2,Pt=[2,2],yt=[6,6],fm=[7,6],yo=[2,1],ya=[0,2],um=[4,2,2,2],Lc=[6,2,2,2],ar=[3,270,168,236],Uc=[185,274,144,92],dm=[344,274,158,104],hm=[184,387,104,120],Ic=[340,411,130,70],rr=[1,.81,.5],Nc=[.92,.095,.09],pm=[.02,.36,.41];function mm(){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d"),n=(c,l,u,f,d)=>{t.fillStyle=d,t.fillRect(c,l,u,f)};function i(c,l,u,f=!1){t.beginPath();for(const[d,h]of c)t.lineTo(d,h);f?(t.fillStyle=l,t.fill()):(t.lineWidth=u,t.strokeStyle=l,t.stroke())}const a="#ffc96b",o="#381f38";for(const[c,l]of["Nightjar Radio","Comet Coffee","Moss & Moon"].entries()){t.save(),t.translate(0,c*88),n(0,0,512,84,o),n(3,3,506,78,a),n(6,6,500,72,["#193452","#76253c","#155052"][c]),n(8,9,496,3,"#ffffff36"),t.setLineDash([6,4]);for(const u of[10,74])i([[10,u],[502,u]],"#efad61",1.5);t.setLineDash([]);for(const u of[26,486])i([[u-13,42],[u-4,38],[u,23],[u+4,38],[u+13,42],[u+4,46],[u,61],[u-4,46]],a,0,!0);t.textAlign="center",t.textBaseline="middle",t.font="bold 61px Georgia, serif",t.fillStyle=o,t.fillText(l,257,47,407),t.fillStyle="#fff4c6",t.fillText(l,256,44,407),t.restore()}const s=t.createLinearGradient(0,0,174,0);for(const[c,l]of[[0,"#9d6565"],[.08,"#ecc39f"],[.35,"#fffdf6"],[.7,"#fff1db"],[1,"#be8280"]])s.addColorStop(c,l);n(0,267,175,245,s);for(let c=3;c<172;c+=5)n(c,268,1,242,"#76615c13");t.setLineDash([4,3]);for(const c of[8,166])i([[c,269],[c,508]],"#765055",1.5);n(76,395,58,43,"#e4aa8380"),i([[76,395],[134,395],[134,438],[76,438],[76,395]],"#764550",2),t.setLineDash([]),n(182,271,150,98,o),n(187,276,140,88,"#fff1c1"),i([[187,362],[253,310],[326,362]],"#da985f",4),i([[187,278],[257,336],[326,278]],"#a34d3b",5),i([[187,278],[257,330],[326,278]],"white",0,!0),t.fillStyle="#da3230",t.beginPath(),t.arc(257,328,12,0,Ft),t.fill(),n(341,270,164,111,"#ffcd7c");for(let c=279;c<378;c+=12)n(342,c,162,2,"#c16d3d8c");for(let c=345;c<505;c+=39)n(c,270,3,111,"#ad4c2c");t.beginPath(),t.arc(236,439,52,Math.PI,Ft),t.lineTo(288,508),t.lineTo(184,508),t.closePath(),t.fillStyle="#ffe4a0",t.fill(),t.lineWidth=9,t.strokeStyle=o,t.stroke(),i([[236,387],[236,508]],o,5),i([[184,439],[288,439]],o,6);for(const c of[199,273])i([[236,439],[c,402]],o,4);n(308,396,200,110,"white");const r=new Tr(e);return r.colorSpace=Qn,r.anisotropy=4,r}function gm(){const e=new _o({grid:512,inset:0}),t=[],n={clock:{value:0},delivered:{value:0},still:{value:0},shop:{value:0},dusk:{value:0}},i=new Ui({map:mm(),vertexColors:!0,side:Ct,alphaTest:.45});function a(s,r,c,l,u,f,d,h,g,v){e.quad(c,l,u,f,d,h,{rep:g});for(const p of[0,1,2,0,2,3])t.push(s,r,v?.[p]??0)}i.customProgramCacheKey=()=>"postlands-paper",i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=`
      attribute vec3 role;
      uniform float clock, delivered, still, shop, dusk;
      varying vec3 dye;
    `+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float kind = role.x, phase = role.y;
      float wave = smoothstep(phase*.76, phase*.76+.24, delivered);
      float sway = (1.-still)*role.z;
      float wind = sin(clock*3.7+phase*11.);
      dye = vec3(mix(.91,.37,dusk)+.24*delivered);
      if (kind < .5) {
        vMapUv.y -= shop * (88./512.);
        dye = vec3(.94 + .37*wave);
      } else if (kind < 1.5) {
        dye = mix(vec3(.065,.12,.21),vec3(3.8,1.7,.74),wave);
      } else if (kind < 2.5) {
        dye = mix(vec3(.053,1.26,1.52),vec3(3.8,1.4,.26),wave);
      } else if (kind < 3.5) {
        transformed.x += sway*(.35+.22*wind+.69*delivered);
        transformed.y += sway*(.14*wind+.66*delivered);
        transformed.z += sway*(.4*wind+.55*delivered);
      } else if (kind < 4.5) {
        transformed.y += sway*(.12 + .56*delivered)*wind;
        transformed.z += sway*(.19+.78*delivered)*cos(clock*4.+phase*11.);
        dye += .33;
      }
    `),s.fragmentShader=`varying vec3 dye;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= dye;`)};function o(){const s=e.geometry();return s.setAttribute("role",new Nt(t,3)),s.computeBoundingSphere(),s.boundingSphere.radius+=2,new pt(s,i)}return{panel:a,finish:o,uniforms:n}}function St(e,t,n,i,a=yt,o=5){const s=new he(...t),r=new he(...n),c=r.clone().sub(s).normalize(),l=new he(0,0,1);Math.abs(c.z)>.93&&l.set(0,1,0),l.cross(c).normalize();const u=new he().crossVectors(c,l),f=d=>l.clone().multiplyScalar(i*Math.cos(d)).addScaledVector(u,i*Math.sin(d));for(let d=0;d<o;d++){const h=f(Ft*d/o),g=f(Ft*(d+1)/o);e.quad(h.clone().add(s),g.clone().add(s),g.add(r),h.add(r),a)}}function ni(e,t,n,i,a,o,s=10,r){const c=(l,[u,f])=>[t+Math.sin(l)*f,n+u,i+Math.cos(l)*f];for(let l=0;l<s;l++)for(let u=1;u<a.length;u++){const f=Ft*l/s,d=Ft*(l+1)/s,h=a[u-1],g=a[u];e.quad(c(f,h),c(d,h),c(d,g),c(f,g),o,r)}}function vm(e,t){const n=[[36,1.8],[37,4.6],[40,8.7],[44,11],[48,11.7],[52,11],[55.5,8.8],[58,5.4],[59.1,1.9],[59.35,0]],i=(a,o)=>{const[s,r]=n[o],c=Ft*a/36,l=a%2?1.02:1;return[1.25*r*l*Math.sin(c),s,r*l*Math.cos(c)]};for(let a=0;a<36;a++){const o=Math.floor(a/2);for(let s=0;s<n.length-1;s++){const r=i(a,s),c=i(a,s+1),l=o%2?Nc:rr,u=(.51+.49*Math.min(1,s/5))*(.88+.12*Math.cos(a*.174+.9)),f=a%2*.5,d=o%5===2?1:o%7===0?.78:.43;t(5,0,r,i(a+1,s),i(a+1,s+1),c,ar,l.map(h=>h*u),[f,s*d/9,f+.5,(s+1)*d/9]),a%2||St(e,r,c,.071,yt,4),(s===3||s===5)&&St(e,r,i(a+1,s),.103,yt,5)}if(!(a%2)){const s=i(a,5),r=i(a+1,4),c=i(a+2,5);r[1]+=.83,r[0]*=1.012,r[2]*=1.012,St(e,s,r,.089,yt,4),St(e,r,c,.089,yt,4),ni(e,...r,[[-.34,0],[0,.22],[.24,0]],yt,6)}if(a%3===0){const s=a*Ft/36;St(e,i(a,3),[7.9*Math.sin(s),26.62,3.34*Math.cos(s)],.083,Pt)}}ni(e,0,36,0,[[-.1,0],[0,2.2],[.65,2.4],[.84,2.4]],yt,18);for(const a of[-1,1]){const o=12.07*a;for(let r=0;r<28;r++){const c=(f,d,h)=>[d*Math.sin(f*Ft/28),47.6+d*Math.cos(f*Ft/28),h],l=c(r,3.6,o),u=c(r+1,3.6,o);t(5,0,l,u,[0,47.6,o],[0,47.6,o],Ic,[.018,.069,.132]),St(e,l,u,.135,yt,5),e.quad(l,u,c(r+1,3.6,o-1.44*a),c(r,3.6,o-1.44*a),Pt)}const s=o+.06*a;t(5,0,[-2.32,46.13,s],[2.32,46.13,s],[2.32,49.07,s],[-2.32,49.07,s],Uc);for(const r of[-1,1])for(let c=0;c<3;c++){const l=r*(7.4-c*.93),u=48.93-c*1.02;t(5,0,[r*3.42,u-.88,o-.13*a],[l,u+.01,o-1.17*a],[l+r*.83,u+.85,o-1.49*a],[r*3.42,u-.14,o-.13*a],ar,[1.3,.88,.31])}}}function _m(e,t){const n=[[-9.6,1.5,1],[-7.5,.4,3.4],[-5,0,3.9],[5,0,3.9],[7.5,.4,3.4],[9.6,1.5,1]];for(let i=1;i<n.length;i++){const a=([r,c,l],u,f)=>[r,25+c+u,f*l*(.53+.26*u)],o=n[i-1],s=n[i];for(const r of[-1,1]){for(const c of[0,.35,.83,1.35,1.62]){const l=c+(c===0?.35:c===.35?.48:c===.83?.52:.27);e.quad(a(o,c,r),a(s,c,r),a(s,l,r),a(o,l,r),c===0||c===1.35?yt:Pt)}St(e,a(o,1.9,r),a(s,1.9,r),.14,yt)}for(const r of[0,1.88])e.quad(a(o,r,-1),a(s,r,-1),a(s,r,1),a(o,r,1),Pt);for(const r of[o,s])Math.abs(r[0])===9.6&&e.quad(a(r,0,-1),a(r,0,1),a(r,1.88,1),a(r,1.88,-1),Pt)}e.box(0,29.25,0,11.3,4.8,5.95,yo,[.8,.72,.72]);for(const i of[-1,1]){const a=i*3.55;e.quad([-6.35,31.25,a],[6.35,31.25,a],[6.35,34.1,0],[-6.35,34.1,0],ya),St(e,[-6.42,31.22,a],[6.42,31.22,a],.2,Pt);const o=i*5.65;e.quad([o,31.55,-3],[o,31.55,3],[o,34.1,0],[o,34.1,0],yo);for(const s of[-1,1])St(e,[i*6.35,31.25,s*3.55],[i*6.35,34.1,0],.14,Pt);for(const s of[-5.56,-1.87,1.87,5.56])e.box(s,29.22,3*i,.26,4.76,.27,Pt);for(const s of[-3.73,0,3.73]){const r=i*3.04;t(1,1,[s-1.1,27.68,r],[s+1.1,27.68,r],[s+1.1,30.71,r],[s-1.1,30.71,r],hm),e.box(s,27.68,i*3.18,2.57,.25,.56,Pt);for(const c of[-1,1])e.box(s+1.29*c,28.86,i*3.1,.36,2.24,.23,Pt,[.42,.88,.85]);e.quad([s-1.63,26.72,i*3.56],[s+1.63,26.72,i*3.56],[s+1.63,28.57,i*3.56],[s-1.63,28.57,i*3.56],Lc)}e.quad([-2,31.25,a],[2,31.25,a],[0,33.36,a],[0,33.36,a],yo);for(const s of[-1,1])St(e,[2.14*s,31.19,a],[0,33.5,a],.165,Pt),e.quad([2.14*s,31.19,a],[0,33.5,a],[0,33.5,i*.74],[2.14*s,31.19,i*.74],ya);for(let s=0;s<3;s++){const r=i*(6.29+s*.91),c=27.22+.26*s,l=1.56-s*1.36;ni(e,r,c,l,[[0,.43],[.31,.73],[1.08,.65],[1.48,.21],[1.7,.38],[1.74,0]],yo,9,s===1?[.89,.63,.45]:rr),ni(e,r,c,l,[[1.39,.33],[1.54,.29]],Pt,8)}for(let s=0;s<4;s++){const r=i*(4.5+s*1.24),c=26.83+.12*s,l=3.91-s*.21;e.quad([r-1.62,c-3.1-s%2,l],[r+1.62,c-3.1-s%2,l],[r+1.62,c+.6,l],[r-1.62,c+.6,l],um)}St(e,[i*8,27.33,0],[i*8,32.7,0],.11,Pt),St(e,[i*8,32.58,0],[i*12.1,13.8,0],.083,yt);for(let s=0;s<8;s++){const r=s/8,c=r+.092,l=h=>[i*(8+4.1*h),32.58-18.78*h,0],[u,f]=l(r+.046),d=[u+1.4*i,f-1.3,.34];t(3,s*.11,l(r),l(c),d,d,ar,[Nc,pm,rr][s%3],void 0,[0,0,1,1])}St(e,[i*7.5,25.85,1.8],[i*12.81,12,0],.123,Pt),St(e,[i*8.26,26.65,2.4],[i*8.26,20.16,1.52],.09,yt)}St(e,[-6.6,34.17,0],[6.6,34.17,0],.24,yt),e.box(-4.32,33.76,-.85,1,3.4,1.13,[3,1]),e.box(-4.32,35.38,-.85,1.32,.36,1.41,ya)}function xm(e,t){const n=vo(217),i=(r,c,l)=>[c*Math.sin(r),9+c*Math.cos(r),l],a=r=>Math.abs(1-2*r/Ft),o=96;for(let r=0;r<o;r++){const c=Ft*r/o,l=Ft*(r+1)/o,u=Math.max(0,1-Math.abs(r-48)/6),f=Math.max(0,1-Math.abs(r-47)/6);if(St(e,i(c,13-.31*u,0),i(l,13-.31*f,0),.28-.13*u,Pt,6),St(e,i(c,13.31-.5*u,.02),i(l,13.31-.5*f,.02),.088,yt,4),t(2,a(c),i(c,12.48,.69),i(l,12.48,.69),i(l,12.92,.69),i(c,12.92,.69),Ic),!(r>=42&&r<=54)){if(r%2===0){const[d,h]=i(c,13.33,0),g=n.range(.79,1.38);e.quad([d-g,h-g,.32],[d+g,h-g,.32],[d+g,h+g,.32],[d-g,h+g,.32],Lc)}if(r%6===0){const[d,h]=i(c,13.95,0);St(e,i(c,13.12,0),[d,h+.72,.47],.091,yt),ni(e,d,h,.47,[[-1,0],[-.8,.37],[-.64,.4]],yt,8),ni(e,d,h,.47,[[.63,.42],[.82,.39],[.94,0]],fm,8);const g=8;for(let v=0;v<g;v++){const p=(m,E)=>[d+Math.sin(Ft*m/g)*(E?.36:.64),h+E*.7,.47+Math.cos(Ft*m/g)*(E?.36:.64)];for(const m of[-1,0])t(1,a(c),p(v,m),p(v+1,m),p(v+1,m+1),p(v,m+1),dm,[1.16,.92,.7],[v/8,(m+1)*.5,(v+1)/8,(m+2)*.5])}St(e,[d,h-.94,.47],[d,h-1.45,.47],.073,[3,2])}else if(r%6===3){const[d,h]=i(c,13.62,0),g=.43*Math.sin(5*c),v=(p,m)=>[d+p*Math.cos(g)-m*Math.sin(g),h+p*Math.sin(g)+m*Math.cos(g),.86];St(e,i(c,13,0),v(-.56,.42),.05,Pt,4),t(4,r/96,v(-.76,-.48),v(.76,-.48),v(.76,.48),v(-.76,.48),Uc,void 0,void 0,[.23,1,.89,0])}}}const s=(r,c)=>[(r-.5)*18.6,20.93-1.42*(2*r-1)**2+c,1.61+.58*Math.sin(r*Math.PI)];for(let r=0;r<24;r++){const c=r/24,l=(r+1)/24;t(0,1,s(c,-1.57),s(l,-1.57),s(l,1.57),s(c,1.57),[1,1,510,82],void 0,[c,0,l,1])}}function Mm(e){const t=new xt,n=new Di,i=new Di,{panel:a,finish:o,uniforms:s}=gm();vm(n,a),_m(n,a),xm(n,a),ni(i,0,0,0,[[-2.38,0],[-2.26,.27],[-1.89,.24],[-1.87,1.07],[-1.68,1.13],[-1.44,.87],[-.61,.68],[-.3,.4],[-.25,.18],[0,.15]],yt,16);const r=i.mesh(e,{shadow:!1}),c=n.mesh(e,{shadow:!1}),l=o();return r.position.set(0,25.06,2),t.add(c,l,r),{group:t,update({time:u,lit:f,district:d,night:h,calm:g}){s.clock.value=u,s.delivered.value=f,s.shop.value=d,s.dusk.value=h,s.still.value=g?1:0,r.rotation.z=g?0:f*.59*Math.sin(u*8.6)},dispose(){t.removeFromParent(),c.geometry.dispose(),r.geometry.dispose(),l.geometry.dispose(),l.material.map.dispose(),l.material.dispose()}}}const Sm={dayZenith:5750,dayHorizon:4631295,nightZenith:198437,nightHorizon:1321298,sunset:16750683,sunsetZenith:5591732,dayHemi:14938111,dayGround:16768986,nightHemi:9677050,nightGround:11432890,moonSun:10137343,sunDay:2.52,hemiDay:1.83,sunNight:.85,hemiNight:.77,fogNear:40,fogFar:371,fogFarNight:350};function Em(e,t,n,i){const a=Rc({map:e,emissiveMap:t,dayGlow:.044,nightGlow:2.15,alphaTest:.38}),o=a.onBeforeCompile;return a.onBeforeCompile=s=>{o(s),s.uniforms.golden=n,s.uniforms.falloff={value:i<1?1.81:1},s.fragmentShader=`uniform float golden,falloff;
`+s.fragmentShader.replace("#include <alphatest_fragment>",`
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
        }`).replace("#include <fog_fragment>",`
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
        }`).replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"postlands-glaze-1",a}const ea=1800,to=Lt(ea).z;function bm(e,t){const n=vo(981),i=[],a=[];for(let l=-ea;l<=ea*2;l+=4)a.push(Lt(l));const o=new Map,s=[];function r(l,u,f,d,h,g,v,p,m){const E=Math.cos(d)*h,S=-Math.sin(d)*h,x=v===6?68:m?(v%2?53.92:67.92)*g:0,R=v===6?14.6:18.7*g;for(let C=0;C<=Math.ceil(x/6);C++){const D=Math.min(C*6,x),M=l+E*D,_=f+S*D;for(const A of a){if(Math.abs(A.x-M)>R+39||Math.abs(A.z-_)>R+39)continue;const y=14.1+R+Math.abs(Math.sin(A.bank))*Math.min(30,Math.max(4,u+g*35-A.y));if((A.x-M)**2+(A.z-_)**2<y**2)return!1}for(const A of i){const y=_-A.z;if(!(Math.abs(u-A.y)>80)&&(M-A.x)**2+(y-to*Math.round(y/to))**2<(R+A.r+2)**2)return!1}}for(let C=0;C<=Math.ceil(x/6);C++){const D=Math.min(C*6,x);i.push({x:l+E*D,z:f+S*D,r:R,y:u})}const b=v+7*Number(p)+14*Number(m);return o.has(b)||o.set(b,Q1(v,e,p,m,s)),t(o.get(b),l,u,f,d,h,g),!0}for(const[l,u]of[[276,-1],[1076,1],[1510,-1]]){const f=Lt(l),d=Math.atan2(-f.forward.x,-f.forward.z);for(let h=30;h<=53;h+=2){const g=f.x+u*(Math.cos(d)*h-Math.sin(d)*32),v=f.z-u*(Math.sin(d)*h+Math.cos(d)*32);if(r(g,f.y-4,v,d-u*Math.PI/2,1,1,6,!1,!1))break}}const c=[[30,1,3,-7],[92,-1,5,-5],[184,1,3,-1],[160,-1,0,-7],[254,1,4,2],[367,1,1,-6],[415,-1,5,-5],[497,1,0,-5],[535,-1,4,-3],[625,1,2,-5],[725,-1,3,-4],[777,1,1,-4],[854,-1,0,-6],[921,1,4,-4],[982,-1,2,-3],[1111,-1,3,-2],[1170,-1,1,-6],[1228,1,0,-4],[1307,-1,4,-1],[1360,1,3,-7],[1425,1,2,-6],[1548,1,1,-3],[1610,-1,0,-6],[1684,-1,4,-3],[1760,1,3,-3]];r(208,93,-157,.06,1,.96,5,!0,!0);for(const[l,u,f,d]of c){const h=Lt(l),g=Math.atan2(-h.forward.x,-h.forward.z);for(let v=33;v<=57&&!r(h.x+u*Math.cos(g)*v,h.y+d,h.z-u*Math.sin(g)*v,g+u*(f===3?.29:.24),u,1,f,!1,(f===3||f===2)&&v<43);v+=2);}r(312,44,-176,.09,1,1.12,4,!0,!1),r(817,74,-173,-.74,1,1.39,2,!1,!0),r(561,59,-212,2.92,1,1.35,2,!0,!0);for(let l=0;l<210;l++){const u=n.range(-280,1050),f=n.range(to,0),d=n.range(.64,1.13),h=n.range(-5,59),g=l%6,v=n.range(-2.8,2.8);l%3===0&&e<1||a.some(p=>(p.x-u)**2+(p.z-f)**2<67**2)||r(u,h,f,v,1,d,g,!0,l<57)}}function Tm({scene:e,quality:t}){const n=t.detail,i=tr("/textures/postlands.webp"),a=tr("/textures/postlands-lights.webp"),o={value:0},s=Em(i,a,o,n),r=n<1?254:344,c=new Set,l=[],u=new Map,f=new Mr,d=new Bt,h=new gc;function g(S,x,R,b,C,D,M){c.has(S)||(S.computeBoundingSphere(),c.add(S));const _=new pt(S,s);_.position.set(x,R,b),_.rotation.y=C,_.scale.set(M*D,M,M),_.receiveShadow=!0,_.updateMatrix();const A=S.boundingSphere.clone().applyMatrix4(_.matrix),y=S.id*2+ +(D<0);if(u.has(y)||u.set(y,{g:S,side:D,items:[]}),D<0)for(const L of[0,4,8,12])_.matrix.elements[L]*=-1;u.get(y).items.push({matrix:_.matrix,sphere:A,z:b})}for(let S=0;S<ea;S+=100)g(nm(S,n),0,0,0,0,1,1);bm(n,g);for(const S of u.values()){const x=new vc(S.g,s,S.items.length*2);x.receiveShadow=!0,x.frustumCulled=!1,x.scale.x=S.side,x.instanceMatrix.setUsage(co);for(let R=0;R<S.items.length;R++)x.setMatrixAt(R,S.items[R].matrix);x.count=S.items.length,S.mesh=x,l.push(S),e.add(x)}const v=al(s,!1),p=al(s,!0),m=im(e,n);let E;return e.add(v,p),{sky:Sm,ready:Promise.all([i.userData.ready,a.userData.ready]),stop(){return E??=Mm(s)},obstacle(S){const x=cm(S,s);return x.traverse(R=>{R.geometry&&c.add(R.geometry)}),x},update({time:S,night:x,gold:R,camera:b}){o.value=R,m.update(S,x);const C=b.position;v.position.copy(C),p.position.set(C.x+16*Math.sin(C.x*.009),-18,C.z+16*Math.sin(C.z*.009)),f.setFromProjectionMatrix(d.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));for(let D=0;D<l.length;D++){const{mesh:M,items:_}=l[D];let A=0;for(let y=0;y<_.length;y++){const{sphere:L,matrix:U,z:B}=_[y],F=L.center.x-C.x,z=L.center.y-C.y,I=Math.floor((C.z-L.center.z)/to);for(let k=0;k<2;k++){const Z=(I+k)*to,J=L.center.z+Z-C.z;F*F+z*z+J*J>(r+L.radius)**2||(h.copy(L),h.center.z+=Z,f.intersectsSphere(h)&&(U.elements[14]=B+Z,M.setMatrixAt(A++,U)))}}M.count=A,A&&(M.instanceMatrix.needsUpdate=!0)}},dispose(){E?.dispose();for(const{mesh:S}of l)S.removeFromParent(),S.dispose();v.removeFromParent(),p.removeFromParent(),v.geometry.dispose(),p.geometry.dispose(),m.dispose();for(const S of c)S.dispose();s.gradientMap.dispose(),s.dispose(),i.dispose(),a.dispose()}}}const Fe=[1,1,1],Am=Array.from({length:36},(e,t)=>[t%6,Math.floor(t/6)]),In=1800,Co=24,gn=15,Ir=Lt(In).z,ho=Array.from({length:In+1},(e,t)=>Lt(t)),hn=20480,Fc=new Float32Array(hn),wm=new Float32Array(hn*3),Rm=new Float32Array(hn*3),ym=new Float32Array(hn*3),Cm=new Float32Array(hn*2),Oc=new Uint16Array(hn*1.5);for(let e=0;e<hn;e+=4)Oc.set([e,e+1,e+2,e,e+2,e+3],e*1.5);class ai extends _o{constructor(){super({grid:6,inset:.024}),this.count=0,this.p=wm,this.n=Rm,this.c=ym,this.u=Cm}face(t,n,i,a,o,s=Fe,r=0,c=0,l=1,u=1){const f=this.count,d=Am[o],h=.952,g=n[0]-t[0],v=n[1]-t[1],p=n[2]-t[2],m=a[0]-t[0],E=a[1]-t[1],S=a[2]-t[2],x=v*S-p*E,R=p*m-g*S,b=g*E-v*m,C=1/(Math.hypot(x,R,b)||1);if(f>=hn)throw new Error("Lantern block exceeds staging buffer");for(let y=0;y<4;y++){const L=y===0?t:y===1?n:y===2?i:a,U=(f+y)*3;Fc[f+y]=this.vertical?Math.max(0,L[1]+3.66):0,this.p[U]=L[0],this.p[U+1]=L[1],this.p[U+2]=L[2],this.n[U]=x*C,this.n[U+1]=R*C,this.n[U+2]=b*C,this.c[U]=s[0],this.c[U+1]=s[1],this.c[U+2]=s[2]}const D=(d[0]+.024+r*h)/6,M=(d[0]+.024+l*h)/6,_=1-(d[1]+.976-c*h)/6,A=1-(d[1]+.976-u*h)/6;this.u.set([D,_,M,_,M,A,D,A],f*2),this.count+=4}geometry(){const t=new $t;for(const[n,i,a]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(n,new Ot(i.slice(0,this.count*a),a));return t.setIndex(new Ot(Oc.slice(0,this.count*1.5),1)),t}panel(t,n,i,a,o,s,r=Fe,c=0){const l=Math.cos(c)*a/2,u=Math.sin(c)*a/2;this.face([t-l,n,i-u],[t+l,n,i+u],[t+l,n+o,i+u],[t-l,n+o,i-u],s,r)}slab(t,n,i,a,o,s,r,c=Fe,l=r,u=r,f=!0){const d=t-a/2,h=t+a/2,g=i-s/2,v=i+s/2,p=n+o;this.face([d,n,v],[h,n,v],[h,p,v],[d,p,v],u,c),this.face([h,n,g],[d,n,g],[d,p,g],[h,p,g],u,c),this.face([h,n,v],[h,n,g],[h,p,g],[h,p,v],r,c),this.face([d,n,g],[d,n,v],[d,p,v],[d,p,g],r,c),l>=0&&this.face([d,p,v],[h,p,v],[h,p,g],[d,p,g],l,c),f&&this.face([d,n,g],[h,n,g],[h,n,v],[d,n,v],r,c)}hip(t,n,i,a,o,s,r,c,l,u=Fe){const f=(d,h)=>[t+[1,-1,-1,1][d]*(h?r:a)/2,n+h*o,i+[-1,-1,1,1][d]*(h?c:s)/2];for(let d=0;d<4;d++)this.face(f(d,0),f((d+1)%4,0),f((d+1)%4,1),f(d,1),l,u)}ring(t,n,i,a,o,s,r,c,l=Fe,u=0){const f=(d,h)=>[t+Math.sin(d*2*Math.PI/r+u)*(h?s:a),n+h*o,i+Math.cos(d*2*Math.PI/r+u)*(h?s:a)];for(let d=0;d<r;d++)this.face(f(d,0),f(d+1,0),f(d+1,1),f(d,1),c,l)}beam(t,n,i,a,o=Fe){const s=new he(...t),r=new he(...n),c=r.clone().sub(s).normalize(),l=new he(0,0,1);Math.abs(c.z)>.9&&l.set(0,1,0),l.cross(c).normalize().multiplyScalar(i);const u=c.clone().cross(l),f=(d,h)=>d.clone().addScaledVector(l,h&1?1:-1).addScaledVector(u,h&2?1:-1).toArray();for(const[d,h]of[[0,1],[1,3],[3,2],[2,0]])this.face(f(s,d),f(s,h),f(r,h),f(r,d),a,o)}}function rl(e,t,n,i,a,o){const{p:s,n:r,level:c}=e;for(let l=a;l<o;l+=3){const u=t-s[l+2],f=Math.floor(u/In),d=u-In*f,h=Math.floor(d),g=ho[h],v=ho[h+1],p=d-h,m=1-p,E=s[l],S=c[l/3],x=s[l+1]-S,R=g.right,b=v.right,C=g.up,D=v.up,M=R.x*m+b.x*p,_=R.y*m+b.y*p,A=R.z*m+b.z*p,y=C.x*m+D.x*p,L=C.y*m+D.y*p,U=C.z*m+D.z*p;n[l]=g.x*m+v.x*p+E*M+x*y,n[l+1]=g.y*m+v.y*p+E*_+x*L+S,n[l+2]=g.z*m+v.z*p+f*Ir+E*A+x*U,i[l]=r[l]*M+r[l+1]*y-r[l+2]*g.forward.x,i[l+1]=r[l]*_+r[l+1]*L-r[l+2]*g.forward.y,i[l+2]=r[l]*A+r[l+1]*U-r[l+2]*g.forward.z}}function Pm(e,t){const n=e.mesh,{position:i,normal:a}=n.geometry.attributes;i.needsUpdate=a.needsUpdate=!0;const o=Math.floor(t/In),s=ho[t-o*In];n.geometry.boundingSphere.center.set(s.x,s.y+12,s.z+o*Ir)}function Dm(e,t,n){const i=Array.from({length:gn},(l,u)=>{const f=new ai;n(f,u);const d=f.mesh(t),h=d.geometry,g=new Float32Array(f.count*2);for(let v=0;v<f.count;v++){const p=f.p[v*3],m=Math.abs(p),E=f.p[v*3+1],S=f.p[v*3+2],x=(u>=8&&u<13?p:-p)>0,R=1/(1+.14*(m-16)**2+.17*(E-.6)**2),b=1/(1+.36*(m-19)**2+.35*(E-4)**2+.17*(Math.abs(S)-6)**2);g[v*2]=R*(.68+.32*Math.cos(S*.92)),g[v*2+1]=x?b:0}return h.setAttribute("bounce",new Ot(g,2)),h.boundingSphere=new gc(new he,85),h.attributes.position.setUsage(co),h.attributes.normal.setUsage(co),e.add(d),{mesh:d,level:Fc.slice(0,f.count),p:h.attributes.position.array.slice(),n:h.attributes.normal.array.slice(),section:NaN}}),a=new Float32Array(hn*3),o=new Float32Array(hn*3);let s=NaN,r=NaN,c=0;return{update(l){const u=Math.floor((l+12)/Co)-2;if(u!==s){s=u;for(let d=u;d<u+gn;d++){const h=i[(d%gn+gn)%gn];if(h.mesh.castShadow=d-u<=6,h.section===d)continue;const{position:g,normal:v}=h.mesh.geometry.attributes,p=g.array,m=v.array,E=r===d?c:0;for(let S=0;S<E;S++)p[S]=a[S],m[S]=o[S];E<p.length&&rl(h,d*Co,p,m,E,p.length),Pm(h,d*Co),h.section=d}r=u+gn,c=0}const f=i[(r%gn+gn)%gn];if(c<f.p.length){const d=Math.min(c+1536,f.p.length);rl(f,r*Co,a,o,c,d),c=d}},dispose(){for(const{mesh:l}of i)l.removeFromParent(),l.geometry.dispose()}}}const Po=new he,Do=new he,sl=new he,Lm=new Bt;function Um(e,t,n,i){const a=Math.floor(t/In),o=t-a*In,s=Math.floor(o),r=ho[s],c=ho[s+1],l=o-s;Po.lerpVectors(r.right,c.right,l).normalize(),Do.lerpVectors(r.up,c.up,l).normalize(),sl.crossVectors(Po,Do).normalize(),e.position.lerpVectors(r,c,l).addScaledVector(Po,n).addScaledVector(Do,i),e.position.z+=a*Ir,e.quaternion.setFromRotationMatrix(Lm.makeBasis(Po,Do,sl))}const Im=[.32,.2,.12],Wn=[.11,.09,.085],Ri=[1,.91,.8],Zn=[1,.59,.18],ll=[.88,.17,.12],Lo=[.31,.63,.7],Xo=2*Math.PI;function Nm(e,t,n,i){const a=t*29.21,o=n?18:12,s=i===10?33:28;e.ring(a,-3.68,0,10.8,10.1,10.8,o,4),e.ring(a,6.42,0,10.8,.95,11.9,o,11),e.ring(a,7.37,0,11.9,1.32,9.77,o,17);const r=(s-8.69)/4;for(let l=0;l<4;l++){const u=8.69+l*r;e.ring(a,u,0,9.66,r,9.66,o,[0,11,2,5][l]),(l===1||l===3)&&e.ring(a,u,0,10,.57,10,o,10),l===1&&(e.ring(a,u+.56,0,9.75,r-.58,9.75,o,4),e.ring(a,u+r-.6,0,9.74,.72,11.26,o,11),e.ring(a,u+r+.12,0,11.26,.04,9.66,o,17),e.ring(a,u+r+.16,0,11.25,1.68,11.25,o,31))}e.ring(a,s,0,9.68,1.1,11.48,o,11),e.ring(a,s+1.1,0,11.48,.56,11.48,o,17),e.ring(a,s+1.66,0,11.48,.05,9.07,o,10),e.ring(a,s+1.71,0,11.41,1.44,11.41,o,31),e.ring(a,s+1.62,0,9.23,6.33,9.23,o,0),e.ring(a,s+7.95,0,9.23,.79,10.13,o,11),e.ring(a,s+8.74,0,10.13,1,9.54,o,12);const c=(l,u)=>[a+9.54*Math.cos(l*Xo/o)*Math.cos(u),s+9.74+8.5*Math.sin(u),9.54*Math.sin(l*Xo/o)*Math.cos(u)];for(let l=0;l<o;l++){const u=l*Xo/o,f=Math.cos(u),d=Math.sin(u);for(let h=0;h<4;h++){const g=h*.35,v=g+.35;e.face(c(l,g),c(l+1,g),c(l+1,v),c(l,v),17,l%2?Ri:Fe),n&&!(l%2)&&e.beam(c(l,g),c(l,v),.105,27,Zn)}l%2===0&&(e.ring(a+9.24*f,s+1.69,9.24*d,.31,6.33,.31,5,11),n&&e.panel(a+10.91*f,s+1.69,10.91*d,2.67,1.9,22,Fe,u+1.57))}e.ring(a,s+18.06,0,1.99,.49,2.1,8,17),e.ring(a,s+18.55,0,1.8,3.72,1.8,8,0),e.ring(a,s+22.27,0,2.47,3.48,.28,8,12),e.ring(a,s+25.75,0,.25,3.35,.01,6,27,Zn);for(const l of[-8.14,8.14]){const u=t*22.46;e.ring(u,-3.66,l,2.68,11.6,2.68,8,10),e.ring(u,7.94,l,2.68,6.39,2.68,8,0),e.ring(u,14.33,l,3.16,4.86,.21,8,12),e.ring(u,19.19,l,.21,1.95,0,5,27,Zn)}}function Fm(e,t,n,i){const a=t*22,o=-4.6,s=i?34.2:23.8,r=t*(i?2.1:14.92);e.slab(a,14.02,o,3.3,s-14.02,3.23,10),e.slab(a,s-.52,o,4.1,.72,4.16,14),e.ring(a,s,o,1.42,1.13,1.42,8,17);const c=[a,s+12.41,o],l=[r,s+14.37,o+7.32];for(const d of[-.71,.71]){const h=[a+d,s+.84,o+d];e.beam(h,c,.33,14),e.beam(h,[a-t*3.49,s+12.9,o+3.6],.27,14)}const u=[a+t*4.2,s+11.15,o-4.34];if(e.beam(u,l,.37,14),e.slab(u[0],u[1]-2.55,u[2],2.35,2.65,2.36,17),e.beam(c,[a,s+16,o],.14,14),e.beam([a,s+16,o],l,.053,27,Wn),e.beam([a,s+16,o],u,.053,27,Wn),i){const d=[a-t*9.82,s+13.42,o+3.65];e.beam([a,s+4.17,o],d,.32,14),e.beam([a,s+16,o],d,.078,27,Wn),e.beam([a,s+7.17,o],[a-t*13.62,s+13.82,o+5.06],.17,14),e.beam([a,s+7.17,o],u,.18,14),e.ring(a,s+16,o,.38,1.62,.02,6,27,Zn)}const f=[r,s+8.26,l[2]];e.beam(l,f,.062,27,Wn),e.slab(r,s+5.34,l[2],2.22,1.94,2.22,14),e.beam([r-1.08,s+5.39,l[2]+1.15],[r+1.08,s+7.2,l[2]+1.15],.083,27,Zn);for(const d of[-1,1])e.beam(f,[r+d,s+7.24,l[2]+1],.046,27,Wn),n&&e.beam(f,[r+d,s+7.24,l[2]-1],.046,27,Wn),e.slab(r+d*.72,s+5.29,l[2],.13,2.06,2.32,27,Im)}function Om(e,t,n,i){const a=20+(n*7+(t+1)*2)%13,o=t*47.4;e.slab(o,-3.67,0,13,a+3.67,23.94,10,Ri,11,11,!1),e.slab(o,a,0,15.28,1.14,24,11,Fe,10),e.panel(t*39.86,a+1.15,0,24,1.36,31,Fe,Math.PI/2);for(const s of[-1,1]){const r=s*5.96,c=1+(n+2*s+4)%3;for(let u=0;u<c;u++)e.slab(o,a+1.12+u*5,r,8,5,10.7,(u+n)%2?2:0,Fe,-1,5,!1);const l=a+1.12+5*c;e.hip(o,l,r,9.3,3.16,11.51,.6,7.06,(n+s)%3?12:13),i&&e.panel(t*41.72,a+1.11,r,7.32,6.59,21),s===1&&n%2===0&&(e.ring(o,l,r,1.46,6.4,1.46,7,4),e.ring(o,l+6.4,r,1.85,3.62,.12,7,12))}}function Bm(e,t,n,i){const a=t*(i===8?20.36:18.64),o=-3.66,s=n?16:10;e.ring(a,o,0,4.46,.33,4.34,s,10),e.ring(a,o+.33,0,3.94,1.02,3.94,s,11),e.ring(a,o+1.35,0,4.11,.19,3.71,s,10),e.ring(a,o+1.38,0,3.81,.01,0,s,27,Lo),e.ring(a,o+1.38,0,1.17,2.16,.5,8,11),e.ring(a,o+3.54,0,.51,1.06,2.37,s,17),e.ring(a,o+4.6,0,2.37,.06,0,s,27,Lo),e.ring(a,o+4.66,0,.52,1.87,.13,7,27,Zn);for(let r=0;r<(n?10:5);r++){const c=r*Xo/(n?10:5),l=(u,f)=>[a+Math.cos(c)*u,o+f,Math.sin(c)*u];e.beam(l(2.29,4.65),l(2.75,4.19),.05,27,Lo),e.beam(l(2.75,4.19),l(3.19,1.39),.04,27,Lo)}}function Gm(e,t,n){const i=n?18:10;for(let a=0;a<i;a++){const o=t*(14.41+(a+.5)*10/i),s=-3.66+(a+1)*6/i;e.slab(o,-3.68,0,10/i,s+3.68,6.76,10,Ri,11,10,!1)}for(const a of[-1,1]){e.beam([t*14.3,-3.41,a*3.54],[t*24.57,2.78,a*3.54],.31,11),e.beam([t*14.3,-2.12,a*3.54],[t*24.57,4.06,a*3.54],.098,14);for(let o=0;o<=4;o++)e.slab(t*(14.36+o*2.53),-3.66+o*1.5,a*3.54,.26,1.64,.26,17);e.slab(t*21,-3.66,a*6.65,8.2,2.39,5.66,10),e.panel(t*17.44,-1.45,a*6.54,5.5,4.45,21)}e.slab(t*26,-3.67,0,3.22,6.05,8.03,10),e.panel(t*24.49,2.37,0,7.25,6.63,4,Fe,Math.PI/2),e.slab(t*26.93,2.33,0,4.76,6.87,8.19,11),e.hip(t*26.93,9.2,0,6,2.11,9.24,.34,6,12)}function cl(e,t,n,i){const a=t*14.72,o=-3.66;e.slab(a,o,n,1.58,1.16,2.48,14),e.slab(a,o+.5,n,1.63,.77,.98,16,ll),e.slab(a,o+1.24,n,1.65,.18,2.58,14),e.panel(a,o+1.22,n+1.27,1.59,.96,24),e.panel(t*13.88,o+1.19,n,2.48,1,24,Fe,Math.PI/2);const s=n+2.04,r=i?9:6;if(n<-2){const c=n-1.34,l=n+1.37;for(const u of[c,l])e.slab(t*17.51,o,u,.13,6.32,.14,14),e.slab(t*13.96,o,u,.11,4.84,.12,14),e.beam([t*17.51,2.62,u],[t*13.93,1.15,u],.087,14);e.face([t*13.85,1.21,c],[t*13.85,1.21,l],[t*17.61,2.69,l],[t*17.61,2.69,c],16,t<0?Ri:[.95,.59,.52]),e.panel(t*13.85,.75,n,2.71,.49,30,Ri,Math.PI/2),e.panel(t*17.4,o+2.05,n,2.67,3.98,15,Ri,Math.PI/2)}e.ring(a,o,s,.56,.85,.72,r,14),e.ring(a,o+.85,s,.72,.77,.56,r,14),e.ring(a,o+1.62,s,.56,.01,0,r,14);for(const c of[.22,1.32])e.ring(a,o+c,s,.64,.117,.66,r,27,Wn);if(i)for(let c=0;c<12;c++){const l=a+(c%3-1)*.44,u=n+(Math.floor(c/3)-1.5)*.53,f=[Zn,ll,[.48,.69,.15]][c%3];e.ring(l,o+1.42,u,.17,.26,.257,5,27,f),e.ring(l,o+1.68,u,.257,.17,.04,5,27,f)}}const $i=[1,.61,.21],Qt=[.082,.06,.065],po=[.62,.48,.43],ii=[1,.91,.79],Hm=[1,.27,.21],zm=[.74,.09,.066];function Vm(e,t,n,i){const a=t*15.19,o=t*14.3,s=10.48;e.slab(a,s-.84,n+.08,.45,1.64,.25,27,Qt),e.beam([a,s,n],[o,s,n+2.36],.136,27,Qt),e.beam([a,s-.83,n],[o,s,n+1.87],.106,27,Qt);const r=t*15.29,c=n+2.28;e.beam([o,s,n+2.28],[r,s,n+2.28],.126,27,Qt),e.beam([r,s,n+2.28],[r,s-1.14,n+2.28],.095,27,Qt),e.ring(r,s-.88,c,.18,.16,.18,6,27,$i);const l=i?6:4,u=1.26;if(e.ring(r,5.18,c,.17,.51,.92,l,17,po),e.ring(r,5.68,c,1.03,.19,1.04,l,27,Qt),e.ring(r,5.86,c,.88,2.55,u,l,16,[3.5,.067,.023]),e.ring(r,8.4,c,1.36,.21,1.36,l,27,Qt),e.ring(r,8.61,c,1.36,.69,.36,l,17,po),e.ring(r,9.29,c,.33,.26,.14,l,27,$i),i)for(let f=0;f<l;f++){const d=2*Math.PI*f/l,h=Math.sin(d),g=Math.cos(d);e.beam([r+.89*h,5.83,c+.89*g],[r+u*h,8.47,c+u*g],.072,27,Qt)}e.ring(r,5.63,c,1.04,.09,1.04,l,27,$i),e.ring(r,8.47,c,1.37,.08,1.37,l,27,$i),e.ring(r,4.84,c,.085,.43,.27,l,17)}function Uo(e,t,n,i,a,o){const s=t*16.06;for(let r=0;r<6;r++)e.slab(s,-3.68+r*5.88,n,3.98,5.88,3.55,i?14:10,Fe,r===5?11:-1,i?14:10,!1);for(const r of[-3.64,-2.5,10.74,20.51,30.38])e.slab(s,r,n,4.39,r===-3.64?1.16:.49,3.95,i?14:10,ii);for(const r of[1.1,13.04,22.27])e.panel(s,r,n+1.81,3.33,6.36,i?6:4),e.slab(s,r-.16,n+1.91,3.41,.22,.44,11),e.panel(t*14.014,r,n,3.05,6.28,i?1:0,Fe,Math.PI/2);if(a)for(const r of[-1,1])e.slab(s+r*1.72,-2.18,n+1.81,.4,32.57,.26,i?14:10,ii),e.beam([t*14.08,25.38,n],[t*14.08,30.61,n+r*4.65],.22,14);o&&Vm(e,t,n+1.89,a)}function km(e,t,n){const i=n?14:8,a=(o,s,r)=>[t*s,10.96+r+(8.57+r)*Math.sin(o*Math.PI/i),10.22*Math.cos(o*Math.PI/i)];for(let o=0;o<i;o++){const s=a(o,13.98,0),r=a(o+1,13.98,0),c=a(o,13.98,1.05),l=a(o+1,13.98,1.05);e.face(s,r,l,c,11,o%2?ii:Fe),e.face(s,a(o,18,0),a(o+1,18,0),r,10,po),n&&e.beam(s,c,.025,27,Qt),e.face(c,l,[l[0],21,l[2]],[c[0],21,c[2]],10)}e.slab(t*16,20.98,0,4.31,.61,24,11);for(let o=-1;o<=1;o++)e.panel(t*14.01,21.59,o*7.99,8,8.96,o===0?5:0,ii,Math.PI/2),e.panel(t*13.92,21.6,o*7.99,8,1.62,31,Fe,Math.PI/2),n&&e.panel(t*13.84,21.77,o*7.99,5.46,1.47,22,Fe,Math.PI/2);e.slab(t*15.99,30.52,0,4.43,.59,24,14),e.hip(t*15.99,31.1,0,4.68,1.66,24,1.12,23.98,12)}function Bc(e,t,n,i){const a=o=>[1.536*o,n+.044*o*o,t];for(let o=-9;o<9;o++){const s=a(o+.5);s[1]-=1.63;const r=a(o),c=a(o+1);e.face(r,c,[c[0],c[1]-.09,t],[r[0],r[1]-.09,t],14),e.face(a(o+.04),a(o+.96),s,s,16,[ii,Hm,Fe,$i,zm][(o+10)%5]),i&&(o+9)%4===0&&e.panel(r[0],r[1]-2.07,t+.09,1.18,2.07,18)}}function fl(e,t,n,i,a){const o=a?28:14,s=i?3.48:6.33,r=32.99+s,c=(l,u,f=0)=>{const d=Math.PI*l/o;return[(14.22+f)*Math.cos(d),31.35+(s+f)*Math.sin(d),t+u]};for(let l=0;l<o;l++){const u=c(l,0),f=c(l+1,0),d=c(l,0,1.48),h=c(l+1,0,1.48);if(e.face(u,f,h,d,11,l%2?ii:[.85,.76,.7]),e.face(d,h,[h[0],r,h[2]],[d[0],r,d[2]],10),e.face(u,c(l,-n),c(l+1,-n),f,i?10:14,po),!i&&a&&e.beam(u,c(l,-n),.105,14,po),e.face(c(l,-n),c(l+1,-n),[f[0],r,t-n],[u[0],r,t-n],10),a){e.beam(u,d,.032,27,Qt);for(const g of[.13,.52,.95])e.beam(c(l,-n*g),c(l+1,-n*g),.178,14)}}e.slab(0,r,t-n*.5,35.87,.57,n+.43,11);for(let l=-2;l<=2;l++)e.panel(l*6.94,r+.57,t+.19,6.94,1.51,31);if(i){e.slab(0,r+.53,t-n*.5,35.8,.35,3.97,17);for(const l of[-10.4,0,10.4])e.slab(l,r+.89,t-n*.5,10.26,3.37,3.62,8,Fe,17,7),e.hip(l,r+4.26,t-n*.5,10.32,.49,3.75,9.64,2.38,17);for(const l of[-16.9,16.9])e.slab(l,r+.45,t-n*.5,.16,6.01,.16,27,Qt);e.slab(0,r+6.34,t-n*.5,33.93,.085,.085,27,Qt)}else e.slab(0,r+.48,t-n*.5,35.24,4.63,n,4,ii,14,5),e.hip(0,r+5.1,t-n*.5,36.69,3.52,n+1,30,.33,12),e.slab(0,r+8.52,t-n*.5,30.58,.38,.52,14);for(const l of[-1,1])e.slab(l*16.12,31.01,t-n/2,4.32,r-30.97,n,10);Bc(e,t+.19,32.63,a)}function Wm(e,t,n){if(t>=5&&t<=7){for(const i of[-1,1])km(e,i,n),Uo(e,i,12,!1,n,t===6),t===7&&Uo(e,i,-12,!1,n,!1);t===7&&fl(e,7,11,!1,n)}else if(t===1){for(const i of[-1,1])Uo(e,i,0,!1,n,!0);fl(e,2.19,4.38,!0,n)}else if(t===11){for(const i of[-1,1]){for(const a of[-9,9])Uo(e,i,a,!0,n,a===9);e.slab(i*16,30.87,0,4.5,4.18,21.6,6,Fe,14,14);for(const a of[10.88,21.2])e.slab(i*16,a,0,4.4,.61,18,14),e.panel(i*13.89,a+.61,0,17.9,1.47,31,Fe,Math.PI/2)}for(const i of[-9,-3,3,9]){e.slab(0,31.32,i,35.6,1.15,.65,14);for(const a of[-1,1])e.beam([a*15,32.41,i],[0,38.28,i],.35,14)}e.hip(0,32.22,0,37.82,6.31,23.72,.46,22.7,13),e.slab(0,38.39,0,.75,.63,23.21,17),Bc(e,9.38,32.67,n)}}const oi=[.115,.087,.105],ui=[.05,.19,.2],Li=[1,.59,.19],ta=[1,.94,.83],sr=[1,.59,.57],Xm=[.26,.73,.79],qo=[.85,.13,.105],no=[.8,.77,.84],Gc=[12,13,12,17,12];function qm(e){const t=(n,i,a,o,s,r,c)=>{for(let l=0;l<12;l++){const u=12-2*l,f=l%r/r;e.face([n,i,u],[a,o,u],[a,o,u-2],[n,i,u-2],s,c,0,f,1,f+1/r)}};t(-9,-4,9,-4,35,6,Fe);for(const n of[-1,1])t(n*9,-4,n*9.62,-4,10,2,Fe),t(n*9.62,-4,n*13.25,-4,9,3,no),t(n*13.25,-4,n*13.61,-4,32,1,Fe),t(n*13.61,-4,n*13.61,-3.66,10,1,no),t(n*13.61,-3.66,n*14.21,-3.66,10,1,Fe),t(n*14.21,-3.66,n*24,-3.66,9,4,Fe),t(n*24,-3.66,n*55,-3.66,10,6,no)}function Nn(e,t,n,i,a,o=18,s=Fe){e.panel(t,n,i,a*(o===18?.57:.66),a,o,s),e.panel(t,n,i,a*.5,a,o,s,Math.PI/2)}function Ca(e,t,n,i,a,o){e.ring(t,n,i,.3,a*.72,.14,5,14);for(let s=0;s<(o?4:2);s++){const r=s*1.4;e.panel(t+.29*Math.sin(r),n+.39*a+.48*Math.sin(s*4),i+.75*Math.cos(r),Math.min(a*.85,5.46+.9*Math.abs(Math.sin(r))),a*.72,21,Fe,r)}}function di(e,t,n,i,a,o){const s=t*16.1,r=n-i/2,c=n+i/2,l=a%4<2?16:15,u=[Fe,sr,ta,Fe,[.55,.75,1],Fe][a%6],f=.31+.29*(a%4),d=f+1.34,h=t*13.94,g=t*18.38;for(const v of[r+.18,c-.18])e.slab(t*14.28,-3.66,v,.15,f+3.76,.16,14),o&&e.slab(t*17.87,-3.66,v,.19,f+3.76,.19,14),e.beam([t*14.18,f,v],[s,d,v],.1,14),o&&e.beam([t*14.27,f-1.1,v],[t*15.53,f+.64,v],.075,14);for(const v of[h,g])e.face([v,f,r],[v,f,c],[s,d,c],[s,d,r],l,u),e.face([v,f-.43,r],[v,f-.43,c],[v,f,c],[v,f,r],30,u);if(e.face([h,f,c],[g,f,c],[s,d,c],[s,d,c],l,u),e.slab(s,d,n,.13,.11,i+.24,14),a%4===0&&(e.panel(t*14.42,f-1.55,c-.84,1.34,1.48,16,a%8?sr:Xm,Math.PI/2),e.panel(t*14.41,f-1.34,c-1.97,.83,1.35,16,ta,Math.PI/2)),e.slab(s,-3.66,n,2.26,1.07,i-.44,14,Fe,14,14,!1),a%4===1)e.panel(t*15.04,-3.66,n,i-.42,f+3.55,3,Fe,Math.PI/2),e.panel(t*14.65,-2.59,n,i*.78,1.52,22,Fe,Math.PI/2);else if(a%4===2){e.slab(t*15.42,-2.61,n,1,.44,i-.6,14),e.panel(t*14.78,-2.19,n,i-.42,1.48,22,Fe,Math.PI/2);for(const v of o?[-1,0,1]:[0])Nn(e,t*14.6,f-1.32,n+v*i*.28,1.33,v?18:19)}else e.panel(t*14.87,-3.66,n,i-.38,1.94,24,[Fe,[.95,.66,.45],[.69,.9,.71]][a%3],Math.PI/2);if(a%4===1?e.panel(s,-3.66,c-.14,2.66,f+3.52,3):a%4===2?e.panel(s,-2.62,c-.09,2.7,1.64,22):e.panel(s,-3.66,c-.14,2.65,1.94,24),o&&a%2===0){e.ring(t*14.65,-3.66,c+.33,.49,1.16,.49,8,14);for(const v of[-3.53,-2.76])e.ring(t*14.65,v,c+.33,.51,.1,.51,8,27,oi);e.ring(t*14.65,-2.51,c+.33,.5,.04,0,8,14)}a%6===1?(e.beam([t*14.29,f-.28,c-.18],[t*14.29,f-.28,c+.95],.062,14),e.panel(t*14.97,f-1.84,c+.64,2.06,1.64,26)):Nn(e,t*14.43,f-1.47,c-.17,1.45,a%2?18:19)}function Ym(e,t,n,i){const a=t*18.9,o=t*24.1,s=.29,r=4.91,c=6.5,l=i?12:8;for(let u=0;u<l;u++){const f=Math.PI*u/l,d=Math.PI*(u+1)/l,h=(v,p,m=a)=>[m,s+p*Math.sin(v),n+p*Math.cos(v)],g=v=>[a,c,n+5.59*Math.cos(v)];e.face(h(f,r),h(d,r),h(d,5.59),h(f,5.59),11,u%2?ta:no),e.face(h(f,5.59),h(d,5.59),g(d),g(f),10),e.face(h(f,r),h(f,r,o),h(d,r,o),h(d,r),10,[.68,.62,.63])}e.slab(t*21.5,-3.67,n+6,5.2,s+3.67,2.18,10,Fe,10,10,!1),e.slab(t*21.67,s,n+6,5.47,c-s,.82,10,Fe,10,10,!1);for(const u of[-3.65,-.11])e.slab(t*21.47,u,n+6,5.78,.46,2.59,11);e.slab(t*21.46,c,n,6.23,.52,12,10,Fe,10,11),e.panel(t*18.39,c+.52,n,12,1.24,31,Fe,Math.PI/2);for(const u of[20.6,22.34])e.slab(t*u,c+.52,n,.14,.1,12,27,oi);e.panel(t*24.2,-3.66,n,9.72,9.46,4,no,Math.PI/2),e.slab(t*19,5.14,n,.076,.22,.076,27,oi),Nn(e,t*19,3.15,n,2.03,19,[.04,2.6,3.5])}function Km(e,t,n){const i=t*18.66;for(const a of[-5.82,0,5.82]){e.slab(i,7,n+a,.18,5.98,.18,27,ui);for(const o of[-1,1])e.beam([i,11.24,n+a],[i,12.82,n+a+o*1.68],.07,27,ui);e.beam([i,11.5,n+a],[t*21,13.52,n+a],.085,27,ui),e.slab(i,7,n+a,.36,.75,.36,17)}for(let a=0;a<6;a++){const o=Math.PI*a/6,s=Math.PI*(a+1)/6,r=(c,l)=>[t*(21.68+3.62*Math.cos(c)),12.8+1.54*Math.sin(c),n+l];e.face(r(o,-6),r(o,6),r(s,6),r(s,-6),16,a%2?[.22,.54,.61]:[.34,.68,.74]),e.beam(r(o,-6),r(o,6),.055,27,ui),e.beam(r(o,5.98),r(s,5.98),.1,27,ui)}e.slab(i,12.76,n,.36,.26,12,27,ui),Nn(e,i,11.19,n+2.67,1.62,19,[.03,2,3.2])}function Hc(e,t,n,i){e.slab(t,n,i,2.78,.49,10.66,27,oi),e.slab(t,n+.49,i,3.21,3.36,11.25,7,[1.35,.97,.83],12,8),e.slab(t,n+.54,i,3.29,.87,11.33,27,[.61,.038,.028]),e.slab(t,n+1.35,i,3.32,.093,11.39,27,Li),e.slab(t,n+3.67,i,3.28,.16,11.37,27,qo),e.panel(t,n+.49,i+5.71,3.17,3.36,8),e.hip(t,n+3.85,i,3.42,.48,11.62,2.62,10.7,17),e.slab(t,n+4.3,i,2.64,.12,10.7,17);for(const a of[-4,4])e.slab(t,n+.25,i+a,3.23,.26,.29,27,Li)}function ul(e,t,n,i,a,o,s,r){const c=8.4+s%3,l=t*(a+c/2),u=Gc[s%5],f=s%3===1,d=s%2?11:10,h=f?14:d;let g=-3.69;const v=[0,1,2,5,6,0,2,1,5];for(let p=0;p<o;p++){const m=p===0?6.35:4.65+s%3*.32,E=p===0?f||s%2?3:4:v[(s+Math.floor(p/2)*3)%9],S=p===0?d:E;if(e.slab(l,g,n,c,m,i,S,Fe,-1,p===0?E:s%2?2:0,!1),p===0&&e.panel(t*(a-.06),g,n,i-.28,m,E,Fe,Math.PI/2),p>0&&(p+s)%3===1){const x=t*(a-.72);if(e.slab(x,g,n,1.62,.33,i+.32,h),e.panel(t*(a-1.49),g+.31,n,i,1.32,31,Fe,Math.PI/2),e.panel(t*(a-1.54),g+.41,n+.36,i*.65,1.43,22,Fe,Math.PI/2),r)for(const R of[-.36,.36])e.beam([t*a,g-1.43,n+R*i],[t*(a-1.44),g,n+R*i],.13,14)}g+=m,f||p===o-1||p===0?(e.slab(l,g-.35,n,c+2.76,.37,i+.8,14),p!==o-1&&e.hip(l,g,n,c+2.78,.83,i+.82,c-.08,i-.08,u)):e.slab(l,g-.23,n,c+.52,.23,i+.18,11,Fe,11,11,!1)}if(e.hip(l,g,n,c+2.92,2.7,i+1.02,.17,i*.69,u),e.slab(l,g+2.59,n,.5,.35,i*.78,u),s%3===0&&e.slab(l+t*2.26,g+.46,n-2,1.35,3.27,1.46,10,Fe,17),a<23){if(s%3!==1){const m=t*(a-1.03);e.slab(m,2.7,n,1.93,.22,i+.55,14),e.face([t*(a-2.19),2.92,n-i/2],[t*(a-2.19),2.92,n+i/2],[t*(a-.07),4.01,n+i/2],[t*(a-.07),4.01,n-i/2],12);for(const E of[-1,1])e.beam([t*a,1.33,n+E*i*.435],[t*(a-1.89),2.71,n+E*i*.435],.14,14)}const p=t*(a-2.66);e.beam([t*a,6,n+i*.39],[p,6,n+i*.39],.1,27,oi),e.beam([t*a,4.65,n+i*.39],[p,6,n+i*.39],.08,27,oi),s%3!==1&&s!==15&&s!==16?Nn(e,p,3,n+i*.39,3.05,s%2?18:19):e.panel(p,3.7,n+i*.39,1.85,2.28,15),s%8===2&&e.panel(t*(a-1.19),8,n+i*.44,2.46,2.35,25,Fe,t===1?Math.PI:0)}}function $m(e,t,n,i,a,o,s){const r=s?12:8;for(let l=-4;l<n-.01;l+=5.7){const u=Math.min(5.7,n-l);e.ring(t,l,i,a,u,a,r,l<1||u<3?11:o===17?5:0),u>3&&e.ring(t,l,i,a+.18,.36,a+.18,r,11)}e.ring(t,n,i,a,.65,a+.54,r,11),e.ring(t,n+.65,i,a+.36,4.4,a+.36,r,0),e.ring(t,n+5,i,a+.36,.6,a+1.16,r,11),e.ring(t,n+5.6,i,a+1.21,1.58,a*.91,r,o),e.ring(t,n+7.18,i,a*.91,a*.42,a*.67,r,o),e.ring(t,n+7.18+a*.42,i,a*.67,a*.27,.8,r,o);const c=n+7.18+a*.69;e.ring(t,c,i,.83,2.88,.83,6,4),e.ring(t,c+2.88,i,1.23,3,0,6,17),e.ring(t,c+5.5,i,.14,2.4,0,4,27,Li)}function Zm(e,t,n,i){const a=o=>[o,n+.009*o*o,t+.16*o];for(const o of[-1,1]){const s=18.4*o,r=a(s)[1],c=a(s)[2];e.slab(s,12.15,c,.28,r-11.66,.28,17),e.beam([s,15.54,c],[o*20.25,15.54,c],.18,17),e.beam([s,13.79,c],[o*20.25,15.54,c],.18,17),e.slab(s,6.22,c,.27,5.93,.28,17),e.slab(s,-3.66,c,.3,9.9,.3,17),e.panel(s,8.24,c+.19,1.72,5.46,16,qo),e.panel(s,9.61,c+.23,1.59,1.71,26),e.beam([s,8,c],[o*14.1,8,c],.13,14),e.beam([s,6.12,c],[o*15.52,8,c],.11,14),Nn(e,o*14.67,4.89,c,3.18,18),e.ring(s,r+.44,c,.42,1.33,0,5,27,Li),e.panel(s,r-7,c,1.69,6.94,16,qo)}for(let o=-10;o<10;o++){const s=o*1.84,r=s+.92;e.beam(a(s),a(s+1.84),.045,14);const c=a(r);c[1]-=1.46,e.face(a(s+.12),a(s+1.7),c,c,16,[Fe,sr,qo,ta,Li][(o+10+i)%5]),o%4===0&&(e.beam(a(r),c,.036,14),Nn(e,r,n+.009*r*r-3.17,c[2],1.82,18))}}function jm(e,t,n,i){const a=t*18.22,o=t*15.08,s=9.22;e.slab(a,-3.67,n,.37,13.38,.36,14),e.slab(a,-3.68,n,.62,1.05,.63,10),e.slab(t*16.46,s,n,4.06,.31,.34,14),e.beam([a,7.1,n],[t*15.81,s,n],.14,14),e.beam([a,8.36,n],[t*16.88,s,n],.085,27,Li),e.slab(o,s-.75,n,.088,.8,.088,27,oi),e.ring(a,9.71,n,.32,.84,0,6,17);for(const r of[7.32,8.86,9.52])e.slab(a,r,n,.51,.14,.52,17);Nn(e,o,s-4.66,n,3.95,i?19:18)}function Qm(e,t,n){const i=vo(t+413);qm(e);const a=t>=8&&t<13?1:-1;for(const o of[-1,1]){const s=o===a,r=!s&&(t===10||t===2||t===13),c=!s&&(t===4||t===8||t===12),l=!s&&(t===0||t===9);if(r&&(e.vertical=!0,Nm(e,o,n,t),e.vertical=!1),c){Bm(e,o,n,t);for(const f of[-8,8])Ca(e,o*17.62,-3.66,f,10,n)}l&&Gm(e,o,n),t===14&&jm(e,o,-4.68,s);for(let f=0;f<2;f++){const d=f*12-6,h=t*2+f+(o===1?5:0);if(s&&(Ym(e,o,d,n),[1,2,5,6,9,12,14].includes(t)&&Km(e,o,d)),r||l)continue;if(c){ul(e,o,d,9.55,26.6,3+(f+t)%2,h,n);continue}const g=h%7===2,v=(s?25.95:18.95)+(g?3.32:i.range(.1,1.7)),p=(s?3:2)+[0,2,0,1,2,0,3][h%7];ul(e,o,d,g?8.23:i.range(9.3,10.95),v,p,h,n);const m=e.count;if(t===1)di(e,o,d+Math.sign(d)*1.1,5.14,h,n);else if(t>=5&&t<=7)t===6&&f===1?Ca(e,o*16.91,-3.66,d,7.17,n):t===5&&f===0?(di(e,o,-7.16,5.18,h-1,n),cl(e,o,-3.14,n)):di(e,o,d,6.28,h,n),t===6&&f===0&&cl(e,o,-1.36,n);else if(t===11)di(e,o,d*.51,4.76,h,n);else if(g||h%6===0)Ca(e,o*16.74,-3.66,d,g?11:8,n);else if(di(e,o,d+2.42,i.range(4.63,5.57),h,n),h%4!==3)di(e,o,d-3.2,4.55,h+3,n);else{e.slab(o*15,-3,d-3.4,1,.22,3.2,14);for(const E of[-1.1,1.1])e.slab(o*15,-3.66,d-3.4+E,.83,.66,.23,17)}if(t%3===0&&f===0||t%3===2&&!(t===5||t===11)){const E=t%3===0?1.85:1.62;for(let S=m*3;S<e.count*3;S+=3){const x=Math.max(0,18.43-Math.abs(e.p[S]));e.p[S]+=o*E*x/4.68}}}if(s&&(t===9||t===4)&&(e.slab(o*22,7.03,-4.6,4.32,7.06,4.28,6),Fm(e,o,n,t===9)),e.vertical=!0,r||l||t%3===0||t===7||t===11||t===14){Om(e,o,t,n),e.vertical=!1;continue}const u=o*(s?46:40);if($m(e,u,14+i()*16,t%2?-4:4,t%3===1?3.48:t%3===2?5.15:7.35,Gc[(t+(o+1))%5],n),n||t%2){const f=i.range(17,28),d=o*50,h=t%2?8:-8;e.slab(d,-4,h,8,f,8,11,Fe,10,11,!1),e.slab(d,f-4,h,8,5.1,8,0,Fe,10,5,!1),e.hip(d,f+1.1,h,9,3.5,9,2.3,2.3,12),e.ring(d,f+4.6,h,1.16,6,.09,6,17)}e.vertical=!1}Wm(e,t,n),(t===3||t===9||t===13)&&Zm(e,1,34.4,t)}const Jm={dayZenith:2260188,dayHorizon:13549527,nightZenith:201529,nightHorizon:2508147,sunset:16763024,sunsetZenith:9995456,dayHemi:12639487,dayGround:15845053,nightHemi:9486079,nightGround:10259130,moonSun:10338044,noonSun:16769722,sunDay:3.18,sunNight:.7,hemiDay:1.89,hemiNight:.97,fogNear:58,fogFar:284,fogFarNight:232};function eg(e){const t=tr("/textures/lantern.webp",{anisotropy:4}),n=Rc({map:t,alphaTest:.37});return n.defaultAttributeValues={bounce:[0,0]},n.customProgramCacheKey=()=>"lantern-street",n.onBeforeCompile=i=>{i.uniforms.cityNight=mc.night,i.uniforms.keel={value:e},i.vertexShader=`attribute vec2 bounce; varying vec2 pool; varying float clearance;
`+i.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      pool=bounce;
      clearance=length(modelMatrix[3].xyz)<.1 || color.r>4. ? 1. :
        smoothstep(10.45,14.6,-modelViewMatrix[3].z);
    `),i.fragmentShader=`uniform vec3 keel; varying vec2 pool; varying float clearance; uniform float cityNight;
`+i.fragmentShader.replace("#include <color_fragment>",`
      if(clearance<1. && clearance<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))) discard;
      vec3 paint=diffuseColor.rgb;
      vec2 cell=vec2(vMapUv.x,1.-vMapUv.y)*6.;
      vec2 st=fract(cell);
      float tile=floor(cell.y)*6.+floor(cell.x);
      #include <color_fragment>
    `).replace("#include <opaque_fragment>",`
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
    `).replace("#include <fog_fragment>",`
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
    `)},n}const Me=e=>[e%6,Math.floor(e/6)],tg=e=>Math.max(.45,Math.min(1,e??1)),rn=e=>{const t=new Ve(e);return[t.r,t.g,t.b]},io=rn(5325119),Kt=rn(15914162),At=rn(16771525),Mt=rn(14121848),En=rn(6004376),ht=rn(7505310),zt=rn(9394247),Et=rn(16764790),gt=rn(16760423);rn(12050639);const Io=rn(2645348),ye=(e,t,n,i,a,o,s=[1,1,1],r=0)=>e.quad([r-t/2,n,a+Math.sign(a||1)*.045],[r+t/2,n,a+Math.sign(a||1)*.045],[r+t/2,i,a+Math.sign(a||1)*.045],[r-t/2,i,a+Math.sign(a||1)*.045],Me(o),s),Dt=(e,t,n,i,a,o,s=[1,1,1],r=0)=>e.quad([a+Math.sign(a||1)*.045,n,r-t/2],[a+Math.sign(a||1)*.045,n,r+t/2],[a+Math.sign(a||1)*.045,i,r+t/2],[a+Math.sign(a||1)*.045,i,r-t/2],Me(o),s),ng=(e,t,n,i,a,o=At)=>{e.box(0,i,0,t,.42,n,Me(a),o,{top:Me(a)}),e.box(0,i+.24,0,Math.max(1.2,t-.36),.12,Math.max(1.2,n-.36),Me(a),o)},ig=(e,t,n,i=Kt)=>e.box(0,de+t.height/2,0,t.width,t.height,t.depth,Me(n),i);function og(e,t,n){const i=t.width,a=t.depth;de+t.height;const o=8.1,s=o-de;e.box(0,de+s/2,0,i-.5,s,a-.5,Me(10),Kt);for(const l of[-i/2+.38,i/2-.38])for(const u of[-a/2+.38,a/2-.38])e.box(l,de+s/2,u,.58,s-.35,.64,Me(10),At);for(const l of[de+3.1,de+7,o-.28])e.box(0,l,0,i-.12,.22,a-.12,Me(17),Et),e.box(0,l-.18,0,i-.28,.12,a-.28,Me(11),At);const r=o-4.55,c=o-.25;ye(e,4.3,r,c,-a/2-.08,20,Io),ye(e,4.3,r,c,a/2+.08,20,Io),Dt(e,4.3,r,c,-i/2-.08,20,Io),Dt(e,4.3,r,c,i/2+.08,20,Io);for(const l of[-1.75,1.75])ye(e,.72,de+4,de+6,-a/2-.09,0,ht,l),ye(e,.72,de+4,de+6,a/2+.09,0,ht,l);Dt(e,.72,de+4,de+6,-i/2-.09,0,ht,-1.75),Dt(e,.72,de+4,de+6,i/2+.09,0,ht,1.75),ye(e,2.25,de+.45,de+2.75,-a/2-.1,4,At),ye(e,2.25,de+.45,de+2.75,a/2+.1,4,At),Dt(e,2.25,de+.45,de+2.75,-i/2-.1,4,At),Dt(e,2.25,de+.45,de+2.75,i/2+.1,4,At),e.box(0,8.25,0,i-.1,.3,a-.1,Me(17),En),e.box(0,8.55,0,i-.7,.3,a-.7,Me(12),Mt),e.box(0,8.9,0,i-1.4,.4,a-1.4,Me(12),Mt),e.box(0,9.3,0,i-2.2,.4,a-2.2,Me(17),En),e.box(0,9.65,0,i-3,.3,a-3,Me(17),Et),e.box(0,9.9,0,.46,.2,.46,Me(17),Et),n>.55&&(ye(e,.72,de+6.4,de+8.2,-a/2-.03,18,gt,-1.7),ye(e,.72,de+6.4,de+8.2,-a/2-.03,18,gt,1.7),ye(e,.72,de+6.4,de+8.2,a/2+.03,18,gt,-1.7),ye(e,.72,de+6.4,de+8.2,a/2+.03,18,gt,1.7))}function ag(e,t,n){e.box(0,de+t.height/2,0,t.width-.5,t.height,t.depth-.5,Me(1),zt);const i=t.depth,a=de+t.height;[{y:de+3.6,w:6.65,h:3.2,roof:12},{y:de+7.05,w:6,h:3.1,roof:13},{y:de+10.5,w:4.75,h:2.8,roof:12}].forEach((s,r)=>{e.box(0,s.y,0,s.w,s.h,i-.5,Me(r===1?1:11),r===1?At:Kt),ng(e,s.w+.28,i,s.y+s.h/2+.22,s.roof,r===1?ht:Mt),e.box(0,s.y+s.h/2+.02,0,s.w+.5,.34,i+.2,Me(12),Mt),e.box(0,s.y+s.h/2-.22,0,s.w+.34,.12,i+.12,Me(17),Et),ye(e,s.w-.7,s.y-s.h/2+.52,s.y+s.h/2-.38,-i/2-.04,r===1?1:0,r===1?zt:ht),ye(e,s.w-.7,s.y-s.h/2+.52,s.y+s.h/2-.38,i/2+.08,r===1?1:0,r===1?zt:ht),Dt(e,i-.75,s.y-s.h/2+.52,s.y+s.h/2-.38,-s.w/2-.04,r===1?1:0,r===1?zt:ht),Dt(e,i-.75,s.y-s.h/2+.52,s.y+s.h/2-.38,s.w/2+.04,r===1?1:0,r===1?zt:ht),r<2&&ye(e,s.w-.45,s.y-s.h/2+.08,s.y-s.h/2+.34,-i/2-.055,6,zt),r<2&&ye(e,s.w-.45,s.y-s.h/2+.08,s.y-s.h/2+.34,i/2+.1,6,zt),r<2&&(Dt(e,i-.24,s.y-s.h/2+.08,s.y-s.h/2+.34,-s.w/2-.055,6,zt),Dt(e,i-.24,s.y-s.h/2+.08,s.y-s.h/2+.34,s.w/2+.055,6,zt))}),e.box(0,de+1.2,-i/2-.07,5.8,.12,.13,Me(14),io),n>.58&&(ye(e,.74,de+4.7,de+6,-i/2-.055,25,Et,-2.15),ye(e,.74,de+4.7,de+6,-i/2-.055,25,Et,2.15),ye(e,.82,de+7.9,de+9.4,-i/2-.055,18,gt,-2.1),ye(e,.82,de+7.9,de+9.4,-i/2-.055,18,gt,2.1)),ye(e,4.9,de+.7,de+2.8,i/2+.1,4,At),ye(e,1,de+4.8,de+6.2,i/2+.1,18,gt,-2.1),ye(e,1,de+4.8,de+6.2,i/2+.1,18,gt,2.1),e.box(0,a-.24,0,2.8,.22,2.8,Me(12),Mt)}function rg(e,t,n){const i=t.depth,a=-i/2-.045,o=i/2+.045;e.box(0,-2.28,0,6.62,3.44,7.62,Me(3),Kt),e.box(0,2.72,0,6.38,6.56,7.38,Me(14),zt),e.box(0,8.48,0,5.86,4.96,6.86,Me(11),At),e.box(0,12.1,0,5.36,2.4,6.36,Me(2),Mt),e.box(0,-.32,a+.1,6.74,.48,.48,Me(15),Mt),e.box(0,-.32,o-.1,6.74,.48,.48,Me(16),At),ye(e,5.45,-3.6,-.84,a-.045,24,At),ye(e,5.45,-3.6,-.84,o+.045,24,At),n>.52&&(ye(e,1.15,-3.26,-1.2,a-.06,25,Et,-2.2),ye(e,1.15,-3.26,-1.2,a-.06,26,Mt,2.2)),e.box(0,6.02,a+.05,5.98,.28,.58,Me(14),zt),ye(e,5.34,6.16,7.02,a-.07,6,zt);for(const u of[-2.45,0,2.45]){e.box(u,5.72,a+.12,.17,1.05,.18,Me(14),io);const f=u<0?1:-1;e.quad([u,4.35,a-.08],[u+f*1.7,5.35,a-.08],[u+f*1.7,5.47,a-.08],[u,4.47,a-.08],Me(14),Et)}ye(e,4.92,.78,5.34,a-.14,11,[1,.9,.75]),ye(e,4.92,.78,5.34,o+.14,11,[1,.9,.75]);for(const u of[-2.45,2.45])e.box(u,3.08,a-.14,.2,4.7,.14,Me(14),zt),e.box(u,3.08,o+.14,.2,4.7,.14,Me(14),zt);e.box(0,5.44,a-.14,5.35,.18,.14,Me(14),Et),e.box(0,5.44,o+.14,5.35,.18,.14,Me(14),Et),ye(e,1.12,1.2,3.82,a-.14,0,ht,-1.42),ye(e,1.12,1.2,3.82,a-.14,0,ht,1.42),ye(e,.98,1.18,2.8,a-.14,25,Et,-1.65),ye(e,.98,1.18,2.8,a-.14,22,At,1.65),ye(e,1.12,1.2,3.82,o+.14,0,ht,-1.42),ye(e,1.12,1.2,3.82,o+.14,0,ht,1.42),e.quad([-2,1,4.22],[2,1,4.22],[2,4.7,4.22],[-2,4.7,4.22],Me(11),[1,.91,.78]),e.quad([-2,1,4.265],[2,1,4.265],[2,4.7,4.265],[-2,4.7,4.265],Me(25),Et),ye(e,.78,5.82,7.08,a-.14,18,gt,-2.55),ye(e,.78,5.82,7.08,a-.14,18,gt,2.55),ye(e,.78,5.82,7.08,o+.14,18,gt,-2.55),ye(e,.78,5.82,7.08,o+.14,18,gt,2.55),ye(e,1.14,1.14,4.18,a-.06,1,ht,-2.15),ye(e,1.14,1.14,4.18,a-.06,1,ht,2.15),ye(e,1.14,1.14,4.18,o+.06,1,ht,-2.15),ye(e,1.14,1.14,4.18,o+.06,1,ht,2.15),Dt(e,5.24,1.14,4.18,-3.22,1,ht,0),Dt(e,5.24,1.14,4.18,3.22,1,ht,0),ye(e,4.8,7.12,10.45,a-.07,0,At),ye(e,4.8,7.12,10.45,o+.07,0,At);for(const u of[-1.78,0,1.78])ye(e,1.2,7.55,10.12,a-.095,5,gt,u),ye(e,1.2,7.55,10.12,o+.095,5,gt,u);for(const u of[-2.46,2.46])ye(e,.72,6.98,8.42,a-.11,18,gt,u),ye(e,.72,6.98,8.42,o+.11,18,gt,u);e.box(0,10.62,0,6,.32,7,Me(17),En),e.box(0,11.02,0,5.72,.3,6.72,Me(12),Mt),e.box(0,11.42,0,5.42,.3,6.42,Me(12),Mt),e.box(0,11.82,0,5.02,.3,6.02,Me(17),Et),e.box(0,12.2,0,4.52,.28,5.52,Me(12),Mt);const s=13.3,r=2.62,c=3.12,l=.26;e.quad([-r,s,-c],[r,s,-c],[l,15,0],[-l,15,0],Me(12),Mt),e.quad([r,s,c],[-r,s,c],[-l,15,0],[l,15,0],Me(12),Mt),e.quad([-r,s,c],[-r,s,-c],[-l,15,-.72],[-l,15,.72],Me(12),Mt),e.quad([r,s,-c],[r,s,c],[l,15,.72],[l,15,-.72],Me(12),Mt),e.quad([-l,14.97,-.72],[l,14.97,-.72],[l,15,.72],[-l,15,.72],Me(17),Et)}function sg(e,t,n){const i=t.depth;de+t.height,e.box(0,-.48,0,t.width-.5,7.05,i-.5,Me(11),At),e.box(0,de+1,0,t.width-.22,.28,i-.22,Me(17),En),ye(e,3.7,de+.55,de+3.05,i/2+.1,4,Kt),ye(e,3.7,de+.55,de+3.05,-i/2-.1,4,Kt),Dt(e,3.7,de+.55,de+3.05,-t.width/2-.1,5,ht),Dt(e,3.7,de+.55,de+3.05,t.width/2+.1,5,ht),e.box(0,3.12,0,4.7,.34,5.7,Me(17),En),e.box(0,3.52,0,4,.42,5,Me(12),Mt),e.box(0,4.03,0,3.2,.46,4.2,Me(12),Mt),e.box(0,4.58,0,2.35,.48,3.3,Me(17),Et),e.box(0,5.14,0,1.45,.5,2.25,Me(17),Et),e.box(0,5.78,0,.55,.78,.75,Me(17),Et),n>.5&&(ye(e,.82,de+3.3,de+4.65,i/2+.1,25,Et),ye(e,.75,de+1.3,de+2.65,i/2+.11,18,gt,-1.62),ye(e,.75,de+1.3,de+2.65,i/2+.11,18,gt,1.62),ye(e,.75,de+1.3,de+2.65,-i/2-.11,18,gt,-1.62),ye(e,.75,de+1.3,de+2.65,-i/2-.11,18,gt,1.62),Dt(e,.75,de+1.3,de+2.65,-t.width/2-.11,22,En,-1.5),Dt(e,.75,de+1.3,de+2.65,t.width/2+.11,22,En,1.5))}function lg(e,t,n){const i=t.width,a=t.depth,o=t.height;e.box(0,0,0,i,o,a,Me(10),ht),e.box(0,-.96,0,i,.34,a+.05,Me(17),En);for(const r of[-14.6,14.6])e.box(r,-1.25,0,1.36,5.5,a,Me(10),Kt);for(const r of[-a/2-.05,a/2+.05])for(const c of[-12.4,-8.3,-4.15,0,4.15,8.3,12.4])e.box(c,.02,r,.16,o+.2,.12,Me(29),io),Math.abs(c)<12&&e.box(c+2,.02,r,.11,o+.2,.1,Me(29),io);const s=(r,c,l)=>{const u=new Bt().makeRotationZ(c);u.setPosition(r,0,l),e.at(u,f=>f.box(0,0,0,3.8,.1,.1,Me(29),io))};for(const r of[-10.4,-6.25,-2.1,2.1,6.25,10.4])s(r,.48,-a/2-.08),s(r,-.48,-a/2-.08),s(r,.48,a/2+.08),s(r,-.48,a/2+.08);if(ye(e,8.2,-1.13,1.08,-a/2-.08,7,Mt),n>.56){ye(e,10.5,-1,1,a/2+.08,7,Mt);for(const r of[-11,-5.5,0,5.5,11])e.box(r,-1.52,0,.62,.36,a+.2,Me(10),Kt)}}function cg(e,t,n){const i=t.width,a=t.depth,o=t.height,s=10,r=i/s,c=n>.5?[1,-1]:[1];e.box(0,0,0,i,o,a,Me(14),Kt),e.box(0,o/2+.1,0,i+.3,.2,a+.5,Me(12),At),e.box(0,o/2-.13,0,i,.12,a+.16,Me(17),Et),e.box(0,-o/2+.1,0,i,.2,a+.16,Me(17),En);for(const l of c){const u=l*(a/2+.01);for(let f=0;f<s;f++){const d=-i/2+r*(f+.5);ye(e,r-.3,-o/2+.2,o/2-.2,u,f%3===1?3:1,[1,1,1],d),e.box(d-r/2,0,l*(a/2+.05),.26,o-.3,.12,Me(14),Mt),ye(e,r,-o/2-.62,-o/2+.06,u,30,f%2?At:[1,1,1],d)}for(const f of[-10.5,-4.5,1.5,7.5,13])ye(e,1.15,-2.95,-1.7,u*.6,18,gt,f)}for(const l of[-14.35,14.35])e.box(l,-3.4,0,.9,5.2,a-.1,Me(11),Kt),e.box(l,-1.35,0,1.25,.3,a+.3,Me(17),Et),e.box(l,-5.9,0,1.3,.5,a+.4,Me(10),Kt)}function fg(e,t,n=1){const i=new _o({grid:6,inset:.024}),a=tg(n);switch(e.type){case"clocktower":og(i,e,a);break;case"teahouse":ag(i,e,a);break;case"marketstack":rg(i,e,a);break;case"trambridge":lg(i,e,a);break;case"lanternspan":cg(i,e,a);break;case"kiosk":sg(i,e,a);break;default:ig(i,e,11,Kt)}e.kind==="tower"&&i.box(0,de-.5,0,e.width+.24,1.3,e.depth+.24,Me(10),Kt);const o=new xt,s=i.mesh(t,{shadow:!0});return s.name=`lantern-${e.type}`,o.add(s),o}const oo=[1,.91,.76],Je=[1,.59,.18],ug=[.035,.19,.21],dg=[.07,.34,.35],dl=[.67,.075,.045],Yo=[.94,.19,.085],xn=[.035,.055,.075],hl=[1,.56,.2],hg=[.14,.62,.72],zc=["NIGHTJAR RADIO","COMET COFFEE","MOSS & MOON"],Rn=[-2.62,-2.18,-1.75,-1.31,-.87,-.44,0,.44,.87,1.31,1.75,2.18,2.62],Vc=e=>Math.max(0,Math.min(1,e)),pl=e=>{const t=Vc(e);return t*t*(3-2*t)};function Zi(e,t,n,i,a,o,s,r,c=0){const l=Math.cos(c)*a/2,u=Math.sin(c)*a/2;return e.face([t-l,n,i-u],[t+l,n,i+u],[t+l,n+o,i+u],[t-l,n+o,i-u],s,r)}function pg(e,t,n,i,a,o,s,r,c){const l=o/2;return e.face([t*n,i,a-l],[t*n,i,a+l],[t*n,i+s,a+l],[t*n,i+s,a-l],r,c)}function ml(e,t,n,i,a){const o=e.count;a();const s=e.count;s>o&&t.push({start:o,end:s,kind:n,phase:i})}function mg(){if(typeof document>"u"){const i=new Uint8Array([20,49,57,255]),a=new br(i,1,1,on);return a.colorSpace=Qn,a.needsUpdate=!0,{texture:a,canvas:null,context:null}}const e=document.createElement("canvas");e.width=512,e.height=128;const t=new Tr(e);t.colorSpace=Qn,t.anisotropy=4;const n=e.getContext("2d");return{texture:t,canvas:e,context:n}}function gg(e,t,n){if(!e||!t)return;const i=zc[n];e.clearRect(0,0,t.width,t.height),e.fillStyle="#102e38",e.fillRect(2,2,508,124),e.fillStyle="#d18444",e.fillRect(9,9,494,110),e.fillStyle="#173642",e.fillRect(14,14,484,100),e.strokeStyle="#f1b761",e.lineWidth=3,e.strokeRect(18,18,476,92),e.textAlign="center",e.textBaseline="middle",e.font='700 48px "Arial Narrow", Impact, sans-serif',e.fillStyle="#fff0c6",e.fillText(i,256,64),e.fillStyle="#4bc2c6",e.beginPath(),e.arc(33,64,7,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(479,64,7,0,Math.PI*2),e.fill()}function vg(e){const t=new ai,n=[];t.beam([-31,31.52,0],[31,31.52,0],.085,27,Je),t.beam([-29,31.3,.18],[0,31.08,.18],.05,14,xn),t.beam([0,31.08,.18],[29,31.3,.18],.05,14,xn);for(const l of[-6.2,-2.1,2.1,6.2])t.beam([l,31.48,0],[l-Math.sign(l||1)*1.65,29.08,0],.075,27,Je),t.beam([l,31.48,0],[l+Math.sign(l||1)*1.65,29.08,0],.055,14,xn);t.slab(0,24.15,0,15.6,3.12,10.8,10,ug),t.slab(0,24.18,5.48,15.82,.18,.18,27,Je),t.slab(0,24.18,-5.48,15.82,.18,.18,27,Je),t.slab(0,26.48,0,15.82,.17,10.98,27,Je),t.slab(0,27.08,0,16.02,.38,11.12,27,dl),t.hip(0,27.46,0,16.7,1.3,11.42,11.35,8.34,17,dg),t.slab(0,28.72,0,11.7,.2,8.42,17,Yo),t.beam([-8.35,27.48,-5.78],[-8.35,27.48,5.78],.16,27,Je),t.beam([8.35,27.48,-5.78],[8.35,27.48,5.78],.16,27,Je);for(const l of[-3.6,-1.8,0,1.8,3.6])t.beam([-5.65,28.81,l],[5.65,28.81,l],.07,27,Je);for(const l of[-6.2,-2.1,2.1,6.2])t.ring(l,31.25,0,.56,.34,.7,10,27,Je),t.ring(l,31.19,5.78,.5,.3,.62,10,27,Je),t.beam([l,30.86,0],[l,31.48,0],.08,27,Je),t.beam([l,31.3,0],[l,31.3,5.78],.075,27,Je),t.beam([l-.44,29.18,5.78],[l,31.2,5.78],.06,27,Je),t.beam([l+.44,29.18,5.78],[l,31.2,5.78],.06,27,Je);for(let l=0;l<7;l++){const u=-5.92+l*1.97;ml(t,n,"window",l*.11,()=>Zi(t,u,25.1,5.57,1.36,1.18,16,hl)),t.beam([u-.68,25.06,5.59],[u-.68,26.34,5.59],.04,27,Je)}t.beam([-6.62,25.69,5.59],[6.62,25.69,5.59],.04,27,Je);for(const l of[-1,1]){for(let u=0;u<3;u++){const f=-3.55+u*3.55;ml(t,n,"window",.32+u*.15,()=>pg(t,l,7.86,25.1,f,1.56,1.18,16,hl))}t.beam([l*7.89,25.69,-4.35],[l*7.89,25.69,4.35],.04,27,Je)}t.slab(0,24.45,5.86,7.8,.22,.65,14,Je),t.slab(0,24.64,5.95,7.38,.74,.16,11,dl);for(let l=0;l<5;l++){const u=-3+l*1.5;t.slab(u,24.84,6.06,1.12,.45,.16,3,xn),t.slab(u,25.29,6.07,1.22,.08,.2,27,Je)}for(const l of[-2.8,0,2.8])t.ring(l,24.04,5.77,.52,.78,.62,8,11,[1,.74,.46]),t.slab(l,24.81,5.77,.78,.08,.7,27,oo);const i=13.02,a=e>.75?24:20;for(let l=0;l<a;l++){const u=l*Math.PI*2/a,f=(l+1)*Math.PI*2/a,d=[Math.sin(u)*i,9+Math.cos(u)*i,.72],h=[Math.sin(f)*i,9+Math.cos(f)*i,.72];t.beam(d,h,.4,27,xn)}for(let l=0;l<9;l++){const u=Math.PI*.06+l*Math.PI*.88/8,f=Math.sin(u)*i,d=9+Math.cos(u)*i,h=l%2?1.08:.72;t.beam([f,d,.74],[f,d-h,.74],.035,14,Je),Zi(t,f,d-h-.18,.74,.7,.52,16,l%2?Yo:oo)}for(const l of[-1,1]){const u=l*10.75;t.beam([u,11.4,.76],[u,9.7,.76],.04,14,Je),Zi(t,u,8.55,.76,1.05,1.24,16,l<0?Yo:oo)}const o=e>.75?Rn.length:7,s=13.1;for(let l=0;l<o;l++){const u=e>.75?Rn[l]:Rn[Math.floor(l*Rn.length/o)],f=Math.sin(u)*s,d=9+Math.cos(u)*s,h=l%2===0,g=h?2.25:1.76,v=h?.78:.98,p=l%2?[1.28,.24,.1]:[1.28,.9,.4];t.beam([f,d,.78],[f,d,1.22],.08,27,Je),t.ring(f,d-g*.5,1.22,v*.72,g*.18,v,10,16,p),t.ring(f,d-g*.32,1.22,v,g*.64,v*.94,10,16,p),t.ring(f,d+g*.32,1.22,v*.94,g*.18,v*.72,10,16,p),t.ring(f,d-g*.19,1.22,v*.92,.08,v*.98,10,27,Je),t.ring(f,d+g*.18,1.22,v*.96,.08,v*.9,10,27,Je),t.slab(f,d-g*.53,1.22,v*1.4,.11,v*1.4,27,xn),t.slab(f,d+g*.5,1.22,v*1.4,.11,v*1.4,27,xn),t.beam([f,d+g*.5,1.22],[f,d+.9,1.22],.045,14,Je),t.beam([Math.sin(u)*i,9+Math.cos(u)*i,1.02],[f,d,1.22],.05,14,Je),t.beam([f,d-g*.53,1.22],[f,d-g*.53-.8,1.22],.045,14,Je),Zi(t,f,d-g*.53-1.18,1.22,.28,.48,16,p);for(let m=0;m<4;m++){const E=u+m*Math.PI*.5;t.beam([f+Math.cos(E)*v*.88,d-g*.36,1.22+Math.sin(E)*v*.18],[f+Math.cos(E)*v*.88,d+g*.36,1.22+Math.sin(E)*v*.18],.022,27,xn)}}const r=t.geometry(),c=new Ot(new Float32Array(t.count*2),2);return r.setAttribute("bounce",c),{geometry:r,bounce:c,ranges:n,triangles:r.index.count/3}}function _g(e){const t=new ai,n=[],i=(f,d,h)=>{const g=t.count;h();const v=t.count;v>g&&n.push({start:g,end:v,kind:f,phase:d})},a=13.02,o=e>.75?24:20;for(let f=0;f<o;f++){const d=f*Math.PI*2/o,h=(f+1)*Math.PI*2/o;i(0,f/o,()=>t.beam([Math.sin(d)*a,9+Math.cos(d)*a,1.02],[Math.sin(h)*a,9+Math.cos(h)*a,1.02],.13,19,hg))}const s=e>.75?Rn.length:7,r=13.1;for(let f=0;f<s;f++){const d=e>.75?Rn[f]:Rn[Math.floor(f*Rn.length/s)],h=Math.sin(d)*r,g=9+Math.cos(d)*r,v=f%2===0?2.25:1.76,p=f%2===0?.78:.98,m=f%2?[1.28,.24,.1]:[1.28,.9,.4];i(1,f/s,()=>t.ring(h,g-v*.45,1.42,p*.78,v*.9,p*.88,10,19,m))}const c=t.geometry(),l=new Ot(new Float32Array(t.count),1),u=new Ot(new Float32Array(t.count),1);for(const f of n)l.array.fill(f.phase,f.start,f.end),u.array.fill(f.kind,f.start,f.end);return c.setAttribute("phase",l),c.setAttribute("kind",u),{geometry:c,phase:l,kind:u,ranges:n,triangles:c.index.count/3}}function xg(e){const t=new ai;t.beam([0,1.18,0],[0,.42,0],.075,27,Je),t.ring(0,-.12,0,.56,.82,.72,12,19,Je),t.slab(0,-.2,0,1.42,.14,1.42,27,oo),t.ring(0,-.34,0,.12,.32,.18,8,27,xn);const n=t.mesh(e,{shadow:!1});return n.position.set(0,23.48,6.18),n}function Mg(e){const t=new ai;for(const i of[-.58,0,.58])t.beam([i,.42,0],[i+.08,-.52-Math.abs(i)*.14,0],.035,14,Je),Zi(t,i+.08,-.92-Math.abs(i)*.14,0,.22,.45,16,i?Yo:oo);const n=t.mesh(e,{shadow:!1});return n.position.set(10.7,8.22,.75),n}function Sg(){return new vt({uniforms:{lit:{value:0},night:{value:0}},vertexShader:`attribute float phase; attribute float kind; varying float vPhase; varying float vKind; varying vec3 vColor;
      void main(){ vPhase=phase; vKind=kind; vColor=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`uniform float lit; uniform float night; varying float vPhase; varying float vKind; varying vec3 vColor;
      void main(){
        float wave=vKind<.5?1.0:smoothstep(vPhase-.08,vPhase+.28,lit*1.32);
        vec3 cool=vec3(.04,.78,1.0), warm=vec3(1.0,.42,.055);
        vec3 paperEdge=mix(vColor,vec3(1.0,.20,.035),.34);
        vec3 hue=vKind<.5?mix(cool,warm,smoothstep(.12,.78,lit)):mix(paperEdge,vec3(1.0,.56,.12),lit*.45);
        float intensity=vKind<.5?mix(1.08,1.72,lit)+night*.12:mix(.2,1.12,wave)+night*.12;
        float alpha=vKind<.5?mix(.78,1.0,lit):mix(.24,.98,wave);
        gl_FragColor=vec4(hue*intensity,alpha);
      }`,vertexColors:!0,transparent:!0,depthWrite:!1,side:Ct,blending:ei,toneMapped:!1})}function Eg({material:e,detail:t=1}){const n=new xt;n.name="lantern-circuit-stop";const i=vg(t),a=new pt(i.geometry,e);a.castShadow=!0,a.receiveShadow=!0;const o=_g(t),s=Sg(),r=new pt(o.geometry,s);r.renderOrder=1,r.frustumCulled=!1,n.add(a,r);const c=mg(),l=new Ui({map:c.texture,side:Ct,toneMapped:!1}),u=new pt(new ra(13.8,3.65),l);u.position.set(0,21.45,6.02),u.renderOrder=2,n.add(u);const f=xg(e),d=Mg(e),h=new xt,g=new xt;h.add(f),g.add(d),n.add(h,g);let v=-1;function p(m){v=m,gg(c.context,c.canvas,v),c.texture.needsUpdate=!0}return p(0),{group:n,triangles:i.triangles+o.triangles+(u.geometry.index?.count??u.geometry.attributes.position.count)/3+(f.geometry.attributes.position.count+d.geometry.attributes.position.count)/3,update({time:m=0,night:E=0,calm:S=!1,lit:x=0,district:R=0}={}){const b=Math.max(0,Math.min(zc.length-1,R|0));b!==v&&p(b);const C=pl(x),D=S?.35:1,M=i.bounce.array;for(let _=0;_<i.ranges.length;_++){const A=i.ranges[_],y=A.start*2,L=(A.end-A.start)*2;let U=.02,B=.05;if(A.kind==="hoop"&&(B=.15+.09*Math.sin(m*1.35+A.phase*6.28)),A.kind==="lantern"){const F=Vc(C*2.05-A.phase*.92);U=C*(.16+.84*pl(F)),B=C>.08?.025:.12}A.kind==="window"&&(U=.1+C*.9);for(let F=0;F<L;F+=2)M[y+F]=U,M[y+F+1]=B}i.bounce.needsUpdate=!0,s.uniforms.lit.value=C,s.uniforms.night.value=E,h.rotation.z=Math.sin(m*7.2)*.12*C*D,g.rotation.z=Math.sin(m*3.4+.4)*.08*D,g.rotation.x=Math.sin(m*2.1)*.035*D},dispose(){n.removeFromParent(),i.geometry.dispose(),o.geometry.dispose(),s.dispose(),u.geometry.dispose(),l.dispose(),c.texture.dispose(),f.geometry.dispose(),d.geometry.dispose()}}}function bg(e,t){const n=new ai;Hc(n,0,0,0);const i=n.mesh(t),a=[i,i.clone()];for(const o of a)e.add(o);return{update(o,s){for(let r=0;r<2;r++){const l=Math.floor(o/360)*360,u=r%2===0;let f=l+(u?135:229);f-o>300&&(f-=360),f-o<-60&&(f+=360);const d=f+(u?22:10)*Math.sin((s||0)*.245+(u?2.22:0)),h=a[r];h.visible=d-o>-24&&d-o<248,h.visible&&Um(h,d,u?-21.49:21.49,7.02)}},dispose(){for(const o of a)o.removeFromParent();i.geometry.dispose()}}}function Tg(e){const t=new ai,n=vo(125),i=[6,1,1];for(let s=0;s<20;s++){const r=s*Math.PI/10,c=n.range(330,430);t.panel(Math.sin(r)*c,n.range(7,72),-Math.cos(r)*c,n.range(109,206),n.range(70,126),23,i,r)}for(let s=0;s<8;s++){const r=s*Math.PI/4,c=(s+1)*Math.PI/4,l=(f,d)=>[Math.sin(f)*448,d+105*Math.cos(f-.15)-55,-Math.cos(f)*448],u=f=>[Math.sin(f)*360,-362,-Math.cos(f)*360];t.face(u(r),u(c),l(c,-102),l(r,-102),34,i,s%2,0,1-s%2,.002),t.face(l(r,-102),l(c,-102),l(c,406),l(r,406),34,i,s%2,0,1-s%2,1),t.face(l(r,406),l(c,406),[0,590,0],[0,590,0],34,i,s%2,.998,1-s%2,1)}const a=(s,r,c)=>[Math.sin(s)*r,137+110*Math.sin(s-1.23)+c,-Math.cos(s)*r];for(let s=0;s<96;s++){const r=Math.PI*s/48,c=Math.PI*(s+1)/48;t.face(a(r,296,0),a(c,296,0),a(c,296,8),a(r,296,8),33,i),t.face(a(r,317,0),a(c,317,0),a(c,296,0),a(r,296,0),33,i);const l=a(r,296,8);s%3===0&&t.beam(a(r,296,0),a(r,317,0),.85,33,i),t.ring(l[0],l[1],l[2],s%4===0?1.87:.76,s%4===0?7.8:3.7,.15,4,33,i)}const o=t.mesh(e,{shadow:!1});return o.frustumCulled=!1,o}function Ag({scene:e,quality:t}){const n=new he,i=eg(n),a=t.detail>.75,o=[];let s=null;const r=Dm(e,i,(u,f)=>{Qm(u,f,a),(f===2||f===12||f===7)&&Hc(u,f<8?-21.37:21.37,7.05,f===7?-4:3)}),c=bg(e,i),l=Tg(i);return e.add(l),{sky:Jm,ready:i.map.userData.ready,obstacle(u){const f=fg(u,i,t.detail);return f.visible=!0,f.traverse(d=>{d.isMesh&&o.push(d.geometry)}),f},stop(){return s=Eg({material:i,detail:t.detail}),s},update({distance:u,camera:f,time:d,point:h}){h&&n.copy(h).applyMatrix4(f.matrixWorldInverse),r.update(u),c.update(u,d),l.position.copy(f.position)},dispose(){s?.dispose();for(const u of o)u.dispose();r.dispose(),c.dispose(),l.removeFromParent(),l.geometry.dispose(),i.map.dispose(),i.gradientMap.dispose(),i.dispose()}}}const wg={postlands:Tm,lantern:Ag},gl={postlands:[.52,.27],lantern:[-.32,-.08]};function Rg(e,{clock:t,quality:n=H1(),world:i="postlands"}={}){const a=new Lu;a.fog=new Uu(10870230,80,260);const o=new y1({antialias:!n.bloom,powerPreference:"high-performance"}),s=Math.min(window.devicePixelRatio||1,n.dpr);o.setPixelRatio(s),o.toneMapping=bn,o.shadowMap.enabled=!0,o.shadowMap.type=ic,o.shadowMap.autoUpdate=!1,o.domElement.setAttribute("aria-label","Neon Wing illustrated 3D city flight"),e.appendChild(o.domElement);const r=new Qi(65,1,.3,n.far+420),c=new Iu(16777215,7902615,2.2);a.add(c);const l=new Nu(16773075,2.4);l.castShadow=!0,l.shadow.mapSize.set(n.shadow,n.shadow),Object.assign(l.shadow.camera,{left:-46,right:46,top:56,bottom:-56,near:1,far:190}),l.shadow.bias=-4e-4,l.shadow.normalBias=.06,a.add(l,l.target);const u=new $t().setFromPoints([[-.8,0],[-.25,0],[.25,0],[.8,0],[0,-.8],[0,-.25],[0,.25],[0,.8]].map(([se,ee])=>new he(se,ee,0))),f=new dc(u,new hc({color:16774361,depthTest:!1,transparent:!0,opacity:.9}));f.renderOrder=10,a.add(f);let d=null,h=null,g=null,v=null;n.bloom&&(d=new U1(o),d.addPass(new I1(a,r)),h=new Pi(new it(1,1),.16,.3,1.1),d.addPass(h),g=new O1,d.addPass(g),v=new wc(F1),d.addPass(v));const p=Fu(a,c,l,h??{strength:0},t);let m=!1,E=!1,S=0;const x=()=>{const se=e.clientWidth,ee=e.clientHeight;if(!se||!ee)return;r.aspect=se/ee,m=r.aspect<.85,r.fov=m?76:63,r.updateProjectionMatrix(),o.setSize(se,ee),d?.setSize(se,ee);const le=o.getPixelRatio();v?.uniforms.resolution.value.set(1/(se*le),1/(ee*le))},R=z1({max:s,min:Math.min(s,n.minDpr)},se=>{o.setPixelRatio(se),d?.setPixelRatio(se),x()}),b=new ResizeObserver(x);b.observe(e),x();let C=null,D=null,M=null,_=new Map,A=new Map;function y(){if(C){M?.group.removeFromParent(),M=null,C.dispose();for(const se of A.values())for(const ee of se)ee.removeFromParent();_.forEach(se=>er(se)),_=new Map,A=new Map,C=null}}function L(se){if(se===D)return C;y(),D=se,C=wg[se]({scene:a,renderer:o,camera:r,quality:n}),p.setPalette(C.sky);for(const ee of Ou[se])_.set(ee.type,C.obstacle(ee));return M=C.stop?.()??null,M&&(M.group.visible=!1,a.add(M.group)),E=!1,C}const U=se=>{const ee=A.get(se)?.pop();if(ee)return ee.visible=!0,ee;const le=_.get(se).clone();return a.add(le),le},B=(se,ee)=>{ee.visible=!1,A.has(se)||A.set(se,[]),A.get(se).push(ee)},F=()=>d?d.render():o.render(a,r);async function z(se=[]){const ee=D;if(await Promise.all(C.ready?[C.ready]:[]),ee!==D)return;const le=new xt,$e=[];for(const pe of _.values())le.add(pe);for(const pe of[...se,...M?[M.group]:[]])pe.visible||(pe.visible=!0,$e.push(pe)),pe.parent||le.add(pe);le.position.copy(r.position).add(r.getWorldDirection(new he).multiplyScalar(60)),a.add(le);const ge=[];a.traverse(pe=>{pe.frustumCulled&&(pe.frustumCulled=!1,ge.push(pe))});try{if(await o.compileAsync(a,r),ee===D){const pe=new an(16,16);o.setRenderTarget(pe),o.shadowMap.needsUpdate=!0,o.render(a,r),o.setRenderTarget(null),pe.dispose()}}finally{for(const pe of ge)pe.frustumCulled=!0;for(const pe of $e)pe.visible=!1;le.removeFromParent();for(const pe of[...le.children])le.remove(pe)}}const I=new he,k=new he,Z=new he,J=new he,Se=new he,Ue=new he,Pe={rise:.27,angle:0,radius:8,x:0,y:0};let Be=0,K=0;function $(se,ee,le,$e,ge){const pe=Math.cos(le)*$e,ke=Math.sin(le)*$e;for(const Oe of["x","y","z"])k[Oe]=ee[Oe]-se.forward[Oe]*pe+se.right[Oe]*ke+se.up[Oe]*ge}const ve=new he,Ie=1.5,Ae=13,qe=new Map,et={x:0,y:0,vx:0,vy:0},N=se=>{const ee=Math.min(1,Math.max(0,se));return ee*ee*(3-2*ee)};function ot(se,ee,le,$e){const ge=ee.z+le,pe=Lt(se*_t-ge),ke=un(0,0,ge,se);ve.copy(r.position).sub(J.set(ke.x,ke.y,ke.z));const Oe=ne=>ve.x*ne.x+ve.y*ne.y+ve.z*ne.z,P=Oe(pe.right),T=Oe(pe.up),V=ee.y??0;let q=0,j=0;const Y=Un(se,[{z:ge+30}],D);for(const ne of qe.keys())Y.some(Ee=>Ee.id===ne)||qe.delete(ne);for(const ne of Y){const Ee=N(1-(Math.abs(ne.z-ge)-ne.depth/2-Ie)/Ae);if(!Ee){qe.delete(ne.id);continue}const te=ne.kind==="gate",fe=ne.width/2+Ie,De=P-ne.x,Ce=te?ne.y-ne.height/2-Ie*.7:-1/0,ue=(te?ne.y+ne.height/2:ne.height-4)+Ie;(!qe.has(ne.id)||ne.z<ee.z-ne.depth/2)&&qe.set(ne.id,te?V<ne.y?"under":"over":V>ne.height-4?"over":ee.x<ne.x?"left":"right");const ze=qe.get(ne.id);ze==="over"||ze==="under"?j+=(ze==="over"?Math.max(0,ue-T):Math.min(0,Ce-T))*Ee*N((fe+3-Math.abs(De))/3):q+=(ze==="right"?Math.max(0,fe-De):Math.min(0,-fe-De))*Ee*N((ue+3-T)/3)}const xe=22,ie=Math.exp(-xe*$e);for(const[ne,Ee,te]of[["x","vx",q],["y","vy",j]]){const fe=et[ne]-te,De=(et[Ee]+xe*fe)*$e;et[Ee]=(et[Ee]-xe*De)*ie,et[ne]=te+(fe+De)*ie}r.position.addScaledVector(J.set(pe.right.x,pe.right.y,pe.right.z),et.x).addScaledVector(J.set(pe.up.x,pe.up.y,pe.up.z),et.y)}return L(i),{scene:a,renderer:o,camera:r,quality:n,setWorld:L,warm:z,acquireObstacle:U,releaseObstacle:B,governor:R,get stop(){return M},get worldId(){return D},get lighting(){return p.lighting},setSkyPreset:p.setSkyPreset,resetCamera(){E=!1},render(se,ee={x:0,z:7},le=1/60,$e=!1,ge=null){const pe=se*_t-ee.z,ke=Lt(pe),Oe=un(ee.x,ee.y??0,ee.z,se),P=ee.boost??0,T=Math.max(0,P-25)/35;if(ge){const q=e.clientWidth,j=e.clientHeight,Y=ge.stage,xe=Math.min(Y.w*q,Y.h*j*1.75)/j,[ie,ne]=gl[D]??gl.postlands;Pe.angle=ie+Math.sin(ge.time*.13)*.22,Pe.rise=ne,Pe.radius=4.7/(Math.tan(Math.PI*21/180)*Math.max(.3,xe)),Pe.x=.5-Y.x,Pe.y=.5-Y.y,Be=1,$(ke,Oe,Pe.angle,Pe.radius,Pe.radius*Pe.rise),I.set(Oe.x,Oe.y,Oe.z),r.setViewOffset(q,j,Pe.x*q,Pe.y*j,q,j),r.position.copy(k),r.up.set(0,1,0);const Ee=42;r.fov!==Ee&&(r.fov=Ee,r.updateProjectionMatrix()),E=!1}else{const q=13+T*1.5;k.set(Oe.x-ke.forward.x*q+ke.up.x*3.1,Oe.y-ke.forward.y*q+ke.up.y*3.1,Oe.z-ke.forward.z*q+ke.up.z*3.1),k.addScaledVector(J.set(ke.right.x,ke.right.y,ke.right.z),-ee.x*(m?.035:.1)),E&&r.position.copy(Ue).addScaledVector(J.set(ke.forward.x,ke.forward.y,ke.forward.z),(Oe.x-Se.x)*ke.forward.x+(Oe.y-Se.y)*ke.forward.y+(Oe.z-Se.z)*ke.forward.z),Se.set(Oe.x,Oe.y,Oe.z),r.position.lerp(k,E?1-Math.exp(-le*10):1),Ue.copy(r.position),E||(et.x=et.y=et.vx=et.vy=0,qe.clear()),ot(se,ee,q,le);const j=un(ee.x*(m?.985:.95),(ee.y??0)+.2,ee.z-20,se);I.set(j.x,j.y,j.z),r.up.lerp(Z.set(ke.up.x,ke.up.y,ke.up.z),E?1-Math.exp(-le*5):1).normalize();const Y=(m?76:63)+T*8;if(r.fov+=(Y-r.fov)*(E?1-Math.exp(-le*4):1),E=!0,Be>0){Be=Math.max(0,Be-le/1.15);const xe=Be*Be*(3-2*Be),ie=e.clientWidth,ne=e.clientHeight;$(ke,Oe,Pe.angle*xe,q+(Pe.radius-q)*xe,3.1+(Pe.radius*Pe.rise-3.1)*xe),r.position.copy(k),r.fov=Y+(42-Y)*xe,I.lerp(J.set(Oe.x,Oe.y,Oe.z),xe),r.up.lerp(J.set(0,1,0),xe).normalize(),Be>0?r.setViewOffset(ie,ne,Pe.x*ie*xe,Pe.y*ne*xe,ie,ne):r.clearViewOffset()}r.updateProjectionMatrix()}const V=p.update(r,Oe);if(r.lookAt(I),r.updateMatrixWorld(),K+=le,C.update({distance:pe,time:K,dt:le,night:V.night,gold:V.gold,camera:r,point:Oe,boost:T,jumped:S===0}),f.visible=$e&&!ge,f.visible){const q=un(ee.x,ee.y??0,ee.z-35,se);f.position.set(q.x,q.y,q.z),f.quaternion.copy(r.quaternion)}o.shadowMap.needsUpdate=S++%n.shadowEvery===0,F()},dispose(){b.disconnect(),y(),er(a),l.shadow.dispose(),h?.dispose(),g?.dispose(),v?.dispose(),d?.dispose(),o.dispose(),o.forceContextLoss(),o.domElement.remove()}}}const vn=(e,t,n)=>typeof e=="function"?e(t,n):e,Vt=Math.PI*2,vl=(e,t)=>Math.abs(e)<1e-9?0:Math.sign(e)*Math.pow(Math.abs(e),t);function yg(){const e=[],t=[],n=[],i=[],a=[],o=[],s=new Ve;function r(p,m,E,S,x){e.push(...p),s.set(m),t.push(s.r,s.g,s.b),n.push(E,S,x)}function c(p,m,E,S,x=0,R=0,b=0){const C=e.length/3,D=p+1;for(let M=0;M<=m;M++){const _=M/m;for(let L=0;L<=p;L++){const U=L/p;if(r(E(U,_),vn(S,U,_),vn(x,U,_),vn(R,U,_),vn(b,U,_)),L&&M){const B=C+M*D+L,F=B-D-1;i.push(F,F+1,B,F,B,B-1)}}const A=C+M*D,y=A+p;p>2&&Math.abs(e[A*3]-e[y*3])+Math.abs(e[A*3+1]-e[y*3+1])+Math.abs(e[A*3+2]-e[y*3+2])<1e-6&&o.push(A,y)}if(p>=7&&m>=3){const M=Math.max(2,Math.floor(p/7)),_=m>=8?3:2;for(let A=0;A<m;A+=_)for(let y=0;y<p;y+=M){const L=C+A*D+y,U=L+Math.min(M,p-y),B=Math.min(_,m-A)*D;a.push(L,U,U+B,L,U+B,L+B)}}}function l(p,m,E,S,x=0,R=0,b=0){const C=e.length/3;for(const D of[p,m,E])r(D,S,x,R,b);i.push(C,C+1,C+2)}function u(p,m,E,S=0,x=0,R=0,b=1){const C=p.length-1;c(m,C,(D,M)=>{const[_,A,y,L=0,U=0]=p[Math.round(M*C)];return[U+A*vl(Math.cos(Vt*D),b),L+y*vl(Math.sin(Vt*D),b),_]},E,S,x,R)}function f(p,m,E,S,x,R=0,b=0,C=0){const D=Array.from({length:p+1},(y,L)=>new he(...E(L/p))),M=new he,_=new he,A=new he;c(m,p,(y,L)=>{const U=Math.round(L*p),B=D[U];y===0&&(M.subVectors(D[Math.min(p,U+1)],D[Math.max(0,U-1)]).normalize(),(U===0||Math.abs(_.dot(M))>.999)&&(Math.abs(M.y)<.9?_.set(0,1,0):_.set(1,0,0)),A.crossVectors(M,_).normalize(),_.crossVectors(A,M).normalize());const F=vn(S,L),z=F*Math.cos(y*Vt),I=F*Math.sin(y*Vt);return[B.x+_.x*z+A.x*I,B.y+_.y*z+A.y*I,B.z+_.z*z+A.z*I]},(y,L)=>vn(x,L),(y,L)=>vn(R,L),(y,L)=>vn(b,L),(y,L)=>vn(C,L))}function d(p,m,E,S,x=!1){const R=x?44:32,b=(M,_=1)=>{const A=M.length-1,y=L=>M[Math.round(L*A)];c(R,A,(L,U)=>{const[B,F]=y(U);return[p+S*F*Math.cos(Vt*L),m+S*F*Math.sin(Vt*L),E+S*B]},(L,U)=>{const B=y(U)[2];return typeof B=="function"?B(L):B},_,(L,U)=>y(U)[3]??1)},C=x?12347713:13998182;b([[-.27,.97,2563122],[-.19,1.02,3744824],[-.16,1.027,C],[-.12,1.03,16764803],[.055,1.02,C],[.085,1.01,4598071],[.1,1.01,1513004],[.125,1,C],[.15,.96,16768422],[.15,.91,8800564],[.137,.88,1183525]]),b([[.137,.88,3482940],[.045,.84,790568],[.018,.82,2697030],[.025,.76,1579056],[.056,.74,5457253]],5);const D=M=>new Ve(4754175).lerp(new Ve(12595199),wn.smoothstep(Math.sin(Vt*M),-.86,.45));if(x)b([[.056,.74,D,.55],[.07,.708,D,1.9],[.073,.668,D,4.4],[.06,.635,D,1.3],[.033,.614,D,.65]],6),b([[.033,.614,5455992],[.008,.605,2103106],[.004,.53,1577776],[.003,.51,3154010],[.002,.495,1314345],[.001,.001,263450]],5);else{h(p,m,E,S),b([[.056,.74,34201],[.066,.7,2550522],[.041,.67,410715],[.025,.3,492950],[.04,.001,529193]],6);for(let M=0;M<16;M++){const _=M*Vt/16,A=(U,B,F)=>[p+U*S*Math.cos(_+B),m+U*S*Math.sin(_+B),E+S*F],y=A(.24,0,.11),L=A(.66,.2,.064);l(y,L,A(.63,.395,.04),1344668,3,.82),l(y,L,A(.3,.145,.11),5432573,3,1.4)}b([[.085,.29,935273],[.15,.25,2215145],[.18,.18,9108735],[.195,.001,14286847]],3)}}function h(p,m,E,S){const x=(R,b)=>{const C=Math.PI*(.73-.46*R),D=S*(.938+.044*b);return[p+D*Math.cos(C),m+D*Math.sin(C),E+.156*S]};c(28,1,(R,b)=>x(R,b*1.76-.38),2365492,5),c(28,1,(R,b)=>{const C=x(R,b);return C[2]+=.004,C},9890815,4,R=>R)}function g(){const p=i.length;return(m,E,S=.005)=>{let x=-1/0;for(let R=0;R<p;R+=3){const b=i[R]*3,C=i[R+1]*3,D=i[R+2]*3,M=m-e[b],_=E-e[b+2],A=e[C]-e[b],y=e[C+2]-e[b+2],L=e[D]-e[b],U=e[D+2]-e[b+2],B=A*U-y*L;if(Math.abs(B)<1e-10)continue;const F=(M*U-_*L)/B,z=(_*A-M*y)/B;F>=-1e-6&&z>=-1e-6&&F+z<=1.000001&&(x=Math.max(x,e[b+1]*(1-F-z)+e[C+1]*F+e[D+1]*z))}return[m,(Number.isFinite(x)?x:0)+S,E]}}function v(){const p=new $t;p.setIndex(i),p.setAttribute("position",new Nt(e,3)),p.setAttribute("pigment",new Nt(t,3)),p.setAttribute("surface",new Nt(n,3)),p.computeVertexNormals(),a.length&&(p.setIndex(i.concat(a)),p.setDrawRange(0,i.length));const m=p.attributes.normal,E=new he,S=new he;for(let x=0;x<o.length;x+=2){const R=o[x],b=o[x+1];E.fromBufferAttribute(m,R).add(S.fromBufferAttribute(m,b)).normalize(),m.setXYZ(R,E.x,E.y,E.z),m.setXYZ(b,E.x,E.y,E.z)}return p}return{grid:c,tri:l,loft:u,tube:f,turbine:d,gauge:h,skin:g,geometry:v}}const mo=`
uniform float clockTime, turn, lift, surge, abilityGlow, progress, elapsed, direction, charge, night, shield;
uniform vec3 accent;`,_l=`
varying vec3 vNormal, vEye, vPaint;
varying vec2 vFinish;`,kc=`attribute vec3 pigment, surface;
`,Wc=e=>`
  vec3 p = position, n = normal, paint = pigment;
  float kind = surface.x, param = surface.y, tag = surface.z;
  ${e}
`;function Cg(e,t){const n=new zl({depthPacking:Vl});return n.customProgramCacheKey=()=>t,n.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=mo+kc+i.vertexShader.replace("#include <begin_vertex>",Wc(t)+"vec3 transformed = p;")},n}function Pg(e,t){return new vt({side:Ct,uniforms:e,vertexShader:mo+_l+kc+`
      void main() {
        `+Wc(t)+`
        vNormal = normalMatrix * n;
        vPaint = paint;
        vFinish = vec2(kind,param);
        vec4 view = modelViewMatrix * vec4(p,1.);
        vEye = -view.xyz;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:mo+_l+`
      // Painted sky and sunset bands reflected in the clearcoat. View space
      // keeps the key and fill readable through hairpins and fast rolls.
      void main() {
        vec3 N = normalize(vNormal), V = normalize(vEye);
        if (dot(N,V) < 0.) N = -N;
        vec3 R = reflect(-V,N);
        float facing = clamp(dot(N,V),0.,1.);
        float grazing = 1.-facing;
        float rim = grazing*grazing*grazing;
        float key = dot(N,vec3(-.58,.81,.08));
        float kind = vFinish.x, value = vFinish.y;
        float featherHeat = kind > 7.5 ? value : 0.;
        if (kind > 7.5) kind = 0.;
        float metal = step(.5,kind);
        float band = R.y + .28*R.x - .14*R.x*R.x;
        float line = 1.-smoothstep(.012,.094,abs(band-.41));
        float sun = max(0.,dot(R,normalize(vec3(-.56,.55,-.62))));
        float shine = .30*pow(sun,16.) + 1.6*pow(sun,115.);
        vec3 day = vec3(1.,.86,.72);
        vec3 sky = mix(vec3(.32,.58,1.),vec3(.17,.30,.77),night);
        vec3 warm = mix(vec3(1.,.52,.24),vec3(1.,.35,.15),night);
        vec3 light = mix(vec3(.21,.18,.29),day,.08+.92*smoothstep(-.28,.95,key));
        light += .12*sky*max(N.y,0.);
        // Blue overhead fill and peach lantern bounce. Keep the value floor
        // proportional to lacquer colour, preserving dark seams and recesses.
        light *= mix(vec3(1.),vec3(.66,.76,.98),night);
        light += night*vec3(.108,.097,.096);
        vec3 c = vPaint * light;
        float reflected = smoothstep(-.15,.31,band)*(1.-smoothstep(.32,.86,band));
        c *= .88+.14*reflected;
        c += (.12+.23*metal)*line*warm + shine*mix(day,sky,night);
        c += (.065+.16*metal)*sky*pow(max(0.,R.y),4.);
        c += warm*.42*pow(max(0.,dot(R,vec3(.92,.35,.16))),18.);
        c += (.15+.25*metal)*rim*mix(warm,sky,smoothstep(-.6,.5,R.x));
        if (kind > 1.5) {
          if (kind < 2.5) {
            float clouds = .035*sin(11.*R.x+4.*R.z)+.014*sin(26.*R.x-9.*R.z);
            float horizon = smoothstep(.16,.22,band+clouds);
            c = vPaint*(.1+.48*horizon) + sky*(.008+.085*horizon+.42*rim);
            c += warm*(.70-.42*night)*(1.-smoothstep(.0,.082,abs(band+clouds-.18)));
            c += (shine*1.5+.14*line)*day;
            c += sky*.32*pow(max(0.,R.y),12.);
            float skyLine = R.y+.24*R.x-.055*sin(7.*R.x+R.z);
            c += (1.-smoothstep(.0,.065,abs(skyLine-.79)))*vec3(.24,.48,.80);
            c += (1.-smoothstep(.0,.018,abs(skyLine-.86)))*vec3(.39,.58,.85);
          } else if (kind < 3.5) {
            c = vPaint*value;
          } else if (kind < 4.5) {
            float fill = 1.-smoothstep(charge-.008,charge+.008,value);
            c = mix(vec3(.012,.023,.046), (vPaint*.38+accent*.68)*2.35,fill*step(.001,charge));
          } else if (kind < 5.5) c = vPaint*(.48+.35*max(0.,key));
          else if (kind < 6.5) c = vPaint * value * (1.+.35*surge+1.35*abilityGlow);
          else c = vPaint*(.55+.25*sin(clockTime*3.7)+1.9*abilityGlow);
        }
        if (kind < 2.5) {
          // A narrow ink keyline by day gives way to reflected light at night.
          float width = clamp(fwidth(facing)*.72,.025,.16);
          float edge = 1.-smoothstep(.005,.05+width,facing);
          c = mix(c,vec3(.032,.019,.046),edge*(1.-.84*night));
          float moon = smoothstep(-.52,.63,N.y-.36*N.x);
          vec3 edgeLight = mix(vec3(1.,.44,.18),vec3(.54,.82,1.),moon);
          // Keep the copper and coral readable even on edge-on airfoils.
          float enamel = smoothstep(.19,.58,vPaint.r-vPaint.b);
          edgeLight = mix(edgeLight,vec3(1.,.40,.12),enamel*.77);
          float dark = 1.-smoothstep(.045,.38,max(max(vPaint.r,vPaint.g),vPaint.b));
          vec3 bounce = vec3(.023,.041,.126)*dark*(.45+.55*moon);
          c += night*(bounce + edgeLight*(.18*rim+.22*rim*rim+.10*edge)) *
              (kind < 1.5 ? 1. : .53);
        }
        c += featherHeat*vec3(1.28,.43,.04);
        float shimmer = .5+.5*cos(vEye.y*11.+vEye.x*4.+clockTime*13.);
        c += shield*(.025+.27*rim+.11*shimmer)*mix(accent,vec3(.62,.88,1.),.58);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`})}function Dg(e,t,n,i,a,o){const s=new pc(.04,1,1,20,10,!0);s.rotateX(Math.PI/2),s.translate(0,0,.5);const r=new vt({uniforms:{...e,extent:{value:new he(t,n,i)},sheath:{value:new Ve(a)},hot:{value:new Ve(o)}},transparent:!0,depthWrite:!1,blending:ei,vertexShader:mo+`
      uniform vec3 extent;
      varying vec3 localEye, localPos;
      void main() {
        float t = position.z;
        float flutter = .045*sin(clockTime*37.) + .030*sin(clockTime*61.+t*4.);
        vec3 p = position;
        p.xy *= (1.25+.45*sin(t*3.14)+flutter);
        vec3 dims = extent*vec3(1.40,1.40,1.10+1.06*surge+.40*abilityGlow+flutter);
        vec4 view = modelViewMatrix*vec4(p*dims,1.);
        localEye = (-view.xyz * mat3(modelViewMatrix))/dims;
        localPos = p;
        gl_Position = projectionMatrix*view;
      }`,fragmentShader:mo+`
      uniform vec3 sheath, hot;
      varying vec3 localEye, localPos;
      void main() {
        vec3 ray = normalize(localEye);
        float d = -dot(localPos.xy,ray.xy)/max(.001,dot(ray.xy,ray.xy));
        float t = clamp(localPos.z+d*ray.z,0.,1.);
        if (abs(ray.z) > .001) d = (t-localPos.z)/ray.z;
        float r = length(localPos.xy+ray.xy*d);
        float f = 1.-t;
        float haze = exp(-2.35*r*r/max(.08,f));
        float core = exp(-18.*r*r/max(.04,f));
        float flicker = .94+.06*sin(47.*clockTime-t*16.);
        vec3 c = mix(sheath,accent,.095)*haze*(1.08+.34*surge) + hot*core*f*1.12;
        float fade = 1.-smoothstep(.58,1.27,r/max(.05,f));
        gl_FragColor = vec4(c,fade*pow(f,.8)*flicker*(.92+.08*abilityGlow));
        #include <colorspace_fragment>
      }`}),c=new pt(s,r);return c.frustumCulled=!1,c}function Nr(e){const t=new xt,n=new xt;t.add(n);const i={accent:{value:new Ve(e)}},a=i.accent.value,o=Math.max(.01,a.r,a.g,a.b);function s(d,h){const g=new Ve(d),v=Math.max(g.r,g.g,g.b),p=a.clone().multiplyScalar((.085+.915*v)/o);return g.lerp(p,h)}for(const d of["clockTime","turn","lift","surge","abilityGlow","progress","elapsed","direction","charge","night","shield"])i[d]={value:d==="charge"?1:0};const r=[];let c;function l(d=n,h="",g=!0){const v=yg();return r.push({parent:d,builder:v,deform:h,castShadow:g}),v}function u(d,h,g,v,p,m,E,S=16777215){const x=Dg(i,v,p,m,E,S);return x.position.set(d,h,g),n.add(x),x}function f(d){for(const{parent:v,builder:p,deform:m,castShadow:E}of r){const S=new pt(p.geometry(),Pg(i,m)),{geometry:x}=S,R=x.drawRange.count;S.castShadow=E&&Number.isFinite(R),S.castShadow&&(m&&(S.customDepthMaterial=Cg(i,m)),S.onBeforeShadow=()=>x.setDrawRange(R,x.index.count-R),S.onAfterShadow=()=>x.setDrawRange(0,R)),v.add(S)}r.length=0;function h(v){const p=v.ability>0&&v.duration>0,m=p?v.abilityTime:0,E=p?wn.clamp(m/v.duration,0,1):0,S=Math.min(.28,v.duration*.2),x=p?wn.smoothstep(Math.min(m,v.ability),0,S):0;i.clockTime.value=v.time,i.turn.value=v.vx/15,i.lift.value=v.vy/10,i.surge.value=wn.clamp(v.surge,0,1),i.direction.value=v.abilityDir,i.abilityGlow.value=x,i.progress.value=E,i.elapsed.value=m,i.charge.value=v.charge,i.shield.value=v.invulnerable?1:0,i.night.value=v.night,c&&(c.visible=x>0),d?.(v,x,E)}function g(){t.removeFromParent();const v=new Set;t.traverse(p=>{p.geometry&&v.add(p.geometry),p.material&&v.add(p.material),p.customDepthMaterial&&v.add(p.customDepthMaterial)});for(const p of v)p.dispose();t.clear()}return{group:t,update:h,dispose:g}}return{group:t,root:n,batch:l,jet:u,finish:f,livery:s,hauler:d=>{Ug(d,l,n,u,s),c=new xt,c.visible=!1,n.add(c),Lg(l,c)},courier:d=>Ng(d)}}function Lg(e,t){const n=e(t,`
    float a = tag + elapsed*2.65;
    float bank = .36*sin(a*3.+elapsed);
    p.xy = mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*p.xy;
    p *= abilityGlow;
    p += vec3(2.83*cos(a), .16 + 1.10*sin(a), -.12-1.92*sin(a))*abilityGlow;
  `,!1);for(let i=0;i<8;i++){const a=i*Vt/8,o=(s,r,c,l)=>n.grid(1,1,(u,f)=>[(2*u-1)*s,(2*f-1)*r,c],l,3,1,a);o(.225,.154,0,5253689),o(.205,.136,.005,16770742),n.tri([-.207,.134,.01],[.207,.134,.01],[0,-.064,.01],8533555,3,1,a),n.tri([-.2,.14,.015],[.2,.14,.015],[0,-.031,.015],16774874,3,1,a),n.grid(8,1,(s,r)=>[.047*r*Math.cos(Vt*s),-.032+.047*r*Math.sin(Vt*s),.021],14101813,3,1,a)}}function Ug(e,t,n,i,a){const o=t(n,`
    float i = abs(tag)-1.;
    float s = sign(tag);
    float fan = abilityGlow*smoothstep(.041*i,.041*i+.24,elapsed);
    float brake = clamp(-lift+.22*(1.-surge),0.,1.);
    float swing = fan*(.43-.15*i)+.12*s*turn-.095*brake;
    swing += (.016+.04*brake)*sin(clockTime*7.2-i*.85+s*turn);
    float a = swing*s;
    mat2 rot = mat2(cos(a),sin(a),-sin(a),cos(a));
    vec2 pivot = vec2(s*1.018,.045-i*.043);
    vec2 blade = p.xy-pivot;
    float span = clamp(length(blade),0.,1.);
    p.xy = pivot + rot*blade*(1.+fan*.13);
    n.xy = rot*n.xy;
    p.z += (.12*fan+.09*brake)*max(0.,abs(p.x)-1.);
    if (kind < .5) {
      kind = 8.;
      param = fan*(.22+.51*span+.31*pow(.5+.5*cos(8.*elapsed-i*.68-span*4.),3.));
    }
  `),s=16771272,r=3154740,c=13403457;for(const l of[-1,1])for(let u=0;u<6;u++){const f=-.055+u*.173,d=Math.cos(f),h=Math.sin(f),g=1.018,v=.045-u*.043,p=.59+u*.162,m=1.065-.075*u,E=(S,x)=>{const R=.113*Math.pow(Math.sin(Math.PI*(.08+.92*S)),.72)*(1.15-.43*S),b=S*m,C=R*Math.cos(x*Vt)+.05*Math.sin(Math.PI*S);return[l*(g+b*d+C*h),v-b*h+C*d,p+(.5-.035*u)*S+Math.sin(x*Vt)*R*.52+.06*Math.sin(Math.PI*S)]};o.grid(10,10,E,(S,x)=>S<.08?c:x===0||x===.5||x===1?10642494:x<.5?s:15580562,0,0,l*(u+1)),o.tube(9,4,S=>E(S,.5),S=>.009*(1-.68*S),r,5,0,l*(u+1)),e.loft([[p-.069,.045,.06,v,l*g],[p-.052,.073,.069,v,l*g],[p+.035,.073,.069,v,l*g],[p+.053,.047,.052,v,l*g]],8,c,1,0,0,.6)}Ig(e,i,a)}function Ig(e,t,n){const i=n(16769469,.085),a=16773850,o=3286329,s=12020280;function r(c,l,u,f=.46,d=20){e.loft(u.map(([h,g,v])=>[h,g*(c===0?1.12:1),v,l,c]),d,(h,g)=>u[Math.round(g*(u.length-1))][3],0,0,0,f)}r(0,-.023,[[.49,.54,.38,i],[.92,.585,.47,a],[1.12,.565,.456,i],[1.14,.568,.46,o],[1.168,.565,.453,o],[1.185,.554,.446,a],[1.44,.504,.404,i],[1.56,.45,.365,i],[1.58,.43,.35,o],[1.593,.416,.332,o],[1.608,.402,.322,s],[1.635,.38,.304,i],[1.663,.335,.263,i],[1.674,.001,.001,i]],.48,28),r(0,-.155,[[1.665,.27,.052,s],[1.68,.262,.049,o],[1.692,.248,.038,1447987],[1.694,.001,.001,o]],.38,12),e.grid(16,1,(c,l)=>[(c-.5)*.48,-.17+l*.036,1.698],16767607,4,c=>c);for(const c of[-1,1]){e.grid(1,1,(u,f)=>[c*(.246+.019*u),-.17+f*.038,1.698],16745758,7);const l=c*.814;r(l,-.103,[[-.92,.012,.015,o],[-.6,.182,.15,i],[-.08,.242,.267,a],[.39,.256,.296,i],[.41,.26,.3,o],[.436,.261,.304,o],[.46,.264,.31,n(16764574,.4)],[.87,.268,.316,i],[.91,.269,.317,o],[.938,.267,.317,o],[.96,.267,.319,a],[1.38,.237,.302,i],[1.485,.218,.28,i],[1.508,.206,.265,s],[1.526,.201,.258,o],[1.547,.177,.23,o],[1.56,.158,.213,s],[1.54,.143,.19,4727594],[1.505,.12,.16,1445676],[1.5,.001,.001,o]],.42,20),e.loft([[1.514,.136,.18,-.119,l],[1.548,.132,.155,-.132,l],[1.556,.1,.122,-.138,l],[1.56,.002,.002,-.14,l]],16,(u,f)=>f<.3?15954957:f<.6?16756255:16773021,3,(u,f)=>.85+1.2*f,0,.36);for(let u=0;u<4;u++){const f=.54+u*.072;e.tube(5,5,d=>[l+(d-.5)*.26,.212-.02*(2*d-1)**2,f],.018,o,5)}for(const u of[-.206,.16])e.loft([[1.64,.022,.022,u,c*.313],[1.67,.022,.022,u,c*.313],[1.676,.008,.008,u,c*.313]],8,s,1);t(l,-.138,1.558,.103,.14,1.97,16741901,16768617)}}function Ng(e){const t=e.skin(),n=11890729,i=1132931,a=1518163;function o(s,r,c,l,u,f,d){const h=Math.hypot(c,l);e.grid(7,2,(g,v)=>{const p=u*Math.sin(g*Math.PI)*(v-.5)/h;return t(s+c*g-p*l,r+l*g+p*c,d)},f,0)}e.tube(18,5,s=>t(-.24+.45*s,.67+.165*s-.064*Math.sin(s*Math.PI)),.012,n,1);for(const[s,r,c]of[[-.17,.663,-1],[.115,.737,1]]){o(s,r,.045*c,-.105,.034,n,.009),o(s,r,.098*c,.018,.036,n,.009);for(let l=0;l<5;l++){const u=l*Vt/5;o(s,r,Math.cos(u)*.053,Math.sin(u)*.065,.04,16014934,.017)}}o(-.21,.46,.29,.196,.105,a,.014),o(-.24,.29,.285,.32,.152,i,.021),o(-.215,.35,.251,.228,.042,3320025,.028),o(-.167,.81,.309,-.31,.063,a,.018),o(-.079,.87,.125,-.255,.046,i,.02),o(-.113,.69,.253,-.169,.155,i,.031),o(-.077,.69,.202,-.113,.082,16758105,.038),o(.042,.546,.133,-.035,.126,a,.042),o(.081,.53,.029,-.014,.026,16507556,.05),o(.143,.51,.102,.02,.043,n,.044);for(const s of[-1,1])e.tube(24,4,r=>t(s*(.36-.2*r*r),-.31+1.34*r,.009),.006,8406317,5),e.tube(18,5,r=>t(s*.395*r,-.03-.175*r*r,.012),.014,13604956,1)}const Fg=16116190,Og=15691120,Bg=2435915,Pa=15185519,Gg=3043522,Hg=1059679,xl=16740565,Hi=e=>e*e*(3-2*e),ji=(e,t,n)=>[e*(.35+1.925*t),.11-.24*Math.sin(Math.PI*t)+.34*t**3+.11*t**4+.13*(1-t)*Math.sin(2*Math.PI*n),-.3+1.14*t-.08*t*t+2*(.94*(1-t)**1.08+.004)*Math.cos(2*Math.PI*n)-(.24+.7*t)];ji(1,1,0)[2];function Xc({color:e=1691101}={}){const t=Nr(e),{root:n}=t,i=t.livery(Fg,.12),a=t.livery(Og,.5),o=t.livery(Pa,.5),s=new xt;n.add(s);const r=t.batch(n,`
    if (kind < .5) {
      float span = abs(p.x)/2.35;
      p.y += lift*.018*span*span + turn*.012*sign(p.x)*span*span;
      float neutralSweep = (1.-abs(progress*2.-1.))*step(.01,1.-abs(direction));
      p.z += neutralSweep*span*.46;
      p.y += neutralSweep*span*.14;
    }
    if (tag > .5 && kind < 1.5) p.y += sin(clockTime*3.2 + tag*7.)*.018*tag*surge;
  `);r.loft([[-2.2,.001,.001,.02],[-1.84,.24,.18,.05],[-1.35,.44,.3,.1],[-.55,.61,.43,.16],[.35,.58,.44,.14],[1.08,.45,.34,.09],[1.23,.16,.18,.04],[1.5,.001,.001,.01]],32,i,0,0,0,.72),r.loft([[-1.3,.128,.1,.34],[-1.1,.296,.25,.43],[-.66,.408,.35,.47],[-.1,.344,.31,.43],[.38,.152,.15,.33]],24,Hg,2),t.courier(r);const c=16726820;for(const d of[-1,1])r.grid(32,16,(h,g)=>ji(d,h,g),h=>h>.68?c:i,0,0,h=>h);r.grid(1,1,(d,h)=>[-.03+d*.06,.65,-1.1+h*.84],e,4,d=>d),r.grid(1,1,(d,h)=>[-.014+d*.028,.67,-.78+h*.4],o,5),r.grid(1,1,(d,h)=>[-.36+d*.72,.665,-.73+h*.025],o,5);for(const d of[-1,1])r.grid(16,1,(h,g)=>{const v=.08+.84*h,p=.37+.012*(g-.5),m=ji(d,v,p);return m[1]+=.006,m},Bg,5);for(const d of[-1,1])r.tube(22,4,h=>{const g=ji(d,.08+.88*h,.06);return g[1]+=.012,g},h=>.01*(1-.38*h),o,1);r.tri([-.26,.69,-.94],[.16,.69,-.8],[-.04,.69,-.68],Gg,1),r.tri([-.04,.691,-.68],[.22,.691,-.73],[.16,.691,-.8],Pa,1),r.tube(6,4,d=>[-.36+d*.72,.682,-.81+d*.22],.017,Pa,1);const l=t.batch(s,`
    p.x *= 1. + surge*.10 + abilityGlow*.22;
    p.y += sin(clockTime*2.4 + p.z*2.)*.012*surge;
  `);for(const d of[-1,1])l.loft([[1.23,.16,.09,.18,d*.09],[1.56,.14,.08,.16,d*.105],[1.92,.095,.055,.08,d*.125],[2.3,.04,.028,-.12,d*.15],[2.44,.001,.001,-.38,d*.18]],32,(h,g)=>g>.68?a:i,0,0,0,.62);const u=t.batch(n,"");for(const d of[-.54,.54])u.loft([[.36,.36,.33,.06,d],[.66,.35,.32,.06,d],[.98,.328,.3,.06,d],[1.18,.304,.28,.06,d]],32,15193273,1,0,0,.72),u.turbine(d,.06,1.245,.2952);t.jet(-.54,.06,1.255,.27*.2952,.27*.2952,2.4,xl,16770815),t.jet(.54,.06,1.255,.27*.2952,.27*.2952,2.4,xl,16770815);const f=t.batch(n,`
    if (kind > 2.5) {
      float side = sign(tag-.5);
      float after = step(1.5,tag);
      float trailT = tag > 1.5 ? clamp(param-4.8,0.,1.) : clamp(param-1.7,0.,1.);
      float cruiseWave = trailT*(1.-abilityGlow);
      float neutralSweep = (1.-abs(progress*2.-1.))*step(.01,1.-abs(direction));
      float currentPhase = smoothstep(0.,1.,progress);
      float pastPhase = progress*(1.-.82*trailT);
      float angle = direction*6.283185*(currentPhase-smoothstep(0.,1.,pastPhase))*abilityGlow;
      float cs = cos(angle), sn = sin(angle);
      p.xy = vec2(cs*p.x-sn*p.y,sn*p.x+cs*p.y);
      // Cruise motion is a restrained wake. The ability uses the historical
      // arc above, which starts at zero at the wingtip and cannot tangle.
      p.x += side*sin(clockTime*3.2-p.z*1.7+side)*(.014+.025*surge)*cruiseWave;
      p.y += (lift*.018 + turn*.012*side + sin(clockTime*2.4+p.z*2.2)*.012)*cruiseWave;
      p.y += (sin(clockTime*3.2+7.)*.012*surge + neutralSweep*.14)*trailT;
      p.z += abilityGlow*.12*trailT + neutralSweep*.46*trailT;
      // Keep the two bright afterimages out of the idle pose while making
      // them bloom at the peak of the dash.
      p.y += after*(1.-abilityGlow)*30.;
    }
  `,!1);for(const d of[-1,1]){const h=ji(d,1,0);f.tube(22,5,g=>[h[0]+d*.018*g,h[1]+Math.sin(g*Math.PI)*.17,h[2]+g*4.95],g=>.026*(1-g*.88),16731218,3,g=>1.7+g,d>0?1:0),f.tube(22,5,g=>[h[0]+d*.012*g,h[1]+Math.sin(g*Math.PI)*.13,h[2]+g*4.7],g=>.017*(1-g*.88),e,3,g=>1.7+g,d>0?1:0)}return f.tube(32,4,d=>[-.54,.12,1.25+Hi(d)*3.1],d=>.055*(1-d*.72),14285823,3,d=>4.8+Hi(d),2),f.tube(32,4,d=>[.54,.12,1.25+Hi(d)*3.1],d=>.055*(1-d*.72),14285823,3,d=>4.8+Hi(d),3),t.finish((d,h,g)=>{const v=Math.sign(d.abilityDir??0),p=Hi(g);n.rotation.z=v?-v*Math.PI*2*p:0,n.position.y=v?0:Math.sin(Math.PI*p)*.22,s.scale.x=1+.1*(d.surge??0)+.22*Math.sin(Math.PI*p)})}const zg=15853525,Vg=16756813,Ml=2762048;function kg(){const e=new Float32Array(384),t=[];for(let i=0;i<2;i++){const a=i*64;for(let o=0;o<16;o++){const s=a+o*4,r=a+(o+1)%16*4;t.push(s,s+1,r,r,s+1,r+1)}}const n=new $t;return n.setAttribute("position",new Nt(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function Wg(){const e=kg(),t=new pt(e,new Ui({color:Vg,transparent:!0,opacity:.72,blending:ei,depthWrite:!1,depthTest:!1,side:Ct}));return t.visible=!1,t.frustumCulled=!1,t.castShadow=!1,t.receiveShadow=!1,{mesh:t,geometry:e}}function Xg({color:e=1691101,owner:t=0}={}){const n=Nr(e),i=n.batch(n.root),a=n.livery(14889256,.12),o=n.livery(16738392,.12),s=n.livery(10034476,.12),r=n.livery(e,.58);i.loft([[-2.32,.001,.001,.08],[-1.92,.39,.21,.1],[-1.15,.6,.34,.05],[-.2,.72,.46,.02],[.53,.635,.425,0],[.84,.57,.408,0],[1.12,.49,.385,0],[1.25,.001,.001,0]],16,zg,0,0,0,.72),i.loft([[-1.22,.3,.11,.39],[-.84,.58,.18,.5],[.06,.68,.22,.55],[.82,.63,.19,.49],[1.2,.57,.15,.44],[1.48,.43,.105,.37],[1.56,.26,.055,.26],[1.6,.035,.009,.16]],16,(d,h)=>h<.3?s:h<.68?a:o,1,0,0,.72);const c=(d,h,g)=>[d*(.41+1.86*h),.145-.2*h+.115*(1-.78*h)*Math.sin(Math.PI*2*g),-.52+.92*h+(.92-.74*h)*Math.cos(Math.PI*2*g)];for(const d of[-1,1]){i.grid(24,16,(h,g)=>c(d,h,g),(h,g)=>h>.77||Math.cos(Math.PI*2*g)<-.73?14235955:16769210);for(const h of[.18,.48,.78])i.tube(24,4,g=>c(d,g,h),.012,Ml,5)}i.loft([[-1.5,.001,.001,.47],[-1.46,.36,.1,.47],[-1.1,.59,.2,.61],[-.39,.7,.27,.65],[.14,.6,.22,.6],[.4,.27,.1,.44],[.44,.001,.001,.4]],14,Ml,1,0,0,.68),i.loft([[-1.45,.001,.001,.53],[-1.4,.29,.08,.53],[-1.06,.51,.17,.67],[-.39,.62,.23,.7],[.12,.52,.18,.64],[.36,.22,.08,.47],[.4,.001,.001,.43]],14,1387602,2,0,0,.68),i.loft([[-.86,.015,.018,.7],[-.8,.26,.035,.73],[-.2,.3,.048,.76],[.38,.27,.043,.71],[.82,.2,.032,.62],[.88,.015,.018,.59]],10,o,1,0,0,.62),i.loft([[.9,.012,.016,.57],[.95,.19,.03,.58],[1.38,.2,.026,.47],[1.53,.12,.017,.33],[1.58,.012,.012,.22]],10,s,1,0,0,.62);const l=i.skin();for(const d of[-.74,-.12,.56,1.12])i.tube(12,4,h=>l((h-.5)*(.74-.1*Math.abs(d)),d,.008),.009,r,5);for(const d of[-.24,.24])i.tube(14,4,h=>l(d,-.86+h*2.25,.01),.011,r,1);n.hauler(i);const u=Wg();n.root.add(u.mesh);const f=n.finish((d,h,g)=>{const v=d.ability>0;u.mesh.visible=v&&h>.002;const p=u.geometry.attributes.position.array,m=v?g:0;for(let E=0;E<2;E++){const S=(m*1.8+E*.5)%1,x=1.32-S*2.2,R=.3+S*.36,b=.05+(1-S)*.045,C=E*16*4*3;for(let D=0;D<16;D++){const M=D/16*Math.PI*2,_=(D+1)/16*Math.PI*2,A=C+D*12;p[A]=Math.cos(M)*R,p[A+1]=.78+Math.sin(M)*R*.38,p[A+2]=x,p[A+3]=Math.cos(M)*(R+b),p[A+4]=.78+Math.sin(M)*(R+b)*.38,p[A+5]=x,p[A+6]=Math.cos(_)*R,p[A+7]=.78+Math.sin(_)*R*.38,p[A+8]=x,p[A+9]=Math.cos(_)*(R+b),p[A+10]=.78+Math.sin(_)*(R+b)*.38,p[A+11]=x}}u.geometry.attributes.position.needsUpdate=!0,u.mesh.material.opacity=v?h*(.42+.46*(1-g)):0});return f.owner=t,f}function qg({color:e=1691101}={}){const t=Nr(e),{root:n}=t,i=t.livery,a=i(3155292,.14),o=i(4798076,.2),s=14965541,r=i(16743214,.14),c=10245608,l=7334655,u=`
    float span = clamp(abs(p.x) / 2.25, 0.0, 1.0);
    float beat = (0.026 + max(0.0, -lift) * 0.055 + (1.0 - surge) * 0.018);
    float wave = sin(clockTime * 1.85 - span * 4.4) * beat * (0.18 + span * 0.82);
    p.y += wave;
    p.z += wave * (0.20 + span * 0.35);
    if (abilityGlow > 0.01) {
      float sweep = clamp(progress * 1.16, 0.0, 1.0);
      float crest = exp(-11.0 * pow(span - sweep, 2.0));
      float beat = sin(progress * 3.14159265) * abilityGlow;
      p.y += sin(span * 11.0 - progress * 12.566) * abilityGlow * 0.075 * span;
      p.z += cos(span * 7.0 - progress * 6.283) * abilityGlow * 0.035 * span;
      p.y += beat * (.045 + .10 * span) * (0.35 + .65 * crest);
      p.z -= beat * (.032 + .07 * span) * crest;
    }
    if (tag > 0.5) {
      float sweep = clamp(progress * 1.16, 0.0, 1.0);
      float crest = exp(-11.0 * pow(span - sweep, 2.0));
      float repeatSweep = fract(elapsed / 1.10);
      float band = 1.0 - smoothstep(.075, .19, abs(span - repeatSweep));
      band *= smoothstep(.01, .22, abilityGlow);
      float travel = .5 + .5*sin(elapsed*9.0 - abs(p.x)*4.0);
      float broad = smoothstep(.015,.24,abilityGlow) * .7 * (.55 + .45*crest) * (.8 + .2*travel);
      vec3 waveTint = mix(vec3(.025,.31,.85), vec3(.23,.048,.85), span);
      paint = mix(paint, waveTint, broad);
      vec3 bandTint = mix(vec3(.01,.78,1.0), vec3(.18,.055,.92), smoothstep(.0, .19, abs(span-repeatSweep)));
      paint = mix(paint, bandTint, band * (.54 + .42 * abilityGlow));
      if (tag > 1.5) {
        float ribLive = smoothstep(.015,.24,abilityGlow) * (.24 + .76*crest);
        vec3 ribTint = mix(vec3(.025,.79,1.4), vec3(.45,.055,1.28), span);
        paint = mix(paint, ribTint, ribLive);
        kind = 3.0;
        param = .92 + .40*abilityGlow*crest + .56*band;
        float front = exp(-70.0 * pow(span - (sweep - .08), 2.0));
        paint = mix(paint, vec3(.72,1.18,1.55), front*abilityGlow);
      }
    }
  `,f=t.batch(n);f.loft([[-2.2,.045,.07,.32],[-1.82,.22,.16,.38],[-1.28,.43,.26,.16],[-.62,.53,.31,.15],[.08,.56,.3,.11],[.7,.52,.28,.09],[1.25,.47,.29,.08],[1.53,.34,.23,.08],[1.62,.045,.035,.08]],18,a,0,.18,0,.62),f.loft([[-1.72,.09,.055,.57],[-1.25,.23,.11,.34],[-.48,.27,.12,.34],[.34,.25,.1,.27],[1.08,.11,.055,.2]],12,o,1,.22),f.loft([[-1.58,.0225,.0225,.22],[-1.28,.135,.0825,.29],[-.78,.225,.135,.38],[-.14,.255,.15,.42],[.28,.1875,.105,.35],[.46,.034,.03,.25]],14,1058893,2,.78,1,.62);const v=new xt;v.name="manta-membranes",n.add(v);const p=t.batch(v,u),m=(M,_,A)=>{const y=3*_%1,L=Math.pow(4*y*(1-y),.6),U=.24*(1-_)-.33*Math.pow(_,4)-.32*A+.18*L*Math.pow(A,3)+.12*Math.sin(Math.PI*A),B=-1.2+2*_,F=1.34+.1*_-.37*L,z=B*(1-A)+F*A,I=wn.smoothstep(_,.8,1);return[M*(.1+2.18*_),wn.lerp(U,-.5,I),wn.lerp(z,1.42,I)]},E=new Ve(a),S=new Ve(r);for(const M of[-1,1]){p.grid(36,14,(_,A)=>m(M,_,A),(_,A)=>{const y=wn.smoothstep(A,.4,1);return E.clone().lerp(S,y)},1,(_,A)=>A>.48?.55:.12,1),p.tube(36,4,_=>m(M,_,0),_=>.038*(1-_)+.002*_,o,1,.2,2),p.tube(36,4,_=>m(M,_,1),_=>.048*(1-_)+.002*_,r,1,.35,2),p.tube(36,4,_=>m(M,_,.62),_=>.012*(1-_)+.002*_,16761949,1,.31,2);for(const _ of[1/3,2/3])p.tube(14,4,A=>m(M,_,A),.024,s,1,.22,3)}const x=f;for(const M of[-1,1])x.loft([[1.34,.13,.075,.12,M*.6],[1.58,.1,.06,.12,M*.7],[1.86,.065,.04,.1,M*.82],[2.08,.018,.016,.08,M*.92]],8,a,0,.2,0,.72),x.tube(12,4,_=>[M*(.61+.3*_),.205-.08*_,1.36+.7*_],.018,r,1,.45);t.batch(n).turbine(0,.08,1.69,.44,!0),t.jet(0,.08,1.78,.19,.19,1.35,c,l);const b=new xt;b.name="manta-tidal-effect",n.add(b);const D=t.batch(b,`
    float span = clamp(abs(p.x) / 2.25, 0.0, 1.0);
    float sweep = clamp(progress * 1.16, 0.0, 1.0);
    float crest = exp(-11.0 * pow(span - sweep, 2.0));
    float repeatSweep = fract(elapsed / 1.10);
    float band = 1.0 - smoothstep(.075, .19, abs(span - repeatSweep));
    band *= smoothstep(.01, .22, abilityGlow);
    paint = mix(paint, mix(vec3(1.0), mix(vec3(.10, .98, 1.0), vec3(.66, .10, 1.0), span), .22), abilityGlow * (.18 + .82 * crest));
    paint = mix(paint, mix(vec3(.01,.78,1.0), vec3(.18,.055,.92), smoothstep(.0,.19,abs(span-repeatSweep))), band*.95);
    param = 1.3 + 4.2 * abilityGlow * crest + 1.6 * band;
  `,!1);for(const M of[-1,1])D.tube(36,4,_=>m(M,_,0),.019,_=>new Ve(4647423).lerp(new Ve(10107135),_),3,1.7,1);return f.gauge(0,.08,1.69,.44),t.finish((M,_,A)=>{const y=Math.max(-1,Math.min(1,M.vx/15)),L=Math.max(-1,Math.min(1,M.vy/10)),U=Math.max(0,Math.min(1,M.surge??0)),B=Math.max(0,-L),F=.025+B*.06+(1-U)*.02,z=_*Math.sin(Math.PI*A);v.scale.y=1+F*.5+z*.04,v.rotation.z=y*(.055+B*.07),v.rotation.x=-L*.025;const I=_*(.35+.65*Math.sin(Math.PI*A));b.visible=I>.005,b.scale.setScalar(1),n.userData.abilityGlow=I,n.userData.abilityProgress=A,n.userData.abilityDirection=M.abilityDir??0,n.userData.charge=M.charge??0,n.userData.invulnerable=M.invulnerable?1:0})}const Yg={swallowtail:Xc,kestrel:Xg,manta:qg};function Kg(e,t){return(Yg[e]??Xc)(t)}const Sl=220;function $g(e){const t=l=>{const u=new vc(l,new Ui({toneMapped:!1,side:Ct}),Sl);return u.instanceMatrix.setUsage(co),u.setColorAt(0,new Ve),u.instanceColor.setUsage(co),u.count=0,u.frustumCulled=!1,e.add(u),u},n=new Za(.16,1);n.scale(.85,.85,8);const i=new Bu;i.moveTo(-2.1,.95),i.quadraticCurveTo(0,-1.15,2.1,.95),i.quadraticCurveTo(0,-.35,-2.1,.95);const a=new Gu(i,{depth:.1,bevelEnabled:!1,curveSegments:10});a.rotateX(Math.PI/2),a.translate(0,.05,0);const o=t(n),s=t(a),r=new _c,c=new Ve;return{meshes:[o,s],begin(){o.count=s.count=0},put(l,u,f,d){const h=d?s:o;h.count>=Sl||(r.position.copy(l),r.quaternion.copy(u),r.updateMatrix(),h.setMatrixAt(h.count,r.matrix),h.setColorAt(h.count,c.set(f).multiplyScalar(d?1.7:2.6)),h.count++)},end(){for(const l of[o,s])if(l.count)for(const[u,f]of[[l.instanceMatrix,16],[l.instanceColor,3]])u.clearUpdateRanges(),u.addUpdateRange(0,l.count*f),u.needsUpdate=!0},dispose(){for(const l of[o,s])l.removeFromParent(),l.geometry.dispose(),l.material.dispose(),l.dispose()}}}const lr=90,Zg=.7,jg=.7,Qg=16,ft=(e,t,n)=>Math.max(t,Math.min(n,e));function qc(e,t,n,i,a){const o={x:(e.x-n.x)/a.x,y:((e.y??0)-(n.y??0))/a.y,z:(e.z-n.z)/a.z},s={x:(t.x-i.x)/a.x,y:((t.y??0)-(i.y??0))/a.y,z:(t.z-i.z)/a.z},r=s.x-o.x,c=s.y-o.y,l=s.z-o.z,u=ft(-(o.x*r+o.y*c+o.z*l)/Math.max(1e-8,r*r+c*c+l*l),0,1);return Math.hypot(o.x+r*u,o.y+c*u,o.z+l*u)<=1}const cr=e=>e.filter(t=>t.active&&t.hp>0);function ri(e){return cr(e).reduce((t,n)=>!t||n.z<t.z?n:t,null)??e[0]}const Yc=(e,t)=>t*_t-e.z;function jn(e,t){return t*_t-e}function Kc(e,t,n,i=.45){if(![e.x,e.y??0,e.z,t.x,t.y??0,t.z,i].every(Number.isFinite))return!1;const a=e.y??0,o=t.x-e.x,s=(t.y??0)-a,r=t.z-e.z;for(const c of n){const l=c.kind==="gate"?c.y-c.height/2:-4,u=c.kind==="gate"?c.y+c.height/2:c.height-4;if($c(e.x-c.x,a-(l+u)/2,e.z-c.z,o,s,r,c.width/2+i,(u-l)/2+i,c.depth/2+i))return!1}return!0}function $c(e,t,n,i,a,o,s,r,c){let l=0,u=1;for(let f=0;f<3;f++){const d=f===0?e:f===1?t:n,h=f===0?i:f===1?a:o,g=f===0?s:f===1?r:c;if(Math.abs(h)<1e-8){if(Math.abs(d)>=g)return!1;continue}const v=(-g-d)/h,p=(g-d)/h;if(l=Math.max(l,Math.min(v,p)),u=Math.min(u,Math.max(v,p)),l>=u)return!1}return!0}const El=new WeakMap;function Jg(e,t){let n=El.get(e);if(n?.time===t&&n.z===e.z)return n;const i=Lt(t*_t-e.z),a=e.kind==="gate"?e.y-e.height/2:-4,o=e.kind==="gate"?e.y+e.height/2:e.height-4,s=(a+o)/2,r=e.x;return n={time:t,z:e.z,f:i,x:i.x+i.right.x*r+i.up.x*s,y:i.y+i.right.y*r+i.up.y*s,zWorld:i.z+i.right.z*r+i.up.z*s,half:(o-a)/2},El.set(e,n),n}function Zc(e,t,n,i,a=.45){const o=un(e.x,e.y??0,e.z,i),s=un(t.x,t.y??0,t.z,i),r=Lt(i*_t-e.z),c=s.x-o.x,l=s.y-o.y,u=s.z-o.z;if((c*r.forward.x+l*r.forward.y+u*r.forward.z)/Math.max(.001,Math.hypot(c,l,u))<Math.cos(Math.PI/5)||!Kc(e,t,n,a))return!1;for(const f of n){const{f:d,x:h,y:g,zWorld:v,half:p}=Jg(f,i),m=o.x-h,E=o.y-g,S=o.z-v,{right:x,up:R,forward:b}=d;if($c(m*x.x+E*x.y+S*x.z,m*R.x+E*R.y+S*R.z,m*b.x+E*b.y+S*b.z,c*x.x+l*x.y+u*x.z,c*R.x+l*R.y+u*R.z,c*b.x+l*b.y+u*b.z,f.width/2+a,p+a,f.depth/2+a))return!1}return!0}const e2=900;function xo(e,t,n,i,a,{sway:o=0,verticalSway:s=0,depth:r=0,padding:c=1,warning:l=0,world:u="postlands"}={}){const f=Un(t,[e],u),d=[...new Set([ft(i,-10.5,10.5),ft(e.x,-10.5,10.5),-10.5,-7,-3.5,0,3.5,7,10.5])].sort((p,m)=>Math.abs(p-i)-Math.abs(m-i)),h=[...new Set([ft(a,2,24),ft((e.y??0)+4,2,24),4,8,12,18,24])].sort((p,m)=>Math.abs(p-a)-Math.abs(m-a)),g=[{pilot:{...e},time:t,obstacles:f}];if(l>0){const p={...e,vx:e.vx??0,boost:e.boost??0},m=1/30;for(let E=m;E<=l+m/2;E+=m){const S=t+E,R=-Lt(S*_t-p.z).curvature*(_t+p.boost)**2*Mc;p.vx+=(R-p.vx)*(1-Math.exp(-m*10)),p.x=ft(p.x+p.vx*m,-12.85,12.85),p.z-=p.boost*m,p.y=Math.max(0,(e.y??0)-Math.max(0,-(e.vy??0))*E),(Math.round(E/m)%6===0||E+m>l)&&g.push({pilot:{...p},time:S,obstacles:Un(S,[p],u)})}}let v=e2;g.reverse();for(const p of[...new Set([n,n-15,n-30,55,40])])if(!(l&&p<(_t+(e.boost??0))*l+12))for(const m of h)for(const E of d){if(v<=0)return null;let S=!0;for(const x of g){for(const R of new Set([-o,0,o])){for(const b of new Set([-s,s])){for(const C of new Set([0,r])){const D={x:ft(E+R,-11,11),y:ft(m+b,1.5,24),z:e.z-p-C+(x.time-t)*_t};if(v--,!Zc(x.pilot,D,x.obstacles,x.time,c)){S=!1;break}}if(!S)break}if(!S)break}if(!S)break}if(S)return{approach:p,x:E,y:m}}return null}function t2(e=!1,t="postlands"){return{world:t,phase:"intro",endless:e,nextEncounter:5,encounterSerial:0,bag:[],event:"Your lasers fire themselves. Break amber lamps and grab gems.",district:0,postcards:[],deliveries:0,elapsed:0,deadline:lr,recovered:0,bulbs:0,repaired:0,delivered:0,restored:!1,grade:null,completed:!1,success:null,completedAt:null,result:null,rack:[{letters:0,bulbs:0},{letters:0,bulbs:0}],targets:[],releases:[],destination:null,milestones:{moths:[!1,!1,!1],parcels:!1,crab:!1,destination:!1}}}function ca(e,t,n,i,a,o,s,r,c){const l=Yc(i,a)+o,u=ft(i.x+s,-10.5,10.5),f=ft((i.y??0)+r,2,23);return{id:e,kind:t,encounter:n,x:u,y:f,z:jn(l,a),r:c,hp:1,maxHp:1,routeDistance:l,spawnedAt:a,stage:t==="moth"?"folded":t==="parcel"?"sealed":"guarded",open:!1,vulnerable:!1,tell:0,completedAt:null,baseX:u,baseY:f}}function jc(e,t,n,i){const a=ri(t),o=[-2,2,0],s=[0,1,0],r=a.boost>40?105:90,c=xo(a,n,r,a.x+o[i],(a.y??0)+s[i],{world:e.world,sway:.7,verticalSway:.75,warning:a.boost>40?1.1:1.8});if(!c)return;const l=ca(`mail-moth-${i+1}`,"moth",`moth-${i+1}`,a,n,c.approach,c.x-a.x,c.y-(a.y??0),2.45);l.swoop=i%2?-1:1,l.tellRate=a.boost>40?1.9:1,e.targets.push(l),e.milestones.moths[i]=!0}function Qc(e,t,n){const i=ri(t),a=4,o=i.x*.65,s=xo(i,n,100,o,(i.y??0)+1,{world:e.world,sway:3.5,verticalSway:1.55,depth:(a-1)*7,warning:1.3});if(!s)return;const r=ca("mail-parcel-1","parcel","parcel-train",i,n,s.approach,s.x-i.x,s.y-(i.y??0),1.5);for(let c=0;c<a;c++){const l={...r,id:`mail-parcel-${c+1}`,routeDistance:r.routeDistance+c*7,z:jn(r.routeDistance+c*7,n),baseX:ft(r.baseX+Math.sin(c*1.7)*2.8,-10.5,10.5),baseY:ft(r.baseY+Math.cos(c*1.4)*1.2,2,23),chainIndex:c,chainLength:a,triggerAt:null};l.x=l.baseX,l.y=l.baseY,e.targets.push(l)}e.milestones.parcels=!0}function Jc(e,t,n){const i=ri(t),a=i.x+(i.x>0?-5:5),o=xo(i,n,i.boost>40?165:110,a,(i.y??0)+2,{world:e.world,warning:2});if(!o)return;const s=ca("mail-crab-1","crab","sign-crab",i,n,o.approach,o.x-i.x,o.y-(i.y??0),2.1);s.repairAt=null,e.targets.push(s),e.milestones.crab=!0}const bl=90;function n2(e,t,n){return Un(t,[{z:e+bl+40}],n).every(i=>{const a=(i.depth??0)/2;return Math.abs(i.z-e)<=a+9||i.kind==="gate"&&i.z<e&&e-i.z<a+30?!1:!(i.z+a>e&&i.z-a<e+bl)||i.kind!=="gate"&&Math.abs(i.x)-i.width/2>3})}const na=e=>e.rack.reduce((t,n)=>t+n.letters,0);function Tl(e,t,n){const i=ri(t),a=Yc(i,n)+(_t+25)*11;let o=a;for(let s=0;s<=76&&(o=a+(s%2?1:-1)*Math.ceil(s/2)*4,!n2(jn(o,n),n,e.world));s++);e.destination={id:"mail-destination",shop:"nightjar-radio",x:0,y:9,z:jn(o,n),r:12,routeDistance:o,spawnedAt:n,open:!0,deliveredAt:null,failedAt:null},e.milestones.destination=!0}function go(e,t,n,i,a,o=0,s=0){const r=`${t.id}-${i}`;e.releases.some(c=>c.id===r)||e.releases.push({id:r,kind:n,sourceId:t.id,x:t.x+o,y:t.y+s,z:t.z,r:n==="bulb"?1.05:.85,life:Qg,routeDistance:a*_t-t.z,spawnedAt:a,collectedAt:null,collectedBy:null})}function i2(e,t){if(e.completedAt!==null){e.stage="released",e.open=!0,e.vulnerable=!1,e.tell=1;return}const n=t-e.spawnedAt,i=n*(e.tellRate??1);e.x=ft(e.baseX+Math.sin(n*1.6)*.65*e.swoop,-11,11),e.y=ft(e.baseY+Math.sin(n*2.2)*.75,1.5,24),i<.65?(e.stage="folded",e.open=!1,e.vulnerable=!1,e.tell=ft(i/.65,0,1)):i<1.45?(e.stage="opening",e.open=!0,e.vulnerable=!1,e.tell=ft((i-.65)/.8,0,1)):(e.stage="exposed",e.open=!0,e.vulnerable=!0,e.tell=1)}function o2(e,t,n,i){if(t.x=ft(t.baseX+Math.sin((n-t.spawnedAt)*.8+t.chainIndex*.7)*.7,-11,11),t.y=ft(t.baseY+Math.sin((n-t.spawnedAt)*1.4+t.chainIndex)*.35,1.5,24),t.completedAt!==null){t.stage="released",t.open=!0,t.vulnerable=!1,t.tell=1;return}if(t.triggerAt!==null){t.stage="opening",t.open=!0,t.vulnerable=!1,t.tell=ft(1-(t.triggerAt-n)/.18,0,1),n>=t.triggerAt&&(t.hp=0,t.completedAt=n,t.stage="released",t.tell=1,go(e,t,"letter","letter",n,(t.chainIndex%2?1:-1)*.55,.35),i.score?.(75),i.effect?.(t.x,t.z,"coral",t.y));return}const a=n-t.spawnedAt,o=t.chainIndex===0;t.stage=o&&a<.9?"opening":"sealed",t.open=o,t.vulnerable=o&&a>=.9,t.tell=o?ft(a/.9,0,1):0}function a2(e,t,n,i){if(e.completedAt!==null){e.stage="repaired",e.open=!0,e.vulnerable=!1,e.tell=1;return}if(e.repairAt!==null){e.stage="repairing",e.open=!0,e.vulnerable=!1,e.tell=ft(1-(e.repairAt-t)/.55,0,1),t>=e.repairAt&&(e.hp=0,e.completedAt=t,e.stage="repaired",i.repaired++,i.endless&&(i.event="Sign repaired, +250. Grab the bulb."),go(i,e,"bulb","repair-bulb",t,0,-.5),n.score?.(250),n.effect?.(e.x,e.z,"cyan",e.y));return}const a=t-e.spawnedAt;a<.9?(e.stage="guarded",e.open=!1,e.vulnerable=!1,e.tell=ft(a/.9,0,1)):a<1.75?(e.stage="opening",e.open=!0,e.vulnerable=!1,e.tell=ft((a-.9)/.85,0,1)):(e.stage="exposed",e.open=!0,e.vulnerable=!0,e.tell=1)}function r2(e,t){return e.completed?e.success?"complete":"failed":e.destination&&(e.destination.deliveredAt!==null||e.destination.failedAt!==null)||t>=75?"arrival":t<8?"intro":t<26?"moths":t<34||t>=52&&t<60?"recovery":t<52?"parcels":"crab"}function s2(e,{time:t,dt:n,players:i,callbacks:a={}}){e.elapsed=t;const o=new Map(e.releases.map(c=>[c.id,{x:c.x,y:c.y,z:c.z}])),s=new Map(e.targets.map(c=>[c.id,{x:c.x,y:c.y,z:c.z}])),r=e.destination?{x:e.destination.x,y:e.destination.y,z:e.destination.z}:null;if(e.endless){const c=ri(i);e.targets=e.targets.filter(u=>u.z<c.z+28),e.releases=e.releases.filter(u=>u.z<c.z+28),e.prompted&&!e.targets.some(u=>u.completedAt===null)&&(e.prompted=!1,e.event.includes(":")&&(e.event=na(e)?"Mail aboard. A post stop is on the way.":"Break amber lamps and grab gems.")),t>=e.nextEncounter&&m2(e,i,t,a.random??Math.random),e.stopDue&&!e.destination&&na(e)>0&&(e.stopDue=!1,Tl(e,i,t),e.destination.shop=["nightjar-radio","comet-coffee","moss-moon"][e.district],e.restored=!1,e.success=null),(e.destination&&e.destination.z>c.z+58||e.destination&&t-e.destination.spawnedAt>24)&&(e.destination.deliveredAt===null&&(e.stopDue=!0),e.destination=null,e.restored=!1)}else if(t>=(e.nextPlacement??0)){e.nextPlacement=t+.25;const c=[8,15,22];for(let l=0;l<c.length;l++)!e.milestones.moths[l]&&t>=c[l]&&jc(e,i,t,l);!e.milestones.parcels&&t>=34&&Qc(e,i,t),!e.milestones.crab&&t>=60&&Jc(e,i,t),!e.milestones.destination&&t>=75&&Tl(e,i,t)}for(const c of e.targets)c.kind==="sorter"&&c.completedAt===null&&(c.routeDistance+=n*18),c.z=jn(c.routeDistance,t),c.kind==="moth"?i2(c,t):c.kind==="parcel"?o2(e,c,t,a):c.kind==="sorter"?g2(e,c,t):a2(c,t,a,e);for(const c of e.releases)c.collectedAt===null&&(c.z=jn(c.routeDistance,t),c.life-=n);return e.destination&&(e.destination.z=jn(e.destination.routeDistance,t)),e.phase=e.endless?"roaming":r2(e,t),{releaseStarts:o,targetStarts:s,destinationStart:r}}function ef(e,t=null){return e?.targets.filter(n=>n.vulnerable&&n.completedAt===null&&n.hp>0&&(n.kind!=="crab"||!t||Math.abs((n.y??0)-(t.y??0))<=4))??[]}function l2(e,t,n,i){t.hp=0,t.completedAt=n,t.stage="released",t.vulnerable=!1,go(e,t,"letter","letter",n,-.55,.25),go(e,t,"bulb","bulb",n,.65,-.1),i.score?.(100),i.effect?.(t.x,t.z,"gold",t.y)}function c2(e,t,n,i){const a=t.encounter;for(const o of e.targets.filter(s=>s.kind==="parcel"&&s.encounter===a&&s.completedAt===null))o.triggerAt=n+o.chainIndex*.18,o.stage="opening",o.open=!0,o.vulnerable=!1;i.effect?.(e.targets.find(o=>o.kind==="parcel"&&o.chainIndex===0)?.x??0,e.targets.find(o=>o.kind==="parcel"&&o.chainIndex===0)?.z??0,"coral",e.targets.find(o=>o.kind==="parcel"&&o.chainIndex===0)?.y??0)}function f2(e,{bullets:t,bulletStarts:n,targetStarts:i,time:a,callbacks:o={}}){const s=ef(e);for(const r of t){if(r.life<=0)continue;const c=n.get(r.id)??r;for(const l of s){if(!l.vulnerable||l.completedAt!==null)continue;const u=i.get(l.id)??l,f=l.r+(r.r??.25);if(qc(c,r,u,l,{x:f,y:f,z:f})){r.life=0,l.kind==="moth"?l2(e,l,a,o):l.kind==="parcel"?c2(e,l,a,o):l.kind==="sorter"?(l.drawers++,l.vulnerable=!1,l.nextDrawer=a+.4,go(e,l,"letter",`drawer-${l.drawers}`,a),o.score?.(150),o.effect?.(l.x,l.z,"gold",l.y),l.drawers>=3&&(l.completedAt=a,l.stage="stamped",e.repaired++)):(l.repairAt=a+.55,l.stage="repairing",l.vulnerable=!1,l.tell=0);break}}}}function u2(e,t,n,i,a){t.collectedAt===null&&(t.collectedAt=i,t.collectedBy=n.id,t.kind==="letter"?(e.recovered++,e.rack[n.id].letters++):(e.bulbs++,e.rack[n.id].bulbs++),a.score?.(t.kind==="letter"?50:35),a.effect?.(t.x,t.z,t.kind==="letter"?"coral":"gold",t.y))}function d2(e){return e.recovered>=7&&e.bulbs>=3&&e.repaired>=1?"S":e.recovered>=5&&e.bulbs>=2?"A":e.recovered>=3?"B":"C"}function h2(e,{players:t,playerStarts:n,releaseStarts:i,destinationStart:a,time:o,dt:s,callbacks:r={}}){for(const u of e.releases)if(!(u.collectedAt!==null||u.life<=0))for(const f of cr(t)){const d=n[f.id]??f,h=i.get(u.id)??u,g=u.r+1.8,v=qc(d,f,h,u,{x:g,y:g,z:g});if(Math.hypot(f.x-u.x,(f.y??0)-u.y,f.z-u.z)<Math.max(7,xc(f))&&!v){const m=1-Math.exp(-s*(Ji(f,"kestrel")?11:5));u.x+=(f.x-u.x)*m,u.y+=((f.y??0)-u.y)*m,u.z+=(f.z-u.z)*m,u.routeDistance=o*_t-u.z}if(v||Math.hypot(f.x-u.x,(f.y??0)-u.y,f.z-u.z)<=g){u2(e,u,f,o,r);break}}const c=e.destination;if(!c||c.deliveredAt!==null||c.failedAt!==null)return;const l=a??c;for(const u of cr(t)){const f=n[u.id]??u,d=e.endless?55:13,h=f.z-l.z,g=u.z-c.z;if(!(h<-d||g>d||Math.abs(u.x-c.x)>14||Math.abs((u.y??0)-c.y)>15)){if((e.endless?na(e):e.recovered)>0){if(c.deliveredAt=o,e.delivered=e.endless?e.delivered+na(e):e.recovered,e.restored=!0,e.grade=d2(e),e.success=!0,e.endless){e.deliveries++;const v=["Nightjar Radio","Comet Coffee","Moss & Moon"][e.district];e.postcards.includes(v)||e.postcards.push(v),e.event=`${v} is back on the air. Postcard collected.`,e.nextEncounter=Math.max(e.nextEncounter,o+7)}e.rack.forEach(v=>{v.letters=0,v.bulbs=0}),r.score?.(500+e.delivered*100),r.effect?.(c.x,c.z,"cyan",c.y)}else c.failedAt=o,e.success=!1;e.phase="arrival";break}}}function Da(e,t,n,i){e.success=n,e.completed=!0,e.completedAt=t,e.phase=n?"complete":"failed",e.result={success:n,reason:i,recovered:e.recovered,bulbs:e.bulbs,repaired:e.repaired,delivered:e.delivered,grade:e.grade}}function p2(e,{time:t,players:n=[],allPilotsLost:i=!1}){const a=(ri(n)?.z??0)+45;return e.targets=e.targets.filter(o=>o.completedAt===null?o.z<a:t-o.completedAt<=(o.kind==="crab"||o.kind==="sorter"?2.5:Zg)),e.releases=e.releases.filter(o=>o.collectedAt===null?o.life>0&&o.z<a:t-o.collectedAt<=jg),e.endless?i:e.completed?!0:i?(Da(e,t,!1,"lost"),!0):e.success?t>=Math.max(lr,(e.destination?.deliveredAt??t)+3)?(Da(e,t,!0,"delivered"),!0):!1:t>=lr?(Da(e,t,!1,e.destination?.failedAt!=null?"no-mail":"deadline"),!0):!1}function m2(e,t,n,i){if(!e.bag.length){e.bag=["moth","parcel","crab","sorter"];for(let s=e.bag.length-1;s>0;s--){const r=Math.min(s,Math.floor(i()*(s+1)));[e.bag[s],e.bag[r]]=[e.bag[r],e.bag[s]]}}const a=e.bag.pop(),o=e.targets.length;if(a==="moth"&&jc(e,t,n,e.encounterSerial%3),a==="parcel"&&Qc(e,t,n),a==="crab"&&Jc(e,t,n),a==="sorter"){const s=ri(t),r=xo(s,n,s.boost>40?165:110,s.x,(s.y??0)+1,{world:e.world,sway:.8,warning:2});if(!r){e.bag.push(a),e.nextEncounter=n+.37;return}const c=ca("sorter","sorter","night-sorter",s,n,r.approach,r.x-s.x,r.y-(s.y??0),3.4);c.drawers=0,c.nextDrawer=n+1,e.targets.push(c)}if(e.targets.length===o){e.bag.push(a),e.nextEncounter=n+.37;return}e.encounterSerial++;for(const s of e.targets.slice(o))s.id+=`-event-${e.encounterSerial}`,s.encounter+=`-event-${e.encounterSerial}`;e.event={moth:"Static moth: line up with its glowing chest",parcel:"Parcel train: hit the first seal",crab:"Sign crab: climb to its cyan socket",sorter:"Night sorter: open three glowing drawers"}[a],e.prompted=!0,e.nextEncounter=n+15+i()*5,e.encounterSerial%4===0&&!e.destination&&(e.district=e.deliveries%3,e.stopDue=!0)}function g2(e,t,n,i){if(t.completedAt!==null){t.stage="stamped",t.vulnerable=!1;return}t.x=t.baseX+Math.sin((n-t.spawnedAt)*.65)*.8,t.open=!0,t.tell=1,t.vulnerable=n>=t.nextDrawer,t.stage=t.vulnerable?"sorting":"opening"}const Mi={x:13,zMin:-12,zMax:13},ln=1/60,tf=25,yn=(e,t,n)=>Math.max(t,Math.min(n,e)),fr=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z,(e.y??0)-(t.y??0)),v2=110,_2=Math.cos(Math.PI/6),Al=(e,t,n,i)=>t.reduce((a,o)=>{if(o.hp<=0)return a;const s=o.x-e.x,r=(o.y??0)-(e.y??0),c=o.z-e.z,l=-c,u=Math.hypot(s,r,c);return l<=0||l>v2||l/Math.max(u,1e-8)<_2||a&&u>=fr(e,a)?a:Zc(e,o,n,i)?o:a},null),wl=2.4,zn={x:1.75,y:.45,z:1.6,offsetY:.25,offsetZ:-.4};function ur(e,t,n){if(e={x:e.x,y:e.y??0,z:e.z},t={x:t.x,y:t.y??0,z:t.z},![e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y??0,n.z].every(Number.isFinite))return 1/0;const i=t.x-e.x,a=t.y-e.y,o=t.z-e.z,s=yn(((n.x-e.x)*i+((n.y??0)-e.y)*a+(n.z-e.z)*o)/Math.max(1e-8,i*i+a*a+o*o),0,1);return Math.hypot(n.x-e.x-i*s,(n.y??0)-e.y-a*s,n.z-e.z-o*s)}function x2(e,t,n,i,a){const o=zn.x+a,s=zn.y+a,r=zn.z+a,c={x:(e.x-n.x)/o,y:(e.y+zn.offsetY-(n.y??0))/s,z:(e.z+zn.offsetZ-n.z)/r},l={x:(t.x-i.x)/o,y:(t.y+zn.offsetY-(i.y??0))/s,z:(t.z+zn.offsetZ-i.z)/r};return ur(c,l,{x:0,y:0,z:0})<=1}const Rl=(e,t,n)=>({id:e,active:t,ship:n,charge:1,ability:0,abilityDir:0,x:e?4:-4,z:8,y:0,vy:0,vx:0,boost:0,travel:0,hp:5,rate:0,spread:0,cooldown:0,invulnerable:2});function dr(e,t,n,i){const a=ja(e),o=Math.max(1,Math.hypot(t.x,t.z));ku(e,t,n);const s=t.turbo?a.boost:t.cruise?tf:t.boost?25:0;e.boost+=(s-e.boost)*(1-Math.exp(-n*(s>0?2.4:1.1)));const r=e.boost;e.travel+=r*n;const c=Lt(i*_t-e.z).curvature,l=Ji(e,"swallowtail");let u=t.x/o*a.steer-c*(_t+r)**2*Mc;l&&e.abilityDir&&(u=e.abilityDir*30);const f=yn((Math.abs(e.x)-10.5)/(Mi.x-10.5),0,1),d=Math.sign(e.x);u*d>0&&(u*=1-f),u-=d*f*f*7,e.vx+=(u-e.vx)*(1-Math.exp(-n*(l?16:a.response))),e.x+=e.vx*n,Math.abs(e.x)>Mi.x&&(e.x=d*Mi.x,e.vx=0),e.z=yn(e.z+t.z/o*11*n-r*n,Mi.zMin-e.travel,Mi.zMax-e.travel);const h=l&&!e.abilityDir?17:t.lift?a.climb:-a.sink;e.vy+=(h-e.vy)*(1-Math.exp(-n*(l?12:3.5))),e.y=yn(e.y+e.vy*n,0,28),(e.y===0||e.y===28)&&(e.vy=0)}class M2{constructor({solo:t=!1,random:n=Math.random,settings:i={}}={}){this.solo=t,this.settings=xi(i),this.difficulty=Hu[this.settings.difficulty],this.random=n,this.nextId=1,this.spawnClock=0,this.cleanFlight=[0,0],this.inputs=[{x:0,z:0},{x:0,z:0}],this.state={settings:this.settings,time:0,score:0,wave:1,over:!1,players:[Rl(0,!0,this.settings.ships[0]),Rl(1,!t,this.settings.ships[1])],rocks:[],bullets:[],pickups:[],effects:[],obstacles:Un(0,void 0,this.settings.world),delivery:this.settings.mode==="delivery"?t2(t,this.settings.world):null}}setInput(t,n){if(!this.inputs[t]||!n||!Number.isFinite(n.x)||!Number.isFinite(n.z))return;const i=Math.max(1,Math.hypot(n.x,n.z));this.inputs[t]={x:n.x/i,z:n.z/i,boost:n.boost===!0,turbo:n.turbo===!0,cruise:n.cruise===!0,lift:n.lift===!0,ability:n.ability===!0}}spawnRock(){if(this.state.rocks.length>=60)return;const t=this.state.players.filter(o=>o.active&&o.hp>0),n=t[Math.floor(this.random()*t.length)]??this.state.players[0],i=.65+this.random()*.85,a=xo(n,this.state.time,65,yn(n.x+(this.random()-.5)*12,-11,11),yn(n.y+(this.random()-.5)*5,0,26),{padding:i,world:this.settings.world});a&&this.state.rocks.push({id:this.nextId++,x:a.x,z:n.z-a.approach,y:a.y,r:i,hp:Math.ceil(i*2),speed:(5+Math.min(this.state.wave,12)*.75+this.random()*2)*this.difficulty.speed,seed:Math.floor(this.random()*1e5),spin:this.random()*2-1})}burst(t,n,i,a=0){this.state.effects.push({id:this.nextId++,x:t,z:n,y:a,color:i,life:.45})}tick(t=ln){const n=this.state;if(n.over)return;const i=n.players.map(f=>f.hp),a=n.players.map(f=>({x:f.x,y:f.y??0,z:f.z}));n.time+=t,n.obstacles=Un(n.time,n.players.filter(f=>f.active&&f.hp>0),this.settings.world),n.wave=1+Math.floor(n.time/25);let o=null;const s={random:this.random,score:f=>{n.score+=f},effect:(f,d,h,g)=>this.burst(f,d,h,g)};n.delivery&&(o=s2(n.delivery,{time:n.time,dt:t,players:n.players,callbacks:s})),this.spawnClock-=t,this.spawnClock<=0&&(this.spawnRock(),this.spawnClock=n.delivery?Math.max(.5,this.difficulty.spawn*.65):Math.max(.12,this.difficulty.spawn-n.time*.004));for(const f of n.players){if(!f.active||f.hp<=0)continue;const d=this.inputs[f.id];dr(f,d,t,n.time),Ji(f,"swallowtail")&&(f.invulnerable=Math.max(f.invulnerable,f.ability+.1)),f.invulnerable=Math.max(0,f.invulnerable-t),f.cooldown-=t;const h=f.cooldown<=0&&this.difficulty.aim?n.delivery&&Al(f,ef(n.delivery,f),n.obstacles,n.time)||Al(f,n.rocks,n.obstacles,n.time):null;if(f.cooldown<=0){f.cooldown=Math.max(.11,.3*Math.pow(.83,f.rate));const g=this.difficulty.aim&&h?{x:h.x-f.x,y:(h.y??0)-f.y,z:h.z-f.z}:{x:0,y:0,z:-1},v=Math.max(.001,Math.hypot(g.x,g.y,g.z)),p=g.x/v,m=g.y/v,E=g.z/v,S=Ji(f,"manta"),x=S?1:1+f.spread*2;for(let R=0;R<x;R++){const b=(R-(x-1)/2)*.14,C=p,D=E,M=1.7;n.bullets.push({id:this.nextId++,owner:f.id,x:f.x+p*M,y:f.y+m*M,z:f.z+E*M,vx:(C*Math.cos(b)-D*Math.sin(b))*46,vy:m*46,vz:(C*Math.sin(b)+D*Math.cos(b))*46-f.boost,life:2,...S?{wave:!0,r:zu,struck:[]}:{}})}}}const r=new Map(n.bullets.map(f=>[f.id,{x:f.x,y:f.y??0,z:f.z}])),c=n.rocks.map(f=>({x:f.x,y:f.y??0,z:f.z}));for(const f of n.rocks)f.z+=f.speed*t;for(const f of n.bullets){if(f.y=(f.y??0)+(f.vy??0)*t,f.x+=f.vx*t,f.z+=f.vz*t,f.life-=t,!Kc(r.get(f.id)??f,f,n.obstacles,.17)){f.life=0;continue}for(let d=0;d<n.rocks.length;d++){const h=n.rocks[d],g=r.get(f.id)??f,v={x:g.x-c[d].x,y:g.y-c[d].y,z:g.z-c[d].z},p={x:f.x-h.x,y:(f.y??0)-(h.y??0),z:f.z-h.z};if(!(h.hp<=0||ur(v,p,{x:0,y:0,z:0})>h.r+(f.r??.25)||f.struck?.includes(h.id))&&(f.wave?(h.hp=Math.max(0,h.hp-2),f.struck.push(h.id)):(h.hp--,f.life=0),h.hp>0&&this.burst(h.x,h.z,"orange",h.y),h.hp<=0&&(n.score+=100,this.burst(h.x,h.z,"orange",h.y),this.random()<.42&&n.pickups.push({id:this.nextId++,x:h.x,y:h.y??0,z:h.z,type:this.random()<.5?"rate":"spread",life:16})),!f.wave))break}}n.delivery&&(f2(n.delivery,{bullets:n.bullets,bulletStarts:r,targetStarts:o.targetStarts,time:n.time,callbacks:s}),h2(n.delivery,{players:n.players,playerStarts:a,releaseStarts:o.releaseStarts,destinationStart:o.destinationStart,time:n.time,dt:t,callbacks:s}));for(const f of n.players)if(!(!f.active||f.hp<=0)){for(let d=0;d<n.rocks.length;d++){const h=n.rocks[d];h.hp>0&&f.invulnerable<=0&&x2(a[f.id],f,c[d],h,h.r)&&(f.hp=this.solo?5:Math.max(0,f.hp-this.difficulty.damage),f.invulnerable=1.5,h.hp=0,this.burst(f.x,f.z,f.id?"magenta":"cyan",f.y))}for(const d of n.obstacles)if(Vu(f,d))if(f.invulnerable<=0&&(f.hp=this.solo?5:Math.max(0,f.hp-this.difficulty.damage),f.invulnerable=1.5,this.burst(f.x,f.z,f.id?"magenta":"cyan",f.y)),f.boost*=.4,d.kind==="gate")f.y=yn(d.y+(f.y<d.y?-1:1)*(d.height/2+.8),0,28),f.vy=0;else{const h=f.x<d.x?-1:1;f.x=yn(d.x+h*(d.width/2+1),-13,Mi.x),f.vx=h*4}for(const d of n.pickups){if(d.life<=0)continue;const h=fr(f,d),g=ur(a[f.id],f,d)<=wl;if(h<xc(f)){const v=1-Math.exp(-t*(Ji(f,"kestrel")?11:4));d.x+=(f.x-d.x)*v,d.z+=(f.z-d.z)*v,d.y=(d.y??0)+(f.y-(d.y??0))*v}(g||fr(f,d)<=wl)&&(f[d.type]=Math.min(d.type==="rate"?8:2,f[d.type]+1),d.life=0,this.burst(d.x,d.z,"cyan",d.y))}}for(const f of n.pickups)f.z+=t*1.8,f.life-=t;for(const f of n.effects)f.life-=t;const l=f=>n.players.some(d=>d.active&&d.hp>0&&f.z<d.z+40&&f.z>d.z-220);n.rocks=n.rocks.filter(f=>f.hp>0&&l(f)),n.bullets=n.bullets.filter(f=>f.life>0),n.pickups=n.pickups.filter(f=>f.life>0&&l(f)),n.effects=n.effects.filter(f=>f.life>0);for(const f of n.players)!f.active||f.hp<=0||f.hp>=5||f.hp<i[f.id]||!this.difficulty.repairSeconds?this.cleanFlight[f.id]=0:(this.cleanFlight[f.id]+=t,this.cleanFlight[f.id]>=this.difficulty.repairSeconds&&(f.hp++,this.cleanFlight[f.id]=0,this.burst(f.x,f.z,"cyan",f.y)));const u=n.players.every(f=>!f.active||f.hp<=0);n.over=n.delivery?p2(n.delivery,{time:n.time,players:n.players,allPilotsLost:u}):u}hudSnapshot(){const{rocks:t,bullets:n,pickups:i,effects:a,obstacles:o,...s}=this.state;return structuredClone(s)}snapshot(){return structuredClone(this.state)}}const Cn=Math.PI*2,Xn=1e-7,Mn=64,hr=5,pr=2,zi=Mn*hr,No=Mn*pr,mr=Object.freeze({stamp:[0,0],wing:[1,0],letter:[2,0],dial:[3,0],seal:[4,0],wood:[0,1],paper:[1,1],star:[2,1],halo:[3,1]});function ia(e,t,n){return Math.max(t,Math.min(n,e))}function hi(e){return new Ve(e??16777215)}function yl(e){return e?.isVector3?[e.x,e.y,e.z]:[Number(e?.[0]??0),Number(e?.[1]??0),Number(e?.[2]??0)]}function pi(e,t){if(!t)return e;const n=Math.cos(t),i=Math.sin(t);return[e[0]*n-e[1]*i,e[0]*i+e[1]*n,e[2]]}function nf(e){let t=0;for(let n=0,i=e.length-1;n<e.length;i=n++)t+=e[i][0]*e[n][1]-e[n][0]*e[i][1];return t*.5}function Ko(e,t,n){return(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0])}function S2(e,t,n,i){const a=Ko(t,n,e),o=Ko(n,i,e),s=Ko(i,t,e),r=a>=-Xn&&o>=-Xn&&s>=-Xn,c=a<=Xn&&o<=Xn&&s<=Xn;return r||c}function Cl(e){if(e.length<3)return[];const t=nf(e)>=0,n=Array.from({length:e.length},(o,s)=>t?s:e.length-1-s),i=[];let a=e.length*e.length;for(;n.length>3&&a-- >0;){let o=!1;for(let s=0;s<n.length;s++){const r=n[(s+n.length-1)%n.length],c=n[s],l=n[(s+1)%n.length],u=e[r],f=e[c],d=e[l];if(Ko(u,f,d)<=Xn)continue;let h=!1;for(const g of n)if(!(g===r||g===c||g===l)&&S2(e[g],u,f,d)){h=!0;break}if(!h){i.push([r,c,l]),n.splice(s,1),o=!0;break}}if(!o)break}if(n.length===3&&i.push([n[0],n[1],n[2]]),!i.length&&e.length>=3)for(let o=1;o<e.length-1;o++)i.push([0,o,o+1]);return i}function E2(){const e=["stamp","wing","letter","dial","seal","wood","paper","star","halo"];if(typeof document<"u"&&document.createElement){const a=document.createElement("canvas");a.width=zi,a.height=No;const o=a.getContext("2d");if(o){o.clearRect(0,0,a.width,a.height),o.lineCap="round",o.lineJoin="round";for(const r of e){const[c,l]=mr[r],u=c*Mn,f=l*Mn,d=Mn;if(o.save(),o.translate(u,f),r==="halo"){const h=o.createRadialGradient(d/2,d/2,1,d/2,d/2,d*.49);h.addColorStop(0,"rgba(255,245,175,1)"),h.addColorStop(.32,"rgba(255,171,57,.86)"),h.addColorStop(.7,"rgba(255,104,35,.25)"),h.addColorStop(1,"rgba(255,67,34,0)"),o.fillStyle=h,o.fillRect(0,0,d,d),o.restore();continue}if(o.strokeStyle="rgba(33,24,50,.9)",o.fillStyle="rgba(255,239,190,.92)",o.lineWidth=3,r==="stamp")o.fillRect(8,8,48,48),o.strokeRect(8,8,48,48),o.strokeStyle="#ef816c",o.lineWidth=2,o.strokeRect(14,14,36,36),o.beginPath(),o.arc(32,32,10,0,Cn),o.stroke();else if(r==="wing")o.fillStyle="rgba(240,116,150,.9)",o.beginPath(),o.moveTo(32,54),o.bezierCurveTo(4,42,6,12,30,22),o.bezierCurveTo(38,10,54,20,32,54),o.fill(),o.stroke(),o.beginPath(),o.moveTo(14,30),o.lineTo(42,39),o.moveTo(12,39),o.lineTo(40,47),o.stroke();else if(r==="letter")o.fillRect(7,14,50,36),o.strokeRect(7,14,50,36),o.beginPath(),o.moveTo(8,16),o.lineTo(32,35),o.lineTo(56,16),o.stroke();else if(r==="dial")o.fillStyle="#f4b565",o.beginPath(),o.arc(32,32,23,0,Cn),o.fill(),o.stroke(),o.beginPath(),o.moveTo(32,32),o.lineTo(45,20),o.stroke(),o.fillStyle="#302143",o.beginPath(),o.arc(32,32,4,0,Cn),o.fill();else if(r==="seal")o.fillStyle="#d54f58",o.beginPath(),o.arc(32,32,21,0,Cn),o.fill(),o.stroke(),o.fillStyle="#ffe7a4",o.font="bold 22px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("N",32,33);else if(r==="wood"){o.fillStyle="#a86042",o.fillRect(4,4,56,56),o.strokeRect(4,4,56,56),o.strokeStyle="rgba(255,210,132,.7)",o.lineWidth=2;for(let h=10;h<58;h+=12)o.beginPath(),o.moveTo(h,6),o.quadraticCurveTo(h-6,32,h+2,58),o.stroke()}else if(r==="paper"){o.fillStyle="#fff2cf",o.fillRect(7,7,50,50),o.strokeRect(7,7,50,50),o.strokeStyle="#da796b",o.lineWidth=2;for(let h=16;h<48;h+=10)o.beginPath(),o.moveTo(14,h),o.lineTo(50,h),o.stroke()}else if(r==="star"){o.fillStyle="#ffe58e",o.beginPath();for(let h=0;h<10;h++){const g=-Math.PI/2+h*Math.PI/5,v=h%2?12:25;o.lineTo(32+Math.cos(g)*v,32+Math.sin(g)*v)}o.closePath(),o.fill(),o.stroke()}o.restore()}const s=new Tr(a);return s.colorSpace=Qn,s.needsUpdate=!0,s.userData.canvas=a,s}}const t=new Uint8Array(zi*No*4),n=(a,o,s,r,c,l=255)=>{const u=(o*zi+a)*4;t[u]=s,t[u+1]=r,t[u+2]=c,t[u+3]=l};for(let a=0;a<No;a++)for(let o=0;o<zi;o++){const s=Math.floor(o/Mn),r=Math.floor(a/Mn),c=o%Mn,l=a%Mn,u=Math.hypot(c-31.5,l-31.5)/31.5;if(s===3&&r===1){const f=Math.round(ia(1-u,0,1)**1.8*255);n(o,a,255,Math.round(184-70*u),58,f)}else{const f=c<4||l<4||c>59||l>59?38:245;n(o,a,f,f===38?29:222,f===38?55:167,255)}}const i=new br(t,zi,No,on);return i.colorSpace=Qn,i.needsUpdate=!0,i}function b2(e){const t={atlas:{value:e},light:{value:1},night:{value:0},time:{value:0}},n=new vt({uniforms:t,vertexColors:!0,transparent:!1,depthWrite:!0,side:Ct,toneMapped:!0,vertexShader:`
      attribute float glow, decal;
      varying vec3 vColor, vNormal, vView;
      varying vec2 vUv;
      varying float vGlow, vDecal;
      void main() {
        vColor = color; vUv = uv; vGlow = glow; vDecal = decal;
        vNormal = normalize(normalMatrix * normal);
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vView = -view.xyz;
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      uniform sampler2D atlas;
      uniform float light, night, time;
      varying vec3 vColor, vNormal, vView;
      varying vec2 vUv;
      varying float vGlow, vDecal;
      void main() {
        vec3 N = normalize(vNormal), V = normalize(vView);
        if (dot(N, V) < 0.0) N = -N;
        float key = max(dot(N, normalize(vec3(-.46, .82, .25))), 0.0);
        float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4);
        vec3 warm = vec3(1.0, .48, .18), cool = vec3(.30, .72, 1.0);
        vec3 cel = mix(vec3(.16, .13, .23), vec3(1.0, .88, .70), smoothstep(.08, .84, key));
        cel *= mix(vec3(1.0), vec3(.57, .67, .92), night);
        vec3 base = vColor * cel;
        vec4 paint = texture2D(atlas, vUv);
        if (vDecal > .5) base = mix(base, paint.rgb, paint.a * .88);
        vec3 halfDir = normalize(V + normalize(vec3(-.46, .82, .25)));
        float brassSpec = pow(max(dot(N, halfDir), 0.0), 32.0);
        base += brassSpec * warm * (.08 + .12 * (1.0 - night));
        float ink = 1.0 - smoothstep(.025, .18, max(dot(N, V), 0.0));
        base *= 1.0 - ink * (.14 * (1.0 - night));
        base += rim * mix(warm, cool, night) * (.18 + .26 * rim);
        // Emission follows the painted accent instead of washing every weak
        // point amber. A zero light uniform is a true dark setting for inactive copies.
        vec3 glowHue = vColor / max(max(vColor.r, max(vColor.g, vColor.b)), .001);
        float emission = max(vGlow, 0.0) * max(light, 0.0) * (.68 + .32 * night);
        base += emission * mix(glowHue, cool, night * .12) * (.82 + .42 * vGlow);
        if (vDecal > .5 && paint.a < .28) discard;
        gl_FragColor = vec4(base, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});return n.customProgramCacheKey=()=>"neon-wing-encounter-kit-v1",n.onBeforeRender=(i,a,o,s,r)=>{t.light.value=Number.isFinite(r?.userData?.light)?r.userData.light:1,t.night.value=ia(Number(r?.userData?.night??0),0,1),t.time.value=Number(r?.userData?.time??0)},n}function T2(e){const t=[],n=[],i=[],a=[],o=[],s=[];let r=null;const c=[],l=(g,v,p,m=[0,0],E=0,S=0)=>{t.push(g[0],g[1],g[2]),n.push(v[0],v[1],v[2]),a.push(p.r,p.g,p.b),i.push(m[0],m[1]),o.push(E),s.push(S)},u=(g,v,p,m,E,S=0,x=[[0,0],[0,0],[0,0]],R=0)=>{const b=v[0]-g[0],C=v[1]-g[1],D=v[2]-g[2],M=p[0]-g[0],_=p[1]-g[1],A=p[2]-g[2],y=C*A-D*_,L=D*M-b*A,U=b*_-C*M;if(y*y+L*L+U*U<1e-14)return;const B=Array.isArray(m[0])?m:[m,m,m];l(g,B[0],E,x[0],S,R),l(v,B[1],E,x[1],S,R),l(p,B[2],E,x[2],S,R)},f=(g,v,p,m,E,S,x=0,R=[[0,0],[1,0],[1,1],[0,1]],b=0)=>{const C=Array.isArray(E[0])?E:[E,E,E,E];u(g,v,p,[C[0],C[1],C[2]],S,x,[R[0],R[1],R[2]],b),u(g,p,m,[C[0],C[2],C[3]],S,x,[R[0],R[2],R[3]],b)},d=()=>{r&&(c.push(r),r=null)},h={ball(g,v,p,m,E,S,x,R=8,b=5,C=0,D=0){d(),R=Math.max(3,Math.floor(R)),b=Math.max(2,Math.floor(b));const M=hi(x),_=[];for(let y=0;y<=b;y++){const L=Math.PI*y/b,U=Math.cos(L),B=Math.sin(L);for(let F=0;F<=R;F++){const z=Cn*F/R+C,I=[m*B*Math.cos(z),E*U,S*B*Math.sin(z)];_.push({p:[g+I[0],v+I[1],p+I[2]],n:[I[0]/(m*m||1),I[1]/(E*E||1),I[2]/(S*S||1)],u:F/R,v:1-y/b})}}for(const y of _){const L=Math.hypot(...y.n)||1;y.n=y.n.map(U=>U/L)}const A=R+1;for(let y=0;y<b;y++)for(let L=0;L<R;L++){const U=_[y*A+L],B=_[y*A+L+1],F=_[(y+1)*A+L+1],z=_[(y+1)*A+L];u(U.p,B.p,F.p,[U.n,B.n,F.n],M,D,[[U.u,U.v],[B.u,B.v],[F.u,F.v]]),u(U.p,F.p,z.p,[U.n,F.n,z.n],M,D,[[U.u,U.v],[F.u,F.v],[z.u,z.v]])}return h},box(g,v,p,m,E,S,x,R,b=0,C=0){d();const D=hi(R),M=Math.abs(m)/2,_=Math.abs(E)/2,A=Math.abs(S)/2,y=(z,I,k)=>{const Z=pi([z,I,k],b);return[g+Z[0],v+Z[1],p+Z[2]]},L=(z,I,k)=>pi([z,I,k],b),U=ia(Math.abs(x||0),0,Math.min(M,_,A)*.9),B=(z,I)=>{const k=z===0?[I*M,-_+U,-A+U]:z===1?[-M+U,I*_,-A+U]:[-M+U,-_+U,I*A],Z=z===0?[I*M,_-U,A-U]:z===1?[M-U,I*_,A-U]:[M-U,_-U,I*A],J=z===0?[I*M,_-U,-A+U]:z===1?[-M+U,I*_,A-U]:[M-U,-_+U,I*A],Se=z===0?[I*M,-_+U,A-U]:z===1?[M-U,I*_,-A+U]:[-M+U,_-U,I*A],Ue=z===0?[I,0,0]:z===1?[0,I,0]:[0,0,I];f(y(...k),y(...J),y(...Z),y(...Se),L(...Ue),D,C)};if(!U)return B(0,-1),B(0,1),B(1,-1),B(1,1),B(2,-1),B(2,1),h;for(const z of[0,1,2])for(const I of[-1,1])B(z,I);const F=(z,I,k,Z,J)=>{const Se=[M,_,A],Ue=Se[J],Pe=[0,0,0],Be=[0,0,0],K=[0,0,0],$=[0,0,0];Pe[z]=Be[z]=I*Se[z],Pe[k]=Be[k]=Z*(Se[k]-U),K[z]=$[z]=I*(Se[z]-U),K[k]=$[k]=Z*Se[k],Pe[J]=$[J]=-Ue+U,Be[J]=K[J]=Ue-U;const ve=[0,0,0];ve[z]=I,ve[k]=Z;const Ie=Math.hypot(...ve);for(let Ae=0;Ae<3;Ae++)ve[Ae]/=Ie;f(y(...Pe),y(...Be),y(...K),y(...$),L(...ve),D,C)};F(0,-1,1,-1,2),F(0,-1,1,1,2),F(0,1,1,-1,2),F(0,1,1,1,2),F(0,-1,2,-1,1),F(0,-1,2,1,1),F(0,1,2,-1,1),F(0,1,2,1,1),F(1,-1,2,-1,0),F(1,-1,2,1,0),F(1,1,2,-1,0),F(1,1,2,1,0);for(const z of[-1,1])for(const I of[-1,1])for(const k of[-1,1]){const Z=y(z*M,I*_,k*A),J=y(z*M,I*(_-U),k*(A-U)),Se=y(z*(M-U),I*_,k*(A-U)),Ue=[z,I,k],Pe=Math.hypot(...Ue),Be=Ue.map($=>$/Pe),K=L(...Be);u(Z,J,Se,K,D,C)}return h},plate(g,v,p,m,E,S=0){d();const x=g?.map(yl).filter(I=>I.every(Number.isFinite));if(!x||x.length<3)return h;const R=hi(E),b=x.map(I=>[I[0],I[1]]),C=Math.abs(p)/2,D=Cl(b),M=v+C,_=v-C,A=nf(b)>=0?1:-1,y=ia(Math.abs(m||0),0,Math.min(Math.abs(p)*.45,.25)),L=b.reduce((I,k)=>[I[0]+k[0],I[1]+k[1]],[0,0]).map(I=>I/b.length),U=y?b.map(I=>{const k=Math.max(.05,1-y/Math.max(.01,Math.hypot(I[0]-L[0],I[1]-L[1])));return[L[0]+(I[0]-L[0])*k,L[1]+(I[1]-L[1])*k]}):b,B=y?U:b,F=Cl(B),z=M-y;for(const[I,k,Z]of F){const J=B[I],Se=B[k],Ue=B[Z];u([J[0],J[1],z],[Se[0],Se[1],z],[Ue[0],Ue[1],z],[0,0,1],R,S)}for(const[I,k,Z]of D){const J=b[I],Se=b[k],Ue=b[Z];u([Ue[0],Ue[1],_],[Se[0],Se[1],_],[J[0],J[1],_],[0,0,-1],R,S)}if(y)for(let I=0;I<b.length;I++){const k=(I+1)%b.length;u([b[I][0],b[I][1],M],[b[k][0],b[k][1],M],[U[k][0],U[k][1],z],[0,0,1],R,S),u([b[I][0],b[I][1],M],[U[k][0],U[k][1],z],[U[I][0],U[I][1],z],[0,0,1],R,S)}for(let I=0;I<b.length;I++){const k=(I+1)%b.length,Z=b[I],J=b[k],Se=J[0]-Z[0],Ue=J[1]-Z[1],Pe=Math.hypot(Se,Ue)||1,Be=[Ue/Pe,-Se/Pe,0];f([Z[0],Z[1],_],[J[0],J[1],_],[J[0],J[1],M],[Z[0],Z[1],M],Be.map(K=>K*A),R,S)}return h},tube(g,v,p,m=5,E=0){d();const S=g?.map(yl).filter(C=>C.every(Number.isFinite));if(!S||S.length<2)return h;const x=hi(p),R=Math.max(3,Math.floor(m)),b=[];for(let C=0;C<S.length;C++){const D=S[Math.max(0,C-1)],M=S[Math.min(S.length-1,C+1)];let _=M[0]-D[0],A=M[1]-D[1],y=M[2]-D[2],L=Math.hypot(_,A,y)||1;_/=L,A/=L,y/=L;let U=Math.abs(A)<.9?0:1,B=Math.abs(A)<.9?1:0,F=0,z=A*F-y*B,I=y*U-_*F,k=_*B-A*U,Z=Math.hypot(z,I,k)||1;z/=Z,I/=Z,k/=Z,U=I*y-k*A,B=k*_-z*y,F=z*A-I*_;const J=[];for(let Se=0;Se<=R;Se++){const Ue=Cn*Se/R,Pe=Math.cos(Ue),Be=Math.sin(Ue),K=Number(v)||0,$=[U*Pe+z*Be,B*Pe+I*Be,F*Pe+k*Be];J.push({p:[S[C][0]+$[0]*K,S[C][1]+$[1]*K,S[C][2]+$[2]*K],n:$})}b.push(J)}for(let C=0;C<b.length-1;C++)for(let D=0;D<R;D++){const M=b[C][D],_=b[C][D+1],A=b[C+1][D+1],y=b[C+1][D];f(M.p,_.p,A.p,y.p,[M.n,_.n,A.n,y.n],x,E)}return h},ring(g,v,p,m,E,S,x=12,R=5,b=0){d();const C=hi(S),D=Math.max(3,Math.floor(x)),M=Math.max(3,Math.floor(R)),_=[];for(let A=0;A<=D;A++){const y=Cn*A/D,L=Math.cos(y),U=Math.sin(y),B=[];for(let F=0;F<=M;F++){const z=Cn*F/M,I=Math.cos(z),k=Math.sin(z),Z=m+E*I;B.push({p:[g+Z*L,v+Z*U,p+E*k],n:[I*L,I*U,k]})}_.push(B)}for(let A=0;A<D;A++)for(let y=0;y<M;y++){const L=_[A][y],U=_[A+1][y],B=_[A+1][y+1],F=_[A][y+1];f(L.p,U.p,B.p,F.p,[L.n,U.n,B.n,F.n],C,b)}return h},decal(g,v,p,m,E,S,x=0,R=0){d();const b=mr[g]||mr.stamp,C=b[0]/hr,D=(b[0]+1)/hr,M=1-(b[1]+1)/pr,_=1-b[1]/pr,A=hi(g==="halo"?16757581:16777215),y=[(()=>{const L=pi([-E/2,-S/2,0],x);return[v+L[0],p+L[1],m]})(),(()=>{const L=pi([E/2,-S/2,0],x);return[v+L[0],p+L[1],m]})(),(()=>{const L=pi([E/2,S/2,0],x);return[v+L[0],p+L[1],m]})(),(()=>{const L=pi([-E/2,S/2,0],x);return[v+L[0],p+L[1],m]})()];return f(y[0],y[1],y[2],y[3],[0,0,1],A,R,[[C,M],[D,M],[D,_],[C,_]],1),h},mesh(){r||(r=new $t,r.setAttribute("position",new Nt(t,3)),r.setAttribute("normal",new Nt(n,3)),r.setAttribute("uv",new Nt(i,2)),r.setAttribute("color",new Nt(a,3)),r.setAttribute("glow",new Nt(o,1)),r.setAttribute("decal",new Nt(s,1)),r.computeBoundingBox(),r.computeBoundingSphere());const g=new pt(r,e);return g.castShadow=!1,g.receiveShadow=!1,g.userData.light=1,g.userData.night=0,g},get triangles(){return t.length/9},get vertices(){return t.length/3},get geometry(){return r},dispose(){r&&(c.push(r),r=null);for(const g of c.splice(0))g.dispose()}};return h}function A2(){const e=E2(),t=b2(e),n=new Set;let i=!1;return{part(a=""){if(i)throw new Error("Encounter kit has been disposed");const o=T2(t);return n.add(o),o},dispose(){if(!i){i=!0;for(const a of n)a.dispose();n.clear(),t.dispose(),e.dispose()}}}}const La=3156029,Vn=6768217,w2=2915974,R2=2250347,y2=14247264,Fo=15840859,C2=16755e3,Ua=16770976,Pl=e=>e<0?0:e>1?1:Number.isFinite(e)?e:0;function P2(e){const t=e.part("static moth body");t.ball(0,0,0,.58,.72,.46,La,10,6),t.ball(0,-.04,.36,.39,.46,.25,C2,10,6,0,1.25),t.ring(0,-.04,.59,.43,.045,Ua,12,5,.9),t.decal("dial",0,-.04,.66,.47,.45,0,.72),t.ball(-.38,.34,.02,.23,.27,.22,Vn,7,4,-.24,.08),t.ball(-.19,.48,.03,.25,.29,.23,Vn,7,4,-.1,.08),t.ball(0,.54,.04,.27,.31,.24,Vn,7,4,0,.08),t.ball(.19,.48,.03,.25,.29,.23,Vn,7,4,.1,.08),t.ball(.38,.34,.02,.23,.27,.22,Vn,7,4,.24,.08),t.ball(-.17,.21,.73,.09,.095,.052,La,7,4),t.ball(.17,.21,.73,.09,.095,.052,La,7,4),t.ball(-.153,.225,.78,.024,.026,.012,Ua,6,3,0,.2),t.ball(.153,.225,.78,.024,.026,.012,Ua,6,3,0,.2),t.tube([[-.23,.57,.05],[-.47,.86,.08],[-.72,1.01,.11]],.034,Vn,5,.08),t.tube([[.23,.57,.05],[.47,.86,.08],[.72,1.01,.11]],.034,Vn,5,.08),t.tube([[-.71,1.01,.11],[-.83,1.08,.12]],.024,Fo,5,.16),t.tube([[.71,1.01,.11],[.83,1.08,.12]],.024,Fo,5,.16);const n=o=>{const s=e.part(o<0?"static moth left wing":"static moth right wing"),r=o;return s.plate([[0,.28],[r*.48,1.04],[r*1.43,1.7],[r*2.45,1.42],[r*2.33,.65],[r*1.68,.04],[r*.62,-.2]],.05,.12,.055,w2),s.plate([[r*.16,.36],[r*.68,1],[r*1.44,1.42],[r*2.15,1.25],[r*1.7,.65],[r*.73,.08]],.13,.024,.012,y2,.18),s.plate([[r*.27,.4],[r*.76,1],[r*1.37,1.38],[r*1.52,.93],[r*.77,.2]],.15,.014,0,Fo,.16),s.tube([[0,.3,.14],[r*.82,.61,.14],[r*1.78,1.18,.14],[r*2.38,1.33,.14]],.034,Fo,5,.25),s.tube([[0,.3,.145],[r*1.16,.12,.145],[r*2.2,.62,.145]],.028,R2,5,.08),s.decal("stamp",r*1.62,.92,.18,.53,.53,r*.14,.18),s.decal("wing",r*1.24,.84,.175,1.25,1.18,r*.1,.08),s},i=n(-1),a=n(1);return()=>{const o=new xt,s=t.mesh(),r=i.mesh(),c=a.mesh();return r.position.x=-.57,c.position.x=.57,o.add(s,r,c),{group:o,update(l){const u=Pl(l.open),f=Pl(l.done),d=l.ready?1:0,h=l.calm?1:0,g=Number.isFinite(l.time)?l.time:0,v=Number.isFinite(l.index)?l.index:0,p=h?0:Math.sin(g*4.7+v*.9)*.045,m=h?0:Math.sin(g*8.2+v*1.7)*(.025+f*.12),E=1-u,S=f>0?Math.sin(f*Math.PI)*(1-f*.25):0;s.position.set(0,p*.45,0),s.rotation.set(0,p*.5,p*.18),s.scale.setScalar(1+S*.12),s.userData.light=!d&&u<.01?.01:.08+d*1.12+f*.5+S*.38,s.userData.night=l.night,r.position.set(-.57,p*.2,.02),c.position.set(.57,-p*.2,.02),r.rotation.set(-E*.22+m,E*1.45-.035*u,-.06*u+p),c.rotation.set(E*.22-m,-E*1.45+.035*u,.06*u-p),r.scale.set(1+S*.08,1+S*.06,1),c.scale.set(1+S*.08,1+S*.06,1),r.userData.light=.28+u*.38+f*.42,c.userData.light=.28+u*.38+f*.42,r.userData.night=l.night,c.userData.night=l.night}}}}const Oo=3745850,D2=14264428,mi=16771505,Dl=16774356,Bo=15096665,L2=12070718,U2=15682645,I2=9381432,Ll=e=>e<0?0:e>1?1:Number.isFinite(e)?e:0;function N2(e){const t=e.part("light kraft parcel pillow");t.ball(0,0,0,.8,.6,.56,D2,18,9,0,.16);const n=t.mesh(),i=n.geometry.attributes.position;for(let c=0;c<i.count;c++){const l=i.getX(c),u=i.getY(c),f=i.getZ(c);i.setXYZ(c,Math.sign(l)*Math.pow(Math.abs(l)/.8,.72)*.8,Math.sign(u)*Math.pow(Math.abs(u)/.6,.72)*.6,Math.sign(f)*Math.pow(Math.abs(f)/.56,.72)*.56)}i.needsUpdate=!0,n.geometry.computeVertexNormals(),n.geometry.computeBoundingBox(),n.geometry.computeBoundingSphere();const a=e.part("parcel cream coral ribbon bow face");a.plate([[-.17,-.62],[.17,-.62],[.17,.62],[-.17,.62]],.61,.038,.014,mi,.08),a.plate([[-.73,-.15],[.73,-.15],[.73,.15],[-.73,.15]],.635,.04,.014,Bo,.06),a.tube([[0,-.62,.55],[0,.3,.55],[0,.64,.16],[0,.62,-.4]],.075,mi,6,.08),a.tube([[-.68,.02,.61],[.68,.02,.61]],.075,Bo,6,.05),a.ball(-.27,.68,.16,.3,.18,.1,Bo,9,4,-.12,.1),a.ball(.27,.68,.16,.3,.18,.1,Bo,9,4,.12,.1),a.ball(-.27,.68,.265,.13,.08,.025,Oo,8,3),a.ball(.27,.68,.265,.13,.08,.025,Oo,8,3),a.ball(0,.67,.42,.14,.14,.11,L2,8,4,0,.1),a.plate([[-.08,.54],[-.3,.36],[-.16,.34],[.02,.52]],.18,.035,.008,mi),a.plate([[.08,.54],[.3,.36],[.16,.34],[-.02,.52]],.18,.035,.008,mi),a.ball(0,-.06,.7,.235,.225,.085,U2,10,5,0,.12),a.ring(0,-.06,.79,.235,.027,I2,10,5,.07),a.tube([[-.36,.37,.72],[-.3,.32,.74],[-.22,.29,.74],[-.14,.32,.74],[-.08,.37,.72]],.027,Oo,4,0),a.tube([[.08,.37,.72],[.14,.32,.74],[.22,.29,.74],[.3,.32,.74],[.36,.37,.72]],.027,Oo,4,0);const o=c=>{const l=e.part(c<0?"parcel cream dove left wing":"parcel cream dove right wing"),u=c;return l.ball(u*.34,.27,.47,.4,.1,.085,mi,9,4,0,.1),l.ball(u*.12,.17,.48,.26,.11,.085,Dl,9,4,0,.1),l.ball(u*.36,.28,.48,.3,.1,.08,mi,9,4,0,.1),l.ball(u*.56,.43,.47,.23,.075,.07,Dl,9,4,0,.1),l},s=o(-1),r=o(1);return()=>{const c=new xt,l=t.mesh(),u=a.mesh(),f=s.mesh(),d=r.mesh();return f.position.x=-.69,d.position.x=.69,c.add(l,u,f,d),{group:c,update(h){const g=Ll(h.open),v=h.ready?1:0,p=Ll(h.done),m=h.calm?1:0,E=Number.isFinite(h.time)?h.time:0,S=Number.isFinite(h.index)?h.index:0,x=g>.02?g:v?.35:0,R=m?0:Math.sin(E*8.4+S*.7),b=m?0:Math.sin(E*2.1+S)*.035,C=R*(.08+x*.12+p*.16),D=p>0?Math.sin(p*Math.PI):0,M=!v&&g<.01;l.position.set(0,b,0),l.rotation.set(0,b*.35,b*.18),l.scale.setScalar(1+D*.08),l.userData.light=.2+p*.28+D*.22,l.userData.night=h.night,u.position.set(0,b*.35+D*.03,.015+x*.025),u.rotation.set(-x*.07+D*.05,b*.18,b*.12),u.scale.setScalar(1+D*.13),u.userData.light=M?.01:.18+v*.62+x*.2+p*.3+D*.24,u.userData.night=h.night,f.position.set(-.69,b*.3,.01),d.position.set(.69,-b*.3,.01),f.rotation.set(0,.04*x,-.1-C),d.rotation.set(0,-.04*x,.1+C),f.scale.set(1+D*.08,1+x*.1+D*.08,1),d.scale.set(1+D*.08,1+x*.1+D*.08,1),f.userData.light=.13+x*.22+p*.3,d.userData.light=.13+x*.22+p*.3,f.userData.night=h.night,d.userData.night=h.night}}}}const gr=e=>Math.max(0,Math.min(1,Number.isFinite(e)?e:0)),Ul=e=>{const t=gr(e);return t*t*(3-2*t)},Ia=15094625,Na=16749176,Fa=11812440,F2=1066836,Oa=16769200,gi=14918223,Vi=16766844,Ba=2630461,Go=16762211,O2=554381,B2=2616054,G2=13238271;function H2(e){const t=e.part("sign crab domed shell");t.ball(0,.02,-.08,2.28,1.06,.68,Ia,16,8,0,.04),t.ball(0,.18,.34,2.06,.78,.4,Na,14,7,0,.08),t.ball(0,-.42,.28,1.84,.46,.42,F2,12,5,0,.03),t.tube([[-.42,.61,.68],[-.48,.91,.72],[-.5,1.06,.74]],.058,gi,5,.12),t.tube([[.42,.61,.68],[.48,.91,.72],[.5,1.06,.74]],.058,gi,5,.12),t.ball(-.5,1.12,.76,.22,.22,.115,Oa,9,5,0,.12),t.ball(.5,1.12,.76,.22,.22,.115,Oa,9,5,0,.12),t.ball(-.5,1.12,.875,.095,.125,.038,Ba,8,4,0,0),t.ball(.5,1.12,.875,.095,.125,.038,Ba,8,4,0,0),t.ball(-.53,1.17,.912,.03,.04,.014,Go,6,3,0,.8),t.ball(.47,1.17,.912,.03,.04,.014,Go,6,3,0,.8),t.tube([[-.24,.1,.73],[0,.035,.77],[.24,.1,.73]],.035,Ba,5,0),t.tube([[-.72,1.32,.72],[-.5,1.37,.78],[-.28,1.32,.74]],.045,Fa,5,0),t.tube([[.28,1.32,.74],[.5,1.37,.78],[.72,1.32,.72]],.045,Fa,5,0),t.ring(0,-.3,.78,.46,.05,Go,16,5,1),t.ball(0,-.3,.8,.3,.3,.04,Go,12,6,0,1.35);const n=e.part("sign crab splayed legs"),i=[.28,-.1,-.43];for(let l=0;l<2;l++){const u=l?1:-1;for(let f=0;f<i.length;f++){const d=i[f],h=u*(1.48+f*.08),g=u*(1.88+f*.15),v=u*(2.25+f*.17),p=u*(2.6+f*.14),m=-.2+f*.18,E=.06+f*.08,S=.13+f*.07,x=.3+f*.07,R=d-.16,b=d-.08,C=d-.7;n.tube([[h,d,m],[g,R,E],[v,b,S],[p,C,x]],.112,gi,6,.18),n.ball(g,R,E,.18,.18,.18,Vi,8,5,0,.18),n.ball(v,b,S,.155,.155,.155,Vi,8,5,0,.16),n.ball(p,C,x,.135,.135,.135,gi,7,4,0,.1),n.tube([[p,C,x],[p+u*.24,C-.08,x+.05]],.078,Vi,5,.12)}}const a=(l,u)=>{const f=e.part(u);return f.tube([[-l*.68,-.02,-.02],[-l*.38,.25,.26],[0,.5,.52]],.145,gi,6,.14),f.ball(-l*.39,.25,.26,.19,.19,.19,Vi,8,5,0,.15),f.ball(0,.52,.62,.62,.58,.4,Ia,12,7,0,.06),f.ring(0,.52,1,.38,.055,Vi,12,5,.16),f.ball(-l*.44,.91,.78,.43,.22,.29,Na,10,6,l*.28,.08),f.ball(-l*.44,.16,.78,.43,.22,.29,Fa,10,6,-l*.28,.05),f.ball(-l*.73,.96,.82,.22,.17,.24,Na,8,5,l*.3,.08),f.ball(-l*.73,.11,.82,.22,.17,.24,Ia,8,5,-l*.3,.06),f},o=a(-1,"sign crab left round claw"),s=a(1,"sign crab right round claw"),r=e.part("sign crab cream belly door");r.ball(0,-.3,.76,.72,.52,.13,Oa,14,7,0,0),r.ring(0,-.3,.87,.6,.055,gi,16,5,.12),r.decal("letter",0,-.3,.91,.55,.4,0,0);const c=e.part("sign crab cyan socket");return c.ring(0,-.3,.68,.53,.09,O2,16,6,.35),c.ring(0,-.3,.7,.43,.06,B2,16,6,1.35),c.ball(0,-.3,.77,.34,.34,.11,G2,14,7,0,1.5),c.decal("dial",0,-.3,.84,.5,.5,0,1.3),function(){const u=new xt;u.name="sign-crab";const f=t.mesh(),d=n.mesh(),h=o.mesh(),g=s.mesh(),v=r.mesh(),p=c.mesh();return u.add(f,d,h,g,v,p),{group:u,update(m){const E=Number.isFinite(m?.time)?m.time:0,S=Number.isFinite(m?.index)?m.index:0,x=m?.calm?1:0,R=gr(m?.repairing),b=gr(m?.done),C=m?.ready?1:0,D=1-x,M=S*.73,_=Math.sin(E*2.1+M)*.024*D,A=Math.sin(E*1.15+M)*.014*D,y=Ul(b),L=Math.max(Ul(m?.open),b>0?1:0),U=L+y*.08,B=(.5+.5*Math.sin(E*7.2+M))*D;f.position.set(0,_+y*.08,0),f.rotation.set(0,0,A+y*.028*Math.sin(E*3.2+M)*D),f.scale.set(1,1+y*.1,1),f.userData.light=.24+y*1.16,d.position.set(0,_*.35,0),d.rotation.set(0,0,A*.55),d.userData.light=.28+y*.24;const F=.95+L*.63+y*.12,z=_*.24+L*.12+y*.12-(1-L)*.62;h.position.set(-F,z,.16),g.position.set(F,z,.16),h.rotation.set(0,0,-U*.38-y*.12),g.rotation.set(0,0,U*.38+y*.12),h.scale.set(1+y*.05,1+y*.08,1),g.scale.set(1+y*.05,1+y*.08,1),h.userData.light=.32+y*.58,g.userData.light=.32+y*.58,v.position.set(0,_*.45,0),v.rotation.set(0,0,A*.25),v.visible=L<.98,v.userData.light=.18+y*.24,p.position.set(0,_*.45,b>0?-.18:0),p.rotation.set(0,0,0),p.scale.setScalar(1+R*.035*Math.sin(E*5.3+M)*D),p.visible=!0,p.userData.light=b>0?.16+y*.08:C?.82+.18*B:R>0?.28+R*(.58+.14*B):.14+L*.2}}}}const Il=e=>e<=0?0:e>=1?1:e,ki=(e,t=0)=>Number.isFinite(e)?e:t,Ti=1385271,of=1533049,af=3777959,oa=1195349,fn=16774354,vr=16766630,z2=14179429,V2=15828080,rf=16762997,Fr=10247493,_r=16752958,k2=2614509;function W2(e){const t=e.part("sorter-body");return t.ball(0,-.1,0,2.42,1.98,.84,of,12,7),t.ball(0,1.08,.02,1.92,.76,.76,af,10,5),t.ball(0,-.42,.82,1.57,1.48,.16,fn,12,7),t.ball(0,-.98,.98,.7,.56,.14,fn,9,5),t.ball(0,-.28,.98,.82,.64,.14,fn,10,5),t.plate([[-1.98,1.2],[-1.58,2.92],[-.88,1.52]],.02,.72,.12,oa),t.plate([[1.98,1.2],[1.58,2.92],[.88,1.52]],.02,.72,.12,oa),t.plate([[-1.73,2.14],[-1.58,2.68],[-1.35,2.16]],.4,.16,.035,fn),t.plate([[1.73,2.14],[1.58,2.68],[1.35,2.16]],.4,.16,.035,fn),t.ring(0,-.48,1,.3,.045,Fr,12,5,.12),t.ball(0,-.48,1.055,.11,.11,.035,_r,8,4,0,.38),t}function Nl(e,t){const n=t<0?-1:1,i=t<0?-.16:.16;e.ball(n*2.18,.18,.02,.68,1.58,.28,oa,10,6,i),e.ball(n*2.68,-.16,.06,.64,1.34,.25,of,10,6,i),e.ball(n*3.08,-.68,.1,.56,1.08,.22,af,10,5,i),e.ball(n*3.27,-1.27,.15,.46,.82,.2,oa,9,5,i),e.ball(n*2.55,.82,.3,.4,.64,.18,vr,9,5,i),e.ball(n*3.01,.42,.32,.34,.56,.16,fn,9,5,i)}function X2(e){const t=e.part("sorter-wings");return Nl(t,-1),Nl(t,1),t}function q2(e){const t=e.part("sorter-drawer");return t.ball(0,0,.91,.78,.27,.18,z2,11,5),t.ball(0,.01,1.07,.67,.18,.07,V2,10,5),t.ball(0,-.12,1.1,.58,.045,.025,Fr,8,4,0,.12),t.ring(0,-.01,1.19,.16,.05,rf,12,5),t.ball(0,-.01,1.245,.052,.052,.025,fn,8,4),t.decal("wood",0,-.06,1.145,.6,.22,0,.06),t.plate([[-.27,.15],[-.15,.39],[.2,.35],[.3,.15]],1.2,.055,.018,fn,.16),t.decal("letter",.02,.27,1.24,.34,.18,-.08,.28),t}function Y2(e){const t=e.part("sorter-face");return t.ball(-.93,1.15,.83,.73,.7,.16,Ti,12,7),t.ball(.93,1.15,.83,.73,.7,.16,Ti,12,7),t.ball(-.93,1.15,1,.56,.58,.13,_r,12,7,0,.58),t.ball(.93,1.15,1,.56,.58,.13,_r,12,7,0,.58),t.ball(-.93,1.13,1.125,.19,.27,.045,Ti,9,5),t.ball(.93,1.13,1.125,.19,.27,.045,Ti,9,5),t.ball(-.76,1.37,1.15,.09,.12,.025,fn,8,4,0,.2),t.ball(.76,1.37,1.15,.09,.12,.025,fn,8,4,0,.2),t.plate([[-.28,.48],[0,.08],[.28,.48],[0,.69]],1.2,.15,.045,rf),t.ball(0,.37,1.29,.05,.06,.02,Fr,8,4),t.ball(-1.03,1.47,.86,.38,.2,.1,vr,8,4,-.18),t.ball(1.03,1.47,.86,.38,.2,.1,vr,8,4,.18),t.decal("stamp",0,1.72,.78,.42,.27,0,.08),t}function K2(e){const t=e.part("sorter-lids");return t.plate([[-1.62,1.1],[-1.39,1.67],[-.92,1.72],[-.28,1.45],[-.4,1.16],[-.93,1.32],[-1.4,1.24]],1.3,.06,.035,Ti),t.plate([[1.62,1.1],[1.39,1.67],[.92,1.72],[.28,1.45],[.4,1.16],[.93,1.32],[1.4,1.24]],1.3,.06,.035,Ti),t}function $2(e){const t=e.part("sorter-active-ring");return t.ring(0,0,0,.31,.08,k2,16,5,1.5),t}function Z2(e){const t=W2(e),n=X2(e),i=q2(e),a=Y2(e),o=K2(e),s=$2(e);return function(){const c=new xt,l=t.mesh(),u=n.mesh(),f=i.mesh(),d=i.mesh(),h=i.mesh(),g=a.mesh(),v=o.mesh(),p=s.mesh();f.position.y=-1.65,d.position.y=-.94,h.position.y=-.23,f.userData.sorterDrawer=0,d.userData.sorterDrawer=1,h.userData.sorterDrawer=2,f.userData.light=d.userData.light=h.userData.light=0,l.userData.sorterPart="body",u.userData.sorterPart="wings",g.userData.sorterPart="face",v.userData.sorterPart="lids",v.userData.light=0,p.userData.sorterPart="active-ring",p.userData.light=0,c.add(l,u,f,d,h,g,v,p);let m=0,E=0,S=0,x=-1;return{group:c,update:b=>{const C=ki(b?.time),D=Math.min(.12,Math.max(.001,ki(b?.dt,1/60))),M=Il(ki(b?.night)),_=!!b?.calm,A=Il(ki(b?.done)),y=A>0?3:Math.max(0,Math.min(3,Math.floor(ki(b?.drawers)))),L=!!b?.ready,U=_?0:1,B=1-Math.exp(-D*(_?28:14)),F=y>0?1:0,z=y>1?1:0,I=y>2?1:0;x<0||Math.abs(y-x)>1?(m=F,E=z,S=I):(m+=(F-m)*B,E+=(z-E)*B,S+=(I-S)*B),x=y,Math.abs(m)<1e-4?m=0:Math.abs(1-m)<1e-4&&(m=1),Math.abs(E)<1e-4?E=0:Math.abs(1-E)<1e-4&&(E=1),Math.abs(S)<1e-4?S=0:Math.abs(1-S)<1e-4&&(S=1),f.position.z=m*.88,d.position.z=E*.88,h.position.z=S*.88,f.rotation.x=-.035*m,d.rotation.x=-.035*E,h.rotation.x=-.035*S,u.rotation.z=U*Math.sin(C*2)*.012,l.position.y=U*Math.sin(C*1.35)*.018,l.rotation.z=U*Math.sin(C*.73)*.006;const k=A>0?0:U*Math.max(0,Math.sin(C*.71+.9)),Z=k*k*k*k*k*k*k*k;g.scale.y=A>0?1.08:.96-Z*.04,g.scale.x=1+A*.04,g.position.y=.035*A+U*Math.sin(C*1.8+.4)*.009,g.rotation.z=U*Math.sin(C*.83+.2)*.008,v.position.y=A>0?.68:0,g.userData.light=A>0?1.35:.92;const J=A>0?_?0:.5+.5*Math.sin(C*4.2):_?0:.5+.5*Math.sin(C*(L?5.6:3.2));if(A>0)f.userData.light=d.userData.light=h.userData.light=0,p.visible=!1,p.userData.light=0;else{const Se=y<3?y:-1;if(p.visible=Se>=0,Se>=0){const Ue=Se===0?-1.65:Se===1?-.94:-.23,Pe=Se===0?m:Se===1?E:S;p.position.y=Ue,p.position.z=1.18+Pe*.88,p.userData.light=1.95+M*.25+(L?.55*J:.18)}else p.userData.light=0;f.userData.light=d.userData.light=h.userData.light=0}}}}}const sf=3679806,j2=16758600,Fl=16774602;function Q2(){const e=new ra,t=new vt({transparent:!0,depthWrite:!1,blending:ei,vertexShader:`
      varying vec2 v;
      void main() {
        v = 2.0 * uv - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 v;
      void main() {
        float radial = max(0., 1. - dot(v, v));
        gl_FragColor = vec4(1., .53, .12, .43 * radial * radial * radial);
        #include <colorspace_fragment>
      }`});return{make(){return new pt(e,t)},dispose(){e.dispose(),t.dispose()}}}function lf(e,t,n){return()=>{const i=new xt,a=e.mesh(),o=t.make();return o.position.set(0,n?0:.14,-.18),o.scale.set(n?3.85:2.95,n?2.95:3.05,1),a.add(o),i.add(a),{group:i,update({time:s,index:r,held:c,calm:l}){const u=s*3.4+2.4*r,f=l?0:(1-c)*Math.sin(u);a.position.y=.095*f,a.rotation.set(.08*f,.22*f,(n?.17:.24)*(r&1?-1:1)+.13*f+(l?0:.45*c)),a.userData.light=1+.1*f+.7*c}}}}function J2(e,t){const n=e.part("Sunrise air mail");n.box(0,0,0,1.88,1.22,.14,.057,sf),n.box(0,0,.048,1.795,1.145,.104,.04,16766088,0,.2);for(let o=0;o<8;o++){const s=(o-3.5)*.211;n.plate([[s-.079,-.539],[s+.039,-.539],[s+.091,-.45],[s-.027,-.45]],.104,.009,0,o&1?14107192:2514054)}n.plate([[-.87,-.447],[0,.23],[.87,-.447]],.112,.02,0,11035974),n.plate([[-.84,-.452],[0,.159],[.84,-.452]],.128,.014,0,Fl,.24),n.plate([[-.878,.523],[.878,.523],[.09,-.213],[-.09,-.213]],.145,.019,0,7816522),n.plate([[-.865,.548],[.865,.548],[.078,-.149],[-.078,-.149]],.169,.032,.012,Fl,.26);for(const o of[-1,1])n.tube([[.86*o,-.444,.158],[.175*o,.047,.158]],.015,8471348,4);n.decal("stamp",.54,.347,.221,.278,.29,-.1);for(let o=0;o<3;o++){const s=.285+o*.047;n.tube([[.261,s,.243],[.381,s+.031,.243],[.512,s+.025,.243]],.009,6900035,3)}n.ball(0,-.107,.196,.257,.237,.075,8723510,12,5),n.ball(0,-.087,.234,.216,.2,.069,14886450,12,5,0,.12),n.decal("star",0,-.085,.308,.278,.278,0,.85);const i=lf(n,t,!0);let a=!1;return()=>{const o=i();if(!a){const{geometry:s}=o.group.children[0],r=s.attributes.position;for(let c=0;c<r.count;c++){const l=r.getX(c),u=r.getY(c);r.setZ(c,r.getZ(c)+.052*l*u)}s.computeBoundingSphere(),a=!0}return o}}function ev(e,t){const n=e.part("Nightjar lamp");n.ring(0,.137,0,.682,.047,11955245,16,4,.15),n.ball(0,.14,0,.564,.584,.532,16749589,14,6,0,.46),n.ball(0,-.365,0,.303,.243,.29,15825435,7,3,0,.33),n.ball(0,-.646,0,.274,.307,.24,sf,6,3);for(let i=0;i<3;i++)n.ball(0,-.468-.123*i,0,.361-i*.03,.077,.386-i*.02,i===0?j2:14585660,8,3,.057,.16);return n.tube([[-.1,-.408,.32],[-.193,.186,.519],[-.093,.094,.552],[0,.232,.551],[.09,.097,.552],[.192,.186,.519],[.1,-.408,.32]],.038,16775353,4,1.04),n.decal("star",-.318,.426,.45,.243,.31,-.35,1.25),lf(n,t,!1)}function tv(){const e=A2(),t=Q2(),n={},i=new WeakSet;function a(s,r){if(i.has(s))return;i.add(s);const{color:c,normal:l}=s.attributes;for(let u=0;u<c.count;u++){const f=c.getX(u),d=c.getY(u),h=c.getZ(u),g=Math.max(0,l.getY(u)),v=Math.min(1,Math.max(0,(Math.max(f,d,h)-.05)*10)),p=1+(r-1)*v*(1-.8*g);c.setXYZ(u,f*p,d*p,h*p)}}function o(s,r=1){const c=s(e,t);return()=>{const l=c(),u=[];l.group.traverse(d=>{d.isMesh&&(r>1&&a(d.geometry,r),d.userData.night=0,u.push(d))});const f=l.update;return l.update=d=>{for(let h=0;h<u.length;h++)u[h].userData.night=d.night;d.done>0&&d.open<1?(Object.assign(n,d),n.open=1,f(n)):f(d)},l}}return{moth:o(P2),parcel:o(N2,3.55),crab:o(H2,2.1),sorter:o(Z2,2.4),letter:o(J2),bulb:o(ev),dispose(){e.dispose(),t.dispose()}}}const Ol={moth:6,parcel:6,crab:2,sorter:1,letter:12,bulb:8},Bl=16,xr=e=>Math.max(0,Math.min(1,Number.isFinite(e)?e:0)),Wi=e=>{const t=xr(e);return t*t*(3-2*t)},Xi=(e,t,n)=>e+(t-e)*n,nv={moth:"folded",parcel:"sealed",crab:"guarded"},iv={moth:0,parcel:0,crab:1.8,sorter:1.8};function ov(e,{reducedMotion:t,quality:n}={}){const i=new xt;i.name="delivery-visuals",i.visible=!1,e.add(i);const a=tv(),o=new Map,s=new Map,r=new Set,c=_=>{const A=a[_]();return A.kind=_,A.group.visible=!1,i.add(A.group),A};for(const[_,A]of Object.entries(Ol))o.set(_,Array.from({length:A},()=>c(_)));const l=(_,A)=>{r.add(_);let y=s.get(_);return y||(y=o.get(A).pop()??c(A),y.group.visible=!0,s.set(_,y)),y};let u=!!t,f=null;const d=_=>{u=_.matches};t===void 0&&typeof matchMedia=="function"&&(f=matchMedia("(prefers-reduced-motion: reduce)"),u=f.matches,f.addEventListener?.("change",d));const h=new Bt,g=new he,v=new he,p=new he,m=(_,A)=>Number.isFinite(_?.routeDistance)?A*_t-_.routeDistance:_?.z??0;function E(_,A,y,L,U){const B=un(A,y,L,U),F=Lt(U*_t-L);_.position.set(B.x,B.y,B.z),_.quaternion.setFromRotationMatrix(h.makeBasis(g.copy(F.right),v.copy(F.up),p.copy(F.forward).negate()))}const S=_=>_.kind==="sorter"?1:_.stage===nv[_.kind]?0:_.stage!=="opening"?1:Number.isFinite(_.tell)?Wi(_.tell):Number.isFinite(_.triggerAt)?0:1,x={time:0,dt:0,night:0,calm:!1,open:0,done:0,ready:!1,repairing:0,drawers:0,index:0,held:0};let R={active:!1,targets:0,releases:0,restored:!1};function b({delivery:_,players:A=[],time:y=0,dt:L=1/60,night:U=0,stop:B=null}={}){r.clear(),i.visible=!!_,Object.assign(x,{time:y,dt:L,night:U,calm:u});for(const k of _?.targets??[]){const Z=l(k.id,k.kind),J=Number.isFinite(k.completedAt)?y-k.completedAt:-1;E(Z.group,k.x,k.y??0,m(k,y),y),x.open=S(k),x.done=J<0?0:xr(J/.7),x.ready=!!k.vulnerable&&J<0,x.repairing=k.stage==="repairing"?xr(k.tell):k.stage==="repaired"?1:0,x.drawers=k.drawers??0,x.index=k.chainIndex??0,Z.group.scale.setScalar(J<0?1:Math.max(.04,1-Wi((J-iv[k.kind])/.7))),Z.update(x)}const F=_?.releases??[];for(let k=Math.max(0,F.length-Bl);k<F.length;k++){const Z=F[k],J=l(Z.id,Z.kind==="letter"?"letter":"bulb"),Se=A[Z.collectedBy],Ue=Z.collectedAt!=null&&Se?Wi((y-Z.collectedAt)/.7):0;E(J.group,Xi(Z.x,Se?.x??0,Ue),Xi(Z.y??0,(Se?.y??0)+.45,Ue),Xi(m(Z,y),(Se?.z??0)+2.1,Ue),y),J.group.scale.setScalar(Xi(1,.2,Ue)),x.held=Ue,x.index=k,J.update(x)}for(const[k,Z]of s)r.has(k)||(s.delete(k),Z.group.visible=!1,o.get(Z.kind).push(Z));const z=_?.destination,I=!!(_?.restored||z?.deliveredAt!=null);if(B){let k=null;for(const J of A)J?.active&&J.hp>0&&(!k||J.z<k.z)&&(k=J);let Z=z?m(z,y):0;if(B.group.visible=!!z&&!(_.endless&&k&&Z>k.z+30),B.group.visible){const J=Number.isFinite(z.deliveredAt)?y-z.deliveredAt:I?9:-1;I&&!_.endless&&k&&(Z=Xi(Z,Math.min(Z,k.z-34),Wi(J/1.1))),E(B.group,0,0,Z,y),B.update({time:y,dt:L,night:U,calm:u,lit:J<0?0:Wi(J/.6),district:_.district??0})}}R={active:!!_,targets:_?.targets?.length??0,releases:F.length,restored:I}}function C(){let _=0,A=0,y=0;return i.traverse(L=>{(L.isMesh||L.isLineSegments)&&A++}),i.traverseVisible(L=>{L.isMesh&&(_++,y+=(L.geometry.index?.count??L.geometry.attributes.position.count)/3)}),{...R,drawables:_,allocatedDrawables:A,triangles:Math.round(y),releaseLimit:Bl,reducedMotion:u}}function D(){f?.removeEventListener?.("change",d),i.removeFromParent(),a.dispose(),s.clear(),o.clear()}return{root:i,update:b,metrics:C,dispose:D,samples:()=>Object.keys(Ol).map(_=>o.get(_)[0]?.group).filter(Boolean)}}const Ho=.1,Ga=.2,vi=Object.freeze({x:-4,y:0,z:8,boost:0});class rv{constructor(t,{onHud:n,onPause:i,onError:a,onGraphics:o=()=>{},onStats:s,lightingPreset:r="auto",settings:c={},paints:l={}}){this.settings=xi(c),this.paints=l,this.hangarShips=new Map,this.world=Rg(t,{world:this.settings.world}),this.onHud=n,this.onPause=i,this.onStats=s,this.lightingPreset=Ts(r),this.setLightingPreset(this.lightingPreset),this.objects=new Map,this.keys=new Set,this.touch={x:0,z:0},this.actions={boost:!1,lift:!1},this.abilityUntil=0,this.state=null,this.hangar={time:0,entry:0,direction:1,ability:0,stage:{x:.5,y:.5,w:.8,h:.8}},this.orientationBasis=new Bt,this.frameRight=new he,this.frameUp=new he,this.frameBack=new he,this.bulletDirection=new he,this.bulletForward=new he(0,0,1),this.bulletRotation=new Wu,this.mode="attract",this.localId=0,this.paused=!1,this.destroyed=!1,this.accumulator=0,this.snapshotClock=0,this.hudClock=0,this.attractTime=0,this.statsClock=0,this.statsFrames=0,this.networkStats=null,this.remoteSnapshots=[],this.remotePresentationTime=0,this.latestSnapshotArrival=0,this.latestSnapshotTime=0,this.presentationOffset={x:0,y:0,z:0},this.free=new Map,this.projectiles=$g(this.world.scene),this.ships=[],this.applyFleet(this.settings),this.deliveryVisuals=ov(this.world.scene,{quality:this.world.quality}),this.keydown=u=>{if(!(this.mode==="attract"||/INPUT|TEXTAREA|SELECT/.test(u.target?.tagName))){if(u.code==="Escape"&&!u.repeat){u.preventDefault(),this.onPause();return}this.paused||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(u.key)&&u.preventDefault(),u.code==="KeyE"&&!u.repeat&&this.triggerAbility(),this.keys.add(u.code))}},this.keyup=u=>this.keys.delete(u.code),this.blur=()=>{this.keys.clear(),this.touch={x:0,z:0},this.actions={boost:!1,lift:!1},this.mode!=="attract"&&!this.paused&&!this.state?.over&&this.onPause(!0)},this.visibility=()=>{document.hidden&&this.blur()},this.contextLost=u=>{u.preventDefault(),this.setPaused(!0),this.lost=!0,o(!1)},this.contextBack=()=>{this.world.resetCamera(),this.ready=this.warm().then(()=>{this.lost=!1,!this.destroyed&&(this.paused&&(this.draw(0),this.world.render(this.renderTime(),this.renderPlayer()??vi,0,this.state?.settings?.difficulty==="brutal")),o(!0))})},window.addEventListener("keydown",this.keydown),window.addEventListener("keyup",this.keyup),window.addEventListener("blur",this.blur),document.addEventListener("visibilitychange",this.visibility),this.world.renderer.domElement.addEventListener("webglcontextlost",this.contextLost),this.world.renderer.domElement.addEventListener("webglcontextrestored",this.contextBack),this.pacer=V1(),this.frame=this.frame.bind(this),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame),this.ready=this.warm()}setLightingPreset(t){return this.lightingPreset=Ts(t),(this.world?.setSkyPreset??this.world?.setLightingPreset)?.call(this.world,this.lightingPreset),this.lightingPreset}start({host:t=!0,solo:n=!1,network:i=null,settings:a={}}){a=xi(a),cancelAnimationFrame(this.raf),clearInterval(this.inputTimer),this.network=i,this.localId=t?0:1,this.mode=t?"host":"client",this.sim=t?new M2({solo:n,settings:a}):null,this.sim&&this.sim.state.players.forEach(o=>{o.boost=tf}),this.settings=a,this.setWorld(a.world),this.applyFleet(a,n),this.releaseAll(),this.abilityUntil=0,this.setLightingPreset(this.lightingPreset),this.world.resetCamera(),this.state=this.sim?.state??null,this.accumulator=0,this.keys.clear(),this.paused=!1,this.lastHudTime=null,this.previousPlayers=null,this.snapshotClock=0,this.hudClock=0,this.remoteInputTime=performance.now(),this.predictedPlayer=null,this.predictionSteps=[],this.remoteSnapshots=[],this.remotePresentationTime=0,this.latestSnapshotArrival=0,this.latestSnapshotTime=0,this.presentationOffset={x:0,y:0,z:0},this.statsClock=0,this.statsFrames=0,this.inputTimer=setInterval(()=>{this.mode==="client"&&this.network?.send({type:"input",input:this.paused?{x:0,z:0}:this.input()})},1e3/30),this.launch()}launch(){const t=this.ready;this.holding=!0,t.then(()=>{this.destroyed||this.ready!==t||!this.holding||(this.holding=!1,!this.paused&&(cancelAnimationFrame(this.raf),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)))})}input(){const t=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.actions.boost;return{x:Number(this.keys.has("KeyD")||this.keys.has("ArrowRight"))-Number(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))+this.touch.x,z:Number(this.keys.has("KeyS")||this.keys.has("ArrowDown"))-Number(this.keys.has("KeyW")||this.keys.has("ArrowUp"))+this.touch.z,boost:t,turbo:t,cruise:!0,lift:this.keys.has("Space")||this.actions.lift,ability:performance.now()<this.abilityUntil}}shipFor(t,n,i){const a=`${n}:${i}`,o=t===0?this.hangarShips.get(n):null;if(o?.key===a)return o;const s=Kg(n,{color:_a[i],owner:t,quality:this.world.quality});return s.key=a,s.type=n,s.group.visible=!1,this.world.scene.add(s.group),t===0&&(o?.dispose(),this.hangarShips.set(n,s)),s}applyFleet(t,n=!1){const{ships:i,colors:a}=xi(t);i.forEach((o,s)=>{const r=this.ships[s];if(r?.key===`${o}:${a[s]}`)return;const c=this.shipFor(s,o,a[s]);s&&r?r.dispose():r&&(r.group.visible=!1),c.group.visible=s===0||!n,this.ships[s]=c})}setWorld(t){t!==this.world.worldId&&(this.releaseAll(),this.world.setWorld(t),this.ready=this.warm())}warm(){for(const i of Xu)this.hangarShips.has(i)||this.shipFor(0,i,Object.hasOwn(_a,this.paints[i])?this.paints[i]:qu[i].accent);const t=[...this.hangarShips.values()].map(i=>i.group),n=[this.pooled("r","orb",()=>Qs(1)),this.pooled("p","rate",()=>Aa("rate")),this.pooled("p","spread",()=>Aa("spread")),this.pooled("e","burst",()=>js(bi.cyan))];return this.world.warm([...n,...t,this.deliveryVisuals.root,...this.deliveryVisuals.samples()]).then(()=>n.forEach((i,a)=>this.recycle(["r:orb","p:rate","p:spread","e:burst"][a],i))).catch(()=>{})}preview(t,n=1){if(this.mode!=="attract")return;const i=xi(t),a=i.ships[0]!==this.settings.ships[0];this.settings=i,this.setWorld(i.world),this.applyFleet(i),a&&(this.hangar.entry=1,this.hangar.direction=n,this.hangar.ability=0)}swapShip(t){if(!this.sim?.solo)return;const n=xi({...this.state.settings,ships:t.ships,colors:t.colors}),i=this.state.players[0];this.settings=this.state.settings=this.sim.settings=n,i.ship=n.ships[0],i.ability=0,this.abilityUntil=0,this.applyFleet(n,!0),this.ready=this.warm()}previewAbility(){this.mode==="attract"&&(this.hangar.ability=1.6)}triggerAbility(){this.abilityUntil=performance.now()+140}pooled(t,n,i){return this.free.get(`${t}:${n}`)?.pop()??i()}recycle(t,n){n.visible=!1,this.free.has(t)||this.free.set(t,[]),this.free.get(t).push(n)}releaseAll(){for(const[,t]of this.objects)t.obstacle?this.world.releaseObstacle(t.obstacle,t.view):this.recycle(t.pool,t.view);this.objects.clear()}attract(t=this.settings){cancelAnimationFrame(this.raf),clearInterval(this.inputTimer),this.mode="attract",this.holding=!1,this.network=null,this.sim=null,this.state=null,this.paused=!1,this.localId=0,this.previousPlayers=null,this.predictedPlayer=null,this.keys.clear(),this.releaseAll(),this.projectiles.begin(),this.projectiles.end(),this.deliveryVisuals.update({delivery:null,players:[],stop:this.world.stop}),this.attractTime=0,this.hangar.entry=1,this.preview(t),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)}receiveInput(t){this.sim?.setInput(1,t),this.remoteInputTime=performance.now()}resendResult(){if(this.mode==="host"&&this.state?.over){const{obstacles:t,...n}=this.sim.snapshot();this.network?.send({type:"snapshot",state:n})}}receiveSnapshot(t){if(this.mode!=="client"||!Array.isArray(t.players)||!t.players[this.localId]||!Array.isArray(t.rocks)||!Array.isArray(t.bullets)||!Array.isArray(t.pickups)||!Array.isArray(t.effects)||((this.state?.settings?.colors?.join()!==t.settings?.colors?.join()||this.state?.settings?.ships?.join()!==t.settings?.ships?.join())&&this.applyFleet(t.settings),this.state&&t.time<this.state.time))return;const n=this.predictedPlayer,i=this.clientTime??t.time,a=this.state&&t.players[this.localId].hp!==this.state.players[this.localId].hp;t.obstacles=Un(t.time,t.players.filter(o=>o.active&&o.hp>0),t.settings?.world),this.remoteSnapshots.push({time:t.time,players:t.players.map(o=>({...o}))}),this.remoteSnapshots=this.remoteSnapshots.filter(o=>o.time>=t.time-.6).slice(-16),this.latestSnapshotTime=t.time,this.latestSnapshotArrival=performance.now()/1e3,(!this.remotePresentationTime||t.time-this.remotePresentationTime>1)&&(this.remotePresentationTime=Math.max(0,t.time-Ho),this.remoteFrameTime=this.latestSnapshotArrival),this.state=t,(t.over||!this.lastHudTime||t.time-this.lastHudTime>=.1)&&(this.onHud(t),this.lastHudTime=t.time),this.predictedPlayer={...t.players[this.localId]},this.predictionSteps=a?[]:(this.predictionSteps??[]).filter(o=>o.time>t.time);for(const o of this.predictionSteps)this.predictedPlayer.hp>0&&dr(this.predictedPlayer,o.input,Math.min(o.dt,o.time-t.time),o.time);this.clientTime=Math.max(t.time,this.predictionSteps.at(-1)?.time??t.time),a?this.presentationOffset={x:0,y:0,z:0}:n&&(this.presentationOffset.x=Math.max(-2,Math.min(2,this.presentationOffset.x+n.x-this.predictedPlayer.x)),this.presentationOffset.y=Math.max(-2,Math.min(2,this.presentationOffset.y+n.y-this.predictedPlayer.y)),this.presentationOffset.z=Math.max(-8,Math.min(8,this.presentationOffset.z+n.z-this.predictedPlayer.z+(this.clientTime-i)*_t))),t.over&&(this.draw(1/60),this.world.render(t.time,t.players[this.localId]),this.setPaused(!0))}setPaused(t){this.destroyed||this.paused===t||(this.predictionSteps=[],this.mode==="client"&&this.state&&(this.clientTime=this.state.time,this.predictedPlayer={...this.state.players[this.localId]}),this.mode==="client"&&(this.remoteFrameTime=performance.now()/1e3,this.latestSnapshotArrival=this.remoteFrameTime,this.remotePresentationTime=this.state?.time??0,this.presentationOffset={x:0,y:0,z:0}),this.paused=t,this.keys.clear(),this.touch={x:0,z:0},this.actions={boost:!1,lift:!1},this.accumulator=0,this.sim?.setInput(0,{x:0,z:0}),this.sim?.setInput(1,{x:0,z:0}),t?cancelAnimationFrame(this.raf):this.holding||(this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)))}frame(t){if(this.paused||this.destroyed)return;if(this.pacer&&!this.pacer.due(t)){this.raf=requestAnimationFrame(this.frame);return}const n=t-this.last,i=Math.min(n/1e3,.1);if(this.last=t,this.world.governor.sample(n,this.pacer?.target),this.mode==="host"){this.accumulator+=i,this.sim.setInput(0,this.input());const a=Math.min(1e3,Math.max(300,(this.network?.rtt??100)*2));for(t-(this.remoteInputTime??0)>a&&this.sim.setInput(1,{x:0,z:0,cruise:!0});this.accumulator>=ln;)this.previousPlayers=this.sim.state.players.map(o=>({...o})),this.sim.tick(),this.accumulator-=ln;if(this.state=this.sim.state,this.snapshotClock+=i,this.hudClock+=i,this.network&&(this.snapshotClock>=.05||this.state.over)){const{obstacles:o,...s}=this.sim.snapshot();this.network.send({type:"snapshot",state:s}),this.snapshotClock=0}(this.hudClock>=.1||this.state.over)&&(this.onHud(this.sim.hudSnapshot()),this.hudClock=0)}if(this.mode==="client"&&this.state&&this.predictedPlayer){for(this.accumulator+=i;this.accumulator>=ln&&this.clientTime+ln<=this.state.time+.2;){const a=ln;this.accumulator-=ln,this.clientTime+=a;const o=this.input();this.predictedPlayer.hp>0&&dr(this.predictedPlayer,o,a,this.clientTime),this.predictionSteps.push({time:this.clientTime,dt:a,input:o})}this.accumulator=Math.min(this.accumulator,ln)}if(this.mode==="attract"){const a=this.hangar;a.time+=i,a.entry*=Math.exp(-i*6),a.ability=Math.max(0,(a.ability??0)-i)}if(this.statsClock+=i,this.statsFrames++,this.statsClock>=.5){const a=this.network?.telemetry?.()??this.networkStats;this.onStats?.({fps:Math.round(this.statsFrames/this.statsClock),packetLoss:a?.packetLoss??null,rtt:a?.rtt??null}),this.statsClock=0,this.statsFrames=0}if(this.mode==="client"){const a=Math.exp(-i*18);this.presentationOffset.x*=a,this.presentationOffset.y*=a,this.presentationOffset.z*=a,this.advanceRemotePresentation(t)}if(this.draw(i),this.world.render(this.renderTime(),this.renderPlayer()??vi,i,this.state?.settings?.difficulty==="brutal",this.mode==="attract"?this.hangar:null),this.state?.over){this.setPaused(!0);return}this.raf=requestAnimationFrame(this.frame)}renderTime(){return this.mode==="client"&&this.state?this.clientTime??this.state.time:this.mode==="host"&&this.state?Math.max(0,this.state.time-ln+this.accumulator):this.attractTime}advanceRemotePresentation(t){if(this.mode!=="client"||!this.latestSnapshotTime||!this.latestSnapshotArrival)return;const n=Math.max(0,t/1e3-this.latestSnapshotArrival),i=this.latestSnapshotTime-Ho+Math.min(n,Ho+Ga),a=this.latestSnapshotTime+Ga,o=Math.min(.1,Math.max(0,t/1e3-(this.remoteFrameTime??t/1e3)));this.remoteFrameTime=t/1e3;const s=Math.max(.8,Math.min(1.2,1+(i-this.remotePresentationTime)*2));this.remotePresentationTime=Math.max(this.remotePresentationTime,Math.min(a,this.remotePresentationTime+o*s))}remotePlayer(t){if(this.mode!=="client"||t===this.localId||this.remoteSnapshots.length===0)return this.state?.players[t];const n=Math.min(this.state.time,this.renderTime()-Ho),i=this.remoteSnapshots,a=Math.max(i[0].time,Math.min(i.at(-1).time+Ga,this.remotePresentationTime>0?this.remotePresentationTime:n));let o=i[0],s=i.at(-1);for(let g=0;g<i.length;g++)if(i[g].time<=a&&(o=i[g]),i[g].time>=a){s=i[g];break}const r=o.players[t],c=s.players[t];if(!r||!c)return this.state?.players[t];const l=s.time-o.time,u=l>0?Math.max(0,Math.min(1,(a-o.time)/l)):1,f=(g,v=0)=>(r[g]??v)+((c[g]??v)-(r[g]??v))*u,d={...c,x:f("x"),z:f("z"),y:f("y"),vx:f("vx"),vy:f("vy"),boost:f("boost")},h=Math.max(0,a-s.time);return d.x+=d.vx*h,d.y+=d.vy*h,d.z-=d.boost*h,d.z+=(this.renderTime()-a)*_t,d}hostPlayer(t){const n=this.state?.players[t],i=this.previousPlayers?.[t];if(!i||!n)return n;const a=Math.min(1,this.accumulator/ln),o={...n};for(const s of["x","y","z","vx","vy","boost"])o[s]=i[s]+(n[s]-i[s])*a;return o}renderPlayer(){return this.mode==="host"?this.hostPlayer(this.localId):this.mode!=="client"||!this.predictedPlayer?this.state?.players[this.localId]:{...this.predictedPlayer,x:this.predictedPlayer.x+this.presentationOffset.x,y:this.predictedPlayer.y+this.presentationOffset.y,z:this.predictedPlayer.z+this.presentationOffset.z}}draw(t){const n=this.renderTime(),i=n-(this.state?.time??n),a=(g,v)=>{const p=Lt(n*_t-v);this.frameRight.set(p.right.x,p.right.y,p.right.z),this.frameUp.set(p.up.x,p.up.y,p.up.z),this.frameBack.set(-p.forward.x,-p.forward.y,-p.forward.z),g.quaternion.setFromRotationMatrix(this.orientationBasis.makeBasis(this.frameRight,this.frameUp,this.frameBack))},o=[],s=this.mode==="attract",r=this.world.lighting?.night??0;this.ships.forEach((g,v)=>{const p=g.group;if(s){if(p.visible=v===0,v)return;const M=this.hangar,_=M.entry*M.direction*9,A=un(vi.x+_,vi.y+Math.sin(M.time*1.4)*.12,vi.z,n);p.position.set(A.x,A.y,A.z),a(p,vi.z),p.rotateZ(-M.entry*M.direction*.9+Math.sin(M.time*.9)*.07),p.scale.setScalar(1);const y=ja({ship:g.type}),L=M.ability>0?Math.min(y.duration,M.ability):0;g.update({time:M.time,dt:t,x:0,vx:0,vy:0,boost:25,surge:L?.8:.1,ability:L,abilityDir:1,abilityTime:L?y.duration-L:0,duration:y.duration,charge:1,invulnerable:!1,night:r});return}const m=this.mode==="client"&&v!==this.localId,E=m?this.remotePlayer(v):this.mode==="host"?this.hostPlayer(v):this.state?.players[v],S=m||this.mode==="host"?0:i,x=this.mode==="client"&&v===this.localId?this.renderPlayer():E?{...E,z:E.z-(E.boost??0)*S,x:E.x+(E.vx??0)*S}:null;if(p.visible=!!x&&x.active&&x.hp>0,o[v]=x,!p.visible)return;const R=x.z,b=un(x.x,(x.y??0)+Math.sin(n*2.6+v)*.07,R,n);p.position.set(b.x,b.y,b.z),a(p,R);const C=Math.max(-1.15,Math.min(1.15,-(x.vx??0)/13));p.rotateZ(C*.8),p.rotateY(C*.13),p.rotateX((x.vy??0)*.028);const D=ja(x);g.update({time:n,dt:t,x:x.x,vx:x.vx??0,vy:x.vy??0,boost:x.boost??0,surge:Math.max(0,((x.boost??0)-25)/(D.boost-25)),ability:x.ability??0,abilityDir:x.abilityDir??0,abilityTime:x.ability>0?D.duration-x.ability:0,duration:D.duration,charge:x.charge??1,invulnerable:x.invulnerable>0,night:r})}),this.deliveryVisuals.update({delivery:this.state?.delivery??null,players:o,time:n,dt:t,night:r,stop:this.world.stop});const c=this.alive??=new Set;c.clear();const l=(g,v,p,m)=>{const E=un(v,p,m,n);g.position.set(E.x,E.y,E.z),a(g,m)},u=(g,v,p,m,E,S)=>{for(const x of g){const R=v+x.id;c.add(R);let b=this.objects.get(R);if(!b){const C=p(x),D=this.pooled(v,C,()=>m(x));D.visible=!0,D.parent||this.world.scene.add(D),b={view:D,pool:`${v}:${C}`,hp:x.hp,hitUntil:0},this.objects.set(R,b)}l(b.view,x.x,x.y??0,x.z+E(x)*i),S(b.view,x,b)}};for(const g of this.state?.obstacles??Un(n,void 0,this.settings.world)){const v="t"+g.id;c.add(v);let p=this.objects.get(v);p||(p={view:this.world.acquireObstacle(g.type),obstacle:g.type},this.objects.set(v,p)),l(p.view,g.x,g.kind==="gate"?g.y:0,g.z+_t*i)}const f=this.world.camera.position,d=g=>Math.min(1,Math.max(.001,(g.position.distanceTo(f)-3.5)/6));u(this.state?.rocks??[],"r",()=>"orb",g=>Qs(g.seed),g=>g.speed,(g,v,p)=>{v.hp<p.hp&&(p.hitUntil=n+.16),p.hp=v.hp;const m=Math.max(0,(p.hitUntil-n)/.16);g.children[0].material.uniforms.hot.value=m,g.scale.setScalar(v.r*(1+m*.12)*d(g)),g.rotateX(n*v.spin),g.rotateY(n*.3)}),u(this.state?.pickups??[],"p",g=>g.type,g=>Aa(g.type),()=>1.8,g=>{g.rotateY(Math.sin(n*2.2)*.6),g.rotateZ(Math.sin(n*1.7)*.12),g.position.y+=Math.sin(n*4)*.1}),u(this.state?.effects??[],"e",()=>"burst",g=>js(bi[g.color]),()=>0,(g,v)=>{g.material.color.set(bi[v.color]??16763243).multiplyScalar(3),g.scale.setScalar((.45-v.life)*7+.4),g.material.opacity=v.life/.45,g.rotateY(n*2)}),this.projectiles.begin();const h=this.shot??=new _c;for(const g of this.state?.bullets??[])l(h,g.x+g.vx*i,(g.y??0)+(g.vy??0)*i,g.z+g.vz*i),g.wave||h.quaternion.multiply(this.bulletRotation.setFromUnitVectors(this.bulletForward,this.bulletDirection.set(g.vx,g.vy??0,g.vz).normalize())),this.projectiles.put(h.position,h.quaternion,_a[this.state.settings?.colors?.[g.owner]]??bi.cyan,g.wave);this.projectiles.end();for(const[g,v]of this.objects)c.has(g)||(v.obstacle?this.world.releaseObstacle(v.obstacle,v.view):this.recycle(v.pool,v.view),this.objects.delete(g))}destroy(){this.destroyed=!0,cancelAnimationFrame(this.raf),clearInterval(this.inputTimer),window.removeEventListener("keydown",this.keydown),window.removeEventListener("keyup",this.keyup),window.removeEventListener("blur",this.blur),document.removeEventListener("visibilitychange",this.visibility),this.world.renderer.domElement.removeEventListener("webglcontextlost",this.contextLost),this.world.renderer.domElement.removeEventListener("webglcontextrestored",this.contextBack),this.deliveryVisuals.dispose(),this.releaseAll();for(const t of this.free.values())for(const n of t)er(n);new Set([...this.ships,...this.hangarShips.values()]).forEach(t=>t.dispose()),this.projectiles.dispose(),this.world.dispose()}}export{rv as Engine};
