(()=>{var ve=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};function _s(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Zh(n,e){return(n%e+e)%e}function Vv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Hv(n,e,t){return n!==e?(t-n)/(e-n):0}function ea(n,e,t){return(1-t)*n+t*e}function Gv(n,e,t,i){return ea(n,e,1-Math.exp(-t*i))}function Wv(n,e=1){return e-Math.abs(Zh(n,e*2)-e)}function $v(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function qv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Kv(n,e){return n+Math.random()*(e-n)}function Zv(n){return n*(.5-Math.random())}function Yv(n){n!==void 0&&(pf=n);let e=pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jv(n){return n*Qs}function Jv(n){return n*ls}function Qv(n){return(n&n-1)===0&&n!==0}function eb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function tb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nb(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yp(){let n=ra("canvas");return n.style.display="block",n}function cs(n){n in gf||(gf[n]=!0,console.warn(n))}function Sp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function ib(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nn?na:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:e,whitePoint:i,transfer:na,toXYZ:vf,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:vf,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function sh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ur.fromArray(n,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function bh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function gb(n,e,t,i,r,s,a,o){let c;if(e.side===Ht?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===wi,o),c===null)return null;Co.copy(o),Co.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Co);return l<t.near||l>t.far?null:{distance:l,point:Co.clone(),object:n}}function Po(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Eo),n.getVertexPosition(c,Ao),n.getVertexPosition(l,To);let h=gb(n,e,t,i,Eo,Ao,To,Cf);if(h){let u=new B;Bi.getBarycoord(Cf,Eo,Ao,To,u),r&&(h.uv=Bi.getInterpolatedAttribute(r,o,c,l,u,new Ne)),s&&(h.uv1=Bi.getInterpolatedAttribute(s,o,c,l,u,new Ne)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,c,l,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new B,materialIndex:0};Bi.getNormal(Eo,Ao,To,d.normal),h.face=d,h.barycoord=u}return h}function wr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Yt(n){let e={};for(let t=0;t<n.length;t++){let i=wr(n[t]);for(let r in i)e[r]=i[r]}return e}function vb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}function Do(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Mb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function tu(n,e,t,i){let r=Lb(i);switch(t){case Hh:return n*e;case Wh:return n*e/r.components*r.byteLength;case ml:return n*e/r.components*r.byteLength;case $h:return n*e*2/r.components*r.byteLength;case gl:return n*e*2/r.components*r.byteLength;case Gh:return n*e*3/r.components*r.byteLength;case kn:return n*e*4/r.components*r.byteLength;case vl:return n*e*4/r.components*r.byteLength;case Aa:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:case yl:return Math.max(n,16)*Math.max(e,8)/4;case bl:case _l:return Math.max(n,8)*Math.max(e,8)/2;case Sl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bl:case Ol:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hl:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wl:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lb(n){switch(n){case qn:case Uh:return{byteLength:1,components:1};case gs:case Bh:case vs:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case ji:case dl:case ai:return{byteLength:4,components:1};case Oh:case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var Ki,Zi,kf,Ih,Nf,Dh,Ff,ri,wi,Ht,si,Mi,gr,Lh,kh,Nh,zf,Oi,Uf,Bf,Of,Vf,Hf,Gf,Wf,$f,ko,No,Xf,qf,Kf,Zf,Yf,jf,Jf,Qf,ep,nl,il,rl,vr,sl,al,ol,ll,Fh,tp,np,Ei,ip,rp,sp,ap,op,lp,cp,zh,yr,Sr,cl,hl,Ma,Vi,Wn,Fo,Dn,hp,Ea,_n,ul,Yi,qn,Uh,Bh,gs,dl,ji,ai,vs,fl,pl,bs,Oh,Vh,Hh,Gh,kn,os,xs,Wh,ml,$h,gl,vl,Aa,Ta,Ra,Ca,bl,xl,_l,yl,Sl,wl,Ml,El,Al,Tl,Rl,Cl,Pl,Il,Dl,Ll,kl,Nl,Fl,zl,Ul,Bl,Ol,Vl,Hl,Gl,Wl,$l,ta,zo,Lo,wh,Mh,Eh,up,dp,Xh,fp,Nn,rn,br,na,ht,pr,Ah,pp,mp,gp,qh,vp,bp,xp,_p,Th,Kh,$n,ia,ti,$t,pf,Qs,ls,Yh,Ne,Ln,B,th,mf,Ge,nh,gf,vf,bf,at,qr,Uo,rb,hs,sb,rh,Zt,Et,Bo,ni,sa,Oo,Hi,vi,Vn,mo,Kr,Zr,Yr,Li,ki,hr,Zs,go,vo,ur,ab,Ys,ah,Gi,bi,oh,bo,Ni,lh,xo,ch,Wi,Dt,jr,Hn,ob,lb,Fi,_o,bn,xf,_f,Xn,aa,cb,yf,Jr,xi,yo,js,hb,ub,Sf,wf,Mf,Ef,db,Qr,hh,an,Gn,_i,uh,yi,es,ts,Af,dh,fh,ph,mh,gh,vh,Bi,wp,zi,So,it,Xt,fb,$i,oa,Lt,wo,pb,sn,la,ca,Kt,mb,Pn,xh,ns,xn,Js,Vt,ii,Tf,dr,Mo,Rf,Eo,Ao,To,_h,Ro,Cf,Co,on,us,Mp,bb,xb,yn,ha,Ui,Pf,If,qt,is,rs,Vo,ua,Ho,mr,_b,ds,da,yh,yb,Sb,In,fr,wb,Io,fs,xr,fa,pa,Go,ma,ga,va,ba,Wo,$o,_r,Xo,qo,Ko,Sn,Xi,Zo,Yo,jo,xa,qi,Jo,Qo,Ep,el,_a,Sh,Df,Lf,Rh,ya,Ch,ps,Sa,tl,Qh,Eb,eu,Ab,Tb,Rb,Cb,Pb,Ib,Db,Ph,xt,Z1,ms,wa,nu=ve(()=>{Ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kf=0,Ih=1,Nf=2,Dh=1,Ff=2,ri=3,wi=0,Ht=1,si=2,Mi=0,gr=1,Lh=2,kh=3,Nh=4,zf=5,Oi=100,Uf=101,Bf=102,Of=103,Vf=104,Hf=200,Gf=201,Wf=202,$f=203,ko=204,No=205,Xf=206,qf=207,Kf=208,Zf=209,Yf=210,jf=211,Jf=212,Qf=213,ep=214,nl=0,il=1,rl=2,vr=3,sl=4,al=5,ol=6,ll=7,Fh=0,tp=1,np=2,Ei=0,ip=1,rp=2,sp=3,ap=4,op=5,lp=6,cp=7,zh=300,yr=301,Sr=302,cl=303,hl=304,Ma=306,Vi=1e3,Wn=1001,Fo=1002,Dn=1003,hp=1004,Ea=1005,_n=1006,ul=1007,Yi=1008,qn=1009,Uh=1010,Bh=1011,gs=1012,dl=1013,ji=1014,ai=1015,vs=1016,fl=1017,pl=1018,bs=1020,Oh=35902,Vh=35899,Hh=1021,Gh=1022,kn=1023,os=1026,xs=1027,Wh=1028,ml=1029,$h=1030,gl=1031,vl=1033,Aa=33776,Ta=33777,Ra=33778,Ca=33779,bl=35840,xl=35841,_l=35842,yl=35843,Sl=36196,wl=37492,Ml=37496,El=37808,Al=37809,Tl=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Dl=37815,Ll=37816,kl=37817,Nl=37818,Fl=37819,zl=37820,Ul=37821,Bl=36492,Ol=36494,Vl=36495,Hl=36283,Gl=36284,Wl=36285,$l=36286,ta=2300,zo=2301,Lo=2302,wh=2400,Mh=2401,Eh=2402,up=3200,dp=3201,Xh=0,fp=1,Nn="",rn="srgb",br="srgb-linear",na="linear",ht="srgb",pr=7680,Ah=519,pp=512,mp=513,gp=514,qh=515,vp=516,bp=517,xp=518,_p=519,Th=35044,Kh="300 es",$n=2e3,ia=2001,ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,Qs=Math.PI/180,ls=180/Math.PI;Yh={DEG2RAD:Qs,RAD2DEG:ls,generateUUID:_s,clamp:Qe,euclideanModulo:Zh,mapLinear:Vv,inverseLerp:Hv,lerp:ea,damp:Gv,pingpong:Wv,smoothstep:$v,smootherstep:Xv,randInt:qv,randFloat:Kv,randFloatSpread:Zv,seededRandom:Yv,degToRad:jv,radToDeg:Jv,isPowerOfTwo:Qv,ceilPowerOfTwo:eb,floorPowerOfTwo:tb,setQuaternionFromProperEuler:nb,normalize:nn,denormalize:ss},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*x,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),E=Math.atan2(M,p*w);m=Math.sin(m*E)/M,o=Math.sin(o*E)/M}let b=o*w;if(c=c*m+d*b,l=l*m+f*b,h=h*m+g*b,u=u*m+x*b,m===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new B,mf=new Ln,Ge=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],w=r[1],y=r[4],b=r[7],M=r[2],E=r[5],C=r[8];return s[0]=a*x+o*w+c*M,s[3]=a*m+o*y+c*E,s[6]=a*p+o*b+c*C,s[1]=l*x+h*w+u*M,s[4]=l*m+h*y+u*E,s[7]=l*p+h*b+u*C,s[2]=d*x+f*w+g*M,s[5]=d*m+f*y+g*E,s[8]=d*p+f*b+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,g=t*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nh.makeScale(e,t)),this}rotate(e){return this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nh=new Ge;gf={};vf=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at=ib();Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=ra("canvas")),qr.width=e.width,qr.height=e.height;let r=qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Si(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rb=0,hs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ih(r[a].image)):s.push(ih(r[a]))}else s=ih(r);i.url=s}return t||(e.images[this.uuid]=i),i}};sb=0,rh=new B,Zt=class n extends ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wn,r=Wn,s=_n,a=Yi,o=kn,c=qn,l=n.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=_s(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=zh;Zt.DEFAULT_ANISOTROPY=1;Et=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(f+1)/2,M=(p+1)/2,E=(h+d)/4,C=(u+x)/4,T=(g+m)/4;return y>b&&y>M?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=C/i):b>M?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=E/r,s=T/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=C/s,r=T/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bo=class extends ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Zt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Bo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},sa=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Oo=class extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(s,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mo.copy(i.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),go.subVectors(this.max,Zs),Kr.subVectors(e.a,Zs),Zr.subVectors(e.b,Zs),Yr.subVectors(e.c,Zs),Li.subVectors(Zr,Kr),ki.subVectors(Yr,Zr),hr.subVectors(Kr,Yr);let t=[0,-Li.z,Li.y,0,-ki.z,ki.y,0,-hr.z,hr.y,Li.z,0,-Li.x,ki.z,0,-ki.x,hr.z,0,-hr.x,-Li.y,Li.x,0,-ki.y,ki.x,0,-hr.y,hr.x,0];return!sh(t,Kr,Zr,Yr,go)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,Kr,Zr,Yr,go))?!1:(vo.crossVectors(Li,ki),t=[vo.x,vo.y,vo.z],sh(t,Kr,Zr,Yr,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,mo=new Hi,Kr=new B,Zr=new B,Yr=new B,Li=new B,ki=new B,hr=new B,Zs=new B,go=new B,vo=new B,ur=new B;ab=new Hi,Ys=new B,ah=new B,Gi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ab.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ys,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(ah)),this.expandByPoint(Ys.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bi=new B,oh=new B,bo=new B,Ni=new B,lh=new B,xo=new B,ch=new B,Wi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){oh.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(oh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=Ni.dot(this.direction),c=-Ni.dot(bo),l=Ni.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oh).addScaledVector(bo,d),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let i=bi.dot(this.direction),r=bi.dot(bi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,r,s){lh.subVectors(t,e),xo.subVectors(i,e),ch.crossVectors(lh,xo);let a=this.direction.dot(ch),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,e);let c=o*this.direction.dot(xo.crossVectors(Ni,xo));if(c<0)return null;let l=o*this.direction.dot(lh.cross(Ni));if(l<0||c+l>a)return null;let h=-o*Ni.dot(ch);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class n{constructor(e,t,i,r,s,a,o,c,l,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,h,u,d,f,g,x,m)}set(e,t,i,r,s,a,o,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/jr.setFromMatrixColumn(e,0).length(),s=1/jr.setFromMatrixColumn(e,1).length(),a=1/jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ob,e,lb)}lookAt(e,t,i){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Fi.crossVectors(i,bn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Fi.crossVectors(i,bn)),Fi.normalize(),_o.crossVectors(bn,Fi),r[0]=Fi.x,r[4]=_o.x,r[8]=bn.x,r[1]=Fi.y,r[5]=_o.y,r[9]=bn.y,r[2]=Fi.z,r[6]=_o.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],w=i[3],y=i[7],b=i[11],M=i[15],E=r[0],C=r[4],T=r[8],v=r[12],_=r[1],R=r[5],k=r[9],L=r[13],z=r[2],I=r[6],F=r[10],G=r[14],V=r[3],Z=r[7],te=r[11],Q=r[15];return s[0]=a*E+o*_+c*z+l*V,s[4]=a*C+o*R+c*I+l*Z,s[8]=a*T+o*k+c*F+l*te,s[12]=a*v+o*L+c*G+l*Q,s[1]=h*E+u*_+d*z+f*V,s[5]=h*C+u*R+d*I+f*Z,s[9]=h*T+u*k+d*F+f*te,s[13]=h*v+u*L+d*G+f*Q,s[2]=g*E+x*_+m*z+p*V,s[6]=g*C+x*R+m*I+p*Z,s[10]=g*T+x*k+m*F+p*te,s[14]=g*v+x*L+m*G+p*Q,s[3]=w*E+y*_+b*z+M*V,s[7]=w*C+y*R+b*I+M*Z,s[11]=w*T+y*k+b*F+M*te,s[15]=w*v+y*L+b*G+M*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*o*d+i*l*d+r*o*f-i*c*f)+x*(+t*c*f-t*l*d+s*a*d-r*a*f+r*l*h-s*c*h)+m*(+t*l*u-t*o*f-s*a*u+i*a*f+s*o*h-i*l*h)+p*(-r*o*h-t*c*u+t*o*d+r*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=u*m*l-x*d*l+x*c*f-o*m*f-u*c*p+o*d*p,y=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,b=h*x*l-g*u*l+g*o*f-a*x*f-h*o*p+a*u*p,M=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,E=t*w+i*y+r*b+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=w*C,e[1]=(x*d*s-u*m*s-x*r*f+i*m*f+u*r*p-i*d*p)*C,e[2]=(o*m*s-x*c*s+x*r*l-i*m*l-o*r*p+i*c*p)*C,e[3]=(u*c*s-o*d*s-u*r*l+i*d*l+o*r*f-i*c*f)*C,e[4]=y*C,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*C,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*p-t*c*p)*C,e[7]=(a*d*s-h*c*s+h*r*l-t*d*l-a*r*f+t*c*f)*C,e[8]=b*C,e[9]=(g*u*s-h*x*s-g*i*f+t*x*f+h*i*p-t*u*p)*C,e[10]=(a*x*s-g*o*s+g*i*l-t*x*l-a*i*p+t*o*p)*C,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*f-t*o*f)*C,e[12]=M*C,e[13]=(h*x*r-g*u*r+g*i*d-t*x*d-h*i*m+t*u*m)*C,e[14]=(g*o*r-a*x*r-g*i*c+t*x*c+a*i*m-t*o*m)*C,e[15]=(a*u*r-h*o*r+h*i*c-t*u*c-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,g=s*u,x=a*h,m=a*u,p=o*u,w=c*l,y=c*h,b=c*u,M=i.x,E=i.y,C=i.z;return r[0]=(1-(x+p))*M,r[1]=(f+b)*M,r[2]=(g-y)*M,r[3]=0,r[4]=(f-b)*E,r[5]=(1-(d+p))*E,r[6]=(m+w)*E,r[7]=0,r[8]=(g+y)*C,r[9]=(m-w)*C,r[10]=(1-(d+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=jr.set(r[0],r[1],r[2]).length(),a=jr.set(r[4],r[5],r[6]).length(),o=jr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hn.copy(this);let l=1/s,h=1/a,u=1/o;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=$n,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),g,x;if(c)g=s/(a-s),x=a*s/(a-s);else if(o===$n)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===ia)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=$n,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),g,x;if(c)g=1/(a-s),x=a/(a-s);else if(o===$n)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===ia)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},jr=new B,Hn=new Dt,ob=new B(0,0,0),lb=new B(1,1,1),Fi=new B,_o=new B,bn=new B,xf=new Dt,_f=new Ln,Xn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _f.setFromEuler(this),this.setFromQuaternion(_f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cb=0,yf=new B,Jr=new Ln,xi=new Dt,yo=new B,js=new B,hb=new B,ub=new Ln,Sf=new B(1,0,0),wf=new B(0,1,0),Mf=new B(0,0,1),Ef={type:"added"},db={type:"removed"},Qr={type:"childadded",child:null},hh={type:"childremoved",child:null},an=class n extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Xn,i=new Ln,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Ge}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(Sf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Mf,e)}translateOnAxis(e,t){return yf.copy(e).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yo.copy(e):yo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(js,yo,this.up):xi.lookAt(yo,js,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Jr.setFromRotationMatrix(xi),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ef),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(db),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ef),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,hb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,ub,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};an.DEFAULT_UP=new B(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn=new B,_i=new B,uh=new B,yi=new B,es=new B,ts=new B,Af=new B,dh=new B,fh=new B,ph=new B,mh=new Et,gh=new Et,vh=new Et,Bi=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Gn.subVectors(e,t),r.cross(Gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Gn.subVectors(r,t),_i.subVectors(i,t),uh.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(_i),c=Gn.dot(uh),l=_i.dot(_i),h=_i.dot(uh),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yi.x),c.addScaledVector(a,yi.y),c.addScaledVector(o,yi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return mh.setScalar(0),gh.setScalar(0),vh.setScalar(0),mh.fromBufferAttribute(e,t),gh.fromBufferAttribute(e,i),vh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(mh,s.x),a.addScaledVector(gh,s.y),a.addScaledVector(vh,s.z),a}static isFrontFacing(e,t,i,r){return Gn.subVectors(i,t),_i.subVectors(e,t),Gn.cross(_i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Gn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;es.subVectors(r,i),ts.subVectors(s,i),dh.subVectors(e,i);let c=es.dot(dh),l=ts.dot(dh);if(c<=0&&l<=0)return t.copy(i);fh.subVectors(e,r);let h=es.dot(fh),u=ts.dot(fh);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(es,a);ph.subVectors(e,s);let f=es.dot(ph),g=ts.dot(ph);if(g>=0&&f<=g)return t.copy(s);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(ts,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Af.subVectors(s,r),o=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Af,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(i).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},So={h:0,s:0,l:0};it=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=Zh(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=bh(a,s,e+1/3),this.g=bh(a,s,e),this.b=bh(a,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return at.workingToColorSpace(Xt.copy(this),e),Math.round(Qe(Xt.r*255,0,255))*65536+Math.round(Qe(Xt.g*255,0,255))*256+Math.round(Qe(Xt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Xt.copy(this),t);let i=Xt.r,r=Xt.g,s=Xt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=rn){at.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,r=Xt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(So);let i=ea(zi.h,So.h,t),r=ea(zi.s,So.s,t),s=ea(zi.l,So.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new it;it.NAMES=wp;fb=0,$i=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=gr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=No,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ko&&(i.blendSrc=this.blendSrc),this.blendDst!==No&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oa=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lt=new B,wo=new Ne,pb=0,sn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Th,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),e}},la=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ca=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Kt=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},mb=0,Pn=new Dt,xh=new an,ns=new B,xn=new Hi,Js=new Hi,Vt=new B,ii=class n extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jh(e)?ca:la)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(xn.min,Js.min),xn.expandByPoint(Vt),Vt.addVectors(xn.max,Js.max),xn.expandByPoint(Vt)):(xn.expandByPoint(Js.min),xn.expandByPoint(Js.max))}xn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Vt.fromBufferAttribute(o,l),c&&(ns.fromBufferAttribute(e,l),Vt.add(ns)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new B,c[T]=new B;let l=new B,h=new B,u=new B,d=new Ne,f=new Ne,g=new Ne,x=new B,m=new B;function p(T,v,_){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,v),g.fromBufferAttribute(s,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[T].add(x),o[v].add(x),o[_].add(x),c[T].add(m),c[v].add(m),c[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,v=w.length;T<v;++T){let _=w[T],R=_.start,k=_.count;for(let L=R,z=R+k;L<z;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new B,b=new B,M=new B,E=new B;function C(T){M.fromBufferAttribute(r,T),E.copy(M);let v=o[T];y.copy(v),y.sub(M.multiplyScalar(M.dot(v))).normalize(),b.crossVectors(E,v);let R=b.dot(c[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,v=w.length;T<v;++T){let _=w[T],R=_.start,k=_.count;for(let L=R,z=R+k;L<z;L+=3)C(e.getX(L+0)),C(e.getX(L+1)),C(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new B,s=new B,a=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tf=new Dt,dr=new Wi,Mo=new Gi,Rf=new B,Eo=new B,Ao=new B,To=new B,_h=new B,Ro=new B,Cf=new B,Co=new B,on=class extends an{constructor(e=new ii,t=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ro.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(_h.fromBufferAttribute(u,e),a?Ro.addScaledVector(_h,h):Ro.addScaledVector(_h.sub(t),h))}t.add(Ro)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(s),dr.copy(e.ray).recast(e.near),!(Mo.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Mo,Rf)===null||dr.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Tf.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Tf),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,M=y;b<M;b+=3){let E=o.getX(b),C=o.getX(b+1),T=o.getX(b+2);r=Po(this,p,e,i,l,h,u,E,C,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);r=Po(this,a,e,i,l,h,u,w,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,M=y;b<M;b+=3){let E=b,C=b+1,T=b+2;r=Po(this,p,e,i,l,h,u,E,C,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=m,y=m+1,b=m+2;r=Po(this,a,e,i,l,h,u,w,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};us=class n extends ii{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(x,m,p,w,y,b,M,E,C,T,v){let _=b/C,R=M/T,k=b/2,L=M/2,z=E/2,I=C+1,F=T+1,G=0,V=0,Z=new B;for(let te=0;te<F;te++){let Q=te*R-L;for(let le=0;le<I;le++){let Me=le*_-k;Z[x]=Me*w,Z[m]=Q*y,Z[p]=z,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(le/C),u.push(1-te/T),G+=1}}for(let te=0;te<T;te++)for(let Q=0;Q<C;Q++){let le=d+Q+I*te,Me=d+Q+I*(te+1),je=d+(Q+1)+I*(te+1),Oe=d+(Q+1)+I*te;c.push(le,Me,Oe),c.push(Me,je,Oe),V+=6}o.addGroup(f,V,v),f+=V,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Mp={clone:wr,merge:Yt},bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bb,this.fragmentShader=xb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=vb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ha=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new B,Pf=new Ne,If=new Ne,qt=class extends ha{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,If),t.subVectors(If,Pf)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,rs=1,Vo=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(is,rs,e,t);r.layers=this.layers,this.add(r);let s=new qt(is,rs,e,t);s.layers=this.layers,this.add(s);let a=new qt(is,rs,e,t);a.layers=this.layers,this.add(a);let o=new qt(is,rs,e,t);o.layers=this.layers,this.add(o);let c=new qt(is,rs,e,t);c.layers=this.layers,this.add(c);let l=new qt(is,rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ua=class extends Zt{constructor(e=[],t=yr,i,r,s,a,o,c,l,h){super(e,t,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ho=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ua(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new us(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:Mi});s.uniforms.tEquirect.value=t;let a=new on(r,s),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=_n),new Vo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},mr=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},_b={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_b)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},da=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yh=new B,yb=new B,Sb=new Ge,In=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=yh.subVectors(i,t).cross(yb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(yh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sb.getNormalMatrix(e),r=this.coplanarPoint(yh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fr=new Gi,wb=new Ne(.5,.5),Io=new B,fs=class{constructor(e=new In,t=new In,i=new In,r=new In,s=new In,a=new In){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],w=s[12],y=s[13],b=s[14],M=s[15];if(r[0].setComponents(l-a,f-h,p-g,M-w).normalize(),r[1].setComponents(l+a,f+h,p+g,M+w).normalize(),r[2].setComponents(l+o,f+u,p+x,M+y).normalize(),r[3].setComponents(l-o,f-u,p-x,M-y).normalize(),i)r[4].setComponents(c,d,m,b).normalize(),r[5].setComponents(l-c,f-d,p-m,M-b).normalize();else if(r[4].setComponents(l-c,f-d,p-m,M-b).normalize(),t===$n)r[5].setComponents(l+c,f+d,p+m,M+b).normalize();else if(t===ia)r[5].setComponents(c,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){fr.center.set(0,0,0);let t=wb.distanceTo(e.center);return fr.radius=.7071067811865476+t,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Io.x=r.normal.x>0?e.max.x:e.min.x,Io.y=r.normal.y>0?e.max.y:e.min.y,Io.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xr=class extends Zt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends Zt{constructor(e,t,i=ji,r,s,a,o=Dn,c=Dn,l,h=os,u=1){if(h!==os&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pa=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Go=class n extends ii{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(s.slice(),3)),this.setAttribute("uv",new Kt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let y=new B,b=new B,M=new B;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],b),f(t[E+2],M),c(y,b,M,w)}function c(w,y,b,M){let E=M+1,C=[];for(let T=0;T<=E;T++){C[T]=[];let v=w.clone().lerp(b,T/E),_=y.clone().lerp(b,T/E),R=E-T;for(let k=0;k<=R;k++)k===0&&T===E?C[T][k]=v:C[T][k]=v.clone().lerp(_,k/R)}for(let T=0;T<E;T++)for(let v=0;v<2*(E-T)-1;v++){let _=Math.floor(v/2);v%2===0?(d(C[T][_+1]),d(C[T+1][_]),d(C[T][_])):(d(C[T][_+1]),d(C[T+1][_+1]),d(C[T+1][_]))}}function l(w){let y=new B;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(w),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function h(){let w=new B;for(let y=0;y<s.length;y+=3){w.x=s[y+0],w.y=s[y+1],w.z=s[y+2];let b=m(w)/2/Math.PI+.5,M=p(w)/Math.PI+.5;a.push(b,1-M)}g(),u()}function u(){for(let w=0;w<a.length;w+=6){let y=a[w+0],b=a[w+2],M=a[w+4],E=Math.max(y,b,M),C=Math.min(y,b,M);E>.9&&C<.1&&(y<.2&&(a[w+0]+=1),b<.2&&(a[w+2]+=1),M<.2&&(a[w+4]+=1))}}function d(w){s.push(w.x,w.y,w.z)}function f(w,y){let b=w*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let w=new B,y=new B,b=new B,M=new B,E=new Ne,C=new Ne,T=new Ne;for(let v=0,_=0;v<s.length;v+=9,_+=6){w.set(s[v+0],s[v+1],s[v+2]),y.set(s[v+3],s[v+4],s[v+5]),b.set(s[v+6],s[v+7],s[v+8]),E.set(a[_+0],a[_+1]),C.set(a[_+2],a[_+3]),T.set(a[_+4],a[_+5]),M.copy(w).add(y).add(b).divideScalar(3);let R=m(M);x(E,_+0,w,R),x(C,_+2,y,R),x(T,_+4,b,R)}}function x(w,y,b,M){M<0&&w.x===1&&(a[y]=w.x-1),b.x===0&&b.z===0&&(a[y]=M/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ma=class n extends Go{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ga=class n extends ii{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let w=p*d-a;for(let y=0;y<l;y++){let b=y*u-s;g.push(b,-w,0),x.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){let y=w+l*p,b=w+l*(p+1),M=w+1+l*(p+1),E=w+1+l*p;f.push(y,b,E),f.push(b,M,E)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},va=class n extends ii{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new B,d=new B,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let w=[],y=p/i,b=0;p===0&&a===0?b=.5/t:p===i&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let E=M/t;u.x=-e*Math.cos(r+E*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+E*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+b,1-y),w.push(l++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){let y=h[p][w+1],b=h[p][w],M=h[p+1][w],E=h[p+1][w+1];(p!==0||a>0)&&f.push(y,b,E),(p!==i-1||c<Math.PI)&&f.push(b,M,E)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ba=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wo=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};_r=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends _r{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:s=e,o=2*t-i;break;case Eh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Mh:a=e,c=2*i-t;break;case Eh:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,b=f*m-f*x;for(let M=0;M!==o;++M)s[M]=p*a[h+M]+w*a[l+M]+y*a[c+M]+b*a[u+M];return s}},qo=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Ko=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case zo:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Mb(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Lo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=zo;Xi=class extends Sn{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=ta;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;Zo=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};Zo.prototype.ValueTypeName="color";Yo=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};Yo.prototype.ValueTypeName="number";jo=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ln.slerpFlat(s,0,a,l-o,a,l,c);return s}},xa=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends Sn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ta;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;Jo=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};Jo.prototype.ValueTypeName="vector";Qo=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ep=new Qo,el=class{constructor(e){this.manager=e!==void 0?e:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";_a=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sh=new Dt,Df=new B,Lf=new B,Rh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lf),t.updateMatrixWorld(),Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ya=class extends ha{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ch=class extends Rh{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends _a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Ch}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sa=class extends _a{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},tl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Qh="\\[\\]\\.:\\/",Eb=new RegExp("["+Qh+"]","g"),eu="[^"+Qh+"]",Ab="[^"+Qh.replace("\\.","")+"]",Tb=/((?:WC+[\/:])*)/.source.replace("WC",eu),Rb=/(WCOD+)?/.source.replace("WCOD",Ab),Cb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),Pb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),Ib=new RegExp("^"+Tb+Rb+Cb+Pb+"$"),Db=["material","materials","bones","map"],Ph=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eb,"")}static parseTrackName(e){let t=Ib.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Db.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Ph;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Z1=new Float32Array(1),ms=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},wa=class extends ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Zp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Nb(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}function gy(n,e,t,i,r,s,a){let o=new it(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,M=g(y);M===null?p(o,c):M&&M.isColor&&(p(M,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,b){let M=g(b);M&&(M.isCubeTexture||M.mapping===Ma)?(h===void 0&&(h=new on(new us(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:wr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Mr.copy(b.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(Mr)),h.material.toneMapped=at.getTransfer(M.colorSpace)!==ht,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new on(new ga(2,2),new yn({name:"BackgroundMaterial",uniforms:wr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=at.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(Xl,Jh(n)),i.buffers.color.setClear(Xl.r,Xl.g,Xl.b,b,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:m,dispose:w}}function vy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(_,R,k,L,z){let I=!1,F=u(L,k,R);s!==F&&(s=F,l(s.object)),I=f(_,L,k,z),I&&g(_,L,k,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,b(_,R,k,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,R,k){let L=k.wireframe===!0,z=i[_.id];z===void 0&&(z={},i[_.id]=z);let I=z[R.id];I===void 0&&(I={},z[R.id]=I);let F=I[L];return F===void 0&&(F=d(c()),I[L]=F),F}function d(_){let R=[],k=[],L=[];for(let z=0;z<t;z++)R[z]=0,k[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:L,object:_,attributes:{},index:null}}function f(_,R,k,L){let z=s.attributes,I=R.attributes,F=0,G=k.getAttributes();for(let V in G)if(G[V].location>=0){let te=z[V],Q=I[V];if(Q===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),te===void 0||te.attribute!==Q||Q&&te.data!==Q.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function g(_,R,k,L){let z={},I=R.attributes,F=0,G=k.getAttributes();for(let V in G)if(G[V].location>=0){let te=I[V];te===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(te=_.instanceColor));let Q={};Q.attribute=te,te&&te.data&&(Q.data=te.data),z[V]=Q,F++}s.attributes=z,s.attributesNum=F,s.index=L}function x(){let _=s.newAttributes;for(let R=0,k=_.length;R<k;R++)_[R]=0}function m(_){p(_,0)}function p(_,R){let k=s.newAttributes,L=s.enabledAttributes,z=s.attributeDivisors;k[_]=1,L[_]===0&&(n.enableVertexAttribArray(_),L[_]=1),z[_]!==R&&(n.vertexAttribDivisor(_,R),z[_]=R)}function w(){let _=s.newAttributes,R=s.enabledAttributes;for(let k=0,L=R.length;k<L;k++)R[k]!==_[k]&&(n.disableVertexAttribArray(k),R[k]=0)}function y(_,R,k,L,z,I,F){F===!0?n.vertexAttribIPointer(_,R,k,z,I):n.vertexAttribPointer(_,R,k,L,z,I)}function b(_,R,k,L){x();let z=L.attributes,I=k.getAttributes(),F=R.defaultAttributeValues;for(let G in I){let V=I[G];if(V.location>=0){let Z=z[G];if(Z===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Z!==void 0){let te=Z.normalized,Q=Z.itemSize,le=e.get(Z);if(le===void 0)continue;let Me=le.buffer,je=le.type,Oe=le.bytesPerElement,Y=je===n.INT||je===n.UNSIGNED_INT||Z.gpuType===dl;if(Z.isInterleavedBufferAttribute){let j=Z.data,me=j.stride,Ce=Z.offset;if(j.isInstancedInterleavedBuffer){for(let ge=0;ge<V.locationSize;ge++)p(V.location+ge,j.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ge=0;ge<V.locationSize;ge++)m(V.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ge=0;ge<V.locationSize;ge++)y(V.location+ge,Q/V.locationSize,je,te,me*Oe,(Ce+Q/V.locationSize*ge)*Oe,Y)}else{if(Z.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)p(V.location+j,Z.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let j=0;j<V.locationSize;j++)m(V.location+j);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let j=0;j<V.locationSize;j++)y(V.location+j,Q/V.locationSize,je,te,Q*Oe,Q/V.locationSize*j*Oe,Y)}}else if(F!==void 0){let te=F[G];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(V.location,te);break;case 3:n.vertexAttrib3fv(V.location,te);break;case 4:n.vertexAttrib4fv(V.location,te);break;default:n.vertexAttrib1fv(V.location,te)}}}}w()}function M(){T();for(let _ in i){let R=i[_];for(let k in R){let L=R[k];for(let z in L)h(L[z].object),delete L[z];delete R[k]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let R=i[_.id];for(let k in R){let L=R[k];for(let z in L)h(L[z].object),delete L[z];delete R[k]}delete i[_.id]}function C(_){for(let R in i){let k=i[R];if(k[_.id]===void 0)continue;let L=k[_.id];for(let z in L)h(L[z].object),delete L[z];delete k[_.id]}}function T(){v(),a=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function by(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function xy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==kn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let T=C===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==qn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ai&&!T)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:M,maxSamples:E}}function _y(n){let e=this,t=null,i=0,r=!1,s=!1,a=new In,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let w=s?0:i,y=w*4,b=p.clippingState||null;c.value=b,b=h(g,d,y,f);for(let M=0;M!==y;++M)b[M]=t[M];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=f;y!==x;++y,b+=4)a.copy(u[y]).applyMatrix4(w,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function yy(n){let e=new WeakMap;function t(a,o){return o===cl?a.mapping=yr:o===hl&&(a.mapping=Sr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===cl||o===hl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ho(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function wy(n){let e=[],t=[],i=[],r=n,s=n-Ss+1+Ap.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Ss?c=Ap[a-n+Ss-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*f),y=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,T=E>2?0:-1,v=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];w.set(v,x*g*E),y.set(d,m*g*E);let _=[E,E,E,E,E,E];b.set(_,p*g*E)}let M=new ii;M.setAttribute("position",new sn(w,x)),M.setAttribute("uv",new sn(y,m)),M.setAttribute("faceIndex",new sn(b,p)),e.push(M),r>Ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Cp(n,e,t){let i=new ni(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ql(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function My(n,e,t){let i=new Float32Array(Tr),r=new B(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vu(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Pp(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vu(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ip(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function vu(){return`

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
	`}function Ey(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===cl||c===hl,h=c===yr||c===Sr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Zl(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Zl(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ay(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&cs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ty(n,e,t,i){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let y=0,b=w.length;y<b;y+=3){let M=w[y+0],E=w[y+1],C=w[y+2];d.push(M,E,E,C,C,M)}}else if(g!==void 0){let w=g.array;x=g.version;for(let y=0,b=w.length/3-1;y<b;y+=3){let M=y+0,E=y+1,C=y+2;d.push(M,E,E,C,C,M)}}else return;let m=new(jh(d)?ca:la)(d,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Ry(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*x[w];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Cy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Py(n,e,t){let i=new WeakMap,r=new Et;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let v=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*M*4*u),C=new sa(E,b,M,u);C.type=ai,C.needsUpdate=!0;let T=y*4;for(let _=0;_<u;_++){let R=m[_],k=p[_],L=w[_],z=b*M*4*_;for(let I=0;I<R.count;I++){let F=I*T;f===!0&&(r.fromBufferAttribute(R,I),E[z+F+0]=r.x,E[z+F+1]=r.y,E[z+F+2]=r.z,E[z+F+3]=0),g===!0&&(r.fromBufferAttribute(k,I),E[z+F+4]=r.x,E[z+F+5]=r.y,E[z+F+6]=r.z,E[z+F+7]=0),x===!0&&(r.fromBufferAttribute(L,I),E[z+F+8]=r.x,E[z+F+9]=r.y,E[z+F+10]=r.z,E[z+F+11]=L.itemSize===4?r.w:1)}}d={count:u,texture:C,size:new Ne(b,M)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Iy(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}function Ms(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Lp[r];if(s===void 0&&(s=new Float32Array(r),Lp[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jl(n,e){let t=kp[e];t===void 0&&(t=new Int32Array(e),kp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Dy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function Fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;zp.set(i),n.uniformMatrix2fv(this.addr,!1,zp),Ft(t,i)}}function zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Fp.set(i),n.uniformMatrix3fv(this.addr,!1,Fp),Ft(t,i)}}function Uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Np.set(i),n.uniformMatrix4fv(this.addr,!1,Np),Ft(t,i)}}function By(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function Gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function qy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Dp.compareFunction=qh,s=Dp):s=Yp,t.setTexture2D(e||s,r)}function Ky(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Jp,r)}function Zy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Qp,r)}function Yy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||jp,r)}function jy(n){switch(n){case 5126:return Dy;case 35664:return Ly;case 35665:return ky;case 35666:return Ny;case 35674:return Fy;case 35675:return zy;case 35676:return Uy;case 5124:case 35670:return By;case 35667:case 35671:return Oy;case 35668:case 35672:return Vy;case 35669:case 35673:return Hy;case 5125:return Gy;case 36294:return Wy;case 36295:return $y;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Yy}}function Jy(n,e){n.uniform1fv(this.addr,e)}function Qy(n,e){let t=Ms(e,this.size,2);n.uniform2fv(this.addr,t)}function eS(n,e){let t=Ms(e,this.size,3);n.uniform3fv(this.addr,t)}function tS(n,e){let t=Ms(e,this.size,4);n.uniform4fv(this.addr,t)}function nS(n,e){let t=Ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iS(n,e){let t=Ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rS(n,e){let t=Ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sS(n,e){n.uniform1iv(this.addr,e)}function aS(n,e){n.uniform2iv(this.addr,e)}function oS(n,e){n.uniform3iv(this.addr,e)}function lS(n,e){n.uniform4iv(this.addr,e)}function cS(n,e){n.uniform1uiv(this.addr,e)}function hS(n,e){n.uniform2uiv(this.addr,e)}function uS(n,e){n.uniform3uiv(this.addr,e)}function dS(n,e){n.uniform4uiv(this.addr,e)}function fS(n,e,t){let i=this.cache,r=e.length,s=jl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ft(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Yp,s[a])}function pS(n,e,t){let i=this.cache,r=e.length,s=jl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ft(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Jp,s[a])}function mS(n,e,t){let i=this.cache,r=e.length,s=jl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ft(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Qp,s[a])}function gS(n,e,t){let i=this.cache,r=e.length,s=jl(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ft(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||jp,s[a])}function vS(n){switch(n){case 5126:return Jy;case 35664:return Qy;case 35665:return eS;case 35666:return tS;case 35674:return nS;case 35675:return iS;case 35676:return rS;case 5124:case 35670:return sS;case 35667:case 35671:return aS;case 35668:case 35672:return oS;case 35669:case 35673:return lS;case 5125:return cS;case 36294:return hS;case 36295:return uS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return fS;case 35679:case 36299:case 36307:return pS;case 35680:case 36300:case 36308:case 36293:return mS;case 36289:case 36303:case 36311:case 36292:return gS}}function Up(n,e){n.seq.push(e),n.map[e.id]=e}function bS(n,e,t){let i=n.name,r=i.length;for(lu.lastIndex=0;;){let s=lu.exec(i),a=lu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Up(t,l===void 0?new cu(o,n,e):new hu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new uu(o),Up(t,u)),t=u}}}function Bp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function yS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function SS(n){at._getMatrix(Op,at.workingColorSpace,n);let e=`mat3( ${Op.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case na:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+yS(n.getShaderSource(e),o)}else return s}function wS(n,e){let t=SS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function MS(n,e){let t;switch(e){case ip:t="Linear";break;case rp:t="Reinhard";break;case sp:t="Cineon";break;case ap:t="ACESFilmic";break;case lp:t="AgX";break;case cp:t="Neutral";break;case op:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ES(){at.getLuminanceCoefficients(Kl);let n=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function TS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function RS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Pa(n){return n!==""}function Hp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function du(n){return n.replace(CS,IS)}function IS(n,e){let t=Ke[e];if(t===void 0){let i=PS.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return du(t)}function Wp(n){return n.replace(DS,LS)}function LS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $p(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function kS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ff?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function NS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case Sr:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function FS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Sr&&(e="ENVMAP_MODE_REFRACTION"),e}function zS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fh:e="ENVMAP_BLENDING_MULTIPLY";break;case tp:e="ENVMAP_BLENDING_MIX";break;case np:e="ENVMAP_BLENDING_ADD";break}return e}function US(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function BS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=kS(t),l=NS(t),h=FS(t),u=zS(t),d=US(t),f=AS(t),g=TS(s),x=r.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(m=[$p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[$p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ei?MS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,wS("linearToOutputTexel",t.outputColorSpace),ES(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=du(a),a=Hp(a,t),a=Gp(a,t),o=du(o),o=Hp(o,t),o=Gp(o,t),a=Wp(a),o=Wp(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=w+m+a,b=w+p+o,M=Bp(r,r.VERTEX_SHADER,y),E=Bp(r,r.FRAGMENT_SHADER,b);r.attachShader(x,M),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(R){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(x)||"",L=r.getShaderInfoLog(M)||"",z=r.getShaderInfoLog(E)||"",I=k.trim(),F=L.trim(),G=z.trim(),V=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,E);else{let te=Vp(r,M,"vertex"),Q=Vp(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+te+`
`+Q)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(F===""||G==="")&&(Z=!1);Z&&(R.diagnostics={runnable:V,programLog:I,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:p}})}r.deleteShader(M),r.deleteShader(E),T=new ws(r,x),v=RS(r,x)}let T;this.getUniforms=function(){return T===void 0&&C(this),T};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,xS)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_S++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}function VS(n,e,t,i,r,s,a){let o=new aa,c=new fu,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,R,k,L){let z=k.fog,I=L.geometry,F=v.isMeshStandardMaterial?k.environment:null,G=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),V=G&&G.mapping===Ma?G.image.height:null,Z=g[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let te=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=te!==void 0?te.length:0,le=0;I.morphAttributes.position!==void 0&&(le=1),I.morphAttributes.normal!==void 0&&(le=2),I.morphAttributes.color!==void 0&&(le=3);let Me,je,Oe,Y;if(Z){let ct=oi[Z];Me=ct.vertexShader,je=ct.fragmentShader}else Me=v.vertexShader,je=v.fragmentShader,c.update(v),Oe=c.getVertexShaderID(v),Y=c.getFragmentShaderID(v);let j=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ce=L.isInstancedMesh===!0,ge=L.isBatchedMesh===!0,Je=!!v.map,Ot=!!v.matcap,D=!!G,ut=!!v.aoMap,He=!!v.lightMap,De=!!v.bumpMap,X=!!v.normalMap,ye=!!v.displacementMap,oe=!!v.emissiveMap,Pe=!!v.metalnessMap,Pt=!!v.roughnessMap,It=v.anisotropy>0,P=v.clearcoat>0,S=v.dispersion>0,H=v.iridescence>0,K=v.sheen>0,ee=v.transmission>0,q=It&&!!v.anisotropyMap,Re=P&&!!v.clearcoatMap,ce=P&&!!v.clearcoatNormalMap,Ee=P&&!!v.clearcoatRoughnessMap,Ae=H&&!!v.iridescenceMap,re=H&&!!v.iridescenceThicknessMap,pe=K&&!!v.sheenColorMap,ze=K&&!!v.sheenRoughnessMap,Te=!!v.specularMap,de=!!v.specularColorMap,Xe=!!v.specularIntensityMap,N=ee&&!!v.transmissionMap,se=ee&&!!v.thicknessMap,he=!!v.gradientMap,_e=!!v.alphaMap,ne=v.alphaTest>0,J=!!v.alphaHash,we=!!v.extensions,$e=Ei;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&($e=n.toneMapping);let vt={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Me,fragmentShader:je,defines:v.defines,customVertexShaderID:Oe,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:ge,batchingColor:ge&&L._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&L.instanceColor!==null,instancingMorph:Ce&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:br,alphaToCoverage:!!v.alphaToCoverage,map:Je,matcap:Ot,envMap:D,envMapMode:D&&G.mapping,envMapCubeUVHeight:V,aoMap:ut,lightMap:He,bumpMap:De,normalMap:X,displacementMap:d&&ye,emissiveMap:oe,normalMapObjectSpace:X&&v.normalMapType===fp,normalMapTangentSpace:X&&v.normalMapType===Xh,metalnessMap:Pe,roughnessMap:Pt,anisotropy:It,anisotropyMap:q,clearcoat:P,clearcoatMap:Re,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ee,dispersion:S,iridescence:H,iridescenceMap:Ae,iridescenceThicknessMap:re,sheen:K,sheenColorMap:pe,sheenRoughnessMap:ze,specularMap:Te,specularColorMap:de,specularIntensityMap:Xe,transmission:ee,transmissionMap:N,thicknessMap:se,gradientMap:he,opaque:v.transparent===!1&&v.blending===gr&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:ne,alphaHash:J,combine:v.combine,mapUv:Je&&x(v.map.channel),aoMapUv:ut&&x(v.aoMap.channel),lightMapUv:He&&x(v.lightMap.channel),bumpMapUv:De&&x(v.bumpMap.channel),normalMapUv:X&&x(v.normalMap.channel),displacementMapUv:ye&&x(v.displacementMap.channel),emissiveMapUv:oe&&x(v.emissiveMap.channel),metalnessMapUv:Pe&&x(v.metalnessMap.channel),roughnessMapUv:Pt&&x(v.roughnessMap.channel),anisotropyMapUv:q&&x(v.anisotropyMap.channel),clearcoatMapUv:Re&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(v.sheenRoughnessMap.channel),specularMapUv:Te&&x(v.specularMap.channel),specularColorMapUv:de&&x(v.specularColorMap.channel),specularIntensityMapUv:Xe&&x(v.specularIntensityMap.channel),transmissionMapUv:N&&x(v.transmissionMap.channel),thicknessMapUv:se&&x(v.thicknessMap.channel),alphaMapUv:_e&&x(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(X||It),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Je||_e),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:le,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Je&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:oe&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===si,flipSided:v.side===Ht,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:we&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&v.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(w(_,v),y(_,v),_.push(n.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function w(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function y(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)}function b(v){let _=g[v.type],R;if(_){let k=oi[_];R=Mp.clone(k.uniforms)}else R=v.uniforms;return R}function M(v,_){let R;for(let k=0,L=h.length;k<L;k++){let z=h[k];if(z.cacheKey===_){R=z,++R.usedTimes;break}}return R===void 0&&(R=new BS(n,_,v,s),h.push(R)),R}function E(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function C(v){c.remove(v)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:M,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:T}}function HS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function GS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,d,f,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||GS),i.length>1&&i.sort(d||Xp),r.length>1&&r.sort(d||Xp)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function WS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new qp,n.set(i,[a])):r>=s.length?(a=new qp,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function $S(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new it};break;case"SpotLight":t={position:new B,direction:new B,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function XS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function KS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ZS(n){let e=new $S,t=XS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let r=new B,s=new Dt,a=new Dt;function o(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,w=0,y=0,b=0,M=0,E=0,C=0;l.sort(KS);for(let v=0,_=l.length;v<_;v++){let R=l[v],k=R.color,L=R.intensity,z=R.distance,I=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*L,u+=k.g*L,d+=k.b*L;else if(R.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(R.sh.coefficients[F],L);C++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,V=t.get(R);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=R.shadow.matrix,w++}i.directional[f]=F,f++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(k).multiplyScalar(L),F.distance=z,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,i.spot[x]=F;let G=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,G.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=G.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=I,b++}x++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(k).multiplyScalar(L),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=F,m++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let G=R.shadow,V=t.get(R);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(L),F.groundColor.copy(R.groundColor).multiplyScalar(L),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==w||T.numPointShadows!==y||T.numSpotShadows!==b||T.numSpotMaps!==M||T.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=b+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,T.directionalLength=f,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=w,T.numPointShadows=y,T.numSpotShadows=b,T.numSpotMaps=M,T.numLightProbes=C,i.version=qS++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let y=l[p];if(y.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function Kp(n){let e=new ZS(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function YS(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Kp(n),e.set(r,[o])):s>=a.length?(o=new Kp(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function QS(n,e,t){let i=new fs,r=new Ne,s=new Ne,a=new Et,o=new Wo({depthPacking:dp}),c=new $o,l={},h=t.maxTextureSize,u={[wi]:Ht,[Ht]:wi,[si]:si},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:jS,fragmentShader:JS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ii;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new on(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dh;let p=this.type;this.render=function(E,C,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=n.getRenderTarget(),_=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Mi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=p!==ri&&this.type===ri,z=p===ri&&this.type!==ri;for(let I=0,F=E.length;I<F;I++){let G=E[I],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let Z=V.getFrameExtents();if(r.multiply(Z),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,V.mapSize.y=s.y)),V.map===null||L===!0||z===!0){let Q=this.type!==ri?{minFilter:Dn,magFilter:Dn}:{};V.map!==null&&V.map.dispose(),V.map=new ni(r.x,r.y,Q),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let te=V.getViewportCount();for(let Q=0;Q<te;Q++){let le=V.getViewport(Q);a.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),k.viewport(a),V.updateMatrices(G,Q),i=V.getFrustum(),b(C,T,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===ri&&w(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,_,R)};function w(E,C){let T=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ni(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,T,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,T,f,x,null)}function y(E,C,T,v){let _=null,R=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)_=R;else if(_=T.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=_.uuid,L=C.uuid,z=l[k];z===void 0&&(z={},l[k]=z);let I=z[L];I===void 0&&(I=_.clone(),z[L]=I,C.addEventListener("dispose",M)),_=I}if(_.visible=C.visible,_.wireframe=C.wireframe,v===ri?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=n.properties.get(_);k.light=T}return _}function b(E,C,T,v,_){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===ri)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let L=e.update(E),z=E.material;if(Array.isArray(z)){let I=L.groups;for(let F=0,G=I.length;F<G;F++){let V=I[F],Z=z[V.materialIndex];if(Z&&Z.visible){let te=y(E,Z,v,_);E.onBeforeShadow(n,E,C,T,L,te,V),n.renderBufferDirect(T,null,L,te,E,V),E.onAfterShadow(n,E,C,T,L,te,V)}}}else if(z.visible){let I=y(E,z,v,_);E.onBeforeShadow(n,E,C,T,L,I,null),n.renderBufferDirect(T,null,L,I,E,null),E.onAfterShadow(n,E,C,T,L,I,null)}}let k=E.children;for(let L=0,z=k.length;L<z;L++)b(k[L],C,T,v,_)}function M(E){E.target.removeEventListener("dispose",M);for(let T in l){let v=l[T],_=E.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}function tw(n,e){function t(){let N=!1,se=new Et,he=null,_e=new Et(0,0,0,0);return{setMask:function(ne){he!==ne&&!N&&(n.colorMask(ne,ne,ne,ne),he=ne)},setLocked:function(ne){N=ne},setClear:function(ne,J,we,$e,vt){vt===!0&&(ne*=$e,J*=$e,we*=$e),se.set(ne,J,we,$e),_e.equals(se)===!1&&(n.clearColor(ne,J,we,$e),_e.copy(se))},reset:function(){N=!1,he=null,_e.set(-1,0,0,0)}}}function i(){let N=!1,se=!1,he=null,_e=null,ne=null;return{setReversed:function(J){if(se!==J){let we=e.get("EXT_clip_control");J?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),se=J;let $e=ne;ne=null,this.setClear($e)}},getReversed:function(){return se},setTest:function(J){J?j(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(J){he!==J&&!N&&(n.depthMask(J),he=J)},setFunc:function(J){if(se&&(J=ew[J]),_e!==J){switch(J){case nl:n.depthFunc(n.NEVER);break;case il:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case sl:n.depthFunc(n.EQUAL);break;case al:n.depthFunc(n.GEQUAL);break;case ol:n.depthFunc(n.GREATER);break;case ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=J}},setLocked:function(J){N=J},setClear:function(J){ne!==J&&(se&&(J=1-J),n.clearDepth(J),ne=J)},reset:function(){N=!1,he=null,_e=null,ne=null,se=!1}}}function r(){let N=!1,se=null,he=null,_e=null,ne=null,J=null,we=null,$e=null,vt=null;return{setTest:function(ct){N||(ct?j(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(ct){se!==ct&&!N&&(n.stencilMask(ct),se=ct)},setFunc:function(ct,gi,ei){(he!==ct||_e!==gi||ne!==ei)&&(n.stencilFunc(ct,gi,ei),he=ct,_e=gi,ne=ei)},setOp:function(ct,gi,ei){(J!==ct||we!==gi||$e!==ei)&&(n.stencilOp(ct,gi,ei),J=ct,we=gi,$e=ei)},setLocked:function(ct){N=ct},setClear:function(ct){vt!==ct&&(n.clearStencil(ct),vt=ct)},reset:function(){N=!1,se=null,he=null,_e=null,ne=null,J=null,we=null,$e=null,vt=null}}}let s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,y=null,b=null,M=null,E=null,C=new it(0,0,0),T=0,v=!1,_=null,R=null,k=null,L=null,z=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=G>=2);let Z=null,te={},Q=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),Me=new Et().fromArray(Q),je=new Et().fromArray(le);function Oe(N,se,he,_e){let ne=new Uint8Array(4),J=n.createTexture();n.bindTexture(N,J),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<he;we++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(se+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return J}let Y={};Y[n.TEXTURE_2D]=Oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(vr),De(!1),X(Ih),j(n.CULL_FACE),ut(Mi);function j(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function me(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ce(N,se){return u[N]!==se?(n.bindFramebuffer(N,se),u[N]=se,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=se),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=se),!0):!1}function ge(N,se){let he=f,_e=!1;if(N){he=d.get(se),he===void 0&&(he=[],d.set(se,he));let ne=N.textures;if(he.length!==ne.length||he[0]!==n.COLOR_ATTACHMENT0){for(let J=0,we=ne.length;J<we;J++)he[J]=n.COLOR_ATTACHMENT0+J;he.length=ne.length,_e=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,_e=!0);_e&&n.drawBuffers(he)}function Je(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Ot={[Oi]:n.FUNC_ADD,[Uf]:n.FUNC_SUBTRACT,[Bf]:n.FUNC_REVERSE_SUBTRACT};Ot[Of]=n.MIN,Ot[Vf]=n.MAX;let D={[Hf]:n.ZERO,[Gf]:n.ONE,[Wf]:n.SRC_COLOR,[ko]:n.SRC_ALPHA,[Yf]:n.SRC_ALPHA_SATURATE,[Kf]:n.DST_COLOR,[Xf]:n.DST_ALPHA,[$f]:n.ONE_MINUS_SRC_COLOR,[No]:n.ONE_MINUS_SRC_ALPHA,[Zf]:n.ONE_MINUS_DST_COLOR,[qf]:n.ONE_MINUS_DST_ALPHA,[jf]:n.CONSTANT_COLOR,[Jf]:n.ONE_MINUS_CONSTANT_COLOR,[Qf]:n.CONSTANT_ALPHA,[ep]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(N,se,he,_e,ne,J,we,$e,vt,ct){if(N===Mi){x===!0&&(me(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),N!==zf){if(N!==m||ct!==v){if((p!==Oi||b!==Oi)&&(n.blendEquation(n.FUNC_ADD),p=Oi,b=Oi),ct)switch(N){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.ONE,n.ONE);break;case kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,y=null,M=null,E=null,C.set(0,0,0),T=0,m=N,v=ct}return}ne=ne||se,J=J||he,we=we||_e,(se!==p||ne!==b)&&(n.blendEquationSeparate(Ot[se],Ot[ne]),p=se,b=ne),(he!==w||_e!==y||J!==M||we!==E)&&(n.blendFuncSeparate(D[he],D[_e],D[J],D[we]),w=he,y=_e,M=J,E=we),($e.equals(C)===!1||vt!==T)&&(n.blendColor($e.r,$e.g,$e.b,vt),C.copy($e),T=vt),m=N,v=!1}function He(N,se){N.side===si?me(n.CULL_FACE):j(n.CULL_FACE);let he=N.side===Ht;se&&(he=!he),De(he),N.blending===gr&&N.transparent===!1?ut(Mi):ut(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let _e=N.stencilWrite;o.setTest(_e),_e&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(N){_!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),_=N)}function X(N){N!==kf?(j(n.CULL_FACE),N!==R&&(N===Ih?n.cullFace(n.BACK):N===Nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),R=N}function ye(N){N!==k&&(F&&n.lineWidth(N),k=N)}function oe(N,se,he){N?(j(n.POLYGON_OFFSET_FILL),(L!==se||z!==he)&&(n.polygonOffset(se,he),L=se,z=he)):me(n.POLYGON_OFFSET_FILL)}function Pe(N){N?j(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Pt(N){N===void 0&&(N=n.TEXTURE0+I-1),Z!==N&&(n.activeTexture(N),Z=N)}function It(N,se,he){he===void 0&&(Z===null?he=n.TEXTURE0+I-1:he=Z);let _e=te[he];_e===void 0&&(_e={type:void 0,texture:void 0},te[he]=_e),(_e.type!==N||_e.texture!==se)&&(Z!==he&&(n.activeTexture(he),Z=he),n.bindTexture(N,se||Y[N]),_e.type=N,_e.texture=se)}function P(){let N=te[Z];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(N){Me.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Me.copy(N))}function ze(N){je.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),je.copy(N))}function Te(N,se){let he=l.get(se);he===void 0&&(he=new WeakMap,l.set(se,he));let _e=he.get(N);_e===void 0&&(_e=n.getUniformBlockIndex(se,N.name),he.set(N,_e))}function de(N,se){let _e=l.get(se).get(N);c.get(se)!==_e&&(n.uniformBlockBinding(se,_e,N.__bindingPointIndex),c.set(se,_e))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,te={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,y=null,b=null,M=null,E=null,C=new it(0,0,0),T=0,v=!1,_=null,R=null,k=null,L=null,z=null,Me.set(0,0,n.canvas.width,n.canvas.height),je.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:me,bindFramebuffer:Ce,drawBuffers:ge,useProgram:Je,setBlending:ut,setMaterial:He,setFlipSided:De,setCullFace:X,setLineWidth:ye,setPolygonOffset:oe,setScissorTest:Pe,activeTexture:Pt,bindTexture:It,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:H,texImage2D:Ae,texImage3D:re,updateUBOMapping:Te,uniformBlockBinding:de,texStorage2D:ce,texStorage3D:Ee,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:q,compressedTexSubImage3D:Re,scissor:pe,viewport:ze,reset:Xe}}function nw(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return f?new OffscreenCanvas(P,S):ra("canvas")}function x(P,S,H){let K=1,ee=It(P);if((ee.width>H||ee.height>H)&&(K=H/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let q=Math.floor(K*ee.width),Re=Math.floor(K*ee.height);u===void 0&&(u=g(q,Re));let ce=S?g(q,Re):u;return ce.width=q,ce.height=Re,ce.getContext("2d").drawImage(P,0,0,q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+q+"x"+Re+")."),ce}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,S,H,K,ee=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=S;if(S===n.RED&&(H===n.FLOAT&&(q=n.R32F),H===n.HALF_FLOAT&&(q=n.R16F),H===n.UNSIGNED_BYTE&&(q=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.R8UI),H===n.UNSIGNED_SHORT&&(q=n.R16UI),H===n.UNSIGNED_INT&&(q=n.R32UI),H===n.BYTE&&(q=n.R8I),H===n.SHORT&&(q=n.R16I),H===n.INT&&(q=n.R32I)),S===n.RG&&(H===n.FLOAT&&(q=n.RG32F),H===n.HALF_FLOAT&&(q=n.RG16F),H===n.UNSIGNED_BYTE&&(q=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RG8UI),H===n.UNSIGNED_SHORT&&(q=n.RG16UI),H===n.UNSIGNED_INT&&(q=n.RG32UI),H===n.BYTE&&(q=n.RG8I),H===n.SHORT&&(q=n.RG16I),H===n.INT&&(q=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(q=n.RGB16UI),H===n.UNSIGNED_INT&&(q=n.RGB32UI),H===n.BYTE&&(q=n.RGB8I),H===n.SHORT&&(q=n.RGB16I),H===n.INT&&(q=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),H===n.UNSIGNED_INT&&(q=n.RGBA32UI),H===n.BYTE&&(q=n.RGBA8I),H===n.SHORT&&(q=n.RGBA16I),H===n.INT&&(q=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),S===n.RGBA){let Re=ee?na:at.getTransfer(K);H===n.FLOAT&&(q=n.RGBA32F),H===n.HALF_FLOAT&&(q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(q=Re===ht?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(P,S){let H;return P?S===null||S===ji||S===bs?H=n.DEPTH24_STENCIL8:S===ai?H=n.DEPTH32F_STENCIL8:S===gs&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ji||S===bs?H=n.DEPTH_COMPONENT24:S===ai?H=n.DEPTH_COMPONENT32F:S===gs&&(H=n.DEPTH_COMPONENT16),H}function M(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Dn&&P.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){let S=P.target;S.removeEventListener("dispose",E),T(S),S.isVideoTexture&&h.delete(S)}function C(P){let S=P.target;S.removeEventListener("dispose",C),_(S)}function T(P){let S=i.get(P);if(S.__webglInit===void 0)return;let H=P.source,K=d.get(H);if(K){let ee=K[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&v(P),Object.keys(K).length===0&&d.delete(H)}i.remove(P)}function v(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let H=P.source,K=d.get(H);delete K[S.__cacheKey],a.memory.textures--}function _(P){let S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ee=0;ee<S.__webglFramebuffer[K].length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[K][ee]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=P.textures;for(let K=0,ee=H.length;K<ee;K++){let q=i.get(H[K]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(H[K])}i.remove(P)}let R=0;function k(){R=0}function L(){let P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function z(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function I(P,S){let H=i.get(P);if(P.isVideoTexture&&Pe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,P,S);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function F(P,S){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Y(H,P,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function G(P,S){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){Y(H,P,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function V(P,S){let H=i.get(P);if(P.version>0&&H.__version!==P.version){j(H,P,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let Z={[Vi]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[Fo]:n.MIRRORED_REPEAT},te={[Dn]:n.NEAREST,[hp]:n.NEAREST_MIPMAP_NEAREST,[Ea]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[ul]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},Q={[pp]:n.NEVER,[_p]:n.ALWAYS,[mp]:n.LESS,[qh]:n.LEQUAL,[gp]:n.EQUAL,[xp]:n.GEQUAL,[vp]:n.GREATER,[bp]:n.NOTEQUAL};function le(P,S){if(S.type===ai&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===_n||S.magFilter===ul||S.magFilter===Ea||S.magFilter===Yi||S.minFilter===_n||S.minFilter===ul||S.minFilter===Ea||S.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Z[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Z[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Z[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,te[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,te[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Q[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Dn||S.minFilter!==Ea&&S.minFilter!==Yi||S.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Me(P,S){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));let K=S.source,ee=d.get(K);ee===void 0&&(ee={},d.set(K,ee));let q=z(S);if(q!==P.__cacheKey){ee[q]===void 0&&(ee[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[q].usedTimes++;let Re=ee[P.__cacheKey];Re!==void 0&&(ee[P.__cacheKey].usedTimes--,Re.usedTimes===0&&v(S)),P.__cacheKey=q,P.__webglTexture=ee[q].texture}return H}function je(P,S,H){return Math.floor(Math.floor(P/H)/S)}function Oe(P,S,H,K){let q=P.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,K,S.data);else{q.sort((re,pe)=>re.start-pe.start);let Re=0;for(let re=1;re<q.length;re++){let pe=q[Re],ze=q[re],Te=pe.start+pe.count,de=je(ze.start,S.width,4),Xe=je(pe.start,S.width,4);ze.start<=Te+1&&de===Xe&&je(ze.start+ze.count-1,S.width,4)===de?pe.count=Math.max(pe.count,ze.start+ze.count-pe.start):(++Re,q[Re]=ze)}q.length=Re+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let re=0,pe=q.length;re<pe;re++){let ze=q[re],Te=Math.floor(ze.start/4),de=Math.ceil(ze.count/4),Xe=Te%S.width,N=Math.floor(Te/S.width),se=de,he=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Xe,N,se,he,H,K,S.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Y(P,S,H){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let ee=Me(P,S),q=S.source;t.bindTexture(K,P.__webglTexture,n.TEXTURE0+H);let Re=i.get(q);if(q.version!==Re.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);let ce=at.getPrimaries(at.workingColorSpace),Ee=S.colorSpace===Nn?null:at.getPrimaries(S.colorSpace),Ae=S.colorSpace===Nn||ce===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let re=x(S.image,!1,r.maxTextureSize);re=Pt(S,re);let pe=s.convert(S.format,S.colorSpace),ze=s.convert(S.type),Te=y(S.internalFormat,pe,ze,S.colorSpace,S.isVideoTexture);le(K,S);let de,Xe=S.mipmaps,N=S.isVideoTexture!==!0,se=Re.__version===void 0||ee===!0,he=q.dataReady,_e=M(S,re);if(S.isDepthTexture)Te=b(S.format===xs,S.type),se&&(N?t.texStorage2D(n.TEXTURE_2D,1,Te,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Te,re.width,re.height,0,pe,ze,null));else if(S.isDataTexture)if(Xe.length>0){N&&se&&t.texStorage2D(n.TEXTURE_2D,_e,Te,Xe[0].width,Xe[0].height);for(let ne=0,J=Xe.length;ne<J;ne++)de=Xe[ne],N?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,pe,ze,de.data):t.texImage2D(n.TEXTURE_2D,ne,Te,de.width,de.height,0,pe,ze,de.data);S.generateMipmaps=!1}else N?(se&&t.texStorage2D(n.TEXTURE_2D,_e,Te,re.width,re.height),he&&Oe(S,re,pe,ze)):t.texImage2D(n.TEXTURE_2D,0,Te,re.width,re.height,0,pe,ze,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Te,Xe[0].width,Xe[0].height,re.depth);for(let ne=0,J=Xe.length;ne<J;ne++)if(de=Xe[ne],S.format!==kn)if(pe!==null)if(N){if(he)if(S.layerUpdates.size>0){let we=tu(de.width,de.height,S.format,S.type);for(let $e of S.layerUpdates){let vt=de.data.subarray($e*we/de.data.BYTES_PER_ELEMENT,($e+1)*we/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,$e,de.width,de.height,1,pe,vt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,re.depth,pe,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,Te,de.width,de.height,re.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,re.depth,pe,ze,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,Te,de.width,de.height,re.depth,0,pe,ze,de.data)}else{N&&se&&t.texStorage2D(n.TEXTURE_2D,_e,Te,Xe[0].width,Xe[0].height);for(let ne=0,J=Xe.length;ne<J;ne++)de=Xe[ne],S.format!==kn?pe!==null?N?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,pe,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,Te,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,pe,ze,de.data):t.texImage2D(n.TEXTURE_2D,ne,Te,de.width,de.height,0,pe,ze,de.data)}else if(S.isDataArrayTexture)if(N){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Te,re.width,re.height,re.depth),he)if(S.layerUpdates.size>0){let ne=tu(re.width,re.height,S.format,S.type);for(let J of S.layerUpdates){let we=re.data.subarray(J*ne/re.data.BYTES_PER_ELEMENT,(J+1)*ne/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,pe,ze,we)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,ze,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,re.width,re.height,re.depth,0,pe,ze,re.data);else if(S.isData3DTexture)N?(se&&t.texStorage3D(n.TEXTURE_3D,_e,Te,re.width,re.height,re.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,ze,re.data)):t.texImage3D(n.TEXTURE_3D,0,Te,re.width,re.height,re.depth,0,pe,ze,re.data);else if(S.isFramebufferTexture){if(se)if(N)t.texStorage2D(n.TEXTURE_2D,_e,Te,re.width,re.height);else{let ne=re.width,J=re.height;for(let we=0;we<_e;we++)t.texImage2D(n.TEXTURE_2D,we,Te,ne,J,0,pe,ze,null),ne>>=1,J>>=1}}else if(Xe.length>0){if(N&&se){let ne=It(Xe[0]);t.texStorage2D(n.TEXTURE_2D,_e,Te,ne.width,ne.height)}for(let ne=0,J=Xe.length;ne<J;ne++)de=Xe[ne],N?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,pe,ze,de):t.texImage2D(n.TEXTURE_2D,ne,Te,pe,ze,de);S.generateMipmaps=!1}else if(N){if(se){let ne=It(re);t.texStorage2D(n.TEXTURE_2D,_e,Te,ne.width,ne.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,ze,re)}else t.texImage2D(n.TEXTURE_2D,0,Te,pe,ze,re);m(S)&&p(K),Re.__version=q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function j(P,S,H){if(S.image.length!==6)return;let K=Me(P,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);let q=i.get(ee);if(ee.version!==q.__version||K===!0){t.activeTexture(n.TEXTURE0+H);let Re=at.getPrimaries(at.workingColorSpace),ce=S.colorSpace===Nn?null:at.getPrimaries(S.colorSpace),Ee=S.colorSpace===Nn||Re===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++)!Ae&&!re?pe[J]=x(S.image[J],!0,r.maxCubemapSize):pe[J]=re?S.image[J].image:S.image[J],pe[J]=Pt(S,pe[J]);let ze=pe[0],Te=s.convert(S.format,S.colorSpace),de=s.convert(S.type),Xe=y(S.internalFormat,Te,de,S.colorSpace),N=S.isVideoTexture!==!0,se=q.__version===void 0||K===!0,he=ee.dataReady,_e=M(S,ze);le(n.TEXTURE_CUBE_MAP,S);let ne;if(Ae){N&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Xe,ze.width,ze.height);for(let J=0;J<6;J++){ne=pe[J].mipmaps;for(let we=0;we<ne.length;we++){let $e=ne[we];S.format!==kn?Te!==null?N?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,0,0,$e.width,$e.height,Te,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,Xe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,0,0,$e.width,$e.height,Te,de,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,Xe,$e.width,$e.height,0,Te,de,$e.data)}}}else{if(ne=S.mipmaps,N&&se){ne.length>0&&_e++;let J=It(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Xe,J.width,J.height)}for(let J=0;J<6;J++)if(re){N?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,Te,de,pe[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xe,pe[J].width,pe[J].height,0,Te,de,pe[J].data);for(let we=0;we<ne.length;we++){let vt=ne[we].image[J].image;N?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,0,0,vt.width,vt.height,Te,de,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,Xe,vt.width,vt.height,0,Te,de,vt.data)}}else{N?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Te,de,pe[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xe,Te,de,pe[J]);for(let we=0;we<ne.length;we++){let $e=ne[we];N?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,0,0,Te,de,$e.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,Xe,Te,de,$e.image[J])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),q.__version=ee.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function me(P,S,H,K,ee,q){let Re=s.convert(H.format,H.colorSpace),ce=s.convert(H.type),Ee=y(H.internalFormat,Re,ce,H.colorSpace),Ae=i.get(S),re=i.get(H);if(re.__renderTarget=S,!Ae.__hasExternalTextures){let pe=Math.max(1,S.width>>q),ze=Math.max(1,S.height>>q);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,q,Ee,pe,ze,S.depth,0,Re,ce,null):t.texImage2D(ee,q,Ee,pe,ze,0,Re,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),oe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ee,re.__webglTexture,0,ye(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ee,re.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(P,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let K=S.depthTexture,ee=K&&K.isDepthTexture?K.type:null,q=b(S.stencilBuffer,ee),Re=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=ye(S);oe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,q,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,P)}else{let K=S.textures;for(let ee=0;ee<K.length;ee++){let q=K[ee],Re=s.convert(q.format,q.colorSpace),ce=s.convert(q.type),Ee=y(q.internalFormat,Re,ce,q.colorSpace),Ae=ye(S);H&&oe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,Ee,S.width,S.height):oe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,Ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);let ee=K.__webglTexture,q=ye(S);if(S.depthTexture.format===os)oe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(S.depthTexture.format===xs)oe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Je(P){let S=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=K}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?ge(S.__webglFramebuffer[0],P):ge(S.__webglFramebuffer,P)}else if(H){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),Ce(S.__webglDepthbuffer[K],P,!1);else{let ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,q)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ce(S.__webglDepthbuffer,P,!1);else{let ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(P,S,H){let K=i.get(P);S!==void 0&&me(K.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Je(P)}function D(P){let S=P.texture,H=i.get(P),K=i.get(S);P.addEventListener("dispose",C);let ee=P.textures,q=P.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,a.memory.textures++),q){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)H.__webglFramebuffer[ce][Ee]=n.createFramebuffer()}else H.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)H.__webglFramebuffer[ce]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Re)for(let ce=0,Ee=ee.length;ce<Ee;ce++){let Ae=i.get(ee[ce]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&oe(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ce=0;ce<ee.length;ce++){let Ee=ee[ce];H.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);let Ae=s.convert(Ee.format,Ee.colorSpace),re=s.convert(Ee.type),pe=y(Ee.internalFormat,Ae,re,Ee.colorSpace,P.isXRRenderTarget===!0),ze=ye(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,pe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,H.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),le(n.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)me(H.__webglFramebuffer[ce][Ee],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee);else me(H.__webglFramebuffer[ce],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ce=0,Ee=ee.length;ce<Ee;ce++){let Ae=ee[ce],re=i.get(Ae),pe=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,re.__webglTexture),le(pe,Ae),me(H.__webglFramebuffer,P,Ae,n.COLOR_ATTACHMENT0+ce,pe,0),m(Ae)&&p(pe)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),le(ce,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)me(H.__webglFramebuffer[Ee],P,S,n.COLOR_ATTACHMENT0,ce,Ee);else me(H.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,ce,0);m(S)&&p(ce),t.unbindTexture()}P.depthBuffer&&Je(P)}function ut(P){let S=P.textures;for(let H=0,K=S.length;H<K;H++){let ee=S[H];if(m(ee)){let q=w(P),Re=i.get(ee).__webglTexture;t.bindTexture(q,Re),p(q),t.unbindTexture()}}}let He=[],De=[];function X(P){if(P.samples>0){if(oe(P)===!1){let S=P.textures,H=P.width,K=P.height,ee=n.COLOR_BUFFER_BIT,q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(P),ce=S.length>1;if(ce)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Ee=P.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);let re=i.get(S[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,ee,n.NEAREST),c===!0&&(He.length=0,De.length=0,He.push(n.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(He.push(q),De.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);let re=i.get(S[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ye(P){return Math.min(r.maxSamples,P.samples)}function oe(P){let S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pe(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Pt(P,S){let H=P.colorSpace,K=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==br&&H!==Nn&&(at.getTransfer(H)===ht?(K!==kn||ee!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function It(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=I,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Ot,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=me,this.useMultisampledRTT=oe}function iw(n,e){function t(i,r=Nn){let s,a=at.getTransfer(r);if(i===qn)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uh)return n.BYTE;if(i===Bh)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===dl)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===vs)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===kn)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===Wh)return n.RED;if(i===ml)return n.RED_INTEGER;if(i===$h)return n.RG;if(i===gl)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===Aa||i===Ta||i===Ra||i===Ca)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===xl||i===_l||i===yl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_l)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===wl||i===Ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Sl||i===wl)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ml)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===El||i===Al||i===Tl||i===Rl||i===Cl||i===Pl||i===Il||i===Dl||i===Ll||i===kl||i===Nl||i===Fl||i===zl||i===Ul)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===El)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ul)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===Ol||i===Vl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Bl)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hl||i===Gl||i===Wl||i===$l)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Hl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function ow(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Jh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,w,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),y=w.envMap,b=w.envMapRotation;y&&(m.envMap.value=y,Er.copy(b),Er.x*=-1,Er.y*=-1,Er.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),m.envMapRotation.value.setFromMatrix4(aw.makeRotationFromEuler(Er)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lw(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){let b=y.program;i.uniformBlockBinding(w,b)}function l(w,y){let b=r[w.id];b===void 0&&(g(w),b=h(w),r[w.id]=b,w.addEventListener("dispose",m));let M=y.program;i.updateUBOMapping(w,M);let E=e.render.frame;s[w.id]!==E&&(d(w),s[w.id]=E)}function h(w){let y=u();w.__bindingPointIndex=y;let b=n.createBuffer(),M=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let y=r[w.id],b=w.uniforms,M=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,C=b.length;E<C;E++){let T=Array.isArray(b[E])?b[E]:[b[E]];for(let v=0,_=T.length;v<_;v++){let R=T[v];if(f(R,E,v,M)===!0){let k=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],z=0;for(let I=0;I<L.length;I++){let F=L[I],G=x(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,k+z,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,z),z+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,y,b,M){let E=w.value,C=y+"_"+b;if(M[C]===void 0)return typeof E=="number"||typeof E=="boolean"?M[C]=E:M[C]=E.clone(),!0;{let T=M[C];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return M[C]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(w){let y=w.uniforms,b=0,M=16;for(let C=0,T=y.length;C<T;C++){let v=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,R=v.length;_<R;_++){let k=v[_],L=Array.isArray(k.value)?k.value:[k.value];for(let z=0,I=L.length;z<I;z++){let F=L[z],G=x(F),V=b%M,Z=V%G.boundary,te=V+Z;b+=Z,te!==0&&M-te<G.storage&&(b+=M-te),k.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=G.storage}}}let E=b%M;return E>0&&(b+=M-E),w.__size=b,w.__cache={},this}function x(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){let y=w.target;y.removeEventListener("dispose",m);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let w in r)n.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Fb,zb,Ub,Bb,Ob,Vb,Hb,Gb,Wb,$b,Xb,qb,Kb,Zb,Yb,jb,Jb,Qb,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,vx,bx,xx,_x,yx,Sx,wx,Mx,Ex,Ax,Tx,Rx,Cx,Px,Ix,Dx,Lx,kx,Nx,Fx,zx,Ux,Bx,Ox,Vx,Hx,Gx,Wx,$x,Xx,qx,Kx,Zx,Yx,jx,Jx,Qx,e_,t_,n_,i_,r_,s_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,v_,b_,x_,__,y_,S_,w_,M_,E_,A_,T_,R_,C_,P_,I_,D_,L_,k_,N_,F_,z_,U_,B_,O_,V_,H_,G_,W_,$_,X_,q_,K_,Z_,Y_,j_,J_,Q_,ey,ty,ny,iy,ry,sy,ay,oy,ly,cy,hy,uy,dy,fy,py,Ke,ue,oi,Xl,Mr,my,Ss,Ap,Tr,iu,Tp,ru,su,au,ou,Ar,ys,Rp,Sy,Zl,Yp,Dp,jp,Jp,Qp,Lp,kp,Np,Fp,zp,cu,hu,uu,lu,ws,xS,_S,Op,Kl,CS,PS,DS,OS,fu,pu,qS,jS,JS,ew,rw,sw,mu,gu,Er,aw,Yl,bu=ve(()=>{nu();nu();Fb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zb=`#ifdef USE_ALPHAHASH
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
#endif`,Ub=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ob=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hb=`#ifdef USE_AOMAP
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
#endif`,Gb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wb=`#ifdef USE_BATCHING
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
#endif`,$b=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zb=`#ifdef USE_IRIDESCENCE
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
#endif`,Yb=`#ifdef USE_BUMPMAP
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
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sx=`#define PI 3.141592653589793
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
} // validated`,ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ox=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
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
}`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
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
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lx=`PhysicalMaterial material;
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
#endif`,kx=`struct PhysicalMaterial {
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
}`,Nx=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r_=`#ifdef USE_NORMALMAP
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
#endif`,s_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,__=`float getShadowMask() {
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
}`,y_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`#include <common>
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
}`,H_=`#if DEPTH_PACKING == 3200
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
}`,G_=`#define DISTANCE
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
}`,W_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,Y_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,J_=`#define LAMBERT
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
}`,Q_=`#define MATCAP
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
}`,ey=`#define MATCAP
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
}`,ty=`#define NORMAL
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
}`,ny=`#define NORMAL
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
}`,iy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,sy=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,oy=`#define TOON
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
}`,ly=`#define TOON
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
}`,cy=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,fy=`uniform float rotation;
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
}`,py=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Fb,alphahash_pars_fragment:zb,alphamap_fragment:Ub,alphamap_pars_fragment:Bb,alphatest_fragment:Ob,alphatest_pars_fragment:Vb,aomap_fragment:Hb,aomap_pars_fragment:Gb,batching_pars_vertex:Wb,batching_vertex:$b,begin_vertex:Xb,beginnormal_vertex:qb,bsdfs:Kb,iridescence_fragment:Zb,bumpmap_pars_fragment:Yb,clipping_planes_fragment:jb,clipping_planes_pars_fragment:Jb,clipping_planes_pars_vertex:Qb,clipping_planes_vertex:ex,color_fragment:tx,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:rx,common:sx,cube_uv_reflection_fragment:ax,defaultnormal_vertex:ox,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:dx,colorspace_pars_fragment:fx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Rx,envmap_vertex:bx,fog_vertex:xx,fog_pars_vertex:_x,fog_fragment:yx,fog_pars_fragment:Sx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Mx,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:Ax,lights_pars_begin:Tx,lights_toon_fragment:Cx,lights_toon_pars_fragment:Px,lights_phong_fragment:Ix,lights_phong_pars_fragment:Dx,lights_physical_fragment:Lx,lights_physical_pars_fragment:kx,lights_fragment_begin:Nx,lights_fragment_maps:Fx,lights_fragment_end:zx,logdepthbuf_fragment:Ux,logdepthbuf_pars_fragment:Bx,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:Vx,map_fragment:Hx,map_pars_fragment:Gx,map_particle_fragment:Wx,map_particle_pars_fragment:$x,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Kx,morphcolor_vertex:Zx,morphnormal_vertex:Yx,morphtarget_pars_vertex:jx,morphtarget_vertex:Jx,normal_fragment_begin:Qx,normal_fragment_maps:e_,normal_pars_fragment:t_,normal_pars_vertex:n_,normal_vertex:i_,normalmap_pars_fragment:r_,clearcoat_normal_fragment_begin:s_,clearcoat_normal_fragment_maps:a_,clearcoat_pars_fragment:o_,iridescence_pars_fragment:l_,opaque_fragment:c_,packing:h_,premultiplied_alpha_fragment:u_,project_vertex:d_,dithering_fragment:f_,dithering_pars_fragment:p_,roughnessmap_fragment:m_,roughnessmap_pars_fragment:g_,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:b_,shadowmap_vertex:x_,shadowmask_pars_fragment:__,skinbase_vertex:y_,skinning_pars_vertex:S_,skinning_vertex:w_,skinnormal_vertex:M_,specularmap_fragment:E_,specularmap_pars_fragment:A_,tonemapping_fragment:T_,tonemapping_pars_fragment:R_,transmission_fragment:C_,transmission_pars_fragment:P_,uv_pars_fragment:I_,uv_pars_vertex:D_,uv_vertex:L_,worldpos_vertex:k_,background_vert:N_,background_frag:F_,backgroundCube_vert:z_,backgroundCube_frag:U_,cube_vert:B_,cube_frag:O_,depth_vert:V_,depth_frag:H_,distanceRGBA_vert:G_,distanceRGBA_frag:W_,equirect_vert:$_,equirect_frag:X_,linedashed_vert:q_,linedashed_frag:K_,meshbasic_vert:Z_,meshbasic_frag:Y_,meshlambert_vert:j_,meshlambert_frag:J_,meshmatcap_vert:Q_,meshmatcap_frag:ey,meshnormal_vert:ty,meshnormal_frag:ny,meshphong_vert:iy,meshphong_frag:ry,meshphysical_vert:sy,meshphysical_frag:ay,meshtoon_vert:oy,meshtoon_frag:ly,points_vert:cy,points_frag:hy,shadow_vert:uy,shadow_frag:dy,sprite_vert:fy,sprite_frag:py},ue={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},oi={basic:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new it(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Yt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Yt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new it(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Yt([ue.points,ue.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Yt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Yt([ue.common,ue.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Yt([ue.sprite,ue.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Yt([ue.common,ue.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Yt([ue.lights,ue.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};oi.physical={uniforms:Yt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};Xl={r:0,b:0,g:0},Mr=new Xn,my=new Dt;Ss=4,Ap=[.125,.215,.35,.446,.526,.582],Tr=20,iu=new ya,Tp=new it,ru=null,su=0,au=0,ou=!1,Ar=(1+Math.sqrt(5))/2,ys=1/Ar,Rp=[new B(-Ar,ys,0),new B(Ar,ys,0),new B(-ys,0,Ar),new B(ys,0,Ar),new B(0,Ar,-ys),new B(0,Ar,ys),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Sy=new B,Zl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Sy}=s;ru=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ru,su,au),this._renderer.xr.enabled=ou,e.scissorTest=!1,ql(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ru=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),au=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:vs,format:kn,colorSpace:br,depthBuffer:!1},r=Cp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wy(s)),this._blurMaterial=My(s,e,t)}return r}_compileMaterial(e){let t=new on(this._lodPlanes[0],e);this._renderer.compile(t,iu)}_sceneToCubeUV(e,t,i,r,s){let c=new qt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Tp),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new oa({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),m=new on(new us,x),p=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,p=!0):(x.color.copy(Tp),p=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let M=this._cubeSize;ql(r,b*M,y>2?M:0,M,M),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===yr||e.mapping===Sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new on(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;ql(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,iu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Rp[(r-s-1)%Rp.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new on(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Tr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Tr;m>Tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Tr}`);let p=[],w=0;for(let C=0;C<Tr;++C){let T=C/x,v=Math.exp(-T*T/2);p.push(v),C===0?w+=v:C<m&&(w+=2*v)}for(let C=0;C<p.length;C++)p[C]=p[C]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let b=this._sizeLods[r],M=3*b*(r>y-Ss?r-y+Ss:0),E=4*(this._cubeSize-b);ql(t,M,E,3*b,2*b),c.setRenderTarget(t),c.render(u,iu)}};Yp=new Zt,Dp=new fa(1,1),jp=new sa,Jp=new Oo,Qp=new ua,Lp=[],kp=[],Np=new Float32Array(16),Fp=new Float32Array(9),zp=new Float32Array(4);cu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jy(t.type)}},hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vS(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},lu=/(\w+)(\])?(\[|\.)?/g;ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);bS(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};xS=37297,_S=0;Op=new Ge;Kl=new B;CS=/^[ \t]*#include +<([\w\d./]+)>/gm;PS=new Map;DS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;OS=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pu(e),t.set(e,i)),i}},pu=class{constructor(e){this.id=OS++,this.code=e,this.usedTimes=0}};qS=0;jS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JS=`uniform sampler2D shadow_pass;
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
}`;ew={[nl]:il,[rl]:ol,[sl]:ll,[vr]:al,[il]:nl,[ol]:rl,[ll]:sl,[al]:vr};rw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sw=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yn({vertexShader:rw,fragmentShader:sw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new ga(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends ti{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new mu,p={},w=t.getContextAttributes(),y=null,b=null,M=[],E=[],C=new Ne,T=null,v=new qt;v.viewport=new Et;let _=new qt;_.viewport=new Et;let R=[v,_],k=new tl,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=M[Y];return j===void 0&&(j=new ds,M[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=M[Y];return j===void 0&&(j=new ds,M[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=M[Y];return j===void 0&&(j=new ds,M[Y]=j),j.getHandSpace()};function I(Y){let j=E.indexOf(Y.inputSource);if(j===-1)return;let me=M[j];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||a),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",G);for(let Y=0;Y<M.length;Y++){let j=E[Y];j!==null&&(E[Y]=null,M[Y].disconnect(j))}L=null,z=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",F),r.addEventListener("inputsourceschange",G),w.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ce=null,ge=null;w.depth&&(ge=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=w.stencil?xs:os,Ce=w.stencil?bs:ji);let Je={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Je),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ni(d.textureWidth,d.textureHeight,{format:kn,type:qn,depthTexture:new fa(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ni(f.framebufferWidth,f.framebufferHeight,{format:kn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Oe.setContext(r),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Y){for(let j=0;j<Y.removed.length;j++){let me=Y.removed[j],Ce=E.indexOf(me);Ce>=0&&(E[Ce]=null,M[Ce].disconnect(me))}for(let j=0;j<Y.added.length;j++){let me=Y.added[j],Ce=E.indexOf(me);if(Ce===-1){for(let Je=0;Je<M.length;Je++)if(Je>=E.length){E.push(me),Ce=Je;break}else if(E[Je]===null){E[Je]=me,Ce=Je;break}if(Ce===-1)break}let ge=M[Ce];ge&&ge.connect(me)}}let V=new B,Z=new B;function te(Y,j,me){V.setFromMatrixPosition(j.matrixWorld),Z.setFromMatrixPosition(me.matrixWorld);let Ce=V.distanceTo(Z),ge=j.projectionMatrix.elements,Je=me.projectionMatrix.elements,Ot=ge[14]/(ge[10]-1),D=ge[14]/(ge[10]+1),ut=(ge[9]+1)/ge[5],He=(ge[9]-1)/ge[5],De=(ge[8]-1)/ge[0],X=(Je[8]+1)/Je[0],ye=Ot*De,oe=Ot*X,Pe=Ce/(-De+X),Pt=Pe*-De;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Pt),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ge[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let It=Ot+Pe,P=D+Pe,S=ye-Pt,H=oe+(Ce-Pt),K=ut*D/P*It,ee=He*D/P*It;Y.projectionMatrix.makePerspective(S,H,K,ee,It,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let j=Y.near,me=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(me=m.depthFar)),k.near=_.near=v.near=j,k.far=_.far=v.far=me,(L!==k.near||z!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,z=k.far),k.layers.mask=Y.layers.mask|6,v.layers.mask=k.layers.mask&3,_.layers.mask=k.layers.mask&5;let Ce=Y.parent,ge=k.cameras;Q(k,Ce);for(let Je=0;Je<ge.length;Je++)Q(ge[Je],Ce);ge.length===2?te(k,v,_):k.projectionMatrix.copy(v.projectionMatrix),le(Y,k,Ce)};function le(Y,j,me){me===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ls*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Y){return p[Y]};let Me=null;function je(Y,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ce=!1;me.length!==k.cameras.length&&(k.cameras.length=0,Ce=!0);for(let D=0;D<me.length;D++){let ut=me[D],He=null;if(f!==null)He=f.getViewport(ut);else{let X=u.getViewSubImage(d,ut);He=X.viewport,D===0&&(e.setRenderTargetTextures(b,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(b))}let De=R[D];De===void 0&&(De=new qt,De.layers.enable(D),De.viewport=new Et,R[D]=De),De.matrix.fromArray(ut.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(ut.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(He.x,He.y,He.width,He.height),D===0&&(k.matrix.copy(De.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ce===!0&&k.cameras.push(De)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let D=u.getDepthInformation(me[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let D=0;D<me.length;D++){let ut=me[D].camera;if(ut){let He=p[ut];He||(He=new pa,p[ut]=He);let De=u.getCameraImage(ut);He.sourceTexture=De}}}}for(let me=0;me<M.length;me++){let Ce=E[me],ge=M[me];Ce!==null&&ge!==void 0&&ge.update(Ce,j,l||a)}Me&&Me(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Oe=new Zp;Oe.setAnimationLoop(je),this.setAnimationLoop=function(Y){Me=Y},this.dispose=function(){}}},Er=new Xn,aw=new Dt;Yl=class{constructor(e={}){let{canvas:t=yp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,M=!1;this._outputColorSpace=rn;let E=0,C=0,T=null,v=-1,_=null,R=new Et,k=new Et,L=null,z=new it(0),I=0,F=t.width,G=t.height,V=1,Z=null,te=null,Q=new Et(0,0,F,G),le=new Et(0,0,F,G),Me=!1,je=new fs,Oe=!1,Y=!1,j=new Dt,me=new B,Ce=new Et,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Ot(){return T===null?V:1}let D=i;function ut(A,U){return t.getContext(A,U)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ne,!1),D===null){let U="webgl2";if(D=ut(U,A),D===null)throw ut(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let He,De,X,ye,oe,Pe,Pt,It,P,S,H,K,ee,q,Re,ce,Ee,Ae,re,pe,ze,Te,de,Xe;function N(){He=new Ay(D),He.init(),Te=new iw(D,He),De=new xy(D,He,e,Te),X=new tw(D,He),De.reversedDepthBuffer&&d&&X.buffers.depth.setReversed(!0),ye=new Cy(D),oe=new HS,Pe=new nw(D,He,X,oe,De,Te,ye),Pt=new yy(b),It=new Ey(b),P=new Nb(D),de=new vy(D,P),S=new Ty(D,P,ye,de),H=new Iy(D,S,P,ye),re=new Py(D,De,Pe),ce=new _y(oe),K=new VS(b,Pt,It,He,De,de,ce),ee=new ow(b,oe),q=new WS,Re=new YS(He),Ae=new gy(b,Pt,It,X,H,f,c),Ee=new QS(b,H,De),Xe=new lw(D,ye,De,X),pe=new by(D,He,ye),ze=new Ry(D,He,ye),ye.programs=K.programs,b.capabilities=De,b.extensions=He,b.properties=oe,b.renderLists=q,b.shadowMap=Ee,b.state=X,b.info=ye}N();let se=new gu(b,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=He.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=He.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(F,G,!1))},this.getSize=function(A){return A.set(F,G)},this.setSize=function(A,U,W=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,G=U,t.width=Math.floor(A*V),t.height=Math.floor(U*V),W===!0&&(t.style.width=A+"px",t.style.height=U+"px"),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(F*V,G*V).floor()},this.setDrawingBufferSize=function(A,U,W){F=A,G=U,V=W,t.width=Math.floor(A*W),t.height=Math.floor(U*W),this.setViewport(0,0,A,U)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,U,W,$){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,U,W,$),X.viewport(R.copy(Q).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,U,W,$){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,U,W,$),X.scissor(k.copy(le).multiplyScalar(V).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(A){X.setScissorTest(Me=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,W=!0){let $=0;if(A){let O=!1;if(T!==null){let ie=T.texture.format;O=ie===vl||ie===gl||ie===ml}if(O){let ie=T.texture.type,fe=ie===qn||ie===ji||ie===gs||ie===bs||ie===fl||ie===pl,Se=Ae.getClearColor(),xe=Ae.getClearAlpha(),ke=Se.r,Be=Se.g,Ie=Se.b;fe?(g[0]=ke,g[1]=Be,g[2]=Ie,g[3]=xe,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=ke,x[1]=Be,x[2]=Ie,x[3]=xe,D.clearBufferiv(D.COLOR,0,x))}else $|=D.COLOR_BUFFER_BIT}U&&($|=D.DEPTH_BUFFER_BIT),W&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ae.dispose(),q.dispose(),Re.dispose(),oe.dispose(),Pt.dispose(),It.dispose(),H.dispose(),de.dispose(),Xe.dispose(),K.dispose(),se.dispose(),se.removeEventListener("sessionstart",ei),se.removeEventListener("sessionend",lf),lr.stop()};function he(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=ye.autoReset,U=Ee.enabled,W=Ee.autoUpdate,$=Ee.needsUpdate,O=Ee.type;N(),ye.autoReset=A,Ee.enabled=U,Ee.autoUpdate=W,Ee.needsUpdate=$,Ee.type=O}function ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function J(A){let U=A.target;U.removeEventListener("dispose",J),we(U)}function we(A){$e(A),oe.remove(A)}function $e(A){let U=oe.get(A).programs;U!==void 0&&(U.forEach(function(W){K.releaseProgram(W)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,W,$,O,ie){U===null&&(U=ge);let fe=O.isMesh&&O.matrixWorld.determinant()<0,Se=Nv(A,U,W,$,O);X.setMaterial($,fe);let xe=W.index,ke=1;if($.wireframe===!0){if(xe=S.getWireframeAttribute(W),xe===void 0)return;ke=2}let Be=W.drawRange,Ie=W.attributes.position,nt=Be.start*ke,dt=(Be.start+Be.count)*ke;ie!==null&&(nt=Math.max(nt,ie.start*ke),dt=Math.min(dt,(ie.start+ie.count)*ke)),xe!==null?(nt=Math.max(nt,0),dt=Math.min(dt,xe.count)):Ie!=null&&(nt=Math.max(nt,0),dt=Math.min(dt,Ie.count));let Tt=dt-nt;if(Tt<0||Tt===1/0)return;de.setup(O,$,Se,W,xe);let bt,pt=pe;if(xe!==null&&(bt=P.get(xe),pt=ze,pt.setIndex(bt)),O.isMesh)$.wireframe===!0?(X.setLineWidth($.wireframeLinewidth*Ot()),pt.setMode(D.LINES)):pt.setMode(D.TRIANGLES);else if(O.isLine){let Le=$.linewidth;Le===void 0&&(Le=1),X.setLineWidth(Le*Ot()),O.isLineSegments?pt.setMode(D.LINES):O.isLineLoop?pt.setMode(D.LINE_LOOP):pt.setMode(D.LINE_STRIP)}else O.isPoints?pt.setMode(D.POINTS):O.isSprite&&pt.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))pt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Le=O._multiDrawStarts,wt=O._multiDrawCounts,ot=O._multiDrawCount,gn=xe?P.get(xe).bytesPerElement:1,Xr=oe.get($).currentProgram.getUniforms();for(let vn=0;vn<ot;vn++)Xr.setValue(D,"_gl_DrawID",vn),pt.render(Le[vn]/gn,wt[vn])}else if(O.isInstancedMesh)pt.renderInstances(nt,Tt,O.count);else if(W.isInstancedBufferGeometry){let Le=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,Le);pt.renderInstances(nt,Tt,wt)}else pt.render(nt,Tt)};function vt(A,U,W){A.transparent===!0&&A.side===si&&A.forceSinglePass===!1?(A.side=Ht,A.needsUpdate=!0,po(A,U,W),A.side=wi,A.needsUpdate=!0,po(A,U,W),A.side=si):po(A,U,W)}this.compile=function(A,U,W=null){W===null&&(W=A),p=Re.get(W),p.init(U),y.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==W&&A.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let $=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ie=O.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){let Se=ie[fe];vt(Se,W,O),$.add(Se)}else vt(ie,W,O),$.add(ie)}),p=y.pop(),$},this.compileAsync=function(A,U,W=null){let $=this.compile(A,U,W);return new Promise(O=>{function ie(){if($.forEach(function(fe){oe.get(fe).currentProgram.isReady()&&$.delete(fe)}),$.size===0){O(A);return}setTimeout(ie,10)}He.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ct=null;function gi(A){ct&&ct(A)}function ei(){lr.stop()}function lf(){lr.start()}let lr=new Zp;lr.setAnimationLoop(gi),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(A){ct=A,se.setAnimationLoop(A),A===null?lr.stop():lr.start()},se.addEventListener("sessionstart",ei),se.addEventListener("sessionend",lf),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,U,T),p=Re.get(A,y.length),p.init(U),y.push(p),j.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),je.setFromProjectionMatrix(j,$n,U.reversedDepth),Y=this.localClippingEnabled,Oe=ce.init(this.clippingPlanes,Y),m=q.get(A,w.length),m.init(),w.push(m),se.enabled===!0&&se.isPresenting===!0){let ie=b.xr.getDepthSensingMesh();ie!==null&&Qc(ie,U,-1/0,b.sortObjects)}Qc(A,U,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Z,te),Je=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Je&&Ae.addToRenderList(m,A),this.info.render.frame++,Oe===!0&&ce.beginShadows();let W=p.state.shadowsArray;Ee.render(W,A,U),Oe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,O=m.transmissive;if(p.setupLights(),U.isArrayCamera){let ie=U.cameras;if(O.length>0)for(let fe=0,Se=ie.length;fe<Se;fe++){let xe=ie[fe];hf($,O,A,xe)}Je&&Ae.render(A);for(let fe=0,Se=ie.length;fe<Se;fe++){let xe=ie[fe];cf(m,A,xe,xe.viewport)}}else O.length>0&&hf($,O,A,U),Je&&Ae.render(A),cf(m,A,U);T!==null&&C===0&&(Pe.updateMultisampleRenderTarget(T),Pe.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(b,A,U),de.resetDefaultState(),v=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],Oe===!0&&ce.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Qc(A,U,W,$){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||je.intersectsSprite(A)){$&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let fe=H.update(A),Se=A.material;Se.visible&&m.push(A,fe,Se,W,Ce.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||je.intersectsObject(A))){let fe=H.update(A),Se=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ce.copy(fe.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(Se)){let xe=fe.groups;for(let ke=0,Be=xe.length;ke<Be;ke++){let Ie=xe[ke],nt=Se[Ie.materialIndex];nt&&nt.visible&&m.push(A,fe,nt,W,Ce.z,Ie)}}else Se.visible&&m.push(A,fe,Se,W,Ce.z,null)}}let ie=A.children;for(let fe=0,Se=ie.length;fe<Se;fe++)Qc(ie[fe],U,W,$)}function cf(A,U,W,$){let O=A.opaque,ie=A.transmissive,fe=A.transparent;p.setupLightsView(W),Oe===!0&&ce.setGlobalState(b.clippingPlanes,W),$&&X.viewport(R.copy($)),O.length>0&&fo(O,U,W),ie.length>0&&fo(ie,U,W),fe.length>0&&fo(fe,U,W),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function hf(A,U,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ni(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?vs:qn,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ie=p.state.transmissionRenderTarget[$.id],fe=$.viewport||R;ie.setSize(fe.z*b.transmissionResolutionScale,fe.w*b.transmissionResolutionScale);let Se=b.getRenderTarget(),xe=b.getActiveCubeFace(),ke=b.getActiveMipmapLevel();b.setRenderTarget(ie),b.getClearColor(z),I=b.getClearAlpha(),I<1&&b.setClearColor(16777215,.5),b.clear(),Je&&Ae.render(W);let Be=b.toneMapping;b.toneMapping=Ei;let Ie=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Oe===!0&&ce.setGlobalState(b.clippingPlanes,$),fo(A,W,$),Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie),He.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let dt=0,Tt=U.length;dt<Tt;dt++){let bt=U[dt],pt=bt.object,Le=bt.geometry,wt=bt.material,ot=bt.group;if(wt.side===si&&pt.layers.test($.layers)){let gn=wt.side;wt.side=Ht,wt.needsUpdate=!0,uf(pt,W,$,Le,wt,ot),wt.side=gn,wt.needsUpdate=!0,nt=!0}}nt===!0&&(Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie))}b.setRenderTarget(Se,xe,ke),b.setClearColor(z,I),Ie!==void 0&&($.viewport=Ie),b.toneMapping=Be}function fo(A,U,W){let $=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ie=A.length;O<ie;O++){let fe=A[O],Se=fe.object,xe=fe.geometry,ke=fe.group,Be=fe.material;Be.allowOverride===!0&&$!==null&&(Be=$),Se.layers.test(W.layers)&&uf(Se,U,W,xe,Be,ke)}}function uf(A,U,W,$,O,ie){A.onBeforeRender(b,U,W,$,O,ie),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(b,U,W,$,A,ie),O.transparent===!0&&O.side===si&&O.forceSinglePass===!1?(O.side=Ht,O.needsUpdate=!0,b.renderBufferDirect(W,U,$,O,A,ie),O.side=wi,O.needsUpdate=!0,b.renderBufferDirect(W,U,$,O,A,ie),O.side=si):b.renderBufferDirect(W,U,$,O,A,ie),A.onAfterRender(b,U,W,$,O,ie)}function po(A,U,W){U.isScene!==!0&&(U=ge);let $=oe.get(A),O=p.state.lights,ie=p.state.shadowsArray,fe=O.state.version,Se=K.getParameters(A,O.state,ie,U,W),xe=K.getProgramCacheKey(Se),ke=$.programs;$.environment=A.isMeshStandardMaterial?U.environment:null,$.fog=U.fog,$.envMap=(A.isMeshStandardMaterial?It:Pt).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",J),ke=new Map,$.programs=ke);let Be=ke.get(xe);if(Be!==void 0){if($.currentProgram===Be&&$.lightsStateVersion===fe)return ff(A,Se),Be}else Se.uniforms=K.getUniforms(A),A.onBeforeCompile(Se,b),Be=K.acquireProgram(Se,xe),ke.set(xe,Be),$.uniforms=Se.uniforms;let Ie=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),ff(A,Se),$.needsLights=zv(A),$.lightsStateVersion=fe,$.needsLights&&(Ie.ambientLightColor.value=O.state.ambient,Ie.lightProbe.value=O.state.probe,Ie.directionalLights.value=O.state.directional,Ie.directionalLightShadows.value=O.state.directionalShadow,Ie.spotLights.value=O.state.spot,Ie.spotLightShadows.value=O.state.spotShadow,Ie.rectAreaLights.value=O.state.rectArea,Ie.ltc_1.value=O.state.rectAreaLTC1,Ie.ltc_2.value=O.state.rectAreaLTC2,Ie.pointLights.value=O.state.point,Ie.pointLightShadows.value=O.state.pointShadow,Ie.hemisphereLights.value=O.state.hemi,Ie.directionalShadowMap.value=O.state.directionalShadowMap,Ie.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ie.spotShadowMap.value=O.state.spotShadowMap,Ie.spotLightMatrix.value=O.state.spotLightMatrix,Ie.spotLightMap.value=O.state.spotLightMap,Ie.pointShadowMap.value=O.state.pointShadowMap,Ie.pointShadowMatrix.value=O.state.pointShadowMatrix),$.currentProgram=Be,$.uniformsList=null,Be}function df(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=ws.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function ff(A,U){let W=oe.get(A);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Nv(A,U,W,$,O){U.isScene!==!0&&(U=ge),Pe.resetTextureUnits();let ie=U.fog,fe=$.isMeshStandardMaterial?U.environment:null,Se=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:br,xe=($.isMeshStandardMaterial?It:Pt).get($.envMap||fe),ke=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Be=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ie=!!W.morphAttributes.position,nt=!!W.morphAttributes.normal,dt=!!W.morphAttributes.color,Tt=Ei;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Tt=b.toneMapping);let bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=bt!==void 0?bt.length:0,Le=oe.get($),wt=p.state.lights;if(Oe===!0&&(Y===!0||A!==_)){let tn=A===_&&$.id===v;ce.setState($,A,tn)}let ot=!1;$.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==wt.state.version||Le.outputColorSpace!==Se||O.isBatchedMesh&&Le.batching===!1||!O.isBatchedMesh&&Le.batching===!0||O.isBatchedMesh&&Le.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Le.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Le.instancing===!1||!O.isInstancedMesh&&Le.instancing===!0||O.isSkinnedMesh&&Le.skinning===!1||!O.isSkinnedMesh&&Le.skinning===!0||O.isInstancedMesh&&Le.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Le.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Le.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Le.instancingMorph===!1&&O.morphTexture!==null||Le.envMap!==xe||$.fog===!0&&Le.fog!==ie||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ce.numPlanes||Le.numIntersection!==ce.numIntersection)||Le.vertexAlphas!==ke||Le.vertexTangents!==Be||Le.morphTargets!==Ie||Le.morphNormals!==nt||Le.morphColors!==dt||Le.toneMapping!==Tt||Le.morphTargetsCount!==pt)&&(ot=!0):(ot=!0,Le.__version=$.version);let gn=Le.currentProgram;ot===!0&&(gn=po($,U,O));let Xr=!1,vn=!1,Ks=!1,Mt=gn.getUniforms(),Rn=Le.uniforms;if(X.useProgram(gn.program)&&(Xr=!0,vn=!0,Ks=!0),$.id!==v&&(v=$.id,vn=!0),Xr||_!==A){X.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Mt.setValue(D,"projectionMatrix",A.projectionMatrix),Mt.setValue(D,"viewMatrix",A.matrixWorldInverse);let fn=Mt.map.cameraPosition;fn!==void 0&&fn.setValue(D,me.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&Mt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Mt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,vn=!0,Ks=!0)}if(O.isSkinnedMesh){Mt.setOptional(D,O,"bindMatrix"),Mt.setOptional(D,O,"bindMatrixInverse");let tn=O.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Mt.setValue(D,"boneTexture",tn.boneTexture,Pe))}O.isBatchedMesh&&(Mt.setOptional(D,O,"batchingTexture"),Mt.setValue(D,"batchingTexture",O._matricesTexture,Pe),Mt.setOptional(D,O,"batchingIdTexture"),Mt.setValue(D,"batchingIdTexture",O._indirectTexture,Pe),Mt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Mt.setValue(D,"batchingColorTexture",O._colorsTexture,Pe));let Cn=W.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&re.update(O,W,gn),(vn||Le.receiveShadow!==O.receiveShadow)&&(Le.receiveShadow=O.receiveShadow,Mt.setValue(D,"receiveShadow",O.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Rn.envMap.value=xe,Rn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&U.environment!==null&&(Rn.envMapIntensity.value=U.environmentIntensity),vn&&(Mt.setValue(D,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&Fv(Rn,Ks),ie&&$.fog===!0&&ee.refreshFogUniforms(Rn,ie),ee.refreshMaterialUniforms(Rn,$,V,G,p.state.transmissionRenderTarget[A.id]),ws.upload(D,df(Le),Rn,Pe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ws.upload(D,df(Le),Rn,Pe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Mt.setValue(D,"center",O.center),Mt.setValue(D,"modelViewMatrix",O.modelViewMatrix),Mt.setValue(D,"normalMatrix",O.normalMatrix),Mt.setValue(D,"modelMatrix",O.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let tn=$.uniformsGroups;for(let fn=0,eh=tn.length;fn<eh;fn++){let cr=tn[fn];Xe.update(cr,gn),Xe.bind(cr,gn)}}return gn}function Fv(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function zv(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,U,W){let $=oe.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),oe.get(A.texture).__webglTexture=U,oe.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:W,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let W=oe.get(A);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};let Uv=D.createFramebuffer();this.setRenderTarget=function(A,U=0,W=0){T=A,E=U,C=W;let $=!0,O=null,ie=!1,fe=!1;if(A){let xe=oe.get(A);if(xe.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(xe.__webglFramebuffer===void 0)Pe.setupRenderTarget(A);else if(xe.__hasExternalTextures)Pe.rebindTextures(A,oe.get(A.texture).__webglTexture,oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ie=A.depthTexture;if(xe.__boundDepthTexture!==Ie){if(Ie!==null&&oe.has(Ie)&&(A.width!==Ie.image.width||A.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(A)}}let ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(fe=!0);let Be=oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?O=Be[U][W]:O=Be[U],ie=!0):A.samples>0&&Pe.useMultisampledRTT(A)===!1?O=oe.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[W]:O=Be,R.copy(A.viewport),k.copy(A.scissor),L=A.scissorTest}else R.copy(Q).multiplyScalar(V).floor(),k.copy(le).multiplyScalar(V).floor(),L=Me;if(W!==0&&(O=Uv),X.bindFramebuffer(D.FRAMEBUFFER,O)&&$&&X.drawBuffers(A,O),X.viewport(R),X.scissor(k),X.setScissorTest(L),ie){let xe=oe.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,W)}else if(fe){let xe=U;for(let ke=0;ke<A.textures.length;ke++){let Be=oe.get(A.textures[ke]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ke,Be.__webglTexture,W,xe)}}else if(A!==null&&W!==0){let xe=oe.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xe.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(A,U,W,$,O,ie,fe,Se=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){X.bindFramebuffer(D.FRAMEBUFFER,xe);try{let ke=A.textures[Se],Be=ke.format,Ie=ke.type;if(!De.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-$&&W>=0&&W<=A.height-O&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(U,W,$,O,Te.convert(Be),Te.convert(Ie),ie))}finally{let ke=T!==null?oe.get(T).__webglFramebuffer:null;X.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,U,W,$,O,ie,fe,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe)if(U>=0&&U<=A.width-$&&W>=0&&W<=A.height-O){X.bindFramebuffer(D.FRAMEBUFFER,xe);let ke=A.textures[Se],Be=ke.format,Ie=ke.type;if(!De.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.bufferData(D.PIXEL_PACK_BUFFER,ie.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(U,W,$,O,Te.convert(Be),Te.convert(Ie),0);let dt=T!==null?oe.get(T).__webglFramebuffer:null;X.bindFramebuffer(D.FRAMEBUFFER,dt);let Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Sp(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ie),D.deleteBuffer(nt),D.deleteSync(Tt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,W=0){let $=Math.pow(2,-W),O=Math.floor(A.image.width*$),ie=Math.floor(A.image.height*$),fe=U!==null?U.x:0,Se=U!==null?U.y:0;Pe.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,fe,Se,O,ie),X.unbindTexture()};let Bv=D.createFramebuffer(),Ov=D.createFramebuffer();this.copyTextureToTexture=function(A,U,W=null,$=null,O=0,ie=null){ie===null&&(O!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=O,O=0):ie=0);let fe,Se,xe,ke,Be,Ie,nt,dt,Tt,bt=A.isCompressedTexture?A.mipmaps[ie]:A.image;if(W!==null)fe=W.max.x-W.min.x,Se=W.max.y-W.min.y,xe=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,Be=W.min.y,Ie=W.isBox3?W.min.z:0;else{let Cn=Math.pow(2,-O);fe=Math.floor(bt.width*Cn),Se=Math.floor(bt.height*Cn),A.isDataArrayTexture?xe=bt.depth:A.isData3DTexture?xe=Math.floor(bt.depth*Cn):xe=1,ke=0,Be=0,Ie=0}$!==null?(nt=$.x,dt=$.y,Tt=$.z):(nt=0,dt=0,Tt=0);let pt=Te.convert(U.format),Le=Te.convert(U.type),wt;U.isData3DTexture?(Pe.setTexture3D(U,0),wt=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Pe.setTexture2DArray(U,0),wt=D.TEXTURE_2D_ARRAY):(Pe.setTexture2D(U,0),wt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let ot=D.getParameter(D.UNPACK_ROW_LENGTH),gn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Xr=D.getParameter(D.UNPACK_SKIP_PIXELS),vn=D.getParameter(D.UNPACK_SKIP_ROWS),Ks=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,bt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,Be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ie);let Mt=A.isDataArrayTexture||A.isData3DTexture,Rn=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let Cn=oe.get(A),tn=oe.get(U),fn=oe.get(Cn.__renderTarget),eh=oe.get(tn.__renderTarget);X.bindFramebuffer(D.READ_FRAMEBUFFER,fn.__webglFramebuffer),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,eh.__webglFramebuffer);for(let cr=0;cr<xe;cr++)Mt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,oe.get(A).__webglTexture,O,Ie+cr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,oe.get(U).__webglTexture,ie,Tt+cr)),D.blitFramebuffer(ke,Be,fe,Se,nt,dt,fe,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);X.bindFramebuffer(D.READ_FRAMEBUFFER,null),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||oe.has(A)){let Cn=oe.get(A),tn=oe.get(U);X.bindFramebuffer(D.READ_FRAMEBUFFER,Bv),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ov);for(let fn=0;fn<xe;fn++)Mt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Cn.__webglTexture,O,Ie+fn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Cn.__webglTexture,O),Rn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,ie,Tt+fn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,ie),O!==0?D.blitFramebuffer(ke,Be,fe,Se,nt,dt,fe,Se,D.COLOR_BUFFER_BIT,D.NEAREST):Rn?D.copyTexSubImage3D(wt,ie,nt,dt,Tt+fn,ke,Be,fe,Se):D.copyTexSubImage2D(wt,ie,nt,dt,ke,Be,fe,Se);X.bindFramebuffer(D.READ_FRAMEBUFFER,null),X.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Rn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(wt,ie,nt,dt,Tt,fe,Se,xe,pt,Le,bt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(wt,ie,nt,dt,Tt,fe,Se,xe,pt,bt.data):D.texSubImage3D(wt,ie,nt,dt,Tt,fe,Se,xe,pt,Le,bt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ie,nt,dt,fe,Se,pt,Le,bt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ie,nt,dt,bt.width,bt.height,pt,bt.data):D.texSubImage2D(D.TEXTURE_2D,ie,nt,dt,fe,Se,pt,Le,bt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ot),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xr),D.pixelStorei(D.UNPACK_SKIP_ROWS,vn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ks),ie===0&&U.generateMipmaps&&D.generateMipmap(wt),X.unbindTexture()},this.initRenderTarget=function(A){oe.get(A).__webglFramebuffer===void 0&&Pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Pe.setTextureCube(A,0):A.isData3DTexture?Pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Pe.setTexture2DArray(A,0):Pe.setTexture2D(A,0),X.unbindTexture()},this.resetState=function(){E=0,C=0,T=null,X.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}});function hw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function uw(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nm),this.state=ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fw(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ft.DOLLY;break;case Ki.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}break;case Ki.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(_u)}function pw(n){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function mw(n){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(n.preventDefault(),this.dispatchEvent(_u),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(nm))}function gw(n){this.enabled!==!1&&this._handleKeyDown(n)}function vw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ft.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ft.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(_u)}function bw(n){switch(this._trackPointer(n),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ft.NONE}}function xw(n){this.enabled!==!1&&n.preventDefault()}function _w(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var em,_u,nm,Jl,tm,cw,zt,pn,ft,xu,Ql,im=ve(()=>{bu();em={type:"change"},_u={type:"start"},nm={type:"end"},Jl=new Wi,tm=new In,cw=Math.cos(70*Yh.DEG2RAD),zt=new B,pn=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xu=1e-6,Ql=class extends wa{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Ln,this._lastTargetPosition=new B,this._quat=new Ln().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ms,this._sphericalDelta=new ms,this._scale=1,this._panOffset=new B,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new B,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uw.bind(this),this._onPointerDown=hw.bind(this),this._onPointerUp=dw.bind(this),this._onContextMenu=xw.bind(this),this._onMouseWheel=mw.bind(this),this._onKeyDown=gw.bind(this),this._onTouchStart=vw.bind(this),this._onTouchMove=bw.bind(this),this._onMouseDown=fw.bind(this),this._onMouseMove=pw.bind(this),this._interceptControlDown=_w.bind(this),this._interceptControlUp=yw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(em),this.update(),this.state=ft.NONE}update(e=null){let t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),r<-Math.PI?r+=pn:r>Math.PI&&(r-=pn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=zt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Jl.origin.copy(this.object.position),Jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jl.direction))<cw?this.object.lookAt(this.target):(tm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jl.intersectPlane(tm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>xu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xu||this._lastTargetPosition.distanceToSquared(this.target)>xu?(this.dispatchEvent(em),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?pn/60*this.autoRotateSpeed*e:pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;zt.copy(r).sub(this.target);let s=zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function ec(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function Sw(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function rm(n){let e,t,i;n.length!==2?(e=ec,t=(o,c)=>ec(n(o),c),i=(o,c)=>n(o)-c):(e=n===ec||n===Sw?n:ww,t=n,i=n);function r(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<0?l=u+1:h=u}while(l<h)}return l}function s(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<=0?l=u+1:h=u}while(l<h)}return l}function a(o,c,l=0,h=o.length){let u=r(o,c,l,h-1);return u>l&&i(o[u-1],c)>-i(o[u],c)?u-1:u}return{left:r,center:a,right:s}}function ww(){return 0}function Mw(n){return n===null?NaN:+n}function am(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:s,height:a}=e;if(!((s=Math.floor(s))>=0))throw new RangeError("invalid width");if(!((a=Math.floor(a!==void 0?a:r.length/s))>=0))throw new RangeError("invalid height");if(!s||!a||!t&&!i)return e;let o=t&&n(t),c=i&&n(i),l=r.slice();return o&&c?(Es(o,l,r,s,a),Es(o,r,l,s,a),Es(o,l,r,s,a),As(c,r,l,s,a),As(c,l,r,s,a),As(c,r,l,s,a)):o?(Es(o,r,l,s,a),Es(o,l,r,s,a),Es(o,r,l,s,a)):c&&(As(c,r,l,s,a),As(c,l,r,s,a),As(c,r,l,s,a)),e}}function Es(n,e,t,i,r){for(let s=0,a=i*r;s<a;)n(e,t,s,s+=i,1)}function As(n,e,t,i,r){for(let s=0,a=i*r;s<i;++s)n(e,t,s,s+a,i)}function Ew(n){let e=om(n);return(t,i,r,s,a)=>{r<<=2,s<<=2,a<<=2,e(t,i,r+0,s+0,a),e(t,i,r+1,s+1,a),e(t,i,r+2,s+2,a),e(t,i,r+3,s+3,a)}}function om(n){let e=Math.floor(n);if(e===n)return Aw(n);let t=n-e,i=2*n+1;return(r,s,a,o,c)=>{if(!((o-=c)>=a))return;let l=e*s[a],h=c*e,u=h+c;for(let d=a,f=a+h;d<f;d+=c)l+=s[Math.min(o,d)];for(let d=a,f=o;d<=f;d+=c)l+=s[Math.min(o,d+h)],r[d]=(l+t*(s[Math.max(a,d-u)]+s[Math.min(o,d+u)]))/i,l-=s[Math.max(a,d-h)]}}function Aw(n){let e=2*n+1;return(t,i,r,s,a)=>{if(!((s-=a)>=r))return;let o=n*i[r],c=a*n;for(let l=r,h=r+c;l<h;l+=a)o+=i[Math.min(s,l)];for(let l=r,h=s;l<=h;l+=a)o+=i[Math.min(s,l+c)],t[l]=o/e,o-=i[Math.max(r,l-c)]}}function*Rw(n){for(let e of n)yield*e}function tc(n){return Array.from(Rw(n))}function Cw(n){return function(t,i=0,r=t.length){let s=r-(i=+i);for(;s;){let a=n()*s--|0,o=t[s+i];t[s+i]=t[a+i],t[a+i]=o}return t}}var sm,yR,SR,wR,MR,ER,_t,Tw,AR,TR,RR,CR,PR,li=ve(()=>{sm=rm(ec),yR=sm.right,SR=sm.left,wR=rm(Mw).center,MR=am(om),ER=am(Ew);_t=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let s=t[r],a=e+s,o=Math.abs(e)<Math.abs(s)?e-(a-s):s-(a-e);o&&(t[i++]=o),e=a}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,s,a=0;if(t>0){for(a=e[--t];t>0&&(i=a,r=e[--t],a=i+r,s=r-(a-i),!s););t>0&&(s<0&&e[t-1]<0||s>0&&e[t-1]>0)&&(r=s*2,i=a+r,r==i-a&&(a=i))}return a}},Tw=Array.prototype,AR=Tw.slice,TR=Math.sqrt(50),RR=Math.sqrt(10),CR=Math.sqrt(2);PR=Cw(Math.random)});function hm(n){return n>1?0:n<-1?et:Math.acos(n)}function Fn(n){return n>1?ln:n<-1?-ln:Math.asin(n)}var qe,Rr,et,ln,Ts,Ut,Bt,We,tt,lm,jt,Ue,nc,Ve,cm,Gt,Rt=ve(()=>{qe=1e-6,Rr=1e-12,et=Math.PI,ln=et/2,Ts=et/4,Ut=et*2,Bt=180/et,We=et/180,tt=Math.abs,lm=Math.atan,jt=Math.atan2,Ue=Math.cos,nc=Math.hypot,Ve=Math.sin,cm=Math.sign||function(n){return n>0?1:n<0?-1:0},Gt=Math.sqrt});function lt(){}var Ai=ve(()=>{});function ic(n,e){n&&dm.hasOwnProperty(n.type)&&dm[n.type](n,e)}function yu(n,e,t){var i=-1,r=n.length-t,s;for(e.lineStart();++i<r;)s=n[i],e.point(s[0],s[1],s[2]);e.lineEnd()}function fm(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)yu(n[t],e,1);e.polygonEnd()}function Jt(n,e){n&&um.hasOwnProperty(n.type)?um[n.type](n,e):ic(n,e)}var um,dm,Cr=ve(()=>{um={Feature:function(n,e){ic(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)ic(t[i].geometry,e)}},dm={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){yu(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)yu(t[i],e,0)},Polygon:function(n,e){fm(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)fm(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)ic(t[i],e)}}});function Pw(){Kn.point=Dw}function Iw(){gm(pm,mm)}function Dw(n,e){Kn.point=gm,pm=n,mm=e,n*=We,e*=We,Su=n,wu=Ue(e=e/2+Ts),Mu=Ve(e)}function gm(n,e){n*=We,e*=We,e=e/2+Ts;var t=n-Su,i=t>=0?1:-1,r=i*t,s=Ue(e),a=Ve(e),o=Mu*a,c=wu*s+o*Ue(r),l=o*i*Ve(r);Ia.add(jt(l,c)),Su=n,wu=s,Mu=a}function Eu(n){return rc=new _t,Jt(n,Kn),rc*2}var Ia,rc,pm,mm,Su,wu,Mu,Kn,Au=ve(()=>{li();Rt();Ai();Cr();Ia=new _t,rc=new _t,Kn={point:lt,lineStart:lt,lineEnd:lt,polygonStart:function(){Ia=new _t,Kn.lineStart=Pw,Kn.lineEnd=Iw},polygonEnd:function(){var n=+Ia;rc.add(n<0?Ut+n:n),this.lineStart=this.lineEnd=this.point=lt},sphere:function(){rc.add(Ut)}}});function Pr(n){return[jt(n[1],n[0]),Fn(n[2])]}function zn(n){var e=n[0],t=n[1],i=Ue(t);return[i*Ue(e),i*Ve(e),Ve(t)]}function Da(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Ti(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function sc(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function La(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function Ir(n){var e=Gt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}var Rs=ve(()=>{Rt()});function Tu(n,e){Ji.push(Ci=[At=n,Ct=n]),e<mn&&(mn=e),e>Mn&&(Mn=e)}function Sm(n,e){var t=zn([n*We,e*We]);if(Cs){var i=Ti(Cs,t),r=[i[1],-i[0],0],s=Ti(r,i);Ir(s),s=Pr(s);var a=n-Dr,o=a>0?1:-1,c=s[0]*Bt*o,l,h=tt(a)>180;h^(o*Dr<c&&c<o*n)?(l=s[1]*Bt,l>Mn&&(Mn=l)):(c=(c+360)%360-180,h^(o*Dr<c&&c<o*n)?(l=-s[1]*Bt,l<mn&&(mn=l)):(e<mn&&(mn=e),e>Mn&&(Mn=e))),h?n<Dr?wn(At,n)>wn(At,Ct)&&(Ct=n):wn(n,Ct)>wn(At,Ct)&&(At=n):Ct>=At?(n<At&&(At=n),n>Ct&&(Ct=n)):n>Dr?wn(At,n)>wn(At,Ct)&&(Ct=n):wn(n,Ct)>wn(At,Ct)&&(At=n)}else Ji.push(Ci=[At=n,Ct=n]);e<mn&&(mn=e),e>Mn&&(Mn=e),Cs=t,Dr=n}function vm(){Ri.point=Sm}function bm(){Ci[0]=At,Ci[1]=Ct,Ri.point=Tu,Cs=null}function wm(n,e){if(Cs){var t=n-Dr;ka.add(tt(t)>180?t+(t>0?360:-360):t)}else _m=n,ym=e;Kn.point(n,e),Sm(n,e)}function Lw(){Kn.lineStart()}function kw(){wm(_m,ym),Kn.lineEnd(),tt(ka)>qe&&(At=-(Ct=180)),Ci[0]=At,Ci[1]=Ct,Cs=null}function wn(n,e){return(e-=n)<0?e+360:e}function Nw(n,e){return n[0]-e[0]}function xm(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function Ru(n){var e,t,i,r,s,a,o;if(Mn=Ct=-(At=mn=1/0),Ji=[],Jt(n,Ri),t=Ji.length){for(Ji.sort(Nw),e=1,i=Ji[0],s=[i];e<t;++e)r=Ji[e],xm(i,r[0])||xm(i,r[1])?(wn(i[0],r[1])>wn(i[0],i[1])&&(i[1]=r[1]),wn(r[0],i[1])>wn(i[0],i[1])&&(i[0]=r[0])):s.push(i=r);for(a=-1/0,t=s.length-1,e=0,i=s[t];e<=t;i=r,++e)r=s[e],(o=wn(i[1],r[0]))>a&&(a=o,At=r[0],Ct=i[1])}return Ji=Ci=null,At===1/0||mn===1/0?[[NaN,NaN],[NaN,NaN]]:[[At,mn],[Ct,Mn]]}var At,mn,Ct,Mn,Dr,_m,ym,Cs,ka,Ji,Ci,Ri,Mm=ve(()=>{li();Au();Rs();Rt();Cr();Ri={point:Tu,lineStart:vm,lineEnd:bm,polygonStart:function(){Ri.point=wm,Ri.lineStart=Lw,Ri.lineEnd=kw,ka=new _t,Kn.polygonStart()},polygonEnd:function(){Kn.polygonEnd(),Ri.point=Tu,Ri.lineStart=vm,Ri.lineEnd=bm,Ia<0?(At=-(Ct=180),mn=-(Mn=90)):ka>qe?Mn=90:ka<-qe&&(mn=-90),Ci[0]=At,Ci[1]=Ct},sphere:function(){At=-(Ct=180),mn=-(Mn=90)}}});function Du(n,e){n*=We,e*=We;var t=Ue(e);Fa(t*Ue(n),t*Ve(n),Ve(e))}function Fa(n,e,t){++Na,oc+=(n-oc)/Na,lc+=(e-lc)/Na,cc+=(t-cc)/Na}function Em(){Zn.point=Fw}function Fw(n,e){n*=We,e*=We;var t=Ue(e);cn=t*Ue(n),hn=t*Ve(n),un=Ve(e),Zn.point=zw,Fa(cn,hn,un)}function zw(n,e){n*=We,e*=We;var t=Ue(e),i=t*Ue(n),r=t*Ve(n),s=Ve(e),a=jt(Gt((a=hn*s-un*r)*a+(a=un*i-cn*s)*a+(a=cn*r-hn*i)*a),cn*i+hn*r+un*s);ac+=a,hc+=a*(cn+(cn=i)),uc+=a*(hn+(hn=r)),dc+=a*(un+(un=s)),Fa(cn,hn,un)}function Am(){Zn.point=Du}function Uw(){Zn.point=Ow}function Bw(){Cm(Tm,Rm),Zn.point=Du}function Ow(n,e){Tm=n,Rm=e,n*=We,e*=We,Zn.point=Cm;var t=Ue(e);cn=t*Ue(n),hn=t*Ve(n),un=Ve(e),Fa(cn,hn,un)}function Cm(n,e){n*=We,e*=We;var t=Ue(e),i=t*Ue(n),r=t*Ve(n),s=Ve(e),a=hn*s-un*r,o=un*i-cn*s,c=cn*r-hn*i,l=nc(a,o,c),h=Fn(l),u=l&&-h/l;Cu.add(u*a),Pu.add(u*o),Iu.add(u*c),ac+=h,hc+=h*(cn+(cn=i)),uc+=h*(hn+(hn=r)),dc+=h*(un+(un=s)),Fa(cn,hn,un)}function Lu(n){Na=ac=oc=lc=cc=hc=uc=dc=0,Cu=new _t,Pu=new _t,Iu=new _t,Jt(n,Zn);var e=+Cu,t=+Pu,i=+Iu,r=nc(e,t,i);return r<Rr&&(e=hc,t=uc,i=dc,ac<qe&&(e=oc,t=lc,i=cc),r=nc(e,t,i),r<Rr)?[NaN,NaN]:[jt(t,e)*Bt,Fn(i/r)*Bt]}var Na,ac,oc,lc,cc,hc,uc,dc,Cu,Pu,Iu,Tm,Rm,cn,hn,un,Zn,Pm=ve(()=>{li();Rt();Ai();Cr();Zn={sphere:lt,point:Du,lineStart:Em,lineEnd:Am,polygonStart:function(){Zn.lineStart=Uw,Zn.lineEnd=Bw},polygonEnd:function(){Zn.lineStart=Em,Zn.lineEnd=Am}}});function za(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}var ku=ve(()=>{});function Nu(n,e){return tt(n)>et&&(n-=Math.round(n/Ut)*Ut),[n,e]}function km(n,e,t){return(n%=Ut)?e||t?za(Dm(n),Lm(e,t)):Dm(n):e||t?Lm(e,t):Nu}function Im(n){return function(e,t){return e+=n,tt(e)>et&&(e-=Math.round(e/Ut)*Ut),[e,t]}}function Dm(n){var e=Im(n);return e.invert=Im(-n),e}function Lm(n,e){var t=Ue(n),i=Ve(n),r=Ue(e),s=Ve(e);function a(o,c){var l=Ue(c),h=Ue(o)*l,u=Ve(o)*l,d=Ve(c),f=d*t+h*i;return[jt(u*r-f*s,h*t-d*i),Fn(f*r+u*s)]}return a.invert=function(o,c){var l=Ue(c),h=Ue(o)*l,u=Ve(o)*l,d=Ve(c),f=d*r-u*s;return[jt(u*r+d*s,h*t+f*i),Fn(f*t-h*i)]},a}var Nm=ve(()=>{ku();Rt();Nu.invert=Nu});function zm(n,e,t,i,r,s){if(t){var a=Ue(e),o=Ve(e),c=i*t;r==null?(r=e+i*Ut,s=e-c/2):(r=Fm(a,r),s=Fm(a,s),(i>0?r<s:r>s)&&(r+=i*Ut));for(var l,h=r;i>0?h>s:h<s;h-=c)l=Pr([a,-o*Ue(h),-o*Ve(h)]),n.point(l[0],l[1])}}function Fm(n,e){e=zn(e),e[0]-=n,Ir(e);var t=hm(-e[1]);return((-e[2]<0?-t:t)+Ut-qe)%Ut}var Um=ve(()=>{Rs();Rt()});function fc(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:lt,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}var Fu=ve(()=>{Ai()});function Ps(n,e){return tt(n[0]-e[0])<qe&&tt(n[1]-e[1])<qe}var zu=ve(()=>{Rt()});function pc(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function mc(n,e,t,i,r){var s=[],a=[],o,c;if(n.forEach(function(g){if(!((x=g.length-1)<=0)){var x,m=g[0],p=g[x],w;if(Ps(m,p)){if(!m[2]&&!p[2]){for(r.lineStart(),o=0;o<x;++o)r.point((m=g[o])[0],m[1]);r.lineEnd();return}p[0]+=2*qe}s.push(w=new pc(m,g,null,!0)),a.push(w.o=new pc(m,null,w,!1)),s.push(w=new pc(p,g,null,!1)),a.push(w.o=new pc(p,null,w,!0))}}),!!s.length){for(a.sort(e),Bm(s),Bm(a),o=0,c=a.length;o<c;++o)a[o].e=t=!t;for(var l=s[0],h,u;;){for(var d=l,f=!0;d.v;)if((d=d.n)===l)return;h=d.z,r.lineStart();do{if(d.v=d.o.v=!0,d.e){if(f)for(o=0,c=h.length;o<c;++o)r.point((u=h[o])[0],u[1]);else i(d.x,d.n.x,1,r);d=d.n}else{if(f)for(h=d.p.z,o=h.length-1;o>=0;--o)r.point((u=h[o])[0],u[1]);else i(d.x,d.p.x,-1,r);d=d.p}d=d.o,h=d.z,f=!f}while(!d.v);r.lineEnd()}}}function Bm(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}var Uu=ve(()=>{zu();Rt()});function Bu(n){return tt(n[0])<=et?n[0]:cm(n[0])*((tt(n[0])+et)%Ut-et)}function gc(n,e){var t=Bu(e),i=e[1],r=Ve(i),s=[Ve(t),-Ue(t),0],a=0,o=0,c=new _t;r===1?i=ln+qe:r===-1&&(i=-ln-qe);for(var l=0,h=n.length;l<h;++l)if(d=(u=n[l]).length)for(var u,d,f=u[d-1],g=Bu(f),x=f[1]/2+Ts,m=Ve(x),p=Ue(x),w=0;w<d;++w,g=b,m=E,p=C,f=y){var y=u[w],b=Bu(y),M=y[1]/2+Ts,E=Ve(M),C=Ue(M),T=b-g,v=T>=0?1:-1,_=v*T,R=_>et,k=m*E;if(c.add(jt(k*v*Ve(_),p*C+k*Ue(_))),a+=R?T+v*Ut:T,R^g>=t^b>=t){var L=Ti(zn(f),zn(y));Ir(L);var z=Ti(s,L);Ir(z);var I=(R^T>=0?-1:1)*Fn(z[2]);(i>I||i===I&&(L[0]||L[1]))&&(o+=R^T>=0?1:-1)}}return(a<-qe||a<qe&&c<-Rr)^o&1}var Ou=ve(()=>{li();Rs();Rt()});function vc(n,e,t,i){return function(r){var s=e(r),a=fc(),o=e(a),c=!1,l,h,u,d={point:f,lineStart:x,lineEnd:m,polygonStart:function(){d.point=p,d.lineStart=w,d.lineEnd=y,h=[],l=[]},polygonEnd:function(){d.point=f,d.lineStart=x,d.lineEnd=m,h=tc(h);var b=gc(l,i);h.length?(c||(r.polygonStart(),c=!0),mc(h,Hw,b,t,r)):b&&(c||(r.polygonStart(),c=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),c&&(r.polygonEnd(),c=!1),h=l=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function f(b,M){n(b,M)&&r.point(b,M)}function g(b,M){s.point(b,M)}function x(){d.point=g,s.lineStart()}function m(){d.point=f,s.lineEnd()}function p(b,M){u.push([b,M]),o.point(b,M)}function w(){o.lineStart(),u=[]}function y(){p(u[0][0],u[0][1]),o.lineEnd();var b=o.clean(),M=a.result(),E,C=M.length,T,v,_;if(u.pop(),l.push(u),u=null,!!C){if(b&1){if(v=M[0],(T=v.length-1)>0){for(c||(r.polygonStart(),c=!0),r.lineStart(),E=0;E<T;++E)r.point((_=v[E])[0],_[1]);r.lineEnd()}return}C>1&&b&2&&M.push(M.pop().concat(M.shift())),h.push(M.filter(Vw))}}return d}}function Vw(n){return n.length>1}function Hw(n,e){return((n=n.x)[0]<0?n[1]-ln-qe:ln-n[1])-((e=e.x)[0]<0?e[1]-ln-qe:ln-e[1])}var Vu=ve(()=>{Fu();Uu();Rt();Ou();li()});function Gw(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(s,a){var o=s>0?et:-et,c=tt(s-e);tt(c-et)<qe?(n.point(e,t=(t+a)/2>0?ln:-ln),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(s,t),r=0):i!==o&&c>=et&&(tt(e-i)<qe&&(e-=i*qe),tt(s-o)<qe&&(s-=o*qe),t=Ww(e,t,s,a),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=s,t=a),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function Ww(n,e,t,i){var r,s,a=Ve(n-t);return tt(a)>qe?lm((Ve(e)*(s=Ue(i))*Ve(t)-Ve(i)*(r=Ue(e))*Ve(n))/(r*s*a)):(e+i)/2}function $w(n,e,t,i){var r;if(n==null)r=t*ln,i.point(-et,r),i.point(0,r),i.point(et,r),i.point(et,0),i.point(et,-r),i.point(0,-r),i.point(-et,-r),i.point(-et,0),i.point(-et,r);else if(tt(n[0]-e[0])>qe){var s=n[0]<e[0]?et:-et;r=t*s/2,i.point(-s,r),i.point(0,r),i.point(s,r)}else i.point(e[0],e[1])}var Hu,Om=ve(()=>{Vu();Rt();Hu=vc(function(){return!0},Gw,$w,[-et,-ln])});function Vm(n){var e=Ue(n),t=2*We,i=e>0,r=tt(e)>qe;function s(h,u,d,f){zm(f,n,t,d,h,u)}function a(h,u){return Ue(h)*Ue(u)>e}function o(h){var u,d,f,g,x;return{lineStart:function(){g=f=!1,x=1},point:function(m,p){var w=[m,p],y,b=a(m,p),M=i?b?0:l(m,p):b?l(m+(m<0?et:-et),p):0;if(!u&&(g=f=b)&&h.lineStart(),b!==f&&(y=c(u,w),(!y||Ps(u,y)||Ps(w,y))&&(w[2]=1)),b!==f)x=0,b?(h.lineStart(),y=c(w,u),h.point(y[0],y[1])):(y=c(u,w),h.point(y[0],y[1],2),h.lineEnd()),u=y;else if(r&&u&&i^b){var E;!(M&d)&&(E=c(w,u,!0))&&(x=0,i?(h.lineStart(),h.point(E[0][0],E[0][1]),h.point(E[1][0],E[1][1]),h.lineEnd()):(h.point(E[1][0],E[1][1]),h.lineEnd(),h.lineStart(),h.point(E[0][0],E[0][1],3)))}b&&(!u||!Ps(u,w))&&h.point(w[0],w[1]),u=w,f=b,d=M},lineEnd:function(){f&&h.lineEnd(),u=null},clean:function(){return x|(g&&f)<<1}}}function c(h,u,d){var f=zn(h),g=zn(u),x=[1,0,0],m=Ti(f,g),p=Da(m,m),w=m[0],y=p-w*w;if(!y)return!d&&h;var b=e*p/y,M=-e*w/y,E=Ti(x,m),C=La(x,b),T=La(m,M);sc(C,T);var v=E,_=Da(C,v),R=Da(v,v),k=_*_-R*(Da(C,C)-1);if(!(k<0)){var L=Gt(k),z=La(v,(-_-L)/R);if(sc(z,C),z=Pr(z),!d)return z;var I=h[0],F=u[0],G=h[1],V=u[1],Z;F<I&&(Z=I,I=F,F=Z);var te=F-I,Q=tt(te-et)<qe,le=Q||te<qe;if(!Q&&V<G&&(Z=G,G=V,V=Z),le?Q?G+V>0^z[1]<(tt(z[0]-I)<qe?G:V):G<=z[1]&&z[1]<=V:te>et^(I<=z[0]&&z[0]<=F)){var Me=La(v,(-_+L)/R);return sc(Me,C),[z,Pr(Me)]}}}function l(h,u){var d=i?n:et-n,f=0;return h<-d?f|=1:h>d&&(f|=2),u<-d?f|=4:u>d&&(f|=8),f}return vc(a,o,s,i?[0,-n]:[-et,n-et])}var Hm=ve(()=>{Rs();Um();Rt();zu();Vu()});function Gm(n,e,t,i,r,s){var a=n[0],o=n[1],c=e[0],l=e[1],h=0,u=1,d=c-a,f=l-o,g;if(g=t-a,!(!d&&g>0)){if(g/=d,d<0){if(g<h)return;g<u&&(u=g)}else if(d>0){if(g>u)return;g>h&&(h=g)}if(g=r-a,!(!d&&g<0)){if(g/=d,d<0){if(g>u)return;g>h&&(h=g)}else if(d>0){if(g<h)return;g<u&&(u=g)}if(g=i-o,!(!f&&g>0)){if(g/=f,f<0){if(g<h)return;g<u&&(u=g)}else if(f>0){if(g>u)return;g>h&&(h=g)}if(g=s-o,!(!f&&g<0)){if(g/=f,f<0){if(g>u)return;g>h&&(h=g)}else if(f>0){if(g<h)return;g<u&&(u=g)}return h>0&&(n[0]=a+h*d,n[1]=o+h*f),u<1&&(e[0]=a+u*d,e[1]=o+u*f),!0}}}}}var Wm=ve(()=>{});function Gu(n,e,t,i){function r(l,h){return n<=l&&l<=t&&e<=h&&h<=i}function s(l,h,u,d){var f=0,g=0;if(l==null||(f=a(l,u))!==(g=a(h,u))||c(l,h)<0^u>0)do d.point(f===0||f===3?n:t,f>1?i:e);while((f=(f+u+4)%4)!==g);else d.point(h[0],h[1])}function a(l,h){return tt(l[0]-n)<qe?h>0?0:3:tt(l[0]-t)<qe?h>0?2:1:tt(l[1]-e)<qe?h>0?1:0:h>0?3:2}function o(l,h){return c(l.x,h.x)}function c(l,h){var u=a(l,1),d=a(h,1);return u!==d?u-d:u===0?h[1]-l[1]:u===1?l[0]-h[0]:u===2?l[1]-h[1]:h[0]-l[0]}return function(l){var h=l,u=fc(),d,f,g,x,m,p,w,y,b,M,E,C={point:T,lineStart:k,lineEnd:L,polygonStart:_,polygonEnd:R};function T(I,F){r(I,F)&&h.point(I,F)}function v(){for(var I=0,F=0,G=f.length;F<G;++F)for(var V=f[F],Z=1,te=V.length,Q=V[0],le,Me,je=Q[0],Oe=Q[1];Z<te;++Z)le=je,Me=Oe,Q=V[Z],je=Q[0],Oe=Q[1],Me<=i?Oe>i&&(je-le)*(i-Me)>(Oe-Me)*(n-le)&&++I:Oe<=i&&(je-le)*(i-Me)<(Oe-Me)*(n-le)&&--I;return I}function _(){h=u,d=[],f=[],E=!0}function R(){var I=v(),F=E&&I,G=(d=tc(d)).length;(F||G)&&(l.polygonStart(),F&&(l.lineStart(),s(null,null,1,l),l.lineEnd()),G&&mc(d,o,I,s,l),l.polygonEnd()),h=l,d=f=g=null}function k(){C.point=z,f&&f.push(g=[]),M=!0,b=!1,w=y=NaN}function L(){d&&(z(x,m),p&&b&&u.rejoin(),d.push(u.result())),C.point=T,b&&h.lineEnd()}function z(I,F){var G=r(I,F);if(f&&g.push([I,F]),M)x=I,m=F,p=G,M=!1,G&&(h.lineStart(),h.point(I,F));else if(G&&b)h.point(I,F);else{var V=[w=Math.max(bc,Math.min(Ua,w)),y=Math.max(bc,Math.min(Ua,y))],Z=[I=Math.max(bc,Math.min(Ua,I)),F=Math.max(bc,Math.min(Ua,F))];Gm(V,Z,n,e,t,i)?(b||(h.lineStart(),h.point(V[0],V[1])),h.point(Z[0],Z[1]),G||h.lineEnd(),E=!1):G&&(h.lineStart(),h.point(I,F),E=!1)}w=I,y=F,b=G}return C}}var Ua,bc,$m=ve(()=>{Rt();Fu();Wm();Uu();li();Ua=1e9,bc=-Ua});function Xw(){Is.point=Kw,Is.lineEnd=qw}function qw(){Is.point=Is.lineEnd=lt}function Kw(n,e){n*=We,e*=We,$u=n,xc=Ve(e),_c=Ue(e),Is.point=Zw}function Zw(n,e){n*=We,e*=We;var t=Ve(e),i=Ue(e),r=tt(n-$u),s=Ue(r),a=Ve(r),o=i*a,c=_c*t-xc*i*s,l=xc*t+_c*i*s;Wu.add(jt(Gt(o*o+c*c),l)),$u=n,xc=t,_c=i}function Xm(n){return Wu=new _t,Jt(n,Is),+Wu}var Wu,$u,xc,_c,Is,qm=ve(()=>{li();Rt();Ai();Cr();Is={sphere:lt,point:lt,lineStart:Xw,lineEnd:lt,polygonStart:lt,polygonEnd:lt}});function yc(n,e){return Xu[0]=n,Xu[1]=e,Xm(Yw)}var Xu,Yw,Km=ve(()=>{qm();Xu=[null,null],Yw={type:"LineString",coordinates:Xu}});function Sc(n,e){return n&&Ym.hasOwnProperty(n.type)?Ym[n.type](n,e):!1}function jm(n,e){return yc(n,e)===0}function Jm(n,e){for(var t,i,r,s=0,a=n.length;s<a;s++){if(i=yc(n[s],e),i===0||s>0&&(r=yc(n[s],n[s-1]),r>0&&t<=r&&i<=r&&(t+i-r)*(1-Math.pow((t-i)/r,2))<Rr*r))return!0;t=i}return!1}function Qm(n,e){return!!gc(n.map(jw),eg(e))}function jw(n){return n=n.map(eg),n.pop(),n}function eg(n){return[n[0]*We,n[1]*We]}function qu(n,e){return(n&&Zm.hasOwnProperty(n.type)?Zm[n.type]:Sc)(n,e)}var Zm,Ym,tg=ve(()=>{Ou();Km();Rt();Zm={Feature:function(n,e){return Sc(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)if(Sc(t[i].geometry,e))return!0;return!1}},Ym={Sphere:function(){return!0},Point:function(n,e){return jm(n.coordinates,e)},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(jm(t[i],e))return!0;return!1},LineString:function(n,e){return Jm(n.coordinates,e)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(Jm(t[i],e))return!0;return!1},Polygon:function(n,e){return Qm(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(Qm(t[i],e))return!0;return!1},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)if(Sc(t[i],e))return!0;return!1}}});var Ba,Ku=ve(()=>{Ba=n=>n});function Jw(){Qi.point=Qw}function Qw(n,e){Qi.point=rg,ng=ju=n,ig=Ju=e}function rg(n,e){Yu.add(Ju*n-ju*e),ju=n,Ju=e}function eM(){rg(ng,ig)}var Zu,Yu,ng,ig,ju,Ju,Qi,Qu,sg=ve(()=>{li();Rt();Ai();Zu=new _t,Yu=new _t,Qi={point:lt,lineStart:lt,lineEnd:lt,polygonStart:function(){Qi.lineStart=Jw,Qi.lineEnd=eM},polygonEnd:function(){Qi.lineStart=Qi.lineEnd=Qi.point=lt,Zu.add(tt(Yu)),Yu=new _t},result:function(){var n=Zu/2;return Zu=new _t,n}};Qu=Qi});function nM(n,e){n<Ds&&(Ds=n),n>Oa&&(Oa=n),e<wc&&(wc=e),e>Mc&&(Mc=e)}var Ds,wc,Oa,Mc,tM,Ls,ed=ve(()=>{Ai();Ds=1/0,wc=Ds,Oa=-Ds,Mc=Oa,tM={point:nM,lineStart:lt,lineEnd:lt,polygonStart:lt,polygonEnd:lt,result:function(){var n=[[Ds,wc],[Oa,Mc]];return Oa=Mc=-(wc=Ds=1/0),n}};Ls=tM});function Lr(n,e){td+=n,nd+=e,++Va}function ag(){Yn.point=iM}function iM(n,e){Yn.point=rM,Lr(ci=n,hi=e)}function rM(n,e){var t=n-ci,i=e-hi,r=Gt(t*t+i*i);Ec+=r*(ci+n)/2,Ac+=r*(hi+e)/2,ks+=r,Lr(ci=n,hi=e)}function og(){Yn.point=Lr}function sM(){Yn.point=oM}function aM(){hg(lg,cg)}function oM(n,e){Yn.point=hg,Lr(lg=ci=n,cg=hi=e)}function hg(n,e){var t=n-ci,i=e-hi,r=Gt(t*t+i*i);Ec+=r*(ci+n)/2,Ac+=r*(hi+e)/2,ks+=r,r=hi*n-ci*e,id+=r*(ci+n),rd+=r*(hi+e),Ha+=r*3,Lr(ci=n,hi=e)}var td,nd,Va,Ec,Ac,ks,id,rd,Ha,lg,cg,ci,hi,Yn,sd,ug=ve(()=>{Rt();td=0,nd=0,Va=0,Ec=0,Ac=0,ks=0,id=0,rd=0,Ha=0,Yn={point:Lr,lineStart:ag,lineEnd:og,polygonStart:function(){Yn.lineStart=sM,Yn.lineEnd=aM},polygonEnd:function(){Yn.point=Lr,Yn.lineStart=ag,Yn.lineEnd=og},result:function(){var n=Ha?[id/Ha,rd/Ha]:ks?[Ec/ks,Ac/ks]:Va?[td/Va,nd/Va]:[NaN,NaN];return td=nd=Va=Ec=Ac=ks=id=rd=Ha=0,n}};sd=Yn});function Tc(n){this._context=n}var dg=ve(()=>{Rt();Ai();Tc.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Ut);break}}},result:lt}});function lM(n,e){Rc.point=mg,fg=Ga=n,pg=Wa=e}function mg(n,e){Ga-=n,Wa-=e,od.add(Gt(Ga*Ga+Wa*Wa)),Ga=n,Wa=e}var od,ad,fg,pg,Ga,Wa,Rc,ld,gg=ve(()=>{li();Rt();Ai();od=new _t,Rc={point:lt,lineStart:function(){Rc.point=lM},lineEnd:function(){ad&&mg(fg,pg),Rc.point=lt},polygonStart:function(){ad=!0},polygonEnd:function(){ad=null},result:function(){var n=+od;return od=new _t,n}};ld=Rc});function _g(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function cM(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return _g;if(e!==vg){let t=10**e;vg=e,Cc=function(r){let s=1;this._+=r[0];for(let a=r.length;s<a;++s)this._+=Math.round(arguments[s]*t)/t+r[s]}}return Cc}var vg,Cc,bg,xg,Ns,yg=ve(()=>{Ns=class{constructor(e){this._append=e==null?_g:cM(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==bg||this._append!==Cc){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,bg=i,Cc=this._append,xg=this._,this._=r}this._+=xg;break}}}result(){let e=this._;return this._="",e.length?e:null}}});function cd(n,e){let t=3,i=4.5,r,s;function a(o){return o&&(typeof i=="function"&&s.pointRadius(+i.apply(this,arguments)),Jt(o,r(s))),s.result()}return a.area=function(o){return Jt(o,r(Qu)),Qu.result()},a.measure=function(o){return Jt(o,r(ld)),ld.result()},a.bounds=function(o){return Jt(o,r(Ls)),Ls.result()},a.centroid=function(o){return Jt(o,r(sd)),sd.result()},a.projection=function(o){return arguments.length?(r=o==null?(n=null,Ba):(n=o).stream,a):n},a.context=function(o){return arguments.length?(s=o==null?(e=null,new Ns(t)):new Tc(e=o),typeof i!="function"&&s.pointRadius(i),a):e},a.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(s.pointRadius(+o),+o),a):i},a.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let c=Math.floor(o);if(!(c>=0))throw new RangeError(`invalid digits: ${o}`);t=c}return e===null&&(s=new Ns(t)),a},a.projection(n).digits(t).context(e)}var Sg=ve(()=>{Ku();Cr();sg();ed();ug();dg();gg();yg()});function $a(n){return function(e){var t=new hd;for(var i in n)t[i]=n[i];return t.stream=e,t}}function hd(){}var ud=ve(()=>{hd.prototype={constructor:hd,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}}});function dd(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),Jt(t,n.stream(Ls)),e(Ls.result()),i!=null&&n.clipExtent(i),n}function fd(n,e,t){return dd(n,function(i){var r=e[1][0]-e[0][0],s=e[1][1]-e[0][1],a=Math.min(r/(i[1][0]-i[0][0]),s/(i[1][1]-i[0][1])),o=+e[0][0]+(r-a*(i[1][0]+i[0][0]))/2,c=+e[0][1]+(s-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([o,c])},t)}function wg(n,e,t){return fd(n,[[0,0],e],t)}function Mg(n,e,t){return dd(n,function(i){var r=+e,s=r/(i[1][0]-i[0][0]),a=(r-s*(i[1][0]+i[0][0]))/2,o=-s*i[0][1];n.scale(150*s).translate([a,o])},t)}function Eg(n,e,t){return dd(n,function(i){var r=+e,s=r/(i[1][1]-i[0][1]),a=-s*i[0][0],o=(r-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([a,o])},t)}var Ag=ve(()=>{Cr();ed()});function pd(n,e){return+e?dM(n,e):uM(n)}function uM(n){return $a({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function dM(n,e){function t(i,r,s,a,o,c,l,h,u,d,f,g,x,m){var p=l-i,w=h-r,y=p*p+w*w;if(y>4*e&&x--){var b=a+d,M=o+f,E=c+g,C=Gt(b*b+M*M+E*E),T=Fn(E/=C),v=tt(tt(E)-1)<qe||tt(s-u)<qe?(s+u)/2:jt(M,b),_=n(v,T),R=_[0],k=_[1],L=R-i,z=k-r,I=w*L-p*z;(I*I/y>e||tt((p*L+w*z)/y-.5)>.3||a*d+o*f+c*g<hM)&&(t(i,r,s,a,o,c,R,k,v,b/=C,M/=C,E,x,m),m.point(R,k),t(R,k,v,b,M,E,l,h,u,d,f,g,x,m))}}return function(i){var r,s,a,o,c,l,h,u,d,f,g,x,m={point:p,lineStart:w,lineEnd:b,polygonStart:function(){i.polygonStart(),m.lineStart=M},polygonEnd:function(){i.polygonEnd(),m.lineStart=w}};function p(T,v){T=n(T,v),i.point(T[0],T[1])}function w(){u=NaN,m.point=y,i.lineStart()}function y(T,v){var _=zn([T,v]),R=n(T,v);t(u,d,h,f,g,x,u=R[0],d=R[1],h=T,f=_[0],g=_[1],x=_[2],Tg,i),i.point(u,d)}function b(){m.point=p,i.lineEnd()}function M(){w(),m.point=E,m.lineEnd=C}function E(T,v){y(r=T,v),s=u,a=d,o=f,c=g,l=x,m.point=y}function C(){t(u,d,h,f,g,x,s,a,r,o,c,l,Tg,i),m.lineEnd=b,b()}return m}}var Tg,hM,Rg=ve(()=>{Rs();Rt();ud();Tg=16,hM=Ue(30*We)});function pM(n){return $a({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function mM(n,e,t,i,r){function s(a,o){return a*=i,o*=r,[e+n*a,t-n*o]}return s.invert=function(a,o){return[(a-e)/n*i,(t-o)/n*r]},s}function Cg(n,e,t,i,r,s){if(!s)return mM(n,e,t,i,r);var a=Ue(s),o=Ve(s),c=a*n,l=o*n,h=a/n,u=o/n,d=(o*t-a*e)/n,f=(o*e+a*t)/n;function g(x,m){return x*=i,m*=r,[c*x-l*m+e,t-l*x-c*m]}return g.invert=function(x,m){return[i*(h*x-u*m+d),r*(f-u*x-h*m)]},g}function md(n){return gM(function(){return n})()}function gM(n){var e,t=150,i=480,r=250,s=0,a=0,o=0,c=0,l=0,h,u=0,d=1,f=1,g=null,x=Hu,m=null,p,w,y,b=Ba,M=.5,E,C,T,v,_;function R(I){return T(I[0]*We,I[1]*We)}function k(I){return I=T.invert(I[0],I[1]),I&&[I[0]*Bt,I[1]*Bt]}R.stream=function(I){return v&&_===I?v:v=fM(pM(h)(x(E(b(_=I)))))},R.preclip=function(I){return arguments.length?(x=I,g=void 0,z()):x},R.postclip=function(I){return arguments.length?(b=I,m=p=w=y=null,z()):b},R.clipAngle=function(I){return arguments.length?(x=+I?Vm(g=I*We):(g=null,Hu),z()):g*Bt},R.clipExtent=function(I){return arguments.length?(b=I==null?(m=p=w=y=null,Ba):Gu(m=+I[0][0],p=+I[0][1],w=+I[1][0],y=+I[1][1]),z()):m==null?null:[[m,p],[w,y]]},R.scale=function(I){return arguments.length?(t=+I,L()):t},R.translate=function(I){return arguments.length?(i=+I[0],r=+I[1],L()):[i,r]},R.center=function(I){return arguments.length?(s=I[0]%360*We,a=I[1]%360*We,L()):[s*Bt,a*Bt]},R.rotate=function(I){return arguments.length?(o=I[0]%360*We,c=I[1]%360*We,l=I.length>2?I[2]%360*We:0,L()):[o*Bt,c*Bt,l*Bt]},R.angle=function(I){return arguments.length?(u=I%360*We,L()):u*Bt},R.reflectX=function(I){return arguments.length?(d=I?-1:1,L()):d<0},R.reflectY=function(I){return arguments.length?(f=I?-1:1,L()):f<0},R.precision=function(I){return arguments.length?(E=pd(C,M=I*I),z()):Gt(M)},R.fitExtent=function(I,F){return fd(R,I,F)},R.fitSize=function(I,F){return wg(R,I,F)},R.fitWidth=function(I,F){return Mg(R,I,F)},R.fitHeight=function(I,F){return Eg(R,I,F)};function L(){var I=Cg(t,0,0,d,f,u).apply(null,e(s,a)),F=Cg(t,i-I[0],r-I[1],d,f,u);return h=km(o,c,l),C=za(e,F),T=za(h,C),E=pd(C,M),z()}function z(){return v=_=null,R}return function(){return e=n.apply(this,arguments),R.invert=e.invert&&k,L()}}var fM,Pg=ve(()=>{Om();Hm();$m();ku();Ku();Rt();Nm();ud();Ag();Rg();fM=$a({point:function(n,e){this.stream.point(n*We,e*We)}})});function Pc(n,e){return[n,e]}function gd(){return md(Pc).scale(152.63)}var Ig=ve(()=>{Pg();Pc.invert=Pc});var Dg=ve(()=>{Au();Mm();Pm();tg();Sg();Ig()});function vd(n){return n}var bd=ve(()=>{});function Ic(n){if(n==null)return vd;var e,t,i=n.scale[0],r=n.scale[1],s=n.translate[0],a=n.translate[1];return function(o,c){c||(e=t=0);var l=2,h=o.length,u=new Array(h);for(u[0]=(e+=o[0])*i+s,u[1]=(t+=o[1])*r+a;l<h;)u[l]=o[l],++l;return u}}var Dc=ve(()=>{bd()});var xd=ve(()=>{Dc()});function Lg(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}var kg=ve(()=>{});function _d(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return Ng(n,t)})}:Ng(n,e)}function Ng(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,s=Lc(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:s}:i==null?{type:"Feature",id:t,properties:r,geometry:s}:{type:"Feature",id:t,bbox:i,properties:r,geometry:s}}function Lc(n,e){var t=Ic(n.transform),i=n.arcs;function r(h,u){u.length&&u.pop();for(var d=i[h<0?~h:h],f=0,g=d.length;f<g;++f)u.push(t(d[f],f));h<0&&Lg(u,g)}function s(h){return t(h)}function a(h){for(var u=[],d=0,f=h.length;d<f;++d)r(h[d],u);return u.length<2&&u.push(u[0]),u}function o(h){for(var u=a(h);u.length<4;)u.push(u[0]);return u}function c(h){return h.map(o)}function l(h){var u=h.type,d;switch(u){case"GeometryCollection":return{type:u,geometries:h.geometries.map(l)};case"Point":d=s(h.coordinates);break;case"MultiPoint":d=h.coordinates.map(s);break;case"LineString":d=a(h.arcs);break;case"MultiLineString":d=h.arcs.map(a);break;case"Polygon":d=c(h.arcs);break;case"MultiPolygon":d=h.arcs.map(c);break;default:return null}return{type:u,coordinates:d}}return l(e)}var kc=ve(()=>{kg();Dc()});function yd(n,e){var t={},i={},r={},s=[],a=-1;e.forEach(function(l,h){var u=n.arcs[l<0?~l:l],d;u.length<3&&!u[1][0]&&!u[1][1]&&(d=e[++a],e[a]=l,e[h]=d)}),e.forEach(function(l){var h=o(l),u=h[0],d=h[1],f,g;if(f=r[u])if(delete r[f.end],f.push(l),f.end=d,g=i[d]){delete i[g.start];var x=g===f?f:f.concat(g);i[x.start=f.start]=r[x.end=g.end]=x}else i[f.start]=r[f.end]=f;else if(f=i[d])if(delete i[f.start],f.unshift(l),f.start=u,g=r[u]){delete r[g.end];var m=g===f?f:g.concat(f);i[m.start=g.start]=r[m.end=f.end]=m}else i[f.start]=r[f.end]=f;else f=[l],i[f.start=u]=r[f.end=d]=f});function o(l){var h=n.arcs[l<0?~l:l],u=h[0],d;return n.transform?(d=[0,0],h.forEach(function(f){d[0]+=f[0],d[1]+=f[1]})):d=h[h.length-1],l<0?[d,u]:[u,d]}function c(l,h){for(var u in l){var d=l[u];delete h[d.start],delete d.start,delete d.end,d.forEach(function(f){t[f<0?~f:f]=1}),s.push(d)}}return c(r,i),c(i,r),e.forEach(function(l){t[l<0?~l:l]||s.push([l])}),s}var Sd=ve(()=>{});function Nc(n){return Lc(n,Fg.apply(this,arguments))}function Fg(n,e,t){var i,r,s;if(arguments.length>1)i=vM(n,e,t);else for(r=0,i=new Array(s=n.arcs.length);r<s;++r)i[r]=r;return{type:"MultiLineString",arcs:yd(n,i)}}function vM(n,e,t){var i=[],r=[],s;function a(u){var d=u<0?~u:u;(r[d]||(r[d]=[])).push({i:u,g:s})}function o(u){u.forEach(a)}function c(u){u.forEach(o)}function l(u){u.forEach(c)}function h(u){switch(s=u,u.type){case"GeometryCollection":u.geometries.forEach(h);break;case"LineString":o(u.arcs);break;case"MultiLineString":case"Polygon":c(u.arcs);break;case"MultiPolygon":l(u.arcs);break}}return h(e),r.forEach(t==null?function(u){i.push(u[0].i)}:function(u){t(u[0].g,u[u.length-1].g)&&i.push(u[0].i)}),i}var zg=ve(()=>{kc();Sd()});var Ug=ve(()=>{kc();Sd()});var Bg=ve(()=>{});var Og=ve(()=>{Bg()});var wd=ve(()=>{bd()});var Vg=ve(()=>{xd();wd()});var Hg=ve(()=>{xd();kc();zg();Ug();Og();Vg();Dc();wd()});function wM(n,e,t){for(let i of n.countries){let[[r,s],[a,o]]=n.bounds.get(i.id);if(!(e<s||e>o)&&!(r<=a?t<r||t>a:t<r&&t>a)&&qu(i,[t,e]))return i}return null}function MM(n){let e=n.geometry.type==="Polygon"?[n.geometry.coordinates]:n.geometry.type==="MultiPolygon"?n.geometry.coordinates:[],t=n,i=0;for(let a of e){let o={type:"Polygon",coordinates:a},c=Eu(o);c>i&&(i=c,t=o)}let[r,s]=Lu(t);return{lat:s,lng:r}}function EM(n,e,t){let i=t/2,r=document.createElement("canvas");r.width=t,r.height=i;let s=r.getContext("2d"),a=t/4096,o=Ed(s,-180,90,t/360),c=u=>(90-u)/180*i;s.fillStyle="#fbfbfc",s.fillRect(0,0,t,i),s.strokeStyle="rgba(11,13,14,.05)",s.lineWidth=Math.max(1,a),s.beginPath();for(let u=0;u<=360;u+=15)s.moveTo(u/360*t,c(75)),s.lineTo(u/360*t,c(-60));for(let u=-60;u<=75;u+=15)s.moveTo(0,c(u)),s.lineTo(t,c(u));s.stroke();let l=12*a;for(let u=l/2,d=0;u<i;u+=l,d++){let f=90-u/i*180,g=qg((80-Math.abs(f))/14);if(g<=0)continue;s.fillStyle=`rgba(70,78,86,${(.2*g).toFixed(3)})`;let x=l/Math.cos(f*jn);for(let m=d%2?x/2:0;m<t;m+=x)s.fillRect(m-a*.9,u-a*.9,a*1.8,a*1.8)}s.beginPath();for(let u of n.countries)o(u);s.fillStyle="#dde0e3",s.fill(),s.save(),s.clip(),s.globalCompositeOperation="lighter",s.globalAlpha=.3,s.drawImage(e,0,0,t,i),s.restore(),s.save(),s.beginPath(),s.rect(2*a,0,t-4*a,c(-85)),s.clip(),s.lineJoin="round",s.beginPath(),o(n.inner),s.strokeStyle="rgba(255,255,255,.95)",s.lineWidth=1.3*a,s.stroke(),s.beginPath(),o(n.coast),s.strokeStyle="rgba(70,78,86,.5)",s.lineWidth=1.1*a,s.stroke(),s.restore();let h=new xr(r);return h.colorSpace=rn,h.wrapS=Vi,h}function AM(n,e){let[[t,i],[r,s]]=n.bounds.get(e.id),a=t>r;a?(t=-180,r=180):(t=Math.max(-180,t-1),r=Math.min(180,r+1)),i=Math.max(-90,i-1),s=Math.min(90,s+1);let o=r-t,c=s-i,l=Math.min(90,(a?4096:2048)/o,2048/c),h=document.createElement("canvas");h.width=Math.max(2,Math.round(o*l)),h.height=Math.max(2,Math.round(c*l));let u=h.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,h.width,h.height),u.beginPath(),Ed(u,t,s,l)(e),u.fillStyle="rgb(255,0,0)",u.fill(),u.beginPath(),u.rect(2,0,h.width-4,h.height),u.clip(),u.beginPath(),Ed(u,t,s,l)(e),u.globalCompositeOperation="lighter",u.strokeStyle="rgb(0,255,0)",u.lineWidth=2.4,u.lineJoin="round",u.stroke();let d=new xr(h);d.colorSpace=Nn,d.generateMipmaps=!1,d.minFilter=_n,d.wrapS=a?Vi:Wn,d.wrapT=Wn;let f=o/360,g=c/180,x=(t+180)/360,m=(i+90)/180;return d.repeat.set(1/f,1/g),d.offset.set(-x/f,-m/g),d.updateMatrix(),d}function RM(n){let e=new ma(er,n),t=e.getAttribute("position"),i=new Float32Array(t.count*2),r=new B,s=[0,0,0],a=[0,0,0];for(let o=0;o<t.count;o+=3){for(let l=0;l<3;l++)r.fromBufferAttribute(t,o+l).normalize(),s[l]=Math.atan2(r.x,r.z)/(2*Math.PI)+.5,a[l]=Math.asin(Math.max(-1,Math.min(1,r.y)))/Math.PI+.5;let c=Math.max(s[0],s[1],s[2]);for(let l=0;l<3;l++)c-s[l]>.5&&(s[l]+=1);for(let l=0;l<3;l++)(a[l]>.9999||a[l]<1e-4)&&(s[l]=(s[(l+1)%3]+s[(l+2)%3])/2);for(let l=0;l<3;l++)i[(o+l)*2]=s[l],i[(o+l)*2+1]=a[l]}return e.setAttribute("uv",new sn(i,2)),e}function Kg(n,e={}){let t=n.querySelector("[data-g=host]"),i=n.querySelector("[data-g=state]"),r=n.querySelector("[data-g=tip]"),s=n.querySelector("[data-g=chip]"),a=e.name||(c=>c.properties.n),o=c=>{n.dataset.state=c,i&&(i.hidden=c==="ready")};o("loading"),Promise.all([_M(),yM()]).then(([c,l])=>{let h;try{h=new Yl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{o("nogl");return}let u=Math.min(window.innerWidth,window.innerHeight)<700;h.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),h.setClearColor(0,0);let d=h.domElement;t.appendChild(d),d.style.cssText="display:block;width:100%;height:100%;outline:none;cursor:grab",d.setAttribute("aria-label","3D-Weltkugel als Horizont. Ziehen zum Drehen, Land anklicken zum Ausw\xE4hlen.");let f=new da,g=new qt(Gg,1,1,4e3);f.add(g),f.add(new Sa(16777215,1.75));let x=new ps(16777215,2.3);x.position.set(-1.9,1.5,.2),x.target.position.set(0,0,-1),g.add(x,x.target);let m=new ps(15133679,.6);m.position.set(2.2,-.9,-1.6),m.target.position.set(0,0,-1),g.add(m,m.target);let p=new Zt(l);p.wrapS=Vi,p.needsUpdate=!0;let w=EM(c,l,u||h.capabilities.maxTextureSize<4096?2048:4096);w.anisotropy=Math.min(8,h.capabilities.getMaxAnisotropy());let y=TM(),b={selMap:{value:y},selT:{value:new Ge},selI:{value:0},selCol:{value:new it(e.accent||"#e5383b")},hovMap:{value:y},hovT:{value:new Ge},hovI:{value:0}},M=new ba({map:w,displacementMap:p,displacementScale:Md,flatShading:!0,roughness:.95,metalness:0});M.onBeforeCompile=X=>{Object.assign(X.uniforms,b),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
${CM}`).replace("#include <map_fragment>",`#include <map_fragment>
${PM}`)},f.add(new on(RM(u?64:128),M)),f.add(new on(new va(er*1.1,64,48),new yn({side:Ht,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 n; void main(){ float i = pow(clamp(0.72 - dot(n, vec3(0.0,0.0,1.0)), 0.0, 1.0), 4.5); gl_FragColor = vec4(0.36,0.40,0.44, i * 0.3); }"})));let E=new Map,C=X=>{let ye=E.get(X.id);if(!ye&&(ye=AM(c,X),E.set(X.id,ye),E.size>40)){for(let[oe,Pe]of E)if(Pe!==b.selMap.value&&Pe!==b.hovMap.value&&Pe!==ye){Pe.dispose(),E.delete(oe);break}}return ye},T=new Ql(g,d);T.enablePan=!1,T.enableZoom=!1,T.enableDamping=!0,T.dampingFactor=.07,T.rotateSpeed=.32,T.minPolarAngle=52*jn,T.maxPolarAngle=84*jn,T.autoRotate=!0,T.autoRotateSpeed=.28,d.style.touchAction="pan-y",g.position.copy(Xg(20,11,er*3.3));let v=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;v&&(T.autoRotate=!1);let _=null,R=null,k=0,L=!1,z=0,I=null,F=0,G,V=!0,Z=0,te=X=>{let ye=X&&X.id!==_?X.id:null;if(ye===I)return;if(I=ye,!ye){b.hovI.value=0;return}let oe=C(X);b.hovMap.value=oe,b.hovT.value.copy(oe.matrix),F=performance.now()},Q=X=>{if(clearTimeout(G),_=X?X.id:null,!X){L=!1,k=performance.now(),z=b.selI.value,R=null,s.style.visibility="hidden",v||(T.autoRotate=!0),e.onSelect&&e.onSelect(null);return}I===X.id&&(I=null,b.hovI.value=0);let ye=C(X);b.selMap.value=ye,b.selT.value.copy(ye.matrix),b.selI.value=0,L=!0,k=performance.now();let oe=MM(X);R=Xg(oe.lat,oe.lng,er+Md+1),s.innerHTML=e.chip?e.chip(a(X),X.id):a(X),r.style.opacity="0",T.autoRotate=!1,e.onSelect&&e.onSelect(X.id)},le=new Wi,Me=new Gi(new B,er+Md*.3),je=new B,Oe=new B,Y=X=>{let ye=d.getBoundingClientRect();if(Oe.set((X.clientX-ye.left)/ye.width*2-1,-((X.clientY-ye.top)/ye.height)*2+1,.5).unproject(g),le.origin.copy(g.position),le.direction.copy(Oe.sub(g.position).normalize()),!le.intersectSphere(Me,je))return null;let oe=SM(je);return wM(c,oe.lat,oe.lng)},j=null,me=0;d.addEventListener("pointerdown",X=>{j={x:X.clientX,y:X.clientY},d.style.cursor="grabbing"}),d.addEventListener("pointerup",X=>{d.style.cursor="grab";let ye=!j||Math.hypot(X.clientX-j.x,X.clientY-j.y)>5;if(j=null,ye)return;let oe=Y(X);Q(oe&&oe.id!==_?oe:null)}),d.addEventListener("pointermove",X=>{if(X.pointerType!=="mouse"||X.buttons){r.style.opacity="0",te(null);return}T.autoRotate&&(T.autoRotate=!1,clearTimeout(G));let ye=performance.now();if(ye-me<40)return;me=ye;let oe=Y(X),Pe=t.getBoundingClientRect();if(d.style.cursor=oe?"pointer":"grab",te(oe),!oe||oe.id===_){r.style.opacity="0";return}r.textContent=a(oe),r.style.opacity="1",r.style.transform=`translate(${X.clientX-Pe.left+14}px, ${X.clientY-Pe.top+14}px)`}),d.addEventListener("pointerleave",()=>{r.style.opacity="0",te(null),clearTimeout(G),!v&&!_&&(G=setTimeout(()=>{_||(T.autoRotate=!0)},1200))}),T.addEventListener("start",()=>{T.autoRotate=!1,clearTimeout(G)}),T.addEventListener("end",()=>{clearTimeout(G),v||(G=setTimeout(()=>{_||(T.autoRotate=!0)},2500))});let Ce=new Ne(1,1),ge=(X,ye)=>{if(!X||!ye)return;Ce.set(X,ye),h.setSize(X,ye,!1);let oe=Math.min(.92*ye,.8*X),Pe=2*oe*Math.tan(Gg/2*jn)/ye;g.position.setLength(er/Math.sin(Math.atan(Pe))),g.setViewOffset(X,ye,0,-.5*ye,X,ye)};new ResizeObserver(([X])=>ge(X.contentRect.width,X.contentRect.height)).observe(t),ge(t.clientWidth,t.clientHeight);let Je=new B,Ot=new B,D=new B,ut=X=>{if(!V)return;Z=requestAnimationFrame(ut),T.update();let ye=(X-k)/1e3;if(b.selI.value=L?$g(ye):z*(1-qg(ye/.25)),I&&(b.hovI.value=$g((X-F)/1e3)),R){let oe=Ot.copy(R).normalize().dot(D.copy(g.position).normalize())>er/g.position.length()+.02;Je.copy(R).project(g);let Pe=(Je.x+1)/2*Ce.x,Pt=(1-Je.y)/2*Ce.y;s.style.visibility=oe&&Pt<Ce.y-8&&Pe>0&&Pe<Ce.x?"visible":"hidden",s.style.transform=`translate(${Pe.toFixed(1)}px, ${Pt.toFixed(1)}px)`}h.render(f,g)},He=X=>{X!==V&&(V=X,X?Z=requestAnimationFrame(ut):cancelAnimationFrame(Z))},De=!0;new IntersectionObserver(([X])=>{De=X.isIntersecting,He(De&&!document.hidden)}).observe(t),document.addEventListener("visibilitychange",()=>He(De&&!document.hidden)),window.__noxGlobe={cam:g,controls:T,select:X=>Q(X?c.countries.find(ye=>ye.id===X)??null:null)},h.compile(f,g),Z=requestAnimationFrame(X=>{ut(X),o("ready")})}).catch(()=>o("nogl"))}var er,Md,jn,Gg,qg,Wg,$g,_M,yM,Xg,SM,Ed,TM,CM,PM,Zg=ve(()=>{bu();im();Dg();Hg();er=100,Md=6.5,jn=Math.PI/180,Gg=20,qg=n=>Math.max(0,Math.min(1,n)),Wg=[1,.2,.9,.4,1],$g=n=>n<0?0:Wg[Math.min(Wg.length-1,Math.floor(n/.045))],_M=()=>fetch("world.json").then(n=>n.json()).then(n=>{let e=_d(n,n.objects.countries).features;return{countries:e,coast:Nc(n,n.objects.countries,(t,i)=>t===i),inner:Nc(n,n.objects.countries,(t,i)=>t!==i),bounds:new Map(e.map(t=>[t.id,Ru(t)]))}}),yM=()=>new Promise((n,e)=>{let t=new Image;t.onload=()=>n(t),t.onerror=e,t.src="earth-height.jpg"}),Xg=(n,e,t=er)=>new B(Math.cos(n*jn)*Math.sin(e*jn)*t,Math.sin(n*jn)*t,Math.cos(n*jn)*Math.cos(e*jn)*t),SM=n=>{let e=n.clone().normalize();return{lat:Math.asin(e.y)/jn,lng:Math.atan2(e.x,e.z)/jn}},Ed=(n,e,t,i)=>cd(gd().scale(i*180/Math.PI).translate([-e*i,t*i]).precision(0),n);TM=()=>{let n=document.createElement("canvas");n.width=n.height=2;let e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,2,2);let t=new xr(n);return t.colorSpace=Nn,t};CM=`
uniform sampler2D selMap; uniform mat3 selT; uniform float selI; uniform vec3 selCol;
uniform sampler2D hovMap; uniform mat3 hovT; uniform float hovI;`,PM=`
vec4 gSel = texture2D(selMap, (selT * vec3(vMapUv, 1.0)).xy) * selI;
vec4 gHov = texture2D(hovMap, (hovT * vec3(vMapUv, 1.0)).xy) * hovI;
float gLum = dot(diffuseColor.rgb, vec3(0.3333));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5, gHov.r * 0.85);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03), gHov.g * 0.7);
diffuseColor.rgb = mix(diffuseColor.rgb, selCol * (0.45 + gLum * 0.9), gSel.r * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), gSel.g * 0.9);`});var Wt,ui,tr,Pi,Ad,Xa,qa,Yg,jg=ve(()=>{Wt=[{id:"vendor",icon:"vendor",name:"Nox Vendor",h:"Lieferanten-Risiko",bg:"port",scn:"industrie",tag:"Lieferanten von aussen bewerten, laufend \xFCberwachen und Befunde bis zur Behebung begleiten.",h1:"Lieferanten bewerten,",h1s:"ohne Fragebogen-Flut.",desc:"Nox Vendor stellt Ihre Dienstleister nebeneinander: nach Note und nach Bedeutung f\xFCrs Gesch\xE4ft. Sie sehen sofort, wo ein Gespr\xE4ch n\xF6tig ist, und begleiten jeden Befund bis zur Behebung.",subs:[["ki-pruefung","KI-gest\xFCtzte Lieferantenpr\xFCfung","Stunden statt Wochen.","Nox liest Nachweise, Frageb\xF6gen und Scan-Ergebnisse zusammen und schl\xE4gt eine Einsch\xE4tzung vor. Die Entscheidung bleibt bei Ihnen.",["Nachweise und Antworten werden automatisch ausgewertet","Jede Aussage verweist auf ihre Quelle","Offene Punkte gehen als R\xFCckfrage an den Lieferanten"]],["bewertungen","Lieferanten-Bewertungen","Ein Verfahren f\xFCr alle.","Von der Einstufung bis zum Entscheid: ein fester Ablauf f\xFCr jede Lieferantenpr\xFCfung, mit der Aussenansicht als Startpunkt.",["Einstufung nach Bedeutung f\xFCrs Gesch\xE4ft","Aussenansicht und Fragebogen in einer Akte","Entscheid und Begr\xFCndung bleiben nachvollziehbar"]],["onboarding","Erfassung & Onboarding","Alle Lieferanten an einem Ort.","Lieferanten per Domain erfassen, aus Listen importieren oder aus der eigenen Angriffsfl\xE4che erkennen lassen.",["Import aus Tabellen","Automatische Erkennung genutzter Dienste","Zust\xE4ndigkeit je Lieferant"]],["fragebogen","Fragebogen-Automatisierung","Fragen, die sich lohnen.","Frageb\xF6gen aus Vorlagen verschicken, Antworten gegen die Aussenansicht pr\xFCfen und Widerspr\xFCche sofort sehen.",["Vorlagen f\xFCr ISO 27001, NIS2, DORA und revDSG","Antworten werden mit Scan-Ergebnissen abgeglichen","Erinnerungen und Fristen laufen von selbst"]],["behebung","Behebung & Ausnahmen","Vom Befund zur L\xF6sung.","Befunde direkt an den Lieferanten geben, Fristen setzen und Ausnahmen begr\xFCndet festhalten.",["Befund mit Beleg teilen","Fortschritt je Lieferant verfolgen","Ausnahmen mit Ablaufdatum dokumentieren"]],["monitor","Laufende \xDCberwachung","Merken, wenn sich etwas \xE4ndert.","Lieferanten werden t\xE4glich neu gepr\xFCft. F\xE4llt eine Note oder taucht ein neuer Befund auf, erfahren Sie es zuerst.",["T\xE4gliche Neupr\xFCfung der Aussenansicht","Meldung bei Notenwechsel oder neuem Host","Verlauf \xFCber Monate einsehbar"]],["programm","Berichte & Programmsteuerung","Der Stand auf einer Seite.","Zeigen Sie Gesch\xE4ftsleitung und Pr\xFCfern, wie es um Ihr Lieferanten-Portfolio steht und was sich bewegt hat.",["Portfolio nach Note und Bedeutung","Entwicklung \xFCber Zeit","Export als PDF"]]],feats:[["vendor","Portfolio statt Excel","Alle Lieferanten in einer Ansicht, sortiert nach Note und Bedeutung f\xFCrs Gesch\xE4ft."],["flag","Stufen nach Bedeutung","Ein Zahlungsanbieter wiegt schwerer als ein Blumenlieferant. Die Einstufung legen Sie fest."],["mail","Befunde weitergeben","Teilen Sie einen Befund direkt mit dem Lieferanten, inklusive Beleg und Behebungsschritt."]],steps:["Lieferanten mit ihrer Domain erfassen.","Bedeutung f\xFCrs Gesch\xE4ft einstufen: kritisch, wichtig, Standard.","Auff\xE4llige Kombinationen zuerst ansprechen."],faq:[["M\xFCssen Lieferanten zustimmen?","F\xFCr die Aussenansicht nicht: Sie beruht auf \xF6ffentlich sichtbaren Daten. Aktive Pr\xFCfungen laufen nur mit Freigabe des Inhabers."],["Ersetzt das den Fragebogen?","Nein. Es zeigt, wo sich ein Fragebogen lohnt und welche Antworten Sie gegenpr\xFCfen sollten."]]},{id:"surface",icon:"surface",name:"Nox Surface",h:"Angriffsfl\xE4che",bg:"servers",scn:"handel",tag:"Die eigene Angriffsfl\xE4che \xFCberwachen, offengelegte Zugangsdaten finden und Markenmissbrauch erkennen.",h1:"Ihre Angriffsfl\xE4che ist",h1s:"gr\xF6sser, als Sie denken.",desc:"Nox Surface zeigt laufend, was von aussen erreichbar ist, sucht nach offengelegten Zugangsdaten und meldet Domains, die Ihre Marke nachahmen.",subs:[["bedrohungen","KI-gest\xFCtzte Bedrohungs\xFCberwachung","Signal statt L\xE4rm.","Nox sortiert eingehende Hinweise vor, verwirft Offensichtliches und erkl\xE4rt in Klartext, was wichtig ist.",["Hinweise werden vorsortiert und begr\xFCndet","Offengelegte Zugangsdaten aus \xF6ffentlichen Quellen","Jede Meldung mit Kontext und n\xE4chstem Schritt"]],["asm","Angriffsfl\xE4chen-Management","Alles finden, was erreichbar ist.","Nox baut ein Inventar Ihrer \xF6ffentlichen Systeme auf: Hosts, Zertifikate, offene Dienste. Auch die vergessenen.",["Subdomains aus DNS und Zertifikats-Protokollen","Vergessene Testumgebungen und Altsysteme","Ablaufende und schwache Zertifikate"]],["markenschutz","Markenschutz","Nachahmer fr\xFCh erkennen.","Nox sucht nach Domains, die Ihrer zum Verwechseln \xE4hnlich sehen, und meldet, wenn darauf etwas aktiv wird.",["\xC4hnliche Domains und Tippfehler-Varianten","Meldung bei neuem Zertifikat oder Mail-Eintrag","Unterlagen f\xFCr die Meldung an Registrar oder Hoster"]]],feats:[["globe","Inventar ohne Zuruf","Subdomains und Hosts werden aus \xF6ffentlichen Quellen wie DNS und Zertifikats-Protokollen zusammengetragen."],["surface","Vergessene Systeme","Alte Testumgebungen, abgel\xF6ste Shops, \xFCbrig gebliebene Admin-Zug\xE4nge. H\xE4ufig der einfachste Weg hinein."],["bell","Meldung mit Mass","Sie legen fest, was eine Meldung wert ist: neuer Host, Notenwechsel, ablaufendes Zertifikat."]],steps:["Nox ermittelt, welche Hosts zu Ihrer Domain geh\xF6ren.","Jeder Host wird einem Typ zugeordnet und passiv gepr\xFCft.","Sie best\xE4tigen das Inventar und schliessen Fremdsysteme aus."],faq:[["Findet Nox auch Systeme bei Dritten?","Ja, sofern sie \xFCber Ihre Domain erreichbar sind, etwa ein Shop bei einem Hosting-Anbieter. Sie entscheiden, was zum Inventar geh\xF6rt."],["Werden Ports gescannt?","In der Gratis-Stufe nicht. Aktive Erkennung erfolgt erst, wenn die Domain verifiziert ist."]]},{id:"people",icon:"users",name:"Nox People",h:"Mitarbeiter-Risiko",bg:"laptop",scn:"technologie",tag:"Sichtbar machen, welche KI-Dienste und Apps im Betrieb genutzt werden, und klare Regeln daf\xFCr setzen.",h1:"Wissen, welche KI",h1s:"im Betrieb mitliest.",desc:"Nox People zeigt, welche KI-Dienste und Apps Ihre Mitarbeitenden nutzen, hilft beim Festlegen klarer Regeln und erinnert im richtigen Moment daran.",subs:[["schatten-ki","Schatten-KI-\xDCberwachung","Sehen, was genutzt wird.","Welche KI-Dienste sind im Einsatz, von wem, und mit welchen Daten? Nox People erstellt die \xDCbersicht.",["\xDCbersicht aller genutzten KI-Dienste","Einstufung nach Risiko des Anbieters","Freigegeben, geduldet oder gesperrt"]],["richtlinien","Richtlinien & Governance","Klare Regeln f\xFCr KI.","Legen Sie fest, welche Dienste erlaubt sind und welche Daten hineind\xFCrfen. Als Richtlinie, die Mitarbeitende verstehen.",["KI-Richtlinie aus Vorlage erstellen","Zustimmung der Mitarbeitenden festhalten","Nachweis f\xFCr Kunden und Pr\xFCfer"]],["hinweise","Hinweise im Arbeitsalltag","Erinnern statt verbieten.","Statt pauschaler Sperren erhalten Mitarbeitende einen kurzen Hinweis, wenn sie einen nicht freigegebenen Dienst \xF6ffnen.",["Hinweis im Moment der Nutzung","Verweis auf die freigegebene Alternative","Auswertung, welche Hinweise wirken"]]],feats:[["search","Sichtbarkeit","Erst wer weiss, welche Dienste genutzt werden, kann dar\xFCber entscheiden."],["flag","Regeln, die gelesen werden","Eine Seite in klarer Sprache statt zwanzig Seiten Juristendeutsch."],["users","Mitarbeitende einbinden","Hinweise erkl\xE4ren, warum eine Regel gilt, und zeigen die erlaubte Alternative."]],steps:["\xDCbersicht der genutzten KI-Dienste erstellen.","Dienste einstufen und Richtlinie festlegen.","Mitarbeitende informieren und Wirkung messen."],faq:[["Wie erkennt Nox genutzte Dienste?","\xDCber die Anbindung an Ihre Anmelde- und Verwaltungssysteme. Welche Quellen genutzt werden, legen Sie fest."],["Werden Inhalte mitgelesen?","Nein. Erfasst wird, welcher Dienst genutzt wird, nicht was eingegeben wird."]]},{id:"trust",icon:"shield",name:"Nox Trust",h:"Trust Center",bg:"desk",scn:"finanz",tag:"Die eigene Sicherheit belegen: Frageb\xF6gen schneller beantworten und Nachweise gezielt freigeben.",h1:"Sicherheit belegen,",h1s:"in Minuten statt Wochen.",desc:"Nox Trust b\xFCndelt Ihre Nachweise an einem Ort. Kunden sehen, was sie sehen d\xFCrfen, und Frageb\xF6gen beantworten sich zum grossen Teil von selbst.",subs:[["fragebogen-ki","Fragebogen-KI","Antworten aus Ihren Unterlagen.","Laden Sie einen Kundenfragebogen hoch. Nox schl\xE4gt Antworten aus Ihren bestehenden Nachweisen vor, Sie pr\xFCfen und geben frei.",["Antwortvorschl\xE4ge mit Quellenangabe","G\xE4ngige Formate wie Excel und PDF","Die Freigabe bleibt bei Ihnen"]],["trust-center","Trust Center","Eine Seite, die Vertrauen schafft.","Eine \xF6ffentliche Seite mit Ihrer Sicherheitsnote, Ihren Massnahmen und Ihren Nachweisen.",["Eigene Adresse und eigenes Erscheinungsbild","Note und Verlauf auf Wunsch sichtbar","Dokumente \xF6ffentlich oder auf Anfrage"]],["sicherheitsprofil","Sicherheitsprofil","Ihre Sicherheit, strukturiert.","Halten Sie Ihre Massnahmen einmal fest und verwenden Sie sie \xFCberall wieder: im Trust Center und in jedem Fragebogen.",["Massnahmen nach Themen geordnet","Zuordnung zu ISO 27001, NIS2 und revDSG","Ein Stand f\xFCr alle Anfragen"]],["bibliothek","Dokumentenbibliothek","Jeder Nachweis an seinem Platz.","Zertifikate, Richtlinien, Testberichte: versioniert, mit Ablaufdatum und Zust\xE4ndigkeit.",["Versionen und G\xFCltigkeit im Blick","Erinnerung vor Ablauf","Quelle f\xFCr Fragebogen-Antworten"]],["freigaben","Freigabe-Steuerung","Sie bestimmen, wer was sieht.","Legen Sie f\xFCr jedes Dokument fest, ob es \xF6ffentlich ist, auf Anfrage oder erst nach Vertraulichkeitserkl\xE4rung.",["Drei Stufen: \xF6ffentlich, auf Anfrage, mit NDA","Protokoll aller Zugriffe","Zugang zeitlich begrenzen"]],["unterauftragnehmer","Unterauftragnehmer-Liste","Offenlegen, wer mitarbeitet.","F\xFChren Sie die Liste Ihrer Unterauftragnehmer \xF6ffentlich und halten Sie Kunden \xFCber \xC4nderungen auf dem Laufenden.",["Liste mit Zweck und Standort","Benachrichtigung bei \xC4nderungen","Hilfreich f\xFCr revDSG und DSGVO"]],["trust-pro","Trust Pro","Mehr Platz, mehr Kontrolle.","Der Bezahlplan f\xFCr Teams, die viele Anfragen erhalten: mehr Nutzer, eigenes Erscheinungsbild, Auswertungen.",["Unbegrenzte Dokumente und Anfragen","Eigene Domain","Auswertung, wer was angesehen hat"]]],feats:[["report","Einmal pflegen","Nachweise liegen an einem Ort und speisen Trust Center und Frageb\xF6gen."],["lock","Gezielt freigeben","\xD6ffentlich, auf Anfrage oder mit Vertraulichkeitserkl\xE4rung: je Dokument."],["clock","Schneller antworten","Antwortvorschl\xE4ge aus den eigenen Unterlagen sparen die Suche."]],steps:["Nachweise und Massnahmen einmal erfassen.","Trust Center ver\xF6ffentlichen und Freigaben festlegen.","Frageb\xF6gen mit Vorschl\xE4gen beantworten."],faq:[["Kostet das Trust Center etwas?","Die Grundversion ist kostenlos. Trust Pro bietet mehr Nutzer, eigenes Erscheinungsbild und Auswertungen."],["Wer sieht meine Dokumente?","Nur wer die von Ihnen festgelegte Stufe erf\xFCllt. Jeder Zugriff wird protokolliert."]]},{id:"flow",icon:"layers",name:"Nox Flow",h:"Automatisierung",bg:"cables",scn:"technologie",tag:"Befunde automatisch einordnen, an die richtigen Stellen leiten und bis zur Erledigung verfolgen.",h1:"Jeder Befund",h1s:"findet seinen Weg.",desc:"Nox Flow verbindet Nox mit den Werkzeugen, die Sie schon nutzen. Befunde werden eingeordnet, zugewiesen und verfolgt, ohne dass jemand kopieren muss.",subs:[["integrationen","Integrationen","Nox dort, wo Sie arbeiten.","Befunde und Noten gelangen in Ticket-System, Chat und Auswertungswerkzeuge: \xFCber Standard-Schnittstellen und eine offene API.",["Ticket-Systeme, Chat und SIEM","Offene API und Webhooks","Einrichtung ohne Programmierung"]],["sichtbarkeit","\xDCbersicht","Ein Bild \xFCber alle Quellen.","Eigene Angriffsfl\xE4che, Lieferanten und Mitarbeiter-Risiko in einer Ansicht, nach Dringlichkeit geordnet.",["Alle Befunde in einer Liste","Ordnung nach Schwere und Bereich","Filter je Team und Zust\xE4ndigkeit"]],["erledigung","Erledigung","Vom Alarm zum Abschluss.","Regeln legen fest, was mit einem Befund geschieht: wer ihn erh\xE4lt, bis wann, und wann er als erledigt gilt.",["Regeln nach Schwere und Bereich","Automatische Nachpr\xFCfung nach der Behebung","Abschluss mit Beleg"]]],feats:[["layers","Kein Kopieren","Befunde landen dort, wo Ihr Team ohnehin arbeitet."],["check","Regeln statt Zuruf","Einmal festlegen, wer was bis wann erh\xE4lt."],["clock","Nachpr\xFCfung inklusive","Nach der Behebung pr\xFCft Nox selbst, ob der Befund verschwunden ist."]],steps:["Werkzeuge verbinden.","Regeln f\xFCr Zuweisung und Fristen festlegen.","Erledigung wird automatisch nachgepr\xFCft."],faq:[["Welche Werkzeuge werden unterst\xFCtzt?","Geplant sind g\xE4ngige Ticket-Systeme, Chat-Werkzeuge und SIEM-L\xF6sungen sowie eine offene API f\xFCr alles andere."],["Brauche ich daf\xFCr Entwickler?","Nein. Regeln werden in der Oberfl\xE4che zusammengestellt."]]}],ui=[{id:"finanz",name:"Finanzdienstleister",short:"Wie Nox Banken, Treuh\xE4nder und Versicherer beim Lieferanten-Risiko unterst\xFCtzt.",photo:"towers",h1:"Mandantendaten",h1s:"verdienen eine Aussenpr\xFCfung.",desc:"Banken, Treuh\xE4nder, Verm\xF6gensverwalter und Versicherer arbeiten mit besonders sch\xFCtzenswerten Daten und unter Aufsicht. Nox zeigt, wie die eigene Infrastruktur und die der Dienstleister von aussen wirken.",card:"Kundenportal, Mail-Server, Fernzugang: Ein Treuhandb\xFCro sieht auf einen Blick, welche Systeme von aussen erreichbar sind und wo die Note leidet.",pains:[["mail","Gef\xE4lschte Absender","Ohne durchgesetztes DMARC lassen sich E-Mails im Namen des Hauses versenden."],["lock","Fernzug\xE4nge","VPN- und Remote-Dienste sind beliebte Einstiegspunkte, wenn sie nicht aktuell sind."],["users","Ausgelagerte Dienste","Lohnbuchhaltung, Cloud-Ablage, IT-Betreuung: Das Risiko endet nicht an der eigenen T\xFCr."]],helps:["Note und Teilnoten f\xFCr die eigene Domain","Lieferanten-\xDCbersicht f\xFCr ausgelagerte Dienste, passend zu DORA","Bericht als Nachweis gegen\xFCber Mandanten und Pr\xFCfern"],rel:["vendor","trust","surface"]},{id:"technologie",name:"Technologie",short:"Wie Software-Firmen, Agenturen und IT-Dienstleister sicher wachsen.",photo:"devs",h1:"Zeigen Sie Kunden,",h1s:"wie es um Ihre Sicherheit steht.",desc:"Software-Anbieter und IT-Dienstleister werden st\xE4ndig nach ihrer Sicherheit gefragt. Nox liefert die neutrale Aussenansicht und ein Trust Center, das Frageb\xF6gen verk\xFCrzt.",card:"Ein Software-Anbieter beantwortet Kundenfrageb\xF6gen aus seinem Trust Center und sieht zugleich, welche KI-Dienste das eigene Team nutzt.",pains:[["report","Fragebogen-Flut","Jeder neue Kunde schickt einen anderen Fragebogen."],["users","Schatten-KI","Entwickler nutzen KI-Assistenten, bevor es eine Regel daf\xFCr gibt."],["globe","Viele Umgebungen","Test-, Demo- und Kundensysteme wachsen schneller als das Inventar."]],helps:["Trust Center mit Nachweisen und Note","\xDCbersicht der genutzten KI-Dienste samt Richtlinie","Laufende \xDCberwachung aller \xF6ffentlichen Systeme"],rel:["trust","people","surface"]},{id:"gesundheit",name:"Gesundheitswesen",short:"Lieferanten-Risiko im Griff behalten und die eigene Sicherheit verbessern.",photo:"hospital",h1:"Patientendaten sch\xFCtzen,",h1s:"auch bei den Dienstleistern.",desc:"Praxen, Spit\xE4ler und Labore sind auf viele Software- und Ger\xE4tehersteller angewiesen. Nox zeigt, wie diese von aussen dastehen, und \xFCberwacht die eigenen Portale.",card:"Eine Praxisgruppe pr\xFCft ihre Software-Anbieter vor Vertragsschluss und entdeckt ein Terminportal, das noch mit veralteter Verschl\xFCsselung l\xE4uft.",pains:[["vendor","Viele Hersteller","Praxis-Software, Labor-Schnittstellen, Ger\xE4te mit Fernwartung."],["lock","Besonders sch\xFCtzenswerte Daten","Gesundheitsdaten verlangen ein h\xF6heres Schutzniveau."],["clock","Wenig IT-Personal","Sicherheit l\xE4uft oft nebenher."]],helps:["Bewertung der Anbieter vor Vertragsschluss","\xDCberwachung von Termin- und Patientenportalen","Bericht f\xFCr Tr\xE4gerschaft und Aufsicht"],rel:["vendor","surface","flow"]},{id:"bildung",name:"Bildung",short:"Sicherheitsteams an Hochschulen laufend \xDCberblick geben.",photo:"campus",h1:"Offene Netze,",h1s:"klare \xDCbersicht.",desc:"Hochschulen und Schulen betreiben viele \xF6ffentlich erreichbare Systeme, oft dezentral. Nox baut das Inventar auf und zeigt, wo Institute nachziehen m\xFCssen.",card:"Eine Hochschule findet Dutzende Instituts-Websites auf vergessenen Servern und gibt jedem Institut eine eigene Note.",pains:[["surface","Dezentrale IT","Jedes Institut betreibt eigene Server und Websites."],["users","Wechselnde Nutzer","Studierende und G\xE4ste kommen und gehen."],["search","Forschungsdaten","Offenheit ist gewollt, Datenabfluss nicht."]],helps:["Inventar aller \xF6ffentlich erreichbaren Systeme","Noten je Institut oder Abteilung","KI-Richtlinie f\xFCr Lehre und Verwaltung"],rel:["surface","people","flow"]},{id:"industrie",name:"Industrie & Maschinenbau",short:"Produktion, Fernwartung und lange Lieferketten im Blick.",photo:"cnc",h1:"Wenn die Produktion",h1s:"am Netz h\xE4ngt.",desc:"Fernwartung, Kundenportale und Zulieferer vergr\xF6ssern die Angriffsfl\xE4che von Industriebetrieben. Nox macht sie sichtbar.",card:"Ein Maschinenbauer findet einen vergessenen Fernwartungszugang, bevor es jemand anderes tut, und sieht, welche Zulieferer nachziehen m\xFCssen.",pains:[["surface","Fernwartung","Zug\xE4nge f\xFCr Service-Partner bleiben oft bestehen, lange nachdem das Projekt beendet ist."],["layers","Gewachsene Systeme","Alte Portale und Testumgebungen laufen weiter und werden nicht mehr gepflegt."],["vendor","Lieferkette","Ein Vorfall beim Zulieferer kann die eigene Produktion stoppen."]],helps:["Inventar aller von aussen erreichbaren Systeme","\xDCberwachung mit Meldung bei neuen Hosts","Zulieferer nach Bedeutung und Note sortiert, passend zu NIS2 und TISAX"],rel:["surface","vendor","flow"]},{id:"handel",name:"Handel & Logistik",short:"Shops, Schnittstellen und Zahlungsanbieter absichern.",photo:"port",h1:"Shop, Lager, Schnittstellen:",h1s:"alles h\xE4ngt zusammen.",desc:"Online-Shops und Logistiker sind auf Schnittstellen angewiesen. Nox pr\xFCft, was davon \xF6ffentlich erreichbar ist und wie gut es gesch\xFCtzt ist.",card:"Ein H\xE4ndler entdeckt die alte Shop-Version, die noch unter einer Subdomain l\xE4uft, und sieht, wie sein Zahlungsanbieter abschneidet.",pains:[["surface","Alte Shop-Versionen","Nach einem Relaunch bleibt die Vorg\xE4ngerversion oft erreichbar."],["lock","Schnittstellen","APIs f\xFCr Lager und Versand sind schnell eingerichtet und selten \xFCberpr\xFCft."],["vendor","Zahlungs- und Versandpartner","Die Sicherheit der Partner ist Teil des eigenen Risikos."]],helps:["Erkennung vergessener Shops und Subdomains","Markenschutz gegen nachgeahmte Shop-Domains","Bewertung der wichtigsten Partner"],rel:["surface","vendor","trust"]}],tr=[["iso-27001","ISO 27001","ISO/IEC 27001","Die internationale Norm f\xFCr Informationssicherheits-Managementsysteme. Sie verlangt unter anderem, Risiken bei Lieferanten zu steuern und technische Schwachstellen zu behandeln.",["Fragebogen-Vorlage nach den Themen der Norm","Befunde den passenden Massnahmen zugeordnet","Nachweise im Trust Center bereitstellen"]],["nist-csf","NIST CSF","NIST Cybersecurity Framework","Das Rahmenwerk der US-Beh\xF6rde NIST ordnet Sicherheitsarbeit in die Funktionen Steuern, Identifizieren, Sch\xFCtzen, Erkennen, Reagieren und Wiederherstellen.",["Inventar als Grundlage f\xFCr \xABIdentifizieren\xBB","Laufende \xDCberwachung f\xFCr \xABErkennen\xBB","Berichte entlang der Funktionen"]],["bsi-grundschutz","BSI IT-Grundschutz","IT-Grundschutz des BSI","Die Methodik des deutschen Bundesamts f\xFCr Sicherheit in der Informationstechnik beschreibt Bausteine und Anforderungen f\xFCr ein angemessenes Sicherheitsniveau.",["Aussenansicht als Erg\xE4nzung zur Selbsteinsch\xE4tzung","Befunde den Bausteinen zugeordnet","Verlauf als Beleg f\xFCr Verbesserungen"]],["revdsg","revDSG","Revidiertes Schweizer Datenschutzgesetz","Das revidierte Datenschutzgesetz der Schweiz ist seit dem 1. September 2023 in Kraft. Es verlangt angemessene technische und organisatorische Massnahmen, auch bei Auftragsbearbeitern.",["Dokumentierter Stand der \xF6ffentlich sichtbaren Sicherheit","Bewertung von Auftragsbearbeitern","\xD6ffentliche Unterauftragnehmer-Liste"]],["dsgvo","DSGVO","Datenschutz-Grundverordnung der EU","Die DSGVO gilt seit dem 25. Mai 2018. Sie verlangt geeignete technische und organisatorische Massnahmen und eine sorgf\xE4ltige Auswahl von Auftragsverarbeitern.",["Aussenansicht als Teil der Sorgfaltspr\xFCfung","Fragebogen f\xFCr Auftragsverarbeiter","Nachweise gezielt freigeben"]],["nis2","NIS2","NIS-2-Richtlinie der EU","Die EU-Richtlinie verlangt von betroffenen Unternehmen ein Risikomanagement, das ausdr\xFCcklich die Lieferkette umfasst. Wer in die EU liefert, wird danach gefragt.",["Eigene Note als Antwort auf Kundenanfragen","Lieferanten-Portfolio mit Einstufung","Laufende \xDCberwachung statt j\xE4hrlicher Stichprobe"]],["dora","DORA","Digital Operational Resilience Act","Die EU-Verordnung \xFCber die digitale operationale Resilienz im Finanzsektor gilt seit dem 17. Januar 2025. Ein Schwerpunkt ist das Risiko durch IKT-Drittdienstleister.",["Register der IKT-Dienstleister mit Einstufung","Laufende \xDCberwachung kritischer Anbieter","Berichte f\xFCr Gesch\xE4ftsleitung und Aufsicht"]],["tisax","TISAX","TISAX in der Automobilindustrie","TISAX ist das Pr\xFCf- und Austauschverfahren f\xFCr Informationssicherheit in der Automobilindustrie, getragen von der ENX Association.",["Aussenansicht zur Vorbereitung auf die Pr\xFCfung","Zulieferer nach Bedeutung bewerten","Nachweise f\xFCr Kunden bereitstellen"]],["nox-fragebogen","Nox-Fragebogen","Ein Fragebogen f\xFCr mehrere Rahmenwerke","Ein Fragebogen, dessen Antworten sich mehreren Rahmenwerken zuordnen lassen. Lieferanten antworten einmal statt f\xFCnfmal.",["Zuordnung zu ISO 27001, NIS2, DORA und revDSG","Antworten werden mit der Aussenansicht abgeglichen","Kostenlose Vorlage zum Start"]]],Pi=[["ki-richtlinie","KI-Richtlinien-Generator","Eine KI-Richtlinie f\xFCr Ihr Unternehmen, in f\xFCnf Minuten.","Beantworten Sie ein paar Fragen zu Branche und Gr\xF6sse. Sie erhalten eine Richtlinie in klarer Sprache, die Sie anpassen k\xF6nnen.","policy","Richtlinie erstellen",["Erlaubte und nicht erlaubte Nutzung","Umgang mit Kunden- und Personendaten","Vorlage als Word-Dokument"],"flag"],["check","Schnell-Check","Ihr Sicherheitsbericht mit Note A bis F, als PDF per E-Mail.","Domain eingeben, Pr\xFCfung live verfolgen, Bericht per E-Mail erhalten. Im PDF stehen die Note von A bis F, sechs Teilnoten und zu jedem Befund die passende Massnahme.","domain","Domain pr\xFCfen",["Note von A bis F mit Punktzahl","Sechs Teilnoten, von Website bis Software","Jeder Befund mit Massnahme, als PDF"],"rating"],["webscan","Website-Scanner","Eine Website auf offen liegende Risiken pr\xFCfen.","Der Scanner pr\xFCft, was jeder Besucher sehen kann: Verschl\xFCsselung, Sicherheits-Header und erkannte Software.","domain","Website pr\xFCfen",["Sicherheits-Header und Verschl\xFCsselung","Erkannte Software mit bekannten Schwachstellen","Ergebnis mit Erkl\xE4rung"],"search"],["darkweb-scan","Dark-Web-Scan","Pr\xFCfen, ob Zugangsdaten Ihrer Domain in Datenlecks auftauchen.","Geben Sie Ihre gesch\xE4ftliche E-Mail-Adresse an. Sie erfahren, in wie vielen bekannten Datenlecks Konten Ihrer Domain vorkommen.","email","Scan starten",["Anzahl betroffener Konten","Quelle und Zeitraum des Lecks","Keine Passw\xF6rter im Klartext"],"eye"],["flaechen-scan","Angriffsfl\xE4chen-Scan","Sehen, was Angreifer \xFCber Ihre Domain finden.","Der Scan tr\xE4gt zusammen, welche Hosts und Dienste zu Ihrer Domain geh\xF6ren und von aussen erreichbar sind.","domain","Scan starten",["Subdomains und Hosts","Von aussen erreichbare Dienste","Abgelaufene und schwache Zertifikate"],"surface"],["mail-check","E-Mail-Schutz-Check","SPF, DKIM und DMARC Ihrer Domain pr\xFCfen.","Der Bericht zeigt, ob sich E-Mails im Namen Ihrer Domain f\xE4lschen lassen und was zu \xE4ndern ist. Er kommt als PDF per E-Mail und deckt auch Website, Verschl\xFCsselung und DNS ab.","domain","Domain pr\xFCfen",["SPF- und DKIM-Eintr\xE4ge","DMARC-Richtlinie und ihre Wirkung","Massnahme zu jedem offenen Punkt"],"mail"],["pqc-check","Post-Quanten-Check","Pr\xFCfen, ob eine Domain f\xFCr Post-Quanten-Verschl\xFCsselung bereit ist.","Der Check zeigt, ob Ihr Server bereits Schl\xFCsselaustausch-Verfahren anbietet, die auch Quantencomputern standhalten sollen.","domain","Domain pr\xFCfen",["Unterst\xFCtzte Schl\xFCsselaustausch-Verfahren","Einordnung des Zertifikats","Empfehlung f\xFCr die Umstellung"],"lock"],["sicherheitsberichte","Sicherheitsberichte","Aussenansichten bekannter Anbieter nachschlagen.","Suchen Sie nach einem Anbieter und sehen Sie dessen \xF6ffentliche Aussenansicht, bevor Sie einen Vertrag unterschreiben.","search","Anbieter suchen",["Note und Teilnoten","Wichtigste Befunde","Vergleich mit der Branche"],"report"],["vorlagen","Vorlagen","Kostenlose Vorlagen f\xFCr Risiko- und Compliance-Arbeit.","","templates","",[],"book"]],Ad=[["ressourcen","E-Books, Berichte & mehr","Leitf\xE4den und Vorlagen zu Cybersicherheit und Lieferanten-Risiko.","library"],["blog","Blog","Aktuelle Themen der Cybersicherheit, verst\xE4ndlich erkl\xE4rt.","desk"],["labs","Labs","Auswertungen und Sicherheitsforschung von Nox.","servers"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","binders"],["events","Events","Webinare und Veranstaltungen.","stage"]],Xa=[["partner","Partner","Reichweite ausbauen, mit Nox im Angebot."],["ueber-uns","\xDCber uns","Wof\xFCr Nox steht und wer dahintersteht."],["karriere","Karriere","Offene Stellen und Bewerbung."],["kontakt","Kontakt","Fragen, Hinweise, Einw\xE4nde."],["support","Support","Hilfe zur Plattform."],["sicherheit","Sicherheit","Wie wir pr\xFCfen und was wir nie tun."],["presse","Presse","Kurzprofil und Pressekontakt."]],qa=[["plattform","Plattform-\xDCbersicht"],["berichte","Berichte"],["services","Services"],["integrationen","Integrationen"],["release-notes","Release Notes"],["ratings","Sicherheits-Ratings"],["touren","Touren"]],Yg=[["Angriffsfl\xE4che","Alle Systeme und Dienste einer Organisation, die von aussen erreichbar sind und damit angegriffen werden k\xF6nnen."],["CVE","\xD6ffentliches Verzeichnis bekannter Schwachstellen. Jede Schwachstelle erh\xE4lt eine eindeutige Kennung."],["CVSS","Bewertungssystem, das die Schwere einer Schwachstelle auf einer Skala von 0 bis 10 angibt."],["DMARC","Regelwerk, mit dem eine Domain festlegt, was mit E-Mails geschieht, die SPF und DKIM nicht bestehen."],["DNSSEC","Erweiterung des DNS, die Antworten signiert und so vor gef\xE4lschten Eintr\xE4gen sch\xFCtzt."],["HSTS","Anweisung an den Browser, eine Website nur noch verschl\xFCsselt aufzurufen."],["Lieferanten-Risiko","Das Risiko, das einer Organisation durch die Sicherheit ihrer Dienstleister und Zulieferer entsteht."],["Post-Quanten-Kryptografie","Verschl\xFCsselungsverfahren, die auch Angriffen mit Quantencomputern standhalten sollen."],["Schatten-IT","Systeme, die ohne Wissen der IT-Verantwortlichen betrieben werden."],["Schatten-KI","KI-Dienste, die Mitarbeitende ohne Freigabe f\xFCr die Arbeit nutzen."],["security.txt","Datei auf einer Website, die angibt, wohin Sicherheitsmeldungen geschickt werden sollen."],["SPF und DKIM","Zwei Verfahren, mit denen sich pr\xFCfen l\xE4sst, ob eine E-Mail wirklich von der angegebenen Domain stammt."],["TLS","Protokoll, das Verbindungen im Internet verschl\xFCsselt. \xC4ltere Versionen gelten als unsicher."],["Trust Center","\xD6ffentliche Seite, auf der ein Unternehmen seine Sicherheitsmassnahmen und Nachweise zeigt."]]});var Ye,Nr,Un,kr,Fc,nr,Jg,IM,Qg,e0,t0=ve(()=>{Ye=n=>`<path d="${n}"/>`,Nr=n=>`<path class="f" d="${n}"/>`,Un=(n,e,t)=>`<circle cx="${n}" cy="${e}" r="${t}"/>`,kr=(n,e,t=1.5)=>`<circle class="f" cx="${n}" cy="${e}" r="${t}"/>`,Fc=(n,e,t)=>Nr(`M${n} ${e}h${t}v${t}h${-t}z`),nr=n=>+n.toFixed(2),Jg=(n,e,t,i,r=.34,s=0)=>Ye(Array.from({length:i},(a,o)=>{let c=s+(o+r/2)/i*2*Math.PI,l=s+(o+1-r/2)/i*2*Math.PI;return`M${nr(n+t*Math.cos(c))} ${nr(e+t*Math.sin(c))}A${t} ${t} 0 0 1 ${nr(n+t*Math.cos(l))} ${nr(e+t*Math.sin(l))}`}).join("")),IM=(n,e,t,i,r,s=0)=>Ye(Array.from({length:r},(a,o)=>{let c=s+o/r*2*Math.PI,l=Math.cos(c),h=Math.sin(c);return`M${nr(n+t*l)} ${nr(e+t*h)}L${nr(n+i*l)} ${nr(e+i*h)}`}).join("")),Qg={rating:Ye("M4 20v-4M8 20v-7M12 20v-10M16 20v-13M20 20V4M2.5 21.5h19"),surface:Ye("M3.5 8V3.5H8M16 3.5h4.5V8M20.5 16v4.5H16M8 20.5H3.5V16")+Un(12,12,3.6)+kr(12,12,1.2),vendor:Ye("M12 7.4v4.4M12 11.8l-5 4.6M12 11.8l5 4.6")+Fc(9.8,3,4.4)+Un(5.6,18,2.3)+Un(18.4,18,2.3),monitor:Un(12,12,8.6)+Jg(12,12,4.8,4,.36,Math.PI/4)+Ye("M12 12l6.1-6.1")+kr(12,12,1.5),report:Ye("M5 3.5h10l4 4V20.5H5z")+Ye("M8.5 11.5h7M8.5 14.5h7M8.5 17.5h4")+Nr("M15 3.5l4 4h-4z"),shield:Ye("M3.5 3.5h17v17h-17z")+Ye("M12 6.8l5.2 5.2-5.2 5.2L6.8 12z")+kr(12,12,1.3),lock:Ye("M3.5 3.5h17v17h-17z")+Ye("M3.5 3.5l5.5 5.5M20.5 3.5L15 9M20.5 20.5L15 15M3.5 20.5L9 15")+Fc(9,9,6),check:Un(12,12,8.6)+Ye("M7.8 12.3l2.9 2.9 5.6-6.2"),bell:Ye("M12 3.8l8.8 16H3.2z")+Ye("M12 9.8v4.6")+kr(12,17,.9),search:Un(12,12,5.6)+Ye("M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5"),layers:Nr("M12 3.6l8 4-8 4-8-4z")+Ye("M4 12l8 4 8-4M4 16.4l8 4 8-4"),mail:Ye("M3.5 5.5h17v13h-17z")+Ye("M3.5 5.5l8.5 7 8.5-7"),flag:Ye("M3.5 3.5h17v17h-17z")+Nr("M3.5 20.5v-17l17 17z"),users:Un(9,12,5.6)+Un(15,12,5.6)+kr(12,12,1.2),clock:Un(12,12,8.6)+Ye("M12 7V12h4")+Ye("M12 1.6v1.6M12 20.8v1.6M1.6 12h1.6M20.8 12h1.6"),globe:Un(12,12,8.6)+'<ellipse cx="12" cy="12" rx="3.7" ry="8.6"/>'+Ye("M3.4 12h17.2M5 7.6h14M5 16.4h14"),bank:Ye("M3.5 8.5L12 3.5l8.5 5z")+Ye("M6.5 11.5v6M10.2 11.5v6M13.8 11.5v6M17.5 11.5v6M3.5 20.5h17"),code:Ye("M5 5.5l6.5 6.5L5 18.5")+Nr("M12.5 5.5L19 12l-6.5 6.5z"),health:Jg(12,12,8.6,4,.22,Math.PI/4)+Ye("M12 7.6v8.8M7.6 12h8.8"),cap:Un(12,12,8.6)+Ye("M12 6.4l5.2 9H6.8z"),factory:Ye("M12 3.2l7.6 4.4v8.8L12 20.8l-7.6-4.4V7.6z")+Un(12,12,3)+Ye("M12 3.2V9M4.4 16.4l5-2.9M19.6 16.4l-5-2.9"),box:Ye("M3.5 3.5h17v17h-17z")+Ye("M8 8h8v8H8z")+Ye("M3.5 3.5L8 8M20.5 3.5L16 8M20.5 20.5L16 16M3.5 20.5L8 16"),book:Ye("M3.5 4.5h17v15h-17z")+Ye("M12 4.5v15M6.5 9h2.8M6.5 12h2.8")+Nr("M14.6 8.2h3.2v6.6h-3.2z"),news:Nr("M3.5 4.2h9v3.2h-9z")+Ye("M15.5 5.8h5M3.5 11h17M3.5 15h17M3.5 19h10"),flask:IM(12,12,4.6,9.4,8)+Ye("M9.8 9.8h4.4v4.4H9.8z"),abc:Ye("M7.5 3.5h-4v17h4M16.5 3.5h4v17h-4")+Fc(9.4,9.4,5.2),cal:[5,12,19].map(n=>[5,12,19].map(e=>e===12&&n===12?Fc(9.4,9.4,5.2):kr(e,n,1.15)).join("")).join(""),eye:kr(12,12,1.7)+Ye("M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4")},e0=(n,e="ic")=>`<svg class="${e} gl" viewBox="0 0 24 24" aria-hidden="true">${Qg[n]||Qg.check}</svg>`});function n0(){let n="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",e=`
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
}`,t=".capture > .btn--p, .phero .acts > .btn--p:first-of-type, .hero .acts > .btn--p:first-of-type, .sc-foot > .btn--p, [data-metal]",i=matchMedia("(prefers-reduced-motion: reduce)"),r,s={},a,o=!1;try{if(a=document.createElement("canvas"),r=a.getContext("webgl",{premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"}),r){let v=(k,L)=>{let z=r.createShader(k);if(r.shaderSource(z,L),r.compileShader(z),!r.getShaderParameter(z,r.COMPILE_STATUS))throw new Error(r.getShaderInfoLog(z));return z},_=r.createProgram();r.attachShader(_,v(r.VERTEX_SHADER,n)),r.attachShader(_,v(r.FRAGMENT_SHADER,e)),r.linkProgram(_),r.useProgram(_),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW);let R=r.getAttribLocation(_,"p");r.enableVertexAttribArray(R),r.vertexAttribPointer(R,2,r.FLOAT,!1,0,0);for(let k of["uRes","uT","uM","uHot","uSeed","uSpeed","uLight","uIri","uOff"])s[k]=r.getUniformLocation(_,k);o=!0,a.addEventListener("webglcontextlost",k=>{k.preventDefault(),o=!1,h.forEach(L=>L.btn.classList.add("mb--static"))})}}catch{o=!1}function c(v){return v.hasAttribute("data-metal")||!v.parentElement.classList.contains("capture")||v.closest("#cta, .cta-band, .sc-unlock")?!0:[...(v.closest("[data-page]")||v.closest("main, body")).querySelectorAll(".capture")].find(k=>!k.closest("#cta, .cta-band, .sc-unlock"))===v.parentElement}function l(v){for(let _=v.parentElement;_;_=_.parentElement){let R=getComputedStyle(_).backgroundColor.match(/[\d.]+/g);if(R&&(R[3]===void 0||+R[3]>.5))return(.2126*R[0]+.7152*R[1]+.0722*R[2])/255<.45?"light":"dark"}return"dark"}let h=new Set,u=new Set,d=new IntersectionObserver(v=>{for(let _ of v){let R=_.target._mb;R&&(_.isIntersecting?u.add(R):u.delete(R))}E()},{rootMargin:"60px"});function f(v){if(v._mb||v._mbSkip)return;if(l(v)==="light"||getComputedStyle(v).backgroundColor.match(/\d+/g).slice(0,3).reduce((I,F)=>+I+ +F,0)>300){v._mbSkip=!0;return}v.classList.add("mb","mb--dark");let _=document.createElement("span");for(_.className="mb__label";v.firstChild;)_.appendChild(v.firstChild);let R=(I,F)=>{let G=document.createElement(I);return G.className=F,G.setAttribute("aria-hidden","true"),G},k=R("canvas","mb__rim");v.append(R("span","mb__halo"),k,R("span","mb__inner"),_);let L={btn:v,cv:k,ctx:k.getContext("2d"),seed:Math.random()*40,ph:Math.random()*60,rate:.9+Math.random()*.25,mx:-1e4,my:-1e4,hot:0,target:0};v._mb=L,h.add(L),o||v.classList.add("mb--static");let z=I=>{let F=v.getBoundingClientRect();L.mx=I.clientX-F.left,L.my=I.clientY-F.top,L.target=1,v.style.setProperty("--mb-lx",((L.mx-F.width/2)*.45).toFixed(1)+"px"),v.style.setProperty("--mb-ly",((L.my-F.height/2)*.45).toFixed(1)+"px"),E()};v.addEventListener("pointermove",z),v.addEventListener("pointerenter",z),v.addEventListener("pointerleave",()=>{L.target=0,v.style.removeProperty("--mb-lx"),v.style.removeProperty("--mb-ly"),E()}),v.addEventListener("focus",()=>{let I=v.getBoundingClientRect();L.mx=I.width*.3,L.my=0,L.target=.7,E()}),v.addEventListener("blur",()=>{L.target=0,E()}),d.observe(v)}function g(v,_){let R=Math.min(devicePixelRatio||1,2),k=v.btn.getBoundingClientRect(),L=Math.max(1,Math.round(k.width*R)),z=Math.max(1,Math.round(k.height*R));if(!k.width)return;(v.cv.width!==L||v.cv.height!==z)&&(v.cv.width=L,v.cv.height=z),(a.width<L||a.height<z)&&(a.width=Math.max(a.width,L),a.height=Math.max(a.height,z));let I=a.height;r.viewport(0,I-z,L,z),r.uniform2f(s.uOff,0,I-z),r.uniform2f(s.uRes,L,z),r.uniform1f(s.uT,_),r.uniform2f(s.uM,v.mx*R,z-v.my*R),r.uniform1f(s.uHot,v.hot),r.uniform1f(s.uSeed,v.seed),r.uniform1f(s.uSpeed,1),r.uniform1f(s.uLight,0),r.uniform1f(s.uIri,1),r.drawArrays(r.TRIANGLES,0,3),v.ctx.clearRect(0,0,L,z),v.ctx.drawImage(a,0,0,L,z,0,0,L,z)}let x=1.7,m=1.6,p=60,w=0,y=0,b=0;function M(v){if(w=0,document.hidden||!o){b=0;return}let _=!i.matches;if(_&&y&&v-y<1e3/p-2){w=requestAnimationFrame(M);return}let R=b?Math.min((v-b)/1e3,.1):0;b=v,y=v;let k=!1;for(let L of u){if(!L.btn.isConnected){u.delete(L),h.delete(L),d.unobserve(L.btn);continue}L.hot+=(L.target-L.hot)*Math.min(1,R*9||.14),Math.abs(L.target-L.hot)>.01&&(k=!0),_&&(L.ph+=R*L.rate*(x+m*L.hot)),g(L,_?L.ph:L.seed)}_&&u.size||k?w=requestAnimationFrame(M):b=0}function E(){o&&!w&&(w=requestAnimationFrame(M))}document.addEventListener("visibilitychange",E),i.addEventListener?.("change",E),addEventListener("resize",E);let C=()=>{for(let v of h)v.btn.isConnected||(h.delete(v),u.delete(v),d.unobserve(v.btn));document.querySelectorAll(t).forEach(v=>{c(v)&&f(v)}),E()},T=0;new MutationObserver(()=>{T||(T=requestAnimationFrame(()=>{T=0,C()}))}).observe(document.body,{childList:!0,subtree:!0}),C()}var i0=ve(()=>{});function l0(n){try{if(!DM.has(location.hostname)||kM())return;let e=String(n||location.pathname+location.hash||"/").slice(0,200);if(e===s0)return;s0=e;let t=a0&&document.referrer||"";a0=!1;let i=JSON.stringify({path:e,ref:t,c:LM()}),r=new Blob([i],{type:"text/plain;charset=UTF-8"});if(navigator.sendBeacon&&navigator.sendBeacon(r0,r))return;fetch(r0,{method:"POST",body:i,keepalive:!0,mode:"cors",credentials:"omit",headers:{"Content-Type":"text/plain;charset=UTF-8"}}).catch(()=>{})}catch{}}var r0,DM,s0,a0,o0,LM,kM,c0=ve(()=>{r0="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-track",DM=new Set(["noxsecure.com","www.noxsecure.com"]),s0="",a0=!0,o0={"Europe/Zurich":"CH","Europe/Berlin":"DE","Europe/Busingen":"DE","Europe/Vienna":"AT","Europe/Vaduz":"LI","Europe/Paris":"FR","Europe/Rome":"IT","Europe/London":"GB","Europe/Amsterdam":"NL","Europe/Brussels":"BE","Europe/Luxembourg":"LU","Europe/Madrid":"ES","Europe/Lisbon":"PT","Europe/Warsaw":"PL","Europe/Prague":"CZ","Europe/Stockholm":"SE","Europe/Oslo":"NO","Europe/Copenhagen":"DK","Europe/Helsinki":"FI","Europe/Dublin":"IE","America/New_York":"US","America/Chicago":"US","America/Denver":"US","America/Los_Angeles":"US","America/Toronto":"CA","Asia/Tokyo":"JP","Asia/Singapore":"SG","Australia/Sydney":"AU"},LM=()=>{try{let n=Intl.DateTimeFormat().resolvedOptions().timeZone;if(o0[n])return o0[n];let e=(navigator.language||"").match(/-([A-Z]{2})$/i);return e?e[1].toUpperCase():""}catch{return""}},kM=()=>{try{let n=navigator;return n.doNotTrack==="1"||window.doNotTrack==="1"||n.msDoNotTrack==="1"||n.globalPrivacyControl===!0}catch{return!0}}});function Cd(n){let{phero:e,sec:t,shead:i,photo:r,ar:s}=n,a=Jn.map((c,l)=>`<a class="cr-row reveal" style="--d:${l*.05}s" href="#karriere/${c.slug}" data-area="${c.area}">
      <span class="cr-row-t"><b>${c.title}</b><small>${c.sub}</small></span>
      <span class="cr-row-c">${c.area}</span>
      <span class="cr-row-c">Remote \xB7 DACH</span>
      <span class="cr-row-c">Projektbasiert</span>
      <span class="cr-row-go" aria-hidden="true">${s}</span></a>`).join(""),o=`<div class="cr-tabs" role="toolbar" aria-label="Nach Bereich filtern">${["Alle",...BM].map((c,l)=>`<button type="button" class="cr-tab${l?"":" on"}" data-cr-filter="${l?c:""}" aria-pressed="${!l}">${c}<span>${l?Jn.filter(h=>h.area===c).length:Jn.length}</span></button>`).join("")}</div>`;return e({crumb:[["ueber-uns","Unternehmen"],"Karriere"],eyebrow:"Karriere",kicker:`${Jn.filter(c=>c.slug!=="initiativ").length} offene Stellen`,h1:"Mitbauen,",h1s:"von Anfang an.",desc:"Nox ist ein Projekt im Aufbau, noch ohne eingetragene Firma. Wer fr\xFCh mitbauen will, findet hier die offenen Rollen und bewirbt sich direkt.",acts:[],form:`<div class="acts"><button type="button" class="btn btn--p" data-cr-jump="cr-open">Offene Stellen ${s}</button><a class="btn btn--g" href="#karriere/initiativ">Initiativ bewerben</a></div>`,pic:r("desk","Arbeitsplatz mit Laptop")})+t(`<div id="cr-open" class="cr-head reveal"><div><div class="eyebrow">Offene Stellen</div><h2 class="h-m">Wo Sie gebraucht werden</h2></div>${o}</div>
      <div class="cr-table" role="list"><div class="cr-row cr-row--h" aria-hidden="true"><span>Stelle</span><span>Bereich</span><span>Ort</span><span>Umfang</span><span></span></div>${a}</div>
      <p class="cr-empty" hidden>In diesem Bereich ist gerade nichts offen.</p>`,"sec")+t(i("Das bieten wir","Ehrlich gesagt","Nox kann heute keine Anstellung mit Lohn bieten. Die Konditionen jeder Zusammenarbeit besprechen wir offen im ersten Gespr\xE4ch.")+`<div class="cr-offer reveal">${f0.map(([c,l],h)=>`<div><span>0${h+1}</span><h3>${c}</h3><p>${l}</p></div>`).join("")}</div>`,"sec rule")+t(i("Ablauf","So l\xE4uft eine Bewerbung")+`<ol class="cr-steps reveal">${[["Bewerben","Formular ausf\xFCllen, Lebenslauf oder Arbeitsproben anh\xE4ngen. F\xFCnf Minuten gen\xFCgen."],["Gespr\xE4ch","Passt es, melden wir uns pers\xF6nlich und vereinbaren ein kurzes Gespr\xE4ch."],["Erste Aufgabe","Wenn es passt, beginnt es mit einer klar umrissenen Aufgabe."]].map(([c,l])=>`<li><b>${c}</b><p>${l}</p></li>`).join("")}</ol>`,"sec rule")}function p0(n,e){let{phero:t,sec:i,esc:r,ar:s}=e,a=UM[n];if(!a)return Cd(e);let o=Jn.filter(l=>l.slug!==a.slug),c=[["Bereich",a.area],["Ort","Remote, DACH-Raum"],["Umfang","Projektbasiert"],["Start","Nach Absprache"],["Konditionen","Im Gespr\xE4ch"]];return t({crumb:[["ueber-uns","Unternehmen"],["karriere","Karriere"],a.title],eyebrow:a.area,kicker:a.sub,h1:a.title,desc:a.short,acts:[],form:`${OM(zM)}<div class="acts"><button type="button" class="btn btn--p" data-cr-jump="cr-apply">Jetzt bewerben ${s}</button><a class="btn btn--g" href="#karriere">Alle Stellen</a></div>`})+i(`<div class="cr-job">
      <div class="cr-body">
        <section class="reveal"><h2>Ihre Aufgaben</h2>${h0(a.tasks)}</section>
        <section class="reveal"><h2>Was Sie mitbringen</h2>${h0(a.profile)}</section>
        <section class="reveal"><h2>Das bieten wir</h2><dl class="cr-dl">${f0.map(([l,h])=>`<div><dt>${l}</dt><dd>${h}</dd></div>`).join("")}</dl></section>
      </div>
      <aside class="cr-side"><div class="cr-card"><div class="eyebrow">Auf einen Blick</div><dl>${c.map(([l,h])=>`<div><dt>${l}</dt><dd>${h}</dd></div>`).join("")}</dl>
        <button type="button" class="btn btn--p" data-cr-jump="cr-apply">Jetzt bewerben</button><p>Jede Bewerbung wird pers\xF6nlich gelesen.</p></div></aside>
    </div>`,"sec cr-jobsec")+i(`<div id="cr-apply" class="cr-apply">
      <div class="cr-apply-t reveal"><div class="eyebrow">Bewerbung</div><h2 class="h-m">${r(a.title)}</h2><p>Ein paar Zeilen und, wenn vorhanden, Lebenslauf oder Arbeitsproben. Ein Anschreiben braucht es nicht.</p>
        <ul class="cr-ticks"><li>Nur Name, E-Mail und Nachricht n\xF6tig</li><li>Bis zu 3 Dateien, je h\xF6chstens 10 MB</li><li>Gelesen wird jede Bewerbung pers\xF6nlich</li></ul></div>
      ${HM(a,r)}</div>`,"sec rule cr-applysec")+i(`<div class="cr-head reveal"><div><div class="eyebrow">Weitere Stellen</div><h2 class="h-m">Nicht ganz das Richtige?</h2></div></div>
      <div class="cr-table">${o.map(l=>`<a class="cr-row" href="#karriere/${l.slug}"><span class="cr-row-t"><b>${l.title}</b><small>${l.sub}</small></span><span class="cr-row-c">${l.area}</span><span class="cr-row-c">Remote \xB7 DACH</span><span class="cr-row-c">Projektbasiert</span><span class="cr-row-go" aria-hidden="true">${s}</span></a>`).join("")}</div>`,"sec rule")}function Uc(n,e,t){let i=n.querySelector(`.cr-err[data-for="${e}"]`);i&&(i.textContent=t||"");let r=n.querySelector(`[name="${e}"]`);r&&r.type!=="file"&&r.toggleAttribute("aria-invalid",!!t)}function Rd(n,e,t="bad"){let i=n.querySelector(".cr-msg");i.textContent=e,i.dataset.kind=t,i.hidden=!e}function g0(n){let e=n.querySelector(".cr-files"),t=Bc(n);e.innerHTML=t.map((i,r)=>`<li><span class="cr-fx">${zc(m0(i.name).toUpperCase())}</span><span class="cr-fn">${zc(i.name)}</span><span class="cr-fs">${VM(i.size)}</span><button type="button" class="cr-rm" data-cr-rm="${r}" aria-label="${zc(i.name)} entfernen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`).join(""),n.querySelector("[data-cr-drop]").classList.toggle("full",t.length>=3)}function u0(n,e){let t=Bc(n),i=[];for(let r of e){if(t.length>=3){i.push("H\xF6chstens 3 Dateien.");break}if(!FM.includes(m0(r.name))){i.push(`\xAB${r.name}\xBB: nur PDF, Word, PNG oder JPG.`);continue}if(r.size>10485760){i.push(`\xAB${r.name}\xBB ist gr\xF6sser als 10 MB.`);continue}t.some(s=>s.name===r.name&&s.size===r.size)||t.push(r)}Uc(n,"files",i.join(" ")),g0(n)}function WM(n){let e=r=>(n.elements[r]?.value||"").trim(),t=!0,i=(r,s)=>{Uc(n,r,s),s&&(t=!1)};return i("name",e("name").length<2?"Bitte Ihren Namen angeben.":""),i("email",GM(e("email"))?"":"Bitte eine g\xFCltige E-Mail-Adresse angeben."),i("message",e("message").length<10?"Bitte ein paar Zeilen zu sich schreiben.":""),t}function XM(n){let e=n.querySelector('button[type="submit"]'),t=n.querySelector(".cr-prog"),i=t.querySelector("i"),r=t.querySelector("b"),s=new FormData;s.append("action","apply"),s.append("job",n.dataset.job);for(let l of["name","email","message","links","hp"])s.append(l,(n.elements[l]?.value||"").trim());Bc(n).forEach(l=>s.append("files",l,l.name));let a=new XMLHttpRequest;a.open("POST",n.dataset.api||NM),a.responseType="json",a.timeout=12e4;let o=l=>{i.style.width=`${l}%`,r.textContent=`${l} %`};a.upload.onprogress=l=>{l.lengthComputable&&o(Math.min(97,Math.round(l.loaded/l.total*100)))};let c=l=>{n.classList.remove("busy"),e.disabled=!1,t.hidden=!0,Rd(n,$M[l]||"Die Bewerbung konnte nicht gesendet werden. Bitte nochmals versuchen oder an timo@hinners.ch schreiben.")};a.onload=()=>{let l=a.response||{};a.status>=200&&a.status<300&&l.ok?(o(100),setTimeout(()=>qM(n),250)):c(l.error)},a.onerror=()=>c(),a.ontimeout=()=>c(),n.classList.add("busy"),e.disabled=!0,Rd(n,""),t.hidden=!1,o(2),a.send(s)}function qM(n){let e=(n.elements.name.value||"").trim().split(/\s+/)[0],t=document.createElement("div");t.className="cr-done",t.setAttribute("role","status"),t.tabIndex=-1,t.innerHTML=`<span class="cr-done-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><h3>Danke${e?`, ${zc(e)}`:""}.</h3><p>Ihre Bewerbung ist eingegangen. Wir lesen sie pers\xF6nlich und melden uns per E-Mail.</p><a class="btn btn--g" href="#karriere">Zur\xFCck zu den Stellen</a>`,n.replaceWith(t),t.focus({preventScroll:!0}),t.scrollIntoView({behavior:"smooth",block:"center"})}function v0(n=document){if(!d0){d0=!0,n.addEventListener("click",e=>{let t=e.target.closest("[data-cr-jump]");if(t){let s=document.getElementById(t.dataset.crJump);if(s){s.scrollIntoView({behavior:"smooth",block:"start"});let a=s.querySelector("input:not([type=file]):not([name=hp])");a&&setTimeout(()=>a.focus({preventScroll:!0}),500)}return}let i=e.target.closest("[data-cr-filter]");if(i){let s=i.dataset.crFilter,a=i.closest(".sec");i.parentElement.querySelectorAll(".cr-tab").forEach(c=>{c.classList.toggle("on",c===i),c.setAttribute("aria-pressed",c===i)});let o=0;a.querySelectorAll(".cr-row[data-area]").forEach(c=>{let l=!s||c.dataset.area===s;c.hidden=!l,o+=l}),a.querySelector(".cr-empty").hidden=o>0;return}let r=e.target.closest("[data-cr-rm]");if(r){let s=r.closest("form");Bc(s).splice(+r.dataset.crRm,1),Uc(s,"files",""),g0(s)}}),n.addEventListener("change",e=>{if(!e.target.matches(".cr-file"))return;let t=e.target.closest("form");u0(t,[...e.target.files]),e.target.value=""});for(let e of["dragenter","dragover"])n.addEventListener(e,t=>{let i=t.target.closest?.("[data-cr-drop]");i&&(t.preventDefault(),i.classList.add("over"),t.dataTransfer&&(t.dataTransfer.dropEffect="copy"))});n.addEventListener("dragleave",e=>{let t=e.target.closest?.("[data-cr-drop]");t&&!t.contains(e.relatedTarget)&&t.classList.remove("over")}),n.addEventListener("drop",e=>{let t=e.target.closest?.("[data-cr-drop]");t&&(e.preventDefault(),t.classList.remove("over"),u0(t.closest("form"),[...e.dataTransfer?.files||[]]))}),n.addEventListener("input",e=>{let t=e.target.closest("form[data-cr-apply]");t&&e.target.name&&Uc(t,e.target.name,"")}),n.addEventListener("submit",e=>{let t=e.target.closest("form[data-cr-apply]");if(t&&(e.preventDefault(),e.stopImmediatePropagation(),!t.classList.contains("busy"))){if(!WM(t)){Rd(t,"Bitte die markierten Felder erg\xE4nzen."),t.querySelector("[aria-invalid]")?.focus();return}XM(t)}},!0)}}var NM,FM,zM,f0,Jn,UM,BM,OM,h0,VM,HM,Td,Bc,m0,GM,zc,$M,d0,b0=ve(()=>{NM="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-forms",FM=["pdf","doc","docx","png","jpg","jpeg"],zM=["Remote","Projektbasiert","DACH"],f0=[["Fr\xFCh mitpr\xE4gen","Sie gestalten Produkt, Methodik und Ton, solange noch alles offen ist."],["Direkter Draht","Keine Hierarchie und kein Bewerbungsportal dazwischen. Sie reden direkt mit dem Gr\xFCnder."],["Flexible Zeiten","Gearbeitet wird in klar umrissenen Aufgaben. Wann und von wo, bestimmen Sie."]],Jn=[{slug:"security-engineer",area:"Technik",title:"Security Engineer",sub:"Pr\xFCfregeln und Befunde",short:"Sie entwickeln die Pr\xFCfregeln weiter, mit denen Nox Domains von aussen bewertet, und pr\xFCfen Befunde gegen.",tasks:["Neue passive Pr\xFCfungen entwerfen: E-Mail-Schutz, TLS, DNS, Web-Header und offene Dienste","Befunde gegenpr\xFCfen und Fehlalarme sauber ausschliessen","Punkte und Gewichtung der Sicherheitsnote mit uns festlegen","Texte zu Ursache und Massnahme so schreiben, dass sie auch Nicht-Techniker verstehen"],profile:["Erfahrung in Websicherheit, Netzwerk oder Pentesting","Sicher im Umgang mit DNS, TLS und HTTP","Klare Haltung: erkennen und belegen, nie ausnutzen","Deutsch fliessend, schriftlich pr\xE4zise"]},{slug:"frontend",area:"Gestaltung",title:"Frontend-Entwickler/in",sub:"Website, Bericht und Dashboard",short:"Sie bauen die Oberfl\xE4chen, die Kundinnen und Kunden sehen: vom Schnell-Check \xFCber den PDF-Bericht bis zum Konto.",tasks:["Website und Schnell-Check weiterentwickeln, schnell und barrierearm","Den Sicherheitsbericht als sauberes PDF und als Webansicht pflegen","Das Kundenkonto mit Verlauf und \xDCberwachung aufbauen","Gestaltung und Code eng zusammenbringen, ohne Baukasten"],profile:["Gute Kenntnisse in HTML, CSS und modernem JavaScript","Gesp\xFCr f\xFCr ruhige, klare Gestaltung und Typografie","Erfahrung mit einem Backend wie Supabase ist ein Plus","Arbeiten Sie gern selbst\xE4ndig und gr\xFCndlich"]},{slug:"partner-vertrieb",area:"Wachstum",title:"Partner und Vertrieb",sub:"Agenturen und IT-Betreuer",short:"Sie bauen das Partnernetz auf: Agenturen und IT-Betreuer, die den Nox-Bericht ihren Kunden anbieten.",tasks:["Webagenturen und IT-Dienstleister im DACH-Raum ansprechen","Partner beim ersten Bericht f\xFCr ihre Kunden begleiten","R\xFCckmeldungen aus dem Markt ins Produkt tragen","Unterlagen und Konditionen f\xFCr Partner mitgestalten"],profile:["Netzwerk in der KMU-, Agentur- oder IT-Szene","Freude am Gespr\xE4ch, ohne aufdringlich zu sein","Technisches Grundverst\xE4ndnis, um Befunde einordnen zu k\xF6nnen","Selbst\xE4ndige, verl\xE4ssliche Arbeitsweise"]},{slug:"initiativ",area:"Offen",title:"Initiativbewerbung",sub:"Ihre Idee, Ihr Fachgebiet",short:"Keine passende Stelle dabei? Schreiben Sie, wo Sie anpacken m\xF6chten, etwa im Datenschutzrecht, in der Gestaltung oder im Betrieb.",tasks:["Sie sagen uns, in welchem Bereich Sie Nox weiterbringen k\xF6nnen","Wir kl\xE4ren gemeinsam eine erste, klar umrissene Aufgabe","Passt es, w\xE4chst die Zusammenarbeit Schritt f\xFCr Schritt"],profile:["Fachwissen, das Nox heute noch fehlt","Lust, in einem fr\xFChen Projekt Verantwortung zu \xFCbernehmen","Deutsch fliessend"]}],UM=Object.fromEntries(Jn.map(n=>[n.slug,n])),BM=[...new Set(Jn.map(n=>n.area))],OM=n=>`<ul class="cr-chips">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,h0=n=>`<ul class="cr-list">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,VM=n=>n<1024*1024?`${Math.max(1,Math.round(n/1024))} KB`:`${(n/1024/1024).toFixed(1).replace(".",",")} MB`;HM=(n,e)=>`<form class="form cr-form reveal" novalidate data-cr-apply data-job="${n.slug}">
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
</form>`,Td=new WeakMap,Bc=n=>(Td.has(n)||Td.set(n,[]),Td.get(n)),m0=n=>(n.split(".").pop()||"").toLowerCase(),GM=n=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(n),zc=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);$M={rate:"Zu viele Versuche in kurzer Zeit. Bitte sp\xE4ter nochmals.",too_large:"Eine Datei ist zu gross (h\xF6chstens 10 MB).",type:"Ein Dateityp wird nicht angenommen. Erlaubt sind PDF, Word, PNG und JPG.",invalid:"Bitte die Angaben pr\xFCfen."};d0=!1});function KM(n,e){let t=document.createElement("div");t.className="dp",t.style.cssText="position:absolute;left:-9999px;top:0;height:auto;visibility:hidden",t.innerHTML=`<div class="dp-secs" style="display:block">${n.map((c,l)=>A0(l+1,c)).join("")}</div>`,document.body.appendChild(t);let i=[...t.querySelectorAll("section")].map(c=>c.offsetHeight);t.remove();let r=870,s=r-150,a=[[]],o=0;return i.forEach((c,l)=>{let h=a[a.length-1];h.length&&(h.length>=4||o+c>r)?(a.push([l]),o=c):(h.push(l),o+=c)}),e&&o>s&&a[a.length-1].length>1&&a.push([a[a.length-1].pop()]),a}function Ld(n){if(n.build)return n.build();let e=n.sections||[],t=e.length?KM(e,!!n.signers):[],i=1+t.length,r=n.rows?`<div class="dp-rows">${n.rows.map(([a,o])=>`<div>${a}</div><div>${Dd(o)}</div>`).join("")}</div><div class="dp-rule"></div>`:"",s=[`<div class="dp dp-cover"><div class="dp-head">${Ka}${Za(n.meta)}</div><h1>${n.word}</h1><div class="dp-rule"></div>${r}${n.body||""}${t.length?"":_0(n.signers)}${x0(1,i)}</div>`];return t.forEach((a,o)=>s.push(`<div class="dp"><div class="dp-head">${Ka}${Za([[["Dokument","F\xFCr","Seite"],[n.name,n.fuer,`${o+2} von ${i}`]]])}</div><div class="dp-secs">${a.map(c=>A0(c+1,e[c])).join("")}</div>${o===t.length-1?_0(n.signers):""}${x0(o+2,i)}</div>`)),s}function C0(n,e){let t=n.haltung||"ausgewogen",i=n.daten||[],r=n.nutzung||[],s=n.region!=="ch",a=e?mt(e):"[Ihre Organisation]",o=n.groesse==="s"?"die Gesch\xE4ftsleitung":n.groesse==="m"?"die IT-Verantwortlichen":"die IT-Sicherheit",c={kunden:"Personendaten von Kunden",personal:"Personal- und Lohndaten",finanzen:"Konto- und Zahlungsdaten",gesundheit:"Gesundheitsdaten",recht:"Rechtsdokumente",ip:"Gesch\xE4ftsgeheimnisse und Quellcode",behoerde:"klassifizierte Informationen"},l={texte:["Texte.","Entw\xFCrfe sind erlaubt. Wer verschickt, hat gelesen und verantwortet den Inhalt."],hr:["Personal.","KI darf ordnen und zusammenfassen. \xDCber Personen entscheidet ein Mensch."],code:["Programmierung.","Vorschl\xE4ge werden wie fremder Code gepr\xFCft."],kundendienst:["Kundenkontakt.","Antworten werden vor dem Versand gepr\xFCft."],analyse:["Auswertungen.","Zahlen aus KI-Auswertungen werden gegengerechnet."],rechtpruef:["Rechtsdokumente.","KI hilft beim Durchsehen. Die Beurteilung bleibt bei der Fachperson."],finanzmodell:["Finanzmodelle.","Formeln und Annahmen werden nachvollzogen."]},h={offen:[["Empfehlungsliste.","Die Liste der IT ist eine Empfehlung."],["Andere Werkzeuge.","Erlaubt, wenn sie innert f\xFCnf Arbeitstagen gemeldet werden."]],ausgewogen:[["Freigabeliste.","Erlaubt sind die Werkzeuge auf der Liste."],["Neue Werkzeuge.","Sie werden innert drei Arbeitstagen gepr\xFCft."]],streng:[["Freigabeliste.","Erlaubt sind ausschliesslich die Werkzeuge auf der Liste."],["Neue Werkzeuge.","Bis zum Abschluss der Pr\xFCfung nicht gestattet."]]}[t],u={offen:[["Im Vordergrund.","Aufkl\xE4rung statt Kontrolle."],["Meldung.","Fehler k\xF6nnen ohne Nachteil gemeldet werden."]],ausgewogen:[["Auff\xE4lligkeiten.","Sie werden gepr\xFCft. Einzelne Personen werden nicht \xFCberwacht."],["Verst\xF6sse.","Zuerst im Gespr\xE4ch kl\xE4ren, wiederholte haben Folgen."],["Meldung.","Fehler k\xF6nnen ohne Nachteil gemeldet werden."]],streng:[["Protokoll.","Die Nutzung wird im Rahmen des Rechts protokolliert, nach vorg\xE4ngiger Information."],["Verst\xF6sse.","Sie k\xF6nnen arbeitsrechtliche Folgen haben."]]}[t],d=i.filter(x=>c[x]).map(x=>c[x]).concat(["Passw\xF6rter und Schl\xFCssel"]).join(", "),f=["informell","gemischt"].includes(n.stand),g=n.region==="de"||n.region==="at"?[["Grundlage.","Datenschutz-Grundverordnung (DSGVO)."],["KI-Verordnung.","Die EU verlangt, dass Mitarbeitende im Umgang mit KI geschult sind."]]:[["Schweiz.","Datenschutzgesetz (revDSG)."],...s?[["EU.","Datenschutz-Grundverordnung und KI-Verordnung, soweit anwendbar."]]:[]];return{title:"KI-Richtlinie",file:"KI-Richtlinie"+(e?"-"+e.replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,""):""),word:"Richtlinie",name:"KI-Richtlinie 1.0",fuer:a,meta:[["Organisation",[a]],["Gilt f\xFCr",["Alle Mitarbeitenden","und Beauftragten"]],[["Version","Stand"],["1.0",new Date().toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"})]]],rows:[["Zweck","Klare Regeln f\xFCr KI im Arbeitsalltag"],["Haltung",R0(ZM[t])],["Verantwortlich","[Name], [Funktion]"],["Freigabe",`Durch ${o}`],["\xDCberpr\xFCfung","J\xE4hrlich"]],sections:[["Zweck und Geltung",[`Diese Richtlinie regelt den Einsatz von KI-Werkzeugen bei ${a}.`,["Gilt f\xFCr","alle Mitarbeitenden, Lernenden und externen Personen im Auftrag."],...n.stand==="update"?[["Ersetzt","die bisherige KI-Richtlinie."]]:[]]],["Grunds\xE4tze",[["Verantwortung.","Ein Mensch entscheidet und verantwortet das Ergebnis, nie das Werkzeug."],["Pr\xFCfung.","Ergebnisse werden gepr\xFCft, bevor sie verwendet werden."],["Daten.","Heikle Daten geh\xF6ren nur in freigegebene Werkzeuge."],["Im Zweifel.","Zuerst fragen, dann nutzen."]]],["Werkzeuge",[...h,["Freigabe.",`\xDCber neue Werkzeuge entscheidet ${o}.`],["Gepr\xFCft wird.","Anbieter, Speicherort der Daten und Nutzung der Eingaben zum Training."]]],["Daten",[["Nie eingeben.",d+"."],["Erlaubt.","\xD6ffentliche Informationen und eigene Entw\xFCrfe ohne Personenbezug."],["Unsicher.","Daten zuerst anonymisieren oder nachfragen."]]],["Anwendungen",r.length?r.map(x=>l[x]):[["Neue Anwendung.","Zuerst kl\xE4ren, welche Daten betroffen sind, dann das passende Werkzeug w\xE4hlen."]]],["Kennzeichnung",[["Kunden.","Sie erfahren, wenn sie mit einem KI-System sprechen."],["Entscheide.","\xDCber Personen entscheidet immer ein Mensch."],...t!=="offen"?[["Tragweite.","Wichtige Ergebnisse pr\xFCft eine zweite Person."]]:[],...t==="streng"?[["Kundeninhalte.","Sie brauchen eine Freigabe."]]:[]]],["Recht",[...g,...n.region==="intl"?[["Weitere L\xE4nder.","Lokale Regeln pr\xFCfen."]]:[],["Hinweis.","Vorlage, keine Rechtsberatung. Vor der Einf\xFChrung fachlich pr\xFCfen lassen."]]],["Aufsicht",u],...f?[["\xDCbergang",[["Frist.","Bereits genutzte Werkzeuge werden innert 30 Tagen gemeldet und gepr\xFCft."],["Danach.","Es gelten die Regeln zu den Werkzeugen ohne Ausnahme."]]]]:[],["Leitfaden",[["Erlaubt.","Freigegebene Werkzeuge f\xFCr Entw\xFCrfe, Zusammenfassungen und Ideen."],["Vorher fragen.","Neues Werkzeug, interne Unterlagen hochladen, Inhalte f\xFCr Kunden."],["Nicht erlaubt.","Heikle Daten in nicht freigegebenen Werkzeugen, ungepr\xFCfte Ergebnisse weitergeben."]]],["Einf\xFChrung",[["Vorher.","Richtlinie freigeben, Werkzeugliste erstellen, Ansprechperson benennen."],["Start.",`An alle verteilen, kurz schulen${s?" (in der EU verlangt)":""}, Kenntnisnahme festhalten.`],["Danach.","Nach drei Monaten Nutzung erheben, j\xE4hrlich \xFCberpr\xFCfen."]]]],signers:["Gesch\xE4ftsleitung","IT-Verantwortliche"]}}async function P0(n){await(S0||(S0=YM("vendor/jspdf.umd.min.js"))),await document.fonts.ready;let e=await Promise.all([400,500,600].map(s=>Pd[s]||(Pd[s]=fetch(`fonts/inter-${s}.ttf`).then(a=>{if(!a.ok)throw new Error("font");return a.arrayBuffer()}).then(jM)))),t=new window.jspdf.jsPDF({unit:"pt",format:"a4",compress:!0}),i=.75;[400,500,600].forEach((s,a)=>{t.addFileToVFS(`inter${s}.ttf`,e[a]),t.addFont(`inter${s}.ttf`,"Inter"+s,"normal")});let r=document.createElement("div");r.style.cssText="position:fixed;left:-10000px;top:0;width:794px",r.innerHTML=n.join("")+'<span class="dp" style="display:inline;padding:0;font-size:100px;line-height:1">x<i style="display:inline-block;width:0;height:0"></i></span>',document.body.appendChild(r);try{let s=document.createRange(),a=r.lastElementChild;s.selectNodeContents(a.firstChild);let o=(a.lastElementChild.getBoundingClientRect().bottom-s.getBoundingClientRect().top)/100;return a.remove(),[...r.children].forEach((c,l)=>{l&&t.addPage();let h=c.getBoundingClientRect(),u=x=>(x-h.left)*i,d=x=>(x-h.top)*i;c.querySelectorAll("*").forEach(x=>{let m=getComputedStyle(x),p=x.getBoundingClientRect();if(!p.width||!p.height||m.visibility==="hidden")return;let w=Math.min(parseFloat(m.borderTopLeftRadius)||0,p.width/2,p.height/2),y=Id(m.backgroundColor);y&&x!==c&&(t.setFillColor(...y),w>.5?t.roundedRect(u(p.left),d(p.top),p.width*i,p.height*i,w*i,w*i,"F"):t.rect(u(p.left),d(p.top),p.width*i,p.height*i,"F"));let b=["Top","Right","Bottom","Left"].map(M=>m[`border${M}Style`]!=="none"&&parseFloat(m[`border${M}Width`])||0);if(w>.5&&b.every(M=>M>0&&M===b[0])){let M=b[0],E=Id(m.borderTopColor);if(!E)return;t.setDrawColor(...E),t.setLineWidth(M*i),t.roundedRect(u(p.left+M/2),d(p.top+M/2),(p.width-M)*i,(p.height-M)*i,Math.max(0,w-M/2)*i,Math.max(0,w-M/2)*i,"S");return}[["Top",p.left,p.top,p.width,b[0]],["Bottom",p.left,p.bottom-b[2],p.width,b[2]],["Left",p.left,p.top,b[3],p.height],["Right",p.right-b[1],p.top,b[1],p.height]].forEach(([M,E,C,T,v],_)=>{let R=[b[0],b[2],b[3],b[1]][_];if(!(R>0))return;let k=Id(m[`border${M}Color`]);k&&(t.setFillColor(...k),t.rect(u(E),d(C),(_<2?T:R)*i,(_<2?R:v)*i,"F"))})});let f=c.querySelector(".dp-name svg");if(f){let x=f.getBoundingClientRect(),m=Math.min(x.width/97.7,x.height/100),p=x.left+(x.width-97.7*m)/2,w=x.top+(x.height-100*m)/2;t.setFillColor(...w0(getComputedStyle(f).color));for(let y of M0.matchAll(/([MLZ])([\d.]+)?\s?([\d.]+)?/g))y[1]==="Z"?t.close():t[y[1]==="M"?"moveTo":"lineTo"](u(p+y[2]*m),d(w+y[3]*m));t.fillEvenOdd()}let g=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);for(let x;x=g.nextNode();){let m=x.nodeValue;if(!m.trim())continue;let p=getComputedStyle(x.parentElement),w=parseFloat(p.fontSize),y=+p.fontWeight>=600?600:+p.fontWeight>=500?500:400,b=parseFloat(p.letterSpacing)||0;t.setFont("Inter"+y,"normal"),t.setFontSize(w*i),t.setTextColor(...w0(p.color));let M=(E,C)=>{s.setStart(x,E),s.setEnd(x,C);let T=s.getClientRects(),v=m.slice(E,C);if(C-E>1&&T.length!==1){for(let z=E;z<C;z++)M(z,z+1);return}if(!T[0])return;let _=v.length,R=t.getTextWidth(v),k=T[0].width*i,L=_>1&&Math.abs(k-R)<k*.25?(k-R)/_:b*i;t.text(v,u(T[0].left),d(T[0].top+o*w),{charSpace:L})};for(let E of m.matchAll(/\S+/g))M(E.index,E.index+E[0].length)}}),t.output("blob")}finally{r.remove()}}async function I0(n,e){if(window.claude&&typeof window.claude.use=="function"){let r=await Promise.race([window.claude.use("downloads"),new Promise(s=>setTimeout(()=>s(null),5e3))]);if(!r)throw Object.assign(new Error("unavailable"),{code:"unavailable"});await r.save({filename:n,data:e});return}let t=document.createElement("a"),i=URL.createObjectURL(e);t.href=i,t.download=n,document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(i),4e3)}var M0,mt,E0,Dd,Ka,Za,x0,_0,A0,y0,kd,T0,Fs,R0,Ya,ZM,S0,Pd,YM,jM,w0,Id,Oc=ve(()=>{Nd();M0="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z",mt=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),E0=`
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
`,Dd=n=>(Array.isArray(n)?n:[n]).map(e=>`<div>${e}</div>`).join(""),Ka=`<div class="dp-brand"><div class="dp-name"><svg aria-hidden="true" viewBox="0 0 97.7 100"><path fill="currentColor" fill-rule="evenodd" d="${M0}"/></svg><span>Nox Security</span></div><div class="dp-slogan">Der Blick von aussen</div></div>`,Za=n=>`<div class="dp-meta">${n.map(([e,t])=>`<div class="l">${Dd(e)}</div><div>${Dd(t)}</div>`).join("")}</div>`,x0=(n,e)=>`<div class="dp-foot"><span>Nox Security \xB7 noxsecure.com</span><span>Seite ${n} von ${e}</span></div>`,_0=n=>n?`<div class="dp-sign">${n.map(e=>`<div><b>${e}</b><u></u><small>Ort, Datum, Unterschrift</small></div>`).join("")}</div>`:"",A0=(n,[e,t])=>`<section><h2><i>${n}</i>${e}</h2><div>${t.map(i=>Array.isArray(i)?`<div><b>${i[0]}</b> ${i[1]}</div>`:`<div>${i}</div>`).join("")}</div></section>`;y0=typeof ResizeObserver=="function"?new ResizeObserver(n=>n.forEach(e=>e.target.style.setProperty("--s",e.contentRect.width/794))):null,kd=(n,e="")=>`<div class="sheet ${e}">${n}</div>`,T0=n=>n.querySelectorAll(".sheet").forEach(e=>{e.style.setProperty("--s",e.clientWidth/794||.4),y0&&y0.observe(e)}),Fs=(n,e)=>`<i>${n}</i>${e}`,R0=(n,e="")=>`<span class="dp-big">${n}</span>${e?` <span class="dp-g">${e}</span>`:""}`,Ya={nda:{title:"Vertraulichkeitsvereinbarung (NDA)",file:"Nox-Vorlage-NDA",teaser:"Eine Seite, sechs Punkte, zwei Unterschriften.",word:"NDA",meta:[["Partei A",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],["Partei B",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],[["Art","Datum"],["Vertraulichkeit","[Datum]"]]],rows:[[Fs(1,"Zweck"),"[Zweck der Zusammenarbeit]"],[Fs(2,"Vertraulich"),"Unterlagen, Befunde, Preise"],[Fs(3,"Dauer"),"[Dauer] ab Unterzeichnung"],[Fs(4,"Ausnahmen"),"\xD6ffentlich bekannte Informationen"],[Fs(5,"R\xFCckgabe"),"Auf Verlangen innert 30 Tagen"],[Fs(6,"Recht"),"Schweizer Recht, Gerichtsstand [Ort]"]],signers:["Partei A","Partei B"]},fragebogen:{title:"Lieferanten-Fragebogen, Kurzfassung",file:"Nox-Vorlage-Lieferanten-Fragebogen",teaser:"18 Fragen in sechs Bereichen, in rund 20 Minuten beantwortet.",word:"Fragebogen",name:"Lieferanten-Fragebogen",fuer:"[Lieferant]",meta:[["Auftraggeber",["[Ihre Firma]","[Ansprechperson]"]],["Lieferant",["[Firma]","[Ansprechperson]"]],[["Version","Datum"],["Kurzfassung","[Datum]"]]],rows:[["Zweck","Sicherheit eines Lieferanten einsch\xE4tzen"],["Umfang","18 Fragen in sechs Bereichen"],["Antworten","Ja, Nein oder Teilweise, mit Nachweis"],["Dauer","Rund 20 Minuten"]],sections:[["Organisation",[["1.1","Gibt es eine verantwortliche Person f\xFCr Informationssicherheit?"],["1.2","Werden Mitarbeitende regelm\xE4ssig geschult?"],["1.3","Gibt es eine schriftliche Sicherheitsrichtlinie?"]]],["Zugriff",[["2.1","Ist die Anmeldung mit zweitem Faktor f\xFCr alle Konten Pflicht?"],["2.2","Werden Zugriffe beim Austritt sofort entzogen?"],["2.3","Werden Administratorrechte getrennt vergeben?"]]],["Daten",[["3.1","Wo werden unsere Daten gespeichert?"],["3.2","Sind die Daten bei \xDCbertragung und Speicherung verschl\xFCsselt?"],["3.3","Werden Unterauftragnehmer eingesetzt?"]]],["Betrieb",[["4.1","Werden Sicherheitsupdates innert 30 Tagen eingespielt?"],["4.2","Gibt es getestete Datensicherungen?"],["4.3","Werden die Systeme auf Schwachstellen gepr\xFCft?"]]],["Vorf\xE4lle",[["5.1","Gibt es einen Ablauf f\xFCr Sicherheitsvorf\xE4lle?"],["5.2","Innert welcher Frist werden Kunden informiert?"],["5.3","Gab es in den letzten 24 Monaten einen Vorfall?"]]],["Nachweise",[["6.1","Liegt eine Zertifizierung vor, etwa ISO 27001?"],["6.2","Wann war die letzte externe Pr\xFCfung?"],["6.3","D\xFCrfen wir Nachweise einsehen?"]]]],signers:["Lieferant","Auftraggeber"]},meldeplan:{title:"Meldeplan f\xFCr Sicherheitsvorf\xE4lle",file:"Nox-Vorlage-Meldeplan",teaser:"Wer im Ernstfall was tut, auf zwei Seiten.",word:"Meldeplan",name:"Meldeplan",fuer:"[Organisation]",meta:[["Organisation",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],["Gilt f\xFCr",["Alle Mitarbeitenden","und Beauftragten"]],[["Version","Stand"],["1.0","[Datum]"]]],rows:[["Zweck","Im Ernstfall wissen, wer was tut"],["Meldestelle","[Name], [Telefon]"],["Erreichbar","[Zeiten]"],["Frist",R0("Innert einer Stunde melden")]],sections:[["Erkennen",[["Anzeichen.","Unbekannte Anmeldungen, verschl\xFCsselte Dateien, verd\xE4chtige E-Mails, verlorene Ger\xE4te."],["Im Zweifel.","Lieber einmal zu viel melden."]]],["Melden",[["An wen.","An die Meldestelle, per Telefon."],["Was.","Was ist passiert, wann, auf welchem Ger\xE4t, wer ist betroffen."],["Nicht.","Nichts l\xF6schen und nichts selbst reparieren."]]],["Eind\xE4mmen",[["Ger\xE4t.","Vom Netz trennen, aber nicht ausschalten."],["Zug\xE4nge.","Betroffene Konten sperren und Passw\xF6rter \xE4ndern."],["Spuren.","Bildschirmfotos und Zeitpunkte festhalten."]]],["Informieren",[["Intern.","Die Gesch\xE4ftsleitung entscheidet \xFCber die n\xE4chsten Schritte."],["Kunden.","Betroffene werden offen und rasch informiert."],["Beh\xF6rden.","Meldepflichten mit einer Fachperson pr\xFCfen."]]],["Wiederherstellen",[["Systeme.","Aus gepr\xFCften Sicherungen wiederherstellen."],["Freigabe.","Erst nach Kontrolle wieder in Betrieb nehmen."]]],["Nachbereiten",[["Auswertung.","Was ist passiert, was hat geholfen, was fehlt."],["Massnahmen.","Mit Termin und verantwortlicher Person festhalten."]]]]},bericht:{title:"Sicherheitsbericht",file:"Nox-Bericht-Arvenwerk",teaser:"So sieht ein Nox-Bericht aus.",word:"Bericht",name:"Sicherheitsbericht",fuer:"Arvenwerk AG",build:()=>D0(L0(),{org:"Arvenwerk AG",note:"Arvenwerk AG ist eine Demo-Firma. Der Bericht zeigt Aufbau und Umfang eines Nox-Berichts."})}},ZM={offen:"Offen",ausgewogen:"Ausgewogen",streng:"Streng"};Pd={},YM=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=()=>t(new Error("load")),document.head.appendChild(i)}),jM=n=>{let e=new Uint8Array(n),t="";for(let i=0;i<e.length;i+=32768)t+=String.fromCharCode.apply(null,e.subarray(i,i+32768));return btoa(t)},w0=n=>(n.match(/[\d.]+/g)||[0,0,0]).slice(0,3).map(Number),Id=n=>{let e=(n.match(/[\d.]+/g)||[]).map(Number);if(e.length<3)return null;let t=e.length>3?e[3]:1;return t<=.02?null:e.slice(0,3).map(i=>Math.round(i*t+255*(1-t)))}});var k0,ja,N0,JM,zs,F0,z0,U0=ve(()=>{k0={A:"#1d8a4e",B:"#4f8a1c",C:"#a87700",D:"#cc6116",E:"#c4461b",F:"#b8261b"},ja={fail:{label:"Handeln",c:"#c4291c"},warn:{label:"Verbessern",c:"#a86400"},info:{label:"Hinweis",c:"#3a6db3"},ok:{label:"In Ordnung",c:"#1d8a4e"}},N0=(n,e=.1)=>{let t=parseInt(n.slice(1),16);return`rgb(${[t>>16,t>>8&255,t&255].map(i=>Math.round(i*e+255*(1-e))).join(",")})`},JM=n=>n>=900?"Sehr gut gesch\xFCtzt":n>=800?"Gut gesch\xFCtzt, mit einzelnen L\xFCcken":n>=700?"Solide Basis, klarer Handlungsbedarf":n>=600?"Deutlicher Handlungsbedarf":"Dringender Handlungsbedarf",zs=n=>`<span class="nx-chip" style="background:${N0(ja[n].c,.12)};color:${ja[n].c}">${ja[n].label}</span>`,F0=(n,e)=>{let t=k0[n.letter]||k0.F;return`<div class="nx-rate">
    <div class="nx-box" style="background:${N0(t,.09)}">
      <div class="nx-lbl" style="color:${t}">Sicherheitsnote</div>
      <div class="nx-grade"><span class="nx-ring" style="border-color:${t};color:${t}">${n.letter}</span><span class="nx-num" style="color:${t}">${n.score}</span><span class="nx-of">/ 1000</span></div>
    </div>
    <div class="nx-side">
      <div class="nx-verdict">${JM(n.score)}</div>
      <p>Die Note reicht von 0 bis 1000 Punkten. Je h\xF6her sie ist, desto besser ist die Domain von aussen gesch\xFCtzt.</p>
      <p class="g">Stand ${e}. Gepr\xFCft wurde nur, was \xF6ffentlich sichtbar ist.</p>
    </div>
  </div><div class="dp-rule"></div>`},z0=`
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
`});function n1(n,e){let t=document.createElement("div");t.style.cssText="position:absolute;left:-10000px;top:0;visibility:hidden",document.body.appendChild(t);let i=[],r,s,a=null,o=null,c=()=>{t.innerHTML=`<div class="dp">${e}<div class="dp-secs v1-secs"></div>${Ud(1,1)}</div>`,s=t.querySelector(".dp-secs"),r=[],i.push(r)},l=()=>s.scrollHeight<=s.clientHeight+1,h=(u,d)=>{a={si:u,items:[],cont:d},s.insertAdjacentHTML("beforeend",G0(u+1,n[u].title+(d?" (Fortsetzung)":""),d?"":n[u].sub,[])),o=s.lastElementChild.querySelector(".v1-list")};return c(),n.forEach((u,d)=>{let f=!1;h(d,!1),u.items.forEach(g=>{o.insertAdjacentHTML("beforeend",g),a.items.push(g),!l()&&(a.items.length===1&&r.length===0||(o.lastElementChild.remove(),a.items.pop(),a.items.length&&(r.push(a),f=!0),c(),h(d,f),o.insertAdjacentHTML("beforeend",g),a.items.push(g)))}),r.push(a),a=null}),t.remove(),i.filter(u=>u.length)}function D0(n,e={}){let t=n.domain,i=e1(n.at),r=n.findings,s=M=>B0[M.id]?mt(B0[M.id].replace(/<Domain>/g,t)):"",a=n.checks.filter(M=>M.status==="fail"||M.status==="warn").sort((M,E)=>Vc[M.status]-Vc[E.status]||(E.weight||0)-(M.weight||0)),o=V0.map(M=>{let E=n.checks.filter(_=>_.cat===M);if(!E.length)return null;let C=(n.parts||[]).find(_=>_.id===M),T=E.filter(_=>_.status==="ok").length,v=E.filter(_=>_.status!=="info"||(_.weight||0)>0).length;return{id:M,name:zd[M],all:E,passed:T,total:v,score:C?C.score:null,st:T>=v?"ok":T*2>=v?"warn":"fail"}}).filter(Boolean),c=n.score>=900?"Sehr gut gesch\xFCtzt":n.score>=800?"Gut gesch\xFCtzt, mit einzelnen L\xFCcken":n.score>=700?"Solide Basis, klarer Handlungsbedarf":n.score>=600?"Deutlicher Handlungsbedarf":"Dringender Handlungsbedarf",l=a[0],h=`<div class="dp dp-cover"><div class="dp-head">${Ka}${Za([["Erstellt von",["Nox Security","noxsecure.com"]],["F\xFCr",[mt(e.org||t),"Sicht von aussen"]],[["Bericht","Stand","Gepr\xFCft"],["Sicherheitsbericht",i,`${n.checks.length} Pr\xFCfungen`]]])}</div><h1>Bericht</h1><div class="dp-rule"></div>${F0(n,i)}{TOC}${Ud(1,"{N}")}</div>`,u=(M,E)=>`<div class="v1-p"><b>${M}</b> ${E}</div>`,d=o.filter(M=>M.st==="ok").map(M=>M.name),f=o.filter(M=>M.st==="fail").map(M=>M.name),g=[],x=[["fail",r.fail],["warn",r.warn],["info",r.info||0],["ok",r.ok]];g.push({title:"Zusammenfassung",items:[u("Gesamtnote.",`${n.letter}, ${n.score} von 1000 Punkten. ${c}.`),u("Gepr\xFCft.",`${mt(t)}: ${n.checks.length} Pr\xFCfungen in ${o.length} Bereichen, nur \xF6ffentlich sichtbare Daten.`),`<div class="v1-p"><b>Befunde.</b><div class="v1-cnt">${x.map(([M,E])=>`<span class="v1-c">${zs(M)}${E}</span>`).join("")}</div></div>`,u("St\xE4rken.",d.length?`${d.join(", ").replace(/, ([^,]*)$/," und $1")} ohne offenen Punkt.`:"Kein Bereich ganz ohne offenen Punkt."),u("Handlungsbedarf.",`${r.fail} ${r.fail===1?"Punkt":"Punkte"} zum Handeln, ${r.warn} zum Verbessern${f.length?`, vor allem bei ${f.join(", ").replace(/, ([^,]*)$/," und $1")}`:""}.`),l?`<div class="v1-p"><b>Wichtigster Schritt.</b><div class="v1-step">${zs(l.status)}<span>${mt(l.fix)}</span></div></div>`:u("Wichtigster Schritt.","Kein dringender Schritt. Den Stand regelm\xE4ssig pr\xFCfen.")]}),g.push({title:"Bereiche",sub:"<span>Bestanden und Punkte von 100</span>",items:o.map(M=>`<div class="v1-area"><span class="v1-n">${M.name}</span><span class="v1-r" style="color:${Fd[M.st].c}">${M.passed} von ${M.total} bestanden</span><span class="v1-g">${M.score??"\u2013"} Punkte</span></div>`)}),g.push({title:"Massnahmen",sub:"<span>Nach Dringlichkeit</span>",items:a.length?a.map((M,E)=>`<div class="v1-act"><span class="v1-no">${E+1}.</span><span>${mt(M.fix)}<span class="v1-meta">${mt(M.name)} \xB7 ${zd[M.cat]}</span></span><span class="v1-st">${zs(M.status)}</span></div>`):[u("Keine.","Es gibt keinen Punkt mit Handlungsbedarf.")]}),o.forEach(M=>{let E=[...M.all].sort((C,T)=>Vc[C.status]-Vc[T.status]||(T.weight||0)-(C.weight||0));g.push({title:M.name,sub:`<span style="color:${Fd[M.st].c}">${M.passed} von ${M.total} bestanden</span>`,items:E.map(C=>C.status==="ok"||!C.weight?`<div class="v1-ok">${t1(C.status)}<span><span class="v1-name">${mt(C.name)}.</span> <span class="v1-found">${mt(C.found)}</span></span></div>`:`<div class="v1-chk"><span><span class="v1-name">${mt(C.name)}</span><span class="v1-found">${mt(C.found)}</span><span class="v1-line"><b>Massnahme.</b> ${mt(C.fix)}</span>${s(C)?`<span class="v1-line"><b>Wo suchen.</b> ${s(C)}</span>`:""}</span><span class="v1-st">${zs(C.status)}</span></div>`)})}),g.push({title:"Methode",items:[u("Grundlage.","Nur \xF6ffentlich sichtbare Daten: DNS-Eintr\xE4ge, die Startseite der Domain, \xF6ffentlich bekannte Dateien und das \xF6ffentliche Zertifikatsregister. Kein Zugriff auf Ihre Systeme."),...["fail","warn","info","ok"].map(M=>`<div class="v1-lvl2">${zs(M)}<span>${{fail:`Konkretes Risiko, ${O0.fail} beheben.`,warn:`Schutz fehlt oder ist schwach, ${O0.warn} einplanen.`,info:"Empfehlenswert, z\xE4hlt nur leicht.",ok:"Kein Handlungsbedarf."}[M]}</span></div>`),u("Note.","A ab 900, B ab 800, C ab 700, D ab 600, E ab 500, darunter F. Jede Pr\xFCfung z\xE4hlt nach ihrem Gewicht."),u("Nicht gepr\xFCft.","Offene Ports, Schwachstellen einzelner Server, Subdomains, Datenlecks und Reputation. Diese Punkte geh\xF6ren zum Vollbericht."),u("Stand.",`${i}. Der Bericht ist eine Momentaufnahme und keine Garantie, dass keine weiteren L\xFCcken bestehen.${e.note?" "+mt(e.note):""}`)]});let m=(M,E)=>`<div class="dp-head">${Ka}${Za([[["Dokument","F\xFCr","Seite"],["Sicherheitsbericht",mt(e.org||t),`${M} von ${E}`]]])}</div>`,p=n1(g,m(2,9)),w=1+p.length,y=`<p class="v1-note">Dieser Bericht zeigt, wie ${mt(e.org||t)} von aussen gesch\xFCtzt ist: ${n.checks.length} Pr\xFCfungen in sechs Bereichen, jede mit Befund und, wo n\xF6tig, mit Massnahme. Er ist vertraulich und nur f\xFCr den Empf\xE4nger bestimmt.</p>`,b=[h.replace("{N}",w).replace("{TOC}",y)];return p.forEach((M,E)=>b.push(`<div class="dp">${m(E+2,w)}<div class="dp-secs v1-secs">${M.map(({si:C,items:T,cont:v})=>G0(C+1,g[C].title+(v?" (Fortsetzung)":""),v?"":g[C].sub,T)).join("")}</div>${Ud(E+2,w)}</div>`)),b}function L0(){let n=s=>s.status==="ok"?1:s.status==="warn"?.45:s.status==="info"?.8:0,e=Ja.reduce((s,a)=>s+a.weight,0),t=Math.round(Ja.reduce((s,a)=>s+a.weight*n(a),0)/e*1e3),i=V0.map(s=>{let a=Ja.filter(c=>c.cat===s),o=a.reduce((c,l)=>c+l.weight,0);return{id:s,name:zd[s],score:Math.round(a.reduce((c,l)=>c+l.weight*n(l),0)/o*100)}}),r=s=>Ja.filter(a=>a.status===s).length;return{domain:"arvenwerk.ch",at:"2026-12-13T09:00:00Z",score:t,letter:QM(t),parts:i,findings:{fail:r("fail"),warn:r("warn"),ok:r("ok"),info:r("info")},checks:Ja}}var Fd,Vc,V0,zd,QM,B0,H0,e1,t1,Ud,G0,yt,Ja,O0,Nd=ve(()=>{Oc();U0();Fd=ja,Vc={fail:0,warn:1,info:2,ok:3},V0=["web","tls","mail","dns","leak","soft"],zd={web:"Website-Sicherheit",tls:"Verschl\xFCsselung",mail:"E-Mail",dns:"DNS",leak:"Offenlegung",soft:"Software"},QM=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",B0={dnssec:"DNS-Einstellungen beim Domain-Anbieter (z. B. Hostpoint, Infomaniak, Cloudflare), Punkt DNSSEC.",caa:"DNS-Verwaltung beim DNS-Anbieter: neuer Eintrag vom Typ CAA auf der Hauptdomain.",ns:"Beim Registrar der Domain unter \xABNameserver\xBB.",spf:"DNS-Verwaltung: TXT-Eintrag auf der Hauptdomain, der mit v=spf1 beginnt. Alle Absender einbeziehen: Mailanbieter, Newsletter-Tool, Webshop, Buchhaltung.",spfall:"Derselbe TXT-Eintrag (v=spf1 \u2026), letztes Wort. Erst auf -all stellen, wenn alle Absender eingetragen sind.",spfptr:"Derselbe TXT-Eintrag: ptr streichen und lange include-Ketten des Mailanbieters pr\xFCfen.",dmarc:"DNS-Verwaltung: TXT-Eintrag unter _dmarc.<Domain>.",dmarcpol:"TXT-Eintrag _dmarc.<Domain>, Wert p=. Vorher die DMARC-Berichte ansehen, ob alle echten Absender durchkommen.",dmarcpct:"TXT-Eintrag _dmarc.<Domain>, Wert pct=.",dmarcrua:"TXT-Eintrag _dmarc.<Domain>: rua=mailto: mit einer Adresse oder einem DMARC-Dienst erg\xE4nzen.",dkim:"Admin-Bereich des Mailanbieters, z. B. Microsoft 365 (Defender, DKIM) oder Google Workspace (Authentifizierung). Dort wird der DNS-Eintrag angezeigt.",mtasts:"DNS-Eintrag _mta-sts plus eine kleine Datei unter mta-sts.<Domain>. Viele Mailanbieter haben eine Anleitung.",tlsrpt:"DNS-Verwaltung: TXT-Eintrag unter _smtp._tls.<Domain>.",https:"Hosting-Panel unter SSL/TLS oder Let's Encrypt. Bei eigenem Server: Zertifikat am Webserver oder Reverse-Proxy.",redirect:"Hosting-Panel (\xABHTTPS erzwingen\xBB), Apache .htaccess oder nginx server-Block f\xFCr Port 80.",certexp:"Hosting-Panel oder Server: automatische Erneuerung (z. B. certbot) und deren Protokoll pr\xFCfen.",www:"DNS-Eintrag f\xFCr www und Zertifikat f\xFCr www.<Domain> im Hosting-Panel.",hsts:"Webserver oder CDN: Apache \xABHeader set\xBB, nginx \xABadd_header\xBB, im CMS \xFCber ein Sicherheits-Plugin.",csp:"Webserver, CDN oder CMS-Plugin. Zuerst im Modus Content-Security-Policy-Report-Only testen.",frames:"Webserver, CDN oder CMS-Plugin: X-Frame-Options oder frame-ancestors in der CSP.",nosniff:"Webserver, CDN oder CMS-Plugin: Header X-Content-Type-Options.",referrer:"Webserver, CDN oder CMS-Plugin: Header Referrer-Policy.",perm:"Webserver, CDN oder CMS-Plugin: Header Permissions-Policy.",cksecure:"Die Anwendung, die das Cookie setzt (Name im Befund). Bei PHP: session.cookie_secure; sonst Einstellungen von CMS oder Framework.",ckhttp:"Die Anwendung, die das Cookie setzt. Bei PHP: session.cookie_httponly; sonst Einstellungen von CMS oder Framework.",dirlist:"Webserver: Apache \xABOptions -Indexes\xBB, nginx \xABautoindex off\xBB, oder eine fehlende index-Datei im Webverzeichnis.",sectxt:"Datei im Webverzeichnis unter /.well-known/security.txt anlegen.",srvver:"Webserver: nginx \xABserver_tokens off\xBB, Apache \xABServerTokens Prod\xBB und \xABServerSignature Off\xBB.",powered:"PHP: expose_php = Off in der php.ini. IIS und ASP.NET: Header in der web.config entfernen.",phpeol:"Hosting-Panel unter PHP-Version, oder beim Hoster bzw. der Agentur nachfragen. Vor dem Wechsel die Website testen.",generator:"Einstellungen des CMS oder des Themes, bei WordPress oft \xFCber ein Plugin. Das CMS selbst aktuell halten."},H0=`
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
`+z0,e1=n=>new Date(n||Date.now()).toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"}),t1=n=>`<span class="v1-sq" style="background:${Fd[n].c}"></span>`,Ud=(n,e)=>`<div class="dp-foot"><span>Nox Security \xB7 noxsecure.com</span><span>Seite ${n} von ${e}</span></div>`,G0=(n,e,t,i)=>`<section><h2><i>${n}</i>${e}${t?`<span class="v1-sub">${t}</span>`:""}</h2><div class="v1-list">${i.join("")}</div></section>`;yt=(n,e,t,i,r,s,a,o)=>({cat:n,id:e,name:t,status:i,weight:r,found:s,why:a,fix:o}),Ja=[yt("dns","dnssec","DNSSEC","ok",3,"Die DNS-Antworten sind mit DNSSEC signiert.","Ohne DNSSEC k\xF6nnen Angreifer DNS-Antworten f\xE4lschen und Besucher oder E-Mails auf eigene Server umleiten.","DNSSEC beim DNS-Anbieter einschalten und den DS-Eintrag beim Registrar hinterlegen."),yt("dns","caa","CAA-Eintrag","warn",2,"Es gibt keinen CAA-Eintrag.","CAA legt fest, welche Zertifizierungsstellen Zertifikate f\xFCr die Domain ausstellen d\xFCrfen.",'Einen CAA-Eintrag f\xFCr die genutzte Zertifizierungsstelle setzen, z. B. 0 issue "letsencrypt.org".'),yt("dns","ns","Nameserver","ok",1,"3 Nameserver: ns1.arvenwerk.ch, ns2.arvenwerk.ch, ns3.arvenwerk.ch.","Mindestens zwei Nameserver halten die Domain erreichbar, wenn einer ausf\xE4llt.","Beim DNS-Anbieter einen zweiten Nameserver eintragen."),yt("mail","spf","SPF vorhanden","ok",5,"SPF-Eintrag: v=spf1 include:spf.protection.outlook.com ~all","SPF sagt empfangenden Servern, welche Server E-Mails im Namen der Domain senden d\xFCrfen.","Einen TXT-Eintrag v=spf1 mit den eigenen Mailservern und -all anlegen."),yt("mail","spfall","SPF streng","warn",2,"SPF endet mit ~all.","Mit -all werden E-Mails von fremden Servern klar abgelehnt. ~all markiert sie nur.","Den SPF-Eintrag mit -all abschliessen, sobald alle eigenen Absender eingetragen sind."),yt("mail","dmarc","DMARC vorhanden","ok",4,"DMARC-Eintrag: v=DMARC1; p=none; rua=mailto:dmarc@arvenwerk.ch","DMARC entscheidet, was mit E-Mails geschieht, die SPF und DKIM nicht bestehen.","Einen TXT-Eintrag _dmarc mit v=DMARC1; p=quarantine anlegen."),yt("mail","dmarcpol","DMARC durchgesetzt","warn",3,"Richtlinie p=none (nur beobachten).","Erst mit quarantine oder reject werden gef\xE4lschte E-Mails tats\xE4chlich aufgehalten.","Nach einer Beobachtungsphase auf p=quarantine und dann auf p=reject umstellen."),yt("mail","dmarcrua","DMARC-Berichte","ok",1,"Sammelberichte werden an eine Adresse gesendet.","Die Berichte zeigen, wer im Namen der Domain E-Mails verschickt, auch F\xE4lscher.","rua=mailto:\u2026 im DMARC-Eintrag erg\xE4nzen."),yt("mail","dkim","DKIM","ok",3,"DKIM-Schl\xFCssel gefunden (Selektor: selector1, selector2).","DKIM signiert ausgehende E-Mails, damit Empf\xE4nger F\xE4lschungen erkennen.","DKIM beim E-Mail-Anbieter einschalten."),yt("mail","mtasts","MTA-STS","info",1,"MTA-STS ist nicht eingerichtet.","MTA-STS erzwingt, dass eingehende E-Mails nur verschl\xFCsselt zugestellt werden.","Eine MTA-STS-Richtlinie ver\xF6ffentlichen und den TXT-Eintrag _mta-sts setzen."),yt("tls","https","HTTPS mit g\xFCltigem Zertifikat","ok",6,"Die Website antwortet \xFCber HTTPS mit einem g\xFCltigen, vertrauensw\xFCrdigen Zertifikat.","Ohne g\xFCltiges Zertifikat lassen sich Verbindungen mitlesen oder verf\xE4lschen.","Ein g\xFCltiges Zertifikat einrichten und automatisch erneuern lassen."),yt("tls","redirect","Weiterleitung auf HTTPS","ok",3,"Aufrufe \xFCber HTTP werden auf HTTPS umgeleitet.","Wer http:// eintippt, soll automatisch auf die verschl\xFCsselte Seite kommen.","Eine permanente Weiterleitung (301) von HTTP auf HTTPS einrichten."),yt("tls","certexp","Zertifikat-Laufzeit","ok",3,"Laut \xF6ffentlichem Zertifikatsregister l\xE4uft das neueste Zertifikat in 64 Tagen ab, ausgestellt von Let's Encrypt.","Ein abgelaufenes Zertifikat macht die Website f\xFCr Besucher unbrauchbar.","Die automatische Erneuerung pr\xFCfen."),yt("tls","hsts","HSTS erzwungen","fail",3,"Der HSTS-Header fehlt.","HSTS sorgt daf\xFCr, dass Browser die Seite nur noch verschl\xFCsselt aufrufen.","Header Strict-Transport-Security: max-age=31536000; includeSubDomains setzen."),yt("web","csp","Content-Security-Policy","warn",3,"Es ist keine Content-Security-Policy gesetzt.","Die CSP begrenzt, welche Skripte eine Seite laden darf, und erschwert Cross-Site-Scripting.","Eine Content-Security-Policy mit eng gefassten Quellen setzen."),yt("web","frames","Schutz vor Einbettung","ok",2,"Die Seite l\xE4sst sich nicht in fremde Seiten einbetten.","Eingebettete Seiten lassen sich f\xFCr Clickjacking missbrauchen.","X-Frame-Options: DENY setzen."),yt("web","nosniff","X-Content-Type-Options","ok",1,"nosniff ist gesetzt.","Verhindert, dass Browser Dateien als anderen Typ deuten.","Header X-Content-Type-Options: nosniff setzen."),yt("web","cksecure","Cookies nur verschl\xFCsselt","warn",2,"1 von 2 Cookies ohne Secure: session.","Ohne Secure kann ein Cookie \xFCber unverschl\xFCsselte Verbindungen abgefangen werden.","Alle Set-Cookie-Header mit Secure ausliefern."),yt("web","referrer","Referrer-Policy","ok",1,"Referrer-Policy: strict-origin-when-cross-origin.","Legt fest, wie viel von der Adresse an andere Seiten weitergegeben wird.","Header Referrer-Policy setzen."),yt("leak","dirlist","Keine Verzeichnisliste","ok",3,"Die Startseite ist keine Dateiliste.","Eine Dateiliste zeigt allen, welche Dateien auf dem Server liegen.","Die Verzeichnisliste am Webserver abschalten."),yt("leak","sectxt","security.txt","info",1,"Es gibt keine security.txt mit Kontakt f\xFCr Sicherheitsmeldungen.","Wer eine L\xFCcke findet, weiss so, wohin er sie melden kann.","Eine Datei /.well-known/security.txt mit Contact: und Expires: ver\xF6ffentlichen."),yt("soft","srvver","Server ohne Versionsangabe","warn",2,"Der Server nennt seine Version: Apache/2.4.58.","Versionsangaben helfen Angreifern, passende bekannte L\xFCcken zu finden.","Die Versionsangabe im Server-Header abschalten (ServerTokens Prod)."),yt("soft","powered","Keine Technik-Angaben","ok",2,"X-Powered-By und ASP.NET-Angaben fehlen, wie es sein soll.","Angaben wie X-Powered-By zeigen, welche Software l\xE4uft.","X-Powered-By entfernen."),yt("soft","generator","Keine CMS-Version im Quelltext","ok",1,"Der Quelltext nennt kein System mit Version.","Eine sichtbare CMS-Version zeigt Angreifern, welche L\xFCcken in Frage kommen.","Die Generator-Angabe ausblenden.")];O0={fail:"innert 7 Tagen",warn:"innert 30 Tagen"}});var $0,W0=ve(()=>{$0={hinweis:"Schalter je Seite. an = sichtbar und verlinkt. bald = im Men\xFC als \xABBald\xBB angezeigt, nicht anklickbar. aus = gebaut und gespeichert, aber nirgends verlinkt. Seiten, die hier fehlen, sind an. preise-sperre: an = Preise erst nach E-Mail sichtbar.",kern:{preise:"an",anfrage:"an",login:"an",demo:"aus",kunden:"aus"},plattform:{plattform:"an",ratings:"an",berichte:"an",services:"aus","release-notes":"aus",touren:"aus",vendor:"an",surface:"an",people:"an",trust:"an",flow:"an"},funktionen:{bewertungen:"an",fragebogen:"an",monitor:"an","ki-pruefung":"aus",onboarding:"aus",behebung:"aus",programm:"aus",asm:"an",bedrohungen:"an",markenschutz:"aus","schatten-ki":"an",richtlinien:"an",hinweise:"aus","trust-center":"an",sicherheitsprofil:"an","fragebogen-ki":"aus",bibliothek:"aus",freigaben:"aus",unterauftragnehmer:"aus","trust-pro":"aus",sichtbarkeit:"an",erledigung:"an",integrationen:"aus"},loesungen:{loesungen:"an","ki-sicherheit":"an",leitfaden:"an",finanz:"an",technologie:"an",gesundheit:"an",bildung:"an",industrie:"an",handel:"an"},ressourcen:{ressourcen:"an",methodik:"an",beispielbericht:"an",glossar:"an",blog:"an",labs:"aus",events:"aus"},compliance:{"iso-27001":"an",nis2:"an",revdsg:"an",dsgvo:"an","nist-csf":"aus","bsi-grundschutz":"aus",dora:"aus",tisax:"aus","nox-fragebogen":"aus"},tools:{tools:"an","ki-richtlinie":"an",vorlagen:"an",check:"an","mail-check":"an",webscan:"bald","flaechen-scan":"bald","darkweb-scan":"bald","pqc-check":"bald",sicherheitsberichte:"bald"},unternehmen:{"ueber-uns":"an",karriere:"an",kontakt:"an",sicherheit:"an",partner:"aus",support:"aus",presse:"aus"},schalter:{"preise-sperre":"aus"},recht:{impressum:"an",datenschutz:"an",agb:"aus"}}});var r1,Bd,Od,St,Ii,Fr,X0=ve(()=>{W0();r1=typeof window<"u"&&window.NOX_PAGES&&typeof window.NOX_PAGES=="object"&&window.NOX_PAGES||$0,Bd={};for(let n of Object.values(r1))if(n&&typeof n=="object")for(let[e,t]of Object.entries(n))(t==="an"||t==="aus"||t==="bald")&&(Bd[e]=t);delete Bd.start;Od=n=>Bd[n]||"an",St=n=>Od(n)==="an",Ii=n=>Od(n)==="bald",Fr=n=>Od(n)!=="aus"});function o1(){if(q0)return;q0=!0;let n=document.createElement("style");n.textContent=a1,document.head.appendChild(n)}async function K0(n){let e=await fetch(s1,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),t={};try{t=await e.json()}catch{}if(!e.ok||!t.ok)throw new Error(t.message||"Gerade nicht erreichbar. Bitte sp\xE4ter erneut versuchen.");return t}async function Y0(n,e){let t=n.querySelector("[data-optin]");if(!t)return;let[,i,r,s]=e.split("/");try{if(i==="bestaetigen"){let a=await K0({action:"confirm",token:r||""});t.innerHTML=Vd("ok",a.already?"Bereits best\xE4tigt":"Danke, best\xE4tigt",`<p>Ihre Anmeldung f\xFCr <b>${mt(a.domain)}</b> ist best\xE4tigt. In etwa drei Tagen erhalten Sie die drei wichtigsten Schritte f\xFCr Ihr Ergebnis, eine Woche sp\xE4ter eine letzte kurze E-Mail. Danach ist Schluss.</p><p>Jede E-Mail enth\xE4lt einen Link zum Abmelden.</p>`,Hd)}else if(i==="abmelden"){let a=await K0({action:"unsubscribe",id:r||"",token:s||""});t.innerHTML=Vd("ok","Abgemeldet",`<p>Sie erhalten zu <b>${mt(a.domain)}</b> keine weiteren E-Mails von Nox.</p><p>Wenn Sie es sich anders \xFCberlegen, pr\xFCfen Sie Ihre Domain einfach erneut und bestellen die Tipps neu.</p>`,Hd)}else throw new Error("Dieser Link ist ung\xFCltig.");try{history.replaceState(null,"","#bericht")}catch{}}catch(a){t.innerHTML=Vd("bad",i==="abmelden"?"Abmelden hat nicht geklappt":"Best\xE4tigung nicht m\xF6glich",`<p>${mt(a.message)}</p>${i==="abmelden"?'<p>Schreiben Sie uns an <a class="ulink" href="mailto:info@noxsecure.com?subject=Abmelden">info@noxsecure.com</a>, dann tragen wir Sie von Hand aus.</p>':""}`,Hd)}}var s1,a1,q0,Z0,Vd,Hd,j0=ve(()=>{Oc();s1="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-report",a1=`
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
`,q0=!1;Z0=()=>(o1(),'<section class="sec" style="padding-top:clamp(36px,5vw,64px)"><div class="wrap"><div class="phead" style="text-align:left;margin:0 0 22px"><div class="pk"><i class="sq"></i><b>Tipps zum Ergebnis</b></div></div><div data-optin><div class="ob-box"><p>Wird geladen \u2026</p></div></div></div></section>'),Vd=(n,e,t,i)=>`<div class="ob-box"><div class="ob-st ${n}"><i></i>${n==="ok"?"Erledigt":n==="bad"?"Nicht m\xF6glich":"Bitte warten"}</div><h2>${e}</h2>${t}${i?`<div class="acts">${i}</div>`:""}</div>`,Hd='<a class="btn btn--g" href="#check">Domain pr\xFCfen</a>'});var J0,Q0=ve(()=>{J0=(()=>{let n=c=>String(c??"").replace(/[&<>"']/g,l=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[l]),e=`
.sx{border:1px solid rgba(11,13,14,.14);background:#fff;text-align:left;color:#0b0d0e;width:100%;overflow:hidden}
.sx-h{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:14px 18px;border-bottom:1px solid rgba(11,13,14,.1);font-size:14px}
.sx-h b{font-weight:600;overflow-wrap:anywhere}.sx-h span{color:#636a72;font-variant-numeric:tabular-nums;white-space:nowrap}
.sx-g{position:relative;height:250px;background:#fafaf9;border-bottom:1px solid rgba(11,13,14,.1);transition:height .7s cubic-bezier(.22,.8,.24,1)}
.sx-g canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sx-l{height:186px;overflow:hidden;position:relative;padding:0 18px;-webkit-mask-image:linear-gradient(transparent,#000 34%);mask-image:linear-gradient(transparent,#000 34%);transition:height .7s cubic-bezier(.22,.8,.24,1)}
.sx-l ol{list-style:none;margin:0;padding:0 0 12px;position:absolute;left:18px;right:18px;bottom:0}
.sx-l li{display:grid;grid-template-columns:74px minmax(0,1fr) auto;gap:12px;font-size:13px;line-height:1.35;padding:4px 0;animation:sxin .28s both}
.sx-l li i{font-style:normal;color:#636a72}.sx-l li b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sx-l li em{font-style:normal;color:#9aa0a8;max-width:210px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right}
.sx-l li.ok em{color:#0b0d0e}
@keyframes sxin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.sx.end .sx-g{height:96px}.sx.end .sx-l{height:0}
.sx-m{display:grid;gap:14px;padding:22px 18px 20px;border-top:1px solid rgba(11,13,14,.1);animation:sxin .6s .25s both}
.sx-m h3{font-size:24px;line-height:1.15;letter-spacing:-.03em;font-weight:500;margin:0}.sx-m p{margin:0;font-size:15px;line-height:1.55;color:#3a4046;overflow-wrap:anywhere}
.sx-m .sx-e{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}
.sx-m input[type=email]{width:100%;min-width:0;height:50px;padding:0 14px;font:inherit;font-size:16px;color:#0b0d0e;background:#fff;border:1px solid rgba(11,13,14,.2);border-radius:0;-webkit-appearance:none;appearance:none}
.sx-m input[type=email]:focus{outline:none;border-color:#0b0d0e;box-shadow:0 0 0 3px rgba(11,13,14,.08)}
.sx-m .btn{height:50px;justify-content:center}.sx-m .btn[disabled]{opacity:.55;pointer-events:none}
.sx-c{display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;font-size:14px;line-height:1.5;color:#3a4046;cursor:pointer}
.sx-c input{-webkit-appearance:none;appearance:none;width:20px;height:20px;margin:1px 0 0;border:1px solid rgba(11,13,14,.25);border-radius:0;background:#fff;display:grid;place-items:center;cursor:pointer}
.sx-c input:focus-visible{outline:2px solid #0b0d0e;outline-offset:2px}.sx-c input:checked{background:#0b0d0e;border-color:#0b0d0e}
.sx-c input:checked::after{content:"";width:10px;height:5px;border:solid #fff;border-width:0 0 2px 2px;transform:translateY(-1px) rotate(-45deg)}
.sx-c small{display:block;color:#636a72;font-size:12.5px;margin-top:3px}
.sx-m .sx-err{color:#b42323;font-size:14px}.sx-m .sx-s{font-size:13px;color:#636a72}.sx-m .sx-s a{color:#0b0d0e;text-decoration:underline;text-underline-offset:2px}
.sx-ok{position:relative;width:36px;height:36px;background:#17703f}.sx-ok::after{content:"";position:absolute;left:13px;top:8px;width:8px;height:15px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.sx-m .btn--g{justify-self:start}
@media(max-width:600px){.sx-g{height:220px}.sx-m .sx-e{grid-template-columns:minmax(0,1fr)}.sx-l li{grid-template-columns:62px minmax(0,1fr) auto;gap:8px}.sx-l li em{max-width:110px}}
@media(prefers-reduced-motion:reduce){.sx-l li,.sx-m{animation:none}.sx-g,.sx-l{transition:none}}`,t=["default","selector1","selector2","google","k1","k2","s1","s2","mail","dkim","mxvault","hostpoint","sig1","smtp","zoho","protonmail"],i=["DNS","E-Mail-Eintr\xE4ge","Webserver","Zertifikatsregister"],r=(c,l)=>c+Math.random()*(l-c),s=c=>new Promise(l=>setTimeout(l,c)),a=c=>[[0,"NS",c,420,"ns"],[0,"A",c,90],[0,"AAAA",c,70],[0,"DNSKEY",c,260],[0,"CAA",c,80],[0,"CNAME",`www.${c}`,60],[0,"A",`www.${c}`,520],[1,"MX",c,380,"mx"],[1,"TXT",c,110],[1,"TXT",`_dmarc.${c}`,460],[1,"TXT",`_mta-sts.${c}`,70],[1,"TXT",`_smtp._tls.${c}`,300],[2,"HTTPS",c,640],[2,"HTTP",c,130],...t.map((l,h)=>[1,"DKIM",`${l}._domainkey.${c}`,h===6?340:h===15?480:r(24,70)]),[2,"HTTPS",`www.${c}`,180],[2,"HTTPS",`${c}/.well-known/security.txt`,420],[3,"CT-Log",`Zertifikate f\xFCr ${c}`,900,"issuer"]];function o(c,l){let h=c.getContext("2d"),u={on:[0,0,0,0],packets:[],cells:[],n:0,end:0,stop:!1,W:0,H:0},d=()=>{let y=c.getBoundingClientRect(),b=Math.min(devicePixelRatio||1,2);u.W=y.width,u.H=y.height,c.width=Math.round(y.width*b),c.height=Math.round(y.height*b),h.setTransform(b,0,0,b,0,0)},f="500 12px Inter,system-ui,sans-serif",g=()=>{let y=u.W<520,b=30,M=(u.H-60)/3;return{m:y,x0:y?26:44,x1:u.W*(y?.34:.36),y:E=>b+E*M,x2:u.W*(y?.72:.7),cy:u.H/2}},x=(y,b)=>{let M=0,E=y.slice(1).map((T,v)=>{let _=Math.hypot(T[0]-y[v][0],T[1]-y[v][1]);return M+=_,_}),C=b*M;for(let T=0;T<E.length;T++){if(C<=E[T]||T===E.length-1){let v=E[T]?Math.min(1,C/E[T]):0;return[y[T][0]+(y[T+1][0]-y[T][0])*v,y[T][1]+(y[T+1][1]-y[T][1])*v]}C-=E[T]}},m=y=>{h.beginPath(),y.forEach((b,M)=>M?h.lineTo(b[0],b[1]):h.moveTo(b[0],b[1])),h.stroke()},p=0;function w(y){if(u.stop||!c.isConnected)return;let b=Math.min(50,y-p||16);p=y;let M=c.getBoundingClientRect();(Math.abs(M.width-u.W)>.5||Math.abs(M.height-u.H)>.5)&&d();let{W:E,H:C}=u;h.clearRect(0,0,E,C);let T=g(),v=Math.max(0,1-u.end*2);u.end&&(u.end=Math.min(1,u.end+b/700));let _=T.x0+(T.x1-T.x0)*.5,R=Q=>[[T.x0,T.cy],[_,T.cy],[_,T.y(Q)],[T.x1,T.y(Q)]];h.globalAlpha=v,h.font=f,h.textBaseline="middle";let k=Q=>{let le=h.measureText(i[Q]).width,Me=T.x1+14+le+10,je=Math.max(Me+8,T.x2-26);if(T.m){let Oe=T.x2-7;return[[Math.min(Me,Oe),T.y(Q)],[Oe,T.y(Q)],[Oe,T.cy]]}return[[Me,T.y(Q)],[je,T.y(Q)],[je,T.cy],[T.x2-8,T.cy]]};i.forEach((Q,le)=>{u.on[le]=Math.max(0,u.on[le]-b/900),h.lineWidth=1,h.strokeStyle=`rgba(11,13,14,${.12+u.on[le]*.35})`,m(R(le)),T.m||m(k(le));let Me=4+u.on[le]*2.5;h.fillStyle=u.on[le]>.05?"#0b0d0e":"#b9bdc2",h.fillRect(T.x1-Me,T.y(le)-Me,Me*2,Me*2),h.fillStyle=u.on[le]>.05?"#0b0d0e":"#737a82",h.fillText(Q,T.x1+14,T.y(le)+.5)});let L=9+Math.sin(y/420)*1.2;h.fillStyle="#0b0d0e",h.fillRect(T.x0-L,T.cy-L,L*2,L*2),u.packets=u.packets.filter(Q=>{if(Q.t+=b/Q.d,Q.t>=1)return Q.b||(u.on[Q.i]=1,u.packets2.push({i:Q.i,t:0,d:r(480,1050),b:1})),!1;let[le,Me]=x(Q.b?k(Q.i):R(Q.i),Q.t);return h.fillStyle=Q.b?"#e5383b":"#0b0d0e",h.fillRect(le-2.5,Me-2.5,5,5),!0}),u.packets.push(...u.packets2.splice(0)),h.globalAlpha=1;let z=u.cells.length||32,I=u.end?1-Math.pow(1-u.end,3):0,F=T.m?4:6,G=Math.ceil(z/F),V=E-T.x2-(T.m?16:30),Z=Math.min(V/F,(C-40)/G,27),te=Math.min((E-36)/z,22);for(let Q=0;Q<z;Q++){let le=u.cells[Q],Me=T.x2+Q%F*Z,je=u.H/2-G*Z/2+Math.floor(Q/F)*Z,Oe=(E-z*te)/2+Q*te,Y=C/2-te/2,j=Me+(Oe-Me)*I,me=je+(Y-je)*I,Ce=Z+(te-Z)*I,ge=Ce-Math.max(2,Ce*.16);if(!le||!le.st){h.strokeStyle="rgba(11,13,14,.16)",h.lineWidth=1,h.strokeRect(j+.5,me+.5,ge-1,ge-1),le&&Math.random()<.01&&(le.v=Math.random());continue}le.st===1?(y>(le.nx||0)&&(le.v=Math.random(),le.nx=y+r(40,150)),h.fillStyle=`rgba(229,56,59,${.15+le.v*.75})`,h.fillRect(j,me,ge,ge*le.v),h.strokeStyle="#0b0d0e",h.strokeRect(j+.5,me+.5,ge-1,ge-1)):(h.fillStyle="#0b0d0e",h.fillRect(j,me,ge,ge))}requestAnimationFrame(w)}return u.packets2=[],d(),requestAnimationFrame(w),u.ask=y=>{l?u.on[y]=1:u.packets.push({i:y,t:0,d:r(260,620)})},u}return async function(l){if(!document.getElementById("sx-css")){let G=document.createElement("style");G.id="sx-css",G.textContent=e,document.head.appendChild(G)}let h=matchMedia("(prefers-reduced-motion: reduce)").matches,u=l.domain,d=h?.35:1,f=async G=>{let V;try{V=await fetch(l.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(G)})}catch{throw new Error("Keine Verbindung zum Pr\xFCfdienst. Bitte die Internetverbindung pr\xFCfen und erneut versuchen.")}let Z=await V.json().catch(()=>({}));if(!V.ok||!Z.ok)throw new Error(Z.message||"Die Pr\xFCfung ist gerade nicht erreichbar. Bitte sp\xE4ter erneut versuchen.");return Z};l.host.innerHTML=`<div class="sx"><div class="sx-h"><b>${n(u)}</b><span data-c>Start</span></div><div class="sx-g" aria-hidden="true"><canvas></canvas></div><div class="sx-l" aria-hidden="true"><ol></ol></div></div>`;let g=l.host.firstElementChild,x=g.querySelector("ol"),m=g.querySelector("[data-c]"),p=o(g.querySelector("canvas"),h),w=document.createElement("p");w.setAttribute("role","status"),w.style.cssText="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)",w.textContent=`${u} wird gepr\xFCft.`,g.append(w),g.scrollIntoView({block:"center",behavior:h?"auto":"smooth"});let y=null,b=null,M=f({step:"scan",domain:u}).then(G=>y=G,G=>b=G),E=(G,V,Z)=>{let te=document.createElement("li");for(te.innerHTML=`<i>${n(G)}</i><b>${n(V)}</b><em>${n(Z)}</em>`,x.append(te);x.children.length>14;)x.firstElementChild.remove();return te},C=(G,V)=>{G.classList.add("ok"),G.lastElementChild.textContent=V},T=a(u),v=[],_=async G=>{for(;v.length;){let[V,Z]=v.shift();C(V,Z&&y.facts?.[Z]||"Antwort"),G&&await s(r(8,G))}};for(let G=0;G<T.length;G++){let[V,Z,te,Q,le]=T[G];if(m.textContent=`Abfrage ${G+1} von ${T.length}`,p.ask(V),v.push([E(Z,te,"l\xE4uft"),le]),await s(Q*r(.75,1.35)*d),b)break;if(y&&v.length>1){let Me=v.pop();await _(0),v.push(Me)}}if(!y&&!b)for(m.textContent="Warte auf Antworten";!y&&!b;)p.ask(Math.floor(r(0,4))),await s(r(160,520));if(await M,b){p.stop=!0,l.host.innerHTML="",l.onFail(b.message);return}await _(28);let R=y.facts?.rules||[],k=R.length;p.cells=R.map(()=>({st:0,v:0}));let L=R.map((G,V)=>V).sort(()=>Math.random()-.5),z=0,I=0;m.textContent=`Abgleich 0 von ${k}`,await s(260*d),await Promise.all(Array.from({length:4},async()=>{for(;I<k;){let G=L[I++],V=p.cells[G];V.st=1;let Z=E("Abgleich",R[G],"rechnet");await s((Math.random()<.2?r(700,1300):r(110,420))*d),V.st=2,C(Z,"fertig"),m.textContent=`Abgleich ${++z} von ${k}`}})),await s(420*d),m.textContent="Fertig",p.end=.001,g.classList.add("end");let F=document.createElement("form");F.className="sx-m",F.noValidate=!0,F.dataset.own="",F.innerHTML=`<h3>Ihr Bericht ist fertig.</h3><p>Wohin d\xFCrfen wir den Sicherheitsbericht f\xFCr <b>${n(y.domain)}</b> senden?</p><div class="sx-e"><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" maxlength="254" aria-label="E-Mail-Adresse"><button class="btn btn--p" type="submit">Bericht als PDF senden</button></div><p class="sx-err" role="alert" hidden></p><label class="sx-c"><input type="checkbox" name="optin"><span>Ja, senden Sie mir zu meinem Ergebnis f\xFCr ${n(y.domain)} in den n\xE4chsten zwei Wochen zwei kurze E-Mails mit den n\xE4chsten Schritten. Ich kann mich jederzeit mit einem Klick abmelden.<small>Freiwillig. Den Bericht erhalten Sie auch ohne H\xE4kchen.</small></span></label><p class="sx-s">Kostenlos, ohne Konto. Mehr in der <a href="/#datenschutz">Datenschutzerkl\xE4rung</a>.</p>`,w.textContent="Pr\xFCfung fertig. Bitte E-Mail-Adresse angeben.",g.append(F),setTimeout(()=>{p.stop=!0},2500),setTimeout(()=>{F.email.focus({preventScroll:!0}),g.scrollIntoView({block:"center",behavior:h?"auto":"smooth"})},h?0:750),F.addEventListener("submit",async G=>{G.preventDefault(),G.stopPropagation();let V=F.querySelector(".sx-err"),Z=F.querySelector("button"),te=F.email.value.trim(),Q=Me=>{V.textContent=Me,V.hidden=!1,Z.disabled=!1,Z.textContent="Bericht als PDF senden",F.email.focus()};if(V.hidden=!0,!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(te))return Q("Bitte eine g\xFCltige E-Mail-Adresse eingeben.");Z.disabled=!0,Z.textContent="Wird gesendet";try{await f({step:"send",id:y.id,email:te,source:l.source,tips:F.optin.checked})}catch(Me){return Q(Me.message)}let le=document.createElement("div");le.className="sx-m",le.setAttribute("role","status"),le.innerHTML=`<span class="sx-ok" aria-hidden="true"></span><h3>Ihr Bericht ist unterwegs.</h3><p>Der Sicherheitsbericht f\xFCr <b>${n(y.domain)}</b> kommt als PDF an <b>${n(te)}</b>.</p><p class="sx-s">Nichts angekommen? Schauen Sie nach ein paar Minuten im Spam-Ordner nach.${F.optin.checked?" F\xFCr die Tipps erhalten Sie eine zweite E-Mail mit einem Link zum Best\xE4tigen.":""}</p><button class="btn btn--g" type="button">Andere Domain pr\xFCfen</button>`,F.replaceWith(le),le.querySelector("button").addEventListener("click",l.onAgain),l.onSent?.(te)})}})()});var q1={};function C1(){if(Ze.done)return`<div class="wrap"><div class="wz-q" style="margin-top:8px"><div class="eyebrow" style="justify-content:center;margin-bottom:16px">Ihre KI-Richtlinie</div><h2 class="h-m">Ihre Richtlinie ist bereit</h2><small>Haltung: ${hv[Ze.a.haltung][0]} \xB7 geschrieben aus Ihren acht Antworten</small></div><div class="dview" data-doc="policy"></div><div style="margin-top:22px">${Vr("Vorlage, keine Rechtsberatung. Lassen Sie den Entwurf vor der Einf\xFChrung von einer Fachperson pr\xFCfen.")}</div></div>`;let n=oo[Ze.i],e=Ze.a[n.k],t=n.multi?e&&e.length:!!e,i=Ze.i===oo.length-1,r;if(n.cards)r=`<div class="wz-cards${t?" has":""}">${n.cards.map(([a,o,c])=>`<button type="button" class="wz-card${e===a?" on":""}" data-wz="opt" data-v="${a}">${st(c)}<span>\u2192 ${o}</span></button>`).join("")}</div>`;else if(n.post){let a=uv();Ze.a.haltung||(Ze.a.haltung=a),r=`<div class="wz-post">${Object.entries(hv).map(([o,[c,l]])=>`<button type="button" class="wz-row${Ze.a.haltung===o?" on":""}" data-wz="opt" data-v="${o}"><b>${c}${o===a?' <span class="tag">Empfohlen</span>':""}</b><ul>${l.map(h=>`<li>${h}</li>`).join("")}</ul></button>`).join("")}</div>`}else r=`<div class="wz-rows${n.multi?" two":""}">${n.rows.map(([a,o,c])=>`<button type="button" class="wz-row${(n.multi?(e||[]).includes(a):e===a)?" on":""}" data-wz="opt" data-v="${a}"><span class="mk${n.multi?" box":""}">${n.multi?"":"\u2192"}</span><span>${o}${c?`<small>${c}</small>`:""}</span></button>`).join("")}</div>`;let s=n.post?`Wir empfehlen eine ${{offen:"offene",ausgewogen:"ausgewogene",streng:"strenge"}[uv()]} Haltung`:n.q;return`<div class="wrap"><div class="wz-top"><span>KI-Richtlinien-Paket</span><button class="wz-x" type="button" data-wz="close" aria-label="Schliessen">\u2715</button></div><div class="wz-meta"><span><b>Schritt ${Ze.i+1}</b> von 8</span><span>noch etwa ${Math.max(1,Math.ceil((8-Ze.i)*.4))} Min.</span></div><div class="wz-bar">${oo.map((a,o)=>`<i class="${o<=Ze.i?"on":""}"></i>`).join("")}</div><div class="wz-q"><h2 class="h-m">${s}</h2>${n.multi?"<small>Mehrfachauswahl m\xF6glich.</small>":""}</div>${r}<div class="wz-foot"><p class="wz-hint">${n.hint}</p><div class="wz-nav"><button class="btn btn--g" type="button" data-wz="back" aria-label="Zur\xFCck"${Ze.i?"":" disabled"}>\u2190</button><button class="btn btn--p" type="button" data-wz="next"${t||n.post?"":" disabled"}>${i?"Richtlinie erstellen":"Weiter"} ${en}</button></div></div></div>`}function P1(n){let e=n.dataset.doc,t=wv(e),i=Ld(t),r=i.length;Mv.set(e,[t,i]);let s=e==="policy"?`<label class="dv-org">Organisation<input type="text" data-org value="${mt(Ze.org||"")}" placeholder="Name Ihrer Organisation" maxlength="60" autocomplete="organization"></label>`:"",a=Ws?`<div class="dv-acts"><button class="btn btn--p" type="button" data-save="${e}">PDF herunterladen</button>${e==="policy"?'<button class="btn btn--g" type="button" data-wz="restart">Neu beginnen</button>':""}</div>`:"",o=`<form class="dv-lock" data-unlock novalidate>${En("lock")}<h3>${r>1?`Noch ${r-1} ${r===2?"Seite":"Seiten"} und das PDF`:"Als PDF herunterladen"}</h3><p>Gesch\xE4ftliche E-Mail angeben, dann sehen Sie alles und laden das PDF herunter.</p><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail"><button class="btn btn--p" type="submit">Freischalten</button><span class="hint">Nur eine E-Mail. Keine Telefonnummer, kein Passwort.</span></form>`;n.innerHTML=`<div class="dv-bar"><div><b>${t.title}</b><small>${r} ${r===1?"Seite":"Seiten"} \xB7 A4 \xB7 PDF</small></div>${s}${a}</div><p class="form-msg dv-msg" hidden></p><div class="dv-pages">${Ws?i.map(c=>kd(c)).join(""):kd(i[0])+o}</div><p class="note gate-note" hidden>Vorschau: Die E-Mail-Adresse wird noch nirgends gespeichert. Die Anbindung folgt mit dem Konto-System.</p>`}function Zc(n){gt("[data-doc]",n).forEach(P1),gt("[data-cover]",n).forEach(e=>{e.firstChild||(e.innerHTML=Ld(wv(e.dataset.cover))[0])}),T0(n)}function jd(){let n=be("#wz");n&&(n.innerHTML=C1(),n.classList.toggle("full",Ze.full&&!Ze.done),document.body.style.overflow=Ze.full&&!Ze.done?"hidden":"",jc(n),Zc(n))}function I1(){if(Ze.full){Ze.full=!1,document.body.style.overflow="";let n=be("#wz");n&&n.classList.remove("full")}}function Or(n){gt('a[href^="#"]',n).forEach(e=>{let t=pi(e.getAttribute("href"));if(t=Jd[t]||t,t==="start"||!On[t]||St(t))return;let i=Av[t];if(i&&St(i[0])){e.setAttribute("href","#"+i[0]),e.innerHTML=e.innerHTML.replace(/Demo buchen|Demo anfragen|Lieber eine Demo/,i[1]);return}let r=Ii(t),s=e.matches(".rcard, .tcard, .iitem, .cell");if(s&&!r&&!e.matches(".cell")){e.remove();return}if(!s&&e.matches(".more, .btn, .ulink")){e.remove();return}let a=document.createElement(s?"div":"span");if(a.className=e.className+" off"+(r?" soon":""),a.innerHTML=e.innerHTML,gt(".more",a).forEach(o=>o.remove()),r){let o=be(".tag",a),c=be("b",a);o?o.textContent="Bald":(e.matches(".iitem")&&c?c:a).insertAdjacentHTML("beforeend",' <span class="tag">Bald</span>')}e.replaceWith(a)})}function $s(n,e=!0){if(n=Jd[n]||n,/^bericht\/(bestaetigen\/[A-Za-z0-9_-]{20,80}|abmelden\/[0-9a-f-]{36}\/[0-9a-f]{40})$/.test(n)?(Us=n,n="bericht",Hs=""):n==="bericht"&&!Us&&(n="check"),/^ergebnis\//.test(n)&&(n="ergebnis"),/^login\/[A-Za-z0-9_-]{20,}$/.test(n)&&(B1(n.slice(6)),n="login"),n==="login"&&Gr()||n==="konto"){if(Gr()){Ur();return}n="login"}if(n==="blog"){location.href="/blog/";return}if(n==="pruefen"){location.href="/pruefen/";return}{let i=/^([^?]+)\?(.*)$/.exec(n);if(i){let r=new URLSearchParams(i[2]).get("d");r&&(Di=r.trim().replace(/^https?:\/\//,"").replace(/\/.*$/,"").slice(0,120)),n=Jd[i[1]]||i[1]}}if(n!=="start"&&!On[n]&&(n="start"),n!=="start"&&n!=="ergebnis"&&n!=="bericht"&&!St(n)&&(n=k1(n)),n===Hs){let i=Di&&be(`[data-page="${n}"] [data-scanbox]`);i&&nf(i,Di),Di="",e&&scrollTo({top:0,behavior:Wc?"auto":"smooth"});return}Hs=n,Kc=performance.now()+800,($r||Wr.classList.contains("show"))&&mi();let t=n==="start"?Yc:dv.querySelector(`[data-page="${n}"]`);if(t||(t=document.createElement("div"),t.dataset.page=n,t.innerHTML=l1(On[n](),n),Or(t),dv.appendChild(t)),gt("[data-page]").forEach(i=>i.hidden=i!==t),Qd.hidden=D1.has(n),jc(t),I1(),n==="ki-richtlinie"?jd():Zc(t),gt(".nav-links>*").forEach(i=>i.classList.toggle("cur",i.dataset.menu?Tn[n]===i.dataset.menu:i.getAttribute("href")==="#"+n)),Gc){let i=be('select[name="plan"]',t);i&&(i.value=Gc),Gc=""}if(Di){let i=be("[data-scanbox]",t),r=be('input[name="domain"]',t);i?nf(i,Di):r&&(r.value=Di,r.form&&"steps"in r.form.dataset&&Rv(r.form)),Di=""}if(n==="bericht"&&Us&&(Y0(t,Us),Us=Us.replace(/\/.*$/,"/x")),n==="login"&&!Gs&&!/^#login\/./.test(location.hash)){let i=Cv();i&&be("form[data-login]",t)&&Pv(be("[data-auth]",t),i.poll,i.email,i.started)}document.body.classList.toggle("is-auth",n==="login"),gt('a.btn[href="#login"]').forEach(i=>i.textContent=Gr()?"Dashboard":"Login"),l0("/#"+(n==="ergebnis"?"ergebnis":n)),e&&scrollTo(0,0),ef(t),ef(Qd)}function Tv(n){mi();try{pi(location.hash)!==n&&history.pushState(null,"","#"+n)}catch{}$s(n)}function Rv(n){let e=be('[data-step="1"]',n),t=be('[data-step="2"]',n),i=(be("input",e).value||"").trim().replace(/^https?:\/\//,"").replace(/\/.*$/,"");i&&(e.hidden=!0,t.hidden=!1,qc(n,2),be("[data-sum]",t).textContent=i,be("input",t).focus({preventScroll:!0}))}async function z1(n){let e=n.closest("[data-page]")?.dataset.page||"start",t=new FormData(n),i=[];for(let[a,o]of t.entries())!["email","msg","topic","hp"].includes(a)&&typeof o=="string"&&o.trim()&&i.push(`${a}: ${o.trim()}`);let r=t.get("topic")||{anfrage:"Anfrage",partner:"Partner werden"}[e]||`Formular \xAB${e}\xBB`,s=[t.get("msg")||"",...i].filter(Boolean).join(`
`)||"(ohne Nachricht)";qs(n,!0,"Wird gesendet \u2026");try{await sr({action:"contact",email:n.email.value.trim(),topic:r,message:s,page:e,hp:t.get("hp")||""}),n.reset(),Xs(n,"Danke, das ist angekommen. Wir melden uns per E-Mail.")}catch(a){Xs(n,a.message,!0)}finally{qs(n,!1)}}function Pv(n,e,t,i=Date.now()){try{localStorage.setItem("nox-poll",JSON.stringify({poll:e,email:t,started:i}))}catch{}n.innerHTML=`${Os}<h1>Link ist unterwegs.</h1><p>Wir haben einen Link und einen Code an <b>${mt(t)}</b> geschickt. Zwei Wege, gleich gut:</p>
    <form class="form au-codeform" novalidate data-code><label>Code aus der E-Mail<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="7" placeholder="000000" required></label><button class="btn btn--p" type="submit" style="width:100%">Anmelden</button><p class="form-msg" hidden></p></form>
    <p class="au-or"><span>oder</span></p>
    <p class="au-wait"><i></i>Link auf dem Handy \xF6ffnen und best\xE4tigen. Diese Seite meldet Sie dann von selbst an.</p>
    <p class="au-alt"><button class="ulink" type="button" data-relogin>Andere E-Mail-Adresse verwenden</button></p>`;let r=be("form",n),s=r.code;s.addEventListener("input",()=>{s.value=s.value.replace(/\D/g,"").slice(0,6),s.value.length===6&&r.requestSubmit()}),r.addEventListener("submit",async o=>{if(o.preventDefault(),o.stopPropagation(),s.value.length!==6){s.focus();return}qs(r,!0,"Wird gepr\xFCft \u2026");try{let c=await sr({action:"code",poll:e,code:s.value});rr(),tf(c.session),Ur()}catch(c){Xs(r,c.code==="auth"?"Zu viele Versuche oder abgelaufen. Fordern Sie einen neuen Link an.":"Dieser Code stimmt nicht. Bitte noch einmal pr\xFCfen.",!0),s.select()}finally{qs(r,!1)}},!0),be("[data-relogin]",n).addEventListener("click",()=>{rr(),n.closest("[data-page]").remove(),Hs=null,$s("login")}),setTimeout(()=>s.focus({preventScroll:!0}),50);let a=async()=>{if(Gr()){rr(),Ur();return}if(Date.now()-i>16*6e4){rr(),be(".au-wait",n).textContent="Der Link ist abgelaufen. Fordern Sie einen neuen an.";return}try{let o=await sr({action:"poll",poll:e});if(o.session){rr(),tf(o.session),Ur();return}}catch(o){if(o.code==="closed"){if(await new Promise(c=>setTimeout(c,1200)),rr(),Gr()){Ur();return}n.innerHTML=`${Os}<h1>Abgebrochen.</h1><p>Die Anmeldung wurde auf dem anderen Ger\xE4t abgebrochen oder dort abgeschlossen. Hier ist niemand angemeldet.</p><button class="btn btn--p" type="button" data-relogin>Neuen Link anfordern</button>`,be("[data-relogin]",n).addEventListener("click",()=>{n.closest("[data-page]").remove(),Hs=null,$s("login")});return}if(o.code==="auth"){Gr()&&(rr(),Ur());return}}Gs=setTimeout(a,document.hidden?6e3:2500)};clearTimeout(Gs),Gs=setTimeout(a,2500)}async function U1(n){qs(n,!0,"Link wird gesendet \u2026");try{let e=n.email.value.trim(),t=await sr({action:"login",email:e,hp:n.hp?.value||""});if(t.mail===!1||!t.poll){Xs(n,"Der Versand von Login-Links ist gerade gest\xF6rt. Bitte versuchen Sie es in K\xFCrze erneut.",!0);return}Pv(n.closest("[data-auth]"),t.poll,e)}catch(e){Xs(n,e.code==="rate"?"Zu viele Versuche in kurzer Zeit. Bitte in 10 Minuten erneut versuchen.":e.message,!0)}finally{qs(n,!1)}}async function B1(n){try{history.replaceState(null,"","#login")}catch{}let e=()=>be('[data-page="login"] [data-auth]'),t;try{t=await sr({action:"peek",token:n})}catch{let a=e(),o=a&&be("form",a);o&&Xs(o,"Dieser Link ist abgelaufen oder wurde schon benutzt. Fordern Sie einfach einen neuen an.",!0);return}let i=e();if(!i)return;let r=async()=>{let a=await sr({action:"confirm",token:n,here:!0});rr(),tf(a.session),Ur()};if(Cv()){try{await r()}catch{}return}i.innerHTML=t.waiting?`${Os}<h1>Anmeldung best\xE4tigen</h1><p>F\xFCr <b>${mt(t.email)}</b> wartet eine Anmeldung auf <b>${mt(t.device||"einem anderen Ger\xE4t")}</b>. Best\xE4tigen Sie nur, wenn Sie das selbst gestartet haben.</p><div class="au-acts"><button class="btn btn--p" type="button" data-ok>Best\xE4tigen</button><button class="btn btn--g" type="button" data-no>Abbrechen</button></div><p class="au-alt"><button class="ulink" type="button" data-here>Stattdessen auf diesem Ger\xE4t anmelden</button></p><p class="form-msg" hidden></p>`:`${Os}<h1>Anmelden</h1><p>Mit <b>${mt(t.email)}</b> bei Nox anmelden?</p><div class="au-acts"><button class="btn btn--p" type="button" data-here>Anmelden</button></div><p class="form-msg" hidden></p>`;let s=a=>{let o=be(".form-msg",i);o.textContent=a,o.hidden=!1,o.classList.add("bad")};be("[data-here]",i)?.addEventListener("click",async()=>{try{await r()}catch{s("Dieser Link ist abgelaufen. Fordern Sie einen neuen an.")}}),be("[data-no]",i)?.addEventListener("click",async()=>{try{await sr({action:"cancel",token:n})}catch{}i.innerHTML=`${Os}<h1>Abgebrochen.</h1><p>Es wurde niemand angemeldet, und der Link ist jetzt ung\xFCltig.</p><a class="btn btn--g" href="#start">Zur Startseite</a>`}),be("[data-ok]",i)?.addEventListener("click",async a=>{a.currentTarget.disabled=!0;try{await sr({action:"confirm",token:n,here:!1}),i.innerHTML=`${Os}<h1>Best\xE4tigt.</h1><p>Das andere Ger\xE4t \xF6ffnet jetzt das Dashboard. Sie k\xF6nnen dieses Fenster schliessen.</p>`}catch{s("Dieser Link ist abgelaufen. Starten Sie die Anmeldung neu.")}})}function nf(n,e){let t=be("form[data-scan]",n);t&&(t.domain.value=Iv(e),t.domain.value?Dv(t):(n.scrollIntoView({block:"center",behavior:Wc?"auto":"smooth"}),t.domain.focus({preventScroll:!0})))}function Dv(n){let e=n.closest("[data-scanbox]"),t=be(".sc-err",n),i=Iv(n.domain.value),r=a=>{t.textContent=a,t.hidden=!1,n.domain.focus()};if(t.hidden=!0,!V1(i)){r("Bitte eine g\xFCltige Domain eingeben, zum Beispiel firma.ch.");return}n.domain.value=i,n.hidden=!0;let s=document.createElement("div");e.append(s),J0({host:s,domain:i,source:e.dataset.focus==="mail"?"mail-check":"check",endpoint:O1,onFail:a=>{s.remove(),n.hidden=!1,r(a)},onAgain:()=>{e.innerHTML=Jc(),be("input",e).focus()},onSent:()=>{Ws=!0;try{localStorage.setItem("nox-lead","1")}catch{}jc()}})}function pv(n){if($r===n)return;$r=n,Lv(),Bs.innerHTML=X1[n](),Or(Bs),Bs.classList.remove("fadein"),Bs.offsetWidth,Bs.classList.add("fadein"),ar.classList.add("show"),ar.setAttribute("aria-hidden","false"),af.classList.add("show"),An.classList.add("open");let e=innerHeight-An.getBoundingClientRect().bottom,t=Bs.offsetHeight;ar.classList.toggle("tall",t>e),ar.style.height=Math.min(t,e)+"px",gt("[data-menu]",An).forEach(i=>{let r=i.dataset.menu===n;i.classList.toggle("on",r),i.setAttribute("aria-expanded",r)})}function mi(){$r=null,ar.style.height="0px",ar.classList.remove("show","tall"),ar.setAttribute("aria-hidden","true"),af.classList.remove("show"),Wr.classList.remove("show"),An.classList.remove("open"),rf.setAttribute("aria-expanded","false"),document.body.style.overflow="",gt("[data-menu]",An).forEach(n=>{n.classList.remove("on"),n.setAttribute("aria-expanded","false")})}var be,gt,uo,Zd,Wc,En,en,sf,Bn,st,$c,ev,or,lo,Qt,l1,ro,c1,Qn,h1,mv,tv,u1,d1,f1,Gd,p1,dn,rt,Fe,kt,Hc,ae,co,Vr,gv,Xc,so,m1,g1,Br,Vs,ho,Hr,fi,nv,v1,ao,iv,Qa,rv,b1,x1,Yd,sv,_1,y1,S1,av,w1,M1,vv,bv,E1,xv,ov,lv,Wd,A1,$d,Xd,cv,T1,R1,qd,_v,yv,Sv,On,oo,hv,Ze,uv,wv,Mv,Jd,D1,Tn,dv,Yc,Qd,Hs,Di,Gc,Ws,jc,Ev,ef,L1,Av,k1,Us,pi,N1,qc,F1,fv,sr,Xs,qs,Ur,Gr,tf,Gs,Cv,rr,Os,O1,Iv,V1,Jc,An,ar,Bs,af,Wr,rf,H1,G1,eo,to,no,of,W1,$1,X1,$r,Kd,Kc,Lv,io,di,ir,zr,kv=ve(()=>{Zg();jg();t0();i0();c0();b0();Nd();X0();Oc();j0();Q0();document.head.insertAdjacentHTML("beforeend",`<style>${E0}${H0}</style>`);be=(n,e=document)=>e.querySelector(n),gt=(n,e=document)=>[...e.querySelectorAll(n)],uo=typeof window<"u"&&window.NOX_SHELL===!0,Zd=uo?"/img/":"img/",Wc=matchMedia("(prefers-reduced-motion: reduce)").matches,En=e0,en='<span class="ar">\u2192</span>',sf='<svg viewBox="0 0 97.7 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg>',Bn=(n,e)=>`<a class="more" href="#${n}">${e} ${en}</a>`,st=(n,e="",t=!1)=>`<div class="ph photo${t?" dk":""}"><img src="${Zd}${n}.jpg" alt="${e}" loading="lazy" decoding="async"></div>`,$c=["servers","cables","laptop","desk","binders","library","boardroom","report","vault","towers","devs","valley","corridor","stairs","rain","switch","antenna","pier","tunnel","notebook","archive","atrium","lake"],ev=["office1","office2","atrium","corridor","lake","valley","alps","rain","stairs","pier"],or=n=>{let e=7;for(let t of String(n))e=e*31+t.charCodeAt(0)>>>0;return e},lo=(n,e=0)=>$c[(or(n)+e*5)%$c.length],Qt=n=>st(ev[or(n)%ev.length]),l1=(n,e)=>{let t=new Set,i=0;return n.replace(/<img src="img\/([a-z0-9]+)\.jpg" alt="[^"]*"/g,(r,s)=>{if(!t.has(s))return t.add(s),r;let a=s;for(;t.has(a)&&i<80;)a=$c[(or(e)+i++*7)%$c.length];return t.add(a),`<img src="img/${a}.jpg" alt=""`})},ro=Object.fromEntries(Wt.map(n=>[n.id,n])),c1=Object.fromEntries(ui.map(n=>[n.id,n])),Qn={};Wt.forEach(n=>n.subs.forEach(e=>Qn[e[0]]={p:n,f:e}));h1=Object.fromEntries(Pi.map(n=>[n[0],n])),mv=n=>ro[n]?[ro[n].icon,ro[n].h,ro[n].tag,n]:Qn[n]?[Qn[n].p.icon,Qn[n].f[1],Qn[n].f[3],n]:null,tv=(n,e,t=74)=>`<div class="ring" style="width:${t}px;height:${t}px;font-size:${t*.38}px"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" fill="none" stroke="#ececea" stroke-width="3"/><circle cx="18" cy="18" r="16" fill="none" stroke="#0b0d0e" stroke-width="3" stroke-dasharray="${n} 100" pathLength="100"/></svg>${e}</div>`,u1=[["Netzwerk",88],["Web-Anwendung",74],["E-Mail",61,"var(--warn)"],["DNS",92],["Verschl\xFCsselung",85],["Reputation",96]],d1=()=>`<div class="rows">${u1.map(([n,e,t])=>`<div class="row"><span>${n}</span><i style="--v:${e}%${t?`;--c:${t}`:""}"></i><b>${e}</b></div>`).join("")}</div>`,f1=[["h","HOCH","Veralteter VPN-Dienst erreichbar","vpn.arvenwerk.ch \xB7 bekannte Schwachstelle in der erkannten Version. Behebung: Update einspielen, Zugang einschr\xE4nken."],["m","MITTEL","DMARC-Richtlinie nicht durchgesetzt","arvenwerk.ch \xB7 Richtlinie steht auf \xABnone\xBB. Behebung: schrittweise auf \xABquarantine\xBB, dann \xABreject\xBB."],["m","MITTEL","TLS 1.0 noch aktiv","mail.arvenwerk.ch \xB7 veraltetes Protokoll wird angeboten. Behebung: TLS 1.0 und 1.1 abschalten."],["l","TIEF","security.txt fehlt","www.arvenwerk.ch \xB7 keine Kontaktstelle f\xFCr Sicherheitsmeldungen hinterlegt."]],Gd=(n,e)=>`<table class="mt"><tr>${n.map(t=>`<th>${t}</th>`).join("")}</tr>${e.map(t=>`<tr>${t.map(i=>`<td>${Array.isArray(i)?`<i class="dot" style="--c:var(--${i[0]})"></i>${i[1]}`:i}</td>`).join("")}</tr>`).join("")}</table>`,p1={rating:()=>`<h5>Sicherheits-Zusammenfassung</h5><div class="mcard grade">${tv(81,"B")}<div><b>812 <span style="color:var(--soft);font-weight:400">/ 1000</span></b><small>arvenwerk.ch \xB7 6 Kategorien</small></div></div><div class="mcard"><h6>Teilnoten nach Kategorie</h6>${d1()}</div>`,surface:()=>`<h5>Inventar \xB7 14 Hosts</h5><div class="mcard">${Gd(["Host","Typ","Befunde","Status"],[["www.arvenwerk.ch","Web",2,["ok","in Ordnung"]],["mail.arvenwerk.ch","Mail",1,["warn","pr\xFCfen"]],["vpn.arvenwerk.ch","Fernzugang",3,["accent","dringend"]],["alt.arvenwerk.ch","Web",5,["accent","vergessen?"]],["shop.arvenwerk.ch","Web",0,["ok","in Ordnung"]],["api.arvenwerk.ch","API",1,["warn","pr\xFCfen"]],["beispie1-ag.ch","Nachahmung",1,["accent","Marke"]]])}</div>`,vendor:()=>`<h5>Lieferanten nach Bedeutung</h5><div class="mcard"><h6>Note \xD7 Bedeutung f\xFCrs Gesch\xE4ft \xB7 29 Lieferanten</h6><div class="heat"><span class="h"></span><span class="h">KRITISCH</span><span class="h">WICHTIG</span><span class="h">STANDARD</span>${[["A",1,3,6,"rgba(31,157,87,.16)"],["B",2,4,5,"rgba(31,157,87,.08)"],["C",0,3,2,"rgba(224,161,27,.16)"],["D",1,0,1,"rgba(229,56,59,.14)"],["F",1,0,0,"rgba(229,56,59,.3)"]].map(([n,e,t,i,r])=>`<em>Note ${n}</em>${[e,t,i].map(s=>`<span style="background:${s?r:"var(--bg2)"}">${s||"\u2013"}</span>`).join("")}`).join("")}</div></div><div class="ev"><time>Heute</time><span><b>Zahlungsdienstleister</b> \xB7 Note D bei Bedeutung \xABkritisch\xBB</span></div>`,monitor:()=>'<h5>Verlauf \xB7 90 Tage</h5><div class="mcard"><h6>Punktzahl arvenwerk.ch</h6><svg class="spark" viewBox="0 0 300 84" preserveAspectRatio="none"><path d="M0 60 L30 58 60 62 90 44 120 46 150 40 165 66 180 64 210 38 240 30 270 26 300 22 V84 H0Z" fill="rgba(11,13,14,.05)"/><path d="M0 60 L30 58 60 62 90 44 120 46 150 40 165 66 180 64 210 38 240 30 270 26 300 22" fill="none" stroke="#0b0d0e" stroke-width="1.5" vector-effect="non-scaling-stroke"/><circle cx="165" cy="66" r="3.5" fill="#e5383b"/></svg></div><div><div class="ev"><time>Heute</time><span>Zertifikat von <b>shop.</b> l\xE4uft in 14 Tagen ab</span></div><div class="ev"><time>Gestern</time><span>Neuer Host entdeckt: <b>stage.arvenwerk.ch</b></span></div><div class="ev"><time>\u221231 T.</time><span style="color:var(--accent)">Note von B auf C gefallen</span></div></div>',report:()=>`<h5>Vollbericht \xB7 11 Befunde</h5><div class="mcard">${f1.map(([n,e,t])=>`<div class="ev" style="align-items:center"><span class="sev ${n}">${e}</span><span>${t}</span></div>`).join("")}</div><div class="mcard"><h6>N\xE4chster Schritt</h6><span style="color:var(--muted)">VPN-Dienst aktualisieren und Zugang auf bekannte Adressen beschr\xE4nken.</span></div>`,people:()=>`<h5>Genutzte KI-Dienste \xB7 14 erkannt</h5><div class="mcard">${Gd(["Dienst","Nutzer","Daten","Status"],[["KI-Chat (privates Konto)",38,"Kundendaten m\xF6glich",["accent","nicht freigegeben"]],["Code-Assistent",12,"Quellcode",["ok","freigegeben"]],["\xDCbersetzer-Erweiterung",21,"Dokumente",["warn","geduldet"]],["Transkriptions-App",6,"Gespr\xE4che",["accent","nicht freigegeben"]],["Bildgenerator",9,"keine",["ok","freigegeben"]]])}</div><div class="ev"><time>Heute</time><span>Hinweis an <b>38 Mitarbeitende</b>: freigegebene Alternative nutzen</span></div>`,trust:()=>`<h5>Trust Center \xB7 arvenwerk.ch</h5><div class="mcard grade">${tv(81,"B",60)}<div><b>812 <span style="color:var(--soft);font-weight:400">/ 1000</span></b><small>Aussenansicht, t\xE4glich gepr\xFCft</small></div></div><div class="mcard">${Gd(["Nachweis","G\xFCltig bis","Zugang"],[["Sicherheitsrichtlinie","laufend",["ok","\xF6ffentlich"]],["Testbericht 2026","11.2027",["warn","auf Anfrage"]],["Unterauftragnehmer-Liste","laufend",["ok","\xF6ffentlich"]],["Notfallplan","06.2027",["accent","mit NDA"]]])}</div><div class="ev"><time>Heute</time><span>Fragebogen eines <b>Grosskunden</b>: 84 von 96 Antworten vorgeschlagen</span></div>`,flow:()=>`<h5>Regeln \xB7 6 aktiv</h5><div class="mcard">${[["h","HOCH","Befund \u2192 Ticket an IT-Betrieb, Frist 3 Tage"],["m","MITTEL","Befund \u2192 Ticket, Frist 14 Tage"],["l","TIEF","Befund \u2192 Sammelbericht am Monatsende"]].map(([n,e,t])=>`<div class="ev" style="align-items:center"><span class="sev ${n}">${e}</span><span>${t}</span></div>`).join("")}</div><div class="mcard"><h6>Diese Woche</h6><div class="rows"><div class="row"><span>Zugewiesen</span><i style="--v:100%"></i><b>23</b></div><div class="row"><span>Behoben</span><i style="--v:74%;--c:var(--ok)"></i><b>17</b></div><div class="row"><span>Nachgepr\xFCft</span><i style="--v:65%;--c:var(--ok)"></i><b>15</b></div></div></div>`},dn=n=>`<div class="mock"><div class="mock-rail">${sf.replace("<svg",'<svg class="ic lg"')}${Wt.map(e=>En(e.icon,"ic"+(e.id===n?" act":""))).join("")}</div><div class="mock-main"><div class="mock-top">Arvenwerk AG <small>arvenwerk.ch</small></div><div class="mock-body">${p1[n]()}</div></div></div>`,rt=({crumb:n,icon:e,eyebrow:t,kicker:i,h1:r,h1s:s,desc:a,acts:o=[["check","Kostenlos pr\xFCfen","p"],["demo","Demo buchen","g"]],pic:c,split:l,left:h,form:u=""})=>`
${n?`<div class="subbar"><div class="wrap">${n.map(d=>Array.isArray(d)?`<a href="#${d[0]}">${d[1]}</a><span>\u203A</span>`:`<b>${d}</b>`).join("")}<a class="more" href="#methodik">Methodik ${en}</a></div></div>`:""}
<section class="phero${l?" phs":""}${h?" phl":""}"><div class="wrap"><div class="phead">
  ${t?`<div class="pk">${e?En(e):'<i class="sq"></i>'}<b>${t}</b>${i?`<span>${i}</span>`:""}</div>`:""}
  <h1 class="h-l">${r}${s?` <span class="serif">${s}</span>`:""}</h1>${a?`<p class="lead">${a}</p>`:""}${u}
  ${o.length?`<div class="acts">${o.map(([d,f,g])=>`<a class="btn btn--${g}" href="#${d}">${f}</a>`).join("")}</div>`:""}
</div>${c?`<div class="pmedia reveal">${c}</div>`:""}</div></section>`,Fe=(n,e,t="")=>`<div class="shead reveal"><div><div class="eyebrow">${n}</div><h2 class="h-m">${e}</h2></div>${t?`<p>${t}</p>`:"<span></span>"}</div>`,kt=(n,e=3)=>`<div class="grid3${e===2?" c2":e===4?" c4":""} reveal">${n.map(([t,i,r,s,a])=>`<${s?`a href="#${s}"`:"div"} class="cell">${En(t)}<h3>${i}</h3><p>${r}</p>${s?`<span class="more">${a||"Mehr erfahren"} ${en}</span>`:""}</${s?"a":"div"}>`).join("")}</div>`,Hc=n=>`<div class="faq reveal">${n.map(([e,t])=>`<details><summary>${e}</summary><p>${t}</p></details>`).join("")}</div>`,ae=(n,e="sec")=>`<section class="${e}"><div class="wrap">${n}</div></section>`,co=n=>`<div class="adv-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${n.map((e,t)=>`<div class="reveal" style="--d:${t*.08}s"><h3><span>0${t+1}</span></h3><p style="font-size:17px;color:var(--ink)">${e}</p></div>`).join("")}</div>`,Vr=n=>`<p class="note">${n}</p>`,gv=n=>`<ul>${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,Xc='<input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="form-msg" hidden></p>',so=(n="Gesch\xE4ftliche E-Mail")=>`<label>${n}<input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required></label>`,m1='<label>Domain<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required></label>',g1=(n,e,t,i)=>`<div class="gate locked" data-gate><div class="gate-in" inert>${i}</div><form class="gate-card" data-unlock novalidate>${En("lock")}<h3>${n}</h3><p>${e}</p><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail"><button class="btn btn--p" type="submit">${t}</button><span class="hint">Nur eine E-Mail. Keine Telefonnummer, kein Passwort.</span></form></div><p class="note gate-note" hidden>Vorschau: Die E-Mail-Adresse wird noch nirgends gespeichert. Die Anbindung folgt mit dem Konto-System.</p>`,Br=()=>be(".strip",Yc).outerHTML.replace(' id="marq"',""),Vs=(n,e)=>`<div class="bcards">${n.map(([t,i,r],s)=>`<div class="bcard reveal" style="--d:${s*.08}s"><div class="bpic">${st(lo(e,s))}<span class="chip">${En(t)}${i}</span></div><h3>${i}</h3><p>${r}</p></div>`).join("")}</div>`,ho=n=>{let e=c1[n];return`<div class="scn reveal"><div class="scn-l">${st(e.photo,"",!0)}<b>${e.name}</b></div><div class="scn-r"><p>${e.card}</p><div class="scn-f"><div><b>Anwendungsfall</b><span>${e.name}</span></div>${Bn(e.id,"L\xF6sung ansehen")}</div></div></div>`},Hr=(n,e,t,i,r)=>`<div class="caprow reveal"><div><h2 class="h-m">${n}${e?` <span>${e}</span>`:""}</h2>${t}${i}</div><div class="cappic">${r}</div></div>`,fi=n=>`<div class="rcards">${n.map(([e,t,i,r,s],a)=>`<a class="rcard reveal" style="--d:${a%3*.08}s" href="#${e}"><div class="rpic">${st(r)}</div><span class="tag">${t}</span><h3>${i}</h3><span class="more">${s||"\xD6ffnen"} ${en}</span></a>`).join("")}</div>`,nv=[["methodik","Methodik","So entsteht eine Note: Skala, Kategorien, Pr\xFCftiefe.","binders"],["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],["vorlagen","Vorlagen","NDA, Fragebogen und Meldeplan zum Herunterladen.","notebook"],["ki-richtlinie","Generator","In acht Fragen zur eigenen KI-Richtlinie.","laptop"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","library"],["leitfaden","Leitfaden","Ein Lieferanten-Programm Schritt f\xFCr Schritt aufbauen.","archive"],["check","Kostenlos","Der Sicherheitsbericht f\xFCr Ihre Domain, als PDF per E-Mail.","switch"]],v1=(n="")=>fi([0,1,2].map(e=>nv[(or(n)+e*2)%nv.length])),ao=(n="")=>ae(Fe("Ressourcen",["Mehr dazu","Zum Weiterlesen","Als N\xE4chstes","Passend dazu"][or(n)%4])+v1(n),"sec rule"),iv=[["Stufe 1","\xD6ffentliche Quellen","DNS-Eintr\xE4ge, Zertifikats-Protokolle und andere frei zug\xE4ngliche Verzeichnisse. Es wird keine Anfrage an Ihre Systeme gestellt.","Ohne Freigabe"],["Stufe 2","Passive Pr\xFCfung","Gew\xF6hnliche Anfragen, wie sie auch ein Browser oder ein Mail-Server stellt. Grundlage der Gratis-Note.","Ohne Freigabe"],["Stufe 3","Aktive Erkennung","Gezielte Suche nach erreichbaren Diensten und bekannten Schwachstellen. Erst nach Verifizierung der Domain.","Nach Verifizierung"],["Stufe 4","Best\xE4tigung","Ein Verdacht wird belegt, ohne die L\xFCcke auszunutzen und ohne Daten abzurufen. Nur mit signierter Freigabe.","Signierte Freigabe"],["Stufe 5","Begleitete Pr\xFCfung","Vertiefte Pr\xFCfung zusammen mit Spezialistinnen und Spezialisten, nach Vertrag und in einem festen Zeitfenster.","Vertrag"]],Qa=n=>`<dl class="dl reveal">${n.map(([e,t,i,r])=>`<div><dt>${r?`<span class="mono" style="display:block;margin-bottom:4px">${r}</span>`:""}${e}</dt><dd>${t}</dd>${i?`<span class="tag">${i}</span>`:"<span></span>"}</div>`).join("")}</dl>`,rv=()=>`<div class="scale reveal">${[["A","900\u20131000","Sehr gut"],["B","800\u2013899","Gut"],["C","700\u2013799","Befriedigend"],["D","600\u2013699","Schwach"],["E","500\u2013599","Kritisch"],["F","0\u2013499","Akut"]].map(([n,e,t])=>`<div><b>${n}</b><span>${e}</span><small>${t}</small></div>`).join("")}</div>`,b1=Vr("Diese Seite ist eine Einordnung und keine Rechtsberatung. Welche Pflichten f\xFCr Ihr Unternehmen gelten, kl\xE4rt eine Fachperson."),x1=n=>rt({crumb:[["plattform","Plattform"],n.h],icon:n.icon,eyebrow:n.name,kicker:n.subs.slice(0,3).map(e=>e[1]).join(" \xB7 "),h1:n.h1,h1s:n.h1s,desc:n.desc,pic:Qt(n.id)+dn(n.id)})+Br()+ae(Fe("Vorteile",`Drei Gr\xFCnde f\xFCr ${n.name}`,n.tag)+Vs(n.feats,n.id),"sec")+ae(ho(n.scn),"")+ae('<div class="eyebrow reveal">Funktionen</div>'+n.subs.map((e,t)=>Hr(`${e[1]}.`,e[2],`<p>${e[3]}</p>`,Bn(e[0],"Mehr erfahren"),t%2?st(lo(e[0])):Qt(e[0])+dn(e[0]==="monitor"?"monitor":n.id))).join(""),"sec")+ae(Fe("So l\xE4uft es ab",`So startet ${n.name}`)+co(n.steps),"sec rule")+ao(n.id)+ae(Fe("H\xE4ufige Fragen",`Fragen zu ${n.name}`)+Hc(n.faq),"sec rule"),Yd=["check","search","clock"],sv=["search","report","check","clock","layers","flag","shield","bell","monitor","users","lock"],_1=({p:n,f:e})=>{let t=Object.keys(Qn).indexOf(e[0])%3,i=dn(e[0]==="monitor"?"monitor":n.id),r=rt({crumb:[["plattform","Plattform"],[n.id,n.h],e[1]],icon:n.icon,eyebrow:n.name,kicker:e[1],h1:e[1],h1s:e[2],desc:e[3],split:t===1,pic:t===1||t===2?st(lo(e[0],4)):Qt(e[0])+i}),s=ae(t===0?Fe("Was Sie davon haben",`${e[1]} in drei Punkten`)+Vs(e[4].map((a,o)=>[Yd[o],a,""]),e[0]):t===1?`<div class="nsplit reveal"><div class="npic">${Qt(e[0])}${i}</div><div><div class="eyebrow">Im Alltag</div><ol class="nlist">${e[4].map((a,o)=>`<li><span>0${o+1}</span>${a}</li>`).join("")}</ol></div></div>`:Fe("Auf einen Blick",`Das leistet ${e[1]}`)+kt(e[4].map((a,o)=>[Yd[o],a,""])),"sec");return r+(t===1?"":Br())+s+(t===0?ae(Fe("Ablauf",`Mit ${n.name} in drei Schritten`)+co(n.steps),"sec rule"):t===2?ae(ho(n.scn),""):"")+ae(Fe(`Mehr in ${n.name}`,[`Was ${n.name} sonst noch kann`,`Weitere Funktionen von ${n.name}`,`Auch in ${n.name}`][t])+kt(n.subs.filter(a=>a[0]!==e[0]&&St(a[0])).slice(0,6).map(a=>[sv[Object.keys(Qn).indexOf(a[0])%sv.length],a[1],a[2],a[0]])),"sec rule")},y1=n=>rt({crumb:[["loesungen","L\xF6sungen"],n.name],eyebrow:n.name,kicker:"Branche",h1:n.h1,h1s:n.h1s,desc:n.desc,pic:st(n.photo,n.name)})+Br()+ae(Fe("Ausgangslage",`${n.name}: wo es hakt`)+Vs(n.pains,n.id),"sec")+ae(ho(n.id),"")+ae('<div class="eyebrow reveal">So hilft Nox</div>'+Hr("So hilft Nox",`im Bereich ${n.name}.`,gv(n.helps),Bn("beispielbericht","Bericht-Vorschau ansehen"),Qt(n.id)+dn(n.rel[0])),"sec")+ae(Fe("Passende Module",`Der Einstieg f\xFCr ${n.name}`)+kt(n.rel.map(mv)),"sec rule")+ao(n.id),S1=([n,e,t,i,r])=>rt({crumb:[["ressourcen","Ressourcen"],"Compliance",e],eyebrow:"Compliance",kicker:t,h1:e,h1s:or(n)%2?"und was Nox dazu beitr\xE4gt.":"und wo Nox Arbeit abnimmt.",desc:i,split:or(n)%3===0,pic:st(["binders","archive","library","notebook","report","desk"][or(n)%6],"")})+ae(Fe("So hilft Nox",`Drei Beitr\xE4ge zu ${e}`)+kt(r.map((s,a)=>[["report","search","shield"][a],s,""]))+`<div style="margin-top:28px">${b1}</div>`,"sec")+ae('<div class="eyebrow reveal">Im Produkt</div>'+Hr(`${e} belegen,`,"nicht nur ausf\xFCllen.","<p>Frageb\xF6gen, Nachweise und Befunde liegen an einem Ort. So l\xE4sst sich zeigen, was bereits erf\xFCllt ist und wo noch etwas fehlt.</p>",Bn("fragebogen","Fragebogen-Automatisierung"),Qt(n)+dn("vendor")),"sec")+ae(Fe("Passende Funktionen",`Damit arbeiten Sie bei ${e}`)+kt(["fragebogen","sicherheitsprofil","programm"].map(mv)),"sec rule")+ae(Fe("Weitere Rahmenwerke",`Neben ${e}`)+kt(tr.filter(s=>s[0]!==n&&St(s[0])).slice(0,8).map(s=>["flag",s[1],s[2],s[0]]),4),"sec rule"),av=(n,e,t="")=>{let i='<input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail">';return n==="email"?`<form class="pform${t}" novalidate><div class="capture">${i}<button class="btn btn--p" type="submit">${e} ${en}</button></div><span class="hint">Kostenlos. Nur eine E-Mail n\xF6tig.</span>${Xc}</form>`:n!=="search"&&t===""?`<div class="scanbox" data-scanbox>${Jc()}</div>`:n!=="search"?`<form class="pform${t}" novalidate data-scan-jump><div class="capture"><input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required aria-label="Domain"><button class="btn btn--p" type="submit">${e} ${en}</button></div><span class="hint">Der Bericht kommt als PDF per E-Mail. Kostenlos, ohne Konto.</span></form>`:`<form class="pform${t}" novalidate data-steps><div class="fstep" data-step="1"><div class="capture">${n==="search"?'<input type="text" name="q" placeholder="Anbieter oder Domain" required aria-label="Anbieter oder Domain">':'<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required aria-label="Domain">'}<button class="btn btn--p" type="submit">${e} ${en}</button></div><span class="hint">Kostenlos. Gepr\xFCft werden nur \xF6ffentlich sichtbare Daten.</span></div><div class="fstep" data-step="2" hidden><span class="psum">Schritt 2 von 2 \xB7 <b data-sum></b> \xB7 <button class="flink" type="button" data-stepback>\xE4ndern</button></span><div class="capture">${i}<button class="btn btn--p" type="submit">Ergebnis anfordern ${en}</button></div><span class="hint">Wohin d\xFCrfen wir das Ergebnis senden? Nur eine E-Mail, kein Passwort.</span></div><input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="form-msg" hidden></p></form>`},w1={check:["Ihr Bericht,","von aussen gepr\xFCft."],"mail-check":["Lassen sich E-Mails","in Ihrem Namen f\xE4lschen?"],webscan:["Was verr\xE4t Ihre Website","jedem Besucher?"],"flaechen-scan":["Was finden Angreifer","\xFCber Ihre Domain?"],"darkweb-scan":["Tauchen Ihre Zugangsdaten","in Datenlecks auf?"],"pqc-check":["Ist Ihre Domain bereit","f\xFCr Post-Quanten-Verschl\xFCsselung?"],sicherheitsberichte:["Wie steht Ihr Anbieter","von aussen da?"]},M1={"ki-richtlinie":"Generator",check:"Note",vorlagen:"Vorlagen",sicherheitsberichte:"Bericht","mail-check":"Check","pqc-check":"Check"},vv=n=>Pi.filter(e=>e[0]!==n&&Fr(e[0])).sort((e,t)=>Ii(e[0])-Ii(t[0])),bv=n=>`<div class="tlgrid">${n.map((e,t)=>{let i=Ii(e[0]);return`<${i?"div":`a href="#${e[0]}"`} class="tlcard reveal${i?" soon":""}" style="--d:${t%3*.06}s"><div class="tl-in"><span class="tk">${M1[e[0]]||"Scanner"}</span><h3>${e[1]}</h3><p>${e[2]}</p></div><div class="tl-foot">${i?"<span>Bald verf\xFCgbar</span>":`<span class="more">Tool \xF6ffnen ${en}</span>`}</div></${i?"div":"a"}>`}).join("")}</div>`,E1=n=>n==="email"?[["E-Mail angeben","Ihre gesch\xE4ftliche Adresse zeigt, um welche Domain es geht."],["Abgleich mit bekannten Lecks","Gepr\xFCft wird, ob Konten Ihrer Domain in bekannten Datenlecks vorkommen. Passw\xF6rter werden nie angezeigt."],["Ergebnis lesen","Sie sehen, was gefunden wurde, was es bedeutet und was als N\xE4chstes zu tun ist."]]:[[n==="search"?"Anbieter eingeben":"Domain eingeben",n==="search"?"Der Name oder die Domain des Anbieters gen\xFCgt.":"Die Hauptdomain gen\xFCgt, zum Beispiel firma.ch. Kein Konto, keine Installation."],["Nox pr\xFCft","Website, Verschl\xFCsselung, E-Mail-Schutz und DNS. Nur \xF6ffentlich Sichtbares, nichts greift in Ihre Systeme ein."],["E-Mail angeben","An diese Adresse geht der Bericht. Auf der Website wird kein Ergebnis angezeigt."],["Bericht lesen","Sie erhalten ein PDF mit Note, Teilnoten und jedem Befund samt Massnahme."]],xv=(n,e)=>{let[t,i]=w1[n[0]]||[n[1],""],r=vv(n[0]).slice(0,3);return rt({crumb:[["tools","Tools"],n[1]],icon:n[7],eyebrow:n[1],kicker:"Kostenloses Tool",h1:t,h1s:i,desc:n[3]||n[2],acts:[],form:av(n[4],n[5]).replace("data-scanbox",n[0]==="mail-check"?'data-scanbox data-focus="mail"':"data-scanbox"),pic:e})+ae(`<div class="how reveal"><div><div class="eyebrow">So funktioniert es</div><h2 class="h-m">Von der Eingabe zum Bericht</h2></div><div class="how-steps">${E1(n[4]).map(([s,a],o)=>`<div><h3><span>0${o+1}</span>${s}</h3><p>${a}</p></div>`).join("")}</div></div>`,"sec rule")+ae(Fe("Bericht","Das erhalten Sie")+kt(n[6].map((s,a)=>[Yd[a],s,""])),"sec rule")+ae(`<div class="how reveal" style="align-items:center"><div><div class="eyebrow">${n[1]}</div><h2 class="h-m">Jetzt pr\xFCfen. Kostenlos.</h2></div><div>${av(n[4],n[5]," left")}</div></div>`,"sec rule")+(r.length?ae(Fe("Weitere Tools","Kostenlos ausprobieren")+bv(r),"sec rule"):"")},ov=(n,e)=>`<div class="fpage"><div class="fcard reveal">${n}</div><div class="fside reveal" style="--d:.08s">${e}</div></div>`,lv=n=>`<ul class="ticks">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,Wd=n=>`<ul class="klist">${n.map(([e,t])=>`<li><b>${e}</b><span>${t}</span></li>`).join("")}</ul>`,A1="13. Dezember 2026",$d=(n,e,t="")=>rt({eyebrow:"Rechtliches",h1:n,desc:`Stand: ${A1}`,acts:[]})+ae(`${t?Vr(t):""}<div class="prose">${e.map(([i,r])=>`<h2>${i}</h2>${r.trimStart().startsWith("<")?r:`<p>${r}</p>`}`).join("")}</div>`,"sec rule"),Xd=[{id:"check",n:"Check",tag:"Kostenlos",d:"Der erste Blick: Note und die wichtigsten Befunde f\xFCr eine Domain.",m:"CHF 0",per:"einmal pro Domain",li:["Sicherheitsnote A bis F","Teilnoten in sechs Kategorien","Ausgew\xE4hlte Befunde","Nur eine E-Mail n\xF6tig"],to:"check",cta:"Domain pr\xFCfen",stat:"Vorschau"},{id:"report",n:"Report",tag:"Empfohlener Einstieg",hl:1,d:"Der Vollbericht: alle Befunde mit Beleg, geordnet nach dem, was zuerst zu tun ist.",m:"CHF 290",per:"einmalig pro Domain",li:["Alle Befunde mit Nachweis","Massnahmen nach Risiko geordnet","PDF f\xFCr Gesch\xE4ftsleitung und IT","Eine Nachpr\xFCfung inklusive"],cta:"Report anfragen",stat:"Pilot, auf Anfrage"},{id:"start",n:"Monitor Start",tag:"Abo",d:"Die \xDCberwachung f\xFCr Ihre Domain: t\xE4glich gepr\xFCft, Alarm bei jeder \xC4nderung.",m:"CHF 79",y:"CHF 66",per:"pro Monat",pery:"pro Monat \xB7 CHF 790 im Jahr",li:["T\xE4gliche Neupr\xFCfung","Alarme per E-Mail","Verlauf der Note","Vollbericht jederzeit"],cta:"Auf die Warteliste",stat:"Warteliste"},{id:"plus",n:"Monitor Plus",tag:"Abo",d:"Die eigene Domain und die wichtigsten Lieferanten in einer \xDCbersicht.",m:"CHF 190",y:"CHF 158",per:"pro Monat",pery:"pro Monat \xB7 CHF 1'900 im Jahr",li:["Alles aus Monitor Start","Bis zu 10 Lieferanten \xFCberwachen","Trust Center in der Grundversion"],cta:"Auf die Warteliste",stat:"Warteliste"}],cv=[{id:"programm",n:"Lieferanten-Programm",tag:"Auf Anfrage",d:"F\xFCr Firmen, die viele Lieferanten steuern: Register, Einstufung, Frageb\xF6gen und Berichte an die Gesch\xE4ftsleitung.",m:"ab CHF 6'000",per:"pro Jahr, nach Umfang",li:["25 bis 50 Lieferanten, mehr nach Absprache","Einstufung nach Bedeutung f\xFCrs Gesch\xE4ft","Frageb\xF6gen und Nachweise an einem Ort","Einf\xFChrung gemeinsam mit Ihnen"],cta:"Gespr\xE4ch anfragen"},{id:"pruefung",n:"Begleitete Pr\xFCfung",tag:"In Vorbereitung",d:"Die vertiefte, aktive Pr\xFCfung: mit signierter Freigabe, festem Zeitfenster und Abschlussbericht.",m:"ab CHF 1'500",per:"einmalig, nach Umfang",li:["Nur nach Verifizierung der Domain","Signierte Freigabe mit Umfang und Zeitfenster","Befunde von einer Fachperson gegengepr\xFCft","Abschlussbericht mit Massnahmen"],cta:"Vormerken"}],T1=[["Sicherheitsnote A bis F mit Punktzahl",1,1,1,1],["Teilnoten in sechs Kategorien",1,1,1,1],["Befunde","aus dem Schnell-Check","alle, mit Beleg","alle, mit Beleg","alle, mit Beleg"],["Massnahmen nach Risiko geordnet",1,1,1,1],["Bericht als PDF",1,1,1,1],["Alle Hosts, offene Dienste und bekannte Schwachstellen",0,1,1,1],["Nachpr\xFCfung",0,"eine","t\xE4glich","t\xE4glich"],["Alarme per E-Mail",0,0,1,1],["Verlauf der Note",0,0,1,1],["Lieferanten \xFCberwachen",0,0,0,"bis 10"],["Trust Center",0,0,0,"Grundversion"]],R1=[["Signierte Freigabe und Protokoll","Aktive Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe. Jede Anfrage wird in einem verketteten Protokoll festgehalten.","Gebaut"],["KI-Richtlinien-Generator und Vorlagen","Richtlinie aus acht Antworten, dazu Vorlagen als PDF.","Gebaut"],["Schnell-Check","Pr\xFCfung von DNS, E-Mail-Schutz, HTTPS und Headern. Der Bericht mit Note und Massnahmen kommt als PDF per E-Mail.","Gebaut"],["Vollbericht","Alle Befunde mit Beleg und Behebung, als PDF.","In Arbeit"],["Lieferanten-Portfolio","Lieferanten erfassen, einstufen und \xFCberwachen.","Geplant"],["Trust Center und Schatten-KI","Nachweise bereitstellen, genutzte KI-Dienste sehen.","Geplant"]],qd=(n="Benachrichtigen")=>`<form class="form" novalidate>${so()}<button class="btn btn--p" type="submit">${n}</button>${Xc}</form>`,_v=[["ki-richtlinie","Generator","KI-Richtlinie","In acht Fragen zur eigenen Richtlinie, mit Leitfaden und Einf\xFChrungsplan.","policy","Erstellen"],...Object.entries(Ya).map(([n,e])=>["vorlage-"+n,"Kostenlos",e.title,e.teaser,n,"Ansehen"])],yv=n=>`<div class="tgrid">${n.map(([e,t,i,r,s,a],o)=>`<a class="tcard reveal" style="--d:${o%4*.06}s" href="#${e}"><div class="sheet" data-cover="${s}"></div><span class="tag">${t}</span><h3>${i}</h3><p>${r}</p><span class="more">${a} ${en}</span></a>`).join("")}</div>`,Sv={phero:rt,sec:ae,shead:Fe,photo:st,ic:En,esc:mt,ar:en},On={plattform:()=>rt({eyebrow:"Plattform",h1:"Eine Plattform.",h1s:"F\xFCnf Blickwinkel auf Ihr Risiko.",desc:"Nox verbindet Lieferanten, Angriffsfl\xE4che, Mitarbeitende, Vertrauensnachweise und Automatisierung. Alles beruht auf derselben Datengrundlage und derselben Skala.",pic:Qt("plattform")+dn("rating")})+Br()+ae(Fe("Produkte","Was zur Plattform geh\xF6rt")+kt([...Wt.map(n=>[n.icon,n.h,n.tag,n.id]),["rating","Sicherheits-Ratings","Die Note von A bis F, auf der alles aufbaut.","ratings"]]),"sec")+ae(Fe("Engine","Darunter arbeitet Vesper","Vesper ist die Pr\xFCf-Engine von Nox. Sie sammelt, was \xF6ffentlich sichtbar ist, ordnet es ein und rechnet daraus die Note.")+kt([["search","Signale sammeln","DNS, Zertifikate, offene Dienste und E-Mail-Schutz, aus \xF6ffentlichen Quellen."],["layers","Einordnen","Jeder Fund wird einem Host, einer Kategorie und einer Stufe zugeordnet."],["rating","Gewichten","Dieselben Gewichte f\xFCr alle. Daraus entsteht die Note von A bis F."],["report","Belegen","Zu jedem Punktabzug geh\xF6rt ein Nachweis, den Sie nachpr\xFCfen k\xF6nnen."]],4),"sec rule")+ae(ho("finanz"),"")+ae(Fe("Grunds\xE4tze","Eine Datengrundlage, vier Grunds\xE4tze")+co(["Einheitlich: eine Skala f\xFCr Ihre Domain und Ihre Lieferanten.","Laufend: die \xDCberwachung meldet, was sich \xE4ndert.","Umsetzbar: jeder Befund nennt den n\xE4chsten Schritt.","Messbar: der Verlauf zeigt, ob es besser wird."]),"sec rule")+ae(Fe("Pr\xFCftiefe","F\xFCnf Stufen, klare Grenzen","Je tiefer die Pr\xFCfung, desto mehr Zustimmung braucht sie. Nox erkennt und belegt L\xFCcken. Ausgenutzt wird nichts.")+Qa(iv.map(([n,e,t,i])=>[e,t,i,n])),"sec rule")+ae('<div class="eyebrow reveal">Freigabe</div>'+Hr("Aktive Pr\xFCfungen","nur mit Unterschrift.",`<p>Bevor Nox aktiv pr\xFCft, liegt eine signierte Freigabe vor. Sie ist an Ihre Domain gebunden und l\xE4sst sich nicht nachtr\xE4glich \xE4ndern.</p>${gv(["Umfang, Stufe und Zeitfenster sind festgelegt","Kryptografisch signiert und \xFCberpr\xFCfbar","Jede Anfrage steht in einem manipulationssicheren Protokoll"])}`,Bn("sicherheit","Sicherheit bei Nox"),st("vault","Gesicherte T\xFCr in einem Technikraum")),"sec rule")+ao("r1"),berichte:()=>rt({crumb:[["plattform","Plattform"],"Berichte"],icon:"report",eyebrow:"Berichte",kicker:"F\xFCr Gesch\xE4ftsleitung, IT und Pr\xFCfer",h1:"Vom Befund",h1s:"zur Behebung.",desc:"Der Vollbericht zeigt alle Befunde, ordnet sie nach Risiko und sagt, was als N\xE4chstes zu tun ist. Verst\xE4ndlich f\xFCr die Gesch\xE4ftsleitung, genau genug f\xFCr die IT.",pic:Qt("berichte")+dn("report")})+Br()+ae(Fe("Vorteile","Ein Bericht, drei Lesergruppen")+Vs([["report","Beleg je Befund","Was wurde wo gesehen, und warum ist es ein Risiko? Jeder Eintrag l\xE4sst sich nachpr\xFCfen."],["check","Reihenfolge nach Risiko","Zuerst, was am meisten bringt. Mit einem klaren Schritt zur Behebung."],["shield","Als PDF","Zusammenfassung f\xFCr die Gesch\xE4ftsleitung, Details f\xFCr die IT, Nachweis f\xFCr Versicherung und Pr\xFCfer."]],"berichte"),"sec")+ae(Fe("Ansehen","Sehen, was Sie erhalten")+fi([["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Bericht zum Durchbl\xE4ttern.","report"],["programm","Lieferanten","Portfolio-Berichte f\xFCr Ihr Lieferanten-Programm.","boardroom"],["methodik","Methodik","So werden Befunde gewichtet.","binders"]]),"sec rule"),ratings:()=>rt({crumb:[["plattform","Plattform"],"Sicherheits-Ratings"],icon:"rating",eyebrow:"Sicherheits-Ratings",kicker:"A bis F \xB7 sechs Kategorien \xB7 0 bis 1000 Punkte",h1:"Eine Note,",h1s:"die man nachrechnen kann.",desc:"Das Nox-Rating fasst zusammen, wie eine Organisation von aussen dasteht. Sechs Kategorien, eine Skala von A bis F, jeder Punkt mit Beleg.",pic:Qt("ratings")+dn("rating")})+Br()+ae(Fe("Skala","Von A bis F","Die Punktzahl reicht von 0 bis 1000. Jede Note deckt einen festen Bereich ab.")+rv(),"sec")+ae(Fe("Vorteile","Warum eine Note hilft")+Vs([["rating","Sechs Kategorien","Netzwerk, Web-Anwendung, E-Mail, DNS, Verschl\xFCsselung und Reputation. Jede erh\xE4lt eine eigene Teilnote."],["search","Nachvollziehbar","Hinter jedem Punktabzug steht ein Befund mit Nachweis. Keine Blackbox."],["layers","Vergleichbar","Dieselbe Methodik f\xFCr Ihre Domain, Ihre Lieferanten und Ihre Kunden."]],"ratings"),"sec rule")+ae(Fe("Umfang","Was in die Note z\xE4hlt")+kt([["check","Z\xE4hlt","Was von aussen sichtbar ist: erreichbare Dienste, Zertifikate, E-Mail-Schutz, DNS, Web-Header und Eintr\xE4ge auf Sperrlisten."],["eye","Z\xE4hlt nicht","Interne Systeme, Gr\xF6sse und Branche des Unternehmens und alles, was nur mit Zugriff sichtbar w\xE4re."]],2),"sec rule")+ae(Fe("Fairness","So bleibt die Note fair")+kt([["rating","Gleiche Gewichte","F\xFCr jede Organisation gelten dieselben Kategorien und Gewichte."],["report","Beleg je Abzug","Kein Punktabzug ohne Befund, den Sie selbst nachpr\xFCfen k\xF6nnen."],["mail","Einspruch m\xF6glich","Stimmt ein Befund nicht, wird er nachgepr\xFCft und bei Bedarf korrigiert."]]),"sec rule")+ao("r2"),services:()=>rt({crumb:[["plattform","Plattform"],"Services"],eyebrow:"Services",h1:"Wenn es mehr braucht",h1s:"als eine Plattform.",desc:"Manche Aufgaben brauchen Menschen. Nox arbeitet daf\xFCr mit Spezialistinnen und Spezialisten zusammen.",acts:[["kontakt","Anfrage stellen","p"]],pic:st("boardroom","Besprechungsraum")})+ae(kt([["shield","Begleitete Pr\xFCfung","Vertiefte Sicherheitspr\xFCfung mit signierter Freigabe, festem Zeitfenster und Abschlussbericht."],["layers","Einf\xFChrung","Wir richten Inventar, Lieferanten-Portfolio und Regeln gemeinsam mit Ihnen ein."],["vendor","Lieferantenpr\xFCfung im Auftrag","Wir \xFCbernehmen die Bewertung Ihrer wichtigsten Dienstleister und berichten das Ergebnis."]]),"sec"),"release-notes":()=>rt({crumb:[["plattform","Plattform"],"Release Notes"],eyebrow:"Release Notes",h1:"Was gebaut ist.",h1s:"Und was als N\xE4chstes kommt.",desc:"Nox ist im Aufbau. Hier steht offen, was fertig ist, woran gearbeitet wird und was geplant ist.",acts:[]})+ae(Qa([["Signierte Freigabe und Protokoll","Aktive Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe. Jede Anfrage wird in einem verketteten Protokoll festgehalten.","Gebaut"],["Schnell-Check","Pr\xFCfung von DNS, E-Mail-Schutz, HTTPS und Headern. Der Bericht mit Note und Massnahmen kommt als PDF per E-Mail.","Gebaut"],["Vollbericht","Alle Befunde mit Beleg und Behebung, als PDF.","In Arbeit"],["Lieferanten-Portfolio","Lieferanten erfassen, einstufen und \xFCberwachen.","Geplant"],["Trust Center und Fragebogen-KI","Nachweise bereitstellen und Frageb\xF6gen schneller beantworten.","Geplant"],["Schatten-KI-\xDCberwachung","\xDCbersicht der genutzten KI-Dienste samt Richtlinie.","Geplant"],["Integrationen","Anbindung an Ticket-Systeme, Chat und SIEM.","Geplant"]]),""),touren:()=>rt({crumb:[["plattform","Plattform"],"Touren"],eyebrow:"Touren",h1:"Nox ansehen,",h1s:"ohne Termin.",desc:"Klicken Sie sich durch die Produkte. Gef\xFChrte Touren folgen; bis dahin zeigt jede Produktseite, wie es aussieht.",acts:[["demo","Lieber eine Demo","p"]]})+ae(fi(Wt.map(n=>[n.id,n.name,n.tag,n.bg,"Ansehen"])),""),loesungen:()=>rt({eyebrow:"L\xF6sungen",h1:"F\xFCr Ihre Branche.",h1s:"F\xFCr Ihre Fragen.",desc:"Jede Organisation hat eine Aussenseite. Was daran wichtig ist, h\xE4ngt davon ab, was Sie tun und wer danach fragt.",pic:st("towers","B\xFCrot\xFCrme in der D\xE4mmerung")})+ae(Fe("Schwerpunkt","KI sicher einsetzen")+fi([["ki-sicherheit","KI-Sicherheitszentrum","Schatten-KI erkennen, Regeln setzen, Lieferanten pr\xFCfen.","laptop"],["leitfaden","Leitfaden","Lieferanten-Risiko von Grund auf: in sechs Kapiteln.","library"],["ki-richtlinie","Tool","KI-Richtlinie in f\xFCnf Minuten erstellen.","desk"]]),"sec")+ae(Fe("Branchen","Wo Nox eingesetzt wird")+fi(ui.map(n=>[n.id,"Branche",n.name+": "+n.short,n.photo,"L\xF6sung ansehen"])),"sec rule"),"ki-sicherheit":()=>rt({crumb:[["loesungen","L\xF6sungen"],"KI-Sicherheitszentrum"],icon:"users",eyebrow:"KI-Sicherheitszentrum",kicker:"Schatten-KI \xB7 Richtlinien \xB7 Lieferanten",h1:"KI nutzen,",h1s:"ohne die Kontrolle abzugeben.",desc:"Mitarbeitende nutzen KI-Dienste l\xE4ngst. Die Frage ist, ob Sie wissen welche, mit welchen Daten, und ob Ihre Lieferanten es genauso halten.",acts:[["ki-richtlinie","KI-Richtlinie erstellen","p"],["demo","Demo buchen","g"]],pic:Qt("ki")+dn("people")})+Br()+ae(Fe("Drei Schritte","Von der \xDCbersicht zur Regel")+Vs([["search","Schatten-KI erkennen","Welche KI-Dienste sind im Einsatz, von wem, und mit welchen Daten?"],["flag","Regeln setzen","Eine Richtlinie in klarer Sprache, der Mitarbeitende zustimmen."],["vendor","Lieferanten pr\xFCfen","Wie gehen Ihre Dienstleister mit KI und Ihren Daten um?"]],"ki"),"sec")+ae('<div class="eyebrow reveal">Funktionen</div>'+["schatten-ki","richtlinien","hinweise","ki-pruefung"].map((n,e)=>{let t=Qn[n].f;return Hr(`${t[1]}.`,t[2],`<p>${t[3]}</p>`,Bn(n,"Mehr erfahren"),e%2?st(lo(n)):Qt(n)+dn(Qn[n].p.id))}).join(""),"sec")+ae(Fe("Kostenloses Tool","Sofort loslegen")+fi([["ki-richtlinie","Tool","KI-Richtlinien-Generator: eine Richtlinie in f\xFCnf Minuten.","desk"],["vorlagen","Vorlagen","Vorlagen f\xFCr Richtlinien und Frageb\xF6gen.","binders"],["glossar","Glossar","Was Schatten-KI bedeutet, kurz erkl\xE4rt.","library"]]),"sec rule"),leitfaden:()=>rt({crumb:[["loesungen","L\xF6sungen"],"Leitfaden Lieferanten-Risiko"],eyebrow:"Leitfaden",h1:"Lieferanten-Risiko,",h1s:"von Grund auf.",desc:"Sechs Kapitel, die zeigen, wie man ein Lieferanten-Programm aufbaut: vom ersten Register bis zum Bericht an die Gesch\xE4ftsleitung.",pic:st("library","B\xFCcherregale in einem Lesesaal")})+ae(kt([["search","1 \xB7 Grundlagen","Was Lieferanten-Risiko ist und warum Kunden und Aufsicht danach fragen.","glossar","Zum Glossar"],["layers","2 \xB7 Erfassen","Ein vollst\xE4ndiges Register ist der Anfang von allem.","onboarding"],["flag","3 \xB7 Einstufen","Nicht jeder Lieferant ist gleich wichtig. So stufen Sie ein.","bewertungen"],["mail","4 \xB7 Befragen","Frageb\xF6gen gezielt einsetzen und Antworten gegenpr\xFCfen.","fragebogen"],["monitor","5 \xB7 \xDCberwachen","Eine Pr\xFCfung ist eine Momentaufnahme. \xDCberwachung schliesst die L\xFCcke.","monitor"],["report","6 \xB7 Berichten","Was die Gesch\xE4ftsleitung wissen muss, auf einer Seite.","programm"]]),"sec")+ao("r3"),preise:()=>{let n=`<div class="price">${Xd.map(e=>`<div class="plan${e.hl?" hl":""}"><span class="tag">${e.tag}</span><h3>${e.n}</h3><p>${e.d}</p><div><div class="amt"${e.y?` data-m="${e.m}" data-y="${e.y}"`:""}>${e.m}</div><div class="per"${e.y?` data-m="${e.per}" data-y="${e.pery}"`:""}>${e.per}</div></div><ul>${e.li.map(t=>`<li>${t}</li>`).join("")}</ul><a class="btn btn--${e.hl?"g":"p"}" href="#${e.to||"anfrage"}"${e.to?"":` data-plan="${e.id}"`}>${e.cta}</a><span class="pstat">${e.stat}</span></div>`).join("")}</div>
      <div class="xplans">${cv.map(e=>`<div class="xplan reveal"><div><span class="tag">${e.tag}</span><h3>${e.n}</h3><p>${e.d}</p><div class="amt">${e.m}</div><div class="per">${e.per}</div><a class="btn btn--p" href="#anfrage" data-plan="${e.id}">${e.cta}</a></div>${lv(e.li)}</div>`).join("")}</div>
      <div class="pilot reveal"><div><b>Pilotprogramm: Die ersten zehn Kunden zahlen die H\xE4lfte.</b><p>Im Gegenzug bitten wir um eine ehrliche R\xFCckmeldung und, wenn Sie zufrieden sind, um eine Referenz.</p></div><a class="btn btn--p" href="#anfrage" data-plan="report">Pilotplatz anfragen</a></div>
      <div style="margin-top:22px">${Vr("Preise in CHF. Nox ist nicht mehrwertsteuerpflichtig, es wird keine MWST erhoben. Bestellungen laufen vorerst \xFCber eine Anfrage; verbindlich wird es erst mit unserer Best\xE4tigung.")}</div>`;return rt({eyebrow:"Preise",h1:"Gratis starten.",h1s:"Zahlen, wenn es sich lohnt.",desc:"Der Schnell-Check f\xFCr Ihre Domain kostet nichts. Den Vollbericht kaufen Sie einmal, die \xDCberwachung l\xE4uft im Abo.",acts:[],form:'<div class="bill" role="group" aria-label="Zahlweise"><button type="button" class="on" data-bill="m">Monatlich</button><button type="button" data-bill="y">J\xE4hrlich <small>2 Monate geschenkt</small></button></div>'})+ae(St("preise-sperre")?g1("Preise ansehen","Gesch\xE4ftliche E-Mail angeben und alle Pl\xE4ne mit Preisen sofort sehen.","Preise freischalten",n):n,"sec--form")+ae(Fe("Auswahl","Welches Angebot passt?")+kt([["rating","Sie wollen wissen, wo Sie stehen","Der Check liefert Note, Teilnoten und Befunde als PDF per E-Mail. Kostenlos, ohne Konto.","check","Domain pr\xFCfen"],["report","Sie m\xFCssen etwas vorlegen","Der Report belegt jeden Befund und ordnet die Massnahmen: f\xFCr Kunden, Versicherung oder Gesch\xE4ftsleitung.","anfrage","Report anfragen"],["bell","Sie wollen nichts verpassen","Monitor pr\xFCft t\xE4glich und meldet, was sich \xE4ndert, bei Ihnen und bei Ihren Lieferanten.","anfrage","Vormerken"]]),"sec rule")+ae(Fe("Vergleich","Was in welchem Angebot steckt")+`<div class="cmpw reveal"><table class="cmp"><thead><tr><th></th>${Xd.map(e=>`<th>${e.n}</th>`).join("")}</tr></thead><tbody>${T1.map(([e,...t])=>`<tr><td>${e}</td>${t.map(i=>`<td${i?"":' class="no"'}>${i===1?En("check"):i||"\u2013"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`,"sec rule")+ae(Fe("Ablauf","Von der Anfrage zum Ergebnis")+co(["Anfrage stellen: Angebot w\xE4hlen, Domain und E-Mail angeben.","Domain best\xE4tigen: n\xF6tig f\xFCr alles, was \xFCber \xF6ffentlich Sichtbares hinausgeht.","Nox pr\xFCft von aussen, im vereinbarten Umfang.","Ergebnis: der Bericht als PDF oder der Zugang zur \xDCberwachung."]),"sec rule")+ae(Fe("Fragen zu den Preisen","Kurz beantwortet")+Hc([["Warum ist der Check gratis?","Weil die Note auf \xF6ffentlich sichtbaren Daten beruht und Ihnen zeigen soll, ob sich ein genauerer Blick lohnt."],["Was unterscheidet Check und Report?","Der Check pr\xFCft, was von aussen ohne Freigabe sichtbar ist, und kommt als PDF per E-Mail. Der Report geht tiefer: alle Hosts, offene Dienste und bekannte Schwachstellen, jeder Befund mit Beleg."],["Monitor Start oder Monitor Plus?","Start \xFCberwacht Ihre eigene Domain. Plus nimmt bis zu zehn Lieferanten dazu und bringt das Trust Center in der Grundversion mit."],["Was ist das Pilotprogramm?","Die ersten zehn Kunden zahlen die H\xE4lfte des Listenpreises. Daf\xFCr bitten wir um eine ehrliche R\xFCckmeldung und, wenn Sie zufrieden sind, um eine Referenz."],["Kann ich schon bestellen?","Noch nicht verbindlich. Nox ist im Aufbau: \xDCber die Anfrage merken Sie sich vor, und wir melden uns, sobald wir liefern k\xF6nnen."],["Kann ich monatlich k\xFCndigen?","Die Vertragsbedingungen werden mit dem Start der \xDCberwachung festgelegt und vor Vertragsschluss offengelegt."]]),"sec rule")},anfrage:()=>rt({crumb:[["preise","Preise"],"Anfrage"],eyebrow:"Anfrage",h1:"Angebot w\xE4hlen,",h1s:"Domain angeben.",desc:"Eine Anfrage ist unverbindlich und kostet nichts.",acts:[]})+ae(ov(`<form class="form" novalidate><label>Angebot<select name="plan">${[...Xd.slice(1),...cv].map(n=>`<option value="${n.id}">${n.n} \xB7 ${n.m}${n.y?" pro Monat":""}</option>`).join("")}</select></label>${m1}${so()}<label>Was sollen wir wissen? <span class="hint">optional</span><textarea name="msg"></textarea></label><button class="btn btn--p" type="submit">Anfrage senden</button><span class="hint">Nur Domain und E-Mail. Keine Telefonnummer, keine Zahlungsdaten.</span>${Xc}</form>`,`<div class="eyebrow">So geht es weiter</div>${Wd([["Report","Sie nennen die Domain. Der Bericht kommt als PDF."],["Monitor","Sie stehen auf der Warteliste und erfahren zuerst, wenn die \xDCberwachung startet."],["Programm","Ein Gespr\xE4ch \xFCber Umfang, Lieferanten und Einf\xFChrung."],["Pilotpreis","Die ersten zehn Kunden zahlen die H\xE4lfte."]])}`),"sec--form"),ressourcen:()=>rt({eyebrow:"Ressourcen",h1:"E-Books, Berichte",h1s:"und mehr.",desc:"Leitf\xE4den, Vorlagen und Hintergr\xFCnde zu Cybersicherheit und Lieferanten-Risiko.",acts:[]})+ae(fi([["methodik","Methodik","So entsteht eine Nox-Note: Skala, Kategorien, Pr\xFCftiefe.","binders"],["beispielbericht","Bericht","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],["leitfaden","Leitfaden","Lieferanten-Risiko von Grund auf, in sechs Kapiteln.","library"],["ki-sicherheit","KI","KI sicher einsetzen: Schatten-KI, Regeln, Lieferanten.","laptop"],["vorlagen","Vorlagen","Frageb\xF6gen und Richtlinien zum Anpassen.","desk"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","boardroom"]]),"")+ae(Fe("Compliance","Rahmenwerke im \xDCberblick")+kt(tr.filter(n=>St(n[0])).map(n=>["flag",n[1],n[2],n[0]]),4),"sec rule"),blog:()=>rt({crumb:[["ressourcen","Ressourcen"],"Blog"],eyebrow:"Blog",h1:"Hintergr\xFCnde",h1s:"und Anleitungen.",desc:"Aktuelle Themen der Cybersicherheit, verst\xE4ndlich erkl\xE4rt. Die ersten Beitr\xE4ge sind in Arbeit.",acts:[]})+ae(fi([["blog","In Arbeit","Was eine Sicherheitsnote aussagt und was nicht","report","Folgt"],["blog","In Arbeit","DMARC in f\xFCnf Schritten durchsetzen","servers","Folgt"],["blog","In Arbeit","Lieferanten pr\xFCfen ohne Fragebogen-Flut","port","Folgt"],["blog","In Arbeit","Schatten-KI: Was Mitarbeitende wirklich nutzen","laptop","Folgt"],["blog","In Arbeit","NIS2 und die Lieferkette: Was Schweizer Zulieferer wissen m\xFCssen","cnc","Folgt"],["blog","In Arbeit","Ein Trust Center in einem Nachmittag aufsetzen","desk","Folgt"]]),"")+ae(Fe("Auf dem Laufenden bleiben","Neue Beitr\xE4ge per E-Mail")+qd("Abonnieren"),"sec rule"),labs:()=>rt({crumb:[["ressourcen","Ressourcen"],"Labs"],eyebrow:"Nox Labs",h1:"Auswertungen",h1s:"und Sicherheitsforschung.",desc:"Was sich aus vielen Aussenansichten lernen l\xE4sst. Die ersten Auswertungen sind in Arbeit.",acts:[],pic:st("servers","Gang zwischen Serverschr\xE4nken")})+ae(fi([["labs","In Arbeit","Wie gut sind Schweizer KMU-Domains gegen gef\xE4lschte Absender gesch\xFCtzt?","cables","Folgt"],["labs","In Arbeit","Vergessene Subdomains: eine Auswertung","vault","Folgt"],["labs","In Arbeit","Post-Quanten-Verschl\xFCsselung im DACH-Raum: Stand der Umstellung","devs","Folgt"]]),"sec"),glossar:()=>rt({crumb:[["ressourcen","Ressourcen"],"Glossar"],eyebrow:"Glossar",h1:"Begriffe,",h1s:"kurz erkl\xE4rt.",desc:"Die wichtigsten W\xF6rter aus einem Nox-Bericht.",acts:[]})+ae(Qa(Yg),""),events:()=>rt({crumb:[["ressourcen","Ressourcen"],"Events"],eyebrow:"Events",h1:"Webinare",h1s:"und Veranstaltungen.",desc:"Das erste Nox-Webinar ist in Planung: die eigene Aussenansicht in 30 Minuten verstehen. Der Termin folgt.",acts:[],pic:st("stage","Leere B\xFChne mit Stuhlreihen")})+ae(Fe("Vormerken","Wir melden uns, sobald der Termin steht")+qd("Vormerken"),"sec"),methodik:()=>rt({crumb:[["ressourcen","Ressourcen"],"Methodik"],eyebrow:"Methodik",h1:"So entsteht",h1s:"eine Nox-Note.",desc:"Eine Note ist nur so viel wert wie ihre Herleitung. Deshalb legen wir offen, was gepr\xFCft wird, wie gewichtet wird und wo die Grenzen liegen.",acts:[]})+ae(Fe("Skala","Von A bis F","Die Punktzahl reicht von 0 bis 1000. Jede Note deckt einen festen Bereich ab.")+rv()+`<div style="margin-top:22px">${Vr("Skala und Gewichtung sind ein Entwurf und werden vor dem Start mit Fachpersonen \xFCberpr\xFCft.")}</div>`,"sec rule")+ae(Fe("Kategorien","Sechs Bereiche, eine Note","Jede Pr\xFCfung hat ein Gewicht nach ihrer Bedeutung. Der Vollbericht erg\xE4nzt offene Dienste, Schwachstellen und Reputation.")+kt([["surface","Website-Sicherheit","Sicherheits-Header und Cookies: Schutz vor eingeschleusten Skripten und Clickjacking."],["lock","Verschl\xFCsselung","Zertifikat, Weiterleitung auf HTTPS, HSTS und die www-Adresse."],["mail","E-Mail","SPF, DKIM und DMARC: Schutz vor gef\xE4lschten Absendern."],["layers","DNS","DNSSEC, erlaubte Zertifizierungsstellen und Nameserver."],["search","Offenlegung","Dateilisten und ein Kontakt f\xFCr Sicherheitsmeldungen."],["flag","Software","Verratene Versionen und Software ohne Sicherheitsupdates."]]),"sec rule")+ae(Fe("Pr\xFCftiefe","F\xFCnf Stufen","Die Gratis-Note nutzt nur die Stufen 1 und 2.")+Qa(iv.map(([n,e,t,i])=>[e,t,i,n])),"sec rule")+ae(Fe("Grenzen","Was eine Aussenansicht nicht zeigt")+kt([["search","Keine Innensicht","Interne Massnahmen wie Schulungen, Backups oder Zugriffsrechte sind von aussen nicht sichtbar."],["clock","Momentaufnahme","Eine Note beschreibt den Stand zum Pr\xFCfzeitpunkt. Deshalb gibt es die \xDCberwachung."],["mail","Einspruch m\xF6glich","Trifft ein Befund nicht zu, l\xE4sst er sich begr\xFCndet beanstanden und wird neu bewertet."]]),"sec rule"),bericht:Z0,ergebnis:()=>`<section class="sec" style="padding-top:clamp(36px,5vw,64px)"><div class="wrap"><div class="phead" style="text-align:left;margin:0 0 6px"><div class="pk"><i class="sq"></i><b>Sicherheitsbericht</b></div><h1 class="h-l">Berichte kommen per E-Mail</h1><p style="max-width:620px;margin:14px 0 0;color:var(--body)">Auf der Website zeigen wir keine Ergebnisse mehr an. Sie erhalten den vollst\xE4ndigen Bericht als PDF. Geben Sie Ihre Domain ein, dann pr\xFCfen wir den aktuellen Stand und schicken Ihnen den Bericht.</p></div><div class="scanbox" data-scanbox style="margin-left:0">${Jc()}</div></div></section>`,beispielbericht:()=>rt({crumb:[["ressourcen","Ressourcen"],"Bericht-Vorschau"],eyebrow:"Bericht-Vorschau",h1:"So sieht",h1s:"ein Bericht aus.",desc:"Note, Bereiche, Massnahmenplan und jede Pr\xFCfung mit Befund, Erkl\xE4rung und Massnahme. Genau so erhalten Sie den Bericht f\xFCr Ihre Domain, als PDF.",acts:[["check","Eigene Domain pr\xFCfen","p"]]})+ae(`<div class="dview" data-doc="bericht"></div><div style="margin-top:22px">${Vr("Arvenwerk AG ist eine Demo-Firma. Der Bericht f\xFCr Ihre Domain entsteht aus dem Schnell-Check, hat denselben Aufbau und kommt als PDF per E-Mail.")}</div>`,"sec--form"),tools:()=>rt({eyebrow:"Kostenlose Tools",left:!0,h1:"Kostenlose Tools",h1s:"f\xFCr Ihre Sicherheit.",desc:`Den Sicherheitsbericht f\xFCr die eigene Domain anfordern, den E-Mail-Schutz pr\xFCfen, eine KI-Richtlinie erstellen oder Vorlagen herunterladen. ${Pi.filter(n=>St(n[0])).length} Tools stehen bereit, weitere folgen.`,acts:[]})+ae(bv(vv("")),"sec--form"),check:()=>xv(h1.check,Qt("check")+'<div class="pm-ex">Beispiel aus einem Bericht \xB7 Arvenwerk AG ist eine erfundene Firma</div>'+dn("rating")),vorlagen:()=>rt({crumb:[["tools","Tools"],"Vorlagen"],icon:"book",eyebrow:"Vorlagen",h1:"Vorlagen,",h1s:"die Arbeit abnehmen.",desc:"Kostenlose Vorlagen f\xFCr Risiko- und Compliance-Arbeit, alle im gleichen, klaren Aufbau. Ansehen, freischalten und als PDF herunterladen.",acts:[]})+ae(yv(_v),"")+ae(Fe("In Arbeit","Was als N\xE4chstes kommt")+kt([["layers","Lieferanten-Register","Alle Lieferanten mit Stufe, Vertrag und Ansprechperson, als Tabelle."],["flag","Formular f\xFCr Ausnahmen","Befristete Ausnahmen sauber begr\xFCnden und freigeben."],["search","Checkliste Aussenpr\xFCfung","Was vor einer Pr\xFCfung von aussen zu kl\xE4ren ist."]])+`<div style="margin-top:36px">${qd()}</div>`,"sec rule"),kunden:()=>rt({eyebrow:"Kunden",h1:"Teams wie Ihres.",h1s:"Bald mit Namen.",desc:"Nox startet mit Pilotkunden. Bis ihre Geschichten hier stehen, zeigen Szenarien, wof\xFCr Nox gedacht ist.",acts:[["demo","Pilotkunde werden","p"],["loesungen","Alle L\xF6sungen","g"]],pic:st("boardroom","Besprechungsraum")})+ae(ui.slice(0,4).map(n=>ho(n.id)).join('<div style="height:8px"></div>'),"sec"),partner:()=>rt({crumb:[["ueber-uns","Unternehmen"],"Partner"],eyebrow:"Partner",h1:"Mit Nox",h1s:"mehr anbieten.",desc:"F\xFCr alle, die Unternehmen in Sicherheitsfragen begleiten: Nox liefert die Aussenansicht, Sie die Beratung.",acts:[["kontakt","Partner werden","p"]],pic:st("partner","Zwei H\xE4nde beim Handschlag")})+ae(kt([["globe","IT-Dienstleister","\xDCberwachen Sie die Domains Ihrer Kunden und bringen Sie den Bericht ins Jahresgespr\xE4ch mit."],["report","Treuh\xE4nder & Berater","Geben Sie Mandanten eine Einsch\xE4tzung ihrer Aussenwirkung, als Teil Ihrer Beratung."],["shield","Versicherungsbroker","Bereiten Sie Antr\xE4ge f\xFCr Cyberversicherungen mit einer Aussenansicht vor."]]),"sec"),"ueber-uns":()=>rt({eyebrow:"\xDCber uns",h1:"Sicherheit sichtbar machen.",h1s:"F\xFCr alle, nicht nur f\xFCr Konzerne.",desc:"Nox entsteht in der Schweiz. F\xFCr Unternehmen im DACH-Raum, die wissen wollen, wie sie von aussen dastehen, ohne daf\xFCr ein Sicherheitsteam aufzubauen.",acts:[["kontakt","Kontakt aufnehmen","p"],["karriere","Mitbauen","g"]],pic:st("about-1","Arbeitsplatz am Abend mit Blick auf ein Tal")})+ae(`<div class="mission reveal"><div><div class="eyebrow">Unsere Mission</div><h2 class="h-l">Jedes Unternehmen soll wissen, was Angreifer \xFCber es sehen.</h2></div><div><p>Grosse Konzerne haben Sicherheitsteams, Scanner und Berater. Die meisten KMU haben nichts davon und sind trotzdem Ziel derselben Angriffe. Nox schliesst diese L\xFCcke: Wir pr\xFCfen von aussen, was \xF6ffentlich sichtbar ist, und \xFCbersetzen es in eine Note, die jede Gesch\xE4ftsleitung versteht.</p><p>Jeder Befund kommt mit Beleg und einer konkreten Massnahme. Keine Panikmache, kein Fachjargon, sondern eine klare Antwort auf die Frage: Wo stehen wir, und was tun wir als N\xE4chstes?</p></div></div>
      <div class="mosaic reveal">${st("about-3","Kleines B\xFCro mit Holzbalken und Whiteboard")}${st("about-2","H\xE4nde auf einer Laptop-Tastatur neben einem Sicherheitsbericht")}${st("about-5","Netzwerkschrank mit sauber gef\xFChrten Kabeln")}</div>`,"sec")+ae(Fe("Werte","Woran wir uns halten","Diese Grunds\xE4tze gelten f\xFCr jede Pr\xFCfung, jeden Bericht und jede Antwort.")+`<div class="vgrid">${[["search","Nachvollziehbar","Jede Note l\xE4sst sich bis zum einzelnen Befund zur\xFCckverfolgen. Die Methodik ist \xF6ffentlich."],["shield","Erkennen, nicht eindringen","Wir belegen, dass eine L\xFCcke besteht. Wir nutzen sie nicht aus und rufen keine Daten ab."],["lock","Zur\xFCckhaltend mit Daten","Was wir nicht brauchen, erheben wir nicht. F\xFCr einen Bericht gen\xFCgen Domain und E-Mail-Adresse."],["book","Klartext","Befunde so beschrieben, dass auch die Gesch\xE4ftsleitung entscheiden kann, nicht nur die IT."],["flag","Schweizer Sorgfalt","Entwickelt in der Schweiz, Datenbank in Z\xFCrich, Rechtstexte nach Schweizer Recht."]].map(([n,e,t],i)=>`<div class="vcard reveal" style="--d:${i%3*.06}s">${En(n)}<h3>${e}</h3><p>${t}</p></div>`).join("")}<a class="vcard dk reveal" href="#karriere" style="--d:.12s"><h3>Gef\xE4llt Ihnen, wie wir arbeiten?</h3><p>Nox sucht Menschen, die fr\xFCh mitbauen wollen.</p><span class="vgo" aria-hidden="true">${en}</span></a></div>`,"sec rule")+ae(Fe("Wer dahintersteht","Gebaut von einer Person, gepr\xFCft von Fachleuten","Nox ist ein junges Projekt und noch keine eingetragene Firma. Gebaut wird es mit dem Anspruch eines Start-ups: Schritt f\xFCr Schritt und offen \xFCber den Stand.")+`<div class="who reveal"><div><div class="person"><div class="avatar" aria-hidden="true">TH</div><div><b>Timo Hinners</b><span>Gr\xFCnder \xB7 Produkt, Entwicklung und Betrieb</span></div></div><div class="person"><div class="avatar" aria-hidden="true">${En("check")}</div><div><b>Externe Pr\xFCfung</b><span>Methodik und Rechtstexte gehen vor dem Start an Fachpersonen.</span></div></div></div>${Wd([["Status","Projekt im Aufbau, keine eingetragene Firma"],["Betrieben von","Timo Hinners, Obfelden"],["Start","Dezember 2026"],["Ziel","Ein eigenst\xE4ndiges Unternehmen f\xFCr Sicherheits-Ratings im DACH-Raum"]])}</div>`,"sec rule")+ae(`<div class="loc reveal">${st("about-4","H\xFCgel und ein Dorf im S\xE4uliamt in der Abendd\xE4mmerung, Alpen am Horizont",!0)}<div class="loc-in"><div class="eyebrow">Standort</div><h2 class="h-l">Aus dem S\xE4uliamt,<br>f\xFCr den DACH-Raum.</h2><ul><li><b>Obfelden, Kanton Z\xFCrich</b><span>Entwicklung und Betrieb</span></li><li><b>Z\xFCrich</b><span>Datenbank f\xFCr Anfragen und Ergebnisse</span></li><li><b>Schweiz, Deutschland, \xD6sterreich</b><span>F\xFCr diese M\xE4rkte ist Nox gebaut</span></li></ul></div></div>`,"sec rule")+ae(Fe("Stand","Wo Nox heute steht","Was fertig ist, woran gearbeitet wird und was erst geplant ist.")+Qa(R1),"sec rule")+ae('<div class="eyebrow reveal">Der Name</div>'+Hr("Nox heisst Nacht.","","<p>Angriffe geschehen dort, wo niemand hinsieht. Nox schaut hin: auf das, was von aussen sichtbar ist, bevor es jemand anderes tut.</p>",Bn("sicherheit","Sicherheit bei Nox"),st("valley","Talort bei Nacht mit vereinzelten Lichtern")),"sec rule"),karriere:()=>Cd(Sv),kontakt:()=>rt({eyebrow:"Kontakt",h1:"Schreiben Sie uns.",desc:"Fragen zum Angebot, ein Hinweis oder ein Einwand zu einem Befund: eine Nachricht gen\xFCgt.",acts:[]})+ae(ov(`<form class="form" novalidate data-contact>${so("E-Mail")}<label>Anliegen<select name="topic"><option>Frage zum Angebot</option><option>Befund beanstanden</option><option>Partner werden</option><option>Presse</option><option>Anderes</option></select></label><label>Nachricht<textarea name="msg" required></textarea></label><input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn--p" type="submit">Nachricht senden</button><span class="hint">Nur E-Mail und Nachricht. Keine Telefonnummer n\xF6tig. Bewerbungen bitte \xFCber <a class="ulink" href="#karriere">Karriere</a>.</span><p class="form-msg" hidden></p></form>`,`<div class="eyebrow">Gut zu wissen</div>${Wd([["Wer antwortet","Ein Mensch, pers\xF6nlich. Es gibt kein Callcenter und keine Textbausteine."],["Wof\xFCr","Fragen zum Angebot, Hinweise zur Website und Einw\xE4nde zu einem Befund."],["Befund stimmt nicht?","Schreiben Sie die Domain und den Befund dazu. Er wird nachgepr\xFCft."],["Standort","Schweiz. Sprache: Deutsch."]])}<div style="margin-top:24px">${Bn("sicherheit","So pr\xFCft Nox")}</div>`),"sec--form"),support:()=>rt({crumb:[["ueber-uns","Unternehmen"],"Support"],eyebrow:"Support",h1:"Hilfe,",h1s:"wenn Sie sie brauchen.",desc:"Antworten auf die h\xE4ufigsten Fragen. Alles andere beantworten wir pers\xF6nlich.",acts:[["kontakt","Frage stellen","p"]],pic:st("support","Headset neben einem Laptop")})+ae(Hc([["Wie starte ich eine Pr\xFCfung?","Im Schnell-Check die Domain eingeben. Nach der Pr\xFCfung geben Sie Ihre E-Mail an und erhalten den Bericht als PDF. Ein Konto braucht es nicht."],["Ein Befund stimmt nicht. Was nun?","Melden Sie ihn \xFCber das Kontaktformular. Er wird gepr\xFCft und die Note gegebenenfalls angepasst."],["Wie verifiziere ich meine Domain?","\xDCber einen DNS-Eintrag oder eine Datei auf Ihrer Website. Die Anleitung erhalten Sie im Konto."],["Kann ich meine Domain ausschliessen?","Ja. Schreiben Sie uns, wir nehmen sie aus der Bewertung."]]),"sec"),sicherheit:()=>rt({crumb:[["ueber-uns","Unternehmen"],"Sicherheit"],eyebrow:"Sicherheit",h1:"Wie wir pr\xFCfen.",h1s:"Und was wir nie tun.",desc:"Wer Sicherheit bewertet, muss selbst klare Regeln haben. Das sind unsere.",acts:[["methodik","Methodik lesen","p"],["kontakt","Befund beanstanden","g"]],pic:st("vault","Gesicherte T\xFCr in einem Technikraum")})+ae(kt([["search","Nur \xF6ffentlich Sichtbares","Die Gratis-Note beruht auf Daten, die jeder im Internet abrufen kann."],["check","Verifizierung vor aktiver Pr\xFCfung","Aktive Erkennung startet erst, wenn der Inhaber die Domain best\xE4tigt hat."],["report","Signierte Freigabe","Vertiefte Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe mit Umfang, Stufe und Zeitfenster."],["layers","Manipulationssicheres Protokoll","Jede Anfrage wird in einer verketteten Protokolldatei festgehalten, die sich nicht unbemerkt \xE4ndern l\xE4sst."],["lock","Datenminimierung","F\xFCr ein Konto gen\xFCgt eine E-Mail-Adresse. Kein Name, keine Telefonnummer."],["globe","Daten in der Schweiz geplant","Kontodaten und Berichte sollen in der Schweiz gespeichert werden, sobald Konten freigeschaltet sind."]]),"sec")+ae(Fe("H\xE4ufige Fragen","Kurz beantwortet")+Hc([["Greift Nox auf unsere Systeme zu?","Nein. Die Aussenansicht beruht auf \xF6ffentlich sichtbaren Signalen. Tiefere Pr\xFCfungen laufen nur mit Ihrer Freigabe."],["Nutzt Nox gefundene L\xFCcken aus?","Nein. Nox erkennt und belegt, dass eine L\xFCcke besteht. Es werden keine Daten abgerufen und keine Systeme ver\xE4ndert."]]),"sec rule"),presse:()=>rt({crumb:[["ueber-uns","Unternehmen"],"Presse"],eyebrow:"Presse",h1:"F\xFCr Medien.",desc:"Kurzprofil und Kontakt. Logo und Bildmaterial folgen.",acts:[["kontakt","Presseanfrage","p"]],pic:st("press","Mikrofon auf einem Tisch")})+ae('<div class="prose"><h2>Kurzprofil</h2><p>Nox Security entwickelt eine Plattform f\xFCr Sicherheits-Ratings und Lieferanten-Risiko f\xFCr Unternehmen in der Schweiz, Deutschland und \xD6sterreich. Nox bewertet von aussen, was \xF6ffentlich sichtbar ist, und belegt jeden Befund.</p><h2>Kontakt</h2><p>Presseanfragen bitte \xFCber das Kontaktformular, Anliegen \xABPresse\xBB.</p></div>',"sec"),demo:()=>rt({eyebrow:"Demo buchen",h1:"In 30 Minuten",h1s:"durch die Plattform.",desc:"Wir zeigen Nox an Ihrer eigenen Domain und beantworten Ihre Fragen.",acts:[]})+ae(`<div class="split" style="align-items:start"><form class="form" novalidate>${so()}<label>Domain<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false"></label><label>Was m\xF6chten Sie sehen? <span class="hint">optional</span><textarea name="msg"></textarea></label><button class="btn btn--p" type="submit">Demo anfragen</button>${Xc}</form><div><div class="pic">${st("boardroom","Besprechungsraum")}</div><ul>${["Ihre Note, live durchgegangen","Zwei, drei Ihrer Lieferanten nebeneinander","Aufbau eines Vollberichts"].map(n=>`<li>${n}</li>`).join("")}</ul></div></div>`,"sec--form"),login:()=>`<section class="au"><div class="au-pic">${st("atrium","Lichthof aus Beton mit Glasdach")}<div class="au-cap"><b>Der Zugang f\xFCr das Nox-Team.</b>${lv(["Nur eingetragene Team-Adressen","Kein Passwort, das verloren gehen kann","Direkt ins Team-Dashboard"])}</div></div><div class="au-side"><div class="au-box" data-auth><a class="au-logo" href="#start" aria-label="Nox \u2013 Startseite">${sf}<span>Nox Security</span></a><h1>Anmelden</h1><p>F\xFCr das Nox-Team. Kein Passwort: Sie erhalten einen einmaligen Link an Ihre E-Mail-Adresse, g\xFCltig f\xFCr 15 Minuten.</p><form class="form" novalidate data-login>${so("E-Mail")}<input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn--p" type="submit" style="width:100%">Login-Link senden</button><p class="form-msg" hidden></p></form><p class="au-alt">Eine Frage zu Ihrer Pr\xFCfung? <a class="ulink" href="#kontakt">Schreiben Sie uns</a></p><p class="au-legal">Mit der Anmeldung gilt die <a class="ulink" href="#datenschutz">Datenschutzerkl\xE4rung</a>.</p></div></div></section>`,impressum:()=>$d("Impressum",[["Betreiber","Nox Security (noxsecure.com) ist ein privates Projekt im Aufbau und keine eingetragene Firma. Verantwortlich f\xFCr Betrieb und Inhalt:<br><br>Timo Hinners<br>H\xF6libachstrasse 122b<br>8912 Obfelden<br>Schweiz"],["Kontakt",'E-Mail: <a class="ulink" href="mailto:timo@hinners.ch">timo@hinners.ch</a>'],["Handelsregister und Mehrwertsteuer","Kein Eintrag im Handelsregister, keine UID. Nox ist nicht mehrwertsteuerpflichtig; auf den angegebenen Preisen wird keine MWST erhoben. Sobald Nox als Firma gegr\xFCndet ist, stehen die Angaben hier."],["Stand des Angebots","Diese Website zeigt ein Produkt im Aufbau. Schnell-Check, Kontakt- und Anfrageformular, Bewerbungen und die Anmeldung sind in Betrieb; weitere Funktionen sind als \xABBald\xBB gekennzeichnet. \xDCber die Website kommt kein Vertrag zustande. Bestellungen sind nur auf Anfrage m\xF6glich und erst mit einer schriftlichen Best\xE4tigung verbindlich."],["Vorlagen und Richtlinien","Die Dokumentvorlagen und die mit dem Richtliniengenerator erstellten Texte sind Muster. Sie ersetzen keine Rechts- oder Sicherheitsberatung im Einzelfall. Pr\xFCfen Sie vor dem Einsatz, ob sie zu Ihrer Situation passen. Sie d\xFCrfen sie f\xFCr Ihre eigene Organisation frei verwenden und anpassen."],["Bilder und Produktansichten","Die Fotos auf dieser Website wurden mit KI-Werkzeugen eigens f\xFCr Nox erzeugt. Sie zeigen keine realen Personen, Orte oder Kunden. Produktansichten und die Bericht-Vorschau zeigen die Demo-Firma Arvenwerk AG; Firma, Hosts und Befunde sind erfunden."],["Marken und Standards","Namen wie OWASP, CVSS, DNSSEC, DMARC oder ISO 27001 bezeichnen offene Standards, Projekte oder Normen. Ihre Nennung beschreibt, woran sich Nox orientiert, und bedeutet keine Partnerschaft, Zertifizierung oder Empfehlung."],["Haftung f\xFCr Inhalte","Die Inhalte wurden sorgf\xE4ltig erstellt. F\xFCr ihre Richtigkeit, Vollst\xE4ndigkeit und Aktualit\xE4t wird keine Gew\xE4hr \xFCbernommen; sie dienen der allgemeinen Information. Soweit gesetzlich zul\xE4ssig, ist die Haftung f\xFCr Sch\xE4den aus dem Zugriff auf die Website, ihrer Nutzung oder dem Vertrauen auf ihre Inhalte ausgeschlossen. Ausgenommen sind Sch\xE4den aus absichtlichem oder grobfahrl\xE4ssigem Verhalten."],["Haftung f\xFCr Links","Verweise auf Websites Dritter liegen ausserhalb unseres Verantwortungsbereichs. F\xFCr deren Inhalte sind allein die jeweiligen Betreiber verantwortlich. Der Zugriff erfolgt auf eigenes Risiko."],["Urheberrecht","Texte, Gestaltung, Logo und Bilder dieser Website geh\xF6ren Nox. Wer sie \xFCber die Vorlagen hinaus verwenden will, fragt vorher an."],["Datenschutz",'Wie Nox mit Personendaten umgeht, steht in der <a class="ulink" href="#datenschutz">Datenschutzerkl\xE4rung</a>.']]),datenschutz:()=>$d("Datenschutzerkl\xE4rung",[["Worum es geht","Diese Erkl\xE4rung zeigt, welche Personendaten beim Besuch von noxsecure.com und beim Kontakt mit Nox bearbeitet werden, wozu und mit welchen Rechten. Sie richtet sich nach dem Schweizer Datenschutzgesetz (DSG) und, soweit sie anwendbar ist, nach der Datenschutz-Grundverordnung der EU (DSGVO)."],["Verantwortlich",'Timo Hinners<br>H\xF6libachstrasse 122b<br>8912 Obfelden<br>Schweiz<br><a class="ulink" href="mailto:timo@hinners.ch">timo@hinners.ch</a><br><br>Es gibt keine Datenschutzberaterin und keinen Datenschutzberater. Anfragen zum Datenschutz richten Sie direkt an die genannte E-Mail-Adresse.'],["Grundsatz","Nox bearbeitet so wenig Personendaten wie m\xF6glich. Die Website setzt keine Cookies, verwendet keine Werbe- oder Analysedienste Dritter und bindet keine Inhalte Dritter ein (keine Social-Media-Kn\xF6pfe, keine fremden Schriften, Videos oder Karten). Schriften, Bilder und Skripte werden mit der Website selbst ausgeliefert."],["Beim Besuch der Website","Die Website wird \xFCber GitHub Pages ausgeliefert, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf \xFCbermittelt Ihr Browser technisch n\xF6tige Angaben, insbesondere IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser und Betriebssystem sowie die zuvor besuchte Seite. GitHub protokolliert und speichert dabei die IP-Adresse, um die Website auszuliefern und Angriffe abzuwehren. Nox selbst erh\xE4lt diese Protokolle nicht und wertet keine Besuche aus. Wie lange GitHub die Daten aufbewahrt, regelt GitHub in seiner Datenschutzerkl\xE4rung. Rechtsgrundlage nach DSGVO ist das berechtigte Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO)."],["Bekanntgabe ins Ausland","Durch das Hosting bei GitHub werden die genannten technischen Daten in die USA \xFCbermittelt. GitHub ist nach dem Swiss-U.S. Data Privacy Framework und dem EU-U.S. Data Privacy Framework zertifiziert. Der Bundesrat anerkennt seit dem 15. September 2024 f\xFCr so zertifizierte Unternehmen einen angemessenen Datenschutz; f\xFCr die EU gilt der entsprechende Angemessenheitsbeschluss der Europ\xE4ischen Kommission. Die Datenbank f\xFCr den Schnell-Check betreibt Supabase (Supabase Pte. Ltd., Singapur) im Rechenzentrum Z\xFCrich; f\xFCr Wartung und Betrieb k\xF6nnen Unterauftragsverarbeiter in den USA und in Singapur Zugriff haben, abgesichert mit Standardvertragsklauseln. Die Berichte per E-Mail versendet Resend (Resend, Inc., USA), abgesichert mit Standardvertragsklauseln und dem EU-U.S. Data Privacy Framework. Die Domain noxsecure.com und ihre DNS-Eintr\xE4ge verwaltet die Hostpoint AG in Rapperswil-Jona, Schweiz."],["Cookies und Speicher im Browser","Die Website setzt keine Cookies. Wenn Sie Vorlagen oder Inhalte mit Ihrer E-Mail-Adresse freischalten, legt die Website im Speicher Ihres eigenen Browsers (localStorage) nur den Vermerk ab, dass freigeschaltet wurde. Die E-Mail-Adresse selbst wird weder gespeichert noch \xFCbertragen. Den Vermerk k\xF6nnen Sie jederzeit l\xF6schen, indem Sie die Websitedaten in Ihrem Browser l\xF6schen."],["Schnell-Check und Bericht per E-Mail","F\xFCr den Schnell-Check und die Gratis-Pr\xFCfungen geben Sie eine Domain und Ihre E-Mail-Adresse an. Beides geht an unsere Pr\xFCffunktion bei Supabase in Z\xFCrich. Sie fragt \xF6ffentliche DNS-Eintr\xE4ge \xFCber den DNS-Dienst von Cloudflare ab, ruft die Startseite der Domain \xFCber HTTP und HTTPS auf und fragt f\xFCr die Laufzeit des Zertifikats das \xF6ffentliche Zertifikatsregister Cert Spotter (SSLMate, USA) mit dem Domainnamen ab. Aus dem Ergebnis entsteht ein PDF-Bericht, den wir Ihnen \xFCber Resend per E-Mail senden; daf\xFCr brauchen wir Ihre E-Mail-Adresse. Auf der Website wird kein Ergebnis angezeigt. Gespeichert werden das Ergebnis mit Datum, die Domain, Ihre E-Mail-Adresse und ein t\xE4glich wechselnder, nicht umkehrbarer Hashwert Ihrer IP-Adresse, um Missbrauch zu begrenzen; die IP-Adresse selbst speichern wir nicht. Ihre Anfrage erfassen wir zudem als Interessenten in unserer internen Kundenliste. Wir verwenden die Adresse f\xFCr den Versand des Berichts und, falls Sie antworten, f\xFCr die weitere Korrespondenz. Weitere E-Mails erhalten Sie nur, wenn Sie die Tipps zum Ergebnis ausdr\xFCcklich bestellen (siehe n\xE4chster Abschnitt). Wir geben die Adresse nicht f\xFCr Werbung weiter. Ergebnisse und E-Mail-Adressen l\xF6schen wir, sobald sie daf\xFCr nicht mehr n\xF6tig sind, sp\xE4testens zw\xF6lf Monate nach dem letzten Kontakt oder fr\xFCher auf Verlangen. Rechtsgrundlage nach DSGVO ist die Erf\xFCllung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse an einem missbrauchssicheren Dienst (Art. 6 Abs. 1 lit. f DSGVO)."],["Tipps zum Ergebnis (Folgemails)","Beim Schnell-Check k\xF6nnen Sie mit einem eigenen H\xE4kchen zus\xE4tzlich Tipps zu Ihrem Ergebnis bestellen. Das H\xE4kchen ist nicht vorausgew\xE4hlt. Sie erhalten zuerst eine E-Mail mit einem Best\xE4tigungslink; den Bericht selbst erhalten Sie unabh\xE4ngig davon. Erst nach dem Klick senden wir Ihnen in den folgenden zwei Wochen h\xF6chstens zwei weitere E-Mails: nach etwa drei Tagen die drei wichtigsten Schritte f\xFCr Ihre Befunde, nach etwa zehn Tagen das Angebot eines kurzen, kostenlosen Gespr\xE4chs. Danach endet die Reihe. Gespeichert werden Ihre E-Mail-Adresse, die gepr\xFCfte Domain, der Wortlaut Ihrer Einwilligung, Zeitpunkt von Bestellung, Best\xE4tigung und Versand sowie ein t\xE4glich wechselnder, nicht umkehrbarer Hashwert Ihrer IP-Adresse als Nachweis und zum Schutz vor Missbrauch. Nach der Best\xE4tigung wird das Nox-Team benachrichtigt. Die Daten liegen bei Supabase in Z\xFCrich, die E-Mails versendet Resend (Resend, Inc., USA; siehe \xABBekanntgabe ins Ausland\xBB). Jede E-Mail enth\xE4lt einen Link zum Abmelden; Sie k\xF6nnen Ihre Einwilligung auch jederzeit per E-Mail an info@noxsecure.com widerrufen. Nicht best\xE4tigte Bestellungen l\xF6schen wir nach 30 Tagen. Nach einer Abmeldung senden wir nichts mehr und bewahren den Nachweis von Einwilligung und Widerruf h\xF6chstens zwei Jahre auf; Interessentendaten l\xF6schen wir sp\xE4testens zw\xF6lf Monate nach dem letzten Kontakt oder fr\xFCher auf Verlangen. Rechtsgrundlage nach DSGVO ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), f\xFCr den Nachweis unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO)."],["Besucherstatistik ohne Cookies","Um zu sehen, welche Seiten gelesen werden, z\xE4hlt Nox Seitenaufrufe selbst, ohne Cookies und ohne Dienste Dritter. Gespeichert werden die aufgerufene Seite, die Herkunftsseite (nur der Domainname), der Ger\xE4tetyp (Handy, Tablet oder Computer) und, falls vorhanden, das Land. Ihre IP-Adresse wird nicht gespeichert. Um Besuche am selben Tag zusammenzufassen, wird aus IP-Adresse, Browserkennung und einem t\xE4glich wechselnden Zufallswert ein nicht umkehrbarer Hashwert gebildet; der Zufallswert wird nach einem Tag gel\xF6scht, danach l\xE4sst sich der Hashwert niemandem mehr zuordnen. Die Daten liegen bei Supabase in Z\xFCrich. Wenn Ihr Browser \xABDo Not Track\xBB oder \xABGlobal Privacy Control\xBB sendet, wird nichts gez\xE4hlt. Rechtsgrundlage nach DSGVO: berechtigtes Interesse an einer verst\xE4ndlichen, datensparsamen Website (Art. 6 Abs. 1 lit. f DSGVO)."],["Kontakt- und Anfrageformulare","Wenn Sie ein Formular absenden, speichern wir Ihre E-Mail-Adresse, Ihre Angaben und den Zeitpunkt in unserer Datenbank bei Supabase in Z\xFCrich, um Ihre Anfrage zu beantworten. \xDCber den E-Mail-Dienst Resend (Resend, Inc., USA) erhalten wir dazu eine Benachrichtigung. Zum Schutz vor Missbrauch wird Ihre IP-Adresse nur als nicht umkehrbarer Hashwert f\xFCr eine Stunde gespeichert. Anfragen l\xF6schen wir sp\xE4testens zw\xF6lf Monate nach Abschluss, ausser eine Aufbewahrungspflicht verlangt etwas anderes. Rechtsgrundlage nach DSGVO: Art. 6 Abs. 1 lit. b und f DSGVO."],["Bewerbungen","Bei einer Bewerbung speichern wir Name, E-Mail-Adresse, Nachricht, Links und die hochgeladenen Dateien in einem nicht \xF6ffentlichen Speicher bei Supabase in Z\xFCrich. Zugriff hat nur, wer \xFCber die Bewerbung entscheidet. Die Unterlagen werden sechs Monate nach Abschluss des Verfahrens gel\xF6scht, ausser Sie willigen in eine l\xE4ngere Aufbewahrung ein."],["Anmeldung","Anmelden k\xF6nnen sich nur Personen, die im Nox-Team eingetragen sind. Gespeichert werden daf\xFCr Name, E-Mail-Adresse und Funktion. F\xFCr die Anmeldung gen\xFCgt die E-Mail-Adresse: Sie erhalten \xFCber Resend einen Link und einen Code, die 15 Minuten und nur einmal gelten. Ist eine Adresse nicht eingetragen, geht an sie nur ein kurzer Hinweis. Nach der Anmeldung legt die Website im Speicher Ihres Browsers (localStorage) einen Sitzungsschl\xFCssel ab, der 30 Tage gilt; bei uns ist er nur als Hashwert gespeichert. Mit \xABAbmelden\xBB wird er gel\xF6scht."],["Vorlagen","PDF-Dateien aus den Vorlagen und dem Richtliniengenerator entstehen nur in Ihrem Browser und werden nicht \xFCbertragen."],["Kontakt per E-Mail","Wenn Sie Nox per E-Mail schreiben, werden Ihre E-Mail-Adresse, Ihr Name und der Inhalt Ihrer Nachricht bearbeitet, um Ihre Anfrage zu beantworten. Die Daten werden gel\xF6scht, wenn sie daf\xFCr nicht mehr n\xF6tig sind, ausser eine gesetzliche Aufbewahrungspflicht verlangt etwas anderes. Rechtsgrundlage nach DSGVO ist die Anbahnung oder Erf\xFCllung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO) oder das berechtigte Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO)."],["Was gepr\xFCft wird","Sicherheitsnoten beruhen auf \xF6ffentlich zug\xE4nglichen technischen Angaben zu Domains, etwa DNS-Eintr\xE4gen, Zertifikaten und den Antworten einer Website. Sie bewerten die Technik einer Domain, nicht Personen. Enth\xE4lt ein \xF6ffentlicher Eintrag ausnahmsweise Personendaten, etwa eine E-Mail-Adresse, werden diese nur f\xFCr die Pr\xFCfung verwendet."],["Keine automatisierten Entscheidungen","Nox trifft \xFCber Sie keine Entscheidungen, die ausschliesslich automatisiert erfolgen und Ihnen gegen\xFCber rechtliche Folgen haben oder Sie erheblich beeintr\xE4chtigen, und erstellt keine Pers\xF6nlichkeitsprofile."],["Datensicherheit","Die Website ist nur verschl\xFCsselt \xFCber HTTPS erreichbar. Unverschl\xFCsselte Aufrufe werden automatisch auf HTTPS umgeleitet."],["Ihre Rechte","Sie k\xF6nnen jederzeit Auskunft dar\xFCber verlangen, ob und welche Personendaten \xFCber Sie bearbeitet werden. Sie k\xF6nnen zudem die Berichtigung unrichtiger Daten, die L\xF6schung, die Einschr\xE4nkung der Bearbeitung und die Herausgabe Ihrer Daten in einem g\xE4ngigen elektronischen Format verlangen und einer Bearbeitung widersprechen. Eine Nachricht an die oben genannte E-Mail-Adresse gen\xFCgt; zum Schutz Ihrer Daten kann ein Identit\xE4tsnachweis n\xF6tig sein."],["Beschwerde","Sie k\xF6nnen sich beim Eidgen\xF6ssischen Datenschutz- und \xD6ffentlichkeitsbeauftragten (ED\xD6B), Feldeggweg 1, 3003 Bern, beschweren. Personen in der EU k\xF6nnen sich auch an die Datenschutzbeh\xF6rde ihres Wohnsitz- oder Arbeitsorts wenden."],["\xC4nderungen","Diese Erkl\xE4rung wird angepasst, sobald weitere Formulare, Konten oder Dienste dazukommen, und zwar bevor sie in Betrieb gehen. Es gilt die jeweils hier ver\xF6ffentlichte Fassung."]]),agb:()=>$d("Allgemeine Gesch\xE4ftsbedingungen",[["Geltungsbereich","Die Bedingungen f\xFCr Check, Report, Monitor und Enterprise folgen."],["Freigabe f\xFCr aktive Pr\xFCfungen","Aktive Pr\xFCfungen setzen eine signierte Freigabe des Domain-Inhabers voraus. Die vertragliche Regelung folgt."],["Haftung","Regelung folgt."]])},oo=[{k:"branche",q:"In welcher Branche ist Ihre Organisation t\xE4tig?",hint:"Die Branche bestimmt, welche Daten besonders heikel sind und welche Beispiele in der Richtlinie stehen.",cards:[["finanz","Finanz","towers"],["gesundheit","Gesundheit","hospital"],["recht","Recht & Treuhand","desk"],["tech","Tech / Software","devs"],["handel","Handel","port"],["verwaltung","\xD6ffentliche Hand","finance"],["andere","Andere","office1"]]},{k:"region",q:"Wo ist Ihre Organisation haupts\xE4chlich t\xE4tig?",hint:"Je nach Standort von Mitarbeitenden und Kunden gelten unterschiedliche Datenschutzregeln.",rows:[["ch","Nur Schweiz"],["cheu","Schweiz und EU"],["de","Deutschland"],["at","\xD6sterreich"],["dach","Ganzer DACH-Raum"],["intl","International, auch ausserhalb Europas"]]},{k:"groesse",q:"Wie viele Mitarbeitende hat Ihre Organisation?",hint:"Die Gr\xF6sse entscheidet, wie formell die Zust\xE4ndigkeiten geregelt werden und wer Werkzeuge freigibt.",rows:[["s","Unter 50"],["m","50 bis 250"],["l","Mehr als 250"]]},{k:"daten",multi:!0,q:"Mit welchen Daten arbeitet Ihre Organisation regelm\xE4ssig?",hint:"Daraus ergibt sich, was in KI-Werkzeuge eingegeben werden darf und was nicht.",rows:[["kunden","Personendaten von Kunden","Namen, E-Mail-Adressen, Kontaktdaten"],["personal","Personendaten von Mitarbeitenden","Personalakten, Lohndaten"],["finanzen","Finanz- und Transaktionsdaten"],["gesundheit","Gesundheitsdaten"],["recht","Rechtsdokumente und vertrauliche Korrespondenz"],["ip","Geistiges Eigentum und Gesch\xE4ftsgeheimnisse"],["behoerde","Beh\xF6rdliche oder klassifizierte Informationen"],["oeffentlich","\xDCberwiegend \xF6ffentliche Informationen"]]},{k:"stand",q:"Wie gehen Sie heute mit KI um?",hint:"Wer bereits viel informelle Nutzung hat, braucht eine \xDCbergangsfrist. Wer neu beginnt, nicht.",rows:[["neu","Neustart","Es sind noch keine KI-Werkzeuge im Einsatz. Die Richtlinie entsteht von Grund auf."],["kontrolliert","Kontrollierte Einf\xFChrung","Einige freigegebene Werkzeuge sind im Einsatz, mit etwas Aufsicht."],["informell","Informelle Nutzung","Mitarbeitende nutzen KI ohne Freigabe. Eine Richtlinie gibt es noch nicht."],["gemischt","Gemischt","Freigegebene Werkzeuge und Schatten-KI bestehen nebeneinander."],["update","\xDCberarbeitung","Es gibt eine KI-Richtlinie, sie muss aktualisiert werden."]]},{k:"nutzung",multi:!0,q:"Wof\xFCr nutzen Ihre Mitarbeitenden KI haupts\xE4chlich?",hint:"Gute Richtlinien beschreiben, wie Ihr Team wirklich arbeitet. Die gew\xE4hlten Anwendungen werden einzeln geregelt.",rows:[["texte","Texte und Inhalte","E-Mails, Berichte, Offerten, Protokolle"],["hr","Personalprozesse","Rekrutierung, Beurteilung, Einf\xFChrung"],["code","Programmierung und Software-Entwicklung"],["kundendienst","Kundenkommunikation und Support"],["analyse","Datenanalyse und Zusammenfassungen"],["rechtpruef","Pr\xFCfung von Rechts- und Compliance-Dokumenten"],["finanzmodell","Finanzmodelle und Reporting"]]},{k:"freigabe",q:"Wie werden neue Software und Werkzeuge heute freigegeben?",hint:"Der Freigabeweg f\xFCr KI-Werkzeuge soll zu Ihrem bestehenden Ablauf passen.",rows:[["keiner","Kein Ablauf","Mitarbeitende nutzen, was sie wollen."],["informell","Informell","Mitarbeitende nutzen, was sie brauchen. Die IT erf\xE4hrt es gelegentlich."],["teil","Teilweise geregelt","Vorgesetzte geben g\xFCnstige Werkzeuge frei, die IT pr\xFCft alles mit Datenzugriff."],["formal","Formell","Jedes neue Werkzeug durchl\xE4uft vor der Nutzung eine Sicherheitspr\xFCfung."]]},{k:"haltung",post:!0,hint:"Sie k\xF6nnen die Haltung anpassen, wenn eine andere besser zu Ihrer Organisation passt."}],hv={offen:["Offen",["Liste freigegebener Werkzeuge als Empfehlung","Selbstmeldung neuer Werkzeuge innert f\xFCnf Tagen","Bei Verst\xF6ssen zuerst Aufkl\xE4rung"]],ausgewogen:["Ausgewogen",["Freigabeliste mit Schnellverfahren innert drei Tagen","Pr\xFCfung durch einen Menschen bei Ergebnissen mit grosser Tragweite","Auff\xE4lligkeiten pr\xFCfen, keine \xDCberwachung einzelner Personen"]],streng:["Streng",["Nur Werkzeuge auf der Liste sind erlaubt","Kundenseitige KI-Inhalte brauchen eine Freigabe","Die Nutzung von KI-Werkzeugen wird protokolliert"]]},Ze={i:0,a:{},full:!1,done:!1,tab:0},uv=()=>{let n=Ze.a,e=n.daten||[],t=0;return["finanz","gesundheit","recht","verwaltung"].includes(n.branche)&&t++,e.some(i=>["gesundheit","finanzen","recht","behoerde"].includes(i))&&t++,n.groesse==="l"&&t++,n.freigabe==="formal"&&t++,n.freigabe==="keiner"&&n.groesse==="s"&&t--,e.length===1&&e[0]==="oeffentlich"&&t--,t>=3?"streng":t<=0?"offen":"ausgewogen"};wv=n=>n==="policy"?C0(Ze.a,Ze.org):Ya[n],Mv=new Map;addEventListener("change",n=>{n.target.matches("[data-org]")&&(Ze.org=n.target.value.trim(),Zc(be("#wz")))});document.addEventListener("click",n=>{let e=n.target.closest("[data-bill]");if(e){let c=e.closest("[data-page]");gt("[data-bill]",c).forEach(l=>l.classList.toggle("on",l===e)),gt("[data-m]",c).forEach(l=>l.textContent=l.dataset[e.dataset.bill]);return}let t=n.target.closest("[data-stepback]");if(t){let c=t.closest("form");be('[data-step="2"]',c).hidden=!0,be('[data-step="1"]',c).hidden=!1,be(".form-msg",c).hidden=!0,qc(c,1);return}let i=n.target.closest("[data-save]");if(!i)return;let[r,s]=Mv.get(i.dataset.save),a=be(".dv-msg",i.closest("[data-doc]")),o=i.textContent;i.disabled=!0,i.textContent="PDF wird erstellt \u2026",a.hidden=!0,P0(s).then(c=>I0(r.file+".pdf",c)).then(()=>i.textContent="Gespeichert",c=>{c&&c.code==="declined"||(a.textContent="Der Download ist in dieser Ansicht nicht m\xF6glich. Bitte versuchen Sie es im Browser am Computer noch einmal.",a.hidden=!1)}).finally(()=>{i.disabled=!1,setTimeout(()=>i.textContent=o,2200)})});document.addEventListener("click",n=>{let e=n.target.closest("[data-wz]");if(!e)return;let t=e.dataset.wz,i=oo[Ze.i],r=e.dataset.v;if(t==="start"){Ze.full=!0,jd();return}if(t==="opt"){if(i.multi){let s=Ze.a[i.k]||(Ze.a[i.k]=[]),a=s.indexOf(r);a<0?s.push(r):s.splice(a,1)}else Ze.a[i.k]=r;Ze.full=!0}else if(t==="next")Ze.i===oo.length-1?(Ze.done=!0,Ze.full=!1):Ze.i++;else if(t==="back")Ze.i=Math.max(0,Ze.i-1);else if(t==="close")Ze.full=!1;else if(t==="tab")Ze.tab=+r;else if(t==="restart")Object.assign(Ze,{i:0,a:{},done:!1,tab:0,full:!0});else if(t==="copy"){let s=be("#wzDoc").innerText;(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>e.textContent="Kopiert").catch(()=>e.textContent="Kopieren nicht m\xF6glich");return}jd(),t==="next"&&Ze.done?be("#wz").scrollIntoView({block:"start"}):Ze.full&&(be("#wz").scrollTop=0)});Object.entries(Ya).forEach(([n,e])=>{On["vorlage-"+n]=()=>rt({crumb:[["tools","Tools"],["vorlagen","Vorlagen"],e.title],icon:"book",eyebrow:"Vorlage",h1:e.title,desc:e.teaser+(n==="bericht"?"":" Angaben in eckigen Klammern ersetzen Sie durch Ihre eigenen."),acts:[]})+ae(`<div class="dview" data-doc="${n}"></div><div style="margin-top:22px">${Vr(n==="bericht"?"Arvenwerk AG ist eine Demo-Firma; der Bericht zeigt Aufbau und Umfang.":"Vorlage, keine Rechtsberatung. Lassen Sie das Dokument vor dem Einsatz von einer Fachperson pr\xFCfen.")}</div>`,"")+ae(Fe("Weitere Vorlagen","Im gleichen Aufbau")+yv(_v.filter(t=>t[4]!==n)),"sec rule")});On["ki-richtlinie"]=()=>`<div class="ainav"><div class="wrap"><b>KI-Sicherheitszentrum</b><a href="#schatten-ki">01 Schatten-KI</a><span class="cur">02 KI-Richtlinien-Paket</span><span>03 KI-Risiko-Check (bald)</span></div></div>
<section class="phero" style="padding-bottom:clamp(28px,4vw,52px)"><div class="wrap"><div class="phead"><div class="pk"><i class="sq"></i><b>KI-Governance</b></div><h1 class="h-l">Ihr kostenloses <span class="serif">KI-Richtlinien-Paket.</span></h1><p class="lead">Mitarbeitende sollen nicht raten m\xFCssen, was erlaubt ist. Erstellen Sie eine KI-Richtlinie, einen Leitfaden und eine Checkliste, an die sich Ihr Team halten kann.</p><div class="acts"><button class="btn btn--p" type="button" data-wz="start">Richtlinie erstellen</button></div></div></div></section>
<section class="wz" id="wz"></section>`+ae(Fe("So funktioniert es","Von der leeren Seite zum ersten Entwurf")+co(["Acht Fragen beantworten: Organisation, KI-Nutzung, Daten und Freigabeweg.","Titelseite ansehen: Ihre Richtlinie, geschrieben aus Ihren Antworten.","Freischalten: E-Mail angeben, alle Seiten sehen und als PDF herunterladen."]),"sec rule")+ae(Fe("Das steckt im Paket","Richtlinie, Leitfaden und Checkliste","Drei Unterlagen, die Ihr Team pr\xFCfen, anpassen und einsetzen kann.")+fi([["ki-richtlinie","Entwurf","KI-Richtlinie: ein gegliederter Ausgangspunkt, zugeschnitten auf Organisation, Daten und Nutzung.","binders","Erstellen"],["ki-richtlinie","F\xFCr das Team","Leitfaden f\xFCr Mitarbeitende: was erlaubt ist, wo man fragt und was tabu ist.","laptop","Erstellen"],["ki-richtlinie","F\xFCr die Einf\xFChrung","Checkliste: was vor, w\xE4hrend und nach der Einf\xFChrung zu tun ist.","boardroom","Erstellen"]]),"sec rule")+ae('<div class="eyebrow reveal">Vom Papier in die Praxis</div>'+Hr("Regeln sind der Anfang.","Sichtbarkeit macht sie wirksam.","<p>Eine Richtlinie hilft erst, wenn Sie wissen, welche KI-Dienste tats\xE4chlich genutzt werden. Nox People zeigt es Ihnen.</p>",Bn("people","Nox People ansehen"),Qt("kirl")+dn("people")),"sec rule");Jn.forEach(n=>{On["karriere/"+n.slug]=()=>p0(n.slug,Sv)});Wt.forEach(n=>{On[n.id]=()=>x1(n),n.subs.forEach(e=>On[e[0]]=()=>_1(Qn[e[0]]))});ui.forEach(n=>On[n.id]=()=>y1(n));tr.forEach(n=>On[n[0]]=()=>S1(n));Pi.forEach(n=>{On[n[0]]||(On[n[0]]=()=>xv(n))});Jd={rating:"ratings",report:"berichte",treuhand:"finanz","it-dienstleister":"technologie",dsg:"revdsg",vertrauen:"sicherheit",versicherung:"finanz",lieferanten:"vendor"},D1=new Set(["ergebnis","bericht","login","konto",...Jn.map(n=>"karriere/"+n.slug),"check","demo","kontakt","karriere","anfrage","impressum","datenschutz","agb"]),Tn={plattform:"plattform",loesungen:"loesungen","ki-sicherheit":"loesungen",leitfaden:"loesungen",tools:"tools",ressourcen:"ressourcen",methodik:"ressourcen",beispielbericht:"ressourcen"};Wt.forEach(n=>{Tn[n.id]="plattform",n.subs.forEach(e=>Tn[e[0]]="plattform")});qa.forEach(([n])=>Tn[n]="plattform");Tn.vorlagen="tools";Object.keys(Ya).forEach(n=>Tn["vorlage-"+n]="tools");ui.forEach(n=>Tn[n.id]="loesungen");Ad.forEach(([n])=>Tn[n]="ressourcen");tr.forEach(n=>Tn[n[0]]="ressourcen");Pi.forEach(n=>Tn[n[0]]="tools");Xa.forEach(([n])=>Tn[n]="unternehmen");Jn.forEach(n=>Tn["karriere/"+n.slug]="unternehmen");dv=be("#pages"),Yc=be('[data-page="start"]'),Qd=be("#cta"),Hs=null,Di="",Gc="",Ws=!1;try{Ws=localStorage.getItem("nox-lead")==="1"}catch{}jc=(n=document)=>{Ws&&gt("[data-gate]",n).forEach(e=>{e.classList.remove("locked"),be(".gate-in",e).removeAttribute("inert")})},Ev=new IntersectionObserver(n=>n.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),Ev.unobserve(e.target))}),{rootMargin:"0px 0px -8% 0px"}),ef=n=>gt(".reveal:not(.in)",n).forEach(e=>Ev.observe(e)),L1={plattform:"plattform",loesungen:"loesungen",ressourcen:"ressourcen",tools:"tools",unternehmen:"ueber-uns"},Av={demo:["kontakt","Kontakt aufnehmen"]},k1=n=>[Av[n]?.[0],Qn[n]?.p.id,L1[Tn[n]],"start"].find(t=>t&&t!==n&&(t==="start"||St(t)))||"start";Us="";pi=n=>decodeURIComponent((n||"").replace(/^\/?#/,""))||"start";uo||(addEventListener("hashchange",()=>$s(pi(location.hash))),addEventListener("popstate",()=>$s(pi(location.hash))));N1=n=>{location.href=n==="start"?"/":n==="blog"?"/blog/":n==="pruefen"?"/pruefen/":"/#"+encodeURIComponent(n).replace(/%2F/g,"/")};document.addEventListener("click",n=>{let e=n.target.closest('a[href^="#"]');if(!(!e||n.defaultPrevented||n.metaKey||n.ctrlKey)){if(uo){if(!e.closest("#nav, #mega, #mnav, footer"))return;n.preventDefault(),mi(),N1(pi(e.getAttribute("href")));return}n.preventDefault(),e.dataset.plan&&(Gc=e.dataset.plan),Tv(pi(e.getAttribute("href")))}});qc=(n,e)=>gt(".fsteps li",n).forEach((t,i)=>t.classList.toggle("on",i<e));document.addEventListener("submit",n=>{if(uo)return;n.preventDefault();let e=n.target;if(e.dataset.go){Di=(e.domain?.value||"").trim().replace(/^https?:\/\//,"").replace(/\/.*$/,""),Tv(e.dataset.go);return}let t=gt("[required]",e).find(r=>!r.closest("[hidden]")&&(!r.value.trim()||r.type==="email"&&!/^\S+@\S+\.\S+$/.test(r.value)));if(t){t.focus(),t.style.borderColor="var(--accent)",t.addEventListener("input",()=>t.style.borderColor="",{once:!0});return}if("scanJump"in e.dataset){let r=be("[data-scanbox]",e.closest("[data-page]")||document);r&&(r.innerHTML=Jc(),nf(r,e.domain.value));return}if("scan"in e.dataset){Dv(e);return}if("login"in e.dataset){U1(e);return}if("apply"in e.dataset)return;if("steps"in e.dataset&&be('[data-step="2"]',e).hidden){Rv(e);return}if("unlock"in e.dataset){Ws=!0;try{localStorage.setItem("nox-lead","1")}catch{}jc();let r=be(`[data-page="${Hs}"]`)||Yc;Zc(r),gt(".gate-note",r).forEach(s=>s.hidden=!1);return}if(e.email){z1(e).then(()=>{"steps"in e.dataset&&qc(e,3)});return}let i=be(".form-msg",e);i&&(i.hidden=!1),"steps"in e.dataset&&qc(e,3)});F1="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-forms",fv={rate:"Zu viele Versuche. Bitte in einer Stunde erneut versuchen.",invalid:"Bitte die Angaben pr\xFCfen.",auth:"Die Anmeldung ist abgelaufen. Bitte erneut anmelden.",server:"Das hat nicht geklappt. Bitte sp\xE4ter erneut versuchen."},sr=async n=>{let e,t={};try{e=await fetch(F1,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),t=await e.json()}catch{t={ok:!1,error:"server"}}if(!t.ok){let i=new Error(fv[t.error]||fv.server);throw i.code=t.error,i}return t},Xs=(n,e,t=!1)=>{let i=be(".form-msg",n);i&&(i.textContent=e,i.hidden=!1,i.classList.toggle("bad",t))},qs=(n,e,t)=>{let i=be('button[type="submit"]',n);i&&(e?(i.dataset.label=i.textContent,i.textContent=t,i.disabled=!0):(i.textContent=i.dataset.label||i.textContent,i.disabled=!1))};Ur=()=>{location.href="/team/"},Gr=()=>{try{return localStorage.getItem("nox-session")||""}catch{return""}},tf=n=>{try{n?localStorage.setItem("nox-session",n):localStorage.removeItem("nox-session")}catch{}},Gs=0,Cv=()=>{try{let n=JSON.parse(localStorage.getItem("nox-poll")||"null");return n&&Date.now()-n.started<15*6e4?n:null}catch{return null}},rr=()=>{clearTimeout(Gs),Gs=0;try{localStorage.removeItem("nox-poll")}catch{}},Os=`<a class="au-logo" href="#start" aria-label="Nox \u2013 Startseite">${sf}<span>Nox Security</span></a>`;O1="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-send",Iv=n=>(n||"").trim().toLowerCase().replace(/^[a-z]+:\/\//,"").replace(/^[^@/]*@/,"").replace(/[/?#].*$/,"").replace(/:\d+$/,"").replace(/\.$/,"").replace(/^www\./,""),V1=n=>/^([^\s.@]+\.)+[^\s.@\d][^\s.@]+$/.test(n),Jc=()=>`<form class="rq" novalidate data-scan><div class="rq-1"><input type="text" name="domain" placeholder="ihre-domain.ch" inputmode="url" autocapitalize="none" spellcheck="false" required aria-label="Domain"><button class="btn btn--p" type="submit">Domain pr\xFCfen ${en}</button></div><p class="sc-err" role="alert" hidden></p><span class="hint">Kostenlos, ohne Konto. Gepr\xFCft wird nur, was \xF6ffentlich sichtbar ist.</span></form>`;An=be("#nav"),ar=be("#mega"),Bs=be("#megaIn"),af=be("#scrim"),Wr=be("#mnav"),rf=be("#burger"),H1={finanz:"bank",technologie:"code",gesundheit:"health",bildung:"cap",industrie:"factory",handel:"box"},G1={ressourcen:"book",blog:"news",labs:"flask",glossar:"abc",events:"cal"},eo=n=>n.replace('loading="lazy"','loading="eager"'),to=(n,e,t,i)=>`<a class="iitem" href="#${n}">${En(e)}<b>${t}</b>${i?`<small>${i}</small>`:""}</a>`,no=(n,e,t,i,r,s)=>`<div class="mfeat">${s?`<div class="mh">${s}</div>`:""}<a class="tpic" href="#${i}" tabindex="-1" aria-hidden="true">${n}</a>${s?"":`<div class="mh" style="margin-bottom:10px">${e}</div>`}<p>${t}</p>${Bn(i,r)}</div>`,of=[["methodik","Methodik","So entsteht eine Note: Skala, Kategorien, Pr\xFCftiefe.","layers"],["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],...["glossar","blog","events","labs"].map(n=>{let e=Ad.find(t=>t[0]===n);return[n,e[1],e[2],G1[n]]})],W1={"ueber-uns":"users",karriere:"cap",kontakt:"mail",partner:"vendor",support:"bell",presse:"news"},$1=n=>{let e=Math.ceil(n.length/2),t=[];for(let i=0;i<e;i++)t.push(n[i]),n[i+e]&&t.push(n[i+e]);return t},X1={plattform:()=>{let n=Wt.filter(t=>St(t.id)),e=qa.filter(([t])=>St(t));return`<div class="mega-grid" style="grid-template-columns:repeat(${n.length},minmax(0,1fr))">${n.map(t=>`<div class="mega-col">${En(t.icon)}<h4>${t.h}</h4><p>${t.tag}</p>${Bn(t.id,"Mehr erfahren")}<ul>${t.subs.filter(i=>St(i[0])).map(i=>`<li><a href="#${i[0]}">${i[1]}</a></li>`).join("")}</ul></div>`).join("")}</div>${e.length?`<div class="mega-foot"><b>Plattform</b>${e.map(([t,i])=>`<a href="#${t}">${i}</a>`).join("")}</div>`:""}`},loesungen:()=>`<div class="mg mg-sol">${(St("touren")?no(eo(Qt("tour"))+dn("vendor"),"","Klicken Sie sich in Ihrem eigenen Tempo durch die Nox-Plattform.","touren","Touren ansehen","Produkt-Tour ansehen"):no(eo(Qt("tour"))+dn("rating"),"","F\xFCnf Blickwinkel auf Ihr Risiko, eine Note als gemeinsame Sprache.","plattform","Plattform ansehen","Plattform im \xDCberblick")).replace('class="tpic"','class="tpic mini"')}${no(eo(st("laptop")),"","Ihre Mitarbeitenden nutzen KI l\xE4ngst. Sehen Sie, wohin die Daten gehen, setzen Sie verst\xE4ndliche Regeln und sichern Sie den Einsatz in drei Schritten.","ki-sicherheit","KI-Sicherheitszentrum ansehen","KI-Sicherheitszentrum")}<div><div class="mh">Branchen</div><div class="igrid">${ui.filter(n=>Fr(n.id)).map(n=>to(n.id,H1[n.id],n.name,n.short)).join("")}</div></div></div>`,ressourcen:()=>{let n=tr.filter(e=>St(e[0]));return`<div class="mg mg-res"><div class="mfeat"><div class="mh" style="margin-bottom:10px">Lieferanten-Risiko-Management</div><p>Alles, was Sie brauchen, um ein Lieferanten-Programm aufzubauen: geordnet nach der Aufgabe, vor der Sie gerade stehen.</p>${Bn("leitfaden","Zum Leitfaden")}</div><div><div class="mh rule">Lernen</div><div class="igrid">${of.filter(e=>Fr(e[0])).map(e=>to(e[0],e[3],e[1],e[2])).join("")}</div></div></div>${n.length?`<div class="mega-foot"><b>Compliance</b>${n.map(e=>`<a href="#${e[0]}">${e[1]}</a>`).join("")}</div>`:""}`},tools:()=>{let n=$1(Pi.filter(e=>e[0]!=="ki-richtlinie"&&Fr(e[0])).sort((e,t)=>Ii(e[0])-Ii(t[0])));return`<div class="mg mg-tools">${no(eo(st("desk")),"KI-Richtlinien-Generator","Erstellen Sie kostenlos eine KI-Richtlinie samt Checkliste f\xFCr Ihr Team.","ki-richtlinie","KI-Richtlinie erstellen")}<div><div class="mh rule">Tools</div><div class="igrid">${to("pruefen","check","Gratis pr\xFCfen","DMARC, SPF, SSL und Header. Bericht per E-Mail.")}${n.map(e=>to(e[0],e[7],e[1],e[2])).join("")}</div></div></div>`},unternehmen:()=>`<div class="mg mg-co2">${no(eo(st("alps")),"\xDCber Nox","Ein Projekt aus der Schweiz, im Aufbau und offen \xFCber den eigenen Stand.","ueber-uns","Mehr \xFCber Nox")}<div><div class="mh rule">Unternehmen</div><div class="igrid">${Xa.filter(([n])=>Fr(n)&&n!=="sicherheit").map(([n,e,t])=>to(n,W1[n]||"flag",e,t)).join("")}</div></div></div>`},$r=null,Kc=0,Lv=()=>document.documentElement.style.setProperty("--mtop",Math.round(An.getBoundingClientRect().bottom)+"px");gt("[data-menu]",An).forEach(n=>{n.addEventListener("click",()=>$r===n.dataset.menu?mi():pv(n.dataset.menu)),n.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&performance.now()>Kc&&(clearTimeout(Kd),Kd=setTimeout(()=>pv(n.dataset.menu),$r?40:140))}),n.addEventListener("pointerleave",()=>clearTimeout(Kd))});gt(".nav-links>a, .nav-cta, .logo",An).forEach(n=>n.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&$r&&mi()}));ar.addEventListener("pointerleave",n=>{n.pointerType==="mouse"&&!(n.relatedTarget&&An.contains(n.relatedTarget))&&mi()});af.addEventListener("click",mi);addEventListener("keydown",n=>{n.key==="Escape"&&mi()});io=(n,e)=>`<details><summary>${n}<i class="chev"></i></summary><div class="sub">${e}</div></details>`,di=n=>n.map(([e,t])=>`<a href="#${e}">${t}</a>`).join(""),ir=n=>n.filter(([e])=>Fr(e));Wr.innerHTML=io("Plattform",di(ir([["plattform","\xDCbersicht"]]))+Wt.filter(n=>St(n.id)).map(n=>`<span class="grp">${n.h}</span>${di([[n.id,n.name],...n.subs.filter(e=>St(e[0])).map(e=>[e[0],e[1]])])}`).join("")+`<span class="grp">Mehr</span>${di(ir(qa.slice(1)))}`)+io("L\xF6sungen",di(ir([["ki-sicherheit","KI-Sicherheitszentrum"],["leitfaden","Leitfaden Lieferanten-Risiko"]]))+`<span class="grp">Branchen</span>${di(ir(ui.map(n=>[n.id,n.name])))}`)+(St("preise")?'<a class="top" href="#preise">Preise</a>':"")+io("Ressourcen",di(ir(of))+`<span class="grp">Compliance</span>${di(ir(tr.map(n=>[n[0],n[1]])))}`)+io("Tools",di([["pruefen","Gratis pr\xFCfen"]])+di(ir(Pi.map(n=>[n[0],n[1]])).sort((n,e)=>Ii(n[0])-Ii(e[0]))))+(St("kunden")?'<a class="top" href="#kunden">Kunden</a>':"")+io("Unternehmen",di(ir(Xa)))+`<div class="acts">${St("demo")?'<a class="btn btn--p" href="#demo">Demo buchen</a>':""}<a class="btn btn--g" href="#kontakt">Kontakt</a><a class="btn btn--g" href="#login">Login</a></div>`;Or(Wr);gt(".nav-links>a",An).forEach(n=>{St(pi(n.getAttribute("href")))||n.remove()});gt(".nav-cta a",An).forEach(n=>{St(pi(n.getAttribute("href")))||n.remove()});rf.addEventListener("click",()=>{if(!!Wr.classList.contains("show"))return mi();Lv(),Wr.classList.add("show"),An.classList.add("open"),rf.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden"});addEventListener("scroll",()=>{An.classList.toggle("stuck",scrollY>4),Kc=Math.max(Kc,performance.now()+300)},{passive:!0});addEventListener("resize",()=>{innerWidth>1200&&Wr.classList.contains("show")&&mi()});zr=(n,e)=>{let t=e.filter(([i])=>St(i));return t.length?`<div><h4>${n}</h4><ul>${t.map(([i,r])=>`<li><a href="#${i}">${r}</a></li>`).join("")}</ul></div>`:""};be("#fcols").innerHTML=zr("Plattform",[...qa,["preise","Preise"]])+zr("Produkte",Wt.map(n=>[n.id,n.h]).concat([["asm","Angriffsfl\xE4chen-Management"],["schatten-ki","Schatten-KI"]]))+zr("L\xF6sungen",[["ki-sicherheit","KI-Sicherheit"],...ui.map(n=>[n.id,n.name]),["leitfaden","Leitfaden"]])+zr("Compliance",tr.map(n=>[n[0],n[1]]))+zr("Ressourcen",[["ressourcen","\xDCbersicht"],...of.map(([n,e])=>[n,e])])+zr("Tools",Pi.map(n=>[n[0],n[1]]))+zr("Unternehmen",[...Xa.map(([n,e])=>[n,e]),["kunden","Kunden"],["login","Login"]]);be("#fcols").style.setProperty("--n",be("#fcols").children.length);gt("footer .f-bot a").forEach(n=>{St(pi(n.getAttribute("href")))||n.remove()});if(uo){let n=document.body.dataset.menu||"";gt(".nav-links>*").forEach(e=>e.classList.toggle("cur",!!n&&e.dataset.menu===n)),gt('a.btn[href$="#login"]').forEach(e=>e.textContent=Gr()?"Dashboard":"Login");for(let e of["laptop","desk","alps"])new Image().src=`${Zd}${e}.jpg`}else{let t=function(f,g){let x=ro[f];gt(".tab",n).forEach(m=>{let p=m.dataset.tab===f;m.setAttribute("aria-selected",p),m.tabIndex=p?0:-1,p&&g&&m.focus()}),e.innerHTML=`<div class="tabpanel fadein"><div class="txt"><h2 class="h-m">${x.h}</h2><p>${x.tag}</p><a class="btn btn--p" href="#${x.id}">${x.name} ansehen ${en}</a></div><div class="shot">${Qt(x.id)}${dn(x.id)}</div></div>`,Or(e)},l=function(f,g){a=(f+s.length)%s.length,gt(".acc-card",i).forEach((x,m)=>x.classList.toggle("on",m===a)),gt("button",r).forEach((x,m)=>{x.classList.remove("on"),m===a&&(x.offsetWidth,x.classList.add("on"))}),clearTimeout(o),!Wc&&c&&innerWidth>760&&(o=setTimeout(()=>l(a+1),g?12e3:7e3))};Or(Yc),Or(Qd);for(let f of["marq"]){let g=be("#"+f);g.innerHTML+=g.innerHTML,gt(":scope > *",g).slice(g.children.length/2).forEach(x=>x.setAttribute("aria-hidden","true"))}(function(){let g=be("#typed"),x=["Domain","Lieferanten","Mitarbeitenden","Marke"];if(Wc)return;let m=0,p=x[0].length,w=-1,y=34;setInterval(()=>{if(y>0){y--;return}p+=w,g.textContent=x[m].slice(0,p),w<0&&p===0?(m=(m+1)%x.length,w=1,y=4):w>0&&p===x[m].length&&(w=-1,y=34)},62)})();let n=be("#tabs"),e=be("#tabpanel");n.innerHTML=Wt.map((f,g)=>`<button class="tab" role="tab" type="button" data-tab="${f.id}" aria-selected="${g===0}" tabindex="${g?-1:0}">${En(f.icon)}${f.h}</button>`).join(""),n.addEventListener("click",f=>{let g=f.target.closest(".tab");g&&t(g.dataset.tab)}),n.addEventListener("keydown",f=>{let g=Wt.findIndex(m=>m.id===be('.tab[aria-selected="true"]',n).dataset.tab),x=f.key==="ArrowRight"?1:f.key==="ArrowLeft"?-1:0;x&&(f.preventDefault(),t(Wt[(g+x+Wt.length)%Wt.length].id,!0))}),t(Wt[0].id);let i=be("#acc"),r=be("#accTabs"),s=ui.slice(0,4);i.innerHTML=s.map((f,g)=>`<div class="acc-card${g===0?" on":""}" data-i="${g}" role="group" aria-label="${f.name}">${st(f.photo,"",!0)}<div class="acc-in"><div><h3>${f.name}</h3><span class="tag">Anwendungsfall</span></div><div class="acc-foot"><p>${f.card}</p><a class="btn btn--s" href="#${f.id}">L\xF6sung ansehen ${en}</a></div></div></div>`).join(""),Or(i),r.innerHTML=s.map((f,g)=>`<button type="button" data-i="${g}" class="${g===0?"on":""}">${f.name}</button>`).join("");let a=0,o,c=!1;i.addEventListener("click",f=>{let g=f.target.closest(".acc-card");g&&!g.classList.contains("on")&&!f.target.closest("a")&&l(+g.dataset.i,!0)}),r.addEventListener("click",f=>{let g=f.target.closest("button");g&&l(+g.dataset.i,!0)}),new IntersectionObserver(([f])=>{c=f.isIntersecting,c?l(a):clearTimeout(o)},{threshold:.3}).observe(i),be("#recogPic").innerHTML=st("report","Hand h\xE4lt ein ausgedrucktes Berichtsblatt im Lampenlicht");let h=be("#globe"),u=null;try{u=new Intl.DisplayNames(["de-CH"],{type:"region"})}catch{}Kg(h,{accent:"#e5383b",name:f=>{try{return u&&/^[A-Z]{2}$/.test(f.id)&&u.of(f.id)||f.properties.n}catch{return f.properties.n}},chip:f=>`<span>${f}</span>`}),new MutationObserver(()=>{h.dataset.state==="nogl"&&(be("#gMsg").textContent="Die 3D-Weltkugel braucht WebGL. In diesem Browser ist es ausgeschaltet.")}).observe(h,{attributes:!0,attributeFilter:["data-state"]});for(let f of["laptop","desk","alps"])new Image().src=`${Zd}${f}.jpg`;ef(document),$s(pi(location.hash),!1)}try{n0()}catch{}v0(document)});fetch("/pages.json",{cache:"no-store"}).then(n=>n.ok?n.json():null).catch(()=>null).then(n=>(window.NOX_PAGES=n,Promise.resolve().then(()=>(kv(),q1))));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
