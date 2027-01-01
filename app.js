(()=>{var me=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};function _s(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Yh(n,e){return(n%e+e)%e}function Hv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Gv(n,e,t){return n!==e?(t-n)/(e-n):0}function ta(n,e,t){return(1-t)*n+t*e}function Wv(n,e,t,i){return ta(n,e,1-Math.exp(-t*i))}function $v(n,e=1){return e-Math.abs(Yh(n,e*2)-e)}function Xv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function qv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Kv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zv(n,e){return n+Math.random()*(e-n)}function Yv(n){return n*(.5-Math.random())}function jv(n){n!==void 0&&(mf=n);let e=mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jv(n){return n*ea}function Qv(n){return n*ls}function eb(n){return(n&n-1)===0&&n!==0}function tb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ib(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sp(){let n=sa("canvas");return n.style.display="block",n}function cs(n){n in vf||(vf[n]=!0,console.warn(n))}function Mp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function rb(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ut&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nn?ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:bf,fromXYZ:xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:bf,fromXYZ:xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ah(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ur.fromArray(n,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function vb(n,e,t,i,r,s,a,o){let c;if(e.side===Ht?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Mi,o),c===null)return null;Po.copy(o),Po.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Po);return l<t.near||l>t.far?null:{distance:l,point:Po.clone(),object:n}}function Io(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Ao),n.getVertexPosition(c,To),n.getVertexPosition(l,Ro);let h=vb(n,e,t,i,Ao,To,Ro,Pf);if(h){let u=new z;Bi.getBarycoord(Pf,Ao,To,Ro,u),r&&(h.uv=Bi.getInterpolatedAttribute(r,o,c,l,u,new ke)),s&&(h.uv1=Bi.getInterpolatedAttribute(s,o,c,l,u,new ke)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,c,l,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new z,materialIndex:0};Bi.getNormal(Ao,To,Ro,d.normal),h.face=d,h.barycoord=u}return h}function Mr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Yt(n){let e={};for(let t=0;t<n.length;t++){let i=Mr(n[t]);for(let r in i)e[r]=i[r]}return e}function bb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}function Lo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Eb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function nu(n,e,t,i){let r=kb(i);switch(t){case Gh:return n*e;case $h:return n*e/r.components*r.byteLength;case gl:return n*e/r.components*r.byteLength;case Xh:return n*e*2/r.components*r.byteLength;case vl:return n*e*2/r.components*r.byteLength;case Wh:return n*e*3/r.components*r.byteLength;case kn:return n*e*4/r.components*r.byteLength;case bl:return n*e*4/r.components*r.byteLength;case Ta:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:case Sl:return Math.max(n,16)*Math.max(e,8)/4;case xl:case yl:return Math.max(n,8)*Math.max(e,8)/2;case Ml:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Vl:case Hl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $l:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kb(n){switch(n){case qn:case Bh:return{byteLength:1,components:1};case gs:case Oh:case vs:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case ji:case fl:case ai:return{byteLength:4,components:1};case Vh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var Ki,Zi,Nf,Dh,Ff,Lh,zf,ri,Mi,Ht,si,wi,gr,kh,Nh,Fh,Uf,Oi,Bf,Of,Vf,Hf,Gf,Wf,$f,Xf,No,Fo,qf,Kf,Zf,Yf,jf,Jf,Qf,ep,tp,il,rl,sl,vr,al,ol,ll,cl,zh,np,ip,Ei,rp,sp,ap,op,lp,cp,hp,Uh,yr,Sr,hl,ul,Ea,Vi,Wn,zo,Dn,up,Aa,_n,dl,Yi,qn,Bh,Oh,gs,fl,ji,ai,vs,pl,ml,bs,Vh,Hh,Gh,Wh,kn,os,xs,$h,gl,Xh,vl,bl,Ta,Ra,Ca,Pa,xl,_l,yl,Sl,Ml,wl,El,Al,Tl,Rl,Cl,Pl,Il,Dl,Ll,kl,Nl,Fl,zl,Ul,Bl,Ol,Vl,Hl,Gl,Wl,$l,Xl,na,Uo,ko,wh,Eh,Ah,dp,fp,qh,pp,Nn,rn,br,ia,ut,pr,Th,mp,gp,vp,Kh,bp,xp,_p,yp,Rh,Zh,$n,ra,ti,$t,mf,ea,ls,jh,ke,Ln,z,nh,gf,Ve,ih,vf,bf,xf,st,qr,Bo,sb,hs,ab,sh,Zt,Et,Oo,ni,aa,Vo,Hi,vi,Vn,go,Kr,Zr,Yr,Li,ki,hr,Ys,vo,bo,ur,ob,js,oh,Gi,bi,lh,xo,Ni,ch,_o,hh,Wi,Dt,jr,Hn,lb,cb,Fi,yo,bn,_f,yf,Xn,oa,hb,Sf,Jr,xi,So,Js,ub,db,Mf,wf,Ef,Af,fb,Qr,uh,an,Gn,_i,dh,yi,es,ts,Tf,fh,ph,mh,gh,vh,bh,Bi,wp,zi,Mo,nt,Xt,pb,$i,la,Lt,wo,mb,sn,ca,ha,Kt,gb,Pn,_h,ns,xn,Qs,Vt,ii,Rf,dr,Eo,Cf,Ao,To,Ro,yh,Co,Pf,Po,on,us,Ep,xb,_b,yn,ua,Ui,If,Df,qt,is,rs,Ho,da,Go,mr,yb,ds,fa,Sh,Sb,Mb,In,fr,wb,Do,fs,xr,pa,ma,Wo,ga,va,ba,xa,$o,Xo,_r,qo,Ko,Zo,Sn,Xi,Yo,jo,Jo,_a,qi,Qo,el,Ap,tl,ya,Mh,Lf,kf,Ch,Sa,Ph,ps,Ma,nl,eu,Ab,tu,Tb,Rb,Cb,Pb,Ib,Db,Lb,Ih,xt,J1,ms,wa,iu=me(()=>{Ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nf=0,Dh=1,Ff=2,Lh=1,zf=2,ri=3,Mi=0,Ht=1,si=2,wi=0,gr=1,kh=2,Nh=3,Fh=4,Uf=5,Oi=100,Bf=101,Of=102,Vf=103,Hf=104,Gf=200,Wf=201,$f=202,Xf=203,No=204,Fo=205,qf=206,Kf=207,Zf=208,Yf=209,jf=210,Jf=211,Qf=212,ep=213,tp=214,il=0,rl=1,sl=2,vr=3,al=4,ol=5,ll=6,cl=7,zh=0,np=1,ip=2,Ei=0,rp=1,sp=2,ap=3,op=4,lp=5,cp=6,hp=7,Uh=300,yr=301,Sr=302,hl=303,ul=304,Ea=306,Vi=1e3,Wn=1001,zo=1002,Dn=1003,up=1004,Aa=1005,_n=1006,dl=1007,Yi=1008,qn=1009,Bh=1010,Oh=1011,gs=1012,fl=1013,ji=1014,ai=1015,vs=1016,pl=1017,ml=1018,bs=1020,Vh=35902,Hh=35899,Gh=1021,Wh=1022,kn=1023,os=1026,xs=1027,$h=1028,gl=1029,Xh=1030,vl=1031,bl=1033,Ta=33776,Ra=33777,Ca=33778,Pa=33779,xl=35840,_l=35841,yl=35842,Sl=35843,Ml=36196,wl=37492,El=37496,Al=37808,Tl=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Dl=37814,Ll=37815,kl=37816,Nl=37817,Fl=37818,zl=37819,Ul=37820,Bl=37821,Ol=36492,Vl=36494,Hl=36495,Gl=36283,Wl=36284,$l=36285,Xl=36286,na=2300,Uo=2301,ko=2302,wh=2400,Eh=2401,Ah=2402,dp=3200,fp=3201,qh=0,pp=1,Nn="",rn="srgb",br="srgb-linear",ia="linear",ut="srgb",pr=7680,Th=519,mp=512,gp=513,vp=514,Kh=515,bp=516,xp=517,_p=518,yp=519,Rh=35044,Zh="300 es",$n=2e3,ra=2001,ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mf=1234567,ea=Math.PI/180,ls=180/Math.PI;jh={DEG2RAD:ea,RAD2DEG:ls,generateUUID:_s,clamp:Je,euclideanModulo:Yh,mapLinear:Hv,inverseLerp:Gv,lerp:ta,damp:Wv,pingpong:$v,smoothstep:Xv,smootherstep:qv,randInt:Kv,randFloat:Zv,randFloatSpread:Yv,seededRandom:jv,degToRad:Jv,radToDeg:Qv,isPowerOfTwo:eb,ceilPowerOfTwo:tb,floorPowerOfTwo:nb,setQuaternionFromProperEuler:ib,normalize:nn,denormalize:ss},ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],g=s[a+2],b=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*b,S=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let M=Math.sqrt(E),A=Math.atan2(M,p*S);m=Math.sin(m*A)/M,o=Math.sin(o*A)/M}let x=o*S;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+b*x,m===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new z,gf=new Ln,Ve=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],b=r[0],m=r[3],p=r[6],S=r[1],E=r[4],x=r[7],M=r[2],A=r[5],C=r[8];return s[0]=a*b+o*S+c*M,s[3]=a*m+o*E+c*A,s[6]=a*p+o*x+c*C,s[1]=l*b+h*S+u*M,s[4]=l*m+h*E+u*A,s[7]=l*p+h*x+u*C,s[2]=d*b+f*S+g*M,s[5]=d*m+f*E+g*A,s[8]=d*p+f*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,g=t*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(r*l-h*i)*b,e[2]=(o*i-r*a)*b,e[3]=d*b,e[4]=(h*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new Ve;vf={};bf=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st=rb();Bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=sa("canvas")),qr.width=e.width,qr.height=e.height;let r=qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Si(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sb=0,hs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(rh(r[a].image)):s.push(rh(r[a]))}else s=rh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};ab=0,sh=new z,Zt=class n extends ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wn,r=Wn,s=_n,a=Yi,o=kn,c=qn,l=n.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=_s(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Uh;Zt.DEFAULT_ANISOTROPY=1;Et=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,x=(f+1)/2,M=(p+1)/2,A=(h+d)/4,C=(u+b)/4,P=(g+m)/4;return E>x&&E>M?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=A/i,s=C/i):x>M?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=A/r,s=P/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=C/s,r=P/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-b)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Zt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Oo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},aa=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vo=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(s,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),vo.subVectors(this.max,Ys),Kr.subVectors(e.a,Ys),Zr.subVectors(e.b,Ys),Yr.subVectors(e.c,Ys),Li.subVectors(Zr,Kr),ki.subVectors(Yr,Zr),hr.subVectors(Kr,Yr);let t=[0,-Li.z,Li.y,0,-ki.z,ki.y,0,-hr.z,hr.y,Li.z,0,-Li.x,ki.z,0,-ki.x,hr.z,0,-hr.x,-Li.y,Li.x,0,-ki.y,ki.x,0,-hr.y,hr.x,0];return!ah(t,Kr,Zr,Yr,vo)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,Kr,Zr,Yr,vo))?!1:(bo.crossVectors(Li,ki),t=[bo.x,bo.y,bo.z],ah(t,Kr,Zr,Yr,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new z,new z,new z,new z,new z,new z,new z,new z],Vn=new z,go=new Hi,Kr=new z,Zr=new z,Yr=new z,Li=new z,ki=new z,hr=new z,Ys=new z,vo=new z,bo=new z,ur=new z;ob=new Hi,js=new z,oh=new z,Gi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ob.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(js,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(oh)),this.expandByPoint(js.copy(e.center).sub(oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bi=new z,lh=new z,xo=new z,Ni=new z,ch=new z,_o=new z,hh=new z,Wi=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lh.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(lh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(xo),o=Ni.dot(this.direction),c=-Ni.dot(xo),l=Ni.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lh).addScaledVector(xo,d),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let i=bi.dot(this.direction),r=bi.dot(bi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,r,s){ch.subVectors(t,e),_o.subVectors(i,e),hh.crossVectors(ch,_o);let a=this.direction.dot(hh),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,e);let c=o*this.direction.dot(_o.crossVectors(Ni,_o));if(c<0)return null;let l=o*this.direction.dot(ch.cross(Ni));if(l<0||c+l>a)return null;let h=-o*Ni.dot(hh);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class n{constructor(e,t,i,r,s,a,o,c,l,h,u,d,f,g,b,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,h,u,d,f,g,b,m)}set(e,t,i,r,s,a,o,c,l,h,u,d,f,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/jr.setFromMatrixColumn(e,0).length(),s=1/jr.setFromMatrixColumn(e,1).length(),a=1/jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lb,e,cb)}lookAt(e,t,i){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Fi.crossVectors(i,bn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Fi.crossVectors(i,bn)),Fi.normalize(),yo.crossVectors(bn,Fi),r[0]=Fi.x,r[4]=yo.x,r[8]=bn.x,r[1]=Fi.y,r[5]=yo.y,r[9]=bn.y,r[2]=Fi.z,r[6]=yo.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],b=i[6],m=i[10],p=i[14],S=i[3],E=i[7],x=i[11],M=i[15],A=r[0],C=r[4],P=r[8],v=r[12],_=r[1],T=r[5],N=r[9],L=r[13],U=r[2],D=r[6],O=r[10],K=r[14],H=r[3],Q=r[7],le=r[11],fe=r[15];return s[0]=a*A+o*_+c*U+l*H,s[4]=a*C+o*T+c*D+l*Q,s[8]=a*P+o*N+c*O+l*le,s[12]=a*v+o*L+c*K+l*fe,s[1]=h*A+u*_+d*U+f*H,s[5]=h*C+u*T+d*D+f*Q,s[9]=h*P+u*N+d*O+f*le,s[13]=h*v+u*L+d*K+f*fe,s[2]=g*A+b*_+m*U+p*H,s[6]=g*C+b*T+m*D+p*Q,s[10]=g*P+b*N+m*O+p*le,s[14]=g*v+b*L+m*K+p*fe,s[3]=S*A+E*_+x*U+M*H,s[7]=S*C+E*T+x*D+M*Q,s[11]=S*P+E*N+x*O+M*le,s[15]=S*v+E*L+x*K+M*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*o*d+i*l*d+r*o*f-i*c*f)+b*(+t*c*f-t*l*d+s*a*d-r*a*f+r*l*h-s*c*h)+m*(+t*l*u-t*o*f-s*a*u+i*a*f+s*o*h-i*l*h)+p*(-r*o*h-t*c*u+t*o*d+r*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],S=u*m*l-b*d*l+b*c*f-o*m*f-u*c*p+o*d*p,E=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,x=h*b*l-g*u*l+g*o*f-a*b*f-h*o*p+a*u*p,M=g*u*c-h*b*c-g*o*d+a*b*d+h*o*m-a*u*m,A=t*S+i*E+r*x+s*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=S*C,e[1]=(b*d*s-u*m*s-b*r*f+i*m*f+u*r*p-i*d*p)*C,e[2]=(o*m*s-b*c*s+b*r*l-i*m*l-o*r*p+i*c*p)*C,e[3]=(u*c*s-o*d*s-u*r*l+i*d*l+o*r*f-i*c*f)*C,e[4]=E*C,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*C,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*p-t*c*p)*C,e[7]=(a*d*s-h*c*s+h*r*l-t*d*l-a*r*f+t*c*f)*C,e[8]=x*C,e[9]=(g*u*s-h*b*s-g*i*f+t*b*f+h*i*p-t*u*p)*C,e[10]=(a*b*s-g*o*s+g*i*l-t*b*l-a*i*p+t*o*p)*C,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*f-t*o*f)*C,e[12]=M*C,e[13]=(h*b*r-g*u*r+g*i*d-t*b*d-h*i*m+t*u*m)*C,e[14]=(g*o*r-a*b*r-g*i*c+t*b*c+a*i*m-t*o*m)*C,e[15]=(a*u*r-h*o*r+h*i*c-t*u*c-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,g=s*u,b=a*h,m=a*u,p=o*u,S=c*l,E=c*h,x=c*u,M=i.x,A=i.y,C=i.z;return r[0]=(1-(b+p))*M,r[1]=(f+x)*M,r[2]=(g-E)*M,r[3]=0,r[4]=(f-x)*A,r[5]=(1-(d+p))*A,r[6]=(m+S)*A,r[7]=0,r[8]=(g+E)*C,r[9]=(m-S)*C,r[10]=(1-(d+b))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=jr.set(r[0],r[1],r[2]).length(),a=jr.set(r[4],r[5],r[6]).length(),o=jr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hn.copy(this);let l=1/s,h=1/a,u=1/o;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=$n,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(o===$n)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===ra)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=$n,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),g,b;if(c)g=1/(a-s),b=a/(a-s);else if(o===$n)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===ra)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},jr=new z,Hn=new Dt,lb=new z(0,0,0),cb=new z(1,1,1),Fi=new z,yo=new z,bn=new z,_f=new Dt,yf=new Ln,Xn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _f.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_f,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hb=0,Sf=new z,Jr=new Ln,xi=new Dt,So=new z,Js=new z,ub=new z,db=new Ln,Mf=new z(1,0,0),wf=new z(0,1,0),Ef=new z(0,0,1),Af={type:"added"},fb={type:"removed"},Qr={type:"childadded",child:null},uh={type:"childremoved",child:null},an=class n extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Xn,i=new Ln,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ve}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Ef,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?So.copy(e):So.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Js,So,this.up):xi.lookAt(So,Js,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Jr.setFromRotationMatrix(xi),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fb),uh.child=e,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,ub),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,db,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};an.DEFAULT_UP=new z(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn=new z,_i=new z,dh=new z,yi=new z,es=new z,ts=new z,Tf=new z,fh=new z,ph=new z,mh=new z,gh=new Et,vh=new Et,bh=new Et,Bi=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Gn.subVectors(e,t),r.cross(Gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Gn.subVectors(r,t),_i.subVectors(i,t),dh.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(_i),c=Gn.dot(dh),l=_i.dot(_i),h=_i.dot(dh),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yi.x),c.addScaledVector(a,yi.y),c.addScaledVector(o,yi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return gh.setScalar(0),vh.setScalar(0),bh.setScalar(0),gh.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,i),bh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gh,s.x),a.addScaledVector(vh,s.y),a.addScaledVector(bh,s.z),a}static isFrontFacing(e,t,i,r){return Gn.subVectors(i,t),_i.subVectors(e,t),Gn.cross(_i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Gn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;es.subVectors(r,i),ts.subVectors(s,i),fh.subVectors(e,i);let c=es.dot(fh),l=ts.dot(fh);if(c<=0&&l<=0)return t.copy(i);ph.subVectors(e,r);let h=es.dot(ph),u=ts.dot(ph);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(es,a);mh.subVectors(e,s);let f=es.dot(mh),g=ts.dot(mh);if(g>=0&&f<=g)return t.copy(s);let b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(ts,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Tf.subVectors(s,r),o=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Tf,o);let p=1/(m+b+d);return a=b*p,o=d*p,t.copy(i).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=Yh(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=xh(a,s,e+1/3),this.g=xh(a,s,e),this.b=xh(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return st.workingToColorSpace(Xt.copy(this),e),Math.round(Je(Xt.r*255,0,255))*65536+Math.round(Je(Xt.g*255,0,255))*256+Math.round(Je(Xt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Xt.copy(this),t);let i=Xt.r,r=Xt.g,s=Xt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=rn){st.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,r=Xt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Mo);let i=ta(zi.h,Mo.h,t),r=ta(zi.s,Mo.s,t),s=ta(zi.l,Mo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new nt;nt.NAMES=wp;pb=0,$i=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=gr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Fo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==No&&(i.blendSrc=this.blendSrc),this.blendDst!==Fo&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Th&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},la=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lt=new z,wo=new ke,mb=0,sn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rh&&(e.usage=this.usage),e}},ca=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ha=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Kt=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},gb=0,Pn=new Dt,_h=new an,ns=new z,xn=new Hi,Qs=new Hi,Vt=new z,ii=class n extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?ha:ca)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(xn.min,Qs.min),xn.expandByPoint(Vt),Vt.addVectors(xn.max,Qs.max),xn.expandByPoint(Vt)):(xn.expandByPoint(Qs.min),xn.expandByPoint(Qs.max))}xn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Vt.fromBufferAttribute(o,l),c&&(ns.fromBufferAttribute(e,l),Vt.add(ns)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new z,c[P]=new z;let l=new z,h=new z,u=new z,d=new ke,f=new ke,g=new ke,b=new z,m=new z;function p(P,v,_){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,v),g.fromBufferAttribute(s,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),o[P].add(b),o[v].add(b),o[_].add(b),c[P].add(m),c[v].add(m),c[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,v=S.length;P<v;++P){let _=S[P],T=_.start,N=_.count;for(let L=T,U=T+N;L<U;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let E=new z,x=new z,M=new z,A=new z;function C(P){M.fromBufferAttribute(r,P),A.copy(M);let v=o[P];E.copy(v),E.sub(M.multiplyScalar(M.dot(v))).normalize(),x.crossVectors(A,v);let T=x.dot(c[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,T)}for(let P=0,v=S.length;P<v;++P){let _=S[P],T=_.start,N=_.count;for(let L=T,U=T+N;L<U;L+=3)C(e.getX(L+0)),C(e.getX(L+1)),C(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new z,s=new z,a=new z,o=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rf=new Dt,dr=new Wi,Eo=new Gi,Cf=new z,Ao=new z,To=new z,Ro=new z,yh=new z,Co=new z,Pf=new z,Po=new z,on=class extends an{constructor(e=new ii,t=new la){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Co.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(yh.fromBufferAttribute(u,e),a?Co.addScaledVector(yh,h):Co.addScaledVector(yh.sub(t),h))}t.add(Co)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),dr.copy(e.ray).recast(e.near),!(Eo.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Eo,Cf)===null||dr.origin.distanceToSquared(Cf)>(e.far-e.near)**2))&&(Rf.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Rf),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,M=E;x<M;x+=3){let A=o.getX(x),C=o.getX(x+1),P=o.getX(x+2);r=Io(this,p,e,i,l,h,u,A,C,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let S=o.getX(m),E=o.getX(m+1),x=o.getX(m+2);r=Io(this,a,e,i,l,h,u,S,E,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,M=E;x<M;x+=3){let A=x,C=x+1,P=x+2;r=Io(this,p,e,i,l,h,u,A,C,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let S=m,E=m+1,x=m+2;r=Io(this,a,e,i,l,h,u,S,E,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};us=class n extends ii{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(b,m,p,S,E,x,M,A,C,P,v){let _=x/C,T=M/P,N=x/2,L=M/2,U=A/2,D=C+1,O=P+1,K=0,H=0,Q=new z;for(let le=0;le<O;le++){let fe=le*T-L;for(let De=0;De<D;De++){let Ye=De*_-N;Q[b]=Ye*S,Q[m]=fe*E,Q[p]=U,l.push(Q.x,Q.y,Q.z),Q[b]=0,Q[m]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(De/C),u.push(1-le/P),K+=1}}for(let le=0;le<P;le++)for(let fe=0;fe<C;fe++){let De=d+fe+D*le,Ye=d+fe+D*(le+1),at=d+(fe+1)+D*(le+1),Xe=d+(fe+1)+D*le;c.push(De,Ye,Xe),c.push(Ye,at,Xe),H+=6}o.addGroup(f,H,v),f+=H,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ep={clone:Mr,merge:Yt},xb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xb,this.fragmentShader=_b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ua=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new z,If=new ke,Df=new ke,qt=class extends ua{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,If,Df),t.subVectors(Df,If)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ea*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,rs=1,Ho=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(is,rs,e,t);r.layers=this.layers,this.add(r);let s=new qt(is,rs,e,t);s.layers=this.layers,this.add(s);let a=new qt(is,rs,e,t);a.layers=this.layers,this.add(a);let o=new qt(is,rs,e,t);o.layers=this.layers,this.add(o);let c=new qt(is,rs,e,t);c.layers=this.layers,this.add(c);let l=new qt(is,rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},da=class extends Zt{constructor(e=[],t=yr,i,r,s,a,o,c,l,h){super(e,t,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Go=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new da(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new us(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:wi});s.uniforms.tEquirect.value=t;let a=new on(r,s),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=_n),new Ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},mr=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},yb={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yb)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fa=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sh=new z,Sb=new z,Mb=new Ve,In=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Sh.subVectors(i,t).cross(Sb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Sh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mb.getNormalMatrix(e),r=this.coplanarPoint(Sh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fr=new Gi,wb=new ke(.5,.5),Do=new z,fs=class{constructor(e=new In,t=new In,i=new In,r=new In,s=new In,a=new In){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],b=s[9],m=s[10],p=s[11],S=s[12],E=s[13],x=s[14],M=s[15];if(r[0].setComponents(l-a,f-h,p-g,M-S).normalize(),r[1].setComponents(l+a,f+h,p+g,M+S).normalize(),r[2].setComponents(l+o,f+u,p+b,M+E).normalize(),r[3].setComponents(l-o,f-u,p-b,M-E).normalize(),i)r[4].setComponents(c,d,m,x).normalize(),r[5].setComponents(l-c,f-d,p-m,M-x).normalize();else if(r[4].setComponents(l-c,f-d,p-m,M-x).normalize(),t===$n)r[5].setComponents(l+c,f+d,p+m,M+x).normalize();else if(t===ra)r[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){fr.center.set(0,0,0);let t=wb.distanceTo(e.center);return fr.radius=.7071067811865476+t,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Do.x=r.normal.x>0?e.max.x:e.min.x,Do.y=r.normal.y>0?e.max.y:e.min.y,Do.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xr=class extends Zt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pa=class extends Zt{constructor(e,t,i=ji,r,s,a,o=Dn,c=Dn,l,h=os,u=1){if(h!==os&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ma=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wo=class n extends ii{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(s.slice(),3)),this.setAttribute("uv",new Kt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let E=new z,x=new z,M=new z;for(let A=0;A<t.length;A+=3)f(t[A+0],E),f(t[A+1],x),f(t[A+2],M),c(E,x,M,S)}function c(S,E,x,M){let A=M+1,C=[];for(let P=0;P<=A;P++){C[P]=[];let v=S.clone().lerp(x,P/A),_=E.clone().lerp(x,P/A),T=A-P;for(let N=0;N<=T;N++)N===0&&P===A?C[P][N]=v:C[P][N]=v.clone().lerp(_,N/T)}for(let P=0;P<A;P++)for(let v=0;v<2*(A-P)-1;v++){let _=Math.floor(v/2);v%2===0?(d(C[P][_+1]),d(C[P+1][_]),d(C[P][_])):(d(C[P][_+1]),d(C[P+1][_+1]),d(C[P+1][_]))}}function l(S){let E=new z;for(let x=0;x<s.length;x+=3)E.x=s[x+0],E.y=s[x+1],E.z=s[x+2],E.normalize().multiplyScalar(S),s[x+0]=E.x,s[x+1]=E.y,s[x+2]=E.z}function h(){let S=new z;for(let E=0;E<s.length;E+=3){S.x=s[E+0],S.y=s[E+1],S.z=s[E+2];let x=m(S)/2/Math.PI+.5,M=p(S)/Math.PI+.5;a.push(x,1-M)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){let E=a[S+0],x=a[S+2],M=a[S+4],A=Math.max(E,x,M),C=Math.min(E,x,M);A>.9&&C<.1&&(E<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),M<.2&&(a[S+4]+=1))}}function d(S){s.push(S.x,S.y,S.z)}function f(S,E){let x=S*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function g(){let S=new z,E=new z,x=new z,M=new z,A=new ke,C=new ke,P=new ke;for(let v=0,_=0;v<s.length;v+=9,_+=6){S.set(s[v+0],s[v+1],s[v+2]),E.set(s[v+3],s[v+4],s[v+5]),x.set(s[v+6],s[v+7],s[v+8]),A.set(a[_+0],a[_+1]),C.set(a[_+2],a[_+3]),P.set(a[_+4],a[_+5]),M.copy(S).add(E).add(x).divideScalar(3);let T=m(M);b(A,_+0,S,T),b(C,_+2,E,T),b(P,_+4,x,T)}}function b(S,E,x,M){M<0&&S.x===1&&(a[E]=S.x-1),x.x===0&&x.z===0&&(a[E]=M/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ga=class n extends Wo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},va=class n extends ii{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let S=p*d-a;for(let E=0;E<l;E++){let x=E*u-s;g.push(x,-S,0),b.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let E=S+l*p,x=S+l*(p+1),M=S+1+l*(p+1),A=S+1+l*p;f.push(E,x,A),f.push(x,M,A)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(b,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ba=class n extends ii{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new z,d=new z,f=[],g=[],b=[],m=[];for(let p=0;p<=i;p++){let S=[],E=p/i,x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let A=M/t;u.x=-e*Math.cos(r+A*s)*Math.sin(a+E*o),u.y=e*Math.cos(a+E*o),u.z=e*Math.sin(r+A*s)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(A+x,1-E),S.push(l++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let E=h[p][S+1],x=h[p][S],M=h[p+1][S],A=h[p+1][S+1];(p!==0||a>0)&&f.push(E,x,A),(p!==i-1||c<Math.PI)&&f.push(x,M,A)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(b,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},xa=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xo=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};_r=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qo=class extends _r{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:s=e,o=2*t-i;break;case Ah:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Eh:a=e,c=2*i-t;break;case Ah:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),b=g*g,m=b*g,p=-d*m+2*d*b-d*g,S=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*b+.5*g,x=f*m-f*b;for(let M=0;M!==o;++M)s[M]=p*a[h+M]+S*a[l+M]+E*a[c+M]+x*a[u+M];return s}},Ko=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Zo=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lo(t,this.TimeBufferType),this.values=Lo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lo(e.times,Array),values:Lo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Eb(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ko,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Uo;Xi=class extends Sn{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=na;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;Yo=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};Yo.prototype.ValueTypeName="color";jo=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};jo.prototype.ValueTypeName="number";Jo=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ln.slerpFlat(s,0,a,l-o,a,l,c);return s}},_a=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends Sn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=na;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;Qo=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};Qo.prototype.ValueTypeName="vector";el=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ap=new el,tl=class{constructor(e){this.manager=e!==void 0?e:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";ya=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mh=new Dt,Lf=new z,kf=new z,Ch=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kf),t.updateMatrixWorld(),Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sa=class extends ua{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ph=class extends Ch{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ma=class extends ya{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},nl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},eu="\\[\\]\\.:\\/",Ab=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",Tb="[^"+eu.replace("\\.","")+"]",Rb=/((?:WC+[\/:])*)/.source.replace("WC",tu),Cb=/(WCOD+)?/.source.replace("WCOD",Tb),Pb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),Ib=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),Db=new RegExp("^"+Rb+Cb+Pb+Ib+"$"),Lb=["material","materials","bones","map"],Ih=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ab,"")}static parseTrackName(e){let t=Db.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Lb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Ih;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];J1=new Float32Array(1),ms=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},wa=class extends ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Yp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Fb(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],b=u[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let b=u[f];n.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}function vy(n,e,t,i,r,s,a){let o=new nt(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?t:e).get(x)),x}function b(E){let x=!1,M=g(E);M===null?p(o,c):M&&M.isColor&&(p(M,1),x=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===Ea)?(h===void 0&&(h=new on(new us(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Mr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),wr.copy(x.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(wr)),h.material.toneMapped=st.getTransfer(M.colorSpace)!==ut,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new on(new va(2,2),new yn({name:"BackgroundMaterial",uniforms:Mr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(M.colorSpace)!==ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,x){E.getRGB(ql,Qh(n)),i.buffers.color.setClear(ql.r,ql.g,ql.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,x=1){o.set(E),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(o,c)},render:b,addToRenderList:m,dispose:S}}function by(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(_,T,N,L,U){let D=!1,O=u(L,N,T);s!==O&&(s=O,l(s.object)),D=f(_,L,N,U),D&&g(_,L,N,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(_,T,N,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,T,N){let L=N.wireframe===!0,U=i[_.id];U===void 0&&(U={},i[_.id]=U);let D=U[T.id];D===void 0&&(D={},U[T.id]=D);let O=D[L];return O===void 0&&(O=d(c()),D[L]=O),O}function d(_){let T=[],N=[],L=[];for(let U=0;U<t;U++)T[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:L,object:_,attributes:{},index:null}}function f(_,T,N,L){let U=s.attributes,D=T.attributes,O=0,K=N.getAttributes();for(let H in K)if(K[H].location>=0){let le=U[H],fe=D[H];if(fe===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(fe=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(fe=_.instanceColor)),le===void 0||le.attribute!==fe||fe&&le.data!==fe.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function g(_,T,N,L){let U={},D=T.attributes,O=0,K=N.getAttributes();for(let H in K)if(K[H].location>=0){let le=D[H];le===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(le=_.instanceColor));let fe={};fe.attribute=le,le&&le.data&&(fe.data=le.data),U[H]=fe,O++}s.attributes=U,s.attributesNum=O,s.index=L}function b(){let _=s.newAttributes;for(let T=0,N=_.length;T<N;T++)_[T]=0}function m(_){p(_,0)}function p(_,T){let N=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;N[_]=1,L[_]===0&&(n.enableVertexAttribArray(_),L[_]=1),U[_]!==T&&(n.vertexAttribDivisor(_,T),U[_]=T)}function S(){let _=s.newAttributes,T=s.enabledAttributes;for(let N=0,L=T.length;N<L;N++)T[N]!==_[N]&&(n.disableVertexAttribArray(N),T[N]=0)}function E(_,T,N,L,U,D,O){O===!0?n.vertexAttribIPointer(_,T,N,U,D):n.vertexAttribPointer(_,T,N,L,U,D)}function x(_,T,N,L){b();let U=L.attributes,D=N.getAttributes(),O=T.defaultAttributeValues;for(let K in D){let H=D[K];if(H.location>=0){let Q=U[K];if(Q===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let le=Q.normalized,fe=Q.itemSize,De=e.get(Q);if(De===void 0)continue;let Ye=De.buffer,at=De.type,Xe=De.bytesPerElement,Z=at===n.INT||at===n.UNSIGNED_INT||Q.gpuType===fl;if(Q.isInterleavedBufferAttribute){let j=Q.data,ve=j.stride,Ce=Q.offset;if(j.isInstancedInterleavedBuffer){for(let Se=0;Se<H.locationSize;Se++)p(H.location+Se,j.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Se=0;Se<H.locationSize;Se++)m(H.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let Se=0;Se<H.locationSize;Se++)E(H.location+Se,fe/H.locationSize,at,le,ve*Xe,(Ce+fe/H.locationSize*Se)*Xe,Z)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)p(H.location+j,Q.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let j=0;j<H.locationSize;j++)E(H.location+j,fe/H.locationSize,at,le,fe*Xe,fe/H.locationSize*j*Xe,Z)}}else if(O!==void 0){let le=O[K];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(H.location,le);break;case 3:n.vertexAttrib3fv(H.location,le);break;case 4:n.vertexAttrib4fv(H.location,le);break;default:n.vertexAttrib1fv(H.location,le)}}}}S()}function M(){P();for(let _ in i){let T=i[_];for(let N in T){let L=T[N];for(let U in L)h(L[U].object),delete L[U];delete T[N]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let T=i[_.id];for(let N in T){let L=T[N];for(let U in L)h(L[U].object),delete L[U];delete T[N]}delete i[_.id]}function C(_){for(let T in i){let N=i[T];if(N[_.id]===void 0)continue;let L=N[_.id];for(let U in L)h(L[U].object),delete L[U];delete N[_.id]}}function P(){v(),a=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:m,disableUnusedAttributes:S}}function xy(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*d[b];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function _y(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==kn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==qn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ai&&!P)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:M,maxSamples:A}}function yy(n){let e=this,t=null,i=0,r=!1,s=!1,a=new In,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let S=s?0:i,E=S*4,x=p.clippingState||null;c.value=x,x=h(g,d,E,f);for(let M=0;M!==E;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=f+b*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,x=f;E!==b;++E,x+=4)a.copy(u[E]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function Sy(n){let e=new WeakMap;function t(a,o){return o===hl?a.mapping=yr:o===ul&&(a.mapping=Sr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===hl||o===ul)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Go(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function wy(n){let e=[],t=[],i=[],r=n,s=n-Ss+1+Tp.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Ss?c=Tp[a-n+Ss-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,b=3,m=2,p=1,S=new Float32Array(b*g*f),E=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,P=A>2?0:-1,v=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];S.set(v,b*g*A),E.set(d,m*g*A);let _=[A,A,A,A,A,A];x.set(_,p*g*A)}let M=new ii;M.setAttribute("position",new sn(S,b)),M.setAttribute("uv",new sn(E,m)),M.setAttribute("faceIndex",new sn(x,p)),e.push(M),r>Ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Pp(n,e,t){let i=new ni(n,e,t);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ey(n,e,t){let i=new Float32Array(Tr),r=new z(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bu(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Ip(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Dp(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function bu(){return`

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
	`}function Ay(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===hl||c===ul,h=c===yr||c===Sr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Yl(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Yl(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ty(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&cs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ry(n,e,t,i){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,b=0;if(f!==null){let S=f.array;b=f.version;for(let E=0,x=S.length;E<x;E+=3){let M=S[E+0],A=S[E+1],C=S[E+2];d.push(M,A,A,C,C,M)}}else if(g!==void 0){let S=g.array;b=g.version;for(let E=0,x=S.length/3-1;E<x;E+=3){let M=E+0,A=E+1,C=E+2;d.push(M,A,A,C,C,M)}}else return;let m=new(Jh(d)?ha:ca)(d,1);m.version=b;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Cy(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,b,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*b[S];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Py(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Iy(n,e,t){let i=new WeakMap,r=new Et;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let v=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),b===!0&&(E=3);let x=o.attributes.position.count*E,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*M*4*u),C=new aa(A,x,M,u);C.type=ai,C.needsUpdate=!0;let P=E*4;for(let _=0;_<u;_++){let T=m[_],N=p[_],L=S[_],U=x*M*4*_;for(let D=0;D<T.count;D++){let O=D*P;f===!0&&(r.fromBufferAttribute(T,D),A[U+O+0]=r.x,A[U+O+1]=r.y,A[U+O+2]=r.z,A[U+O+3]=0),g===!0&&(r.fromBufferAttribute(N,D),A[U+O+4]=r.x,A[U+O+5]=r.y,A[U+O+6]=r.z,A[U+O+7]=0),b===!0&&(r.fromBufferAttribute(L,D),A[U+O+8]=r.x,A[U+O+9]=r.y,A[U+O+10]=r.z,A[U+O+11]=L.itemSize===4?r.w:1)}}d={count:u,texture:C,size:new ke(x,M)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Dy(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}function ws(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=kp[r];if(s===void 0&&(s=new Float32Array(r),kp[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jl(n,e){let t=Np[e];t===void 0&&(t=new Int32Array(e),Np[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Up.set(i),n.uniformMatrix2fv(this.addr,!1,Up),Ft(t,i)}}function Uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;zp.set(i),n.uniformMatrix3fv(this.addr,!1,zp),Ft(t,i)}}function By(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Fp.set(i),n.uniformMatrix4fv(this.addr,!1,Fp),Ft(t,i)}}function Oy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function Wy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function Ky(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Lp.compareFunction=Kh,s=Lp):s=jp,t.setTexture2D(e||s,r)}function Zy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Qp,r)}function Yy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||em,r)}function jy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Jp,r)}function Jy(n){switch(n){case 5126:return Ly;case 35664:return ky;case 35665:return Ny;case 35666:return Fy;case 35674:return zy;case 35675:return Uy;case 35676:return By;case 5124:case 35670:return Oy;case 35667:case 35671:return Vy;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return $y;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return jy}}function Qy(n,e){n.uniform1fv(this.addr,e)}function eS(n,e){let t=ws(e,this.size,2);n.uniform2fv(this.addr,t)}function tS(n,e){let t=ws(e,this.size,3);n.uniform3fv(this.addr,t)}function nS(n,e){let t=ws(e,this.size,4);n.uniform4fv(this.addr,t)}function iS(n,e){let t=ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rS(n,e){let t=ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sS(n,e){let t=ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function aS(n,e){n.uniform1iv(this.addr,e)}function oS(n,e){n.uniform2iv(this.addr,e)}function lS(n,e){n.uniform3iv(this.addr,e)}function cS(n,e){n.uniform4iv(this.addr,e)}function hS(n,e){n.uniform1uiv(this.addr,e)}function uS(n,e){n.uniform2uiv(this.addr,e)}function dS(n,e){n.uniform3uiv(this.addr,e)}function fS(n,e){n.uniform4uiv(this.addr,e)}function pS(n,e,t){let i=this.cache,r=e.length,s=Jl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ft(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||jp,s[a])}function mS(n,e,t){let i=this.cache,r=e.length,s=Jl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ft(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Qp,s[a])}function gS(n,e,t){let i=this.cache,r=e.length,s=Jl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ft(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||em,s[a])}function vS(n,e,t){let i=this.cache,r=e.length,s=Jl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ft(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Jp,s[a])}function bS(n){switch(n){case 5126:return Qy;case 35664:return eS;case 35665:return tS;case 35666:return nS;case 35674:return iS;case 35675:return rS;case 35676:return sS;case 5124:case 35670:return aS;case 35667:case 35671:return oS;case 35668:case 35672:return lS;case 35669:case 35673:return cS;case 5125:return hS;case 36294:return uS;case 36295:return dS;case 36296:return fS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return vS}}function Bp(n,e){n.seq.push(e),n.map[e.id]=e}function xS(n,e,t){let i=n.name,r=i.length;for(cu.lastIndex=0;;){let s=cu.exec(i),a=cu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Bp(t,l===void 0?new hu(o,n,e):new uu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new du(o),Bp(t,u)),t=u}}}function Op(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function SS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function MS(n){st._getMatrix(Vp,st.workingColorSpace,n);let e=`mat3( ${Vp.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+SS(n.getShaderSource(e),o)}else return s}function wS(n,e){let t=MS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ES(n,e){let t;switch(e){case rp:t="Linear";break;case sp:t="Reinhard";break;case ap:t="Cineon";break;case op:t="ACESFilmic";break;case cp:t="AgX";break;case hp:t="Neutral";break;case lp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function AS(){st.getLuminanceCoefficients(Zl);let n=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function RS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function CS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ia(n){return n!==""}function Gp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function fu(n){return n.replace(PS,DS)}function DS(n,e){let t=qe[e];if(t===void 0){let i=IS.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fu(t)}function $p(n){return n.replace(LS,kS)}function kS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function NS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function FS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case Sr:e="ENVMAP_TYPE_CUBE";break;case Ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Sr&&(e="ENVMAP_MODE_REFRACTION"),e}function US(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zh:e="ENVMAP_BLENDING_MULTIPLY";break;case np:e="ENVMAP_BLENDING_MIX";break;case ip:e="ENVMAP_BLENDING_ADD";break}return e}function BS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function OS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=NS(t),l=FS(t),h=zS(t),u=US(t),d=BS(t),f=TS(t),g=RS(s),b=r.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(m=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ei?ES("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,wS("linearToOutputTexel",t.outputColorSpace),AS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),a=fu(a),a=Gp(a,t),a=Wp(a,t),o=fu(o),o=Gp(o,t),o=Wp(o,t),a=$p(a),o=$p(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=S+m+a,x=S+p+o,M=Op(r,r.VERTEX_SHADER,E),A=Op(r,r.FRAGMENT_SHADER,x);r.attachShader(b,M),r.attachShader(b,A),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function C(T){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(b)||"",L=r.getShaderInfoLog(M)||"",U=r.getShaderInfoLog(A)||"",D=N.trim(),O=L.trim(),K=U.trim(),H=!0,Q=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,M,A);else{let le=Hp(r,M,"vertex"),fe=Hp(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+le+`
`+fe)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||K==="")&&(Q=!1);Q&&(T.diagnostics={runnable:H,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:K,prefix:p}})}r.deleteShader(M),r.deleteShader(A),P=new Ms(r,b),v=CS(r,b)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(b,_S)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yS++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=A,this}function HS(n,e,t,i,r,s,a){let o=new oa,c=new pu,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,T,N,L){let U=N.fog,D=L.geometry,O=v.isMeshStandardMaterial?N.environment:null,K=(v.isMeshStandardMaterial?t:e).get(v.envMap||O),H=K&&K.mapping===Ea?K.image.height:null,Q=g[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let le=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,fe=le!==void 0?le.length:0,De=0;D.morphAttributes.position!==void 0&&(De=1),D.morphAttributes.normal!==void 0&&(De=2),D.morphAttributes.color!==void 0&&(De=3);let Ye,at,Xe,Z;if(Q){let ct=oi[Q];Ye=ct.vertexShader,at=ct.fragmentShader}else Ye=v.vertexShader,at=v.fragmentShader,c.update(v),Xe=c.getVertexShaderID(v),Z=c.getFragmentShaderID(v);let j=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ce=L.isInstancedMesh===!0,Se=L.isBatchedMesh===!0,je=!!v.map,Ot=!!v.matcap,I=!!K,dt=!!v.aoMap,Oe=!!v.lightMap,Pe=!!v.bumpMap,$=!!v.normalMap,xe=!!v.displacementMap,se=!!v.emissiveMap,Te=!!v.metalnessMap,Pt=!!v.roughnessMap,It=v.anisotropy>0,R=v.clearcoat>0,y=v.dispersion>0,V=v.iridescence>0,q=v.sheen>0,J=v.transmission>0,X=It&&!!v.anisotropyMap,Ae=R&&!!v.clearcoatMap,ae=R&&!!v.clearcoatNormalMap,Me=R&&!!v.clearcoatRoughnessMap,we=V&&!!v.iridescenceMap,ne=V&&!!v.iridescenceThicknessMap,de=q&&!!v.sheenColorMap,Fe=q&&!!v.sheenRoughnessMap,Ee=!!v.specularMap,he=!!v.specularColorMap,We=!!v.specularIntensityMap,k=J&&!!v.transmissionMap,ie=J&&!!v.thicknessMap,oe=!!v.gradientMap,be=!!v.alphaMap,ee=v.alphaTest>0,Y=!!v.alphaHash,ye=!!v.extensions,Ge=Ei;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let vt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Ye,fragmentShader:at,defines:v.defines,customVertexShaderID:Xe,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Se,batchingColor:Se&&L._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&L.instanceColor!==null,instancingMorph:Ce&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:br,alphaToCoverage:!!v.alphaToCoverage,map:je,matcap:Ot,envMap:I,envMapMode:I&&K.mapping,envMapCubeUVHeight:H,aoMap:dt,lightMap:Oe,bumpMap:Pe,normalMap:$,displacementMap:d&&xe,emissiveMap:se,normalMapObjectSpace:$&&v.normalMapType===pp,normalMapTangentSpace:$&&v.normalMapType===qh,metalnessMap:Te,roughnessMap:Pt,anisotropy:It,anisotropyMap:X,clearcoat:R,clearcoatMap:Ae,clearcoatNormalMap:ae,clearcoatRoughnessMap:Me,dispersion:y,iridescence:V,iridescenceMap:we,iridescenceThicknessMap:ne,sheen:q,sheenColorMap:de,sheenRoughnessMap:Fe,specularMap:Ee,specularColorMap:he,specularIntensityMap:We,transmission:J,transmissionMap:k,thicknessMap:ie,gradientMap:oe,opaque:v.transparent===!1&&v.blending===gr&&v.alphaToCoverage===!1,alphaMap:be,alphaTest:ee,alphaHash:Y,combine:v.combine,mapUv:je&&b(v.map.channel),aoMapUv:dt&&b(v.aoMap.channel),lightMapUv:Oe&&b(v.lightMap.channel),bumpMapUv:Pe&&b(v.bumpMap.channel),normalMapUv:$&&b(v.normalMap.channel),displacementMapUv:xe&&b(v.displacementMap.channel),emissiveMapUv:se&&b(v.emissiveMap.channel),metalnessMapUv:Te&&b(v.metalnessMap.channel),roughnessMapUv:Pt&&b(v.roughnessMap.channel),anisotropyMapUv:X&&b(v.anisotropyMap.channel),clearcoatMapUv:Ae&&b(v.clearcoatMap.channel),clearcoatNormalMapUv:ae&&b(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&b(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&b(v.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&b(v.iridescenceThicknessMap.channel),sheenColorMapUv:de&&b(v.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&b(v.sheenRoughnessMap.channel),specularMapUv:Ee&&b(v.specularMap.channel),specularColorMapUv:he&&b(v.specularColorMap.channel),specularIntensityMapUv:We&&b(v.specularIntensityMap.channel),transmissionMapUv:k&&b(v.transmissionMap.channel),thicknessMapUv:ie&&b(v.thicknessMap.channel),alphaMapUv:be&&b(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&($||It),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(je||be),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:De,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:je&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===ut,decodeVideoTextureEmissive:se&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===si,flipSided:v.side===Ht,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)_.push(T),_.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(S(_,v),E(_,v),_.push(n.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function S(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function E(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)}function x(v){let _=g[v.type],T;if(_){let N=oi[_];T=Ep.clone(N.uniforms)}else T=v.uniforms;return T}function M(v,_){let T;for(let N=0,L=h.length;N<L;N++){let U=h[N];if(U.cacheKey===_){T=U,++T.usedTimes;break}}return T===void 0&&(T=new OS(n,_,v,s),h.push(T)),T}function A(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function C(v){c.remove(v)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function GS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function WS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,d,f,g,b,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=b,p.group=m),e++,p}function o(u,d,f,g,b,m){let p=a(u,d,f,g,b,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,b,m){let p=a(u,d,f,g,b,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||WS),i.length>1&&i.sort(d||qp),r.length>1&&r.sort(d||qp)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function $S(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Kp,n.set(i,[a])):r>=s.length?(a=new Kp,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function XS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new nt};break;case"SpotLight":t={position:new z,direction:new z,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function qS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function ZS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function YS(n){let e=new XS,t=qS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let r=new z,s=new Dt,a=new Dt;function o(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,S=0,E=0,x=0,M=0,A=0,C=0;l.sort(ZS);for(let v=0,_=l.length;v<_;v++){let T=l[v],N=T.color,L=T.intensity,U=T.distance,D=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=N.r*L,u+=N.g*L,d+=N.b*L;else if(T.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(T.sh.coefficients[O],L);C++}else if(T.isDirectionalLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let K=T.shadow,H=t.get(T);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=T.shadow.matrix,S++}i.directional[f]=O,f++}else if(T.isSpotLight){let O=e.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(N).multiplyScalar(L),O.distance=U,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,i.spot[b]=O;let K=T.shadow;if(T.map&&(i.spotLightMap[M]=T.map,M++,K.updateMatrices(T),T.castShadow&&A++),i.spotLightMatrix[b]=K.matrix,T.castShadow){let H=t.get(T);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[b]=H,i.spotShadowMap[b]=D,x++}b++}else if(T.isRectAreaLight){let O=e.get(T);O.color.copy(N).multiplyScalar(L),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=O,m++}else if(T.isPointLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let K=T.shadow,H=t.get(T);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=T.shadow.matrix,E++}i.point[g]=O,g++}else if(T.isHemisphereLight){let O=e.get(T);O.skyColor.copy(T.color).multiplyScalar(L),O.groundColor.copy(T.groundColor).multiplyScalar(L),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=x+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=b,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=C,i.version=KS++)}function c(l,h){let u=0,d=0,f=0,g=0,b=0,m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let E=l[p];if(E.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(E.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let x=i.hemi[b];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:i}}function Zp(n){let e=new YS(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function jS(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Zp(n),e.set(r,[o])):s>=a.length?(o=new Zp(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function eM(n,e,t){let i=new fs,r=new ke,s=new ke,a=new Et,o=new $o({depthPacking:fp}),c=new Xo,l={},h=t.maxTextureSize,u={[Mi]:Ht,[Ht]:Mi,[si]:si},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:JS,fragmentShader:QS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ii;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new on(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let p=this.type;this.render=function(A,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let v=n.getRenderTarget(),_=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),N=n.state;N.setBlending(wi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==ri&&this.type===ri,U=p===ri&&this.type!==ri;for(let D=0,O=A.length;D<O;D++){let K=A[D],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let Q=H.getFrameExtents();if(r.multiply(Q),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,H.mapSize.y=s.y)),H.map===null||L===!0||U===!0){let fe=this.type!==ri?{minFilter:Dn,magFilter:Dn}:{};H.map!==null&&H.map.dispose(),H.map=new ni(r.x,r.y,fe),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let le=H.getViewportCount();for(let fe=0;fe<le;fe++){let De=H.getViewport(fe);a.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),N.viewport(a),H.updateMatrices(K,fe),i=H.getFrustum(),x(C,P,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===ri&&S(H,P),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,_,T)};function S(A,C){let P=e.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ni(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,P,d,b,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,P,f,b,null)}function E(A,C,P,v){let _=null,T=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)_=T;else if(_=P.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=_.uuid,L=C.uuid,U=l[N];U===void 0&&(U={},l[N]=U);let D=U[L];D===void 0&&(D=_.clone(),U[L]=D,C.addEventListener("dispose",M)),_=D}if(_.visible=C.visible,_.wireframe=C.wireframe,v===ri?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=n.properties.get(_);N.light=P}return _}function x(A,C,P,v,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let L=e.update(A),U=A.material;if(Array.isArray(U)){let D=L.groups;for(let O=0,K=D.length;O<K;O++){let H=D[O],Q=U[H.materialIndex];if(Q&&Q.visible){let le=E(A,Q,v,_);A.onBeforeShadow(n,A,C,P,L,le,H),n.renderBufferDirect(P,null,L,le,A,H),A.onAfterShadow(n,A,C,P,L,le,H)}}}else if(U.visible){let D=E(A,U,v,_);A.onBeforeShadow(n,A,C,P,L,D,null),n.renderBufferDirect(P,null,L,D,A,null),A.onAfterShadow(n,A,C,P,L,D,null)}}let N=A.children;for(let L=0,U=N.length;L<U;L++)x(N[L],C,P,v,_)}function M(A){A.target.removeEventListener("dispose",M);for(let P in l){let v=l[P],_=A.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}function nM(n,e){function t(){let k=!1,ie=new Et,oe=null,be=new Et(0,0,0,0);return{setMask:function(ee){oe!==ee&&!k&&(n.colorMask(ee,ee,ee,ee),oe=ee)},setLocked:function(ee){k=ee},setClear:function(ee,Y,ye,Ge,vt){vt===!0&&(ee*=Ge,Y*=Ge,ye*=Ge),ie.set(ee,Y,ye,Ge),be.equals(ie)===!1&&(n.clearColor(ee,Y,ye,Ge),be.copy(ie))},reset:function(){k=!1,oe=null,be.set(-1,0,0,0)}}}function i(){let k=!1,ie=!1,oe=null,be=null,ee=null;return{setReversed:function(Y){if(ie!==Y){let ye=e.get("EXT_clip_control");Y?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),ie=Y;let Ge=ee;ee=null,this.setClear(Ge)}},getReversed:function(){return ie},setTest:function(Y){Y?j(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(Y){oe!==Y&&!k&&(n.depthMask(Y),oe=Y)},setFunc:function(Y){if(ie&&(Y=tM[Y]),be!==Y){switch(Y){case il:n.depthFunc(n.NEVER);break;case rl:n.depthFunc(n.ALWAYS);break;case sl:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Y}},setLocked:function(Y){k=Y},setClear:function(Y){ee!==Y&&(ie&&(Y=1-Y),n.clearDepth(Y),ee=Y)},reset:function(){k=!1,oe=null,be=null,ee=null,ie=!1}}}function r(){let k=!1,ie=null,oe=null,be=null,ee=null,Y=null,ye=null,Ge=null,vt=null;return{setTest:function(ct){k||(ct?j(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(ct){ie!==ct&&!k&&(n.stencilMask(ct),ie=ct)},setFunc:function(ct,gi,ei){(oe!==ct||be!==gi||ee!==ei)&&(n.stencilFunc(ct,gi,ei),oe=ct,be=gi,ee=ei)},setOp:function(ct,gi,ei){(Y!==ct||ye!==gi||Ge!==ei)&&(n.stencilOp(ct,gi,ei),Y=ct,ye=gi,Ge=ei)},setLocked:function(ct){k=ct},setClear:function(ct){vt!==ct&&(n.clearStencil(ct),vt=ct)},reset:function(){k=!1,ie=null,oe=null,be=null,ee=null,Y=null,ye=null,Ge=null,vt=null}}}let s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,S=null,E=null,x=null,M=null,A=null,C=new nt(0,0,0),P=0,v=!1,_=null,T=null,N=null,L=null,U=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=K>=2);let Q=null,le={},fe=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),Ye=new Et().fromArray(fe),at=new Et().fromArray(De);function Xe(k,ie,oe,be){let ee=new Uint8Array(4),Y=n.createTexture();n.bindTexture(k,Y),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<oe;ye++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(ie+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return Y}let Z={};Z[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(vr),Pe(!1),$(Dh),j(n.CULL_FACE),dt(wi);function j(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function ve(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ce(k,ie){return u[k]!==ie?(n.bindFramebuffer(k,ie),u[k]=ie,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ie),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Se(k,ie){let oe=f,be=!1;if(k){oe=d.get(ie),oe===void 0&&(oe=[],d.set(ie,oe));let ee=k.textures;if(oe.length!==ee.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,ye=ee.length;Y<ye;Y++)oe[Y]=n.COLOR_ATTACHMENT0+Y;oe.length=ee.length,be=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,be=!0);be&&n.drawBuffers(oe)}function je(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let Ot={[Oi]:n.FUNC_ADD,[Bf]:n.FUNC_SUBTRACT,[Of]:n.FUNC_REVERSE_SUBTRACT};Ot[Vf]=n.MIN,Ot[Hf]=n.MAX;let I={[Gf]:n.ZERO,[Wf]:n.ONE,[$f]:n.SRC_COLOR,[No]:n.SRC_ALPHA,[jf]:n.SRC_ALPHA_SATURATE,[Zf]:n.DST_COLOR,[qf]:n.DST_ALPHA,[Xf]:n.ONE_MINUS_SRC_COLOR,[Fo]:n.ONE_MINUS_SRC_ALPHA,[Yf]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[Jf]:n.CONSTANT_COLOR,[Qf]:n.ONE_MINUS_CONSTANT_COLOR,[ep]:n.CONSTANT_ALPHA,[tp]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(k,ie,oe,be,ee,Y,ye,Ge,vt,ct){if(k===wi){b===!0&&(ve(n.BLEND),b=!1);return}if(b===!1&&(j(n.BLEND),b=!0),k!==Uf){if(k!==m||ct!==v){if((p!==Oi||x!==Oi)&&(n.blendEquation(n.FUNC_ADD),p=Oi,x=Oi),ct)switch(k){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,E=null,M=null,A=null,C.set(0,0,0),P=0,m=k,v=ct}return}ee=ee||ie,Y=Y||oe,ye=ye||be,(ie!==p||ee!==x)&&(n.blendEquationSeparate(Ot[ie],Ot[ee]),p=ie,x=ee),(oe!==S||be!==E||Y!==M||ye!==A)&&(n.blendFuncSeparate(I[oe],I[be],I[Y],I[ye]),S=oe,E=be,M=Y,A=ye),(Ge.equals(C)===!1||vt!==P)&&(n.blendColor(Ge.r,Ge.g,Ge.b,vt),C.copy(Ge),P=vt),m=k,v=!1}function Oe(k,ie){k.side===si?ve(n.CULL_FACE):j(n.CULL_FACE);let oe=k.side===Ht;ie&&(oe=!oe),Pe(oe),k.blending===gr&&k.transparent===!1?dt(wi):dt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let be=k.stencilWrite;o.setTest(be),be&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(k){_!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),_=k)}function $(k){k!==Nf?(j(n.CULL_FACE),k!==T&&(k===Dh?n.cullFace(n.BACK):k===Ff?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),T=k}function xe(k){k!==N&&(O&&n.lineWidth(k),N=k)}function se(k,ie,oe){k?(j(n.POLYGON_OFFSET_FILL),(L!==ie||U!==oe)&&(n.polygonOffset(ie,oe),L=ie,U=oe)):ve(n.POLYGON_OFFSET_FILL)}function Te(k){k?j(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Pt(k){k===void 0&&(k=n.TEXTURE0+D-1),Q!==k&&(n.activeTexture(k),Q=k)}function It(k,ie,oe){oe===void 0&&(Q===null?oe=n.TEXTURE0+D-1:oe=Q);let be=le[oe];be===void 0&&(be={type:void 0,texture:void 0},le[oe]=be),(be.type!==k||be.texture!==ie)&&(Q!==oe&&(n.activeTexture(oe),Q=oe),n.bindTexture(k,ie||Z[k]),be.type=k,be.texture=ie)}function R(){let k=le[Q];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(k){Ye.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Ye.copy(k))}function Fe(k){at.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),at.copy(k))}function Ee(k,ie){let oe=l.get(ie);oe===void 0&&(oe=new WeakMap,l.set(ie,oe));let be=oe.get(k);be===void 0&&(be=n.getUniformBlockIndex(ie,k.name),oe.set(k,be))}function he(k,ie){let be=l.get(ie).get(k);c.get(ie)!==be&&(n.uniformBlockBinding(ie,be,k.__bindingPointIndex),c.set(ie,be))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,le={},u={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,S=null,E=null,x=null,M=null,A=null,C=new nt(0,0,0),P=0,v=!1,_=null,T=null,N=null,L=null,U=null,Ye.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:ve,bindFramebuffer:Ce,drawBuffers:Se,useProgram:je,setBlending:dt,setMaterial:Oe,setFlipSided:Pe,setCullFace:$,setLineWidth:xe,setPolygonOffset:se,setScissorTest:Te,activeTexture:Pt,bindTexture:It,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:we,texImage3D:ne,updateUBOMapping:Ee,uniformBlockBinding:he,texStorage2D:ae,texStorage3D:Me,texSubImage2D:q,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:Ae,scissor:de,viewport:Fe,reset:We}}function iM(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return f?new OffscreenCanvas(R,y):sa("canvas")}function b(R,y,V){let q=1,J=It(R);if((J.width>V||J.height>V)&&(q=V/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let X=Math.floor(q*J.width),Ae=Math.floor(q*J.height);u===void 0&&(u=g(X,Ae));let ae=y?g(X,Ae):u;return ae.width=X,ae.height=Ae,ae.getContext("2d").drawImage(R,0,0,X,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+Ae+")."),ae}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,y,V,q,J=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=y;if(y===n.RED&&(V===n.FLOAT&&(X=n.R32F),V===n.HALF_FLOAT&&(X=n.R16F),V===n.UNSIGNED_BYTE&&(X=n.R8)),y===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.R8UI),V===n.UNSIGNED_SHORT&&(X=n.R16UI),V===n.UNSIGNED_INT&&(X=n.R32UI),V===n.BYTE&&(X=n.R8I),V===n.SHORT&&(X=n.R16I),V===n.INT&&(X=n.R32I)),y===n.RG&&(V===n.FLOAT&&(X=n.RG32F),V===n.HALF_FLOAT&&(X=n.RG16F),V===n.UNSIGNED_BYTE&&(X=n.RG8)),y===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RG8UI),V===n.UNSIGNED_SHORT&&(X=n.RG16UI),V===n.UNSIGNED_INT&&(X=n.RG32UI),V===n.BYTE&&(X=n.RG8I),V===n.SHORT&&(X=n.RG16I),V===n.INT&&(X=n.RG32I)),y===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RGB8UI),V===n.UNSIGNED_SHORT&&(X=n.RGB16UI),V===n.UNSIGNED_INT&&(X=n.RGB32UI),V===n.BYTE&&(X=n.RGB8I),V===n.SHORT&&(X=n.RGB16I),V===n.INT&&(X=n.RGB32I)),y===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),V===n.UNSIGNED_INT&&(X=n.RGBA32UI),V===n.BYTE&&(X=n.RGBA8I),V===n.SHORT&&(X=n.RGBA16I),V===n.INT&&(X=n.RGBA32I)),y===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),y===n.RGBA){let Ae=J?ia:st.getTransfer(q);V===n.FLOAT&&(X=n.RGBA32F),V===n.HALF_FLOAT&&(X=n.RGBA16F),V===n.UNSIGNED_BYTE&&(X=Ae===ut?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(R,y){let V;return R?y===null||y===ji||y===bs?V=n.DEPTH24_STENCIL8:y===ai?V=n.DEPTH32F_STENCIL8:y===gs&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ji||y===bs?V=n.DEPTH_COMPONENT24:y===ai?V=n.DEPTH_COMPONENT32F:y===gs&&(V=n.DEPTH_COMPONENT16),V}function M(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dn&&R.minFilter!==_n?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function A(R){let y=R.target;y.removeEventListener("dispose",A),P(y),y.isVideoTexture&&h.delete(y)}function C(R){let y=R.target;y.removeEventListener("dispose",C),_(y)}function P(R){let y=i.get(R);if(y.__webglInit===void 0)return;let V=R.source,q=d.get(V);if(q){let J=q[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&v(R),Object.keys(q).length===0&&d.delete(V)}i.remove(R)}function v(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let V=R.source,q=d.get(V);delete q[y.__cacheKey],a.memory.textures--}function _(R){let y=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let J=0;J<y.__webglFramebuffer[q].length;J++)n.deleteFramebuffer(y.__webglFramebuffer[q][J]);else n.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)n.deleteFramebuffer(y.__webglFramebuffer[q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=R.textures;for(let q=0,J=V.length;q<J;q++){let X=i.get(V[q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(V[q])}i.remove(R)}let T=0;function N(){T=0}function L(){let R=T;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),T+=1,R}function U(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function D(R,y){let V=i.get(R);if(R.isVideoTexture&&Te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,R,y);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+y)}function O(R,y){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Z(V,R,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+y)}function K(R,y){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Z(V,R,y);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+y)}function H(R,y){let V=i.get(R);if(R.version>0&&V.__version!==R.version){j(V,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+y)}let Q={[Vi]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},le={[Dn]:n.NEAREST,[up]:n.NEAREST_MIPMAP_NEAREST,[Aa]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[dl]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},fe={[mp]:n.NEVER,[yp]:n.ALWAYS,[gp]:n.LESS,[Kh]:n.LEQUAL,[vp]:n.EQUAL,[_p]:n.GEQUAL,[bp]:n.GREATER,[xp]:n.NOTEQUAL};function De(R,y){if(y.type===ai&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===_n||y.magFilter===dl||y.magFilter===Aa||y.magFilter===Yi||y.minFilter===_n||y.minFilter===dl||y.minFilter===Aa||y.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Q[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,le[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,le[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,fe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Dn||y.minFilter!==Aa&&y.minFilter!==Yi||y.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ye(R,y){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",A));let q=y.source,J=d.get(q);J===void 0&&(J={},d.set(q,J));let X=U(y);if(X!==R.__cacheKey){J[X]===void 0&&(J[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),J[X].usedTimes++;let Ae=J[R.__cacheKey];Ae!==void 0&&(J[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&v(y)),R.__cacheKey=X,R.__webglTexture=J[X].texture}return V}function at(R,y,V){return Math.floor(Math.floor(R/V)/y)}function Xe(R,y,V,q){let X=R.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,V,q,y.data);else{X.sort((ne,de)=>ne.start-de.start);let Ae=0;for(let ne=1;ne<X.length;ne++){let de=X[Ae],Fe=X[ne],Ee=de.start+de.count,he=at(Fe.start,y.width,4),We=at(de.start,y.width,4);Fe.start<=Ee+1&&he===We&&at(Fe.start+Fe.count-1,y.width,4)===he?de.count=Math.max(de.count,Fe.start+Fe.count-de.start):(++Ae,X[Ae]=Fe)}X.length=Ae+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),Me=n.getParameter(n.UNPACK_SKIP_PIXELS),we=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ne=0,de=X.length;ne<de;ne++){let Fe=X[ne],Ee=Math.floor(Fe.start/4),he=Math.ceil(Fe.count/4),We=Ee%y.width,k=Math.floor(Ee/y.width),ie=he,oe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,We,k,ie,oe,V,q,y.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function Z(R,y,V){let q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=n.TEXTURE_3D);let J=Ye(R,y),X=y.source;t.bindTexture(q,R.__webglTexture,n.TEXTURE0+V);let Ae=i.get(X);if(X.version!==Ae.__version||J===!0){t.activeTexture(n.TEXTURE0+V);let ae=st.getPrimaries(st.workingColorSpace),Me=y.colorSpace===Nn?null:st.getPrimaries(y.colorSpace),we=y.colorSpace===Nn||ae===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ne=b(y.image,!1,r.maxTextureSize);ne=Pt(y,ne);let de=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type),Ee=E(y.internalFormat,de,Fe,y.colorSpace,y.isVideoTexture);De(q,y);let he,We=y.mipmaps,k=y.isVideoTexture!==!0,ie=Ae.__version===void 0||J===!0,oe=X.dataReady,be=M(y,ne);if(y.isDepthTexture)Ee=x(y.format===xs,y.type),ie&&(k?t.texStorage2D(n.TEXTURE_2D,1,Ee,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Ee,ne.width,ne.height,0,de,Fe,null));else if(y.isDataTexture)if(We.length>0){k&&ie&&t.texStorage2D(n.TEXTURE_2D,be,Ee,We[0].width,We[0].height);for(let ee=0,Y=We.length;ee<Y;ee++)he=We[ee],k?oe&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,de,Fe,he.data):t.texImage2D(n.TEXTURE_2D,ee,Ee,he.width,he.height,0,de,Fe,he.data);y.generateMipmaps=!1}else k?(ie&&t.texStorage2D(n.TEXTURE_2D,be,Ee,ne.width,ne.height),oe&&Xe(y,ne,de,Fe)):t.texImage2D(n.TEXTURE_2D,0,Ee,ne.width,ne.height,0,de,Fe,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){k&&ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ee,We[0].width,We[0].height,ne.depth);for(let ee=0,Y=We.length;ee<Y;ee++)if(he=We[ee],y.format!==kn)if(de!==null)if(k){if(oe)if(y.layerUpdates.size>0){let ye=nu(he.width,he.height,y.format,y.type);for(let Ge of y.layerUpdates){let vt=he.data.subarray(Ge*ye/he.data.BYTES_PER_ELEMENT,(Ge+1)*ye/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ge,he.width,he.height,1,de,vt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,de,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Ee,he.width,he.height,ne.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,de,Fe,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Ee,he.width,he.height,ne.depth,0,de,Fe,he.data)}else{k&&ie&&t.texStorage2D(n.TEXTURE_2D,be,Ee,We[0].width,We[0].height);for(let ee=0,Y=We.length;ee<Y;ee++)he=We[ee],y.format!==kn?de!==null?k?oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Ee,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?oe&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,de,Fe,he.data):t.texImage2D(n.TEXTURE_2D,ee,Ee,he.width,he.height,0,de,Fe,he.data)}else if(y.isDataArrayTexture)if(k){if(ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ee,ne.width,ne.height,ne.depth),oe)if(y.layerUpdates.size>0){let ee=nu(ne.width,ne.height,y.format,y.type);for(let Y of y.layerUpdates){let ye=ne.data.subarray(Y*ee/ne.data.BYTES_PER_ELEMENT,(Y+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,ne.width,ne.height,1,de,Fe,ye)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,Fe,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,ne.width,ne.height,ne.depth,0,de,Fe,ne.data);else if(y.isData3DTexture)k?(ie&&t.texStorage3D(n.TEXTURE_3D,be,Ee,ne.width,ne.height,ne.depth),oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,Fe,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,ne.width,ne.height,ne.depth,0,de,Fe,ne.data);else if(y.isFramebufferTexture){if(ie)if(k)t.texStorage2D(n.TEXTURE_2D,be,Ee,ne.width,ne.height);else{let ee=ne.width,Y=ne.height;for(let ye=0;ye<be;ye++)t.texImage2D(n.TEXTURE_2D,ye,Ee,ee,Y,0,de,Fe,null),ee>>=1,Y>>=1}}else if(We.length>0){if(k&&ie){let ee=It(We[0]);t.texStorage2D(n.TEXTURE_2D,be,Ee,ee.width,ee.height)}for(let ee=0,Y=We.length;ee<Y;ee++)he=We[ee],k?oe&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,de,Fe,he):t.texImage2D(n.TEXTURE_2D,ee,Ee,de,Fe,he);y.generateMipmaps=!1}else if(k){if(ie){let ee=It(ne);t.texStorage2D(n.TEXTURE_2D,be,Ee,ee.width,ee.height)}oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Fe,ne)}else t.texImage2D(n.TEXTURE_2D,0,Ee,de,Fe,ne);m(y)&&p(q),Ae.__version=X.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function j(R,y,V){if(y.image.length!==6)return;let q=Ye(R,y),J=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let X=i.get(J);if(J.version!==X.__version||q===!0){t.activeTexture(n.TEXTURE0+V);let Ae=st.getPrimaries(st.workingColorSpace),ae=y.colorSpace===Nn?null:st.getPrimaries(y.colorSpace),Me=y.colorSpace===Nn||Ae===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let we=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,de=[];for(let Y=0;Y<6;Y++)!we&&!ne?de[Y]=b(y.image[Y],!0,r.maxCubemapSize):de[Y]=ne?y.image[Y].image:y.image[Y],de[Y]=Pt(y,de[Y]);let Fe=de[0],Ee=s.convert(y.format,y.colorSpace),he=s.convert(y.type),We=E(y.internalFormat,Ee,he,y.colorSpace),k=y.isVideoTexture!==!0,ie=X.__version===void 0||q===!0,oe=J.dataReady,be=M(y,Fe);De(n.TEXTURE_CUBE_MAP,y);let ee;if(we){k&&ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,We,Fe.width,Fe.height);for(let Y=0;Y<6;Y++){ee=de[Y].mipmaps;for(let ye=0;ye<ee.length;ye++){let Ge=ee[ye];y.format!==kn?Ee!==null?k?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ye,0,0,Ge.width,Ge.height,Ee,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ye,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ye,0,0,Ge.width,Ge.height,Ee,he,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ye,We,Ge.width,Ge.height,0,Ee,he,Ge.data)}}}else{if(ee=y.mipmaps,k&&ie){ee.length>0&&be++;let Y=It(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,We,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ne){k?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,de[Y].width,de[Y].height,Ee,he,de[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,We,de[Y].width,de[Y].height,0,Ee,he,de[Y].data);for(let ye=0;ye<ee.length;ye++){let vt=ee[ye].image[Y].image;k?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ye+1,0,0,vt.width,vt.height,Ee,he,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ye+1,We,vt.width,vt.height,0,Ee,he,vt.data)}}else{k?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ee,he,de[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,We,Ee,he,de[Y]);for(let ye=0;ye<ee.length;ye++){let Ge=ee[ye];k?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ye+1,0,0,Ee,he,Ge.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ye+1,We,Ee,he,Ge.image[Y])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),X.__version=J.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ve(R,y,V,q,J,X){let Ae=s.convert(V.format,V.colorSpace),ae=s.convert(V.type),Me=E(V.internalFormat,Ae,ae,V.colorSpace),we=i.get(y),ne=i.get(V);if(ne.__renderTarget=y,!we.__hasExternalTextures){let de=Math.max(1,y.width>>X),Fe=Math.max(1,y.height>>X);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,X,Me,de,Fe,y.depth,0,Ae,ae,null):t.texImage2D(J,X,Me,de,Fe,0,Ae,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),se(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,J,ne.__webglTexture,0,xe(y)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,J,ne.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(R,y,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let q=y.depthTexture,J=q&&q.isDepthTexture?q.type:null,X=x(y.stencilBuffer,J),Ae=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=xe(y);se(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,X,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,X,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,X,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,R)}else{let q=y.textures;for(let J=0;J<q.length;J++){let X=q[J],Ae=s.convert(X.format,X.colorSpace),ae=s.convert(X.type),Me=E(X.internalFormat,Ae,ae,X.colorSpace),we=xe(y);V&&se(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,Me,y.width,y.height):se(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,Me,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Me,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),D(y.depthTexture,0);let J=q.__webglTexture,X=xe(y);if(y.depthTexture.format===os)se(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(y.depthTexture.format===xs)se(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function je(R){let y=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=q}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let q=R.texture.mipmaps;q&&q.length>0?Se(y.__webglFramebuffer[0],R):Se(y.__webglFramebuffer,R)}else if(V){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=n.createRenderbuffer(),Ce(y.__webglDepthbuffer[q],R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ce(y.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(R,y,V){let q=i.get(R);y!==void 0&&ve(q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&je(R)}function I(R){let y=R.texture,V=i.get(R),q=i.get(y);R.addEventListener("dispose",C);let J=R.textures,X=R.isWebGLCubeRenderTarget===!0,Ae=J.length>1;if(Ae||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=y.version,a.memory.textures++),X){V.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[ae]=[];for(let Me=0;Me<y.mipmaps.length;Me++)V.__webglFramebuffer[ae][Me]=n.createFramebuffer()}else V.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)V.__webglFramebuffer[ae]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ae=0,Me=J.length;ae<Me;ae++){let we=i.get(J[ae]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&se(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ae=0;ae<J.length;ae++){let Me=J[ae];V.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ae]);let we=s.convert(Me.format,Me.colorSpace),ne=s.convert(Me.type),de=E(Me.internalFormat,we,ne,Me.colorSpace,R.isXRRenderTarget===!0),Fe=xe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,de,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,V.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),De(n.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let Me=0;Me<y.mipmaps.length;Me++)ve(V.__webglFramebuffer[ae][Me],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me);else ve(V.__webglFramebuffer[ae],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ae=0,Me=J.length;ae<Me;ae++){let we=J[ae],ne=i.get(we),de=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),De(de,we),ve(V.__webglFramebuffer,R,we,n.COLOR_ATTACHMENT0+ae,de,0),m(we)&&p(de)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,q.__webglTexture),De(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let Me=0;Me<y.mipmaps.length;Me++)ve(V.__webglFramebuffer[Me],R,y,n.COLOR_ATTACHMENT0,ae,Me);else ve(V.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,ae,0);m(y)&&p(ae),t.unbindTexture()}R.depthBuffer&&je(R)}function dt(R){let y=R.textures;for(let V=0,q=y.length;V<q;V++){let J=y[V];if(m(J)){let X=S(R),Ae=i.get(J).__webglTexture;t.bindTexture(X,Ae),p(X),t.unbindTexture()}}}let Oe=[],Pe=[];function $(R){if(R.samples>0){if(se(R)===!1){let y=R.textures,V=R.width,q=R.height,J=n.COLOR_BUFFER_BIT,X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(R),ae=y.length>1;if(ae)for(let we=0;we<y.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Me=R.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let we=0;we<y.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let ne=i.get(y[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,V,q,0,0,V,q,J,n.NEAREST),c===!0&&(Oe.length=0,Pe.length=0,Oe.push(n.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Oe.push(X),Pe.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let we=0;we<y.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let ne=i.get(y[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function xe(R){return Math.min(r.maxSamples,R.samples)}function se(R){let y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Te(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Pt(R,y){let V=R.colorSpace,q=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==br&&V!==Nn&&(st.getTransfer(V)===ut?(q!==kn||J!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function It(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Ot,this.setupRenderTarget=I,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=se}function rM(n,e){function t(i,r=Nn){let s,a=st.getTransfer(r);if(i===qn)return n.UNSIGNED_BYTE;if(i===pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===vs)return n.HALF_FLOAT;if(i===Gh)return n.ALPHA;if(i===Wh)return n.RGB;if(i===kn)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===$h)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===Xh)return n.RG;if(i===vl)return n.RG_INTEGER;if(i===bl)return n.RGBA_INTEGER;if(i===Ta||i===Ra||i===Ca||i===Pa)if(a===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===_l||i===yl||i===Sl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===wl||i===El)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ml||i===wl)return a===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===El)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Al||i===Tl||i===Rl||i===Cl||i===Pl||i===Il||i===Dl||i===Ll||i===kl||i===Nl||i===Fl||i===zl||i===Ul||i===Bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Al)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ul)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===Vl||i===Hl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ol)return a===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gl||i===Wl||i===$l||i===Xl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Gl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$l)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function lM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Qh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,E,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),b(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),E=S.envMap,x=S.envMapRotation;E&&(m.envMap.value=E,Er.copy(x),Er.x*=-1,Er.y*=-1,Er.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),m.envMapRotation.value.setFromMatrix4(oM.makeRotationFromEuler(Er)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cM(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){let x=E.program;i.uniformBlockBinding(S,x)}function l(S,E){let x=r[S.id];x===void 0&&(g(S),x=h(S),r[S.id]=x,S.addEventListener("dispose",m));let M=E.program;i.updateUBOMapping(S,M);let A=e.render.frame;s[S.id]!==A&&(d(S),s[S.id]=A)}function h(S){let E=u();S.__bindingPointIndex=E;let x=n.createBuffer(),M=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let E=r[S.id],x=S.uniforms,M=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,C=x.length;A<C;A++){let P=Array.isArray(x[A])?x[A]:[x[A]];for(let v=0,_=P.length;v<_;v++){let T=P[v];if(f(T,A,v,M)===!0){let N=T.__offset,L=Array.isArray(T.value)?T.value:[T.value],U=0;for(let D=0;D<L.length;D++){let O=L[D],K=b(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,N+U,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,E,x,M){let A=S.value,C=E+"_"+x;if(M[C]===void 0)return typeof A=="number"||typeof A=="boolean"?M[C]=A:M[C]=A.clone(),!0;{let P=M[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return M[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(S){let E=S.uniforms,x=0,M=16;for(let C=0,P=E.length;C<P;C++){let v=Array.isArray(E[C])?E[C]:[E[C]];for(let _=0,T=v.length;_<T;_++){let N=v[_],L=Array.isArray(N.value)?N.value:[N.value];for(let U=0,D=L.length;U<D;U++){let O=L[U],K=b(O),H=x%M,Q=H%K.boundary,le=H+Q;x+=Q,le!==0&&M-le<K.storage&&(x+=M-le),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=K.storage}}}let A=x%M;return A>0&&(x+=M-A),S.__size=x,S.__cache={},this}function b(S){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function m(S){let E=S.target;E.removeEventListener("dispose",m);let x=a.indexOf(E.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(let S in r)n.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var zb,Ub,Bb,Ob,Vb,Hb,Gb,Wb,$b,Xb,qb,Kb,Zb,Yb,jb,Jb,Qb,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,vx,bx,xx,_x,yx,Sx,Mx,wx,Ex,Ax,Tx,Rx,Cx,Px,Ix,Dx,Lx,kx,Nx,Fx,zx,Ux,Bx,Ox,Vx,Hx,Gx,Wx,$x,Xx,qx,Kx,Zx,Yx,jx,Jx,Qx,e_,t_,n_,i_,r_,s_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,v_,b_,x_,__,y_,S_,M_,w_,E_,A_,T_,R_,C_,P_,I_,D_,L_,k_,N_,F_,z_,U_,B_,O_,V_,H_,G_,W_,$_,X_,q_,K_,Z_,Y_,j_,J_,Q_,ey,ty,ny,iy,ry,sy,ay,oy,ly,cy,hy,uy,dy,fy,py,my,qe,ce,oi,ql,wr,gy,Ss,Tp,Tr,ru,Rp,su,au,ou,lu,Ar,ys,Cp,My,Yl,jp,Lp,Jp,Qp,em,kp,Np,Fp,zp,Up,hu,uu,du,cu,Ms,_S,yS,Vp,Zl,PS,IS,LS,VS,pu,mu,KS,JS,QS,tM,sM,aM,gu,vu,Er,oM,jl,xu=me(()=>{iu();iu();zb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ub=`#ifdef USE_ALPHAHASH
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
#endif`,Bb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ob=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gb=`#ifdef USE_AOMAP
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
#endif`,Wb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$b=`#ifdef USE_BATCHING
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
#endif`,Xb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yb=`#ifdef USE_IRIDESCENCE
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
#endif`,jb=`#ifdef USE_BUMPMAP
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
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ax=`#define PI 3.141592653589793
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
} // validated`,ox=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Nx=`struct PhysicalMaterial {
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
}`,Fx=`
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xx=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s_=`#ifdef USE_NORMALMAP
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
#endif`,a_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y_=`float getShadowMask() {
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
}`,S_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,A_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,j_=`uniform vec3 diffuse;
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
}`,J_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,ry=`#define PHONG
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
}`,sy=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,oy=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`#define TOON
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
}`,hy=`uniform float size;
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
}`,uy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:zb,alphahash_pars_fragment:Ub,alphamap_fragment:Bb,alphamap_pars_fragment:Ob,alphatest_fragment:Vb,alphatest_pars_fragment:Hb,aomap_fragment:Gb,aomap_pars_fragment:Wb,batching_pars_vertex:$b,batching_vertex:Xb,begin_vertex:qb,beginnormal_vertex:Kb,bsdfs:Zb,iridescence_fragment:Yb,bumpmap_pars_fragment:jb,clipping_planes_fragment:Jb,clipping_planes_pars_fragment:Qb,clipping_planes_pars_vertex:ex,clipping_planes_vertex:tx,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:rx,color_vertex:sx,common:ax,cube_uv_reflection_fragment:ox,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:hx,emissivemap_fragment:ux,emissivemap_pars_fragment:dx,colorspace_fragment:fx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:vx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Cx,envmap_vertex:xx,fog_vertex:_x,fog_pars_vertex:yx,fog_fragment:Sx,fog_pars_fragment:Mx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Ex,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Tx,lights_pars_begin:Rx,lights_toon_fragment:Px,lights_toon_pars_fragment:Ix,lights_phong_fragment:Dx,lights_phong_pars_fragment:Lx,lights_physical_fragment:kx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Fx,lights_fragment_maps:zx,lights_fragment_end:Ux,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Hx,map_fragment:Gx,map_pars_fragment:Wx,map_particle_fragment:$x,map_particle_pars_fragment:Xx,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Zx,morphcolor_vertex:Yx,morphnormal_vertex:jx,morphtarget_pars_vertex:Jx,morphtarget_vertex:Qx,normal_fragment_begin:e_,normal_fragment_maps:t_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:r_,normalmap_pars_fragment:s_,clearcoat_normal_fragment_begin:a_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:c_,opaque_fragment:h_,packing:u_,premultiplied_alpha_fragment:d_,project_vertex:f_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:x_,shadowmap_vertex:__,shadowmask_pars_fragment:y_,skinbase_vertex:S_,skinning_pars_vertex:M_,skinning_vertex:w_,skinnormal_vertex:E_,specularmap_fragment:A_,specularmap_pars_fragment:T_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:P_,transmission_pars_fragment:I_,uv_pars_fragment:D_,uv_pars_vertex:L_,uv_vertex:k_,worldpos_vertex:N_,background_vert:F_,background_frag:z_,backgroundCube_vert:U_,backgroundCube_frag:B_,cube_vert:O_,cube_frag:V_,depth_vert:H_,depth_frag:G_,distanceRGBA_vert:W_,distanceRGBA_frag:$_,equirect_vert:X_,equirect_frag:q_,linedashed_vert:K_,linedashed_frag:Z_,meshbasic_vert:Y_,meshbasic_frag:j_,meshlambert_vert:J_,meshlambert_frag:Q_,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:ry,meshphong_frag:sy,meshphysical_vert:ay,meshphysical_frag:oy,meshtoon_vert:ly,meshtoon_frag:cy,points_vert:hy,points_frag:uy,shadow_vert:dy,shadow_frag:fy,sprite_vert:py,sprite_frag:my},ce={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},oi={basic:{uniforms:Yt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Yt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Yt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Yt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Yt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Yt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Yt([ce.points,ce.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Yt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Yt([ce.common,ce.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Yt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Yt([ce.sprite,ce.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Yt([ce.common,ce.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Yt([ce.lights,ce.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};oi.physical={uniforms:Yt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};ql={r:0,b:0,g:0},wr=new Xn,gy=new Dt;Ss=4,Tp=[.125,.215,.35,.446,.526,.582],Tr=20,ru=new Sa,Rp=new nt,su=null,au=0,ou=0,lu=!1,Ar=(1+Math.sqrt(5))/2,ys=1/Ar,Cp=[new z(-Ar,ys,0),new z(Ar,ys,0),new z(-ys,0,Ar),new z(ys,0,Ar),new z(0,Ar,-ys),new z(0,Ar,ys),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],My=new z,Yl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=My}=s;su=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(su,au,ou),this._renderer.xr.enabled=lu,e.scissorTest=!1,Kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),su=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:vs,format:kn,colorSpace:br,depthBuffer:!1},r=Pp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wy(s)),this._blurMaterial=Ey(s,e,t)}return r}_compileMaterial(e){let t=new on(this._lodPlanes[0],e);this._renderer.compile(t,ru)}_sceneToCubeUV(e,t,i,r,s){let c=new qt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Rp),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let b=new la({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),m=new on(new us,b),p=!1,S=e.background;S?S.isColor&&(b.color.copy(S),e.background=null,p=!0):(b.color.copy(Rp),p=!0);for(let E=0;E<6;E++){let x=E%3;x===0?(c.up.set(0,l[E],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[E],s.y,s.z)):x===1?(c.up.set(0,0,l[E]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[E],s.z)):(c.up.set(0,l[E],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[E]));let M=this._cubeSize;Kl(r,x*M,E>2?M:0,M,M),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===yr||e.mapping===Sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ip());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new on(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Kl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,ru)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cp[(r-s-1)%Cp.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new on(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Tr-1),b=s/g,m=isFinite(s)?1+Math.floor(h*b):Tr;m>Tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Tr}`);let p=[],S=0;for(let C=0;C<Tr;++C){let P=C/b,v=Math.exp(-P*P/2);p.push(v),C===0?S+=v:C<m&&(S+=2*v)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;let x=this._sizeLods[r],M=3*x*(r>E-Ss?r-E+Ss:0),A=4*(this._cubeSize-x);Kl(t,M,A,3*x,2*x),c.setRenderTarget(t),c.render(u,ru)}};jp=new Zt,Lp=new pa(1,1),Jp=new aa,Qp=new Vo,em=new da,kp=[],Np=[],Fp=new Float32Array(16),zp=new Float32Array(9),Up=new Float32Array(4);hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jy(t.type)}},uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bS(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},cu=/(\w+)(\])?(\[|\.)?/g;Ms=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);xS(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};_S=37297,yS=0;Vp=new Ve;Zl=new z;PS=/^[ \t]*#include +<([\w\d./]+)>/gm;IS=new Map;LS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;VS=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mu(e),t.set(e,i)),i}},mu=class{constructor(e){this.id=VS++,this.code=e,this.usedTimes=0}};KS=0;JS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QS=`uniform sampler2D shadow_pass;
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
}`;tM={[il]:rl,[sl]:ll,[al]:cl,[vr]:ol,[rl]:il,[ll]:sl,[cl]:al,[ol]:vr};sM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aM=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yn({vertexShader:sM,fragmentShader:aM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends ti{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,b=typeof XRWebGLBinding<"u",m=new gu,p={},S=t.getContextAttributes(),E=null,x=null,M=[],A=[],C=new ke,P=null,v=new qt;v.viewport=new Et;let _=new qt;_.viewport=new Et;let T=[v,_],N=new nl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=M[Z];return j===void 0&&(j=new ds,M[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=M[Z];return j===void 0&&(j=new ds,M[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=M[Z];return j===void 0&&(j=new ds,M[Z]=j),j.getHandSpace()};function D(Z){let j=A.indexOf(Z.inputSource);if(j===-1)return;let ve=M[j];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,l||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",K);for(let Z=0;Z<M.length;Z++){let j=A[Z];j!==null&&(A[Z]=null,M[Z].disconnect(j))}L=null,U=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(E),f=null,d=null,u=null,r=null,x=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",O),r.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ce=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?xs:os,Ce=S.stencil?bs:ji);let je={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(je),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ni(d.textureWidth,d.textureHeight,{format:kn,type:qn,depthTexture:new pa(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ni(f.framebufferWidth,f.framebufferHeight,{format:kn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Xe.setContext(r),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let j=0;j<Z.removed.length;j++){let ve=Z.removed[j],Ce=A.indexOf(ve);Ce>=0&&(A[Ce]=null,M[Ce].disconnect(ve))}for(let j=0;j<Z.added.length;j++){let ve=Z.added[j],Ce=A.indexOf(ve);if(Ce===-1){for(let je=0;je<M.length;je++)if(je>=A.length){A.push(ve),Ce=je;break}else if(A[je]===null){A[je]=ve,Ce=je;break}if(Ce===-1)break}let Se=M[Ce];Se&&Se.connect(ve)}}let H=new z,Q=new z;function le(Z,j,ve){H.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);let Ce=H.distanceTo(Q),Se=j.projectionMatrix.elements,je=ve.projectionMatrix.elements,Ot=Se[14]/(Se[10]-1),I=Se[14]/(Se[10]+1),dt=(Se[9]+1)/Se[5],Oe=(Se[9]-1)/Se[5],Pe=(Se[8]-1)/Se[0],$=(je[8]+1)/je[0],xe=Ot*Pe,se=Ot*$,Te=Ce/(-Pe+$),Pt=Te*-Pe;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Pt),Z.translateZ(Te),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Se[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let It=Ot+Te,R=I+Te,y=xe-Pt,V=se+(Ce-Pt),q=dt*I/R*It,J=Oe*I/R*It;Z.projectionMatrix.makePerspective(y,V,q,J,It,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function fe(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let j=Z.near,ve=Z.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),N.near=_.near=v.near=j,N.far=_.far=v.far=ve,(L!==N.near||U!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,U=N.far),N.layers.mask=Z.layers.mask|6,v.layers.mask=N.layers.mask&3,_.layers.mask=N.layers.mask&5;let Ce=Z.parent,Se=N.cameras;fe(N,Ce);for(let je=0;je<Se.length;je++)fe(Se[je],Ce);Se.length===2?le(N,v,_):N.projectionMatrix.copy(v.projectionMatrix),De(Z,N,Ce)};function De(Z,j,ve){ve===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ls*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return p[Z]};let Ye=null;function at(Z,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ce=!1;ve.length!==N.cameras.length&&(N.cameras.length=0,Ce=!0);for(let I=0;I<ve.length;I++){let dt=ve[I],Oe=null;if(f!==null)Oe=f.getViewport(dt);else{let $=u.getViewSubImage(d,dt);Oe=$.viewport,I===0&&(e.setRenderTargetTextures(x,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(x))}let Pe=T[I];Pe===void 0&&(Pe=new qt,Pe.layers.enable(I),Pe.viewport=new Et,T[I]=Pe),Pe.matrix.fromArray(dt.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(dt.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),I===0&&(N.matrix.copy(Pe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ce===!0&&N.cameras.push(Pe)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let I=u.getDepthInformation(ve[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(Se&&Se.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<ve.length;I++){let dt=ve[I].camera;if(dt){let Oe=p[dt];Oe||(Oe=new ma,p[dt]=Oe);let Pe=u.getCameraImage(dt);Oe.sourceTexture=Pe}}}}for(let ve=0;ve<M.length;ve++){let Ce=A[ve],Se=M[ve];Ce!==null&&Se!==void 0&&Se.update(Ce,j,l||a)}Ye&&Ye(Z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Xe=new Yp;Xe.setAnimationLoop(at),this.setAnimationLoop=function(Z){Ye=Z},this.dispose=function(){}}},Er=new Xn,oM=new Dt;jl=class{constructor(e={}){let{canvas:t=Sp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=rn;let A=0,C=0,P=null,v=-1,_=null,T=new Et,N=new Et,L=null,U=new nt(0),D=0,O=t.width,K=t.height,H=1,Q=null,le=null,fe=new Et(0,0,O,K),De=new Et(0,0,O,K),Ye=!1,at=new fs,Xe=!1,Z=!1,j=new Dt,ve=new z,Ce=new Et,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Ot(){return P===null?H:1}let I=i;function dt(w,F){return t.getContext(w,F)}try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ee,!1),I===null){let F="webgl2";if(I=dt(F,w),I===null)throw dt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Oe,Pe,$,xe,se,Te,Pt,It,R,y,V,q,J,X,Ae,ae,Me,we,ne,de,Fe,Ee,he,We;function k(){Oe=new Ty(I),Oe.init(),Ee=new rM(I,Oe),Pe=new _y(I,Oe,e,Ee),$=new nM(I,Oe),Pe.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),xe=new Py(I),se=new GS,Te=new iM(I,Oe,$,se,Pe,Ee,xe),Pt=new Sy(x),It=new Ay(x),R=new Fb(I),he=new by(I,R),y=new Ry(I,R,xe,he),V=new Dy(I,y,R,xe),ne=new Iy(I,Pe,Te),ae=new yy(se),q=new HS(x,Pt,It,Oe,Pe,he,ae),J=new lM(x,se),X=new $S,Ae=new jS(Oe),we=new vy(x,Pt,It,$,V,f,c),Me=new eM(x,V,Pe),We=new cM(I,xe,Pe,$),de=new xy(I,Oe,xe),Fe=new Cy(I,Oe,xe),xe.programs=q.programs,x.capabilities=Pe,x.extensions=Oe,x.properties=se,x.renderLists=X,x.shadowMap=Me,x.state=$,x.info=xe}k();let ie=new vu(x,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(O,K,!1))},this.getSize=function(w){return w.set(O,K)},this.setSize=function(w,F,G=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,K=F,t.width=Math.floor(w*H),t.height=Math.floor(F*H),G===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(O*H,K*H).floor()},this.setDrawingBufferSize=function(w,F,G){O=w,K=F,H=G,t.width=Math.floor(w*G),t.height=Math.floor(F*G),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(fe)},this.setViewport=function(w,F,G,W){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,F,G,W),$.viewport(T.copy(fe).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(De)},this.setScissor=function(w,F,G,W){w.isVector4?De.set(w.x,w.y,w.z,w.w):De.set(w,F,G,W),$.scissor(N.copy(De).multiplyScalar(H).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(w){$.setScissorTest(Ye=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,G=!0){let W=0;if(w){let B=!1;if(P!==null){let te=P.texture.format;B=te===bl||te===vl||te===gl}if(B){let te=P.texture.type,ue=te===qn||te===ji||te===gs||te===bs||te===pl||te===ml,_e=we.getClearColor(),ge=we.getClearAlpha(),Le=_e.r,Ue=_e.g,Re=_e.b;ue?(g[0]=Le,g[1]=Ue,g[2]=Re,g[3]=ge,I.clearBufferuiv(I.COLOR,0,g)):(b[0]=Le,b[1]=Ue,b[2]=Re,b[3]=ge,I.clearBufferiv(I.COLOR,0,b))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),we.dispose(),X.dispose(),Ae.dispose(),se.dispose(),Pt.dispose(),It.dispose(),V.dispose(),he.dispose(),We.dispose(),q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ei),ie.removeEventListener("sessionend",cf),lr.stop()};function oe(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let w=xe.autoReset,F=Me.enabled,G=Me.autoUpdate,W=Me.needsUpdate,B=Me.type;k(),xe.autoReset=w,Me.enabled=F,Me.autoUpdate=G,Me.needsUpdate=W,Me.type=B}function ee(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Y(w){let F=w.target;F.removeEventListener("dispose",Y),ye(F)}function ye(w){Ge(w),se.remove(w)}function Ge(w){let F=se.get(w).programs;F!==void 0&&(F.forEach(function(G){q.releaseProgram(G)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,G,W,B,te){F===null&&(F=Se);let ue=B.isMesh&&B.matrixWorld.determinant()<0,_e=Fv(w,F,G,W,B);$.setMaterial(W,ue);let ge=G.index,Le=1;if(W.wireframe===!0){if(ge=y.getWireframeAttribute(G),ge===void 0)return;Le=2}let Ue=G.drawRange,Re=G.attributes.position,tt=Ue.start*Le,ft=(Ue.start+Ue.count)*Le;te!==null&&(tt=Math.max(tt,te.start*Le),ft=Math.min(ft,(te.start+te.count)*Le)),ge!==null?(tt=Math.max(tt,0),ft=Math.min(ft,ge.count)):Re!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,Re.count));let Tt=ft-tt;if(Tt<0||Tt===1/0)return;he.setup(B,W,_e,G,ge);let bt,gt=de;if(ge!==null&&(bt=R.get(ge),gt=Fe,gt.setIndex(bt)),B.isMesh)W.wireframe===!0?($.setLineWidth(W.wireframeLinewidth*Ot()),gt.setMode(I.LINES)):gt.setMode(I.TRIANGLES);else if(B.isLine){let Ie=W.linewidth;Ie===void 0&&(Ie=1),$.setLineWidth(Ie*Ot()),B.isLineSegments?gt.setMode(I.LINES):B.isLineLoop?gt.setMode(I.LINE_LOOP):gt.setMode(I.LINE_STRIP)}else B.isPoints?gt.setMode(I.POINTS):B.isSprite&&gt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ie=B._multiDrawStarts,Mt=B._multiDrawCounts,ot=B._multiDrawCount,gn=ge?R.get(ge).bytesPerElement:1,Xr=se.get(W).currentProgram.getUniforms();for(let vn=0;vn<ot;vn++)Xr.setValue(I,"_gl_DrawID",vn),gt.render(Ie[vn]/gn,Mt[vn])}else if(B.isInstancedMesh)gt.renderInstances(tt,Tt,B.count);else if(G.isInstancedBufferGeometry){let Ie=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,Ie);gt.renderInstances(tt,Tt,Mt)}else gt.render(tt,Tt)};function vt(w,F,G){w.transparent===!0&&w.side===si&&w.forceSinglePass===!1?(w.side=Ht,w.needsUpdate=!0,mo(w,F,G),w.side=Mi,w.needsUpdate=!0,mo(w,F,G),w.side=si):mo(w,F,G)}this.compile=function(w,F,G=null){G===null&&(G=w),p=Ae.get(G),p.init(F),E.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==G&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let _e=te[ue];vt(_e,G,B),W.add(_e)}else vt(te,G,B),W.add(te)}),p=E.pop(),W},this.compileAsync=function(w,F,G=null){let W=this.compile(w,F,G);return new Promise(B=>{function te(){if(W.forEach(function(ue){se.get(ue).currentProgram.isReady()&&W.delete(ue)}),W.size===0){B(w);return}setTimeout(te,10)}Oe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ct=null;function gi(w){ct&&ct(w)}function ei(){lr.stop()}function cf(){lr.start()}let lr=new Yp;lr.setAnimationLoop(gi),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(w){ct=w,ie.setAnimationLoop(w),w===null?lr.stop():lr.start()},ie.addEventListener("sessionstart",ei),ie.addEventListener("sessionend",cf),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(F),F=ie.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,P),p=Ae.get(w,E.length),p.init(F),E.push(p),j.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),at.setFromProjectionMatrix(j,$n,F.reversedDepth),Z=this.localClippingEnabled,Xe=ae.init(this.clippingPlanes,Z),m=X.get(w,S.length),m.init(),S.push(m),ie.enabled===!0&&ie.isPresenting===!0){let te=x.xr.getDepthSensingMesh();te!==null&&eh(te,F,-1/0,x.sortObjects)}eh(w,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,le),je=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,je&&we.addToRenderList(m,w),this.info.render.frame++,Xe===!0&&ae.beginShadows();let G=p.state.shadowsArray;Me.render(G,w,F),Xe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let te=F.cameras;if(B.length>0)for(let ue=0,_e=te.length;ue<_e;ue++){let ge=te[ue];uf(W,B,w,ge)}je&&we.render(w);for(let ue=0,_e=te.length;ue<_e;ue++){let ge=te[ue];hf(m,w,ge,ge.viewport)}}else B.length>0&&uf(W,B,w,F),je&&we.render(w),hf(m,w,F);P!==null&&C===0&&(Te.updateMultisampleRenderTarget(P),Te.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,F),he.resetDefaultState(),v=-1,_=null,E.pop(),E.length>0?(p=E[E.length-1],Xe===!0&&ae.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function eh(w,F,G,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||at.intersectsSprite(w)){W&&Ce.setFromMatrixPosition(w.matrixWorld).applyMatrix4(j);let ue=V.update(w),_e=w.material;_e.visible&&m.push(w,ue,_e,G,Ce.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||at.intersectsObject(w))){let ue=V.update(w),_e=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ce.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ce.copy(ue.boundingSphere.center)),Ce.applyMatrix4(w.matrixWorld).applyMatrix4(j)),Array.isArray(_e)){let ge=ue.groups;for(let Le=0,Ue=ge.length;Le<Ue;Le++){let Re=ge[Le],tt=_e[Re.materialIndex];tt&&tt.visible&&m.push(w,ue,tt,G,Ce.z,Re)}}else _e.visible&&m.push(w,ue,_e,G,Ce.z,null)}}let te=w.children;for(let ue=0,_e=te.length;ue<_e;ue++)eh(te[ue],F,G,W)}function hf(w,F,G,W){let B=w.opaque,te=w.transmissive,ue=w.transparent;p.setupLightsView(G),Xe===!0&&ae.setGlobalState(x.clippingPlanes,G),W&&$.viewport(T.copy(W)),B.length>0&&po(B,F,G),te.length>0&&po(te,F,G),ue.length>0&&po(ue,F,G),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function uf(w,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ni(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?vs:qn,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let te=p.state.transmissionRenderTarget[W.id],ue=W.viewport||T;te.setSize(ue.z*x.transmissionResolutionScale,ue.w*x.transmissionResolutionScale);let _e=x.getRenderTarget(),ge=x.getActiveCubeFace(),Le=x.getActiveMipmapLevel();x.setRenderTarget(te),x.getClearColor(U),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),je&&we.render(G);let Ue=x.toneMapping;x.toneMapping=Ei;let Re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Xe===!0&&ae.setGlobalState(x.clippingPlanes,W),po(w,G,W),Te.updateMultisampleRenderTarget(te),Te.updateRenderTargetMipmap(te),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,Tt=F.length;ft<Tt;ft++){let bt=F[ft],gt=bt.object,Ie=bt.geometry,Mt=bt.material,ot=bt.group;if(Mt.side===si&&gt.layers.test(W.layers)){let gn=Mt.side;Mt.side=Ht,Mt.needsUpdate=!0,df(gt,G,W,Ie,Mt,ot),Mt.side=gn,Mt.needsUpdate=!0,tt=!0}}tt===!0&&(Te.updateMultisampleRenderTarget(te),Te.updateRenderTargetMipmap(te))}x.setRenderTarget(_e,ge,Le),x.setClearColor(U,D),Re!==void 0&&(W.viewport=Re),x.toneMapping=Ue}function po(w,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,te=w.length;B<te;B++){let ue=w[B],_e=ue.object,ge=ue.geometry,Le=ue.group,Ue=ue.material;Ue.allowOverride===!0&&W!==null&&(Ue=W),_e.layers.test(G.layers)&&df(_e,F,G,ge,Ue,Le)}}function df(w,F,G,W,B,te){w.onBeforeRender(x,F,G,W,B,te),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(x,F,G,W,w,te),B.transparent===!0&&B.side===si&&B.forceSinglePass===!1?(B.side=Ht,B.needsUpdate=!0,x.renderBufferDirect(G,F,W,B,w,te),B.side=Mi,B.needsUpdate=!0,x.renderBufferDirect(G,F,W,B,w,te),B.side=si):x.renderBufferDirect(G,F,W,B,w,te),w.onAfterRender(x,F,G,W,B,te)}function mo(w,F,G){F.isScene!==!0&&(F=Se);let W=se.get(w),B=p.state.lights,te=p.state.shadowsArray,ue=B.state.version,_e=q.getParameters(w,B.state,te,F,G),ge=q.getProgramCacheKey(_e),Le=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?It:Pt).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",Y),Le=new Map,W.programs=Le);let Ue=Le.get(ge);if(Ue!==void 0){if(W.currentProgram===Ue&&W.lightsStateVersion===ue)return pf(w,_e),Ue}else _e.uniforms=q.getUniforms(w),w.onBeforeCompile(_e,x),Ue=q.acquireProgram(_e,ge),Le.set(ge,Ue),W.uniforms=_e.uniforms;let Re=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=ae.uniform),pf(w,_e),W.needsLights=Uv(w),W.lightsStateVersion=ue,W.needsLights&&(Re.ambientLightColor.value=B.state.ambient,Re.lightProbe.value=B.state.probe,Re.directionalLights.value=B.state.directional,Re.directionalLightShadows.value=B.state.directionalShadow,Re.spotLights.value=B.state.spot,Re.spotLightShadows.value=B.state.spotShadow,Re.rectAreaLights.value=B.state.rectArea,Re.ltc_1.value=B.state.rectAreaLTC1,Re.ltc_2.value=B.state.rectAreaLTC2,Re.pointLights.value=B.state.point,Re.pointLightShadows.value=B.state.pointShadow,Re.hemisphereLights.value=B.state.hemi,Re.directionalShadowMap.value=B.state.directionalShadowMap,Re.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Re.spotShadowMap.value=B.state.spotShadowMap,Re.spotLightMatrix.value=B.state.spotLightMatrix,Re.spotLightMap.value=B.state.spotLightMap,Re.pointShadowMap.value=B.state.pointShadowMap,Re.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Ue,W.uniformsList=null,Ue}function ff(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Ms.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function pf(w,F){let G=se.get(w);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Fv(w,F,G,W,B){F.isScene!==!0&&(F=Se),Te.resetTextureUnits();let te=F.fog,ue=W.isMeshStandardMaterial?F.environment:null,_e=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:br,ge=(W.isMeshStandardMaterial?It:Pt).get(W.envMap||ue),Le=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!G.morphAttributes.position,tt=!!G.morphAttributes.normal,ft=!!G.morphAttributes.color,Tt=Ei;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Tt=x.toneMapping);let bt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,gt=bt!==void 0?bt.length:0,Ie=se.get(W),Mt=p.state.lights;if(Xe===!0&&(Z===!0||w!==_)){let tn=w===_&&W.id===v;ae.setState(W,w,tn)}let ot=!1;W.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Mt.state.version||Ie.outputColorSpace!==_e||B.isBatchedMesh&&Ie.batching===!1||!B.isBatchedMesh&&Ie.batching===!0||B.isBatchedMesh&&Ie.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ie.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ie.instancing===!1||!B.isInstancedMesh&&Ie.instancing===!0||B.isSkinnedMesh&&Ie.skinning===!1||!B.isSkinnedMesh&&Ie.skinning===!0||B.isInstancedMesh&&Ie.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ie.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ie.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ie.instancingMorph===!1&&B.morphTexture!==null||Ie.envMap!==ge||W.fog===!0&&Ie.fog!==te||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ae.numPlanes||Ie.numIntersection!==ae.numIntersection)||Ie.vertexAlphas!==Le||Ie.vertexTangents!==Ue||Ie.morphTargets!==Re||Ie.morphNormals!==tt||Ie.morphColors!==ft||Ie.toneMapping!==Tt||Ie.morphTargetsCount!==gt)&&(ot=!0):(ot=!0,Ie.__version=W.version);let gn=Ie.currentProgram;ot===!0&&(gn=mo(W,F,B));let Xr=!1,vn=!1,Zs=!1,wt=gn.getUniforms(),Rn=Ie.uniforms;if($.useProgram(gn.program)&&(Xr=!0,vn=!0,Zs=!0),W.id!==v&&(v=W.id,vn=!0),Xr||_!==w){$.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),wt.setValue(I,"projectionMatrix",w.projectionMatrix),wt.setValue(I,"viewMatrix",w.matrixWorldInverse);let fn=wt.map.cameraPosition;fn!==void 0&&fn.setValue(I,ve.setFromMatrixPosition(w.matrixWorld)),Pe.logarithmicDepthBuffer&&wt.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&wt.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,vn=!0,Zs=!0)}if(B.isSkinnedMesh){wt.setOptional(I,B,"bindMatrix"),wt.setOptional(I,B,"bindMatrixInverse");let tn=B.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),wt.setValue(I,"boneTexture",tn.boneTexture,Te))}B.isBatchedMesh&&(wt.setOptional(I,B,"batchingTexture"),wt.setValue(I,"batchingTexture",B._matricesTexture,Te),wt.setOptional(I,B,"batchingIdTexture"),wt.setValue(I,"batchingIdTexture",B._indirectTexture,Te),wt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&wt.setValue(I,"batchingColorTexture",B._colorsTexture,Te));let Cn=G.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ne.update(B,G,gn),(vn||Ie.receiveShadow!==B.receiveShadow)&&(Ie.receiveShadow=B.receiveShadow,wt.setValue(I,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Rn.envMap.value=ge,Rn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Rn.envMapIntensity.value=F.environmentIntensity),vn&&(wt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ie.needsLights&&zv(Rn,Zs),te&&W.fog===!0&&J.refreshFogUniforms(Rn,te),J.refreshMaterialUniforms(Rn,W,H,K,p.state.transmissionRenderTarget[w.id]),Ms.upload(I,ff(Ie),Rn,Te)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ms.upload(I,ff(Ie),Rn,Te),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&wt.setValue(I,"center",B.center),wt.setValue(I,"modelViewMatrix",B.modelViewMatrix),wt.setValue(I,"normalMatrix",B.normalMatrix),wt.setValue(I,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let tn=W.uniformsGroups;for(let fn=0,th=tn.length;fn<th;fn++){let cr=tn[fn];We.update(cr,gn),We.bind(cr,gn)}}return gn}function zv(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Uv(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,F,G){let W=se.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),se.get(w.texture).__webglTexture=F,se.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let G=se.get(w);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let Bv=I.createFramebuffer();this.setRenderTarget=function(w,F=0,G=0){P=w,A=F,C=G;let W=!0,B=null,te=!1,ue=!1;if(w){let ge=se.get(w);if(ge.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(ge.__webglFramebuffer===void 0)Te.setupRenderTarget(w);else if(ge.__hasExternalTextures)Te.rebindTextures(w,se.get(w.texture).__webglTexture,se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Re=w.depthTexture;if(ge.__boundDepthTexture!==Re){if(Re!==null&&se.has(Re)&&(w.width!==Re.image.width||w.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(w)}}let Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ue=!0);let Ue=se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ue[F])?B=Ue[F][G]:B=Ue[F],te=!0):w.samples>0&&Te.useMultisampledRTT(w)===!1?B=se.get(w).__webglMultisampledFramebuffer:Array.isArray(Ue)?B=Ue[G]:B=Ue,T.copy(w.viewport),N.copy(w.scissor),L=w.scissorTest}else T.copy(fe).multiplyScalar(H).floor(),N.copy(De).multiplyScalar(H).floor(),L=Ye;if(G!==0&&(B=Bv),$.bindFramebuffer(I.FRAMEBUFFER,B)&&W&&$.drawBuffers(w,B),$.viewport(T),$.scissor(N),$.setScissorTest(L),te){let ge=se.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,G)}else if(ue){let ge=F;for(let Le=0;Le<w.textures.length;Le++){let Ue=se.get(w.textures[Le]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Le,Ue.__webglTexture,G,ge)}}else if(w!==null&&G!==0){let ge=se.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ge.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(w,F,G,W,B,te,ue,_e=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue]),ge){$.bindFramebuffer(I.FRAMEBUFFER,ge);try{let Le=w.textures[_e],Ue=Le.format,Re=Le.type;if(!Pe.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&G>=0&&G<=w.height-B&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_e),I.readPixels(F,G,W,B,Ee.convert(Ue),Ee.convert(Re),te))}finally{let Le=P!==null?se.get(P).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,F,G,W,B,te,ue,_e=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue]),ge)if(F>=0&&F<=w.width-W&&G>=0&&G<=w.height-B){$.bindFramebuffer(I.FRAMEBUFFER,ge);let Le=w.textures[_e],Ue=Le.format,Re=Le.type;if(!Pe.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.bufferData(I.PIXEL_PACK_BUFFER,te.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_e),I.readPixels(F,G,W,B,Ee.convert(Ue),Ee.convert(Re),0);let ft=P!==null?se.get(P).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,ft);let Tt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Mp(I,Tt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,te),I.deleteBuffer(tt),I.deleteSync(Tt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,G=0){let W=Math.pow(2,-G),B=Math.floor(w.image.width*W),te=Math.floor(w.image.height*W),ue=F!==null?F.x:0,_e=F!==null?F.y:0;Te.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,ue,_e,B,te),$.unbindTexture()};let Ov=I.createFramebuffer(),Vv=I.createFramebuffer();this.copyTextureToTexture=function(w,F,G=null,W=null,B=0,te=null){te===null&&(B!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let ue,_e,ge,Le,Ue,Re,tt,ft,Tt,bt=w.isCompressedTexture?w.mipmaps[te]:w.image;if(G!==null)ue=G.max.x-G.min.x,_e=G.max.y-G.min.y,ge=G.isBox3?G.max.z-G.min.z:1,Le=G.min.x,Ue=G.min.y,Re=G.isBox3?G.min.z:0;else{let Cn=Math.pow(2,-B);ue=Math.floor(bt.width*Cn),_e=Math.floor(bt.height*Cn),w.isDataArrayTexture?ge=bt.depth:w.isData3DTexture?ge=Math.floor(bt.depth*Cn):ge=1,Le=0,Ue=0,Re=0}W!==null?(tt=W.x,ft=W.y,Tt=W.z):(tt=0,ft=0,Tt=0);let gt=Ee.convert(F.format),Ie=Ee.convert(F.type),Mt;F.isData3DTexture?(Te.setTexture3D(F,0),Mt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Te.setTexture2DArray(F,0),Mt=I.TEXTURE_2D_ARRAY):(Te.setTexture2D(F,0),Mt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let ot=I.getParameter(I.UNPACK_ROW_LENGTH),gn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Xr=I.getParameter(I.UNPACK_SKIP_PIXELS),vn=I.getParameter(I.UNPACK_SKIP_ROWS),Zs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Re);let wt=w.isDataArrayTexture||w.isData3DTexture,Rn=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Cn=se.get(w),tn=se.get(F),fn=se.get(Cn.__renderTarget),th=se.get(tn.__renderTarget);$.bindFramebuffer(I.READ_FRAMEBUFFER,fn.__webglFramebuffer),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,th.__webglFramebuffer);for(let cr=0;cr<ge;cr++)wt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,se.get(w).__webglTexture,B,Re+cr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,se.get(F).__webglTexture,te,Tt+cr)),I.blitFramebuffer(Le,Ue,ue,_e,tt,ft,ue,_e,I.DEPTH_BUFFER_BIT,I.NEAREST);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||se.has(w)){let Cn=se.get(w),tn=se.get(F);$.bindFramebuffer(I.READ_FRAMEBUFFER,Ov),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vv);for(let fn=0;fn<ge;fn++)wt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Cn.__webglTexture,B,Re+fn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Cn.__webglTexture,B),Rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,te,Tt+fn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,te),B!==0?I.blitFramebuffer(Le,Ue,ue,_e,tt,ft,ue,_e,I.COLOR_BUFFER_BIT,I.NEAREST):Rn?I.copyTexSubImage3D(Mt,te,tt,ft,Tt+fn,Le,Ue,ue,_e):I.copyTexSubImage2D(Mt,te,tt,ft,Le,Ue,ue,_e);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Rn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Mt,te,tt,ft,Tt,ue,_e,ge,gt,Ie,bt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Mt,te,tt,ft,Tt,ue,_e,ge,gt,bt.data):I.texSubImage3D(Mt,te,tt,ft,Tt,ue,_e,ge,gt,Ie,bt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,te,tt,ft,ue,_e,gt,Ie,bt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,te,tt,ft,bt.width,bt.height,gt,bt.data):I.texSubImage2D(I.TEXTURE_2D,te,tt,ft,ue,_e,gt,Ie,bt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ot),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xr),I.pixelStorei(I.UNPACK_SKIP_ROWS,vn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zs),te===0&&F.generateMipmaps&&I.generateMipmap(Mt),$.unbindTexture()},this.initRenderTarget=function(w){se.get(w).__webglFramebuffer===void 0&&Te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Te.setTextureCube(w,0):w.isData3DTexture?Te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Te.setTexture2DArray(w,0):Te.setTexture2D(w,0),$.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,$.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}});function uM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function dM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function fM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(im),this.state=pt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function pM(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pt.DOLLY;break;case Ki.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}break;case Ki.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(yu)}function mM(n){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gM(n){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(n.preventDefault(),this.dispatchEvent(yu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(im))}function vM(n){this.enabled!==!1&&this._handleKeyDown(n)}function bM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=pt.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pt.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(yu)}function xM(n){switch(this._trackPointer(n),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pt.NONE}}function _M(n){this.enabled!==!1&&n.preventDefault()}function yM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function SM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var tm,yu,im,Ql,nm,hM,zt,pn,pt,_u,ec,rm=me(()=>{xu();tm={type:"change"},yu={type:"start"},im={type:"end"},Ql=new Wi,nm=new In,hM=Math.cos(70*jh.DEG2RAD),zt=new z,pn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_u=1e-6,ec=class extends wa{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Ln,this._lastTargetPosition=new z,this._quat=new Ln().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ms,this._sphericalDelta=new ms,this._scale=1,this._panOffset=new z,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new z,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dM.bind(this),this._onPointerDown=uM.bind(this),this._onPointerUp=fM.bind(this),this._onContextMenu=_M.bind(this),this._onMouseWheel=gM.bind(this),this._onKeyDown=vM.bind(this),this._onTouchStart=bM.bind(this),this._onTouchMove=xM.bind(this),this._onMouseDown=pM.bind(this),this._onMouseMove=mM.bind(this),this._interceptControlDown=yM.bind(this),this._interceptControlUp=SM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tm),this.update(),this.state=pt.NONE}update(e=null){let t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),r<-Math.PI?r+=pn:r>Math.PI&&(r-=pn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=zt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<hM?this.object.lookAt(this.target):(nm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(nm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>_u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_u||this._lastTargetPosition.distanceToSquared(this.target)>_u?(this.dispatchEvent(tm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?pn/60*this.autoRotateSpeed*e:pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;zt.copy(r).sub(this.target);let s=zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function tc(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function MM(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function sm(n){let e,t,i;n.length!==2?(e=tc,t=(o,c)=>tc(n(o),c),i=(o,c)=>n(o)-c):(e=n===tc||n===MM?n:wM,t=n,i=n);function r(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<0?l=u+1:h=u}while(l<h)}return l}function s(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<=0?l=u+1:h=u}while(l<h)}return l}function a(o,c,l=0,h=o.length){let u=r(o,c,l,h-1);return u>l&&i(o[u-1],c)>-i(o[u],c)?u-1:u}return{left:r,center:a,right:s}}function wM(){return 0}function EM(n){return n===null?NaN:+n}function om(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:s,height:a}=e;if(!((s=Math.floor(s))>=0))throw new RangeError("invalid width");if(!((a=Math.floor(a!==void 0?a:r.length/s))>=0))throw new RangeError("invalid height");if(!s||!a||!t&&!i)return e;let o=t&&n(t),c=i&&n(i),l=r.slice();return o&&c?(Es(o,l,r,s,a),Es(o,r,l,s,a),Es(o,l,r,s,a),As(c,r,l,s,a),As(c,l,r,s,a),As(c,r,l,s,a)):o?(Es(o,r,l,s,a),Es(o,l,r,s,a),Es(o,r,l,s,a)):c&&(As(c,r,l,s,a),As(c,l,r,s,a),As(c,r,l,s,a)),e}}function Es(n,e,t,i,r){for(let s=0,a=i*r;s<a;)n(e,t,s,s+=i,1)}function As(n,e,t,i,r){for(let s=0,a=i*r;s<i;++s)n(e,t,s,s+a,i)}function AM(n){let e=lm(n);return(t,i,r,s,a)=>{r<<=2,s<<=2,a<<=2,e(t,i,r+0,s+0,a),e(t,i,r+1,s+1,a),e(t,i,r+2,s+2,a),e(t,i,r+3,s+3,a)}}function lm(n){let e=Math.floor(n);if(e===n)return TM(n);let t=n-e,i=2*n+1;return(r,s,a,o,c)=>{if(!((o-=c)>=a))return;let l=e*s[a],h=c*e,u=h+c;for(let d=a,f=a+h;d<f;d+=c)l+=s[Math.min(o,d)];for(let d=a,f=o;d<=f;d+=c)l+=s[Math.min(o,d+h)],r[d]=(l+t*(s[Math.max(a,d-u)]+s[Math.min(o,d+u)]))/i,l-=s[Math.max(a,d-h)]}}function TM(n){let e=2*n+1;return(t,i,r,s,a)=>{if(!((s-=a)>=r))return;let o=n*i[r],c=a*n;for(let l=r,h=r+c;l<h;l+=a)o+=i[Math.min(s,l)];for(let l=r,h=s;l<=h;l+=a)o+=i[Math.min(s,l+c)],t[l]=o/e,o-=i[Math.max(r,l-c)]}}function*CM(n){for(let e of n)yield*e}function nc(n){return Array.from(CM(n))}function PM(n){return function(t,i=0,r=t.length){let s=r-(i=+i);for(;s;){let a=n()*s--|0,o=t[s+i];t[s+i]=t[a+i],t[a+i]=o}return t}}var am,wR,ER,AR,TR,RR,_t,RM,CR,PR,IR,DR,LR,li=me(()=>{am=sm(tc),wR=am.right,ER=am.left,AR=sm(EM).center,TR=om(lm),RR=om(AM);_t=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let s=t[r],a=e+s,o=Math.abs(e)<Math.abs(s)?e-(a-s):s-(a-e);o&&(t[i++]=o),e=a}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,s,a=0;if(t>0){for(a=e[--t];t>0&&(i=a,r=e[--t],a=i+r,s=r-(a-i),!s););t>0&&(s<0&&e[t-1]<0||s>0&&e[t-1]>0)&&(r=s*2,i=a+r,r==i-a&&(a=i))}return a}},RM=Array.prototype,CR=RM.slice,PR=Math.sqrt(50),IR=Math.sqrt(10),DR=Math.sqrt(2);LR=PM(Math.random)});function um(n){return n>1?0:n<-1?Qe:Math.acos(n)}function Fn(n){return n>1?ln:n<-1?-ln:Math.asin(n)}var $e,Rr,Qe,ln,Ts,Ut,Bt,He,et,cm,jt,ze,ic,Be,hm,Gt,Rt=me(()=>{$e=1e-6,Rr=1e-12,Qe=Math.PI,ln=Qe/2,Ts=Qe/4,Ut=Qe*2,Bt=180/Qe,He=Qe/180,et=Math.abs,cm=Math.atan,jt=Math.atan2,ze=Math.cos,ic=Math.hypot,Be=Math.sin,hm=Math.sign||function(n){return n>0?1:n<0?-1:0},Gt=Math.sqrt});function lt(){}var Ai=me(()=>{});function rc(n,e){n&&fm.hasOwnProperty(n.type)&&fm[n.type](n,e)}function Su(n,e,t){var i=-1,r=n.length-t,s;for(e.lineStart();++i<r;)s=n[i],e.point(s[0],s[1],s[2]);e.lineEnd()}function pm(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)Su(n[t],e,1);e.polygonEnd()}function Jt(n,e){n&&dm.hasOwnProperty(n.type)?dm[n.type](n,e):rc(n,e)}var dm,fm,Cr=me(()=>{dm={Feature:function(n,e){rc(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)rc(t[i].geometry,e)}},fm={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){Su(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)Su(t[i],e,0)},Polygon:function(n,e){pm(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)pm(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)rc(t[i],e)}}});function IM(){Kn.point=LM}function DM(){vm(mm,gm)}function LM(n,e){Kn.point=vm,mm=n,gm=e,n*=He,e*=He,Mu=n,wu=ze(e=e/2+Ts),Eu=Be(e)}function vm(n,e){n*=He,e*=He,e=e/2+Ts;var t=n-Mu,i=t>=0?1:-1,r=i*t,s=ze(e),a=Be(e),o=Eu*a,c=wu*s+o*ze(r),l=o*i*Be(r);Da.add(jt(l,c)),Mu=n,wu=s,Eu=a}function Au(n){return sc=new _t,Jt(n,Kn),sc*2}var Da,sc,mm,gm,Mu,wu,Eu,Kn,Tu=me(()=>{li();Rt();Ai();Cr();Da=new _t,sc=new _t,Kn={point:lt,lineStart:lt,lineEnd:lt,polygonStart:function(){Da=new _t,Kn.lineStart=IM,Kn.lineEnd=DM},polygonEnd:function(){var n=+Da;sc.add(n<0?Ut+n:n),this.lineStart=this.lineEnd=this.point=lt},sphere:function(){sc.add(Ut)}}});function Pr(n){return[jt(n[1],n[0]),Fn(n[2])]}function zn(n){var e=n[0],t=n[1],i=ze(t);return[i*ze(e),i*Be(e),Be(t)]}function La(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Ti(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function ac(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function ka(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function Ir(n){var e=Gt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}var Rs=me(()=>{Rt()});function Ru(n,e){Ji.push(Ci=[At=n,Ct=n]),e<mn&&(mn=e),e>wn&&(wn=e)}function Mm(n,e){var t=zn([n*He,e*He]);if(Cs){var i=Ti(Cs,t),r=[i[1],-i[0],0],s=Ti(r,i);Ir(s),s=Pr(s);var a=n-Dr,o=a>0?1:-1,c=s[0]*Bt*o,l,h=et(a)>180;h^(o*Dr<c&&c<o*n)?(l=s[1]*Bt,l>wn&&(wn=l)):(c=(c+360)%360-180,h^(o*Dr<c&&c<o*n)?(l=-s[1]*Bt,l<mn&&(mn=l)):(e<mn&&(mn=e),e>wn&&(wn=e))),h?n<Dr?Mn(At,n)>Mn(At,Ct)&&(Ct=n):Mn(n,Ct)>Mn(At,Ct)&&(At=n):Ct>=At?(n<At&&(At=n),n>Ct&&(Ct=n)):n>Dr?Mn(At,n)>Mn(At,Ct)&&(Ct=n):Mn(n,Ct)>Mn(At,Ct)&&(At=n)}else Ji.push(Ci=[At=n,Ct=n]);e<mn&&(mn=e),e>wn&&(wn=e),Cs=t,Dr=n}function bm(){Ri.point=Mm}function xm(){Ci[0]=At,Ci[1]=Ct,Ri.point=Ru,Cs=null}function wm(n,e){if(Cs){var t=n-Dr;Na.add(et(t)>180?t+(t>0?360:-360):t)}else ym=n,Sm=e;Kn.point(n,e),Mm(n,e)}function kM(){Kn.lineStart()}function NM(){wm(ym,Sm),Kn.lineEnd(),et(Na)>$e&&(At=-(Ct=180)),Ci[0]=At,Ci[1]=Ct,Cs=null}function Mn(n,e){return(e-=n)<0?e+360:e}function FM(n,e){return n[0]-e[0]}function _m(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function Cu(n){var e,t,i,r,s,a,o;if(wn=Ct=-(At=mn=1/0),Ji=[],Jt(n,Ri),t=Ji.length){for(Ji.sort(FM),e=1,i=Ji[0],s=[i];e<t;++e)r=Ji[e],_m(i,r[0])||_m(i,r[1])?(Mn(i[0],r[1])>Mn(i[0],i[1])&&(i[1]=r[1]),Mn(r[0],i[1])>Mn(i[0],i[1])&&(i[0]=r[0])):s.push(i=r);for(a=-1/0,t=s.length-1,e=0,i=s[t];e<=t;i=r,++e)r=s[e],(o=Mn(i[1],r[0]))>a&&(a=o,At=r[0],Ct=i[1])}return Ji=Ci=null,At===1/0||mn===1/0?[[NaN,NaN],[NaN,NaN]]:[[At,mn],[Ct,wn]]}var At,mn,Ct,wn,Dr,ym,Sm,Cs,Na,Ji,Ci,Ri,Em=me(()=>{li();Tu();Rs();Rt();Cr();Ri={point:Ru,lineStart:bm,lineEnd:xm,polygonStart:function(){Ri.point=wm,Ri.lineStart=kM,Ri.lineEnd=NM,Na=new _t,Kn.polygonStart()},polygonEnd:function(){Kn.polygonEnd(),Ri.point=Ru,Ri.lineStart=bm,Ri.lineEnd=xm,Da<0?(At=-(Ct=180),mn=-(wn=90)):Na>$e?wn=90:Na<-$e&&(mn=-90),Ci[0]=At,Ci[1]=Ct},sphere:function(){At=-(Ct=180),mn=-(wn=90)}}});function Lu(n,e){n*=He,e*=He;var t=ze(e);za(t*ze(n),t*Be(n),Be(e))}function za(n,e,t){++Fa,lc+=(n-lc)/Fa,cc+=(e-cc)/Fa,hc+=(t-hc)/Fa}function Am(){Zn.point=zM}function zM(n,e){n*=He,e*=He;var t=ze(e);cn=t*ze(n),hn=t*Be(n),un=Be(e),Zn.point=UM,za(cn,hn,un)}function UM(n,e){n*=He,e*=He;var t=ze(e),i=t*ze(n),r=t*Be(n),s=Be(e),a=jt(Gt((a=hn*s-un*r)*a+(a=un*i-cn*s)*a+(a=cn*r-hn*i)*a),cn*i+hn*r+un*s);oc+=a,uc+=a*(cn+(cn=i)),dc+=a*(hn+(hn=r)),fc+=a*(un+(un=s)),za(cn,hn,un)}function Tm(){Zn.point=Lu}function BM(){Zn.point=VM}function OM(){Pm(Rm,Cm),Zn.point=Lu}function VM(n,e){Rm=n,Cm=e,n*=He,e*=He,Zn.point=Pm;var t=ze(e);cn=t*ze(n),hn=t*Be(n),un=Be(e),za(cn,hn,un)}function Pm(n,e){n*=He,e*=He;var t=ze(e),i=t*ze(n),r=t*Be(n),s=Be(e),a=hn*s-un*r,o=un*i-cn*s,c=cn*r-hn*i,l=ic(a,o,c),h=Fn(l),u=l&&-h/l;Pu.add(u*a),Iu.add(u*o),Du.add(u*c),oc+=h,uc+=h*(cn+(cn=i)),dc+=h*(hn+(hn=r)),fc+=h*(un+(un=s)),za(cn,hn,un)}function ku(n){Fa=oc=lc=cc=hc=uc=dc=fc=0,Pu=new _t,Iu=new _t,Du=new _t,Jt(n,Zn);var e=+Pu,t=+Iu,i=+Du,r=ic(e,t,i);return r<Rr&&(e=uc,t=dc,i=fc,oc<$e&&(e=lc,t=cc,i=hc),r=ic(e,t,i),r<Rr)?[NaN,NaN]:[jt(t,e)*Bt,Fn(i/r)*Bt]}var Fa,oc,lc,cc,hc,uc,dc,fc,Pu,Iu,Du,Rm,Cm,cn,hn,un,Zn,Im=me(()=>{li();Rt();Ai();Cr();Zn={sphere:lt,point:Lu,lineStart:Am,lineEnd:Tm,polygonStart:function(){Zn.lineStart=BM,Zn.lineEnd=OM},polygonEnd:function(){Zn.lineStart=Am,Zn.lineEnd=Tm}}});function Ua(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}var Nu=me(()=>{});function Fu(n,e){return et(n)>Qe&&(n-=Math.round(n/Ut)*Ut),[n,e]}function Nm(n,e,t){return(n%=Ut)?e||t?Ua(Lm(n),km(e,t)):Lm(n):e||t?km(e,t):Fu}function Dm(n){return function(e,t){return e+=n,et(e)>Qe&&(e-=Math.round(e/Ut)*Ut),[e,t]}}function Lm(n){var e=Dm(n);return e.invert=Dm(-n),e}function km(n,e){var t=ze(n),i=Be(n),r=ze(e),s=Be(e);function a(o,c){var l=ze(c),h=ze(o)*l,u=Be(o)*l,d=Be(c),f=d*t+h*i;return[jt(u*r-f*s,h*t-d*i),Fn(f*r+u*s)]}return a.invert=function(o,c){var l=ze(c),h=ze(o)*l,u=Be(o)*l,d=Be(c),f=d*r-u*s;return[jt(u*r+d*s,h*t+f*i),Fn(f*t-h*i)]},a}var Fm=me(()=>{Nu();Rt();Fu.invert=Fu});function Um(n,e,t,i,r,s){if(t){var a=ze(e),o=Be(e),c=i*t;r==null?(r=e+i*Ut,s=e-c/2):(r=zm(a,r),s=zm(a,s),(i>0?r<s:r>s)&&(r+=i*Ut));for(var l,h=r;i>0?h>s:h<s;h-=c)l=Pr([a,-o*ze(h),-o*Be(h)]),n.point(l[0],l[1])}}function zm(n,e){e=zn(e),e[0]-=n,Ir(e);var t=um(-e[1]);return((-e[2]<0?-t:t)+Ut-$e)%Ut}var Bm=me(()=>{Rs();Rt()});function pc(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:lt,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}var zu=me(()=>{Ai()});function Ps(n,e){return et(n[0]-e[0])<$e&&et(n[1]-e[1])<$e}var Uu=me(()=>{Rt()});function mc(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function gc(n,e,t,i,r){var s=[],a=[],o,c;if(n.forEach(function(g){if(!((b=g.length-1)<=0)){var b,m=g[0],p=g[b],S;if(Ps(m,p)){if(!m[2]&&!p[2]){for(r.lineStart(),o=0;o<b;++o)r.point((m=g[o])[0],m[1]);r.lineEnd();return}p[0]+=2*$e}s.push(S=new mc(m,g,null,!0)),a.push(S.o=new mc(m,null,S,!1)),s.push(S=new mc(p,g,null,!1)),a.push(S.o=new mc(p,null,S,!0))}}),!!s.length){for(a.sort(e),Om(s),Om(a),o=0,c=a.length;o<c;++o)a[o].e=t=!t;for(var l=s[0],h,u;;){for(var d=l,f=!0;d.v;)if((d=d.n)===l)return;h=d.z,r.lineStart();do{if(d.v=d.o.v=!0,d.e){if(f)for(o=0,c=h.length;o<c;++o)r.point((u=h[o])[0],u[1]);else i(d.x,d.n.x,1,r);d=d.n}else{if(f)for(h=d.p.z,o=h.length-1;o>=0;--o)r.point((u=h[o])[0],u[1]);else i(d.x,d.p.x,-1,r);d=d.p}d=d.o,h=d.z,f=!f}while(!d.v);r.lineEnd()}}}function Om(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}var Bu=me(()=>{Uu();Rt()});function Ou(n){return et(n[0])<=Qe?n[0]:hm(n[0])*((et(n[0])+Qe)%Ut-Qe)}function vc(n,e){var t=Ou(e),i=e[1],r=Be(i),s=[Be(t),-ze(t),0],a=0,o=0,c=new _t;r===1?i=ln+$e:r===-1&&(i=-ln-$e);for(var l=0,h=n.length;l<h;++l)if(d=(u=n[l]).length)for(var u,d,f=u[d-1],g=Ou(f),b=f[1]/2+Ts,m=Be(b),p=ze(b),S=0;S<d;++S,g=x,m=A,p=C,f=E){var E=u[S],x=Ou(E),M=E[1]/2+Ts,A=Be(M),C=ze(M),P=x-g,v=P>=0?1:-1,_=v*P,T=_>Qe,N=m*A;if(c.add(jt(N*v*Be(_),p*C+N*ze(_))),a+=T?P+v*Ut:P,T^g>=t^x>=t){var L=Ti(zn(f),zn(E));Ir(L);var U=Ti(s,L);Ir(U);var D=(T^P>=0?-1:1)*Fn(U[2]);(i>D||i===D&&(L[0]||L[1]))&&(o+=T^P>=0?1:-1)}}return(a<-$e||a<$e&&c<-Rr)^o&1}var Vu=me(()=>{li();Rs();Rt()});function bc(n,e,t,i){return function(r){var s=e(r),a=pc(),o=e(a),c=!1,l,h,u,d={point:f,lineStart:b,lineEnd:m,polygonStart:function(){d.point=p,d.lineStart=S,d.lineEnd=E,h=[],l=[]},polygonEnd:function(){d.point=f,d.lineStart=b,d.lineEnd=m,h=nc(h);var x=vc(l,i);h.length?(c||(r.polygonStart(),c=!0),gc(h,GM,x,t,r)):x&&(c||(r.polygonStart(),c=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),c&&(r.polygonEnd(),c=!1),h=l=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function f(x,M){n(x,M)&&r.point(x,M)}function g(x,M){s.point(x,M)}function b(){d.point=g,s.lineStart()}function m(){d.point=f,s.lineEnd()}function p(x,M){u.push([x,M]),o.point(x,M)}function S(){o.lineStart(),u=[]}function E(){p(u[0][0],u[0][1]),o.lineEnd();var x=o.clean(),M=a.result(),A,C=M.length,P,v,_;if(u.pop(),l.push(u),u=null,!!C){if(x&1){if(v=M[0],(P=v.length-1)>0){for(c||(r.polygonStart(),c=!0),r.lineStart(),A=0;A<P;++A)r.point((_=v[A])[0],_[1]);r.lineEnd()}return}C>1&&x&2&&M.push(M.pop().concat(M.shift())),h.push(M.filter(HM))}}return d}}function HM(n){return n.length>1}function GM(n,e){return((n=n.x)[0]<0?n[1]-ln-$e:ln-n[1])-((e=e.x)[0]<0?e[1]-ln-$e:ln-e[1])}var Hu=me(()=>{zu();Bu();Rt();Vu();li()});function WM(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(s,a){var o=s>0?Qe:-Qe,c=et(s-e);et(c-Qe)<$e?(n.point(e,t=(t+a)/2>0?ln:-ln),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(s,t),r=0):i!==o&&c>=Qe&&(et(e-i)<$e&&(e-=i*$e),et(s-o)<$e&&(s-=o*$e),t=$M(e,t,s,a),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=s,t=a),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function $M(n,e,t,i){var r,s,a=Be(n-t);return et(a)>$e?cm((Be(e)*(s=ze(i))*Be(t)-Be(i)*(r=ze(e))*Be(n))/(r*s*a)):(e+i)/2}function XM(n,e,t,i){var r;if(n==null)r=t*ln,i.point(-Qe,r),i.point(0,r),i.point(Qe,r),i.point(Qe,0),i.point(Qe,-r),i.point(0,-r),i.point(-Qe,-r),i.point(-Qe,0),i.point(-Qe,r);else if(et(n[0]-e[0])>$e){var s=n[0]<e[0]?Qe:-Qe;r=t*s/2,i.point(-s,r),i.point(0,r),i.point(s,r)}else i.point(e[0],e[1])}var Gu,Vm=me(()=>{Hu();Rt();Gu=bc(function(){return!0},WM,XM,[-Qe,-ln])});function Hm(n){var e=ze(n),t=2*He,i=e>0,r=et(e)>$e;function s(h,u,d,f){Um(f,n,t,d,h,u)}function a(h,u){return ze(h)*ze(u)>e}function o(h){var u,d,f,g,b;return{lineStart:function(){g=f=!1,b=1},point:function(m,p){var S=[m,p],E,x=a(m,p),M=i?x?0:l(m,p):x?l(m+(m<0?Qe:-Qe),p):0;if(!u&&(g=f=x)&&h.lineStart(),x!==f&&(E=c(u,S),(!E||Ps(u,E)||Ps(S,E))&&(S[2]=1)),x!==f)b=0,x?(h.lineStart(),E=c(S,u),h.point(E[0],E[1])):(E=c(u,S),h.point(E[0],E[1],2),h.lineEnd()),u=E;else if(r&&u&&i^x){var A;!(M&d)&&(A=c(S,u,!0))&&(b=0,i?(h.lineStart(),h.point(A[0][0],A[0][1]),h.point(A[1][0],A[1][1]),h.lineEnd()):(h.point(A[1][0],A[1][1]),h.lineEnd(),h.lineStart(),h.point(A[0][0],A[0][1],3)))}x&&(!u||!Ps(u,S))&&h.point(S[0],S[1]),u=S,f=x,d=M},lineEnd:function(){f&&h.lineEnd(),u=null},clean:function(){return b|(g&&f)<<1}}}function c(h,u,d){var f=zn(h),g=zn(u),b=[1,0,0],m=Ti(f,g),p=La(m,m),S=m[0],E=p-S*S;if(!E)return!d&&h;var x=e*p/E,M=-e*S/E,A=Ti(b,m),C=ka(b,x),P=ka(m,M);ac(C,P);var v=A,_=La(C,v),T=La(v,v),N=_*_-T*(La(C,C)-1);if(!(N<0)){var L=Gt(N),U=ka(v,(-_-L)/T);if(ac(U,C),U=Pr(U),!d)return U;var D=h[0],O=u[0],K=h[1],H=u[1],Q;O<D&&(Q=D,D=O,O=Q);var le=O-D,fe=et(le-Qe)<$e,De=fe||le<$e;if(!fe&&H<K&&(Q=K,K=H,H=Q),De?fe?K+H>0^U[1]<(et(U[0]-D)<$e?K:H):K<=U[1]&&U[1]<=H:le>Qe^(D<=U[0]&&U[0]<=O)){var Ye=ka(v,(-_+L)/T);return ac(Ye,C),[U,Pr(Ye)]}}}function l(h,u){var d=i?n:Qe-n,f=0;return h<-d?f|=1:h>d&&(f|=2),u<-d?f|=4:u>d&&(f|=8),f}return bc(a,o,s,i?[0,-n]:[-Qe,n-Qe])}var Gm=me(()=>{Rs();Bm();Rt();Uu();Hu()});function Wm(n,e,t,i,r,s){var a=n[0],o=n[1],c=e[0],l=e[1],h=0,u=1,d=c-a,f=l-o,g;if(g=t-a,!(!d&&g>0)){if(g/=d,d<0){if(g<h)return;g<u&&(u=g)}else if(d>0){if(g>u)return;g>h&&(h=g)}if(g=r-a,!(!d&&g<0)){if(g/=d,d<0){if(g>u)return;g>h&&(h=g)}else if(d>0){if(g<h)return;g<u&&(u=g)}if(g=i-o,!(!f&&g>0)){if(g/=f,f<0){if(g<h)return;g<u&&(u=g)}else if(f>0){if(g>u)return;g>h&&(h=g)}if(g=s-o,!(!f&&g<0)){if(g/=f,f<0){if(g>u)return;g>h&&(h=g)}else if(f>0){if(g<h)return;g<u&&(u=g)}return h>0&&(n[0]=a+h*d,n[1]=o+h*f),u<1&&(e[0]=a+u*d,e[1]=o+u*f),!0}}}}}var $m=me(()=>{});function Wu(n,e,t,i){function r(l,h){return n<=l&&l<=t&&e<=h&&h<=i}function s(l,h,u,d){var f=0,g=0;if(l==null||(f=a(l,u))!==(g=a(h,u))||c(l,h)<0^u>0)do d.point(f===0||f===3?n:t,f>1?i:e);while((f=(f+u+4)%4)!==g);else d.point(h[0],h[1])}function a(l,h){return et(l[0]-n)<$e?h>0?0:3:et(l[0]-t)<$e?h>0?2:1:et(l[1]-e)<$e?h>0?1:0:h>0?3:2}function o(l,h){return c(l.x,h.x)}function c(l,h){var u=a(l,1),d=a(h,1);return u!==d?u-d:u===0?h[1]-l[1]:u===1?l[0]-h[0]:u===2?l[1]-h[1]:h[0]-l[0]}return function(l){var h=l,u=pc(),d,f,g,b,m,p,S,E,x,M,A,C={point:P,lineStart:N,lineEnd:L,polygonStart:_,polygonEnd:T};function P(D,O){r(D,O)&&h.point(D,O)}function v(){for(var D=0,O=0,K=f.length;O<K;++O)for(var H=f[O],Q=1,le=H.length,fe=H[0],De,Ye,at=fe[0],Xe=fe[1];Q<le;++Q)De=at,Ye=Xe,fe=H[Q],at=fe[0],Xe=fe[1],Ye<=i?Xe>i&&(at-De)*(i-Ye)>(Xe-Ye)*(n-De)&&++D:Xe<=i&&(at-De)*(i-Ye)<(Xe-Ye)*(n-De)&&--D;return D}function _(){h=u,d=[],f=[],A=!0}function T(){var D=v(),O=A&&D,K=(d=nc(d)).length;(O||K)&&(l.polygonStart(),O&&(l.lineStart(),s(null,null,1,l),l.lineEnd()),K&&gc(d,o,D,s,l),l.polygonEnd()),h=l,d=f=g=null}function N(){C.point=U,f&&f.push(g=[]),M=!0,x=!1,S=E=NaN}function L(){d&&(U(b,m),p&&x&&u.rejoin(),d.push(u.result())),C.point=P,x&&h.lineEnd()}function U(D,O){var K=r(D,O);if(f&&g.push([D,O]),M)b=D,m=O,p=K,M=!1,K&&(h.lineStart(),h.point(D,O));else if(K&&x)h.point(D,O);else{var H=[S=Math.max(xc,Math.min(Ba,S)),E=Math.max(xc,Math.min(Ba,E))],Q=[D=Math.max(xc,Math.min(Ba,D)),O=Math.max(xc,Math.min(Ba,O))];Wm(H,Q,n,e,t,i)?(x||(h.lineStart(),h.point(H[0],H[1])),h.point(Q[0],Q[1]),K||h.lineEnd(),A=!1):K&&(h.lineStart(),h.point(D,O),A=!1)}S=D,E=O,x=K}return C}}var Ba,xc,Xm=me(()=>{Rt();zu();$m();Bu();li();Ba=1e9,xc=-Ba});function qM(){Is.point=ZM,Is.lineEnd=KM}function KM(){Is.point=Is.lineEnd=lt}function ZM(n,e){n*=He,e*=He,Xu=n,_c=Be(e),yc=ze(e),Is.point=YM}function YM(n,e){n*=He,e*=He;var t=Be(e),i=ze(e),r=et(n-Xu),s=ze(r),a=Be(r),o=i*a,c=yc*t-_c*i*s,l=_c*t+yc*i*s;$u.add(jt(Gt(o*o+c*c),l)),Xu=n,_c=t,yc=i}function qm(n){return $u=new _t,Jt(n,Is),+$u}var $u,Xu,_c,yc,Is,Km=me(()=>{li();Rt();Ai();Cr();Is={sphere:lt,point:lt,lineStart:qM,lineEnd:lt,polygonStart:lt,polygonEnd:lt}});function Sc(n,e){return qu[0]=n,qu[1]=e,qm(jM)}var qu,jM,Zm=me(()=>{Km();qu=[null,null],jM={type:"LineString",coordinates:qu}});function Mc(n,e){return n&&jm.hasOwnProperty(n.type)?jm[n.type](n,e):!1}function Jm(n,e){return Sc(n,e)===0}function Qm(n,e){for(var t,i,r,s=0,a=n.length;s<a;s++){if(i=Sc(n[s],e),i===0||s>0&&(r=Sc(n[s],n[s-1]),r>0&&t<=r&&i<=r&&(t+i-r)*(1-Math.pow((t-i)/r,2))<Rr*r))return!0;t=i}return!1}function eg(n,e){return!!vc(n.map(JM),tg(e))}function JM(n){return n=n.map(tg),n.pop(),n}function tg(n){return[n[0]*He,n[1]*He]}function Ku(n,e){return(n&&Ym.hasOwnProperty(n.type)?Ym[n.type]:Mc)(n,e)}var Ym,jm,ng=me(()=>{Vu();Zm();Rt();Ym={Feature:function(n,e){return Mc(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)if(Mc(t[i].geometry,e))return!0;return!1}},jm={Sphere:function(){return!0},Point:function(n,e){return Jm(n.coordinates,e)},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(Jm(t[i],e))return!0;return!1},LineString:function(n,e){return Qm(n.coordinates,e)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(Qm(t[i],e))return!0;return!1},Polygon:function(n,e){return eg(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(eg(t[i],e))return!0;return!1},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)if(Mc(t[i],e))return!0;return!1}}});var Oa,Zu=me(()=>{Oa=n=>n});function QM(){Qi.point=ew}function ew(n,e){Qi.point=sg,ig=Ju=n,rg=Qu=e}function sg(n,e){ju.add(Qu*n-Ju*e),Ju=n,Qu=e}function tw(){sg(ig,rg)}var Yu,ju,ig,rg,Ju,Qu,Qi,ed,ag=me(()=>{li();Rt();Ai();Yu=new _t,ju=new _t,Qi={point:lt,lineStart:lt,lineEnd:lt,polygonStart:function(){Qi.lineStart=QM,Qi.lineEnd=tw},polygonEnd:function(){Qi.lineStart=Qi.lineEnd=Qi.point=lt,Yu.add(et(ju)),ju=new _t},result:function(){var n=Yu/2;return Yu=new _t,n}};ed=Qi});function iw(n,e){n<Ds&&(Ds=n),n>Va&&(Va=n),e<wc&&(wc=e),e>Ec&&(Ec=e)}var Ds,wc,Va,Ec,nw,Ls,td=me(()=>{Ai();Ds=1/0,wc=Ds,Va=-Ds,Ec=Va,nw={point:iw,lineStart:lt,lineEnd:lt,polygonStart:lt,polygonEnd:lt,result:function(){var n=[[Ds,wc],[Va,Ec]];return Va=Ec=-(wc=Ds=1/0),n}};Ls=nw});function Lr(n,e){nd+=n,id+=e,++Ha}function og(){Yn.point=rw}function rw(n,e){Yn.point=sw,Lr(ci=n,hi=e)}function sw(n,e){var t=n-ci,i=e-hi,r=Gt(t*t+i*i);Ac+=r*(ci+n)/2,Tc+=r*(hi+e)/2,ks+=r,Lr(ci=n,hi=e)}function lg(){Yn.point=Lr}function aw(){Yn.point=lw}function ow(){ug(cg,hg)}function lw(n,e){Yn.point=ug,Lr(cg=ci=n,hg=hi=e)}function ug(n,e){var t=n-ci,i=e-hi,r=Gt(t*t+i*i);Ac+=r*(ci+n)/2,Tc+=r*(hi+e)/2,ks+=r,r=hi*n-ci*e,rd+=r*(ci+n),sd+=r*(hi+e),Ga+=r*3,Lr(ci=n,hi=e)}var nd,id,Ha,Ac,Tc,ks,rd,sd,Ga,cg,hg,ci,hi,Yn,ad,dg=me(()=>{Rt();nd=0,id=0,Ha=0,Ac=0,Tc=0,ks=0,rd=0,sd=0,Ga=0,Yn={point:Lr,lineStart:og,lineEnd:lg,polygonStart:function(){Yn.lineStart=aw,Yn.lineEnd=ow},polygonEnd:function(){Yn.point=Lr,Yn.lineStart=og,Yn.lineEnd=lg},result:function(){var n=Ga?[rd/Ga,sd/Ga]:ks?[Ac/ks,Tc/ks]:Ha?[nd/Ha,id/Ha]:[NaN,NaN];return nd=id=Ha=Ac=Tc=ks=rd=sd=Ga=0,n}};ad=Yn});function Rc(n){this._context=n}var fg=me(()=>{Rt();Ai();Rc.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Ut);break}}},result:lt}});function cw(n,e){Cc.point=gg,pg=Wa=n,mg=$a=e}function gg(n,e){Wa-=n,$a-=e,ld.add(Gt(Wa*Wa+$a*$a)),Wa=n,$a=e}var ld,od,pg,mg,Wa,$a,Cc,cd,vg=me(()=>{li();Rt();Ai();ld=new _t,Cc={point:lt,lineStart:function(){Cc.point=cw},lineEnd:function(){od&&gg(pg,mg),Cc.point=lt},polygonStart:function(){od=!0},polygonEnd:function(){od=null},result:function(){var n=+ld;return ld=new _t,n}};cd=Cc});function yg(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function hw(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return yg;if(e!==bg){let t=10**e;bg=e,Pc=function(r){let s=1;this._+=r[0];for(let a=r.length;s<a;++s)this._+=Math.round(arguments[s]*t)/t+r[s]}}return Pc}var bg,Pc,xg,_g,Ns,Sg=me(()=>{Ns=class{constructor(e){this._append=e==null?yg:hw(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==xg||this._append!==Pc){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,xg=i,Pc=this._append,_g=this._,this._=r}this._+=_g;break}}}result(){let e=this._;return this._="",e.length?e:null}}});function hd(n,e){let t=3,i=4.5,r,s;function a(o){return o&&(typeof i=="function"&&s.pointRadius(+i.apply(this,arguments)),Jt(o,r(s))),s.result()}return a.area=function(o){return Jt(o,r(ed)),ed.result()},a.measure=function(o){return Jt(o,r(cd)),cd.result()},a.bounds=function(o){return Jt(o,r(Ls)),Ls.result()},a.centroid=function(o){return Jt(o,r(ad)),ad.result()},a.projection=function(o){return arguments.length?(r=o==null?(n=null,Oa):(n=o).stream,a):n},a.context=function(o){return arguments.length?(s=o==null?(e=null,new Ns(t)):new Rc(e=o),typeof i!="function"&&s.pointRadius(i),a):e},a.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(s.pointRadius(+o),+o),a):i},a.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let c=Math.floor(o);if(!(c>=0))throw new RangeError(`invalid digits: ${o}`);t=c}return e===null&&(s=new Ns(t)),a},a.projection(n).digits(t).context(e)}var Mg=me(()=>{Zu();Cr();ag();td();dg();fg();vg();Sg()});function Xa(n){return function(e){var t=new ud;for(var i in n)t[i]=n[i];return t.stream=e,t}}function ud(){}var dd=me(()=>{ud.prototype={constructor:ud,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}}});function fd(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),Jt(t,n.stream(Ls)),e(Ls.result()),i!=null&&n.clipExtent(i),n}function pd(n,e,t){return fd(n,function(i){var r=e[1][0]-e[0][0],s=e[1][1]-e[0][1],a=Math.min(r/(i[1][0]-i[0][0]),s/(i[1][1]-i[0][1])),o=+e[0][0]+(r-a*(i[1][0]+i[0][0]))/2,c=+e[0][1]+(s-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([o,c])},t)}function wg(n,e,t){return pd(n,[[0,0],e],t)}function Eg(n,e,t){return fd(n,function(i){var r=+e,s=r/(i[1][0]-i[0][0]),a=(r-s*(i[1][0]+i[0][0]))/2,o=-s*i[0][1];n.scale(150*s).translate([a,o])},t)}function Ag(n,e,t){return fd(n,function(i){var r=+e,s=r/(i[1][1]-i[0][1]),a=-s*i[0][0],o=(r-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([a,o])},t)}var Tg=me(()=>{Cr();td()});function md(n,e){return+e?fw(n,e):dw(n)}function dw(n){return Xa({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function fw(n,e){function t(i,r,s,a,o,c,l,h,u,d,f,g,b,m){var p=l-i,S=h-r,E=p*p+S*S;if(E>4*e&&b--){var x=a+d,M=o+f,A=c+g,C=Gt(x*x+M*M+A*A),P=Fn(A/=C),v=et(et(A)-1)<$e||et(s-u)<$e?(s+u)/2:jt(M,x),_=n(v,P),T=_[0],N=_[1],L=T-i,U=N-r,D=S*L-p*U;(D*D/E>e||et((p*L+S*U)/E-.5)>.3||a*d+o*f+c*g<uw)&&(t(i,r,s,a,o,c,T,N,v,x/=C,M/=C,A,b,m),m.point(T,N),t(T,N,v,x,M,A,l,h,u,d,f,g,b,m))}}return function(i){var r,s,a,o,c,l,h,u,d,f,g,b,m={point:p,lineStart:S,lineEnd:x,polygonStart:function(){i.polygonStart(),m.lineStart=M},polygonEnd:function(){i.polygonEnd(),m.lineStart=S}};function p(P,v){P=n(P,v),i.point(P[0],P[1])}function S(){u=NaN,m.point=E,i.lineStart()}function E(P,v){var _=zn([P,v]),T=n(P,v);t(u,d,h,f,g,b,u=T[0],d=T[1],h=P,f=_[0],g=_[1],b=_[2],Rg,i),i.point(u,d)}function x(){m.point=p,i.lineEnd()}function M(){S(),m.point=A,m.lineEnd=C}function A(P,v){E(r=P,v),s=u,a=d,o=f,c=g,l=b,m.point=E}function C(){t(u,d,h,f,g,b,s,a,r,o,c,l,Rg,i),m.lineEnd=x,x()}return m}}var Rg,uw,Cg=me(()=>{Rs();Rt();dd();Rg=16,uw=ze(30*He)});function mw(n){return Xa({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function gw(n,e,t,i,r){function s(a,o){return a*=i,o*=r,[e+n*a,t-n*o]}return s.invert=function(a,o){return[(a-e)/n*i,(t-o)/n*r]},s}function Pg(n,e,t,i,r,s){if(!s)return gw(n,e,t,i,r);var a=ze(s),o=Be(s),c=a*n,l=o*n,h=a/n,u=o/n,d=(o*t-a*e)/n,f=(o*e+a*t)/n;function g(b,m){return b*=i,m*=r,[c*b-l*m+e,t-l*b-c*m]}return g.invert=function(b,m){return[i*(h*b-u*m+d),r*(f-u*b-h*m)]},g}function gd(n){return vw(function(){return n})()}function vw(n){var e,t=150,i=480,r=250,s=0,a=0,o=0,c=0,l=0,h,u=0,d=1,f=1,g=null,b=Gu,m=null,p,S,E,x=Oa,M=.5,A,C,P,v,_;function T(D){return P(D[0]*He,D[1]*He)}function N(D){return D=P.invert(D[0],D[1]),D&&[D[0]*Bt,D[1]*Bt]}T.stream=function(D){return v&&_===D?v:v=pw(mw(h)(b(A(x(_=D)))))},T.preclip=function(D){return arguments.length?(b=D,g=void 0,U()):b},T.postclip=function(D){return arguments.length?(x=D,m=p=S=E=null,U()):x},T.clipAngle=function(D){return arguments.length?(b=+D?Hm(g=D*He):(g=null,Gu),U()):g*Bt},T.clipExtent=function(D){return arguments.length?(x=D==null?(m=p=S=E=null,Oa):Wu(m=+D[0][0],p=+D[0][1],S=+D[1][0],E=+D[1][1]),U()):m==null?null:[[m,p],[S,E]]},T.scale=function(D){return arguments.length?(t=+D,L()):t},T.translate=function(D){return arguments.length?(i=+D[0],r=+D[1],L()):[i,r]},T.center=function(D){return arguments.length?(s=D[0]%360*He,a=D[1]%360*He,L()):[s*Bt,a*Bt]},T.rotate=function(D){return arguments.length?(o=D[0]%360*He,c=D[1]%360*He,l=D.length>2?D[2]%360*He:0,L()):[o*Bt,c*Bt,l*Bt]},T.angle=function(D){return arguments.length?(u=D%360*He,L()):u*Bt},T.reflectX=function(D){return arguments.length?(d=D?-1:1,L()):d<0},T.reflectY=function(D){return arguments.length?(f=D?-1:1,L()):f<0},T.precision=function(D){return arguments.length?(A=md(C,M=D*D),U()):Gt(M)},T.fitExtent=function(D,O){return pd(T,D,O)},T.fitSize=function(D,O){return wg(T,D,O)},T.fitWidth=function(D,O){return Eg(T,D,O)},T.fitHeight=function(D,O){return Ag(T,D,O)};function L(){var D=Pg(t,0,0,d,f,u).apply(null,e(s,a)),O=Pg(t,i-D[0],r-D[1],d,f,u);return h=Nm(o,c,l),C=Ua(e,O),P=Ua(h,C),A=md(C,M),U()}function U(){return v=_=null,T}return function(){return e=n.apply(this,arguments),T.invert=e.invert&&N,L()}}var pw,Ig=me(()=>{Vm();Gm();Xm();Nu();Zu();Rt();Fm();dd();Tg();Cg();pw=Xa({point:function(n,e){this.stream.point(n*He,e*He)}})});function Ic(n,e){return[n,e]}function vd(){return gd(Ic).scale(152.63)}var Dg=me(()=>{Ig();Ic.invert=Ic});var Lg=me(()=>{Tu();Em();Im();ng();Mg();Dg()});function bd(n){return n}var xd=me(()=>{});function Dc(n){if(n==null)return bd;var e,t,i=n.scale[0],r=n.scale[1],s=n.translate[0],a=n.translate[1];return function(o,c){c||(e=t=0);var l=2,h=o.length,u=new Array(h);for(u[0]=(e+=o[0])*i+s,u[1]=(t+=o[1])*r+a;l<h;)u[l]=o[l],++l;return u}}var Lc=me(()=>{xd()});var _d=me(()=>{Lc()});function kg(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}var Ng=me(()=>{});function yd(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return Fg(n,t)})}:Fg(n,e)}function Fg(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,s=kc(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:s}:i==null?{type:"Feature",id:t,properties:r,geometry:s}:{type:"Feature",id:t,bbox:i,properties:r,geometry:s}}function kc(n,e){var t=Dc(n.transform),i=n.arcs;function r(h,u){u.length&&u.pop();for(var d=i[h<0?~h:h],f=0,g=d.length;f<g;++f)u.push(t(d[f],f));h<0&&kg(u,g)}function s(h){return t(h)}function a(h){for(var u=[],d=0,f=h.length;d<f;++d)r(h[d],u);return u.length<2&&u.push(u[0]),u}function o(h){for(var u=a(h);u.length<4;)u.push(u[0]);return u}function c(h){return h.map(o)}function l(h){var u=h.type,d;switch(u){case"GeometryCollection":return{type:u,geometries:h.geometries.map(l)};case"Point":d=s(h.coordinates);break;case"MultiPoint":d=h.coordinates.map(s);break;case"LineString":d=a(h.arcs);break;case"MultiLineString":d=h.arcs.map(a);break;case"Polygon":d=c(h.arcs);break;case"MultiPolygon":d=h.arcs.map(c);break;default:return null}return{type:u,coordinates:d}}return l(e)}var Nc=me(()=>{Ng();Lc()});function Sd(n,e){var t={},i={},r={},s=[],a=-1;e.forEach(function(l,h){var u=n.arcs[l<0?~l:l],d;u.length<3&&!u[1][0]&&!u[1][1]&&(d=e[++a],e[a]=l,e[h]=d)}),e.forEach(function(l){var h=o(l),u=h[0],d=h[1],f,g;if(f=r[u])if(delete r[f.end],f.push(l),f.end=d,g=i[d]){delete i[g.start];var b=g===f?f:f.concat(g);i[b.start=f.start]=r[b.end=g.end]=b}else i[f.start]=r[f.end]=f;else if(f=i[d])if(delete i[f.start],f.unshift(l),f.start=u,g=r[u]){delete r[g.end];var m=g===f?f:g.concat(f);i[m.start=g.start]=r[m.end=f.end]=m}else i[f.start]=r[f.end]=f;else f=[l],i[f.start=u]=r[f.end=d]=f});function o(l){var h=n.arcs[l<0?~l:l],u=h[0],d;return n.transform?(d=[0,0],h.forEach(function(f){d[0]+=f[0],d[1]+=f[1]})):d=h[h.length-1],l<0?[d,u]:[u,d]}function c(l,h){for(var u in l){var d=l[u];delete h[d.start],delete d.start,delete d.end,d.forEach(function(f){t[f<0?~f:f]=1}),s.push(d)}}return c(r,i),c(i,r),e.forEach(function(l){t[l<0?~l:l]||s.push([l])}),s}var Md=me(()=>{});function Fc(n){return kc(n,zg.apply(this,arguments))}function zg(n,e,t){var i,r,s;if(arguments.length>1)i=bw(n,e,t);else for(r=0,i=new Array(s=n.arcs.length);r<s;++r)i[r]=r;return{type:"MultiLineString",arcs:Sd(n,i)}}function bw(n,e,t){var i=[],r=[],s;function a(u){var d=u<0?~u:u;(r[d]||(r[d]=[])).push({i:u,g:s})}function o(u){u.forEach(a)}function c(u){u.forEach(o)}function l(u){u.forEach(c)}function h(u){switch(s=u,u.type){case"GeometryCollection":u.geometries.forEach(h);break;case"LineString":o(u.arcs);break;case"MultiLineString":case"Polygon":c(u.arcs);break;case"MultiPolygon":l(u.arcs);break}}return h(e),r.forEach(t==null?function(u){i.push(u[0].i)}:function(u){t(u[0].g,u[u.length-1].g)&&i.push(u[0].i)}),i}var Ug=me(()=>{Nc();Md()});var Bg=me(()=>{Nc();Md()});var Og=me(()=>{});var Vg=me(()=>{Og()});var wd=me(()=>{xd()});var Hg=me(()=>{_d();wd()});var Gg=me(()=>{_d();Nc();Ug();Bg();Vg();Hg();Lc();wd()});function ww(n,e,t){for(let i of n.countries){let[[r,s],[a,o]]=n.bounds.get(i.id);if(!(e<s||e>o)&&!(r<=a?t<r||t>a:t<r&&t>a)&&Ku(i,[t,e]))return i}return null}function Ew(n){let e=n.geometry.type==="Polygon"?[n.geometry.coordinates]:n.geometry.type==="MultiPolygon"?n.geometry.coordinates:[],t=n,i=0;for(let a of e){let o={type:"Polygon",coordinates:a},c=Au(o);c>i&&(i=c,t=o)}let[r,s]=ku(t);return{lat:s,lng:r}}function Aw(n,e,t){let i=t/2,r=document.createElement("canvas");r.width=t,r.height=i;let s=r.getContext("2d"),a=t/4096,o=Ad(s,-180,90,t/360),c=u=>(90-u)/180*i;s.fillStyle="#fbfbfc",s.fillRect(0,0,t,i),s.strokeStyle="rgba(11,13,14,.05)",s.lineWidth=Math.max(1,a),s.beginPath();for(let u=0;u<=360;u+=15)s.moveTo(u/360*t,c(75)),s.lineTo(u/360*t,c(-60));for(let u=-60;u<=75;u+=15)s.moveTo(0,c(u)),s.lineTo(t,c(u));s.stroke();let l=12*a;for(let u=l/2,d=0;u<i;u+=l,d++){let f=90-u/i*180,g=Kg((80-Math.abs(f))/14);if(g<=0)continue;s.fillStyle=`rgba(70,78,86,${(.2*g).toFixed(3)})`;let b=l/Math.cos(f*jn);for(let m=d%2?b/2:0;m<t;m+=b)s.fillRect(m-a*.9,u-a*.9,a*1.8,a*1.8)}s.beginPath();for(let u of n.countries)o(u);s.fillStyle="#dde0e3",s.fill(),s.save(),s.clip(),s.globalCompositeOperation="lighter",s.globalAlpha=.3,s.drawImage(e,0,0,t,i),s.restore(),s.save(),s.beginPath(),s.rect(2*a,0,t-4*a,c(-85)),s.clip(),s.lineJoin="round",s.beginPath(),o(n.inner),s.strokeStyle="rgba(255,255,255,.95)",s.lineWidth=1.3*a,s.stroke(),s.beginPath(),o(n.coast),s.strokeStyle="rgba(70,78,86,.5)",s.lineWidth=1.1*a,s.stroke(),s.restore();let h=new xr(r);return h.colorSpace=rn,h.wrapS=Vi,h}function Tw(n,e){let[[t,i],[r,s]]=n.bounds.get(e.id),a=t>r;a?(t=-180,r=180):(t=Math.max(-180,t-1),r=Math.min(180,r+1)),i=Math.max(-90,i-1),s=Math.min(90,s+1);let o=r-t,c=s-i,l=Math.min(90,(a?4096:2048)/o,2048/c),h=document.createElement("canvas");h.width=Math.max(2,Math.round(o*l)),h.height=Math.max(2,Math.round(c*l));let u=h.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,h.width,h.height),u.beginPath(),Ad(u,t,s,l)(e),u.fillStyle="rgb(255,0,0)",u.fill(),u.beginPath(),u.rect(2,0,h.width-4,h.height),u.clip(),u.beginPath(),Ad(u,t,s,l)(e),u.globalCompositeOperation="lighter",u.strokeStyle="rgb(0,255,0)",u.lineWidth=2.4,u.lineJoin="round",u.stroke();let d=new xr(h);d.colorSpace=Nn,d.generateMipmaps=!1,d.minFilter=_n,d.wrapS=a?Vi:Wn,d.wrapT=Wn;let f=o/360,g=c/180,b=(t+180)/360,m=(i+90)/180;return d.repeat.set(1/f,1/g),d.offset.set(-b/f,-m/g),d.updateMatrix(),d}function Cw(n){let e=new ga(er,n),t=e.getAttribute("position"),i=new Float32Array(t.count*2),r=new z,s=[0,0,0],a=[0,0,0];for(let o=0;o<t.count;o+=3){for(let l=0;l<3;l++)r.fromBufferAttribute(t,o+l).normalize(),s[l]=Math.atan2(r.x,r.z)/(2*Math.PI)+.5,a[l]=Math.asin(Math.max(-1,Math.min(1,r.y)))/Math.PI+.5;let c=Math.max(s[0],s[1],s[2]);for(let l=0;l<3;l++)c-s[l]>.5&&(s[l]+=1);for(let l=0;l<3;l++)(a[l]>.9999||a[l]<1e-4)&&(s[l]=(s[(l+1)%3]+s[(l+2)%3])/2);for(let l=0;l<3;l++)i[(o+l)*2]=s[l],i[(o+l)*2+1]=a[l]}return e.setAttribute("uv",new sn(i,2)),e}function Zg(n,e={}){let t=n.querySelector("[data-g=host]"),i=n.querySelector("[data-g=state]"),r=n.querySelector("[data-g=tip]"),s=n.querySelector("[data-g=chip]"),a=e.name||(c=>c.properties.n),o=c=>{n.dataset.state=c,i&&(i.hidden=c==="ready")};o("loading"),Promise.all([yw(),Sw()]).then(([c,l])=>{let h;try{h=new jl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{o("nogl");return}let u=Math.min(window.innerWidth,window.innerHeight)<700;h.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),h.setClearColor(0,0);let d=h.domElement;t.appendChild(d),d.style.cssText="display:block;width:100%;height:100%;outline:none;cursor:grab",d.setAttribute("aria-label","3D-Weltkugel als Horizont. Ziehen zum Drehen, Land anklicken zum Ausw\xE4hlen.");let f=new fa,g=new qt(Wg,1,1,4e3);f.add(g),f.add(new Ma(16777215,1.75));let b=new ps(16777215,2.3);b.position.set(-1.9,1.5,.2),b.target.position.set(0,0,-1),g.add(b,b.target);let m=new ps(15133679,.6);m.position.set(2.2,-.9,-1.6),m.target.position.set(0,0,-1),g.add(m,m.target);let p=new Zt(l);p.wrapS=Vi,p.needsUpdate=!0;let S=Aw(c,l,u||h.capabilities.maxTextureSize<4096?2048:4096);S.anisotropy=Math.min(8,h.capabilities.getMaxAnisotropy());let E=Rw(),x={selMap:{value:E},selT:{value:new Ve},selI:{value:0},selCol:{value:new nt(e.accent||"#e5383b")},hovMap:{value:E},hovT:{value:new Ve},hovI:{value:0}},M=new xa({map:S,displacementMap:p,displacementScale:Ed,flatShading:!0,roughness:.95,metalness:0});M.onBeforeCompile=$=>{Object.assign($.uniforms,x),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
${Pw}`).replace("#include <map_fragment>",`#include <map_fragment>
${Iw}`)},f.add(new on(Cw(u?64:128),M)),f.add(new on(new ba(er*1.1,64,48),new yn({side:Ht,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 n; void main(){ float i = pow(clamp(0.72 - dot(n, vec3(0.0,0.0,1.0)), 0.0, 1.0), 4.5); gl_FragColor = vec4(0.36,0.40,0.44, i * 0.3); }"})));let A=new Map,C=$=>{let xe=A.get($.id);if(!xe&&(xe=Tw(c,$),A.set($.id,xe),A.size>40)){for(let[se,Te]of A)if(Te!==x.selMap.value&&Te!==x.hovMap.value&&Te!==xe){Te.dispose(),A.delete(se);break}}return xe},P=new ec(g,d);P.enablePan=!1,P.enableZoom=!1,P.enableDamping=!0,P.dampingFactor=.07,P.rotateSpeed=.32,P.minPolarAngle=52*jn,P.maxPolarAngle=84*jn,P.autoRotate=!0,P.autoRotateSpeed=.28,d.style.touchAction="pan-y",g.position.copy(qg(20,11,er*3.3));let v=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;v&&(P.autoRotate=!1);let _=null,T=null,N=0,L=!1,U=0,D=null,O=0,K,H=!0,Q=0,le=$=>{let xe=$&&$.id!==_?$.id:null;if(xe===D)return;if(D=xe,!xe){x.hovI.value=0;return}let se=C($);x.hovMap.value=se,x.hovT.value.copy(se.matrix),O=performance.now()},fe=$=>{if(clearTimeout(K),_=$?$.id:null,!$){L=!1,N=performance.now(),U=x.selI.value,T=null,s.style.visibility="hidden",v||(P.autoRotate=!0),e.onSelect&&e.onSelect(null);return}D===$.id&&(D=null,x.hovI.value=0);let xe=C($);x.selMap.value=xe,x.selT.value.copy(xe.matrix),x.selI.value=0,L=!0,N=performance.now();let se=Ew($);T=qg(se.lat,se.lng,er+Ed+1),s.innerHTML=e.chip?e.chip(a($),$.id):a($),r.style.opacity="0",P.autoRotate=!1,e.onSelect&&e.onSelect($.id)},De=new Wi,Ye=new Gi(new z,er+Ed*.3),at=new z,Xe=new z,Z=$=>{let xe=d.getBoundingClientRect();if(Xe.set(($.clientX-xe.left)/xe.width*2-1,-(($.clientY-xe.top)/xe.height)*2+1,.5).unproject(g),De.origin.copy(g.position),De.direction.copy(Xe.sub(g.position).normalize()),!De.intersectSphere(Ye,at))return null;let se=Mw(at);return ww(c,se.lat,se.lng)},j=null,ve=0;d.addEventListener("pointerdown",$=>{j={x:$.clientX,y:$.clientY},d.style.cursor="grabbing"}),d.addEventListener("pointerup",$=>{d.style.cursor="grab";let xe=!j||Math.hypot($.clientX-j.x,$.clientY-j.y)>5;if(j=null,xe)return;let se=Z($);fe(se&&se.id!==_?se:null)}),d.addEventListener("pointermove",$=>{if($.pointerType!=="mouse"||$.buttons){r.style.opacity="0",le(null);return}P.autoRotate&&(P.autoRotate=!1,clearTimeout(K));let xe=performance.now();if(xe-ve<40)return;ve=xe;let se=Z($),Te=t.getBoundingClientRect();if(d.style.cursor=se?"pointer":"grab",le(se),!se||se.id===_){r.style.opacity="0";return}r.textContent=a(se),r.style.opacity="1",r.style.transform=`translate(${$.clientX-Te.left+14}px, ${$.clientY-Te.top+14}px)`}),d.addEventListener("pointerleave",()=>{r.style.opacity="0",le(null),clearTimeout(K),!v&&!_&&(K=setTimeout(()=>{_||(P.autoRotate=!0)},1200))}),P.addEventListener("start",()=>{P.autoRotate=!1,clearTimeout(K)}),P.addEventListener("end",()=>{clearTimeout(K),v||(K=setTimeout(()=>{_||(P.autoRotate=!0)},2500))});let Ce=new ke(1,1),Se=($,xe)=>{if(!$||!xe)return;Ce.set($,xe),h.setSize($,xe,!1);let se=Math.min(.92*xe,.8*$),Te=2*se*Math.tan(Wg/2*jn)/xe;g.position.setLength(er/Math.sin(Math.atan(Te))),g.setViewOffset($,xe,0,-.5*xe,$,xe)};new ResizeObserver(([$])=>Se($.contentRect.width,$.contentRect.height)).observe(t),Se(t.clientWidth,t.clientHeight);let je=new z,Ot=new z,I=new z,dt=$=>{if(!H)return;Q=requestAnimationFrame(dt),P.update();let xe=($-N)/1e3;if(x.selI.value=L?Xg(xe):U*(1-Kg(xe/.25)),D&&(x.hovI.value=Xg(($-O)/1e3)),T){let se=Ot.copy(T).normalize().dot(I.copy(g.position).normalize())>er/g.position.length()+.02;je.copy(T).project(g);let Te=(je.x+1)/2*Ce.x,Pt=(1-je.y)/2*Ce.y;s.style.visibility=se&&Pt<Ce.y-8&&Te>0&&Te<Ce.x?"visible":"hidden",s.style.transform=`translate(${Te.toFixed(1)}px, ${Pt.toFixed(1)}px)`}h.render(f,g)},Oe=$=>{$!==H&&(H=$,$?Q=requestAnimationFrame(dt):cancelAnimationFrame(Q))},Pe=!0;new IntersectionObserver(([$])=>{Pe=$.isIntersecting,Oe(Pe&&!document.hidden)}).observe(t),document.addEventListener("visibilitychange",()=>Oe(Pe&&!document.hidden)),window.__noxGlobe={cam:g,controls:P,select:$=>fe($?c.countries.find(xe=>xe.id===$)??null:null)},h.compile(f,g),Q=requestAnimationFrame($=>{dt($),o("ready")})}).catch(()=>o("nogl"))}var er,Ed,jn,Wg,Kg,$g,Xg,yw,Sw,qg,Mw,Ad,Rw,Pw,Iw,Yg=me(()=>{xu();rm();Lg();Gg();er=100,Ed=6.5,jn=Math.PI/180,Wg=20,Kg=n=>Math.max(0,Math.min(1,n)),$g=[1,.2,.9,.4,1],Xg=n=>n<0?0:$g[Math.min($g.length-1,Math.floor(n/.045))],yw=()=>fetch("world.json").then(n=>n.json()).then(n=>{let e=yd(n,n.objects.countries).features;return{countries:e,coast:Fc(n,n.objects.countries,(t,i)=>t===i),inner:Fc(n,n.objects.countries,(t,i)=>t!==i),bounds:new Map(e.map(t=>[t.id,Cu(t)]))}}),Sw=()=>new Promise((n,e)=>{let t=new Image;t.onload=()=>n(t),t.onerror=e,t.src="earth-height.jpg"}),qg=(n,e,t=er)=>new z(Math.cos(n*jn)*Math.sin(e*jn)*t,Math.sin(n*jn)*t,Math.cos(n*jn)*Math.cos(e*jn)*t),Mw=n=>{let e=n.clone().normalize();return{lat:Math.asin(e.y)/jn,lng:Math.atan2(e.x,e.z)/jn}},Ad=(n,e,t,i)=>hd(vd().scale(i*180/Math.PI).translate([-e*i,t*i]).precision(0),n);Rw=()=>{let n=document.createElement("canvas");n.width=n.height=2;let e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,2,2);let t=new xr(n);return t.colorSpace=Nn,t};Pw=`
uniform sampler2D selMap; uniform mat3 selT; uniform float selI; uniform vec3 selCol;
uniform sampler2D hovMap; uniform mat3 hovT; uniform float hovI;`,Iw=`
vec4 gSel = texture2D(selMap, (selT * vec3(vMapUv, 1.0)).xy) * selI;
vec4 gHov = texture2D(hovMap, (hovT * vec3(vMapUv, 1.0)).xy) * hovI;
float gLum = dot(diffuseColor.rgb, vec3(0.3333));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5, gHov.r * 0.85);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03), gHov.g * 0.7);
diffuseColor.rgb = mix(diffuseColor.rgb, selCol * (0.45 + gLum * 0.9), gSel.r * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), gSel.g * 0.9);`});var Wt,ui,tr,Pi,Td,qa,Ka,jg,Jg=me(()=>{Wt=[{id:"vendor",icon:"vendor",name:"Nox Vendor",h:"Lieferanten-Risiko",bg:"port",scn:"industrie",tag:"Lieferanten von aussen bewerten, laufend \xFCberwachen und Befunde bis zur Behebung begleiten.",h1:"Lieferanten bewerten,",h1s:"ohne Fragebogen-Flut.",desc:"Nox Vendor stellt Ihre Dienstleister nebeneinander: nach Note und nach Bedeutung f\xFCrs Gesch\xE4ft. Sie sehen sofort, wo ein Gespr\xE4ch n\xF6tig ist, und begleiten jeden Befund bis zur Behebung.",subs:[["ki-pruefung","KI-gest\xFCtzte Lieferantenpr\xFCfung","Stunden statt Wochen.","Nox liest Nachweise, Frageb\xF6gen und Scan-Ergebnisse zusammen und schl\xE4gt eine Einsch\xE4tzung vor. Die Entscheidung bleibt bei Ihnen.",["Nachweise und Antworten werden automatisch ausgewertet","Jede Aussage verweist auf ihre Quelle","Offene Punkte gehen als R\xFCckfrage an den Lieferanten"]],["bewertungen","Lieferanten-Bewertungen","Ein Verfahren f\xFCr alle.","Von der Einstufung bis zum Entscheid: ein fester Ablauf f\xFCr jede Lieferantenpr\xFCfung, mit der Aussenansicht als Startpunkt.",["Einstufung nach Bedeutung f\xFCrs Gesch\xE4ft","Aussenansicht und Fragebogen in einer Akte","Entscheid und Begr\xFCndung bleiben nachvollziehbar"]],["onboarding","Erfassung & Onboarding","Alle Lieferanten an einem Ort.","Lieferanten per Domain erfassen, aus Listen importieren oder aus der eigenen Angriffsfl\xE4che erkennen lassen.",["Import aus Tabellen","Automatische Erkennung genutzter Dienste","Zust\xE4ndigkeit je Lieferant"]],["fragebogen","Fragebogen-Automatisierung","Fragen, die sich lohnen.","Frageb\xF6gen aus Vorlagen verschicken, Antworten gegen die Aussenansicht pr\xFCfen und Widerspr\xFCche sofort sehen.",["Vorlagen f\xFCr ISO 27001, NIS2, DORA und revDSG","Antworten werden mit Scan-Ergebnissen abgeglichen","Erinnerungen und Fristen laufen von selbst"]],["behebung","Behebung & Ausnahmen","Vom Befund zur L\xF6sung.","Befunde direkt an den Lieferanten geben, Fristen setzen und Ausnahmen begr\xFCndet festhalten.",["Befund mit Beleg teilen","Fortschritt je Lieferant verfolgen","Ausnahmen mit Ablaufdatum dokumentieren"]],["monitor","Laufende \xDCberwachung","Merken, wenn sich etwas \xE4ndert.","Lieferanten werden t\xE4glich neu gepr\xFCft. F\xE4llt eine Note oder taucht ein neuer Befund auf, erfahren Sie es zuerst.",["T\xE4gliche Neupr\xFCfung der Aussenansicht","Meldung bei Notenwechsel oder neuem Host","Verlauf \xFCber Monate einsehbar"]],["programm","Berichte & Programmsteuerung","Der Stand auf einer Seite.","Zeigen Sie Gesch\xE4ftsleitung und Pr\xFCfern, wie es um Ihr Lieferanten-Portfolio steht und was sich bewegt hat.",["Portfolio nach Note und Bedeutung","Entwicklung \xFCber Zeit","Export als PDF"]]],feats:[["vendor","Portfolio statt Excel","Alle Lieferanten in einer Ansicht, sortiert nach Note und Bedeutung f\xFCrs Gesch\xE4ft."],["flag","Stufen nach Bedeutung","Ein Zahlungsanbieter wiegt schwerer als ein Blumenlieferant. Die Einstufung legen Sie fest."],["mail","Befunde weitergeben","Teilen Sie einen Befund direkt mit dem Lieferanten, inklusive Beleg und Behebungsschritt."]],steps:["Lieferanten mit ihrer Domain erfassen.","Bedeutung f\xFCrs Gesch\xE4ft einstufen: kritisch, wichtig, Standard.","Auff\xE4llige Kombinationen zuerst ansprechen."],faq:[["M\xFCssen Lieferanten zustimmen?","F\xFCr die Aussenansicht nicht: Sie beruht auf \xF6ffentlich sichtbaren Daten. Aktive Pr\xFCfungen laufen nur mit Freigabe des Inhabers."],["Ersetzt das den Fragebogen?","Nein. Es zeigt, wo sich ein Fragebogen lohnt und welche Antworten Sie gegenpr\xFCfen sollten."]]},{id:"surface",icon:"surface",name:"Nox Surface",h:"Angriffsfl\xE4che",bg:"servers",scn:"handel",tag:"Die eigene Angriffsfl\xE4che \xFCberwachen, offengelegte Zugangsdaten finden und Markenmissbrauch erkennen.",h1:"Ihre Angriffsfl\xE4che ist",h1s:"gr\xF6sser, als Sie denken.",desc:"Nox Surface zeigt laufend, was von aussen erreichbar ist, sucht nach offengelegten Zugangsdaten und meldet Domains, die Ihre Marke nachahmen.",subs:[["bedrohungen","KI-gest\xFCtzte Bedrohungs\xFCberwachung","Signal statt L\xE4rm.","Nox sortiert eingehende Hinweise vor, verwirft Offensichtliches und erkl\xE4rt in Klartext, was wichtig ist.",["Hinweise werden vorsortiert und begr\xFCndet","Offengelegte Zugangsdaten aus \xF6ffentlichen Quellen","Jede Meldung mit Kontext und n\xE4chstem Schritt"]],["asm","Angriffsfl\xE4chen-Management","Alles finden, was erreichbar ist.","Nox baut ein Inventar Ihrer \xF6ffentlichen Systeme auf: Hosts, Zertifikate, offene Dienste. Auch die vergessenen.",["Subdomains aus DNS und Zertifikats-Protokollen","Vergessene Testumgebungen und Altsysteme","Ablaufende und schwache Zertifikate"]],["markenschutz","Markenschutz","Nachahmer fr\xFCh erkennen.","Nox sucht nach Domains, die Ihrer zum Verwechseln \xE4hnlich sehen, und meldet, wenn darauf etwas aktiv wird.",["\xC4hnliche Domains und Tippfehler-Varianten","Meldung bei neuem Zertifikat oder Mail-Eintrag","Unterlagen f\xFCr die Meldung an Registrar oder Hoster"]]],feats:[["globe","Inventar ohne Zuruf","Subdomains und Hosts werden aus \xF6ffentlichen Quellen wie DNS und Zertifikats-Protokollen zusammengetragen."],["surface","Vergessene Systeme","Alte Testumgebungen, abgel\xF6ste Shops, \xFCbrig gebliebene Admin-Zug\xE4nge. H\xE4ufig der einfachste Weg hinein."],["bell","Meldung mit Mass","Sie legen fest, was eine Meldung wert ist: neuer Host, Notenwechsel, ablaufendes Zertifikat."]],steps:["Nox ermittelt, welche Hosts zu Ihrer Domain geh\xF6ren.","Jeder Host wird einem Typ zugeordnet und passiv gepr\xFCft.","Sie best\xE4tigen das Inventar und schliessen Fremdsysteme aus."],faq:[["Findet Nox auch Systeme bei Dritten?","Ja, sofern sie \xFCber Ihre Domain erreichbar sind, etwa ein Shop bei einem Hosting-Anbieter. Sie entscheiden, was zum Inventar geh\xF6rt."],["Werden Ports gescannt?","In der Gratis-Stufe nicht. Aktive Erkennung erfolgt erst, wenn die Domain verifiziert ist."]]},{id:"people",icon:"users",name:"Nox People",h:"Mitarbeiter-Risiko",bg:"laptop",scn:"technologie",tag:"Sichtbar machen, welche KI-Dienste und Apps im Betrieb genutzt werden, und klare Regeln daf\xFCr setzen.",h1:"Wissen, welche KI",h1s:"im Betrieb mitliest.",desc:"Nox People zeigt, welche KI-Dienste und Apps Ihre Mitarbeitenden nutzen, hilft beim Festlegen klarer Regeln und erinnert im richtigen Moment daran.",subs:[["schatten-ki","Schatten-KI-\xDCberwachung","Sehen, was genutzt wird.","Welche KI-Dienste sind im Einsatz, von wem, und mit welchen Daten? Nox People erstellt die \xDCbersicht.",["\xDCbersicht aller genutzten KI-Dienste","Einstufung nach Risiko des Anbieters","Freigegeben, geduldet oder gesperrt"]],["richtlinien","Richtlinien & Governance","Klare Regeln f\xFCr KI.","Legen Sie fest, welche Dienste erlaubt sind und welche Daten hineind\xFCrfen. Als Richtlinie, die Mitarbeitende verstehen.",["KI-Richtlinie aus Vorlage erstellen","Zustimmung der Mitarbeitenden festhalten","Nachweis f\xFCr Kunden und Pr\xFCfer"]],["hinweise","Hinweise im Arbeitsalltag","Erinnern statt verbieten.","Statt pauschaler Sperren erhalten Mitarbeitende einen kurzen Hinweis, wenn sie einen nicht freigegebenen Dienst \xF6ffnen.",["Hinweis im Moment der Nutzung","Verweis auf die freigegebene Alternative","Auswertung, welche Hinweise wirken"]]],feats:[["search","Sichtbarkeit","Erst wer weiss, welche Dienste genutzt werden, kann dar\xFCber entscheiden."],["flag","Regeln, die gelesen werden","Eine Seite in klarer Sprache statt zwanzig Seiten Juristendeutsch."],["users","Mitarbeitende einbinden","Hinweise erkl\xE4ren, warum eine Regel gilt, und zeigen die erlaubte Alternative."]],steps:["\xDCbersicht der genutzten KI-Dienste erstellen.","Dienste einstufen und Richtlinie festlegen.","Mitarbeitende informieren und Wirkung messen."],faq:[["Wie erkennt Nox genutzte Dienste?","\xDCber die Anbindung an Ihre Anmelde- und Verwaltungssysteme. Welche Quellen genutzt werden, legen Sie fest."],["Werden Inhalte mitgelesen?","Nein. Erfasst wird, welcher Dienst genutzt wird, nicht was eingegeben wird."]]},{id:"trust",icon:"shield",name:"Nox Trust",h:"Trust Center",bg:"desk",scn:"finanz",tag:"Die eigene Sicherheit belegen: Frageb\xF6gen schneller beantworten und Nachweise gezielt freigeben.",h1:"Sicherheit belegen,",h1s:"in Minuten statt Wochen.",desc:"Nox Trust b\xFCndelt Ihre Nachweise an einem Ort. Kunden sehen, was sie sehen d\xFCrfen, und Frageb\xF6gen beantworten sich zum grossen Teil von selbst.",subs:[["fragebogen-ki","Fragebogen-KI","Antworten aus Ihren Unterlagen.","Laden Sie einen Kundenfragebogen hoch. Nox schl\xE4gt Antworten aus Ihren bestehenden Nachweisen vor, Sie pr\xFCfen und geben frei.",["Antwortvorschl\xE4ge mit Quellenangabe","G\xE4ngige Formate wie Excel und PDF","Die Freigabe bleibt bei Ihnen"]],["trust-center","Trust Center","Eine Seite, die Vertrauen schafft.","Eine \xF6ffentliche Seite mit Ihrer Sicherheitsnote, Ihren Massnahmen und Ihren Nachweisen.",["Eigene Adresse und eigenes Erscheinungsbild","Note und Verlauf auf Wunsch sichtbar","Dokumente \xF6ffentlich oder auf Anfrage"]],["sicherheitsprofil","Sicherheitsprofil","Ihre Sicherheit, strukturiert.","Halten Sie Ihre Massnahmen einmal fest und verwenden Sie sie \xFCberall wieder: im Trust Center und in jedem Fragebogen.",["Massnahmen nach Themen geordnet","Zuordnung zu ISO 27001, NIS2 und revDSG","Ein Stand f\xFCr alle Anfragen"]],["bibliothek","Dokumentenbibliothek","Jeder Nachweis an seinem Platz.","Zertifikate, Richtlinien, Testberichte: versioniert, mit Ablaufdatum und Zust\xE4ndigkeit.",["Versionen und G\xFCltigkeit im Blick","Erinnerung vor Ablauf","Quelle f\xFCr Fragebogen-Antworten"]],["freigaben","Freigabe-Steuerung","Sie bestimmen, wer was sieht.","Legen Sie f\xFCr jedes Dokument fest, ob es \xF6ffentlich ist, auf Anfrage oder erst nach Vertraulichkeitserkl\xE4rung.",["Drei Stufen: \xF6ffentlich, auf Anfrage, mit NDA","Protokoll aller Zugriffe","Zugang zeitlich begrenzen"]],["unterauftragnehmer","Unterauftragnehmer-Liste","Offenlegen, wer mitarbeitet.","F\xFChren Sie die Liste Ihrer Unterauftragnehmer \xF6ffentlich und halten Sie Kunden \xFCber \xC4nderungen auf dem Laufenden.",["Liste mit Zweck und Standort","Benachrichtigung bei \xC4nderungen","Hilfreich f\xFCr revDSG und DSGVO"]],["trust-pro","Trust Pro","Mehr Platz, mehr Kontrolle.","Der Bezahlplan f\xFCr Teams, die viele Anfragen erhalten: mehr Nutzer, eigenes Erscheinungsbild, Auswertungen.",["Unbegrenzte Dokumente und Anfragen","Eigene Domain","Auswertung, wer was angesehen hat"]]],feats:[["report","Einmal pflegen","Nachweise liegen an einem Ort und speisen Trust Center und Frageb\xF6gen."],["lock","Gezielt freigeben","\xD6ffentlich, auf Anfrage oder mit Vertraulichkeitserkl\xE4rung: je Dokument."],["clock","Schneller antworten","Antwortvorschl\xE4ge aus den eigenen Unterlagen sparen die Suche."]],steps:["Nachweise und Massnahmen einmal erfassen.","Trust Center ver\xF6ffentlichen und Freigaben festlegen.","Frageb\xF6gen mit Vorschl\xE4gen beantworten."],faq:[["Kostet das Trust Center etwas?","Die Grundversion ist kostenlos. Trust Pro bietet mehr Nutzer, eigenes Erscheinungsbild und Auswertungen."],["Wer sieht meine Dokumente?","Nur wer die von Ihnen festgelegte Stufe erf\xFCllt. Jeder Zugriff wird protokolliert."]]},{id:"flow",icon:"layers",name:"Nox Flow",h:"Automatisierung",bg:"cables",scn:"technologie",tag:"Befunde automatisch einordnen, an die richtigen Stellen leiten und bis zur Erledigung verfolgen.",h1:"Jeder Befund",h1s:"findet seinen Weg.",desc:"Nox Flow verbindet Nox mit den Werkzeugen, die Sie schon nutzen. Befunde werden eingeordnet, zugewiesen und verfolgt, ohne dass jemand kopieren muss.",subs:[["integrationen","Integrationen","Nox dort, wo Sie arbeiten.","Befunde und Noten gelangen in Ticket-System, Chat und Auswertungswerkzeuge: \xFCber Standard-Schnittstellen und eine offene API.",["Ticket-Systeme, Chat und SIEM","Offene API und Webhooks","Einrichtung ohne Programmierung"]],["sichtbarkeit","\xDCbersicht","Ein Bild \xFCber alle Quellen.","Eigene Angriffsfl\xE4che, Lieferanten und Mitarbeiter-Risiko in einer Ansicht, nach Dringlichkeit geordnet.",["Alle Befunde in einer Liste","Ordnung nach Schwere und Bereich","Filter je Team und Zust\xE4ndigkeit"]],["erledigung","Erledigung","Vom Alarm zum Abschluss.","Regeln legen fest, was mit einem Befund geschieht: wer ihn erh\xE4lt, bis wann, und wann er als erledigt gilt.",["Regeln nach Schwere und Bereich","Automatische Nachpr\xFCfung nach der Behebung","Abschluss mit Beleg"]]],feats:[["layers","Kein Kopieren","Befunde landen dort, wo Ihr Team ohnehin arbeitet."],["check","Regeln statt Zuruf","Einmal festlegen, wer was bis wann erh\xE4lt."],["clock","Nachpr\xFCfung inklusive","Nach der Behebung pr\xFCft Nox selbst, ob der Befund verschwunden ist."]],steps:["Werkzeuge verbinden.","Regeln f\xFCr Zuweisung und Fristen festlegen.","Erledigung wird automatisch nachgepr\xFCft."],faq:[["Welche Werkzeuge werden unterst\xFCtzt?","Geplant sind g\xE4ngige Ticket-Systeme, Chat-Werkzeuge und SIEM-L\xF6sungen sowie eine offene API f\xFCr alles andere."],["Brauche ich daf\xFCr Entwickler?","Nein. Regeln werden in der Oberfl\xE4che zusammengestellt."]]}],ui=[{id:"finanz",name:"Finanzdienstleister",short:"Wie Nox Banken, Treuh\xE4nder und Versicherer beim Lieferanten-Risiko unterst\xFCtzt.",photo:"towers",h1:"Mandantendaten",h1s:"verdienen eine Aussenpr\xFCfung.",desc:"Banken, Treuh\xE4nder, Verm\xF6gensverwalter und Versicherer arbeiten mit besonders sch\xFCtzenswerten Daten und unter Aufsicht. Nox zeigt, wie die eigene Infrastruktur und die der Dienstleister von aussen wirken.",card:"Kundenportal, Mail-Server, Fernzugang: Ein Treuhandb\xFCro sieht auf einen Blick, welche Systeme von aussen erreichbar sind und wo die Note leidet.",pains:[["mail","Gef\xE4lschte Absender","Ohne durchgesetztes DMARC lassen sich E-Mails im Namen des Hauses versenden."],["lock","Fernzug\xE4nge","VPN- und Remote-Dienste sind beliebte Einstiegspunkte, wenn sie nicht aktuell sind."],["users","Ausgelagerte Dienste","Lohnbuchhaltung, Cloud-Ablage, IT-Betreuung: Das Risiko endet nicht an der eigenen T\xFCr."]],helps:["Note und Teilnoten f\xFCr die eigene Domain","Lieferanten-\xDCbersicht f\xFCr ausgelagerte Dienste, passend zu DORA","Bericht als Nachweis gegen\xFCber Mandanten und Pr\xFCfern"],rel:["vendor","trust","surface"]},{id:"technologie",name:"Technologie",short:"Wie Software-Firmen, Agenturen und IT-Dienstleister sicher wachsen.",photo:"devs",h1:"Zeigen Sie Kunden,",h1s:"wie es um Ihre Sicherheit steht.",desc:"Software-Anbieter und IT-Dienstleister werden st\xE4ndig nach ihrer Sicherheit gefragt. Nox liefert die neutrale Aussenansicht und ein Trust Center, das Frageb\xF6gen verk\xFCrzt.",card:"Ein Software-Anbieter beantwortet Kundenfrageb\xF6gen aus seinem Trust Center und sieht zugleich, welche KI-Dienste das eigene Team nutzt.",pains:[["report","Fragebogen-Flut","Jeder neue Kunde schickt einen anderen Fragebogen."],["users","Schatten-KI","Entwickler nutzen KI-Assistenten, bevor es eine Regel daf\xFCr gibt."],["globe","Viele Umgebungen","Test-, Demo- und Kundensysteme wachsen schneller als das Inventar."]],helps:["Trust Center mit Nachweisen und Note","\xDCbersicht der genutzten KI-Dienste samt Richtlinie","Laufende \xDCberwachung aller \xF6ffentlichen Systeme"],rel:["trust","people","surface"]},{id:"gesundheit",name:"Gesundheitswesen",short:"Lieferanten-Risiko im Griff behalten und die eigene Sicherheit verbessern.",photo:"hospital",h1:"Patientendaten sch\xFCtzen,",h1s:"auch bei den Dienstleistern.",desc:"Praxen, Spit\xE4ler und Labore sind auf viele Software- und Ger\xE4tehersteller angewiesen. Nox zeigt, wie diese von aussen dastehen, und \xFCberwacht die eigenen Portale.",card:"Eine Praxisgruppe pr\xFCft ihre Software-Anbieter vor Vertragsschluss und entdeckt ein Terminportal, das noch mit veralteter Verschl\xFCsselung l\xE4uft.",pains:[["vendor","Viele Hersteller","Praxis-Software, Labor-Schnittstellen, Ger\xE4te mit Fernwartung."],["lock","Besonders sch\xFCtzenswerte Daten","Gesundheitsdaten verlangen ein h\xF6heres Schutzniveau."],["clock","Wenig IT-Personal","Sicherheit l\xE4uft oft nebenher."]],helps:["Bewertung der Anbieter vor Vertragsschluss","\xDCberwachung von Termin- und Patientenportalen","Bericht f\xFCr Tr\xE4gerschaft und Aufsicht"],rel:["vendor","surface","flow"]},{id:"bildung",name:"Bildung",short:"Sicherheitsteams an Hochschulen laufend \xDCberblick geben.",photo:"campus",h1:"Offene Netze,",h1s:"klare \xDCbersicht.",desc:"Hochschulen und Schulen betreiben viele \xF6ffentlich erreichbare Systeme, oft dezentral. Nox baut das Inventar auf und zeigt, wo Institute nachziehen m\xFCssen.",card:"Eine Hochschule findet Dutzende Instituts-Websites auf vergessenen Servern und gibt jedem Institut eine eigene Note.",pains:[["surface","Dezentrale IT","Jedes Institut betreibt eigene Server und Websites."],["users","Wechselnde Nutzer","Studierende und G\xE4ste kommen und gehen."],["search","Forschungsdaten","Offenheit ist gewollt, Datenabfluss nicht."]],helps:["Inventar aller \xF6ffentlich erreichbaren Systeme","Noten je Institut oder Abteilung","KI-Richtlinie f\xFCr Lehre und Verwaltung"],rel:["surface","people","flow"]},{id:"industrie",name:"Industrie & Maschinenbau",short:"Produktion, Fernwartung und lange Lieferketten im Blick.",photo:"cnc",h1:"Wenn die Produktion",h1s:"am Netz h\xE4ngt.",desc:"Fernwartung, Kundenportale und Zulieferer vergr\xF6ssern die Angriffsfl\xE4che von Industriebetrieben. Nox macht sie sichtbar.",card:"Ein Maschinenbauer findet einen vergessenen Fernwartungszugang, bevor es jemand anderes tut, und sieht, welche Zulieferer nachziehen m\xFCssen.",pains:[["surface","Fernwartung","Zug\xE4nge f\xFCr Service-Partner bleiben oft bestehen, lange nachdem das Projekt beendet ist."],["layers","Gewachsene Systeme","Alte Portale und Testumgebungen laufen weiter und werden nicht mehr gepflegt."],["vendor","Lieferkette","Ein Vorfall beim Zulieferer kann die eigene Produktion stoppen."]],helps:["Inventar aller von aussen erreichbaren Systeme","\xDCberwachung mit Meldung bei neuen Hosts","Zulieferer nach Bedeutung und Note sortiert, passend zu NIS2 und TISAX"],rel:["surface","vendor","flow"]},{id:"handel",name:"Handel & Logistik",short:"Shops, Schnittstellen und Zahlungsanbieter absichern.",photo:"port",h1:"Shop, Lager, Schnittstellen:",h1s:"alles h\xE4ngt zusammen.",desc:"Online-Shops und Logistiker sind auf Schnittstellen angewiesen. Nox pr\xFCft, was davon \xF6ffentlich erreichbar ist und wie gut es gesch\xFCtzt ist.",card:"Ein H\xE4ndler entdeckt die alte Shop-Version, die noch unter einer Subdomain l\xE4uft, und sieht, wie sein Zahlungsanbieter abschneidet.",pains:[["surface","Alte Shop-Versionen","Nach einem Relaunch bleibt die Vorg\xE4ngerversion oft erreichbar."],["lock","Schnittstellen","APIs f\xFCr Lager und Versand sind schnell eingerichtet und selten \xFCberpr\xFCft."],["vendor","Zahlungs- und Versandpartner","Die Sicherheit der Partner ist Teil des eigenen Risikos."]],helps:["Erkennung vergessener Shops und Subdomains","Markenschutz gegen nachgeahmte Shop-Domains","Bewertung der wichtigsten Partner"],rel:["surface","vendor","trust"]}],tr=[["iso-27001","ISO 27001","ISO/IEC 27001","Die internationale Norm f\xFCr Informationssicherheits-Managementsysteme. Sie verlangt unter anderem, Risiken bei Lieferanten zu steuern und technische Schwachstellen zu behandeln.",["Fragebogen-Vorlage nach den Themen der Norm","Befunde den passenden Massnahmen zugeordnet","Nachweise im Trust Center bereitstellen"]],["nist-csf","NIST CSF","NIST Cybersecurity Framework","Das Rahmenwerk der US-Beh\xF6rde NIST ordnet Sicherheitsarbeit in die Funktionen Steuern, Identifizieren, Sch\xFCtzen, Erkennen, Reagieren und Wiederherstellen.",["Inventar als Grundlage f\xFCr \xABIdentifizieren\xBB","Laufende \xDCberwachung f\xFCr \xABErkennen\xBB","Berichte entlang der Funktionen"]],["bsi-grundschutz","BSI IT-Grundschutz","IT-Grundschutz des BSI","Die Methodik des deutschen Bundesamts f\xFCr Sicherheit in der Informationstechnik beschreibt Bausteine und Anforderungen f\xFCr ein angemessenes Sicherheitsniveau.",["Aussenansicht als Erg\xE4nzung zur Selbsteinsch\xE4tzung","Befunde den Bausteinen zugeordnet","Verlauf als Beleg f\xFCr Verbesserungen"]],["revdsg","revDSG","Revidiertes Schweizer Datenschutzgesetz","Das revidierte Datenschutzgesetz der Schweiz ist seit dem 1. September 2023 in Kraft. Es verlangt angemessene technische und organisatorische Massnahmen, auch bei Auftragsbearbeitern.",["Dokumentierter Stand der \xF6ffentlich sichtbaren Sicherheit","Bewertung von Auftragsbearbeitern","\xD6ffentliche Unterauftragnehmer-Liste"]],["dsgvo","DSGVO","Datenschutz-Grundverordnung der EU","Die DSGVO gilt seit dem 25. Mai 2018. Sie verlangt geeignete technische und organisatorische Massnahmen und eine sorgf\xE4ltige Auswahl von Auftragsverarbeitern.",["Aussenansicht als Teil der Sorgfaltspr\xFCfung","Fragebogen f\xFCr Auftragsverarbeiter","Nachweise gezielt freigeben"]],["nis2","NIS2","NIS-2-Richtlinie der EU","Die EU-Richtlinie verlangt von betroffenen Unternehmen ein Risikomanagement, das ausdr\xFCcklich die Lieferkette umfasst. Wer in die EU liefert, wird danach gefragt.",["Eigene Note als Antwort auf Kundenanfragen","Lieferanten-Portfolio mit Einstufung","Laufende \xDCberwachung statt j\xE4hrlicher Stichprobe"]],["dora","DORA","Digital Operational Resilience Act","Die EU-Verordnung \xFCber die digitale operationale Resilienz im Finanzsektor gilt seit dem 17. Januar 2025. Ein Schwerpunkt ist das Risiko durch IKT-Drittdienstleister.",["Register der IKT-Dienstleister mit Einstufung","Laufende \xDCberwachung kritischer Anbieter","Berichte f\xFCr Gesch\xE4ftsleitung und Aufsicht"]],["tisax","TISAX","TISAX in der Automobilindustrie","TISAX ist das Pr\xFCf- und Austauschverfahren f\xFCr Informationssicherheit in der Automobilindustrie, getragen von der ENX Association.",["Aussenansicht zur Vorbereitung auf die Pr\xFCfung","Zulieferer nach Bedeutung bewerten","Nachweise f\xFCr Kunden bereitstellen"]],["nox-fragebogen","Nox-Fragebogen","Ein Fragebogen f\xFCr mehrere Rahmenwerke","Ein Fragebogen, dessen Antworten sich mehreren Rahmenwerken zuordnen lassen. Lieferanten antworten einmal statt f\xFCnfmal.",["Zuordnung zu ISO 27001, NIS2, DORA und revDSG","Antworten werden mit der Aussenansicht abgeglichen","Kostenlose Vorlage zum Start"]]],Pi=[["ki-richtlinie","KI-Richtlinien-Generator","Eine KI-Richtlinie f\xFCr Ihr Unternehmen, in f\xFCnf Minuten.","Beantworten Sie ein paar Fragen zu Branche und Gr\xF6sse. Sie erhalten eine Richtlinie in klarer Sprache, die Sie anpassen k\xF6nnen.","policy","Richtlinie erstellen",["Erlaubte und nicht erlaubte Nutzung","Umgang mit Kunden- und Personendaten","Vorlage als Word-Dokument"],"flag"],["check","Schnell-Check","Ihr Sicherheitsbericht mit Note A bis F, als PDF per E-Mail.","Domain und E-Mail angeben. Sie erhalten den Bericht als PDF: Note von A bis F, sechs Teilnoten und jeden Befund mit Massnahme.","domain","Bericht anfordern",["Note von A bis F mit Punktzahl","Sechs Teilnoten, von Website bis Software","Jeder Befund mit Massnahme, als PDF"],"rating"],["webscan","Website-Scanner","Eine Website auf offen liegende Risiken pr\xFCfen.","Der Scanner pr\xFCft, was jeder Besucher sehen kann: Verschl\xFCsselung, Sicherheits-Header und erkannte Software.","domain","Website pr\xFCfen",["Sicherheits-Header und Verschl\xFCsselung","Erkannte Software mit bekannten Schwachstellen","Ergebnis mit Erkl\xE4rung"],"search"],["darkweb-scan","Dark-Web-Scan","Pr\xFCfen, ob Zugangsdaten Ihrer Domain in Datenlecks auftauchen.","Geben Sie Ihre gesch\xE4ftliche E-Mail-Adresse an. Sie erfahren, in wie vielen bekannten Datenlecks Konten Ihrer Domain vorkommen.","email","Scan starten",["Anzahl betroffener Konten","Quelle und Zeitraum des Lecks","Keine Passw\xF6rter im Klartext"],"eye"],["flaechen-scan","Angriffsfl\xE4chen-Scan","Sehen, was Angreifer \xFCber Ihre Domain finden.","Der Scan tr\xE4gt zusammen, welche Hosts und Dienste zu Ihrer Domain geh\xF6ren und von aussen erreichbar sind.","domain","Scan starten",["Subdomains und Hosts","Von aussen erreichbare Dienste","Abgelaufene und schwache Zertifikate"],"surface"],["mail-check","E-Mail-Schutz-Check","SPF, DKIM und DMARC Ihrer Domain pr\xFCfen.","Der Bericht zeigt, ob sich E-Mails im Namen Ihrer Domain f\xE4lschen lassen und was zu \xE4ndern ist. Er kommt als PDF per E-Mail und deckt auch Website, Verschl\xFCsselung und DNS ab.","domain","Bericht anfordern",["SPF- und DKIM-Eintr\xE4ge","DMARC-Richtlinie und ihre Wirkung","Massnahme zu jedem offenen Punkt"],"mail"],["pqc-check","Post-Quanten-Check","Pr\xFCfen, ob eine Domain f\xFCr Post-Quanten-Verschl\xFCsselung bereit ist.","Der Check zeigt, ob Ihr Server bereits Schl\xFCsselaustausch-Verfahren anbietet, die auch Quantencomputern standhalten sollen.","domain","Domain pr\xFCfen",["Unterst\xFCtzte Schl\xFCsselaustausch-Verfahren","Einordnung des Zertifikats","Empfehlung f\xFCr die Umstellung"],"lock"],["sicherheitsberichte","Sicherheitsberichte","Aussenansichten bekannter Anbieter nachschlagen.","Suchen Sie nach einem Anbieter und sehen Sie dessen \xF6ffentliche Aussenansicht, bevor Sie einen Vertrag unterschreiben.","search","Anbieter suchen",["Note und Teilnoten","Wichtigste Befunde","Vergleich mit der Branche"],"report"],["vorlagen","Vorlagen","Kostenlose Vorlagen f\xFCr Risiko- und Compliance-Arbeit.","","templates","",[],"book"]],Td=[["ressourcen","E-Books, Berichte & mehr","Leitf\xE4den und Vorlagen zu Cybersicherheit und Lieferanten-Risiko.","library"],["blog","Blog","Aktuelle Themen der Cybersicherheit, verst\xE4ndlich erkl\xE4rt.","desk"],["labs","Labs","Auswertungen und Sicherheitsforschung von Nox.","servers"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","binders"],["events","Events","Webinare und Veranstaltungen.","stage"]],qa=[["partner","Partner","Reichweite ausbauen, mit Nox im Angebot."],["ueber-uns","\xDCber uns","Wof\xFCr Nox steht und wer dahintersteht."],["karriere","Karriere","Offene Stellen und Bewerbung."],["kontakt","Kontakt","Fragen, Hinweise, Einw\xE4nde."],["support","Support","Hilfe zur Plattform."],["sicherheit","Sicherheit","Wie wir pr\xFCfen und was wir nie tun."],["presse","Presse","Kurzprofil und Pressekontakt."]],Ka=[["plattform","Plattform-\xDCbersicht"],["berichte","Berichte"],["services","Services"],["integrationen","Integrationen"],["release-notes","Release Notes"],["ratings","Sicherheits-Ratings"],["touren","Touren"]],jg=[["Angriffsfl\xE4che","Alle Systeme und Dienste einer Organisation, die von aussen erreichbar sind und damit angegriffen werden k\xF6nnen."],["CVE","\xD6ffentliches Verzeichnis bekannter Schwachstellen. Jede Schwachstelle erh\xE4lt eine eindeutige Kennung."],["CVSS","Bewertungssystem, das die Schwere einer Schwachstelle auf einer Skala von 0 bis 10 angibt."],["DMARC","Regelwerk, mit dem eine Domain festlegt, was mit E-Mails geschieht, die SPF und DKIM nicht bestehen."],["DNSSEC","Erweiterung des DNS, die Antworten signiert und so vor gef\xE4lschten Eintr\xE4gen sch\xFCtzt."],["HSTS","Anweisung an den Browser, eine Website nur noch verschl\xFCsselt aufzurufen."],["Lieferanten-Risiko","Das Risiko, das einer Organisation durch die Sicherheit ihrer Dienstleister und Zulieferer entsteht."],["Post-Quanten-Kryptografie","Verschl\xFCsselungsverfahren, die auch Angriffen mit Quantencomputern standhalten sollen."],["Schatten-IT","Systeme, die ohne Wissen der IT-Verantwortlichen betrieben werden."],["Schatten-KI","KI-Dienste, die Mitarbeitende ohne Freigabe f\xFCr die Arbeit nutzen."],["security.txt","Datei auf einer Website, die angibt, wohin Sicherheitsmeldungen geschickt werden sollen."],["SPF und DKIM","Zwei Verfahren, mit denen sich pr\xFCfen l\xE4sst, ob eine E-Mail wirklich von der angegebenen Domain stammt."],["TLS","Protokoll, das Verbindungen im Internet verschl\xFCsselt. \xC4ltere Versionen gelten als unsicher."],["Trust Center","\xD6ffentliche Seite, auf der ein Unternehmen seine Sicherheitsmassnahmen und Nachweise zeigt."]]});var Ze,Nr,Un,kr,zc,nr,Qg,Dw,e0,t0,n0=me(()=>{Ze=n=>`<path d="${n}"/>`,Nr=n=>`<path class="f" d="${n}"/>`,Un=(n,e,t)=>`<circle cx="${n}" cy="${e}" r="${t}"/>`,kr=(n,e,t=1.5)=>`<circle class="f" cx="${n}" cy="${e}" r="${t}"/>`,zc=(n,e,t)=>Nr(`M${n} ${e}h${t}v${t}h${-t}z`),nr=n=>+n.toFixed(2),Qg=(n,e,t,i,r=.34,s=0)=>Ze(Array.from({length:i},(a,o)=>{let c=s+(o+r/2)/i*2*Math.PI,l=s+(o+1-r/2)/i*2*Math.PI;return`M${nr(n+t*Math.cos(c))} ${nr(e+t*Math.sin(c))}A${t} ${t} 0 0 1 ${nr(n+t*Math.cos(l))} ${nr(e+t*Math.sin(l))}`}).join("")),Dw=(n,e,t,i,r,s=0)=>Ze(Array.from({length:r},(a,o)=>{let c=s+o/r*2*Math.PI,l=Math.cos(c),h=Math.sin(c);return`M${nr(n+t*l)} ${nr(e+t*h)}L${nr(n+i*l)} ${nr(e+i*h)}`}).join("")),e0={rating:Ze("M4 20v-4M8 20v-7M12 20v-10M16 20v-13M20 20V4M2.5 21.5h19"),surface:Ze("M3.5 8V3.5H8M16 3.5h4.5V8M20.5 16v4.5H16M8 20.5H3.5V16")+Un(12,12,3.6)+kr(12,12,1.2),vendor:Ze("M12 7.4v4.4M12 11.8l-5 4.6M12 11.8l5 4.6")+zc(9.8,3,4.4)+Un(5.6,18,2.3)+Un(18.4,18,2.3),monitor:Un(12,12,8.6)+Qg(12,12,4.8,4,.36,Math.PI/4)+Ze("M12 12l6.1-6.1")+kr(12,12,1.5),report:Ze("M5 3.5h10l4 4V20.5H5z")+Ze("M8.5 11.5h7M8.5 14.5h7M8.5 17.5h4")+Nr("M15 3.5l4 4h-4z"),shield:Ze("M3.5 3.5h17v17h-17z")+Ze("M12 6.8l5.2 5.2-5.2 5.2L6.8 12z")+kr(12,12,1.3),lock:Ze("M3.5 3.5h17v17h-17z")+Ze("M3.5 3.5l5.5 5.5M20.5 3.5L15 9M20.5 20.5L15 15M3.5 20.5L9 15")+zc(9,9,6),check:Un(12,12,8.6)+Ze("M7.8 12.3l2.9 2.9 5.6-6.2"),bell:Ze("M12 3.8l8.8 16H3.2z")+Ze("M12 9.8v4.6")+kr(12,17,.9),search:Un(12,12,5.6)+Ze("M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5"),layers:Nr("M12 3.6l8 4-8 4-8-4z")+Ze("M4 12l8 4 8-4M4 16.4l8 4 8-4"),mail:Ze("M3.5 5.5h17v13h-17z")+Ze("M3.5 5.5l8.5 7 8.5-7"),flag:Ze("M3.5 3.5h17v17h-17z")+Nr("M3.5 20.5v-17l17 17z"),users:Un(9,12,5.6)+Un(15,12,5.6)+kr(12,12,1.2),clock:Un(12,12,8.6)+Ze("M12 7V12h4")+Ze("M12 1.6v1.6M12 20.8v1.6M1.6 12h1.6M20.8 12h1.6"),globe:Un(12,12,8.6)+'<ellipse cx="12" cy="12" rx="3.7" ry="8.6"/>'+Ze("M3.4 12h17.2M5 7.6h14M5 16.4h14"),bank:Ze("M3.5 8.5L12 3.5l8.5 5z")+Ze("M6.5 11.5v6M10.2 11.5v6M13.8 11.5v6M17.5 11.5v6M3.5 20.5h17"),code:Ze("M5 5.5l6.5 6.5L5 18.5")+Nr("M12.5 5.5L19 12l-6.5 6.5z"),health:Qg(12,12,8.6,4,.22,Math.PI/4)+Ze("M12 7.6v8.8M7.6 12h8.8"),cap:Un(12,12,8.6)+Ze("M12 6.4l5.2 9H6.8z"),factory:Ze("M12 3.2l7.6 4.4v8.8L12 20.8l-7.6-4.4V7.6z")+Un(12,12,3)+Ze("M12 3.2V9M4.4 16.4l5-2.9M19.6 16.4l-5-2.9"),box:Ze("M3.5 3.5h17v17h-17z")+Ze("M8 8h8v8H8z")+Ze("M3.5 3.5L8 8M20.5 3.5L16 8M20.5 20.5L16 16M3.5 20.5L8 16"),book:Ze("M3.5 4.5h17v15h-17z")+Ze("M12 4.5v15M6.5 9h2.8M6.5 12h2.8")+Nr("M14.6 8.2h3.2v6.6h-3.2z"),news:Nr("M3.5 4.2h9v3.2h-9z")+Ze("M15.5 5.8h5M3.5 11h17M3.5 15h17M3.5 19h10"),flask:Dw(12,12,4.6,9.4,8)+Ze("M9.8 9.8h4.4v4.4H9.8z"),abc:Ze("M7.5 3.5h-4v17h4M16.5 3.5h4v17h-4")+zc(9.4,9.4,5.2),cal:[5,12,19].map(n=>[5,12,19].map(e=>e===12&&n===12?zc(9.4,9.4,5.2):kr(e,n,1.15)).join("")).join(""),eye:kr(12,12,1.7)+Ze("M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4")},t0=(n,e="ic")=>`<svg class="${e} gl" viewBox="0 0 24 24" aria-hidden="true">${e0[n]||e0.check}</svg>`});function i0(){let n="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",e=`
precision highp float;
uniform vec2 uRes;      // button size in device px
uniform float uT;       // time (s)
uniform vec2 uM;        // pointer in px (button space, y up), -1e4 when away
uniform float uHot;     // 0..1 pointer energy
uniform float uSeed;
uniform float uSpeed;
uniform float uLight;   // 0 dark metal, 1 light (blue silver)
uniform float uIri;     // iridescence amount
uniform vec2 uOff;      // viewport origin inside the shared canvas

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+17.1;a*=.5;}return v;}

// chrome ramp: soft bright bands on a mid-grey body, like polished steel
vec3 chrome(float x){
  float b=.5+.5*sin(x*6.2832);
  b=smoothstep(.15,.95,b);
  b=b*b*(3.-2.*b);
  float lo=mix(.40,.62,uLight), hi=mix(.98,1.,uLight);
  vec3 c=vec3(mix(lo,hi,b));
  return mix(c, c*vec3(.84,.89,1.04)+vec3(0.,.01,.05), uLight);
}

void main(){
  vec2 px=gl_FragCoord.xy-uOff;
  float s=min(uRes.x,uRes.y);
  vec2 p=px/s;                        // height-normalised
  float t=uT*uSpeed+uSeed*13.;
  // slow, broad flow stretched along a diagonal like poured metal
  vec2 q=vec2(p.x*.32+p.y*.22, p.y*.55-p.x*.08);
  vec2 w=vec2(n(q*1.3+vec2(t*.23,0.)), n(q*1.3+vec2(4.7,-t*.19)));
  float f=n(q*1.1+w*1.1+vec2(-t*.11,t*.07))*.7+n(q*2.3-w*.6+t*.05)*.3;
  float x=f*2.0+q.x*.3-t*.09;     // bands travel along the rim, not only shimmer in place
  // faint dispersion: oil-slick hint only where bands change fast
  float d=.01*uIri;
  vec3 col=vec3(chrome(x+d).r, chrome(x).g, chrome(x-d*1.6).b);
  col=mix(col,col*vec3(.93,.97,1.05),.6);   // cool steel, no warm cast
  // pointer highlight
  float r=length(px-uM)/s;
  col+=(exp(-r*r*5.)*.45+exp(-r*r*40.)*.5)*uHot*mix(vec3(.82,.9,1.),vec3(1.),uLight);
  // light from above: top edge brighter, bottom a touch darker
  float y=px.y/uRes.y;
  col*=mix(mix(.72,.88,uLight),1.12,smoothstep(.0,1.,y));
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`,t=".capture > .btn--p, .phero .acts > .btn--p:first-of-type, .hero .acts > .btn--p:first-of-type, .sc-foot > .btn--p, [data-metal]",i=matchMedia("(prefers-reduced-motion: reduce)"),r,s={},a,o=!1;try{if(a=document.createElement("canvas"),r=a.getContext("webgl",{premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"}),r){let v=(N,L)=>{let U=r.createShader(N);if(r.shaderSource(U,L),r.compileShader(U),!r.getShaderParameter(U,r.COMPILE_STATUS))throw new Error(r.getShaderInfoLog(U));return U},_=r.createProgram();r.attachShader(_,v(r.VERTEX_SHADER,n)),r.attachShader(_,v(r.FRAGMENT_SHADER,e)),r.linkProgram(_),r.useProgram(_),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW);let T=r.getAttribLocation(_,"p");r.enableVertexAttribArray(T),r.vertexAttribPointer(T,2,r.FLOAT,!1,0,0);for(let N of["uRes","uT","uM","uHot","uSeed","uSpeed","uLight","uIri","uOff"])s[N]=r.getUniformLocation(_,N);o=!0,a.addEventListener("webglcontextlost",N=>{N.preventDefault(),o=!1,h.forEach(L=>L.btn.classList.add("mb--static"))})}}catch{o=!1}function c(v){return v.hasAttribute("data-metal")||!v.parentElement.classList.contains("capture")||v.closest("#cta, .cta-band, .sc-unlock")?!0:[...(v.closest("[data-page]")||v.closest("main, body")).querySelectorAll(".capture")].find(N=>!N.closest("#cta, .cta-band, .sc-unlock"))===v.parentElement}function l(v){for(let _=v.parentElement;_;_=_.parentElement){let T=getComputedStyle(_).backgroundColor.match(/[\d.]+/g);if(T&&(T[3]===void 0||+T[3]>.5))return(.2126*T[0]+.7152*T[1]+.0722*T[2])/255<.45?"light":"dark"}return"dark"}let h=new Set,u=new Set,d=new IntersectionObserver(v=>{for(let _ of v){let T=_.target._mb;T&&(_.isIntersecting?u.add(T):u.delete(T))}A()},{rootMargin:"60px"});function f(v){if(v._mb||v._mbSkip)return;if(l(v)==="light"||getComputedStyle(v).backgroundColor.match(/\d+/g).slice(0,3).reduce((D,O)=>+D+ +O,0)>300){v._mbSkip=!0;return}v.classList.add("mb","mb--dark");let _=document.createElement("span");for(_.className="mb__label";v.firstChild;)_.appendChild(v.firstChild);let T=(D,O)=>{let K=document.createElement(D);return K.className=O,K.setAttribute("aria-hidden","true"),K},N=T("canvas","mb__rim");v.append(T("span","mb__halo"),N,T("span","mb__inner"),_);let L={btn:v,cv:N,ctx:N.getContext("2d"),seed:Math.random()*40,ph:Math.random()*60,rate:.9+Math.random()*.25,mx:-1e4,my:-1e4,hot:0,target:0};v._mb=L,h.add(L),o||v.classList.add("mb--static");let U=D=>{let O=v.getBoundingClientRect();L.mx=D.clientX-O.left,L.my=D.clientY-O.top,L.target=1,v.style.setProperty("--mb-lx",((L.mx-O.width/2)*.45).toFixed(1)+"px"),v.style.setProperty("--mb-ly",((L.my-O.height/2)*.45).toFixed(1)+"px"),A()};v.addEventListener("pointermove",U),v.addEventListener("pointerenter",U),v.addEventListener("pointerleave",()=>{L.target=0,v.style.removeProperty("--mb-lx"),v.style.removeProperty("--mb-ly"),A()}),v.addEventListener("focus",()=>{let D=v.getBoundingClientRect();L.mx=D.width*.3,L.my=0,L.target=.7,A()}),v.addEventListener("blur",()=>{L.target=0,A()}),d.observe(v)}function g(v,_){let T=Math.min(devicePixelRatio||1,2),N=v.btn.getBoundingClientRect(),L=Math.max(1,Math.round(N.width*T)),U=Math.max(1,Math.round(N.height*T));if(!N.width)return;(v.cv.width!==L||v.cv.height!==U)&&(v.cv.width=L,v.cv.height=U),(a.width<L||a.height<U)&&(a.width=Math.max(a.width,L),a.height=Math.max(a.height,U));let D=a.height;r.viewport(0,D-U,L,U),r.uniform2f(s.uOff,0,D-U),r.uniform2f(s.uRes,L,U),r.uniform1f(s.uT,_),r.uniform2f(s.uM,v.mx*T,U-v.my*T),r.uniform1f(s.uHot,v.hot),r.uniform1f(s.uSeed,v.seed),r.uniform1f(s.uSpeed,1),r.uniform1f(s.uLight,0),r.uniform1f(s.uIri,1),r.drawArrays(r.TRIANGLES,0,3),v.ctx.clearRect(0,0,L,U),v.ctx.drawImage(a,0,0,L,U,0,0,L,U)}let b=1.7,m=1.6,p=60,S=0,E=0,x=0;function M(v){if(S=0,document.hidden||!o){x=0;return}let _=!i.matches;if(_&&E&&v-E<1e3/p-2){S=requestAnimationFrame(M);return}let T=x?Math.min((v-x)/1e3,.1):0;x=v,E=v;let N=!1;for(let L of u){if(!L.btn.isConnected){u.delete(L),h.delete(L),d.unobserve(L.btn);continue}L.hot+=(L.target-L.hot)*Math.min(1,T*9||.14),Math.abs(L.target-L.hot)>.01&&(N=!0),_&&(L.ph+=T*L.rate*(b+m*L.hot)),g(L,_?L.ph:L.seed)}_&&u.size||N?S=requestAnimationFrame(M):x=0}function A(){o&&!S&&(S=requestAnimationFrame(M))}document.addEventListener("visibilitychange",A),i.addEventListener?.("change",A),addEventListener("resize",A);let C=()=>{for(let v of h)v.btn.isConnected||(h.delete(v),u.delete(v),d.unobserve(v.btn));document.querySelectorAll(t).forEach(v=>{c(v)&&f(v)}),A()},P=0;new MutationObserver(()=>{P||(P=requestAnimationFrame(()=>{P=0,C()}))}).observe(document.body,{childList:!0,subtree:!0}),C()}var r0=me(()=>{});function c0(n){try{if(!Lw.has(location.hostname)||Nw())return;let e=String(n||location.pathname+location.hash||"/").slice(0,200);if(e===a0)return;a0=e;let t=o0&&document.referrer||"";o0=!1;let i=JSON.stringify({path:e,ref:t,c:kw()}),r=new Blob([i],{type:"text/plain;charset=UTF-8"});if(navigator.sendBeacon&&navigator.sendBeacon(s0,r))return;fetch(s0,{method:"POST",body:i,keepalive:!0,mode:"cors",credentials:"omit",headers:{"Content-Type":"text/plain;charset=UTF-8"}}).catch(()=>{})}catch{}}var s0,Lw,a0,o0,l0,kw,Nw,h0=me(()=>{s0="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-track",Lw=new Set(["noxsecure.com","www.noxsecure.com"]),a0="",o0=!0,l0={"Europe/Zurich":"CH","Europe/Berlin":"DE","Europe/Busingen":"DE","Europe/Vienna":"AT","Europe/Vaduz":"LI","Europe/Paris":"FR","Europe/Rome":"IT","Europe/London":"GB","Europe/Amsterdam":"NL","Europe/Brussels":"BE","Europe/Luxembourg":"LU","Europe/Madrid":"ES","Europe/Lisbon":"PT","Europe/Warsaw":"PL","Europe/Prague":"CZ","Europe/Stockholm":"SE","Europe/Oslo":"NO","Europe/Copenhagen":"DK","Europe/Helsinki":"FI","Europe/Dublin":"IE","America/New_York":"US","America/Chicago":"US","America/Denver":"US","America/Los_Angeles":"US","America/Toronto":"CA","Asia/Tokyo":"JP","Asia/Singapore":"SG","Australia/Sydney":"AU"},kw=()=>{try{let n=Intl.DateTimeFormat().resolvedOptions().timeZone;if(l0[n])return l0[n];let e=(navigator.language||"").match(/-([A-Z]{2})$/i);return e?e[1].toUpperCase():""}catch{return""}},Nw=()=>{try{let n=navigator;return n.doNotTrack==="1"||window.doNotTrack==="1"||n.msDoNotTrack==="1"||n.globalPrivacyControl===!0}catch{return!0}}});function Pd(n){let{phero:e,sec:t,shead:i,photo:r,ar:s}=n,a=Jn.map((c,l)=>`<a class="cr-row reveal" style="--d:${l*.05}s" href="#karriere/${c.slug}" data-area="${c.area}">
      <span class="cr-row-t"><b>${c.title}</b><small>${c.sub}</small></span>
      <span class="cr-row-c">${c.area}</span>
      <span class="cr-row-c">Remote \xB7 DACH</span>
      <span class="cr-row-c">Projektbasiert</span>
      <span class="cr-row-go" aria-hidden="true">${s}</span></a>`).join(""),o=`<div class="cr-tabs" role="toolbar" aria-label="Nach Bereich filtern">${["Alle",...Ow].map((c,l)=>`<button type="button" class="cr-tab${l?"":" on"}" data-cr-filter="${l?c:""}" aria-pressed="${!l}">${c}<span>${l?Jn.filter(h=>h.area===c).length:Jn.length}</span></button>`).join("")}</div>`;return e({crumb:[["ueber-uns","Unternehmen"],"Karriere"],eyebrow:"Karriere",kicker:`${Jn.filter(c=>c.slug!=="initiativ").length} offene Stellen`,h1:"Mitbauen,",h1s:"von Anfang an.",desc:"Nox ist ein Projekt im Aufbau, noch ohne eingetragene Firma. Wer fr\xFCh mitbauen will, findet hier die offenen Rollen und bewirbt sich direkt.",acts:[],form:`<div class="acts"><button type="button" class="btn btn--p" data-cr-jump="cr-open">Offene Stellen ${s}</button><a class="btn btn--g" href="#karriere/initiativ">Initiativ bewerben</a></div>`,pic:r("desk","Arbeitsplatz mit Laptop")})+t(`<div id="cr-open" class="cr-head reveal"><div><div class="eyebrow">Offene Stellen</div><h2 class="h-m">Wo Sie gebraucht werden</h2></div>${o}</div>
      <div class="cr-table" role="list"><div class="cr-row cr-row--h" aria-hidden="true"><span>Stelle</span><span>Bereich</span><span>Ort</span><span>Umfang</span><span></span></div>${a}</div>
      <p class="cr-empty" hidden>In diesem Bereich ist gerade nichts offen.</p>`,"sec")+t(i("Das bieten wir","Ehrlich gesagt","Nox kann heute keine Anstellung mit Lohn bieten. Die Konditionen jeder Zusammenarbeit besprechen wir offen im ersten Gespr\xE4ch.")+`<div class="cr-offer reveal">${p0.map(([c,l],h)=>`<div><span>0${h+1}</span><h3>${c}</h3><p>${l}</p></div>`).join("")}</div>`,"sec rule")+t(i("Ablauf","So l\xE4uft eine Bewerbung")+`<ol class="cr-steps reveal">${[["Bewerben","Formular ausf\xFCllen, Lebenslauf oder Arbeitsproben anh\xE4ngen. F\xFCnf Minuten gen\xFCgen."],["Gespr\xE4ch","Passt es, melden wir uns pers\xF6nlich und vereinbaren ein kurzes Gespr\xE4ch."],["Erste Aufgabe","Wenn es passt, beginnt es mit einer klar umrissenen Aufgabe."]].map(([c,l])=>`<li><b>${c}</b><p>${l}</p></li>`).join("")}</ol>`,"sec rule")}function m0(n,e){let{phero:t,sec:i,esc:r,ar:s}=e,a=Bw[n];if(!a)return Pd(e);let o=Jn.filter(l=>l.slug!==a.slug),c=[["Bereich",a.area],["Ort","Remote, DACH-Raum"],["Umfang","Projektbasiert"],["Start","Nach Absprache"],["Konditionen","Im Gespr\xE4ch"]];return t({crumb:[["ueber-uns","Unternehmen"],["karriere","Karriere"],a.title],eyebrow:a.area,kicker:a.sub,h1:a.title,desc:a.short,acts:[],form:`${Vw(Uw)}<div class="acts"><button type="button" class="btn btn--p" data-cr-jump="cr-apply">Jetzt bewerben ${s}</button><a class="btn btn--g" href="#karriere">Alle Stellen</a></div>`})+i(`<div class="cr-job">
      <div class="cr-body">
        <section class="reveal"><h2>Ihre Aufgaben</h2>${u0(a.tasks)}</section>
        <section class="reveal"><h2>Was Sie mitbringen</h2>${u0(a.profile)}</section>
        <section class="reveal"><h2>Das bieten wir</h2><dl class="cr-dl">${p0.map(([l,h])=>`<div><dt>${l}</dt><dd>${h}</dd></div>`).join("")}</dl></section>
      </div>
      <aside class="cr-side"><div class="cr-card"><div class="eyebrow">Auf einen Blick</div><dl>${c.map(([l,h])=>`<div><dt>${l}</dt><dd>${h}</dd></div>`).join("")}</dl>
        <button type="button" class="btn btn--p" data-cr-jump="cr-apply">Jetzt bewerben</button><p>Jede Bewerbung wird pers\xF6nlich gelesen.</p></div></aside>
    </div>`,"sec cr-jobsec")+i(`<div id="cr-apply" class="cr-apply">
      <div class="cr-apply-t reveal"><div class="eyebrow">Bewerbung</div><h2 class="h-m">${r(a.title)}</h2><p>Ein paar Zeilen und, wenn vorhanden, Lebenslauf oder Arbeitsproben. Ein Anschreiben braucht es nicht.</p>
        <ul class="cr-ticks"><li>Nur Name, E-Mail und Nachricht n\xF6tig</li><li>Bis zu 3 Dateien, je h\xF6chstens 10 MB</li><li>Gelesen wird jede Bewerbung pers\xF6nlich</li></ul></div>
      ${Gw(a,r)}</div>`,"sec rule cr-applysec")+i(`<div class="cr-head reveal"><div><div class="eyebrow">Weitere Stellen</div><h2 class="h-m">Nicht ganz das Richtige?</h2></div></div>
      <div class="cr-table">${o.map(l=>`<a class="cr-row" href="#karriere/${l.slug}"><span class="cr-row-t"><b>${l.title}</b><small>${l.sub}</small></span><span class="cr-row-c">${l.area}</span><span class="cr-row-c">Remote \xB7 DACH</span><span class="cr-row-c">Projektbasiert</span><span class="cr-row-go" aria-hidden="true">${s}</span></a>`).join("")}</div>`,"sec rule")}function Bc(n,e,t){let i=n.querySelector(`.cr-err[data-for="${e}"]`);i&&(i.textContent=t||"");let r=n.querySelector(`[name="${e}"]`);r&&r.type!=="file"&&r.toggleAttribute("aria-invalid",!!t)}function Cd(n,e,t="bad"){let i=n.querySelector(".cr-msg");i.textContent=e,i.dataset.kind=t,i.hidden=!e}function v0(n){let e=n.querySelector(".cr-files"),t=Oc(n);e.innerHTML=t.map((i,r)=>`<li><span class="cr-fx">${Uc(g0(i.name).toUpperCase())}</span><span class="cr-fn">${Uc(i.name)}</span><span class="cr-fs">${Hw(i.size)}</span><button type="button" class="cr-rm" data-cr-rm="${r}" aria-label="${Uc(i.name)} entfernen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`).join(""),n.querySelector("[data-cr-drop]").classList.toggle("full",t.length>=3)}function d0(n,e){let t=Oc(n),i=[];for(let r of e){if(t.length>=3){i.push("H\xF6chstens 3 Dateien.");break}if(!zw.includes(g0(r.name))){i.push(`\xAB${r.name}\xBB: nur PDF, Word, PNG oder JPG.`);continue}if(r.size>10485760){i.push(`\xAB${r.name}\xBB ist gr\xF6sser als 10 MB.`);continue}t.some(s=>s.name===r.name&&s.size===r.size)||t.push(r)}Bc(n,"files",i.join(" ")),v0(n)}function $w(n){let e=r=>(n.elements[r]?.value||"").trim(),t=!0,i=(r,s)=>{Bc(n,r,s),s&&(t=!1)};return i("name",e("name").length<2?"Bitte Ihren Namen angeben.":""),i("email",Ww(e("email"))?"":"Bitte eine g\xFCltige E-Mail-Adresse angeben."),i("message",e("message").length<10?"Bitte ein paar Zeilen zu sich schreiben.":""),t}function qw(n){let e=n.querySelector('button[type="submit"]'),t=n.querySelector(".cr-prog"),i=t.querySelector("i"),r=t.querySelector("b"),s=new FormData;s.append("action","apply"),s.append("job",n.dataset.job);for(let l of["name","email","message","links","hp"])s.append(l,(n.elements[l]?.value||"").trim());Oc(n).forEach(l=>s.append("files",l,l.name));let a=new XMLHttpRequest;a.open("POST",n.dataset.api||Fw),a.responseType="json",a.timeout=12e4;let o=l=>{i.style.width=`${l}%`,r.textContent=`${l} %`};a.upload.onprogress=l=>{l.lengthComputable&&o(Math.min(97,Math.round(l.loaded/l.total*100)))};let c=l=>{n.classList.remove("busy"),e.disabled=!1,t.hidden=!0,Cd(n,Xw[l]||"Die Bewerbung konnte nicht gesendet werden. Bitte nochmals versuchen oder an timo@hinners.ch schreiben.")};a.onload=()=>{let l=a.response||{};a.status>=200&&a.status<300&&l.ok?(o(100),setTimeout(()=>Kw(n),250)):c(l.error)},a.onerror=()=>c(),a.ontimeout=()=>c(),n.classList.add("busy"),e.disabled=!0,Cd(n,""),t.hidden=!1,o(2),a.send(s)}function Kw(n){let e=(n.elements.name.value||"").trim().split(/\s+/)[0],t=document.createElement("div");t.className="cr-done",t.setAttribute("role","status"),t.tabIndex=-1,t.innerHTML=`<span class="cr-done-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><h3>Danke${e?`, ${Uc(e)}`:""}.</h3><p>Ihre Bewerbung ist eingegangen. Wir lesen sie pers\xF6nlich und melden uns per E-Mail.</p><a class="btn btn--g" href="#karriere">Zur\xFCck zu den Stellen</a>`,n.replaceWith(t),t.focus({preventScroll:!0}),t.scrollIntoView({behavior:"smooth",block:"center"})}function b0(n=document){if(!f0){f0=!0,n.addEventListener("click",e=>{let t=e.target.closest("[data-cr-jump]");if(t){let s=document.getElementById(t.dataset.crJump);if(s){s.scrollIntoView({behavior:"smooth",block:"start"});let a=s.querySelector("input:not([type=file]):not([name=hp])");a&&setTimeout(()=>a.focus({preventScroll:!0}),500)}return}let i=e.target.closest("[data-cr-filter]");if(i){let s=i.dataset.crFilter,a=i.closest(".sec");i.parentElement.querySelectorAll(".cr-tab").forEach(c=>{c.classList.toggle("on",c===i),c.setAttribute("aria-pressed",c===i)});let o=0;a.querySelectorAll(".cr-row[data-area]").forEach(c=>{let l=!s||c.dataset.area===s;c.hidden=!l,o+=l}),a.querySelector(".cr-empty").hidden=o>0;return}let r=e.target.closest("[data-cr-rm]");if(r){let s=r.closest("form");Oc(s).splice(+r.dataset.crRm,1),Bc(s,"files",""),v0(s)}}),n.addEventListener("change",e=>{if(!e.target.matches(".cr-file"))return;let t=e.target.closest("form");d0(t,[...e.target.files]),e.target.value=""});for(let e of["dragenter","dragover"])n.addEventListener(e,t=>{let i=t.target.closest?.("[data-cr-drop]");i&&(t.preventDefault(),i.classList.add("over"),t.dataTransfer&&(t.dataTransfer.dropEffect="copy"))});n.addEventListener("dragleave",e=>{let t=e.target.closest?.("[data-cr-drop]");t&&!t.contains(e.relatedTarget)&&t.classList.remove("over")}),n.addEventListener("drop",e=>{let t=e.target.closest?.("[data-cr-drop]");t&&(e.preventDefault(),t.classList.remove("over"),d0(t.closest("form"),[...e.dataTransfer?.files||[]]))}),n.addEventListener("input",e=>{let t=e.target.closest("form[data-cr-apply]");t&&e.target.name&&Bc(t,e.target.name,"")}),n.addEventListener("submit",e=>{let t=e.target.closest("form[data-cr-apply]");if(t&&(e.preventDefault(),e.stopImmediatePropagation(),!t.classList.contains("busy"))){if(!$w(t)){Cd(t,"Bitte die markierten Felder erg\xE4nzen."),t.querySelector("[aria-invalid]")?.focus();return}qw(t)}},!0)}}var Fw,zw,Uw,p0,Jn,Bw,Ow,Vw,u0,Hw,Gw,Rd,Oc,g0,Ww,Uc,Xw,f0,x0=me(()=>{Fw="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-forms",zw=["pdf","doc","docx","png","jpg","jpeg"],Uw=["Remote","Projektbasiert","DACH"],p0=[["Fr\xFCh mitpr\xE4gen","Sie gestalten Produkt, Methodik und Ton, solange noch alles offen ist."],["Direkter Draht","Keine Hierarchie und kein Bewerbungsportal dazwischen. Sie reden direkt mit dem Gr\xFCnder."],["Flexible Zeiten","Gearbeitet wird in klar umrissenen Aufgaben. Wann und von wo, bestimmen Sie."]],Jn=[{slug:"security-engineer",area:"Technik",title:"Security Engineer",sub:"Pr\xFCfregeln und Befunde",short:"Sie entwickeln die Pr\xFCfregeln weiter, mit denen Nox Domains von aussen bewertet, und pr\xFCfen Befunde gegen.",tasks:["Neue passive Pr\xFCfungen entwerfen: E-Mail-Schutz, TLS, DNS, Web-Header und offene Dienste","Befunde gegenpr\xFCfen und Fehlalarme sauber ausschliessen","Punkte und Gewichtung der Sicherheitsnote mit uns festlegen","Texte zu Ursache und Massnahme so schreiben, dass sie auch Nicht-Techniker verstehen"],profile:["Erfahrung in Websicherheit, Netzwerk oder Pentesting","Sicher im Umgang mit DNS, TLS und HTTP","Klare Haltung: erkennen und belegen, nie ausnutzen","Deutsch fliessend, schriftlich pr\xE4zise"]},{slug:"frontend",area:"Gestaltung",title:"Frontend-Entwickler/in",sub:"Website, Bericht und Dashboard",short:"Sie bauen die Oberfl\xE4chen, die Kundinnen und Kunden sehen: vom Schnell-Check \xFCber den PDF-Bericht bis zum Konto.",tasks:["Website und Schnell-Check weiterentwickeln, schnell und barrierearm","Den Sicherheitsbericht als sauberes PDF und als Webansicht pflegen","Das Kundenkonto mit Verlauf und \xDCberwachung aufbauen","Gestaltung und Code eng zusammenbringen, ohne Baukasten"],profile:["Gute Kenntnisse in HTML, CSS und modernem JavaScript","Gesp\xFCr f\xFCr ruhige, klare Gestaltung und Typografie","Erfahrung mit einem Backend wie Supabase ist ein Plus","Arbeiten Sie gern selbst\xE4ndig und gr\xFCndlich"]},{slug:"partner-vertrieb",area:"Wachstum",title:"Partner und Vertrieb",sub:"Agenturen und IT-Betreuer",short:"Sie bauen das Partnernetz auf: Agenturen und IT-Betreuer, die den Nox-Bericht ihren Kunden anbieten.",tasks:["Webagenturen und IT-Dienstleister im DACH-Raum ansprechen","Partner beim ersten Bericht f\xFCr ihre Kunden begleiten","R\xFCckmeldungen aus dem Markt ins Produkt tragen","Unterlagen und Konditionen f\xFCr Partner mitgestalten"],profile:["Netzwerk in der KMU-, Agentur- oder IT-Szene","Freude am Gespr\xE4ch, ohne aufdringlich zu sein","Technisches Grundverst\xE4ndnis, um Befunde einordnen zu k\xF6nnen","Selbst\xE4ndige, verl\xE4ssliche Arbeitsweise"]},{slug:"initiativ",area:"Offen",title:"Initiativbewerbung",sub:"Ihre Idee, Ihr Fachgebiet",short:"Keine passende Stelle dabei? Schreiben Sie, wo Sie anpacken m\xF6chten, etwa im Datenschutzrecht, in der Gestaltung oder im Betrieb.",tasks:["Sie sagen uns, in welchem Bereich Sie Nox weiterbringen k\xF6nnen","Wir kl\xE4ren gemeinsam eine erste, klar umrissene Aufgabe","Passt es, w\xE4chst die Zusammenarbeit Schritt f\xFCr Schritt"],profile:["Fachwissen, das Nox heute noch fehlt","Lust, in einem fr\xFChen Projekt Verantwortung zu \xFCbernehmen","Deutsch fliessend"]}],Bw=Object.fromEntries(Jn.map(n=>[n.slug,n])),Ow=[...new Set(Jn.map(n=>n.area))],Vw=n=>`<ul class="cr-chips">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,u0=n=>`<ul class="cr-list">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,Hw=n=>n<1024*1024?`${Math.max(1,Math.round(n/1024))} KB`:`${(n/1024/1024).toFixed(1).replace(".",",")} MB`;Gw=(n,e)=>`<form class="form cr-form reveal" novalidate data-cr-apply data-job="${n.slug}">
  <div class="cr-two">
    <label>Name<input type="text" name="name" autocomplete="name" required maxlength="120"><small class="cr-err" data-for="name"></small></label>
    <label>E-Mail<input type="email" name="email" autocomplete="email" placeholder="name@beispiel.ch" required maxlength="200"><small class="cr-err" data-for="email"></small></label>
  </div>
  <label>Nachricht<textarea name="message" required maxlength="4000" placeholder="Was k\xF6nnen Sie, und was reizt Sie an Nox?"></textarea><small class="cr-err" data-for="message"></small></label>
  <label><span class="cr-lbl">Links <span class="hint">optional</span></span><input type="text" name="links" maxlength="500" placeholder="LinkedIn, GitHub, Portfolio" autocapitalize="none" spellcheck="false"></label>
  <label class="cr-hp" aria-hidden="true">Bitte leer lassen<input type="text" name="hp" tabindex="-1" autocomplete="off"></label>
  <div class="cr-field"><span class="cr-lbl">Unterlagen <span class="hint">optional</span></span>
    <label class="cr-drop" data-cr-drop>
      <input type="file" name="files" multiple accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" class="cr-file">
      <span class="cr-drop-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 15v5h16v-5"/></svg></span>
      <span class="cr-drop-t"><b>Dateien hierher ziehen</b> oder <u>ausw\xE4hlen</u></span>
      <span class="cr-drop-s">PDF, Word, PNG oder JPG \xB7 bis 3 Dateien \xB7 je h\xF6chstens 10 MB</span>
    </label>
    <ul class="cr-files" aria-live="polite"></ul><small class="cr-err" data-for="files"></small>
  </div>
  <div class="cr-send">
    <button class="btn btn--p" type="submit"><span class="cr-btn-t">Bewerbung senden</span></button>
    <span class="hint">Ihre Angaben und Dateien werden nur f\xFCr diese Bewerbung verwendet. Mehr im <a class="ulink" href="#datenschutz">Datenschutz</a>.</span>
  </div>
  <div class="cr-prog" hidden><div class="cr-bar"><i></i></div><span>Wird gesendet \u2026 <b>0 %</b></span></div>
  <p class="cr-msg" role="alert" hidden></p>
</form>`,Rd=new WeakMap,Oc=n=>(Rd.has(n)||Rd.set(n,[]),Rd.get(n)),g0=n=>(n.split(".").pop()||"").toLowerCase(),Ww=n=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(n),Uc=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);Xw={rate:"Zu viele Versuche in kurzer Zeit. Bitte sp\xE4ter nochmals.",too_large:"Eine Datei ist zu gross (h\xF6chstens 10 MB).",type:"Ein Dateityp wird nicht angenommen. Erlaubt sind PDF, Word, PNG und JPG.",invalid:"Bitte die Angaben pr\xFCfen."};f0=!1});function Zw(n,e){let t=document.createElement("div");t.className="dp",t.style.cssText="position:absolute;left:-9999px;top:0;height:auto;visibility:hidden",t.innerHTML=`<div class="dp-secs" style="display:block">${n.map((c,l)=>T0(l+1,c)).join("")}</div>`,document.body.appendChild(t);let i=[...t.querySelectorAll("section")].map(c=>c.offsetHeight);t.remove();let r=870,s=r-150,a=[[]],o=0;return i.forEach((c,l)=>{let h=a[a.length-1];h.length&&(h.length>=4||o+c>r)?(a.push([l]),o=c):(h.push(l),o+=c)}),e&&o>s&&a[a.length-1].length>1&&a.push([a[a.length-1].pop()]),a}function kd(n){if(n.build)return n.build();let e=n.sections||[],t=e.length?Zw(e,!!n.signers):[],i=1+t.length,r=n.rows?`<div class="dp-rows">${n.rows.map(([a,o])=>`<div>${a}</div><div>${Ld(o)}</div>`).join("")}</div><div class="dp-rule"></div>`:"",s=[`<div class="dp dp-cover"><div class="dp-head">${Za}${Ya(n.meta)}</div><h1>${n.word}</h1><div class="dp-rule"></div>${r}${n.body||""}${t.length?"":y0(n.signers)}${_0(1,i)}</div>`];return t.forEach((a,o)=>s.push(`<div class="dp"><div class="dp-head">${Za}${Ya([[["Dokument","F\xFCr","Seite"],[n.name,n.fuer,`${o+2} von ${i}`]]])}</div><div class="dp-secs">${a.map(c=>T0(c+1,e[c])).join("")}</div>${o===t.length-1?y0(n.signers):""}${_0(o+2,i)}</div>`)),s}function P0(n,e){let t=n.haltung||"ausgewogen",i=n.daten||[],r=n.nutzung||[],s=n.region!=="ch",a=e?ht(e):"[Ihre Organisation]",o=n.groesse==="s"?"die Gesch\xE4ftsleitung":n.groesse==="m"?"die IT-Verantwortlichen":"die IT-Sicherheit",c={kunden:"Personendaten von Kunden",personal:"Personal- und Lohndaten",finanzen:"Konto- und Zahlungsdaten",gesundheit:"Gesundheitsdaten",recht:"Rechtsdokumente",ip:"Gesch\xE4ftsgeheimnisse und Quellcode",behoerde:"klassifizierte Informationen"},l={texte:["Texte.","Entw\xFCrfe sind erlaubt. Wer verschickt, hat gelesen und verantwortet den Inhalt."],hr:["Personal.","KI darf ordnen und zusammenfassen. \xDCber Personen entscheidet ein Mensch."],code:["Programmierung.","Vorschl\xE4ge werden wie fremder Code gepr\xFCft."],kundendienst:["Kundenkontakt.","Antworten werden vor dem Versand gepr\xFCft."],analyse:["Auswertungen.","Zahlen aus KI-Auswertungen werden gegengerechnet."],rechtpruef:["Rechtsdokumente.","KI hilft beim Durchsehen. Die Beurteilung bleibt bei der Fachperson."],finanzmodell:["Finanzmodelle.","Formeln und Annahmen werden nachvollzogen."]},h={offen:[["Empfehlungsliste.","Die Liste der IT ist eine Empfehlung."],["Andere Werkzeuge.","Erlaubt, wenn sie innert f\xFCnf Arbeitstagen gemeldet werden."]],ausgewogen:[["Freigabeliste.","Erlaubt sind die Werkzeuge auf der Liste."],["Neue Werkzeuge.","Sie werden innert drei Arbeitstagen gepr\xFCft."]],streng:[["Freigabeliste.","Erlaubt sind ausschliesslich die Werkzeuge auf der Liste."],["Neue Werkzeuge.","Bis zum Abschluss der Pr\xFCfung nicht gestattet."]]}[t],u={offen:[["Im Vordergrund.","Aufkl\xE4rung statt Kontrolle."],["Meldung.","Fehler k\xF6nnen ohne Nachteil gemeldet werden."]],ausgewogen:[["Auff\xE4lligkeiten.","Sie werden gepr\xFCft. Einzelne Personen werden nicht \xFCberwacht."],["Verst\xF6sse.","Zuerst im Gespr\xE4ch kl\xE4ren, wiederholte haben Folgen."],["Meldung.","Fehler k\xF6nnen ohne Nachteil gemeldet werden."]],streng:[["Protokoll.","Die Nutzung wird im Rahmen des Rechts protokolliert, nach vorg\xE4ngiger Information."],["Verst\xF6sse.","Sie k\xF6nnen arbeitsrechtliche Folgen haben."]]}[t],d=i.filter(b=>c[b]).map(b=>c[b]).concat(["Passw\xF6rter und Schl\xFCssel"]).join(", "),f=["informell","gemischt"].includes(n.stand),g=n.region==="de"||n.region==="at"?[["Grundlage.","Datenschutz-Grundverordnung (DSGVO)."],["KI-Verordnung.","Die EU verlangt, dass Mitarbeitende im Umgang mit KI geschult sind."]]:[["Schweiz.","Datenschutzgesetz (revDSG)."],...s?[["EU.","Datenschutz-Grundverordnung und KI-Verordnung, soweit anwendbar."]]:[]];return{title:"KI-Richtlinie",file:"KI-Richtlinie"+(e?"-"+e.replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,""):""),word:"Richtlinie",name:"KI-Richtlinie 1.0",fuer:a,meta:[["Organisation",[a]],["Gilt f\xFCr",["Alle Mitarbeitenden","und Beauftragten"]],[["Version","Stand"],["1.0",new Date().toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"})]]],rows:[["Zweck","Klare Regeln f\xFCr KI im Arbeitsalltag"],["Haltung",C0(Yw[t])],["Verantwortlich","[Name], [Funktion]"],["Freigabe",`Durch ${o}`],["\xDCberpr\xFCfung","J\xE4hrlich"]],sections:[["Zweck und Geltung",[`Diese Richtlinie regelt den Einsatz von KI-Werkzeugen bei ${a}.`,["Gilt f\xFCr","alle Mitarbeitenden, Lernenden und externen Personen im Auftrag."],...n.stand==="update"?[["Ersetzt","die bisherige KI-Richtlinie."]]:[]]],["Grunds\xE4tze",[["Verantwortung.","Ein Mensch entscheidet und verantwortet das Ergebnis, nie das Werkzeug."],["Pr\xFCfung.","Ergebnisse werden gepr\xFCft, bevor sie verwendet werden."],["Daten.","Heikle Daten geh\xF6ren nur in freigegebene Werkzeuge."],["Im Zweifel.","Zuerst fragen, dann nutzen."]]],["Werkzeuge",[...h,["Freigabe.",`\xDCber neue Werkzeuge entscheidet ${o}.`],["Gepr\xFCft wird.","Anbieter, Speicherort der Daten und Nutzung der Eingaben zum Training."]]],["Daten",[["Nie eingeben.",d+"."],["Erlaubt.","\xD6ffentliche Informationen und eigene Entw\xFCrfe ohne Personenbezug."],["Unsicher.","Daten zuerst anonymisieren oder nachfragen."]]],["Anwendungen",r.length?r.map(b=>l[b]):[["Neue Anwendung.","Zuerst kl\xE4ren, welche Daten betroffen sind, dann das passende Werkzeug w\xE4hlen."]]],["Kennzeichnung",[["Kunden.","Sie erfahren, wenn sie mit einem KI-System sprechen."],["Entscheide.","\xDCber Personen entscheidet immer ein Mensch."],...t!=="offen"?[["Tragweite.","Wichtige Ergebnisse pr\xFCft eine zweite Person."]]:[],...t==="streng"?[["Kundeninhalte.","Sie brauchen eine Freigabe."]]:[]]],["Recht",[...g,...n.region==="intl"?[["Weitere L\xE4nder.","Lokale Regeln pr\xFCfen."]]:[],["Hinweis.","Vorlage, keine Rechtsberatung. Vor der Einf\xFChrung fachlich pr\xFCfen lassen."]]],["Aufsicht",u],...f?[["\xDCbergang",[["Frist.","Bereits genutzte Werkzeuge werden innert 30 Tagen gemeldet und gepr\xFCft."],["Danach.","Es gelten die Regeln zu den Werkzeugen ohne Ausnahme."]]]]:[],["Leitfaden",[["Erlaubt.","Freigegebene Werkzeuge f\xFCr Entw\xFCrfe, Zusammenfassungen und Ideen."],["Vorher fragen.","Neues Werkzeug, interne Unterlagen hochladen, Inhalte f\xFCr Kunden."],["Nicht erlaubt.","Heikle Daten in nicht freigegebenen Werkzeugen, ungepr\xFCfte Ergebnisse weitergeben."]]],["Einf\xFChrung",[["Vorher.","Richtlinie freigeben, Werkzeugliste erstellen, Ansprechperson benennen."],["Start.",`An alle verteilen, kurz schulen${s?" (in der EU verlangt)":""}, Kenntnisnahme festhalten.`],["Danach.","Nach drei Monaten Nutzung erheben, j\xE4hrlich \xFCberpr\xFCfen."]]]],signers:["Gesch\xE4ftsleitung","IT-Verantwortliche"]}}async function I0(n){await(M0||(M0=jw("vendor/jspdf.umd.min.js"))),await document.fonts.ready;let e=await Promise.all([400,500,600].map(s=>Id[s]||(Id[s]=fetch(`fonts/inter-${s}.ttf`).then(a=>{if(!a.ok)throw new Error("font");return a.arrayBuffer()}).then(Jw)))),t=new window.jspdf.jsPDF({unit:"pt",format:"a4",compress:!0}),i=.75;[400,500,600].forEach((s,a)=>{t.addFileToVFS(`inter${s}.ttf`,e[a]),t.addFont(`inter${s}.ttf`,"Inter"+s,"normal")});let r=document.createElement("div");r.style.cssText="position:fixed;left:-10000px;top:0;width:794px",r.innerHTML=n.join("")+'<span class="dp" style="display:inline;padding:0;font-size:100px;line-height:1">x<i style="display:inline-block;width:0;height:0"></i></span>',document.body.appendChild(r);try{let s=document.createRange(),a=r.lastElementChild;s.selectNodeContents(a.firstChild);let o=(a.lastElementChild.getBoundingClientRect().bottom-s.getBoundingClientRect().top)/100;return a.remove(),[...r.children].forEach((c,l)=>{l&&t.addPage();let h=c.getBoundingClientRect(),u=b=>(b-h.left)*i,d=b=>(b-h.top)*i;c.querySelectorAll("*").forEach(b=>{let m=getComputedStyle(b),p=b.getBoundingClientRect();if(!p.width||!p.height||m.visibility==="hidden")return;let S=Math.min(parseFloat(m.borderTopLeftRadius)||0,p.width/2,p.height/2),E=Dd(m.backgroundColor);E&&b!==c&&(t.setFillColor(...E),S>.5?t.roundedRect(u(p.left),d(p.top),p.width*i,p.height*i,S*i,S*i,"F"):t.rect(u(p.left),d(p.top),p.width*i,p.height*i,"F"));let x=["Top","Right","Bottom","Left"].map(M=>m[`border${M}Style`]!=="none"&&parseFloat(m[`border${M}Width`])||0);if(S>.5&&x.every(M=>M>0&&M===x[0])){let M=x[0],A=Dd(m.borderTopColor);if(!A)return;t.setDrawColor(...A),t.setLineWidth(M*i),t.roundedRect(u(p.left+M/2),d(p.top+M/2),(p.width-M)*i,(p.height-M)*i,Math.max(0,S-M/2)*i,Math.max(0,S-M/2)*i,"S");return}[["Top",p.left,p.top,p.width,x[0]],["Bottom",p.left,p.bottom-x[2],p.width,x[2]],["Left",p.left,p.top,x[3],p.height],["Right",p.right-x[1],p.top,x[1],p.height]].forEach(([M,A,C,P,v],_)=>{let T=[x[0],x[2],x[3],x[1]][_];if(!(T>0))return;let N=Dd(m[`border${M}Color`]);N&&(t.setFillColor(...N),t.rect(u(A),d(C),(_<2?P:T)*i,(_<2?T:v)*i,"F"))})});let f=c.querySelector(".dp-name svg");if(f){let b=f.getBoundingClientRect(),m=Math.min(b.width/97.7,b.height/100),p=b.left+(b.width-97.7*m)/2,S=b.top+(b.height-100*m)/2;t.setFillColor(...w0(getComputedStyle(f).color));for(let E of E0.matchAll(/([MLZ])([\d.]+)?\s?([\d.]+)?/g))E[1]==="Z"?t.close():t[E[1]==="M"?"moveTo":"lineTo"](u(p+E[2]*m),d(S+E[3]*m));t.fillEvenOdd()}let g=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);for(let b;b=g.nextNode();){let m=b.nodeValue;if(!m.trim())continue;let p=getComputedStyle(b.parentElement),S=parseFloat(p.fontSize),E=+p.fontWeight>=600?600:+p.fontWeight>=500?500:400,x=parseFloat(p.letterSpacing)||0;t.setFont("Inter"+E,"normal"),t.setFontSize(S*i),t.setTextColor(...w0(p.color));let M=(A,C)=>{s.setStart(b,A),s.setEnd(b,C);let P=s.getClientRects(),v=m.slice(A,C);if(C-A>1&&P.length!==1){for(let U=A;U<C;U++)M(U,U+1);return}if(!P[0])return;let _=v.length,T=t.getTextWidth(v),N=P[0].width*i,L=_>1&&Math.abs(N-T)<N*.25?(N-T)/_:x*i;t.text(v,u(P[0].left),d(P[0].top+o*S),{charSpace:L})};for(let A of m.matchAll(/\S+/g))M(A.index,A.index+A[0].length)}}),t.output("blob")}finally{r.remove()}}async function D0(n,e){if(window.claude&&typeof window.claude.use=="function"){let r=await Promise.race([window.claude.use("downloads"),new Promise(s=>setTimeout(()=>s(null),5e3))]);if(!r)throw Object.assign(new Error("unavailable"),{code:"unavailable"});await r.save({filename:n,data:e});return}let t=document.createElement("a"),i=URL.createObjectURL(e);t.href=i,t.download=n,document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(i),4e3)}var E0,ht,A0,Ld,Za,Ya,_0,y0,T0,S0,Nd,R0,Fs,C0,ja,Yw,M0,Id,jw,Jw,w0,Dd,Vc=me(()=>{Fd();E0="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z",ht=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),A0=`
.dp{width:794px;height:1123px;box-sizing:border-box;padding:56px;display:flex;flex-direction:column;background:#fff;color:#0b0d0e;font:400 12px/1.5 Inter,system-ui,sans-serif;font-feature-settings:"tnum" 1;text-align:left;letter-spacing:0;overflow:hidden}
.dp *{box-sizing:border-box;margin:0;padding:0}
.dp-head{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:16px;align-content:start;flex:none}
.dp-cover .dp-head{height:330px}
.dp-brand{grid-column:span 6;display:flex;flex-direction:column;gap:4px}
.dp-name{display:flex;align-items:center;gap:8px;font-size:19px;line-height:1.5;font-weight:600;letter-spacing:-.04em}.dp-name svg{width:18px;height:18px;flex:none}
.dp-slogan{font-size:13.6px;color:#666c73}
.dp-meta{grid-column:span 6;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));column-gap:16px;row-gap:22px;align-content:start}
.dp-meta>.l{grid-column:span 2;color:#666c73}.dp-meta>:not(.l){grid-column:span 4;overflow-wrap:anywhere}
.dp h1{margin:0 0 22px;font-size:104px;line-height:1;font-weight:500;letter-spacing:-.045em;text-align:right;text-wrap:nowrap;flex:none}
.dp-rule{height:1px;background:#d9dadb;flex:none}
.dp-rows{margin:28px 0;display:grid;grid-template-columns:1fr 1fr;column-gap:16px;row-gap:16px;flex:none}.dp-rows>:nth-child(odd){font-weight:500}
.dp i{display:inline-block;width:28px;color:#666c73;font-weight:400;font-style:normal}
.dp-big{font-size:15px;font-weight:500}.dp-g{color:#666c73}
.dp-secs{margin-top:28px;border-top:1px solid #d9dadb;flex:1;display:flex;flex-direction:column;min-height:0}
.dp section{flex:1 1 0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:16px;align-content:start;padding:26px 0;border-bottom:1px solid #d9dadb}
.dp h2{grid-column:span 4;font-size:16px;line-height:1.4;font-weight:500;letter-spacing:0;text-wrap:wrap}
.dp section>div{grid-column:span 8;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.6}
.dp b{font-weight:500}
.dp-sign{margin-top:44px;display:grid;grid-template-columns:1fr 1fr;column-gap:16px;flex:none}.dp-sign b{display:block;margin-bottom:56px}.dp-sign u{display:block;height:1px;background:#0b0d0e;max-width:260px}.dp-sign small{display:block;margin-top:6px;color:#666c73;font-size:12px}
.dp-foot{margin-top:28px;display:flex;justify-content:space-between;gap:16px;color:#666c73;flex:none}
.dp-cover .dp-foot,.dp-cover .dp-sign{margin-top:auto}.dp-cover .dp-sign+.dp-foot{margin-top:28px}
.dp table{width:100%;border-collapse:collapse;font-size:12px;line-height:1.5}.dp th{text-align:left;font-weight:600}.dp th,.dp td{padding:5px 0;vertical-align:top}.dp th:last-child,.dp td:last-child{text-align:right}
.dp-pairs{display:grid;grid-template-columns:120px 48px 120px 1fr;column-gap:16px;row-gap:2px}
.sheet{position:relative;width:100%;aspect-ratio:794/1123;overflow:hidden;background:#fff;border:1px solid var(--line);border-radius:4px;box-shadow:0 24px 60px -36px rgba(11,13,14,.4)}
.sheet>.dp{position:absolute;left:0;top:0;transform-origin:0 0;transform:scale(var(--s,.4))}
`,Ld=n=>(Array.isArray(n)?n:[n]).map(e=>`<div>${e}</div>`).join(""),Za=`<div class="dp-brand"><div class="dp-name"><svg aria-hidden="true" viewBox="0 0 97.7 100"><path fill="currentColor" fill-rule="evenodd" d="${E0}"/></svg><span>Nox Security</span></div><div class="dp-slogan">Der Blick von aussen</div></div>`,Ya=n=>`<div class="dp-meta">${n.map(([e,t])=>`<div class="l">${Ld(e)}</div><div>${Ld(t)}</div>`).join("")}</div>`,_0=(n,e)=>`<div class="dp-foot"><span>Nox Security \xB7 noxsecure.com</span><span>Seite ${n} von ${e}</span></div>`,y0=n=>n?`<div class="dp-sign">${n.map(e=>`<div><b>${e}</b><u></u><small>Ort, Datum, Unterschrift</small></div>`).join("")}</div>`:"",T0=(n,[e,t])=>`<section><h2><i>${n}</i>${e}</h2><div>${t.map(i=>Array.isArray(i)?`<div><b>${i[0]}</b> ${i[1]}</div>`:`<div>${i}</div>`).join("")}</div></section>`;S0=typeof ResizeObserver=="function"?new ResizeObserver(n=>n.forEach(e=>e.target.style.setProperty("--s",e.contentRect.width/794))):null,Nd=(n,e="")=>`<div class="sheet ${e}">${n}</div>`,R0=n=>n.querySelectorAll(".sheet").forEach(e=>{e.style.setProperty("--s",e.clientWidth/794||.4),S0&&S0.observe(e)}),Fs=(n,e)=>`<i>${n}</i>${e}`,C0=(n,e="")=>`<span class="dp-big">${n}</span>${e?` <span class="dp-g">${e}</span>`:""}`,ja={nda:{title:"Vertraulichkeitsvereinbarung (NDA)",file:"Nox-Vorlage-NDA",teaser:"Eine Seite, sechs Punkte, zwei Unterschriften.",word:"NDA",meta:[["Partei A",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],["Partei B",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],[["Art","Datum"],["Vertraulichkeit","[Datum]"]]],rows:[[Fs(1,"Zweck"),"[Zweck der Zusammenarbeit]"],[Fs(2,"Vertraulich"),"Unterlagen, Befunde, Preise"],[Fs(3,"Dauer"),"[Dauer] ab Unterzeichnung"],[Fs(4,"Ausnahmen"),"\xD6ffentlich bekannte Informationen"],[Fs(5,"R\xFCckgabe"),"Auf Verlangen innert 30 Tagen"],[Fs(6,"Recht"),"Schweizer Recht, Gerichtsstand [Ort]"]],signers:["Partei A","Partei B"]},fragebogen:{title:"Lieferanten-Fragebogen, Kurzfassung",file:"Nox-Vorlage-Lieferanten-Fragebogen",teaser:"18 Fragen in sechs Bereichen, in rund 20 Minuten beantwortet.",word:"Fragebogen",name:"Lieferanten-Fragebogen",fuer:"[Lieferant]",meta:[["Auftraggeber",["[Ihre Firma]","[Ansprechperson]"]],["Lieferant",["[Firma]","[Ansprechperson]"]],[["Version","Datum"],["Kurzfassung","[Datum]"]]],rows:[["Zweck","Sicherheit eines Lieferanten einsch\xE4tzen"],["Umfang","18 Fragen in sechs Bereichen"],["Antworten","Ja, Nein oder Teilweise, mit Nachweis"],["Dauer","Rund 20 Minuten"]],sections:[["Organisation",[["1.1","Gibt es eine verantwortliche Person f\xFCr Informationssicherheit?"],["1.2","Werden Mitarbeitende regelm\xE4ssig geschult?"],["1.3","Gibt es eine schriftliche Sicherheitsrichtlinie?"]]],["Zugriff",[["2.1","Ist die Anmeldung mit zweitem Faktor f\xFCr alle Konten Pflicht?"],["2.2","Werden Zugriffe beim Austritt sofort entzogen?"],["2.3","Werden Administratorrechte getrennt vergeben?"]]],["Daten",[["3.1","Wo werden unsere Daten gespeichert?"],["3.2","Sind die Daten bei \xDCbertragung und Speicherung verschl\xFCsselt?"],["3.3","Werden Unterauftragnehmer eingesetzt?"]]],["Betrieb",[["4.1","Werden Sicherheitsupdates innert 30 Tagen eingespielt?"],["4.2","Gibt es getestete Datensicherungen?"],["4.3","Werden die Systeme auf Schwachstellen gepr\xFCft?"]]],["Vorf\xE4lle",[["5.1","Gibt es einen Ablauf f\xFCr Sicherheitsvorf\xE4lle?"],["5.2","Innert welcher Frist werden Kunden informiert?"],["5.3","Gab es in den letzten 24 Monaten einen Vorfall?"]]],["Nachweise",[["6.1","Liegt eine Zertifizierung vor, etwa ISO 27001?"],["6.2","Wann war die letzte externe Pr\xFCfung?"],["6.3","D\xFCrfen wir Nachweise einsehen?"]]]],signers:["Lieferant","Auftraggeber"]},meldeplan:{title:"Meldeplan f\xFCr Sicherheitsvorf\xE4lle",file:"Nox-Vorlage-Meldeplan",teaser:"Wer im Ernstfall was tut, auf zwei Seiten.",word:"Meldeplan",name:"Meldeplan",fuer:"[Organisation]",meta:[["Organisation",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],["Gilt f\xFCr",["Alle Mitarbeitenden","und Beauftragten"]],[["Version","Stand"],["1.0","[Datum]"]]],rows:[["Zweck","Im Ernstfall wissen, wer was tut"],["Meldestelle","[Name], [Telefon]"],["Erreichbar","[Zeiten]"],["Frist",C0("Innert einer Stunde melden")]],sections:[["Erkennen",[["Anzeichen.","Unbekannte Anmeldungen, verschl\xFCsselte Dateien, verd\xE4chtige E-Mails, verlorene Ger\xE4te."],["Im Zweifel.","Lieber einmal zu viel melden."]]],["Melden",[["An wen.","An die Meldestelle, per Telefon."],["Was.","Was ist passiert, wann, auf welchem Ger\xE4t, wer ist betroffen."],["Nicht.","Nichts l\xF6schen und nichts selbst reparieren."]]],["Eind\xE4mmen",[["Ger\xE4t.","Vom Netz trennen, aber nicht ausschalten."],["Zug\xE4nge.","Betroffene Konten sperren und Passw\xF6rter \xE4ndern."],["Spuren.","Bildschirmfotos und Zeitpunkte festhalten."]]],["Informieren",[["Intern.","Die Gesch\xE4ftsleitung entscheidet \xFCber die n\xE4chsten Schritte."],["Kunden.","Betroffene werden offen und rasch informiert."],["Beh\xF6rden.","Meldepflichten mit einer Fachperson pr\xFCfen."]]],["Wiederherstellen",[["Systeme.","Aus gepr\xFCften Sicherungen wiederherstellen."],["Freigabe.","Erst nach Kontrolle wieder in Betrieb nehmen."]]],["Nachbereiten",[["Auswertung.","Was ist passiert, was hat geholfen, was fehlt."],["Massnahmen.","Mit Termin und verantwortlicher Person festhalten."]]]]},bericht:{title:"Sicherheitsbericht",file:"Nox-Bericht-Arvenwerk",teaser:"So sieht ein Nox-Bericht aus.",word:"Bericht",name:"Sicherheitsbericht",fuer:"Arvenwerk AG",build:()=>L0(k0(),{org:"Arvenwerk AG",note:"Arvenwerk AG ist eine Demo-Firma. Der Bericht zeigt Aufbau und Umfang eines Nox-Berichts."})}},Yw={offen:"Offen",ausgewogen:"Ausgewogen",streng:"Streng"};Id={},jw=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=()=>t(new Error("load")),document.head.appendChild(i)}),Jw=n=>{let e=new Uint8Array(n),t="";for(let i=0;i<e.length;i+=32768)t+=String.fromCharCode.apply(null,e.subarray(i,i+32768));return btoa(t)},w0=n=>(n.match(/[\d.]+/g)||[0,0,0]).slice(0,3).map(Number),Dd=n=>{let e=(n.match(/[\d.]+/g)||[]).map(Number);if(e.length<3)return null;let t=e.length>3?e[3]:1;return t<=.02?null:e.slice(0,3).map(i=>Math.round(i*t+255*(1-t)))}});var N0,Ja,F0,Qw,zs,z0,U0,B0=me(()=>{N0={A:"#1d8a4e",B:"#4f8a1c",C:"#a87700",D:"#cc6116",E:"#c4461b",F:"#b8261b"},Ja={fail:{label:"Handeln",c:"#c4291c"},warn:{label:"Verbessern",c:"#a86400"},info:{label:"Hinweis",c:"#3a6db3"},ok:{label:"In Ordnung",c:"#1d8a4e"}},F0=(n,e=.1)=>{let t=parseInt(n.slice(1),16);return`rgb(${[t>>16,t>>8&255,t&255].map(i=>Math.round(i*e+255*(1-e))).join(",")})`},Qw=n=>n>=900?"Sehr gut gesch\xFCtzt":n>=800?"Gut gesch\xFCtzt, mit einzelnen L\xFCcken":n>=700?"Solide Basis, klarer Handlungsbedarf":n>=600?"Deutlicher Handlungsbedarf":"Dringender Handlungsbedarf",zs=n=>`<span class="nx-chip" style="background:${F0(Ja[n].c,.12)};color:${Ja[n].c}">${Ja[n].label}</span>`,z0=(n,e)=>{let t=N0[n.letter]||N0.F;return`<div class="nx-rate">
    <div class="nx-box" style="background:${F0(t,.09)}">
      <div class="nx-lbl" style="color:${t}">Sicherheitsnote</div>
      <div class="nx-grade"><span class="nx-ring" style="border-color:${t};color:${t}">${n.letter}</span><span class="nx-num" style="color:${t}">${n.score}</span><span class="nx-of">/ 1000</span></div>
    </div>
    <div class="nx-side">
      <div class="nx-verdict">${Qw(n.score)}</div>
      <p>Die Note reicht von 0 bis 1000 Punkten. Je h\xF6her sie ist, desto besser ist die Domain von aussen gesch\xFCtzt.</p>
      <p class="g">Stand ${e}. Gepr\xFCft wurde nur, was \xF6ffentlich sichtbar ist.</p>
    </div>
  </div><div class="dp-rule"></div>`},U0=`
.dp .nx-chip{display:inline-block;padding:1px 7px;border-radius:4px;font-size:12px;font-weight:600;line-height:1.5;white-space:nowrap}
.dp .nx-rate{margin:28px 0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:16px;align-items:center;flex:none}
.dp .nx-box{grid-column:span 7;border-radius:12px;padding:22px 26px 28px}
.dp .nx-lbl{font-size:13.6px;font-weight:500}
.dp .nx-grade{display:flex;align-items:center;gap:18px;margin-top:20px}
.dp .nx-ring{width:76px;height:76px;border:2px solid;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:500;line-height:1;flex:none}
.dp .nx-num{font-size:80px;font-weight:500;letter-spacing:-.045em;line-height:1}
.dp .nx-of{font-size:15px;color:#666c73;align-self:flex-end;padding-bottom:8px}
.dp .nx-side{grid-column:span 5;display:flex;flex-direction:column;gap:8px}
.dp .nx-verdict{font-size:15px;font-weight:500}
.dp .nx-side .g{color:#666c73}
`});function i1(n,e){let t=document.createElement("div");t.style.cssText="position:absolute;left:-10000px;top:0;visibility:hidden",document.body.appendChild(t);let i=[],r,s,a=null,o=null,c=()=>{t.innerHTML=`<div class="dp">${e}<div class="dp-secs v1-secs"></div>${Bd(1,1)}</div>`,s=t.querySelector(".dp-secs"),r=[],i.push(r)},l=()=>s.scrollHeight<=s.clientHeight+1,h=(u,d)=>{a={si:u,items:[],cont:d},s.insertAdjacentHTML("beforeend",W0(u+1,n[u].title+(d?" (Fortsetzung)":""),d?"":n[u].sub,[])),o=s.lastElementChild.querySelector(".v1-list")};return c(),n.forEach((u,d)=>{let f=!1;h(d,!1),u.items.forEach(g=>{o.insertAdjacentHTML("beforeend",g),a.items.push(g),!l()&&(a.items.length===1&&r.length===0||(o.lastElementChild.remove(),a.items.pop(),a.items.length&&(r.push(a),f=!0),c(),h(d,f),o.insertAdjacentHTML("beforeend",g),a.items.push(g)))}),r.push(a),a=null}),t.remove(),i.filter(u=>u.length)}function L0(n,e={}){let t=n.domain,i=t1(n.at),r=n.findings,s=M=>O0[M.id]?ht(O0[M.id].replace(/<Domain>/g,t)):"",a=n.checks.filter(M=>M.status==="fail"||M.status==="warn").sort((M,A)=>Hc[M.status]-Hc[A.status]||(A.weight||0)-(M.weight||0)),o=H0.map(M=>{let A=n.checks.filter(_=>_.cat===M);if(!A.length)return null;let C=(n.parts||[]).find(_=>_.id===M),P=A.filter(_=>_.status==="ok").length,v=A.filter(_=>_.status!=="info"||(_.weight||0)>0).length;return{id:M,name:Ud[M],all:A,passed:P,total:v,score:C?C.score:null,st:P>=v?"ok":P*2>=v?"warn":"fail"}}).filter(Boolean),c=n.score>=900?"Sehr gut gesch\xFCtzt":n.score>=800?"Gut gesch\xFCtzt, mit einzelnen L\xFCcken":n.score>=700?"Solide Basis, klarer Handlungsbedarf":n.score>=600?"Deutlicher Handlungsbedarf":"Dringender Handlungsbedarf",l=a[0],h=`<div class="dp dp-cover"><div class="dp-head">${Za}${Ya([["Erstellt von",["Nox Security","noxsecure.com"]],["F\xFCr",[ht(e.org||t),"Sicht von aussen"]],[["Bericht","Stand","Gepr\xFCft"],["Sicherheitsbericht",i,`${n.checks.length} Pr\xFCfungen`]]])}</div><h1>Bericht</h1><div class="dp-rule"></div>${z0(n,i)}{TOC}${Bd(1,"{N}")}</div>`,u=(M,A)=>`<div class="v1-p"><b>${M}</b> ${A}</div>`,d=o.filter(M=>M.st==="ok").map(M=>M.name),f=o.filter(M=>M.st==="fail").map(M=>M.name),g=[],b=[["fail",r.fail],["warn",r.warn],["info",r.info||0],["ok",r.ok]];g.push({title:"Zusammenfassung",items:[u("Gesamtnote.",`${n.letter}, ${n.score} von 1000 Punkten. ${c}.`),u("Gepr\xFCft.",`${ht(t)}: ${n.checks.length} Pr\xFCfungen in ${o.length} Bereichen, nur \xF6ffentlich sichtbare Daten.`),`<div class="v1-p"><b>Befunde.</b><div class="v1-cnt">${b.map(([M,A])=>`<span class="v1-c">${zs(M)}${A}</span>`).join("")}</div></div>`,u("St\xE4rken.",d.length?`${d.join(", ").replace(/, ([^,]*)$/," und $1")} ohne offenen Punkt.`:"Kein Bereich ganz ohne offenen Punkt."),u("Handlungsbedarf.",`${r.fail} ${r.fail===1?"Punkt":"Punkte"} zum Handeln, ${r.warn} zum Verbessern${f.length?`, vor allem bei ${f.join(", ").replace(/, ([^,]*)$/," und $1")}`:""}.`),l?`<div class="v1-p"><b>Wichtigster Schritt.</b><div class="v1-step">${zs(l.status)}<span>${ht(l.fix)}</span></div></div>`:u("Wichtigster Schritt.","Kein dringender Schritt. Den Stand regelm\xE4ssig pr\xFCfen.")]}),g.push({title:"Bereiche",sub:"<span>Bestanden und Punkte von 100</span>",items:o.map(M=>`<div class="v1-area"><span class="v1-n">${M.name}</span><span class="v1-r" style="color:${zd[M.st].c}">${M.passed} von ${M.total} bestanden</span><span class="v1-g">${M.score??"\u2013"} Punkte</span></div>`)}),g.push({title:"Massnahmen",sub:"<span>Nach Dringlichkeit</span>",items:a.length?a.map((M,A)=>`<div class="v1-act"><span class="v1-no">${A+1}.</span><span>${ht(M.fix)}<span class="v1-meta">${ht(M.name)} \xB7 ${Ud[M.cat]}</span></span><span class="v1-st">${zs(M.status)}</span></div>`):[u("Keine.","Es gibt keinen Punkt mit Handlungsbedarf.")]}),o.forEach(M=>{let A=[...M.all].sort((C,P)=>Hc[C.status]-Hc[P.status]||(P.weight||0)-(C.weight||0));g.push({title:M.name,sub:`<span style="color:${zd[M.st].c}">${M.passed} von ${M.total} bestanden</span>`,items:A.map(C=>C.status==="ok"||!C.weight?`<div class="v1-ok">${n1(C.status)}<span><span class="v1-name">${ht(C.name)}.</span> <span class="v1-found">${ht(C.found)}</span></span></div>`:`<div class="v1-chk"><span><span class="v1-name">${ht(C.name)}</span><span class="v1-found">${ht(C.found)}</span><span class="v1-line"><b>Massnahme.</b> ${ht(C.fix)}</span>${s(C)?`<span class="v1-line"><b>Wo suchen.</b> ${s(C)}</span>`:""}</span><span class="v1-st">${zs(C.status)}</span></div>`)})}),g.push({title:"Methode",items:[u("Grundlage.","Nur \xF6ffentlich sichtbare Daten: DNS-Eintr\xE4ge, die Startseite der Domain, \xF6ffentlich bekannte Dateien und das \xF6ffentliche Zertifikatsregister. Kein Zugriff auf Ihre Systeme."),...["fail","warn","info","ok"].map(M=>`<div class="v1-lvl2">${zs(M)}<span>${{fail:`Konkretes Risiko, ${V0.fail} beheben.`,warn:`Schutz fehlt oder ist schwach, ${V0.warn} einplanen.`,info:"Empfehlenswert, z\xE4hlt nur leicht.",ok:"Kein Handlungsbedarf."}[M]}</span></div>`),u("Note.","A ab 900, B ab 800, C ab 700, D ab 600, E ab 500, darunter F. Jede Pr\xFCfung z\xE4hlt nach ihrem Gewicht."),u("Nicht gepr\xFCft.","Offene Ports, Schwachstellen einzelner Server, Subdomains, Datenlecks und Reputation. Diese Punkte geh\xF6ren zum Vollbericht."),u("Stand.",`${i}. Der Bericht ist eine Momentaufnahme und keine Garantie, dass keine weiteren L\xFCcken bestehen.${e.note?" "+ht(e.note):""}`)]});let m=(M,A)=>`<div class="dp-head">${Za}${Ya([[["Dokument","F\xFCr","Seite"],["Sicherheitsbericht",ht(e.org||t),`${M} von ${A}`]]])}</div>`,p=i1(g,m(2,9)),S=1+p.length,E=`<p class="v1-note">Dieser Bericht zeigt, wie ${ht(e.org||t)} von aussen gesch\xFCtzt ist: ${n.checks.length} Pr\xFCfungen in sechs Bereichen, jede mit Befund und, wo n\xF6tig, mit Massnahme. Er ist vertraulich und nur f\xFCr den Empf\xE4nger bestimmt.</p>`,x=[h.replace("{N}",S).replace("{TOC}",E)];return p.forEach((M,A)=>x.push(`<div class="dp">${m(A+2,S)}<div class="dp-secs v1-secs">${M.map(({si:C,items:P,cont:v})=>W0(C+1,g[C].title+(v?" (Fortsetzung)":""),v?"":g[C].sub,P)).join("")}</div>${Bd(A+2,S)}</div>`)),x}function k0(){let n=s=>s.status==="ok"?1:s.status==="warn"?.45:s.status==="info"?.8:0,e=Qa.reduce((s,a)=>s+a.weight,0),t=Math.round(Qa.reduce((s,a)=>s+a.weight*n(a),0)/e*1e3),i=H0.map(s=>{let a=Qa.filter(c=>c.cat===s),o=a.reduce((c,l)=>c+l.weight,0);return{id:s,name:Ud[s],score:Math.round(a.reduce((c,l)=>c+l.weight*n(l),0)/o*100)}}),r=s=>Qa.filter(a=>a.status===s).length;return{domain:"arvenwerk.ch",at:"2026-12-13T09:00:00Z",score:t,letter:e1(t),parts:i,findings:{fail:r("fail"),warn:r("warn"),ok:r("ok"),info:r("info")},checks:Qa}}var zd,Hc,H0,Ud,e1,O0,G0,t1,n1,Bd,W0,yt,Qa,V0,Fd=me(()=>{Vc();B0();zd=Ja,Hc={fail:0,warn:1,info:2,ok:3},H0=["web","tls","mail","dns","leak","soft"],Ud={web:"Website-Sicherheit",tls:"Verschl\xFCsselung",mail:"E-Mail",dns:"DNS",leak:"Offenlegung",soft:"Software"},e1=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",O0={dnssec:"DNS-Einstellungen beim Domain-Anbieter (z. B. Hostpoint, Infomaniak, Cloudflare), Punkt DNSSEC.",caa:"DNS-Verwaltung beim DNS-Anbieter: neuer Eintrag vom Typ CAA auf der Hauptdomain.",ns:"Beim Registrar der Domain unter \xABNameserver\xBB.",spf:"DNS-Verwaltung: TXT-Eintrag auf der Hauptdomain, der mit v=spf1 beginnt. Alle Absender einbeziehen: Mailanbieter, Newsletter-Tool, Webshop, Buchhaltung.",spfall:"Derselbe TXT-Eintrag (v=spf1 \u2026), letztes Wort. Erst auf -all stellen, wenn alle Absender eingetragen sind.",spfptr:"Derselbe TXT-Eintrag: ptr streichen und lange include-Ketten des Mailanbieters pr\xFCfen.",dmarc:"DNS-Verwaltung: TXT-Eintrag unter _dmarc.<Domain>.",dmarcpol:"TXT-Eintrag _dmarc.<Domain>, Wert p=. Vorher die DMARC-Berichte ansehen, ob alle echten Absender durchkommen.",dmarcpct:"TXT-Eintrag _dmarc.<Domain>, Wert pct=.",dmarcrua:"TXT-Eintrag _dmarc.<Domain>: rua=mailto: mit einer Adresse oder einem DMARC-Dienst erg\xE4nzen.",dkim:"Admin-Bereich des Mailanbieters, z. B. Microsoft 365 (Defender, DKIM) oder Google Workspace (Authentifizierung). Dort wird der DNS-Eintrag angezeigt.",mtasts:"DNS-Eintrag _mta-sts plus eine kleine Datei unter mta-sts.<Domain>. Viele Mailanbieter haben eine Anleitung.",tlsrpt:"DNS-Verwaltung: TXT-Eintrag unter _smtp._tls.<Domain>.",https:"Hosting-Panel unter SSL/TLS oder Let's Encrypt. Bei eigenem Server: Zertifikat am Webserver oder Reverse-Proxy.",redirect:"Hosting-Panel (\xABHTTPS erzwingen\xBB), Apache .htaccess oder nginx server-Block f\xFCr Port 80.",certexp:"Hosting-Panel oder Server: automatische Erneuerung (z. B. certbot) und deren Protokoll pr\xFCfen.",www:"DNS-Eintrag f\xFCr www und Zertifikat f\xFCr www.<Domain> im Hosting-Panel.",hsts:"Webserver oder CDN: Apache \xABHeader set\xBB, nginx \xABadd_header\xBB, im CMS \xFCber ein Sicherheits-Plugin.",csp:"Webserver, CDN oder CMS-Plugin. Zuerst im Modus Content-Security-Policy-Report-Only testen.",frames:"Webserver, CDN oder CMS-Plugin: X-Frame-Options oder frame-ancestors in der CSP.",nosniff:"Webserver, CDN oder CMS-Plugin: Header X-Content-Type-Options.",referrer:"Webserver, CDN oder CMS-Plugin: Header Referrer-Policy.",perm:"Webserver, CDN oder CMS-Plugin: Header Permissions-Policy.",cksecure:"Die Anwendung, die das Cookie setzt (Name im Befund). Bei PHP: session.cookie_secure; sonst Einstellungen von CMS oder Framework.",ckhttp:"Die Anwendung, die das Cookie setzt. Bei PHP: session.cookie_httponly; sonst Einstellungen von CMS oder Framework.",dirlist:"Webserver: Apache \xABOptions -Indexes\xBB, nginx \xABautoindex off\xBB, oder eine fehlende index-Datei im Webverzeichnis.",sectxt:"Datei im Webverzeichnis unter /.well-known/security.txt anlegen.",srvver:"Webserver: nginx \xABserver_tokens off\xBB, Apache \xABServerTokens Prod\xBB und \xABServerSignature Off\xBB.",powered:"PHP: expose_php = Off in der php.ini. IIS und ASP.NET: Header in der web.config entfernen.",phpeol:"Hosting-Panel unter PHP-Version, oder beim Hoster bzw. der Agentur nachfragen. Vor dem Wechsel die Website testen.",generator:"Einstellungen des CMS oder des Themes, bei WordPress oft \xFCber ein Plugin. Das CMS selbst aktuell halten."},G0=`
.dp .v1-note{margin-top:28px;color:#666c73;max-width:430px;flex:none}
.dp .v1-toc{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:16px;flex:none}
.dp .v1-toc-h{grid-column:span 6;font-weight:500}
.dp .v1-toc-l{grid-column:span 6;display:flex;flex-direction:column;gap:2px}
.dp .v1-toc-l>div{display:flex;justify-content:space-between;gap:12px}
.dp .v1-secs section{flex:none}
.dp .v1-secs section:last-child{border-bottom:0}
.dp .v1-sub{display:block;font-size:12px;font-weight:500;margin:6px 0 0 28px;letter-spacing:0}
.dp .v1-sub span{color:#666c73;font-weight:400}
.dp .v1-list{gap:0 !important}
.dp .v1-p{font-size:14px;line-height:1.6;padding-bottom:10px}
.dp .v1-p:last-child{padding-bottom:0}
.dp .v1-area{display:grid;grid-template-columns:minmax(0,1fr) 128px 76px;column-gap:12px;padding:7px 0;border-top:1px solid #d9dadb;font-size:13px;line-height:1.5}
.dp .v1-area:first-child{border-top:0;padding-top:0}
.dp .v1-area .v1-n{font-weight:500}.dp .v1-area .v1-r{text-align:right;font-weight:500}.dp .v1-area .v1-g{text-align:right;color:#666c73}
.dp .v1-act{display:grid;grid-template-columns:28px minmax(0,1fr) 84px;column-gap:8px;padding:9px 0;border-top:1px solid #d9dadb;font-size:13px;line-height:1.5}
.dp .v1-act:first-child{border-top:0;padding-top:0}
.dp .v1-act .v1-no{color:#666c73}.dp .v1-act .v1-st{text-align:right;font-weight:600;font-size:12px;padding-top:1px}
.dp .v1-act .v1-meta{display:block;color:#666c73;font-size:12px}
.dp .v1-chk{display:grid;grid-template-columns:18px minmax(0,1fr) 84px;column-gap:6px;padding:9px 0;border-top:1px solid #d9dadb;font-size:13px;line-height:1.5}
.dp .v1-chk:first-child{border-top:0;padding-top:0}
.dp .v1-sq{display:block;width:8px;height:8px;border-radius:2px;margin-top:6px}
.dp .v1-chk .v1-name{font-weight:500}
.dp .v1-chk .v1-found{display:block;color:#666c73;font-size:12px;overflow-wrap:anywhere}
.dp .v1-chk .v1-line{display:block;font-size:12px;margin-top:3px;overflow-wrap:anywhere}
.dp .v1-chk .v1-line b{font-weight:600}
.dp .v1-chk .v1-st{text-align:right;font-weight:600;font-size:12px;padding-top:1px}
.dp .v1-ok{display:grid;grid-template-columns:18px minmax(0,1fr);column-gap:6px;padding:5px 0;border-top:1px solid #d9dadb;font-size:12px;line-height:1.5}
.dp .v1-ok:first-child{border-top:0;padding-top:0}
.dp .v1-ok .v1-sq{margin-top:5px}
.dp .v1-ok .v1-name{font-weight:500}.dp .v1-ok .v1-found{color:#666c73;overflow-wrap:anywhere}
.dp .v1-lvl{display:grid;grid-template-columns:18px 96px minmax(0,1fr);column-gap:6px;font-size:14px;line-height:1.6}
.dp .v1-lvl .v1-sq{margin-top:7px}.dp .v1-lvl b{font-weight:600}
.dp .v1-chk{grid-template-columns:minmax(0,1fr) 92px;column-gap:12px}
.dp .v1-act{grid-template-columns:28px minmax(0,1fr) 92px}
.dp .v1-chk .v1-st,.dp .v1-act .v1-st{padding-top:0;text-align:right}
.dp .v1-cnt{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:6px}
.dp .v1-cnt span.v1-c{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:500}
.dp .v1-step{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:10px;align-items:start;margin-top:6px}.dp .v1-step .nx-chip{margin-top:2px}
.dp .v1-lvl2{display:grid;grid-template-columns:96px minmax(0,1fr);column-gap:10px;align-items:center;font-size:14px;line-height:1.6;padding-bottom:6px}
.dp .v1-lvl2 .nx-chip{justify-self:start}
`+U0,t1=n=>new Date(n||Date.now()).toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"}),n1=n=>`<span class="v1-sq" style="background:${zd[n].c}"></span>`,Bd=(n,e)=>`<div class="dp-foot"><span>Nox Security \xB7 noxsecure.com</span><span>Seite ${n} von ${e}</span></div>`,W0=(n,e,t,i)=>`<section><h2><i>${n}</i>${e}${t?`<span class="v1-sub">${t}</span>`:""}</h2><div class="v1-list">${i.join("")}</div></section>`;yt=(n,e,t,i,r,s,a,o)=>({cat:n,id:e,name:t,status:i,weight:r,found:s,why:a,fix:o}),Qa=[yt("dns","dnssec","DNSSEC","ok",3,"Die DNS-Antworten sind mit DNSSEC signiert.","Ohne DNSSEC k\xF6nnen Angreifer DNS-Antworten f\xE4lschen und Besucher oder E-Mails auf eigene Server umleiten.","DNSSEC beim DNS-Anbieter einschalten und den DS-Eintrag beim Registrar hinterlegen."),yt("dns","caa","CAA-Eintrag","warn",2,"Es gibt keinen CAA-Eintrag.","CAA legt fest, welche Zertifizierungsstellen Zertifikate f\xFCr die Domain ausstellen d\xFCrfen.",'Einen CAA-Eintrag f\xFCr die genutzte Zertifizierungsstelle setzen, z. B. 0 issue "letsencrypt.org".'),yt("dns","ns","Nameserver","ok",1,"3 Nameserver: ns1.arvenwerk.ch, ns2.arvenwerk.ch, ns3.arvenwerk.ch.","Mindestens zwei Nameserver halten die Domain erreichbar, wenn einer ausf\xE4llt.","Beim DNS-Anbieter einen zweiten Nameserver eintragen."),yt("mail","spf","SPF vorhanden","ok",5,"SPF-Eintrag: v=spf1 include:spf.protection.outlook.com ~all","SPF sagt empfangenden Servern, welche Server E-Mails im Namen der Domain senden d\xFCrfen.","Einen TXT-Eintrag v=spf1 mit den eigenen Mailservern und -all anlegen."),yt("mail","spfall","SPF streng","warn",2,"SPF endet mit ~all.","Mit -all werden E-Mails von fremden Servern klar abgelehnt. ~all markiert sie nur.","Den SPF-Eintrag mit -all abschliessen, sobald alle eigenen Absender eingetragen sind."),yt("mail","dmarc","DMARC vorhanden","ok",4,"DMARC-Eintrag: v=DMARC1; p=none; rua=mailto:dmarc@arvenwerk.ch","DMARC entscheidet, was mit E-Mails geschieht, die SPF und DKIM nicht bestehen.","Einen TXT-Eintrag _dmarc mit v=DMARC1; p=quarantine anlegen."),yt("mail","dmarcpol","DMARC durchgesetzt","warn",3,"Richtlinie p=none (nur beobachten).","Erst mit quarantine oder reject werden gef\xE4lschte E-Mails tats\xE4chlich aufgehalten.","Nach einer Beobachtungsphase auf p=quarantine und dann auf p=reject umstellen."),yt("mail","dmarcrua","DMARC-Berichte","ok",1,"Sammelberichte werden an eine Adresse gesendet.","Die Berichte zeigen, wer im Namen der Domain E-Mails verschickt, auch F\xE4lscher.","rua=mailto:\u2026 im DMARC-Eintrag erg\xE4nzen."),yt("mail","dkim","DKIM","ok",3,"DKIM-Schl\xFCssel gefunden (Selektor: selector1, selector2).","DKIM signiert ausgehende E-Mails, damit Empf\xE4nger F\xE4lschungen erkennen.","DKIM beim E-Mail-Anbieter einschalten."),yt("mail","mtasts","MTA-STS","info",1,"MTA-STS ist nicht eingerichtet.","MTA-STS erzwingt, dass eingehende E-Mails nur verschl\xFCsselt zugestellt werden.","Eine MTA-STS-Richtlinie ver\xF6ffentlichen und den TXT-Eintrag _mta-sts setzen."),yt("tls","https","HTTPS mit g\xFCltigem Zertifikat","ok",6,"Die Website antwortet \xFCber HTTPS mit einem g\xFCltigen, vertrauensw\xFCrdigen Zertifikat.","Ohne g\xFCltiges Zertifikat lassen sich Verbindungen mitlesen oder verf\xE4lschen.","Ein g\xFCltiges Zertifikat einrichten und automatisch erneuern lassen."),yt("tls","redirect","Weiterleitung auf HTTPS","ok",3,"Aufrufe \xFCber HTTP werden auf HTTPS umgeleitet.","Wer http:// eintippt, soll automatisch auf die verschl\xFCsselte Seite kommen.","Eine permanente Weiterleitung (301) von HTTP auf HTTPS einrichten."),yt("tls","certexp","Zertifikat-Laufzeit","ok",3,"Laut \xF6ffentlichem Zertifikatsregister l\xE4uft das neueste Zertifikat in 64 Tagen ab, ausgestellt von Let's Encrypt.","Ein abgelaufenes Zertifikat macht die Website f\xFCr Besucher unbrauchbar.","Die automatische Erneuerung pr\xFCfen."),yt("tls","hsts","HSTS erzwungen","fail",3,"Der HSTS-Header fehlt.","HSTS sorgt daf\xFCr, dass Browser die Seite nur noch verschl\xFCsselt aufrufen.","Header Strict-Transport-Security: max-age=31536000; includeSubDomains setzen."),yt("web","csp","Content-Security-Policy","warn",3,"Es ist keine Content-Security-Policy gesetzt.","Die CSP begrenzt, welche Skripte eine Seite laden darf, und erschwert Cross-Site-Scripting.","Eine Content-Security-Policy mit eng gefassten Quellen setzen."),yt("web","frames","Schutz vor Einbettung","ok",2,"Die Seite l\xE4sst sich nicht in fremde Seiten einbetten.","Eingebettete Seiten lassen sich f\xFCr Clickjacking missbrauchen.","X-Frame-Options: DENY setzen."),yt("web","nosniff","X-Content-Type-Options","ok",1,"nosniff ist gesetzt.","Verhindert, dass Browser Dateien als anderen Typ deuten.","Header X-Content-Type-Options: nosniff setzen."),yt("web","cksecure","Cookies nur verschl\xFCsselt","warn",2,"1 von 2 Cookies ohne Secure: session.","Ohne Secure kann ein Cookie \xFCber unverschl\xFCsselte Verbindungen abgefangen werden.","Alle Set-Cookie-Header mit Secure ausliefern."),yt("web","referrer","Referrer-Policy","ok",1,"Referrer-Policy: strict-origin-when-cross-origin.","Legt fest, wie viel von der Adresse an andere Seiten weitergegeben wird.","Header Referrer-Policy setzen."),yt("leak","dirlist","Keine Verzeichnisliste","ok",3,"Die Startseite ist keine Dateiliste.","Eine Dateiliste zeigt allen, welche Dateien auf dem Server liegen.","Die Verzeichnisliste am Webserver abschalten."),yt("leak","sectxt","security.txt","info",1,"Es gibt keine security.txt mit Kontakt f\xFCr Sicherheitsmeldungen.","Wer eine L\xFCcke findet, weiss so, wohin er sie melden kann.","Eine Datei /.well-known/security.txt mit Contact: und Expires: ver\xF6ffentlichen."),yt("soft","srvver","Server ohne Versionsangabe","warn",2,"Der Server nennt seine Version: Apache/2.4.58.","Versionsangaben helfen Angreifern, passende bekannte L\xFCcken zu finden.","Die Versionsangabe im Server-Header abschalten (ServerTokens Prod)."),yt("soft","powered","Keine Technik-Angaben","ok",2,"X-Powered-By und ASP.NET-Angaben fehlen, wie es sein soll.","Angaben wie X-Powered-By zeigen, welche Software l\xE4uft.","X-Powered-By entfernen."),yt("soft","generator","Keine CMS-Version im Quelltext","ok",1,"Der Quelltext nennt kein System mit Version.","Eine sichtbare CMS-Version zeigt Angreifern, welche L\xFCcken in Frage kommen.","Die Generator-Angabe ausblenden.")];V0={fail:"innert 7 Tagen",warn:"innert 30 Tagen"}});var X0,$0=me(()=>{X0={hinweis:"Schalter je Seite. an = sichtbar und verlinkt. bald = im Men\xFC als \xABBald\xBB angezeigt, nicht anklickbar. aus = gebaut und gespeichert, aber nirgends verlinkt. Seiten, die hier fehlen, sind an. preise-sperre: an = Preise erst nach E-Mail sichtbar.",kern:{preise:"an",anfrage:"an",login:"an",demo:"aus",kunden:"aus"},plattform:{plattform:"an",ratings:"an",berichte:"an",services:"aus","release-notes":"aus",touren:"aus",vendor:"an",surface:"an",people:"an",trust:"an",flow:"an"},funktionen:{bewertungen:"an",fragebogen:"an",monitor:"an","ki-pruefung":"aus",onboarding:"aus",behebung:"aus",programm:"aus",asm:"an",bedrohungen:"an",markenschutz:"aus","schatten-ki":"an",richtlinien:"an",hinweise:"aus","trust-center":"an",sicherheitsprofil:"an","fragebogen-ki":"aus",bibliothek:"aus",freigaben:"aus",unterauftragnehmer:"aus","trust-pro":"aus",sichtbarkeit:"an",erledigung:"an",integrationen:"aus"},loesungen:{loesungen:"an","ki-sicherheit":"an",leitfaden:"an",finanz:"an",technologie:"an",gesundheit:"an",bildung:"an",industrie:"an",handel:"an"},ressourcen:{ressourcen:"an",methodik:"an",beispielbericht:"an",glossar:"an",blog:"an",labs:"aus",events:"aus"},compliance:{"iso-27001":"an",nis2:"an",revdsg:"an",dsgvo:"an","nist-csf":"aus","bsi-grundschutz":"aus",dora:"aus",tisax:"aus","nox-fragebogen":"aus"},tools:{tools:"an","ki-richtlinie":"an",vorlagen:"an",check:"an","mail-check":"an",webscan:"bald","flaechen-scan":"bald","darkweb-scan":"bald","pqc-check":"bald",sicherheitsberichte:"bald"},unternehmen:{"ueber-uns":"an",karriere:"an",kontakt:"an",sicherheit:"an",partner:"aus",support:"aus",presse:"aus"},schalter:{"preise-sperre":"aus"},recht:{impressum:"an",datenschutz:"an",agb:"aus"}}});var s1,Od,Vd,St,Ii,Fr,q0=me(()=>{$0();s1=typeof window<"u"&&window.NOX_PAGES&&typeof window.NOX_PAGES=="object"&&window.NOX_PAGES||X0,Od={};for(let n of Object.values(s1))if(n&&typeof n=="object")for(let[e,t]of Object.entries(n))(t==="an"||t==="aus"||t==="bald")&&(Od[e]=t);delete Od.start;Vd=n=>Od[n]||"an",St=n=>Vd(n)==="an",Ii=n=>Vd(n)==="bald",Fr=n=>Vd(n)!=="aus"});function Y0(){if(K0)return;K0=!0;let n=document.createElement("style");n.textContent=l1,document.head.appendChild(n)}async function Z0(n){let e=await fetch(a1,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),t={};try{t=await e.json()}catch{}if(!e.ok||!t.ok)throw new Error(t.message||"Gerade nicht erreichbar. Bitte sp\xE4ter erneut versuchen.");return t}async function Q0(n,e){let t=n.querySelector("[data-optin]");if(!t)return;let[,i,r,s]=e.split("/");try{if(i==="bestaetigen"){let a=await Z0({action:"confirm",token:r||""});t.innerHTML=Hd("ok",a.already?"Bereits best\xE4tigt":"Danke, best\xE4tigt",`<p>Ihre Anmeldung f\xFCr <b>${ht(a.domain)}</b> ist best\xE4tigt. In etwa drei Tagen erhalten Sie die drei wichtigsten Schritte f\xFCr Ihr Ergebnis, eine Woche sp\xE4ter eine letzte kurze E-Mail. Danach ist Schluss.</p><p>Jede E-Mail enth\xE4lt einen Link zum Abmelden.</p>`,Gd)}else if(i==="abmelden"){let a=await Z0({action:"unsubscribe",id:r||"",token:s||""});t.innerHTML=Hd("ok","Abgemeldet",`<p>Sie erhalten zu <b>${ht(a.domain)}</b> keine weiteren E-Mails von Nox.</p><p>Wenn Sie es sich anders \xFCberlegen, pr\xFCfen Sie Ihre Domain einfach erneut und bestellen die Tipps neu.</p>`,Gd)}else throw new Error("Dieser Link ist ung\xFCltig.");try{history.replaceState(null,"","#bericht")}catch{}}catch(a){t.innerHTML=Hd("bad",i==="abmelden"?"Abmelden hat nicht geklappt":"Best\xE4tigung nicht m\xF6glich",`<p>${ht(a.message)}</p>${i==="abmelden"?'<p>Schreiben Sie uns an <a class="ulink" href="mailto:info@noxsecure.com?subject=Abmelden">info@noxsecure.com</a>, dann tragen wir Sie von Hand aus.</p>':""}`,Gd)}}var a1,o1,l1,K0,j0,Gc,J0,Hd,Gd,ev=me(()=>{Vc();a1="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-report",o1=n=>`Ja, senden Sie mir zu meinem Ergebnis f\xFCr ${n} in den n\xE4chsten zwei Wochen zwei kurze E-Mails mit den n\xE4chsten Schritten. Ich kann mich jederzeit mit einem Klick abmelden.`,l1=`
.optin{display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;align-items:start;margin:14px 0 0;font-size:14px;line-height:1.5;color:var(--body);cursor:pointer;text-align:left}
.optin input{appearance:none;-webkit-appearance:none;width:20px;height:20px;margin:1px 0 0;border:1px solid var(--line);background:#fff;display:grid;place-items:center;cursor:pointer;transition:border-color .2s,background .2s}
.optin input:hover{border-color:var(--ink)}
.optin input:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.optin input:checked{background:var(--ink);border-color:var(--ink)}
.optin input:checked::after{content:"";width:10px;height:5px;border:solid #fff;border-width:0 0 2px 2px;transform:translateY(-1px) rotate(-45deg)}
.optin small{display:block;color:var(--muted);font-size:12.5px;margin-top:3px}
.ob-box{max-width:620px;border:1px solid var(--line);background:#fff;padding:clamp(24px,4vw,40px)}
.ob-box h2{font-size:clamp(24px,3vw,30px);letter-spacing:-.03em;line-height:1.15;margin:0 0 10px}
.ob-box p{color:var(--body);font-size:16px;line-height:1.6;margin:0 0 14px}
.ob-box .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.ob-st{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}
.ob-st i{width:8px;height:8px;background:var(--muted)}.ob-st.ok i{background:#1f8a4c}.ob-st.bad i{background:#b3261e}
`,K0=!1;j0=()=>(Y0(),`<label class="optin"><input type="checkbox" name="optin" value="1"><span>${o1("<span data-dom>diese Domain</span>")}<small>Freiwillig. Sie best\xE4tigen zuerst \xFCber einen Link in Ihrer E-Mail. Den Bericht erhalten Sie auch ohne H\xE4kchen.</small></span></label>`),Gc=n=>{let e=n.querySelector("[data-dom]");e&&(e.textContent=n.domain.value.trim().toLowerCase().replace(/^[a-z]+:\/\//,"").replace(/^www\./,"").replace(/[/?#].*$/,"")||"diese Domain")};J0=()=>(Y0(),'<section class="sec" style="padding-top:clamp(36px,5vw,64px)"><div class="wrap"><div class="phead" style="text-align:left;margin:0 0 22px"><div class="pk"><i class="sq"></i><b>Tipps zum Ergebnis</b></div></div><div data-optin><div class="ob-box"><p>Wird geladen \u2026</p></div></div></div></section>'),Hd=(n,e,t,i)=>`<div class="ob-box"><div class="ob-st ${n}"><i></i>${n==="ok"?"Erledigt":n==="bad"?"Nicht m\xF6glich":"Bitte warten"}</div><h2>${e}</h2>${t}${i?`<div class="acts">${i}</div>`:""}</div>`,Gd='<a class="btn btn--g" href="#check">Domain pr\xFCfen</a>'});var Y1={};function P1(){if(Ke.done)return`<div class="wrap"><div class="wz-q" style="margin-top:8px"><div class="eyebrow" style="justify-content:center;margin-bottom:16px">Ihre KI-Richtlinie</div><h2 class="h-m">Ihre Richtlinie ist bereit</h2><small>Haltung: ${uv[Ke.a.haltung][0]} \xB7 geschrieben aus Ihren acht Antworten</small></div><div class="dview" data-doc="policy"></div><div style="margin-top:22px">${Vr("Vorlage, keine Rechtsberatung. Lassen Sie den Entwurf vor der Einf\xFChrung von einer Fachperson pr\xFCfen.")}</div></div>`;let n=lo[Ke.i],e=Ke.a[n.k],t=n.multi?e&&e.length:!!e,i=Ke.i===lo.length-1,r;if(n.cards)r=`<div class="wz-cards${t?" has":""}">${n.cards.map(([a,o,c])=>`<button type="button" class="wz-card${e===a?" on":""}" data-wz="opt" data-v="${a}">${rt(c)}<span>\u2192 ${o}</span></button>`).join("")}</div>`;else if(n.post){let a=dv();Ke.a.haltung||(Ke.a.haltung=a),r=`<div class="wz-post">${Object.entries(uv).map(([o,[c,l]])=>`<button type="button" class="wz-row${Ke.a.haltung===o?" on":""}" data-wz="opt" data-v="${o}"><b>${c}${o===a?' <span class="tag">Empfohlen</span>':""}</b><ul>${l.map(h=>`<li>${h}</li>`).join("")}</ul></button>`).join("")}</div>`}else r=`<div class="wz-rows${n.multi?" two":""}">${n.rows.map(([a,o,c])=>`<button type="button" class="wz-row${(n.multi?(e||[]).includes(a):e===a)?" on":""}" data-wz="opt" data-v="${a}"><span class="mk${n.multi?" box":""}">${n.multi?"":"\u2192"}</span><span>${o}${c?`<small>${c}</small>`:""}</span></button>`).join("")}</div>`;let s=n.post?`Wir empfehlen eine ${{offen:"offene",ausgewogen:"ausgewogene",streng:"strenge"}[dv()]} Haltung`:n.q;return`<div class="wrap"><div class="wz-top"><span>KI-Richtlinien-Paket</span><button class="wz-x" type="button" data-wz="close" aria-label="Schliessen">\u2715</button></div><div class="wz-meta"><span><b>Schritt ${Ke.i+1}</b> von 8</span><span>noch etwa ${Math.max(1,Math.ceil((8-Ke.i)*.4))} Min.</span></div><div class="wz-bar">${lo.map((a,o)=>`<i class="${o<=Ke.i?"on":""}"></i>`).join("")}</div><div class="wz-q"><h2 class="h-m">${s}</h2>${n.multi?"<small>Mehrfachauswahl m\xF6glich.</small>":""}</div>${r}<div class="wz-foot"><p class="wz-hint">${n.hint}</p><div class="wz-nav"><button class="btn btn--g" type="button" data-wz="back" aria-label="Zur\xFCck"${Ke.i?"":" disabled"}>\u2190</button><button class="btn btn--p" type="button" data-wz="next"${t||n.post?"":" disabled"}>${i?"Richtlinie erstellen":"Weiter"} ${en}</button></div></div></div>`}function I1(n){let e=n.dataset.doc,t=Ev(e),i=kd(t),r=i.length;Av.set(e,[t,i]);let s=e==="policy"?`<label class="dv-org">Organisation<input type="text" data-org value="${ht(Ke.org||"")}" placeholder="Name Ihrer Organisation" maxlength="60" autocomplete="organization"></label>`:"",a=$s?`<div class="dv-acts"><button class="btn btn--p" type="button" data-save="${e}">PDF herunterladen</button>${e==="policy"?'<button class="btn btn--g" type="button" data-wz="restart">Neu beginnen</button>':""}</div>`:"",o=`<form class="dv-lock" data-unlock novalidate>${En("lock")}<h3>${r>1?`Noch ${r-1} ${r===2?"Seite":"Seiten"} und das PDF`:"Als PDF herunterladen"}</h3><p>Gesch\xE4ftliche E-Mail angeben, dann sehen Sie alles und laden das PDF herunter.</p><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail"><button class="btn btn--p" type="submit">Freischalten</button><span class="hint">Nur eine E-Mail. Keine Telefonnummer, kein Passwort.</span></form>`;n.innerHTML=`<div class="dv-bar"><div><b>${t.title}</b><small>${r} ${r===1?"Seite":"Seiten"} \xB7 A4 \xB7 PDF</small></div>${s}${a}</div><p class="form-msg dv-msg" hidden></p><div class="dv-pages">${$s?i.map(c=>Nd(c)).join(""):Nd(i[0])+o}</div><p class="note gate-note" hidden>Vorschau: Die E-Mail-Adresse wird noch nirgends gespeichert. Die Anbindung folgt mit dem Konto-System.</p>`}function Yc(n){mt("[data-doc]",n).forEach(I1),mt("[data-cover]",n).forEach(e=>{e.firstChild||(e.innerHTML=kd(Ev(e.dataset.cover))[0])}),R0(n)}function Jd(){let n=pe("#wz");n&&(n.innerHTML=P1(),n.classList.toggle("full",Ke.full&&!Ke.done),document.body.style.overflow=Ke.full&&!Ke.done?"hidden":"",Jc(n),Yc(n))}function D1(){if(Ke.full){Ke.full=!1,document.body.style.overflow="";let n=pe("#wz");n&&n.classList.remove("full")}}function Or(n){mt('a[href^="#"]',n).forEach(e=>{let t=pi(e.getAttribute("href"));if(t=Qd[t]||t,t==="start"||!On[t]||St(t))return;let i=Rv[t];if(i&&St(i[0])){e.setAttribute("href","#"+i[0]),e.innerHTML=e.innerHTML.replace(/Demo buchen|Demo anfragen|Lieber eine Demo/,i[1]);return}let r=Ii(t),s=e.matches(".rcard, .tcard, .iitem, .cell");if(s&&!r&&!e.matches(".cell")){e.remove();return}if(!s&&e.matches(".more, .btn, .ulink")){e.remove();return}let a=document.createElement(s?"div":"span");if(a.className=e.className+" off"+(r?" soon":""),a.innerHTML=e.innerHTML,mt(".more",a).forEach(o=>o.remove()),r){let o=pe(".tag",a),c=pe("b",a);o?o.textContent="Bald":(e.matches(".iitem")&&c?c:a).insertAdjacentHTML("beforeend",' <span class="tag">Bald</span>')}e.replaceWith(a)})}function Xs(n,e=!0){if(n=Qd[n]||n,/^bericht\/(bestaetigen\/[A-Za-z0-9_-]{20,80}|abmelden\/[0-9a-f-]{36}\/[0-9a-f]{40})$/.test(n)?(Us=n,n="bericht",Hs=""):n==="bericht"&&!Us&&(n="check"),/^ergebnis\//.test(n)&&(n="ergebnis"),/^login\/[A-Za-z0-9_-]{20,}$/.test(n)&&(O1(n.slice(6)),n="login"),n==="login"&&Gr()||n==="konto"){if(Gr()){Ur();return}n="login"}if(n==="blog"){location.href="/blog/";return}if(n==="pruefen"){location.href="/pruefen/";return}{let i=/^([^?]+)\?(.*)$/.exec(n);if(i){let r=new URLSearchParams(i[2]).get("d");r&&(Di=r.trim().replace(/^https?:\/\//,"").replace(/\/.*$/,"").slice(0,120)),n=Qd[i[1]]||i[1]}}if(n!=="start"&&!On[n]&&(n="start"),n!=="start"&&n!=="ergebnis"&&n!=="bericht"&&!St(n)&&(n=N1(n)),n===Hs){let i=Di&&pe(`[data-page="${n}"] [data-scanbox]`);i&&rf(i,Di),Di="",e&&scrollTo({top:0,behavior:Ws?"auto":"smooth"});return}Hs=n,Zc=performance.now()+800,($r||Wr.classList.contains("show"))&&mi();let t=n==="start"?jc:fv.querySelector(`[data-page="${n}"]`);if(t||(t=document.createElement("div"),t.dataset.page=n,t.innerHTML=c1(On[n](),n),Or(t),fv.appendChild(t)),mt("[data-page]").forEach(i=>i.hidden=i!==t),ef.hidden=L1.has(n),Jc(t),D1(),n==="ki-richtlinie"?Jd():Yc(t),mt(".nav-links>*").forEach(i=>i.classList.toggle("cur",i.dataset.menu?Tn[n]===i.dataset.menu:i.getAttribute("href")==="#"+n)),$c){let i=pe('select[name="plan"]',t);i&&(i.value=$c),$c=""}if(Di){let i=pe("[data-scanbox]",t),r=pe('input[name="domain"]',t);i?rf(i,Di):r&&(r.value=Di,r.form&&"steps"in r.form.dataset&&Pv(r.form)),Di=""}if(n==="bericht"&&Us&&(Q0(t,Us),Us=Us.replace(/\/.*$/,"/x")),n==="login"&&!Gs&&!/^#login\/./.test(location.hash)){let i=Iv();i&&pe("form[data-login]",t)&&Dv(pe("[data-auth]",t),i.poll,i.email,i.started)}document.body.classList.toggle("is-auth",n==="login"),mt('a.btn[href="#login"]').forEach(i=>i.textContent=Gr()?"Dashboard":"Login"),c0("/#"+(n==="ergebnis"?"ergebnis":n)),e&&scrollTo(0,0),tf(t),tf(ef)}function Cv(n){mi();try{pi(location.hash)!==n&&history.pushState(null,"","#"+n)}catch{}Xs(n)}function Pv(n){let e=pe('[data-step="1"]',n),t=pe('[data-step="2"]',n),i=(pe("input",e).value||"").trim().replace(/^https?:\/\//,"").replace(/\/.*$/,"");i&&(e.hidden=!0,t.hidden=!1,Kc(n,2),pe("[data-sum]",t).textContent=i,pe("input",t).focus({preventScroll:!0}))}async function U1(n){let e=n.closest("[data-page]")?.dataset.page||"start",t=new FormData(n),i=[];for(let[a,o]of t.entries())!["email","msg","topic","hp"].includes(a)&&typeof o=="string"&&o.trim()&&i.push(`${a}: ${o.trim()}`);let r=t.get("topic")||{anfrage:"Anfrage",partner:"Partner werden"}[e]||`Formular \xAB${e}\xBB`,s=[t.get("msg")||"",...i].filter(Boolean).join(`
`)||"(ohne Nachricht)";Ks(n,!0,"Wird gesendet \u2026");try{await sr({action:"contact",email:n.email.value.trim(),topic:r,message:s,page:e,hp:t.get("hp")||""}),n.reset(),qs(n,"Danke, das ist angekommen. Wir melden uns per E-Mail.")}catch(a){qs(n,a.message,!0)}finally{Ks(n,!1)}}function Dv(n,e,t,i=Date.now()){try{localStorage.setItem("nox-poll",JSON.stringify({poll:e,email:t,started:i}))}catch{}n.innerHTML=`${Os}<h1>Link ist unterwegs.</h1><p>Wir haben einen Link und einen Code an <b>${ht(t)}</b> geschickt. Zwei Wege, gleich gut:</p>
    <form class="form au-codeform" novalidate data-code><label>Code aus der E-Mail<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="7" placeholder="000000" required></label><button class="btn btn--p" type="submit" style="width:100%">Anmelden</button><p class="form-msg" hidden></p></form>
    <p class="au-or"><span>oder</span></p>
    <p class="au-wait"><i></i>Link auf dem Handy \xF6ffnen und best\xE4tigen. Diese Seite meldet Sie dann von selbst an.</p>
    <p class="au-alt"><button class="ulink" type="button" data-relogin>Andere E-Mail-Adresse verwenden</button></p>`;let r=pe("form",n),s=r.code;s.addEventListener("input",()=>{s.value=s.value.replace(/\D/g,"").slice(0,6),s.value.length===6&&r.requestSubmit()}),r.addEventListener("submit",async o=>{if(o.preventDefault(),o.stopPropagation(),s.value.length!==6){s.focus();return}Ks(r,!0,"Wird gepr\xFCft \u2026");try{let c=await sr({action:"code",poll:e,code:s.value});rr(),nf(c.session),Ur()}catch(c){qs(r,c.code==="auth"?"Zu viele Versuche oder abgelaufen. Fordern Sie einen neuen Link an.":"Dieser Code stimmt nicht. Bitte noch einmal pr\xFCfen.",!0),s.select()}finally{Ks(r,!1)}},!0),pe("[data-relogin]",n).addEventListener("click",()=>{rr(),n.closest("[data-page]").remove(),Hs=null,Xs("login")}),setTimeout(()=>s.focus({preventScroll:!0}),50);let a=async()=>{if(Gr()){rr(),Ur();return}if(Date.now()-i>16*6e4){rr(),pe(".au-wait",n).textContent="Der Link ist abgelaufen. Fordern Sie einen neuen an.";return}try{let o=await sr({action:"poll",poll:e});if(o.session){rr(),nf(o.session),Ur();return}}catch(o){if(o.code==="closed"){if(await new Promise(c=>setTimeout(c,1200)),rr(),Gr()){Ur();return}n.innerHTML=`${Os}<h1>Abgebrochen.</h1><p>Die Anmeldung wurde auf dem anderen Ger\xE4t abgebrochen oder dort abgeschlossen. Hier ist niemand angemeldet.</p><button class="btn btn--p" type="button" data-relogin>Neuen Link anfordern</button>`,pe("[data-relogin]",n).addEventListener("click",()=>{n.closest("[data-page]").remove(),Hs=null,Xs("login")});return}if(o.code==="auth"){Gr()&&(rr(),Ur());return}}Gs=setTimeout(a,document.hidden?6e3:2500)};clearTimeout(Gs),Gs=setTimeout(a,2500)}async function B1(n){Ks(n,!0,"Link wird gesendet \u2026");try{let e=n.email.value.trim(),t=await sr({action:"login",email:e,hp:n.hp?.value||""});if(t.mail===!1||!t.poll){qs(n,"Der Versand von Login-Links ist gerade gest\xF6rt. Bitte versuchen Sie es in K\xFCrze erneut.",!0);return}Dv(n.closest("[data-auth]"),t.poll,e)}catch(e){qs(n,e.code==="rate"?"Zu viele Versuche in kurzer Zeit. Bitte in 10 Minuten erneut versuchen.":e.message,!0)}finally{Ks(n,!1)}}async function O1(n){try{history.replaceState(null,"","#login")}catch{}let e=()=>pe('[data-page="login"] [data-auth]'),t;try{t=await sr({action:"peek",token:n})}catch{let a=e(),o=a&&pe("form",a);o&&qs(o,"Dieser Link ist abgelaufen oder wurde schon benutzt. Fordern Sie einfach einen neuen an.",!0);return}let i=e();if(!i)return;let r=async()=>{let a=await sr({action:"confirm",token:n,here:!0});rr(),nf(a.session),Ur()};if(Iv()){try{await r()}catch{}return}i.innerHTML=t.waiting?`${Os}<h1>Anmeldung best\xE4tigen</h1><p>F\xFCr <b>${ht(t.email)}</b> wartet eine Anmeldung auf <b>${ht(t.device||"einem anderen Ger\xE4t")}</b>. Best\xE4tigen Sie nur, wenn Sie das selbst gestartet haben.</p><div class="au-acts"><button class="btn btn--p" type="button" data-ok>Best\xE4tigen</button><button class="btn btn--g" type="button" data-no>Abbrechen</button></div><p class="au-alt"><button class="ulink" type="button" data-here>Stattdessen auf diesem Ger\xE4t anmelden</button></p><p class="form-msg" hidden></p>`:`${Os}<h1>Anmelden</h1><p>Mit <b>${ht(t.email)}</b> bei Nox anmelden?</p><div class="au-acts"><button class="btn btn--p" type="button" data-here>Anmelden</button></div><p class="form-msg" hidden></p>`;let s=a=>{let o=pe(".form-msg",i);o.textContent=a,o.hidden=!1,o.classList.add("bad")};pe("[data-here]",i)?.addEventListener("click",async()=>{try{await r()}catch{s("Dieser Link ist abgelaufen. Fordern Sie einen neuen an.")}}),pe("[data-no]",i)?.addEventListener("click",async()=>{try{await sr({action:"cancel",token:n})}catch{}i.innerHTML=`${Os}<h1>Abgebrochen.</h1><p>Es wurde niemand angemeldet, und der Link ist jetzt ung\xFCltig.</p><a class="btn btn--g" href="#start">Zur Startseite</a>`}),pe("[data-ok]",i)?.addEventListener("click",async a=>{a.currentTarget.disabled=!0;try{await sr({action:"confirm",token:n,here:!1}),i.innerHTML=`${Os}<h1>Best\xE4tigt.</h1><p>Das andere Ger\xE4t \xF6ffnet jetzt das Dashboard. Sie k\xF6nnen dieses Fenster schliessen.</p>`}catch{s("Dieser Link ist abgelaufen. Starten Sie die Anmeldung neu.")}})}function rf(n,e){let t=pe("form[data-scan]",n);t&&(t.domain.value=Lv(e),Gc(t),n.scrollIntoView({block:"center",behavior:Ws?"auto":"smooth"}),(t.domain.value?t.email:t.domain).focus({preventScroll:!0}))}async function W1(n){let e=n.closest("[data-scanbox]"),t=pe(".sc-err",n),i=Lv(n.domain.value),r=n.email.value.trim(),s=d=>{t.textContent=d,t.hidden=!1};if(t.hidden=!0,!G1(i)){s("Bitte eine g\xFCltige Domain eingeben, zum Beispiel firma.ch."),n.domain.focus();return}n.domain.value=i,Gc(n);let a=e.dataset.focus==="mail",o=document.createElement("div");o.className="sc-card",o.setAttribute("aria-live","polite"),o.innerHTML=`<div class="sc-head"><span class="mono">${a?"E-Mail-Schutz-Check":"Schnell-Check von aussen"}</span><b>${ht(i)}</b></div><ol class="sc-steps">${H1.map(d=>`<li><i></i>${d}</li>`).join("")}</ol><p class="sc-note">Das dauert meist weniger als eine halbe Minute.</p>`,n.hidden=!0,e.append(o),o.scrollIntoView({block:"center",behavior:Ws?"auto":"smooth"});let c=null,l=null,h=fetch(V1,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({domain:i,email:r,source:a?"mail-check":"check",tips:!!n.optin?.checked})}).then(async d=>{let f=await d.json().catch(()=>({}));if(!d.ok||!f.ok)throw new Error(f.message||"Die Pr\xFCfung ist gerade nicht erreichbar. Bitte sp\xE4ter erneut versuchen.");c=f}).catch(d=>{l=d instanceof TypeError?new Error("Keine Verbindung zum Pr\xFCfdienst. Bitte die Internetverbindung pr\xFCfen und erneut versuchen."):d}),u=mt(".sc-steps li",o);for(let d=0;d<u.length;d++){u[d].classList.add("run");let f=d===u.length-1,g=performance.now();for(;!(c||l)&&(f||performance.now()-g<1400);)await mv(60);if(l)break;f||await mv(c?160:0),u[d].classList.remove("run"),u[d].classList.add("done")}if(await h,l){o.remove(),n.hidden=!1,s(l.message);return}$s=!0;try{localStorage.setItem("nox-lead","1")}catch{}Jc(),e.innerHTML=`<div class="sc-card sc-done" role="status"><span class="sc-ok" aria-hidden="true"></span><h3>Ihr Bericht ist unterwegs</h3><p>Der Sicherheitsbericht f\xFCr <b>${ht(i)}</b> kommt als PDF an <b>${ht(r)}</b>.</p><p class="sc-note">Nichts angekommen? Schauen Sie nach ein paar Minuten im Spam-Ordner nach.${n.optin?.checked?" F\xFCr die Tipps erhalten Sie eine zweite E-Mail mit einem Link zum Best\xE4tigen.":""}</p><button class="btn btn--g" type="button" data-scan-again>Andere Domain pr\xFCfen</button></div>`,e.firstElementChild.scrollIntoView({block:"center",behavior:Ws?"auto":"smooth"})}function gv(n){if($r===n)return;$r=n,kv(),Bs.innerHTML=Z1[n](),Or(Bs),Bs.classList.remove("fadein"),Bs.offsetWidth,Bs.classList.add("fadein"),ar.classList.add("show"),ar.setAttribute("aria-hidden","false"),of.classList.add("show"),An.classList.add("open");let e=innerHeight-An.getBoundingClientRect().bottom,t=Bs.offsetHeight;ar.classList.toggle("tall",t>e),ar.style.height=Math.min(t,e)+"px",mt("[data-menu]",An).forEach(i=>{let r=i.dataset.menu===n;i.classList.toggle("on",r),i.setAttribute("aria-expanded",r)})}function mi(){$r=null,ar.style.height="0px",ar.classList.remove("show","tall"),ar.setAttribute("aria-hidden","true"),of.classList.remove("show"),Wr.classList.remove("show"),An.classList.remove("open"),sf.setAttribute("aria-expanded","false"),document.body.style.overflow="",mt("[data-menu]",An).forEach(n=>{n.classList.remove("on"),n.setAttribute("aria-expanded","false")})}var pe,mt,fo,Yd,Ws,En,en,af,Bn,rt,Xc,tv,or,co,Qt,c1,so,h1,Qn,u1,vv,nv,d1,f1,p1,Wd,m1,dn,it,Ne,kt,Wc,re,ho,Vr,bv,qc,ao,g1,v1,Br,Vs,uo,Hr,fi,iv,b1,oo,rv,eo,sv,x1,_1,jd,av,y1,S1,M1,ov,w1,E1,xv,_v,A1,yv,lv,cv,$d,T1,Xd,qd,hv,R1,C1,Kd,Sv,Mv,wv,On,lo,uv,Ke,dv,Ev,Av,Qd,L1,Tn,fv,jc,ef,Hs,Di,$c,$s,Jc,Tv,tf,k1,Rv,N1,Us,pi,F1,Kc,z1,pv,sr,qs,Ks,Ur,Gr,nf,Gs,Iv,rr,Os,V1,H1,mv,Lv,G1,Qc,An,ar,Bs,of,Wr,sf,$1,X1,to,no,io,lf,q1,K1,Z1,$r,Zd,Zc,kv,ro,di,ir,zr,Nv=me(()=>{Yg();Jg();n0();r0();h0();x0();Fd();q0();Vc();ev();document.head.insertAdjacentHTML("beforeend",`<style>${A0}${G0}</style>`);pe=(n,e=document)=>e.querySelector(n),mt=(n,e=document)=>[...e.querySelectorAll(n)],fo=typeof window<"u"&&window.NOX_SHELL===!0,Yd=fo?"/img/":"img/",Ws=matchMedia("(prefers-reduced-motion: reduce)").matches,En=t0,en='<span class="ar">\u2192</span>',af='<svg viewBox="0 0 97.7 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg>',Bn=(n,e)=>`<a class="more" href="#${n}">${e} ${en}</a>`,rt=(n,e="",t=!1)=>`<div class="ph photo${t?" dk":""}"><img src="${Yd}${n}.jpg" alt="${e}" loading="lazy" decoding="async"></div>`,Xc=["servers","cables","laptop","desk","binders","library","boardroom","report","vault","towers","devs","valley","corridor","stairs","rain","switch","antenna","pier","tunnel","notebook","archive","atrium","lake"],tv=["office1","office2","atrium","corridor","lake","valley","alps","rain","stairs","pier"],or=n=>{let e=7;for(let t of String(n))e=e*31+t.charCodeAt(0)>>>0;return e},co=(n,e=0)=>Xc[(or(n)+e*5)%Xc.length],Qt=n=>rt(tv[or(n)%tv.length]),c1=(n,e)=>{let t=new Set,i=0;return n.replace(/<img src="img\/([a-z0-9]+)\.jpg" alt="[^"]*"/g,(r,s)=>{if(!t.has(s))return t.add(s),r;let a=s;for(;t.has(a)&&i<80;)a=Xc[(or(e)+i++*7)%Xc.length];return t.add(a),`<img src="img/${a}.jpg" alt=""`})},so=Object.fromEntries(Wt.map(n=>[n.id,n])),h1=Object.fromEntries(ui.map(n=>[n.id,n])),Qn={};Wt.forEach(n=>n.subs.forEach(e=>Qn[e[0]]={p:n,f:e}));u1=Object.fromEntries(Pi.map(n=>[n[0],n])),vv=n=>so[n]?[so[n].icon,so[n].h,so[n].tag,n]:Qn[n]?[Qn[n].p.icon,Qn[n].f[1],Qn[n].f[3],n]:null,nv=(n,e,t=74)=>`<div class="ring" style="width:${t}px;height:${t}px;font-size:${t*.38}px"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" fill="none" stroke="#ececea" stroke-width="3"/><circle cx="18" cy="18" r="16" fill="none" stroke="#0b0d0e" stroke-width="3" stroke-dasharray="${n} 100" pathLength="100"/></svg>${e}</div>`,d1=[["Netzwerk",88],["Web-Anwendung",74],["E-Mail",61,"var(--warn)"],["DNS",92],["Verschl\xFCsselung",85],["Reputation",96]],f1=()=>`<div class="rows">${d1.map(([n,e,t])=>`<div class="row"><span>${n}</span><i style="--v:${e}%${t?`;--c:${t}`:""}"></i><b>${e}</b></div>`).join("")}</div>`,p1=[["h","HOCH","Veralteter VPN-Dienst erreichbar","vpn.arvenwerk.ch \xB7 bekannte Schwachstelle in der erkannten Version. Behebung: Update einspielen, Zugang einschr\xE4nken."],["m","MITTEL","DMARC-Richtlinie nicht durchgesetzt","arvenwerk.ch \xB7 Richtlinie steht auf \xABnone\xBB. Behebung: schrittweise auf \xABquarantine\xBB, dann \xABreject\xBB."],["m","MITTEL","TLS 1.0 noch aktiv","mail.arvenwerk.ch \xB7 veraltetes Protokoll wird angeboten. Behebung: TLS 1.0 und 1.1 abschalten."],["l","TIEF","security.txt fehlt","www.arvenwerk.ch \xB7 keine Kontaktstelle f\xFCr Sicherheitsmeldungen hinterlegt."]],Wd=(n,e)=>`<table class="mt"><tr>${n.map(t=>`<th>${t}</th>`).join("")}</tr>${e.map(t=>`<tr>${t.map(i=>`<td>${Array.isArray(i)?`<i class="dot" style="--c:var(--${i[0]})"></i>${i[1]}`:i}</td>`).join("")}</tr>`).join("")}</table>`,m1={rating:()=>`<h5>Sicherheits-Zusammenfassung</h5><div class="mcard grade">${nv(81,"B")}<div><b>812 <span style="color:var(--soft);font-weight:400">/ 1000</span></b><small>arvenwerk.ch \xB7 6 Kategorien</small></div></div><div class="mcard"><h6>Teilnoten nach Kategorie</h6>${f1()}</div>`,surface:()=>`<h5>Inventar \xB7 14 Hosts</h5><div class="mcard">${Wd(["Host","Typ","Befunde","Status"],[["www.arvenwerk.ch","Web",2,["ok","in Ordnung"]],["mail.arvenwerk.ch","Mail",1,["warn","pr\xFCfen"]],["vpn.arvenwerk.ch","Fernzugang",3,["accent","dringend"]],["alt.arvenwerk.ch","Web",5,["accent","vergessen?"]],["shop.arvenwerk.ch","Web",0,["ok","in Ordnung"]],["api.arvenwerk.ch","API",1,["warn","pr\xFCfen"]],["beispie1-ag.ch","Nachahmung",1,["accent","Marke"]]])}</div>`,vendor:()=>`<h5>Lieferanten nach Bedeutung</h5><div class="mcard"><h6>Note \xD7 Bedeutung f\xFCrs Gesch\xE4ft \xB7 29 Lieferanten</h6><div class="heat"><span class="h"></span><span class="h">KRITISCH</span><span class="h">WICHTIG</span><span class="h">STANDARD</span>${[["A",1,3,6,"rgba(31,157,87,.16)"],["B",2,4,5,"rgba(31,157,87,.08)"],["C",0,3,2,"rgba(224,161,27,.16)"],["D",1,0,1,"rgba(229,56,59,.14)"],["F",1,0,0,"rgba(229,56,59,.3)"]].map(([n,e,t,i,r])=>`<em>Note ${n}</em>${[e,t,i].map(s=>`<span style="background:${s?r:"var(--bg2)"}">${s||"\u2013"}</span>`).join("")}`).join("")}</div></div><div class="ev"><time>Heute</time><span><b>Zahlungsdienstleister</b> \xB7 Note D bei Bedeutung \xABkritisch\xBB</span></div>`,monitor:()=>'<h5>Verlauf \xB7 90 Tage</h5><div class="mcard"><h6>Punktzahl arvenwerk.ch</h6><svg class="spark" viewBox="0 0 300 84" preserveAspectRatio="none"><path d="M0 60 L30 58 60 62 90 44 120 46 150 40 165 66 180 64 210 38 240 30 270 26 300 22 V84 H0Z" fill="rgba(11,13,14,.05)"/><path d="M0 60 L30 58 60 62 90 44 120 46 150 40 165 66 180 64 210 38 240 30 270 26 300 22" fill="none" stroke="#0b0d0e" stroke-width="1.5" vector-effect="non-scaling-stroke"/><circle cx="165" cy="66" r="3.5" fill="#e5383b"/></svg></div><div><div class="ev"><time>Heute</time><span>Zertifikat von <b>shop.</b> l\xE4uft in 14 Tagen ab</span></div><div class="ev"><time>Gestern</time><span>Neuer Host entdeckt: <b>stage.arvenwerk.ch</b></span></div><div class="ev"><time>\u221231 T.</time><span style="color:var(--accent)">Note von B auf C gefallen</span></div></div>',report:()=>`<h5>Vollbericht \xB7 11 Befunde</h5><div class="mcard">${p1.map(([n,e,t])=>`<div class="ev" style="align-items:center"><span class="sev ${n}">${e}</span><span>${t}</span></div>`).join("")}</div><div class="mcard"><h6>N\xE4chster Schritt</h6><span style="color:var(--muted)">VPN-Dienst aktualisieren und Zugang auf bekannte Adressen beschr\xE4nken.</span></div>`,people:()=>`<h5>Genutzte KI-Dienste \xB7 14 erkannt</h5><div class="mcard">${Wd(["Dienst","Nutzer","Daten","Status"],[["KI-Chat (privates Konto)",38,"Kundendaten m\xF6glich",["accent","nicht freigegeben"]],["Code-Assistent",12,"Quellcode",["ok","freigegeben"]],["\xDCbersetzer-Erweiterung",21,"Dokumente",["warn","geduldet"]],["Transkriptions-App",6,"Gespr\xE4che",["accent","nicht freigegeben"]],["Bildgenerator",9,"keine",["ok","freigegeben"]]])}</div><div class="ev"><time>Heute</time><span>Hinweis an <b>38 Mitarbeitende</b>: freigegebene Alternative nutzen</span></div>`,trust:()=>`<h5>Trust Center \xB7 arvenwerk.ch</h5><div class="mcard grade">${nv(81,"B",60)}<div><b>812 <span style="color:var(--soft);font-weight:400">/ 1000</span></b><small>Aussenansicht, t\xE4glich gepr\xFCft</small></div></div><div class="mcard">${Wd(["Nachweis","G\xFCltig bis","Zugang"],[["Sicherheitsrichtlinie","laufend",["ok","\xF6ffentlich"]],["Testbericht 2026","11.2027",["warn","auf Anfrage"]],["Unterauftragnehmer-Liste","laufend",["ok","\xF6ffentlich"]],["Notfallplan","06.2027",["accent","mit NDA"]]])}</div><div class="ev"><time>Heute</time><span>Fragebogen eines <b>Grosskunden</b>: 84 von 96 Antworten vorgeschlagen</span></div>`,flow:()=>`<h5>Regeln \xB7 6 aktiv</h5><div class="mcard">${[["h","HOCH","Befund \u2192 Ticket an IT-Betrieb, Frist 3 Tage"],["m","MITTEL","Befund \u2192 Ticket, Frist 14 Tage"],["l","TIEF","Befund \u2192 Sammelbericht am Monatsende"]].map(([n,e,t])=>`<div class="ev" style="align-items:center"><span class="sev ${n}">${e}</span><span>${t}</span></div>`).join("")}</div><div class="mcard"><h6>Diese Woche</h6><div class="rows"><div class="row"><span>Zugewiesen</span><i style="--v:100%"></i><b>23</b></div><div class="row"><span>Behoben</span><i style="--v:74%;--c:var(--ok)"></i><b>17</b></div><div class="row"><span>Nachgepr\xFCft</span><i style="--v:65%;--c:var(--ok)"></i><b>15</b></div></div></div>`},dn=n=>`<div class="mock"><div class="mock-rail">${af.replace("<svg",'<svg class="ic lg"')}${Wt.map(e=>En(e.icon,"ic"+(e.id===n?" act":""))).join("")}</div><div class="mock-main"><div class="mock-top">Arvenwerk AG <small>arvenwerk.ch</small></div><div class="mock-body">${m1[n]()}</div></div></div>`,it=({crumb:n,icon:e,eyebrow:t,kicker:i,h1:r,h1s:s,desc:a,acts:o=[["check","Kostenlos pr\xFCfen","p"],["demo","Demo buchen","g"]],pic:c,split:l,left:h,form:u=""})=>`
${n?`<div class="subbar"><div class="wrap">${n.map(d=>Array.isArray(d)?`<a href="#${d[0]}">${d[1]}</a><span>\u203A</span>`:`<b>${d}</b>`).join("")}<a class="more" href="#methodik">Methodik ${en}</a></div></div>`:""}
<section class="phero${l?" phs":""}${h?" phl":""}"><div class="wrap"><div class="phead">
  ${t?`<div class="pk">${e?En(e):'<i class="sq"></i>'}<b>${t}</b>${i?`<span>${i}</span>`:""}</div>`:""}
  <h1 class="h-l">${r}${s?` <span class="serif">${s}</span>`:""}</h1>${a?`<p class="lead">${a}</p>`:""}${u}
  ${o.length?`<div class="acts">${o.map(([d,f,g])=>`<a class="btn btn--${g}" href="#${d}">${f}</a>`).join("")}</div>`:""}
</div>${c?`<div class="pmedia reveal">${c}</div>`:""}</div></section>`,Ne=(n,e,t="")=>`<div class="shead reveal"><div><div class="eyebrow">${n}</div><h2 class="h-m">${e}</h2></div>${t?`<p>${t}</p>`:"<span></span>"}</div>`,kt=(n,e=3)=>`<div class="grid3${e===2?" c2":e===4?" c4":""} reveal">${n.map(([t,i,r,s,a])=>`<${s?`a href="#${s}"`:"div"} class="cell">${En(t)}<h3>${i}</h3><p>${r}</p>${s?`<span class="more">${a||"Mehr erfahren"} ${en}</span>`:""}</${s?"a":"div"}>`).join("")}</div>`,Wc=n=>`<div class="faq reveal">${n.map(([e,t])=>`<details><summary>${e}</summary><p>${t}</p></details>`).join("")}</div>`,re=(n,e="sec")=>`<section class="${e}"><div class="wrap">${n}</div></section>`,ho=n=>`<div class="adv-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${n.map((e,t)=>`<div class="reveal" style="--d:${t*.08}s"><h3><span>0${t+1}</span></h3><p style="font-size:17px;color:var(--ink)">${e}</p></div>`).join("")}</div>`,Vr=n=>`<p class="note">${n}</p>`,bv=n=>`<ul>${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,qc='<input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="form-msg" hidden></p>',ao=(n="Gesch\xE4ftliche E-Mail")=>`<label>${n}<input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required></label>`,g1='<label>Domain<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required></label>',v1=(n,e,t,i)=>`<div class="gate locked" data-gate><div class="gate-in" inert>${i}</div><form class="gate-card" data-unlock novalidate>${En("lock")}<h3>${n}</h3><p>${e}</p><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail"><button class="btn btn--p" type="submit">${t}</button><span class="hint">Nur eine E-Mail. Keine Telefonnummer, kein Passwort.</span></form></div><p class="note gate-note" hidden>Vorschau: Die E-Mail-Adresse wird noch nirgends gespeichert. Die Anbindung folgt mit dem Konto-System.</p>`,Br=()=>pe(".strip",jc).outerHTML.replace(' id="marq"',""),Vs=(n,e)=>`<div class="bcards">${n.map(([t,i,r],s)=>`<div class="bcard reveal" style="--d:${s*.08}s"><div class="bpic">${rt(co(e,s))}<span class="chip">${En(t)}${i}</span></div><h3>${i}</h3><p>${r}</p></div>`).join("")}</div>`,uo=n=>{let e=h1[n];return`<div class="scn reveal"><div class="scn-l">${rt(e.photo,"",!0)}<b>${e.name}</b></div><div class="scn-r"><p>${e.card}</p><div class="scn-f"><div><b>Anwendungsfall</b><span>${e.name}</span></div>${Bn(e.id,"L\xF6sung ansehen")}</div></div></div>`},Hr=(n,e,t,i,r)=>`<div class="caprow reveal"><div><h2 class="h-m">${n}${e?` <span>${e}</span>`:""}</h2>${t}${i}</div><div class="cappic">${r}</div></div>`,fi=n=>`<div class="rcards">${n.map(([e,t,i,r,s],a)=>`<a class="rcard reveal" style="--d:${a%3*.08}s" href="#${e}"><div class="rpic">${rt(r)}</div><span class="tag">${t}</span><h3>${i}</h3><span class="more">${s||"\xD6ffnen"} ${en}</span></a>`).join("")}</div>`,iv=[["methodik","Methodik","So entsteht eine Note: Skala, Kategorien, Pr\xFCftiefe.","binders"],["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],["vorlagen","Vorlagen","NDA, Fragebogen und Meldeplan zum Herunterladen.","notebook"],["ki-richtlinie","Generator","In acht Fragen zur eigenen KI-Richtlinie.","laptop"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","library"],["leitfaden","Leitfaden","Ein Lieferanten-Programm Schritt f\xFCr Schritt aufbauen.","archive"],["check","Kostenlos","Der Sicherheitsbericht f\xFCr Ihre Domain, als PDF per E-Mail.","switch"]],b1=(n="")=>fi([0,1,2].map(e=>iv[(or(n)+e*2)%iv.length])),oo=(n="")=>re(Ne("Ressourcen",["Mehr dazu","Zum Weiterlesen","Als N\xE4chstes","Passend dazu"][or(n)%4])+b1(n),"sec rule"),rv=[["Stufe 1","\xD6ffentliche Quellen","DNS-Eintr\xE4ge, Zertifikats-Protokolle und andere frei zug\xE4ngliche Verzeichnisse. Es wird keine Anfrage an Ihre Systeme gestellt.","Ohne Freigabe"],["Stufe 2","Passive Pr\xFCfung","Gew\xF6hnliche Anfragen, wie sie auch ein Browser oder ein Mail-Server stellt. Grundlage der Gratis-Note.","Ohne Freigabe"],["Stufe 3","Aktive Erkennung","Gezielte Suche nach erreichbaren Diensten und bekannten Schwachstellen. Erst nach Verifizierung der Domain.","Nach Verifizierung"],["Stufe 4","Best\xE4tigung","Ein Verdacht wird belegt, ohne die L\xFCcke auszunutzen und ohne Daten abzurufen. Nur mit signierter Freigabe.","Signierte Freigabe"],["Stufe 5","Begleitete Pr\xFCfung","Vertiefte Pr\xFCfung zusammen mit Spezialistinnen und Spezialisten, nach Vertrag und in einem festen Zeitfenster.","Vertrag"]],eo=n=>`<dl class="dl reveal">${n.map(([e,t,i,r])=>`<div><dt>${r?`<span class="mono" style="display:block;margin-bottom:4px">${r}</span>`:""}${e}</dt><dd>${t}</dd>${i?`<span class="tag">${i}</span>`:"<span></span>"}</div>`).join("")}</dl>`,sv=()=>`<div class="scale reveal">${[["A","900\u20131000","Sehr gut"],["B","800\u2013899","Gut"],["C","700\u2013799","Befriedigend"],["D","600\u2013699","Schwach"],["E","500\u2013599","Kritisch"],["F","0\u2013499","Akut"]].map(([n,e,t])=>`<div><b>${n}</b><span>${e}</span><small>${t}</small></div>`).join("")}</div>`,x1=Vr("Diese Seite ist eine Einordnung und keine Rechtsberatung. Welche Pflichten f\xFCr Ihr Unternehmen gelten, kl\xE4rt eine Fachperson."),_1=n=>it({crumb:[["plattform","Plattform"],n.h],icon:n.icon,eyebrow:n.name,kicker:n.subs.slice(0,3).map(e=>e[1]).join(" \xB7 "),h1:n.h1,h1s:n.h1s,desc:n.desc,pic:Qt(n.id)+dn(n.id)})+Br()+re(Ne("Vorteile",`Drei Gr\xFCnde f\xFCr ${n.name}`,n.tag)+Vs(n.feats,n.id),"sec")+re(uo(n.scn),"")+re('<div class="eyebrow reveal">Funktionen</div>'+n.subs.map((e,t)=>Hr(`${e[1]}.`,e[2],`<p>${e[3]}</p>`,Bn(e[0],"Mehr erfahren"),t%2?rt(co(e[0])):Qt(e[0])+dn(e[0]==="monitor"?"monitor":n.id))).join(""),"sec")+re(Ne("So l\xE4uft es ab",`So startet ${n.name}`)+ho(n.steps),"sec rule")+oo(n.id)+re(Ne("H\xE4ufige Fragen",`Fragen zu ${n.name}`)+Wc(n.faq),"sec rule"),jd=["check","search","clock"],av=["search","report","check","clock","layers","flag","shield","bell","monitor","users","lock"],y1=({p:n,f:e})=>{let t=Object.keys(Qn).indexOf(e[0])%3,i=dn(e[0]==="monitor"?"monitor":n.id),r=it({crumb:[["plattform","Plattform"],[n.id,n.h],e[1]],icon:n.icon,eyebrow:n.name,kicker:e[1],h1:e[1],h1s:e[2],desc:e[3],split:t===1,pic:t===1||t===2?rt(co(e[0],4)):Qt(e[0])+i}),s=re(t===0?Ne("Was Sie davon haben",`${e[1]} in drei Punkten`)+Vs(e[4].map((a,o)=>[jd[o],a,""]),e[0]):t===1?`<div class="nsplit reveal"><div class="npic">${Qt(e[0])}${i}</div><div><div class="eyebrow">Im Alltag</div><ol class="nlist">${e[4].map((a,o)=>`<li><span>0${o+1}</span>${a}</li>`).join("")}</ol></div></div>`:Ne("Auf einen Blick",`Das leistet ${e[1]}`)+kt(e[4].map((a,o)=>[jd[o],a,""])),"sec");return r+(t===1?"":Br())+s+(t===0?re(Ne("Ablauf",`Mit ${n.name} in drei Schritten`)+ho(n.steps),"sec rule"):t===2?re(uo(n.scn),""):"")+re(Ne(`Mehr in ${n.name}`,[`Was ${n.name} sonst noch kann`,`Weitere Funktionen von ${n.name}`,`Auch in ${n.name}`][t])+kt(n.subs.filter(a=>a[0]!==e[0]&&St(a[0])).slice(0,6).map(a=>[av[Object.keys(Qn).indexOf(a[0])%av.length],a[1],a[2],a[0]])),"sec rule")},S1=n=>it({crumb:[["loesungen","L\xF6sungen"],n.name],eyebrow:n.name,kicker:"Branche",h1:n.h1,h1s:n.h1s,desc:n.desc,pic:rt(n.photo,n.name)})+Br()+re(Ne("Ausgangslage",`${n.name}: wo es hakt`)+Vs(n.pains,n.id),"sec")+re(uo(n.id),"")+re('<div class="eyebrow reveal">So hilft Nox</div>'+Hr("So hilft Nox",`im Bereich ${n.name}.`,bv(n.helps),Bn("beispielbericht","Bericht-Vorschau ansehen"),Qt(n.id)+dn(n.rel[0])),"sec")+re(Ne("Passende Module",`Der Einstieg f\xFCr ${n.name}`)+kt(n.rel.map(vv)),"sec rule")+oo(n.id),M1=([n,e,t,i,r])=>it({crumb:[["ressourcen","Ressourcen"],"Compliance",e],eyebrow:"Compliance",kicker:t,h1:e,h1s:or(n)%2?"und was Nox dazu beitr\xE4gt.":"und wo Nox Arbeit abnimmt.",desc:i,split:or(n)%3===0,pic:rt(["binders","archive","library","notebook","report","desk"][or(n)%6],"")})+re(Ne("So hilft Nox",`Drei Beitr\xE4ge zu ${e}`)+kt(r.map((s,a)=>[["report","search","shield"][a],s,""]))+`<div style="margin-top:28px">${x1}</div>`,"sec")+re('<div class="eyebrow reveal">Im Produkt</div>'+Hr(`${e} belegen,`,"nicht nur ausf\xFCllen.","<p>Frageb\xF6gen, Nachweise und Befunde liegen an einem Ort. So l\xE4sst sich zeigen, was bereits erf\xFCllt ist und wo noch etwas fehlt.</p>",Bn("fragebogen","Fragebogen-Automatisierung"),Qt(n)+dn("vendor")),"sec")+re(Ne("Passende Funktionen",`Damit arbeiten Sie bei ${e}`)+kt(["fragebogen","sicherheitsprofil","programm"].map(vv)),"sec rule")+re(Ne("Weitere Rahmenwerke",`Neben ${e}`)+kt(tr.filter(s=>s[0]!==n&&St(s[0])).slice(0,8).map(s=>["flag",s[1],s[2],s[0]]),4),"sec rule"),ov=(n,e,t="")=>{let i='<input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail">';return n==="email"?`<form class="pform${t}" novalidate><div class="capture">${i}<button class="btn btn--p" type="submit">${e} ${en}</button></div><span class="hint">Kostenlos. Nur eine E-Mail n\xF6tig.</span>${qc}</form>`:n!=="search"&&t===""?`<div class="scanbox" data-scanbox>${Qc()}</div>`:n!=="search"?`<form class="pform${t}" novalidate data-scan-jump><div class="capture"><input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required aria-label="Domain"><button class="btn btn--p" type="submit">${e} ${en}</button></div><span class="hint">Der Bericht kommt als PDF per E-Mail. Kostenlos, ohne Konto.</span></form>`:`<form class="pform${t}" novalidate data-steps><div class="fstep" data-step="1"><div class="capture">${n==="search"?'<input type="text" name="q" placeholder="Anbieter oder Domain" required aria-label="Anbieter oder Domain">':'<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required aria-label="Domain">'}<button class="btn btn--p" type="submit">${e} ${en}</button></div><span class="hint">Kostenlos. Gepr\xFCft werden nur \xF6ffentlich sichtbare Daten.</span></div><div class="fstep" data-step="2" hidden><span class="psum">Schritt 2 von 2 \xB7 <b data-sum></b> \xB7 <button class="flink" type="button" data-stepback>\xE4ndern</button></span><div class="capture">${i}<button class="btn btn--p" type="submit">Ergebnis anfordern ${en}</button></div><span class="hint">Wohin d\xFCrfen wir das Ergebnis senden? Nur eine E-Mail, kein Passwort.</span></div><input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="form-msg" hidden></p></form>`},w1={check:["Ihr Bericht,","von aussen gepr\xFCft."],"mail-check":["Lassen sich E-Mails","in Ihrem Namen f\xE4lschen?"],webscan:["Was verr\xE4t Ihre Website","jedem Besucher?"],"flaechen-scan":["Was finden Angreifer","\xFCber Ihre Domain?"],"darkweb-scan":["Tauchen Ihre Zugangsdaten","in Datenlecks auf?"],"pqc-check":["Ist Ihre Domain bereit","f\xFCr Post-Quanten-Verschl\xFCsselung?"],sicherheitsberichte:["Wie steht Ihr Anbieter","von aussen da?"]},E1={"ki-richtlinie":"Generator",check:"Note",vorlagen:"Vorlagen",sicherheitsberichte:"Bericht","mail-check":"Check","pqc-check":"Check"},xv=n=>Pi.filter(e=>e[0]!==n&&Fr(e[0])).sort((e,t)=>Ii(e[0])-Ii(t[0])),_v=n=>`<div class="tlgrid">${n.map((e,t)=>{let i=Ii(e[0]);return`<${i?"div":`a href="#${e[0]}"`} class="tlcard reveal${i?" soon":""}" style="--d:${t%3*.06}s"><div class="tl-in"><span class="tk">${E1[e[0]]||"Scanner"}</span><h3>${e[1]}</h3><p>${e[2]}</p></div><div class="tl-foot">${i?"<span>Bald verf\xFCgbar</span>":`<span class="more">Tool \xF6ffnen ${en}</span>`}</div></${i?"div":"a"}>`}).join("")}</div>`,A1=n=>n==="email"?[["E-Mail angeben","Ihre gesch\xE4ftliche Adresse zeigt, um welche Domain es geht."],["Abgleich mit bekannten Lecks","Gepr\xFCft wird, ob Konten Ihrer Domain in bekannten Datenlecks vorkommen. Passw\xF6rter werden nie angezeigt."],["Ergebnis lesen","Sie sehen, was gefunden wurde, was es bedeutet und was als N\xE4chstes zu tun ist."]]:[[n==="search"?"Anbieter eingeben":"Domain eingeben",n==="search"?"Der Name oder die Domain des Anbieters gen\xFCgt.":"Die Hauptdomain gen\xFCgt, zum Beispiel firma.ch. Kein Konto, keine Installation."],["E-Mail angeben","An diese Adresse geht der Bericht. Auf der Website wird kein Ergebnis angezeigt."],["Nox pr\xFCft","Website, Verschl\xFCsselung, E-Mail-Schutz und DNS. Nur \xF6ffentlich Sichtbares, nichts greift in Ihre Systeme ein."],["Bericht lesen","Sie erhalten ein PDF mit Note, Teilnoten und jedem Befund samt Massnahme."]],yv=(n,e)=>{let[t,i]=w1[n[0]]||[n[1],""],r=xv(n[0]).slice(0,3);return it({crumb:[["tools","Tools"],n[1]],icon:n[7],eyebrow:n[1],kicker:"Kostenloses Tool",h1:t,h1s:i,desc:n[3]||n[2],acts:[],form:ov(n[4],n[5]).replace("data-scanbox",n[0]==="mail-check"?'data-scanbox data-focus="mail"':"data-scanbox"),pic:e})+re(`<div class="how reveal"><div><div class="eyebrow">So funktioniert es</div><h2 class="h-m">Von der Eingabe zum Bericht</h2></div><div class="how-steps">${A1(n[4]).map(([s,a],o)=>`<div><h3><span>0${o+1}</span>${s}</h3><p>${a}</p></div>`).join("")}</div></div>`,"sec rule")+re(Ne("Bericht","Das erhalten Sie")+kt(n[6].map((s,a)=>[jd[a],s,""])),"sec rule")+re(`<div class="how reveal" style="align-items:center"><div><div class="eyebrow">${n[1]}</div><h2 class="h-m">Jetzt pr\xFCfen. Kostenlos.</h2></div><div>${ov(n[4],n[5]," left")}</div></div>`,"sec rule")+(r.length?re(Ne("Weitere Tools","Kostenlos ausprobieren")+_v(r),"sec rule"):"")},lv=(n,e)=>`<div class="fpage"><div class="fcard reveal">${n}</div><div class="fside reveal" style="--d:.08s">${e}</div></div>`,cv=n=>`<ul class="ticks">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,$d=n=>`<ul class="klist">${n.map(([e,t])=>`<li><b>${e}</b><span>${t}</span></li>`).join("")}</ul>`,T1="13. Dezember 2026",Xd=(n,e,t="")=>it({eyebrow:"Rechtliches",h1:n,desc:`Stand: ${T1}`,acts:[]})+re(`${t?Vr(t):""}<div class="prose">${e.map(([i,r])=>`<h2>${i}</h2>${r.trimStart().startsWith("<")?r:`<p>${r}</p>`}`).join("")}</div>`,"sec rule"),qd=[{id:"check",n:"Check",tag:"Kostenlos",d:"Der erste Blick: Note und die wichtigsten Befunde f\xFCr eine Domain.",m:"CHF 0",per:"einmal pro Domain",li:["Sicherheitsnote A bis F","Teilnoten in sechs Kategorien","Ausgew\xE4hlte Befunde","Nur eine E-Mail n\xF6tig"],to:"check",cta:"Domain pr\xFCfen",stat:"Vorschau"},{id:"report",n:"Report",tag:"Empfohlener Einstieg",hl:1,d:"Der Vollbericht: alle Befunde mit Beleg, geordnet nach dem, was zuerst zu tun ist.",m:"CHF 290",per:"einmalig pro Domain",li:["Alle Befunde mit Nachweis","Massnahmen nach Risiko geordnet","PDF f\xFCr Gesch\xE4ftsleitung und IT","Eine Nachpr\xFCfung inklusive"],cta:"Report anfragen",stat:"Pilot, auf Anfrage"},{id:"start",n:"Monitor Start",tag:"Abo",d:"Die \xDCberwachung f\xFCr Ihre Domain: t\xE4glich gepr\xFCft, Alarm bei jeder \xC4nderung.",m:"CHF 79",y:"CHF 66",per:"pro Monat",pery:"pro Monat \xB7 CHF 790 im Jahr",li:["T\xE4gliche Neupr\xFCfung","Alarme per E-Mail","Verlauf der Note","Vollbericht jederzeit"],cta:"Auf die Warteliste",stat:"Warteliste"},{id:"plus",n:"Monitor Plus",tag:"Abo",d:"Die eigene Domain und die wichtigsten Lieferanten in einer \xDCbersicht.",m:"CHF 190",y:"CHF 158",per:"pro Monat",pery:"pro Monat \xB7 CHF 1'900 im Jahr",li:["Alles aus Monitor Start","Bis zu 10 Lieferanten \xFCberwachen","Trust Center in der Grundversion"],cta:"Auf die Warteliste",stat:"Warteliste"}],hv=[{id:"programm",n:"Lieferanten-Programm",tag:"Auf Anfrage",d:"F\xFCr Firmen, die viele Lieferanten steuern: Register, Einstufung, Frageb\xF6gen und Berichte an die Gesch\xE4ftsleitung.",m:"ab CHF 6'000",per:"pro Jahr, nach Umfang",li:["25 bis 50 Lieferanten, mehr nach Absprache","Einstufung nach Bedeutung f\xFCrs Gesch\xE4ft","Frageb\xF6gen und Nachweise an einem Ort","Einf\xFChrung gemeinsam mit Ihnen"],cta:"Gespr\xE4ch anfragen"},{id:"pruefung",n:"Begleitete Pr\xFCfung",tag:"In Vorbereitung",d:"Die vertiefte, aktive Pr\xFCfung: mit signierter Freigabe, festem Zeitfenster und Abschlussbericht.",m:"ab CHF 1'500",per:"einmalig, nach Umfang",li:["Nur nach Verifizierung der Domain","Signierte Freigabe mit Umfang und Zeitfenster","Befunde von einer Fachperson gegengepr\xFCft","Abschlussbericht mit Massnahmen"],cta:"Vormerken"}],R1=[["Sicherheitsnote A bis F mit Punktzahl",1,1,1,1],["Teilnoten in sechs Kategorien",1,1,1,1],["Befunde","aus dem Schnell-Check","alle, mit Beleg","alle, mit Beleg","alle, mit Beleg"],["Massnahmen nach Risiko geordnet",1,1,1,1],["Bericht als PDF",1,1,1,1],["Alle Hosts, offene Dienste und bekannte Schwachstellen",0,1,1,1],["Nachpr\xFCfung",0,"eine","t\xE4glich","t\xE4glich"],["Alarme per E-Mail",0,0,1,1],["Verlauf der Note",0,0,1,1],["Lieferanten \xFCberwachen",0,0,0,"bis 10"],["Trust Center",0,0,0,"Grundversion"]],C1=[["Signierte Freigabe und Protokoll","Aktive Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe. Jede Anfrage wird in einem verketteten Protokoll festgehalten.","Gebaut"],["KI-Richtlinien-Generator und Vorlagen","Richtlinie aus acht Antworten, dazu Vorlagen als PDF.","Gebaut"],["Schnell-Check","Pr\xFCfung von DNS, E-Mail-Schutz, HTTPS und Headern. Der Bericht mit Note und Massnahmen kommt als PDF per E-Mail.","Gebaut"],["Vollbericht","Alle Befunde mit Beleg und Behebung, als PDF.","In Arbeit"],["Lieferanten-Portfolio","Lieferanten erfassen, einstufen und \xFCberwachen.","Geplant"],["Trust Center und Schatten-KI","Nachweise bereitstellen, genutzte KI-Dienste sehen.","Geplant"]],Kd=(n="Benachrichtigen")=>`<form class="form" novalidate>${ao()}<button class="btn btn--p" type="submit">${n}</button>${qc}</form>`,Sv=[["ki-richtlinie","Generator","KI-Richtlinie","In acht Fragen zur eigenen Richtlinie, mit Leitfaden und Einf\xFChrungsplan.","policy","Erstellen"],...Object.entries(ja).map(([n,e])=>["vorlage-"+n,"Kostenlos",e.title,e.teaser,n,"Ansehen"])],Mv=n=>`<div class="tgrid">${n.map(([e,t,i,r,s,a],o)=>`<a class="tcard reveal" style="--d:${o%4*.06}s" href="#${e}"><div class="sheet" data-cover="${s}"></div><span class="tag">${t}</span><h3>${i}</h3><p>${r}</p><span class="more">${a} ${en}</span></a>`).join("")}</div>`,wv={phero:it,sec:re,shead:Ne,photo:rt,ic:En,esc:ht,ar:en},On={plattform:()=>it({eyebrow:"Plattform",h1:"Eine Plattform.",h1s:"F\xFCnf Blickwinkel auf Ihr Risiko.",desc:"Nox verbindet Lieferanten, Angriffsfl\xE4che, Mitarbeitende, Vertrauensnachweise und Automatisierung. Alles beruht auf derselben Datengrundlage und derselben Skala.",pic:Qt("plattform")+dn("rating")})+Br()+re(Ne("Produkte","Was zur Plattform geh\xF6rt")+kt([...Wt.map(n=>[n.icon,n.h,n.tag,n.id]),["rating","Sicherheits-Ratings","Die Note von A bis F, auf der alles aufbaut.","ratings"]]),"sec")+re(Ne("Engine","Darunter arbeitet Vesper","Vesper ist die Pr\xFCf-Engine von Nox. Sie sammelt, was \xF6ffentlich sichtbar ist, ordnet es ein und rechnet daraus die Note.")+kt([["search","Signale sammeln","DNS, Zertifikate, offene Dienste und E-Mail-Schutz, aus \xF6ffentlichen Quellen."],["layers","Einordnen","Jeder Fund wird einem Host, einer Kategorie und einer Stufe zugeordnet."],["rating","Gewichten","Dieselben Gewichte f\xFCr alle. Daraus entsteht die Note von A bis F."],["report","Belegen","Zu jedem Punktabzug geh\xF6rt ein Nachweis, den Sie nachpr\xFCfen k\xF6nnen."]],4),"sec rule")+re(uo("finanz"),"")+re(Ne("Grunds\xE4tze","Eine Datengrundlage, vier Grunds\xE4tze")+ho(["Einheitlich: eine Skala f\xFCr Ihre Domain und Ihre Lieferanten.","Laufend: die \xDCberwachung meldet, was sich \xE4ndert.","Umsetzbar: jeder Befund nennt den n\xE4chsten Schritt.","Messbar: der Verlauf zeigt, ob es besser wird."]),"sec rule")+re(Ne("Pr\xFCftiefe","F\xFCnf Stufen, klare Grenzen","Je tiefer die Pr\xFCfung, desto mehr Zustimmung braucht sie. Nox erkennt und belegt L\xFCcken. Ausgenutzt wird nichts.")+eo(rv.map(([n,e,t,i])=>[e,t,i,n])),"sec rule")+re('<div class="eyebrow reveal">Freigabe</div>'+Hr("Aktive Pr\xFCfungen","nur mit Unterschrift.",`<p>Bevor Nox aktiv pr\xFCft, liegt eine signierte Freigabe vor. Sie ist an Ihre Domain gebunden und l\xE4sst sich nicht nachtr\xE4glich \xE4ndern.</p>${bv(["Umfang, Stufe und Zeitfenster sind festgelegt","Kryptografisch signiert und \xFCberpr\xFCfbar","Jede Anfrage steht in einem manipulationssicheren Protokoll"])}`,Bn("sicherheit","Sicherheit bei Nox"),rt("vault","Gesicherte T\xFCr in einem Technikraum")),"sec rule")+oo("r1"),berichte:()=>it({crumb:[["plattform","Plattform"],"Berichte"],icon:"report",eyebrow:"Berichte",kicker:"F\xFCr Gesch\xE4ftsleitung, IT und Pr\xFCfer",h1:"Vom Befund",h1s:"zur Behebung.",desc:"Der Vollbericht zeigt alle Befunde, ordnet sie nach Risiko und sagt, was als N\xE4chstes zu tun ist. Verst\xE4ndlich f\xFCr die Gesch\xE4ftsleitung, genau genug f\xFCr die IT.",pic:Qt("berichte")+dn("report")})+Br()+re(Ne("Vorteile","Ein Bericht, drei Lesergruppen")+Vs([["report","Beleg je Befund","Was wurde wo gesehen, und warum ist es ein Risiko? Jeder Eintrag l\xE4sst sich nachpr\xFCfen."],["check","Reihenfolge nach Risiko","Zuerst, was am meisten bringt. Mit einem klaren Schritt zur Behebung."],["shield","Als PDF","Zusammenfassung f\xFCr die Gesch\xE4ftsleitung, Details f\xFCr die IT, Nachweis f\xFCr Versicherung und Pr\xFCfer."]],"berichte"),"sec")+re(Ne("Ansehen","Sehen, was Sie erhalten")+fi([["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Bericht zum Durchbl\xE4ttern.","report"],["programm","Lieferanten","Portfolio-Berichte f\xFCr Ihr Lieferanten-Programm.","boardroom"],["methodik","Methodik","So werden Befunde gewichtet.","binders"]]),"sec rule"),ratings:()=>it({crumb:[["plattform","Plattform"],"Sicherheits-Ratings"],icon:"rating",eyebrow:"Sicherheits-Ratings",kicker:"A bis F \xB7 sechs Kategorien \xB7 0 bis 1000 Punkte",h1:"Eine Note,",h1s:"die man nachrechnen kann.",desc:"Das Nox-Rating fasst zusammen, wie eine Organisation von aussen dasteht. Sechs Kategorien, eine Skala von A bis F, jeder Punkt mit Beleg.",pic:Qt("ratings")+dn("rating")})+Br()+re(Ne("Skala","Von A bis F","Die Punktzahl reicht von 0 bis 1000. Jede Note deckt einen festen Bereich ab.")+sv(),"sec")+re(Ne("Vorteile","Warum eine Note hilft")+Vs([["rating","Sechs Kategorien","Netzwerk, Web-Anwendung, E-Mail, DNS, Verschl\xFCsselung und Reputation. Jede erh\xE4lt eine eigene Teilnote."],["search","Nachvollziehbar","Hinter jedem Punktabzug steht ein Befund mit Nachweis. Keine Blackbox."],["layers","Vergleichbar","Dieselbe Methodik f\xFCr Ihre Domain, Ihre Lieferanten und Ihre Kunden."]],"ratings"),"sec rule")+re(Ne("Umfang","Was in die Note z\xE4hlt")+kt([["check","Z\xE4hlt","Was von aussen sichtbar ist: erreichbare Dienste, Zertifikate, E-Mail-Schutz, DNS, Web-Header und Eintr\xE4ge auf Sperrlisten."],["eye","Z\xE4hlt nicht","Interne Systeme, Gr\xF6sse und Branche des Unternehmens und alles, was nur mit Zugriff sichtbar w\xE4re."]],2),"sec rule")+re(Ne("Fairness","So bleibt die Note fair")+kt([["rating","Gleiche Gewichte","F\xFCr jede Organisation gelten dieselben Kategorien und Gewichte."],["report","Beleg je Abzug","Kein Punktabzug ohne Befund, den Sie selbst nachpr\xFCfen k\xF6nnen."],["mail","Einspruch m\xF6glich","Stimmt ein Befund nicht, wird er nachgepr\xFCft und bei Bedarf korrigiert."]]),"sec rule")+oo("r2"),services:()=>it({crumb:[["plattform","Plattform"],"Services"],eyebrow:"Services",h1:"Wenn es mehr braucht",h1s:"als eine Plattform.",desc:"Manche Aufgaben brauchen Menschen. Nox arbeitet daf\xFCr mit Spezialistinnen und Spezialisten zusammen.",acts:[["kontakt","Anfrage stellen","p"]],pic:rt("boardroom","Besprechungsraum")})+re(kt([["shield","Begleitete Pr\xFCfung","Vertiefte Sicherheitspr\xFCfung mit signierter Freigabe, festem Zeitfenster und Abschlussbericht."],["layers","Einf\xFChrung","Wir richten Inventar, Lieferanten-Portfolio und Regeln gemeinsam mit Ihnen ein."],["vendor","Lieferantenpr\xFCfung im Auftrag","Wir \xFCbernehmen die Bewertung Ihrer wichtigsten Dienstleister und berichten das Ergebnis."]]),"sec"),"release-notes":()=>it({crumb:[["plattform","Plattform"],"Release Notes"],eyebrow:"Release Notes",h1:"Was gebaut ist.",h1s:"Und was als N\xE4chstes kommt.",desc:"Nox ist im Aufbau. Hier steht offen, was fertig ist, woran gearbeitet wird und was geplant ist.",acts:[]})+re(eo([["Signierte Freigabe und Protokoll","Aktive Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe. Jede Anfrage wird in einem verketteten Protokoll festgehalten.","Gebaut"],["Schnell-Check","Pr\xFCfung von DNS, E-Mail-Schutz, HTTPS und Headern. Der Bericht mit Note und Massnahmen kommt als PDF per E-Mail.","Gebaut"],["Vollbericht","Alle Befunde mit Beleg und Behebung, als PDF.","In Arbeit"],["Lieferanten-Portfolio","Lieferanten erfassen, einstufen und \xFCberwachen.","Geplant"],["Trust Center und Fragebogen-KI","Nachweise bereitstellen und Frageb\xF6gen schneller beantworten.","Geplant"],["Schatten-KI-\xDCberwachung","\xDCbersicht der genutzten KI-Dienste samt Richtlinie.","Geplant"],["Integrationen","Anbindung an Ticket-Systeme, Chat und SIEM.","Geplant"]]),""),touren:()=>it({crumb:[["plattform","Plattform"],"Touren"],eyebrow:"Touren",h1:"Nox ansehen,",h1s:"ohne Termin.",desc:"Klicken Sie sich durch die Produkte. Gef\xFChrte Touren folgen; bis dahin zeigt jede Produktseite, wie es aussieht.",acts:[["demo","Lieber eine Demo","p"]]})+re(fi(Wt.map(n=>[n.id,n.name,n.tag,n.bg,"Ansehen"])),""),loesungen:()=>it({eyebrow:"L\xF6sungen",h1:"F\xFCr Ihre Branche.",h1s:"F\xFCr Ihre Fragen.",desc:"Jede Organisation hat eine Aussenseite. Was daran wichtig ist, h\xE4ngt davon ab, was Sie tun und wer danach fragt.",pic:rt("towers","B\xFCrot\xFCrme in der D\xE4mmerung")})+re(Ne("Schwerpunkt","KI sicher einsetzen")+fi([["ki-sicherheit","KI-Sicherheitszentrum","Schatten-KI erkennen, Regeln setzen, Lieferanten pr\xFCfen.","laptop"],["leitfaden","Leitfaden","Lieferanten-Risiko von Grund auf: in sechs Kapiteln.","library"],["ki-richtlinie","Tool","KI-Richtlinie in f\xFCnf Minuten erstellen.","desk"]]),"sec")+re(Ne("Branchen","Wo Nox eingesetzt wird")+fi(ui.map(n=>[n.id,"Branche",n.name+": "+n.short,n.photo,"L\xF6sung ansehen"])),"sec rule"),"ki-sicherheit":()=>it({crumb:[["loesungen","L\xF6sungen"],"KI-Sicherheitszentrum"],icon:"users",eyebrow:"KI-Sicherheitszentrum",kicker:"Schatten-KI \xB7 Richtlinien \xB7 Lieferanten",h1:"KI nutzen,",h1s:"ohne die Kontrolle abzugeben.",desc:"Mitarbeitende nutzen KI-Dienste l\xE4ngst. Die Frage ist, ob Sie wissen welche, mit welchen Daten, und ob Ihre Lieferanten es genauso halten.",acts:[["ki-richtlinie","KI-Richtlinie erstellen","p"],["demo","Demo buchen","g"]],pic:Qt("ki")+dn("people")})+Br()+re(Ne("Drei Schritte","Von der \xDCbersicht zur Regel")+Vs([["search","Schatten-KI erkennen","Welche KI-Dienste sind im Einsatz, von wem, und mit welchen Daten?"],["flag","Regeln setzen","Eine Richtlinie in klarer Sprache, der Mitarbeitende zustimmen."],["vendor","Lieferanten pr\xFCfen","Wie gehen Ihre Dienstleister mit KI und Ihren Daten um?"]],"ki"),"sec")+re('<div class="eyebrow reveal">Funktionen</div>'+["schatten-ki","richtlinien","hinweise","ki-pruefung"].map((n,e)=>{let t=Qn[n].f;return Hr(`${t[1]}.`,t[2],`<p>${t[3]}</p>`,Bn(n,"Mehr erfahren"),e%2?rt(co(n)):Qt(n)+dn(Qn[n].p.id))}).join(""),"sec")+re(Ne("Kostenloses Tool","Sofort loslegen")+fi([["ki-richtlinie","Tool","KI-Richtlinien-Generator: eine Richtlinie in f\xFCnf Minuten.","desk"],["vorlagen","Vorlagen","Vorlagen f\xFCr Richtlinien und Frageb\xF6gen.","binders"],["glossar","Glossar","Was Schatten-KI bedeutet, kurz erkl\xE4rt.","library"]]),"sec rule"),leitfaden:()=>it({crumb:[["loesungen","L\xF6sungen"],"Leitfaden Lieferanten-Risiko"],eyebrow:"Leitfaden",h1:"Lieferanten-Risiko,",h1s:"von Grund auf.",desc:"Sechs Kapitel, die zeigen, wie man ein Lieferanten-Programm aufbaut: vom ersten Register bis zum Bericht an die Gesch\xE4ftsleitung.",pic:rt("library","B\xFCcherregale in einem Lesesaal")})+re(kt([["search","1 \xB7 Grundlagen","Was Lieferanten-Risiko ist und warum Kunden und Aufsicht danach fragen.","glossar","Zum Glossar"],["layers","2 \xB7 Erfassen","Ein vollst\xE4ndiges Register ist der Anfang von allem.","onboarding"],["flag","3 \xB7 Einstufen","Nicht jeder Lieferant ist gleich wichtig. So stufen Sie ein.","bewertungen"],["mail","4 \xB7 Befragen","Frageb\xF6gen gezielt einsetzen und Antworten gegenpr\xFCfen.","fragebogen"],["monitor","5 \xB7 \xDCberwachen","Eine Pr\xFCfung ist eine Momentaufnahme. \xDCberwachung schliesst die L\xFCcke.","monitor"],["report","6 \xB7 Berichten","Was die Gesch\xE4ftsleitung wissen muss, auf einer Seite.","programm"]]),"sec")+oo("r3"),preise:()=>{let n=`<div class="price">${qd.map(e=>`<div class="plan${e.hl?" hl":""}"><span class="tag">${e.tag}</span><h3>${e.n}</h3><p>${e.d}</p><div><div class="amt"${e.y?` data-m="${e.m}" data-y="${e.y}"`:""}>${e.m}</div><div class="per"${e.y?` data-m="${e.per}" data-y="${e.pery}"`:""}>${e.per}</div></div><ul>${e.li.map(t=>`<li>${t}</li>`).join("")}</ul><a class="btn btn--${e.hl?"g":"p"}" href="#${e.to||"anfrage"}"${e.to?"":` data-plan="${e.id}"`}>${e.cta}</a><span class="pstat">${e.stat}</span></div>`).join("")}</div>
      <div class="xplans">${hv.map(e=>`<div class="xplan reveal"><div><span class="tag">${e.tag}</span><h3>${e.n}</h3><p>${e.d}</p><div class="amt">${e.m}</div><div class="per">${e.per}</div><a class="btn btn--p" href="#anfrage" data-plan="${e.id}">${e.cta}</a></div>${cv(e.li)}</div>`).join("")}</div>
      <div class="pilot reveal"><div><b>Pilotprogramm: Die ersten zehn Kunden zahlen die H\xE4lfte.</b><p>Im Gegenzug bitten wir um eine ehrliche R\xFCckmeldung und, wenn Sie zufrieden sind, um eine Referenz.</p></div><a class="btn btn--p" href="#anfrage" data-plan="report">Pilotplatz anfragen</a></div>
      <div style="margin-top:22px">${Vr("Preise in CHF. Nox ist nicht mehrwertsteuerpflichtig, es wird keine MWST erhoben. Bestellungen laufen vorerst \xFCber eine Anfrage; verbindlich wird es erst mit unserer Best\xE4tigung.")}</div>`;return it({eyebrow:"Preise",h1:"Gratis starten.",h1s:"Zahlen, wenn es sich lohnt.",desc:"Der Schnell-Check f\xFCr Ihre Domain kostet nichts. Den Vollbericht kaufen Sie einmal, die \xDCberwachung l\xE4uft im Abo.",acts:[],form:'<div class="bill" role="group" aria-label="Zahlweise"><button type="button" class="on" data-bill="m">Monatlich</button><button type="button" data-bill="y">J\xE4hrlich <small>2 Monate geschenkt</small></button></div>'})+re(St("preise-sperre")?v1("Preise ansehen","Gesch\xE4ftliche E-Mail angeben und alle Pl\xE4ne mit Preisen sofort sehen.","Preise freischalten",n):n,"sec--form")+re(Ne("Auswahl","Welches Angebot passt?")+kt([["rating","Sie wollen wissen, wo Sie stehen","Der Check liefert Note, Teilnoten und Befunde als PDF per E-Mail. Kostenlos, ohne Konto.","check","Domain pr\xFCfen"],["report","Sie m\xFCssen etwas vorlegen","Der Report belegt jeden Befund und ordnet die Massnahmen: f\xFCr Kunden, Versicherung oder Gesch\xE4ftsleitung.","anfrage","Report anfragen"],["bell","Sie wollen nichts verpassen","Monitor pr\xFCft t\xE4glich und meldet, was sich \xE4ndert, bei Ihnen und bei Ihren Lieferanten.","anfrage","Vormerken"]]),"sec rule")+re(Ne("Vergleich","Was in welchem Angebot steckt")+`<div class="cmpw reveal"><table class="cmp"><thead><tr><th></th>${qd.map(e=>`<th>${e.n}</th>`).join("")}</tr></thead><tbody>${R1.map(([e,...t])=>`<tr><td>${e}</td>${t.map(i=>`<td${i?"":' class="no"'}>${i===1?En("check"):i||"\u2013"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`,"sec rule")+re(Ne("Ablauf","Von der Anfrage zum Ergebnis")+ho(["Anfrage stellen: Angebot w\xE4hlen, Domain und E-Mail angeben.","Domain best\xE4tigen: n\xF6tig f\xFCr alles, was \xFCber \xF6ffentlich Sichtbares hinausgeht.","Nox pr\xFCft von aussen, im vereinbarten Umfang.","Ergebnis: der Bericht als PDF oder der Zugang zur \xDCberwachung."]),"sec rule")+re(Ne("Fragen zu den Preisen","Kurz beantwortet")+Wc([["Warum ist der Check gratis?","Weil die Note auf \xF6ffentlich sichtbaren Daten beruht und Ihnen zeigen soll, ob sich ein genauerer Blick lohnt."],["Was unterscheidet Check und Report?","Der Check pr\xFCft, was von aussen ohne Freigabe sichtbar ist, und kommt als PDF per E-Mail. Der Report geht tiefer: alle Hosts, offene Dienste und bekannte Schwachstellen, jeder Befund mit Beleg."],["Monitor Start oder Monitor Plus?","Start \xFCberwacht Ihre eigene Domain. Plus nimmt bis zu zehn Lieferanten dazu und bringt das Trust Center in der Grundversion mit."],["Was ist das Pilotprogramm?","Die ersten zehn Kunden zahlen die H\xE4lfte des Listenpreises. Daf\xFCr bitten wir um eine ehrliche R\xFCckmeldung und, wenn Sie zufrieden sind, um eine Referenz."],["Kann ich schon bestellen?","Noch nicht verbindlich. Nox ist im Aufbau: \xDCber die Anfrage merken Sie sich vor, und wir melden uns, sobald wir liefern k\xF6nnen."],["Kann ich monatlich k\xFCndigen?","Die Vertragsbedingungen werden mit dem Start der \xDCberwachung festgelegt und vor Vertragsschluss offengelegt."]]),"sec rule")},anfrage:()=>it({crumb:[["preise","Preise"],"Anfrage"],eyebrow:"Anfrage",h1:"Angebot w\xE4hlen,",h1s:"Domain angeben.",desc:"Eine Anfrage ist unverbindlich und kostet nichts.",acts:[]})+re(lv(`<form class="form" novalidate><label>Angebot<select name="plan">${[...qd.slice(1),...hv].map(n=>`<option value="${n.id}">${n.n} \xB7 ${n.m}${n.y?" pro Monat":""}</option>`).join("")}</select></label>${g1}${ao()}<label>Was sollen wir wissen? <span class="hint">optional</span><textarea name="msg"></textarea></label><button class="btn btn--p" type="submit">Anfrage senden</button><span class="hint">Nur Domain und E-Mail. Keine Telefonnummer, keine Zahlungsdaten.</span>${qc}</form>`,`<div class="eyebrow">So geht es weiter</div>${$d([["Report","Sie nennen die Domain. Der Bericht kommt als PDF."],["Monitor","Sie stehen auf der Warteliste und erfahren zuerst, wenn die \xDCberwachung startet."],["Programm","Ein Gespr\xE4ch \xFCber Umfang, Lieferanten und Einf\xFChrung."],["Pilotpreis","Die ersten zehn Kunden zahlen die H\xE4lfte."]])}`),"sec--form"),ressourcen:()=>it({eyebrow:"Ressourcen",h1:"E-Books, Berichte",h1s:"und mehr.",desc:"Leitf\xE4den, Vorlagen und Hintergr\xFCnde zu Cybersicherheit und Lieferanten-Risiko.",acts:[]})+re(fi([["methodik","Methodik","So entsteht eine Nox-Note: Skala, Kategorien, Pr\xFCftiefe.","binders"],["beispielbericht","Bericht","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],["leitfaden","Leitfaden","Lieferanten-Risiko von Grund auf, in sechs Kapiteln.","library"],["ki-sicherheit","KI","KI sicher einsetzen: Schatten-KI, Regeln, Lieferanten.","laptop"],["vorlagen","Vorlagen","Frageb\xF6gen und Richtlinien zum Anpassen.","desk"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","boardroom"]]),"")+re(Ne("Compliance","Rahmenwerke im \xDCberblick")+kt(tr.filter(n=>St(n[0])).map(n=>["flag",n[1],n[2],n[0]]),4),"sec rule"),blog:()=>it({crumb:[["ressourcen","Ressourcen"],"Blog"],eyebrow:"Blog",h1:"Hintergr\xFCnde",h1s:"und Anleitungen.",desc:"Aktuelle Themen der Cybersicherheit, verst\xE4ndlich erkl\xE4rt. Die ersten Beitr\xE4ge sind in Arbeit.",acts:[]})+re(fi([["blog","In Arbeit","Was eine Sicherheitsnote aussagt und was nicht","report","Folgt"],["blog","In Arbeit","DMARC in f\xFCnf Schritten durchsetzen","servers","Folgt"],["blog","In Arbeit","Lieferanten pr\xFCfen ohne Fragebogen-Flut","port","Folgt"],["blog","In Arbeit","Schatten-KI: Was Mitarbeitende wirklich nutzen","laptop","Folgt"],["blog","In Arbeit","NIS2 und die Lieferkette: Was Schweizer Zulieferer wissen m\xFCssen","cnc","Folgt"],["blog","In Arbeit","Ein Trust Center in einem Nachmittag aufsetzen","desk","Folgt"]]),"")+re(Ne("Auf dem Laufenden bleiben","Neue Beitr\xE4ge per E-Mail")+Kd("Abonnieren"),"sec rule"),labs:()=>it({crumb:[["ressourcen","Ressourcen"],"Labs"],eyebrow:"Nox Labs",h1:"Auswertungen",h1s:"und Sicherheitsforschung.",desc:"Was sich aus vielen Aussenansichten lernen l\xE4sst. Die ersten Auswertungen sind in Arbeit.",acts:[],pic:rt("servers","Gang zwischen Serverschr\xE4nken")})+re(fi([["labs","In Arbeit","Wie gut sind Schweizer KMU-Domains gegen gef\xE4lschte Absender gesch\xFCtzt?","cables","Folgt"],["labs","In Arbeit","Vergessene Subdomains: eine Auswertung","vault","Folgt"],["labs","In Arbeit","Post-Quanten-Verschl\xFCsselung im DACH-Raum: Stand der Umstellung","devs","Folgt"]]),"sec"),glossar:()=>it({crumb:[["ressourcen","Ressourcen"],"Glossar"],eyebrow:"Glossar",h1:"Begriffe,",h1s:"kurz erkl\xE4rt.",desc:"Die wichtigsten W\xF6rter aus einem Nox-Bericht.",acts:[]})+re(eo(jg),""),events:()=>it({crumb:[["ressourcen","Ressourcen"],"Events"],eyebrow:"Events",h1:"Webinare",h1s:"und Veranstaltungen.",desc:"Das erste Nox-Webinar ist in Planung: die eigene Aussenansicht in 30 Minuten verstehen. Der Termin folgt.",acts:[],pic:rt("stage","Leere B\xFChne mit Stuhlreihen")})+re(Ne("Vormerken","Wir melden uns, sobald der Termin steht")+Kd("Vormerken"),"sec"),methodik:()=>it({crumb:[["ressourcen","Ressourcen"],"Methodik"],eyebrow:"Methodik",h1:"So entsteht",h1s:"eine Nox-Note.",desc:"Eine Note ist nur so viel wert wie ihre Herleitung. Deshalb legen wir offen, was gepr\xFCft wird, wie gewichtet wird und wo die Grenzen liegen.",acts:[]})+re(Ne("Skala","Von A bis F","Die Punktzahl reicht von 0 bis 1000. Jede Note deckt einen festen Bereich ab.")+sv()+`<div style="margin-top:22px">${Vr("Skala und Gewichtung sind ein Entwurf und werden vor dem Start mit Fachpersonen \xFCberpr\xFCft.")}</div>`,"sec rule")+re(Ne("Kategorien","Sechs Bereiche, eine Note","Jede Pr\xFCfung hat ein Gewicht nach ihrer Bedeutung. Der Vollbericht erg\xE4nzt offene Dienste, Schwachstellen und Reputation.")+kt([["surface","Website-Sicherheit","Sicherheits-Header und Cookies: Schutz vor eingeschleusten Skripten und Clickjacking."],["lock","Verschl\xFCsselung","Zertifikat, Weiterleitung auf HTTPS, HSTS und die www-Adresse."],["mail","E-Mail","SPF, DKIM und DMARC: Schutz vor gef\xE4lschten Absendern."],["layers","DNS","DNSSEC, erlaubte Zertifizierungsstellen und Nameserver."],["search","Offenlegung","Dateilisten und ein Kontakt f\xFCr Sicherheitsmeldungen."],["flag","Software","Verratene Versionen und Software ohne Sicherheitsupdates."]]),"sec rule")+re(Ne("Pr\xFCftiefe","F\xFCnf Stufen","Die Gratis-Note nutzt nur die Stufen 1 und 2.")+eo(rv.map(([n,e,t,i])=>[e,t,i,n])),"sec rule")+re(Ne("Grenzen","Was eine Aussenansicht nicht zeigt")+kt([["search","Keine Innensicht","Interne Massnahmen wie Schulungen, Backups oder Zugriffsrechte sind von aussen nicht sichtbar."],["clock","Momentaufnahme","Eine Note beschreibt den Stand zum Pr\xFCfzeitpunkt. Deshalb gibt es die \xDCberwachung."],["mail","Einspruch m\xF6glich","Trifft ein Befund nicht zu, l\xE4sst er sich begr\xFCndet beanstanden und wird neu bewertet."]]),"sec rule"),bericht:J0,ergebnis:()=>`<section class="sec" style="padding-top:clamp(36px,5vw,64px)"><div class="wrap"><div class="phead" style="text-align:left;margin:0 0 6px"><div class="pk"><i class="sq"></i><b>Sicherheitsbericht</b></div><h1 class="h-l">Berichte kommen per E-Mail</h1><p style="max-width:620px;margin:14px 0 0;color:var(--body)">Auf der Website zeigen wir keine Ergebnisse mehr an. Sie erhalten den vollst\xE4ndigen Bericht als PDF. Geben Sie Domain und E-Mail an, dann schicken wir Ihnen den aktuellen Stand.</p></div><div class="scanbox" data-scanbox style="margin-left:0">${Qc()}</div></div></section>`,beispielbericht:()=>it({crumb:[["ressourcen","Ressourcen"],"Bericht-Vorschau"],eyebrow:"Bericht-Vorschau",h1:"So sieht",h1s:"ein Bericht aus.",desc:"Note, Bereiche, Massnahmenplan und jede Pr\xFCfung mit Befund, Erkl\xE4rung und Massnahme. Genau so erhalten Sie den Bericht f\xFCr Ihre Domain, als PDF.",acts:[["check","Eigene Domain pr\xFCfen","p"]]})+re(`<div class="dview" data-doc="bericht"></div><div style="margin-top:22px">${Vr("Arvenwerk AG ist eine Demo-Firma. Der Bericht f\xFCr Ihre Domain entsteht aus dem Schnell-Check, hat denselben Aufbau und kommt als PDF per E-Mail.")}</div>`,"sec--form"),tools:()=>it({eyebrow:"Kostenlose Tools",left:!0,h1:"Kostenlose Tools",h1s:"f\xFCr Ihre Sicherheit.",desc:`Den Sicherheitsbericht f\xFCr die eigene Domain anfordern, den E-Mail-Schutz pr\xFCfen, eine KI-Richtlinie erstellen oder Vorlagen herunterladen. ${Pi.filter(n=>St(n[0])).length} Tools stehen bereit, weitere folgen.`,acts:[]})+re(_v(xv("")),"sec--form"),check:()=>yv(u1.check,Qt("check")+'<div class="pm-ex">Beispiel aus einem Bericht \xB7 Arvenwerk AG ist eine erfundene Firma</div>'+dn("rating")),vorlagen:()=>it({crumb:[["tools","Tools"],"Vorlagen"],icon:"book",eyebrow:"Vorlagen",h1:"Vorlagen,",h1s:"die Arbeit abnehmen.",desc:"Kostenlose Vorlagen f\xFCr Risiko- und Compliance-Arbeit, alle im gleichen, klaren Aufbau. Ansehen, freischalten und als PDF herunterladen.",acts:[]})+re(Mv(Sv),"")+re(Ne("In Arbeit","Was als N\xE4chstes kommt")+kt([["layers","Lieferanten-Register","Alle Lieferanten mit Stufe, Vertrag und Ansprechperson, als Tabelle."],["flag","Formular f\xFCr Ausnahmen","Befristete Ausnahmen sauber begr\xFCnden und freigeben."],["search","Checkliste Aussenpr\xFCfung","Was vor einer Pr\xFCfung von aussen zu kl\xE4ren ist."]])+`<div style="margin-top:36px">${Kd()}</div>`,"sec rule"),kunden:()=>it({eyebrow:"Kunden",h1:"Teams wie Ihres.",h1s:"Bald mit Namen.",desc:"Nox startet mit Pilotkunden. Bis ihre Geschichten hier stehen, zeigen Szenarien, wof\xFCr Nox gedacht ist.",acts:[["demo","Pilotkunde werden","p"],["loesungen","Alle L\xF6sungen","g"]],pic:rt("boardroom","Besprechungsraum")})+re(ui.slice(0,4).map(n=>uo(n.id)).join('<div style="height:8px"></div>'),"sec"),partner:()=>it({crumb:[["ueber-uns","Unternehmen"],"Partner"],eyebrow:"Partner",h1:"Mit Nox",h1s:"mehr anbieten.",desc:"F\xFCr alle, die Unternehmen in Sicherheitsfragen begleiten: Nox liefert die Aussenansicht, Sie die Beratung.",acts:[["kontakt","Partner werden","p"]],pic:rt("partner","Zwei H\xE4nde beim Handschlag")})+re(kt([["globe","IT-Dienstleister","\xDCberwachen Sie die Domains Ihrer Kunden und bringen Sie den Bericht ins Jahresgespr\xE4ch mit."],["report","Treuh\xE4nder & Berater","Geben Sie Mandanten eine Einsch\xE4tzung ihrer Aussenwirkung, als Teil Ihrer Beratung."],["shield","Versicherungsbroker","Bereiten Sie Antr\xE4ge f\xFCr Cyberversicherungen mit einer Aussenansicht vor."]]),"sec"),"ueber-uns":()=>it({eyebrow:"\xDCber uns",h1:"Sicherheit sichtbar machen.",h1s:"F\xFCr alle, nicht nur f\xFCr Konzerne.",desc:"Nox entsteht in der Schweiz. F\xFCr Unternehmen im DACH-Raum, die wissen wollen, wie sie von aussen dastehen, ohne daf\xFCr ein Sicherheitsteam aufzubauen.",acts:[["kontakt","Kontakt aufnehmen","p"],["karriere","Mitbauen","g"]],pic:rt("about-1","Arbeitsplatz am Abend mit Blick auf ein Tal")})+re(`<div class="mission reveal"><div><div class="eyebrow">Unsere Mission</div><h2 class="h-l">Jedes Unternehmen soll wissen, was Angreifer \xFCber es sehen.</h2></div><div><p>Grosse Konzerne haben Sicherheitsteams, Scanner und Berater. Die meisten KMU haben nichts davon und sind trotzdem Ziel derselben Angriffe. Nox schliesst diese L\xFCcke: Wir pr\xFCfen von aussen, was \xF6ffentlich sichtbar ist, und \xFCbersetzen es in eine Note, die jede Gesch\xE4ftsleitung versteht.</p><p>Jeder Befund kommt mit Beleg und einer konkreten Massnahme. Keine Panikmache, kein Fachjargon, sondern eine klare Antwort auf die Frage: Wo stehen wir, und was tun wir als N\xE4chstes?</p></div></div>
      <div class="mosaic reveal">${rt("about-3","Kleines B\xFCro mit Holzbalken und Whiteboard")}${rt("about-2","H\xE4nde auf einer Laptop-Tastatur neben einem Sicherheitsbericht")}${rt("about-5","Netzwerkschrank mit sauber gef\xFChrten Kabeln")}</div>`,"sec")+re(Ne("Werte","Woran wir uns halten","Diese Grunds\xE4tze gelten f\xFCr jede Pr\xFCfung, jeden Bericht und jede Antwort.")+`<div class="vgrid">${[["search","Nachvollziehbar","Jede Note l\xE4sst sich bis zum einzelnen Befund zur\xFCckverfolgen. Die Methodik ist \xF6ffentlich."],["shield","Erkennen, nicht eindringen","Wir belegen, dass eine L\xFCcke besteht. Wir nutzen sie nicht aus und rufen keine Daten ab."],["lock","Zur\xFCckhaltend mit Daten","Was wir nicht brauchen, erheben wir nicht. F\xFCr einen Bericht gen\xFCgen Domain und E-Mail-Adresse."],["book","Klartext","Befunde so beschrieben, dass auch die Gesch\xE4ftsleitung entscheiden kann, nicht nur die IT."],["flag","Schweizer Sorgfalt","Entwickelt in der Schweiz, Datenbank in Z\xFCrich, Rechtstexte nach Schweizer Recht."]].map(([n,e,t],i)=>`<div class="vcard reveal" style="--d:${i%3*.06}s">${En(n)}<h3>${e}</h3><p>${t}</p></div>`).join("")}<a class="vcard dk reveal" href="#karriere" style="--d:.12s"><h3>Gef\xE4llt Ihnen, wie wir arbeiten?</h3><p>Nox sucht Menschen, die fr\xFCh mitbauen wollen.</p><span class="vgo" aria-hidden="true">${en}</span></a></div>`,"sec rule")+re(Ne("Wer dahintersteht","Gebaut von einer Person, gepr\xFCft von Fachleuten","Nox ist ein junges Projekt und noch keine eingetragene Firma. Gebaut wird es mit dem Anspruch eines Start-ups: Schritt f\xFCr Schritt und offen \xFCber den Stand.")+`<div class="who reveal"><div><div class="person"><div class="avatar" aria-hidden="true">TH</div><div><b>Timo Hinners</b><span>Gr\xFCnder \xB7 Produkt, Entwicklung und Betrieb</span></div></div><div class="person"><div class="avatar" aria-hidden="true">${En("check")}</div><div><b>Externe Pr\xFCfung</b><span>Methodik und Rechtstexte gehen vor dem Start an Fachpersonen.</span></div></div></div>${$d([["Status","Projekt im Aufbau, keine eingetragene Firma"],["Betrieben von","Timo Hinners, Obfelden"],["Start","Dezember 2026"],["Ziel","Ein eigenst\xE4ndiges Unternehmen f\xFCr Sicherheits-Ratings im DACH-Raum"]])}</div>`,"sec rule")+re(`<div class="loc reveal">${rt("about-4","H\xFCgel und ein Dorf im S\xE4uliamt in der Abendd\xE4mmerung, Alpen am Horizont",!0)}<div class="loc-in"><div class="eyebrow">Standort</div><h2 class="h-l">Aus dem S\xE4uliamt,<br>f\xFCr den DACH-Raum.</h2><ul><li><b>Obfelden, Kanton Z\xFCrich</b><span>Entwicklung und Betrieb</span></li><li><b>Z\xFCrich</b><span>Datenbank f\xFCr Anfragen und Ergebnisse</span></li><li><b>Schweiz, Deutschland, \xD6sterreich</b><span>F\xFCr diese M\xE4rkte ist Nox gebaut</span></li></ul></div></div>`,"sec rule")+re(Ne("Stand","Wo Nox heute steht","Was fertig ist, woran gearbeitet wird und was erst geplant ist.")+eo(C1),"sec rule")+re('<div class="eyebrow reveal">Der Name</div>'+Hr("Nox heisst Nacht.","","<p>Angriffe geschehen dort, wo niemand hinsieht. Nox schaut hin: auf das, was von aussen sichtbar ist, bevor es jemand anderes tut.</p>",Bn("sicherheit","Sicherheit bei Nox"),rt("valley","Talort bei Nacht mit vereinzelten Lichtern")),"sec rule"),karriere:()=>Pd(wv),kontakt:()=>it({eyebrow:"Kontakt",h1:"Schreiben Sie uns.",desc:"Fragen zum Angebot, ein Hinweis oder ein Einwand zu einem Befund: eine Nachricht gen\xFCgt.",acts:[]})+re(lv(`<form class="form" novalidate data-contact>${ao("E-Mail")}<label>Anliegen<select name="topic"><option>Frage zum Angebot</option><option>Befund beanstanden</option><option>Partner werden</option><option>Presse</option><option>Anderes</option></select></label><label>Nachricht<textarea name="msg" required></textarea></label><input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn--p" type="submit">Nachricht senden</button><span class="hint">Nur E-Mail und Nachricht. Keine Telefonnummer n\xF6tig. Bewerbungen bitte \xFCber <a class="ulink" href="#karriere">Karriere</a>.</span><p class="form-msg" hidden></p></form>`,`<div class="eyebrow">Gut zu wissen</div>${$d([["Wer antwortet","Ein Mensch, pers\xF6nlich. Es gibt kein Callcenter und keine Textbausteine."],["Wof\xFCr","Fragen zum Angebot, Hinweise zur Website und Einw\xE4nde zu einem Befund."],["Befund stimmt nicht?","Schreiben Sie die Domain und den Befund dazu. Er wird nachgepr\xFCft."],["Standort","Schweiz. Sprache: Deutsch."]])}<div style="margin-top:24px">${Bn("sicherheit","So pr\xFCft Nox")}</div>`),"sec--form"),support:()=>it({crumb:[["ueber-uns","Unternehmen"],"Support"],eyebrow:"Support",h1:"Hilfe,",h1s:"wenn Sie sie brauchen.",desc:"Antworten auf die h\xE4ufigsten Fragen. Alles andere beantworten wir pers\xF6nlich.",acts:[["kontakt","Frage stellen","p"]],pic:rt("support","Headset neben einem Laptop")})+re(Wc([["Wie starte ich eine Pr\xFCfung?","Im Schnell-Check Domain und E-Mail angeben. Der Bericht kommt als PDF, ein Konto braucht es nicht."],["Ein Befund stimmt nicht. Was nun?","Melden Sie ihn \xFCber das Kontaktformular. Er wird gepr\xFCft und die Note gegebenenfalls angepasst."],["Wie verifiziere ich meine Domain?","\xDCber einen DNS-Eintrag oder eine Datei auf Ihrer Website. Die Anleitung erhalten Sie im Konto."],["Kann ich meine Domain ausschliessen?","Ja. Schreiben Sie uns, wir nehmen sie aus der Bewertung."]]),"sec"),sicherheit:()=>it({crumb:[["ueber-uns","Unternehmen"],"Sicherheit"],eyebrow:"Sicherheit",h1:"Wie wir pr\xFCfen.",h1s:"Und was wir nie tun.",desc:"Wer Sicherheit bewertet, muss selbst klare Regeln haben. Das sind unsere.",acts:[["methodik","Methodik lesen","p"],["kontakt","Befund beanstanden","g"]],pic:rt("vault","Gesicherte T\xFCr in einem Technikraum")})+re(kt([["search","Nur \xF6ffentlich Sichtbares","Die Gratis-Note beruht auf Daten, die jeder im Internet abrufen kann."],["check","Verifizierung vor aktiver Pr\xFCfung","Aktive Erkennung startet erst, wenn der Inhaber die Domain best\xE4tigt hat."],["report","Signierte Freigabe","Vertiefte Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe mit Umfang, Stufe und Zeitfenster."],["layers","Manipulationssicheres Protokoll","Jede Anfrage wird in einer verketteten Protokolldatei festgehalten, die sich nicht unbemerkt \xE4ndern l\xE4sst."],["lock","Datenminimierung","F\xFCr ein Konto gen\xFCgt eine E-Mail-Adresse. Kein Name, keine Telefonnummer."],["globe","Daten in der Schweiz geplant","Kontodaten und Berichte sollen in der Schweiz gespeichert werden, sobald Konten freigeschaltet sind."]]),"sec")+re(Ne("H\xE4ufige Fragen","Kurz beantwortet")+Wc([["Greift Nox auf unsere Systeme zu?","Nein. Die Aussenansicht beruht auf \xF6ffentlich sichtbaren Signalen. Tiefere Pr\xFCfungen laufen nur mit Ihrer Freigabe."],["Nutzt Nox gefundene L\xFCcken aus?","Nein. Nox erkennt und belegt, dass eine L\xFCcke besteht. Es werden keine Daten abgerufen und keine Systeme ver\xE4ndert."]]),"sec rule"),presse:()=>it({crumb:[["ueber-uns","Unternehmen"],"Presse"],eyebrow:"Presse",h1:"F\xFCr Medien.",desc:"Kurzprofil und Kontakt. Logo und Bildmaterial folgen.",acts:[["kontakt","Presseanfrage","p"]],pic:rt("press","Mikrofon auf einem Tisch")})+re('<div class="prose"><h2>Kurzprofil</h2><p>Nox Security entwickelt eine Plattform f\xFCr Sicherheits-Ratings und Lieferanten-Risiko f\xFCr Unternehmen in der Schweiz, Deutschland und \xD6sterreich. Nox bewertet von aussen, was \xF6ffentlich sichtbar ist, und belegt jeden Befund.</p><h2>Kontakt</h2><p>Presseanfragen bitte \xFCber das Kontaktformular, Anliegen \xABPresse\xBB.</p></div>',"sec"),demo:()=>it({eyebrow:"Demo buchen",h1:"In 30 Minuten",h1s:"durch die Plattform.",desc:"Wir zeigen Nox an Ihrer eigenen Domain und beantworten Ihre Fragen.",acts:[]})+re(`<div class="split" style="align-items:start"><form class="form" novalidate>${ao()}<label>Domain<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false"></label><label>Was m\xF6chten Sie sehen? <span class="hint">optional</span><textarea name="msg"></textarea></label><button class="btn btn--p" type="submit">Demo anfragen</button>${qc}</form><div><div class="pic">${rt("boardroom","Besprechungsraum")}</div><ul>${["Ihre Note, live durchgegangen","Zwei, drei Ihrer Lieferanten nebeneinander","Aufbau eines Vollberichts"].map(n=>`<li>${n}</li>`).join("")}</ul></div></div>`,"sec--form"),login:()=>`<section class="au"><div class="au-pic">${rt("atrium","Lichthof aus Beton mit Glasdach")}<div class="au-cap"><b>Der Zugang f\xFCr das Nox-Team.</b>${cv(["Nur eingetragene Team-Adressen","Kein Passwort, das verloren gehen kann","Direkt ins Team-Dashboard"])}</div></div><div class="au-side"><div class="au-box" data-auth><a class="au-logo" href="#start" aria-label="Nox \u2013 Startseite">${af}<span>Nox Security</span></a><h1>Anmelden</h1><p>F\xFCr das Nox-Team. Kein Passwort: Sie erhalten einen einmaligen Link an Ihre E-Mail-Adresse, g\xFCltig f\xFCr 15 Minuten.</p><form class="form" novalidate data-login>${ao("E-Mail")}<input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn--p" type="submit" style="width:100%">Login-Link senden</button><p class="form-msg" hidden></p></form><p class="au-alt">Eine Frage zu Ihrer Pr\xFCfung? <a class="ulink" href="#kontakt">Schreiben Sie uns</a></p><p class="au-legal">Mit der Anmeldung gilt die <a class="ulink" href="#datenschutz">Datenschutzerkl\xE4rung</a>.</p></div></div></section>`,impressum:()=>Xd("Impressum",[["Betreiber","Nox Security (noxsecure.com) ist ein privates Projekt im Aufbau und keine eingetragene Firma. Verantwortlich f\xFCr Betrieb und Inhalt:<br><br>Timo Hinners<br>H\xF6libachstrasse 122b<br>8912 Obfelden<br>Schweiz"],["Kontakt",'E-Mail: <a class="ulink" href="mailto:timo@hinners.ch">timo@hinners.ch</a>'],["Handelsregister und Mehrwertsteuer","Kein Eintrag im Handelsregister, keine UID. Nox ist nicht mehrwertsteuerpflichtig; auf den angegebenen Preisen wird keine MWST erhoben. Sobald Nox als Firma gegr\xFCndet ist, stehen die Angaben hier."],["Stand des Angebots","Diese Website zeigt ein Produkt im Aufbau. Schnell-Check, Kontakt- und Anfrageformular, Bewerbungen und die Anmeldung sind in Betrieb; weitere Funktionen sind als \xABBald\xBB gekennzeichnet. \xDCber die Website kommt kein Vertrag zustande. Bestellungen sind nur auf Anfrage m\xF6glich und erst mit einer schriftlichen Best\xE4tigung verbindlich."],["Vorlagen und Richtlinien","Die Dokumentvorlagen und die mit dem Richtliniengenerator erstellten Texte sind Muster. Sie ersetzen keine Rechts- oder Sicherheitsberatung im Einzelfall. Pr\xFCfen Sie vor dem Einsatz, ob sie zu Ihrer Situation passen. Sie d\xFCrfen sie f\xFCr Ihre eigene Organisation frei verwenden und anpassen."],["Bilder und Produktansichten","Die Fotos auf dieser Website wurden mit KI-Werkzeugen eigens f\xFCr Nox erzeugt. Sie zeigen keine realen Personen, Orte oder Kunden. Produktansichten und die Bericht-Vorschau zeigen die Demo-Firma Arvenwerk AG; Firma, Hosts und Befunde sind erfunden."],["Marken und Standards","Namen wie OWASP, CVSS, DNSSEC, DMARC oder ISO 27001 bezeichnen offene Standards, Projekte oder Normen. Ihre Nennung beschreibt, woran sich Nox orientiert, und bedeutet keine Partnerschaft, Zertifizierung oder Empfehlung."],["Haftung f\xFCr Inhalte","Die Inhalte wurden sorgf\xE4ltig erstellt. F\xFCr ihre Richtigkeit, Vollst\xE4ndigkeit und Aktualit\xE4t wird keine Gew\xE4hr \xFCbernommen; sie dienen der allgemeinen Information. Soweit gesetzlich zul\xE4ssig, ist die Haftung f\xFCr Sch\xE4den aus dem Zugriff auf die Website, ihrer Nutzung oder dem Vertrauen auf ihre Inhalte ausgeschlossen. Ausgenommen sind Sch\xE4den aus absichtlichem oder grobfahrl\xE4ssigem Verhalten."],["Haftung f\xFCr Links","Verweise auf Websites Dritter liegen ausserhalb unseres Verantwortungsbereichs. F\xFCr deren Inhalte sind allein die jeweiligen Betreiber verantwortlich. Der Zugriff erfolgt auf eigenes Risiko."],["Urheberrecht","Texte, Gestaltung, Logo und Bilder dieser Website geh\xF6ren Nox. Wer sie \xFCber die Vorlagen hinaus verwenden will, fragt vorher an."],["Datenschutz",'Wie Nox mit Personendaten umgeht, steht in der <a class="ulink" href="#datenschutz">Datenschutzerkl\xE4rung</a>.']]),datenschutz:()=>Xd("Datenschutzerkl\xE4rung",[["Worum es geht","Diese Erkl\xE4rung zeigt, welche Personendaten beim Besuch von noxsecure.com und beim Kontakt mit Nox bearbeitet werden, wozu und mit welchen Rechten. Sie richtet sich nach dem Schweizer Datenschutzgesetz (DSG) und, soweit sie anwendbar ist, nach der Datenschutz-Grundverordnung der EU (DSGVO)."],["Verantwortlich",'Timo Hinners<br>H\xF6libachstrasse 122b<br>8912 Obfelden<br>Schweiz<br><a class="ulink" href="mailto:timo@hinners.ch">timo@hinners.ch</a><br><br>Es gibt keine Datenschutzberaterin und keinen Datenschutzberater. Anfragen zum Datenschutz richten Sie direkt an die genannte E-Mail-Adresse.'],["Grundsatz","Nox bearbeitet so wenig Personendaten wie m\xF6glich. Die Website setzt keine Cookies, verwendet keine Werbe- oder Analysedienste Dritter und bindet keine Inhalte Dritter ein (keine Social-Media-Kn\xF6pfe, keine fremden Schriften, Videos oder Karten). Schriften, Bilder und Skripte werden mit der Website selbst ausgeliefert."],["Beim Besuch der Website","Die Website wird \xFCber GitHub Pages ausgeliefert, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf \xFCbermittelt Ihr Browser technisch n\xF6tige Angaben, insbesondere IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser und Betriebssystem sowie die zuvor besuchte Seite. GitHub protokolliert und speichert dabei die IP-Adresse, um die Website auszuliefern und Angriffe abzuwehren. Nox selbst erh\xE4lt diese Protokolle nicht und wertet keine Besuche aus. Wie lange GitHub die Daten aufbewahrt, regelt GitHub in seiner Datenschutzerkl\xE4rung. Rechtsgrundlage nach DSGVO ist das berechtigte Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO)."],["Bekanntgabe ins Ausland","Durch das Hosting bei GitHub werden die genannten technischen Daten in die USA \xFCbermittelt. GitHub ist nach dem Swiss-U.S. Data Privacy Framework und dem EU-U.S. Data Privacy Framework zertifiziert. Der Bundesrat anerkennt seit dem 15. September 2024 f\xFCr so zertifizierte Unternehmen einen angemessenen Datenschutz; f\xFCr die EU gilt der entsprechende Angemessenheitsbeschluss der Europ\xE4ischen Kommission. Die Datenbank f\xFCr den Schnell-Check betreibt Supabase (Supabase Pte. Ltd., Singapur) im Rechenzentrum Z\xFCrich; f\xFCr Wartung und Betrieb k\xF6nnen Unterauftragsverarbeiter in den USA und in Singapur Zugriff haben, abgesichert mit Standardvertragsklauseln. Die Berichte per E-Mail versendet Resend (Resend, Inc., USA), abgesichert mit Standardvertragsklauseln und dem EU-U.S. Data Privacy Framework. Die Domain noxsecure.com und ihre DNS-Eintr\xE4ge verwaltet die Hostpoint AG in Rapperswil-Jona, Schweiz."],["Cookies und Speicher im Browser","Die Website setzt keine Cookies. Wenn Sie Vorlagen oder Inhalte mit Ihrer E-Mail-Adresse freischalten, legt die Website im Speicher Ihres eigenen Browsers (localStorage) nur den Vermerk ab, dass freigeschaltet wurde. Die E-Mail-Adresse selbst wird weder gespeichert noch \xFCbertragen. Den Vermerk k\xF6nnen Sie jederzeit l\xF6schen, indem Sie die Websitedaten in Ihrem Browser l\xF6schen."],["Schnell-Check und Bericht per E-Mail","F\xFCr den Schnell-Check und die Gratis-Pr\xFCfungen geben Sie eine Domain und Ihre E-Mail-Adresse an. Beides geht an unsere Pr\xFCffunktion bei Supabase in Z\xFCrich. Sie fragt \xF6ffentliche DNS-Eintr\xE4ge \xFCber den DNS-Dienst von Cloudflare ab, ruft die Startseite der Domain \xFCber HTTP und HTTPS auf und fragt f\xFCr die Laufzeit des Zertifikats das \xF6ffentliche Zertifikatsregister Cert Spotter (SSLMate, USA) mit dem Domainnamen ab. Aus dem Ergebnis entsteht ein PDF-Bericht, den wir Ihnen \xFCber Resend per E-Mail senden; daf\xFCr brauchen wir Ihre E-Mail-Adresse. Auf der Website wird kein Ergebnis angezeigt. Gespeichert werden das Ergebnis mit Datum, die Domain, Ihre E-Mail-Adresse und ein t\xE4glich wechselnder, nicht umkehrbarer Hashwert Ihrer IP-Adresse, um Missbrauch zu begrenzen; die IP-Adresse selbst speichern wir nicht. Ihre Anfrage erfassen wir zudem als Interessenten in unserer internen Kundenliste. Wir verwenden die Adresse f\xFCr den Versand des Berichts und, falls Sie antworten, f\xFCr die weitere Korrespondenz. Weitere E-Mails erhalten Sie nur, wenn Sie die Tipps zum Ergebnis ausdr\xFCcklich bestellen (siehe n\xE4chster Abschnitt). Wir geben die Adresse nicht f\xFCr Werbung weiter. Ergebnisse und E-Mail-Adressen l\xF6schen wir, sobald sie daf\xFCr nicht mehr n\xF6tig sind, sp\xE4testens zw\xF6lf Monate nach dem letzten Kontakt oder fr\xFCher auf Verlangen. Rechtsgrundlage nach DSGVO ist die Erf\xFCllung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse an einem missbrauchssicheren Dienst (Art. 6 Abs. 1 lit. f DSGVO)."],["Tipps zum Ergebnis (Folgemails)","Beim Schnell-Check k\xF6nnen Sie mit einem eigenen H\xE4kchen zus\xE4tzlich Tipps zu Ihrem Ergebnis bestellen. Das H\xE4kchen ist nicht vorausgew\xE4hlt. Sie erhalten zuerst eine E-Mail mit einem Best\xE4tigungslink; den Bericht selbst erhalten Sie unabh\xE4ngig davon. Erst nach dem Klick senden wir Ihnen in den folgenden zwei Wochen h\xF6chstens zwei weitere E-Mails: nach etwa drei Tagen die drei wichtigsten Schritte f\xFCr Ihre Befunde, nach etwa zehn Tagen das Angebot eines kurzen, kostenlosen Gespr\xE4chs. Danach endet die Reihe. Gespeichert werden Ihre E-Mail-Adresse, die gepr\xFCfte Domain, der Wortlaut Ihrer Einwilligung, Zeitpunkt von Bestellung, Best\xE4tigung und Versand sowie ein t\xE4glich wechselnder, nicht umkehrbarer Hashwert Ihrer IP-Adresse als Nachweis und zum Schutz vor Missbrauch. Nach der Best\xE4tigung wird das Nox-Team benachrichtigt. Die Daten liegen bei Supabase in Z\xFCrich, die E-Mails versendet Resend (Resend, Inc., USA; siehe \xABBekanntgabe ins Ausland\xBB). Jede E-Mail enth\xE4lt einen Link zum Abmelden; Sie k\xF6nnen Ihre Einwilligung auch jederzeit per E-Mail an info@noxsecure.com widerrufen. Nicht best\xE4tigte Bestellungen l\xF6schen wir nach 30 Tagen. Nach einer Abmeldung senden wir nichts mehr und bewahren den Nachweis von Einwilligung und Widerruf h\xF6chstens zwei Jahre auf; Interessentendaten l\xF6schen wir sp\xE4testens zw\xF6lf Monate nach dem letzten Kontakt oder fr\xFCher auf Verlangen. Rechtsgrundlage nach DSGVO ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), f\xFCr den Nachweis unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO)."],["Besucherstatistik ohne Cookies","Um zu sehen, welche Seiten gelesen werden, z\xE4hlt Nox Seitenaufrufe selbst, ohne Cookies und ohne Dienste Dritter. Gespeichert werden die aufgerufene Seite, die Herkunftsseite (nur der Domainname), der Ger\xE4tetyp (Handy, Tablet oder Computer) und, falls vorhanden, das Land. Ihre IP-Adresse wird nicht gespeichert. Um Besuche am selben Tag zusammenzufassen, wird aus IP-Adresse, Browserkennung und einem t\xE4glich wechselnden Zufallswert ein nicht umkehrbarer Hashwert gebildet; der Zufallswert wird nach einem Tag gel\xF6scht, danach l\xE4sst sich der Hashwert niemandem mehr zuordnen. Die Daten liegen bei Supabase in Z\xFCrich. Wenn Ihr Browser \xABDo Not Track\xBB oder \xABGlobal Privacy Control\xBB sendet, wird nichts gez\xE4hlt. Rechtsgrundlage nach DSGVO: berechtigtes Interesse an einer verst\xE4ndlichen, datensparsamen Website (Art. 6 Abs. 1 lit. f DSGVO)."],["Kontakt- und Anfrageformulare","Wenn Sie ein Formular absenden, speichern wir Ihre E-Mail-Adresse, Ihre Angaben und den Zeitpunkt in unserer Datenbank bei Supabase in Z\xFCrich, um Ihre Anfrage zu beantworten. \xDCber den E-Mail-Dienst Resend (Resend, Inc., USA) erhalten wir dazu eine Benachrichtigung. Zum Schutz vor Missbrauch wird Ihre IP-Adresse nur als nicht umkehrbarer Hashwert f\xFCr eine Stunde gespeichert. Anfragen l\xF6schen wir sp\xE4testens zw\xF6lf Monate nach Abschluss, ausser eine Aufbewahrungspflicht verlangt etwas anderes. Rechtsgrundlage nach DSGVO: Art. 6 Abs. 1 lit. b und f DSGVO."],["Bewerbungen","Bei einer Bewerbung speichern wir Name, E-Mail-Adresse, Nachricht, Links und die hochgeladenen Dateien in einem nicht \xF6ffentlichen Speicher bei Supabase in Z\xFCrich. Zugriff hat nur, wer \xFCber die Bewerbung entscheidet. Die Unterlagen werden sechs Monate nach Abschluss des Verfahrens gel\xF6scht, ausser Sie willigen in eine l\xE4ngere Aufbewahrung ein."],["Anmeldung","Anmelden k\xF6nnen sich nur Personen, die im Nox-Team eingetragen sind. Gespeichert werden daf\xFCr Name, E-Mail-Adresse und Funktion. F\xFCr die Anmeldung gen\xFCgt die E-Mail-Adresse: Sie erhalten \xFCber Resend einen Link und einen Code, die 15 Minuten und nur einmal gelten. Ist eine Adresse nicht eingetragen, geht an sie nur ein kurzer Hinweis. Nach der Anmeldung legt die Website im Speicher Ihres Browsers (localStorage) einen Sitzungsschl\xFCssel ab, der 30 Tage gilt; bei uns ist er nur als Hashwert gespeichert. Mit \xABAbmelden\xBB wird er gel\xF6scht."],["Vorlagen","PDF-Dateien aus den Vorlagen und dem Richtliniengenerator entstehen nur in Ihrem Browser und werden nicht \xFCbertragen."],["Kontakt per E-Mail","Wenn Sie Nox per E-Mail schreiben, werden Ihre E-Mail-Adresse, Ihr Name und der Inhalt Ihrer Nachricht bearbeitet, um Ihre Anfrage zu beantworten. Die Daten werden gel\xF6scht, wenn sie daf\xFCr nicht mehr n\xF6tig sind, ausser eine gesetzliche Aufbewahrungspflicht verlangt etwas anderes. Rechtsgrundlage nach DSGVO ist die Anbahnung oder Erf\xFCllung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO) oder das berechtigte Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO)."],["Was gepr\xFCft wird","Sicherheitsnoten beruhen auf \xF6ffentlich zug\xE4nglichen technischen Angaben zu Domains, etwa DNS-Eintr\xE4gen, Zertifikaten und den Antworten einer Website. Sie bewerten die Technik einer Domain, nicht Personen. Enth\xE4lt ein \xF6ffentlicher Eintrag ausnahmsweise Personendaten, etwa eine E-Mail-Adresse, werden diese nur f\xFCr die Pr\xFCfung verwendet."],["Keine automatisierten Entscheidungen","Nox trifft \xFCber Sie keine Entscheidungen, die ausschliesslich automatisiert erfolgen und Ihnen gegen\xFCber rechtliche Folgen haben oder Sie erheblich beeintr\xE4chtigen, und erstellt keine Pers\xF6nlichkeitsprofile."],["Datensicherheit","Die Website ist nur verschl\xFCsselt \xFCber HTTPS erreichbar. Unverschl\xFCsselte Aufrufe werden automatisch auf HTTPS umgeleitet."],["Ihre Rechte","Sie k\xF6nnen jederzeit Auskunft dar\xFCber verlangen, ob und welche Personendaten \xFCber Sie bearbeitet werden. Sie k\xF6nnen zudem die Berichtigung unrichtiger Daten, die L\xF6schung, die Einschr\xE4nkung der Bearbeitung und die Herausgabe Ihrer Daten in einem g\xE4ngigen elektronischen Format verlangen und einer Bearbeitung widersprechen. Eine Nachricht an die oben genannte E-Mail-Adresse gen\xFCgt; zum Schutz Ihrer Daten kann ein Identit\xE4tsnachweis n\xF6tig sein."],["Beschwerde","Sie k\xF6nnen sich beim Eidgen\xF6ssischen Datenschutz- und \xD6ffentlichkeitsbeauftragten (ED\xD6B), Feldeggweg 1, 3003 Bern, beschweren. Personen in der EU k\xF6nnen sich auch an die Datenschutzbeh\xF6rde ihres Wohnsitz- oder Arbeitsorts wenden."],["\xC4nderungen","Diese Erkl\xE4rung wird angepasst, sobald weitere Formulare, Konten oder Dienste dazukommen, und zwar bevor sie in Betrieb gehen. Es gilt die jeweils hier ver\xF6ffentlichte Fassung."]]),agb:()=>Xd("Allgemeine Gesch\xE4ftsbedingungen",[["Geltungsbereich","Die Bedingungen f\xFCr Check, Report, Monitor und Enterprise folgen."],["Freigabe f\xFCr aktive Pr\xFCfungen","Aktive Pr\xFCfungen setzen eine signierte Freigabe des Domain-Inhabers voraus. Die vertragliche Regelung folgt."],["Haftung","Regelung folgt."]])},lo=[{k:"branche",q:"In welcher Branche ist Ihre Organisation t\xE4tig?",hint:"Die Branche bestimmt, welche Daten besonders heikel sind und welche Beispiele in der Richtlinie stehen.",cards:[["finanz","Finanz","towers"],["gesundheit","Gesundheit","hospital"],["recht","Recht & Treuhand","desk"],["tech","Tech / Software","devs"],["handel","Handel","port"],["verwaltung","\xD6ffentliche Hand","finance"],["andere","Andere","office1"]]},{k:"region",q:"Wo ist Ihre Organisation haupts\xE4chlich t\xE4tig?",hint:"Je nach Standort von Mitarbeitenden und Kunden gelten unterschiedliche Datenschutzregeln.",rows:[["ch","Nur Schweiz"],["cheu","Schweiz und EU"],["de","Deutschland"],["at","\xD6sterreich"],["dach","Ganzer DACH-Raum"],["intl","International, auch ausserhalb Europas"]]},{k:"groesse",q:"Wie viele Mitarbeitende hat Ihre Organisation?",hint:"Die Gr\xF6sse entscheidet, wie formell die Zust\xE4ndigkeiten geregelt werden und wer Werkzeuge freigibt.",rows:[["s","Unter 50"],["m","50 bis 250"],["l","Mehr als 250"]]},{k:"daten",multi:!0,q:"Mit welchen Daten arbeitet Ihre Organisation regelm\xE4ssig?",hint:"Daraus ergibt sich, was in KI-Werkzeuge eingegeben werden darf und was nicht.",rows:[["kunden","Personendaten von Kunden","Namen, E-Mail-Adressen, Kontaktdaten"],["personal","Personendaten von Mitarbeitenden","Personalakten, Lohndaten"],["finanzen","Finanz- und Transaktionsdaten"],["gesundheit","Gesundheitsdaten"],["recht","Rechtsdokumente und vertrauliche Korrespondenz"],["ip","Geistiges Eigentum und Gesch\xE4ftsgeheimnisse"],["behoerde","Beh\xF6rdliche oder klassifizierte Informationen"],["oeffentlich","\xDCberwiegend \xF6ffentliche Informationen"]]},{k:"stand",q:"Wie gehen Sie heute mit KI um?",hint:"Wer bereits viel informelle Nutzung hat, braucht eine \xDCbergangsfrist. Wer neu beginnt, nicht.",rows:[["neu","Neustart","Es sind noch keine KI-Werkzeuge im Einsatz. Die Richtlinie entsteht von Grund auf."],["kontrolliert","Kontrollierte Einf\xFChrung","Einige freigegebene Werkzeuge sind im Einsatz, mit etwas Aufsicht."],["informell","Informelle Nutzung","Mitarbeitende nutzen KI ohne Freigabe. Eine Richtlinie gibt es noch nicht."],["gemischt","Gemischt","Freigegebene Werkzeuge und Schatten-KI bestehen nebeneinander."],["update","\xDCberarbeitung","Es gibt eine KI-Richtlinie, sie muss aktualisiert werden."]]},{k:"nutzung",multi:!0,q:"Wof\xFCr nutzen Ihre Mitarbeitenden KI haupts\xE4chlich?",hint:"Gute Richtlinien beschreiben, wie Ihr Team wirklich arbeitet. Die gew\xE4hlten Anwendungen werden einzeln geregelt.",rows:[["texte","Texte und Inhalte","E-Mails, Berichte, Offerten, Protokolle"],["hr","Personalprozesse","Rekrutierung, Beurteilung, Einf\xFChrung"],["code","Programmierung und Software-Entwicklung"],["kundendienst","Kundenkommunikation und Support"],["analyse","Datenanalyse und Zusammenfassungen"],["rechtpruef","Pr\xFCfung von Rechts- und Compliance-Dokumenten"],["finanzmodell","Finanzmodelle und Reporting"]]},{k:"freigabe",q:"Wie werden neue Software und Werkzeuge heute freigegeben?",hint:"Der Freigabeweg f\xFCr KI-Werkzeuge soll zu Ihrem bestehenden Ablauf passen.",rows:[["keiner","Kein Ablauf","Mitarbeitende nutzen, was sie wollen."],["informell","Informell","Mitarbeitende nutzen, was sie brauchen. Die IT erf\xE4hrt es gelegentlich."],["teil","Teilweise geregelt","Vorgesetzte geben g\xFCnstige Werkzeuge frei, die IT pr\xFCft alles mit Datenzugriff."],["formal","Formell","Jedes neue Werkzeug durchl\xE4uft vor der Nutzung eine Sicherheitspr\xFCfung."]]},{k:"haltung",post:!0,hint:"Sie k\xF6nnen die Haltung anpassen, wenn eine andere besser zu Ihrer Organisation passt."}],uv={offen:["Offen",["Liste freigegebener Werkzeuge als Empfehlung","Selbstmeldung neuer Werkzeuge innert f\xFCnf Tagen","Bei Verst\xF6ssen zuerst Aufkl\xE4rung"]],ausgewogen:["Ausgewogen",["Freigabeliste mit Schnellverfahren innert drei Tagen","Pr\xFCfung durch einen Menschen bei Ergebnissen mit grosser Tragweite","Auff\xE4lligkeiten pr\xFCfen, keine \xDCberwachung einzelner Personen"]],streng:["Streng",["Nur Werkzeuge auf der Liste sind erlaubt","Kundenseitige KI-Inhalte brauchen eine Freigabe","Die Nutzung von KI-Werkzeugen wird protokolliert"]]},Ke={i:0,a:{},full:!1,done:!1,tab:0},dv=()=>{let n=Ke.a,e=n.daten||[],t=0;return["finanz","gesundheit","recht","verwaltung"].includes(n.branche)&&t++,e.some(i=>["gesundheit","finanzen","recht","behoerde"].includes(i))&&t++,n.groesse==="l"&&t++,n.freigabe==="formal"&&t++,n.freigabe==="keiner"&&n.groesse==="s"&&t--,e.length===1&&e[0]==="oeffentlich"&&t--,t>=3?"streng":t<=0?"offen":"ausgewogen"};Ev=n=>n==="policy"?P0(Ke.a,Ke.org):ja[n],Av=new Map;addEventListener("change",n=>{n.target.matches("[data-org]")&&(Ke.org=n.target.value.trim(),Yc(pe("#wz")))});document.addEventListener("click",n=>{let e=n.target.closest("[data-bill]");if(e){let c=e.closest("[data-page]");mt("[data-bill]",c).forEach(l=>l.classList.toggle("on",l===e)),mt("[data-m]",c).forEach(l=>l.textContent=l.dataset[e.dataset.bill]);return}let t=n.target.closest("[data-stepback]");if(t){let c=t.closest("form");pe('[data-step="2"]',c).hidden=!0,pe('[data-step="1"]',c).hidden=!1,pe(".form-msg",c).hidden=!0,Kc(c,1);return}let i=n.target.closest("[data-save]");if(!i)return;let[r,s]=Av.get(i.dataset.save),a=pe(".dv-msg",i.closest("[data-doc]")),o=i.textContent;i.disabled=!0,i.textContent="PDF wird erstellt \u2026",a.hidden=!0,I0(s).then(c=>D0(r.file+".pdf",c)).then(()=>i.textContent="Gespeichert",c=>{c&&c.code==="declined"||(a.textContent="Der Download ist in dieser Ansicht nicht m\xF6glich. Bitte versuchen Sie es im Browser am Computer noch einmal.",a.hidden=!1)}).finally(()=>{i.disabled=!1,setTimeout(()=>i.textContent=o,2200)})});document.addEventListener("click",n=>{let e=n.target.closest("[data-wz]");if(!e)return;let t=e.dataset.wz,i=lo[Ke.i],r=e.dataset.v;if(t==="start"){Ke.full=!0,Jd();return}if(t==="opt"){if(i.multi){let s=Ke.a[i.k]||(Ke.a[i.k]=[]),a=s.indexOf(r);a<0?s.push(r):s.splice(a,1)}else Ke.a[i.k]=r;Ke.full=!0}else if(t==="next")Ke.i===lo.length-1?(Ke.done=!0,Ke.full=!1):Ke.i++;else if(t==="back")Ke.i=Math.max(0,Ke.i-1);else if(t==="close")Ke.full=!1;else if(t==="tab")Ke.tab=+r;else if(t==="restart")Object.assign(Ke,{i:0,a:{},done:!1,tab:0,full:!0});else if(t==="copy"){let s=pe("#wzDoc").innerText;(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>e.textContent="Kopiert").catch(()=>e.textContent="Kopieren nicht m\xF6glich");return}Jd(),t==="next"&&Ke.done?pe("#wz").scrollIntoView({block:"start"}):Ke.full&&(pe("#wz").scrollTop=0)});Object.entries(ja).forEach(([n,e])=>{On["vorlage-"+n]=()=>it({crumb:[["tools","Tools"],["vorlagen","Vorlagen"],e.title],icon:"book",eyebrow:"Vorlage",h1:e.title,desc:e.teaser+(n==="bericht"?"":" Angaben in eckigen Klammern ersetzen Sie durch Ihre eigenen."),acts:[]})+re(`<div class="dview" data-doc="${n}"></div><div style="margin-top:22px">${Vr(n==="bericht"?"Arvenwerk AG ist eine Demo-Firma; der Bericht zeigt Aufbau und Umfang.":"Vorlage, keine Rechtsberatung. Lassen Sie das Dokument vor dem Einsatz von einer Fachperson pr\xFCfen.")}</div>`,"")+re(Ne("Weitere Vorlagen","Im gleichen Aufbau")+Mv(Sv.filter(t=>t[4]!==n)),"sec rule")});On["ki-richtlinie"]=()=>`<div class="ainav"><div class="wrap"><b>KI-Sicherheitszentrum</b><a href="#schatten-ki">01 Schatten-KI</a><span class="cur">02 KI-Richtlinien-Paket</span><span>03 KI-Risiko-Check (bald)</span></div></div>
<section class="phero" style="padding-bottom:clamp(28px,4vw,52px)"><div class="wrap"><div class="phead"><div class="pk"><i class="sq"></i><b>KI-Governance</b></div><h1 class="h-l">Ihr kostenloses <span class="serif">KI-Richtlinien-Paket.</span></h1><p class="lead">Mitarbeitende sollen nicht raten m\xFCssen, was erlaubt ist. Erstellen Sie eine KI-Richtlinie, einen Leitfaden und eine Checkliste, an die sich Ihr Team halten kann.</p><div class="acts"><button class="btn btn--p" type="button" data-wz="start">Richtlinie erstellen</button></div></div></div></section>
<section class="wz" id="wz"></section>`+re(Ne("So funktioniert es","Von der leeren Seite zum ersten Entwurf")+ho(["Acht Fragen beantworten: Organisation, KI-Nutzung, Daten und Freigabeweg.","Titelseite ansehen: Ihre Richtlinie, geschrieben aus Ihren Antworten.","Freischalten: E-Mail angeben, alle Seiten sehen und als PDF herunterladen."]),"sec rule")+re(Ne("Das steckt im Paket","Richtlinie, Leitfaden und Checkliste","Drei Unterlagen, die Ihr Team pr\xFCfen, anpassen und einsetzen kann.")+fi([["ki-richtlinie","Entwurf","KI-Richtlinie: ein gegliederter Ausgangspunkt, zugeschnitten auf Organisation, Daten und Nutzung.","binders","Erstellen"],["ki-richtlinie","F\xFCr das Team","Leitfaden f\xFCr Mitarbeitende: was erlaubt ist, wo man fragt und was tabu ist.","laptop","Erstellen"],["ki-richtlinie","F\xFCr die Einf\xFChrung","Checkliste: was vor, w\xE4hrend und nach der Einf\xFChrung zu tun ist.","boardroom","Erstellen"]]),"sec rule")+re('<div class="eyebrow reveal">Vom Papier in die Praxis</div>'+Hr("Regeln sind der Anfang.","Sichtbarkeit macht sie wirksam.","<p>Eine Richtlinie hilft erst, wenn Sie wissen, welche KI-Dienste tats\xE4chlich genutzt werden. Nox People zeigt es Ihnen.</p>",Bn("people","Nox People ansehen"),Qt("kirl")+dn("people")),"sec rule");Jn.forEach(n=>{On["karriere/"+n.slug]=()=>m0(n.slug,wv)});Wt.forEach(n=>{On[n.id]=()=>_1(n),n.subs.forEach(e=>On[e[0]]=()=>y1(Qn[e[0]]))});ui.forEach(n=>On[n.id]=()=>S1(n));tr.forEach(n=>On[n[0]]=()=>M1(n));Pi.forEach(n=>{On[n[0]]||(On[n[0]]=()=>yv(n))});Qd={rating:"ratings",report:"berichte",treuhand:"finanz","it-dienstleister":"technologie",dsg:"revdsg",vertrauen:"sicherheit",versicherung:"finanz",lieferanten:"vendor"},L1=new Set(["ergebnis","bericht","login","konto",...Jn.map(n=>"karriere/"+n.slug),"check","demo","kontakt","karriere","anfrage","impressum","datenschutz","agb"]),Tn={plattform:"plattform",loesungen:"loesungen","ki-sicherheit":"loesungen",leitfaden:"loesungen",tools:"tools",ressourcen:"ressourcen",methodik:"ressourcen",beispielbericht:"ressourcen"};Wt.forEach(n=>{Tn[n.id]="plattform",n.subs.forEach(e=>Tn[e[0]]="plattform")});Ka.forEach(([n])=>Tn[n]="plattform");Tn.vorlagen="tools";Object.keys(ja).forEach(n=>Tn["vorlage-"+n]="tools");ui.forEach(n=>Tn[n.id]="loesungen");Td.forEach(([n])=>Tn[n]="ressourcen");tr.forEach(n=>Tn[n[0]]="ressourcen");Pi.forEach(n=>Tn[n[0]]="tools");qa.forEach(([n])=>Tn[n]="unternehmen");Jn.forEach(n=>Tn["karriere/"+n.slug]="unternehmen");fv=pe("#pages"),jc=pe('[data-page="start"]'),ef=pe("#cta"),Hs=null,Di="",$c="",$s=!1;try{$s=localStorage.getItem("nox-lead")==="1"}catch{}Jc=(n=document)=>{$s&&mt("[data-gate]",n).forEach(e=>{e.classList.remove("locked"),pe(".gate-in",e).removeAttribute("inert")})},Tv=new IntersectionObserver(n=>n.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),Tv.unobserve(e.target))}),{rootMargin:"0px 0px -8% 0px"}),tf=n=>mt(".reveal:not(.in)",n).forEach(e=>Tv.observe(e)),k1={plattform:"plattform",loesungen:"loesungen",ressourcen:"ressourcen",tools:"tools",unternehmen:"ueber-uns"},Rv={demo:["kontakt","Kontakt aufnehmen"]},N1=n=>[Rv[n]?.[0],Qn[n]?.p.id,k1[Tn[n]],"start"].find(t=>t&&t!==n&&(t==="start"||St(t)))||"start";Us="";pi=n=>decodeURIComponent((n||"").replace(/^\/?#/,""))||"start";fo||(addEventListener("hashchange",()=>Xs(pi(location.hash))),addEventListener("popstate",()=>Xs(pi(location.hash))));F1=n=>{location.href=n==="start"?"/":n==="blog"?"/blog/":n==="pruefen"?"/pruefen/":"/#"+encodeURIComponent(n).replace(/%2F/g,"/")};document.addEventListener("click",n=>{let e=n.target.closest('a[href^="#"]');if(!(!e||n.defaultPrevented||n.metaKey||n.ctrlKey)){if(fo){if(!e.closest("#nav, #mega, #mnav, footer"))return;n.preventDefault(),mi(),F1(pi(e.getAttribute("href")));return}n.preventDefault(),e.dataset.plan&&($c=e.dataset.plan),Cv(pi(e.getAttribute("href")))}});Kc=(n,e)=>mt(".fsteps li",n).forEach((t,i)=>t.classList.toggle("on",i<e));document.addEventListener("submit",n=>{if(fo)return;n.preventDefault();let e=n.target;if(e.dataset.go){Di=(e.domain?.value||"").trim().replace(/^https?:\/\//,"").replace(/\/.*$/,""),Cv(e.dataset.go);return}let t=mt("[required]",e).find(r=>!r.closest("[hidden]")&&(!r.value.trim()||r.type==="email"&&!/^\S+@\S+\.\S+$/.test(r.value)));if(t){t.focus(),t.style.borderColor="var(--accent)",t.addEventListener("input",()=>t.style.borderColor="",{once:!0});return}if("scanJump"in e.dataset){let r=pe("[data-scanbox]",e.closest("[data-page]")||document);r&&(pe("form",r)||(r.innerHTML=Qc()),rf(r,e.domain.value));return}if("scan"in e.dataset){W1(e);return}if("login"in e.dataset){B1(e);return}if("apply"in e.dataset)return;if("steps"in e.dataset&&pe('[data-step="2"]',e).hidden){Pv(e);return}if("unlock"in e.dataset){$s=!0;try{localStorage.setItem("nox-lead","1")}catch{}Jc();let r=pe(`[data-page="${Hs}"]`)||jc;Yc(r),mt(".gate-note",r).forEach(s=>s.hidden=!1);return}if(e.email){U1(e).then(()=>{"steps"in e.dataset&&Kc(e,3)});return}let i=pe(".form-msg",e);i&&(i.hidden=!1),"steps"in e.dataset&&Kc(e,3)});z1="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-forms",pv={rate:"Zu viele Versuche. Bitte in einer Stunde erneut versuchen.",invalid:"Bitte die Angaben pr\xFCfen.",auth:"Die Anmeldung ist abgelaufen. Bitte erneut anmelden.",server:"Das hat nicht geklappt. Bitte sp\xE4ter erneut versuchen."},sr=async n=>{let e,t={};try{e=await fetch(z1,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),t=await e.json()}catch{t={ok:!1,error:"server"}}if(!t.ok){let i=new Error(pv[t.error]||pv.server);throw i.code=t.error,i}return t},qs=(n,e,t=!1)=>{let i=pe(".form-msg",n);i&&(i.textContent=e,i.hidden=!1,i.classList.toggle("bad",t))},Ks=(n,e,t)=>{let i=pe('button[type="submit"]',n);i&&(e?(i.dataset.label=i.textContent,i.textContent=t,i.disabled=!0):(i.textContent=i.dataset.label||i.textContent,i.disabled=!1))};Ur=()=>{location.href="/team/"},Gr=()=>{try{return localStorage.getItem("nox-session")||""}catch{return""}},nf=n=>{try{n?localStorage.setItem("nox-session",n):localStorage.removeItem("nox-session")}catch{}},Gs=0,Iv=()=>{try{let n=JSON.parse(localStorage.getItem("nox-poll")||"null");return n&&Date.now()-n.started<15*6e4?n:null}catch{return null}},rr=()=>{clearTimeout(Gs),Gs=0;try{localStorage.removeItem("nox-poll")}catch{}},Os=`<a class="au-logo" href="#start" aria-label="Nox \u2013 Startseite">${af}<span>Nox Security</span></a>`;V1="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-send",H1=["DNS: DNSSEC, CAA und Nameserver","E-Mail-Schutz: SPF, DKIM und DMARC","Verschl\xFCsselung: Zertifikat, HTTPS und HSTS","Website: Sicherheits-Header und Cookies","Offenlegung und Software-Versionen","Bericht als PDF erstellen und senden"],mv=n=>new Promise(e=>setTimeout(e,n)),Lv=n=>(n||"").trim().toLowerCase().replace(/^[a-z]+:\/\//,"").replace(/^[^@/]*@/,"").replace(/[/?#].*$/,"").replace(/:\d+$/,"").replace(/\.$/,"").replace(/^www\./,""),G1=n=>/^([^\s.@]+\.)+[^\s.@\d][^\s.@]+$/.test(n),Qc=()=>`<form class="rq" novalidate data-scan><div class="rq-f"><label><span>Domain</span><input type="text" name="domain" placeholder="ihre-domain.ch" inputmode="url" autocapitalize="none" spellcheck="false" required></label><label><span>E-Mail</span><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required></label></div>${j0()}<p class="sc-err" role="alert" hidden></p><button class="btn btn--p" type="submit">Bericht anfordern ${en}</button><span class="hint">Der Bericht kommt als PDF per E-Mail. Kostenlos, ohne Konto. Gepr\xFCft wird nur, was \xF6ffentlich sichtbar ist. Mehr in der <a class="ulink" href="#datenschutz">Datenschutzerkl\xE4rung</a>.</span></form>`;document.addEventListener("click",n=>{let e=n.target.closest("[data-scan-again]");if(!e)return;let t=e.closest("[data-scanbox]");t.innerHTML=Qc(),pe("input",t).focus()});document.addEventListener("input",n=>{let e=n.target.name==="domain"&&n.target.closest("form[data-scan]");e&&Gc(e)});An=pe("#nav"),ar=pe("#mega"),Bs=pe("#megaIn"),of=pe("#scrim"),Wr=pe("#mnav"),sf=pe("#burger"),$1={finanz:"bank",technologie:"code",gesundheit:"health",bildung:"cap",industrie:"factory",handel:"box"},X1={ressourcen:"book",blog:"news",labs:"flask",glossar:"abc",events:"cal"},to=n=>n.replace('loading="lazy"','loading="eager"'),no=(n,e,t,i)=>`<a class="iitem" href="#${n}">${En(e)}<b>${t}</b>${i?`<small>${i}</small>`:""}</a>`,io=(n,e,t,i,r,s)=>`<div class="mfeat">${s?`<div class="mh">${s}</div>`:""}<a class="tpic" href="#${i}" tabindex="-1" aria-hidden="true">${n}</a>${s?"":`<div class="mh" style="margin-bottom:10px">${e}</div>`}<p>${t}</p>${Bn(i,r)}</div>`,lf=[["methodik","Methodik","So entsteht eine Note: Skala, Kategorien, Pr\xFCftiefe.","layers"],["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],...["glossar","blog","events","labs"].map(n=>{let e=Td.find(t=>t[0]===n);return[n,e[1],e[2],X1[n]]})],q1={"ueber-uns":"users",karriere:"cap",kontakt:"mail",partner:"vendor",support:"bell",presse:"news"},K1=n=>{let e=Math.ceil(n.length/2),t=[];for(let i=0;i<e;i++)t.push(n[i]),n[i+e]&&t.push(n[i+e]);return t},Z1={plattform:()=>{let n=Wt.filter(t=>St(t.id)),e=Ka.filter(([t])=>St(t));return`<div class="mega-grid" style="grid-template-columns:repeat(${n.length},minmax(0,1fr))">${n.map(t=>`<div class="mega-col">${En(t.icon)}<h4>${t.h}</h4><p>${t.tag}</p>${Bn(t.id,"Mehr erfahren")}<ul>${t.subs.filter(i=>St(i[0])).map(i=>`<li><a href="#${i[0]}">${i[1]}</a></li>`).join("")}</ul></div>`).join("")}</div>${e.length?`<div class="mega-foot"><b>Plattform</b>${e.map(([t,i])=>`<a href="#${t}">${i}</a>`).join("")}</div>`:""}`},loesungen:()=>`<div class="mg mg-sol">${(St("touren")?io(to(Qt("tour"))+dn("vendor"),"","Klicken Sie sich in Ihrem eigenen Tempo durch die Nox-Plattform.","touren","Touren ansehen","Produkt-Tour ansehen"):io(to(Qt("tour"))+dn("rating"),"","F\xFCnf Blickwinkel auf Ihr Risiko, eine Note als gemeinsame Sprache.","plattform","Plattform ansehen","Plattform im \xDCberblick")).replace('class="tpic"','class="tpic mini"')}${io(to(rt("laptop")),"","Ihre Mitarbeitenden nutzen KI l\xE4ngst. Sehen Sie, wohin die Daten gehen, setzen Sie verst\xE4ndliche Regeln und sichern Sie den Einsatz in drei Schritten.","ki-sicherheit","KI-Sicherheitszentrum ansehen","KI-Sicherheitszentrum")}<div><div class="mh">Branchen</div><div class="igrid">${ui.filter(n=>Fr(n.id)).map(n=>no(n.id,$1[n.id],n.name,n.short)).join("")}</div></div></div>`,ressourcen:()=>{let n=tr.filter(e=>St(e[0]));return`<div class="mg mg-res"><div class="mfeat"><div class="mh" style="margin-bottom:10px">Lieferanten-Risiko-Management</div><p>Alles, was Sie brauchen, um ein Lieferanten-Programm aufzubauen: geordnet nach der Aufgabe, vor der Sie gerade stehen.</p>${Bn("leitfaden","Zum Leitfaden")}</div><div><div class="mh rule">Lernen</div><div class="igrid">${lf.filter(e=>Fr(e[0])).map(e=>no(e[0],e[3],e[1],e[2])).join("")}</div></div></div>${n.length?`<div class="mega-foot"><b>Compliance</b>${n.map(e=>`<a href="#${e[0]}">${e[1]}</a>`).join("")}</div>`:""}`},tools:()=>{let n=K1(Pi.filter(e=>e[0]!=="ki-richtlinie"&&Fr(e[0])).sort((e,t)=>Ii(e[0])-Ii(t[0])));return`<div class="mg mg-tools">${io(to(rt("desk")),"KI-Richtlinien-Generator","Erstellen Sie kostenlos eine KI-Richtlinie samt Checkliste f\xFCr Ihr Team.","ki-richtlinie","KI-Richtlinie erstellen")}<div><div class="mh rule">Tools</div><div class="igrid">${no("pruefen","check","Gratis pr\xFCfen","DMARC, SPF, SSL und Header. Bericht per E-Mail.")}${n.map(e=>no(e[0],e[7],e[1],e[2])).join("")}</div></div></div>`},unternehmen:()=>`<div class="mg mg-co2">${io(to(rt("alps")),"\xDCber Nox","Ein Projekt aus der Schweiz, im Aufbau und offen \xFCber den eigenen Stand.","ueber-uns","Mehr \xFCber Nox")}<div><div class="mh rule">Unternehmen</div><div class="igrid">${qa.filter(([n])=>Fr(n)&&n!=="sicherheit").map(([n,e,t])=>no(n,q1[n]||"flag",e,t)).join("")}</div></div></div>`},$r=null,Zc=0,kv=()=>document.documentElement.style.setProperty("--mtop",Math.round(An.getBoundingClientRect().bottom)+"px");mt("[data-menu]",An).forEach(n=>{n.addEventListener("click",()=>$r===n.dataset.menu?mi():gv(n.dataset.menu)),n.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&performance.now()>Zc&&(clearTimeout(Zd),Zd=setTimeout(()=>gv(n.dataset.menu),$r?40:140))}),n.addEventListener("pointerleave",()=>clearTimeout(Zd))});mt(".nav-links>a, .nav-cta, .logo",An).forEach(n=>n.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&$r&&mi()}));ar.addEventListener("pointerleave",n=>{n.pointerType==="mouse"&&!(n.relatedTarget&&An.contains(n.relatedTarget))&&mi()});of.addEventListener("click",mi);addEventListener("keydown",n=>{n.key==="Escape"&&mi()});ro=(n,e)=>`<details><summary>${n}<i class="chev"></i></summary><div class="sub">${e}</div></details>`,di=n=>n.map(([e,t])=>`<a href="#${e}">${t}</a>`).join(""),ir=n=>n.filter(([e])=>Fr(e));Wr.innerHTML=ro("Plattform",di(ir([["plattform","\xDCbersicht"]]))+Wt.filter(n=>St(n.id)).map(n=>`<span class="grp">${n.h}</span>${di([[n.id,n.name],...n.subs.filter(e=>St(e[0])).map(e=>[e[0],e[1]])])}`).join("")+`<span class="grp">Mehr</span>${di(ir(Ka.slice(1)))}`)+ro("L\xF6sungen",di(ir([["ki-sicherheit","KI-Sicherheitszentrum"],["leitfaden","Leitfaden Lieferanten-Risiko"]]))+`<span class="grp">Branchen</span>${di(ir(ui.map(n=>[n.id,n.name])))}`)+(St("preise")?'<a class="top" href="#preise">Preise</a>':"")+ro("Ressourcen",di(ir(lf))+`<span class="grp">Compliance</span>${di(ir(tr.map(n=>[n[0],n[1]])))}`)+ro("Tools",di([["pruefen","Gratis pr\xFCfen"]])+di(ir(Pi.map(n=>[n[0],n[1]])).sort((n,e)=>Ii(n[0])-Ii(e[0]))))+(St("kunden")?'<a class="top" href="#kunden">Kunden</a>':"")+ro("Unternehmen",di(ir(qa)))+`<div class="acts">${St("demo")?'<a class="btn btn--p" href="#demo">Demo buchen</a>':""}<a class="btn btn--g" href="#kontakt">Kontakt</a><a class="btn btn--g" href="#login">Login</a></div>`;Or(Wr);mt(".nav-links>a",An).forEach(n=>{St(pi(n.getAttribute("href")))||n.remove()});mt(".nav-cta a",An).forEach(n=>{St(pi(n.getAttribute("href")))||n.remove()});sf.addEventListener("click",()=>{if(!!Wr.classList.contains("show"))return mi();kv(),Wr.classList.add("show"),An.classList.add("open"),sf.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden"});addEventListener("scroll",()=>{An.classList.toggle("stuck",scrollY>4),Zc=Math.max(Zc,performance.now()+300)},{passive:!0});addEventListener("resize",()=>{innerWidth>1200&&Wr.classList.contains("show")&&mi()});zr=(n,e)=>{let t=e.filter(([i])=>St(i));return t.length?`<div><h4>${n}</h4><ul>${t.map(([i,r])=>`<li><a href="#${i}">${r}</a></li>`).join("")}</ul></div>`:""};pe("#fcols").innerHTML=zr("Plattform",[...Ka,["preise","Preise"]])+zr("Produkte",Wt.map(n=>[n.id,n.h]).concat([["asm","Angriffsfl\xE4chen-Management"],["schatten-ki","Schatten-KI"]]))+zr("L\xF6sungen",[["ki-sicherheit","KI-Sicherheit"],...ui.map(n=>[n.id,n.name]),["leitfaden","Leitfaden"]])+zr("Compliance",tr.map(n=>[n[0],n[1]]))+zr("Ressourcen",[["ressourcen","\xDCbersicht"],...lf.map(([n,e])=>[n,e])])+zr("Tools",Pi.map(n=>[n[0],n[1]]))+zr("Unternehmen",[...qa.map(([n,e])=>[n,e]),["kunden","Kunden"],["login","Login"]]);pe("#fcols").style.setProperty("--n",pe("#fcols").children.length);mt("footer .f-bot a").forEach(n=>{St(pi(n.getAttribute("href")))||n.remove()});if(fo){let n=document.body.dataset.menu||"";mt(".nav-links>*").forEach(e=>e.classList.toggle("cur",!!n&&e.dataset.menu===n)),mt('a.btn[href$="#login"]').forEach(e=>e.textContent=Gr()?"Dashboard":"Login");for(let e of["laptop","desk","alps"])new Image().src=`${Yd}${e}.jpg`}else{let t=function(f,g){let b=so[f];mt(".tab",n).forEach(m=>{let p=m.dataset.tab===f;m.setAttribute("aria-selected",p),m.tabIndex=p?0:-1,p&&g&&m.focus()}),e.innerHTML=`<div class="tabpanel fadein"><div class="txt"><h2 class="h-m">${b.h}</h2><p>${b.tag}</p><a class="btn btn--p" href="#${b.id}">${b.name} ansehen ${en}</a></div><div class="shot">${Qt(b.id)}${dn(b.id)}</div></div>`,Or(e)},l=function(f,g){a=(f+s.length)%s.length,mt(".acc-card",i).forEach((b,m)=>b.classList.toggle("on",m===a)),mt("button",r).forEach((b,m)=>{b.classList.remove("on"),m===a&&(b.offsetWidth,b.classList.add("on"))}),clearTimeout(o),!Ws&&c&&innerWidth>760&&(o=setTimeout(()=>l(a+1),g?12e3:7e3))};Or(jc),Or(ef);for(let f of["marq"]){let g=pe("#"+f);g.innerHTML+=g.innerHTML,mt(":scope > *",g).slice(g.children.length/2).forEach(b=>b.setAttribute("aria-hidden","true"))}(function(){let g=pe("#typed"),b=["Domain","Lieferanten","Mitarbeitenden","Marke"];if(Ws)return;let m=0,p=b[0].length,S=-1,E=34;setInterval(()=>{if(E>0){E--;return}p+=S,g.textContent=b[m].slice(0,p),S<0&&p===0?(m=(m+1)%b.length,S=1,E=4):S>0&&p===b[m].length&&(S=-1,E=34)},62)})();let n=pe("#tabs"),e=pe("#tabpanel");n.innerHTML=Wt.map((f,g)=>`<button class="tab" role="tab" type="button" data-tab="${f.id}" aria-selected="${g===0}" tabindex="${g?-1:0}">${En(f.icon)}${f.h}</button>`).join(""),n.addEventListener("click",f=>{let g=f.target.closest(".tab");g&&t(g.dataset.tab)}),n.addEventListener("keydown",f=>{let g=Wt.findIndex(m=>m.id===pe('.tab[aria-selected="true"]',n).dataset.tab),b=f.key==="ArrowRight"?1:f.key==="ArrowLeft"?-1:0;b&&(f.preventDefault(),t(Wt[(g+b+Wt.length)%Wt.length].id,!0))}),t(Wt[0].id);let i=pe("#acc"),r=pe("#accTabs"),s=ui.slice(0,4);i.innerHTML=s.map((f,g)=>`<div class="acc-card${g===0?" on":""}" data-i="${g}" role="group" aria-label="${f.name}">${rt(f.photo,"",!0)}<div class="acc-in"><div><h3>${f.name}</h3><span class="tag">Anwendungsfall</span></div><div class="acc-foot"><p>${f.card}</p><a class="btn btn--s" href="#${f.id}">L\xF6sung ansehen ${en}</a></div></div></div>`).join(""),Or(i),r.innerHTML=s.map((f,g)=>`<button type="button" data-i="${g}" class="${g===0?"on":""}">${f.name}</button>`).join("");let a=0,o,c=!1;i.addEventListener("click",f=>{let g=f.target.closest(".acc-card");g&&!g.classList.contains("on")&&!f.target.closest("a")&&l(+g.dataset.i,!0)}),r.addEventListener("click",f=>{let g=f.target.closest("button");g&&l(+g.dataset.i,!0)}),new IntersectionObserver(([f])=>{c=f.isIntersecting,c?l(a):clearTimeout(o)},{threshold:.3}).observe(i),pe("#recogPic").innerHTML=rt("report","Hand h\xE4lt ein ausgedrucktes Berichtsblatt im Lampenlicht");let h=pe("#globe"),u=null;try{u=new Intl.DisplayNames(["de-CH"],{type:"region"})}catch{}Zg(h,{accent:"#e5383b",name:f=>{try{return u&&/^[A-Z]{2}$/.test(f.id)&&u.of(f.id)||f.properties.n}catch{return f.properties.n}},chip:f=>`<span>${f}</span>`}),new MutationObserver(()=>{h.dataset.state==="nogl"&&(pe("#gMsg").textContent="Die 3D-Weltkugel braucht WebGL. In diesem Browser ist es ausgeschaltet.")}).observe(h,{attributes:!0,attributeFilter:["data-state"]});for(let f of["laptop","desk","alps"])new Image().src=`${Yd}${f}.jpg`;tf(document),Xs(pi(location.hash),!1)}try{i0()}catch{}b0(document)});fetch("/pages.json",{cache:"no-store"}).then(n=>n.ok?n.json():null).catch(()=>null).then(n=>(window.NOX_PAGES=n,Promise.resolve().then(()=>(Nv(),Y1))));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
