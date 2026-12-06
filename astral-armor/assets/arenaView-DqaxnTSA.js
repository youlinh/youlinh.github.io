import{U as Ct,c as mr,N as Pt,S as ei,C as tt,R as _r,e as et,w as $e,V as ht,l as Si,a as Ia,M as sn,F as Na,W as Ei,b as Lt,d as rt,L as an,H as Xt,D as xt,B as St,f as vn,g as He,h as Nn,p as gr,i as Mn,j as xi,k as vr,m as Et,O as ya,n as Je,E as Sr,o as mt,P as _n,A as Er,q as Hn,r as It,s as rn,t as ln,u as Sn,v as Jt,x as Un,y as xr,z as Mr,G as En,I as vt,J as ti,K as nn,Q as Mi,T as Tr,X as Ar,Y as dn,Z as Rr,_ as br,$ as Cr,a0 as Pr,a1 as Lr,a2 as Dr,a3 as wr,a4 as Ur,a5 as Ir,a6 as Nr,a7 as yr,a8 as Fr,a9 as Or,aa as Br,ab as Gr,ac as Hr,ad as Fa,ae as Vn,af as bn,ag as Vr,ah as Qt,ai as kr,aj as Wr,ak as si,al as zr,am as li,an as Xr,ao as Yr,ap as qr,aq as Kr,ar as ke,as as $r,at as Zr,au as yt,av as gn,aw as Ln,ax as Qr,ay as Nt,az as hn,aA as kt,aB as Jr,aC as Oa,aD as Ba,aE as Ga,aF as In,aG as Ha,aH as Va,aI as ka,aJ as ci,aK as jr,aL as eo,aM as to,aN as no,aO as Wa,aP as io,aQ as ao,aR as ro,aS as kn,aT as Wn,aU as zn,aV as Xn,aW as Ti,aX as Ai,aY as Ri,aZ as bi,a_ as Ci,a$ as Pi,b0 as Li,b1 as Di,b2 as wi,b3 as Ui,b4 as Ii,b5 as Ni,b6 as yi,b7 as Fi,b8 as Oi,b9 as Bi,ba as Gi,bb as Hi,bc as Vi,bd as ki,be as Wi,bf as zi,bg as Xi,bh as Yi,bi as qi,bj as Ki,bk as $i,bl as Zi,bm as Qi,bn as Ji,bo as ji,bp as ea,bq as oo,br as so,bs as lo,bt as co,bu as fo,bv as uo,bw as po,bx as ho,by as ta,bz as mo,bA as Dn,bB as _o,bC as na,bD as ia,bE as ni,bF as za,bG as go,bH as yn,bI as vo,bJ as So,bK as Xa,bL as Tn,bM as ii,bN as Ya,bO as qa,bP as Eo,bQ as Ka,bR as $a,bS as Za,bT as Qa,bU as Ja,bV as ja,bW as er,bX as aa,bY as tr,bZ as Yn,b_ as qn,b$ as xo,c0 as Mo,c1 as ra,c2 as pt,c3 as To,c4 as xn,c5 as cn,c6 as Wt,c7 as Ao,c8 as Ro,c9 as bo,ca as Co,cb as Po,cc as Lo,cd as Do,ce as wo,cf as Uo,cg as Io,ch as No,ci as yo,cj as Fo,ck as Oo,cl as Bo,cm as Go,cn as Ho,co as Vo,cp as ko,cq as Wo,cr as zo,cs as Xo,ct as Yo,cu as oa,cv as Tt,cw as qo,cx as Ko,cy as $o,cz as Zo,cA as Qo,cB as sa,cC as Jo,cD as jo,cE as es}from"./three-core-Dca9aVqF.js";import{a as ts,b as ns}from"./index-DrEH5iXy.js";function nr(){let e=null,n=!1,t=null,i=null;function o(r,d){t(r,d),i=e.requestAnimationFrame(o)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function is(e){const n=new WeakMap;function t(m,P){const v=m.array,F=m.usage,L=v.byteLength,p=e.createBuffer();e.bindBuffer(P,p),e.bufferData(P,v,F),m.onUploadCallback();let S;if(v instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)S=e.HALF_FLOAT;else if(v instanceof Uint16Array)m.isFloat16BufferAttribute?S=e.HALF_FLOAT:S=e.UNSIGNED_SHORT;else if(v instanceof Int16Array)S=e.SHORT;else if(v instanceof Uint32Array)S=e.UNSIGNED_INT;else if(v instanceof Int32Array)S=e.INT;else if(v instanceof Int8Array)S=e.BYTE;else if(v instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:p,type:S,bytesPerElement:v.BYTES_PER_ELEMENT,version:m.version,size:L}}function i(m,P,v){const F=P.array,L=P.updateRanges;if(e.bindBuffer(v,m),L.length===0)e.bufferSubData(v,0,F);else{L.sort((S,E)=>S.start-E.start);let p=0;for(let S=1;S<L.length;S++){const E=L[p],D=L[S];D.start<=E.start+E.count+1?E.count=Math.max(E.count,D.start+D.count-E.start):(++p,L[p]=D)}L.length=p+1;for(let S=0,E=L.length;S<E;S++){const D=L[S];e.bufferSubData(v,D.start*F.BYTES_PER_ELEMENT,F,D.start,D.count)}P.clearUpdateRanges()}P.onUploadCallback()}function o(m){return m.isInterleavedBufferAttribute&&(m=m.data),n.get(m)}function r(m){m.isInterleavedBufferAttribute&&(m=m.data);const P=n.get(m);P&&(e.deleteBuffer(P.buffer),n.delete(m))}function d(m,P){if(m.isInterleavedBufferAttribute&&(m=m.data),m.isGLBufferAttribute){const F=n.get(m);(!F||F.version<m.version)&&n.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}const v=n.get(m);if(v===void 0)n.set(m,t(m,P));else if(v.version<m.version){if(v.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(v.buffer,m,P),v.version=m.version}}return{get:o,remove:r,update:d}}var as=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rs=`#ifdef USE_ALPHAHASH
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
#endif`,os=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ss=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ls=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fs=`#ifdef USE_AOMAP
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
#endif`,ds=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,us=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ps=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ms=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_s=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gs=`#ifdef USE_IRIDESCENCE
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
#endif`,vs=`#ifdef USE_BUMPMAP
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
#endif`,Ss=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Es=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ms=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ts=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,As=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cs=`#define PI 3.141592653589793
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
} // validated`,Ps=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ls=`vec3 transformedNormal = objectNormal;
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
#endif`,Ds=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ws=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Us=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Is=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ns="gl_FragColor = linearToOutputTexel( gl_FragColor );",ys=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fs=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Os=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Bs=`#ifdef USE_ENVMAP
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
#endif`,Gs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hs=`#ifdef USE_ENVMAP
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
#endif`,Vs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ks=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ws=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xs=`#ifdef USE_GRADIENTMAP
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
}`,Ys=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ks=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$s=`uniform bool receiveShadow;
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
#endif`,Zs=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Qs=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Js=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,js=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,el=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,nl=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,il=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,al=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,rl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ol=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ll=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ul=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pl=`#if defined( USE_POINTS_UV )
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
#endif`,hl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ml=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_l=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sl=`#ifdef USE_MORPHTARGETS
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
#endif`,El=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ml=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Al=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bl=`#ifdef USE_NORMALMAP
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
#endif`,Cl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ll=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ul=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Il=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ol=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kl=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Wl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zl=`#ifdef USE_SKINNING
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
#endif`,Xl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yl=`#ifdef USE_SKINNING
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
#endif`,ql=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$l=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ql=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jl=`#ifdef USE_TRANSMISSION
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
#endif`,jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ec=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ic=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ac=`uniform sampler2D t2D;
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
}`,rc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cc=`#include <common>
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
}`,fc=`#if DEPTH_PACKING == 3200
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
}`,dc=`#define DISTANCE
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
}`,uc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,pc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mc=`uniform float scale;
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
}`,_c=`uniform vec3 diffuse;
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
}`,gc=`#include <common>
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
}`,vc=`uniform vec3 diffuse;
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
}`,Sc=`#define LAMBERT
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
}`,Ec=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,xc=`#define MATCAP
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
}`,Mc=`#define MATCAP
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
}`,Tc=`#define NORMAL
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
}`,Ac=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rc=`#define PHONG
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
}`,bc=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Cc=`#define STANDARD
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
}`,Pc=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Lc=`#define TOON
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
}`,Dc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,wc=`uniform float size;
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
}`,Uc=`uniform vec3 diffuse;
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
}`,Ic=`#include <common>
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
}`,Nc=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,yc=`uniform float rotation;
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
}`,Fc=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:as,alphahash_pars_fragment:rs,alphamap_fragment:os,alphamap_pars_fragment:ss,alphatest_fragment:ls,alphatest_pars_fragment:cs,aomap_fragment:fs,aomap_pars_fragment:ds,batching_pars_vertex:us,batching_vertex:ps,begin_vertex:hs,beginnormal_vertex:ms,bsdfs:_s,iridescence_fragment:gs,bumpmap_pars_fragment:vs,clipping_planes_fragment:Ss,clipping_planes_pars_fragment:Es,clipping_planes_pars_vertex:xs,clipping_planes_vertex:Ms,color_fragment:Ts,color_pars_fragment:As,color_pars_vertex:Rs,color_vertex:bs,common:Cs,cube_uv_reflection_fragment:Ps,defaultnormal_vertex:Ls,displacementmap_pars_vertex:Ds,displacementmap_vertex:ws,emissivemap_fragment:Us,emissivemap_pars_fragment:Is,colorspace_fragment:Ns,colorspace_pars_fragment:ys,envmap_fragment:Fs,envmap_common_pars_fragment:Os,envmap_pars_fragment:Bs,envmap_pars_vertex:Gs,envmap_physical_pars_fragment:Zs,envmap_vertex:Hs,fog_vertex:Vs,fog_pars_vertex:ks,fog_fragment:Ws,fog_pars_fragment:zs,gradientmap_pars_fragment:Xs,lightmap_pars_fragment:Ys,lights_lambert_fragment:qs,lights_lambert_pars_fragment:Ks,lights_pars_begin:$s,lights_toon_fragment:Qs,lights_toon_pars_fragment:Js,lights_phong_fragment:js,lights_phong_pars_fragment:el,lights_physical_fragment:tl,lights_physical_pars_fragment:nl,lights_fragment_begin:il,lights_fragment_maps:al,lights_fragment_end:rl,logdepthbuf_fragment:ol,logdepthbuf_pars_fragment:sl,logdepthbuf_pars_vertex:ll,logdepthbuf_vertex:cl,map_fragment:fl,map_pars_fragment:dl,map_particle_fragment:ul,map_particle_pars_fragment:pl,metalnessmap_fragment:hl,metalnessmap_pars_fragment:ml,morphinstance_vertex:_l,morphcolor_vertex:gl,morphnormal_vertex:vl,morphtarget_pars_vertex:Sl,morphtarget_vertex:El,normal_fragment_begin:xl,normal_fragment_maps:Ml,normal_pars_fragment:Tl,normal_pars_vertex:Al,normal_vertex:Rl,normalmap_pars_fragment:bl,clearcoat_normal_fragment_begin:Cl,clearcoat_normal_fragment_maps:Pl,clearcoat_pars_fragment:Ll,iridescence_pars_fragment:Dl,opaque_fragment:wl,packing:Ul,premultiplied_alpha_fragment:Il,project_vertex:Nl,dithering_fragment:yl,dithering_pars_fragment:Fl,roughnessmap_fragment:Ol,roughnessmap_pars_fragment:Bl,shadowmap_pars_fragment:Gl,shadowmap_pars_vertex:Hl,shadowmap_vertex:Vl,shadowmask_pars_fragment:kl,skinbase_vertex:Wl,skinning_pars_vertex:zl,skinning_vertex:Xl,skinnormal_vertex:Yl,specularmap_fragment:ql,specularmap_pars_fragment:Kl,tonemapping_fragment:$l,tonemapping_pars_fragment:Zl,transmission_fragment:Ql,transmission_pars_fragment:Jl,uv_pars_fragment:jl,uv_pars_vertex:ec,uv_vertex:tc,worldpos_vertex:nc,background_vert:ic,background_frag:ac,backgroundCube_vert:rc,backgroundCube_frag:oc,cube_vert:sc,cube_frag:lc,depth_vert:cc,depth_frag:fc,distance_vert:dc,distance_frag:uc,equirect_vert:pc,equirect_frag:hc,linedashed_vert:mc,linedashed_frag:_c,meshbasic_vert:gc,meshbasic_frag:vc,meshlambert_vert:Sc,meshlambert_frag:Ec,meshmatcap_vert:xc,meshmatcap_frag:Mc,meshnormal_vert:Tc,meshnormal_frag:Ac,meshphong_vert:Rc,meshphong_frag:bc,meshphysical_vert:Cc,meshphysical_frag:Pc,meshtoon_vert:Lc,meshtoon_frag:Dc,points_vert:wc,points_frag:Uc,shadow_vert:Ic,shadow_frag:Nc,sprite_vert:yc,sprite_frag:Fc},se={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},bt={basic:{uniforms:pt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:pt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:pt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:pt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:pt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new tt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:pt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:pt([se.points,se.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:pt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:pt([se.common,se.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:pt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:pt([se.sprite,se.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:pt([se.common,se.displacementmap,{referencePosition:{value:new He},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:pt([se.lights,se.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};bt.physical={uniforms:pt([bt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Cn={r:0,b:0,g:0},Kt=new Ya,Oc=new sn;function Bc(e,n,t,i,o,r){const d=new tt(0);let m=o===!0?0:1,P,v,F=null,L=0,p=null;function S(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){const T=_.backgroundBlurriness>0;A=n.get(A,T)}return A}function E(_){let A=!1;const T=S(_);T===null?c(d,m):T&&T.isColor&&(c(T,1),A=!0);const y=e.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function D(_,A){const T=S(A);T&&(T.isCubeTexture||T.mapping===yn)?(v===void 0&&(v=new Et(new Tn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:ii(bt.backgroundCube.uniforms),vertexShader:bt.backgroundCube.vertexShader,fragmentShader:bt.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(y,x,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(v)),Kt.copy(A.backgroundRotation),Kt.x*=-1,Kt.y*=-1,Kt.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Kt.y*=-1,Kt.z*=-1),v.material.uniforms.envMap.value=T,v.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Oc.makeRotationFromEuler(Kt)),v.material.toneMapped=rt.getTransfer(T.colorSpace)!==Je,(F!==T||L!==T.version||p!==e.toneMapping)&&(v.material.needsUpdate=!0,F=T,L=T.version,p=e.toneMapping),v.layers.enableAll(),_.unshift(v,v.geometry,v.material,0,0,null)):T&&T.isTexture&&(P===void 0&&(P=new Et(new ci(2,2),new yt({name:"BackgroundMaterial",uniforms:ii(bt.background.uniforms),vertexShader:bt.background.vertexShader,fragmentShader:bt.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),P.geometry.deleteAttribute("normal"),Object.defineProperty(P.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(P)),P.material.uniforms.t2D.value=T,P.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,P.material.toneMapped=rt.getTransfer(T.colorSpace)!==Je,T.matrixAutoUpdate===!0&&T.updateMatrix(),P.material.uniforms.uvTransform.value.copy(T.matrix),(F!==T||L!==T.version||p!==e.toneMapping)&&(P.material.needsUpdate=!0,F=T,L=T.version,p=e.toneMapping),P.layers.enableAll(),_.unshift(P,P.geometry,P.material,0,0,null))}function c(_,A){_.getRGB(Cn,Xa(e)),t.buffers.color.setClear(Cn.r,Cn.g,Cn.b,A,r)}function s(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),P!==void 0&&(P.geometry.dispose(),P.material.dispose(),P=void 0)}return{getClearColor:function(){return d},setClearColor:function(_,A=1){d.set(_),m=A,c(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(_){m=_,c(d,m)},render:E,addToRenderList:D,dispose:s}}function Gc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=p(null);let r=o,d=!1;function m(b,H,V,z,K){let G=!1;const O=L(b,z,V,H);r!==O&&(r=O,v(r.object)),G=S(b,z,V,K),G&&E(b,z,V,K),K!==null&&n.update(K,e.ELEMENT_ARRAY_BUFFER),(G||d)&&(d=!1,T(b,H,V,z),K!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(K).buffer))}function P(){return e.createVertexArray()}function v(b){return e.bindVertexArray(b)}function F(b){return e.deleteVertexArray(b)}function L(b,H,V,z){const K=z.wireframe===!0;let G=i[H.id];G===void 0&&(G={},i[H.id]=G);const O=b.isInstancedMesh===!0?b.id:0;let ne=G[O];ne===void 0&&(ne={},G[O]=ne);let re=ne[V.id];re===void 0&&(re={},ne[V.id]=re);let Te=re[K];return Te===void 0&&(Te=p(P()),re[K]=Te),Te}function p(b){const H=[],V=[],z=[];for(let K=0;K<t;K++)H[K]=0,V[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:V,attributeDivisors:z,object:b,attributes:{},index:null}}function S(b,H,V,z){const K=r.attributes,G=H.attributes;let O=0;const ne=V.getAttributes();for(const re in ne)if(ne[re].location>=0){const be=K[re];let ue=G[re];if(ue===void 0&&(re==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),re==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),be===void 0||be.attribute!==ue||ue&&be.data!==ue.data)return!0;O++}return r.attributesNum!==O||r.index!==z}function E(b,H,V,z){const K={},G=H.attributes;let O=0;const ne=V.getAttributes();for(const re in ne)if(ne[re].location>=0){let be=G[re];be===void 0&&(re==="instanceMatrix"&&b.instanceMatrix&&(be=b.instanceMatrix),re==="instanceColor"&&b.instanceColor&&(be=b.instanceColor));const ue={};ue.attribute=be,be&&be.data&&(ue.data=be.data),K[re]=ue,O++}r.attributes=K,r.attributesNum=O,r.index=z}function D(){const b=r.newAttributes;for(let H=0,V=b.length;H<V;H++)b[H]=0}function c(b){s(b,0)}function s(b,H){const V=r.newAttributes,z=r.enabledAttributes,K=r.attributeDivisors;V[b]=1,z[b]===0&&(e.enableVertexAttribArray(b),z[b]=1),K[b]!==H&&(e.vertexAttribDivisor(b,H),K[b]=H)}function _(){const b=r.newAttributes,H=r.enabledAttributes;for(let V=0,z=H.length;V<z;V++)H[V]!==b[V]&&(e.disableVertexAttribArray(V),H[V]=0)}function A(b,H,V,z,K,G,O){O===!0?e.vertexAttribIPointer(b,H,V,K,G):e.vertexAttribPointer(b,H,V,z,K,G)}function T(b,H,V,z){D();const K=z.attributes,G=V.getAttributes(),O=H.defaultAttributeValues;for(const ne in G){const re=G[ne];if(re.location>=0){let Te=K[ne];if(Te===void 0&&(ne==="instanceMatrix"&&b.instanceMatrix&&(Te=b.instanceMatrix),ne==="instanceColor"&&b.instanceColor&&(Te=b.instanceColor)),Te!==void 0){const be=Te.normalized,ue=Te.itemSize,Fe=n.get(Te);if(Fe===void 0)continue;const qe=Fe.buffer,je=Fe.type,q=Fe.bytesPerElement,N=je===e.INT||je===e.UNSIGNED_INT||Te.gpuType===Wa;if(Te.isInterleavedBufferAttribute){const Y=Te.data,oe=Y.stride,he=Te.offset;if(Y.isInstancedInterleavedBuffer){for(let te=0;te<re.locationSize;te++)s(re.location+te,Y.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let te=0;te<re.locationSize;te++)c(re.location+te);e.bindBuffer(e.ARRAY_BUFFER,qe);for(let te=0;te<re.locationSize;te++)A(re.location+te,ue/re.locationSize,je,be,oe*q,(he+ue/re.locationSize*te)*q,N)}else{if(Te.isInstancedBufferAttribute){for(let Y=0;Y<re.locationSize;Y++)s(re.location+Y,Te.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Y=0;Y<re.locationSize;Y++)c(re.location+Y);e.bindBuffer(e.ARRAY_BUFFER,qe);for(let Y=0;Y<re.locationSize;Y++)A(re.location+Y,ue/re.locationSize,je,be,ue*q,ue/re.locationSize*Y*q,N)}}else if(O!==void 0){const be=O[ne];if(be!==void 0)switch(be.length){case 2:e.vertexAttrib2fv(re.location,be);break;case 3:e.vertexAttrib3fv(re.location,be);break;case 4:e.vertexAttrib4fv(re.location,be);break;default:e.vertexAttrib1fv(re.location,be)}}}}_()}function y(){h();for(const b in i){const H=i[b];for(const V in H){const z=H[V];for(const K in z){const G=z[K];for(const O in G)F(G[O].object),delete G[O];delete z[K]}}delete i[b]}}function x(b){if(i[b.id]===void 0)return;const H=i[b.id];for(const V in H){const z=H[V];for(const K in z){const G=z[K];for(const O in G)F(G[O].object),delete G[O];delete z[K]}}delete i[b.id]}function U(b){for(const H in i){const V=i[H];for(const z in V){const K=V[z];if(K[b.id]===void 0)continue;const G=K[b.id];for(const O in G)F(G[O].object),delete G[O];delete K[b.id]}}}function f(b){for(const H in i){const V=i[H],z=b.isInstancedMesh===!0?b.id:0,K=V[z];if(K!==void 0){for(const G in K){const O=K[G];for(const ne in O)F(O[ne].object),delete O[ne];delete K[G]}delete V[z],Object.keys(V).length===0&&delete i[H]}}}function h(){Z(),d=!0,r!==o&&(r=o,v(r.object))}function Z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:m,reset:h,resetDefaultState:Z,dispose:y,releaseStatesOfGeometry:x,releaseStatesOfObject:f,releaseStatesOfProgram:U,initAttributes:D,enableAttribute:c,disableUnusedAttributes:_}}function Hc(e,n,t){let i;function o(v){i=v}function r(v,F){e.drawArrays(i,v,F),t.update(F,i,1)}function d(v,F,L){L!==0&&(e.drawArraysInstanced(i,v,F,L),t.update(F,i,L))}function m(v,F,L){if(L===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,v,0,F,0,L);let S=0;for(let E=0;E<L;E++)S+=F[E];t.update(S,i,1)}function P(v,F,L,p){if(L===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<v.length;E++)d(v[E],F[E],p[E]);else{S.multiDrawArraysInstancedWEBGL(i,v,0,F,0,p,0,L);let E=0;for(let D=0;D<L;D++)E+=F[D]*p[D];t.update(E,i,1)}}this.setMode=o,this.render=r,this.renderInstances=d,this.renderMultiDraw=m,this.renderMultiDrawInstances=P}function Vc(e,n,t,i){let o;function r(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const U=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function d(U){return!(U!==It&&i.convert(U)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function m(U){const f=U===Xt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(U!==Ct&&i.convert(U)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==kt&&!f)}function P(U){if(U==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=t.precision!==void 0?t.precision:"highp";const F=P(v);F!==v&&($e("WebGLRenderer:",v,"not supported, using",F,"instead."),v=F);const L=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),s=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),x=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:P,textureFormatReadable:d,textureTypeReadable:m,precision:v,logarithmicDepthBuffer:L,reversedDepthBuffer:p,maxTextures:S,maxVertexTextures:E,maxTextureSize:D,maxCubemapSize:c,maxAttributes:s,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:T,maxSamples:y,samples:x}}function kc(e){const n=this;let t=null,i=0,o=!1,r=!1;const d=new Kr,m=new ke,P={value:null,needsUpdate:!1};this.uniform=P,this.numPlanes=0,this.numIntersection=0,this.init=function(L,p){const S=L.length!==0||p||i!==0||o;return o=p,i=L.length,S},this.beginShadows=function(){r=!0,F(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(L,p){t=F(L,p,0)},this.setState=function(L,p,S){const E=L.clippingPlanes,D=L.clipIntersection,c=L.clipShadows,s=e.get(L);if(!o||E===null||E.length===0||r&&!c)r?F(null):v();else{const _=r?0:i,A=_*4;let T=s.clippingState||null;P.value=T,T=F(E,p,A,S);for(let y=0;y!==A;++y)T[y]=t[y];s.clippingState=T,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=_}};function v(){P.value!==t&&(P.value=t,P.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function F(L,p,S,E){const D=L!==null?L.length:0;let c=null;if(D!==0){if(c=P.value,E!==!0||c===null){const s=S+D*4,_=p.matrixWorldInverse;m.getNormalMatrix(_),(c===null||c.length<s)&&(c=new Float32Array(s));for(let A=0,T=S;A!==D;++A,T+=4)d.copy(L[A]).applyMatrix4(_,m),d.normal.toArray(c,T),c[T+3]=d.constant}P.value=c,P.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,c}}const zt=4,la=[.125,.215,.35,.446,.526,.582],Zt=20,Wc=256,un=new ya,ca=new tt;let Kn=null,$n=0,Zn=0,Qn=!1;const zc=new He;class fa{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,o=100,r={}){const{size:d=256,position:m=zc}=r;Kn=this._renderer.getRenderTarget(),$n=this._renderer.getActiveCubeFace(),Zn=this._renderer.getActiveMipmapLevel(),Qn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const P=this._allocateTargets();return P.depthBuffer=!0,this._sceneToCubeUV(n,i,o,P,m),t>0&&this._blur(P,0,0,t),this._applyPMREM(P),this._cleanup(P),P}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ua(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Kn,$n,Zn),this._renderer.xr.enabled=Qn,n.scissorTest=!1,tn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===xn||n.mapping===cn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Kn=this._renderer.getRenderTarget(),$n=this._renderer.getActiveCubeFace(),Zn=this._renderer.getActiveMipmapLevel(),Qn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:Xt,format:It,colorSpace:Nn,depthBuffer:!1},o=da(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=da(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Xc(r)),this._blurMaterial=qc(r,n,t),this._ggxMaterial=Yc(r,n,t)}return o}_compileMaterial(n){const t=new Et(new Mn,n);this._renderer.compile(t,un)}_sceneToCubeUV(n,t,i,o,r){const P=new _n(90,1,t,i),v=[1,-1,1,1,1,1],F=[1,1,1,-1,-1,-1],L=this._renderer,p=L.autoClear,S=L.toneMapping;L.getClearColor(ca),L.toneMapping=Pt,L.autoClear=!1,L.state.buffers.depth.getReversed()&&(L.setRenderTarget(o),L.clearDepth(),L.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Et(new Tn,new Wt({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1})));const D=this._backgroundBox,c=D.material;let s=!1;const _=n.background;_?_.isColor&&(c.color.copy(_),n.background=null,s=!0):(c.color.copy(ca),s=!0);for(let A=0;A<6;A++){const T=A%3;T===0?(P.up.set(0,v[A],0),P.position.set(r.x,r.y,r.z),P.lookAt(r.x+F[A],r.y,r.z)):T===1?(P.up.set(0,0,v[A]),P.position.set(r.x,r.y,r.z),P.lookAt(r.x,r.y+F[A],r.z)):(P.up.set(0,v[A],0),P.position.set(r.x,r.y,r.z),P.lookAt(r.x,r.y,r.z+F[A]));const y=this._cubeSize;tn(o,T*y,A>2?y:0,y,y),L.setRenderTarget(o),s&&L.render(D,P),L.render(n,P)}L.toneMapping=S,L.autoClear=p,n.background=_}_textureToCubeUV(n,t){const i=this._renderer,o=n.mapping===xn||n.mapping===cn;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=pa()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ua());const r=o?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=r;const m=r.uniforms;m.envMap.value=n;const P=this._cubeSize;tn(t,0,0,3*P,2*P),i.setRenderTarget(t),i.render(d,un)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodMeshes.length;for(let r=1;r<o;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const o=this._renderer,r=this._pingPongRenderTarget,d=this._ggxMaterial,m=this._lodMeshes[i];m.material=d;const P=d.uniforms,v=i/(this._lodMeshes.length-1),F=t/(this._lodMeshes.length-1),L=Math.sqrt(v*v-F*F),p=0+v*1.25,S=L*p,{_lodMax:E}=this,D=this._sizeLods[i],c=3*D*(i>E-zt?i-E+zt:0),s=4*(this._cubeSize-D);P.envMap.value=n.texture,P.roughness.value=S,P.mipInt.value=E-t,tn(r,c,s,3*D,2*D),o.setRenderTarget(r),o.render(m,un),P.envMap.value=r.texture,P.roughness.value=0,P.mipInt.value=E-i,tn(n,c,s,3*D,2*D),o.setRenderTarget(n),o.render(m,un)}_blur(n,t,i,o,r){const d=this._pingPongRenderTarget;this._halfBlur(n,d,t,i,o,"latitudinal",r),this._halfBlur(d,n,i,i,o,"longitudinal",r)}_halfBlur(n,t,i,o,r,d,m){const P=this._renderer,v=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");const F=3,L=this._lodMeshes[o];L.material=v;const p=v.uniforms,S=this._sizeLods[i]-1,E=isFinite(r)?Math.PI/(2*S):2*Math.PI/(2*Zt-1),D=r/E,c=isFinite(r)?1+Math.floor(F*D):Zt;c>Zt&&$e(`sigmaRadians, ${r}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${Zt}`);const s=[];let _=0;for(let U=0;U<Zt;++U){const f=U/D,h=Math.exp(-f*f/2);s.push(h),U===0?_+=h:U<c&&(_+=2*h)}for(let U=0;U<s.length;U++)s[U]=s[U]/_;p.envMap.value=n.texture,p.samples.value=c,p.weights.value=s,p.latitudinal.value=d==="latitudinal",m&&(p.poleAxis.value=m);const{_lodMax:A}=this;p.dTheta.value=E,p.mipInt.value=A-i;const T=this._sizeLods[o],y=3*T*(o>A-zt?o-A+zt:0),x=4*(this._cubeSize-T);tn(t,y,x,3*T,2*T),P.setRenderTarget(t),P.render(L,un)}}function Xc(e){const n=[],t=[],i=[];let o=e;const r=e-zt+1+la.length;for(let d=0;d<r;d++){const m=Math.pow(2,o);n.push(m);let P=1/m;d>e-zt?P=la[d-e+zt-1]:d===0&&(P=0),t.push(P);const v=1/(m-2),F=-v,L=1+v,p=[F,F,L,F,L,L,F,F,L,L,F,L],S=6,E=6,D=3,c=2,s=1,_=new Float32Array(D*E*S),A=new Float32Array(c*E*S),T=new Float32Array(s*E*S);for(let x=0;x<S;x++){const U=x%3*2/3-1,f=x>2?0:-1,h=[U,f,0,U+2/3,f,0,U+2/3,f+1,0,U,f,0,U+2/3,f+1,0,U,f+1,0];_.set(h,D*E*x),A.set(p,c*E*x);const Z=[x,x,x,x,x,x];T.set(Z,s*E*x)}const y=new Mn;y.setAttribute("position",new gn(_,D)),y.setAttribute("uv",new gn(A,c)),y.setAttribute("faceIndex",new gn(T,s)),i.push(new Et(y,null)),o>zt&&o--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function da(e,n,t){const i=new Lt(e,n,t);return i.texture.mapping=yn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tn(e,n,t,i,o){e.viewport.set(n,t,i,o),e.scissor.set(n,t,i,o)}function Yc(e,n,t){return new yt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Wc,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function qc(e,n,t){const i=new Float32Array(Zt),o=new He(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Zt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Fn(),fragmentShader:`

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
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function ua(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fn(),fragmentShader:`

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
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function pa(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function Fn(){return`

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
	`}class ir extends Lt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},o=[i,i,i,i,i,i];this.texture=new qa(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new Tn(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:ii(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:St,blending:Nt});r.uniforms.tEquirect.value=t;const d=new Et(o,r),m=t.minFilter;return t.minFilter===an&&(t.minFilter=vt),new Eo(1,10,this).update(n,d),t.minFilter=m,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,o=!0){const r=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,o);n.setRenderTarget(r)}}function Kc(e){let n=new WeakMap,t=new WeakMap,i=null;function o(p,S=!1){return p==null?null:S?d(p):r(p)}function r(p){if(p&&p.isTexture){const S=p.mapping;if(S===Yn||S===qn)if(n.has(p)){const E=n.get(p).texture;return m(E,p.mapping)}else{const E=p.image;if(E&&E.height>0){const D=new ir(E.height);return D.fromEquirectangularTexture(e,p),n.set(p,D),p.addEventListener("dispose",v),m(D.texture,p.mapping)}else return null}}return p}function d(p){if(p&&p.isTexture){const S=p.mapping,E=S===Yn||S===qn,D=S===xn||S===cn;if(E||D){let c=t.get(p);const s=c!==void 0?c.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==s)return i===null&&(i=new fa(e)),c=E?i.fromEquirectangular(p,c):i.fromCubemap(p,c),c.texture.pmremVersion=p.pmremVersion,t.set(p,c),c.texture;if(c!==void 0)return c.texture;{const _=p.image;return E&&_&&_.height>0||D&&_&&P(_)?(i===null&&(i=new fa(e)),c=E?i.fromEquirectangular(p):i.fromCubemap(p),c.texture.pmremVersion=p.pmremVersion,t.set(p,c),p.addEventListener("dispose",F),c.texture):null}}}return p}function m(p,S){return S===Yn?p.mapping=xn:S===qn&&(p.mapping=cn),p}function P(p){let S=0;const E=6;for(let D=0;D<E;D++)p[D]!==void 0&&S++;return S===E}function v(p){const S=p.target;S.removeEventListener("dispose",v);const E=n.get(S);E!==void 0&&(n.delete(S),E.dispose())}function F(p){const S=p.target;S.removeEventListener("dispose",F);const E=t.get(S);E!==void 0&&(t.delete(S),E.dispose())}function L(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:o,dispose:L}}function $c(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const o=e.getExtension(i);return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Ia("WebGLRenderer: "+i+" extension not supported."),o}}}function Zc(e,n,t,i){const o={},r=new WeakMap;function d(L){const p=L.target;p.index!==null&&n.remove(p.index);for(const E in p.attributes)n.remove(p.attributes[E]);p.removeEventListener("dispose",d),delete o[p.id];const S=r.get(p);S&&(n.remove(S),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function m(L,p){return o[p.id]===!0||(p.addEventListener("dispose",d),o[p.id]=!0,t.memory.geometries++),p}function P(L){const p=L.attributes;for(const S in p)n.update(p[S],e.ARRAY_BUFFER)}function v(L){const p=[],S=L.index,E=L.attributes.position;let D=0;if(E===void 0)return;if(S!==null){const _=S.array;D=S.version;for(let A=0,T=_.length;A<T;A+=3){const y=_[A+0],x=_[A+1],U=_[A+2];p.push(y,x,x,U,U,y)}}else{const _=E.array;D=E.version;for(let A=0,T=_.length/3-1;A<T;A+=3){const y=A+0,x=A+1,U=A+2;p.push(y,x,x,U,U,y)}}const c=new(E.count>=65535?xo:Mo)(p,1);c.version=D;const s=r.get(L);s&&n.remove(s),r.set(L,c)}function F(L){const p=r.get(L);if(p){const S=L.index;S!==null&&p.version<S.version&&v(L)}else v(L);return r.get(L)}return{get:m,update:P,getWireframeAttribute:F}}function Qc(e,n,t){let i;function o(p){i=p}let r,d;function m(p){r=p.type,d=p.bytesPerElement}function P(p,S){e.drawElements(i,S,r,p*d),t.update(S,i,1)}function v(p,S,E){E!==0&&(e.drawElementsInstanced(i,S,r,p*d,E),t.update(S,i,E))}function F(p,S,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,r,p,0,E);let c=0;for(let s=0;s<E;s++)c+=S[s];t.update(c,i,1)}function L(p,S,E,D){if(E===0)return;const c=n.get("WEBGL_multi_draw");if(c===null)for(let s=0;s<p.length;s++)v(p[s]/d,S[s],D[s]);else{c.multiDrawElementsInstancedWEBGL(i,S,0,r,p,0,D,0,E);let s=0;for(let _=0;_<E;_++)s+=S[_]*D[_];t.update(s,i,1)}}this.setMode=o,this.setIndex=m,this.render=P,this.renderInstances=v,this.renderMultiDraw=F,this.renderMultiDrawInstances=L}function Jc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,d,m){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=m*(r/3);break;case e.LINES:t.lines+=m*(r/2);break;case e.LINE_STRIP:t.lines+=m*(r-1);break;case e.LINE_LOOP:t.lines+=m*r;break;case e.POINTS:t.points+=m*r;break;default:et("WebGLInfo: Unknown draw mode:",d);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function jc(e,n,t){const i=new WeakMap,o=new ht;function r(d,m,P){const v=d.morphTargetInfluences,F=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,L=F!==void 0?F.length:0;let p=i.get(m);if(p===void 0||p.count!==L){let h=function(){U.dispose(),i.delete(m),m.removeEventListener("dispose",h)};p!==void 0&&p.texture.dispose();const S=m.morphAttributes.position!==void 0,E=m.morphAttributes.normal!==void 0,D=m.morphAttributes.color!==void 0,c=m.morphAttributes.position||[],s=m.morphAttributes.normal||[],_=m.morphAttributes.color||[];let A=0;S===!0&&(A=1),E===!0&&(A=2),D===!0&&(A=3);let T=m.attributes.position.count*A,y=1;T>n.maxTextureSize&&(y=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);const x=new Float32Array(T*y*4*L),U=new za(x,T,y,L);U.type=kt,U.needsUpdate=!0;const f=A*4;for(let Z=0;Z<L;Z++){const b=c[Z],H=s[Z],V=_[Z],z=T*y*4*Z;for(let K=0;K<b.count;K++){const G=K*f;S===!0&&(o.fromBufferAttribute(b,K),x[z+G+0]=o.x,x[z+G+1]=o.y,x[z+G+2]=o.z,x[z+G+3]=0),E===!0&&(o.fromBufferAttribute(H,K),x[z+G+4]=o.x,x[z+G+5]=o.y,x[z+G+6]=o.z,x[z+G+7]=0),D===!0&&(o.fromBufferAttribute(V,K),x[z+G+8]=o.x,x[z+G+9]=o.y,x[z+G+10]=o.z,x[z+G+11]=V.itemSize===4?o.w:1)}}p={count:L,texture:U,size:new mt(T,y)},i.set(m,p),m.addEventListener("dispose",h)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)P.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let S=0;for(let D=0;D<v.length;D++)S+=v[D];const E=m.morphTargetsRelative?1:1-S;P.getUniforms().setValue(e,"morphTargetBaseInfluence",E),P.getUniforms().setValue(e,"morphTargetInfluences",v)}P.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),P.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function ef(e,n,t,i,o){let r=new WeakMap;function d(v){const F=o.render.frame,L=v.geometry,p=n.get(v,L);if(r.get(p)!==F&&(n.update(p),r.set(p,F)),v.isInstancedMesh&&(v.hasEventListener("dispose",P)===!1&&v.addEventListener("dispose",P),r.get(v)!==F&&(t.update(v.instanceMatrix,e.ARRAY_BUFFER),v.instanceColor!==null&&t.update(v.instanceColor,e.ARRAY_BUFFER),r.set(v,F))),v.isSkinnedMesh){const S=v.skeleton;r.get(S)!==F&&(S.update(),r.set(S,F))}return p}function m(){r=new WeakMap}function P(v){const F=v.target;F.removeEventListener("dispose",P),i.releaseStatesOfObject(F),t.remove(F.instanceMatrix),F.instanceColor!==null&&t.remove(F.instanceColor)}return{update:d,dispose:m}}const tf={[er]:"LINEAR_TONE_MAPPING",[ja]:"REINHARD_TONE_MAPPING",[Ja]:"CINEON_TONE_MAPPING",[Qa]:"ACES_FILMIC_TONE_MAPPING",[Za]:"AGX_TONE_MAPPING",[$a]:"NEUTRAL_TONE_MAPPING",[Ka]:"CUSTOM_TONE_MAPPING"};function nf(e,n,t,i,o){const r=new Lt(n,t,{type:e,depthBuffer:i,stencilBuffer:o}),d=new Lt(n,t,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),m=new Mn;m.setAttribute("position",new xi([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new xi([0,2,0,0,2,0],2));const P=new vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new Et(m,P),F=new ya(-1,1,1,-1,0,1);let L=null,p=null,S=!1,E,D=null,c=[],s=!1;this.setSize=function(_,A){r.setSize(_,A),d.setSize(_,A);for(let T=0;T<c.length;T++){const y=c[T];y.setSize&&y.setSize(_,A)}},this.setEffects=function(_){c=_,s=c.length>0&&c[0].isRenderPass===!0;const A=r.width,T=r.height;for(let y=0;y<c.length;y++){const x=c[y];x.setSize&&x.setSize(A,T)}},this.begin=function(_,A){if(S||_.toneMapping===Pt&&c.length===0)return!1;if(D=A,A!==null){const T=A.width,y=A.height;(r.width!==T||r.height!==y)&&this.setSize(T,y)}return s===!1&&_.setRenderTarget(r),E=_.toneMapping,_.toneMapping=Pt,!0},this.hasRenderPass=function(){return s},this.end=function(_,A){_.toneMapping=E,S=!0;let T=r,y=d;for(let x=0;x<c.length;x++){const U=c[x];if(U.enabled!==!1&&(U.render(_,y,T,A),U.needsSwap!==!1)){const f=T;T=y,y=f}}if(L!==_.outputColorSpace||p!==_.toneMapping){L=_.outputColorSpace,p=_.toneMapping,P.defines={},rt.getTransfer(L)===Je&&(P.defines.SRGB_TRANSFER="");const x=tf[p];x&&(P.defines[x]=""),P.needsUpdate=!0}P.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(D),_.render(v,F),D=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){r.dispose(),d.dispose(),m.dispose(),P.dispose()}}const ar=new Lo,ai=new Un(1,1),rr=new za,or=new Ao,sr=new qa,ha=[],ma=[],_a=new Float32Array(16),ga=new Float32Array(9),va=new Float32Array(4);function fn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const o=n*t;let r=ha[o];if(r===void 0&&(r=new Float32Array(o),ha[o]=r),n!==0){i.toArray(r,0);for(let d=1,m=0;d!==n;++d)m+=t,e[d].toArray(r,m)}return r}function st(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function lt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function On(e,n){let t=ma[n];t===void 0&&(t=new Int32Array(n),ma[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function af(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2fv(this.addr,n),lt(t,n)}}function of(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(st(t,n))return;e.uniform3fv(this.addr,n),lt(t,n)}}function sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4fv(this.addr,n),lt(t,n)}}function lf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;va.set(i),e.uniformMatrix2fv(this.addr,!1,va),lt(t,i)}}function cf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;ga.set(i),e.uniformMatrix3fv(this.addr,!1,ga),lt(t,i)}}function ff(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;_a.set(i),e.uniformMatrix4fv(this.addr,!1,_a),lt(t,i)}}function df(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function uf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2iv(this.addr,n),lt(t,n)}}function pf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3iv(this.addr,n),lt(t,n)}}function hf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4iv(this.addr,n),lt(t,n)}}function mf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function _f(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2uiv(this.addr,n),lt(t,n)}}function gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3uiv(this.addr,n),lt(t,n)}}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4uiv(this.addr,n),lt(t,n)}}function Sf(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let r;this.type===e.SAMPLER_2D_SHADOW?(ai.compareFunction=t.isReversedDepthBuffer()?si:li,r=ai):r=ar,t.setTexture2D(n||r,o)}function Ef(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||or,o)}function xf(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(n||sr,o)}function Mf(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||rr,o)}function Tf(e){switch(e){case 5126:return af;case 35664:return rf;case 35665:return of;case 35666:return sf;case 35674:return lf;case 35675:return cf;case 35676:return ff;case 5124:case 35670:return df;case 35667:case 35671:return uf;case 35668:case 35672:return pf;case 35669:case 35673:return hf;case 5125:return mf;case 36294:return _f;case 36295:return gf;case 36296:return vf;case 35678:case 36198:case 36298:case 36306:case 35682:return Sf;case 35679:case 36299:case 36307:return Ef;case 35680:case 36300:case 36308:case 36293:return xf;case 36289:case 36303:case 36311:case 36292:return Mf}}function Af(e,n){e.uniform1fv(this.addr,n)}function Rf(e,n){const t=fn(n,this.size,2);e.uniform2fv(this.addr,t)}function bf(e,n){const t=fn(n,this.size,3);e.uniform3fv(this.addr,t)}function Cf(e,n){const t=fn(n,this.size,4);e.uniform4fv(this.addr,t)}function Pf(e,n){const t=fn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Lf(e,n){const t=fn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Df(e,n){const t=fn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function wf(e,n){e.uniform1iv(this.addr,n)}function Uf(e,n){e.uniform2iv(this.addr,n)}function If(e,n){e.uniform3iv(this.addr,n)}function Nf(e,n){e.uniform4iv(this.addr,n)}function yf(e,n){e.uniform1uiv(this.addr,n)}function Ff(e,n){e.uniform2uiv(this.addr,n)}function Of(e,n){e.uniform3uiv(this.addr,n)}function Bf(e,n){e.uniform4uiv(this.addr,n)}function Gf(e,n,t){const i=this.cache,o=n.length,r=On(t,o);st(i,r)||(e.uniform1iv(this.addr,r),lt(i,r));let d;this.type===e.SAMPLER_2D_SHADOW?d=ai:d=ar;for(let m=0;m!==o;++m)t.setTexture2D(n[m]||d,r[m])}function Hf(e,n,t){const i=this.cache,o=n.length,r=On(t,o);st(i,r)||(e.uniform1iv(this.addr,r),lt(i,r));for(let d=0;d!==o;++d)t.setTexture3D(n[d]||or,r[d])}function Vf(e,n,t){const i=this.cache,o=n.length,r=On(t,o);st(i,r)||(e.uniform1iv(this.addr,r),lt(i,r));for(let d=0;d!==o;++d)t.setTextureCube(n[d]||sr,r[d])}function kf(e,n,t){const i=this.cache,o=n.length,r=On(t,o);st(i,r)||(e.uniform1iv(this.addr,r),lt(i,r));for(let d=0;d!==o;++d)t.setTexture2DArray(n[d]||rr,r[d])}function Wf(e){switch(e){case 5126:return Af;case 35664:return Rf;case 35665:return bf;case 35666:return Cf;case 35674:return Pf;case 35675:return Lf;case 35676:return Df;case 5124:case 35670:return wf;case 35667:case 35671:return Uf;case 35668:case 35672:return If;case 35669:case 35673:return Nf;case 5125:return yf;case 36294:return Ff;case 36295:return Of;case 36296:return Bf;case 35678:case 36198:case 36298:case 36306:case 35682:return Gf;case 35679:case 36299:case 36307:return Hf;case 35680:case 36300:case 36308:case 36293:return Vf;case 36289:case 36303:case 36311:case 36292:return kf}}class zf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tf(t.type)}}class Xf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wf(t.type)}}class Yf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const o=this.seq;for(let r=0,d=o.length;r!==d;++r){const m=o[r];m.setValue(n,t[m.id],i)}}}const Jn=/(\w+)(\])?(\[|\.)?/g;function Sa(e,n){e.seq.push(n),e.map[n.id]=n}function qf(e,n,t){const i=e.name,o=i.length;for(Jn.lastIndex=0;;){const r=Jn.exec(i),d=Jn.lastIndex;let m=r[1];const P=r[2]==="]",v=r[3];if(P&&(m=m|0),v===void 0||v==="["&&d+2===o){Sa(t,v===void 0?new zf(m,e,n):new Xf(m,e,n));break}else{let L=t.map[m];L===void 0&&(L=new Yf(m),Sa(t,L)),t=L}}}class wn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const m=n.getActiveUniform(t,d),P=n.getUniformLocation(t,m.name);qf(m,P,this)}const o=[],r=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?o.push(d):r.push(d);o.length>0&&(this.seq=o.concat(r))}setValue(n,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(n,i,o)}setOptional(n,t,i){const o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let r=0,d=t.length;r!==d;++r){const m=t[r],P=i[m.id];P.needsUpdate!==!1&&m.setValue(n,P.value,o)}}static seqWithValue(n,t){const i=[];for(let o=0,r=n.length;o!==r;++o){const d=n[o];d.id in t&&i.push(d)}return i}}function Ea(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Kf=37297;let $f=0;function Zf(e,n){const t=e.split(`
`),i=[],o=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let d=o;d<r;d++){const m=d+1;i.push(`${m===n?">":" "} ${m}: ${t[d]}`)}return i.join(`
`)}const xa=new ke;function Qf(e){rt._getMatrix(xa,rt.workingColorSpace,e);const n=`mat3( ${xa.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(e)){case tr:return[n,"LinearTransferOETF"];case Je:return[n,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ma(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const d=/ERROR: 0:(\d+)/.exec(r);if(d){const m=parseInt(d[1]);return t.toUpperCase()+`

`+r+`

`+Zf(e.getShaderSource(n),m)}else return r}function Jf(e,n){const t=Qf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const jf={[er]:"Linear",[ja]:"Reinhard",[Ja]:"Cineon",[Qa]:"ACESFilmic",[Za]:"AgX",[$a]:"Neutral",[Ka]:"Custom"};function ed(e,n){const t=jf[n];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pn=new He;function td(){rt.getLuminanceCoefficients(Pn);const e=Pn.x.toFixed(4),n=Pn.y.toFixed(4),t=Pn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mn).join(`
`)}function id(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function ad(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=e.getActiveAttrib(n,o),d=r.name;let m=1;r.type===e.FLOAT_MAT2&&(m=2),r.type===e.FLOAT_MAT3&&(m=3),r.type===e.FLOAT_MAT4&&(m=4),t[d]={type:r.type,location:e.getAttribLocation(n,d),locationSize:m}}return t}function mn(e){return e!==""}function Ta(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Aa(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const rd=/^[ \t]*#include +<([\w\d./]+)>/gm;function ri(e){return e.replace(rd,sd)}const od=new Map;function sd(e,n){let t=ye[n];if(t===void 0){const i=od.get(n);if(i!==void 0)t=ye[i],$e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ri(t)}const ld=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ra(e){return e.replace(ld,cd)}function cd(e,n,t,i){let o="";for(let r=parseInt(n);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function ba(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const fd={[Ln]:"SHADOWMAP_TYPE_PCF",[hn]:"SHADOWMAP_TYPE_VSM"};function dd(e){return fd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ud={[xn]:"ENVMAP_TYPE_CUBE",[cn]:"ENVMAP_TYPE_CUBE",[yn]:"ENVMAP_TYPE_CUBE_UV"};function pd(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":ud[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const hd={[cn]:"ENVMAP_MODE_REFRACTION"};function md(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":hd[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _d={[Po]:"ENVMAP_BLENDING_MULTIPLY",[Co]:"ENVMAP_BLENDING_MIX",[bo]:"ENVMAP_BLENDING_ADD"};function gd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":_d[e.combine]||"ENVMAP_BLENDING_NONE"}function vd(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Sd(e,n,t,i){const o=e.getContext(),r=t.defines;let d=t.vertexShader,m=t.fragmentShader;const P=dd(t),v=pd(t),F=md(t),L=gd(t),p=vd(t),S=nd(t),E=id(r),D=o.createProgram();let c,s,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(mn).join(`
`),c.length>0&&(c+=`
`),s=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(mn).join(`
`),s.length>0&&(s+=`
`)):(c=[ba(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+F:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+P:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mn).join(`
`),s=[ba(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.envMap?"#define "+F:"",t.envMap?"#define "+L:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+P:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pt?"#define TONE_MAPPING":"",t.toneMapping!==Pt?ye.tonemapping_pars_fragment:"",t.toneMapping!==Pt?ed("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Jf("linearToOutputTexel",t.outputColorSpace),td(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mn).join(`
`)),d=ri(d),d=Ta(d,t),d=Aa(d,t),m=ri(m),m=Ta(m,t),m=Aa(m,t),d=Ra(d),m=Ra(m),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,c=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,s=["#define varying in",t.glslVersion===ra?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ra?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+s);const A=_+c+d,T=_+s+m,y=Ea(o,o.VERTEX_SHADER,A),x=Ea(o,o.FRAGMENT_SHADER,T);o.attachShader(D,y),o.attachShader(D,x),t.index0AttributeName!==void 0?o.bindAttribLocation(D,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(D,0,"position"),o.linkProgram(D);function U(b){if(e.debug.checkShaderErrors){const H=o.getProgramInfoLog(D)||"",V=o.getShaderInfoLog(y)||"",z=o.getShaderInfoLog(x)||"",K=H.trim(),G=V.trim(),O=z.trim();let ne=!0,re=!0;if(o.getProgramParameter(D,o.LINK_STATUS)===!1)if(ne=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,D,y,x);else{const Te=Ma(o,y,"vertex"),be=Ma(o,x,"fragment");et("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(D,o.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+K+`
`+Te+`
`+be)}else K!==""?$e("WebGLProgram: Program Info Log:",K):(G===""||O==="")&&(re=!1);re&&(b.diagnostics={runnable:ne,programLog:K,vertexShader:{log:G,prefix:c},fragmentShader:{log:O,prefix:s}})}o.deleteShader(y),o.deleteShader(x),f=new wn(o,D),h=ad(o,D)}let f;this.getUniforms=function(){return f===void 0&&U(this),f};let h;this.getAttributes=function(){return h===void 0&&U(this),h};let Z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=o.getProgramParameter(D,Kf)),Z},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(D),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$f++,this.cacheKey=n,this.usedTimes=1,this.program=D,this.vertexShader=y,this.fragmentShader=x,this}let Ed=0;class xd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),d=this._getShaderCacheForMaterial(n);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(r)===!1&&(d.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Md(n),t.set(n,i)),i}}class Md{constructor(n){this.id=Ed++,this.code=n,this.usedTimes=0}}function Td(e,n,t,i,o,r){const d=new To,m=new xd,P=new Set,v=[],F=new Map,L=i.logarithmicDepthBuffer;let p=i.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(f){return P.add(f),f===0?"uv":`uv${f}`}function D(f,h,Z,b,H){const V=b.fog,z=H.geometry,K=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?b.environment:null,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=n.get(f.envMap||K,G),ne=O&&O.mapping===yn?O.image.height:null,re=S[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&$e("WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));const Te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,be=Te!==void 0?Te.length:0;let ue=0;z.morphAttributes.position!==void 0&&(ue=1),z.morphAttributes.normal!==void 0&&(ue=2),z.morphAttributes.color!==void 0&&(ue=3);let Fe,qe,je,q;if(re){const ze=bt[re];Fe=ze.vertexShader,qe=ze.fragmentShader}else Fe=f.vertexShader,qe=f.fragmentShader,m.update(f),je=m.getVertexShaderID(f),q=m.getFragmentShaderID(f);const N=e.getRenderTarget(),Y=e.state.buffers.depth.getReversed(),oe=H.isInstancedMesh===!0,he=H.isBatchedMesh===!0,te=!!f.map,we=!!f.matcap,Ce=!!O,Le=!!f.aoMap,Oe=!!f.lightMap,Pe=!!f.bumpMap,nt=!!f.normalMap,g=!!f.displacementMap,ot=!!f.emissiveMap,We=!!f.metalnessMap,Ze=!!f.roughnessMap,Ee=f.anisotropy>0,u=f.clearcoat>0,a=f.dispersion>0,R=f.iridescence>0,X=f.sheen>0,$=f.transmission>0,W=Ee&&!!f.anisotropyMap,me=u&&!!f.clearcoatMap,ie=u&&!!f.clearcoatNormalMap,Re=u&&!!f.clearcoatRoughnessMap,De=R&&!!f.iridescenceMap,Q=R&&!!f.iridescenceThicknessMap,j=X&&!!f.sheenColorMap,_e=X&&!!f.sheenRoughnessMap,ve=!!f.specularMap,fe=!!f.specularColorMap,Be=!!f.specularIntensityMap,M=$&&!!f.transmissionMap,ae=$&&!!f.thicknessMap,ee=!!f.gradientMap,pe=!!f.alphaMap,J=f.alphaTest>0,k=!!f.alphaHash,ge=!!f.extensions;let Ie=Pt;f.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ie=e.toneMapping);const Qe={shaderID:re,shaderType:f.type,shaderName:f.name,vertexShader:Fe,fragmentShader:qe,defines:f.defines,customVertexShaderID:je,customFragmentShaderID:q,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:he,batchingColor:he&&H._colorsTexture!==null,instancing:oe,instancingColor:oe&&H.instanceColor!==null,instancingMorph:oe&&H.morphTexture!==null,outputColorSpace:N===null?e.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Nn,alphaToCoverage:!!f.alphaToCoverage,map:te,matcap:we,envMap:Ce,envMapMode:Ce&&O.mapping,envMapCubeUVHeight:ne,aoMap:Le,lightMap:Oe,bumpMap:Pe,normalMap:nt,displacementMap:g,emissiveMap:ot,normalMapObjectSpace:nt&&f.normalMapType===So,normalMapTangentSpace:nt&&f.normalMapType===vo,metalnessMap:We,roughnessMap:Ze,anisotropy:Ee,anisotropyMap:W,clearcoat:u,clearcoatMap:me,clearcoatNormalMap:ie,clearcoatRoughnessMap:Re,dispersion:a,iridescence:R,iridescenceMap:De,iridescenceThicknessMap:Q,sheen:X,sheenColorMap:j,sheenRoughnessMap:_e,specularMap:ve,specularColorMap:fe,specularIntensityMap:Be,transmission:$,transmissionMap:M,thicknessMap:ae,gradientMap:ee,opaque:f.transparent===!1&&f.blending===Dn&&f.alphaToCoverage===!1,alphaMap:pe,alphaTest:J,alphaHash:k,combine:f.combine,mapUv:te&&E(f.map.channel),aoMapUv:Le&&E(f.aoMap.channel),lightMapUv:Oe&&E(f.lightMap.channel),bumpMapUv:Pe&&E(f.bumpMap.channel),normalMapUv:nt&&E(f.normalMap.channel),displacementMapUv:g&&E(f.displacementMap.channel),emissiveMapUv:ot&&E(f.emissiveMap.channel),metalnessMapUv:We&&E(f.metalnessMap.channel),roughnessMapUv:Ze&&E(f.roughnessMap.channel),anisotropyMapUv:W&&E(f.anisotropyMap.channel),clearcoatMapUv:me&&E(f.clearcoatMap.channel),clearcoatNormalMapUv:ie&&E(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&E(f.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&E(f.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&E(f.iridescenceThicknessMap.channel),sheenColorMapUv:j&&E(f.sheenColorMap.channel),sheenRoughnessMapUv:_e&&E(f.sheenRoughnessMap.channel),specularMapUv:ve&&E(f.specularMap.channel),specularColorMapUv:fe&&E(f.specularColorMap.channel),specularIntensityMapUv:Be&&E(f.specularIntensityMap.channel),transmissionMapUv:M&&E(f.transmissionMap.channel),thicknessMapUv:ae&&E(f.thicknessMap.channel),alphaMapUv:pe&&E(f.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(nt||Ee),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(te||pe),fog:!!V,useFog:f.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||z.attributes.normal===void 0&&nt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:L,reversedDepthBuffer:Y,skinning:H.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:ue,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&Z.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:te&&f.map.isVideoTexture===!0&&rt.getTransfer(f.map.colorSpace)===Je,decodeVideoTextureEmissive:ot&&f.emissiveMap.isVideoTexture===!0&&rt.getTransfer(f.emissiveMap.colorSpace)===Je,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===xt,flipSided:f.side===St,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ge&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&f.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Qe.vertexUv1s=P.has(1),Qe.vertexUv2s=P.has(2),Qe.vertexUv3s=P.has(3),P.clear(),Qe}function c(f){const h=[];if(f.shaderID?h.push(f.shaderID):(h.push(f.customVertexShaderID),h.push(f.customFragmentShaderID)),f.defines!==void 0)for(const Z in f.defines)h.push(Z),h.push(f.defines[Z]);return f.isRawShaderMaterial===!1&&(s(h,f),_(h,f),h.push(e.outputColorSpace)),h.push(f.customProgramCacheKey),h.join()}function s(f,h){f.push(h.precision),f.push(h.outputColorSpace),f.push(h.envMapMode),f.push(h.envMapCubeUVHeight),f.push(h.mapUv),f.push(h.alphaMapUv),f.push(h.lightMapUv),f.push(h.aoMapUv),f.push(h.bumpMapUv),f.push(h.normalMapUv),f.push(h.displacementMapUv),f.push(h.emissiveMapUv),f.push(h.metalnessMapUv),f.push(h.roughnessMapUv),f.push(h.anisotropyMapUv),f.push(h.clearcoatMapUv),f.push(h.clearcoatNormalMapUv),f.push(h.clearcoatRoughnessMapUv),f.push(h.iridescenceMapUv),f.push(h.iridescenceThicknessMapUv),f.push(h.sheenColorMapUv),f.push(h.sheenRoughnessMapUv),f.push(h.specularMapUv),f.push(h.specularColorMapUv),f.push(h.specularIntensityMapUv),f.push(h.transmissionMapUv),f.push(h.thicknessMapUv),f.push(h.combine),f.push(h.fogExp2),f.push(h.sizeAttenuation),f.push(h.morphTargetsCount),f.push(h.morphAttributeCount),f.push(h.numDirLights),f.push(h.numPointLights),f.push(h.numSpotLights),f.push(h.numSpotLightMaps),f.push(h.numHemiLights),f.push(h.numRectAreaLights),f.push(h.numDirLightShadows),f.push(h.numPointLightShadows),f.push(h.numSpotLightShadows),f.push(h.numSpotLightShadowsWithMaps),f.push(h.numLightProbes),f.push(h.shadowMapType),f.push(h.toneMapping),f.push(h.numClippingPlanes),f.push(h.numClipIntersection),f.push(h.depthPacking)}function _(f,h){d.disableAll(),h.instancing&&d.enable(0),h.instancingColor&&d.enable(1),h.instancingMorph&&d.enable(2),h.matcap&&d.enable(3),h.envMap&&d.enable(4),h.normalMapObjectSpace&&d.enable(5),h.normalMapTangentSpace&&d.enable(6),h.clearcoat&&d.enable(7),h.iridescence&&d.enable(8),h.alphaTest&&d.enable(9),h.vertexColors&&d.enable(10),h.vertexAlphas&&d.enable(11),h.vertexUv1s&&d.enable(12),h.vertexUv2s&&d.enable(13),h.vertexUv3s&&d.enable(14),h.vertexTangents&&d.enable(15),h.anisotropy&&d.enable(16),h.alphaHash&&d.enable(17),h.batching&&d.enable(18),h.dispersion&&d.enable(19),h.batchingColor&&d.enable(20),h.gradientMap&&d.enable(21),f.push(d.mask),d.disableAll(),h.fog&&d.enable(0),h.useFog&&d.enable(1),h.flatShading&&d.enable(2),h.logarithmicDepthBuffer&&d.enable(3),h.reversedDepthBuffer&&d.enable(4),h.skinning&&d.enable(5),h.morphTargets&&d.enable(6),h.morphNormals&&d.enable(7),h.morphColors&&d.enable(8),h.premultipliedAlpha&&d.enable(9),h.shadowMapEnabled&&d.enable(10),h.doubleSided&&d.enable(11),h.flipSided&&d.enable(12),h.useDepthPacking&&d.enable(13),h.dithering&&d.enable(14),h.transmission&&d.enable(15),h.sheen&&d.enable(16),h.opaque&&d.enable(17),h.pointsUvs&&d.enable(18),h.decodeVideoTexture&&d.enable(19),h.decodeVideoTextureEmissive&&d.enable(20),h.alphaToCoverage&&d.enable(21),f.push(d.mask)}function A(f){const h=S[f.type];let Z;if(h){const b=bt[h];Z=go.clone(b.uniforms)}else Z=f.uniforms;return Z}function T(f,h){let Z=F.get(h);return Z!==void 0?++Z.usedTimes:(Z=new Sd(e,h,f,o),v.push(Z),F.set(h,Z)),Z}function y(f){if(--f.usedTimes===0){const h=v.indexOf(f);v[h]=v[v.length-1],v.pop(),F.delete(f.cacheKey),f.destroy()}}function x(f){m.remove(f)}function U(){m.dispose()}return{getParameters:D,getProgramCacheKey:c,getUniforms:A,acquireProgram:T,releaseProgram:y,releaseShaderCache:x,programs:v,dispose:U}}function Ad(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let m=e.get(d);return m===void 0&&(m={},e.set(d,m)),m}function i(d){e.delete(d)}function o(d,m,P){e.get(d)[m]=P}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:r}}function Rd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ca(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Pa(){const e=[];let n=0;const t=[],i=[],o=[];function r(){n=0,t.length=0,i.length=0,o.length=0}function d(p){let S=0;return p.isInstancedMesh&&(S+=2),p.isSkinnedMesh&&(S+=1),S}function m(p,S,E,D,c,s){let _=e[n];return _===void 0?(_={id:p.id,object:p,geometry:S,material:E,materialVariant:d(p),groupOrder:D,renderOrder:p.renderOrder,z:c,group:s},e[n]=_):(_.id=p.id,_.object=p,_.geometry=S,_.material=E,_.materialVariant=d(p),_.groupOrder=D,_.renderOrder=p.renderOrder,_.z=c,_.group=s),n++,_}function P(p,S,E,D,c,s){const _=m(p,S,E,D,c,s);E.transmission>0?i.push(_):E.transparent===!0?o.push(_):t.push(_)}function v(p,S,E,D,c,s){const _=m(p,S,E,D,c,s);E.transmission>0?i.unshift(_):E.transparent===!0?o.unshift(_):t.unshift(_)}function F(p,S){t.length>1&&t.sort(p||Rd),i.length>1&&i.sort(S||Ca),o.length>1&&o.sort(S||Ca)}function L(){for(let p=n,S=e.length;p<S;p++){const E=e[p];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:P,unshift:v,finish:L,sort:F}}function bd(){let e=new WeakMap;function n(i,o){const r=e.get(i);let d;return r===void 0?(d=new Pa,e.set(i,[d])):o>=r.length?(d=new Pa,r.push(d)):d=r[o],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function Cd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new He,color:new tt};break;case"SpotLight":t={position:new He,direction:new He,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new He,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new He,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new He,halfWidth:new He,halfHeight:new He};break}return e[n.id]=t,t}}}function Pd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Ld=0;function Dd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function wd(e){const n=new Cd,t=Pd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)i.probe.push(new He);const o=new He,r=new sn,d=new sn;function m(v){let F=0,L=0,p=0;for(let h=0;h<9;h++)i.probe[h].set(0,0,0);let S=0,E=0,D=0,c=0,s=0,_=0,A=0,T=0,y=0,x=0,U=0;v.sort(Dd);for(let h=0,Z=v.length;h<Z;h++){const b=v[h],H=b.color,V=b.intensity,z=b.distance;let K=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===En?K=b.shadow.map.texture:K=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)F+=H.r*V,L+=H.g*V,p+=H.b*V;else if(b.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(b.sh.coefficients[G],V);U++}else if(b.isDirectionalLight){const G=n.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const O=b.shadow,ne=t.get(b);ne.shadowIntensity=O.intensity,ne.shadowBias=O.bias,ne.shadowNormalBias=O.normalBias,ne.shadowRadius=O.radius,ne.shadowMapSize=O.mapSize,i.directionalShadow[S]=ne,i.directionalShadowMap[S]=K,i.directionalShadowMatrix[S]=b.shadow.matrix,_++}i.directional[S]=G,S++}else if(b.isSpotLight){const G=n.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(H).multiplyScalar(V),G.distance=z,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,i.spot[D]=G;const O=b.shadow;if(b.map&&(i.spotLightMap[y]=b.map,y++,O.updateMatrices(b),b.castShadow&&x++),i.spotLightMatrix[D]=O.matrix,b.castShadow){const ne=t.get(b);ne.shadowIntensity=O.intensity,ne.shadowBias=O.bias,ne.shadowNormalBias=O.normalBias,ne.shadowRadius=O.radius,ne.shadowMapSize=O.mapSize,i.spotShadow[D]=ne,i.spotShadowMap[D]=K,T++}D++}else if(b.isRectAreaLight){const G=n.get(b);G.color.copy(H).multiplyScalar(V),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),i.rectArea[c]=G,c++}else if(b.isPointLight){const G=n.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){const O=b.shadow,ne=t.get(b);ne.shadowIntensity=O.intensity,ne.shadowBias=O.bias,ne.shadowNormalBias=O.normalBias,ne.shadowRadius=O.radius,ne.shadowMapSize=O.mapSize,ne.shadowCameraNear=O.camera.near,ne.shadowCameraFar=O.camera.far,i.pointShadow[E]=ne,i.pointShadowMap[E]=K,i.pointShadowMatrix[E]=b.shadow.matrix,A++}i.point[E]=G,E++}else if(b.isHemisphereLight){const G=n.get(b);G.skyColor.copy(b.color).multiplyScalar(V),G.groundColor.copy(b.groundColor).multiplyScalar(V),i.hemi[s]=G,s++}}c>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2)),i.ambient[0]=F,i.ambient[1]=L,i.ambient[2]=p;const f=i.hash;(f.directionalLength!==S||f.pointLength!==E||f.spotLength!==D||f.rectAreaLength!==c||f.hemiLength!==s||f.numDirectionalShadows!==_||f.numPointShadows!==A||f.numSpotShadows!==T||f.numSpotMaps!==y||f.numLightProbes!==U)&&(i.directional.length=S,i.spot.length=D,i.rectArea.length=c,i.point.length=E,i.hemi.length=s,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=T+y-x,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=U,f.directionalLength=S,f.pointLength=E,f.spotLength=D,f.rectAreaLength=c,f.hemiLength=s,f.numDirectionalShadows=_,f.numPointShadows=A,f.numSpotShadows=T,f.numSpotMaps=y,f.numLightProbes=U,i.version=Ld++)}function P(v,F){let L=0,p=0,S=0,E=0,D=0;const c=F.matrixWorldInverse;for(let s=0,_=v.length;s<_;s++){const A=v[s];if(A.isDirectionalLight){const T=i.directional[L];T.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(c),L++}else if(A.isSpotLight){const T=i.spot[S];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(c),T.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(c),S++}else if(A.isRectAreaLight){const T=i.rectArea[E];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(c),d.identity(),r.copy(A.matrixWorld),r.premultiply(c),d.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(d),T.halfHeight.applyMatrix4(d),E++}else if(A.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(c),p++}else if(A.isHemisphereLight){const T=i.hemi[D];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(c),D++}}}return{setup:m,setupView:P,state:i}}function La(e){const n=new wd(e),t=[],i=[];function o(F){v.camera=F,t.length=0,i.length=0}function r(F){t.push(F)}function d(F){i.push(F)}function m(){n.setup(t)}function P(F){n.setupView(t,F)}const v={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:v,setupLights:m,setupLightsView:P,pushLight:r,pushShadow:d}}function Ud(e){let n=new WeakMap;function t(o,r=0){const d=n.get(o);let m;return d===void 0?(m=new La(e),n.set(o,[m])):r>=d.length?(m=new La(e),d.push(m)):m=d[r],m}function i(){n=new WeakMap}return{get:t,dispose:i}}const Id=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yd=[new He(1,0,0),new He(-1,0,0),new He(0,1,0),new He(0,-1,0),new He(0,0,1),new He(0,0,-1)],Fd=[new He(0,-1,0),new He(0,-1,0),new He(0,0,1),new He(0,0,-1),new He(0,-1,0),new He(0,-1,0)],Da=new sn,pn=new He,jn=new He;function Od(e,n,t){let i=new Na;const o=new mt,r=new mt,d=new ht,m=new $r,P=new Zr,v={},F=t.maxTextureSize,L={[vn]:St,[St]:vn,[xt]:xt},p=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Id,fragmentShader:Nd}),S=p.clone();S.defines.HORIZONTAL_PASS=1;const E=new Mn;E.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new Et(E,p),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ln;let s=this.type;this.render=function(x,U,f){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||x.length===0)return;this.type===Qr&&($e("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ln);const h=e.getRenderTarget(),Z=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),H=e.state;H.setBlending(Nt),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const V=s!==this.type;V&&U.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(K=>K.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,K=x.length;z<K;z++){const G=x[z],O=G.shadow;if(O===void 0){$e("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;o.copy(O.mapSize);const ne=O.getFrameExtents();o.multiply(ne),r.copy(O.mapSize),(o.x>F||o.y>F)&&(o.x>F&&(r.x=Math.floor(F/ne.x),o.x=r.x*ne.x,O.mapSize.x=r.x),o.y>F&&(r.y=Math.floor(F/ne.y),o.y=r.y*ne.y,O.mapSize.y=r.y));const re=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=re,O.map===null||V===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===hn){if(G.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Lt(o.x,o.y,{format:En,type:Xt,minFilter:vt,magFilter:vt,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new Un(o.x,o.y,kt),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=ln,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qt,O.map.depthTexture.magFilter=Qt}else G.isPointLight?(O.map=new ir(o.x),O.map.depthTexture=new Jr(o.x,Jt)):(O.map=new Lt(o.x,o.y),O.map.depthTexture=new Un(o.x,o.y,Jt)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=ln,this.type===Ln?(O.map.depthTexture.compareFunction=re?si:li,O.map.depthTexture.minFilter=vt,O.map.depthTexture.magFilter=vt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qt,O.map.depthTexture.magFilter=Qt);O.camera.updateProjectionMatrix()}const Te=O.map.isWebGLCubeRenderTarget?6:1;for(let be=0;be<Te;be++){if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,be),e.clear();else{be===0&&(e.setRenderTarget(O.map),e.clear());const ue=O.getViewport(be);d.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),H.viewport(d)}if(G.isPointLight){const ue=O.camera,Fe=O.matrix,qe=G.distance||ue.far;qe!==ue.far&&(ue.far=qe,ue.updateProjectionMatrix()),pn.setFromMatrixPosition(G.matrixWorld),ue.position.copy(pn),jn.copy(ue.position),jn.add(yd[be]),ue.up.copy(Fd[be]),ue.lookAt(jn),ue.updateMatrixWorld(),Fe.makeTranslation(-pn.x,-pn.y,-pn.z),Da.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Da,ue.coordinateSystem,ue.reversedDepth)}else O.updateMatrices(G);i=O.getFrustum(),T(U,f,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===hn&&_(O,f),O.needsUpdate=!1}s=this.type,c.needsUpdate=!1,e.setRenderTarget(h,Z,b)};function _(x,U){const f=n.update(D);p.defines.VSM_SAMPLES!==x.blurSamples&&(p.defines.VSM_SAMPLES=x.blurSamples,S.defines.VSM_SAMPLES=x.blurSamples,p.needsUpdate=!0,S.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Lt(o.x,o.y,{format:En,type:Xt})),p.uniforms.shadow_pass.value=x.map.depthTexture,p.uniforms.resolution.value=x.mapSize,p.uniforms.radius.value=x.radius,e.setRenderTarget(x.mapPass),e.clear(),e.renderBufferDirect(U,null,f,p,D,null),S.uniforms.shadow_pass.value=x.mapPass.texture,S.uniforms.resolution.value=x.mapSize,S.uniforms.radius.value=x.radius,e.setRenderTarget(x.map),e.clear(),e.renderBufferDirect(U,null,f,S,D,null)}function A(x,U,f,h){let Z=null;const b=f.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(b!==void 0)Z=b;else if(Z=f.isPointLight===!0?P:m,e.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const H=Z.uuid,V=U.uuid;let z=v[H];z===void 0&&(z={},v[H]=z);let K=z[V];K===void 0&&(K=Z.clone(),z[V]=K,U.addEventListener("dispose",y)),Z=K}if(Z.visible=U.visible,Z.wireframe=U.wireframe,h===hn?Z.side=U.shadowSide!==null?U.shadowSide:U.side:Z.side=U.shadowSide!==null?U.shadowSide:L[U.side],Z.alphaMap=U.alphaMap,Z.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,Z.map=U.map,Z.clipShadows=U.clipShadows,Z.clippingPlanes=U.clippingPlanes,Z.clipIntersection=U.clipIntersection,Z.displacementMap=U.displacementMap,Z.displacementScale=U.displacementScale,Z.displacementBias=U.displacementBias,Z.wireframeLinewidth=U.wireframeLinewidth,Z.linewidth=U.linewidth,f.isPointLight===!0&&Z.isMeshDistanceMaterial===!0){const H=e.properties.get(Z);H.light=f}return Z}function T(x,U,f,h,Z){if(x.visible===!1)return;if(x.layers.test(U.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&Z===hn)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(f.matrixWorldInverse,x.matrixWorld);const V=n.update(x),z=x.material;if(Array.isArray(z)){const K=V.groups;for(let G=0,O=K.length;G<O;G++){const ne=K[G],re=z[ne.materialIndex];if(re&&re.visible){const Te=A(x,re,h,Z);x.onBeforeShadow(e,x,U,f,V,Te,ne),e.renderBufferDirect(f,null,V,Te,x,ne),x.onAfterShadow(e,x,U,f,V,Te,ne)}}}else if(z.visible){const K=A(x,z,h,Z);x.onBeforeShadow(e,x,U,f,V,K,null),e.renderBufferDirect(f,null,V,K,x,null),x.onAfterShadow(e,x,U,f,V,K,null)}}const H=x.children;for(let V=0,z=H.length;V<z;V++)T(H[V],U,f,h,Z)}function y(x){x.target.removeEventListener("dispose",y);for(const f in v){const h=v[f],Z=x.target.uuid;Z in h&&(h[Z].dispose(),delete h[Z])}}}function Bd(e,n){function t(){let M=!1;const ae=new ht;let ee=null;const pe=new ht(0,0,0,0);return{setMask:function(J){ee!==J&&!M&&(e.colorMask(J,J,J,J),ee=J)},setLocked:function(J){M=J},setClear:function(J,k,ge,Ie,Qe){Qe===!0&&(J*=Ie,k*=Ie,ge*=Ie),ae.set(J,k,ge,Ie),pe.equals(ae)===!1&&(e.clearColor(J,k,ge,Ie),pe.copy(ae))},reset:function(){M=!1,ee=null,pe.set(-1,0,0,0)}}}function i(){let M=!1,ae=!1,ee=null,pe=null,J=null;return{setReversed:function(k){if(ae!==k){const ge=n.get("EXT_clip_control");k?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ae=k;const Ie=J;J=null,this.setClear(Ie)}},getReversed:function(){return ae},setTest:function(k){k?N(e.DEPTH_TEST):Y(e.DEPTH_TEST)},setMask:function(k){ee!==k&&!M&&(e.depthMask(k),ee=k)},setFunc:function(k){if(ae&&(k=Do[k]),pe!==k){switch(k){case po:e.depthFunc(e.NEVER);break;case uo:e.depthFunc(e.ALWAYS);break;case fo:e.depthFunc(e.LESS);break;case Mi:e.depthFunc(e.LEQUAL);break;case co:e.depthFunc(e.EQUAL);break;case lo:e.depthFunc(e.GEQUAL);break;case so:e.depthFunc(e.GREATER);break;case oo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=k}},setLocked:function(k){M=k},setClear:function(k){J!==k&&(J=k,ae&&(k=1-k),e.clearDepth(k))},reset:function(){M=!1,ee=null,pe=null,J=null,ae=!1}}}function o(){let M=!1,ae=null,ee=null,pe=null,J=null,k=null,ge=null,Ie=null,Qe=null;return{setTest:function(ze){M||(ze?N(e.STENCIL_TEST):Y(e.STENCIL_TEST))},setMask:function(ze){ae!==ze&&!M&&(e.stencilMask(ze),ae=ze)},setFunc:function(ze,Dt,wt){(ee!==ze||pe!==Dt||J!==wt)&&(e.stencilFunc(ze,Dt,wt),ee=ze,pe=Dt,J=wt)},setOp:function(ze,Dt,wt){(k!==ze||ge!==Dt||Ie!==wt)&&(e.stencilOp(ze,Dt,wt),k=ze,ge=Dt,Ie=wt)},setLocked:function(ze){M=ze},setClear:function(ze){Qe!==ze&&(e.clearStencil(ze),Qe=ze)},reset:function(){M=!1,ae=null,ee=null,pe=null,J=null,k=null,ge=null,Ie=null,Qe=null}}}const r=new t,d=new i,m=new o,P=new WeakMap,v=new WeakMap;let F={},L={},p=new WeakMap,S=[],E=null,D=!1,c=null,s=null,_=null,A=null,T=null,y=null,x=null,U=new tt(0,0,0),f=0,h=!1,Z=null,b=null,H=null,V=null,z=null;const K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,O=0;const ne=e.getParameter(e.VERSION);ne.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(ne)[1]),G=O>=1):ne.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),G=O>=2);let re=null,Te={};const be=e.getParameter(e.SCISSOR_BOX),ue=e.getParameter(e.VIEWPORT),Fe=new ht().fromArray(be),qe=new ht().fromArray(ue);function je(M,ae,ee,pe){const J=new Uint8Array(4),k=e.createTexture();e.bindTexture(M,k),e.texParameteri(M,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(M,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ge=0;ge<ee;ge++)M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY?e.texImage3D(ae,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,J):e.texImage2D(ae+ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,J);return k}const q={};q[e.TEXTURE_2D]=je(e.TEXTURE_2D,e.TEXTURE_2D,1),q[e.TEXTURE_CUBE_MAP]=je(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[e.TEXTURE_2D_ARRAY]=je(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),q[e.TEXTURE_3D]=je(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),d.setClear(1),m.setClear(0),N(e.DEPTH_TEST),d.setFunc(Mi),Pe(!1),nt(ta),N(e.CULL_FACE),Le(Nt);function N(M){F[M]!==!0&&(e.enable(M),F[M]=!0)}function Y(M){F[M]!==!1&&(e.disable(M),F[M]=!1)}function oe(M,ae){return L[M]!==ae?(e.bindFramebuffer(M,ae),L[M]=ae,M===e.DRAW_FRAMEBUFFER&&(L[e.FRAMEBUFFER]=ae),M===e.FRAMEBUFFER&&(L[e.DRAW_FRAMEBUFFER]=ae),!0):!1}function he(M,ae){let ee=S,pe=!1;if(M){ee=p.get(ae),ee===void 0&&(ee=[],p.set(ae,ee));const J=M.textures;if(ee.length!==J.length||ee[0]!==e.COLOR_ATTACHMENT0){for(let k=0,ge=J.length;k<ge;k++)ee[k]=e.COLOR_ATTACHMENT0+k;ee.length=J.length,pe=!0}}else ee[0]!==e.BACK&&(ee[0]=e.BACK,pe=!0);pe&&e.drawBuffers(ee)}function te(M){return E!==M?(e.useProgram(M),E=M,!0):!1}const we={[dn]:e.FUNC_ADD,[Ar]:e.FUNC_SUBTRACT,[Tr]:e.FUNC_REVERSE_SUBTRACT};we[wo]=e.MIN,we[Uo]=e.MAX;const Ce={[Gr]:e.ZERO,[Br]:e.ONE,[Or]:e.SRC_COLOR,[Fr]:e.SRC_ALPHA,[yr]:e.SRC_ALPHA_SATURATE,[Nr]:e.DST_COLOR,[Ir]:e.DST_ALPHA,[Ur]:e.ONE_MINUS_SRC_COLOR,[wr]:e.ONE_MINUS_SRC_ALPHA,[Dr]:e.ONE_MINUS_DST_COLOR,[Lr]:e.ONE_MINUS_DST_ALPHA,[Pr]:e.CONSTANT_COLOR,[Cr]:e.ONE_MINUS_CONSTANT_COLOR,[br]:e.CONSTANT_ALPHA,[Rr]:e.ONE_MINUS_CONSTANT_ALPHA};function Le(M,ae,ee,pe,J,k,ge,Ie,Qe,ze){if(M===Nt){D===!0&&(Y(e.BLEND),D=!1);return}if(D===!1&&(N(e.BLEND),D=!0),M!==_o){if(M!==c||ze!==h){if((s!==dn||T!==dn)&&(e.blendEquation(e.FUNC_ADD),s=dn,T=dn),ze)switch(M){case Dn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ni:e.blendFunc(e.ONE,e.ONE);break;case ia:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case na:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:et("WebGLState: Invalid blending: ",M);break}else switch(M){case Dn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ni:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ia:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case na:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",M);break}_=null,A=null,y=null,x=null,U.set(0,0,0),f=0,c=M,h=ze}return}J=J||ae,k=k||ee,ge=ge||pe,(ae!==s||J!==T)&&(e.blendEquationSeparate(we[ae],we[J]),s=ae,T=J),(ee!==_||pe!==A||k!==y||ge!==x)&&(e.blendFuncSeparate(Ce[ee],Ce[pe],Ce[k],Ce[ge]),_=ee,A=pe,y=k,x=ge),(Ie.equals(U)===!1||Qe!==f)&&(e.blendColor(Ie.r,Ie.g,Ie.b,Qe),U.copy(Ie),f=Qe),c=M,h=!1}function Oe(M,ae){M.side===xt?Y(e.CULL_FACE):N(e.CULL_FACE);let ee=M.side===St;ae&&(ee=!ee),Pe(ee),M.blending===Dn&&M.transparent===!1?Le(Nt):Le(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),d.setFunc(M.depthFunc),d.setTest(M.depthTest),d.setMask(M.depthWrite),r.setMask(M.colorWrite);const pe=M.stencilWrite;m.setTest(pe),pe&&(m.setMask(M.stencilWriteMask),m.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),m.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),ot(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):Y(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(M){Z!==M&&(M?e.frontFace(e.CW):e.frontFace(e.CCW),Z=M)}function nt(M){M!==ho?(N(e.CULL_FACE),M!==b&&(M===ta?e.cullFace(e.BACK):M===mo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Y(e.CULL_FACE),b=M}function g(M){M!==H&&(G&&e.lineWidth(M),H=M)}function ot(M,ae,ee){M?(N(e.POLYGON_OFFSET_FILL),(V!==ae||z!==ee)&&(V=ae,z=ee,d.getReversed()&&(ae=-ae),e.polygonOffset(ae,ee))):Y(e.POLYGON_OFFSET_FILL)}function We(M){M?N(e.SCISSOR_TEST):Y(e.SCISSOR_TEST)}function Ze(M){M===void 0&&(M=e.TEXTURE0+K-1),re!==M&&(e.activeTexture(M),re=M)}function Ee(M,ae,ee){ee===void 0&&(re===null?ee=e.TEXTURE0+K-1:ee=re);let pe=Te[ee];pe===void 0&&(pe={type:void 0,texture:void 0},Te[ee]=pe),(pe.type!==M||pe.texture!==ae)&&(re!==ee&&(e.activeTexture(ee),re=ee),e.bindTexture(M,ae||q[M]),pe.type=M,pe.texture=ae)}function u(){const M=Te[re];M!==void 0&&M.type!==void 0&&(e.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function a(){try{e.compressedTexImage2D(...arguments)}catch(M){et("WebGLState:",M)}}function R(){try{e.compressedTexImage3D(...arguments)}catch(M){et("WebGLState:",M)}}function X(){try{e.texSubImage2D(...arguments)}catch(M){et("WebGLState:",M)}}function $(){try{e.texSubImage3D(...arguments)}catch(M){et("WebGLState:",M)}}function W(){try{e.compressedTexSubImage2D(...arguments)}catch(M){et("WebGLState:",M)}}function me(){try{e.compressedTexSubImage3D(...arguments)}catch(M){et("WebGLState:",M)}}function ie(){try{e.texStorage2D(...arguments)}catch(M){et("WebGLState:",M)}}function Re(){try{e.texStorage3D(...arguments)}catch(M){et("WebGLState:",M)}}function De(){try{e.texImage2D(...arguments)}catch(M){et("WebGLState:",M)}}function Q(){try{e.texImage3D(...arguments)}catch(M){et("WebGLState:",M)}}function j(M){Fe.equals(M)===!1&&(e.scissor(M.x,M.y,M.z,M.w),Fe.copy(M))}function _e(M){qe.equals(M)===!1&&(e.viewport(M.x,M.y,M.z,M.w),qe.copy(M))}function ve(M,ae){let ee=v.get(ae);ee===void 0&&(ee=new WeakMap,v.set(ae,ee));let pe=ee.get(M);pe===void 0&&(pe=e.getUniformBlockIndex(ae,M.name),ee.set(M,pe))}function fe(M,ae){const pe=v.get(ae).get(M);P.get(ae)!==pe&&(e.uniformBlockBinding(ae,pe,M.__bindingPointIndex),P.set(ae,pe))}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),F={},re=null,Te={},L={},p=new WeakMap,S=[],E=null,D=!1,c=null,s=null,_=null,A=null,T=null,y=null,x=null,U=new tt(0,0,0),f=0,h=!1,Z=null,b=null,H=null,V=null,z=null,Fe.set(0,0,e.canvas.width,e.canvas.height),qe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),d.reset(),m.reset()}return{buffers:{color:r,depth:d,stencil:m},enable:N,disable:Y,bindFramebuffer:oe,drawBuffers:he,useProgram:te,setBlending:Le,setMaterial:Oe,setFlipSided:Pe,setCullFace:nt,setLineWidth:g,setPolygonOffset:ot,setScissorTest:We,activeTexture:Ze,bindTexture:Ee,unbindTexture:u,compressedTexImage2D:a,compressedTexImage3D:R,texImage2D:De,texImage3D:Q,updateUBOMapping:ve,uniformBlockBinding:fe,texStorage2D:ie,texStorage3D:Re,texSubImage2D:X,texSubImage3D:$,compressedTexSubImage2D:W,compressedTexSubImage3D:me,scissor:j,viewport:_e,reset:Be}}function Gd(e,n,t,i,o,r,d){const m=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,P=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new mt,F=new WeakMap;let L;const p=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(u,a){return S?new OffscreenCanvas(u,a):Ro("canvas")}function D(u,a,R){let X=1;const $=Ee(u);if(($.width>R||$.height>R)&&(X=R/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const W=Math.floor(X*$.width),me=Math.floor(X*$.height);L===void 0&&(L=E(W,me));const ie=a?E(W,me):L;return ie.width=W,ie.height=me,ie.getContext("2d").drawImage(u,0,0,W,me),$e("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+W+"x"+me+")."),ie}else return"data"in u&&$e("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),u;return u}function c(u){return u.generateMipmaps}function s(u){e.generateMipmap(u)}function _(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(u,a,R,X,$=!1){if(u!==null){if(e[u]!==void 0)return e[u];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let W=a;if(a===e.RED&&(R===e.FLOAT&&(W=e.R32F),R===e.HALF_FLOAT&&(W=e.R16F),R===e.UNSIGNED_BYTE&&(W=e.R8)),a===e.RED_INTEGER&&(R===e.UNSIGNED_BYTE&&(W=e.R8UI),R===e.UNSIGNED_SHORT&&(W=e.R16UI),R===e.UNSIGNED_INT&&(W=e.R32UI),R===e.BYTE&&(W=e.R8I),R===e.SHORT&&(W=e.R16I),R===e.INT&&(W=e.R32I)),a===e.RG&&(R===e.FLOAT&&(W=e.RG32F),R===e.HALF_FLOAT&&(W=e.RG16F),R===e.UNSIGNED_BYTE&&(W=e.RG8)),a===e.RG_INTEGER&&(R===e.UNSIGNED_BYTE&&(W=e.RG8UI),R===e.UNSIGNED_SHORT&&(W=e.RG16UI),R===e.UNSIGNED_INT&&(W=e.RG32UI),R===e.BYTE&&(W=e.RG8I),R===e.SHORT&&(W=e.RG16I),R===e.INT&&(W=e.RG32I)),a===e.RGB_INTEGER&&(R===e.UNSIGNED_BYTE&&(W=e.RGB8UI),R===e.UNSIGNED_SHORT&&(W=e.RGB16UI),R===e.UNSIGNED_INT&&(W=e.RGB32UI),R===e.BYTE&&(W=e.RGB8I),R===e.SHORT&&(W=e.RGB16I),R===e.INT&&(W=e.RGB32I)),a===e.RGBA_INTEGER&&(R===e.UNSIGNED_BYTE&&(W=e.RGBA8UI),R===e.UNSIGNED_SHORT&&(W=e.RGBA16UI),R===e.UNSIGNED_INT&&(W=e.RGBA32UI),R===e.BYTE&&(W=e.RGBA8I),R===e.SHORT&&(W=e.RGBA16I),R===e.INT&&(W=e.RGBA32I)),a===e.RGB&&(R===e.UNSIGNED_INT_5_9_9_9_REV&&(W=e.RGB9_E5),R===e.UNSIGNED_INT_10F_11F_11F_REV&&(W=e.R11F_G11F_B10F)),a===e.RGBA){const me=$?tr:rt.getTransfer(X);R===e.FLOAT&&(W=e.RGBA32F),R===e.HALF_FLOAT&&(W=e.RGBA16F),R===e.UNSIGNED_BYTE&&(W=me===Je?e.SRGB8_ALPHA8:e.RGBA8),R===e.UNSIGNED_SHORT_4_4_4_4&&(W=e.RGBA4),R===e.UNSIGNED_SHORT_5_5_5_1&&(W=e.RGB5_A1)}return(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)&&n.get("EXT_color_buffer_float"),W}function T(u,a){let R;return u?a===null||a===Jt||a===Sn?R=e.DEPTH24_STENCIL8:a===kt?R=e.DEPTH32F_STENCIL8:a===In&&(R=e.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===Jt||a===Sn?R=e.DEPTH_COMPONENT24:a===kt?R=e.DEPTH_COMPONENT32F:a===In&&(R=e.DEPTH_COMPONENT16),R}function y(u,a){return c(u)===!0||u.isFramebufferTexture&&u.minFilter!==Qt&&u.minFilter!==vt?Math.log2(Math.max(a.width,a.height))+1:u.mipmaps!==void 0&&u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?a.mipmaps.length:1}function x(u){const a=u.target;a.removeEventListener("dispose",x),f(a),a.isVideoTexture&&F.delete(a)}function U(u){const a=u.target;a.removeEventListener("dispose",U),Z(a)}function f(u){const a=i.get(u);if(a.__webglInit===void 0)return;const R=u.source,X=p.get(R);if(X){const $=X[a.__cacheKey];$.usedTimes--,$.usedTimes===0&&h(u),Object.keys(X).length===0&&p.delete(R)}i.remove(u)}function h(u){const a=i.get(u);e.deleteTexture(a.__webglTexture);const R=u.source,X=p.get(R);delete X[a.__cacheKey],d.memory.textures--}function Z(u){const a=i.get(u);if(u.depthTexture&&(u.depthTexture.dispose(),i.remove(u.depthTexture)),u.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(a.__webglFramebuffer[X]))for(let $=0;$<a.__webglFramebuffer[X].length;$++)e.deleteFramebuffer(a.__webglFramebuffer[X][$]);else e.deleteFramebuffer(a.__webglFramebuffer[X]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[X])}else{if(Array.isArray(a.__webglFramebuffer))for(let X=0;X<a.__webglFramebuffer.length;X++)e.deleteFramebuffer(a.__webglFramebuffer[X]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let X=0;X<a.__webglColorRenderbuffer.length;X++)a.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[X]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const R=u.textures;for(let X=0,$=R.length;X<$;X++){const W=i.get(R[X]);W.__webglTexture&&(e.deleteTexture(W.__webglTexture),d.memory.textures--),i.remove(R[X])}i.remove(u)}let b=0;function H(){b=0}function V(){const u=b;return u>=o.maxTextures&&$e("WebGLTextures: Trying to use "+u+" texture units while this GPU supports only "+o.maxTextures),b+=1,u}function z(u){const a=[];return a.push(u.wrapS),a.push(u.wrapT),a.push(u.wrapR||0),a.push(u.magFilter),a.push(u.minFilter),a.push(u.anisotropy),a.push(u.internalFormat),a.push(u.format),a.push(u.type),a.push(u.generateMipmaps),a.push(u.premultiplyAlpha),a.push(u.flipY),a.push(u.unpackAlignment),a.push(u.colorSpace),a.join()}function K(u,a){const R=i.get(u);if(u.isVideoTexture&&We(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&R.__version!==u.version){const X=u.image;if(X===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{q(R,u,a);return}}else u.isExternalTexture&&(R.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,R.__webglTexture,e.TEXTURE0+a)}function G(u,a){const R=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&R.__version!==u.version){q(R,u,a);return}else u.isExternalTexture&&(R.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,R.__webglTexture,e.TEXTURE0+a)}function O(u,a){const R=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&R.__version!==u.version){q(R,u,a);return}t.bindTexture(e.TEXTURE_3D,R.__webglTexture,e.TEXTURE0+a)}function ne(u,a){const R=i.get(u);if(u.isCubeDepthTexture!==!0&&u.version>0&&R.__version!==u.version){N(R,u,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+a)}const re={[Fa]:e.REPEAT,[ti]:e.CLAMP_TO_EDGE,[Hr]:e.MIRRORED_REPEAT},Te={[Qt]:e.NEAREST,[Vr]:e.NEAREST_MIPMAP_NEAREST,[bn]:e.NEAREST_MIPMAP_LINEAR,[vt]:e.LINEAR,[Vn]:e.LINEAR_MIPMAP_NEAREST,[an]:e.LINEAR_MIPMAP_LINEAR},be={[qr]:e.NEVER,[Yr]:e.ALWAYS,[Xr]:e.LESS,[li]:e.LEQUAL,[zr]:e.EQUAL,[si]:e.GEQUAL,[Wr]:e.GREATER,[kr]:e.NOTEQUAL};function ue(u,a){if(a.type===kt&&n.has("OES_texture_float_linear")===!1&&(a.magFilter===vt||a.magFilter===Vn||a.magFilter===bn||a.magFilter===an||a.minFilter===vt||a.minFilter===Vn||a.minFilter===bn||a.minFilter===an)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(u,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,re[a.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,Te[a.magFilter]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,Te[a.minFilter]),a.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,be[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===Qt||a.minFilter!==bn&&a.minFilter!==an||a.type===kt&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const R=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,o.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function Fe(u,a){let R=!1;u.__webglInit===void 0&&(u.__webglInit=!0,a.addEventListener("dispose",x));const X=a.source;let $=p.get(X);$===void 0&&($={},p.set(X,$));const W=z(a);if(W!==u.__cacheKey){$[W]===void 0&&($[W]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,R=!0),$[W].usedTimes++;const me=$[u.__cacheKey];me!==void 0&&($[u.__cacheKey].usedTimes--,me.usedTimes===0&&h(a)),u.__cacheKey=W,u.__webglTexture=$[W].texture}return R}function qe(u,a,R){return Math.floor(Math.floor(u/R)/a)}function je(u,a,R,X){const W=u.updateRanges;if(W.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,R,X,a.data);else{W.sort((Q,j)=>Q.start-j.start);let me=0;for(let Q=1;Q<W.length;Q++){const j=W[me],_e=W[Q],ve=j.start+j.count,fe=qe(_e.start,a.width,4),Be=qe(j.start,a.width,4);_e.start<=ve+1&&fe===Be&&qe(_e.start+_e.count-1,a.width,4)===fe?j.count=Math.max(j.count,_e.start+_e.count-j.start):(++me,W[me]=_e)}W.length=me+1;const ie=e.getParameter(e.UNPACK_ROW_LENGTH),Re=e.getParameter(e.UNPACK_SKIP_PIXELS),De=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let Q=0,j=W.length;Q<j;Q++){const _e=W[Q],ve=Math.floor(_e.start/4),fe=Math.ceil(_e.count/4),Be=ve%a.width,M=Math.floor(ve/a.width),ae=fe,ee=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Be),e.pixelStorei(e.UNPACK_SKIP_ROWS,M),t.texSubImage2D(e.TEXTURE_2D,0,Be,M,ae,ee,R,X,a.data)}u.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ie),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Re),e.pixelStorei(e.UNPACK_SKIP_ROWS,De)}}function q(u,a,R){let X=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(X=e.TEXTURE_3D);const $=Fe(u,a),W=a.source;t.bindTexture(X,u.__webglTexture,e.TEXTURE0+R);const me=i.get(W);if(W.version!==me.__version||$===!0){t.activeTexture(e.TEXTURE0+R);const ie=rt.getPrimaries(rt.workingColorSpace),Re=a.colorSpace===nn?null:rt.getPrimaries(a.colorSpace),De=a.colorSpace===nn||ie===Re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Q=D(a.image,!1,o.maxTextureSize);Q=Ze(a,Q);const j=r.convert(a.format,a.colorSpace),_e=r.convert(a.type);let ve=A(a.internalFormat,j,_e,a.colorSpace,a.isVideoTexture);ue(X,a);let fe;const Be=a.mipmaps,M=a.isVideoTexture!==!0,ae=me.__version===void 0||$===!0,ee=W.dataReady,pe=y(a,Q);if(a.isDepthTexture)ve=T(a.format===rn,a.type),ae&&(M?t.texStorage2D(e.TEXTURE_2D,1,ve,Q.width,Q.height):t.texImage2D(e.TEXTURE_2D,0,ve,Q.width,Q.height,0,j,_e,null));else if(a.isDataTexture)if(Be.length>0){M&&ae&&t.texStorage2D(e.TEXTURE_2D,pe,ve,Be[0].width,Be[0].height);for(let J=0,k=Be.length;J<k;J++)fe=Be[J],M?ee&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,fe.width,fe.height,j,_e,fe.data):t.texImage2D(e.TEXTURE_2D,J,ve,fe.width,fe.height,0,j,_e,fe.data);a.generateMipmaps=!1}else M?(ae&&t.texStorage2D(e.TEXTURE_2D,pe,ve,Q.width,Q.height),ee&&je(a,Q,j,_e)):t.texImage2D(e.TEXTURE_2D,0,ve,Q.width,Q.height,0,j,_e,Q.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){M&&ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,pe,ve,Be[0].width,Be[0].height,Q.depth);for(let J=0,k=Be.length;J<k;J++)if(fe=Be[J],a.format!==It)if(j!==null)if(M){if(ee)if(a.layerUpdates.size>0){const ge=aa(fe.width,fe.height,a.format,a.type);for(const Ie of a.layerUpdates){const Qe=fe.data.subarray(Ie*ge/fe.data.BYTES_PER_ELEMENT,(Ie+1)*ge/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,Ie,fe.width,fe.height,1,j,Qe)}a.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,fe.width,fe.height,Q.depth,j,fe.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,ve,fe.width,fe.height,Q.depth,0,fe.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else M?ee&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,fe.width,fe.height,Q.depth,j,_e,fe.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,ve,fe.width,fe.height,Q.depth,0,j,_e,fe.data)}else{M&&ae&&t.texStorage2D(e.TEXTURE_2D,pe,ve,Be[0].width,Be[0].height);for(let J=0,k=Be.length;J<k;J++)fe=Be[J],a.format!==It?j!==null?M?ee&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,fe.width,fe.height,j,fe.data):t.compressedTexImage2D(e.TEXTURE_2D,J,ve,fe.width,fe.height,0,fe.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):M?ee&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,fe.width,fe.height,j,_e,fe.data):t.texImage2D(e.TEXTURE_2D,J,ve,fe.width,fe.height,0,j,_e,fe.data)}else if(a.isDataArrayTexture)if(M){if(ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,pe,ve,Q.width,Q.height,Q.depth),ee)if(a.layerUpdates.size>0){const J=aa(Q.width,Q.height,a.format,a.type);for(const k of a.layerUpdates){const ge=Q.data.subarray(k*J/Q.data.BYTES_PER_ELEMENT,(k+1)*J/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,k,Q.width,Q.height,1,j,_e,ge)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,j,_e,Q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ve,Q.width,Q.height,Q.depth,0,j,_e,Q.data);else if(a.isData3DTexture)M?(ae&&t.texStorage3D(e.TEXTURE_3D,pe,ve,Q.width,Q.height,Q.depth),ee&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,j,_e,Q.data)):t.texImage3D(e.TEXTURE_3D,0,ve,Q.width,Q.height,Q.depth,0,j,_e,Q.data);else if(a.isFramebufferTexture){if(ae)if(M)t.texStorage2D(e.TEXTURE_2D,pe,ve,Q.width,Q.height);else{let J=Q.width,k=Q.height;for(let ge=0;ge<pe;ge++)t.texImage2D(e.TEXTURE_2D,ge,ve,J,k,0,j,_e,null),J>>=1,k>>=1}}else if(Be.length>0){if(M&&ae){const J=Ee(Be[0]);t.texStorage2D(e.TEXTURE_2D,pe,ve,J.width,J.height)}for(let J=0,k=Be.length;J<k;J++)fe=Be[J],M?ee&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,j,_e,fe):t.texImage2D(e.TEXTURE_2D,J,ve,j,_e,fe);a.generateMipmaps=!1}else if(M){if(ae){const J=Ee(Q);t.texStorage2D(e.TEXTURE_2D,pe,ve,J.width,J.height)}ee&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,j,_e,Q)}else t.texImage2D(e.TEXTURE_2D,0,ve,j,_e,Q);c(a)&&s(X),me.__version=W.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function N(u,a,R){if(a.image.length!==6)return;const X=Fe(u,a),$=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+R);const W=i.get($);if($.version!==W.__version||X===!0){t.activeTexture(e.TEXTURE0+R);const me=rt.getPrimaries(rt.workingColorSpace),ie=a.colorSpace===nn?null:rt.getPrimaries(a.colorSpace),Re=a.colorSpace===nn||me===ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const De=a.isCompressedTexture||a.image[0].isCompressedTexture,Q=a.image[0]&&a.image[0].isDataTexture,j=[];for(let k=0;k<6;k++)!De&&!Q?j[k]=D(a.image[k],!0,o.maxCubemapSize):j[k]=Q?a.image[k].image:a.image[k],j[k]=Ze(a,j[k]);const _e=j[0],ve=r.convert(a.format,a.colorSpace),fe=r.convert(a.type),Be=A(a.internalFormat,ve,fe,a.colorSpace),M=a.isVideoTexture!==!0,ae=W.__version===void 0||X===!0,ee=$.dataReady;let pe=y(a,_e);ue(e.TEXTURE_CUBE_MAP,a);let J;if(De){M&&ae&&t.texStorage2D(e.TEXTURE_CUBE_MAP,pe,Be,_e.width,_e.height);for(let k=0;k<6;k++){J=j[k].mipmaps;for(let ge=0;ge<J.length;ge++){const Ie=J[ge];a.format!==It?ve!==null?M?ee&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge,0,0,Ie.width,Ie.height,ve,Ie.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge,Be,Ie.width,Ie.height,0,Ie.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):M?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge,0,0,Ie.width,Ie.height,ve,fe,Ie.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge,Be,Ie.width,Ie.height,0,ve,fe,Ie.data)}}}else{if(J=a.mipmaps,M&&ae){J.length>0&&pe++;const k=Ee(j[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,pe,Be,k.width,k.height)}for(let k=0;k<6;k++)if(Q){M?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,j[k].width,j[k].height,ve,fe,j[k].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Be,j[k].width,j[k].height,0,ve,fe,j[k].data);for(let ge=0;ge<J.length;ge++){const Qe=J[ge].image[k].image;M?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge+1,0,0,Qe.width,Qe.height,ve,fe,Qe.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge+1,Be,Qe.width,Qe.height,0,ve,fe,Qe.data)}}else{M?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,ve,fe,j[k]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Be,ve,fe,j[k]);for(let ge=0;ge<J.length;ge++){const Ie=J[ge];M?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge+1,0,0,ve,fe,Ie.image[k]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge+1,Be,ve,fe,Ie.image[k])}}}c(a)&&s(e.TEXTURE_CUBE_MAP),W.__version=$.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function Y(u,a,R,X,$,W){const me=r.convert(R.format,R.colorSpace),ie=r.convert(R.type),Re=A(R.internalFormat,me,ie,R.colorSpace),De=i.get(a),Q=i.get(R);if(Q.__renderTarget=a,!De.__hasExternalTextures){const j=Math.max(1,a.width>>W),_e=Math.max(1,a.height>>W);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,W,Re,j,_e,a.depth,0,me,ie,null):t.texImage2D($,W,Re,j,_e,0,me,ie,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),ot(a)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,$,Q.__webglTexture,0,g(a)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,$,Q.__webglTexture,W),t.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(u,a,R){if(e.bindRenderbuffer(e.RENDERBUFFER,u),a.depthBuffer){const X=a.depthTexture,$=X&&X.isDepthTexture?X.type:null,W=T(a.stencilBuffer,$),me=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(a)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,g(a),W,a.width,a.height):R?e.renderbufferStorageMultisample(e.RENDERBUFFER,g(a),W,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,W,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,me,e.RENDERBUFFER,u)}else{const X=a.textures;for(let $=0;$<X.length;$++){const W=X[$],me=r.convert(W.format,W.colorSpace),ie=r.convert(W.type),Re=A(W.internalFormat,me,ie,W.colorSpace);ot(a)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,g(a),Re,a.width,a.height):R?e.renderbufferStorageMultisample(e.RENDERBUFFER,g(a),Re,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,Re,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(u,a,R){const X=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(a.depthTexture);if($.__renderTarget=a,(!$.__webglTexture||a.depthTexture.image.width!==a.width||a.depthTexture.image.height!==a.height)&&(a.depthTexture.image.width=a.width,a.depthTexture.image.height=a.height,a.depthTexture.needsUpdate=!0),X){if($.__webglInit===void 0&&($.__webglInit=!0,a.depthTexture.addEventListener("dispose",x)),$.__webglTexture===void 0){$.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),ue(e.TEXTURE_CUBE_MAP,a.depthTexture);const De=r.convert(a.depthTexture.format),Q=r.convert(a.depthTexture.type);let j;a.depthTexture.format===ln?j=e.DEPTH_COMPONENT24:a.depthTexture.format===rn&&(j=e.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,j,a.width,a.height,0,De,Q,null)}}else K(a.depthTexture,0);const W=$.__webglTexture,me=g(a),ie=X?e.TEXTURE_CUBE_MAP_POSITIVE_X+R:e.TEXTURE_2D,Re=a.depthTexture.format===rn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===ln)ot(a)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Re,ie,W,0,me):e.framebufferTexture2D(e.FRAMEBUFFER,Re,ie,W,0);else if(a.depthTexture.format===rn)ot(a)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Re,ie,W,0,me):e.framebufferTexture2D(e.FRAMEBUFFER,Re,ie,W,0);else throw new Error("Unknown depthTexture format")}function te(u){const a=i.get(u),R=u.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==u.depthTexture){const X=u.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),X){const $=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),a.__depthDisposeCallback=$}a.__boundDepthTexture=X}if(u.depthTexture&&!a.__autoAllocateDepthBuffer)if(R)for(let X=0;X<6;X++)he(a.__webglFramebuffer[X],u,X);else{const X=u.texture.mipmaps;X&&X.length>0?he(a.__webglFramebuffer[0],u,0):he(a.__webglFramebuffer,u,0)}else if(R){a.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[X]),a.__webglDepthbuffer[X]===void 0)a.__webglDepthbuffer[X]=e.createRenderbuffer(),oe(a.__webglDepthbuffer[X],u,!1);else{const $=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=a.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,W)}}else{const X=u.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),oe(a.__webglDepthbuffer,u,!1);else{const $=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,W)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function we(u,a,R){const X=i.get(u);a!==void 0&&Y(X.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),R!==void 0&&te(u)}function Ce(u){const a=u.texture,R=i.get(u),X=i.get(a);u.addEventListener("dispose",U);const $=u.textures,W=u.isWebGLCubeRenderTarget===!0,me=$.length>1;if(me||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=a.version,d.memory.textures++),W){R.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(a.mipmaps&&a.mipmaps.length>0){R.__webglFramebuffer[ie]=[];for(let Re=0;Re<a.mipmaps.length;Re++)R.__webglFramebuffer[ie][Re]=e.createFramebuffer()}else R.__webglFramebuffer[ie]=e.createFramebuffer()}else{if(a.mipmaps&&a.mipmaps.length>0){R.__webglFramebuffer=[];for(let ie=0;ie<a.mipmaps.length;ie++)R.__webglFramebuffer[ie]=e.createFramebuffer()}else R.__webglFramebuffer=e.createFramebuffer();if(me)for(let ie=0,Re=$.length;ie<Re;ie++){const De=i.get($[ie]);De.__webglTexture===void 0&&(De.__webglTexture=e.createTexture(),d.memory.textures++)}if(u.samples>0&&ot(u)===!1){R.__webglMultisampledFramebuffer=e.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let ie=0;ie<$.length;ie++){const Re=$[ie];R.__webglColorRenderbuffer[ie]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,R.__webglColorRenderbuffer[ie]);const De=r.convert(Re.format,Re.colorSpace),Q=r.convert(Re.type),j=A(Re.internalFormat,De,Q,Re.colorSpace,u.isXRRenderTarget===!0),_e=g(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,_e,j,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,R.__webglColorRenderbuffer[ie])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(R.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(R.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(W){t.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),ue(e.TEXTURE_CUBE_MAP,a);for(let ie=0;ie<6;ie++)if(a.mipmaps&&a.mipmaps.length>0)for(let Re=0;Re<a.mipmaps.length;Re++)Y(R.__webglFramebuffer[ie][Re],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re);else Y(R.__webglFramebuffer[ie],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);c(a)&&s(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let ie=0,Re=$.length;ie<Re;ie++){const De=$[ie],Q=i.get(De);let j=e.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(j=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(j,Q.__webglTexture),ue(j,De),Y(R.__webglFramebuffer,u,De,e.COLOR_ATTACHMENT0+ie,j,0),c(De)&&s(j)}t.unbindTexture()}else{let ie=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(ie=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),ue(ie,a),a.mipmaps&&a.mipmaps.length>0)for(let Re=0;Re<a.mipmaps.length;Re++)Y(R.__webglFramebuffer[Re],u,a,e.COLOR_ATTACHMENT0,ie,Re);else Y(R.__webglFramebuffer,u,a,e.COLOR_ATTACHMENT0,ie,0);c(a)&&s(ie),t.unbindTexture()}u.depthBuffer&&te(u)}function Le(u){const a=u.textures;for(let R=0,X=a.length;R<X;R++){const $=a[R];if(c($)){const W=_(u),me=i.get($).__webglTexture;t.bindTexture(W,me),s(W),t.unbindTexture()}}}const Oe=[],Pe=[];function nt(u){if(u.samples>0){if(ot(u)===!1){const a=u.textures,R=u.width,X=u.height;let $=e.COLOR_BUFFER_BIT;const W=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=i.get(u),ie=a.length>1;if(ie)for(let De=0;De<a.length;De++)t.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);const Re=u.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let De=0;De<a.length;De++){if(u.resolveDepthBuffer&&(u.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),ie){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,me.__webglColorRenderbuffer[De]);const Q=i.get(a[De]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Q,0)}e.blitFramebuffer(0,0,R,X,0,0,R,X,$,e.NEAREST),P===!0&&(Oe.length=0,Pe.length=0,Oe.push(e.COLOR_ATTACHMENT0+De),u.depthBuffer&&u.resolveDepthBuffer===!1&&(Oe.push(W),Pe.push(W),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Pe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ie)for(let De=0;De<a.length;De++){t.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.RENDERBUFFER,me.__webglColorRenderbuffer[De]);const Q=i.get(a[De]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.TEXTURE_2D,Q,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.resolveDepthBuffer===!1&&P){const a=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function g(u){return Math.min(o.maxSamples,u.samples)}function ot(u){const a=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function We(u){const a=d.render.frame;F.get(u)!==a&&(F.set(u,a),u.update())}function Ze(u,a){const R=u.colorSpace,X=u.format,$=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||R!==Nn&&R!==nn&&(rt.getTransfer(R)===Je?(X!==It||$!==Ct)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",R)),a}function Ee(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(v.width=u.naturalWidth||u.width,v.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(v.width=u.displayWidth,v.height=u.displayHeight):(v.width=u.width,v.height=u.height),v}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=O,this.setTextureCube=ne,this.rebindTextures=we,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=ot,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Hd(e,n){function t(i,o=nn){let r;const d=rt.getTransfer(o);if(i===Ct)return e.UNSIGNED_BYTE;if(i===Ha)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Va)return e.UNSIGNED_SHORT_5_5_5_1;if(i===jr)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===eo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===to)return e.BYTE;if(i===no)return e.SHORT;if(i===In)return e.UNSIGNED_SHORT;if(i===Wa)return e.INT;if(i===Jt)return e.UNSIGNED_INT;if(i===kt)return e.FLOAT;if(i===Xt)return e.HALF_FLOAT;if(i===io)return e.ALPHA;if(i===ao)return e.RGB;if(i===It)return e.RGBA;if(i===ln)return e.DEPTH_COMPONENT;if(i===rn)return e.DEPTH_STENCIL;if(i===ro)return e.RED;if(i===Ga)return e.RED_INTEGER;if(i===En)return e.RG;if(i===Ba)return e.RG_INTEGER;if(i===Oa)return e.RGBA_INTEGER;if(i===kn||i===Wn||i===zn||i===Xn)if(d===Je)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ti||i===Ai||i===Ri||i===bi)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ti)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ai)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ri)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bi)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ci||i===Pi||i===Li||i===Di||i===wi||i===Ui||i===Ii)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ci||i===Pi)return d===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Li)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Di)return r.COMPRESSED_R11_EAC;if(i===wi)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ui)return r.COMPRESSED_RG11_EAC;if(i===Ii)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ni||i===yi||i===Fi||i===Oi||i===Bi||i===Gi||i===Hi||i===Vi||i===ki||i===Wi||i===zi||i===Xi||i===Yi||i===qi)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ni)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ki)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qi)return d===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ki||i===$i||i===Zi)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Ki)return d===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$i)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zi)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qi||i===Ji||i===ji||i===ea)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qi)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ji)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ji)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Vd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kd=`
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

}`;class Wd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ka(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new yt({vertexShader:Vd,fragmentShader:kd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zd extends Sr{constructor(n,t){super();const i=this;let o=null,r=1,d=null,m="local-floor",P=1,v=null,F=null,L=null,p=null,S=null,E=null;const D=typeof XRWebGLBinding<"u",c=new Wd,s={},_=t.getContextAttributes();let A=null,T=null;const y=[],x=[],U=new mt;let f=null;const h=new _n;h.viewport=new ht;const Z=new _n;Z.viewport=new ht;const b=[h,Z],H=new Er;let V=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let N=y[q];return N===void 0&&(N=new Hn,y[q]=N),N.getTargetRaySpace()},this.getControllerGrip=function(q){let N=y[q];return N===void 0&&(N=new Hn,y[q]=N),N.getGripSpace()},this.getHand=function(q){let N=y[q];return N===void 0&&(N=new Hn,y[q]=N),N.getHandSpace()};function K(q){const N=x.indexOf(q.inputSource);if(N===-1)return;const Y=y[N];Y!==void 0&&(Y.update(q.inputSource,q.frame,v||d),Y.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",G),o.removeEventListener("inputsourceschange",O);for(let q=0;q<y.length;q++){const N=x[q];N!==null&&(x[q]=null,y[q].disconnect(N))}V=null,z=null,c.reset();for(const q in s)delete s[q];n.setRenderTarget(A),S=null,p=null,L=null,o=null,T=null,je.stop(),i.isPresenting=!1,n.setPixelRatio(f),n.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){m=q,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||d},this.setReferenceSpace=function(q){v=q},this.getBaseLayer=function(){return p!==null?p:S},this.getBinding=function(){return L===null&&D&&(L=new XRWebGLBinding(o,t)),L},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(A=n.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",G),o.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),f=n.getPixelRatio(),n.getSize(U),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,oe=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=_.stencil?rn:ln,oe=_.stencil?Sn:Jt);const te={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};L=this.getBinding(),p=L.createProjectionLayer(te),o.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),T=new Lt(p.textureWidth,p.textureHeight,{format:It,type:Ct,depthTexture:new Un(p.textureWidth,p.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:n.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};S=new XRWebGLLayer(o,t,Y),o.updateRenderState({baseLayer:S}),n.setPixelRatio(1),n.setSize(S.framebufferWidth,S.framebufferHeight,!1),T=new Lt(S.framebufferWidth,S.framebufferHeight,{format:It,type:Ct,colorSpace:n.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(P),v=null,d=await o.requestReferenceSpace(m),je.setContext(o),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function O(q){for(let N=0;N<q.removed.length;N++){const Y=q.removed[N],oe=x.indexOf(Y);oe>=0&&(x[oe]=null,y[oe].disconnect(Y))}for(let N=0;N<q.added.length;N++){const Y=q.added[N];let oe=x.indexOf(Y);if(oe===-1){for(let te=0;te<y.length;te++)if(te>=x.length){x.push(Y),oe=te;break}else if(x[te]===null){x[te]=Y,oe=te;break}if(oe===-1)break}const he=y[oe];he&&he.connect(Y)}}const ne=new He,re=new He;function Te(q,N,Y){ne.setFromMatrixPosition(N.matrixWorld),re.setFromMatrixPosition(Y.matrixWorld);const oe=ne.distanceTo(re),he=N.projectionMatrix.elements,te=Y.projectionMatrix.elements,we=he[14]/(he[10]-1),Ce=he[14]/(he[10]+1),Le=(he[9]+1)/he[5],Oe=(he[9]-1)/he[5],Pe=(he[8]-1)/he[0],nt=(te[8]+1)/te[0],g=we*Pe,ot=we*nt,We=oe/(-Pe+nt),Ze=We*-Pe;if(N.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ze),q.translateZ(We),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),he[10]===-1)q.projectionMatrix.copy(N.projectionMatrix),q.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{const Ee=we+We,u=Ce+We,a=g-Ze,R=ot+(oe-Ze),X=Le*Ce/u*Ee,$=Oe*Ce/u*Ee;q.projectionMatrix.makePerspective(a,R,X,$,Ee,u),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function be(q,N){N===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(N.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;let N=q.near,Y=q.far;c.texture!==null&&(c.depthNear>0&&(N=c.depthNear),c.depthFar>0&&(Y=c.depthFar)),H.near=Z.near=h.near=N,H.far=Z.far=h.far=Y,(V!==H.near||z!==H.far)&&(o.updateRenderState({depthNear:H.near,depthFar:H.far}),V=H.near,z=H.far),H.layers.mask=q.layers.mask|6,h.layers.mask=H.layers.mask&-5,Z.layers.mask=H.layers.mask&-3;const oe=q.parent,he=H.cameras;be(H,oe);for(let te=0;te<he.length;te++)be(he[te],oe);he.length===2?Te(H,h,Z):H.projectionMatrix.copy(h.projectionMatrix),ue(q,H,oe)};function ue(q,N,Y){Y===null?q.matrix.copy(N.matrixWorld):(q.matrix.copy(Y.matrixWorld),q.matrix.invert(),q.matrix.multiply(N.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(N.projectionMatrix),q.projectionMatrixInverse.copy(N.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=xr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&S===null))return P},this.setFoveation=function(q){P=q,p!==null&&(p.fixedFoveation=q),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=q)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(H)},this.getCameraTexture=function(q){return s[q]};let Fe=null;function qe(q,N){if(F=N.getViewerPose(v||d),E=N,F!==null){const Y=F.views;S!==null&&(n.setRenderTargetFramebuffer(T,S.framebuffer),n.setRenderTarget(T));let oe=!1;Y.length!==H.cameras.length&&(H.cameras.length=0,oe=!0);for(let Ce=0;Ce<Y.length;Ce++){const Le=Y[Ce];let Oe=null;if(S!==null)Oe=S.getViewport(Le);else{const nt=L.getViewSubImage(p,Le);Oe=nt.viewport,Ce===0&&(n.setRenderTargetTextures(T,nt.colorTexture,nt.depthStencilTexture),n.setRenderTarget(T))}let Pe=b[Ce];Pe===void 0&&(Pe=new _n,Pe.layers.enable(Ce),Pe.viewport=new ht,b[Ce]=Pe),Pe.matrix.fromArray(Le.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Le.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ce===0&&(H.matrix.copy(Pe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),oe===!0&&H.cameras.push(Pe)}const he=o.enabledFeatures;if(he&&he.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&D){L=i.getBinding();const Ce=L.getDepthInformation(Y[0]);Ce&&Ce.isValid&&Ce.texture&&c.init(Ce,o.renderState)}if(he&&he.includes("camera-access")&&D){n.state.unbindTexture(),L=i.getBinding();for(let Ce=0;Ce<Y.length;Ce++){const Le=Y[Ce].camera;if(Le){let Oe=s[Le];Oe||(Oe=new ka,s[Le]=Oe);const Pe=L.getCameraImage(Le);Oe.sourceTexture=Pe}}}}for(let Y=0;Y<y.length;Y++){const oe=x[Y],he=y[Y];oe!==null&&he!==void 0&&he.update(oe,N,v||d)}Fe&&Fe(q,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),E=null}const je=new nr;je.setAnimationLoop(qe),this.setAnimationLoop=function(q){Fe=q},this.dispose=function(){}}}const $t=new Ya,Xd=new sn;function Yd(e,n){function t(c,s){c.matrixAutoUpdate===!0&&c.updateMatrix(),s.value.copy(c.matrix)}function i(c,s){s.color.getRGB(c.fogColor.value,Xa(e)),s.isFog?(c.fogNear.value=s.near,c.fogFar.value=s.far):s.isFogExp2&&(c.fogDensity.value=s.density)}function o(c,s,_,A,T){s.isMeshBasicMaterial?r(c,s):s.isMeshLambertMaterial?(r(c,s),s.envMap&&(c.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(r(c,s),L(c,s)):s.isMeshPhongMaterial?(r(c,s),F(c,s),s.envMap&&(c.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(r(c,s),p(c,s),s.isMeshPhysicalMaterial&&S(c,s,T)):s.isMeshMatcapMaterial?(r(c,s),E(c,s)):s.isMeshDepthMaterial?r(c,s):s.isMeshDistanceMaterial?(r(c,s),D(c,s)):s.isMeshNormalMaterial?r(c,s):s.isLineBasicMaterial?(d(c,s),s.isLineDashedMaterial&&m(c,s)):s.isPointsMaterial?P(c,s,_,A):s.isSpriteMaterial?v(c,s):s.isShadowMaterial?(c.color.value.copy(s.color),c.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}function r(c,s){c.opacity.value=s.opacity,s.color&&c.diffuse.value.copy(s.color),s.emissive&&c.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(c.map.value=s.map,t(s.map,c.mapTransform)),s.alphaMap&&(c.alphaMap.value=s.alphaMap,t(s.alphaMap,c.alphaMapTransform)),s.bumpMap&&(c.bumpMap.value=s.bumpMap,t(s.bumpMap,c.bumpMapTransform),c.bumpScale.value=s.bumpScale,s.side===St&&(c.bumpScale.value*=-1)),s.normalMap&&(c.normalMap.value=s.normalMap,t(s.normalMap,c.normalMapTransform),c.normalScale.value.copy(s.normalScale),s.side===St&&c.normalScale.value.negate()),s.displacementMap&&(c.displacementMap.value=s.displacementMap,t(s.displacementMap,c.displacementMapTransform),c.displacementScale.value=s.displacementScale,c.displacementBias.value=s.displacementBias),s.emissiveMap&&(c.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,c.emissiveMapTransform)),s.specularMap&&(c.specularMap.value=s.specularMap,t(s.specularMap,c.specularMapTransform)),s.alphaTest>0&&(c.alphaTest.value=s.alphaTest);const _=n.get(s),A=_.envMap,T=_.envMapRotation;A&&(c.envMap.value=A,$t.copy(T),$t.x*=-1,$t.y*=-1,$t.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&($t.y*=-1,$t.z*=-1),c.envMapRotation.value.setFromMatrix4(Xd.makeRotationFromEuler($t)),c.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,c.reflectivity.value=s.reflectivity,c.ior.value=s.ior,c.refractionRatio.value=s.refractionRatio),s.lightMap&&(c.lightMap.value=s.lightMap,c.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,c.lightMapTransform)),s.aoMap&&(c.aoMap.value=s.aoMap,c.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,c.aoMapTransform))}function d(c,s){c.diffuse.value.copy(s.color),c.opacity.value=s.opacity,s.map&&(c.map.value=s.map,t(s.map,c.mapTransform))}function m(c,s){c.dashSize.value=s.dashSize,c.totalSize.value=s.dashSize+s.gapSize,c.scale.value=s.scale}function P(c,s,_,A){c.diffuse.value.copy(s.color),c.opacity.value=s.opacity,c.size.value=s.size*_,c.scale.value=A*.5,s.map&&(c.map.value=s.map,t(s.map,c.uvTransform)),s.alphaMap&&(c.alphaMap.value=s.alphaMap,t(s.alphaMap,c.alphaMapTransform)),s.alphaTest>0&&(c.alphaTest.value=s.alphaTest)}function v(c,s){c.diffuse.value.copy(s.color),c.opacity.value=s.opacity,c.rotation.value=s.rotation,s.map&&(c.map.value=s.map,t(s.map,c.mapTransform)),s.alphaMap&&(c.alphaMap.value=s.alphaMap,t(s.alphaMap,c.alphaMapTransform)),s.alphaTest>0&&(c.alphaTest.value=s.alphaTest)}function F(c,s){c.specular.value.copy(s.specular),c.shininess.value=Math.max(s.shininess,1e-4)}function L(c,s){s.gradientMap&&(c.gradientMap.value=s.gradientMap)}function p(c,s){c.metalness.value=s.metalness,s.metalnessMap&&(c.metalnessMap.value=s.metalnessMap,t(s.metalnessMap,c.metalnessMapTransform)),c.roughness.value=s.roughness,s.roughnessMap&&(c.roughnessMap.value=s.roughnessMap,t(s.roughnessMap,c.roughnessMapTransform)),s.envMap&&(c.envMapIntensity.value=s.envMapIntensity)}function S(c,s,_){c.ior.value=s.ior,s.sheen>0&&(c.sheenColor.value.copy(s.sheenColor).multiplyScalar(s.sheen),c.sheenRoughness.value=s.sheenRoughness,s.sheenColorMap&&(c.sheenColorMap.value=s.sheenColorMap,t(s.sheenColorMap,c.sheenColorMapTransform)),s.sheenRoughnessMap&&(c.sheenRoughnessMap.value=s.sheenRoughnessMap,t(s.sheenRoughnessMap,c.sheenRoughnessMapTransform))),s.clearcoat>0&&(c.clearcoat.value=s.clearcoat,c.clearcoatRoughness.value=s.clearcoatRoughness,s.clearcoatMap&&(c.clearcoatMap.value=s.clearcoatMap,t(s.clearcoatMap,c.clearcoatMapTransform)),s.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=s.clearcoatRoughnessMap,t(s.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),s.clearcoatNormalMap&&(c.clearcoatNormalMap.value=s.clearcoatNormalMap,t(s.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(s.clearcoatNormalScale),s.side===St&&c.clearcoatNormalScale.value.negate())),s.dispersion>0&&(c.dispersion.value=s.dispersion),s.iridescence>0&&(c.iridescence.value=s.iridescence,c.iridescenceIOR.value=s.iridescenceIOR,c.iridescenceThicknessMinimum.value=s.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=s.iridescenceThicknessRange[1],s.iridescenceMap&&(c.iridescenceMap.value=s.iridescenceMap,t(s.iridescenceMap,c.iridescenceMapTransform)),s.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=s.iridescenceThicknessMap,t(s.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),s.transmission>0&&(c.transmission.value=s.transmission,c.transmissionSamplerMap.value=_.texture,c.transmissionSamplerSize.value.set(_.width,_.height),s.transmissionMap&&(c.transmissionMap.value=s.transmissionMap,t(s.transmissionMap,c.transmissionMapTransform)),c.thickness.value=s.thickness,s.thicknessMap&&(c.thicknessMap.value=s.thicknessMap,t(s.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=s.attenuationDistance,c.attenuationColor.value.copy(s.attenuationColor)),s.anisotropy>0&&(c.anisotropyVector.value.set(s.anisotropy*Math.cos(s.anisotropyRotation),s.anisotropy*Math.sin(s.anisotropyRotation)),s.anisotropyMap&&(c.anisotropyMap.value=s.anisotropyMap,t(s.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=s.specularIntensity,c.specularColor.value.copy(s.specularColor),s.specularColorMap&&(c.specularColorMap.value=s.specularColorMap,t(s.specularColorMap,c.specularColorMapTransform)),s.specularIntensityMap&&(c.specularIntensityMap.value=s.specularIntensityMap,t(s.specularIntensityMap,c.specularIntensityMapTransform))}function E(c,s){s.matcap&&(c.matcap.value=s.matcap)}function D(c,s){const _=n.get(s).light;c.referencePosition.value.setFromMatrixPosition(_.matrixWorld),c.nearDistance.value=_.shadow.camera.near,c.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function qd(e,n,t,i){let o={},r={},d=[];const m=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function P(_,A){const T=A.program;i.uniformBlockBinding(_,T)}function v(_,A){let T=o[_.id];T===void 0&&(E(_),T=F(_),o[_.id]=T,_.addEventListener("dispose",c));const y=A.program;i.updateUBOMapping(_,y);const x=n.render.frame;r[_.id]!==x&&(p(_),r[_.id]=x)}function F(_){const A=L();_.__bindingPointIndex=A;const T=e.createBuffer(),y=_.__size,x=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,y,x),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,A,T),T}function L(){for(let _=0;_<m;_++)if(d.indexOf(_)===-1)return d.push(_),_;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){const A=o[_.id],T=_.uniforms,y=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let x=0,U=T.length;x<U;x++){const f=Array.isArray(T[x])?T[x]:[T[x]];for(let h=0,Z=f.length;h<Z;h++){const b=f[h];if(S(b,x,h,y)===!0){const H=b.__offset,V=Array.isArray(b.value)?b.value:[b.value];let z=0;for(let K=0;K<V.length;K++){const G=V[K],O=D(G);typeof G=="number"||typeof G=="boolean"?(b.__data[0]=G,e.bufferSubData(e.UNIFORM_BUFFER,H+z,b.__data)):G.isMatrix3?(b.__data[0]=G.elements[0],b.__data[1]=G.elements[1],b.__data[2]=G.elements[2],b.__data[3]=0,b.__data[4]=G.elements[3],b.__data[5]=G.elements[4],b.__data[6]=G.elements[5],b.__data[7]=0,b.__data[8]=G.elements[6],b.__data[9]=G.elements[7],b.__data[10]=G.elements[8],b.__data[11]=0):(G.toArray(b.__data,z),z+=O.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,H,b.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function S(_,A,T,y){const x=_.value,U=A+"_"+T;if(y[U]===void 0)return typeof x=="number"||typeof x=="boolean"?y[U]=x:y[U]=x.clone(),!0;{const f=y[U];if(typeof x=="number"||typeof x=="boolean"){if(f!==x)return y[U]=x,!0}else if(f.equals(x)===!1)return f.copy(x),!0}return!1}function E(_){const A=_.uniforms;let T=0;const y=16;for(let U=0,f=A.length;U<f;U++){const h=Array.isArray(A[U])?A[U]:[A[U]];for(let Z=0,b=h.length;Z<b;Z++){const H=h[Z],V=Array.isArray(H.value)?H.value:[H.value];for(let z=0,K=V.length;z<K;z++){const G=V[z],O=D(G),ne=T%y,re=ne%O.boundary,Te=ne+re;T+=re,Te!==0&&y-Te<O.storage&&(T+=y-Te),H.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=T,T+=O.storage}}}const x=T%y;return x>0&&(T+=y-x),_.__size=T,_.__cache={},this}function D(_){const A={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(A.boundary=4,A.storage=4):_.isVector2?(A.boundary=8,A.storage=8):_.isVector3||_.isColor?(A.boundary=16,A.storage=12):_.isVector4?(A.boundary=16,A.storage=16):_.isMatrix3?(A.boundary=48,A.storage=48):_.isMatrix4?(A.boundary=64,A.storage=64):_.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):$e("WebGLRenderer: Unsupported uniform value type.",_),A}function c(_){const A=_.target;A.removeEventListener("dispose",c);const T=d.indexOf(A.__bindingPointIndex);d.splice(T,1),e.deleteBuffer(o[A.id]),delete o[A.id],delete r[A.id]}function s(){for(const _ in o)e.deleteBuffer(o[_]);d=[],o={},r={}}return{bind:P,update:v,dispose:s}}const Kd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rt=null;function $d(){return Rt===null&&(Rt=new Mr(Kd,16,16,En,Xt),Rt.name="DFG_LUT",Rt.minFilter=vt,Rt.magFilter=vt,Rt.wrapS=ti,Rt.wrapT=ti,Rt.generateMipmaps=!1,Rt.needsUpdate=!0),Rt}class Zd{constructor(n={}){const{canvas:t=mr(),context:i=null,depth:o=!0,stencil:r=!1,alpha:d=!1,antialias:m=!1,premultipliedAlpha:P=!0,preserveDrawingBuffer:v=!1,powerPreference:F="default",failIfMajorPerformanceCaveat:L=!1,reversedDepthBuffer:p=!1,outputBufferType:S=Ct}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=d;const D=S,c=new Set([Oa,Ba,Ga]),s=new Set([Ct,Jt,In,Sn,Ha,Va]),_=new Uint32Array(4),A=new Int32Array(4);let T=null,y=null;const x=[],U=[];let f=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const h=this;let Z=!1;this._outputColorSpace=ei;let b=0,H=0,V=null,z=-1,K=null;const G=new ht,O=new ht;let ne=null;const re=new tt(0);let Te=0,be=t.width,ue=t.height,Fe=1,qe=null,je=null;const q=new ht(0,0,be,ue),N=new ht(0,0,be,ue);let Y=!1;const oe=new Na;let he=!1,te=!1;const we=new sn,Ce=new He,Le=new ht,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function nt(){return V===null?Fe:1}let g=i;function ot(l,C){return t.getContext(l,C)}try{const l={alpha:!0,depth:o,stencil:r,antialias:m,premultipliedAlpha:P,preserveDrawingBuffer:v,powerPreference:F,failIfMajorPerformanceCaveat:L};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_r}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),g===null){const C="webgl2";if(g=ot(C,l),g===null)throw ot(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(l){throw et("WebGLRenderer: "+l.message),l}let We,Ze,Ee,u,a,R,X,$,W,me,ie,Re,De,Q,j,_e,ve,fe,Be,M,ae,ee,pe;function J(){We=new $c(g),We.init(),ae=new Hd(g,We),Ze=new Vc(g,We,n,ae),Ee=new Bd(g,We),Ze.reversedDepthBuffer&&p&&Ee.buffers.depth.setReversed(!0),u=new Jc(g),a=new Ad,R=new Gd(g,We,Ee,a,Ze,ae,u),X=new Kc(h),$=new is(g),ee=new Gc(g,$),W=new Zc(g,$,u,ee),me=new ef(g,W,$,ee,u),fe=new jc(g,Ze,R),j=new kc(a),ie=new Td(h,X,We,Ze,ee,j),Re=new Yd(h,a),De=new bd,Q=new Ud(We),ve=new Bc(h,X,Ee,me,E,P),_e=new Od(h,me,Ze),pe=new qd(g,u,Ze,Ee),Be=new Hc(g,We,u),M=new Qc(g,We,u),u.programs=ie.programs,h.capabilities=Ze,h.extensions=We,h.properties=a,h.renderLists=De,h.shadowMap=_e,h.state=Ee,h.info=u}J(),D!==Ct&&(f=new nf(D,t.width,t.height,o,r));const k=new zd(h,g);this.xr=k,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const l=We.get("WEBGL_lose_context");l&&l.loseContext()},this.forceContextRestore=function(){const l=We.get("WEBGL_lose_context");l&&l.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(l){l!==void 0&&(Fe=l,this.setSize(be,ue,!1))},this.getSize=function(l){return l.set(be,ue)},this.setSize=function(l,C,B=!0){if(k.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}be=l,ue=C,t.width=Math.floor(l*Fe),t.height=Math.floor(C*Fe),B===!0&&(t.style.width=l+"px",t.style.height=C+"px"),f!==null&&f.setSize(t.width,t.height),this.setViewport(0,0,l,C)},this.getDrawingBufferSize=function(l){return l.set(be*Fe,ue*Fe).floor()},this.setDrawingBufferSize=function(l,C,B){be=l,ue=C,Fe=B,t.width=Math.floor(l*B),t.height=Math.floor(C*B),this.setViewport(0,0,l,C)},this.setEffects=function(l){if(D===Ct){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(l){for(let C=0;C<l.length;C++)if(l[C].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}f.setEffects(l||[])},this.getCurrentViewport=function(l){return l.copy(G)},this.getViewport=function(l){return l.copy(q)},this.setViewport=function(l,C,B,I){l.isVector4?q.set(l.x,l.y,l.z,l.w):q.set(l,C,B,I),Ee.viewport(G.copy(q).multiplyScalar(Fe).round())},this.getScissor=function(l){return l.copy(N)},this.setScissor=function(l,C,B,I){l.isVector4?N.set(l.x,l.y,l.z,l.w):N.set(l,C,B,I),Ee.scissor(O.copy(N).multiplyScalar(Fe).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(l){Ee.setScissorTest(Y=l)},this.setOpaqueSort=function(l){qe=l},this.setTransparentSort=function(l){je=l},this.getClearColor=function(l){return l.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(l=!0,C=!0,B=!0){let I=0;if(l){let w=!1;if(V!==null){const le=V.texture.format;w=c.has(le)}if(w){const le=V.texture.type,de=s.has(le),ce=ve.getClearColor(),Se=ve.getClearAlpha(),Me=ce.r,Ne=ce.g,Ge=ce.b;de?(_[0]=Me,_[1]=Ne,_[2]=Ge,_[3]=Se,g.clearBufferuiv(g.COLOR,0,_)):(A[0]=Me,A[1]=Ne,A[2]=Ge,A[3]=Se,g.clearBufferiv(g.COLOR,0,A))}else I|=g.COLOR_BUFFER_BIT}C&&(I|=g.DEPTH_BUFFER_BIT),B&&(I|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&g.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),ve.dispose(),De.dispose(),Q.dispose(),a.dispose(),X.dispose(),me.dispose(),ee.dispose(),pe.dispose(),ie.dispose(),k.dispose(),k.removeEventListener("sessionstart",di),k.removeEventListener("sessionend",ui),Yt.stop()};function ge(l){l.preventDefault(),Si("WebGLRenderer: Context Lost."),Z=!0}function Ie(){Si("WebGLRenderer: Context Restored."),Z=!1;const l=u.autoReset,C=_e.enabled,B=_e.autoUpdate,I=_e.needsUpdate,w=_e.type;J(),u.autoReset=l,_e.enabled=C,_e.autoUpdate=B,_e.needsUpdate=I,_e.type=w}function Qe(l){et("WebGLRenderer: A WebGL context could not be created. Reason: ",l.statusMessage)}function ze(l){const C=l.target;C.removeEventListener("dispose",ze),Dt(C)}function Dt(l){wt(l),a.remove(l)}function wt(l){const C=a.get(l).programs;C!==void 0&&(C.forEach(function(B){ie.releaseProgram(B)}),l.isShaderMaterial&&ie.releaseShaderCache(l))}this.renderBufferDirect=function(l,C,B,I,w,le){C===null&&(C=Oe);const de=w.isMesh&&w.matrixWorld.determinant()<0,ce=cr(l,C,B,I,w);Ee.setMaterial(I,de);let Se=B.index,Me=1;if(I.wireframe===!0){if(Se=W.getWireframeAttribute(B),Se===void 0)return;Me=2}const Ne=B.drawRange,Ge=B.attributes.position;let Ae=Ne.start*Me,Xe=(Ne.start+Ne.count)*Me;le!==null&&(Ae=Math.max(Ae,le.start*Me),Xe=Math.min(Xe,(le.start+le.count)*Me)),Se!==null?(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Se.count)):Ge!=null&&(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Ge.count));const at=Xe-Ae;if(at<0||at===1/0)return;ee.setup(w,I,ce,B,Se);let it,Ye=Be;if(Se!==null&&(it=$.get(Se),Ye=M,Ye.setIndex(it)),w.isMesh)I.wireframe===!0?(Ee.setLineWidth(I.wireframeLinewidth*nt()),Ye.setMode(g.LINES)):Ye.setMode(g.TRIANGLES);else if(w.isLine){let ut=I.linewidth;ut===void 0&&(ut=1),Ee.setLineWidth(ut*nt()),w.isLineSegments?Ye.setMode(g.LINES):w.isLineLoop?Ye.setMode(g.LINE_LOOP):Ye.setMode(g.LINE_STRIP)}else w.isPoints?Ye.setMode(g.POINTS):w.isSprite&&Ye.setMode(g.TRIANGLES);if(w.isBatchedMesh)if(w._multiDrawInstances!==null)Ia("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount,w._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Ye.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const ut=w._multiDrawStarts,xe=w._multiDrawCounts,_t=w._multiDrawCount,Ve=Se?$.get(Se).bytesPerElement:1,Mt=a.get(I).currentProgram.getUniforms();for(let At=0;At<_t;At++)Mt.setValue(g,"_gl_DrawID",At),Ye.render(ut[At]/Ve,xe[At])}else if(w.isInstancedMesh)Ye.renderInstances(Ae,at,w.count);else if(B.isInstancedBufferGeometry){const ut=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,xe=Math.min(B.instanceCount,ut);Ye.renderInstances(Ae,at,xe)}else Ye.render(Ae,at)};function fi(l,C,B){l.transparent===!0&&l.side===xt&&l.forceSinglePass===!1?(l.side=St,l.needsUpdate=!0,Rn(l,C,B),l.side=vn,l.needsUpdate=!0,Rn(l,C,B),l.side=xt):Rn(l,C,B)}this.compile=function(l,C,B=null){B===null&&(B=l),y=Q.get(B),y.init(C),U.push(y),B.traverseVisible(function(w){w.isLight&&w.layers.test(C.layers)&&(y.pushLight(w),w.castShadow&&y.pushShadow(w))}),l!==B&&l.traverseVisible(function(w){w.isLight&&w.layers.test(C.layers)&&(y.pushLight(w),w.castShadow&&y.pushShadow(w))}),y.setupLights();const I=new Set;return l.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const le=w.material;if(le)if(Array.isArray(le))for(let de=0;de<le.length;de++){const ce=le[de];fi(ce,B,w),I.add(ce)}else fi(le,B,w),I.add(le)}),y=U.pop(),I},this.compileAsync=function(l,C,B=null){const I=this.compile(l,C,B);return new Promise(w=>{function le(){if(I.forEach(function(de){a.get(de).currentProgram.isReady()&&I.delete(de)}),I.size===0){w(l);return}setTimeout(le,10)}We.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Bn=null;function lr(l){Bn&&Bn(l)}function di(){Yt.stop()}function ui(){Yt.start()}const Yt=new nr;Yt.setAnimationLoop(lr),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(l){Bn=l,k.setAnimationLoop(l),l===null?Yt.stop():Yt.start()},k.addEventListener("sessionstart",di),k.addEventListener("sessionend",ui),this.render=function(l,C){if(C!==void 0&&C.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;const B=k.enabled===!0&&k.isPresenting===!0,I=f!==null&&(V===null||B)&&f.begin(h,V);if(l.matrixWorldAutoUpdate===!0&&l.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(f===null||f.isCompositing()===!1)&&(k.cameraAutoUpdate===!0&&k.updateCamera(C),C=k.getCamera()),l.isScene===!0&&l.onBeforeRender(h,l,C,V),y=Q.get(l,U.length),y.init(C),U.push(y),we.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),oe.setFromProjectionMatrix(we,Ei,C.reversedDepth),te=this.localClippingEnabled,he=j.init(this.clippingPlanes,te),T=De.get(l,x.length),T.init(),x.push(T),k.enabled===!0&&k.isPresenting===!0){const de=h.xr.getDepthSensingMesh();de!==null&&Gn(de,C,-1/0,h.sortObjects)}Gn(l,C,0,h.sortObjects),T.finish(),h.sortObjects===!0&&T.sort(qe,je),Pe=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Pe&&ve.addToRenderList(T,l),this.info.render.frame++,he===!0&&j.beginShadows();const w=y.state.shadowsArray;if(_e.render(w,l,C),he===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset(),(I&&f.hasRenderPass())===!1){const de=T.opaque,ce=T.transmissive;if(y.setupLights(),C.isArrayCamera){const Se=C.cameras;if(ce.length>0)for(let Me=0,Ne=Se.length;Me<Ne;Me++){const Ge=Se[Me];hi(de,ce,l,Ge)}Pe&&ve.render(l);for(let Me=0,Ne=Se.length;Me<Ne;Me++){const Ge=Se[Me];pi(T,l,Ge,Ge.viewport)}}else ce.length>0&&hi(de,ce,l,C),Pe&&ve.render(l),pi(T,l,C)}V!==null&&H===0&&(R.updateMultisampleRenderTarget(V),R.updateRenderTargetMipmap(V)),I&&f.end(h),l.isScene===!0&&l.onAfterRender(h,l,C),ee.resetDefaultState(),z=-1,K=null,U.pop(),U.length>0?(y=U[U.length-1],he===!0&&j.setGlobalState(h.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?T=x[x.length-1]:T=null};function Gn(l,C,B,I){if(l.visible===!1)return;if(l.layers.test(C.layers)){if(l.isGroup)B=l.renderOrder;else if(l.isLOD)l.autoUpdate===!0&&l.update(C);else if(l.isLight)y.pushLight(l),l.castShadow&&y.pushShadow(l);else if(l.isSprite){if(!l.frustumCulled||oe.intersectsSprite(l)){I&&Le.setFromMatrixPosition(l.matrixWorld).applyMatrix4(we);const de=me.update(l),ce=l.material;ce.visible&&T.push(l,de,ce,B,Le.z,null)}}else if((l.isMesh||l.isLine||l.isPoints)&&(!l.frustumCulled||oe.intersectsObject(l))){const de=me.update(l),ce=l.material;if(I&&(l.boundingSphere!==void 0?(l.boundingSphere===null&&l.computeBoundingSphere(),Le.copy(l.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Le.copy(de.boundingSphere.center)),Le.applyMatrix4(l.matrixWorld).applyMatrix4(we)),Array.isArray(ce)){const Se=de.groups;for(let Me=0,Ne=Se.length;Me<Ne;Me++){const Ge=Se[Me],Ae=ce[Ge.materialIndex];Ae&&Ae.visible&&T.push(l,de,Ae,B,Le.z,Ge)}}else ce.visible&&T.push(l,de,ce,B,Le.z,null)}}const le=l.children;for(let de=0,ce=le.length;de<ce;de++)Gn(le[de],C,B,I)}function pi(l,C,B,I){const{opaque:w,transmissive:le,transparent:de}=l;y.setupLightsView(B),he===!0&&j.setGlobalState(h.clippingPlanes,B),I&&Ee.viewport(G.copy(I)),w.length>0&&An(w,C,B),le.length>0&&An(le,C,B),de.length>0&&An(de,C,B),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function hi(l,C,B,I){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[I.id]===void 0){const Ae=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[I.id]=new Lt(1,1,{generateMipmaps:!0,type:Ae?Xt:Ct,minFilter:an,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const le=y.state.transmissionRenderTarget[I.id],de=I.viewport||G;le.setSize(de.z*h.transmissionResolutionScale,de.w*h.transmissionResolutionScale);const ce=h.getRenderTarget(),Se=h.getActiveCubeFace(),Me=h.getActiveMipmapLevel();h.setRenderTarget(le),h.getClearColor(re),Te=h.getClearAlpha(),Te<1&&h.setClearColor(16777215,.5),h.clear(),Pe&&ve.render(B);const Ne=h.toneMapping;h.toneMapping=Pt;const Ge=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),y.setupLightsView(I),he===!0&&j.setGlobalState(h.clippingPlanes,I),An(l,B,I),R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Xe=0,at=C.length;Xe<at;Xe++){const it=C[Xe],{object:Ye,geometry:ut,material:xe,group:_t}=it;if(xe.side===xt&&Ye.layers.test(I.layers)){const Ve=xe.side;xe.side=St,xe.needsUpdate=!0,mi(Ye,B,I,ut,xe,_t),xe.side=Ve,xe.needsUpdate=!0,Ae=!0}}Ae===!0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le))}h.setRenderTarget(ce,Se,Me),h.setClearColor(re,Te),Ge!==void 0&&(I.viewport=Ge),h.toneMapping=Ne}function An(l,C,B){const I=C.isScene===!0?C.overrideMaterial:null;for(let w=0,le=l.length;w<le;w++){const de=l[w],{object:ce,geometry:Se,group:Me}=de;let Ne=de.material;Ne.allowOverride===!0&&I!==null&&(Ne=I),ce.layers.test(B.layers)&&mi(ce,C,B,Se,Ne,Me)}}function mi(l,C,B,I,w,le){l.onBeforeRender(h,C,B,I,w,le),l.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,l.matrixWorld),l.normalMatrix.getNormalMatrix(l.modelViewMatrix),w.onBeforeRender(h,C,B,I,l,le),w.transparent===!0&&w.side===xt&&w.forceSinglePass===!1?(w.side=St,w.needsUpdate=!0,h.renderBufferDirect(B,C,I,w,l,le),w.side=vn,w.needsUpdate=!0,h.renderBufferDirect(B,C,I,w,l,le),w.side=xt):h.renderBufferDirect(B,C,I,w,l,le),l.onAfterRender(h,C,B,I,w,le)}function Rn(l,C,B){C.isScene!==!0&&(C=Oe);const I=a.get(l),w=y.state.lights,le=y.state.shadowsArray,de=w.state.version,ce=ie.getParameters(l,w.state,le,C,B),Se=ie.getProgramCacheKey(ce);let Me=I.programs;I.environment=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?C.environment:null,I.fog=C.fog;const Ne=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap;I.envMap=X.get(l.envMap||I.environment,Ne),I.envMapRotation=I.environment!==null&&l.envMap===null?C.environmentRotation:l.envMapRotation,Me===void 0&&(l.addEventListener("dispose",ze),Me=new Map,I.programs=Me);let Ge=Me.get(Se);if(Ge!==void 0){if(I.currentProgram===Ge&&I.lightsStateVersion===de)return gi(l,ce),Ge}else ce.uniforms=ie.getUniforms(l),l.onBeforeCompile(ce,h),Ge=ie.acquireProgram(ce,Se),Me.set(Se,Ge),I.uniforms=ce.uniforms;const Ae=I.uniforms;return(!l.isShaderMaterial&&!l.isRawShaderMaterial||l.clipping===!0)&&(Ae.clippingPlanes=j.uniform),gi(l,ce),I.needsLights=dr(l),I.lightsStateVersion=de,I.needsLights&&(Ae.ambientLightColor.value=w.state.ambient,Ae.lightProbe.value=w.state.probe,Ae.directionalLights.value=w.state.directional,Ae.directionalLightShadows.value=w.state.directionalShadow,Ae.spotLights.value=w.state.spot,Ae.spotLightShadows.value=w.state.spotShadow,Ae.rectAreaLights.value=w.state.rectArea,Ae.ltc_1.value=w.state.rectAreaLTC1,Ae.ltc_2.value=w.state.rectAreaLTC2,Ae.pointLights.value=w.state.point,Ae.pointLightShadows.value=w.state.pointShadow,Ae.hemisphereLights.value=w.state.hemi,Ae.directionalShadowMatrix.value=w.state.directionalShadowMatrix,Ae.spotLightMatrix.value=w.state.spotLightMatrix,Ae.spotLightMap.value=w.state.spotLightMap,Ae.pointShadowMatrix.value=w.state.pointShadowMatrix),I.currentProgram=Ge,I.uniformsList=null,Ge}function _i(l){if(l.uniformsList===null){const C=l.currentProgram.getUniforms();l.uniformsList=wn.seqWithValue(C.seq,l.uniforms)}return l.uniformsList}function gi(l,C){const B=a.get(l);B.outputColorSpace=C.outputColorSpace,B.batching=C.batching,B.batchingColor=C.batchingColor,B.instancing=C.instancing,B.instancingColor=C.instancingColor,B.instancingMorph=C.instancingMorph,B.skinning=C.skinning,B.morphTargets=C.morphTargets,B.morphNormals=C.morphNormals,B.morphColors=C.morphColors,B.morphTargetsCount=C.morphTargetsCount,B.numClippingPlanes=C.numClippingPlanes,B.numIntersection=C.numClipIntersection,B.vertexAlphas=C.vertexAlphas,B.vertexTangents=C.vertexTangents,B.toneMapping=C.toneMapping}function cr(l,C,B,I,w){C.isScene!==!0&&(C=Oe),R.resetTextureUnits();const le=C.fog,de=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?C.environment:null,ce=V===null?h.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Nn,Se=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Me=X.get(I.envMap||de,Se),Ne=I.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ge=!!B.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Ae=!!B.morphAttributes.position,Xe=!!B.morphAttributes.normal,at=!!B.morphAttributes.color;let it=Pt;I.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(it=h.toneMapping);const Ye=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ut=Ye!==void 0?Ye.length:0,xe=a.get(I),_t=y.state.lights;if(he===!0&&(te===!0||l!==K)){const ct=l===K&&I.id===z;j.setState(I,l,ct)}let Ve=!1;I.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==_t.state.version||xe.outputColorSpace!==ce||w.isBatchedMesh&&xe.batching===!1||!w.isBatchedMesh&&xe.batching===!0||w.isBatchedMesh&&xe.batchingColor===!0&&w.colorTexture===null||w.isBatchedMesh&&xe.batchingColor===!1&&w.colorTexture!==null||w.isInstancedMesh&&xe.instancing===!1||!w.isInstancedMesh&&xe.instancing===!0||w.isSkinnedMesh&&xe.skinning===!1||!w.isSkinnedMesh&&xe.skinning===!0||w.isInstancedMesh&&xe.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&xe.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&xe.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&xe.instancingMorph===!1&&w.morphTexture!==null||xe.envMap!==Me||I.fog===!0&&xe.fog!==le||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==j.numPlanes||xe.numIntersection!==j.numIntersection)||xe.vertexAlphas!==Ne||xe.vertexTangents!==Ge||xe.morphTargets!==Ae||xe.morphNormals!==Xe||xe.morphColors!==at||xe.toneMapping!==it||xe.morphTargetsCount!==ut)&&(Ve=!0):(Ve=!0,xe.__version=I.version);let Mt=xe.currentProgram;Ve===!0&&(Mt=Rn(I,C,w));let At=!1,qt=!1,jt=!1;const Ke=Mt.getUniforms(),dt=xe.uniforms;if(Ee.useProgram(Mt.program)&&(At=!0,qt=!0,jt=!0),I.id!==z&&(z=I.id,qt=!0),At||K!==l){Ee.buffers.depth.getReversed()&&l.reversedDepth!==!0&&(l._reversedDepth=!0,l.updateProjectionMatrix()),Ke.setValue(g,"projectionMatrix",l.projectionMatrix),Ke.setValue(g,"viewMatrix",l.matrixWorldInverse);const Bt=Ke.map.cameraPosition;Bt!==void 0&&Bt.setValue(g,Ce.setFromMatrixPosition(l.matrixWorld)),Ze.logarithmicDepthBuffer&&Ke.setValue(g,"logDepthBufFC",2/(Math.log(l.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&Ke.setValue(g,"isOrthographic",l.isOrthographicCamera===!0),K!==l&&(K=l,qt=!0,jt=!0)}if(xe.needsLights&&(_t.state.directionalShadowMap.length>0&&Ke.setValue(g,"directionalShadowMap",_t.state.directionalShadowMap,R),_t.state.spotShadowMap.length>0&&Ke.setValue(g,"spotShadowMap",_t.state.spotShadowMap,R),_t.state.pointShadowMap.length>0&&Ke.setValue(g,"pointShadowMap",_t.state.pointShadowMap,R)),w.isSkinnedMesh){Ke.setOptional(g,w,"bindMatrix"),Ke.setOptional(g,w,"bindMatrixInverse");const ct=w.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),Ke.setValue(g,"boneTexture",ct.boneTexture,R))}w.isBatchedMesh&&(Ke.setOptional(g,w,"batchingTexture"),Ke.setValue(g,"batchingTexture",w._matricesTexture,R),Ke.setOptional(g,w,"batchingIdTexture"),Ke.setValue(g,"batchingIdTexture",w._indirectTexture,R),Ke.setOptional(g,w,"batchingColorTexture"),w._colorsTexture!==null&&Ke.setValue(g,"batchingColorTexture",w._colorsTexture,R));const Ot=B.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&fe.update(w,B,Mt),(qt||xe.receiveShadow!==w.receiveShadow)&&(xe.receiveShadow=w.receiveShadow,Ke.setValue(g,"receiveShadow",w.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&C.environment!==null&&(dt.envMapIntensity.value=C.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=$d()),qt&&(Ke.setValue(g,"toneMappingExposure",h.toneMappingExposure),xe.needsLights&&fr(dt,jt),le&&I.fog===!0&&Re.refreshFogUniforms(dt,le),Re.refreshMaterialUniforms(dt,I,Fe,ue,y.state.transmissionRenderTarget[l.id]),wn.upload(g,_i(xe),dt,R)),I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(wn.upload(g,_i(xe),dt,R),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&Ke.setValue(g,"center",w.center),Ke.setValue(g,"modelViewMatrix",w.modelViewMatrix),Ke.setValue(g,"normalMatrix",w.normalMatrix),Ke.setValue(g,"modelMatrix",w.matrixWorld),I.isShaderMaterial||I.isRawShaderMaterial){const ct=I.uniformsGroups;for(let Bt=0,en=ct.length;Bt<en;Bt++){const vi=ct[Bt];pe.update(vi,Mt),pe.bind(vi,Mt)}}return Mt}function fr(l,C){l.ambientLightColor.needsUpdate=C,l.lightProbe.needsUpdate=C,l.directionalLights.needsUpdate=C,l.directionalLightShadows.needsUpdate=C,l.pointLights.needsUpdate=C,l.pointLightShadows.needsUpdate=C,l.spotLights.needsUpdate=C,l.spotLightShadows.needsUpdate=C,l.rectAreaLights.needsUpdate=C,l.hemisphereLights.needsUpdate=C}function dr(l){return l.isMeshLambertMaterial||l.isMeshToonMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isShadowMaterial||l.isShaderMaterial&&l.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(l,C,B){const I=a.get(l);I.__autoAllocateDepthBuffer=l.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),a.get(l.texture).__webglTexture=C,a.get(l.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:B,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(l,C){const B=a.get(l);B.__webglFramebuffer=C,B.__useDefaultFramebuffer=C===void 0};const ur=g.createFramebuffer();this.setRenderTarget=function(l,C=0,B=0){V=l,b=C,H=B;let I=null,w=!1,le=!1;if(l){const ce=a.get(l);if(ce.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(g.FRAMEBUFFER,ce.__webglFramebuffer),G.copy(l.viewport),O.copy(l.scissor),ne=l.scissorTest,Ee.viewport(G),Ee.scissor(O),Ee.setScissorTest(ne),z=-1;return}else if(ce.__webglFramebuffer===void 0)R.setupRenderTarget(l);else if(ce.__hasExternalTextures)R.rebindTextures(l,a.get(l.texture).__webglTexture,a.get(l.depthTexture).__webglTexture);else if(l.depthBuffer){const Ne=l.depthTexture;if(ce.__boundDepthTexture!==Ne){if(Ne!==null&&a.has(Ne)&&(l.width!==Ne.image.width||l.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(l)}}const Se=l.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(le=!0);const Me=a.get(l).__webglFramebuffer;l.isWebGLCubeRenderTarget?(Array.isArray(Me[C])?I=Me[C][B]:I=Me[C],w=!0):l.samples>0&&R.useMultisampledRTT(l)===!1?I=a.get(l).__webglMultisampledFramebuffer:Array.isArray(Me)?I=Me[B]:I=Me,G.copy(l.viewport),O.copy(l.scissor),ne=l.scissorTest}else G.copy(q).multiplyScalar(Fe).floor(),O.copy(N).multiplyScalar(Fe).floor(),ne=Y;if(B!==0&&(I=ur),Ee.bindFramebuffer(g.FRAMEBUFFER,I)&&Ee.drawBuffers(l,I),Ee.viewport(G),Ee.scissor(O),Ee.setScissorTest(ne),w){const ce=a.get(l.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+C,ce.__webglTexture,B)}else if(le){const ce=C;for(let Se=0;Se<l.textures.length;Se++){const Me=a.get(l.textures[Se]);g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+Se,Me.__webglTexture,B,ce)}}else if(l!==null&&B!==0){const ce=a.get(l.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,ce.__webglTexture,B)}z=-1},this.readRenderTargetPixels=function(l,C,B,I,w,le,de,ce=0){if(!(l&&l.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=a.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se){Ee.bindFramebuffer(g.FRAMEBUFFER,Se);try{const Me=l.textures[ce],Ne=Me.format,Ge=Me.type;if(l.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+ce),!Ze.textureFormatReadable(Ne)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Ge)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=l.width-I&&B>=0&&B<=l.height-w&&g.readPixels(C,B,I,w,ae.convert(Ne),ae.convert(Ge),le)}finally{const Me=V!==null?a.get(V).__webglFramebuffer:null;Ee.bindFramebuffer(g.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(l,C,B,I,w,le,de,ce=0){if(!(l&&l.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=a.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se)if(C>=0&&C<=l.width-I&&B>=0&&B<=l.height-w){Ee.bindFramebuffer(g.FRAMEBUFFER,Se);const Me=l.textures[ce],Ne=Me.format,Ge=Me.type;if(l.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+ce),!Ze.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ae=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,Ae),g.bufferData(g.PIXEL_PACK_BUFFER,le.byteLength,g.STREAM_READ),g.readPixels(C,B,I,w,ae.convert(Ne),ae.convert(Ge),0);const Xe=V!==null?a.get(V).__webglFramebuffer:null;Ee.bindFramebuffer(g.FRAMEBUFFER,Xe);const at=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);return g.flush(),await gr(g,at,4),g.bindBuffer(g.PIXEL_PACK_BUFFER,Ae),g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,le),g.deleteBuffer(Ae),g.deleteSync(at),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(l,C=null,B=0){const I=Math.pow(2,-B),w=Math.floor(l.image.width*I),le=Math.floor(l.image.height*I),de=C!==null?C.x:0,ce=C!==null?C.y:0;R.setTexture2D(l,0),g.copyTexSubImage2D(g.TEXTURE_2D,B,0,0,de,ce,w,le),Ee.unbindTexture()};const pr=g.createFramebuffer(),hr=g.createFramebuffer();this.copyTextureToTexture=function(l,C,B=null,I=null,w=0,le=0){let de,ce,Se,Me,Ne,Ge,Ae,Xe,at;const it=l.isCompressedTexture?l.mipmaps[le]:l.image;if(B!==null)de=B.max.x-B.min.x,ce=B.max.y-B.min.y,Se=B.isBox3?B.max.z-B.min.z:1,Me=B.min.x,Ne=B.min.y,Ge=B.isBox3?B.min.z:0;else{const dt=Math.pow(2,-w);de=Math.floor(it.width*dt),ce=Math.floor(it.height*dt),l.isDataArrayTexture?Se=it.depth:l.isData3DTexture?Se=Math.floor(it.depth*dt):Se=1,Me=0,Ne=0,Ge=0}I!==null?(Ae=I.x,Xe=I.y,at=I.z):(Ae=0,Xe=0,at=0);const Ye=ae.convert(C.format),ut=ae.convert(C.type);let xe;C.isData3DTexture?(R.setTexture3D(C,0),xe=g.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(R.setTexture2DArray(C,0),xe=g.TEXTURE_2D_ARRAY):(R.setTexture2D(C,0),xe=g.TEXTURE_2D),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,C.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,C.unpackAlignment);const _t=g.getParameter(g.UNPACK_ROW_LENGTH),Ve=g.getParameter(g.UNPACK_IMAGE_HEIGHT),Mt=g.getParameter(g.UNPACK_SKIP_PIXELS),At=g.getParameter(g.UNPACK_SKIP_ROWS),qt=g.getParameter(g.UNPACK_SKIP_IMAGES);g.pixelStorei(g.UNPACK_ROW_LENGTH,it.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,it.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,Me),g.pixelStorei(g.UNPACK_SKIP_ROWS,Ne),g.pixelStorei(g.UNPACK_SKIP_IMAGES,Ge);const jt=l.isDataArrayTexture||l.isData3DTexture,Ke=C.isDataArrayTexture||C.isData3DTexture;if(l.isDepthTexture){const dt=a.get(l),Ot=a.get(C),ct=a.get(dt.__renderTarget),Bt=a.get(Ot.__renderTarget);Ee.bindFramebuffer(g.READ_FRAMEBUFFER,ct.__webglFramebuffer),Ee.bindFramebuffer(g.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let en=0;en<Se;en++)jt&&(g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,a.get(l).__webglTexture,w,Ge+en),g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,a.get(C).__webglTexture,le,at+en)),g.blitFramebuffer(Me,Ne,de,ce,Ae,Xe,de,ce,g.DEPTH_BUFFER_BIT,g.NEAREST);Ee.bindFramebuffer(g.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else if(w!==0||l.isRenderTargetTexture||a.has(l)){const dt=a.get(l),Ot=a.get(C);Ee.bindFramebuffer(g.READ_FRAMEBUFFER,pr),Ee.bindFramebuffer(g.DRAW_FRAMEBUFFER,hr);for(let ct=0;ct<Se;ct++)jt?g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,dt.__webglTexture,w,Ge+ct):g.framebufferTexture2D(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,dt.__webglTexture,w),Ke?g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,Ot.__webglTexture,le,at+ct):g.framebufferTexture2D(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,Ot.__webglTexture,le),w!==0?g.blitFramebuffer(Me,Ne,de,ce,Ae,Xe,de,ce,g.COLOR_BUFFER_BIT,g.NEAREST):Ke?g.copyTexSubImage3D(xe,le,Ae,Xe,at+ct,Me,Ne,de,ce):g.copyTexSubImage2D(xe,le,Ae,Xe,Me,Ne,de,ce);Ee.bindFramebuffer(g.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else Ke?l.isDataTexture||l.isData3DTexture?g.texSubImage3D(xe,le,Ae,Xe,at,de,ce,Se,Ye,ut,it.data):C.isCompressedArrayTexture?g.compressedTexSubImage3D(xe,le,Ae,Xe,at,de,ce,Se,Ye,it.data):g.texSubImage3D(xe,le,Ae,Xe,at,de,ce,Se,Ye,ut,it):l.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,le,Ae,Xe,de,ce,Ye,ut,it.data):l.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,le,Ae,Xe,it.width,it.height,Ye,it.data):g.texSubImage2D(g.TEXTURE_2D,le,Ae,Xe,de,ce,Ye,ut,it);g.pixelStorei(g.UNPACK_ROW_LENGTH,_t),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,Ve),g.pixelStorei(g.UNPACK_SKIP_PIXELS,Mt),g.pixelStorei(g.UNPACK_SKIP_ROWS,At),g.pixelStorei(g.UNPACK_SKIP_IMAGES,qt),le===0&&C.generateMipmaps&&g.generateMipmap(xe),Ee.unbindTexture()},this.initRenderTarget=function(l){a.get(l).__webglFramebuffer===void 0&&R.setupRenderTarget(l)},this.initTexture=function(l){l.isCubeTexture?R.setTextureCube(l,0):l.isData3DTexture?R.setTexture3D(l,0):l.isDataArrayTexture||l.isCompressedArrayTexture?R.setTexture2DArray(l,0):R.setTexture2D(l,0),Ee.unbindTexture()},this.resetState=function(){b=0,H=0,V=null,Ee.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(n),t.unpackColorSpace=rt._getUnpackColorSpace()}}const wa={crimson:[12267597,13886719,6153471],violet:[4466024,9736138,12876799],gold:[12813876,16772027,16763735],teal:[2259858,13102573,5373936],ember:[7344166,9317668,16733470],void:[3611992,4927566,16738799]},Ua=[{sky:1252914,ground:2699332,lines:4424616,buildings:3359583,lamp:4033535},{sky:3152419,ground:3613485,lines:12796729,buildings:5451834,lamp:16740154},{sky:1520721,ground:2573664,lines:7066595,buildings:3559788,lamp:8649215},{sky:2629953,ground:3484753,lines:10319340,buildings:4997232,lamp:12888831}],ft=new Zo(1,12,8),gt=new Tn(1,1,1),Ht=new $o(1,0),oi=new Jo(1,1,1,12,1,!0),Ft=new es;Ft.moveTo(-.62,.84);Ft.lineTo(.62,.84);Ft.lineTo(1,.35);Ft.lineTo(.77,-.52);Ft.lineTo(0,-1);Ft.lineTo(-.77,-.52);Ft.lineTo(-1,.35);Ft.closePath();const Gt=new Qo(Ft,{depth:.38,bevelThickness:.1,bevelSize:.1,bevelSegments:1}),Qd=new He(0,1,0),Ut=1.55,Jd=["metro","molten","frozen","citadel"],Vt=(e,n=.62,t=.37)=>new Ko({color:e,metalness:n,roughness:t}),on=e=>new Wt({color:e});function Ue(e,n,t,i,o){const r=new Et(n,t);return r.scale.set(i[0],i[1],i[2]),r.position.set(o[0],o[1],o[2]),e.add(r),r}function jd(e){const[n,t,i]=wa[e.art]??wa.crimson,o=Vt(n),r=Vt(t,.8,.29),d=Vt(1382441,.24,.68),m=on(i),P=new Tt,v=new Tt,F=new Tt,L=e.art==="violet",p=Vt(L?5197938:2439511,.24,.55),S=Vt(L?7435648:9942741,.3,.4);Ue(F,ft,p,[.24,.37,.16],[0,1.07,0]),Ue(F,ft,S,[.15,.185,.14],[0,1.57,0]),Ue(F,gt,m,[.18,.025,.035],[0,1.57,.13]);for(const x of[-1,1]){const U=Ue(F,ft,p,[.083,.29,.085],[x*.265,1.04,.02]);U.rotation.z=x*.15,Ue(F,ft,p,[.108,.38,.108],[x*.112,.41,.025])}const E=new Tt,D=[new Tt,new Tt],c=[new Tt,new Tt];P.add(v,F),v.add(E,...D,...c),Ue(v,ft,d,[.4,.43,.27],[0,1.26,0]),Ue(v,ft,o,[.53,.47,.3],[0,1.66,0]),Ue(v,Gt,r,[.47,.33,.32],[0,1.69,.178]),Ue(v,Gt,o,[.325,.273,.15],[0,1.51,.257]),Ue(v,Gt,r,[.3,.115,.263],[0,1.17,.117]),Ue(v,Ht,m,[.145,.145,.05],[0,1.72,.395]);for(const x of[-1,1]){const U=Ue(v,gt,o,[.24,.045,.045],[x*.235,1.68,.342]);U.rotation.z=x*.52;for(let f=0;f<3;f++){const h=Ue(v,gt,d,[.1,.019,.024],[x*(.31-f*.033),1.59-f*.073,.32]);h.rotation.z=x*-.47}}E.position.y=2.18,Ue(E,ft,r,[.295,.34,.263],[0,0,0]),Ue(E,Ht,o,[.1,.4,.24],[0,.13,-.02]),Ue(E,ft,d,[.268,.115,.225],[0,.015,.091]),Ue(E,Ht,r,[.19,.16,.125],[0,-.13,.15]),D.forEach((x,U)=>{const f=U*2-1;x.position.set(f*.49,1.78,0),x.rotation.z=f*.17,Ue(x,ft,d,[.17,.46,.17],[0,-.32,0]),Ue(x,ft,o,[.25,.23,.25],[0,-.04,0]);const h=Ue(x,Gt,r,[.208,.23,.32],[f*.04,.008,.115]);h.rotation.z=f*.4;const Z=Ue(x,Ht,o,[.16,.315,.14],[f*.156,.08,-.062]);Z.rotation.z=-f*.74,Ue(x,ft,r,[.15,.29,.16],[0,-.51,.03]),Ue(x,Gt,o,[.133,.192,.12],[0,-.5,.146]),Ue(x,gt,m,[.069,.027,.035],[0,-.52,.205]),Ue(x,ft,o,[.15,.13,.17],[0,-.73,.04]);const b=Ue(E,ft,m,[.103,.041,.044],[f*.122,.04,.249]);b.rotation.z=f*.24;const H=Ue(E,Ht,o,[.095,.21,.12],[f*.245,.15,-.03]);H.rotation.z=-f*.26;const V=c[U];V.position.set(f*.21,1.14,0),Ue(V,ft,o,[.2,.37,.21],[0,-.24,0]),Ue(V,Gt,r,[.163,.179,.22],[0,-.48,.116]),Ue(V,Gt,o,[.145,.225,.24],[0,-.79,.111]),Ue(V,gt,m,[.042,.11,.025],[0,-.75,.218]),Ue(V,ft,r,[.15,.29,.163],[0,-.74,.015]),Ue(V,ft,o,[.19,.105,.28],[0,-1.05,.1])});const s=new Et(new sa(.93,1.02,48),new Wt({color:e.team===0?4501503:16734315,transparent:!0,opacity:.72,side:xt}));s.rotation.x=-Math.PI/2;const _=Ue(P,ft,new Wt({color:i,transparent:!0,opacity:.18,wireframe:!0}),[.86,1.38,.84],[0,1.25,0]),A=new Tt,T=new Wt({color:i,transparent:!0,opacity:.38,blending:ni,depthWrite:!1,side:xt});Ue(A,oi,T,[.29,1,.29],[0,0,0]),Ue(A,oi,on(15269375),[.11,1,.11],[0,0,0]);const y=Ue(P,new sa(.3,.35,42),new Wt({color:i,side:xt,transparent:!0,opacity:.8}),[1,1,1],[0,1.4,0]);return y.rotation.x=Math.PI/2,(e.art==="ember"||e.art==="void")&&(v.scale.x=1.16),{root:P,body:v,precursor:F,mechanical:L,head:E,shoulders:D,hips:c,ring:s,shield:_,beam:A,flare:y,glow:i}}function eu(e,n,t,i){e.root.position.set(n.x,n.y,n.z),e.ring.position.set(n.x,.04,n.z),e.root.rotation.y=Math.abs(n.angle)>.55&&Math.abs(n.angle)<2.6?n.angle-Math.sign(n.angle)*.33:n.angle,e.body.rotation.z=n.hpNow<=0?-1.5:n.hit>0?-.21*(n.hit/.3):0,e.body.rotation.x=n.pose==="dash"?.3:0,e.body.position.y=n.hpNow<=0?-.65:Math.sin(t*3.1+n.id)*.027,e.body.visible=i<=0,e.precursor.visible=i>0,e.precursor.rotation.y=e.mechanical?Math.sin(t*.65)*.13:0,e.body.scale.set(Ut*(n.art==="ember"||n.art==="void"?1.16:1),Ut,Ut),e.shield.scale.set(.86*Ut,1.38*Ut,.84*Ut),e.shield.position.y=1.25*Ut,e.head.rotation.y=Math.sin(t*1.8+n.id)*.035,e.shield.visible=n.guarding&&n.hpNow>0,e.ring.visible=n.hpNow>0;const o=i===0&&t<3.8;e.flare.visible=o||i>0||n.pose==="repair",e.flare.scale.setScalar(o?1+7*Math.max(0,t-3):n.pose==="repair"?1.8+.73*(1-n.cooldown):1+(3-i)*.63),e.flare.position.y=o?Math.max(.05,4.2-(t-3)*5):n.pose==="repair"?(1-n.cooldown)*2.5:.1;const r=n.motion>.05?Math.sin(t*14+n.id)*.51:0;e.shoulders[0].rotation.x=-.21+r*.6,e.shoulders[1].rotation.x=-.27-r*.6,e.hips[0].rotation.x=-r,e.hips[1].rotation.x=r,n.pose==="punch"&&(e.shoulders[n.combo%2].rotation.x=-1.5-Math.sin(Math.max(0,n.cooldown)*9)*.55),n.pose==="kick"&&(e.hips[1].rotation.x=-1.1-Math.sin(Math.max(0,n.cooldown)*6)*.52),n.y>.01&&(e.hips[0].rotation.x=-.44,e.hips[1].rotation.x=.24),(n.guarding||n.beamTime>0)&&(e.shoulders[0].rotation.x=-1.19,e.shoulders[1].rotation.x=-1.45)}function tu(e,n,t,i,o,r,d,m){const P=new Tt;P.position.set(n,0,t),e.add(P),Ue(P,gt,r,[o,i,o],[0,i/2,0]),Ue(P,gt,m,[o*1.04,.12,o*1.04],[0,i,0]);for(let v=.9;v<i-.4;v+=.68)Ue(P,gt,d,[o*.72,.066,.045],[0,v,o/2+.018]),Ue(P,gt,d,[.046,.066,o*.71],[o/2+.018,v,0]);return P}function au(e,n,t,i){let o;try{o=new Zd({antialias:!0,powerPreference:"high-performance"})}catch{return i(),null}o.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),e.append(o.domElement);const r=Ua[t]??Ua[0],d=new Io;d.background=new tt(r.sky),d.fog=new No(r.sky,.017);let m,P=!1;new yo().load(ts(Jd[t]),N=>{if(P){N.dispose();return}N.colorSpace=ei,m=N,d.background=N,d.backgroundIntensity=.64});const v=new _n(44,1,.1,115),F=new Fo(12178943,5914709,2.9),L=new Oo(14543615,4.1);L.position.set(-4,8,11),d.add(F,L);const p=new Bo(r.lamp,75,46);p.position.set(4,7,-10),d.add(p);const S=Vt(r.ground,.24,.79),E=document.createElement("canvas");E.width=E.height=256;const D=E.getContext("2d");if(D){D.fillStyle="#a5a4a7",D.fillRect(0,0,256,256);for(let Y=0;Y<2400;Y++)D.fillStyle=Y%3?"#63646a55":"#eff5f566",D.fillRect((Y*97.77+Y*Y*.234)%256,(Y*91.51+Y*Y*.101)%256,1+Y%4,1+Y%3);D.strokeStyle="#61606b88",D.lineWidth=1,D.beginPath(),D.moveTo(0,90),D.lineTo(54,108),D.lineTo(112,106),D.lineTo(136,139),D.lineTo(168,145),D.lineTo(256,90),D.stroke();const N=new Go(E);N.wrapS=N.wrapT=Fa,N.repeat.set(17,13),N.colorSpace=ei,S.map=N}const c=Ue(d,gt,S,[94,.38,84],[0,-.2,0]);c.receiveShadow=!0;const s=new Ho(65,65,r.lines,r.lines);s.material.transparent=!0,s.material.opacity=.18,s.position.y=.022,d.add(s);const _=new Et(new ci(28,15),new Wt({color:r.ground,transparent:!0,opacity:.55}));_.rotation.x=-Math.PI/2,_.position.y=.019,d.add(_);const A=new Vo(new ko(new Tn(28,.02,15)),new Wo({color:r.lines,transparent:!0,opacity:.74}));A.position.y=.067,d.add(A);for(let N=-12;N<=12;N+=2)Ue(d,gt,on(r.lines),[.8,.026,.042],[N,.027,0]);const T=Vt(r.buildings,.31,.69),y=new Wt({color:r.lamp,transparent:!0,opacity:.3}),x=Vt(r.sky,.42,.79),U=ns.map(([N,Y],oe)=>tu(d,N,Y,2.7+oe%3*.74,1.25+oe%2*.45,T,y,x)),f=[],h=[];for(let N=0;N<30;N++){const Y=-34+N%15*4.9,oe=-12.7-(N>14?6.5:0)-N%4*.7,he=(3.2+N*5.53%7.4)*(Math.abs(Y)<10?.38:.84),te=1.1+N*.71%1.5;f.push([Y,he/2,oe,te,he,te]),f.push([Y,he+.2,oe,te*.74,.55,te*.71]);for(let we=.8;we<he-.3;we+=.62)for(let Ce=-.34;Ce<.4;Ce+=.32)(N+Math.floor(we*4+Ce*4))%6!==0&&(h.push([Y+te*Ce,we,oe+te/2+.019,te*.17,.1,.04]),h.push([Y+te/2+.019,we,oe+te*Ce,.04,.1,te*.17]))}const Z=new zo;for(const[N,Y]of[[f,T],[h,y]]){const oe=new Xo(gt,Y,N.length);N.forEach(([he,te,we,Ce,Le,Oe],Pe)=>{Z.position.set(he,te,we),Z.scale.set(Ce,Le,Oe),Z.updateMatrix(),oe.setMatrixAt(Pe,Z.matrix)}),d.add(oe)}for(let N=0;N<37;N++){const Y=N*5.37%41-20,oe=(N%2?1:-1)*(8.2+N*.7%5),he=Ue(d,Ht,x,[.22+N%3*.12,.17+N%5*.07,.29],[Y,.12,oe]);he.rotation.y=N*.86}const b=n.fighters.map(N=>jd(N));for(const N of b)d.add(N.root,N.ring,N.beam);const H=new Float32Array(246);for(let N=0;N<82;N++)H[N*3]=N*7.164%67-33.5,H[N*3+1]=.8+N*1.35%10,H[N*3+2]=5-N*.76%29;const V=new Mn;V.setAttribute("position",new gn(H,3));const z=new Yo({size:.073,color:r.lamp,transparent:!0,opacity:.57,depthWrite:!1}),K=new oa(V,z);d.add(K);const G=new Tt;d.add(G);const O=[on(16766057),on(6737663),on(8257475)],ne=Array.from({length:48},(N,Y)=>({mesh:Ue(G,Ht,O[Y%2],[1,1,1],[0,0,0]),until:0,vx:0,vy:0,vz:0}));let re=-1,Te=0,be=0;const ue=new He,Fe=new He,qe=new He;let je=0;function q(N,Y){(Te!==e.clientWidth||be!==e.clientHeight)&&(Te=e.clientWidth||1,be=e.clientHeight||1,o.setSize(Te,be,!1),v.aspect=Te/be,v.updateProjectionMatrix());const oe=Math.min(.05,Math.max(0,Y-je));je=Y;const he=Math.max(24,30/v.aspect);v.position.set(0,he*.39,he),K.position.set(Math.sin(Y*.13)*1.1,Math.sin(Y*.45)*.4,0),v.lookAt(0,.88,-.35);for(const[te,we]of N.fighters.entries()){const Ce=b[te];eu(Ce,we,N.clock,N.countdown);const Le=N.fighters.filter(Pe=>Pe.team!==we.team&&Pe.hpNow>0).sort((Pe,nt)=>Math.hypot(Pe.x-we.x,Pe.z-we.z)-Math.hypot(nt.x-we.x,nt.z-we.z))[0],Oe=N.clash&&(N.clash.left===we.id||N.clash.right===we.id);Ce.beam.visible=(we.beamTime>0||!!Oe)&&!!Le,Ce.beam.visible&&Le&&(ue.set(we.x,1.68*Ut+we.y,we.z),Fe.set(Le.x,1.61*Ut+Le.y,Le.z),Oe&&Fe.lerp(ue,.5),qe.subVectors(Fe,ue),Ce.beam.position.copy(ue).addScaledVector(qe,.5),Ce.beam.scale.set(1,qe.length(),1),Ce.beam.quaternion.setFromUnitVectors(Qd,qe.normalize()))}for(const[te,we]of U.entries()){const Ce=N.buildings[te]?.62+N.buildings[te]*.0038:.1;we.scale.y=jo.lerp(we.scale.y,Ce,.12)}for(const te of N.events){if(te.nonce<=re)continue;re=te.nonce;const we=ne.filter(Le=>Le.until<=Y),Ce=te.type==="transform"?20:10;for(let Le=0;Le<Math.min(Ce,we.length);Le++){const Oe=we[Le];Oe.mesh.material=O[te.type==="repair"?2:Le%2];const Pe=Le*2.4;Oe.until=Y+.28+Le%4*.084,Oe.mesh.position.set(te.x,1.3,te.z),Oe.vx=Math.cos(Pe)*(2+Le%3),Oe.vy=2.1+Le%5,Oe.vz=Math.sin(Pe)*(2+Le%4)}}for(const te of ne)te.mesh.visible=te.until>Y,te.mesh.visible&&(te.mesh.position.x+=te.vx*oe,te.mesh.position.y+=te.vy*oe,te.mesh.position.z+=te.vz*oe,te.vy-=oe*12,te.mesh.scale.setScalar(Math.min(.15,(te.until-Y)*.34)));o.render(d,v)}return{render:q,dispose:()=>{P=!0,m?.dispose(),S.map?.dispose();const N=new Set,Y=new Set;d.traverse(oe=>{if(oe instanceof Et||oe instanceof qo||oe instanceof oa){for(const he of Array.isArray(oe.material)?oe.material:[oe.material])N.add(he);Y.add(oe.geometry)}});for(const oe of new Set([...N,...O]))oe.dispose();for(const oe of Y)oe!==ft&&oe!==gt&&oe!==Ht&&oe!==oi&&oe!==Gt&&oe.dispose();o.dispose(),o.domElement.remove()}}}export{au as mountArena};
