(()=>{var Se=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};function _s(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function Jh(n,e){return(n%e+e)%e}function Gv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Wv(n,e,t){return n!==e?(t-n)/(e-n):0}function na(n,e,t){return(1-t)*n+t*e}function $v(n,e,t,i){return na(n,e,1-Math.exp(-t*i))}function Xv(n,e=1){return e-Math.abs(Jh(n,e*2)-e)}function qv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Kv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Zv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Yv(n,e){return n+Math.random()*(e-n)}function jv(n){return n*(.5-Math.random())}function Jv(n){n!==void 0&&(gf=n);let e=gf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qv(n){return n*ta}function eb(n){return n*ls}function tb(n){return(n&n-1)===0&&n!==0}function nb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ib(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rb(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function eu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wp(){let n=aa("canvas");return n.style.display="block",n}function cs(n){n in bf||(bf[n]=!0,console.warn(n))}function Mp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function sb(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pt&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ln?ra:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:e,whitePoint:i,transfer:ra,toXYZ:xf,fromXYZ:_f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:xf,fromXYZ:_f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function lh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ur.fromArray(n,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function yh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function bb(n,e,t,i,r,s,a,o){let c;if(e.side===Ht?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===wi,o),c===null)return null;Do.copy(o),Do.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Do);return l<t.near||l>t.far?null:{distance:l,point:Do.clone(),object:n}}function ko(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Ro),n.getVertexPosition(c,Co),n.getVertexPosition(l,Po);let h=bb(n,e,t,i,Ro,Co,Po,If);if(h){let u=new F;Ui.getBarycoord(If,Ro,Co,Po,u),r&&(h.uv=Ui.getInterpolatedAttribute(r,o,c,l,u,new He)),s&&(h.uv1=Ui.getInterpolatedAttribute(s,o,c,l,u,new He)),a&&(h.normal=Ui.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};Ui.getNormal(Ro,Co,Po,d.normal),h.face=d,h.barycoord=u}return h}function wr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){let e={};for(let t=0;t<n.length;t++){let i=wr(n[t]);for(let r in i)e[r]=i[r]}return e}function xb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}function No(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ab(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ru(n,e,t,i){let r=Nb(i);switch(t){case $h:return n*e;case qh:return n*e/r.components*r.byteLength;case bl:return n*e/r.components*r.byteLength;case Kh:return n*e*2/r.components*r.byteLength;case xl:return n*e*2/r.components*r.byteLength;case Xh:return n*e*3/r.components*r.byteLength;case kn:return n*e*4/r.components*r.byteLength;case _l:return n*e*4/r.components*r.byteLength;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pa:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:case Ml:return Math.max(n,16)*Math.max(e,8)/4;case yl:case wl:return Math.max(n,8)*Math.max(e,8)/2;case El:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $l:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ql:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nb(n){switch(n){case Xn:case Vh:return{byteLength:1,components:1};case gs:case Hh:case vs:return{byteLength:2,components:1};case gl:case vl:return{byteLength:2,components:4};case ji:case ml:case si:return{byteLength:4,components:1};case Gh:case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var Ki,Zi,Ff,Lh,zf,Nh,Bf,ii,wi,Ht,ri,Mi,gr,Fh,zh,Bh,Uf,Oi,Of,Vf,Hf,Gf,Wf,$f,Xf,qf,zo,Bo,Kf,Zf,Yf,jf,Jf,Qf,ep,tp,np,sl,al,ol,vr,ll,cl,hl,ul,Uh,ip,rp,Ei,sp,ap,op,lp,cp,hp,up,Oh,yr,Sr,dl,fl,Aa,Vi,Gn,Uo,In,dp,Ta,xn,pl,Yi,Xn,Vh,Hh,gs,ml,ji,si,vs,gl,vl,bs,Gh,Wh,$h,Xh,kn,os,xs,qh,bl,Kh,xl,_l,Ra,Ca,Pa,Ia,yl,Sl,wl,Ml,El,Al,Tl,Rl,Cl,Pl,Il,Dl,kl,Ll,Nl,Fl,zl,Bl,Ul,Ol,Vl,Hl,Gl,Wl,$l,Xl,ql,Kl,ia,Oo,Fo,Ah,Th,Rh,fp,pp,Zh,mp,Ln,rn,br,ra,pt,pr,Ch,gp,vp,bp,Yh,xp,_p,yp,Sp,Ph,jh,Wn,sa,ei,Xt,gf,ta,ls,Qh,He,Dn,F,rh,vf,qe,sh,bf,xf,_f,ht,qr,Vo,ab,hs,ob,oh,Yt,Rt,Ho,ti,oa,Go,Hi,vi,On,bo,Kr,Zr,Yr,ki,Li,hr,js,xo,_o,ur,lb,Js,ch,Gi,bi,hh,yo,Ni,uh,So,dh,Wi,kt,jr,Vn,cb,hb,Fi,wo,vn,yf,Sf,$n,la,ub,wf,Jr,xi,Mo,Qs,db,fb,Mf,Ef,Af,Tf,pb,Qr,fh,an,Hn,_i,ph,yi,es,ts,Rf,mh,gh,vh,bh,xh,_h,Ui,Ep,zi,Eo,ot,qt,mb,$i,ca,Nt,Ao,gb,sn,ha,ua,Zt,vb,Cn,Sh,ns,bn,ea,Vt,ni,Cf,dr,To,Pf,Ro,Co,Po,wh,Io,If,Do,on,us,Ap,_b,yb,_n,da,Bi,Df,kf,Kt,is,rs,Wo,fa,$o,mr,Sb,ds,pa,Mh,wb,Mb,Pn,fr,Eb,Lo,fs,xr,ma,ga,Xo,va,ba,xa,_a,qo,Ko,_r,Zo,Yo,jo,yn,Xi,Jo,Qo,el,ya,qi,tl,nl,Tp,il,Sa,Eh,Lf,Nf,Ih,wa,Dh,ps,Ma,rl,nu,Tb,iu,Rb,Cb,Pb,Ib,Db,kb,Lb,kh,St,J1,ms,Ea,su=Se(()=>{Ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ff=0,Lh=1,zf=2,Nh=1,Bf=2,ii=3,wi=0,Ht=1,ri=2,Mi=0,gr=1,Fh=2,zh=3,Bh=4,Uf=5,Oi=100,Of=101,Vf=102,Hf=103,Gf=104,Wf=200,$f=201,Xf=202,qf=203,zo=204,Bo=205,Kf=206,Zf=207,Yf=208,jf=209,Jf=210,Qf=211,ep=212,tp=213,np=214,sl=0,al=1,ol=2,vr=3,ll=4,cl=5,hl=6,ul=7,Uh=0,ip=1,rp=2,Ei=0,sp=1,ap=2,op=3,lp=4,cp=5,hp=6,up=7,Oh=300,yr=301,Sr=302,dl=303,fl=304,Aa=306,Vi=1e3,Gn=1001,Uo=1002,In=1003,dp=1004,Ta=1005,xn=1006,pl=1007,Yi=1008,Xn=1009,Vh=1010,Hh=1011,gs=1012,ml=1013,ji=1014,si=1015,vs=1016,gl=1017,vl=1018,bs=1020,Gh=35902,Wh=35899,$h=1021,Xh=1022,kn=1023,os=1026,xs=1027,qh=1028,bl=1029,Kh=1030,xl=1031,_l=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,yl=35840,Sl=35841,wl=35842,Ml=35843,El=36196,Al=37492,Tl=37496,Rl=37808,Cl=37809,Pl=37810,Il=37811,Dl=37812,kl=37813,Ll=37814,Nl=37815,Fl=37816,zl=37817,Bl=37818,Ul=37819,Ol=37820,Vl=37821,Hl=36492,Gl=36494,Wl=36495,$l=36283,Xl=36284,ql=36285,Kl=36286,ia=2300,Oo=2301,Fo=2302,Ah=2400,Th=2401,Rh=2402,fp=3200,pp=3201,Zh=0,mp=1,Ln="",rn="srgb",br="srgb-linear",ra="linear",pt="srgb",pr=7680,Ch=519,gp=512,vp=513,bp=514,Yh=515,xp=516,_p=517,yp=518,Sp=519,Ph=35044,jh="300 es",Wn=2e3,sa=2001,ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gf=1234567,ta=Math.PI/180,ls=180/Math.PI;Qh={DEG2RAD:ta,RAD2DEG:ls,generateUUID:_s,clamp:it,euclideanModulo:Jh,mapLinear:Gv,inverseLerp:Wv,lerp:na,damp:$v,pingpong:Xv,smoothstep:qv,smootherstep:Kv,randInt:Zv,randFloat:Yv,randFloatSpread:jv,seededRandom:Jv,degToRad:Qv,radToDeg:eb,isPowerOfTwo:tb,ceilPowerOfTwo:nb,floorPowerOfTwo:ib,setQuaternionFromProperEuler:rb,normalize:nn,denormalize:ss},He=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*v,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let w=Math.sqrt(M),A=Math.atan2(w,p*_);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}let b=o*_;if(c=c*m+d*b,l=l*m+f*b,h=h*m+g*b,u=u*m+v*b,m===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new F,vf=new Dn,qe=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=r[0],m=r[3],p=r[6],_=r[1],M=r[4],b=r[7],w=r[2],A=r[5],C=r[8];return s[0]=a*v+o*_+c*w,s[3]=a*m+o*M+c*A,s[6]=a*p+o*b+c*C,s[1]=l*v+h*_+u*w,s[4]=l*m+h*M+u*A,s[7]=l*p+h*b+u*C,s[2]=d*v+f*_+g*w,s[5]=d*m+f*M+g*A,s[8]=d*p+f*b+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,g=t*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sh.makeScale(e,t)),this}rotate(e){return this.premultiply(sh.makeRotation(-e)),this}translate(e,t){return this.premultiply(sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sh=new qe;bf={};xf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht=sb();Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=aa("canvas")),qr.width=e.width,qr.height=e.height;let r=qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Si(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ab=0,hs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ah(r[a].image)):s.push(ah(r[a]))}else s=ah(r);i.url=s}return t||(e.images[this.uuid]=i),i}};ob=0,oh=new F,Yt=class n extends ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gn,r=Gn,s=xn,a=Yi,o=kn,c=Xn,l=n.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=_s(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Oh;Yt.DEFAULT_ANISOTROPY=1;Rt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,b=(f+1)/2,w=(p+1)/2,A=(h+d)/4,C=(u+v)/4,P=(g+m)/4;return M>b&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=C/i):b>w?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=A/r,s=P/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=C/s,r=P/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Yt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Ho{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends Yt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Go=class extends Yt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(s,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),xo.subVectors(this.max,js),Kr.subVectors(e.a,js),Zr.subVectors(e.b,js),Yr.subVectors(e.c,js),ki.subVectors(Zr,Kr),Li.subVectors(Yr,Zr),hr.subVectors(Kr,Yr);let t=[0,-ki.z,ki.y,0,-Li.z,Li.y,0,-hr.z,hr.y,ki.z,0,-ki.x,Li.z,0,-Li.x,hr.z,0,-hr.x,-ki.y,ki.x,0,-Li.y,Li.x,0,-hr.y,hr.x,0];return!lh(t,Kr,Zr,Yr,xo)||(t=[1,0,0,0,1,0,0,0,1],!lh(t,Kr,Zr,Yr,xo))?!1:(_o.crossVectors(ki,Li),t=[_o.x,_o.y,_o.z],lh(t,Kr,Zr,Yr,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,bo=new Hi,Kr=new F,Zr=new F,Yr=new F,ki=new F,Li=new F,hr=new F,js=new F,xo=new F,_o=new F,ur=new F;lb=new Hi,Js=new F,ch=new F,Gi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Js,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(ch)),this.expandByPoint(Js.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bi=new F,hh=new F,yo=new F,Ni=new F,uh=new F,So=new F,dh=new F,Wi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){hh.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(hh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(yo),o=Ni.dot(this.direction),c=-Ni.dot(yo),l=Ni.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hh).addScaledVector(yo,d),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let i=bi.dot(this.direction),r=bi.dot(bi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,r,s){uh.subVectors(t,e),So.subVectors(i,e),dh.crossVectors(uh,So);let a=this.direction.dot(dh),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,e);let c=o*this.direction.dot(So.crossVectors(Ni,So));if(c<0)return null;let l=o*this.direction.dot(uh.cross(Ni));if(l<0||c+l>a)return null;let h=-o*Ni.dot(dh);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class n{constructor(e,t,i,r,s,a,o,c,l,h,u,d,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,i,r,s,a,o,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/jr.setFromMatrixColumn(e,0).length(),s=1/jr.setFromMatrixColumn(e,1).length(),a=1/jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cb,e,hb)}lookAt(e,t,i){let r=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Fi.crossVectors(i,vn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Fi.crossVectors(i,vn)),Fi.normalize(),wo.crossVectors(vn,Fi),r[0]=Fi.x,r[4]=wo.x,r[8]=vn.x,r[1]=Fi.y,r[5]=wo.y,r[9]=vn.y,r[2]=Fi.z,r[6]=wo.z,r[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],M=i[7],b=i[11],w=i[15],A=r[0],C=r[4],P=r[8],S=r[12],y=r[1],I=r[5],L=r[9],U=r[13],V=r[2],D=r[6],O=r[10],Y=r[14],H=r[3],ee=r[7],oe=r[11],pe=r[15];return s[0]=a*A+o*y+c*V+l*H,s[4]=a*C+o*I+c*D+l*ee,s[8]=a*P+o*L+c*O+l*oe,s[12]=a*S+o*U+c*Y+l*pe,s[1]=h*A+u*y+d*V+f*H,s[5]=h*C+u*I+d*D+f*ee,s[9]=h*P+u*L+d*O+f*oe,s[13]=h*S+u*U+d*Y+f*pe,s[2]=g*A+v*y+m*V+p*H,s[6]=g*C+v*I+m*D+p*ee,s[10]=g*P+v*L+m*O+p*oe,s[14]=g*S+v*U+m*Y+p*pe,s[3]=_*A+M*y+b*V+w*H,s[7]=_*C+M*I+b*D+w*ee,s[11]=_*P+M*L+b*O+w*oe,s[15]=_*S+M*U+b*Y+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*o*d+i*l*d+r*o*f-i*c*f)+v*(+t*c*f-t*l*d+s*a*d-r*a*f+r*l*h-s*c*h)+m*(+t*l*u-t*o*f-s*a*u+i*a*f+s*o*h-i*l*h)+p*(-r*o*h-t*c*u+t*o*d+r*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*l-v*d*l+v*c*f-o*m*f-u*c*p+o*d*p,M=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,b=h*v*l-g*u*l+g*o*f-a*v*f-h*o*p+a*u*p,w=g*u*c-h*v*c-g*o*d+a*v*d+h*o*m-a*u*m,A=t*_+i*M+r*b+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=_*C,e[1]=(v*d*s-u*m*s-v*r*f+i*m*f+u*r*p-i*d*p)*C,e[2]=(o*m*s-v*c*s+v*r*l-i*m*l-o*r*p+i*c*p)*C,e[3]=(u*c*s-o*d*s-u*r*l+i*d*l+o*r*f-i*c*f)*C,e[4]=M*C,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*C,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*p-t*c*p)*C,e[7]=(a*d*s-h*c*s+h*r*l-t*d*l-a*r*f+t*c*f)*C,e[8]=b*C,e[9]=(g*u*s-h*v*s-g*i*f+t*v*f+h*i*p-t*u*p)*C,e[10]=(a*v*s-g*o*s+g*i*l-t*v*l-a*i*p+t*o*p)*C,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*f-t*o*f)*C,e[12]=w*C,e[13]=(h*v*r-g*u*r+g*i*d-t*v*d-h*i*m+t*u*m)*C,e[14]=(g*o*r-a*v*r-g*i*c+t*v*c+a*i*m-t*o*m)*C,e[15]=(a*u*r-h*o*r+h*i*c-t*u*c-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,g=s*u,v=a*h,m=a*u,p=o*u,_=c*l,M=c*h,b=c*u,w=i.x,A=i.y,C=i.z;return r[0]=(1-(v+p))*w,r[1]=(f+b)*w,r[2]=(g-M)*w,r[3]=0,r[4]=(f-b)*A,r[5]=(1-(d+p))*A,r[6]=(m+_)*A,r[7]=0,r[8]=(g+M)*C,r[9]=(m-_)*C,r[10]=(1-(d+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=jr.set(r[0],r[1],r[2]).length(),a=jr.set(r[4],r[5],r[6]).length(),o=jr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vn.copy(this);let l=1/s,h=1/a,u=1/o;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Wn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),g,v;if(c)g=s/(a-s),v=a*s/(a-s);else if(o===Wn)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===sa)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Wn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),g,v;if(c)g=1/(a-s),v=a/(a-s);else if(o===Wn)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===sa)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},jr=new F,Vn=new kt,cb=new F(0,0,0),hb=new F(1,1,1),Fi=new F,wo=new F,vn=new F,yf=new kt,Sf=new Dn,$n=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ub=0,wf=new F,Jr=new Dn,xi=new kt,Mo=new F,Qs=new F,db=new F,fb=new Dn,Mf=new F(1,0,0),Ef=new F(0,1,0),Af=new F(0,0,1),Tf={type:"added"},pb={type:"removed"},Qr={type:"childadded",child:null},fh={type:"childremoved",child:null},an=class n extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new $n,i=new Dn,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new kt},normalMatrix:{value:new qe}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Af,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mo.copy(e):Mo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Qs,Mo,this.up):xi.lookAt(Mo,Qs,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Jr.setFromRotationMatrix(xi),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tf),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pb),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tf),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,db),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,fb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};an.DEFAULT_UP=new F(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Hn=new F,_i=new F,ph=new F,yi=new F,es=new F,ts=new F,Rf=new F,mh=new F,gh=new F,vh=new F,bh=new Rt,xh=new Rt,_h=new Rt,Ui=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hn.subVectors(e,t),r.cross(Hn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Hn.subVectors(r,t),_i.subVectors(i,t),ph.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(_i),c=Hn.dot(ph),l=_i.dot(_i),h=_i.dot(ph),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yi.x),c.addScaledVector(a,yi.y),c.addScaledVector(o,yi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return bh.setScalar(0),xh.setScalar(0),_h.setScalar(0),bh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,i),_h.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bh,s.x),a.addScaledVector(xh,s.y),a.addScaledVector(_h,s.z),a}static isFrontFacing(e,t,i,r){return Hn.subVectors(i,t),_i.subVectors(e,t),Hn.cross(_i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Hn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;es.subVectors(r,i),ts.subVectors(s,i),mh.subVectors(e,i);let c=es.dot(mh),l=ts.dot(mh);if(c<=0&&l<=0)return t.copy(i);gh.subVectors(e,r);let h=es.dot(gh),u=ts.dot(gh);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(es,a);vh.subVectors(e,s);let f=es.dot(vh),g=ts.dot(vh);if(g>=0&&f<=g)return t.copy(s);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(ts,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Rf.subVectors(s,r),o=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Rf,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=Jh(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=yh(a,s,e+1/3),this.g=yh(a,s,e),this.b=yh(a,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=Ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ht.workingToColorSpace(qt.copy(this),e),Math.round(it(qt.r*255,0,255))*65536+Math.round(it(qt.g*255,0,255))*256+Math.round(it(qt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(qt.copy(this),t);let i=qt.r,r=qt.g,s=qt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=rn){ht.workingToColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,r=qt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Eo);let i=na(zi.h,Eo.h,t),r=na(zi.s,Eo.s,t),s=na(zi.l,Eo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new ot;ot.NAMES=Ep;mb=0,$i=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=gr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Bo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Bo&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ca=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nt=new F,Ao=new He,gb=0,sn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ph,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),r=nn(r,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ph&&(e.usage=this.usage),e}},ha=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ua=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Zt=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},vb=0,Cn=new kt,Sh=new an,ns=new F,bn=new Hi,ea=new Hi,Vt=new F,ni=class n extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(bn.min,ea.min),bn.expandByPoint(Vt),Vt.addVectors(bn.max,ea.max),bn.expandByPoint(Vt)):(bn.expandByPoint(ea.min),bn.expandByPoint(ea.max))}bn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Vt.fromBufferAttribute(o,l),c&&(ns.fromBufferAttribute(e,l),Vt.add(ns)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new F,c[P]=new F;let l=new F,h=new F,u=new F,d=new He,f=new He,g=new He,v=new F,m=new F;function p(P,S,y){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[P].add(v),o[S].add(v),o[y].add(v),c[P].add(m),c[S].add(m),c[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,S=_.length;P<S;++P){let y=_[P],I=y.start,L=y.count;for(let U=I,V=I+L;U<V;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new F,b=new F,w=new F,A=new F;function C(P){w.fromBufferAttribute(r,P),A.copy(w);let S=o[P];M.copy(S),M.sub(w.multiplyScalar(w.dot(S))).normalize(),b.crossVectors(A,S);let I=b.dot(c[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,S=_.length;P<S;++P){let y=_[P],I=y.start,L=y.count;for(let U=I,V=I+L;U<V;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new sn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new kt,dr=new Wi,To=new Gi,Pf=new F,Ro=new F,Co=new F,Po=new F,wh=new F,Io=new F,If=new F,Do=new F,on=class extends an{constructor(e=new ni,t=new ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Io.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(wh.fromBufferAttribute(u,e),a?Io.addScaledVector(wh,h):Io.addScaledVector(wh.sub(t),h))}t.add(Io)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),dr.copy(e.ray).recast(e.near),!(To.containsPoint(dr.origin)===!1&&(dr.intersectSphere(To,Pf)===null||dr.origin.distanceToSquared(Pf)>(e.far-e.near)**2))&&(Cf.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Cf),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,w=M;b<w;b+=3){let A=o.getX(b),C=o.getX(b+1),P=o.getX(b+2);r=ko(this,p,e,i,l,h,u,A,C,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);r=ko(this,a,e,i,l,h,u,_,M,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,w=M;b<w;b+=3){let A=b,C=b+1,P=b+2;r=ko(this,p,e,i,l,h,u,A,C,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=m,M=m+1,b=m+2;r=ko(this,a,e,i,l,h,u,_,M,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};us=class n extends ni{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(v,m,p,_,M,b,w,A,C,P,S){let y=b/C,I=w/P,L=b/2,U=w/2,V=A/2,D=C+1,O=P+1,Y=0,H=0,ee=new F;for(let oe=0;oe<O;oe++){let pe=oe*I-U;for(let xe=0;xe<D;xe++){let de=xe*y-L;ee[v]=de*_,ee[m]=pe*M,ee[p]=V,l.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[p]=A>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(xe/C),u.push(1-oe/P),Y+=1}}for(let oe=0;oe<P;oe++)for(let pe=0;pe<C;pe++){let xe=d+pe+D*oe,de=d+pe+D*(oe+1),Le=d+(pe+1)+D*(oe+1),Ae=d+(pe+1)+D*oe;c.push(xe,de,Ae),c.push(de,Le,Ae),H+=6}o.addGroup(f,H,S),f+=H,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ap={clone:wr,merge:jt},_b=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_b,this.fragmentShader=yb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=xb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},da=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new F,Df=new He,kf=new He,Kt=class extends da{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Df,kf),t.subVectors(kf,Df)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ta*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,rs=1,Wo=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(is,rs,e,t);r.layers=this.layers,this.add(r);let s=new Kt(is,rs,e,t);s.layers=this.layers,this.add(s);let a=new Kt(is,rs,e,t);a.layers=this.layers,this.add(a);let o=new Kt(is,rs,e,t);o.layers=this.layers,this.add(o);let c=new Kt(is,rs,e,t);c.layers=this.layers,this.add(c);let l=new Kt(is,rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fa=class extends Yt{constructor(e=[],t=yr,i,r,s,a,o,c,l,h){super(e,t,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$o=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new us(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:Mi});s.uniforms.tEquirect.value=t;let a=new on(r,s),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=xn),new Wo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},mr=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sb={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sb)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pa=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mh=new F,wb=new F,Mb=new qe,Pn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Mh.subVectors(i,t).cross(wb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mb.getNormalMatrix(e),r=this.coplanarPoint(Mh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fr=new Gi,Eb=new He(.5,.5),Lo=new F,fs=class{constructor(e=new Pn,t=new Pn,i=new Pn,r=new Pn,s=new Pn,a=new Pn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],_=s[12],M=s[13],b=s[14],w=s[15];if(r[0].setComponents(l-a,f-h,p-g,w-_).normalize(),r[1].setComponents(l+a,f+h,p+g,w+_).normalize(),r[2].setComponents(l+o,f+u,p+v,w+M).normalize(),r[3].setComponents(l-o,f-u,p-v,w-M).normalize(),i)r[4].setComponents(c,d,m,b).normalize(),r[5].setComponents(l-c,f-d,p-m,w-b).normalize();else if(r[4].setComponents(l-c,f-d,p-m,w-b).normalize(),t===Wn)r[5].setComponents(l+c,f+d,p+m,w+b).normalize();else if(t===sa)r[5].setComponents(c,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){fr.center.set(0,0,0);let t=Eb.distanceTo(e.center);return fr.radius=.7071067811865476+t,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Lo.x=r.normal.x>0?e.max.x:e.min.x,Lo.y=r.normal.y>0?e.max.y:e.min.y,Lo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xr=class extends Yt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ma=class extends Yt{constructor(e,t,i=ji,r,s,a,o=In,c=In,l,h=os,u=1){if(h!==os&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ga=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xo=class n extends ni{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(s.slice(),3)),this.setAttribute("uv",new Zt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new F,b=new F,w=new F;for(let A=0;A<t.length;A+=3)f(t[A+0],M),f(t[A+1],b),f(t[A+2],w),c(M,b,w,_)}function c(_,M,b,w){let A=w+1,C=[];for(let P=0;P<=A;P++){C[P]=[];let S=_.clone().lerp(b,P/A),y=M.clone().lerp(b,P/A),I=A-P;for(let L=0;L<=I;L++)L===0&&P===A?C[P][L]=S:C[P][L]=S.clone().lerp(y,L/I)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){let y=Math.floor(S/2);S%2===0?(d(C[P][y+1]),d(C[P+1][y]),d(C[P][y])):(d(C[P][y+1]),d(C[P+1][y+1]),d(C[P+1][y]))}}function l(_){let M=new F;for(let b=0;b<s.length;b+=3)M.x=s[b+0],M.y=s[b+1],M.z=s[b+2],M.normalize().multiplyScalar(_),s[b+0]=M.x,s[b+1]=M.y,s[b+2]=M.z}function h(){let _=new F;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];let b=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(b,1-w)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],b=a[_+2],w=a[_+4],A=Math.max(M,b,w),C=Math.min(M,b,w);A>.9&&C<.1&&(M<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,M){let b=_*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function g(){let _=new F,M=new F,b=new F,w=new F,A=new He,C=new He,P=new He;for(let S=0,y=0;S<s.length;S+=9,y+=6){_.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),b.set(s[S+6],s[S+7],s[S+8]),A.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),w.copy(_).add(M).add(b).divideScalar(3);let I=m(w);v(A,y+0,_,I),v(C,y+2,M,I),v(P,y+4,b,I)}}function v(_,M,b,w){w<0&&_.x===1&&(a[M]=_.x-1),b.x===0&&b.z===0&&(a[M]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},va=class n extends Xo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ba=class n extends ni{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let M=0;M<l;M++){let b=M*u-s;g.push(b,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let M=_+l*p,b=_+l*(p+1),w=_+1+l*(p+1),A=_+1+l*p;f.push(M,b,A),f.push(b,w,A)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},xa=class n extends ni{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,d=new F,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let _=[],M=p/i,b=0;p===0&&a===0?b=.5/t:p===i&&c===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let A=w/t;u.x=-e*Math.cos(r+A*s)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(r+A*s)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+b,1-M),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let M=h[p][_+1],b=h[p][_],w=h[p+1][_],A=h[p+1][_+1];(p!==0||a>0)&&f.push(M,b,A),(p!==i-1||c<Math.PI)&&f.push(b,w,A)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_a=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qo=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};_r=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends _r{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:s=e,o=2*t-i;break;case Rh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Th:a=e,c=2*i-t;break;case Rh:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let w=0;w!==o;++w)s[w]=p*a[h+w]+_*a[l+w]+M*a[c+w]+b*a[u+w];return s}},Yo=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},jo=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case Oo:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Ab(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Fo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Oo;Xi=class extends yn{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=ia;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;Jo=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};Jo.prototype.ValueTypeName="color";Qo=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};Qo.prototype.ValueTypeName="number";el=class extends _r{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Dn.slerpFlat(s,0,a,l-o,a,l,c);return s}},ya=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends yn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ia;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;tl=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};tl.prototype.ValueTypeName="vector";nl=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Tp=new nl,il=class{constructor(e){this.manager=e!==void 0?e:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";Sa=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Eh=new kt,Lf=new F,Nf=new F,Ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wa=class extends da{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dh=class extends Ih{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ma=class extends Sa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},rl=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},nu="\\[\\]\\.:\\/",Tb=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",Rb="[^"+nu.replace("\\.","")+"]",Cb=/((?:WC+[\/:])*)/.source.replace("WC",iu),Pb=/(WCOD+)?/.source.replace("WCOD",Rb),Ib=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Db=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),kb=new RegExp("^"+Cb+Pb+Ib+Db+"$"),Lb=["material","materials","bones","map"],kh=class{constructor(e,t,i){let r=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tb,"")}static parseTrackName(e){let t=kb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Lb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=kh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];J1=new Float32Array(1),ms=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ea=class extends ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function jp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function zb(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}function by(n,e,t,i,r,s,a){let o=new ot(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function v(M){let b=!1,w=g(M);w===null?p(o,c):w&&w.isColor&&(p(w,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,b){let w=g(b);w&&(w.isCubeTexture||w.mapping===Aa)?(h===void 0&&(h=new on(new us(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:wr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Mr.copy(b.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(Mr)),h.material.toneMapped=ht.getTransfer(w.colorSpace)!==pt,(u!==w||d!==w.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new on(new ba(2,2),new _n({name:"BackgroundMaterial",uniforms:wr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ht.getTransfer(w.colorSpace)!==pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,b){M.getRGB(Zl,tu(n)),i.buffers.color.setClear(Zl.r,Zl.g,Zl.b,b,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:v,addToRenderList:m,dispose:_}}function xy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(y,I,L,U,V){let D=!1,O=u(U,L,I);s!==O&&(s=O,l(s.object)),D=f(y,U,L,V),D&&g(y,U,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,b(y,I,L,U),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,I,L){let U=L.wireframe===!0,V=i[y.id];V===void 0&&(V={},i[y.id]=V);let D=V[I.id];D===void 0&&(D={},V[I.id]=D);let O=D[U];return O===void 0&&(O=d(c()),D[U]=O),O}function d(y){let I=[],L=[],U=[];for(let V=0;V<t;V++)I[V]=0,L[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,I,L,U){let V=s.attributes,D=I.attributes,O=0,Y=L.getAttributes();for(let H in Y)if(Y[H].location>=0){let oe=V[H],pe=D[H];if(pe===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor)),oe===void 0||oe.attribute!==pe||pe&&oe.data!==pe.data)return!0;O++}return s.attributesNum!==O||s.index!==U}function g(y,I,L,U){let V={},D=I.attributes,O=0,Y=L.getAttributes();for(let H in Y)if(Y[H].location>=0){let oe=D[H];oe===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor));let pe={};pe.attribute=oe,oe&&oe.data&&(pe.data=oe.data),V[H]=pe,O++}s.attributes=V,s.attributesNum=O,s.index=U}function v(){let y=s.newAttributes;for(let I=0,L=y.length;I<L;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let L=s.newAttributes,U=s.enabledAttributes,V=s.attributeDivisors;L[y]=1,U[y]===0&&(n.enableVertexAttribArray(y),U[y]=1),V[y]!==I&&(n.vertexAttribDivisor(y,I),V[y]=I)}function _(){let y=s.newAttributes,I=s.enabledAttributes;for(let L=0,U=I.length;L<U;L++)I[L]!==y[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function M(y,I,L,U,V,D,O){O===!0?n.vertexAttribIPointer(y,I,L,V,D):n.vertexAttribPointer(y,I,L,U,V,D)}function b(y,I,L,U){v();let V=U.attributes,D=L.getAttributes(),O=I.defaultAttributeValues;for(let Y in D){let H=D[Y];if(H.location>=0){let ee=V[Y];if(ee===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){let oe=ee.normalized,pe=ee.itemSize,xe=e.get(ee);if(xe===void 0)continue;let de=xe.buffer,Le=xe.type,Ae=xe.bytesPerElement,X=Le===n.INT||Le===n.UNSIGNED_INT||ee.gpuType===ml;if(ee.isInterleavedBufferAttribute){let j=ee.data,ue=j.stride,Ee=ee.offset;if(j.isInstancedInterleavedBuffer){for(let ye=0;ye<H.locationSize;ye++)p(H.location+ye,j.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<H.locationSize;ye++)m(H.location+ye);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ye=0;ye<H.locationSize;ye++)M(H.location+ye,pe/H.locationSize,Le,oe,ue*Ae,(Ee+pe/H.locationSize*ye)*Ae,X)}else{if(ee.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)p(H.location+j,ee.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);n.bindBuffer(n.ARRAY_BUFFER,de);for(let j=0;j<H.locationSize;j++)M(H.location+j,pe/H.locationSize,Le,oe,pe*Ae,pe/H.locationSize*j*Ae,X)}}else if(O!==void 0){let oe=O[Y];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(H.location,oe);break;case 3:n.vertexAttrib3fv(H.location,oe);break;case 4:n.vertexAttrib4fv(H.location,oe);break;default:n.vertexAttrib1fv(H.location,oe)}}}}_()}function w(){P();for(let y in i){let I=i[y];for(let L in I){let U=I[L];for(let V in U)h(U[V].object),delete U[V];delete I[L]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;let I=i[y.id];for(let L in I){let U=I[L];for(let V in U)h(U[V].object),delete U[V];delete I[L]}delete i[y.id]}function C(y){for(let I in i){let L=i[I];if(L[y.id]===void 0)continue;let U=L[y.id];for(let V in U)h(U[V].object),delete U[V];delete L[y.id]}}function P(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function _y(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function yy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==kn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Xn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==si&&!P)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:w,maxSamples:A}}function Sy(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Pn,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,M=_*4,b=p.clippingState||null;c.value=b,b=h(g,d,M,f);for(let w=0;w!==M;++w)b[w]=t[w];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,b=f;M!==v;++M,b+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function wy(n){let e=new WeakMap;function t(a,o){return o===dl?a.mapping=yr:o===fl&&(a.mapping=Sr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===dl||o===fl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new $o(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Ey(n){let e=[],t=[],i=[],r=n,s=n-Ss+1+Rp.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Ss?c=Rp[a-n+Ss-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),M=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,P=A>2?0:-1,S=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];_.set(S,v*g*A),M.set(d,m*g*A);let y=[A,A,A,A,A,A];b.set(y,p*g*A)}let w=new ni;w.setAttribute("position",new sn(_,v)),w.setAttribute("uv",new sn(M,m)),w.setAttribute("faceIndex",new sn(b,p)),e.push(w),r>Ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ip(n,e,t){let i=new ti(n,e,t);return i.texture.mapping=Aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ay(n,e,t){let i=new Float32Array(Tr),r=new F(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_u(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Dp(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_u(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function kp(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function _u(){return`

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
	`}function Ty(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===dl||c===fl,h=c===yr||c===Sr;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Jl(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Jl(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ry(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&cs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Cy(n,e,t,i){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let M=0,b=_.length;M<b;M+=3){let w=_[M+0],A=_[M+1],C=_[M+2];d.push(w,A,A,C,C,w)}}else if(g!==void 0){let _=g.array;v=g.version;for(let M=0,b=_.length/3-1;M<b;M+=3){let w=M+0,A=M+1,C=M+2;d.push(w,A,A,C,C,w)}}else return;let m=new(eu(d)?ua:ha)(d,1);m.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Py(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Iy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Dy(n,e,t){let i=new WeakMap,r=new Rt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let b=o.attributes.position.count*M,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*w*4*u),C=new oa(A,b,w,u);C.type=si,C.needsUpdate=!0;let P=M*4;for(let y=0;y<u;y++){let I=m[y],L=p[y],U=_[y],V=b*w*4*y;for(let D=0;D<I.count;D++){let O=D*P;f===!0&&(r.fromBufferAttribute(I,D),A[V+O+0]=r.x,A[V+O+1]=r.y,A[V+O+2]=r.z,A[V+O+3]=0),g===!0&&(r.fromBufferAttribute(L,D),A[V+O+4]=r.x,A[V+O+5]=r.y,A[V+O+6]=r.z,A[V+O+7]=0),v===!0&&(r.fromBufferAttribute(U,D),A[V+O+8]=r.x,A[V+O+9]=r.y,A[V+O+10]=r.z,A[V+O+11]=U.itemSize===4?r.w:1)}}d={count:u,texture:C,size:new He(b,w)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function ky(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}function Ms(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Np[r];if(s===void 0&&(s=new Float32Array(r),Np[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=Fp[e];t===void 0&&(t=new Int32Array(e),Fp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function By(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ft(t,i))return;Up.set(i),n.uniformMatrix2fv(this.addr,!1,Up),zt(t,i)}}function Uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ft(t,i))return;Bp.set(i),n.uniformMatrix3fv(this.addr,!1,Bp),zt(t,i)}}function Oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ft(t,i))return;zp.set(i),n.uniformMatrix4fv(this.addr,!1,zp),zt(t,i)}}function Vy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function $y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function Zy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Lp.compareFunction=Yh,s=Lp):s=Jp,t.setTexture2D(e||s,r)}function Yy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||em,r)}function jy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||tm,r)}function Jy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Qp,r)}function Qy(n){switch(n){case 5126:return Ly;case 35664:return Ny;case 35665:return Fy;case 35666:return zy;case 35674:return By;case 35675:return Uy;case 35676:return Oy;case 5124:case 35670:return Vy;case 35667:case 35671:return Hy;case 35668:case 35672:return Gy;case 35669:case 35673:return Wy;case 5125:return $y;case 36294:return Xy;case 36295:return qy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Jy}}function eS(n,e){n.uniform1fv(this.addr,e)}function tS(n,e){let t=Ms(e,this.size,2);n.uniform2fv(this.addr,t)}function nS(n,e){let t=Ms(e,this.size,3);n.uniform3fv(this.addr,t)}function iS(n,e){let t=Ms(e,this.size,4);n.uniform4fv(this.addr,t)}function rS(n,e){let t=Ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sS(n,e){let t=Ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function aS(n,e){let t=Ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oS(n,e){n.uniform1iv(this.addr,e)}function lS(n,e){n.uniform2iv(this.addr,e)}function cS(n,e){n.uniform3iv(this.addr,e)}function hS(n,e){n.uniform4iv(this.addr,e)}function uS(n,e){n.uniform1uiv(this.addr,e)}function dS(n,e){n.uniform2uiv(this.addr,e)}function fS(n,e){n.uniform3uiv(this.addr,e)}function pS(n,e){n.uniform4uiv(this.addr,e)}function mS(n,e,t){let i=this.cache,r=e.length,s=ec(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Jp,s[a])}function gS(n,e,t){let i=this.cache,r=e.length,s=ec(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||em,s[a])}function vS(n,e,t){let i=this.cache,r=e.length,s=ec(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||tm,s[a])}function bS(n,e,t){let i=this.cache,r=e.length,s=ec(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Qp,s[a])}function xS(n){switch(n){case 5126:return eS;case 35664:return tS;case 35665:return nS;case 35666:return iS;case 35674:return rS;case 35675:return sS;case 35676:return aS;case 5124:case 35670:return oS;case 35667:case 35671:return lS;case 35668:case 35672:return cS;case 35669:case 35673:return hS;case 5125:return uS;case 36294:return dS;case 36295:return fS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return vS;case 36289:case 36303:case 36311:case 36292:return bS}}function Op(n,e){n.seq.push(e),n.map[e.id]=e}function _S(n,e,t){let i=n.name,r=i.length;for(uu.lastIndex=0;;){let s=uu.exec(i),a=uu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Op(t,l===void 0?new du(o,n,e):new fu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new pu(o),Op(t,u)),t=u}}}function Vp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function wS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function MS(n){ht._getMatrix(Hp,ht.workingColorSpace,n);let e=`mat3( ${Hp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case ra:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+wS(n.getShaderSource(e),o)}else return s}function ES(n,e){let t=MS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function AS(n,e){let t;switch(e){case sp:t="Linear";break;case ap:t="Reinhard";break;case op:t="Cineon";break;case lp:t="ACESFilmic";break;case hp:t="AgX";break;case up:t="Neutral";break;case cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function TS(){ht.getLuminanceCoefficients(jl);let n=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function CS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Da(n){return n!==""}function Wp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $p(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function mu(n){return n.replace(IS,kS)}function kS(n,e){let t=et[e];if(t===void 0){let i=DS.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return mu(t)}function Xp(n){return n.replace(LS,NS)}function NS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function FS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function zS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case Sr:e="ENVMAP_TYPE_CUBE";break;case Aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function BS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Sr&&(e="ENVMAP_MODE_REFRACTION"),e}function US(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uh:e="ENVMAP_BLENDING_MULTIPLY";break;case ip:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function OS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function VS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=FS(t),l=zS(t),h=BS(t),u=US(t),d=OS(t),f=RS(t),g=CS(s),v=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Da).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(m=[qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?et.tonemapping_pars_fragment:"",t.toneMapping!==Ei?AS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,ES("linearToOutputTexel",t.outputColorSpace),TS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),a=mu(a),a=Wp(a,t),a=$p(a,t),o=mu(o),o=Wp(o,t),o=$p(o,t),a=Xp(a),o=Xp(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+a,b=_+p+o,w=Vp(r,r.VERTEX_SHADER,M),A=Vp(r,r.FRAGMENT_SHADER,b);r.attachShader(v,w),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(I){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(v)||"",U=r.getShaderInfoLog(w)||"",V=r.getShaderInfoLog(A)||"",D=L.trim(),O=U.trim(),Y=V.trim(),H=!0,ee=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,w,A);else{let oe=Gp(r,w,"vertex"),pe=Gp(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+oe+`
`+pe)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||Y==="")&&(ee=!1);ee&&(I.diagnostics={runnable:H,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(w),r.deleteShader(A),P=new ws(r,v),S=PS(r,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,yS)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=SS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}function GS(n,e,t,i,r,s,a){let o=new la,c=new gu,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,I,L,U){let V=L.fog,D=U.geometry,O=S.isMeshStandardMaterial?L.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),H=Y&&Y.mapping===Aa?Y.image.height:null,ee=g[S.type];S.precision!==null&&(f=r.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let oe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,pe=oe!==void 0?oe.length:0,xe=0;D.morphAttributes.position!==void 0&&(xe=1),D.morphAttributes.normal!==void 0&&(xe=2),D.morphAttributes.color!==void 0&&(xe=3);let de,Le,Ae,X;if(ee){let ft=ai[ee];de=ft.vertexShader,Le=ft.fragmentShader}else de=S.vertexShader,Le=S.fragmentShader,c.update(S),Ae=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);let j=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ee=U.isInstancedMesh===!0,ye=U.isBatchedMesh===!0,Ye=!!S.map,K=!!S.matcap,T=!!Y,Ne=!!S.aoMap,ge=!!S.lightMap,_e=!!S.bumpMap,G=!!S.normalMap,ce=!!S.displacementMap,te=!!S.emissiveMap,Pe=!!S.metalnessMap,ze=!!S.roughnessMap,je=S.anisotropy>0,R=S.clearcoat>0,x=S.dispersion>0,B=S.iridescence>0,Z=S.sheen>0,Q=S.transmission>0,q=je&&!!S.anisotropyMap,Fe=R&&!!S.clearcoatMap,le=R&&!!S.clearcoatNormalMap,Ie=R&&!!S.clearcoatRoughnessMap,De=B&&!!S.iridescenceMap,se=B&&!!S.iridescenceThicknessMap,be=Z&&!!S.sheenColorMap,Ge=Z&&!!S.sheenRoughnessMap,ke=!!S.specularMap,me=!!S.specularColorMap,Je=!!S.specularIntensityMap,k=Q&&!!S.transmissionMap,ae=Q&&!!S.thicknessMap,he=!!S.gradientMap,Te=!!S.alphaMap,ne=S.alphaTest>0,J=!!S.alphaHash,Ce=!!S.extensions,Ze=Ei;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ze=n.toneMapping);let _t={shaderID:ee,shaderType:S.type,shaderName:S.name,vertexShader:de,fragmentShader:Le,defines:S.defines,customVertexShaderID:Ae,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ye,batchingColor:ye&&U._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&U.instanceColor!==null,instancingMorph:Ee&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:br,alphaToCoverage:!!S.alphaToCoverage,map:Ye,matcap:K,envMap:T,envMapMode:T&&Y.mapping,envMapCubeUVHeight:H,aoMap:Ne,lightMap:ge,bumpMap:_e,normalMap:G,displacementMap:d&&ce,emissiveMap:te,normalMapObjectSpace:G&&S.normalMapType===mp,normalMapTangentSpace:G&&S.normalMapType===Zh,metalnessMap:Pe,roughnessMap:ze,anisotropy:je,anisotropyMap:q,clearcoat:R,clearcoatMap:Fe,clearcoatNormalMap:le,clearcoatRoughnessMap:Ie,dispersion:x,iridescence:B,iridescenceMap:De,iridescenceThicknessMap:se,sheen:Z,sheenColorMap:be,sheenRoughnessMap:Ge,specularMap:ke,specularColorMap:me,specularIntensityMap:Je,transmission:Q,transmissionMap:k,thicknessMap:ae,gradientMap:he,opaque:S.transparent===!1&&S.blending===gr&&S.alphaToCoverage===!1,alphaMap:Te,alphaTest:ne,alphaHash:J,combine:S.combine,mapUv:Ye&&v(S.map.channel),aoMapUv:Ne&&v(S.aoMap.channel),lightMapUv:ge&&v(S.lightMap.channel),bumpMapUv:_e&&v(S.bumpMap.channel),normalMapUv:G&&v(S.normalMap.channel),displacementMapUv:ce&&v(S.displacementMap.channel),emissiveMapUv:te&&v(S.emissiveMap.channel),metalnessMapUv:Pe&&v(S.metalnessMap.channel),roughnessMapUv:ze&&v(S.roughnessMap.channel),anisotropyMapUv:q&&v(S.anisotropyMap.channel),clearcoatMapUv:Fe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&v(S.sheenRoughnessMap.channel),specularMapUv:ke&&v(S.specularMap.channel),specularColorMapUv:me&&v(S.specularColorMap.channel),specularIntensityMapUv:Je&&v(S.specularIntensityMap.channel),transmissionMapUv:k&&v(S.transmissionMap.channel),thicknessMapUv:ae&&v(S.thicknessMap.channel),alphaMapUv:Te&&v(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(G||je),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Ye||Te),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:U.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:xe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Ye&&S.map.isVideoTexture===!0&&ht.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:te&&S.emissiveMap.isVideoTexture===!0&&ht.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ri,flipSided:S.side===Ht,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ce&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&S.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)y.push(I),y.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){let y=g[S.type],I;if(y){let L=ai[y];I=Ap.clone(L.uniforms)}else I=S.uniforms;return I}function w(S,y){let I;for(let L=0,U=h.length;L<U;L++){let V=h[L];if(V.cacheKey===y){I=V,++I.usedTimes;break}}return I===void 0&&(I=new VS(n,y,S,s),h.push(I)),I}function A(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function WS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function $S(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Kp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||$S),i.length>1&&i.sort(d||Kp),r.length>1&&r.sort(d||Kp)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function XS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Zp,n.set(i,[a])):r>=s.length?(a=new Zp,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function qS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ot};break;case"SpotLight":t={position:new F,direction:new F,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function KS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function YS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jS(n){let e=new qS,t=KS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let r=new F,s=new kt,a=new kt;function o(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,M=0,b=0,w=0,A=0,C=0;l.sort(YS);for(let S=0,y=l.length;S<y;S++){let I=l[S],L=I.color,U=I.intensity,V=I.distance,D=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*U,u+=L.g*U,d+=L.b*U;else if(I.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(I.sh.coefficients[O],U);C++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=I.shadow.matrix,_++}i.directional[f]=O,f++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(L).multiplyScalar(U),O.distance=V,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,i.spot[v]=O;let Y=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,Y.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[v]=Y.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=D,b++}v++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(L).multiplyScalar(U),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=O,m++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let Y=I.shadow,H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=O,g++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(U),O.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==M||P.numSpotShadows!==b||P.numSpotMaps!==w||P.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=M,P.numSpotShadows=b,P.numSpotMaps=w,P.numLightProbes=C,i.version=ZS++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let M=l[p];if(M.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),u++}else if(M.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=i.hemi[v];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function Yp(n){let e=new jS(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function JS(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Yp(n),e.set(r,[o])):s>=a.length?(o=new Yp(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function tw(n,e,t){let i=new fs,r=new He,s=new He,a=new Rt,o=new qo({depthPacking:pp}),c=new Ko,l={},h=t.maxTextureSize,u={[wi]:Ht,[Ht]:wi,[ri]:ri},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:QS,fragmentShader:ew}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ni;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new on(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nh;let p=this.type;this.render=function(A,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Mi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==ii&&this.type===ii,V=p===ii&&this.type!==ii;for(let D=0,O=A.length;D<O;D++){let Y=A[D],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let ee=H.getFrameExtents();if(r.multiply(ee),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ee.x),r.x=s.x*ee.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ee.y),r.y=s.y*ee.y,H.mapSize.y=s.y)),H.map===null||U===!0||V===!0){let pe=this.type!==ii?{minFilter:In,magFilter:In}:{};H.map!==null&&H.map.dispose(),H.map=new ti(r.x,r.y,pe),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let oe=H.getViewportCount();for(let pe=0;pe<oe;pe++){let xe=H.getViewport(pe);a.set(s.x*xe.x,s.y*xe.y,s.x*xe.z,s.y*xe.w),L.viewport(a),H.updateMatrices(Y,pe),i=H.getFrustum(),b(C,P,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===ii&&_(H,P),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,I)};function _(A,C){let P=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ti(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,P,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,P,f,v,null)}function M(A,C,P,S){let y=null,I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=P.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=y.uuid,U=C.uuid,V=l[L];V===void 0&&(V={},l[L]=V);let D=V[U];D===void 0&&(D=y.clone(),V[U]=D,C.addEventListener("dispose",w)),y=D}if(y.visible=C.visible,y.wireframe=C.wireframe,S===ii?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=n.properties.get(y);L.light=P}return y}function b(A,C,P,S,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===ii)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let U=e.update(A),V=A.material;if(Array.isArray(V)){let D=U.groups;for(let O=0,Y=D.length;O<Y;O++){let H=D[O],ee=V[H.materialIndex];if(ee&&ee.visible){let oe=M(A,ee,S,y);A.onBeforeShadow(n,A,C,P,U,oe,H),n.renderBufferDirect(P,null,U,oe,A,H),A.onAfterShadow(n,A,C,P,U,oe,H)}}}else if(V.visible){let D=M(A,V,S,y);A.onBeforeShadow(n,A,C,P,U,D,null),n.renderBufferDirect(P,null,U,D,A,null),A.onAfterShadow(n,A,C,P,U,D,null)}}let L=A.children;for(let U=0,V=L.length;U<V;U++)b(L[U],C,P,S,y)}function w(A){A.target.removeEventListener("dispose",w);for(let P in l){let S=l[P],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}function iw(n,e){function t(){let k=!1,ae=new Rt,he=null,Te=new Rt(0,0,0,0);return{setMask:function(ne){he!==ne&&!k&&(n.colorMask(ne,ne,ne,ne),he=ne)},setLocked:function(ne){k=ne},setClear:function(ne,J,Ce,Ze,_t){_t===!0&&(ne*=Ze,J*=Ze,Ce*=Ze),ae.set(ne,J,Ce,Ze),Te.equals(ae)===!1&&(n.clearColor(ne,J,Ce,Ze),Te.copy(ae))},reset:function(){k=!1,he=null,Te.set(-1,0,0,0)}}}function i(){let k=!1,ae=!1,he=null,Te=null,ne=null;return{setReversed:function(J){if(ae!==J){let Ce=e.get("EXT_clip_control");J?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ae=J;let Ze=ne;ne=null,this.setClear(Ze)}},getReversed:function(){return ae},setTest:function(J){J?j(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(J){he!==J&&!k&&(n.depthMask(J),he=J)},setFunc:function(J){if(ae&&(J=nw[J]),Te!==J){switch(J){case sl:n.depthFunc(n.NEVER);break;case al:n.depthFunc(n.ALWAYS);break;case ol:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case ll:n.depthFunc(n.EQUAL);break;case cl:n.depthFunc(n.GEQUAL);break;case hl:n.depthFunc(n.GREATER);break;case ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=J}},setLocked:function(J){k=J},setClear:function(J){ne!==J&&(ae&&(J=1-J),n.clearDepth(J),ne=J)},reset:function(){k=!1,he=null,Te=null,ne=null,ae=!1}}}function r(){let k=!1,ae=null,he=null,Te=null,ne=null,J=null,Ce=null,Ze=null,_t=null;return{setTest:function(ft){k||(ft?j(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(ft){ae!==ft&&!k&&(n.stencilMask(ft),ae=ft)},setFunc:function(ft,gi,Qn){(he!==ft||Te!==gi||ne!==Qn)&&(n.stencilFunc(ft,gi,Qn),he=ft,Te=gi,ne=Qn)},setOp:function(ft,gi,Qn){(J!==ft||Ce!==gi||Ze!==Qn)&&(n.stencilOp(ft,gi,Qn),J=ft,Ce=gi,Ze=Qn)},setLocked:function(ft){k=ft},setClear:function(ft){_t!==ft&&(n.clearStencil(ft),_t=ft)},reset:function(){k=!1,ae=null,he=null,Te=null,ne=null,J=null,Ce=null,Ze=null,_t=null}}}let s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,b=null,w=null,A=null,C=new ot(0,0,0),P=0,S=!1,y=null,I=null,L=null,U=null,V=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=Y>=2);let ee=null,oe={},pe=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),de=new Rt().fromArray(pe),Le=new Rt().fromArray(xe);function Ae(k,ae,he,Te){let ne=new Uint8Array(4),J=n.createTexture();n.bindTexture(k,J),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<he;Ce++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(ae+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return J}let X={};X[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(vr),_e(!1),G(Lh),j(n.CULL_FACE),Ne(Mi);function j(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function ue(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ee(k,ae){return u[k]!==ae?(n.bindFramebuffer(k,ae),u[k]=ae,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function ye(k,ae){let he=f,Te=!1;if(k){he=d.get(ae),he===void 0&&(he=[],d.set(ae,he));let ne=k.textures;if(he.length!==ne.length||he[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Ce=ne.length;J<Ce;J++)he[J]=n.COLOR_ATTACHMENT0+J;he.length=ne.length,Te=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,Te=!0);Te&&n.drawBuffers(he)}function Ye(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let K={[Oi]:n.FUNC_ADD,[Of]:n.FUNC_SUBTRACT,[Vf]:n.FUNC_REVERSE_SUBTRACT};K[Hf]=n.MIN,K[Gf]=n.MAX;let T={[Wf]:n.ZERO,[$f]:n.ONE,[Xf]:n.SRC_COLOR,[zo]:n.SRC_ALPHA,[Jf]:n.SRC_ALPHA_SATURATE,[Yf]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[qf]:n.ONE_MINUS_SRC_COLOR,[Bo]:n.ONE_MINUS_SRC_ALPHA,[jf]:n.ONE_MINUS_DST_COLOR,[Zf]:n.ONE_MINUS_DST_ALPHA,[Qf]:n.CONSTANT_COLOR,[ep]:n.ONE_MINUS_CONSTANT_COLOR,[tp]:n.CONSTANT_ALPHA,[np]:n.ONE_MINUS_CONSTANT_ALPHA};function Ne(k,ae,he,Te,ne,J,Ce,Ze,_t,ft){if(k===Mi){v===!0&&(ue(n.BLEND),v=!1);return}if(v===!1&&(j(n.BLEND),v=!0),k!==Uf){if(k!==m||ft!==S){if((p!==Oi||b!==Oi)&&(n.blendEquation(n.FUNC_ADD),p=Oi,b=Oi),ft)switch(k){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,M=null,w=null,A=null,C.set(0,0,0),P=0,m=k,S=ft}return}ne=ne||ae,J=J||he,Ce=Ce||Te,(ae!==p||ne!==b)&&(n.blendEquationSeparate(K[ae],K[ne]),p=ae,b=ne),(he!==_||Te!==M||J!==w||Ce!==A)&&(n.blendFuncSeparate(T[he],T[Te],T[J],T[Ce]),_=he,M=Te,w=J,A=Ce),(Ze.equals(C)===!1||_t!==P)&&(n.blendColor(Ze.r,Ze.g,Ze.b,_t),C.copy(Ze),P=_t),m=k,S=!1}function ge(k,ae){k.side===ri?ue(n.CULL_FACE):j(n.CULL_FACE);let he=k.side===Ht;ae&&(he=!he),_e(he),k.blending===gr&&k.transparent===!1?Ne(Mi):Ne(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let Te=k.stencilWrite;o.setTest(Te),Te&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),te(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(k){y!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),y=k)}function G(k){k!==Ff?(j(n.CULL_FACE),k!==I&&(k===Lh?n.cullFace(n.BACK):k===zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),I=k}function ce(k){k!==L&&(O&&n.lineWidth(k),L=k)}function te(k,ae,he){k?(j(n.POLYGON_OFFSET_FILL),(U!==ae||V!==he)&&(n.polygonOffset(ae,he),U=ae,V=he)):ue(n.POLYGON_OFFSET_FILL)}function Pe(k){k?j(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function ze(k){k===void 0&&(k=n.TEXTURE0+D-1),ee!==k&&(n.activeTexture(k),ee=k)}function je(k,ae,he){he===void 0&&(ee===null?he=n.TEXTURE0+D-1:he=ee);let Te=oe[he];Te===void 0&&(Te={type:void 0,texture:void 0},oe[he]=Te),(Te.type!==k||Te.texture!==ae)&&(ee!==he&&(n.activeTexture(he),ee=he),n.bindTexture(k,ae||X[k]),Te.type=k,Te.texture=ae)}function R(){let k=oe[ee];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(k){de.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),de.copy(k))}function Ge(k){Le.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Le.copy(k))}function ke(k,ae){let he=l.get(ae);he===void 0&&(he=new WeakMap,l.set(ae,he));let Te=he.get(k);Te===void 0&&(Te=n.getUniformBlockIndex(ae,k.name),he.set(k,Te))}function me(k,ae){let Te=l.get(ae).get(k);c.get(ae)!==Te&&(n.uniformBlockBinding(ae,Te,k.__bindingPointIndex),c.set(ae,Te))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ee=null,oe={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,b=null,w=null,A=null,C=new ot(0,0,0),P=0,S=!1,y=null,I=null,L=null,U=null,V=null,de.set(0,0,n.canvas.width,n.canvas.height),Le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:ue,bindFramebuffer:Ee,drawBuffers:ye,useProgram:Ye,setBlending:Ne,setMaterial:ge,setFlipSided:_e,setCullFace:G,setLineWidth:ce,setPolygonOffset:te,setScissorTest:Pe,activeTexture:ze,bindTexture:je,unbindTexture:R,compressedTexImage2D:x,compressedTexImage3D:B,texImage2D:De,texImage3D:se,updateUBOMapping:ke,uniformBlockBinding:me,texStorage2D:le,texStorage3D:Ie,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Fe,scissor:be,viewport:Ge,reset:Je}}function rw(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,x){return f?new OffscreenCanvas(R,x):aa("canvas")}function v(R,x,B){let Z=1,Q=je(R);if((Q.width>B||Q.height>B)&&(Z=B/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(Z*Q.width),Fe=Math.floor(Z*Q.height);u===void 0&&(u=g(q,Fe));let le=x?g(q,Fe):u;return le.width=q,le.height=Fe,le.getContext("2d").drawImage(R,0,0,q,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Fe+")."),le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,x,B,Z,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=x;if(x===n.RED&&(B===n.FLOAT&&(q=n.R32F),B===n.HALF_FLOAT&&(q=n.R16F),B===n.UNSIGNED_BYTE&&(q=n.R8)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.R8UI),B===n.UNSIGNED_SHORT&&(q=n.R16UI),B===n.UNSIGNED_INT&&(q=n.R32UI),B===n.BYTE&&(q=n.R8I),B===n.SHORT&&(q=n.R16I),B===n.INT&&(q=n.R32I)),x===n.RG&&(B===n.FLOAT&&(q=n.RG32F),B===n.HALF_FLOAT&&(q=n.RG16F),B===n.UNSIGNED_BYTE&&(q=n.RG8)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RG8UI),B===n.UNSIGNED_SHORT&&(q=n.RG16UI),B===n.UNSIGNED_INT&&(q=n.RG32UI),B===n.BYTE&&(q=n.RG8I),B===n.SHORT&&(q=n.RG16I),B===n.INT&&(q=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RGB8UI),B===n.UNSIGNED_SHORT&&(q=n.RGB16UI),B===n.UNSIGNED_INT&&(q=n.RGB32UI),B===n.BYTE&&(q=n.RGB8I),B===n.SHORT&&(q=n.RGB16I),B===n.INT&&(q=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),B===n.UNSIGNED_INT&&(q=n.RGBA32UI),B===n.BYTE&&(q=n.RGBA8I),B===n.SHORT&&(q=n.RGBA16I),B===n.INT&&(q=n.RGBA32I)),x===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),x===n.RGBA){let Fe=Q?ra:ht.getTransfer(Z);B===n.FLOAT&&(q=n.RGBA32F),B===n.HALF_FLOAT&&(q=n.RGBA16F),B===n.UNSIGNED_BYTE&&(q=Fe===pt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(R,x){let B;return R?x===null||x===ji||x===bs?B=n.DEPTH24_STENCIL8:x===si?B=n.DEPTH32F_STENCIL8:x===gs&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ji||x===bs?B=n.DEPTH_COMPONENT24:x===si?B=n.DEPTH_COMPONENT32F:x===gs&&(B=n.DEPTH_COMPONENT16),B}function w(R,x){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==In&&R.minFilter!==xn?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function A(R){let x=R.target;x.removeEventListener("dispose",A),P(x),x.isVideoTexture&&h.delete(x)}function C(R){let x=R.target;x.removeEventListener("dispose",C),y(x)}function P(R){let x=i.get(R);if(x.__webglInit===void 0)return;let B=R.source,Z=d.get(B);if(Z){let Q=Z[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(R),Object.keys(Z).length===0&&d.delete(B)}i.remove(R)}function S(R){let x=i.get(R);n.deleteTexture(x.__webglTexture);let B=R.source,Z=d.get(B);delete Z[x.__cacheKey],a.memory.textures--}function y(R){let x=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let Q=0;Q<x.__webglFramebuffer[Z].length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[Z][Q]);else n.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)n.deleteFramebuffer(x.__webglFramebuffer[Z]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=R.textures;for(let Z=0,Q=B.length;Z<Q;Z++){let q=i.get(B[Z]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(B[Z])}i.remove(R)}let I=0;function L(){I=0}function U(){let R=I;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),I+=1,R}function V(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function D(R,x){let B=i.get(R);if(R.isVideoTexture&&Pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,R,x);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function O(R,x){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){X(B,R,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function Y(R,x){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){X(B,R,x);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function H(R,x){let B=i.get(R);if(R.version>0&&B.__version!==R.version){j(B,R,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}let ee={[Vi]:n.REPEAT,[Gn]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},oe={[In]:n.NEAREST,[dp]:n.NEAREST_MIPMAP_NEAREST,[Ta]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},pe={[gp]:n.NEVER,[Sp]:n.ALWAYS,[vp]:n.LESS,[Yh]:n.LEQUAL,[bp]:n.EQUAL,[yp]:n.GEQUAL,[xp]:n.GREATER,[_p]:n.NOTEQUAL};function xe(R,x){if(x.type===si&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===xn||x.magFilter===pl||x.magFilter===Ta||x.magFilter===Yi||x.minFilter===xn||x.minFilter===pl||x.minFilter===Ta||x.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ee[x.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ee[x.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ee[x.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,oe[x.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===In||x.minFilter!==Ta&&x.minFilter!==Yi||x.type===si&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function de(R,x){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",A));let Z=x.source,Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));let q=V(x);if(q!==R.__cacheKey){Q[q]===void 0&&(Q[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[q].usedTimes++;let Fe=Q[R.__cacheKey];Fe!==void 0&&(Q[R.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(x)),R.__cacheKey=q,R.__webglTexture=Q[q].texture}return B}function Le(R,x,B){return Math.floor(Math.floor(R/B)/x)}function Ae(R,x,B,Z){let q=R.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,B,Z,x.data);else{q.sort((se,be)=>se.start-be.start);let Fe=0;for(let se=1;se<q.length;se++){let be=q[Fe],Ge=q[se],ke=be.start+be.count,me=Le(Ge.start,x.width,4),Je=Le(be.start,x.width,4);Ge.start<=ke+1&&me===Je&&Le(Ge.start+Ge.count-1,x.width,4)===me?be.count=Math.max(be.count,Ge.start+Ge.count-be.start):(++Fe,q[Fe]=Ge)}q.length=Fe+1;let le=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let se=0,be=q.length;se<be;se++){let Ge=q[se],ke=Math.floor(Ge.start/4),me=Math.ceil(Ge.count/4),Je=ke%x.width,k=Math.floor(ke/x.width),ae=me,he=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Je,k,ae,he,B,Z,x.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function X(R,x,B){let Z=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=n.TEXTURE_3D);let Q=de(R,x),q=x.source;t.bindTexture(Z,R.__webglTexture,n.TEXTURE0+B);let Fe=i.get(q);if(q.version!==Fe.__version||Q===!0){t.activeTexture(n.TEXTURE0+B);let le=ht.getPrimaries(ht.workingColorSpace),Ie=x.colorSpace===Ln?null:ht.getPrimaries(x.colorSpace),De=x.colorSpace===Ln||le===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let se=v(x.image,!1,r.maxTextureSize);se=ze(x,se);let be=s.convert(x.format,x.colorSpace),Ge=s.convert(x.type),ke=M(x.internalFormat,be,Ge,x.colorSpace,x.isVideoTexture);xe(Z,x);let me,Je=x.mipmaps,k=x.isVideoTexture!==!0,ae=Fe.__version===void 0||Q===!0,he=q.dataReady,Te=w(x,se);if(x.isDepthTexture)ke=b(x.format===xs,x.type),ae&&(k?t.texStorage2D(n.TEXTURE_2D,1,ke,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,ke,se.width,se.height,0,be,Ge,null));else if(x.isDataTexture)if(Je.length>0){k&&ae&&t.texStorage2D(n.TEXTURE_2D,Te,ke,Je[0].width,Je[0].height);for(let ne=0,J=Je.length;ne<J;ne++)me=Je[ne],k?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,me.width,me.height,be,Ge,me.data):t.texImage2D(n.TEXTURE_2D,ne,ke,me.width,me.height,0,be,Ge,me.data);x.generateMipmaps=!1}else k?(ae&&t.texStorage2D(n.TEXTURE_2D,Te,ke,se.width,se.height),he&&Ae(x,se,be,Ge)):t.texImage2D(n.TEXTURE_2D,0,ke,se.width,se.height,0,be,Ge,se.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){k&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ke,Je[0].width,Je[0].height,se.depth);for(let ne=0,J=Je.length;ne<J;ne++)if(me=Je[ne],x.format!==kn)if(be!==null)if(k){if(he)if(x.layerUpdates.size>0){let Ce=ru(me.width,me.height,x.format,x.type);for(let Ze of x.layerUpdates){let _t=me.data.subarray(Ze*Ce/me.data.BYTES_PER_ELEMENT,(Ze+1)*Ce/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Ze,me.width,me.height,1,be,_t)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,se.depth,be,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,ke,me.width,me.height,se.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,se.depth,be,Ge,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,ke,me.width,me.height,se.depth,0,be,Ge,me.data)}else{k&&ae&&t.texStorage2D(n.TEXTURE_2D,Te,ke,Je[0].width,Je[0].height);for(let ne=0,J=Je.length;ne<J;ne++)me=Je[ne],x.format!==kn?be!==null?k?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,me.width,me.height,be,me.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,ke,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,me.width,me.height,be,Ge,me.data):t.texImage2D(n.TEXTURE_2D,ne,ke,me.width,me.height,0,be,Ge,me.data)}else if(x.isDataArrayTexture)if(k){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ke,se.width,se.height,se.depth),he)if(x.layerUpdates.size>0){let ne=ru(se.width,se.height,x.format,x.type);for(let J of x.layerUpdates){let Ce=se.data.subarray(J*ne/se.data.BYTES_PER_ELEMENT,(J+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,be,Ge,Ce)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,Ge,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,se.width,se.height,se.depth,0,be,Ge,se.data);else if(x.isData3DTexture)k?(ae&&t.texStorage3D(n.TEXTURE_3D,Te,ke,se.width,se.height,se.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,Ge,se.data)):t.texImage3D(n.TEXTURE_3D,0,ke,se.width,se.height,se.depth,0,be,Ge,se.data);else if(x.isFramebufferTexture){if(ae)if(k)t.texStorage2D(n.TEXTURE_2D,Te,ke,se.width,se.height);else{let ne=se.width,J=se.height;for(let Ce=0;Ce<Te;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,ke,ne,J,0,be,Ge,null),ne>>=1,J>>=1}}else if(Je.length>0){if(k&&ae){let ne=je(Je[0]);t.texStorage2D(n.TEXTURE_2D,Te,ke,ne.width,ne.height)}for(let ne=0,J=Je.length;ne<J;ne++)me=Je[ne],k?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,be,Ge,me):t.texImage2D(n.TEXTURE_2D,ne,ke,be,Ge,me);x.generateMipmaps=!1}else if(k){if(ae){let ne=je(se);t.texStorage2D(n.TEXTURE_2D,Te,ke,ne.width,ne.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Ge,se)}else t.texImage2D(n.TEXTURE_2D,0,ke,be,Ge,se);m(x)&&p(Z),Fe.__version=q.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function j(R,x,B){if(x.image.length!==6)return;let Z=de(R,x),Q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let q=i.get(Q);if(Q.version!==q.__version||Z===!0){t.activeTexture(n.TEXTURE0+B);let Fe=ht.getPrimaries(ht.workingColorSpace),le=x.colorSpace===Ln?null:ht.getPrimaries(x.colorSpace),Ie=x.colorSpace===Ln||Fe===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let De=x.isCompressedTexture||x.image[0].isCompressedTexture,se=x.image[0]&&x.image[0].isDataTexture,be=[];for(let J=0;J<6;J++)!De&&!se?be[J]=v(x.image[J],!0,r.maxCubemapSize):be[J]=se?x.image[J].image:x.image[J],be[J]=ze(x,be[J]);let Ge=be[0],ke=s.convert(x.format,x.colorSpace),me=s.convert(x.type),Je=M(x.internalFormat,ke,me,x.colorSpace),k=x.isVideoTexture!==!0,ae=q.__version===void 0||Z===!0,he=Q.dataReady,Te=w(x,Ge);xe(n.TEXTURE_CUBE_MAP,x);let ne;if(De){k&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Je,Ge.width,Ge.height);for(let J=0;J<6;J++){ne=be[J].mipmaps;for(let Ce=0;Ce<ne.length;Ce++){let Ze=ne[Ce];x.format!==kn?ke!==null?k?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ce,0,0,Ze.width,Ze.height,ke,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ce,Je,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ce,0,0,Ze.width,Ze.height,ke,me,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ce,Je,Ze.width,Ze.height,0,ke,me,Ze.data)}}}else{if(ne=x.mipmaps,k&&ae){ne.length>0&&Te++;let J=je(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Je,J.width,J.height)}for(let J=0;J<6;J++)if(se){k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,be[J].width,be[J].height,ke,me,be[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Je,be[J].width,be[J].height,0,ke,me,be[J].data);for(let Ce=0;Ce<ne.length;Ce++){let _t=ne[Ce].image[J].image;k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ce+1,0,0,_t.width,_t.height,ke,me,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ce+1,Je,_t.width,_t.height,0,ke,me,_t.data)}}else{k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ke,me,be[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Je,ke,me,be[J]);for(let Ce=0;Ce<ne.length;Ce++){let Ze=ne[Ce];k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ce+1,0,0,ke,me,Ze.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ce+1,Je,ke,me,Ze.image[J])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),q.__version=Q.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function ue(R,x,B,Z,Q,q){let Fe=s.convert(B.format,B.colorSpace),le=s.convert(B.type),Ie=M(B.internalFormat,Fe,le,B.colorSpace),De=i.get(x),se=i.get(B);if(se.__renderTarget=x,!De.__hasExternalTextures){let be=Math.max(1,x.width>>q),Ge=Math.max(1,x.height>>q);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,Ie,be,Ge,x.depth,0,Fe,le,null):t.texImage2D(Q,q,Ie,be,Ge,0,Fe,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),te(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,Q,se.__webglTexture,0,ce(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,Q,se.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(R,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),x.depthBuffer){let Z=x.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,q=b(x.stencilBuffer,Q),Fe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=ce(x);te(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,q,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,q,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,R)}else{let Z=x.textures;for(let Q=0;Q<Z.length;Q++){let q=Z[Q],Fe=s.convert(q.format,q.colorSpace),le=s.convert(q.type),Ie=M(q.internalFormat,Fe,le,q.colorSpace),De=ce(x);B&&te(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Ie,x.width,x.height):te(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Ie,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),D(x.depthTexture,0);let Q=Z.__webglTexture,q=ce(x);if(x.depthTexture.format===os)te(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(x.depthTexture.format===xs)te(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ye(R){let x=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=Z}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?ye(x.__webglFramebuffer[0],R):ye(x.__webglFramebuffer,R)}else if(B){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=n.createRenderbuffer(),Ee(x.__webglDepthbuffer[Z],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ee(x.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(R,x,B){let Z=i.get(R);x!==void 0&&ue(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ye(R)}function T(R){let x=R.texture,B=i.get(R),Z=i.get(x);R.addEventListener("dispose",C);let Q=R.textures,q=R.isWebGLCubeRenderTarget===!0,Fe=Q.length>1;if(Fe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=x.version,a.memory.textures++),q){B.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[le]=[];for(let Ie=0;Ie<x.mipmaps.length;Ie++)B.__webglFramebuffer[le][Ie]=n.createFramebuffer()}else B.__webglFramebuffer[le]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)B.__webglFramebuffer[le]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let le=0,Ie=Q.length;le<Ie;le++){let De=i.get(Q[le]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&te(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let Ie=Q[le];B.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[le]);let De=s.convert(Ie.format,Ie.colorSpace),se=s.convert(Ie.type),be=M(Ie.internalFormat,De,se,Ie.colorSpace,R.isXRRenderTarget===!0),Ge=ce(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,be,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,B.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),xe(n.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)ue(B.__webglFramebuffer[le][Ie],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ie);else ue(B.__webglFramebuffer[le],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let le=0,Ie=Q.length;le<Ie;le++){let De=Q[le],se=i.get(De),be=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,se.__webglTexture),xe(be,De),ue(B.__webglFramebuffer,R,De,n.COLOR_ATTACHMENT0+le,be,0),m(De)&&p(be)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),xe(le,x),x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)ue(B.__webglFramebuffer[Ie],R,x,n.COLOR_ATTACHMENT0,le,Ie);else ue(B.__webglFramebuffer,R,x,n.COLOR_ATTACHMENT0,le,0);m(x)&&p(le),t.unbindTexture()}R.depthBuffer&&Ye(R)}function Ne(R){let x=R.textures;for(let B=0,Z=x.length;B<Z;B++){let Q=x[B];if(m(Q)){let q=_(R),Fe=i.get(Q).__webglTexture;t.bindTexture(q,Fe),p(q),t.unbindTexture()}}}let ge=[],_e=[];function G(R){if(R.samples>0){if(te(R)===!1){let x=R.textures,B=R.width,Z=R.height,Q=n.COLOR_BUFFER_BIT,q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(R),le=x.length>1;if(le)for(let De=0;De<x.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let Ie=R.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let De=0;De<x.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let se=i.get(x[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,B,Z,0,0,B,Z,Q,n.NEAREST),c===!0&&(ge.length=0,_e.length=0,ge.push(n.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ge.push(q),_e.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,_e)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let De=0;De<x.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let se=i.get(x[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let x=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ce(R){return Math.min(r.maxSamples,R.samples)}function te(R){let x=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Pe(R){let x=a.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function ze(R,x){let B=R.colorSpace,Z=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==br&&B!==Ln&&(ht.getTransfer(B)===pt?(Z!==kn||Q!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=K,this.setupRenderTarget=T,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=te}function sw(n,e){function t(i,r=Ln){let s,a=ht.getTransfer(r);if(i===Xn)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return n.BYTE;if(i===Hh)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===vs)return n.HALF_FLOAT;if(i===$h)return n.ALPHA;if(i===Xh)return n.RGB;if(i===kn)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===qh)return n.RED;if(i===bl)return n.RED_INTEGER;if(i===Kh)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===_l)return n.RGBA_INTEGER;if(i===Ra||i===Ca||i===Pa||i===Ia)if(a===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yl||i===Sl||i===wl||i===Ml)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===yl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===Al||i===Tl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===El||i===Al)return a===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Tl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rl||i===Cl||i===Pl||i===Il||i===Dl||i===kl||i===Ll||i===Nl||i===Fl||i===zl||i===Bl||i===Ul||i===Ol||i===Vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Gl||i===Wl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hl)return a===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Xl||i===ql||i===Kl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===$l)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function cw(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,tu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,M,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,Er.copy(b),Er.x*=-1,Er.y*=-1,Er.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),m.envMapRotation.value.setFromMatrix4(lw.makeRotationFromEuler(Er)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function hw(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let b=M.program;i.uniformBlockBinding(_,b)}function l(_,M){let b=r[_.id];b===void 0&&(g(_),b=h(_),r[_.id]=b,_.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(_,w);let A=e.render.frame;s[_.id]!==A&&(d(_),s[_.id]=A)}function h(_){let M=u();_.__bindingPointIndex=M;let b=n.createBuffer(),w=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=r[_.id],b=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,C=b.length;A<C;A++){let P=Array.isArray(b[A])?b[A]:[b[A]];for(let S=0,y=P.length;S<y;S++){let I=P[S];if(f(I,A,S,w)===!0){let L=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],V=0;for(let D=0;D<U.length;D++){let O=U[D],Y=v(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,L+V,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,M,b,w){let A=_.value,C=M+"_"+b;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{let P=w[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return w[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(_){let M=_.uniforms,b=0,w=16;for(let C=0,P=M.length;C<P;C++){let S=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,I=S.length;y<I;y++){let L=S[y],U=Array.isArray(L.value)?L.value:[L.value];for(let V=0,D=U.length;V<D;V++){let O=U[V],Y=v(O),H=b%w,ee=H%Y.boundary,oe=H+ee;b+=ee,oe!==0&&w-oe<Y.storage&&(b+=w-oe),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=Y.storage}}}let A=b%w;return A>0&&(b+=w-A),_.__size=b,_.__cache={},this}function v(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Bb,Ub,Ob,Vb,Hb,Gb,Wb,$b,Xb,qb,Kb,Zb,Yb,jb,Jb,Qb,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,vx,bx,xx,_x,yx,Sx,wx,Mx,Ex,Ax,Tx,Rx,Cx,Px,Ix,Dx,kx,Lx,Nx,Fx,zx,Bx,Ux,Ox,Vx,Hx,Gx,Wx,$x,Xx,qx,Kx,Zx,Yx,jx,Jx,Qx,e_,t_,n_,i_,r_,s_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,v_,b_,x_,__,y_,S_,w_,M_,E_,A_,T_,R_,C_,P_,I_,D_,k_,L_,N_,F_,z_,B_,U_,O_,V_,H_,G_,W_,$_,X_,q_,K_,Z_,Y_,j_,J_,Q_,ey,ty,ny,iy,ry,sy,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,et,fe,ai,Zl,Mr,vy,Ss,Rp,Tr,au,Cp,ou,lu,cu,hu,Ar,ys,Pp,My,Jl,Jp,Lp,Qp,em,tm,Np,Fp,zp,Bp,Up,du,fu,pu,uu,ws,yS,SS,Hp,jl,IS,DS,LS,HS,gu,vu,ZS,QS,ew,nw,aw,ow,bu,xu,Er,lw,Ql,yu=Se(()=>{su();su();Bb=`#ifdef USE_ALPHAHASH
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
#endif`,Ob=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wb=`#ifdef USE_AOMAP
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
#endif`,$b=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xb=`#ifdef USE_BATCHING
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
#endif`,qb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jb=`#ifdef USE_IRIDESCENCE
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
#endif`,Jb=`#ifdef USE_BUMPMAP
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
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,lx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wx=`#ifdef USE_FOG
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
#endif`,Ex=`#ifdef USE_GRADIENTMAP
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
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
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
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nx=`PhysicalMaterial material;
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
#endif`,Fx=`struct PhysicalMaterial {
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
}`,zx=`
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qx=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,o_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S_=`float getShadowMask() {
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
}`,w_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,T_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,O_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`#include <common>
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
}`,W_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`uniform float scale;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,Q_=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define MATCAP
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
}`,ny=`#define MATCAP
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
}`,iy=`#define NORMAL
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
}`,ry=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ay=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ly=`#define STANDARD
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
}`,cy=`#define TOON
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
}`,hy=`#define TOON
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
}`,uy=`uniform float size;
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
}`,dy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,py=`uniform vec3 color;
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
}`,my=`uniform float rotation;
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
}`,gy=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Bb,alphahash_pars_fragment:Ub,alphamap_fragment:Ob,alphamap_pars_fragment:Vb,alphatest_fragment:Hb,alphatest_pars_fragment:Gb,aomap_fragment:Wb,aomap_pars_fragment:$b,batching_pars_vertex:Xb,batching_vertex:qb,begin_vertex:Kb,beginnormal_vertex:Zb,bsdfs:Yb,iridescence_fragment:jb,bumpmap_pars_fragment:Jb,clipping_planes_fragment:Qb,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:tx,clipping_planes_vertex:nx,color_fragment:ix,color_pars_fragment:rx,color_pars_vertex:sx,color_vertex:ax,common:ox,cube_uv_reflection_fragment:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:dx,emissivemap_pars_fragment:fx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:vx,envmap_pars_fragment:bx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Px,envmap_vertex:_x,fog_vertex:yx,fog_pars_vertex:Sx,fog_fragment:wx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Ax,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Rx,lights_pars_begin:Cx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Dx,lights_phong_fragment:kx,lights_phong_pars_fragment:Lx,lights_physical_fragment:Nx,lights_physical_pars_fragment:Fx,lights_fragment_begin:zx,lights_fragment_maps:Bx,lights_fragment_end:Ux,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Hx,logdepthbuf_vertex:Gx,map_fragment:Wx,map_pars_fragment:$x,map_particle_fragment:Xx,map_particle_pars_fragment:qx,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:Zx,morphinstance_vertex:Yx,morphcolor_vertex:jx,morphnormal_vertex:Jx,morphtarget_pars_vertex:Qx,morphtarget_vertex:e_,normal_fragment_begin:t_,normal_fragment_maps:n_,normal_pars_fragment:i_,normal_pars_vertex:r_,normal_vertex:s_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:o_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:h_,opaque_fragment:u_,packing:d_,premultiplied_alpha_fragment:f_,project_vertex:p_,dithering_fragment:m_,dithering_pars_fragment:g_,roughnessmap_fragment:v_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:x_,shadowmap_pars_vertex:__,shadowmap_vertex:y_,shadowmask_pars_fragment:S_,skinbase_vertex:w_,skinning_pars_vertex:M_,skinning_vertex:E_,skinnormal_vertex:A_,specularmap_fragment:T_,specularmap_pars_fragment:R_,tonemapping_fragment:C_,tonemapping_pars_fragment:P_,transmission_fragment:I_,transmission_pars_fragment:D_,uv_pars_fragment:k_,uv_pars_vertex:L_,uv_vertex:N_,worldpos_vertex:F_,background_vert:z_,background_frag:B_,backgroundCube_vert:U_,backgroundCube_frag:O_,cube_vert:V_,cube_frag:H_,depth_vert:G_,depth_frag:W_,distanceRGBA_vert:$_,distanceRGBA_frag:X_,equirect_vert:q_,equirect_frag:K_,linedashed_vert:Z_,linedashed_frag:Y_,meshbasic_vert:j_,meshbasic_frag:J_,meshlambert_vert:Q_,meshlambert_frag:ey,meshmatcap_vert:ty,meshmatcap_frag:ny,meshnormal_vert:iy,meshnormal_frag:ry,meshphong_vert:sy,meshphong_frag:ay,meshphysical_vert:oy,meshphysical_frag:ly,meshtoon_vert:cy,meshtoon_frag:hy,points_vert:uy,points_frag:dy,shadow_vert:fy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},fe={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ai={basic:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ot(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:jt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:jt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ot(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:jt([fe.points,fe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:jt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:jt([fe.common,fe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:jt([fe.sprite,fe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:jt([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:jt([fe.lights,fe.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ai.physical={uniforms:jt([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};Zl={r:0,b:0,g:0},Mr=new $n,vy=new kt;Ss=4,Rp=[.125,.215,.35,.446,.526,.582],Tr=20,au=new wa,Cp=new ot,ou=null,lu=0,cu=0,hu=!1,Ar=(1+Math.sqrt(5))/2,ys=1/Ar,Pp=[new F(-Ar,ys,0),new F(Ar,ys,0),new F(-ys,0,Ar),new F(ys,0,Ar),new F(0,Ar,-ys),new F(0,Ar,ys),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],My=new F,Jl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=My}=s;ou=this._renderer.getRenderTarget(),lu=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ou,lu,cu),this._renderer.xr.enabled=hu,e.scissorTest=!1,Yl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ou=this._renderer.getRenderTarget(),lu=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:vs,format:kn,colorSpace:br,depthBuffer:!1},r=Ip(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ip(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ey(s)),this._blurMaterial=Ay(s,e,t)}return r}_compileMaterial(e){let t=new on(this._lodPlanes[0],e);this._renderer.compile(t,au)}_sceneToCubeUV(e,t,i,r,s){let c=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Cp),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new ca({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),m=new on(new us,v),p=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(Cp),p=!0);for(let M=0;M<6;M++){let b=M%3;b===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):b===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));let w=this._cubeSize;Yl(r,b*w,M>2?w:0,w,w),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===yr||e.mapping===Sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new on(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Yl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,au)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Pp[(r-s-1)%Pp.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new on(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Tr-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Tr;m>Tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Tr}`);let p=[],_=0;for(let C=0;C<Tr;++C){let P=C/v,S=Math.exp(-P*P/2);p.push(S),C===0?_+=S:C<m&&(_+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let b=this._sizeLods[r],w=3*b*(r>M-Ss?r-M+Ss:0),A=4*(this._cubeSize-b);Yl(t,w,A,3*b,2*b),c.setRenderTarget(t),c.render(u,au)}};Jp=new Yt,Lp=new ma(1,1),Qp=new oa,em=new Go,tm=new fa,Np=[],Fp=[],zp=new Float32Array(16),Bp=new Float32Array(9),Up=new Float32Array(4);du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qy(t.type)}},fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xS(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},uu=/(\w+)(\])?(\[|\.)?/g;ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);_S(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};yS=37297,SS=0;Hp=new qe;jl=new F;IS=/^[ \t]*#include +<([\w\d./]+)>/gm;DS=new Map;LS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;HS=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vu(e),t.set(e,i)),i}},vu=class{constructor(e){this.id=HS++,this.code=e,this.usedTimes=0}};ZS=0;QS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ew=`uniform sampler2D shadow_pass;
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
}`;nw={[sl]:al,[ol]:hl,[ll]:ul,[vr]:cl,[al]:sl,[hl]:ol,[ul]:ll,[cl]:vr};aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ow=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _n({vertexShader:aw,fragmentShader:ow,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new ba(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends ei{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new bu,p={},_=t.getContextAttributes(),M=null,b=null,w=[],A=[],C=new He,P=null,S=new Kt;S.viewport=new Rt;let y=new Kt;y.viewport=new Rt;let I=[S,y],L=new rl,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=w[X];return j===void 0&&(j=new ds,w[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=w[X];return j===void 0&&(j=new ds,w[X]=j),j.getGripSpace()},this.getHand=function(X){let j=w[X];return j===void 0&&(j=new ds,w[X]=j),j.getHandSpace()};function D(X){let j=A.indexOf(X.inputSource);if(j===-1)return;let ue=w[j];ue!==void 0&&(ue.update(X.inputSource,X.frame,l||a),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Y);for(let X=0;X<w.length;X++){let j=A[X];j!==null&&(A[X]=null,w[X].disconnect(j))}U=null,V=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(M),f=null,d=null,u=null,r=null,b=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ee=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?xs:os,Ee=_.stencil?bs:ji);let Ye={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ye),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ti(d.textureWidth,d.textureHeight,{format:kn,type:Xn,depthTexture:new ma(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ti(f.framebufferWidth,f.framebufferHeight,{format:kn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(X){for(let j=0;j<X.removed.length;j++){let ue=X.removed[j],Ee=A.indexOf(ue);Ee>=0&&(A[Ee]=null,w[Ee].disconnect(ue))}for(let j=0;j<X.added.length;j++){let ue=X.added[j],Ee=A.indexOf(ue);if(Ee===-1){for(let Ye=0;Ye<w.length;Ye++)if(Ye>=A.length){A.push(ue),Ee=Ye;break}else if(A[Ye]===null){A[Ye]=ue,Ee=Ye;break}if(Ee===-1)break}let ye=w[Ee];ye&&ye.connect(ue)}}let H=new F,ee=new F;function oe(X,j,ue){H.setFromMatrixPosition(j.matrixWorld),ee.setFromMatrixPosition(ue.matrixWorld);let Ee=H.distanceTo(ee),ye=j.projectionMatrix.elements,Ye=ue.projectionMatrix.elements,K=ye[14]/(ye[10]-1),T=ye[14]/(ye[10]+1),Ne=(ye[9]+1)/ye[5],ge=(ye[9]-1)/ye[5],_e=(ye[8]-1)/ye[0],G=(Ye[8]+1)/Ye[0],ce=K*_e,te=K*G,Pe=Ee/(-_e+G),ze=Pe*-_e;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ze),X.translateZ(Pe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ye[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let je=K+Pe,R=T+Pe,x=ce-ze,B=te+(Ee-ze),Z=Ne*T/R*je,Q=ge*T/R*je;X.projectionMatrix.makePerspective(x,B,Z,Q,je,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function pe(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let j=X.near,ue=X.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),L.near=y.near=S.near=j,L.far=y.far=S.far=ue,(U!==L.near||V!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,V=L.far),L.layers.mask=X.layers.mask|6,S.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let Ee=X.parent,ye=L.cameras;pe(L,Ee);for(let Ye=0;Ye<ye.length;Ye++)pe(ye[Ye],Ee);ye.length===2?oe(L,S,y):L.projectionMatrix.copy(S.projectionMatrix),xe(X,L,Ee)};function xe(X,j,ue){ue===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ls*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(X){return p[X]};let de=null;function Le(X,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ee=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,Ee=!0);for(let T=0;T<ue.length;T++){let Ne=ue[T],ge=null;if(f!==null)ge=f.getViewport(Ne);else{let G=u.getViewSubImage(d,Ne);ge=G.viewport,T===0&&(e.setRenderTargetTextures(b,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(b))}let _e=I[T];_e===void 0&&(_e=new Kt,_e.layers.enable(T),_e.viewport=new Rt,I[T]=_e),_e.matrix.fromArray(Ne.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Ne.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ge.x,ge.y,ge.width,ge.height),T===0&&(L.matrix.copy(_e.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ee===!0&&L.cameras.push(_e)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let T=u.getDepthInformation(ue[0]);T&&T.isValid&&T.texture&&m.init(T,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let T=0;T<ue.length;T++){let Ne=ue[T].camera;if(Ne){let ge=p[Ne];ge||(ge=new ga,p[Ne]=ge);let _e=u.getCameraImage(Ne);ge.sourceTexture=_e}}}}for(let ue=0;ue<w.length;ue++){let Ee=A[ue],ye=w[ue];Ee!==null&&ye!==void 0&&ye.update(Ee,j,l||a)}de&&de(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ae=new jp;Ae.setAnimationLoop(Le),this.setAnimationLoop=function(X){de=X},this.dispose=function(){}}},Er=new $n,lw=new kt;Ql=class{constructor(e={}){let{canvas:t=wp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,w=!1;this._outputColorSpace=rn;let A=0,C=0,P=null,S=-1,y=null,I=new Rt,L=new Rt,U=null,V=new ot(0),D=0,O=t.width,Y=t.height,H=1,ee=null,oe=null,pe=new Rt(0,0,O,Y),xe=new Rt(0,0,O,Y),de=!1,Le=new fs,Ae=!1,X=!1,j=new kt,ue=new F,Ee=new Rt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function K(){return P===null?H:1}let T=i;function Ne(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ne,!1),T===null){let N="webgl2";if(T=Ne(N,E),T===null)throw Ne(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ge,_e,G,ce,te,Pe,ze,je,R,x,B,Z,Q,q,Fe,le,Ie,De,se,be,Ge,ke,me,Je;function k(){ge=new Ry(T),ge.init(),ke=new sw(T,ge),_e=new yy(T,ge,e,ke),G=new iw(T,ge),_e.reversedDepthBuffer&&d&&G.buffers.depth.setReversed(!0),ce=new Iy(T),te=new WS,Pe=new rw(T,ge,G,te,_e,ke,ce),ze=new wy(b),je=new Ty(b),R=new zb(T),me=new xy(T,R),x=new Cy(T,R,ce,me),B=new ky(T,x,R,ce),se=new Dy(T,_e,Pe),le=new Sy(te),Z=new GS(b,ze,je,ge,_e,me,le),Q=new cw(b,te),q=new XS,Fe=new JS(ge),De=new by(b,ze,je,G,B,f,c),Ie=new tw(b,B,_e),Je=new hw(T,ce,_e,G),be=new _y(T,ge,ce),Ge=new Py(T,ge,ce),ce.programs=Z.programs,b.capabilities=_e,b.extensions=ge,b.properties=te,b.renderLists=q,b.shadowMap=Ie,b.state=G,b.info=ce}k();let ae=new xu(b,T);this.xr=ae,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(O,Y,!1))},this.getSize=function(E){return E.set(O,Y)},this.setSize=function(E,N,W=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,Y=N,t.width=Math.floor(E*H),t.height=Math.floor(N*H),W===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(O*H,Y*H).floor()},this.setDrawingBufferSize=function(E,N,W){O=E,Y=N,H=W,t.width=Math.floor(E*W),t.height=Math.floor(N*W),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(pe)},this.setViewport=function(E,N,W,$){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,N,W,$),G.viewport(I.copy(pe).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(xe)},this.setScissor=function(E,N,W,$){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,N,W,$),G.scissor(L.copy(xe).multiplyScalar(H).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){G.setScissorTest(de=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,W=!0){let $=0;if(E){let z=!1;if(P!==null){let ie=P.texture.format;z=ie===_l||ie===xl||ie===bl}if(z){let ie=P.texture.type,ve=ie===Xn||ie===ji||ie===gs||ie===bs||ie===gl||ie===vl,Re=De.getClearColor(),Me=De.getClearAlpha(),Ve=Re.r,$e=Re.g,Be=Re.b;ve?(g[0]=Ve,g[1]=$e,g[2]=Be,g[3]=Me,T.clearBufferuiv(T.COLOR,0,g)):(v[0]=Ve,v[1]=$e,v[2]=Be,v[3]=Me,T.clearBufferiv(T.COLOR,0,v))}else $|=T.COLOR_BUFFER_BIT}N&&($|=T.DEPTH_BUFFER_BIT),W&&($|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),De.dispose(),q.dispose(),Fe.dispose(),te.dispose(),ze.dispose(),je.dispose(),B.dispose(),me.dispose(),Je.dispose(),Z.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Qn),ae.removeEventListener("sessionend",hf),lr.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=ce.autoReset,N=Ie.enabled,W=Ie.autoUpdate,$=Ie.needsUpdate,z=Ie.type;k(),ce.autoReset=E,Ie.enabled=N,Ie.autoUpdate=W,Ie.needsUpdate=$,Ie.type=z}function ne(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function J(E){let N=E.target;N.removeEventListener("dispose",J),Ce(N)}function Ce(E){Ze(E),te.remove(E)}function Ze(E){let N=te.get(E).programs;N!==void 0&&(N.forEach(function(W){Z.releaseProgram(W)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,$,z,ie){N===null&&(N=ye);let ve=z.isMesh&&z.matrixWorld.determinant()<0,Re=zv(E,N,W,$,z);G.setMaterial($,ve);let Me=W.index,Ve=1;if($.wireframe===!0){if(Me=x.getWireframeAttribute(W),Me===void 0)return;Ve=2}let $e=W.drawRange,Be=W.attributes.position,at=$e.start*Ve,mt=($e.start+$e.count)*Ve;ie!==null&&(at=Math.max(at,ie.start*Ve),mt=Math.min(mt,(ie.start+ie.count)*Ve)),Me!==null?(at=Math.max(at,0),mt=Math.min(mt,Me.count)):Be!=null&&(at=Math.max(at,0),mt=Math.min(mt,Be.count));let Pt=mt-at;if(Pt<0||Pt===1/0)return;me.setup(z,$,Re,W,Me);let yt,vt=be;if(Me!==null&&(yt=R.get(Me),vt=Ge,vt.setIndex(yt)),z.isMesh)$.wireframe===!0?(G.setLineWidth($.wireframeLinewidth*K()),vt.setMode(T.LINES)):vt.setMode(T.TRIANGLES);else if(z.isLine){let Ue=$.linewidth;Ue===void 0&&(Ue=1),G.setLineWidth(Ue*K()),z.isLineSegments?vt.setMode(T.LINES):z.isLineLoop?vt.setMode(T.LINE_LOOP):vt.setMode(T.LINE_STRIP)}else z.isPoints?vt.setMode(T.POINTS):z.isSprite&&vt.setMode(T.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))vt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ue=z._multiDrawStarts,At=z._multiDrawCounts,ut=z._multiDrawCount,mn=Me?R.get(Me).bytesPerElement:1,Xr=te.get($).currentProgram.getUniforms();for(let gn=0;gn<ut;gn++)Xr.setValue(T,"_gl_DrawID",gn),vt.render(Ue[gn]/mn,At[gn])}else if(z.isInstancedMesh)vt.renderInstances(at,Pt,z.count);else if(W.isInstancedBufferGeometry){let Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,At=Math.min(W.instanceCount,Ue);vt.renderInstances(at,Pt,At)}else vt.render(at,Pt)};function _t(E,N,W){E.transparent===!0&&E.side===ri&&E.forceSinglePass===!1?(E.side=Ht,E.needsUpdate=!0,vo(E,N,W),E.side=wi,E.needsUpdate=!0,vo(E,N,W),E.side=ri):vo(E,N,W)}this.compile=function(E,N,W=null){W===null&&(W=E),p=Fe.get(W),p.init(N),M.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let $=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ie=z.material;if(ie)if(Array.isArray(ie))for(let ve=0;ve<ie.length;ve++){let Re=ie[ve];_t(Re,W,z),$.add(Re)}else _t(ie,W,z),$.add(ie)}),p=M.pop(),$},this.compileAsync=function(E,N,W=null){let $=this.compile(E,N,W);return new Promise(z=>{function ie(){if($.forEach(function(ve){te.get(ve).currentProgram.isReady()&&$.delete(ve)}),$.size===0){z(E);return}setTimeout(ie,10)}ge.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let ft=null;function gi(E){ft&&ft(E)}function Qn(){lr.stop()}function hf(){lr.start()}let lr=new jp;lr.setAnimationLoop(gi),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(E){ft=E,ae.setAnimationLoop(E),E===null?lr.stop():lr.start()},ae.addEventListener("sessionstart",Qn),ae.addEventListener("sessionend",hf),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,N,P),p=Fe.get(E,M.length),p.init(N),M.push(p),j.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Le.setFromProjectionMatrix(j,Wn,N.reversedDepth),X=this.localClippingEnabled,Ae=le.init(this.clippingPlanes,X),m=q.get(E,_.length),m.init(),_.push(m),ae.enabled===!0&&ae.isPresenting===!0){let ie=b.xr.getDepthSensingMesh();ie!==null&&nh(ie,N,-1/0,b.sortObjects)}nh(E,N,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ee,oe),Ye=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ye&&De.addToRenderList(m,E),this.info.render.frame++,Ae===!0&&le.beginShadows();let W=p.state.shadowsArray;Ie.render(W,E,N),Ae===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,z=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ie=N.cameras;if(z.length>0)for(let ve=0,Re=ie.length;ve<Re;ve++){let Me=ie[ve];df($,z,E,Me)}Ye&&De.render(E);for(let ve=0,Re=ie.length;ve<Re;ve++){let Me=ie[ve];uf(m,E,Me,Me.viewport)}}else z.length>0&&df($,z,E,N),Ye&&De.render(E),uf(m,E,N);P!==null&&C===0&&(Pe.updateMultisampleRenderTarget(P),Pe.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(b,E,N),me.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],Ae===!0&&le.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function nh(E,N,W,$){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Le.intersectsSprite(E)){$&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let ve=B.update(E),Re=E.material;Re.visible&&m.push(E,ve,Re,W,Ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Le.intersectsObject(E))){let ve=B.update(E),Re=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ee.copy(ve.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(Re)){let Me=ve.groups;for(let Ve=0,$e=Me.length;Ve<$e;Ve++){let Be=Me[Ve],at=Re[Be.materialIndex];at&&at.visible&&m.push(E,ve,at,W,Ee.z,Be)}}else Re.visible&&m.push(E,ve,Re,W,Ee.z,null)}}let ie=E.children;for(let ve=0,Re=ie.length;ve<Re;ve++)nh(ie[ve],N,W,$)}function uf(E,N,W,$){let z=E.opaque,ie=E.transmissive,ve=E.transparent;p.setupLightsView(W),Ae===!0&&le.setGlobalState(b.clippingPlanes,W),$&&G.viewport(I.copy($)),z.length>0&&go(z,N,W),ie.length>0&&go(ie,N,W),ve.length>0&&go(ve,N,W),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function df(E,N,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ti(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?vs:Xn,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let ie=p.state.transmissionRenderTarget[$.id],ve=$.viewport||I;ie.setSize(ve.z*b.transmissionResolutionScale,ve.w*b.transmissionResolutionScale);let Re=b.getRenderTarget(),Me=b.getActiveCubeFace(),Ve=b.getActiveMipmapLevel();b.setRenderTarget(ie),b.getClearColor(V),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),Ye&&De.render(W);let $e=b.toneMapping;b.toneMapping=Ei;let Be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Ae===!0&&le.setGlobalState(b.clippingPlanes,$),go(E,W,$),Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie),ge.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let mt=0,Pt=N.length;mt<Pt;mt++){let yt=N[mt],vt=yt.object,Ue=yt.geometry,At=yt.material,ut=yt.group;if(At.side===ri&&vt.layers.test($.layers)){let mn=At.side;At.side=Ht,At.needsUpdate=!0,ff(vt,W,$,Ue,At,ut),At.side=mn,At.needsUpdate=!0,at=!0}}at===!0&&(Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie))}b.setRenderTarget(Re,Me,Ve),b.setClearColor(V,D),Be!==void 0&&($.viewport=Be),b.toneMapping=$e}function go(E,N,W){let $=N.isScene===!0?N.overrideMaterial:null;for(let z=0,ie=E.length;z<ie;z++){let ve=E[z],Re=ve.object,Me=ve.geometry,Ve=ve.group,$e=ve.material;$e.allowOverride===!0&&$!==null&&($e=$),Re.layers.test(W.layers)&&ff(Re,N,W,Me,$e,Ve)}}function ff(E,N,W,$,z,ie){E.onBeforeRender(b,N,W,$,z,ie),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(b,N,W,$,E,ie),z.transparent===!0&&z.side===ri&&z.forceSinglePass===!1?(z.side=Ht,z.needsUpdate=!0,b.renderBufferDirect(W,N,$,z,E,ie),z.side=wi,z.needsUpdate=!0,b.renderBufferDirect(W,N,$,z,E,ie),z.side=ri):b.renderBufferDirect(W,N,$,z,E,ie),E.onAfterRender(b,N,W,$,z,ie)}function vo(E,N,W){N.isScene!==!0&&(N=ye);let $=te.get(E),z=p.state.lights,ie=p.state.shadowsArray,ve=z.state.version,Re=Z.getParameters(E,z.state,ie,N,W),Me=Z.getProgramCacheKey(Re),Ve=$.programs;$.environment=E.isMeshStandardMaterial?N.environment:null,$.fog=N.fog,$.envMap=(E.isMeshStandardMaterial?je:ze).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",J),Ve=new Map,$.programs=Ve);let $e=Ve.get(Me);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===ve)return mf(E,Re),$e}else Re.uniforms=Z.getUniforms(E),E.onBeforeCompile(Re,b),$e=Z.acquireProgram(Re,Me),Ve.set(Me,$e),$.uniforms=Re.uniforms;let Be=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=le.uniform),mf(E,Re),$.needsLights=Uv(E),$.lightsStateVersion=ve,$.needsLights&&(Be.ambientLightColor.value=z.state.ambient,Be.lightProbe.value=z.state.probe,Be.directionalLights.value=z.state.directional,Be.directionalLightShadows.value=z.state.directionalShadow,Be.spotLights.value=z.state.spot,Be.spotLightShadows.value=z.state.spotShadow,Be.rectAreaLights.value=z.state.rectArea,Be.ltc_1.value=z.state.rectAreaLTC1,Be.ltc_2.value=z.state.rectAreaLTC2,Be.pointLights.value=z.state.point,Be.pointLightShadows.value=z.state.pointShadow,Be.hemisphereLights.value=z.state.hemi,Be.directionalShadowMap.value=z.state.directionalShadowMap,Be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Be.spotShadowMap.value=z.state.spotShadowMap,Be.spotLightMatrix.value=z.state.spotLightMatrix,Be.spotLightMap.value=z.state.spotLightMap,Be.pointShadowMap.value=z.state.pointShadowMap,Be.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=$e,$.uniformsList=null,$e}function pf(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=ws.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function mf(E,N){let W=te.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function zv(E,N,W,$,z){N.isScene!==!0&&(N=ye),Pe.resetTextureUnits();let ie=N.fog,ve=$.isMeshStandardMaterial?N.environment:null,Re=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:br,Me=($.isMeshStandardMaterial?je:ze).get($.envMap||ve),Ve=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$e=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Be=!!W.morphAttributes.position,at=!!W.morphAttributes.normal,mt=!!W.morphAttributes.color,Pt=Ei;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Pt=b.toneMapping);let yt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,vt=yt!==void 0?yt.length:0,Ue=te.get($),At=p.state.lights;if(Ae===!0&&(X===!0||E!==y)){let tn=E===y&&$.id===S;le.setState($,E,tn)}let ut=!1;$.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==At.state.version||Ue.outputColorSpace!==Re||z.isBatchedMesh&&Ue.batching===!1||!z.isBatchedMesh&&Ue.batching===!0||z.isBatchedMesh&&Ue.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ue.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ue.instancing===!1||!z.isInstancedMesh&&Ue.instancing===!0||z.isSkinnedMesh&&Ue.skinning===!1||!z.isSkinnedMesh&&Ue.skinning===!0||z.isInstancedMesh&&Ue.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ue.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ue.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ue.instancingMorph===!1&&z.morphTexture!==null||Ue.envMap!==Me||$.fog===!0&&Ue.fog!==ie||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==le.numPlanes||Ue.numIntersection!==le.numIntersection)||Ue.vertexAlphas!==Ve||Ue.vertexTangents!==$e||Ue.morphTargets!==Be||Ue.morphNormals!==at||Ue.morphColors!==mt||Ue.toneMapping!==Pt||Ue.morphTargetsCount!==vt)&&(ut=!0):(ut=!0,Ue.__version=$.version);let mn=Ue.currentProgram;ut===!0&&(mn=vo($,N,z));let Xr=!1,gn=!1,Ys=!1,Tt=mn.getUniforms(),Tn=Ue.uniforms;if(G.useProgram(mn.program)&&(Xr=!0,gn=!0,Ys=!0),$.id!==S&&(S=$.id,gn=!0),Xr||y!==E){G.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(T,"projectionMatrix",E.projectionMatrix),Tt.setValue(T,"viewMatrix",E.matrixWorldInverse);let dn=Tt.map.cameraPosition;dn!==void 0&&dn.setValue(T,ue.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&Tt.setValue(T,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Tt.setValue(T,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,gn=!0,Ys=!0)}if(z.isSkinnedMesh){Tt.setOptional(T,z,"bindMatrix"),Tt.setOptional(T,z,"bindMatrixInverse");let tn=z.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Tt.setValue(T,"boneTexture",tn.boneTexture,Pe))}z.isBatchedMesh&&(Tt.setOptional(T,z,"batchingTexture"),Tt.setValue(T,"batchingTexture",z._matricesTexture,Pe),Tt.setOptional(T,z,"batchingIdTexture"),Tt.setValue(T,"batchingIdTexture",z._indirectTexture,Pe),Tt.setOptional(T,z,"batchingColorTexture"),z._colorsTexture!==null&&Tt.setValue(T,"batchingColorTexture",z._colorsTexture,Pe));let Rn=W.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&se.update(z,W,mn),(gn||Ue.receiveShadow!==z.receiveShadow)&&(Ue.receiveShadow=z.receiveShadow,Tt.setValue(T,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Tn.envMap.value=Me,Tn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&N.environment!==null&&(Tn.envMapIntensity.value=N.environmentIntensity),gn&&(Tt.setValue(T,"toneMappingExposure",b.toneMappingExposure),Ue.needsLights&&Bv(Tn,Ys),ie&&$.fog===!0&&Q.refreshFogUniforms(Tn,ie),Q.refreshMaterialUniforms(Tn,$,H,Y,p.state.transmissionRenderTarget[E.id]),ws.upload(T,pf(Ue),Tn,Pe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ws.upload(T,pf(Ue),Tn,Pe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Tt.setValue(T,"center",z.center),Tt.setValue(T,"modelViewMatrix",z.modelViewMatrix),Tt.setValue(T,"normalMatrix",z.normalMatrix),Tt.setValue(T,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let tn=$.uniformsGroups;for(let dn=0,ih=tn.length;dn<ih;dn++){let cr=tn[dn];Je.update(cr,mn),Je.bind(cr,mn)}}return mn}function Bv(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Uv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,N,W){let $=te.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),te.get(E.texture).__webglTexture=N,te.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:W,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let W=te.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let Ov=T.createFramebuffer();this.setRenderTarget=function(E,N=0,W=0){P=E,A=N,C=W;let $=!0,z=null,ie=!1,ve=!1;if(E){let Me=te.get(E);if(Me.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(T.FRAMEBUFFER,null),$=!1;else if(Me.__webglFramebuffer===void 0)Pe.setupRenderTarget(E);else if(Me.__hasExternalTextures)Pe.rebindTextures(E,te.get(E.texture).__webglTexture,te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Be=E.depthTexture;if(Me.__boundDepthTexture!==Be){if(Be!==null&&te.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(E)}}let Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ve=!0);let $e=te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[N])?z=$e[N][W]:z=$e[N],ie=!0):E.samples>0&&Pe.useMultisampledRTT(E)===!1?z=te.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?z=$e[W]:z=$e,I.copy(E.viewport),L.copy(E.scissor),U=E.scissorTest}else I.copy(pe).multiplyScalar(H).floor(),L.copy(xe).multiplyScalar(H).floor(),U=de;if(W!==0&&(z=Ov),G.bindFramebuffer(T.FRAMEBUFFER,z)&&$&&G.drawBuffers(E,z),G.viewport(I),G.scissor(L),G.setScissorTest(U),ie){let Me=te.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,W)}else if(ve){let Me=N;for(let Ve=0;Ve<E.textures.length;Ve++){let $e=te.get(E.textures[Ve]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Ve,$e.__webglTexture,W,Me)}}else if(E!==null&&W!==0){let Me=te.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Me.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(E,N,W,$,z,ie,ve,Re=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Me){G.bindFramebuffer(T.FRAMEBUFFER,Me);try{let Ve=E.textures[Re],$e=Ve.format,Be=Ve.type;if(!_e.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-$&&W>=0&&W<=E.height-z&&(E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Re),T.readPixels(N,W,$,z,ke.convert($e),ke.convert(Be),ie))}finally{let Ve=P!==null?te.get(P).__webglFramebuffer:null;G.bindFramebuffer(T.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,N,W,$,z,ie,ve,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Me)if(N>=0&&N<=E.width-$&&W>=0&&W<=E.height-z){G.bindFramebuffer(T.FRAMEBUFFER,Me);let Ve=E.textures[Re],$e=Ve.format,Be=Ve.type;if(!_e.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,at),T.bufferData(T.PIXEL_PACK_BUFFER,ie.byteLength,T.STREAM_READ),E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Re),T.readPixels(N,W,$,z,ke.convert($e),ke.convert(Be),0);let mt=P!==null?te.get(P).__webglFramebuffer:null;G.bindFramebuffer(T.FRAMEBUFFER,mt);let Pt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Mp(T,Pt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,at),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ie),T.deleteBuffer(at),T.deleteSync(Pt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,W=0){let $=Math.pow(2,-W),z=Math.floor(E.image.width*$),ie=Math.floor(E.image.height*$),ve=N!==null?N.x:0,Re=N!==null?N.y:0;Pe.setTexture2D(E,0),T.copyTexSubImage2D(T.TEXTURE_2D,W,0,0,ve,Re,z,ie),G.unbindTexture()};let Vv=T.createFramebuffer(),Hv=T.createFramebuffer();this.copyTextureToTexture=function(E,N,W=null,$=null,z=0,ie=null){ie===null&&(z!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=z,z=0):ie=0);let ve,Re,Me,Ve,$e,Be,at,mt,Pt,yt=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(W!==null)ve=W.max.x-W.min.x,Re=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Ve=W.min.x,$e=W.min.y,Be=W.isBox3?W.min.z:0;else{let Rn=Math.pow(2,-z);ve=Math.floor(yt.width*Rn),Re=Math.floor(yt.height*Rn),E.isDataArrayTexture?Me=yt.depth:E.isData3DTexture?Me=Math.floor(yt.depth*Rn):Me=1,Ve=0,$e=0,Be=0}$!==null?(at=$.x,mt=$.y,Pt=$.z):(at=0,mt=0,Pt=0);let vt=ke.convert(N.format),Ue=ke.convert(N.type),At;N.isData3DTexture?(Pe.setTexture3D(N,0),At=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Pe.setTexture2DArray(N,0),At=T.TEXTURE_2D_ARRAY):(Pe.setTexture2D(N,0),At=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);let ut=T.getParameter(T.UNPACK_ROW_LENGTH),mn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Xr=T.getParameter(T.UNPACK_SKIP_PIXELS),gn=T.getParameter(T.UNPACK_SKIP_ROWS),Ys=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,yt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,yt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ve),T.pixelStorei(T.UNPACK_SKIP_ROWS,$e),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Be);let Tt=E.isDataArrayTexture||E.isData3DTexture,Tn=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let Rn=te.get(E),tn=te.get(N),dn=te.get(Rn.__renderTarget),ih=te.get(tn.__renderTarget);G.bindFramebuffer(T.READ_FRAMEBUFFER,dn.__webglFramebuffer),G.bindFramebuffer(T.DRAW_FRAMEBUFFER,ih.__webglFramebuffer);for(let cr=0;cr<Me;cr++)Tt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,te.get(E).__webglTexture,z,Be+cr),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,te.get(N).__webglTexture,ie,Pt+cr)),T.blitFramebuffer(Ve,$e,ve,Re,at,mt,ve,Re,T.DEPTH_BUFFER_BIT,T.NEAREST);G.bindFramebuffer(T.READ_FRAMEBUFFER,null),G.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||te.has(E)){let Rn=te.get(E),tn=te.get(N);G.bindFramebuffer(T.READ_FRAMEBUFFER,Vv),G.bindFramebuffer(T.DRAW_FRAMEBUFFER,Hv);for(let dn=0;dn<Me;dn++)Tt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rn.__webglTexture,z,Be+dn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Rn.__webglTexture,z),Tn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,tn.__webglTexture,ie,Pt+dn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,tn.__webglTexture,ie),z!==0?T.blitFramebuffer(Ve,$e,ve,Re,at,mt,ve,Re,T.COLOR_BUFFER_BIT,T.NEAREST):Tn?T.copyTexSubImage3D(At,ie,at,mt,Pt+dn,Ve,$e,ve,Re):T.copyTexSubImage2D(At,ie,at,mt,Ve,$e,ve,Re);G.bindFramebuffer(T.READ_FRAMEBUFFER,null),G.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Tn?E.isDataTexture||E.isData3DTexture?T.texSubImage3D(At,ie,at,mt,Pt,ve,Re,Me,vt,Ue,yt.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(At,ie,at,mt,Pt,ve,Re,Me,vt,yt.data):T.texSubImage3D(At,ie,at,mt,Pt,ve,Re,Me,vt,Ue,yt):E.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ie,at,mt,ve,Re,vt,Ue,yt.data):E.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ie,at,mt,yt.width,yt.height,vt,yt.data):T.texSubImage2D(T.TEXTURE_2D,ie,at,mt,ve,Re,vt,Ue,yt);T.pixelStorei(T.UNPACK_ROW_LENGTH,ut),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,mn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Xr),T.pixelStorei(T.UNPACK_SKIP_ROWS,gn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ys),ie===0&&N.generateMipmaps&&T.generateMipmap(At),G.unbindTexture()},this.initRenderTarget=function(E){te.get(E).__webglFramebuffer===void 0&&Pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pe.setTextureCube(E,0):E.isData3DTexture?Pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pe.setTexture2DArray(E,0):Pe.setTexture2D(E,0),G.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,G.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}});function dw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function fw(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function pw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rm),this.state=gt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function mw(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=gt.DOLLY;break;case Ki.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}break;case Ki.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(wu)}function gw(n){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function vw(n){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(n.preventDefault(),this.dispatchEvent(wu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rm))}function bw(n){this.enabled!==!1&&this._handleKeyDown(n)}function xw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=gt.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=gt.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(wu)}function _w(n){switch(this._trackPointer(n),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=gt.NONE}}function yw(n){this.enabled!==!1&&n.preventDefault()}function Sw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ww(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nm,wu,rm,tc,im,uw,Bt,fn,gt,Su,nc,sm=Se(()=>{yu();nm={type:"change"},wu={type:"start"},rm={type:"end"},tc=new Wi,im=new Pn,uw=Math.cos(70*Qh.DEG2RAD),Bt=new F,fn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Su=1e-6,nc=class extends Ea{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Dn,this._lastTargetPosition=new F,this._quat=new Dn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ms,this._sphericalDelta=new ms,this._scale=1,this._panOffset=new F,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new F,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fw.bind(this),this._onPointerDown=dw.bind(this),this._onPointerUp=pw.bind(this),this._onContextMenu=yw.bind(this),this._onMouseWheel=vw.bind(this),this._onKeyDown=bw.bind(this),this._onTouchStart=xw.bind(this),this._onTouchMove=_w.bind(this),this._onMouseDown=mw.bind(this),this._onMouseMove=gw.bind(this),this._interceptControlDown=Sw.bind(this),this._interceptControlUp=ww.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nm),this.update(),this.state=gt.NONE}update(e=null){let t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=fn:i>Math.PI&&(i-=fn),r<-Math.PI?r+=fn:r>Math.PI&&(r-=fn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Bt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(tc.origin.copy(this.object.position),tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tc.direction))<uw?this.object.lookAt(this.target):(im.setFromNormalAndCoplanarPoint(this.object.up,this.target),tc.intersectPlane(im,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Su||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Su||this._lastTargetPosition.distanceToSquared(this.target)>Su?(this.dispatchEvent(nm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fn/60*this.autoRotateSpeed*e:fn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Bt.copy(r).sub(this.target);let s=Bt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new He,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function ic(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function Mw(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function am(n){let e,t,i;n.length!==2?(e=ic,t=(o,c)=>ic(n(o),c),i=(o,c)=>n(o)-c):(e=n===ic||n===Mw?n:Ew,t=n,i=n);function r(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<0?l=u+1:h=u}while(l<h)}return l}function s(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<=0?l=u+1:h=u}while(l<h)}return l}function a(o,c,l=0,h=o.length){let u=r(o,c,l,h-1);return u>l&&i(o[u-1],c)>-i(o[u],c)?u-1:u}return{left:r,center:a,right:s}}function Ew(){return 0}function Aw(n){return n===null?NaN:+n}function lm(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:s,height:a}=e;if(!((s=Math.floor(s))>=0))throw new RangeError("invalid width");if(!((a=Math.floor(a!==void 0?a:r.length/s))>=0))throw new RangeError("invalid height");if(!s||!a||!t&&!i)return e;let o=t&&n(t),c=i&&n(i),l=r.slice();return o&&c?(Es(o,l,r,s,a),Es(o,r,l,s,a),Es(o,l,r,s,a),As(c,r,l,s,a),As(c,l,r,s,a),As(c,r,l,s,a)):o?(Es(o,r,l,s,a),Es(o,l,r,s,a),Es(o,r,l,s,a)):c&&(As(c,r,l,s,a),As(c,l,r,s,a),As(c,r,l,s,a)),e}}function Es(n,e,t,i,r){for(let s=0,a=i*r;s<a;)n(e,t,s,s+=i,1)}function As(n,e,t,i,r){for(let s=0,a=i*r;s<i;++s)n(e,t,s,s+a,i)}function Tw(n){let e=cm(n);return(t,i,r,s,a)=>{r<<=2,s<<=2,a<<=2,e(t,i,r+0,s+0,a),e(t,i,r+1,s+1,a),e(t,i,r+2,s+2,a),e(t,i,r+3,s+3,a)}}function cm(n){let e=Math.floor(n);if(e===n)return Rw(n);let t=n-e,i=2*n+1;return(r,s,a,o,c)=>{if(!((o-=c)>=a))return;let l=e*s[a],h=c*e,u=h+c;for(let d=a,f=a+h;d<f;d+=c)l+=s[Math.min(o,d)];for(let d=a,f=o;d<=f;d+=c)l+=s[Math.min(o,d+h)],r[d]=(l+t*(s[Math.max(a,d-u)]+s[Math.min(o,d+u)]))/i,l-=s[Math.max(a,d-h)]}}function Rw(n){let e=2*n+1;return(t,i,r,s,a)=>{if(!((s-=a)>=r))return;let o=n*i[r],c=a*n;for(let l=r,h=r+c;l<h;l+=a)o+=i[Math.min(s,l)];for(let l=r,h=s;l<=h;l+=a)o+=i[Math.min(s,l+c)],t[l]=o/e,o-=i[Math.max(r,l-c)]}}function*Pw(n){for(let e of n)yield*e}function rc(n){return Array.from(Pw(n))}function Iw(n){return function(t,i=0,r=t.length){let s=r-(i=+i);for(;s;){let a=n()*s--|0,o=t[s+i];t[s+i]=t[a+i],t[a+i]=o}return t}}var om,MR,ER,AR,TR,RR,wt,Cw,CR,PR,IR,DR,kR,oi=Se(()=>{om=am(ic),MR=om.right,ER=om.left,AR=am(Aw).center,TR=lm(cm),RR=lm(Tw);wt=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let s=t[r],a=e+s,o=Math.abs(e)<Math.abs(s)?e-(a-s):s-(a-e);o&&(t[i++]=o),e=a}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,s,a=0;if(t>0){for(a=e[--t];t>0&&(i=a,r=e[--t],a=i+r,s=r-(a-i),!s););t>0&&(s<0&&e[t-1]<0||s>0&&e[t-1]>0)&&(r=s*2,i=a+r,r==i-a&&(a=i))}return a}},Cw=Array.prototype,CR=Cw.slice,PR=Math.sqrt(50),IR=Math.sqrt(10),DR=Math.sqrt(2);kR=Iw(Math.random)});function dm(n){return n>1?0:n<-1?rt:Math.acos(n)}function Nn(n){return n>1?ln:n<-1?-ln:Math.asin(n)}var Qe,Rr,rt,ln,Ts,Ut,Ot,Ke,st,hm,Jt,We,sc,Xe,um,Gt,It=Se(()=>{Qe=1e-6,Rr=1e-12,rt=Math.PI,ln=rt/2,Ts=rt/4,Ut=rt*2,Ot=180/rt,Ke=rt/180,st=Math.abs,hm=Math.atan,Jt=Math.atan2,We=Math.cos,sc=Math.hypot,Xe=Math.sin,um=Math.sign||function(n){return n>0?1:n<0?-1:0},Gt=Math.sqrt});function dt(){}var Ai=Se(()=>{});function ac(n,e){n&&pm.hasOwnProperty(n.type)&&pm[n.type](n,e)}function Mu(n,e,t){var i=-1,r=n.length-t,s;for(e.lineStart();++i<r;)s=n[i],e.point(s[0],s[1],s[2]);e.lineEnd()}function mm(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)Mu(n[t],e,1);e.polygonEnd()}function Qt(n,e){n&&fm.hasOwnProperty(n.type)?fm[n.type](n,e):ac(n,e)}var fm,pm,Cr=Se(()=>{fm={Feature:function(n,e){ac(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)ac(t[i].geometry,e)}},pm={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){Mu(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)Mu(t[i],e,0)},Polygon:function(n,e){mm(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)mm(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)ac(t[i],e)}}});function Dw(){qn.point=Lw}function kw(){bm(gm,vm)}function Lw(n,e){qn.point=bm,gm=n,vm=e,n*=Ke,e*=Ke,Eu=n,Au=We(e=e/2+Ts),Tu=Xe(e)}function bm(n,e){n*=Ke,e*=Ke,e=e/2+Ts;var t=n-Eu,i=t>=0?1:-1,r=i*t,s=We(e),a=Xe(e),o=Tu*a,c=Au*s+o*We(r),l=o*i*Xe(r);ka.add(Jt(l,c)),Eu=n,Au=s,Tu=a}function Ru(n){return oc=new wt,Qt(n,qn),oc*2}var ka,oc,gm,vm,Eu,Au,Tu,qn,Cu=Se(()=>{oi();It();Ai();Cr();ka=new wt,oc=new wt,qn={point:dt,lineStart:dt,lineEnd:dt,polygonStart:function(){ka=new wt,qn.lineStart=Dw,qn.lineEnd=kw},polygonEnd:function(){var n=+ka;oc.add(n<0?Ut+n:n),this.lineStart=this.lineEnd=this.point=dt},sphere:function(){oc.add(Ut)}}});function Pr(n){return[Jt(n[1],n[0]),Nn(n[2])]}function Fn(n){var e=n[0],t=n[1],i=We(t);return[i*We(e),i*Xe(e),Xe(t)]}function La(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Ti(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function lc(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function Na(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function Ir(n){var e=Gt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}var Rs=Se(()=>{It()});function Pu(n,e){Ji.push(Ci=[Ct=n,Dt=n]),e<pn&&(pn=e),e>wn&&(wn=e)}function Mm(n,e){var t=Fn([n*Ke,e*Ke]);if(Cs){var i=Ti(Cs,t),r=[i[1],-i[0],0],s=Ti(r,i);Ir(s),s=Pr(s);var a=n-Dr,o=a>0?1:-1,c=s[0]*Ot*o,l,h=st(a)>180;h^(o*Dr<c&&c<o*n)?(l=s[1]*Ot,l>wn&&(wn=l)):(c=(c+360)%360-180,h^(o*Dr<c&&c<o*n)?(l=-s[1]*Ot,l<pn&&(pn=l)):(e<pn&&(pn=e),e>wn&&(wn=e))),h?n<Dr?Sn(Ct,n)>Sn(Ct,Dt)&&(Dt=n):Sn(n,Dt)>Sn(Ct,Dt)&&(Ct=n):Dt>=Ct?(n<Ct&&(Ct=n),n>Dt&&(Dt=n)):n>Dr?Sn(Ct,n)>Sn(Ct,Dt)&&(Dt=n):Sn(n,Dt)>Sn(Ct,Dt)&&(Ct=n)}else Ji.push(Ci=[Ct=n,Dt=n]);e<pn&&(pn=e),e>wn&&(wn=e),Cs=t,Dr=n}function xm(){Ri.point=Mm}function _m(){Ci[0]=Ct,Ci[1]=Dt,Ri.point=Pu,Cs=null}function Em(n,e){if(Cs){var t=n-Dr;Fa.add(st(t)>180?t+(t>0?360:-360):t)}else Sm=n,wm=e;qn.point(n,e),Mm(n,e)}function Nw(){qn.lineStart()}function Fw(){Em(Sm,wm),qn.lineEnd(),st(Fa)>Qe&&(Ct=-(Dt=180)),Ci[0]=Ct,Ci[1]=Dt,Cs=null}function Sn(n,e){return(e-=n)<0?e+360:e}function zw(n,e){return n[0]-e[0]}function ym(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function Iu(n){var e,t,i,r,s,a,o;if(wn=Dt=-(Ct=pn=1/0),Ji=[],Qt(n,Ri),t=Ji.length){for(Ji.sort(zw),e=1,i=Ji[0],s=[i];e<t;++e)r=Ji[e],ym(i,r[0])||ym(i,r[1])?(Sn(i[0],r[1])>Sn(i[0],i[1])&&(i[1]=r[1]),Sn(r[0],i[1])>Sn(i[0],i[1])&&(i[0]=r[0])):s.push(i=r);for(a=-1/0,t=s.length-1,e=0,i=s[t];e<=t;i=r,++e)r=s[e],(o=Sn(i[1],r[0]))>a&&(a=o,Ct=r[0],Dt=i[1])}return Ji=Ci=null,Ct===1/0||pn===1/0?[[NaN,NaN],[NaN,NaN]]:[[Ct,pn],[Dt,wn]]}var Ct,pn,Dt,wn,Dr,Sm,wm,Cs,Fa,Ji,Ci,Ri,Am=Se(()=>{oi();Cu();Rs();It();Cr();Ri={point:Pu,lineStart:xm,lineEnd:_m,polygonStart:function(){Ri.point=Em,Ri.lineStart=Nw,Ri.lineEnd=Fw,Fa=new wt,qn.polygonStart()},polygonEnd:function(){qn.polygonEnd(),Ri.point=Pu,Ri.lineStart=xm,Ri.lineEnd=_m,ka<0?(Ct=-(Dt=180),pn=-(wn=90)):Fa>Qe?wn=90:Fa<-Qe&&(pn=-90),Ci[0]=Ct,Ci[1]=Dt},sphere:function(){Ct=-(Dt=180),pn=-(wn=90)}}});function Nu(n,e){n*=Ke,e*=Ke;var t=We(e);Ba(t*We(n),t*Xe(n),Xe(e))}function Ba(n,e,t){++za,hc+=(n-hc)/za,uc+=(e-uc)/za,dc+=(t-dc)/za}function Tm(){Kn.point=Bw}function Bw(n,e){n*=Ke,e*=Ke;var t=We(e);cn=t*We(n),hn=t*Xe(n),un=Xe(e),Kn.point=Uw,Ba(cn,hn,un)}function Uw(n,e){n*=Ke,e*=Ke;var t=We(e),i=t*We(n),r=t*Xe(n),s=Xe(e),a=Jt(Gt((a=hn*s-un*r)*a+(a=un*i-cn*s)*a+(a=cn*r-hn*i)*a),cn*i+hn*r+un*s);cc+=a,fc+=a*(cn+(cn=i)),pc+=a*(hn+(hn=r)),mc+=a*(un+(un=s)),Ba(cn,hn,un)}function Rm(){Kn.point=Nu}function Ow(){Kn.point=Hw}function Vw(){Im(Cm,Pm),Kn.point=Nu}function Hw(n,e){Cm=n,Pm=e,n*=Ke,e*=Ke,Kn.point=Im;var t=We(e);cn=t*We(n),hn=t*Xe(n),un=Xe(e),Ba(cn,hn,un)}function Im(n,e){n*=Ke,e*=Ke;var t=We(e),i=t*We(n),r=t*Xe(n),s=Xe(e),a=hn*s-un*r,o=un*i-cn*s,c=cn*r-hn*i,l=sc(a,o,c),h=Nn(l),u=l&&-h/l;Du.add(u*a),ku.add(u*o),Lu.add(u*c),cc+=h,fc+=h*(cn+(cn=i)),pc+=h*(hn+(hn=r)),mc+=h*(un+(un=s)),Ba(cn,hn,un)}function Fu(n){za=cc=hc=uc=dc=fc=pc=mc=0,Du=new wt,ku=new wt,Lu=new wt,Qt(n,Kn);var e=+Du,t=+ku,i=+Lu,r=sc(e,t,i);return r<Rr&&(e=fc,t=pc,i=mc,cc<Qe&&(e=hc,t=uc,i=dc),r=sc(e,t,i),r<Rr)?[NaN,NaN]:[Jt(t,e)*Ot,Nn(i/r)*Ot]}var za,cc,hc,uc,dc,fc,pc,mc,Du,ku,Lu,Cm,Pm,cn,hn,un,Kn,Dm=Se(()=>{oi();It();Ai();Cr();Kn={sphere:dt,point:Nu,lineStart:Tm,lineEnd:Rm,polygonStart:function(){Kn.lineStart=Ow,Kn.lineEnd=Vw},polygonEnd:function(){Kn.lineStart=Tm,Kn.lineEnd=Rm}}});function Ua(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}var zu=Se(()=>{});function Bu(n,e){return st(n)>rt&&(n-=Math.round(n/Ut)*Ut),[n,e]}function Fm(n,e,t){return(n%=Ut)?e||t?Ua(Lm(n),Nm(e,t)):Lm(n):e||t?Nm(e,t):Bu}function km(n){return function(e,t){return e+=n,st(e)>rt&&(e-=Math.round(e/Ut)*Ut),[e,t]}}function Lm(n){var e=km(n);return e.invert=km(-n),e}function Nm(n,e){var t=We(n),i=Xe(n),r=We(e),s=Xe(e);function a(o,c){var l=We(c),h=We(o)*l,u=Xe(o)*l,d=Xe(c),f=d*t+h*i;return[Jt(u*r-f*s,h*t-d*i),Nn(f*r+u*s)]}return a.invert=function(o,c){var l=We(c),h=We(o)*l,u=Xe(o)*l,d=Xe(c),f=d*r-u*s;return[Jt(u*r+d*s,h*t+f*i),Nn(f*t-h*i)]},a}var zm=Se(()=>{zu();It();Bu.invert=Bu});function Um(n,e,t,i,r,s){if(t){var a=We(e),o=Xe(e),c=i*t;r==null?(r=e+i*Ut,s=e-c/2):(r=Bm(a,r),s=Bm(a,s),(i>0?r<s:r>s)&&(r+=i*Ut));for(var l,h=r;i>0?h>s:h<s;h-=c)l=Pr([a,-o*We(h),-o*Xe(h)]),n.point(l[0],l[1])}}function Bm(n,e){e=Fn(e),e[0]-=n,Ir(e);var t=dm(-e[1]);return((-e[2]<0?-t:t)+Ut-Qe)%Ut}var Om=Se(()=>{Rs();It()});function gc(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:dt,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}var Uu=Se(()=>{Ai()});function Ps(n,e){return st(n[0]-e[0])<Qe&&st(n[1]-e[1])<Qe}var Ou=Se(()=>{It()});function vc(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function bc(n,e,t,i,r){var s=[],a=[],o,c;if(n.forEach(function(g){if(!((v=g.length-1)<=0)){var v,m=g[0],p=g[v],_;if(Ps(m,p)){if(!m[2]&&!p[2]){for(r.lineStart(),o=0;o<v;++o)r.point((m=g[o])[0],m[1]);r.lineEnd();return}p[0]+=2*Qe}s.push(_=new vc(m,g,null,!0)),a.push(_.o=new vc(m,null,_,!1)),s.push(_=new vc(p,g,null,!1)),a.push(_.o=new vc(p,null,_,!0))}}),!!s.length){for(a.sort(e),Vm(s),Vm(a),o=0,c=a.length;o<c;++o)a[o].e=t=!t;for(var l=s[0],h,u;;){for(var d=l,f=!0;d.v;)if((d=d.n)===l)return;h=d.z,r.lineStart();do{if(d.v=d.o.v=!0,d.e){if(f)for(o=0,c=h.length;o<c;++o)r.point((u=h[o])[0],u[1]);else i(d.x,d.n.x,1,r);d=d.n}else{if(f)for(h=d.p.z,o=h.length-1;o>=0;--o)r.point((u=h[o])[0],u[1]);else i(d.x,d.p.x,-1,r);d=d.p}d=d.o,h=d.z,f=!f}while(!d.v);r.lineEnd()}}}function Vm(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}var Vu=Se(()=>{Ou();It()});function Hu(n){return st(n[0])<=rt?n[0]:um(n[0])*((st(n[0])+rt)%Ut-rt)}function xc(n,e){var t=Hu(e),i=e[1],r=Xe(i),s=[Xe(t),-We(t),0],a=0,o=0,c=new wt;r===1?i=ln+Qe:r===-1&&(i=-ln-Qe);for(var l=0,h=n.length;l<h;++l)if(d=(u=n[l]).length)for(var u,d,f=u[d-1],g=Hu(f),v=f[1]/2+Ts,m=Xe(v),p=We(v),_=0;_<d;++_,g=b,m=A,p=C,f=M){var M=u[_],b=Hu(M),w=M[1]/2+Ts,A=Xe(w),C=We(w),P=b-g,S=P>=0?1:-1,y=S*P,I=y>rt,L=m*A;if(c.add(Jt(L*S*Xe(y),p*C+L*We(y))),a+=I?P+S*Ut:P,I^g>=t^b>=t){var U=Ti(Fn(f),Fn(M));Ir(U);var V=Ti(s,U);Ir(V);var D=(I^P>=0?-1:1)*Nn(V[2]);(i>D||i===D&&(U[0]||U[1]))&&(o+=I^P>=0?1:-1)}}return(a<-Qe||a<Qe&&c<-Rr)^o&1}var Gu=Se(()=>{oi();Rs();It()});function _c(n,e,t,i){return function(r){var s=e(r),a=gc(),o=e(a),c=!1,l,h,u,d={point:f,lineStart:v,lineEnd:m,polygonStart:function(){d.point=p,d.lineStart=_,d.lineEnd=M,h=[],l=[]},polygonEnd:function(){d.point=f,d.lineStart=v,d.lineEnd=m,h=rc(h);var b=xc(l,i);h.length?(c||(r.polygonStart(),c=!0),bc(h,Ww,b,t,r)):b&&(c||(r.polygonStart(),c=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),c&&(r.polygonEnd(),c=!1),h=l=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function f(b,w){n(b,w)&&r.point(b,w)}function g(b,w){s.point(b,w)}function v(){d.point=g,s.lineStart()}function m(){d.point=f,s.lineEnd()}function p(b,w){u.push([b,w]),o.point(b,w)}function _(){o.lineStart(),u=[]}function M(){p(u[0][0],u[0][1]),o.lineEnd();var b=o.clean(),w=a.result(),A,C=w.length,P,S,y;if(u.pop(),l.push(u),u=null,!!C){if(b&1){if(S=w[0],(P=S.length-1)>0){for(c||(r.polygonStart(),c=!0),r.lineStart(),A=0;A<P;++A)r.point((y=S[A])[0],y[1]);r.lineEnd()}return}C>1&&b&2&&w.push(w.pop().concat(w.shift())),h.push(w.filter(Gw))}}return d}}function Gw(n){return n.length>1}function Ww(n,e){return((n=n.x)[0]<0?n[1]-ln-Qe:ln-n[1])-((e=e.x)[0]<0?e[1]-ln-Qe:ln-e[1])}var Wu=Se(()=>{Uu();Vu();It();Gu();oi()});function $w(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(s,a){var o=s>0?rt:-rt,c=st(s-e);st(c-rt)<Qe?(n.point(e,t=(t+a)/2>0?ln:-ln),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(s,t),r=0):i!==o&&c>=rt&&(st(e-i)<Qe&&(e-=i*Qe),st(s-o)<Qe&&(s-=o*Qe),t=Xw(e,t,s,a),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=s,t=a),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function Xw(n,e,t,i){var r,s,a=Xe(n-t);return st(a)>Qe?hm((Xe(e)*(s=We(i))*Xe(t)-Xe(i)*(r=We(e))*Xe(n))/(r*s*a)):(e+i)/2}function qw(n,e,t,i){var r;if(n==null)r=t*ln,i.point(-rt,r),i.point(0,r),i.point(rt,r),i.point(rt,0),i.point(rt,-r),i.point(0,-r),i.point(-rt,-r),i.point(-rt,0),i.point(-rt,r);else if(st(n[0]-e[0])>Qe){var s=n[0]<e[0]?rt:-rt;r=t*s/2,i.point(-s,r),i.point(0,r),i.point(s,r)}else i.point(e[0],e[1])}var $u,Hm=Se(()=>{Wu();It();$u=_c(function(){return!0},$w,qw,[-rt,-ln])});function Gm(n){var e=We(n),t=2*Ke,i=e>0,r=st(e)>Qe;function s(h,u,d,f){Um(f,n,t,d,h,u)}function a(h,u){return We(h)*We(u)>e}function o(h){var u,d,f,g,v;return{lineStart:function(){g=f=!1,v=1},point:function(m,p){var _=[m,p],M,b=a(m,p),w=i?b?0:l(m,p):b?l(m+(m<0?rt:-rt),p):0;if(!u&&(g=f=b)&&h.lineStart(),b!==f&&(M=c(u,_),(!M||Ps(u,M)||Ps(_,M))&&(_[2]=1)),b!==f)v=0,b?(h.lineStart(),M=c(_,u),h.point(M[0],M[1])):(M=c(u,_),h.point(M[0],M[1],2),h.lineEnd()),u=M;else if(r&&u&&i^b){var A;!(w&d)&&(A=c(_,u,!0))&&(v=0,i?(h.lineStart(),h.point(A[0][0],A[0][1]),h.point(A[1][0],A[1][1]),h.lineEnd()):(h.point(A[1][0],A[1][1]),h.lineEnd(),h.lineStart(),h.point(A[0][0],A[0][1],3)))}b&&(!u||!Ps(u,_))&&h.point(_[0],_[1]),u=_,f=b,d=w},lineEnd:function(){f&&h.lineEnd(),u=null},clean:function(){return v|(g&&f)<<1}}}function c(h,u,d){var f=Fn(h),g=Fn(u),v=[1,0,0],m=Ti(f,g),p=La(m,m),_=m[0],M=p-_*_;if(!M)return!d&&h;var b=e*p/M,w=-e*_/M,A=Ti(v,m),C=Na(v,b),P=Na(m,w);lc(C,P);var S=A,y=La(C,S),I=La(S,S),L=y*y-I*(La(C,C)-1);if(!(L<0)){var U=Gt(L),V=Na(S,(-y-U)/I);if(lc(V,C),V=Pr(V),!d)return V;var D=h[0],O=u[0],Y=h[1],H=u[1],ee;O<D&&(ee=D,D=O,O=ee);var oe=O-D,pe=st(oe-rt)<Qe,xe=pe||oe<Qe;if(!pe&&H<Y&&(ee=Y,Y=H,H=ee),xe?pe?Y+H>0^V[1]<(st(V[0]-D)<Qe?Y:H):Y<=V[1]&&V[1]<=H:oe>rt^(D<=V[0]&&V[0]<=O)){var de=Na(S,(-y+U)/I);return lc(de,C),[V,Pr(de)]}}}function l(h,u){var d=i?n:rt-n,f=0;return h<-d?f|=1:h>d&&(f|=2),u<-d?f|=4:u>d&&(f|=8),f}return _c(a,o,s,i?[0,-n]:[-rt,n-rt])}var Wm=Se(()=>{Rs();Om();It();Ou();Wu()});function $m(n,e,t,i,r,s){var a=n[0],o=n[1],c=e[0],l=e[1],h=0,u=1,d=c-a,f=l-o,g;if(g=t-a,!(!d&&g>0)){if(g/=d,d<0){if(g<h)return;g<u&&(u=g)}else if(d>0){if(g>u)return;g>h&&(h=g)}if(g=r-a,!(!d&&g<0)){if(g/=d,d<0){if(g>u)return;g>h&&(h=g)}else if(d>0){if(g<h)return;g<u&&(u=g)}if(g=i-o,!(!f&&g>0)){if(g/=f,f<0){if(g<h)return;g<u&&(u=g)}else if(f>0){if(g>u)return;g>h&&(h=g)}if(g=s-o,!(!f&&g<0)){if(g/=f,f<0){if(g>u)return;g>h&&(h=g)}else if(f>0){if(g<h)return;g<u&&(u=g)}return h>0&&(n[0]=a+h*d,n[1]=o+h*f),u<1&&(e[0]=a+u*d,e[1]=o+u*f),!0}}}}}var Xm=Se(()=>{});function Xu(n,e,t,i){function r(l,h){return n<=l&&l<=t&&e<=h&&h<=i}function s(l,h,u,d){var f=0,g=0;if(l==null||(f=a(l,u))!==(g=a(h,u))||c(l,h)<0^u>0)do d.point(f===0||f===3?n:t,f>1?i:e);while((f=(f+u+4)%4)!==g);else d.point(h[0],h[1])}function a(l,h){return st(l[0]-n)<Qe?h>0?0:3:st(l[0]-t)<Qe?h>0?2:1:st(l[1]-e)<Qe?h>0?1:0:h>0?3:2}function o(l,h){return c(l.x,h.x)}function c(l,h){var u=a(l,1),d=a(h,1);return u!==d?u-d:u===0?h[1]-l[1]:u===1?l[0]-h[0]:u===2?l[1]-h[1]:h[0]-l[0]}return function(l){var h=l,u=gc(),d,f,g,v,m,p,_,M,b,w,A,C={point:P,lineStart:L,lineEnd:U,polygonStart:y,polygonEnd:I};function P(D,O){r(D,O)&&h.point(D,O)}function S(){for(var D=0,O=0,Y=f.length;O<Y;++O)for(var H=f[O],ee=1,oe=H.length,pe=H[0],xe,de,Le=pe[0],Ae=pe[1];ee<oe;++ee)xe=Le,de=Ae,pe=H[ee],Le=pe[0],Ae=pe[1],de<=i?Ae>i&&(Le-xe)*(i-de)>(Ae-de)*(n-xe)&&++D:Ae<=i&&(Le-xe)*(i-de)<(Ae-de)*(n-xe)&&--D;return D}function y(){h=u,d=[],f=[],A=!0}function I(){var D=S(),O=A&&D,Y=(d=rc(d)).length;(O||Y)&&(l.polygonStart(),O&&(l.lineStart(),s(null,null,1,l),l.lineEnd()),Y&&bc(d,o,D,s,l),l.polygonEnd()),h=l,d=f=g=null}function L(){C.point=V,f&&f.push(g=[]),w=!0,b=!1,_=M=NaN}function U(){d&&(V(v,m),p&&b&&u.rejoin(),d.push(u.result())),C.point=P,b&&h.lineEnd()}function V(D,O){var Y=r(D,O);if(f&&g.push([D,O]),w)v=D,m=O,p=Y,w=!1,Y&&(h.lineStart(),h.point(D,O));else if(Y&&b)h.point(D,O);else{var H=[_=Math.max(yc,Math.min(Oa,_)),M=Math.max(yc,Math.min(Oa,M))],ee=[D=Math.max(yc,Math.min(Oa,D)),O=Math.max(yc,Math.min(Oa,O))];$m(H,ee,n,e,t,i)?(b||(h.lineStart(),h.point(H[0],H[1])),h.point(ee[0],ee[1]),Y||h.lineEnd(),A=!1):Y&&(h.lineStart(),h.point(D,O),A=!1)}_=D,M=O,b=Y}return C}}var Oa,yc,qm=Se(()=>{It();Uu();Xm();Vu();oi();Oa=1e9,yc=-Oa});function Kw(){Is.point=Yw,Is.lineEnd=Zw}function Zw(){Is.point=Is.lineEnd=dt}function Yw(n,e){n*=Ke,e*=Ke,Ku=n,Sc=Xe(e),wc=We(e),Is.point=jw}function jw(n,e){n*=Ke,e*=Ke;var t=Xe(e),i=We(e),r=st(n-Ku),s=We(r),a=Xe(r),o=i*a,c=wc*t-Sc*i*s,l=Sc*t+wc*i*s;qu.add(Jt(Gt(o*o+c*c),l)),Ku=n,Sc=t,wc=i}function Km(n){return qu=new wt,Qt(n,Is),+qu}var qu,Ku,Sc,wc,Is,Zm=Se(()=>{oi();It();Ai();Cr();Is={sphere:dt,point:dt,lineStart:Kw,lineEnd:dt,polygonStart:dt,polygonEnd:dt}});function Mc(n,e){return Zu[0]=n,Zu[1]=e,Km(Jw)}var Zu,Jw,Ym=Se(()=>{Zm();Zu=[null,null],Jw={type:"LineString",coordinates:Zu}});function Ec(n,e){return n&&Jm.hasOwnProperty(n.type)?Jm[n.type](n,e):!1}function Qm(n,e){return Mc(n,e)===0}function eg(n,e){for(var t,i,r,s=0,a=n.length;s<a;s++){if(i=Mc(n[s],e),i===0||s>0&&(r=Mc(n[s],n[s-1]),r>0&&t<=r&&i<=r&&(t+i-r)*(1-Math.pow((t-i)/r,2))<Rr*r))return!0;t=i}return!1}function tg(n,e){return!!xc(n.map(Qw),ng(e))}function Qw(n){return n=n.map(ng),n.pop(),n}function ng(n){return[n[0]*Ke,n[1]*Ke]}function Yu(n,e){return(n&&jm.hasOwnProperty(n.type)?jm[n.type]:Ec)(n,e)}var jm,Jm,ig=Se(()=>{Gu();Ym();It();jm={Feature:function(n,e){return Ec(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)if(Ec(t[i].geometry,e))return!0;return!1}},Jm={Sphere:function(){return!0},Point:function(n,e){return Qm(n.coordinates,e)},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(Qm(t[i],e))return!0;return!1},LineString:function(n,e){return eg(n.coordinates,e)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(eg(t[i],e))return!0;return!1},Polygon:function(n,e){return tg(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(tg(t[i],e))return!0;return!1},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)if(Ec(t[i],e))return!0;return!1}}});var Va,ju=Se(()=>{Va=n=>n});function eM(){Qi.point=tM}function tM(n,e){Qi.point=ag,rg=ed=n,sg=td=e}function ag(n,e){Qu.add(td*n-ed*e),ed=n,td=e}function nM(){ag(rg,sg)}var Ju,Qu,rg,sg,ed,td,Qi,nd,og=Se(()=>{oi();It();Ai();Ju=new wt,Qu=new wt,Qi={point:dt,lineStart:dt,lineEnd:dt,polygonStart:function(){Qi.lineStart=eM,Qi.lineEnd=nM},polygonEnd:function(){Qi.lineStart=Qi.lineEnd=Qi.point=dt,Ju.add(st(Qu)),Qu=new wt},result:function(){var n=Ju/2;return Ju=new wt,n}};nd=Qi});function rM(n,e){n<Ds&&(Ds=n),n>Ha&&(Ha=n),e<Ac&&(Ac=e),e>Tc&&(Tc=e)}var Ds,Ac,Ha,Tc,iM,ks,id=Se(()=>{Ai();Ds=1/0,Ac=Ds,Ha=-Ds,Tc=Ha,iM={point:rM,lineStart:dt,lineEnd:dt,polygonStart:dt,polygonEnd:dt,result:function(){var n=[[Ds,Ac],[Ha,Tc]];return Ha=Tc=-(Ac=Ds=1/0),n}};ks=iM});function kr(n,e){rd+=n,sd+=e,++Ga}function lg(){Zn.point=sM}function sM(n,e){Zn.point=aM,kr(li=n,ci=e)}function aM(n,e){var t=n-li,i=e-ci,r=Gt(t*t+i*i);Rc+=r*(li+n)/2,Cc+=r*(ci+e)/2,Ls+=r,kr(li=n,ci=e)}function cg(){Zn.point=kr}function oM(){Zn.point=cM}function lM(){dg(hg,ug)}function cM(n,e){Zn.point=dg,kr(hg=li=n,ug=ci=e)}function dg(n,e){var t=n-li,i=e-ci,r=Gt(t*t+i*i);Rc+=r*(li+n)/2,Cc+=r*(ci+e)/2,Ls+=r,r=ci*n-li*e,ad+=r*(li+n),od+=r*(ci+e),Wa+=r*3,kr(li=n,ci=e)}var rd,sd,Ga,Rc,Cc,Ls,ad,od,Wa,hg,ug,li,ci,Zn,ld,fg=Se(()=>{It();rd=0,sd=0,Ga=0,Rc=0,Cc=0,Ls=0,ad=0,od=0,Wa=0,Zn={point:kr,lineStart:lg,lineEnd:cg,polygonStart:function(){Zn.lineStart=oM,Zn.lineEnd=lM},polygonEnd:function(){Zn.point=kr,Zn.lineStart=lg,Zn.lineEnd=cg},result:function(){var n=Wa?[ad/Wa,od/Wa]:Ls?[Rc/Ls,Cc/Ls]:Ga?[rd/Ga,sd/Ga]:[NaN,NaN];return rd=sd=Ga=Rc=Cc=Ls=ad=od=Wa=0,n}};ld=Zn});function Pc(n){this._context=n}var pg=Se(()=>{It();Ai();Pc.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Ut);break}}},result:dt}});function hM(n,e){Ic.point=vg,mg=$a=n,gg=Xa=e}function vg(n,e){$a-=n,Xa-=e,hd.add(Gt($a*$a+Xa*Xa)),$a=n,Xa=e}var hd,cd,mg,gg,$a,Xa,Ic,ud,bg=Se(()=>{oi();It();Ai();hd=new wt,Ic={point:dt,lineStart:function(){Ic.point=hM},lineEnd:function(){cd&&vg(mg,gg),Ic.point=dt},polygonStart:function(){cd=!0},polygonEnd:function(){cd=null},result:function(){var n=+hd;return hd=new wt,n}};ud=Ic});function Sg(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function uM(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return Sg;if(e!==xg){let t=10**e;xg=e,Dc=function(r){let s=1;this._+=r[0];for(let a=r.length;s<a;++s)this._+=Math.round(arguments[s]*t)/t+r[s]}}return Dc}var xg,Dc,_g,yg,Ns,wg=Se(()=>{Ns=class{constructor(e){this._append=e==null?Sg:uM(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==_g||this._append!==Dc){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,_g=i,Dc=this._append,yg=this._,this._=r}this._+=yg;break}}}result(){let e=this._;return this._="",e.length?e:null}}});function dd(n,e){let t=3,i=4.5,r,s;function a(o){return o&&(typeof i=="function"&&s.pointRadius(+i.apply(this,arguments)),Qt(o,r(s))),s.result()}return a.area=function(o){return Qt(o,r(nd)),nd.result()},a.measure=function(o){return Qt(o,r(ud)),ud.result()},a.bounds=function(o){return Qt(o,r(ks)),ks.result()},a.centroid=function(o){return Qt(o,r(ld)),ld.result()},a.projection=function(o){return arguments.length?(r=o==null?(n=null,Va):(n=o).stream,a):n},a.context=function(o){return arguments.length?(s=o==null?(e=null,new Ns(t)):new Pc(e=o),typeof i!="function"&&s.pointRadius(i),a):e},a.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(s.pointRadius(+o),+o),a):i},a.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let c=Math.floor(o);if(!(c>=0))throw new RangeError(`invalid digits: ${o}`);t=c}return e===null&&(s=new Ns(t)),a},a.projection(n).digits(t).context(e)}var Mg=Se(()=>{ju();Cr();og();id();fg();pg();bg();wg()});function qa(n){return function(e){var t=new fd;for(var i in n)t[i]=n[i];return t.stream=e,t}}function fd(){}var pd=Se(()=>{fd.prototype={constructor:fd,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}}});function md(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),Qt(t,n.stream(ks)),e(ks.result()),i!=null&&n.clipExtent(i),n}function gd(n,e,t){return md(n,function(i){var r=e[1][0]-e[0][0],s=e[1][1]-e[0][1],a=Math.min(r/(i[1][0]-i[0][0]),s/(i[1][1]-i[0][1])),o=+e[0][0]+(r-a*(i[1][0]+i[0][0]))/2,c=+e[0][1]+(s-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([o,c])},t)}function Eg(n,e,t){return gd(n,[[0,0],e],t)}function Ag(n,e,t){return md(n,function(i){var r=+e,s=r/(i[1][0]-i[0][0]),a=(r-s*(i[1][0]+i[0][0]))/2,o=-s*i[0][1];n.scale(150*s).translate([a,o])},t)}function Tg(n,e,t){return md(n,function(i){var r=+e,s=r/(i[1][1]-i[0][1]),a=-s*i[0][0],o=(r-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([a,o])},t)}var Rg=Se(()=>{Cr();id()});function vd(n,e){return+e?pM(n,e):fM(n)}function fM(n){return qa({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function pM(n,e){function t(i,r,s,a,o,c,l,h,u,d,f,g,v,m){var p=l-i,_=h-r,M=p*p+_*_;if(M>4*e&&v--){var b=a+d,w=o+f,A=c+g,C=Gt(b*b+w*w+A*A),P=Nn(A/=C),S=st(st(A)-1)<Qe||st(s-u)<Qe?(s+u)/2:Jt(w,b),y=n(S,P),I=y[0],L=y[1],U=I-i,V=L-r,D=_*U-p*V;(D*D/M>e||st((p*U+_*V)/M-.5)>.3||a*d+o*f+c*g<dM)&&(t(i,r,s,a,o,c,I,L,S,b/=C,w/=C,A,v,m),m.point(I,L),t(I,L,S,b,w,A,l,h,u,d,f,g,v,m))}}return function(i){var r,s,a,o,c,l,h,u,d,f,g,v,m={point:p,lineStart:_,lineEnd:b,polygonStart:function(){i.polygonStart(),m.lineStart=w},polygonEnd:function(){i.polygonEnd(),m.lineStart=_}};function p(P,S){P=n(P,S),i.point(P[0],P[1])}function _(){u=NaN,m.point=M,i.lineStart()}function M(P,S){var y=Fn([P,S]),I=n(P,S);t(u,d,h,f,g,v,u=I[0],d=I[1],h=P,f=y[0],g=y[1],v=y[2],Cg,i),i.point(u,d)}function b(){m.point=p,i.lineEnd()}function w(){_(),m.point=A,m.lineEnd=C}function A(P,S){M(r=P,S),s=u,a=d,o=f,c=g,l=v,m.point=M}function C(){t(u,d,h,f,g,v,s,a,r,o,c,l,Cg,i),m.lineEnd=b,b()}return m}}var Cg,dM,Pg=Se(()=>{Rs();It();pd();Cg=16,dM=We(30*Ke)});function gM(n){return qa({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function vM(n,e,t,i,r){function s(a,o){return a*=i,o*=r,[e+n*a,t-n*o]}return s.invert=function(a,o){return[(a-e)/n*i,(t-o)/n*r]},s}function Ig(n,e,t,i,r,s){if(!s)return vM(n,e,t,i,r);var a=We(s),o=Xe(s),c=a*n,l=o*n,h=a/n,u=o/n,d=(o*t-a*e)/n,f=(o*e+a*t)/n;function g(v,m){return v*=i,m*=r,[c*v-l*m+e,t-l*v-c*m]}return g.invert=function(v,m){return[i*(h*v-u*m+d),r*(f-u*v-h*m)]},g}function bd(n){return bM(function(){return n})()}function bM(n){var e,t=150,i=480,r=250,s=0,a=0,o=0,c=0,l=0,h,u=0,d=1,f=1,g=null,v=$u,m=null,p,_,M,b=Va,w=.5,A,C,P,S,y;function I(D){return P(D[0]*Ke,D[1]*Ke)}function L(D){return D=P.invert(D[0],D[1]),D&&[D[0]*Ot,D[1]*Ot]}I.stream=function(D){return S&&y===D?S:S=mM(gM(h)(v(A(b(y=D)))))},I.preclip=function(D){return arguments.length?(v=D,g=void 0,V()):v},I.postclip=function(D){return arguments.length?(b=D,m=p=_=M=null,V()):b},I.clipAngle=function(D){return arguments.length?(v=+D?Gm(g=D*Ke):(g=null,$u),V()):g*Ot},I.clipExtent=function(D){return arguments.length?(b=D==null?(m=p=_=M=null,Va):Xu(m=+D[0][0],p=+D[0][1],_=+D[1][0],M=+D[1][1]),V()):m==null?null:[[m,p],[_,M]]},I.scale=function(D){return arguments.length?(t=+D,U()):t},I.translate=function(D){return arguments.length?(i=+D[0],r=+D[1],U()):[i,r]},I.center=function(D){return arguments.length?(s=D[0]%360*Ke,a=D[1]%360*Ke,U()):[s*Ot,a*Ot]},I.rotate=function(D){return arguments.length?(o=D[0]%360*Ke,c=D[1]%360*Ke,l=D.length>2?D[2]%360*Ke:0,U()):[o*Ot,c*Ot,l*Ot]},I.angle=function(D){return arguments.length?(u=D%360*Ke,U()):u*Ot},I.reflectX=function(D){return arguments.length?(d=D?-1:1,U()):d<0},I.reflectY=function(D){return arguments.length?(f=D?-1:1,U()):f<0},I.precision=function(D){return arguments.length?(A=vd(C,w=D*D),V()):Gt(w)},I.fitExtent=function(D,O){return gd(I,D,O)},I.fitSize=function(D,O){return Eg(I,D,O)},I.fitWidth=function(D,O){return Ag(I,D,O)},I.fitHeight=function(D,O){return Tg(I,D,O)};function U(){var D=Ig(t,0,0,d,f,u).apply(null,e(s,a)),O=Ig(t,i-D[0],r-D[1],d,f,u);return h=Fm(o,c,l),C=Ua(e,O),P=Ua(h,C),A=vd(C,w),V()}function V(){return S=y=null,I}return function(){return e=n.apply(this,arguments),I.invert=e.invert&&L,U()}}var mM,Dg=Se(()=>{Hm();Wm();qm();zu();ju();It();zm();pd();Rg();Pg();mM=qa({point:function(n,e){this.stream.point(n*Ke,e*Ke)}})});function kc(n,e){return[n,e]}function xd(){return bd(kc).scale(152.63)}var kg=Se(()=>{Dg();kc.invert=kc});var Lg=Se(()=>{Cu();Am();Dm();ig();Mg();kg()});function _d(n){return n}var yd=Se(()=>{});function Lc(n){if(n==null)return _d;var e,t,i=n.scale[0],r=n.scale[1],s=n.translate[0],a=n.translate[1];return function(o,c){c||(e=t=0);var l=2,h=o.length,u=new Array(h);for(u[0]=(e+=o[0])*i+s,u[1]=(t+=o[1])*r+a;l<h;)u[l]=o[l],++l;return u}}var Nc=Se(()=>{yd()});var Sd=Se(()=>{Nc()});function Ng(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}var Fg=Se(()=>{});function wd(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return zg(n,t)})}:zg(n,e)}function zg(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,s=Fc(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:s}:i==null?{type:"Feature",id:t,properties:r,geometry:s}:{type:"Feature",id:t,bbox:i,properties:r,geometry:s}}function Fc(n,e){var t=Lc(n.transform),i=n.arcs;function r(h,u){u.length&&u.pop();for(var d=i[h<0?~h:h],f=0,g=d.length;f<g;++f)u.push(t(d[f],f));h<0&&Ng(u,g)}function s(h){return t(h)}function a(h){for(var u=[],d=0,f=h.length;d<f;++d)r(h[d],u);return u.length<2&&u.push(u[0]),u}function o(h){for(var u=a(h);u.length<4;)u.push(u[0]);return u}function c(h){return h.map(o)}function l(h){var u=h.type,d;switch(u){case"GeometryCollection":return{type:u,geometries:h.geometries.map(l)};case"Point":d=s(h.coordinates);break;case"MultiPoint":d=h.coordinates.map(s);break;case"LineString":d=a(h.arcs);break;case"MultiLineString":d=h.arcs.map(a);break;case"Polygon":d=c(h.arcs);break;case"MultiPolygon":d=h.arcs.map(c);break;default:return null}return{type:u,coordinates:d}}return l(e)}var zc=Se(()=>{Fg();Nc()});function Md(n,e){var t={},i={},r={},s=[],a=-1;e.forEach(function(l,h){var u=n.arcs[l<0?~l:l],d;u.length<3&&!u[1][0]&&!u[1][1]&&(d=e[++a],e[a]=l,e[h]=d)}),e.forEach(function(l){var h=o(l),u=h[0],d=h[1],f,g;if(f=r[u])if(delete r[f.end],f.push(l),f.end=d,g=i[d]){delete i[g.start];var v=g===f?f:f.concat(g);i[v.start=f.start]=r[v.end=g.end]=v}else i[f.start]=r[f.end]=f;else if(f=i[d])if(delete i[f.start],f.unshift(l),f.start=u,g=r[u]){delete r[g.end];var m=g===f?f:g.concat(f);i[m.start=g.start]=r[m.end=f.end]=m}else i[f.start]=r[f.end]=f;else f=[l],i[f.start=u]=r[f.end=d]=f});function o(l){var h=n.arcs[l<0?~l:l],u=h[0],d;return n.transform?(d=[0,0],h.forEach(function(f){d[0]+=f[0],d[1]+=f[1]})):d=h[h.length-1],l<0?[d,u]:[u,d]}function c(l,h){for(var u in l){var d=l[u];delete h[d.start],delete d.start,delete d.end,d.forEach(function(f){t[f<0?~f:f]=1}),s.push(d)}}return c(r,i),c(i,r),e.forEach(function(l){t[l<0?~l:l]||s.push([l])}),s}var Ed=Se(()=>{});function Bc(n){return Fc(n,Bg.apply(this,arguments))}function Bg(n,e,t){var i,r,s;if(arguments.length>1)i=xM(n,e,t);else for(r=0,i=new Array(s=n.arcs.length);r<s;++r)i[r]=r;return{type:"MultiLineString",arcs:Md(n,i)}}function xM(n,e,t){var i=[],r=[],s;function a(u){var d=u<0?~u:u;(r[d]||(r[d]=[])).push({i:u,g:s})}function o(u){u.forEach(a)}function c(u){u.forEach(o)}function l(u){u.forEach(c)}function h(u){switch(s=u,u.type){case"GeometryCollection":u.geometries.forEach(h);break;case"LineString":o(u.arcs);break;case"MultiLineString":case"Polygon":c(u.arcs);break;case"MultiPolygon":l(u.arcs);break}}return h(e),r.forEach(t==null?function(u){i.push(u[0].i)}:function(u){t(u[0].g,u[u.length-1].g)&&i.push(u[0].i)}),i}var Ug=Se(()=>{zc();Ed()});var Og=Se(()=>{zc();Ed()});var Vg=Se(()=>{});var Hg=Se(()=>{Vg()});var Ad=Se(()=>{yd()});var Gg=Se(()=>{Sd();Ad()});var Wg=Se(()=>{Sd();zc();Ug();Og();Hg();Gg();Nc();Ad()});function EM(n,e,t){for(let i of n.countries){let[[r,s],[a,o]]=n.bounds.get(i.id);if(!(e<s||e>o)&&!(r<=a?t<r||t>a:t<r&&t>a)&&Yu(i,[t,e]))return i}return null}function AM(n){let e=n.geometry.type==="Polygon"?[n.geometry.coordinates]:n.geometry.type==="MultiPolygon"?n.geometry.coordinates:[],t=n,i=0;for(let a of e){let o={type:"Polygon",coordinates:a},c=Ru(o);c>i&&(i=c,t=o)}let[r,s]=Fu(t);return{lat:s,lng:r}}function TM(n,e,t){let i=t/2,r=document.createElement("canvas");r.width=t,r.height=i;let s=r.getContext("2d"),a=t/4096,o=Rd(s,-180,90,t/360),c=u=>(90-u)/180*i;s.fillStyle="#fbfbfc",s.fillRect(0,0,t,i),s.strokeStyle="rgba(11,13,14,.05)",s.lineWidth=Math.max(1,a),s.beginPath();for(let u=0;u<=360;u+=15)s.moveTo(u/360*t,c(75)),s.lineTo(u/360*t,c(-60));for(let u=-60;u<=75;u+=15)s.moveTo(0,c(u)),s.lineTo(t,c(u));s.stroke();let l=12*a;for(let u=l/2,d=0;u<i;u+=l,d++){let f=90-u/i*180,g=Zg((80-Math.abs(f))/14);if(g<=0)continue;s.fillStyle=`rgba(70,78,86,${(.2*g).toFixed(3)})`;let v=l/Math.cos(f*Yn);for(let m=d%2?v/2:0;m<t;m+=v)s.fillRect(m-a*.9,u-a*.9,a*1.8,a*1.8)}s.beginPath();for(let u of n.countries)o(u);s.fillStyle="#dde0e3",s.fill(),s.save(),s.clip(),s.globalCompositeOperation="lighter",s.globalAlpha=.3,s.drawImage(e,0,0,t,i),s.restore(),s.save(),s.beginPath(),s.rect(2*a,0,t-4*a,c(-85)),s.clip(),s.lineJoin="round",s.beginPath(),o(n.inner),s.strokeStyle="rgba(255,255,255,.95)",s.lineWidth=1.3*a,s.stroke(),s.beginPath(),o(n.coast),s.strokeStyle="rgba(70,78,86,.5)",s.lineWidth=1.1*a,s.stroke(),s.restore();let h=new xr(r);return h.colorSpace=rn,h.wrapS=Vi,h}function RM(n,e){let[[t,i],[r,s]]=n.bounds.get(e.id),a=t>r;a?(t=-180,r=180):(t=Math.max(-180,t-1),r=Math.min(180,r+1)),i=Math.max(-90,i-1),s=Math.min(90,s+1);let o=r-t,c=s-i,l=Math.min(90,(a?4096:2048)/o,2048/c),h=document.createElement("canvas");h.width=Math.max(2,Math.round(o*l)),h.height=Math.max(2,Math.round(c*l));let u=h.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,h.width,h.height),u.beginPath(),Rd(u,t,s,l)(e),u.fillStyle="rgb(255,0,0)",u.fill(),u.beginPath(),u.rect(2,0,h.width-4,h.height),u.clip(),u.beginPath(),Rd(u,t,s,l)(e),u.globalCompositeOperation="lighter",u.strokeStyle="rgb(0,255,0)",u.lineWidth=2.4,u.lineJoin="round",u.stroke();let d=new xr(h);d.colorSpace=Ln,d.generateMipmaps=!1,d.minFilter=xn,d.wrapS=a?Vi:Gn,d.wrapT=Gn;let f=o/360,g=c/180,v=(t+180)/360,m=(i+90)/180;return d.repeat.set(1/f,1/g),d.offset.set(-v/f,-m/g),d.updateMatrix(),d}function PM(n){let e=new va(er,n),t=e.getAttribute("position"),i=new Float32Array(t.count*2),r=new F,s=[0,0,0],a=[0,0,0];for(let o=0;o<t.count;o+=3){for(let l=0;l<3;l++)r.fromBufferAttribute(t,o+l).normalize(),s[l]=Math.atan2(r.x,r.z)/(2*Math.PI)+.5,a[l]=Math.asin(Math.max(-1,Math.min(1,r.y)))/Math.PI+.5;let c=Math.max(s[0],s[1],s[2]);for(let l=0;l<3;l++)c-s[l]>.5&&(s[l]+=1);for(let l=0;l<3;l++)(a[l]>.9999||a[l]<1e-4)&&(s[l]=(s[(l+1)%3]+s[(l+2)%3])/2);for(let l=0;l<3;l++)i[(o+l)*2]=s[l],i[(o+l)*2+1]=a[l]}return e.setAttribute("uv",new sn(i,2)),e}function Yg(n,e={}){let t=n.querySelector("[data-g=host]"),i=n.querySelector("[data-g=state]"),r=n.querySelector("[data-g=tip]"),s=n.querySelector("[data-g=chip]"),a=e.name||(c=>c.properties.n),o=c=>{n.dataset.state=c,i&&(i.hidden=c==="ready")};o("loading"),Promise.all([SM(),wM()]).then(([c,l])=>{let h;try{h=new Ql({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{o("nogl");return}let u=Math.min(window.innerWidth,window.innerHeight)<700;h.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),h.setClearColor(0,0);let d=h.domElement;t.appendChild(d),d.style.cssText="display:block;width:100%;height:100%;outline:none;cursor:grab",d.setAttribute("aria-label","3D-Weltkugel als Horizont. Ziehen zum Drehen, Land anklicken zum Ausw\xE4hlen.");let f=new pa,g=new Kt($g,1,1,4e3);f.add(g),f.add(new Ma(16777215,1.75));let v=new ps(16777215,2.3);v.position.set(-1.9,1.5,.2),v.target.position.set(0,0,-1),g.add(v,v.target);let m=new ps(15133679,.6);m.position.set(2.2,-.9,-1.6),m.target.position.set(0,0,-1),g.add(m,m.target);let p=new Yt(l);p.wrapS=Vi,p.needsUpdate=!0;let _=TM(c,l,u||h.capabilities.maxTextureSize<4096?2048:4096);_.anisotropy=Math.min(8,h.capabilities.getMaxAnisotropy());let M=CM(),b={selMap:{value:M},selT:{value:new qe},selI:{value:0},selCol:{value:new ot(e.accent||"#e5383b")},hovMap:{value:M},hovT:{value:new qe},hovI:{value:0}},w=new _a({map:_,displacementMap:p,displacementScale:Td,flatShading:!0,roughness:.95,metalness:0});w.onBeforeCompile=G=>{Object.assign(G.uniforms,b),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
${IM}`).replace("#include <map_fragment>",`#include <map_fragment>
${DM}`)},f.add(new on(PM(u?64:128),w)),f.add(new on(new xa(er*1.1,64,48),new _n({side:Ht,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 n; void main(){ float i = pow(clamp(0.72 - dot(n, vec3(0.0,0.0,1.0)), 0.0, 1.0), 4.5); gl_FragColor = vec4(0.36,0.40,0.44, i * 0.3); }"})));let A=new Map,C=G=>{let ce=A.get(G.id);if(!ce&&(ce=RM(c,G),A.set(G.id,ce),A.size>40)){for(let[te,Pe]of A)if(Pe!==b.selMap.value&&Pe!==b.hovMap.value&&Pe!==ce){Pe.dispose(),A.delete(te);break}}return ce},P=new nc(g,d);P.enablePan=!1,P.enableZoom=!1,P.enableDamping=!0,P.dampingFactor=.07,P.rotateSpeed=.32,P.minPolarAngle=52*Yn,P.maxPolarAngle=84*Yn,P.autoRotate=!0,P.autoRotateSpeed=.28,d.style.touchAction="pan-y",g.position.copy(Kg(20,11,er*3.3));let S=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;S&&(P.autoRotate=!1);let y=null,I=null,L=0,U=!1,V=0,D=null,O=0,Y,H=!0,ee=0,oe=G=>{let ce=G&&G.id!==y?G.id:null;if(ce===D)return;if(D=ce,!ce){b.hovI.value=0;return}let te=C(G);b.hovMap.value=te,b.hovT.value.copy(te.matrix),O=performance.now()},pe=G=>{if(clearTimeout(Y),y=G?G.id:null,!G){U=!1,L=performance.now(),V=b.selI.value,I=null,s.style.visibility="hidden",S||(P.autoRotate=!0),e.onSelect&&e.onSelect(null);return}D===G.id&&(D=null,b.hovI.value=0);let ce=C(G);b.selMap.value=ce,b.selT.value.copy(ce.matrix),b.selI.value=0,U=!0,L=performance.now();let te=AM(G);I=Kg(te.lat,te.lng,er+Td+1),s.innerHTML=e.chip?e.chip(a(G),G.id):a(G),r.style.opacity="0",P.autoRotate=!1,e.onSelect&&e.onSelect(G.id)},xe=new Wi,de=new Gi(new F,er+Td*.3),Le=new F,Ae=new F,X=G=>{let ce=d.getBoundingClientRect();if(Ae.set((G.clientX-ce.left)/ce.width*2-1,-((G.clientY-ce.top)/ce.height)*2+1,.5).unproject(g),xe.origin.copy(g.position),xe.direction.copy(Ae.sub(g.position).normalize()),!xe.intersectSphere(de,Le))return null;let te=MM(Le);return EM(c,te.lat,te.lng)},j=null,ue=0;d.addEventListener("pointerdown",G=>{j={x:G.clientX,y:G.clientY},d.style.cursor="grabbing"}),d.addEventListener("pointerup",G=>{d.style.cursor="grab";let ce=!j||Math.hypot(G.clientX-j.x,G.clientY-j.y)>5;if(j=null,ce)return;let te=X(G);pe(te&&te.id!==y?te:null)}),d.addEventListener("pointermove",G=>{if(G.pointerType!=="mouse"||G.buttons){r.style.opacity="0",oe(null);return}P.autoRotate&&(P.autoRotate=!1,clearTimeout(Y));let ce=performance.now();if(ce-ue<40)return;ue=ce;let te=X(G),Pe=t.getBoundingClientRect();if(d.style.cursor=te?"pointer":"grab",oe(te),!te||te.id===y){r.style.opacity="0";return}r.textContent=a(te),r.style.opacity="1",r.style.transform=`translate(${G.clientX-Pe.left+14}px, ${G.clientY-Pe.top+14}px)`}),d.addEventListener("pointerleave",()=>{r.style.opacity="0",oe(null),clearTimeout(Y),!S&&!y&&(Y=setTimeout(()=>{y||(P.autoRotate=!0)},1200))}),P.addEventListener("start",()=>{P.autoRotate=!1,clearTimeout(Y)}),P.addEventListener("end",()=>{clearTimeout(Y),S||(Y=setTimeout(()=>{y||(P.autoRotate=!0)},2500))});let Ee=new He(1,1),ye=(G,ce)=>{if(!G||!ce)return;Ee.set(G,ce),h.setSize(G,ce,!1);let te=Math.min(.92*ce,.8*G),Pe=2*te*Math.tan($g/2*Yn)/ce;g.position.setLength(er/Math.sin(Math.atan(Pe))),g.setViewOffset(G,ce,0,-.5*ce,G,ce)};new ResizeObserver(([G])=>ye(G.contentRect.width,G.contentRect.height)).observe(t),ye(t.clientWidth,t.clientHeight);let Ye=new F,K=new F,T=new F,Ne=G=>{if(!H)return;ee=requestAnimationFrame(Ne),P.update();let ce=(G-L)/1e3;if(b.selI.value=U?qg(ce):V*(1-Zg(ce/.25)),D&&(b.hovI.value=qg((G-O)/1e3)),I){let te=K.copy(I).normalize().dot(T.copy(g.position).normalize())>er/g.position.length()+.02;Ye.copy(I).project(g);let Pe=(Ye.x+1)/2*Ee.x,ze=(1-Ye.y)/2*Ee.y;s.style.visibility=te&&ze<Ee.y-8&&Pe>0&&Pe<Ee.x?"visible":"hidden",s.style.transform=`translate(${Pe.toFixed(1)}px, ${ze.toFixed(1)}px)`}h.render(f,g)},ge=G=>{G!==H&&(H=G,G?ee=requestAnimationFrame(Ne):cancelAnimationFrame(ee))},_e=!0;new IntersectionObserver(([G])=>{_e=G.isIntersecting,ge(_e&&!document.hidden)}).observe(t),document.addEventListener("visibilitychange",()=>ge(_e&&!document.hidden)),window.__noxGlobe={cam:g,controls:P,select:G=>pe(G?c.countries.find(ce=>ce.id===G)??null:null)},h.compile(f,g),ee=requestAnimationFrame(G=>{Ne(G),o("ready")})}).catch(()=>o("nogl"))}var er,Td,Yn,$g,Zg,Xg,qg,SM,wM,Kg,MM,Rd,CM,IM,DM,jg=Se(()=>{yu();sm();Lg();Wg();er=100,Td=6.5,Yn=Math.PI/180,$g=20,Zg=n=>Math.max(0,Math.min(1,n)),Xg=[1,.2,.9,.4,1],qg=n=>n<0?0:Xg[Math.min(Xg.length-1,Math.floor(n/.045))],SM=()=>fetch("world.json").then(n=>n.json()).then(n=>{let e=wd(n,n.objects.countries).features;return{countries:e,coast:Bc(n,n.objects.countries,(t,i)=>t===i),inner:Bc(n,n.objects.countries,(t,i)=>t!==i),bounds:new Map(e.map(t=>[t.id,Iu(t)]))}}),wM=()=>new Promise((n,e)=>{let t=new Image;t.onload=()=>n(t),t.onerror=e,t.src="earth-height.jpg"}),Kg=(n,e,t=er)=>new F(Math.cos(n*Yn)*Math.sin(e*Yn)*t,Math.sin(n*Yn)*t,Math.cos(n*Yn)*Math.cos(e*Yn)*t),MM=n=>{let e=n.clone().normalize();return{lat:Math.asin(e.y)/Yn,lng:Math.atan2(e.x,e.z)/Yn}},Rd=(n,e,t,i)=>dd(xd().scale(i*180/Math.PI).translate([-e*i,t*i]).precision(0),n);CM=()=>{let n=document.createElement("canvas");n.width=n.height=2;let e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,2,2);let t=new xr(n);return t.colorSpace=Ln,t};IM=`
uniform sampler2D selMap; uniform mat3 selT; uniform float selI; uniform vec3 selCol;
uniform sampler2D hovMap; uniform mat3 hovT; uniform float hovI;`,DM=`
vec4 gSel = texture2D(selMap, (selT * vec3(vMapUv, 1.0)).xy) * selI;
vec4 gHov = texture2D(hovMap, (hovT * vec3(vMapUv, 1.0)).xy) * hovI;
float gLum = dot(diffuseColor.rgb, vec3(0.3333));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5, gHov.r * 0.85);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03), gHov.g * 0.7);
diffuseColor.rgb = mix(diffuseColor.rgb, selCol * (0.45 + gLum * 0.9), gSel.r * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), gSel.g * 0.9);`});var Wt,hi,tr,Pi,Cd,Ka,Za,Jg,Qg=Se(()=>{Wt=[{id:"vendor",icon:"vendor",name:"Nox Vendor",h:"Lieferanten-Risiko",bg:"port",scn:"industrie",tag:"Lieferanten von aussen bewerten, laufend \xFCberwachen und Befunde bis zur Behebung begleiten.",h1:"Lieferanten bewerten,",h1s:"ohne Fragebogen-Flut.",desc:"Nox Vendor stellt Ihre Dienstleister nebeneinander: nach Note und nach Bedeutung f\xFCrs Gesch\xE4ft. Sie sehen sofort, wo ein Gespr\xE4ch n\xF6tig ist, und begleiten jeden Befund bis zur Behebung.",subs:[["ki-pruefung","KI-gest\xFCtzte Lieferantenpr\xFCfung","Stunden statt Wochen.","Nox liest Nachweise, Frageb\xF6gen und Scan-Ergebnisse zusammen und schl\xE4gt eine Einsch\xE4tzung vor. Die Entscheidung bleibt bei Ihnen.",["Nachweise und Antworten werden automatisch ausgewertet","Jede Aussage verweist auf ihre Quelle","Offene Punkte gehen als R\xFCckfrage an den Lieferanten"]],["bewertungen","Lieferanten-Bewertungen","Ein Verfahren f\xFCr alle.","Von der Einstufung bis zum Entscheid: ein fester Ablauf f\xFCr jede Lieferantenpr\xFCfung, mit der Aussenansicht als Startpunkt.",["Einstufung nach Bedeutung f\xFCrs Gesch\xE4ft","Aussenansicht und Fragebogen in einer Akte","Entscheid und Begr\xFCndung bleiben nachvollziehbar"]],["onboarding","Erfassung & Onboarding","Alle Lieferanten an einem Ort.","Lieferanten per Domain erfassen, aus Listen importieren oder aus der eigenen Angriffsfl\xE4che erkennen lassen.",["Import aus Tabellen","Automatische Erkennung genutzter Dienste","Zust\xE4ndigkeit je Lieferant"]],["fragebogen","Fragebogen-Automatisierung","Fragen, die sich lohnen.","Frageb\xF6gen aus Vorlagen verschicken, Antworten gegen die Aussenansicht pr\xFCfen und Widerspr\xFCche sofort sehen.",["Vorlagen f\xFCr ISO 27001, NIS2, DORA und revDSG","Antworten werden mit Scan-Ergebnissen abgeglichen","Erinnerungen und Fristen laufen von selbst"]],["behebung","Behebung & Ausnahmen","Vom Befund zur L\xF6sung.","Befunde direkt an den Lieferanten geben, Fristen setzen und Ausnahmen begr\xFCndet festhalten.",["Befund mit Beleg teilen","Fortschritt je Lieferant verfolgen","Ausnahmen mit Ablaufdatum dokumentieren"]],["monitor","Laufende \xDCberwachung","Merken, wenn sich etwas \xE4ndert.","Lieferanten-Domains werden t\xE4glich neu gepr\xFCft. \xC4ndert sich eine Note, erhalten Sie eine E-Mail.",["T\xE4gliche Grundpr\xFCfung je Lieferant","Alarm per E-Mail bei Notenwechsel","Verlauf der Note \xFCber Monate"]],["programm","Berichte & Programmsteuerung","Der Stand auf einer Seite.","Zeigen Sie Gesch\xE4ftsleitung und Pr\xFCfern, wie es um Ihr Lieferanten-Portfolio steht und was sich bewegt hat.",["Portfolio nach Note und Bedeutung","Entwicklung \xFCber Zeit","Export als PDF"]]],feats:[["vendor","Portfolio statt Excel","Alle Lieferanten in einer Ansicht, sortiert nach Note und Bedeutung f\xFCrs Gesch\xE4ft."],["flag","Stufen nach Bedeutung","Ein Zahlungsanbieter wiegt schwerer als ein Blumenlieferant. Die Einstufung legen Sie fest."],["mail","Befunde weitergeben","Teilen Sie einen Befund direkt mit dem Lieferanten, inklusive Beleg und Behebungsschritt."]],steps:["Lieferanten mit ihrer Domain erfassen.","Bedeutung f\xFCrs Gesch\xE4ft einstufen: kritisch, wichtig, Standard.","Auff\xE4llige Kombinationen zuerst ansprechen."],faq:[["M\xFCssen Lieferanten zustimmen?","F\xFCr die Aussenansicht nicht: Sie beruht auf \xF6ffentlich sichtbaren Daten. Aktive Pr\xFCfungen laufen nur mit Freigabe des Inhabers."],["Ersetzt das den Fragebogen?","Nein. Es zeigt, wo sich ein Fragebogen lohnt und welche Antworten Sie gegenpr\xFCfen sollten."]]},{id:"surface",icon:"surface",name:"Nox Surface",h:"Angriffsfl\xE4che",bg:"servers",scn:"handel",tag:"Die eigene Angriffsfl\xE4che \xFCberwachen, betroffene Konten in Datenlecks erkennen und Doppelg\xE4nger-Domains finden.",h1:"Ihre Angriffsfl\xE4che ist",h1s:"gr\xF6sser, als Sie denken.",desc:"Nox Surface zeigt laufend, welche Hosts zu Ihrer Domain geh\xF6ren, gleicht die Domain mit bekannten Datenlecks ab und meldet Domains, die Ihre Marke nachahmen.",subs:[["bedrohungen","Bedrohungs\xFCberwachung","Signal statt L\xE4rm.","Nox pr\xFCft t\xE4glich neu und meldet nur, was sich ge\xE4ndert hat, mit Einordnung und n\xE4chstem Schritt.",["Alarm nur bei \xC4nderungen, mit Stufe","Betroffene Konten aus bekannten Datenlecks und Infostealer-Protokollen","Jede Meldung mit Kontext und n\xE4chstem Schritt"]],["asm","Angriffsfl\xE4chen-Management","Sehen, was zu Ihrer Domain geh\xF6rt.","Nox baut ein Inventar Ihrer \xF6ffentlichen Systeme auf: Hosts, Hosting-Anbieter und Zertifikate. Auch die vergessenen.",["Subdomains aus DNS und Zertifikats-Protokollen","Vergessene Testumgebungen und Altsysteme","Ablaufende und abgelaufene Zertifikate"]],["markenschutz","Markenschutz","Nachahmer fr\xFCh erkennen.","Nox sucht nach Domains, die Ihrer zum Verwechseln \xE4hnlich sehen, und meldet, wenn darauf etwas aktiv wird.",["\xC4hnliche Domains und Tippfehler-Varianten","Meldung bei neuem Zertifikat oder Mail-Eintrag","Unterlagen f\xFCr die Meldung an Registrar oder Hoster"]]],feats:[["globe","Inventar ohne Zuruf","Subdomains und Hosts werden aus \xF6ffentlichen Quellen wie DNS und Zertifikats-Protokollen zusammengetragen."],["surface","Vergessene Systeme","Alte Testumgebungen, abgel\xF6ste Shops, \xFCbrig gebliebene Admin-Zug\xE4nge. H\xE4ufig der einfachste Weg hinein."],["bell","Meldung bei \xC4nderung","Nox meldet per E-Mail, was sich \xE4ndert, zum Beispiel einen neuen Host, einen Notenwechsel oder ein ablaufendes Zertifikat."]],steps:["Nox ermittelt, welche Hosts zu Ihrer Domain geh\xF6ren.","Jeder Host wird einem Typ zugeordnet und passiv gepr\xFCft.","Sie erhalten das Inventar im Bericht, mit Anbieter, Land und Zertifikat je Host."],faq:[["Findet Nox auch Systeme bei Dritten?","Ja, sofern sie unter einem Namen Ihrer Domain laufen, etwa ein Shop bei einem Hosting-Anbieter. Der Bericht nennt Anbieter und Land je Host."],["Werden Ports gescannt?","Nein. Check, Report und Monitor pr\xFCfen passiv. Eine aktive Erkennung offener Dienste geh\xF6rt zur begleiteten Pr\xFCfung. Sie ist in Vorbereitung und setzt den Inhaber-Nachweis voraus."]]},{id:"people",icon:"users",name:"Nox People",h:"Mitarbeiter-Risiko",bg:"laptop",scn:"technologie",tag:"Sichtbar machen, welche KI-Dienste und Apps im Betrieb genutzt werden, und klare Regeln daf\xFCr setzen.",h1:"Wissen, welche KI",h1s:"im Betrieb mitliest.",desc:"Nox People zeigt, welche KI-Dienste und Apps Ihre Mitarbeitenden nutzen, hilft beim Festlegen klarer Regeln und erinnert im richtigen Moment daran.",subs:[["schatten-ki","Schatten-KI-\xDCberwachung","Sehen, was genutzt wird.","Welche KI-Dienste sind im Einsatz, von wem, und mit welchen Daten? Nox People erstellt die \xDCbersicht.",["\xDCbersicht aller genutzten KI-Dienste","Einstufung nach Risiko des Anbieters","Freigegeben, geduldet oder gesperrt"]],["richtlinien","Richtlinien & Governance","Klare Regeln f\xFCr KI.","Legen Sie fest, welche Dienste erlaubt sind und welche Daten hineind\xFCrfen. Als Richtlinie, die Mitarbeitende verstehen.",["KI-Richtlinie aus Vorlage erstellen","Zustimmung der Mitarbeitenden festhalten","Nachweis f\xFCr Kunden und Pr\xFCfer"]],["hinweise","Hinweise im Arbeitsalltag","Erinnern statt verbieten.","Statt pauschaler Sperren erhalten Mitarbeitende einen kurzen Hinweis, wenn sie einen nicht freigegebenen Dienst \xF6ffnen.",["Hinweis im Moment der Nutzung","Verweis auf die freigegebene Alternative","Auswertung, welche Hinweise wirken"]]],feats:[["search","Sichtbarkeit","Erst wer weiss, welche Dienste genutzt werden, kann dar\xFCber entscheiden."],["flag","Regeln, die gelesen werden","Eine Seite in klarer Sprache statt zwanzig Seiten Juristendeutsch."],["users","Mitarbeitende einbinden","Hinweise erkl\xE4ren, warum eine Regel gilt, und zeigen die erlaubte Alternative."]],steps:["\xDCbersicht der genutzten KI-Dienste erstellen.","Dienste einstufen und Richtlinie festlegen.","Mitarbeitende informieren und Wirkung messen."],faq:[["Wie erkennt Nox genutzte Dienste?","\xDCber die Anbindung an Ihre Anmelde- und Verwaltungssysteme. Welche Quellen genutzt werden, legen Sie fest."],["Werden Inhalte mitgelesen?","Nein. Erfasst wird, welcher Dienst genutzt wird, nicht was eingegeben wird."]]},{id:"trust",icon:"shield",name:"Nox Trust",h:"Trust Center",bg:"desk",scn:"finanz",tag:"Die eigene Sicherheit belegen: Frageb\xF6gen schneller beantworten und Nachweise gezielt freigeben.",h1:"Sicherheit belegen,",h1s:"in Minuten statt Wochen.",desc:"Nox Trust b\xFCndelt Ihre Nachweise an einem Ort. Kunden sehen, was sie sehen d\xFCrfen, und Frageb\xF6gen beantworten sich zum grossen Teil von selbst.",subs:[["fragebogen-ki","Fragebogen-KI","Antworten aus Ihren Unterlagen.","Laden Sie einen Kundenfragebogen hoch. Nox schl\xE4gt Antworten aus Ihren bestehenden Nachweisen vor, Sie pr\xFCfen und geben frei.",["Antwortvorschl\xE4ge mit Quellenangabe","G\xE4ngige Formate wie Excel und PDF","Die Freigabe bleibt bei Ihnen"]],["trust-center","Trust Center","Eine Seite, die Vertrauen schafft.","Eine \xF6ffentliche Seite mit Ihrer Sicherheitsnote, Ihren Massnahmen und Ihren Nachweisen.",["Eigene Adresse und eigenes Erscheinungsbild","Note und Verlauf auf Wunsch sichtbar","Dokumente \xF6ffentlich oder auf Anfrage"]],["sicherheitsprofil","Sicherheitsprofil","Ihre Sicherheit, strukturiert.","Halten Sie Ihre Massnahmen einmal fest und verwenden Sie sie \xFCberall wieder: im Trust Center und in jedem Fragebogen.",["Massnahmen nach Themen geordnet","Zuordnung zu ISO 27001, NIS2 und revDSG","Ein Stand f\xFCr alle Anfragen"]],["bibliothek","Dokumentenbibliothek","Jeder Nachweis an seinem Platz.","Zertifikate, Richtlinien, Testberichte: versioniert, mit Ablaufdatum und Zust\xE4ndigkeit.",["Versionen und G\xFCltigkeit im Blick","Erinnerung vor Ablauf","Quelle f\xFCr Fragebogen-Antworten"]],["freigaben","Freigabe-Steuerung","Sie bestimmen, wer was sieht.","Legen Sie f\xFCr jedes Dokument fest, ob es \xF6ffentlich ist, auf Anfrage oder erst nach Vertraulichkeitserkl\xE4rung.",["Drei Stufen: \xF6ffentlich, auf Anfrage, mit NDA","Protokoll aller Zugriffe","Zugang zeitlich begrenzen"]],["unterauftragnehmer","Unterauftragnehmer-Liste","Offenlegen, wer mitarbeitet.","F\xFChren Sie die Liste Ihrer Unterauftragnehmer \xF6ffentlich und halten Sie Kunden \xFCber \xC4nderungen auf dem Laufenden.",["Liste mit Zweck und Standort","Benachrichtigung bei \xC4nderungen","Hilfreich f\xFCr revDSG und DSGVO"]],["trust-pro","Trust Pro","Mehr Platz, mehr Kontrolle.","Der Bezahlplan f\xFCr Teams, die viele Anfragen erhalten: mehr Nutzer, eigenes Erscheinungsbild, Auswertungen.",["Unbegrenzte Dokumente und Anfragen","Eigene Domain","Auswertung, wer was angesehen hat"]]],feats:[["report","Einmal pflegen","Nachweise liegen an einem Ort und speisen Trust Center und Frageb\xF6gen."],["lock","Gezielt freigeben","\xD6ffentlich, auf Anfrage oder mit Vertraulichkeitserkl\xE4rung: je Dokument."],["clock","Schneller antworten","Antwortvorschl\xE4ge aus den eigenen Unterlagen sparen die Suche."]],steps:["Nachweise und Massnahmen einmal erfassen.","Trust Center ver\xF6ffentlichen und Freigaben festlegen.","Frageb\xF6gen mit Vorschl\xE4gen beantworten."],faq:[["Kostet das Trust Center etwas?","Die Grundversion ist kostenlos. Trust Pro bietet mehr Nutzer, eigenes Erscheinungsbild und Auswertungen."],["Wer sieht meine Dokumente?","Nur wer die von Ihnen festgelegte Stufe erf\xFCllt. Jeder Zugriff wird protokolliert."]]},{id:"flow",icon:"layers",name:"Nox Flow",h:"Automatisierung",bg:"cables",scn:"technologie",tag:"Befunde automatisch einordnen, an die richtigen Stellen leiten und bis zur Erledigung verfolgen.",h1:"Jeder Befund",h1s:"findet seinen Weg.",desc:"Nox Flow verbindet Nox mit den Werkzeugen, die Sie schon nutzen. Befunde werden eingeordnet, zugewiesen und verfolgt, ohne dass jemand kopieren muss.",subs:[["integrationen","Integrationen","Nox dort, wo Sie arbeiten.","Befunde und Noten gelangen in Ticket-System, Chat und Auswertungswerkzeuge: \xFCber Standard-Schnittstellen und eine offene API.",["Ticket-Systeme, Chat und SIEM","Offene API und Webhooks","Einrichtung ohne Programmierung"]],["sichtbarkeit","\xDCbersicht","Ein Bild \xFCber alle Quellen.","Eigene Angriffsfl\xE4che, Lieferanten und Mitarbeiter-Risiko in einer Ansicht, nach Dringlichkeit geordnet.",["Alle Befunde in einer Liste","Ordnung nach Schwere und Bereich","Filter je Team und Zust\xE4ndigkeit"]],["erledigung","Erledigung","Vom Alarm zum Abschluss.","Regeln legen fest, was mit einem Befund geschieht: wer ihn erh\xE4lt, bis wann, und wann er als erledigt gilt.",["Regeln nach Schwere und Bereich","Automatische Nachpr\xFCfung nach der Behebung","Abschluss mit Beleg"]]],feats:[["layers","Kein Kopieren","Befunde landen dort, wo Ihr Team ohnehin arbeitet."],["check","Regeln statt Zuruf","Einmal festlegen, wer was bis wann erh\xE4lt."],["clock","Nachpr\xFCfung inklusive","Nach der Behebung pr\xFCft Nox selbst, ob der Befund verschwunden ist."]],steps:["Werkzeuge verbinden.","Regeln f\xFCr Zuweisung und Fristen festlegen.","Erledigung wird automatisch nachgepr\xFCft."],faq:[["Welche Werkzeuge werden unterst\xFCtzt?","Geplant sind g\xE4ngige Ticket-Systeme, Chat-Werkzeuge und SIEM-L\xF6sungen sowie eine offene API f\xFCr alles andere."],["Brauche ich daf\xFCr Entwickler?","Nein. Regeln werden in der Oberfl\xE4che zusammengestellt."]]}],hi=[{id:"finanz",name:"Finanzdienstleister",short:"Wie Nox Banken, Treuh\xE4nder und Versicherer beim Lieferanten-Risiko unterst\xFCtzt.",photo:"towers",h1:"Mandantendaten",h1s:"verdienen eine Aussenpr\xFCfung.",desc:"Banken, Treuh\xE4nder, Verm\xF6gensverwalter und Versicherer arbeiten mit besonders sch\xFCtzenswerten Daten und unter Aufsicht. Nox zeigt, wie die eigene Infrastruktur und die der Dienstleister von aussen wirken.",card:"Kundenportal, Mail-Server, Fernzugang: Ein Treuhandb\xFCro sieht auf einen Blick, welche Systeme von aussen erreichbar sind und wo die Note leidet.",pains:[["mail","Gef\xE4lschte Absender","Ohne durchgesetztes DMARC lassen sich E-Mails im Namen des Hauses versenden."],["lock","Fernzug\xE4nge","VPN- und Remote-Dienste sind beliebte Einstiegspunkte, wenn sie nicht aktuell sind."],["users","Ausgelagerte Dienste","Lohnbuchhaltung, Cloud-Ablage, IT-Betreuung: Das Risiko endet nicht an der eigenen T\xFCr."]],helps:["Note und Teilnoten f\xFCr die eigene Domain","Lieferanten-\xDCbersicht f\xFCr ausgelagerte Dienste, passend zu DORA","Bericht als Nachweis gegen\xFCber Mandanten und Pr\xFCfern"],rel:["vendor","trust","surface"]},{id:"technologie",name:"Technologie",short:"Wie Software-Firmen, Agenturen und IT-Dienstleister sicher wachsen.",photo:"devs",h1:"Zeigen Sie Kunden,",h1s:"wie es um Ihre Sicherheit steht.",desc:"Software-Anbieter und IT-Dienstleister werden st\xE4ndig nach ihrer Sicherheit gefragt. Nox liefert die neutrale Aussenansicht und ein Trust Center, das Frageb\xF6gen verk\xFCrzt.",card:"Ein Software-Anbieter beantwortet Kundenfrageb\xF6gen aus seinem Trust Center und sieht zugleich, welche KI-Dienste das eigene Team nutzt.",pains:[["report","Fragebogen-Flut","Jeder neue Kunde schickt einen anderen Fragebogen."],["users","Schatten-KI","Entwickler nutzen KI-Assistenten, bevor es eine Regel daf\xFCr gibt."],["globe","Viele Umgebungen","Test-, Demo- und Kundensysteme wachsen schneller als das Inventar."]],helps:["Trust Center mit Nachweisen und Note","\xDCbersicht der genutzten KI-Dienste samt Richtlinie","Laufende \xDCberwachung aller \xF6ffentlichen Systeme"],rel:["trust","people","surface"]},{id:"gesundheit",name:"Gesundheitswesen",short:"Lieferanten-Risiko im Griff behalten und die eigene Sicherheit verbessern.",photo:"hospital",h1:"Patientendaten sch\xFCtzen,",h1s:"auch bei den Dienstleistern.",desc:"Praxen, Spit\xE4ler und Labore sind auf viele Software- und Ger\xE4tehersteller angewiesen. Nox zeigt, wie diese von aussen dastehen, und \xFCberwacht die eigenen Portale.",card:"Eine Praxisgruppe pr\xFCft ihre Software-Anbieter vor Vertragsschluss und entdeckt ein Terminportal, das noch mit veralteter Verschl\xFCsselung l\xE4uft.",pains:[["vendor","Viele Hersteller","Praxis-Software, Labor-Schnittstellen, Ger\xE4te mit Fernwartung."],["lock","Besonders sch\xFCtzenswerte Daten","Gesundheitsdaten verlangen ein h\xF6heres Schutzniveau."],["clock","Wenig IT-Personal","Sicherheit l\xE4uft oft nebenher."]],helps:["Bewertung der Anbieter vor Vertragsschluss","\xDCberwachung von Termin- und Patientenportalen","Bericht f\xFCr Tr\xE4gerschaft und Aufsicht"],rel:["vendor","surface","flow"]},{id:"bildung",name:"Bildung",short:"Sicherheitsteams an Hochschulen laufend \xDCberblick geben.",photo:"campus",h1:"Offene Netze,",h1s:"klare \xDCbersicht.",desc:"Hochschulen und Schulen betreiben viele \xF6ffentlich erreichbare Systeme, oft dezentral. Nox baut das Inventar auf und zeigt, wo Institute nachziehen m\xFCssen.",card:"Eine Hochschule findet Dutzende Instituts-Websites auf vergessenen Servern und gibt jedem Institut eine eigene Note.",pains:[["surface","Dezentrale IT","Jedes Institut betreibt eigene Server und Websites."],["users","Wechselnde Nutzer","Studierende und G\xE4ste kommen und gehen."],["search","Forschungsdaten","Offenheit ist gewollt, Datenabfluss nicht."]],helps:["Inventar aller \xF6ffentlich erreichbaren Systeme","Noten je Institut oder Abteilung","KI-Richtlinie f\xFCr Lehre und Verwaltung"],rel:["surface","people","flow"]},{id:"industrie",name:"Industrie & Maschinenbau",short:"Produktion, Fernwartung und lange Lieferketten im Blick.",photo:"cnc",h1:"Wenn die Produktion",h1s:"am Netz h\xE4ngt.",desc:"Fernwartung, Kundenportale und Zulieferer vergr\xF6ssern die Angriffsfl\xE4che von Industriebetrieben. Nox macht sie sichtbar.",card:"Ein Maschinenbauer findet einen vergessenen Fernwartungszugang, bevor es jemand anderes tut, und sieht, welche Zulieferer nachziehen m\xFCssen.",pains:[["surface","Fernwartung","Zug\xE4nge f\xFCr Service-Partner bleiben oft bestehen, lange nachdem das Projekt beendet ist."],["layers","Gewachsene Systeme","Alte Portale und Testumgebungen laufen weiter und werden nicht mehr gepflegt."],["vendor","Lieferkette","Ein Vorfall beim Zulieferer kann die eigene Produktion stoppen."]],helps:["Inventar aller von aussen erreichbaren Systeme","\xDCberwachung mit Meldung bei neuen Hosts","Zulieferer nach Bedeutung und Note sortiert, passend zu NIS2 und TISAX"],rel:["surface","vendor","flow"]},{id:"handel",name:"Handel & Logistik",short:"Shops, Schnittstellen und Zahlungsanbieter absichern.",photo:"port",h1:"Shop, Lager, Schnittstellen:",h1s:"alles h\xE4ngt zusammen.",desc:"Online-Shops und Logistiker sind auf Schnittstellen angewiesen. Nox pr\xFCft, was davon \xF6ffentlich erreichbar ist und wie gut es gesch\xFCtzt ist.",card:"Ein H\xE4ndler entdeckt die alte Shop-Version, die noch unter einer Subdomain l\xE4uft, und sieht, wie sein Zahlungsanbieter abschneidet.",pains:[["surface","Alte Shop-Versionen","Nach einem Relaunch bleibt die Vorg\xE4ngerversion oft erreichbar."],["lock","Schnittstellen","APIs f\xFCr Lager und Versand sind schnell eingerichtet und selten \xFCberpr\xFCft."],["vendor","Zahlungs- und Versandpartner","Die Sicherheit der Partner ist Teil des eigenen Risikos."]],helps:["Erkennung vergessener Shops und Subdomains","Markenschutz gegen nachgeahmte Shop-Domains","Bewertung der wichtigsten Partner"],rel:["surface","vendor","trust"]}],tr=[["iso-27001","ISO 27001","ISO/IEC 27001","Die internationale Norm f\xFCr Informationssicherheits-Managementsysteme. Sie verlangt unter anderem, Risiken bei Lieferanten zu steuern und technische Schwachstellen zu behandeln.",["Fragebogen-Vorlage nach den Themen der Norm","Befunde den passenden Massnahmen zugeordnet","Nachweise im Trust Center bereitstellen"]],["nist-csf","NIST CSF","NIST Cybersecurity Framework","Das Rahmenwerk der US-Beh\xF6rde NIST ordnet Sicherheitsarbeit in die Funktionen Steuern, Identifizieren, Sch\xFCtzen, Erkennen, Reagieren und Wiederherstellen.",["Inventar als Grundlage f\xFCr \xABIdentifizieren\xBB","Laufende \xDCberwachung f\xFCr \xABErkennen\xBB","Berichte entlang der Funktionen"]],["bsi-grundschutz","BSI IT-Grundschutz","IT-Grundschutz des BSI","Die Methodik des deutschen Bundesamts f\xFCr Sicherheit in der Informationstechnik beschreibt Bausteine und Anforderungen f\xFCr ein angemessenes Sicherheitsniveau.",["Aussenansicht als Erg\xE4nzung zur Selbsteinsch\xE4tzung","Befunde den Bausteinen zugeordnet","Verlauf als Beleg f\xFCr Verbesserungen"]],["revdsg","revDSG","Revidiertes Schweizer Datenschutzgesetz","Das revidierte Datenschutzgesetz der Schweiz ist seit dem 1. September 2023 in Kraft. Es verlangt angemessene technische und organisatorische Massnahmen, auch bei Auftragsbearbeitern.",["Dokumentierter Stand der \xF6ffentlich sichtbaren Sicherheit","Bewertung von Auftragsbearbeitern","\xD6ffentliche Unterauftragnehmer-Liste"]],["dsgvo","DSGVO","Datenschutz-Grundverordnung der EU","Die DSGVO gilt seit dem 25. Mai 2018. Sie verlangt geeignete technische und organisatorische Massnahmen und eine sorgf\xE4ltige Auswahl von Auftragsverarbeitern.",["Aussenansicht als Teil der Sorgfaltspr\xFCfung","Fragebogen f\xFCr Auftragsverarbeiter","Nachweise gezielt freigeben"]],["nis2","NIS2","NIS-2-Richtlinie der EU","Die EU-Richtlinie verlangt von betroffenen Unternehmen ein Risikomanagement, das ausdr\xFCcklich die Lieferkette umfasst. Wer in die EU liefert, wird danach gefragt.",["Eigene Note als Antwort auf Kundenanfragen","Lieferanten-Portfolio mit Einstufung","Laufende \xDCberwachung statt j\xE4hrlicher Stichprobe"]],["dora","DORA","Digital Operational Resilience Act","Die EU-Verordnung \xFCber die digitale operationale Resilienz im Finanzsektor gilt seit dem 17. Januar 2025. Ein Schwerpunkt ist das Risiko durch IKT-Drittdienstleister.",["Register der IKT-Dienstleister mit Einstufung","Laufende \xDCberwachung kritischer Anbieter","Berichte f\xFCr Gesch\xE4ftsleitung und Aufsicht"]],["tisax","TISAX","TISAX in der Automobilindustrie","TISAX ist das Pr\xFCf- und Austauschverfahren f\xFCr Informationssicherheit in der Automobilindustrie, getragen von der ENX Association.",["Aussenansicht zur Vorbereitung auf die Pr\xFCfung","Zulieferer nach Bedeutung bewerten","Nachweise f\xFCr Kunden bereitstellen"]],["nox-fragebogen","Nox-Fragebogen","Ein Fragebogen f\xFCr mehrere Rahmenwerke","Ein Fragebogen, dessen Antworten sich mehreren Rahmenwerken zuordnen lassen. Lieferanten antworten einmal statt f\xFCnfmal.",["Zuordnung zu ISO 27001, NIS2, DORA und revDSG","Antworten werden mit der Aussenansicht abgeglichen","Kostenlose Vorlage zum Start"]]],Pi=[["ki-richtlinie","KI-Richtlinien-Generator","Eine KI-Richtlinie f\xFCr Ihr Unternehmen, in f\xFCnf Minuten.","Beantworten Sie ein paar Fragen zu Branche und Gr\xF6sse. Sie erhalten eine Richtlinie in klarer Sprache, die Sie anpassen k\xF6nnen.","policy","Richtlinie erstellen",["Erlaubte und nicht erlaubte Nutzung","Umgang mit Kunden- und Personendaten","Vorlage als Word-Dokument"],"flag"],["check","Schnell-Check","Ihr Sicherheitsbericht mit Note A bis F, als PDF per E-Mail.","Domain eingeben, Pr\xFCfung live verfolgen, Bericht per E-Mail erhalten. Im PDF stehen die Note von A bis F, sechs Teilnoten und zu jedem Befund die passende Massnahme.","domain","Domain pr\xFCfen",["Note von A bis F mit Punktzahl","Sechs Teilnoten, von Website bis Software","Jeder Befund mit Massnahme, als PDF"],"rating"],["webscan","Website-Scanner","Software, Support-Ende und bekannte Schwachstellen Ihrer Website.","Der Scanner liest mehrere Seiten Ihrer Website, so wie ein Besucher. Er erkennt die eingesetzte Software mit Version, zeigt, ob sie noch Sicherheitsupdates erh\xE4lt, und z\xE4hlt die bekannten Schwachstellen dazu. Der Bericht kommt als PDF per E-Mail, mit Note und dem Zusatzabschnitt \xABWebsite\xBB.","domain","Website pr\xFCfen",["Erkannte Software mit Version und Support-Ende","Anzahl bekannter Schwachstellen je Software","Eingebundene Dritt-Anbieter, Cookies und Formulare"],"search"],["darkweb-scan","Dark-Web-Scan","Pr\xFCfen, ob Zugangsdaten Ihrer Domain in Datenlecks auftauchen.","Nox gleicht Ihre Domain mit bekannten Datenlecks und Infostealer-Protokollen ab. Sie erfahren, auf wie vielen von Schadsoftware ausgelesenen Ger\xE4ten Zugangsdaten Ihrer Domain gespeichert waren und ob Ihr Dienst in bekannten Datenlecks vorkommt. Passw\xF6rter und Adressen zeigen wir nie. Der Bericht kommt als PDF und geht nur an eine E-Mail-Adresse Ihrer eigenen Domain.","domain","Domain pr\xFCfen",["Anzahl ausgelesener Ger\xE4te mit Zugangsdaten Ihrer Domain","Bekannte Datenlecks Ihres Dienstes mit Datum","Nur Anzahlen: keine Passw\xF6rter, keine Adressen"],"eye"],["flaechen-scan","Angriffsfl\xE4chen-Scan","Sehen, welche Hosts zu Ihrer Domain geh\xF6ren.","Der Scan tr\xE4gt aus Zertifikatsregistern und DNS zusammen, welche Hosts und Subdomains zu Ihrer Domain geh\xF6ren. Kostenlos erhalten Sie die Anzahl und die ersten f\xFCnf Hosts mit Anbieter, Land und Zertifikat, als PDF per E-Mail. Alle Hosts stehen im Report.","domain","Scan starten",["Anzahl der Hosts, die ersten f\xFCnf im Detail","Hosting-Anbieter, Land und Zertifikat je Host","Verwaiste Eintr\xE4ge mit \xDCbernahme-Risiko"],"surface"],["mail-check","E-Mail-Schutz-Check","SPF, DKIM und DMARC Ihrer Domain pr\xFCfen.","Der Bericht zeigt, ob sich E-Mails im Namen Ihrer Domain f\xE4lschen lassen und was zu \xE4ndern ist. Er enth\xE4lt die fertigen DNS-Eintr\xE4ge zum Kopieren. Er kommt als PDF per E-Mail und deckt auch Website, Verschl\xFCsselung und DNS ab.","domain","Domain pr\xFCfen",["SPF vollst\xE4ndig aufgel\xF6st, DKIM mit Schl\xFCssell\xE4nge","DMARC-Richtlinie und ihre Wirkung","Fertige DNS-Eintr\xE4ge zum Kopieren"],"mail"],["pqc-check","Post-Quanten-Check","Pr\xFCfen, ob Ihr Server Post-Quanten-Schl\xFCsselaustausch anbietet.","Der Check beginnt eine TLS-Verbindung zu Ihrer Domain, so wie ein Browser. Er zeigt, ob Ihr Server den Post-Quanten-Schl\xFCsselaustausch X25519MLKEM768 anbietet, welche TLS-Versionen aktiv sind und wie das Zertifikat einzuordnen ist. Der Bericht kommt als PDF per E-Mail, mit Note und dem Zusatzabschnitt \xABVerschl\xFCsselung und Post-Quanten\xBB.","domain","Domain pr\xFCfen",["Post-Quanten-Schl\xFCsselaustausch: ja oder nein","Aktive TLS-Versionen, auch veraltete","Zertifikat mit Algorithmus, Schl\xFCssell\xE4nge und Ablauf"],"lock"],["sicherheitsberichte","Sicherheitsberichte","Aussenansichten bekannter Anbieter nachschlagen.","Suchen Sie nach einem Anbieter und sehen Sie dessen \xF6ffentliche Aussenansicht, bevor Sie einen Vertrag unterschreiben.","search","Anbieter suchen",["Note und Teilnoten","Wichtigste Befunde","Vergleich mit der Branche"],"report"],["vorlagen","Vorlagen","Kostenlose Vorlagen f\xFCr Risiko- und Compliance-Arbeit.","","templates","",[],"book"]],Cd=[["ressourcen","E-Books, Berichte & mehr","Leitf\xE4den und Vorlagen zu Cybersicherheit und Lieferanten-Risiko.","library"],["blog","Blog","Aktuelle Themen der Cybersicherheit, verst\xE4ndlich erkl\xE4rt.","desk"],["labs","Labs","Auswertungen und Sicherheitsforschung von Nox.","servers"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","binders"],["events","Events","Webinare und Veranstaltungen.","stage"]],Ka=[["partner","Partner","Reichweite ausbauen, mit Nox im Angebot."],["ueber-uns","\xDCber uns","Wof\xFCr Nox steht und wer dahintersteht."],["karriere","Karriere","Offene Stellen und Bewerbung."],["kontakt","Kontakt","Fragen, Hinweise, Einw\xE4nde."],["support","Support","Hilfe zur Plattform."],["sicherheit","Sicherheit","Wie wir pr\xFCfen und was wir nie tun."],["presse","Presse","Kurzprofil und Pressekontakt."]],Za=[["plattform","Plattform-\xDCbersicht"],["berichte","Berichte"],["services","Services"],["integrationen","Integrationen"],["release-notes","Release Notes"],["ratings","Sicherheits-Ratings"],["touren","Touren"]],Jg=[["Angriffsfl\xE4che","Alle Systeme und Dienste einer Organisation, die von aussen erreichbar sind und damit angegriffen werden k\xF6nnen."],["CVE","\xD6ffentliches Verzeichnis bekannter Schwachstellen. Jede Schwachstelle erh\xE4lt eine eindeutige Kennung."],["CVSS","Bewertungssystem, das die Schwere einer Schwachstelle auf einer Skala von 0 bis 10 angibt."],["DMARC","Regelwerk, mit dem eine Domain festlegt, was mit E-Mails geschieht, die SPF und DKIM nicht bestehen."],["DNSSEC","Erweiterung des DNS, die Antworten signiert und so vor gef\xE4lschten Eintr\xE4gen sch\xFCtzt."],["HSTS","Anweisung an den Browser, eine Website nur noch verschl\xFCsselt aufzurufen."],["Lieferanten-Risiko","Das Risiko, das einer Organisation durch die Sicherheit ihrer Dienstleister und Zulieferer entsteht."],["Post-Quanten-Kryptografie","Verschl\xFCsselungsverfahren, die auch Angriffen mit Quantencomputern standhalten sollen."],["Schatten-IT","Systeme, die ohne Wissen der IT-Verantwortlichen betrieben werden."],["Schatten-KI","KI-Dienste, die Mitarbeitende ohne Freigabe f\xFCr die Arbeit nutzen."],["security.txt","Datei auf einer Website, die angibt, wohin Sicherheitsmeldungen geschickt werden sollen."],["SPF und DKIM","Zwei Verfahren, mit denen sich pr\xFCfen l\xE4sst, ob eine E-Mail wirklich von der angegebenen Domain stammt."],["TLS","Protokoll, das Verbindungen im Internet verschl\xFCsselt. \xC4ltere Versionen gelten als unsicher."],["Trust Center","\xD6ffentliche Seite, auf der ein Unternehmen seine Sicherheitsmassnahmen und Nachweise zeigt."]]});var nt,Nr,zn,Lr,Uc,nr,e0,kM,t0,n0,i0=Se(()=>{nt=n=>`<path d="${n}"/>`,Nr=n=>`<path class="f" d="${n}"/>`,zn=(n,e,t)=>`<circle cx="${n}" cy="${e}" r="${t}"/>`,Lr=(n,e,t=1.5)=>`<circle class="f" cx="${n}" cy="${e}" r="${t}"/>`,Uc=(n,e,t)=>Nr(`M${n} ${e}h${t}v${t}h${-t}z`),nr=n=>+n.toFixed(2),e0=(n,e,t,i,r=.34,s=0)=>nt(Array.from({length:i},(a,o)=>{let c=s+(o+r/2)/i*2*Math.PI,l=s+(o+1-r/2)/i*2*Math.PI;return`M${nr(n+t*Math.cos(c))} ${nr(e+t*Math.sin(c))}A${t} ${t} 0 0 1 ${nr(n+t*Math.cos(l))} ${nr(e+t*Math.sin(l))}`}).join("")),kM=(n,e,t,i,r,s=0)=>nt(Array.from({length:r},(a,o)=>{let c=s+o/r*2*Math.PI,l=Math.cos(c),h=Math.sin(c);return`M${nr(n+t*l)} ${nr(e+t*h)}L${nr(n+i*l)} ${nr(e+i*h)}`}).join("")),t0={rating:nt("M4 20v-4M8 20v-7M12 20v-10M16 20v-13M20 20V4M2.5 21.5h19"),surface:nt("M3.5 8V3.5H8M16 3.5h4.5V8M20.5 16v4.5H16M8 20.5H3.5V16")+zn(12,12,3.6)+Lr(12,12,1.2),vendor:nt("M12 7.4v4.4M12 11.8l-5 4.6M12 11.8l5 4.6")+Uc(9.8,3,4.4)+zn(5.6,18,2.3)+zn(18.4,18,2.3),monitor:zn(12,12,8.6)+e0(12,12,4.8,4,.36,Math.PI/4)+nt("M12 12l6.1-6.1")+Lr(12,12,1.5),report:nt("M5 3.5h10l4 4V20.5H5z")+nt("M8.5 11.5h7M8.5 14.5h7M8.5 17.5h4")+Nr("M15 3.5l4 4h-4z"),shield:nt("M3.5 3.5h17v17h-17z")+nt("M12 6.8l5.2 5.2-5.2 5.2L6.8 12z")+Lr(12,12,1.3),lock:nt("M3.5 3.5h17v17h-17z")+nt("M3.5 3.5l5.5 5.5M20.5 3.5L15 9M20.5 20.5L15 15M3.5 20.5L9 15")+Uc(9,9,6),check:zn(12,12,8.6)+nt("M7.8 12.3l2.9 2.9 5.6-6.2"),bell:nt("M12 3.8l8.8 16H3.2z")+nt("M12 9.8v4.6")+Lr(12,17,.9),search:zn(12,12,5.6)+nt("M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5"),layers:Nr("M12 3.6l8 4-8 4-8-4z")+nt("M4 12l8 4 8-4M4 16.4l8 4 8-4"),mail:nt("M3.5 5.5h17v13h-17z")+nt("M3.5 5.5l8.5 7 8.5-7"),flag:nt("M3.5 3.5h17v17h-17z")+Nr("M3.5 20.5v-17l17 17z"),users:zn(9,12,5.6)+zn(15,12,5.6)+Lr(12,12,1.2),clock:zn(12,12,8.6)+nt("M12 7V12h4")+nt("M12 1.6v1.6M12 20.8v1.6M1.6 12h1.6M20.8 12h1.6"),globe:zn(12,12,8.6)+'<ellipse cx="12" cy="12" rx="3.7" ry="8.6"/>'+nt("M3.4 12h17.2M5 7.6h14M5 16.4h14"),bank:nt("M3.5 8.5L12 3.5l8.5 5z")+nt("M6.5 11.5v6M10.2 11.5v6M13.8 11.5v6M17.5 11.5v6M3.5 20.5h17"),code:nt("M5 5.5l6.5 6.5L5 18.5")+Nr("M12.5 5.5L19 12l-6.5 6.5z"),health:e0(12,12,8.6,4,.22,Math.PI/4)+nt("M12 7.6v8.8M7.6 12h8.8"),cap:zn(12,12,8.6)+nt("M12 6.4l5.2 9H6.8z"),factory:nt("M12 3.2l7.6 4.4v8.8L12 20.8l-7.6-4.4V7.6z")+zn(12,12,3)+nt("M12 3.2V9M4.4 16.4l5-2.9M19.6 16.4l-5-2.9"),box:nt("M3.5 3.5h17v17h-17z")+nt("M8 8h8v8H8z")+nt("M3.5 3.5L8 8M20.5 3.5L16 8M20.5 20.5L16 16M3.5 20.5L8 16"),book:nt("M3.5 4.5h17v15h-17z")+nt("M12 4.5v15M6.5 9h2.8M6.5 12h2.8")+Nr("M14.6 8.2h3.2v6.6h-3.2z"),news:Nr("M3.5 4.2h9v3.2h-9z")+nt("M15.5 5.8h5M3.5 11h17M3.5 15h17M3.5 19h10"),flask:kM(12,12,4.6,9.4,8)+nt("M9.8 9.8h4.4v4.4H9.8z"),abc:nt("M7.5 3.5h-4v17h4M16.5 3.5h4v17h-4")+Uc(9.4,9.4,5.2),cal:[5,12,19].map(n=>[5,12,19].map(e=>e===12&&n===12?Uc(9.4,9.4,5.2):Lr(e,n,1.15)).join("")).join(""),eye:Lr(12,12,1.7)+nt("M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4")},n0=(n,e="ic")=>`<svg class="${e} gl" viewBox="0 0 24 24" aria-hidden="true">${t0[n]||t0.check}</svg>`});function l0(n){try{if(!LM.has(location.hostname)||FM())return;let e=String(n||location.pathname+location.hash||"/").slice(0,200);if(e===s0)return;s0=e;let t=a0&&document.referrer||"";a0=!1;let i=JSON.stringify({path:e,ref:t,c:NM()}),r=new Blob([i],{type:"text/plain;charset=UTF-8"});if(navigator.sendBeacon&&navigator.sendBeacon(r0,r))return;fetch(r0,{method:"POST",body:i,keepalive:!0,mode:"cors",credentials:"omit",headers:{"Content-Type":"text/plain;charset=UTF-8"}}).catch(()=>{})}catch{}}var r0,LM,s0,a0,o0,NM,FM,c0=Se(()=>{r0="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-track",LM=new Set(["noxsecure.com","www.noxsecure.com"]),s0="",a0=!0,o0={"Europe/Zurich":"CH","Europe/Berlin":"DE","Europe/Busingen":"DE","Europe/Vienna":"AT","Europe/Vaduz":"LI","Europe/Paris":"FR","Europe/Rome":"IT","Europe/London":"GB","Europe/Amsterdam":"NL","Europe/Brussels":"BE","Europe/Luxembourg":"LU","Europe/Madrid":"ES","Europe/Lisbon":"PT","Europe/Warsaw":"PL","Europe/Prague":"CZ","Europe/Stockholm":"SE","Europe/Oslo":"NO","Europe/Copenhagen":"DK","Europe/Helsinki":"FI","Europe/Dublin":"IE","America/New_York":"US","America/Chicago":"US","America/Denver":"US","America/Los_Angeles":"US","America/Toronto":"CA","Asia/Tokyo":"JP","Asia/Singapore":"SG","Australia/Sydney":"AU"},NM=()=>{try{let n=Intl.DateTimeFormat().resolvedOptions().timeZone;if(o0[n])return o0[n];let e=(navigator.language||"").match(/-([A-Z]{2})$/i);return e?e[1].toUpperCase():""}catch{return""}},FM=()=>{try{let n=navigator;return n.doNotTrack==="1"||window.doNotTrack==="1"||n.msDoNotTrack==="1"||n.globalPrivacyControl===!0}catch{return!0}}});function Dd(n){let{phero:e,sec:t,shead:i,photo:r,ar:s}=n,a=jn.map((c,l)=>`<a class="cr-row reveal" style="--d:${l*.05}s" href="#karriere/${c.slug}" data-area="${c.area}">
      <span class="cr-row-t"><b>${c.title}</b><small>${c.sub}</small></span>
      <span class="cr-row-c">${c.area}</span>
      <span class="cr-row-c">Remote \xB7 DACH</span>
      <span class="cr-row-c">Projektbasiert</span>
      <span class="cr-row-go" aria-hidden="true">${s}</span></a>`).join(""),o=`<div class="cr-tabs" role="toolbar" aria-label="Nach Bereich filtern">${["Alle",...VM].map((c,l)=>`<button type="button" class="cr-tab${l?"":" on"}" data-cr-filter="${l?c:""}" aria-pressed="${!l}">${c}<span>${l?jn.filter(h=>h.area===c).length:jn.length}</span></button>`).join("")}</div>`;return e({crumb:[["ueber-uns","Unternehmen"],"Karriere"],eyebrow:"Karriere",kicker:`${jn.filter(c=>c.slug!=="initiativ").length} offene Stellen`,h1:"Mitbauen,",h1s:"von Anfang an.",desc:"Nox ist ein Projekt im Aufbau, noch ohne eingetragene Firma. Wer fr\xFCh mitbauen will, findet hier die offenen Rollen und bewirbt sich direkt.",acts:[],form:`<div class="acts"><button type="button" class="btn btn--p" data-cr-jump="cr-open">Offene Stellen ${s}</button><a class="btn btn--g" href="#karriere/initiativ">Initiativ bewerben</a></div>`,pic:r("desk","Arbeitsplatz mit Laptop")})+t(`<div id="cr-open" class="cr-head reveal"><div><div class="eyebrow">Offene Stellen</div><h2 class="h-m">Wo Sie gebraucht werden</h2></div>${o}</div>
      <div class="cr-table" role="list"><div class="cr-row cr-row--h" aria-hidden="true"><span>Stelle</span><span>Bereich</span><span>Ort</span><span>Umfang</span><span></span></div>${a}</div>
      <p class="cr-empty" hidden>In diesem Bereich ist gerade nichts offen.</p>`,"sec")+t(i("Das bieten wir","Ehrlich gesagt","Nox kann heute keine Anstellung mit Lohn bieten. Die Konditionen jeder Zusammenarbeit besprechen wir offen im ersten Gespr\xE4ch.")+`<div class="cr-offer reveal">${f0.map(([c,l],h)=>`<div><span>0${h+1}</span><h3>${c}</h3><p>${l}</p></div>`).join("")}</div>`,"sec rule")+t(i("Ablauf","So l\xE4uft eine Bewerbung")+`<ol class="cr-steps reveal">${[["Bewerben","Formular ausf\xFCllen, Lebenslauf oder Arbeitsproben anh\xE4ngen. F\xFCnf Minuten gen\xFCgen."],["Gespr\xE4ch","Passt es, melden wir uns pers\xF6nlich und vereinbaren ein kurzes Gespr\xE4ch."],["Erste Aufgabe","Wenn es passt, beginnt es mit einer klar umrissenen Aufgabe."]].map(([c,l])=>`<li><b>${c}</b><p>${l}</p></li>`).join("")}</ol>`,"sec rule")}function p0(n,e){let{phero:t,sec:i,esc:r,ar:s}=e,a=OM[n];if(!a)return Dd(e);let o=jn.filter(l=>l.slug!==a.slug),c=[["Bereich",a.area],["Ort","Remote, DACH-Raum"],["Umfang","Projektbasiert"],["Start","Nach Absprache"],["Konditionen","Im Gespr\xE4ch"]];return t({crumb:[["ueber-uns","Unternehmen"],["karriere","Karriere"],a.title],eyebrow:a.area,kicker:a.sub,h1:a.title,desc:a.short,acts:[],form:`${HM(UM)}<div class="acts"><button type="button" class="btn btn--p" data-cr-jump="cr-apply">Jetzt bewerben ${s}</button><a class="btn btn--g" href="#karriere">Alle Stellen</a></div>`})+i(`<div class="cr-job">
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
      ${WM(a,r)}</div>`,"sec rule cr-applysec")+i(`<div class="cr-head reveal"><div><div class="eyebrow">Weitere Stellen</div><h2 class="h-m">Nicht ganz das Richtige?</h2></div></div>
      <div class="cr-table">${o.map(l=>`<a class="cr-row" href="#karriere/${l.slug}"><span class="cr-row-t"><b>${l.title}</b><small>${l.sub}</small></span><span class="cr-row-c">${l.area}</span><span class="cr-row-c">Remote \xB7 DACH</span><span class="cr-row-c">Projektbasiert</span><span class="cr-row-go" aria-hidden="true">${s}</span></a>`).join("")}</div>`,"sec rule")}function Vc(n,e,t){let i=n.querySelector(`.cr-err[data-for="${e}"]`);i&&(i.textContent=t||"");let r=n.querySelector(`[name="${e}"]`);r&&r.type!=="file"&&r.toggleAttribute("aria-invalid",!!t)}function Id(n,e,t="bad"){let i=n.querySelector(".cr-msg");i.textContent=e,i.dataset.kind=t,i.hidden=!e}function g0(n){let e=n.querySelector(".cr-files"),t=Hc(n);e.innerHTML=t.map((i,r)=>`<li><span class="cr-fx">${Oc(m0(i.name).toUpperCase())}</span><span class="cr-fn">${Oc(i.name)}</span><span class="cr-fs">${GM(i.size)}</span><button type="button" class="cr-rm" data-cr-rm="${r}" aria-label="${Oc(i.name)} entfernen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`).join(""),n.querySelector("[data-cr-drop]").classList.toggle("full",t.length>=3)}function u0(n,e){let t=Hc(n),i=[];for(let r of e){if(t.length>=3){i.push("H\xF6chstens 3 Dateien.");break}if(!BM.includes(m0(r.name))){i.push(`\xAB${r.name}\xBB: nur PDF, Word, PNG oder JPG.`);continue}if(r.size>10485760){i.push(`\xAB${r.name}\xBB ist gr\xF6sser als 10 MB.`);continue}t.some(s=>s.name===r.name&&s.size===r.size)||t.push(r)}Vc(n,"files",i.join(" ")),g0(n)}function XM(n){let e=r=>(n.elements[r]?.value||"").trim(),t=!0,i=(r,s)=>{Vc(n,r,s),s&&(t=!1)};return i("name",e("name").length<2?"Bitte Ihren Namen angeben.":""),i("email",$M(e("email"))?"":"Bitte eine g\xFCltige E-Mail-Adresse angeben."),i("message",e("message").length<10?"Bitte ein paar Zeilen zu sich schreiben.":""),t}function KM(n){let e=n.querySelector('button[type="submit"]'),t=n.querySelector(".cr-prog"),i=t.querySelector("i"),r=t.querySelector("b"),s=new FormData;s.append("action","apply"),s.append("job",n.dataset.job);for(let l of["name","email","message","links","hp"])s.append(l,(n.elements[l]?.value||"").trim());Hc(n).forEach(l=>s.append("files",l,l.name));let a=new XMLHttpRequest;a.open("POST",n.dataset.api||zM),a.responseType="json",a.timeout=12e4;let o=l=>{i.style.width=`${l}%`,r.textContent=`${l} %`};a.upload.onprogress=l=>{l.lengthComputable&&o(Math.min(97,Math.round(l.loaded/l.total*100)))};let c=l=>{n.classList.remove("busy"),e.disabled=!1,t.hidden=!0,Id(n,qM[l]||"Die Bewerbung konnte nicht gesendet werden. Bitte nochmals versuchen oder an timo@hinners.ch schreiben.")};a.onload=()=>{let l=a.response||{};a.status>=200&&a.status<300&&l.ok?(o(100),setTimeout(()=>ZM(n),250)):c(l.error)},a.onerror=()=>c(),a.ontimeout=()=>c(),n.classList.add("busy"),e.disabled=!0,Id(n,""),t.hidden=!1,o(2),a.send(s)}function ZM(n){let e=(n.elements.name.value||"").trim().split(/\s+/)[0],t=document.createElement("div");t.className="cr-done",t.setAttribute("role","status"),t.tabIndex=-1,t.innerHTML=`<span class="cr-done-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><h3>Danke${e?`, ${Oc(e)}`:""}.</h3><p>Ihre Bewerbung ist eingegangen. Wir lesen sie pers\xF6nlich und melden uns per E-Mail.</p><a class="btn btn--g" href="#karriere">Zur\xFCck zu den Stellen</a>`,n.replaceWith(t),t.focus({preventScroll:!0}),t.scrollIntoView({behavior:"smooth",block:"center"})}function v0(n=document){if(!d0){d0=!0,n.addEventListener("click",e=>{let t=e.target.closest("[data-cr-jump]");if(t){let s=document.getElementById(t.dataset.crJump);if(s){s.scrollIntoView({behavior:"smooth",block:"start"});let a=s.querySelector("input:not([type=file]):not([name=hp])");a&&setTimeout(()=>a.focus({preventScroll:!0}),500)}return}let i=e.target.closest("[data-cr-filter]");if(i){let s=i.dataset.crFilter,a=i.closest(".sec");i.parentElement.querySelectorAll(".cr-tab").forEach(c=>{c.classList.toggle("on",c===i),c.setAttribute("aria-pressed",c===i)});let o=0;a.querySelectorAll(".cr-row[data-area]").forEach(c=>{let l=!s||c.dataset.area===s;c.hidden=!l,o+=l}),a.querySelector(".cr-empty").hidden=o>0;return}let r=e.target.closest("[data-cr-rm]");if(r){let s=r.closest("form");Hc(s).splice(+r.dataset.crRm,1),Vc(s,"files",""),g0(s)}}),n.addEventListener("change",e=>{if(!e.target.matches(".cr-file"))return;let t=e.target.closest("form");u0(t,[...e.target.files]),e.target.value=""});for(let e of["dragenter","dragover"])n.addEventListener(e,t=>{let i=t.target.closest?.("[data-cr-drop]");i&&(t.preventDefault(),i.classList.add("over"),t.dataTransfer&&(t.dataTransfer.dropEffect="copy"))});n.addEventListener("dragleave",e=>{let t=e.target.closest?.("[data-cr-drop]");t&&!t.contains(e.relatedTarget)&&t.classList.remove("over")}),n.addEventListener("drop",e=>{let t=e.target.closest?.("[data-cr-drop]");t&&(e.preventDefault(),t.classList.remove("over"),u0(t.closest("form"),[...e.dataTransfer?.files||[]]))}),n.addEventListener("input",e=>{let t=e.target.closest("form[data-cr-apply]");t&&e.target.name&&Vc(t,e.target.name,"")}),n.addEventListener("submit",e=>{let t=e.target.closest("form[data-cr-apply]");if(t&&(e.preventDefault(),e.stopImmediatePropagation(),!t.classList.contains("busy"))){if(!XM(t)){Id(t,"Bitte die markierten Felder erg\xE4nzen."),t.querySelector("[aria-invalid]")?.focus();return}KM(t)}},!0)}}var zM,BM,UM,f0,jn,OM,VM,HM,h0,GM,WM,Pd,Hc,m0,$M,Oc,qM,d0,b0=Se(()=>{zM="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-forms",BM=["pdf","doc","docx","png","jpg","jpeg"],UM=["Remote","Projektbasiert","DACH"],f0=[["Fr\xFCh mitpr\xE4gen","Sie gestalten Produkt, Methodik und Ton, solange noch alles offen ist."],["Direkter Draht","Keine Hierarchie und kein Bewerbungsportal dazwischen. Sie reden direkt mit dem Gr\xFCnder."],["Flexible Zeiten","Gearbeitet wird in klar umrissenen Aufgaben. Wann und von wo, bestimmen Sie."]],jn=[{slug:"security-engineer",area:"Technik",title:"Security Engineer",sub:"Pr\xFCfregeln und Befunde",short:"Sie entwickeln die Pr\xFCfregeln weiter, mit denen Nox Domains von aussen bewertet, und pr\xFCfen Befunde gegen.",tasks:["Neue passive Pr\xFCfungen entwerfen: E-Mail-Schutz, TLS, DNS, Web-Header und Angriffsfl\xE4che","Befunde gegenpr\xFCfen und Fehlalarme sauber ausschliessen","Punkte und Gewichtung der Sicherheitsnote mit uns festlegen","Texte zu Ursache und Massnahme so schreiben, dass sie auch Nicht-Techniker verstehen"],profile:["Erfahrung in Websicherheit, Netzwerk oder Pentesting","Sicher im Umgang mit DNS, TLS und HTTP","Klare Haltung: erkennen und belegen, nie ausnutzen","Deutsch fliessend, schriftlich pr\xE4zise"]},{slug:"frontend",area:"Gestaltung",title:"Frontend-Entwickler/in",sub:"Website, Bericht und Dashboard",short:"Sie bauen die Oberfl\xE4chen, die Kundinnen und Kunden sehen: vom Schnell-Check \xFCber den PDF-Bericht bis zum Konto.",tasks:["Website und Schnell-Check weiterentwickeln, schnell und barrierearm","Den Sicherheitsbericht als sauberes PDF und als Webansicht pflegen","Das Kundenkonto mit Verlauf und \xDCberwachung aufbauen","Gestaltung und Code eng zusammenbringen, ohne Baukasten"],profile:["Gute Kenntnisse in HTML, CSS und modernem JavaScript","Gesp\xFCr f\xFCr ruhige, klare Gestaltung und Typografie","Erfahrung mit einem Backend wie Supabase ist ein Plus","Arbeiten Sie gern selbst\xE4ndig und gr\xFCndlich"]},{slug:"partner-vertrieb",area:"Wachstum",title:"Partner und Vertrieb",sub:"Agenturen und IT-Betreuer",short:"Sie bauen das Partnernetz auf: Agenturen und IT-Betreuer, die den Nox-Bericht ihren Kunden anbieten.",tasks:["Webagenturen und IT-Dienstleister im DACH-Raum ansprechen","Partner beim ersten Bericht f\xFCr ihre Kunden begleiten","R\xFCckmeldungen aus dem Markt ins Produkt tragen","Unterlagen und Konditionen f\xFCr Partner mitgestalten"],profile:["Netzwerk in der KMU-, Agentur- oder IT-Szene","Freude am Gespr\xE4ch, ohne aufdringlich zu sein","Technisches Grundverst\xE4ndnis, um Befunde einordnen zu k\xF6nnen","Selbst\xE4ndige, verl\xE4ssliche Arbeitsweise"]},{slug:"initiativ",area:"Offen",title:"Initiativbewerbung",sub:"Ihre Idee, Ihr Fachgebiet",short:"Keine passende Stelle dabei? Schreiben Sie, wo Sie anpacken m\xF6chten, etwa im Datenschutzrecht, in der Gestaltung oder im Betrieb.",tasks:["Sie sagen uns, in welchem Bereich Sie Nox weiterbringen k\xF6nnen","Wir kl\xE4ren gemeinsam eine erste, klar umrissene Aufgabe","Passt es, w\xE4chst die Zusammenarbeit Schritt f\xFCr Schritt"],profile:["Fachwissen, das Nox heute noch fehlt","Lust, in einem fr\xFChen Projekt Verantwortung zu \xFCbernehmen","Deutsch fliessend"]}],OM=Object.fromEntries(jn.map(n=>[n.slug,n])),VM=[...new Set(jn.map(n=>n.area))],HM=n=>`<ul class="cr-chips">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,h0=n=>`<ul class="cr-list">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,GM=n=>n<1024*1024?`${Math.max(1,Math.round(n/1024))} KB`:`${(n/1024/1024).toFixed(1).replace(".",",")} MB`;WM=(n,e)=>`<form class="form cr-form reveal" novalidate data-cr-apply data-job="${n.slug}">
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
</form>`,Pd=new WeakMap,Hc=n=>(Pd.has(n)||Pd.set(n,[]),Pd.get(n)),m0=n=>(n.split(".").pop()||"").toLowerCase(),$M=n=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(n),Oc=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);qM={rate:"Zu viele Versuche in kurzer Zeit. Bitte sp\xE4ter nochmals.",too_large:"Eine Datei ist zu gross (h\xF6chstens 10 MB).",type:"Ein Dateityp wird nicht angenommen. Erlaubt sind PDF, Word, PNG und JPG.",invalid:"Bitte die Angaben pr\xFCfen."};d0=!1});function YM(n,e){let t=document.createElement("div");t.className="dp",t.style.cssText="position:absolute;left:-9999px;top:0;height:auto;visibility:hidden",t.innerHTML=`<div class="dp-secs" style="display:block">${n.map((c,l)=>A0(l+1,c)).join("")}</div>`,document.body.appendChild(t);let i=[...t.querySelectorAll("section")].map(c=>c.offsetHeight);t.remove();let r=870,s=r-150,a=[[]],o=0;return i.forEach((c,l)=>{let h=a[a.length-1];h.length&&(h.length>=4||o+c>r)?(a.push([l]),o=c):(h.push(l),o+=c)}),e&&o>s&&a[a.length-1].length>1&&a.push([a[a.length-1].pop()]),a}function Fd(n){if(n.build)return n.build();let e=n.sections||[],t=e.length?YM(e,!!n.signers):[],i=1+t.length,r=n.rows?`<div class="dp-rows">${n.rows.map(([a,o])=>`<div>${a}</div><div>${Nd(o)}</div>`).join("")}</div><div class="dp-rule"></div>`:"",s=[`<div class="dp dp-cover"><div class="dp-head">${Ya}${ja(n.meta)}</div><h1>${n.word}</h1><div class="dp-rule"></div>${r}${n.body||""}${t.length?"":_0(n.signers)}${x0(1,i)}</div>`];return t.forEach((a,o)=>s.push(`<div class="dp"><div class="dp-head">${Ya}${ja([[["Dokument","F\xFCr","Seite"],[n.name,n.fuer,`${o+2} von ${i}`]]])}</div><div class="dp-secs">${a.map(c=>A0(c+1,e[c])).join("")}</div>${o===t.length-1?_0(n.signers):""}${x0(o+2,i)}</div>`)),s}function C0(n,e){let t=n.haltung||"ausgewogen",i=n.daten||[],r=n.nutzung||[],s=n.region!=="ch",a=e?bt(e):"[Ihre Organisation]",o=n.groesse==="s"?"die Gesch\xE4ftsleitung":n.groesse==="m"?"die IT-Verantwortlichen":"die IT-Sicherheit",c={kunden:"Personendaten von Kunden",personal:"Personal- und Lohndaten",finanzen:"Konto- und Zahlungsdaten",gesundheit:"Gesundheitsdaten",recht:"Rechtsdokumente",ip:"Gesch\xE4ftsgeheimnisse und Quellcode",behoerde:"klassifizierte Informationen"},l={texte:["Texte.","Entw\xFCrfe sind erlaubt. Wer verschickt, hat gelesen und verantwortet den Inhalt."],hr:["Personal.","KI darf ordnen und zusammenfassen. \xDCber Personen entscheidet ein Mensch."],code:["Programmierung.","Vorschl\xE4ge werden wie fremder Code gepr\xFCft."],kundendienst:["Kundenkontakt.","Antworten werden vor dem Versand gepr\xFCft."],analyse:["Auswertungen.","Zahlen aus KI-Auswertungen werden gegengerechnet."],rechtpruef:["Rechtsdokumente.","KI hilft beim Durchsehen. Die Beurteilung bleibt bei der Fachperson."],finanzmodell:["Finanzmodelle.","Formeln und Annahmen werden nachvollzogen."]},h={offen:[["Empfehlungsliste.","Die Liste der IT ist eine Empfehlung."],["Andere Werkzeuge.","Erlaubt, wenn sie innert f\xFCnf Arbeitstagen gemeldet werden."]],ausgewogen:[["Freigabeliste.","Erlaubt sind die Werkzeuge auf der Liste."],["Neue Werkzeuge.","Sie werden innert drei Arbeitstagen gepr\xFCft."]],streng:[["Freigabeliste.","Erlaubt sind ausschliesslich die Werkzeuge auf der Liste."],["Neue Werkzeuge.","Bis zum Abschluss der Pr\xFCfung nicht gestattet."]]}[t],u={offen:[["Im Vordergrund.","Aufkl\xE4rung statt Kontrolle."],["Meldung.","Fehler k\xF6nnen ohne Nachteil gemeldet werden."]],ausgewogen:[["Auff\xE4lligkeiten.","Sie werden gepr\xFCft. Einzelne Personen werden nicht \xFCberwacht."],["Verst\xF6sse.","Zuerst im Gespr\xE4ch kl\xE4ren, wiederholte haben Folgen."],["Meldung.","Fehler k\xF6nnen ohne Nachteil gemeldet werden."]],streng:[["Protokoll.","Die Nutzung wird im Rahmen des Rechts protokolliert, nach vorg\xE4ngiger Information."],["Verst\xF6sse.","Sie k\xF6nnen arbeitsrechtliche Folgen haben."]]}[t],d=i.filter(v=>c[v]).map(v=>c[v]).concat(["Passw\xF6rter und Schl\xFCssel"]).join(", "),f=["informell","gemischt"].includes(n.stand),g=n.region==="de"||n.region==="at"?[["Grundlage.","Datenschutz-Grundverordnung (DSGVO)."],["KI-Verordnung.","Die EU verlangt, dass Mitarbeitende im Umgang mit KI geschult sind."]]:[["Schweiz.","Datenschutzgesetz (revDSG)."],...s?[["EU.","Datenschutz-Grundverordnung und KI-Verordnung, soweit anwendbar."]]:[]];return{title:"KI-Richtlinie",file:"KI-Richtlinie"+(e?"-"+e.replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,""):""),word:"Richtlinie",name:"KI-Richtlinie 1.0",fuer:a,meta:[["Organisation",[a]],["Gilt f\xFCr",["Alle Mitarbeitenden","und Beauftragten"]],[["Version","Stand"],["1.0",new Date().toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"})]]],rows:[["Zweck","Klare Regeln f\xFCr KI im Arbeitsalltag"],["Haltung",R0(jM[t])],["Verantwortlich","[Name], [Funktion]"],["Freigabe",`Durch ${o}`],["\xDCberpr\xFCfung","J\xE4hrlich"]],sections:[["Zweck und Geltung",[`Diese Richtlinie regelt den Einsatz von KI-Werkzeugen bei ${a}.`,["Gilt f\xFCr","alle Mitarbeitenden, Lernenden und externen Personen im Auftrag."],...n.stand==="update"?[["Ersetzt","die bisherige KI-Richtlinie."]]:[]]],["Grunds\xE4tze",[["Verantwortung.","Ein Mensch entscheidet und verantwortet das Ergebnis, nie das Werkzeug."],["Pr\xFCfung.","Ergebnisse werden gepr\xFCft, bevor sie verwendet werden."],["Daten.","Heikle Daten geh\xF6ren nur in freigegebene Werkzeuge."],["Im Zweifel.","Zuerst fragen, dann nutzen."]]],["Werkzeuge",[...h,["Freigabe.",`\xDCber neue Werkzeuge entscheidet ${o}.`],["Gepr\xFCft wird.","Anbieter, Speicherort der Daten und Nutzung der Eingaben zum Training."]]],["Daten",[["Nie eingeben.",d+"."],["Erlaubt.","\xD6ffentliche Informationen und eigene Entw\xFCrfe ohne Personenbezug."],["Unsicher.","Daten zuerst anonymisieren oder nachfragen."]]],["Anwendungen",r.length?r.map(v=>l[v]):[["Neue Anwendung.","Zuerst kl\xE4ren, welche Daten betroffen sind, dann das passende Werkzeug w\xE4hlen."]]],["Kennzeichnung",[["Kunden.","Sie erfahren, wenn sie mit einem KI-System sprechen."],["Entscheide.","\xDCber Personen entscheidet immer ein Mensch."],...t!=="offen"?[["Tragweite.","Wichtige Ergebnisse pr\xFCft eine zweite Person."]]:[],...t==="streng"?[["Kundeninhalte.","Sie brauchen eine Freigabe."]]:[]]],["Recht",[...g,...n.region==="intl"?[["Weitere L\xE4nder.","Lokale Regeln pr\xFCfen."]]:[],["Hinweis.","Vorlage, keine Rechtsberatung. Vor der Einf\xFChrung fachlich pr\xFCfen lassen."]]],["Aufsicht",u],...f?[["\xDCbergang",[["Frist.","Bereits genutzte Werkzeuge werden innert 30 Tagen gemeldet und gepr\xFCft."],["Danach.","Es gelten die Regeln zu den Werkzeugen ohne Ausnahme."]]]]:[],["Leitfaden",[["Erlaubt.","Freigegebene Werkzeuge f\xFCr Entw\xFCrfe, Zusammenfassungen und Ideen."],["Vorher fragen.","Neues Werkzeug, interne Unterlagen hochladen, Inhalte f\xFCr Kunden."],["Nicht erlaubt.","Heikle Daten in nicht freigegebenen Werkzeugen, ungepr\xFCfte Ergebnisse weitergeben."]]],["Einf\xFChrung",[["Vorher.","Richtlinie freigeben, Werkzeugliste erstellen, Ansprechperson benennen."],["Start.",`An alle verteilen, kurz schulen${s?" (in der EU verlangt)":""}, Kenntnisnahme festhalten.`],["Danach.","Nach drei Monaten Nutzung erheben, j\xE4hrlich \xFCberpr\xFCfen."]]]],signers:["Gesch\xE4ftsleitung","IT-Verantwortliche"]}}async function P0(n){await(S0||(S0=JM("vendor/jspdf.umd.min.js"))),await document.fonts.ready;let e=await Promise.all([400,500,600].map(s=>kd[s]||(kd[s]=fetch(`fonts/inter-${s}.ttf`).then(a=>{if(!a.ok)throw new Error("font");return a.arrayBuffer()}).then(QM)))),t=new window.jspdf.jsPDF({unit:"pt",format:"a4",compress:!0}),i=.75;[400,500,600].forEach((s,a)=>{t.addFileToVFS(`inter${s}.ttf`,e[a]),t.addFont(`inter${s}.ttf`,"Inter"+s,"normal")});let r=document.createElement("div");r.style.cssText="position:fixed;left:-10000px;top:0;width:794px",r.innerHTML=n.join("")+'<span class="dp" style="display:inline;padding:0;font-size:100px;line-height:1">x<i style="display:inline-block;width:0;height:0"></i></span>',document.body.appendChild(r);try{let s=document.createRange(),a=r.lastElementChild;s.selectNodeContents(a.firstChild);let o=(a.lastElementChild.getBoundingClientRect().bottom-s.getBoundingClientRect().top)/100;return a.remove(),[...r.children].forEach((c,l)=>{l&&t.addPage();let h=c.getBoundingClientRect(),u=v=>(v-h.left)*i,d=v=>(v-h.top)*i;c.querySelectorAll("*").forEach(v=>{let m=getComputedStyle(v),p=v.getBoundingClientRect();if(!p.width||!p.height||m.visibility==="hidden")return;let _=Math.min(parseFloat(m.borderTopLeftRadius)||0,p.width/2,p.height/2),M=Ld(m.backgroundColor);M&&v!==c&&(t.setFillColor(...M),_>.5?t.roundedRect(u(p.left),d(p.top),p.width*i,p.height*i,_*i,_*i,"F"):t.rect(u(p.left),d(p.top),p.width*i,p.height*i,"F"));let b=["Top","Right","Bottom","Left"].map(w=>m[`border${w}Style`]!=="none"&&parseFloat(m[`border${w}Width`])||0);if(_>.5&&b.every(w=>w>0&&w===b[0])){let w=b[0],A=Ld(m.borderTopColor);if(!A)return;t.setDrawColor(...A),t.setLineWidth(w*i),t.roundedRect(u(p.left+w/2),d(p.top+w/2),(p.width-w)*i,(p.height-w)*i,Math.max(0,_-w/2)*i,Math.max(0,_-w/2)*i,"S");return}[["Top",p.left,p.top,p.width,b[0]],["Bottom",p.left,p.bottom-b[2],p.width,b[2]],["Left",p.left,p.top,b[3],p.height],["Right",p.right-b[1],p.top,b[1],p.height]].forEach(([w,A,C,P,S],y)=>{let I=[b[0],b[2],b[3],b[1]][y];if(!(I>0))return;let L=Ld(m[`border${w}Color`]);L&&(t.setFillColor(...L),t.rect(u(A),d(C),(y<2?P:I)*i,(y<2?I:S)*i,"F"))})});let f=c.querySelector(".dp-name svg");if(f){let v=f.getBoundingClientRect(),m=Math.min(v.width/97.7,v.height/100),p=v.left+(v.width-97.7*m)/2,_=v.top+(v.height-100*m)/2;t.setFillColor(...w0(getComputedStyle(f).color));for(let M of M0.matchAll(/([MLZ])([\d.]+)?\s?([\d.]+)?/g))M[1]==="Z"?t.close():t[M[1]==="M"?"moveTo":"lineTo"](u(p+M[2]*m),d(_+M[3]*m));t.fillEvenOdd()}let g=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);for(let v;v=g.nextNode();){let m=v.nodeValue;if(!m.trim())continue;let p=getComputedStyle(v.parentElement),_=parseFloat(p.fontSize),M=+p.fontWeight>=600?600:+p.fontWeight>=500?500:400,b=parseFloat(p.letterSpacing)||0;t.setFont("Inter"+M,"normal"),t.setFontSize(_*i),t.setTextColor(...w0(p.color));let w=(A,C)=>{s.setStart(v,A),s.setEnd(v,C);let P=s.getClientRects(),S=m.slice(A,C);if(C-A>1&&P.length!==1){for(let V=A;V<C;V++)w(V,V+1);return}if(!P[0])return;let y=S.length,I=t.getTextWidth(S),L=P[0].width*i,U=y>1&&Math.abs(L-I)<L*.25?(L-I)/y:b*i;t.text(S,u(P[0].left),d(P[0].top+o*_),{charSpace:U})};for(let A of m.matchAll(/\S+/g))w(A.index,A.index+A[0].length)}}),t.output("blob")}finally{r.remove()}}async function I0(n,e){if(window.claude&&typeof window.claude.use=="function"){let r=await Promise.race([window.claude.use("downloads"),new Promise(s=>setTimeout(()=>s(null),5e3))]);if(!r)throw Object.assign(new Error("unavailable"),{code:"unavailable"});await r.save({filename:n,data:e});return}let t=document.createElement("a"),i=URL.createObjectURL(e);t.href=i,t.download=n,document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(i),4e3)}var M0,bt,E0,Nd,Ya,ja,x0,_0,A0,y0,zd,T0,Fs,R0,Ja,jM,S0,kd,JM,QM,w0,Ld,Gc=Se(()=>{Bd();M0="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z",bt=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),E0=`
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
`,Nd=n=>(Array.isArray(n)?n:[n]).map(e=>`<div>${e}</div>`).join(""),Ya=`<div class="dp-brand"><div class="dp-name"><svg aria-hidden="true" viewBox="0 0 97.7 100"><path fill="currentColor" fill-rule="evenodd" d="${M0}"/></svg><span>Nox Security</span></div><div class="dp-slogan">Der Blick von aussen</div></div>`,ja=n=>`<div class="dp-meta">${n.map(([e,t])=>`<div class="l">${Nd(e)}</div><div>${Nd(t)}</div>`).join("")}</div>`,x0=(n,e)=>`<div class="dp-foot"><span>Nox Security \xB7 noxsecure.com</span><span>Seite ${n} von ${e}</span></div>`,_0=n=>n?`<div class="dp-sign">${n.map(e=>`<div><b>${e}</b><u></u><small>Ort, Datum, Unterschrift</small></div>`).join("")}</div>`:"",A0=(n,[e,t])=>`<section><h2><i>${n}</i>${e}</h2><div>${t.map(i=>Array.isArray(i)?`<div><b>${i[0]}</b> ${i[1]}</div>`:`<div>${i}</div>`).join("")}</div></section>`;y0=typeof ResizeObserver=="function"?new ResizeObserver(n=>n.forEach(e=>e.target.style.setProperty("--s",e.contentRect.width/794))):null,zd=(n,e="")=>`<div class="sheet ${e}">${n}</div>`,T0=n=>n.querySelectorAll(".sheet").forEach(e=>{e.style.setProperty("--s",e.clientWidth/794||.4),y0&&y0.observe(e)}),Fs=(n,e)=>`<i>${n}</i>${e}`,R0=(n,e="")=>`<span class="dp-big">${n}</span>${e?` <span class="dp-g">${e}</span>`:""}`,Ja={nda:{title:"Vertraulichkeitsvereinbarung (NDA)",file:"Nox-Vorlage-NDA",teaser:"Eine Seite, sechs Punkte, zwei Unterschriften.",word:"NDA",meta:[["Partei A",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],["Partei B",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],[["Art","Datum"],["Vertraulichkeit","[Datum]"]]],rows:[[Fs(1,"Zweck"),"[Zweck der Zusammenarbeit]"],[Fs(2,"Vertraulich"),"Unterlagen, Befunde, Preise"],[Fs(3,"Dauer"),"[Dauer] ab Unterzeichnung"],[Fs(4,"Ausnahmen"),"\xD6ffentlich bekannte Informationen"],[Fs(5,"R\xFCckgabe"),"Auf Verlangen innert 30 Tagen"],[Fs(6,"Recht"),"Schweizer Recht, Gerichtsstand [Ort]"]],signers:["Partei A","Partei B"]},fragebogen:{title:"Lieferanten-Fragebogen, Kurzfassung",file:"Nox-Vorlage-Lieferanten-Fragebogen",teaser:"18 Fragen in sechs Bereichen, in rund 20 Minuten beantwortet.",word:"Fragebogen",name:"Lieferanten-Fragebogen",fuer:"[Lieferant]",meta:[["Auftraggeber",["[Ihre Firma]","[Ansprechperson]"]],["Lieferant",["[Firma]","[Ansprechperson]"]],[["Version","Datum"],["Kurzfassung","[Datum]"]]],rows:[["Zweck","Sicherheit eines Lieferanten einsch\xE4tzen"],["Umfang","18 Fragen in sechs Bereichen"],["Antworten","Ja, Nein oder Teilweise, mit Nachweis"],["Dauer","Rund 20 Minuten"]],sections:[["Organisation",[["1.1","Gibt es eine verantwortliche Person f\xFCr Informationssicherheit?"],["1.2","Werden Mitarbeitende regelm\xE4ssig geschult?"],["1.3","Gibt es eine schriftliche Sicherheitsrichtlinie?"]]],["Zugriff",[["2.1","Ist die Anmeldung mit zweitem Faktor f\xFCr alle Konten Pflicht?"],["2.2","Werden Zugriffe beim Austritt sofort entzogen?"],["2.3","Werden Administratorrechte getrennt vergeben?"]]],["Daten",[["3.1","Wo werden unsere Daten gespeichert?"],["3.2","Sind die Daten bei \xDCbertragung und Speicherung verschl\xFCsselt?"],["3.3","Werden Unterauftragnehmer eingesetzt?"]]],["Betrieb",[["4.1","Werden Sicherheitsupdates innert 30 Tagen eingespielt?"],["4.2","Gibt es getestete Datensicherungen?"],["4.3","Werden die Systeme auf Schwachstellen gepr\xFCft?"]]],["Vorf\xE4lle",[["5.1","Gibt es einen Ablauf f\xFCr Sicherheitsvorf\xE4lle?"],["5.2","Innert welcher Frist werden Kunden informiert?"],["5.3","Gab es in den letzten 24 Monaten einen Vorfall?"]]],["Nachweise",[["6.1","Liegt eine Zertifizierung vor, etwa ISO 27001?"],["6.2","Wann war die letzte externe Pr\xFCfung?"],["6.3","D\xFCrfen wir Nachweise einsehen?"]]]],signers:["Lieferant","Auftraggeber"]},meldeplan:{title:"Meldeplan f\xFCr Sicherheitsvorf\xE4lle",file:"Nox-Vorlage-Meldeplan",teaser:"Wer im Ernstfall was tut, auf zwei Seiten.",word:"Meldeplan",name:"Meldeplan",fuer:"[Organisation]",meta:[["Organisation",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],["Gilt f\xFCr",["Alle Mitarbeitenden","und Beauftragten"]],[["Version","Stand"],["1.0","[Datum]"]]],rows:[["Zweck","Im Ernstfall wissen, wer was tut"],["Meldestelle","[Name], [Telefon]"],["Erreichbar","[Zeiten]"],["Frist",R0("Innert einer Stunde melden")]],sections:[["Erkennen",[["Anzeichen.","Unbekannte Anmeldungen, verschl\xFCsselte Dateien, verd\xE4chtige E-Mails, verlorene Ger\xE4te."],["Im Zweifel.","Lieber einmal zu viel melden."]]],["Melden",[["An wen.","An die Meldestelle, per Telefon."],["Was.","Was ist passiert, wann, auf welchem Ger\xE4t, wer ist betroffen."],["Nicht.","Nichts l\xF6schen und nichts selbst reparieren."]]],["Eind\xE4mmen",[["Ger\xE4t.","Vom Netz trennen, aber nicht ausschalten."],["Zug\xE4nge.","Betroffene Konten sperren und Passw\xF6rter \xE4ndern."],["Spuren.","Bildschirmfotos und Zeitpunkte festhalten."]]],["Informieren",[["Intern.","Die Gesch\xE4ftsleitung entscheidet \xFCber die n\xE4chsten Schritte."],["Kunden.","Betroffene werden offen und rasch informiert."],["Beh\xF6rden.","Meldepflichten mit einer Fachperson pr\xFCfen."]]],["Wiederherstellen",[["Systeme.","Aus gepr\xFCften Sicherungen wiederherstellen."],["Freigabe.","Erst nach Kontrolle wieder in Betrieb nehmen."]]],["Nachbereiten",[["Auswertung.","Was ist passiert, was hat geholfen, was fehlt."],["Massnahmen.","Mit Termin und verantwortlicher Person festhalten."]]]]},bericht:{title:"Sicherheitsbericht",file:"Nox-Bericht-Arvenwerk",teaser:"So sieht ein Nox-Bericht aus.",word:"Bericht",name:"Sicherheitsbericht",fuer:"Arvenwerk AG",build:()=>D0(k0(),{org:"Arvenwerk AG",note:"Arvenwerk AG ist eine Demo-Firma. Der Bericht zeigt Aufbau und Umfang eines Nox-Berichts."})}},jM={offen:"Offen",ausgewogen:"Ausgewogen",streng:"Streng"};kd={},JM=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=()=>t(new Error("load")),document.head.appendChild(i)}),QM=n=>{let e=new Uint8Array(n),t="";for(let i=0;i<e.length;i+=32768)t+=String.fromCharCode.apply(null,e.subarray(i,i+32768));return btoa(t)},w0=n=>(n.match(/[\d.]+/g)||[0,0,0]).slice(0,3).map(Number),Ld=n=>{let e=(n.match(/[\d.]+/g)||[]).map(Number);if(e.length<3)return null;let t=e.length>3?e[3]:1;return t<=.02?null:e.slice(0,3).map(i=>Math.round(i*t+255*(1-t)))}});var L0,Qa,N0,e1,zs,F0,z0,B0=Se(()=>{L0={A:"#1d8a4e",B:"#4f8a1c",C:"#a87700",D:"#cc6116",E:"#c4461b",F:"#b8261b"},Qa={fail:{label:"Handeln",c:"#c4291c"},warn:{label:"Verbessern",c:"#a86400"},info:{label:"Hinweis",c:"#3a6db3"},ok:{label:"In Ordnung",c:"#1d8a4e"}},N0=(n,e=.1)=>{let t=parseInt(n.slice(1),16);return`rgb(${[t>>16,t>>8&255,t&255].map(i=>Math.round(i*e+255*(1-e))).join(",")})`},e1=n=>n>=900?"Sehr gut gesch\xFCtzt":n>=800?"Gut gesch\xFCtzt, mit einzelnen L\xFCcken":n>=700?"Solide Basis, klarer Handlungsbedarf":n>=600?"Deutlicher Handlungsbedarf":"Dringender Handlungsbedarf",zs=n=>`<span class="nx-chip" style="background:${N0(Qa[n].c,.12)};color:${Qa[n].c}">${Qa[n].label}</span>`,F0=(n,e)=>{let t=L0[n.letter]||L0.F;return`<div class="nx-rate">
    <div class="nx-box" style="background:${N0(t,.09)}">
      <div class="nx-lbl" style="color:${t}">Sicherheitsnote</div>
      <div class="nx-grade"><span class="nx-ring" style="border-color:${t};color:${t}">${n.letter}</span><span class="nx-num" style="color:${t}">${n.score}</span><span class="nx-of">/ 1000</span></div>
    </div>
    <div class="nx-side">
      <div class="nx-verdict">${e1(n.score)}</div>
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
`});function r1(n,e){let t=document.createElement("div");t.style.cssText="position:absolute;left:-10000px;top:0;visibility:hidden",document.body.appendChild(t);let i=[],r,s,a=null,o=null,c=()=>{t.innerHTML=`<div class="dp">${e}<div class="dp-secs v1-secs"></div>${Vd(1,1)}</div>`,s=t.querySelector(".dp-secs"),r=[],i.push(r)},l=()=>s.scrollHeight<=s.clientHeight+1,h=(u,d)=>{a={si:u,items:[],cont:d},s.insertAdjacentHTML("beforeend",G0(u+1,n[u].title+(d?" (Fortsetzung)":""),d?"":n[u].sub,[])),o=s.lastElementChild.querySelector(".v1-list")};return c(),n.forEach((u,d)=>{let f=!1;h(d,!1),u.items.forEach(g=>{o.insertAdjacentHTML("beforeend",g),a.items.push(g),!l()&&(a.items.length===1&&r.length===0||(o.lastElementChild.remove(),a.items.pop(),a.items.length&&(r.push(a),f=!0),c(),h(d,f),o.insertAdjacentHTML("beforeend",g),a.items.push(g)))}),r.push(a),a=null}),t.remove(),i.filter(u=>u.length)}function D0(n,e={}){let t=n.domain,i=n1(n.at),r=n.findings,s=w=>U0[w.id]?bt(U0[w.id].replace(/<Domain>/g,t)):"",a=n.checks.filter(w=>w.status==="fail"||w.status==="warn").sort((w,A)=>Wc[w.status]-Wc[A.status]||(A.weight||0)-(w.weight||0)),o=V0.map(w=>{let A=n.checks.filter(y=>y.cat===w);if(!A.length)return null;let C=(n.parts||[]).find(y=>y.id===w),P=A.filter(y=>y.status==="ok").length,S=A.filter(y=>y.status!=="info"||(y.weight||0)>0).length;return{id:w,name:Od[w],all:A,passed:P,total:S,score:C?C.score:null,st:P>=S?"ok":P*2>=S?"warn":"fail"}}).filter(Boolean),c=n.score>=900?"Sehr gut gesch\xFCtzt":n.score>=800?"Gut gesch\xFCtzt, mit einzelnen L\xFCcken":n.score>=700?"Solide Basis, klarer Handlungsbedarf":n.score>=600?"Deutlicher Handlungsbedarf":"Dringender Handlungsbedarf",l=a[0],h=`<div class="dp dp-cover"><div class="dp-head">${Ya}${ja([["Erstellt von",["Nox Security","noxsecure.com"]],["F\xFCr",[bt(e.org||t),"Sicht von aussen"]],[["Bericht","Stand","Gepr\xFCft"],["Sicherheitsbericht",i,`${n.checks.length} Pr\xFCfungen`]]])}</div><h1>Bericht</h1><div class="dp-rule"></div>${F0(n,i)}{TOC}${Vd(1,"{N}")}</div>`,u=(w,A)=>`<div class="v1-p"><b>${w}</b> ${A}</div>`,d=o.filter(w=>w.st==="ok").map(w=>w.name),f=o.filter(w=>w.st==="fail").map(w=>w.name),g=[],v=[["fail",r.fail],["warn",r.warn],["info",r.info||0],["ok",r.ok]];g.push({title:"Zusammenfassung",items:[u("Gesamtnote.",`${n.letter}, ${n.score} von 1000 Punkten. ${c}.`),u("Gepr\xFCft.",`${bt(t)}: ${n.checks.length} Pr\xFCfungen in ${o.length} Bereichen, nur \xF6ffentlich sichtbare Daten.`),`<div class="v1-p"><b>Befunde.</b><div class="v1-cnt">${v.map(([w,A])=>`<span class="v1-c">${zs(w)}${A}</span>`).join("")}</div></div>`,u("St\xE4rken.",d.length?`${d.join(", ").replace(/, ([^,]*)$/," und $1")} ohne offenen Punkt.`:"Kein Bereich ganz ohne offenen Punkt."),u("Handlungsbedarf.",`${r.fail} ${r.fail===1?"Punkt":"Punkte"} zum Handeln, ${r.warn} zum Verbessern${f.length?`, vor allem bei ${f.join(", ").replace(/, ([^,]*)$/," und $1")}`:""}.`),l?`<div class="v1-p"><b>Wichtigster Schritt.</b><div class="v1-step">${zs(l.status)}<span>${bt(l.fix)}</span></div></div>`:u("Wichtigster Schritt.","Kein dringender Schritt. Den Stand regelm\xE4ssig pr\xFCfen.")]}),g.push({title:"Bereiche",sub:"<span>Bestanden und Punkte von 100</span>",items:o.map(w=>`<div class="v1-area"><span class="v1-n">${w.name}</span><span class="v1-r" style="color:${Ud[w.st].c}">${w.passed} von ${w.total} bestanden</span><span class="v1-g">${w.score??"\u2013"} Punkte</span></div>`)}),g.push({title:"Massnahmen",sub:"<span>Nach Dringlichkeit</span>",items:a.length?a.map((w,A)=>`<div class="v1-act"><span class="v1-no">${A+1}.</span><span>${bt(w.fix)}<span class="v1-meta">${bt(w.name)} \xB7 ${Od[w.cat]}</span></span><span class="v1-st">${zs(w.status)}</span></div>`):[u("Keine.","Es gibt keinen Punkt mit Handlungsbedarf.")]}),o.forEach(w=>{let A=[...w.all].sort((C,P)=>Wc[C.status]-Wc[P.status]||(P.weight||0)-(C.weight||0));g.push({title:w.name,sub:`<span style="color:${Ud[w.st].c}">${w.passed} von ${w.total} bestanden</span>`,items:A.map(C=>C.status==="ok"||!C.weight?`<div class="v1-ok">${i1(C.status)}<span><span class="v1-name">${bt(C.name)}.</span> <span class="v1-found">${bt(C.found)}</span></span></div>`:`<div class="v1-chk"><span><span class="v1-name">${bt(C.name)}</span><span class="v1-found">${bt(C.found)}</span><span class="v1-line"><b>Massnahme.</b> ${bt(C.fix)}</span>${s(C)?`<span class="v1-line"><b>Wo suchen.</b> ${s(C)}</span>`:""}</span><span class="v1-st">${zs(C.status)}</span></div>`)})}),g.push({title:"Methode",items:[u("Grundlage.","Nur \xF6ffentlich sichtbare Daten: DNS-Eintr\xE4ge, die Startseite der Domain, \xF6ffentlich bekannte Dateien und das \xF6ffentliche Zertifikatsregister. Kein Zugriff auf Ihre Systeme."),...["fail","warn","info","ok"].map(w=>`<div class="v1-lvl2">${zs(w)}<span>${{fail:`Konkretes Risiko, ${O0.fail} beheben.`,warn:`Schutz fehlt oder ist schwach, ${O0.warn} einplanen.`,info:"Empfehlenswert, z\xE4hlt nur leicht.",ok:"Kein Handlungsbedarf."}[w]}</span></div>`),u("Note.","A ab 900, B ab 800, C ab 700, D ab 600, E ab 500, darunter F. Jede Pr\xFCfung z\xE4hlt nach ihrem Gewicht."),u("Nicht gepr\xFCft.","Subdomains, Software einzelner Hosts, Datenlecks und Doppelg\xE4nger-Domains. Diese Punkte geh\xF6ren zum Vollbericht. Offene Ports pr\xFCft Nox nicht."),u("Stand.",`${i}. Der Bericht ist eine Momentaufnahme und keine Garantie, dass keine weiteren L\xFCcken bestehen.${e.note?" "+bt(e.note):""}`)]});let m=(w,A)=>`<div class="dp-head">${Ya}${ja([[["Dokument","F\xFCr","Seite"],["Sicherheitsbericht",bt(e.org||t),`${w} von ${A}`]]])}</div>`,p=r1(g,m(2,9)),_=1+p.length,M=`<p class="v1-note">Dieser Bericht zeigt, wie ${bt(e.org||t)} von aussen gesch\xFCtzt ist: ${n.checks.length} Pr\xFCfungen in sechs Bereichen, jede mit Befund und, wo n\xF6tig, mit Massnahme. Er ist vertraulich und nur f\xFCr den Empf\xE4nger bestimmt.</p>`,b=[h.replace("{N}",_).replace("{TOC}",M)];return p.forEach((w,A)=>b.push(`<div class="dp">${m(A+2,_)}<div class="dp-secs v1-secs">${w.map(({si:C,items:P,cont:S})=>G0(C+1,g[C].title+(S?" (Fortsetzung)":""),S?"":g[C].sub,P)).join("")}</div>${Vd(A+2,_)}</div>`)),b}function k0(){let n=s=>s.status==="ok"?1:s.status==="warn"?.45:s.status==="info"?.8:0,e=eo.reduce((s,a)=>s+a.weight,0),t=Math.round(eo.reduce((s,a)=>s+a.weight*n(a),0)/e*1e3),i=V0.map(s=>{let a=eo.filter(c=>c.cat===s),o=a.reduce((c,l)=>c+l.weight,0);return{id:s,name:Od[s],score:Math.round(a.reduce((c,l)=>c+l.weight*n(l),0)/o*100)}}),r=s=>eo.filter(a=>a.status===s).length;return{domain:"arvenwerk.ch",at:"2026-12-13T09:00:00Z",score:t,letter:t1(t),parts:i,findings:{fail:r("fail"),warn:r("warn"),ok:r("ok"),info:r("info")},checks:eo}}var Ud,Wc,V0,Od,t1,U0,H0,n1,i1,Vd,G0,Mt,eo,O0,Bd=Se(()=>{Gc();B0();Ud=Qa,Wc={fail:0,warn:1,info:2,ok:3},V0=["web","tls","mail","dns","leak","soft"],Od={web:"Website-Sicherheit",tls:"Verschl\xFCsselung",mail:"E-Mail",dns:"DNS",leak:"Offenlegung",soft:"Software"},t1=n=>n>=900?"A":n>=800?"B":n>=700?"C":n>=600?"D":n>=500?"E":"F",U0={dnssec:"DNS-Einstellungen beim Domain-Anbieter (z. B. Hostpoint, Infomaniak, Cloudflare), Punkt DNSSEC.",caa:"DNS-Verwaltung beim DNS-Anbieter: neuer Eintrag vom Typ CAA auf der Hauptdomain.",ns:"Beim Registrar der Domain unter \xABNameserver\xBB.",spf:"DNS-Verwaltung: TXT-Eintrag auf der Hauptdomain, der mit v=spf1 beginnt. Alle Absender einbeziehen: Mailanbieter, Newsletter-Tool, Webshop, Buchhaltung.",spfall:"Derselbe TXT-Eintrag (v=spf1 \u2026), letztes Wort. Erst auf -all stellen, wenn alle Absender eingetragen sind.",spfptr:"Derselbe TXT-Eintrag: ptr streichen und lange include-Ketten des Mailanbieters pr\xFCfen.",dmarc:"DNS-Verwaltung: TXT-Eintrag unter _dmarc.<Domain>.",dmarcpol:"TXT-Eintrag _dmarc.<Domain>, Wert p=. Vorher die DMARC-Berichte ansehen, ob alle echten Absender durchkommen.",dmarcpct:"TXT-Eintrag _dmarc.<Domain>, Wert pct=.",dmarcrua:"TXT-Eintrag _dmarc.<Domain>: rua=mailto: mit einer Adresse oder einem DMARC-Dienst erg\xE4nzen.",dkim:"Admin-Bereich des Mailanbieters, z. B. Microsoft 365 (Defender, DKIM) oder Google Workspace (Authentifizierung). Dort wird der DNS-Eintrag angezeigt.",mtasts:"DNS-Eintrag _mta-sts plus eine kleine Datei unter mta-sts.<Domain>. Viele Mailanbieter haben eine Anleitung.",tlsrpt:"DNS-Verwaltung: TXT-Eintrag unter _smtp._tls.<Domain>.",https:"Hosting-Panel unter SSL/TLS oder Let's Encrypt. Bei eigenem Server: Zertifikat am Webserver oder Reverse-Proxy.",redirect:"Hosting-Panel (\xABHTTPS erzwingen\xBB), Apache .htaccess oder nginx server-Block f\xFCr Port 80.",certexp:"Hosting-Panel oder Server: automatische Erneuerung (z. B. certbot) und deren Protokoll pr\xFCfen.",www:"DNS-Eintrag f\xFCr www und Zertifikat f\xFCr www.<Domain> im Hosting-Panel.",hsts:"Webserver oder CDN: Apache \xABHeader set\xBB, nginx \xABadd_header\xBB, im CMS \xFCber ein Sicherheits-Plugin.",csp:"Webserver, CDN oder CMS-Plugin. Zuerst im Modus Content-Security-Policy-Report-Only testen.",frames:"Webserver, CDN oder CMS-Plugin: X-Frame-Options oder frame-ancestors in der CSP.",nosniff:"Webserver, CDN oder CMS-Plugin: Header X-Content-Type-Options.",referrer:"Webserver, CDN oder CMS-Plugin: Header Referrer-Policy.",perm:"Webserver, CDN oder CMS-Plugin: Header Permissions-Policy.",cksecure:"Die Anwendung, die das Cookie setzt (Name im Befund). Bei PHP: session.cookie_secure; sonst Einstellungen von CMS oder Framework.",ckhttp:"Die Anwendung, die das Cookie setzt. Bei PHP: session.cookie_httponly; sonst Einstellungen von CMS oder Framework.",dirlist:"Webserver: Apache \xABOptions -Indexes\xBB, nginx \xABautoindex off\xBB, oder eine fehlende index-Datei im Webverzeichnis.",sectxt:"Datei im Webverzeichnis unter /.well-known/security.txt anlegen.",srvver:"Webserver: nginx \xABserver_tokens off\xBB, Apache \xABServerTokens Prod\xBB und \xABServerSignature Off\xBB.",powered:"PHP: expose_php = Off in der php.ini. IIS und ASP.NET: Header in der web.config entfernen.",phpeol:"Hosting-Panel unter PHP-Version, oder beim Hoster bzw. der Agentur nachfragen. Vor dem Wechsel die Website testen.",generator:"Einstellungen des CMS oder des Themes, bei WordPress oft \xFCber ein Plugin. Das CMS selbst aktuell halten."},H0=`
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
`+z0,n1=n=>new Date(n||Date.now()).toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"}),i1=n=>`<span class="v1-sq" style="background:${Ud[n].c}"></span>`,Vd=(n,e)=>`<div class="dp-foot"><span>Nox Security \xB7 noxsecure.com</span><span>Seite ${n} von ${e}</span></div>`,G0=(n,e,t,i)=>`<section><h2><i>${n}</i>${e}${t?`<span class="v1-sub">${t}</span>`:""}</h2><div class="v1-list">${i.join("")}</div></section>`;Mt=(n,e,t,i,r,s,a,o)=>({cat:n,id:e,name:t,status:i,weight:r,found:s,why:a,fix:o}),eo=[Mt("dns","dnssec","DNSSEC","ok",3,"Die DNS-Antworten sind mit DNSSEC signiert.","Ohne DNSSEC k\xF6nnen Angreifer DNS-Antworten f\xE4lschen und Besucher oder E-Mails auf eigene Server umleiten.","DNSSEC beim DNS-Anbieter einschalten und den DS-Eintrag beim Registrar hinterlegen."),Mt("dns","caa","CAA-Eintrag","warn",2,"Es gibt keinen CAA-Eintrag.","CAA legt fest, welche Zertifizierungsstellen Zertifikate f\xFCr die Domain ausstellen d\xFCrfen.",'Einen CAA-Eintrag f\xFCr die genutzte Zertifizierungsstelle setzen, z. B. 0 issue "letsencrypt.org".'),Mt("dns","ns","Nameserver","ok",1,"3 Nameserver: ns1.arvenwerk.ch, ns2.arvenwerk.ch, ns3.arvenwerk.ch.","Mindestens zwei Nameserver halten die Domain erreichbar, wenn einer ausf\xE4llt.","Beim DNS-Anbieter einen zweiten Nameserver eintragen."),Mt("mail","spf","SPF vorhanden","ok",5,"SPF-Eintrag: v=spf1 include:spf.protection.outlook.com ~all","SPF sagt empfangenden Servern, welche Server E-Mails im Namen der Domain senden d\xFCrfen.","Einen TXT-Eintrag v=spf1 mit den eigenen Mailservern und -all anlegen."),Mt("mail","spfall","SPF streng","warn",2,"SPF endet mit ~all.","Mit -all werden E-Mails von fremden Servern klar abgelehnt. ~all markiert sie nur.","Den SPF-Eintrag mit -all abschliessen, sobald alle eigenen Absender eingetragen sind."),Mt("mail","dmarc","DMARC vorhanden","ok",4,"DMARC-Eintrag: v=DMARC1; p=none; rua=mailto:dmarc@arvenwerk.ch","DMARC entscheidet, was mit E-Mails geschieht, die SPF und DKIM nicht bestehen.","Einen TXT-Eintrag _dmarc mit v=DMARC1; p=quarantine anlegen."),Mt("mail","dmarcpol","DMARC durchgesetzt","warn",3,"Richtlinie p=none (nur beobachten).","Erst mit quarantine oder reject werden gef\xE4lschte E-Mails tats\xE4chlich aufgehalten.","Nach einer Beobachtungsphase auf p=quarantine und dann auf p=reject umstellen."),Mt("mail","dmarcrua","DMARC-Berichte","ok",1,"Sammelberichte werden an eine Adresse gesendet.","Die Berichte zeigen, wer im Namen der Domain E-Mails verschickt, auch F\xE4lscher.","rua=mailto:\u2026 im DMARC-Eintrag erg\xE4nzen."),Mt("mail","dkim","DKIM","ok",3,"DKIM-Schl\xFCssel gefunden (Selektor: selector1, selector2).","DKIM signiert ausgehende E-Mails, damit Empf\xE4nger F\xE4lschungen erkennen.","DKIM beim E-Mail-Anbieter einschalten."),Mt("mail","mtasts","MTA-STS","info",1,"MTA-STS ist nicht eingerichtet.","MTA-STS erzwingt, dass eingehende E-Mails nur verschl\xFCsselt zugestellt werden.","Eine MTA-STS-Richtlinie ver\xF6ffentlichen und den TXT-Eintrag _mta-sts setzen."),Mt("tls","https","HTTPS mit g\xFCltigem Zertifikat","ok",6,"Die Website antwortet \xFCber HTTPS mit einem g\xFCltigen, vertrauensw\xFCrdigen Zertifikat.","Ohne g\xFCltiges Zertifikat lassen sich Verbindungen mitlesen oder verf\xE4lschen.","Ein g\xFCltiges Zertifikat einrichten und automatisch erneuern lassen."),Mt("tls","redirect","Weiterleitung auf HTTPS","ok",3,"Aufrufe \xFCber HTTP werden auf HTTPS umgeleitet.","Wer http:// eintippt, soll automatisch auf die verschl\xFCsselte Seite kommen.","Eine permanente Weiterleitung (301) von HTTP auf HTTPS einrichten."),Mt("tls","certexp","Zertifikat-Laufzeit","ok",3,"Laut \xF6ffentlichem Zertifikatsregister l\xE4uft das neueste Zertifikat in 64 Tagen ab, ausgestellt von Let's Encrypt.","Ein abgelaufenes Zertifikat macht die Website f\xFCr Besucher unbrauchbar.","Die automatische Erneuerung pr\xFCfen."),Mt("tls","hsts","HSTS erzwungen","fail",3,"Der HSTS-Header fehlt.","HSTS sorgt daf\xFCr, dass Browser die Seite nur noch verschl\xFCsselt aufrufen.","Header Strict-Transport-Security: max-age=31536000; includeSubDomains setzen."),Mt("web","csp","Content-Security-Policy","warn",3,"Es ist keine Content-Security-Policy gesetzt.","Die CSP begrenzt, welche Skripte eine Seite laden darf, und erschwert Cross-Site-Scripting.","Eine Content-Security-Policy mit eng gefassten Quellen setzen."),Mt("web","frames","Schutz vor Einbettung","ok",2,"Die Seite l\xE4sst sich nicht in fremde Seiten einbetten.","Eingebettete Seiten lassen sich f\xFCr Clickjacking missbrauchen.","X-Frame-Options: DENY setzen."),Mt("web","nosniff","X-Content-Type-Options","ok",1,"nosniff ist gesetzt.","Verhindert, dass Browser Dateien als anderen Typ deuten.","Header X-Content-Type-Options: nosniff setzen."),Mt("web","cksecure","Cookies nur verschl\xFCsselt","warn",2,"1 von 2 Cookies ohne Secure: session.","Ohne Secure kann ein Cookie \xFCber unverschl\xFCsselte Verbindungen abgefangen werden.","Alle Set-Cookie-Header mit Secure ausliefern."),Mt("web","referrer","Referrer-Policy","ok",1,"Referrer-Policy: strict-origin-when-cross-origin.","Legt fest, wie viel von der Adresse an andere Seiten weitergegeben wird.","Header Referrer-Policy setzen."),Mt("leak","dirlist","Keine Verzeichnisliste","ok",3,"Die Startseite ist keine Dateiliste.","Eine Dateiliste zeigt allen, welche Dateien auf dem Server liegen.","Die Verzeichnisliste am Webserver abschalten."),Mt("leak","sectxt","security.txt","info",1,"Es gibt keine security.txt mit Kontakt f\xFCr Sicherheitsmeldungen.","Wer eine L\xFCcke findet, weiss so, wohin er sie melden kann.","Eine Datei /.well-known/security.txt mit Contact: und Expires: ver\xF6ffentlichen."),Mt("soft","srvver","Server ohne Versionsangabe","warn",2,"Der Server nennt seine Version: Apache/2.4.58.","Versionsangaben helfen Angreifern, passende bekannte L\xFCcken zu finden.","Die Versionsangabe im Server-Header abschalten (ServerTokens Prod)."),Mt("soft","powered","Keine Technik-Angaben","ok",2,"X-Powered-By und ASP.NET-Angaben fehlen, wie es sein soll.","Angaben wie X-Powered-By zeigen, welche Software l\xE4uft.","X-Powered-By entfernen."),Mt("soft","generator","Keine CMS-Version im Quelltext","ok",1,"Der Quelltext nennt kein System mit Version.","Eine sichtbare CMS-Version zeigt Angreifern, welche L\xFCcken in Frage kommen.","Die Generator-Angabe ausblenden.")];O0={fail:"innert 7 Tagen",warn:"innert 30 Tagen"}});var $0,W0=Se(()=>{$0={hinweis:"Schalter je Seite. an = sichtbar und verlinkt. bald = im Men\xFC als \xABBald\xBB angezeigt, nicht anklickbar. aus = gebaut und gespeichert, aber nirgends verlinkt. Seiten, die hier fehlen, sind an. preise-sperre: an = Preise erst nach E-Mail sichtbar.",kern:{preise:"an",anfrage:"an",login:"an",demo:"aus",kunden:"aus"},plattform:{plattform:"an",ratings:"an",berichte:"an",services:"aus","release-notes":"aus",touren:"aus",vendor:"an",surface:"an",people:"an",trust:"an",flow:"an"},funktionen:{bewertungen:"an",fragebogen:"an",monitor:"an","ki-pruefung":"aus",onboarding:"aus",behebung:"aus",programm:"aus",asm:"an",bedrohungen:"an",markenschutz:"aus","schatten-ki":"an",richtlinien:"an",hinweise:"aus","trust-center":"an",sicherheitsprofil:"an","fragebogen-ki":"aus",bibliothek:"aus",freigaben:"aus",unterauftragnehmer:"aus","trust-pro":"aus",sichtbarkeit:"an",erledigung:"an",integrationen:"aus"},loesungen:{loesungen:"an","ki-sicherheit":"an",leitfaden:"an",finanz:"an",technologie:"an",gesundheit:"an",bildung:"an",industrie:"an",handel:"an"},ressourcen:{ressourcen:"an",methodik:"an",beispielbericht:"an",glossar:"an",blog:"an",labs:"aus",events:"aus"},compliance:{"iso-27001":"an",nis2:"an",revdsg:"an",dsgvo:"an","nist-csf":"aus","bsi-grundschutz":"aus",dora:"aus",tisax:"aus","nox-fragebogen":"aus"},tools:{tools:"an","ki-richtlinie":"an",vorlagen:"an",check:"an","mail-check":"an",webscan:"an","flaechen-scan":"an","darkweb-scan":"an","pqc-check":"an",sicherheitsberichte:"bald"},unternehmen:{"ueber-uns":"an",karriere:"an",kontakt:"an",sicherheit:"an",partner:"aus",support:"aus",presse:"aus"},schalter:{"preise-sperre":"aus"},recht:{impressum:"an",datenschutz:"an",agb:"aus"}}});var a1,Hd,Gd,Et,Ii,Fr,X0=Se(()=>{W0();a1=typeof window<"u"&&window.NOX_PAGES&&typeof window.NOX_PAGES=="object"&&window.NOX_PAGES||$0,Hd={};for(let n of Object.values(a1))if(n&&typeof n=="object")for(let[e,t]of Object.entries(n))(t==="an"||t==="aus"||t==="bald")&&(Hd[e]=t);delete Hd.start;Gd=n=>Hd[n]||"an",Et=n=>Gd(n)==="an",Ii=n=>Gd(n)==="bald",Fr=n=>Gd(n)!=="aus"});function c1(){if(q0)return;q0=!0;let n=document.createElement("style");n.textContent=l1,document.head.appendChild(n)}async function K0(n){let e=await fetch(o1,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),t={};try{t=await e.json()}catch{}if(!e.ok||!t.ok)throw new Error(t.message||"Gerade nicht erreichbar. Bitte sp\xE4ter erneut versuchen.");return t}async function Y0(n,e){let t=n.querySelector("[data-optin]");if(!t)return;let[,i,r,s]=e.split("/");try{if(i==="bestaetigen"){let a=await K0({action:"confirm",token:r||""});t.innerHTML=Wd("ok",a.already?"Bereits best\xE4tigt":"Danke, best\xE4tigt",`<p>Ihre Anmeldung f\xFCr <b>${bt(a.domain)}</b> ist best\xE4tigt. In etwa drei Tagen erhalten Sie die drei wichtigsten Schritte f\xFCr Ihr Ergebnis, eine Woche sp\xE4ter eine letzte kurze E-Mail. Danach ist Schluss.</p><p>Jede E-Mail enth\xE4lt einen Link zum Abmelden.</p>`,$d)}else if(i==="abmelden"){let a=await K0({action:"unsubscribe",id:r||"",token:s||""});t.innerHTML=Wd("ok","Abgemeldet",`<p>Sie erhalten zu <b>${bt(a.domain)}</b> keine weiteren E-Mails von Nox.</p><p>Wenn Sie es sich anders \xFCberlegen, pr\xFCfen Sie Ihre Domain einfach erneut und bestellen die Tipps neu.</p>`,$d)}else throw new Error("Dieser Link ist ung\xFCltig.");try{history.replaceState(null,"","#bericht")}catch{}}catch(a){t.innerHTML=Wd("bad",i==="abmelden"?"Abmelden hat nicht geklappt":"Best\xE4tigung nicht m\xF6glich",`<p>${bt(a.message)}</p>${i==="abmelden"?'<p>Schreiben Sie uns an <a class="ulink" href="mailto:info@noxsecure.com?subject=Abmelden">info@noxsecure.com</a>, dann tragen wir Sie von Hand aus.</p>':""}`,$d)}}var o1,l1,q0,Z0,Wd,$d,j0=Se(()=>{Gc();o1="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-report",l1=`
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
`,q0=!1;Z0=()=>(c1(),'<section class="sec" style="padding-top:clamp(36px,5vw,64px)"><div class="wrap"><div class="phead" style="text-align:left;margin:0 0 22px"><div class="pk"><i class="sq"></i><b>Tipps zum Ergebnis</b></div></div><div data-optin><div class="ob-box"><p>Wird geladen \u2026</p></div></div></div></section>'),Wd=(n,e,t,i)=>`<div class="ob-box"><div class="ob-st ${n}"><i></i>${n==="ok"?"Erledigt":n==="bad"?"Nicht m\xF6glich":"Bitte warten"}</div><h2>${e}</h2>${t}${i?`<div class="acts">${i}</div>`:""}</div>`,$d='<a class="btn btn--g" href="#check">Domain pr\xFCfen</a>'});var J0,Q0=Se(()=>{J0=(()=>{let n=d=>String(d??"").replace(/[&<>"']/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[f]),e=`
.sx{position:relative;text-align:left;color:#0b0d0e;width:100%}
.sx-h{text-align:center;font-size:14px;line-height:1.4;padding:14px 0 0}
.sx-h span{color:#636a72;font-variant-numeric:tabular-nums}
.sx-g{position:relative;height:264px;touch-action:pan-y;transition:height .7s cubic-bezier(.22,.8,.24,1)}
.sx-g canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sx-l{height:150px;width:min(100%,480px);margin:10px auto 0;overflow:hidden;position:relative;-webkit-mask-image:linear-gradient(transparent,#000 70%);mask-image:linear-gradient(transparent,#000 70%);transition:height .7s cubic-bezier(.22,.8,.24,1),margin .7s cubic-bezier(.22,.8,.24,1)}
.sx-l ol{list-style:none;margin:0;padding:0;position:absolute;left:0;right:0;bottom:0}
.sx-l li{display:grid;grid-template-columns:74px minmax(0,1fr) auto;gap:12px;font-size:13px;line-height:1.35;padding:4px 0;animation:sxin .28s both}
.sx-l li i{font-style:normal;color:#636a72}.sx-l li b{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sx-l li em{font-style:normal;color:#9aa0a8;max-width:210px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right}
.sx-l li.ok em{color:#0b0d0e}
@keyframes sxin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.sx.end .sx-g{height:210px}.sx.end .sx-l{height:0;margin-top:0}.sx.end .sx-h{display:none}
.sx-m{display:grid;gap:14px;width:min(100%,560px);margin:14px auto 0;justify-items:center;text-align:center;animation:sxin .6s .25s both}
.sx-m h3{font-size:30px;line-height:1.15;letter-spacing:-.03em;font-weight:500;margin:0}.sx-m p{margin:0;font-size:15px;line-height:1.55;color:#3a4046;overflow-wrap:anywhere}
.sx-m .capture{margin:4px 0 2px;width:100%;padding:6px 6px 6px 22px;text-align:left}.sx-m .capture input{height:50px;font-size:16px}
.sx-m .capture .btn{padding:0 22px;width:auto;flex:none}
.sx-m .btn{height:50px;justify-content:center}.sx-m .btn[disabled]{opacity:.55;pointer-events:none}
.sx-c{text-align:left;display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;font-size:14px;line-height:1.5;color:#3a4046;cursor:pointer}
.sx-c input{-webkit-appearance:none;appearance:none;width:20px;height:20px;margin:1px 0 0;border:1px solid rgba(11,13,14,.25);border-radius:0;background:#fff;display:grid;place-items:center;cursor:pointer}
.sx-c input:focus-visible{outline:2px solid #0b0d0e;outline-offset:2px}.sx-c input:checked{background:#0b0d0e;border-color:#0b0d0e}
.sx-c input:checked::after{content:"";width:10px;height:5px;border:solid #fff;border-width:0 0 2px 2px;transform:translateY(-1px) rotate(-45deg)}
.sx-c small{display:block;color:#636a72;font-size:12.5px;margin-top:3px}
.sx-m .sx-err{color:#b42323;font-size:14px}.sx-m .sx-own b{color:#0b0d0e;font-weight:500}.sx-m .sx-s{font-size:13px;color:#636a72}.sx-m .sx-s a{color:#0b0d0e;text-decoration:underline;text-underline-offset:2px}
.sx-ok{position:relative;width:36px;height:36px;background:#17703f}.sx-ok::after{content:"";position:absolute;left:13px;top:8px;width:8px;height:15px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.sx-m .btn--g{margin-top:6px}
@media(max-width:600px){.sx-g{height:236px}.sx-m .capture{flex-direction:column;align-items:stretch;padding:6px}.sx-m .capture input{flex:none;padding:0 14px}.sx-m .capture .btn{width:100%}.sx-l li{grid-template-columns:62px minmax(0,1fr) auto;gap:8px}.sx-l li em{max-width:110px}}
@media(prefers-reduced-motion:reduce){.sx-l li,.sx-m{animation:none}.sx-g,.sx-l{transition:none}}`,t=["default","selector1","selector2","google","k1","k2","s1","s2","mail","dkim","mxvault","hostpoint","sig1","smtp","zoho","protonmail"],i=["mail-check","dmarc","spf","dkim"],r=["ssl","pqc-check"],s=["flaechen-scan","webscan","darkweb-scan"],a=d=>["DNS","E-Mail","Webserver",s.includes(d)?"Register":"Zertifikate"],o=(d,f)=>i.includes(f)?[[1,"SPF",`include-Ketten von ${d}`,320],[1,"HTTPS",`mta-sts.${d}/.well-known/mta-sts.txt`,180],[1,"TXT",`default._bimi.${d}`,90]]:r.includes(f)?[[2,"TLS 1.3",`${d}:443, X25519MLKEM768`,520],[2,"TLS 1.2",`${d}:443, Zertifikat`,280],[2,"TLS 1.1",`${d}:443`,110],[2,"TLS 1.0",`${d}:443`,140]]:f==="flaechen-scan"?[[3,"CT-Log",`Hosts unter ${d}`,820],[0,"DNS",`g\xE4ngige Namen unter ${d}`,460],[3,"Netz","Anbieter und Land je Host",360],[2,"HTTPS","gefundene Hosts",640]]:f==="webscan"?[[2,"HTTPS",`verlinkte Unterseiten von ${d}`,620],[3,"OSV","bekannte Schwachstellen je Software",480],[3,"EOL","Support-Ende je Software",300]]:[],c=(d,f)=>d+Math.random()*(f-d),l=d=>new Promise(f=>setTimeout(f,d)),h=(d,f)=>[[0,"NS",d,420,"ns"],[0,"A",d,90],[0,"AAAA",d,70],[0,"DNSKEY",d,260],[0,"CAA",d,80],[0,"CNAME",`www.${d}`,60],[0,"A",`www.${d}`,520],[1,"MX",d,380,"mx"],[1,"TXT",d,110],[1,"TXT",`_dmarc.${d}`,460],[1,"TXT",`_mta-sts.${d}`,70],[1,"TXT",`_smtp._tls.${d}`,300],[2,"HTTPS",d,640],[2,"HTTP",d,130],...t.map((g,v)=>[1,"DKIM",`${g}._domainkey.${d}`,v===6?340:v===15?480:c(24,70)]),[2,"HTTPS",`www.${d}`,180],[2,"HTTPS",`${d}/.well-known/security.txt`,420],[3,"CT-Log",`Zertifikate f\xFCr ${d}`,900,"issuer"],...o(d,f)];function u(d,f,g,v,m){let p=d.getContext("2d"),_={W:0,H:0,stop:!1,lines:[],page:0,shake:[0,0,0,0]},M=[],b={x:-999,y:-999},w="#0b0d0e",A="#e5383b",C=(K,T=500)=>`${T} ${K}px Inter,system-ui,sans-serif`,P=()=>{let K=d.getBoundingClientRect(),T=Math.min(devicePixelRatio||1,2);_.W=K.width,_.H=K.height,d.width=Math.round(K.width*T),d.height=Math.round(K.height*T),p.setTransform(T,0,0,T,0,0)};P();let S=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),y=_.W<520?52:76;S.font=C(y,600),y=Math.max(15,Math.min(y,y*(_.W-56)/S.measureText(g).width));let I=y>60?4:y>30?3:2,L=Math.ceil((S.font=C(y,600),S.measureText(g).width))+4,U=Math.ceil(y*1.35);S.canvas.width=L,S.canvas.height=U,S.font=C(y,600),S.textBaseline="middle",S.fillText(g,2,U/2);let V=S.getImageData(0,0,L,U).data;for(let K=0;K<U;K+=I)for(let T=0;T<L;T+=I){let Ne=(Math.min(U-1,K+(I>>1))*L+Math.min(L-1,T+(I>>1)))*4+3;V[Ne]>110&&M.push({u:T-L/2,v:K-U/2,at:["t"],go:null,t:1,d:1,w:0,dx:0,dy:0,red:Math.random()<.09})}let D=Math.max(1.6,I-.8),O=Math.max(3,I),Y=M.map((K,T)=>T).sort((K,T)=>M[T].u+c(-60,60)-(M[K].u+c(-60,60))),H=v,ee=[0,0,0,0],oe=()=>Math.min(118,(_.W-40)/4-12),pe=K=>_.W/2+(K-1.5)*((_.W-40)/4>170?160:(_.W-40)/4),xe=()=>_.H-30,de=()=>Math.min(_.H-22,232),Le=()=>de()*.707,Ae=(K,T)=>{if(T[0]==="t")return[_.W/2+K.u,_.H*.27+K.v];if(T[0]==="b"){let ce=Math.max(4,Math.floor(oe()/O)),te=T[2];return[pe(T[1])-ce*O/2+te%ce*O,xe()-O*(1+Math.floor(te/ce))]}let Ne=de(),ge=Le(),_e=_.W/2-ge/2,G=(_.H-Ne)/2;return[_e+T[1]*ge,G+T[2]*Ne]},X=(K,T,Ne,ge=0,_e=0)=>{K.from=K.go?K.go:K.at,K.go=T,K.t=0,K.d=Ne,K.w=ge,K.lift=_e};_.ask=K=>{let T=Math.ceil(Y.length/Math.max(1,H--));for(let Ne of Y.splice(0,T)){let ge=ee[K]++;X(M[Ne],["b",K,ge],f?1:c(520,980),f?0:c(0,260),0)}},_.idle=()=>{let K=Math.floor(c(0,4)),T=M.filter(Ne=>!Ne.go&&Ne.at[0]==="b"&&Ne.at[1]===K);for(let Ne of T.slice(-14))Math.random()<.6&&X(Ne,Ne.at,c(420,760),c(0,160),c(18,46))},_.plan=K=>{let T=M.map(G=>G).sort(()=>Math.random()-.5),Ne=T.length/K,ge=.3,_e=(.93-ge)/K;_.lines=Array.from({length:K},(G,ce)=>({st:0,y:ge+ce*_e,x:.36,w:ce%5===4?c(.2,.34):c(.42,.54),head:ce%5===0,mine:T.slice(Math.floor(ce*Ne),Math.floor((ce+1)*Ne))})),_.page=.001},_.set=K=>{let T=_.lines[K],Ne=T.mine,ge=T.head?Math.ceil(Ne.length*.3):0;T.st=2,Ne.forEach((_e,G)=>{let ce=G<ge,te=ce?.1+G/Math.max(1,ge)*.17:T.x+(G-ge)/Math.max(1,Ne.length-ge)*T.w;X(_e,["p",te,T.y,ce?.17/ge:T.w/Math.max(1,Ne.length-ge)],f?1:c(420,820),f?0:c(0,180),c(6,34))})},d.addEventListener("pointermove",K=>{let T=d.getBoundingClientRect();b.x=K.clientX-T.left,b.y=K.clientY-T.top}),d.addEventListener("pointerleave",()=>{b.x=b.y=-999});let j=K=>K<.78?Math.pow(K/.78,2.1):1-Math.sin((K-.78)/.22*Math.PI)*.07,ue=K=>K<.5?4*K*K*K:1-Math.pow(-2*K+2,3)/2,Ee=0;function ye(K){if(_.stop||!d.isConnected)return;let T=Math.min(48,K-Ee||16);Ee=K;let Ne=d.getBoundingClientRect();(Math.abs(Ne.width-_.W)>.5||Math.abs(Ne.height-_.H)>.5)&&P();let{W:ge,H:_e}=_;p.clearRect(0,0,ge,_e),_.page&&(_.page=Math.min(1,_.page+T/620));let G=ue(_.page),ce=1-G;ce>.01&&(p.globalAlpha=ce,p.font=C(ge<520?11.5:13),p.textAlign="center",p.textBaseline="top",m.forEach((ze,je)=>{let R=oe(),x=pe(je);_.shake[je]=Math.max(0,_.shake[je]-T/500),p.fillStyle=_.shake[je]>.02?w:"rgba(11,13,14,.22)",p.fillRect(x-R/2,xe(),R,1.5),p.fillStyle=_.shake[je]>.02?w:"#737a82",p.fillText(ze,x,xe()+9)}),p.globalAlpha=1);let te=ze=>!ze.go&&ze.at[0]==="b",Pe=ze=>te(ze)||ze.go&&ze.w>0&&ze.from[0]==="b";if(M.forEach(ze=>{Pe(ze)&&Ye(ze,T,G)}),G>.01){let ze=de(),je=Le(),R=ge/2-je/2,x=(_e-ze)/2+(1-G)*36;p.globalAlpha=G,p.fillStyle="rgba(11,13,14,.07)",p.fillRect(R+5,x+6,je,ze),p.fillStyle="#fff",p.fillRect(R,x,je,ze),p.strokeStyle="rgba(11,13,14,.22)",p.lineWidth=1,p.strokeRect(R+.5,x+.5,je-1,ze-1),p.fillStyle=w,p.textAlign="left",p.textBaseline="middle",p.font=C(ze*.034,600),p.fillText("Nox Security",R+je*.1,x+ze*.075),p.textAlign="right",p.font=C(ze*.1),p.fillText("Bericht",R+je*.9,x+ze*.185),p.fillStyle="rgba(11,13,14,.18)",p.fillRect(R+je*.1,x+ze*.25,je*.8,1);for(let B of _.lines)B.st===1&&(p.fillStyle=`rgba(229,56,59,${.25+.5*Math.abs(Math.sin(K/130+B.y*40))})`,p.fillRect(R+je*B.x,x+ze*B.y,je*B.w*(.3+.7*Math.abs(Math.sin(K/310+B.y*90))),Math.max(1.5,ze*.009)));p.globalAlpha=1}M.forEach(ze=>{ze.seen||Ye(ze,T,G),ze.seen=!1}),requestAnimationFrame(ye)}function Ye(K,T,Ne){K.seen=!0;{let ge,_e,G=!1;if(K.go)if(K.w>0)K.w-=T,[ge,_e]=Ae(K,K.from);else{K.t=Math.min(1,K.t+T/K.d);let x=Ae(K,K.from),B=Ae(K,K.go),Z=K.go[0]==="b"&&K.from[0]==="t",Q=ue(Math.min(1,K.t*1.25)),q=Z?j(K.t):ue(K.t);ge=x[0]+(B[0]-x[0])*Q,_e=x[1]+(B[1]-x[1])*q-Math.sin(K.t*Math.PI)*(K.lift||0),G=K.t<1,K.t>=1&&(K.go[0]==="b"&&(_.shake[K.go[1]]=1),K.at=K.go,K.go=null)}else[ge,_e]=Ae(K,K.at);let ce=ge+K.dx-b.x,te=_e+K.dy-b.y,Pe=ce*ce+te*te;if(Pe<1700){let x=Math.sqrt(Pe)||1,B=(41-x)*.22;K.dx+=ce/x*B,K.dy+=te/x*B}K.dx*=.9,K.dy*=.9;let ze=K.go||K.at,je=ze[0]==="p"?K.go?K.w>0?0:ue(Math.max(0,K.t*2-1)):1:0,R=Math.max(1.4,de()*.0105);p.fillStyle=G&&K.red?A:w,p.fillRect(ge+K.dx,_e+K.dy,D+(Le()*(ze[3]||0)+.6-D)*je,D+(R-D)*je)}}return requestAnimationFrame(ye),_}return async function(f){if(!document.getElementById("sx-css")){let de=document.createElement("style");de.id="sx-css",de.textContent=e,document.head.appendChild(de)}let g=matchMedia("(prefers-reduced-motion: reduce)").matches,v=f.domain,m=g?.35:1,p=async de=>{let Le;try{Le=await fetch(f.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(de)})}catch{throw new Error("Keine Verbindung zum Pr\xFCfdienst. Bitte die Internetverbindung pr\xFCfen und erneut versuchen.")}let Ae=await Le.json().catch(()=>({}));if(!Le.ok||!Ae.ok)throw new Error(Ae.message||"Die Pr\xFCfung ist gerade nicht erreichbar. Bitte sp\xE4ter erneut versuchen.");return Ae};f.host.innerHTML='<div class="sx"><div class="sx-g" aria-hidden="true"><canvas></canvas></div><div class="sx-h"><span data-c>Start</span></div><div class="sx-l" aria-hidden="true"><ol></ol></div></div>';let _=f.host.firstElementChild,M=_.querySelector("ol"),b=_.querySelector("[data-c]"),w=f.tool||f.source||"check",A=h(v,w),C=document.createElement("p");C.setAttribute("role","status"),C.style.cssText="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)",C.textContent=`${v} wird gepr\xFCft.`,_.append(C),_.scrollIntoView({block:"center",behavior:g?"auto":"smooth"});let P=null,S=null,y=p({step:"scan",domain:v,tool:w}).then(de=>P=de,de=>S=de),I=(de,Le,Ae)=>{let X=document.createElement("li");for(X.innerHTML=`<i>${n(de)}</i><b>${n(Le)}</b><em>${n(Ae)}</em>`,M.append(X);M.children.length>14;)M.firstElementChild.remove();return X},L=(de,Le)=>{de.classList.add("ok"),de.lastElementChild.textContent=Le};await Promise.race([document.fonts?.load("600 40px Inter")??0,l(400)]).catch(()=>0);let U=u(_.querySelector("canvas"),g,v,A.length,a(w)),V=[];await l(850*m);let D=async de=>{for(;V.length;){let[Le,Ae]=V.shift();L(Le,Ae&&P.facts?.[Ae]||"Antwort"),de&&await l(c(8,de))}};for(let de=0;de<A.length;de++){let[Le,Ae,X,j,ue]=A[de];if(b.textContent=`Abfrage ${de+1} von ${A.length}`,U.ask(Le),V.push([I(Ae,X,"l\xE4uft"),ue]),await l(j*c(.75,1.35)*m),S)break;if(P&&V.length>1){let Ee=V.pop();await D(0),V.push(Ee)}}if(!P&&!S)for(b.textContent="Warte auf Antworten";!P&&!S;)U.idle(),await l(c(160,420));if(await y,S){U.stop=!0,f.host.innerHTML="",f.onFail(S.message);return}await D(28);for(let de of(Array.isArray(P.facts?.extra)?P.facts.extra:[]).slice(0,6))L(I("Fund",String(de).slice(0,120),""),"notiert"),await l(c(160,340)*m);let O=P.facts?.rules||[],Y=O.length;U.plan(Y);let H=O.map((de,Le)=>Le).sort(()=>Math.random()-.5),ee=0,oe=0;b.textContent=`Abgleich 0 von ${Y}`,await l(620*m),await Promise.all(Array.from({length:4},async()=>{for(;oe<Y;){let de=H[oe++],Le=U.lines[de];Le.st=1;let Ae=I("Abgleich",O[de],"rechnet");await l((Math.random()<.2?c(700,1300):c(110,420))*m),U.set(de),L(Ae,"fertig"),b.textContent=`Abgleich ${++ee} von ${Y}`}})),await l(420*m),await l(500*m),b.textContent="Fertig",_.classList.add("end");let pe=w==="darkweb-scan",xe=document.createElement("form");xe.className="sx-m",xe.noValidate=!0,xe.dataset.own="",xe.innerHTML=`<h3>Ihr Bericht ist fertig.</h3><p>Wohin d\xFCrfen wir den Sicherheitsbericht f\xFCr <b>${n(P.domain)}</b> senden?</p><div class="sx-e capture"><input type="email" name="email" placeholder="${pe?`name@${n(P.domain)}`:"name@firma.ch"}" autocomplete="email" maxlength="254" aria-label="E-Mail-Adresse"><button class="btn btn--p" type="submit">Bericht als PDF senden</button></div>${pe?`<p class="sx-s sx-own">Bitte eine Adresse Ihrer Domain angeben. Der Abgleich mit Datenlecks und Infostealer-Protokollen l\xE4uft erst dann, und das Ergebnis geht nur an <b>${n(P.domain)}</b> selbst.</p>`:""}<p class="sx-err" role="alert" hidden></p><label class="sx-c"><input type="checkbox" name="optin"><span>Ja, senden Sie mir zu meinem Ergebnis f\xFCr ${n(P.domain)} in den n\xE4chsten zwei Wochen zwei kurze E-Mails mit den n\xE4chsten Schritten. Ich kann mich jederzeit mit einem Klick abmelden.<small>Freiwillig. Den Bericht erhalten Sie auch ohne H\xE4kchen.</small></span></label><p class="sx-s">Kostenlos, ohne Konto. Mehr in der <a href="/#datenschutz">Datenschutzerkl\xE4rung</a>.</p>`,C.textContent="Pr\xFCfung fertig. Bitte E-Mail-Adresse angeben.",_.append(xe),setTimeout(()=>{xe.email.focus({preventScroll:!0}),_.scrollIntoView({block:"center",behavior:g?"auto":"smooth"})},g?0:750),xe.addEventListener("submit",async de=>{de.preventDefault(),de.stopPropagation();let Le=xe.querySelector(".sx-err"),Ae=xe.querySelector("button"),X=xe.email.value.trim(),j=Ee=>{Le.textContent=Ee,Le.hidden=!1,Ae.disabled=!1,Ae.textContent="Bericht als PDF senden",xe.email.focus()};if(Le.hidden=!0,!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(X))return j("Bitte eine g\xFCltige E-Mail-Adresse eingeben.");if(pe){let Ee=X.split("@").pop().toLowerCase(),ye=String(P.domain).toLowerCase();if(Ee!==ye&&!Ee.endsWith("."+ye)&&!ye.endsWith("."+Ee))return j(`Bitte eine Adresse Ihrer Domain angeben, zum Beispiel name@${ye}.`)}Ae.disabled=!0,Ae.textContent="Wird gesendet";try{await p({step:"send",id:P.id,email:X,source:w,tips:xe.optin.checked})}catch(Ee){return j(Ee.message)}let ue=document.createElement("div");ue.className="sx-m",ue.setAttribute("role","status"),ue.innerHTML=`<span class="sx-ok" aria-hidden="true"></span><h3>Ihr Bericht ist unterwegs.</h3><p>Der Sicherheitsbericht f\xFCr <b>${n(P.domain)}</b> kommt als PDF an <b>${n(X)}</b>.</p><p class="sx-s">Nichts angekommen? Schauen Sie nach ein paar Minuten im Spam-Ordner nach.${xe.optin.checked?" F\xFCr die Tipps erhalten Sie eine zweite E-Mail mit einem Link zum Best\xE4tigen.":""}</p><button class="btn btn--g" type="button">Andere Domain pr\xFCfen</button>`,xe.replaceWith(ue),ue.querySelector("button").addEventListener("click",f.onAgain),f.onSent?.(X)})}})()});var Y1={};function D1(){if(tt.done)return`<div class="wrap"><div class="wz-q" style="margin-top:8px"><div class="eyebrow" style="justify-content:center;margin-bottom:16px">Ihre KI-Richtlinie</div><h2 class="h-m">Ihre Richtlinie ist bereit</h2><small>Haltung: ${dv[tt.a.haltung][0]} \xB7 geschrieben aus Ihren acht Antworten</small></div><div class="dview" data-doc="policy"></div><div style="margin-top:22px">${Vr("Vorlage, keine Rechtsberatung. Lassen Sie den Entwurf vor der Einf\xFChrung von einer Fachperson pr\xFCfen.")}</div></div>`;let n=ho[tt.i],e=tt.a[n.k],t=n.multi?e&&e.length:!!e,i=tt.i===ho.length-1,r;if(n.cards)r=`<div class="wz-cards${t?" has":""}">${n.cards.map(([a,o,c])=>`<button type="button" class="wz-card${e===a?" on":""}" data-wz="opt" data-v="${a}">${ct(c)}<span>\u2192 ${o}</span></button>`).join("")}</div>`;else if(n.post){let a=fv();tt.a.haltung||(tt.a.haltung=a),r=`<div class="wz-post">${Object.entries(dv).map(([o,[c,l]])=>`<button type="button" class="wz-row${tt.a.haltung===o?" on":""}" data-wz="opt" data-v="${o}"><b>${c}${o===a?' <span class="tag">Empfohlen</span>':""}</b><ul>${l.map(h=>`<li>${h}</li>`).join("")}</ul></button>`).join("")}</div>`}else r=`<div class="wz-rows${n.multi?" two":""}">${n.rows.map(([a,o,c])=>`<button type="button" class="wz-row${(n.multi?(e||[]).includes(a):e===a)?" on":""}" data-wz="opt" data-v="${a}"><span class="mk${n.multi?" box":""}">${n.multi?"":"\u2192"}</span><span>${o}${c?`<small>${c}</small>`:""}</span></button>`).join("")}</div>`;let s=n.post?`Wir empfehlen eine ${{offen:"offene",ausgewogen:"ausgewogene",streng:"strenge"}[fv()]} Haltung`:n.q;return`<div class="wrap"><div class="wz-top"><span>KI-Richtlinien-Paket</span><button class="wz-x" type="button" data-wz="close" aria-label="Schliessen">\u2715</button></div><div class="wz-meta"><span><b>Schritt ${tt.i+1}</b> von 8</span><span>noch etwa ${Math.max(1,Math.ceil((8-tt.i)*.4))} Min.</span></div><div class="wz-bar">${ho.map((a,o)=>`<i class="${o<=tt.i?"on":""}"></i>`).join("")}</div><div class="wz-q"><h2 class="h-m">${s}</h2>${n.multi?"<small>Mehrfachauswahl m\xF6glich.</small>":""}</div>${r}<div class="wz-foot"><p class="wz-hint">${n.hint}</p><div class="wz-nav"><button class="btn btn--g" type="button" data-wz="back" aria-label="Zur\xFCck"${tt.i?"":" disabled"}>\u2190</button><button class="btn btn--p" type="button" data-wz="next"${t||n.post?"":" disabled"}>${i?"Richtlinie erstellen":"Weiter"} ${en}</button></div></div></div>`}function k1(n){let e=n.dataset.doc,t=Ev(e),i=Fd(t),r=i.length;Av.set(e,[t,i]);let s=e==="policy"?`<label class="dv-org">Organisation<input type="text" data-org value="${bt(tt.org||"")}" placeholder="Name Ihrer Organisation" maxlength="60" autocomplete="organization"></label>`:"",a=Xs?`<div class="dv-acts"><button class="btn btn--p" type="button" data-save="${e}">PDF herunterladen</button>${e==="policy"?'<button class="btn btn--g" type="button" data-wz="restart">Neu beginnen</button>':""}</div>`:"",o=`<form class="dv-lock" data-unlock novalidate>${Mn("lock")}<h3>${r>1?`Noch ${r-1} ${r===2?"Seite":"Seiten"} und das PDF`:"Als PDF herunterladen"}</h3><p>Gesch\xE4ftliche E-Mail angeben, dann sehen Sie alles und laden das PDF herunter.</p><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail"><button class="btn btn--p" type="submit">Freischalten</button><span class="hint">Nur eine E-Mail. Keine Telefonnummer, kein Passwort.</span></form>`;n.innerHTML=`<div class="dv-bar"><div><b>${t.title}</b><small>${r} ${r===1?"Seite":"Seiten"} \xB7 A4 \xB7 PDF</small></div>${s}${a}</div><p class="form-msg dv-msg" hidden></p><div class="dv-pages">${Xs?i.map(c=>zd(c)).join(""):zd(i[0])+o}</div><p class="note gate-note" hidden>Vorschau: Die E-Mail-Adresse wird noch nirgends gespeichert. Die Anbindung folgt mit dem Konto-System.</p>`}function Jc(n){xt("[data-doc]",n).forEach(k1),xt("[data-cover]",n).forEach(e=>{e.firstChild||(e.innerHTML=Fd(Ev(e.dataset.cover))[0])}),T0(n)}function Qd(){let n=we("#wz");n&&(n.innerHTML=D1(),n.classList.toggle("full",tt.full&&!tt.done),document.body.style.overflow=tt.full&&!tt.done?"hidden":"",eh(n),Jc(n))}function L1(){if(tt.full){tt.full=!1,document.body.style.overflow="";let n=we("#wz");n&&n.classList.remove("full")}}function Or(n){xt('a[href^="#"]',n).forEach(e=>{let t=pi(e.getAttribute("href"));if(t=ef[t]||t,t==="start"||!Un[t]||Et(t))return;let i=Rv[t];if(i&&Et(i[0])){e.setAttribute("href","#"+i[0]),e.innerHTML=e.innerHTML.replace(/Demo buchen|Demo anfragen|Lieber eine Demo/,i[1]);return}let r=Ii(t),s=e.matches(".rcard, .tcard, .iitem, .cell");if(s&&!r&&!e.matches(".cell")){e.remove();return}if(!s&&e.matches(".more, .btn, .ulink")){e.remove();return}let a=document.createElement(s?"div":"span");if(a.className=e.className+" off"+(r?" soon":""),a.innerHTML=e.innerHTML,xt(".more",a).forEach(o=>o.remove()),r){let o=we(".tag",a),c=we("b",a);o?o.textContent="Bald":(e.matches(".iitem")&&c?c:a).insertAdjacentHTML("beforeend",' <span class="tag">Bald</span>')}e.replaceWith(a)})}function qs(n,e=!0){if(n=ef[n]||n,/^bericht\/(bestaetigen\/[A-Za-z0-9_-]{20,80}|abmelden\/[0-9a-f-]{36}\/[0-9a-f]{40})$/.test(n)?(Bs=n,n="bericht",Ws=""):n==="bericht"&&!Bs&&(n="check"),/^ergebnis\//.test(n)&&(n="ergebnis"),/^login\/[A-Za-z0-9_-]{20,}$/.test(n)&&(H1(n.slice(6)),n="login"),n==="login"&&Gr()||n==="konto"){if(Gr()){Br();return}n="login"}if(n==="blog"){location.href="/blog/";return}if(n==="pruefen"){location.href="/pruefen/";return}{let i=/^([^?]+)\?(.*)$/.exec(n);if(i){let r=new URLSearchParams(i[2]).get("d");r&&(Di=r.trim().replace(/^https?:\/\//,"").replace(/\/.*$/,"").slice(0,120)),n=ef[i[1]]||i[1]}}if(n!=="start"&&!Un[n]&&(n="start"),n!=="start"&&n!=="ergebnis"&&n!=="bericht"&&!Et(n)&&(n=z1(n)),n===Ws){let i=Di&&we(`[data-page="${n}"] [data-scanbox]`);i&&sf(i,Di),Di="",e&&scrollTo({top:0,behavior:qc?"auto":"smooth"});return}Ws=n,jc=performance.now()+800,($r||Wr.classList.contains("show"))&&mi();let t=n==="start"?Qc:pv.querySelector(`[data-page="${n}"]`);if(t||(t=document.createElement("div"),t.dataset.page=n,t.innerHTML=h1(Un[n](),n),Or(t),pv.appendChild(t)),xt("[data-page]").forEach(i=>i.hidden=i!==t),tf.hidden=N1.has(n),eh(t),L1(),n==="ki-richtlinie"?Qd():Jc(t),xt(".nav-links>*").forEach(i=>i.classList.toggle("cur",i.dataset.menu?An[n]===i.dataset.menu:i.getAttribute("href")==="#"+n)),$c){let i=we('select[name="plan"]',t);i&&(i.value=$c),$c=""}if(Di){let i=we("[data-scanbox]",t),r=we('input[name="domain"]',t);i?sf(i,Di):r&&(r.value=Di,r.form&&"steps"in r.form.dataset&&Pv(r.form)),Di=""}if(n==="bericht"&&Bs&&(Y0(t,Bs),Bs=Bs.replace(/\/.*$/,"/x")),n==="login"&&!$s&&!/^#login\/./.test(location.hash)){let i=Iv();i&&we("form[data-login]",t)&&Dv(we("[data-auth]",t),i.poll,i.email,i.started)}document.body.classList.toggle("is-auth",n==="login"),xt('a.btn[href="#login"]').forEach(i=>i.textContent=Gr()?"Dashboard":"Login"),l0("/#"+(n==="ergebnis"?"ergebnis":n)),e&&scrollTo(0,0),nf(t),nf(tf)}function Cv(n){mi();try{pi(location.hash)!==n&&history.pushState(null,"","#"+n)}catch{}qs(n)}function Pv(n){let e=we('[data-step="1"]',n),t=we('[data-step="2"]',n),i=(we("input",e).value||"").trim().replace(/^https?:\/\//,"").replace(/\/.*$/,"");i&&(e.hidden=!0,t.hidden=!1,Yc(n,2),we("[data-sum]",t).textContent=i,we("input",t).focus({preventScroll:!0}))}async function O1(n){let e=n.closest("[data-page]")?.dataset.page||"start",t=new FormData(n),i=[];for(let[a,o]of t.entries())!["email","msg","topic","hp"].includes(a)&&typeof o=="string"&&o.trim()&&i.push(`${a}: ${o.trim()}`);let r=t.get("topic")||{anfrage:"Anfrage",partner:"Partner werden"}[e]||`Formular \xAB${e}\xBB`,s=[t.get("msg")||"",...i].filter(Boolean).join(`
`)||"(ohne Nachricht)";Zs(n,!0,"Wird gesendet \u2026");try{await sr({action:"contact",email:n.email.value.trim(),topic:r,message:s,page:e,hp:t.get("hp")||""}),n.reset(),Ks(n,"Danke, das ist angekommen. Wir melden uns per E-Mail.")}catch(a){Ks(n,a.message,!0)}finally{Zs(n,!1)}}function Dv(n,e,t,i=Date.now()){try{localStorage.setItem("nox-poll",JSON.stringify({poll:e,email:t,started:i}))}catch{}n.innerHTML=`${Hs}<h1>Link ist unterwegs.</h1><p>Wir haben einen Link und einen Code an <b>${bt(t)}</b> geschickt. Zwei Wege, gleich gut:</p>
    <form class="form au-codeform" novalidate data-code><label>Code aus der E-Mail<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="7" placeholder="000000" required></label><button class="btn btn--p" type="submit" style="width:100%">Anmelden</button><p class="form-msg" hidden></p></form>
    <p class="au-or"><span>oder</span></p>
    <p class="au-wait"><i></i>Link auf dem Handy \xF6ffnen und best\xE4tigen. Diese Seite meldet Sie dann von selbst an.</p>
    <p class="au-alt"><button class="ulink" type="button" data-relogin>Andere E-Mail-Adresse verwenden</button></p>`;let r=we("form",n),s=r.code;s.addEventListener("input",()=>{s.value=s.value.replace(/\D/g,"").slice(0,6),s.value.length===6&&r.requestSubmit()}),r.addEventListener("submit",async o=>{if(o.preventDefault(),o.stopPropagation(),s.value.length!==6){s.focus();return}Zs(r,!0,"Wird gepr\xFCft \u2026");try{let c=await sr({action:"code",poll:e,code:s.value});rr(),rf(c.session),Br()}catch(c){Ks(r,c.code==="auth"?"Zu viele Versuche oder abgelaufen. Fordern Sie einen neuen Link an.":"Dieser Code stimmt nicht. Bitte noch einmal pr\xFCfen.",!0),s.select()}finally{Zs(r,!1)}},!0),we("[data-relogin]",n).addEventListener("click",()=>{rr(),n.closest("[data-page]").remove(),Ws=null,qs("login")}),setTimeout(()=>s.focus({preventScroll:!0}),50);let a=async()=>{if(Gr()){rr(),Br();return}if(Date.now()-i>16*6e4){rr(),we(".au-wait",n).textContent="Der Link ist abgelaufen. Fordern Sie einen neuen an.";return}try{let o=await sr({action:"poll",poll:e});if(o.session){rr(),rf(o.session),Br();return}}catch(o){if(o.code==="closed"){if(await new Promise(c=>setTimeout(c,1200)),rr(),Gr()){Br();return}n.innerHTML=`${Hs}<h1>Abgebrochen.</h1><p>Die Anmeldung wurde auf dem anderen Ger\xE4t abgebrochen oder dort abgeschlossen. Hier ist niemand angemeldet.</p><button class="btn btn--p" type="button" data-relogin>Neuen Link anfordern</button>`,we("[data-relogin]",n).addEventListener("click",()=>{n.closest("[data-page]").remove(),Ws=null,qs("login")});return}if(o.code==="auth"){Gr()&&(rr(),Br());return}}$s=setTimeout(a,document.hidden?6e3:2500)};clearTimeout($s),$s=setTimeout(a,2500)}async function V1(n){Zs(n,!0,"Link wird gesendet \u2026");try{let e=n.email.value.trim(),t=await sr({action:"login",email:e,hp:n.hp?.value||""});if(t.mail===!1||!t.poll){Ks(n,"Der Versand von Login-Links ist gerade gest\xF6rt. Bitte versuchen Sie es in K\xFCrze erneut.",!0);return}Dv(n.closest("[data-auth]"),t.poll,e)}catch(e){Ks(n,e.code==="rate"?"Zu viele Versuche in kurzer Zeit. Bitte in 10 Minuten erneut versuchen.":e.message,!0)}finally{Zs(n,!1)}}async function H1(n){try{history.replaceState(null,"","#login")}catch{}let e=()=>we('[data-page="login"] [data-auth]'),t;try{t=await sr({action:"peek",token:n})}catch{let a=e(),o=a&&we("form",a);o&&Ks(o,"Dieser Link ist abgelaufen oder wurde schon benutzt. Fordern Sie einfach einen neuen an.",!0);return}let i=e();if(!i)return;let r=async()=>{let a=await sr({action:"confirm",token:n,here:!0});rr(),rf(a.session),Br()};if(Iv()){try{await r()}catch{}return}i.innerHTML=t.waiting?`${Hs}<h1>Anmeldung best\xE4tigen</h1><p>F\xFCr <b>${bt(t.email)}</b> wartet eine Anmeldung auf <b>${bt(t.device||"einem anderen Ger\xE4t")}</b>. Best\xE4tigen Sie nur, wenn Sie das selbst gestartet haben.</p><div class="au-acts"><button class="btn btn--p" type="button" data-ok>Best\xE4tigen</button><button class="btn btn--g" type="button" data-no>Abbrechen</button></div><p class="au-alt"><button class="ulink" type="button" data-here>Stattdessen auf diesem Ger\xE4t anmelden</button></p><p class="form-msg" hidden></p>`:`${Hs}<h1>Anmelden</h1><p>Mit <b>${bt(t.email)}</b> bei Nox anmelden?</p><div class="au-acts"><button class="btn btn--p" type="button" data-here>Anmelden</button></div><p class="form-msg" hidden></p>`;let s=a=>{let o=we(".form-msg",i);o.textContent=a,o.hidden=!1,o.classList.add("bad")};we("[data-here]",i)?.addEventListener("click",async()=>{try{await r()}catch{s("Dieser Link ist abgelaufen. Fordern Sie einen neuen an.")}}),we("[data-no]",i)?.addEventListener("click",async()=>{try{await sr({action:"cancel",token:n})}catch{}i.innerHTML=`${Hs}<h1>Abgebrochen.</h1><p>Es wurde niemand angemeldet, und der Link ist jetzt ung\xFCltig.</p><a class="btn btn--g" href="#start">Zur Startseite</a>`}),we("[data-ok]",i)?.addEventListener("click",async a=>{a.currentTarget.disabled=!0;try{await sr({action:"confirm",token:n,here:!1}),i.innerHTML=`${Hs}<h1>Best\xE4tigt.</h1><p>Das andere Ger\xE4t \xF6ffnet jetzt das Dashboard. Sie k\xF6nnen dieses Fenster schliessen.</p>`}catch{s("Dieser Link ist abgelaufen. Starten Sie die Anmeldung neu.")}})}function sf(n,e){let t=we("form[data-scan]",n);t&&(t.domain.value=kv(e),t.domain.value?Lv(t):(n.scrollIntoView({block:"center",behavior:qc?"auto":"smooth"}),t.domain.focus({preventScroll:!0})))}function Lv(n){let e=n.closest("[data-scanbox]"),t=we(".sc-err",n),i=kv(n.domain.value),r=a=>{t.textContent=a,t.hidden=!1,n.domain.focus()};if(t.hidden=!0,!W1(i)){r("Bitte eine g\xFCltige Domain eingeben, zum Beispiel firma.ch.");return}n.domain.value=i,n.hidden=!0;let s=document.createElement("div");e.append(s),J0({host:s,domain:i,source:e.dataset.tool||(e.dataset.focus==="mail"?"mail-check":"check"),endpoint:G1,onFail:a=>{s.remove(),n.hidden=!1,r(a)},onAgain:()=>{e.innerHTML=th(),we("input",e).focus()},onSent:()=>{Xs=!0;try{localStorage.setItem("nox-lead","1")}catch{}eh()}})}function gv(n){if($r===n)return;$r=n,Nv(),Us.innerHTML=Z1[n](),Or(Us),Us.classList.remove("fadein"),Us.offsetWidth,Us.classList.add("fadein"),ar.classList.add("show"),ar.setAttribute("aria-hidden","false"),lf.classList.add("show"),En.classList.add("open");let e=innerHeight-En.getBoundingClientRect().bottom,t=Us.offsetHeight;ar.classList.toggle("tall",t>e),ar.style.height=Math.min(t,e)+"px",xt("[data-menu]",En).forEach(i=>{let r=i.dataset.menu===n;i.classList.toggle("on",r),i.setAttribute("aria-expanded",r)})}function mi(){$r=null,ar.style.height="0px",ar.classList.remove("show","tall"),ar.setAttribute("aria-hidden","true"),lf.classList.remove("show"),Wr.classList.remove("show"),En.classList.remove("open"),af.setAttribute("aria-expanded","false"),document.body.style.overflow="",xt("[data-menu]",En).forEach(n=>{n.classList.remove("on"),n.setAttribute("aria-expanded","false")})}var we,xt,mo,Xc,qc,Mn,en,of,Bn,ct,Kc,ev,or,uo,$t,h1,so,u1,Jn,d1,vv,tv,f1,p1,m1,Xd,g1,fi,Vs,ao,lt,Oe,Lt,lo,re,fo,Vr,bv,Zc,oo,v1,b1,Ur,Gs,po,Hr,di,nv,x1,co,iv,to,rv,_1,y1,Jd,sv,S1,w1,M1,av,E1,A1,xv,_v,ov,T1,R1,lv,yv,cv,hv,qd,C1,Kd,Zd,uv,P1,I1,Yd,Sv,wv,Mv,Un,ho,dv,tt,fv,Ev,Av,ef,N1,An,pv,Qc,tf,Ws,Di,$c,Xs,eh,Tv,nf,F1,Rv,z1,Bs,pi,B1,Yc,U1,mv,sr,Ks,Zs,Br,Gr,rf,$s,Iv,rr,Hs,G1,kv,W1,th,En,ar,Us,lf,Wr,af,$1,X1,Os,no,io,cf,q1,K1,Z1,$r,jd,jc,Nv,ro,ui,ir,zr,Fv=Se(()=>{jg();Qg();i0();c0();b0();Bd();X0();Gc();j0();Q0();document.head.insertAdjacentHTML("beforeend",`<style>${E0}${H0}</style>`);we=(n,e=document)=>e.querySelector(n),xt=(n,e=document)=>[...e.querySelectorAll(n)],mo=typeof window<"u"&&window.NOX_SHELL===!0,Xc=mo?"/img/":"img/",qc=matchMedia("(prefers-reduced-motion: reduce)").matches,Mn=n0,en='<span class="ar">\u2192</span>',of='<svg viewBox="0 0 97.7 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg>',Bn=(n,e)=>`<a class="more" href="#${n}">${e} ${en}</a>`,ct=(n,e="",t=!1)=>`<div class="ph photo${t?" dk":""}"><img src="${Xc}${n}.jpg" alt="${e}" loading="lazy" decoding="async"></div>`,Kc=["servers","cables","laptop","desk","binders","library","boardroom","report","vault","towers","devs","valley","corridor","stairs","rain","switch","antenna","pier","tunnel","notebook","archive","atrium","lake"],ev=["office1","office2","atrium","corridor","lake","valley","alps","rain","stairs","pier"],or=n=>{let e=7;for(let t of String(n))e=e*31+t.charCodeAt(0)>>>0;return e},uo=(n,e=0)=>Kc[(or(n)+e*5)%Kc.length],$t=n=>ct(ev[or(n)%ev.length]),h1=(n,e)=>{let t=new Set,i=0;return n.replace(/<img src="img\/([a-z0-9]+)\.jpg" alt="[^"]*"/g,(r,s)=>{if(!t.has(s))return t.add(s),r;let a=s;for(;t.has(a)&&i<80;)a=Kc[(or(e)+i++*7)%Kc.length];return t.add(a),`<img src="img/${a}.jpg" alt=""`})},so=Object.fromEntries(Wt.map(n=>[n.id,n])),u1=Object.fromEntries(hi.map(n=>[n.id,n])),Jn={};Wt.forEach(n=>n.subs.forEach(e=>Jn[e[0]]={p:n,f:e}));d1=Object.fromEntries(Pi.map(n=>[n[0],n])),vv=n=>so[n]?[so[n].icon,so[n].h,so[n].tag,n]:Jn[n]?[Jn[n].p.icon,Jn[n].f[1],Jn[n].f[3],n]:null,tv=(n,e,t=74)=>`<div class="ring" style="width:${t}px;height:${t}px;font-size:${t*.38}px"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" fill="none" stroke="#ececea" stroke-width="3"/><circle cx="18" cy="18" r="16" fill="none" stroke="#0b0d0e" stroke-width="3" stroke-dasharray="${n} 100" pathLength="100"/></svg>${e}</div>`,f1=[["Netzwerk",88],["Web-Anwendung",74],["E-Mail",61,"var(--warn)"],["DNS",92],["Verschl\xFCsselung",85],["Reputation",96]],p1=()=>`<div class="rows">${f1.map(([n,e,t])=>`<div class="row"><span>${n}</span><i style="--v:${e}%${t?`;--c:${t}`:""}"></i><b>${e}</b></div>`).join("")}</div>`,m1=[["h","HOCH","Veralteter VPN-Dienst erreichbar","vpn.arvenwerk.ch \xB7 bekannte Schwachstelle in der erkannten Version. Behebung: Update einspielen, Zugang einschr\xE4nken."],["m","MITTEL","DMARC-Richtlinie nicht durchgesetzt","arvenwerk.ch \xB7 Richtlinie steht auf \xABnone\xBB. Behebung: schrittweise auf \xABquarantine\xBB, dann \xABreject\xBB."],["m","MITTEL","TLS 1.0 noch aktiv","mail.arvenwerk.ch \xB7 veraltetes Protokoll wird angeboten. Behebung: TLS 1.0 und 1.1 abschalten."],["l","TIEF","security.txt fehlt","www.arvenwerk.ch \xB7 keine Kontaktstelle f\xFCr Sicherheitsmeldungen hinterlegt."]],Xd=(n,e)=>`<table class="mt"><tr>${n.map(t=>`<th>${t}</th>`).join("")}</tr>${e.map(t=>`<tr>${t.map(i=>`<td>${Array.isArray(i)?`<i class="dot" style="--c:var(--${i[0]})"></i>${i[1]}`:i}</td>`).join("")}</tr>`).join("")}</table>`,g1={rating:()=>`<h5>Sicherheits-Zusammenfassung</h5><div class="mcard grade">${tv(81,"B")}<div><b>812 <span style="color:var(--soft);font-weight:400">/ 1000</span></b><small>arvenwerk.ch \xB7 6 Kategorien</small></div></div><div class="mcard"><h6>Teilnoten nach Kategorie</h6>${p1()}</div>`,surface:()=>`<h5>Inventar \xB7 14 Hosts</h5><div class="mcard">${Xd(["Host","Typ","Befunde","Status"],[["www.arvenwerk.ch","Web",2,["ok","in Ordnung"]],["mail.arvenwerk.ch","Mail",1,["warn","pr\xFCfen"]],["vpn.arvenwerk.ch","Fernzugang",3,["accent","dringend"]],["alt.arvenwerk.ch","Web",5,["accent","vergessen?"]],["shop.arvenwerk.ch","Web",0,["ok","in Ordnung"]],["api.arvenwerk.ch","API",1,["warn","pr\xFCfen"]],["beispie1-ag.ch","Nachahmung",1,["accent","Marke"]]])}</div>`,vendor:()=>`<h5>Lieferanten nach Bedeutung</h5><div class="mcard"><h6>Note \xD7 Bedeutung f\xFCrs Gesch\xE4ft \xB7 29 Lieferanten</h6><div class="heat"><span class="h"></span><span class="h">KRITISCH</span><span class="h">WICHTIG</span><span class="h">STANDARD</span>${[["A",1,3,6,"rgba(31,157,87,.16)"],["B",2,4,5,"rgba(31,157,87,.08)"],["C",0,3,2,"rgba(224,161,27,.16)"],["D",1,0,1,"rgba(229,56,59,.14)"],["F",1,0,0,"rgba(229,56,59,.3)"]].map(([n,e,t,i,r])=>`<em>Note ${n}</em>${[e,t,i].map(s=>`<span style="background:${s?r:"var(--bg2)"}">${s||"\u2013"}</span>`).join("")}`).join("")}</div></div><div class="ev"><time>Heute</time><span><b>Zahlungsdienstleister</b> \xB7 Note D bei Bedeutung \xABkritisch\xBB</span></div>`,monitor:()=>'<h5>Verlauf \xB7 90 Tage</h5><div class="mcard"><h6>Punktzahl arvenwerk.ch</h6><svg class="spark" viewBox="0 0 300 84" preserveAspectRatio="none"><path d="M0 60 L30 58 60 62 90 44 120 46 150 40 165 66 180 64 210 38 240 30 270 26 300 22 V84 H0Z" fill="rgba(11,13,14,.05)"/><path d="M0 60 L30 58 60 62 90 44 120 46 150 40 165 66 180 64 210 38 240 30 270 26 300 22" fill="none" stroke="#0b0d0e" stroke-width="1.5" vector-effect="non-scaling-stroke"/><circle cx="165" cy="66" r="3.5" fill="#e5383b"/></svg></div><div><div class="ev"><time>Heute</time><span>Zertifikat von <b>shop.</b> l\xE4uft in 14 Tagen ab</span></div><div class="ev"><time>Gestern</time><span>Neuer Host entdeckt: <b>stage.arvenwerk.ch</b></span></div><div class="ev"><time>\u221231 T.</time><span style="color:var(--accent)">Note von B auf C gefallen</span></div></div>',report:()=>`<h5>Vollbericht \xB7 11 Befunde</h5><div class="mcard">${m1.map(([n,e,t])=>`<div class="ev" style="align-items:center"><span class="sev ${n}">${e}</span><span>${t}</span></div>`).join("")}</div><div class="mcard"><h6>N\xE4chster Schritt</h6><span style="color:var(--muted)">VPN-Dienst aktualisieren und Zugang auf bekannte Adressen beschr\xE4nken.</span></div>`,people:()=>`<h5>Genutzte KI-Dienste \xB7 14 erkannt</h5><div class="mcard">${Xd(["Dienst","Nutzer","Daten","Status"],[["KI-Chat (privates Konto)",38,"Kundendaten m\xF6glich",["accent","nicht freigegeben"]],["Code-Assistent",12,"Quellcode",["ok","freigegeben"]],["\xDCbersetzer-Erweiterung",21,"Dokumente",["warn","geduldet"]],["Transkriptions-App",6,"Gespr\xE4che",["accent","nicht freigegeben"]],["Bildgenerator",9,"keine",["ok","freigegeben"]]])}</div><div class="ev"><time>Heute</time><span>Hinweis an <b>38 Mitarbeitende</b>: freigegebene Alternative nutzen</span></div>`,trust:()=>`<h5>Trust Center \xB7 arvenwerk.ch</h5><div class="mcard grade">${tv(81,"B",60)}<div><b>812 <span style="color:var(--soft);font-weight:400">/ 1000</span></b><small>Aussenansicht, t\xE4glich gepr\xFCft</small></div></div><div class="mcard">${Xd(["Nachweis","G\xFCltig bis","Zugang"],[["Sicherheitsrichtlinie","laufend",["ok","\xF6ffentlich"]],["Testbericht 2026","11.2027",["warn","auf Anfrage"]],["Unterauftragnehmer-Liste","laufend",["ok","\xF6ffentlich"]],["Notfallplan","06.2027",["accent","mit NDA"]]])}</div><div class="ev"><time>Heute</time><span>Fragebogen eines <b>Grosskunden</b>: 84 von 96 Antworten vorgeschlagen</span></div>`,flow:()=>`<h5>Regeln \xB7 6 aktiv</h5><div class="mcard">${[["h","HOCH","Befund \u2192 Ticket an IT-Betrieb, Frist 3 Tage"],["m","MITTEL","Befund \u2192 Ticket, Frist 14 Tage"],["l","TIEF","Befund \u2192 Sammelbericht am Monatsende"]].map(([n,e,t])=>`<div class="ev" style="align-items:center"><span class="sev ${n}">${e}</span><span>${t}</span></div>`).join("")}</div><div class="mcard"><h6>Diese Woche</h6><div class="rows"><div class="row"><span>Zugewiesen</span><i style="--v:100%"></i><b>23</b></div><div class="row"><span>Behoben</span><i style="--v:74%;--c:var(--ok)"></i><b>17</b></div><div class="row"><span>Nachgepr\xFCft</span><i style="--v:65%;--c:var(--ok)"></i><b>15</b></div></div></div>`},fi=n=>`<div class="mock"><div class="mock-rail">${of.replace("<svg",'<svg class="ic lg"')}${Wt.map(e=>Mn(e.icon,"ic"+(e.id===n?" act":""))).join("")}</div><div class="mock-main"><div class="mock-top">Arvenwerk AG <small>arvenwerk.ch</small></div><div class="mock-body">${g1[n]()}</div></div></div>`,Vs=(...n)=>`<div class="sheets">${n.map(e=>`<img src="${Xc}bericht-${e}.webp" alt="" width="910" height="1287" loading="lazy" decoding="async">`).join("")}</div>`,ao='<div class="pm-ex">Beispielbericht \xB7 Arvenwerk AG ist eine erfundene Firma</div>',lt=({crumb:n,icon:e,eyebrow:t,kicker:i,h1:r,h1s:s,desc:a,acts:o=[["check","Kostenlos pr\xFCfen","p"],["demo","Demo buchen","g"]],pic:c,split:l,left:h,form:u=""})=>`
${n?`<div class="subbar"><div class="wrap">${n.map(d=>Array.isArray(d)?`<a href="#${d[0]}">${d[1]}</a><span>\u203A</span>`:`<b>${d}</b>`).join("")}<a class="more" href="#methodik">Methodik ${en}</a></div></div>`:""}
<section class="phero${l?" phs":""}${h?" phl":""}"><div class="wrap"><div class="phead">
  ${t?`<div class="pk">${e?Mn(e):'<i class="sq"></i>'}<b>${t}</b>${i?`<span>${i}</span>`:""}</div>`:""}
  <h1 class="h-l">${r}${s?` <span class="serif">${s}</span>`:""}</h1>${a?`<p class="lead">${a}</p>`:""}${u}
  ${o.length?`<div class="acts">${o.map(([d,f,g])=>`<a class="btn btn--${g}" href="#${d}">${f}</a>`).join("")}</div>`:""}
</div>${c?`<div class="pmedia reveal">${c}</div>`:""}</div></section>`,Oe=(n,e,t="")=>`<div class="shead reveal"><div><div class="eyebrow">${n}</div><h2 class="h-m">${e}</h2></div>${t?`<p>${t}</p>`:"<span></span>"}</div>`,Lt=(n,e=3)=>`<div class="grid3${e===2?" c2":e===4?" c4":""} reveal">${n.map(([t,i,r,s,a])=>`<${s?`a href="#${s}"`:"div"} class="cell">${Mn(t)}<h3>${i}</h3><p>${r}</p>${s?`<span class="more">${a||"Mehr erfahren"} ${en}</span>`:""}</${s?"a":"div"}>`).join("")}</div>`,lo=n=>`<div class="faq reveal">${n.map(([e,t])=>`<details><summary>${e}</summary><p>${t}</p></details>`).join("")}</div>`,re=(n,e="sec")=>`<section class="${e}"><div class="wrap">${n}</div></section>`,fo=n=>`<div class="adv-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${n.map((e,t)=>`<div class="reveal" style="--d:${t*.08}s"><h3><span>0${t+1}</span></h3><p style="font-size:17px;color:var(--ink)">${e}</p></div>`).join("")}</div>`,Vr=n=>`<p class="note">${n}</p>`,bv=n=>`<ul>${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,Zc='<input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="form-msg" hidden></p>',oo=(n="Gesch\xE4ftliche E-Mail")=>`<label>${n}<input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required></label>`,v1='<label>Domain<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required></label>',b1=(n,e,t,i)=>`<div class="gate locked" data-gate><div class="gate-in" inert>${i}</div><form class="gate-card" data-unlock novalidate>${Mn("lock")}<h3>${n}</h3><p>${e}</p><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail"><button class="btn btn--p" type="submit">${t}</button><span class="hint">Nur eine E-Mail. Keine Telefonnummer, kein Passwort.</span></form></div><p class="note gate-note" hidden>Vorschau: Die E-Mail-Adresse wird noch nirgends gespeichert. Die Anbindung folgt mit dem Konto-System.</p>`,Ur=()=>we(".strip",Qc).outerHTML.replace(' id="marq"',""),Gs=(n,e)=>`<div class="bcards">${n.map(([t,i,r],s)=>`<div class="bcard reveal" style="--d:${s*.08}s"><div class="bpic">${ct(uo(e,s))}<span class="chip">${Mn(t)}${i}</span></div><h3>${i}</h3><p>${r}</p></div>`).join("")}</div>`,po=n=>{let e=u1[n];return`<div class="scn reveal"><div class="scn-l">${ct(e.photo,"",!0)}<b>${e.name}</b></div><div class="scn-r"><p>${e.card}</p><div class="scn-f"><div><b>Anwendungsfall</b><span>${e.name}</span></div>${Bn(e.id,"L\xF6sung ansehen")}</div></div></div>`},Hr=(n,e,t,i,r)=>`<div class="caprow reveal"><div><h2 class="h-m">${n}${e?` <span>${e}</span>`:""}</h2>${t}${i}</div><div class="cappic">${r}</div></div>`,di=n=>`<div class="rcards">${n.map(([e,t,i,r,s],a)=>`<a class="rcard reveal" style="--d:${a%3*.08}s" href="#${e}"><div class="rpic">${ct(r)}</div><span class="tag">${t}</span><h3>${i}</h3><span class="more">${s||"\xD6ffnen"} ${en}</span></a>`).join("")}</div>`,nv=[["methodik","Methodik","So entsteht eine Note: Skala, Kategorien, Pr\xFCftiefe.","binders"],["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],["vorlagen","Vorlagen","NDA, Fragebogen und Meldeplan zum Herunterladen.","notebook"],["ki-richtlinie","Generator","In acht Fragen zur eigenen KI-Richtlinie.","laptop"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","library"],["leitfaden","Leitfaden","Ein Lieferanten-Programm Schritt f\xFCr Schritt aufbauen.","archive"],["check","Kostenlos","Der Sicherheitsbericht f\xFCr Ihre Domain, als PDF per E-Mail.","switch"]],x1=(n="")=>di([0,1,2].map(e=>nv[(or(n)+e*2)%nv.length])),co=(n="")=>re(Oe("Ressourcen",["Mehr dazu","Zum Weiterlesen","Als N\xE4chstes","Passend dazu"][or(n)%4])+x1(n),"sec rule"),iv=[["Stufe 1","\xD6ffentliche Quellen","DNS-Eintr\xE4ge, Zertifikats-Protokolle und andere frei zug\xE4ngliche Verzeichnisse. Es wird keine Anfrage an Ihre Systeme gestellt.","Ohne Freigabe"],["Stufe 2","Passive Pr\xFCfung","Gew\xF6hnliche Anfragen, wie sie auch ein Browser oder ein Mail-Server stellt. Grundlage der Gratis-Note.","Ohne Freigabe"],["Stufe 3","Aktive Erkennung","Gezielte Suche nach erreichbaren Diensten und bekannten Schwachstellen. Erst nach Inhaber-Nachweis der Domain. In Vorbereitung, Teil der begleiteten Pr\xFCfung.","In Vorbereitung"],["Stufe 4","Best\xE4tigung","Ein Verdacht wird belegt, ohne die L\xFCcke auszunutzen und ohne Daten abzurufen. Nur mit signierter Freigabe.","Signierte Freigabe"],["Stufe 5","Begleitete Pr\xFCfung","Vertiefte Pr\xFCfung zusammen mit Spezialistinnen und Spezialisten, nach Vertrag und in einem festen Zeitfenster.","Vertrag"]],to=n=>`<dl class="dl reveal">${n.map(([e,t,i,r])=>`<div><dt>${r?`<span class="mono" style="display:block;margin-bottom:4px">${r}</span>`:""}${e}</dt><dd>${t}</dd>${i?`<span class="tag">${i}</span>`:"<span></span>"}</div>`).join("")}</dl>`,rv=()=>`<div class="scale reveal">${[["A","900\u20131000","Sehr gut"],["B","800\u2013899","Gut"],["C","700\u2013799","Befriedigend"],["D","600\u2013699","Schwach"],["E","500\u2013599","Kritisch"],["F","0\u2013499","Akut"]].map(([n,e,t])=>`<div><b>${n}</b><span>${e}</span><small>${t}</small></div>`).join("")}</div>`,_1=Vr("Diese Seite ist eine Einordnung und keine Rechtsberatung. Welche Pflichten f\xFCr Ihr Unternehmen gelten, kl\xE4rt eine Fachperson."),y1=n=>lt({crumb:[["plattform","Plattform"],n.h],icon:n.icon,eyebrow:n.name,kicker:n.subs.slice(0,3).map(e=>e[1]).join(" \xB7 "),h1:n.h1,h1s:n.h1s,desc:n.desc,pic:$t(n.id)+fi(n.id)})+Ur()+re(Oe("Vorteile",`Drei Gr\xFCnde f\xFCr ${n.name}`,n.tag)+Gs(n.feats,n.id),"sec")+re(po(n.scn),"")+re('<div class="eyebrow reveal">Funktionen</div>'+n.subs.map((e,t)=>Hr(`${e[1]}.`,e[2],`<p>${e[3]}</p>`,Bn(e[0],"Mehr erfahren"),t%2?ct(uo(e[0])):$t(e[0])+fi(e[0]==="monitor"?"monitor":n.id))).join(""),"sec")+re(Oe("So l\xE4uft es ab",`So startet ${n.name}`)+fo(n.steps),"sec rule")+co(n.id)+re(Oe("H\xE4ufige Fragen",`Fragen zu ${n.name}`)+lo(n.faq),"sec rule"),Jd=["check","search","clock"],sv=["search","report","check","clock","layers","flag","shield","bell","monitor","users","lock"],S1=({p:n,f:e})=>{let t=Object.keys(Jn).indexOf(e[0])%3,i=fi(e[0]==="monitor"?"monitor":n.id),r=lt({crumb:[["plattform","Plattform"],[n.id,n.h],e[1]],icon:n.icon,eyebrow:n.name,kicker:e[1],h1:e[1],h1s:e[2],desc:e[3],split:t===1,pic:t===1||t===2?ct(uo(e[0],4)):$t(e[0])+i}),s=re(t===0?Oe("Was Sie davon haben",`${e[1]} in drei Punkten`)+Gs(e[4].map((a,o)=>[Jd[o],a,""]),e[0]):t===1?`<div class="nsplit reveal"><div class="npic">${$t(e[0])}${i}</div><div><div class="eyebrow">Im Alltag</div><ol class="nlist">${e[4].map((a,o)=>`<li><span>0${o+1}</span>${a}</li>`).join("")}</ol></div></div>`:Oe("Auf einen Blick",`Das leistet ${e[1]}`)+Lt(e[4].map((a,o)=>[Jd[o],a,""])),"sec");return r+(t===1?"":Ur())+s+(t===0?re(Oe("Ablauf",`Mit ${n.name} in drei Schritten`)+fo(n.steps),"sec rule"):t===2?re(po(n.scn),""):"")+re(Oe(`Mehr in ${n.name}`,[`Was ${n.name} sonst noch kann`,`Weitere Funktionen von ${n.name}`,`Auch in ${n.name}`][t])+Lt(n.subs.filter(a=>a[0]!==e[0]&&Et(a[0])).slice(0,6).map(a=>[sv[Object.keys(Jn).indexOf(a[0])%sv.length],a[1],a[2],a[0]])),"sec rule")},w1=n=>lt({crumb:[["loesungen","L\xF6sungen"],n.name],eyebrow:n.name,kicker:"Branche",h1:n.h1,h1s:n.h1s,desc:n.desc,pic:ct(n.photo,n.name)})+Ur()+re(Oe("Ausgangslage",`${n.name}: wo es hakt`)+Gs(n.pains,n.id),"sec")+re(po(n.id),"")+re('<div class="eyebrow reveal">So hilft Nox</div>'+Hr("So hilft Nox",`im Bereich ${n.name}.`,bv(n.helps),Bn("beispielbericht","Bericht-Vorschau ansehen"),$t(n.id)+fi(n.rel[0])),"sec")+re(Oe("Passende Module",`Der Einstieg f\xFCr ${n.name}`)+Lt(n.rel.map(vv)),"sec rule")+co(n.id),M1=([n,e,t,i,r])=>lt({crumb:[["ressourcen","Ressourcen"],"Compliance",e],eyebrow:"Compliance",kicker:t,h1:e,h1s:or(n)%2?"und was Nox dazu beitr\xE4gt.":"und wo Nox Arbeit abnimmt.",desc:i,split:or(n)%3===0,pic:ct(["binders","archive","library","notebook","report","desk"][or(n)%6],"")})+re(Oe("So hilft Nox",`Drei Beitr\xE4ge zu ${e}`)+Lt(r.map((s,a)=>[["report","search","shield"][a],s,""]))+`<div style="margin-top:28px">${_1}</div>`,"sec")+re('<div class="eyebrow reveal">Im Produkt</div>'+Hr(`${e} belegen,`,"nicht nur ausf\xFCllen.","<p>Frageb\xF6gen, Nachweise und Befunde liegen an einem Ort. So l\xE4sst sich zeigen, was bereits erf\xFCllt ist und wo noch etwas fehlt.</p>",Bn("fragebogen","Fragebogen-Automatisierung"),$t(n)+fi("vendor")),"sec")+re(Oe("Passende Funktionen",`Damit arbeiten Sie bei ${e}`)+Lt(["fragebogen","sicherheitsprofil","programm"].map(vv)),"sec rule")+re(Oe("Weitere Rahmenwerke",`Neben ${e}`)+Lt(tr.filter(s=>s[0]!==n&&Et(s[0])).slice(0,8).map(s=>["flag",s[1],s[2],s[0]]),4),"sec rule"),av=(n,e,t="")=>{let i='<input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail">';return n==="email"?`<form class="pform${t}" novalidate><div class="capture">${i}<button class="btn btn--p" type="submit">${e} ${en}</button></div><span class="hint">Kostenlos. Nur eine E-Mail n\xF6tig.</span>${Zc}</form>`:n!=="search"&&t===""?`<div class="scanbox" data-scanbox>${th()}</div>`:n!=="search"?`<form class="pform${t}" novalidate data-scan-jump><div class="capture"><input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required aria-label="Domain"><button class="btn btn--p" type="submit">${e} ${en}</button></div><span class="hint">Der Bericht kommt als PDF per E-Mail. Kostenlos, ohne Konto.</span></form>`:`<form class="pform${t}" novalidate data-steps><div class="fstep" data-step="1"><div class="capture">${n==="search"?'<input type="text" name="q" placeholder="Anbieter oder Domain" required aria-label="Anbieter oder Domain">':'<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required aria-label="Domain">'}<button class="btn btn--p" type="submit">${e} ${en}</button></div><span class="hint">Kostenlos. Gepr\xFCft werden nur \xF6ffentlich sichtbare Daten.</span></div><div class="fstep" data-step="2" hidden><span class="psum">Schritt 2 von 2 \xB7 <b data-sum></b> \xB7 <button class="flink" type="button" data-stepback>\xE4ndern</button></span><div class="capture">${i}<button class="btn btn--p" type="submit">Ergebnis anfordern ${en}</button></div><span class="hint">Wohin d\xFCrfen wir das Ergebnis senden? Nur eine E-Mail, kein Passwort.</span></div><input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="form-msg" hidden></p></form>`},E1={check:["Ihr Bericht,","von aussen gepr\xFCft."],"mail-check":["Lassen sich E-Mails","in Ihrem Namen f\xE4lschen?"],webscan:["Welche Software l\xE4uft","auf Ihrer Website?"],"flaechen-scan":["Welche Hosts geh\xF6ren","zu Ihrer Domain?"],"darkweb-scan":["Tauchen Konten Ihrer Domain","in Datenlecks auf?"],"pqc-check":["Ist Ihre Domain bereit","f\xFCr Post-Quanten-Verschl\xFCsselung?"],sicherheitsberichte:["Wie steht Ihr Anbieter","von aussen da?"]},A1={"ki-richtlinie":"Generator",check:"Note",vorlagen:"Vorlagen",sicherheitsberichte:"Bericht","mail-check":"Check","pqc-check":"Check","darkweb-scan":"Abgleich"},xv=n=>Pi.filter(e=>e[0]!==n&&Fr(e[0])).sort((e,t)=>Ii(e[0])-Ii(t[0])),_v=n=>`<div class="tlgrid">${n.map((e,t)=>{let i=Ii(e[0]);return`<${i?"div":`a href="#${e[0]}"`} class="tlcard reveal${i?" soon":""}" style="--d:${t%3*.06}s"><div class="tl-in"><span class="tk">${A1[e[0]]||"Scanner"}</span><h3>${e[1]}</h3><p>${e[2]}</p></div><div class="tl-foot">${i?"<span>Bald verf\xFCgbar</span>":`<span class="more">Tool \xF6ffnen ${en}</span>`}</div></${i?"div":"a"}>`}).join("")}</div>`,ov={"mail-check":"Die Grundpr\xFCfung und dazu der E-Mail-Schutz im Detail: SPF, DKIM, DMARC und MTA-STS. Nur \xF6ffentliche DNS-Eintr\xE4ge.",webscan:"Die Grundpr\xFCfung und dazu mehrere Seiten Ihrer Website: Software, Versionen, Dritt-Anbieter. Nur, was jeder Besucher sieht.","flaechen-scan":"Die Grundpr\xFCfung und dazu Zertifikatsregister und DNS: Welche Hosts geh\xF6ren zu Ihrer Domain? Ohne Portscan.","darkweb-scan":"Die Grundpr\xFCfung und dazu der Abgleich mit bekannten Datenlecks und Infostealer-Protokollen. Weitergegeben wird nur der Domainname.","pqc-check":"Die Grundpr\xFCfung und dazu ein TLS-Verbindungsaufbau wie von einem Browser: TLS-Versionen, Zertifikat und Post-Quanten-Schl\xFCsselaustausch."},T1=(n,e="")=>[[n==="search"?"Anbieter eingeben":"Domain eingeben",n==="search"?"Der Name oder die Domain des Anbieters gen\xFCgt.":"Die Hauptdomain gen\xFCgt, zum Beispiel firma.ch. Kein Konto, keine Installation."],["Nox pr\xFCft",ov[e]||"Website, Verschl\xFCsselung, E-Mail-Schutz und DNS. Nur \xF6ffentlich Sichtbares, nichts greift in Ihre Systeme ein."],["E-Mail angeben",e==="darkweb-scan"?"An diese Adresse geht der Bericht. Sie muss zu Ihrer Domain geh\xF6ren. Auf der Website wird kein Ergebnis angezeigt.":"An diese Adresse geht der Bericht. Auf der Website wird kein Ergebnis angezeigt."],["Bericht lesen",ov[e]?"Sie erhalten ein PDF mit Note, Teilnoten, jedem Befund samt Massnahme und dem Zusatzabschnitt zum Thema dieses Tools.":"Sie erhalten ein PDF mit Note, Teilnoten und jedem Befund samt Massnahme."]],R1={"mail-check":[["Was enth\xE4lt der Bericht?","Die Note mit allen Befunden der Grundpr\xFCfung und den Zusatzabschnitt \xABE-Mail-Schutz\xBB: SPF vollst\xE4ndig aufgel\xF6st, DMARC, DKIM mit Schl\xFCssell\xE4nge, MTA-STS und TLS-Berichte. Dazu das Urteil, ob sich Ihre Absenderadresse f\xE4lschen l\xE4sst."],["Was sind die DNS-Eintr\xE4ge zum Kopieren?","Zu jedem offenen Punkt nennt der Bericht den fertigen Eintrag mit Name, Typ und Wert. Sie oder Ihr Anbieter tragen ihn im DNS ein."],["Findet der Check jeden DKIM-Schl\xFCssel?","Nein. DKIM-Schl\xFCssel liegen unter frei w\xE4hlbaren Namen. Nox pr\xFCft die g\xE4ngigen. Fehlt Ihr Schl\xFCssel im Bericht, kann er unter einem eigenen Namen liegen."],["Greift die Pr\xFCfung in den Mailverkehr ein?","Nein. Gelesen werden nur \xF6ffentliche DNS-Eintr\xE4ge. Es wird keine E-Mail in Ihrem Namen versendet."]],webscan:[["Was pr\xFCft der Website-Scanner?","Er ruft die Startseite und einige verlinkte Unterseiten auf, so wie ein Besucher. Aus Antwort und Quelltext erkennt er die eingesetzte Software mit Version, eingebundene Dritt-Anbieter, Cookies und Formulare."],["Woher stammen die Angaben zu Schwachstellen?","Aus \xF6ffentlichen Verzeichnissen: OSV.dev f\xFCr bekannte Schwachstellen und endoflife.date f\xFCr das Support-Ende. Ein Eintrag dort heisst nicht, dass die L\xFCcke bei Ihnen ausnutzbar ist. Er zeigt, dass ein Update f\xE4llig ist."],["Was pr\xFCft er nicht?","Er sucht nicht nach versteckten Dateien, f\xFCllt keine Formulare aus und meldet sich nirgends an. Ports werden nicht gescannt. Was hinter einem Login liegt, bleibt unber\xFChrt."],["Was steht im Gratis-Bericht, was im Report?","Gratis erhalten Sie die Note, alle Befunde der Grundpr\xFCfung und den Zusatzabschnitt \xABWebsite\xBB mit erkannter Software, Support-Ende und der Anzahl bekannter Schwachstellen. Der Report nennt jede Schwachstelle einzeln mit Einstufung."]],"flaechen-scan":[["Woher kennt Nox meine Subdomains?","Aus \xF6ffentlichen Zertifikatsregistern und aus dem DNS. Jedes ausgestellte Zertifikat wird \xF6ffentlich protokolliert, mit dem Namen des Hosts. Dazu fragt Nox g\xE4ngige Namen wie www, mail oder shop im DNS ab."],["Werden Ports gescannt?","Nein. Nox ruft jeden gefundenen Host nur wie ein Browser \xFCber HTTP und HTTPS auf. Eine Suche nach weiteren Diensten geh\xF6rt zur begleiteten Pr\xFCfung. Sie ist in Vorbereitung und setzt den Inhaber-Nachweis voraus."],["Was ist ein verwaister Eintrag?","Ein DNS-Eintrag, der auf einen Dienst zeigt, den es nicht mehr gibt. Wer den Dienst neu registriert, kann unter Ihrem Namen Inhalte ausliefern. Solche Eintr\xE4ge sollten Sie l\xF6schen."],["Warum nur f\xFCnf Hosts?","Die kostenlose Pr\xFCfung zeigt die Anzahl und die ersten f\xFCnf Hosts. Die vollst\xE4ndige Liste mit allen Befunden steht im Report."],["Findet der Scan wirklich alles?","Nein. Ein Host ohne Zertifikat und mit ungew\xF6hnlichem Namen bleibt von aussen unsichtbar. Der Scan zeigt, was \xF6ffentliche Quellen hergeben. Das ist dieselbe Sicht, die auch Angreifer haben."]],"darkweb-scan":[["Durchsucht Nox das Darknet?","Nein. Nox gleicht Ihre Domain mit Datenbanken ab, die bekannte Datenlecks und Protokolle von Infostealer-Schadsoftware auswerten. Quellen sind Hudson Rock und Have I Been Pwned. Weitergegeben wird dabei nur der Domainname."],["Was genau erfahre ich?","Auf wie vielen von Schadsoftware ausgelesenen Ger\xE4ten Zugangsdaten Ihrer Domain gespeichert waren und ob Ihr eigener Dienst in einem bekannten Datenleck auftaucht. Sie erhalten Anzahlen und Daten. Passw\xF6rter und einzelne Adressen zeigen wir nie."],["Warum brauche ich eine Adresse meiner Domain?","Angaben zu Datenlecks geh\xF6ren nur dem Inhaber. Deshalb senden wir diesen Bericht ausschliesslich an eine E-Mail-Adresse derselben Domain. Adressen von Freemail-Anbietern nehmen wir daf\xFCr nicht an."],["Was tun, wenn Konten betroffen sind?","Passw\xF6rter der betroffenen Dienste \xE4ndern, offene Sitzungen abmelden und eine zweite Anmeldestufe einschalten. Bei Infostealer-Funden sollte das betroffene Ger\xE4t neu aufgesetzt werden. Im Report pr\xFCfen wir nach dem Inhaber-Nachweis die Postf\xE4cher, die Sie uns nennen, einzeln gegen bekannte Datenlecks."],["Ist ein Ergebnis ohne Funde eine Entwarnung?","Nein. Es heisst nur, dass die ausgewerteten Quellen nichts zu Ihrer Domain enthalten. Nicht jedes Datenleck wird bekannt."]],"pqc-check":[["Was ist Post-Quanten-Schl\xFCsselaustausch?","Ein Verfahren, das den Sitzungsschl\xFCssel so aushandelt, dass ihn auch ein k\xFCnftiger Quantencomputer nicht berechnen kann. Verbreitet ist X25519MLKEM768: Es kombiniert das bew\xE4hrte X25519 mit dem neuen ML-KEM. Aktuelle Browser bieten es bereits an."],["Warum ist das heute schon wichtig?","Wer verschl\xFCsselten Verkehr heute aufzeichnet, kann ihn sp\xE4ter entschl\xFCsseln, sobald leistungsf\xE4hige Quantencomputer verf\xFCgbar sind. Das betrifft Daten, die lange vertraulich bleiben m\xFCssen."],["Wie pr\xFCft Nox das?","Nox beginnt eine TLS-Verbindung auf Port 443 und bietet dabei nur Post-Quanten-Verfahren an. Antwortet Ihr Server mit einem dieser Verfahren, unterst\xFCtzt er es. Inhalte werden dabei nicht \xFCbertragen."],["Ist mein Zertifikat dann auch quantensicher?","Nein. Der Schl\xFCsselaustausch sch\xFCtzt die Vertraulichkeit. Zertifikate mit Post-Quanten-Signaturen sind im \xF6ffentlichen Web noch nicht \xFCblich. Der Bericht ordnet Ihr Zertifikat deshalb nur ein."],["Mein Server unterst\xFCtzt es nicht. Was nun?","Meist gen\xFCgt ein Update von Webserver und TLS-Bibliothek oder ein vorgeschalteter Dienst, der das Verfahren anbietet. Der Bericht nennt die passende Massnahme."]]},lv={"mail-check":[2,4,5],webscan:[3,1,5],"flaechen-scan":[1,2,5],"darkweb-scan":[2,1,3],"pqc-check":[4,1,2]},yv=(n,e=lv[n[0]]?$t(n[0])+ao+Vs(...lv[n[0]]):"")=>{let[t,i]=E1[n[0]]||[n[1],""],r=xv(n[0]).slice(0,3),s=R1[n[0]];return lt({crumb:[["tools","Tools"],n[1]],icon:n[7],eyebrow:n[1],kicker:"Kostenloses Tool",h1:t,h1s:i,desc:n[3]||n[2],acts:[],form:av(n[4],n[5]).replace("data-scanbox",`data-scanbox data-tool="${n[0]}"`),pic:e})+re(`<div class="how reveal"><div><div class="eyebrow">So funktioniert es</div><h2 class="h-m">Von der Eingabe zum Bericht</h2></div><div class="how-steps">${T1(n[4],n[0]).map(([a,o],c)=>`<div><h3><span>0${c+1}</span>${a}</h3><p>${o}</p></div>`).join("")}</div></div>`,"sec rule")+re(Oe("Bericht","Das erhalten Sie")+Lt(n[6].map((a,o)=>[Jd[o],a,""])),"sec rule")+(s?re(Oe("Fragen","Was gepr\xFCft wird und was nicht")+lo(s),"sec rule"):"")+re(`<div class="how reveal" style="align-items:center"><div><div class="eyebrow">${n[1]}</div><h2 class="h-m">Jetzt pr\xFCfen. Kostenlos.</h2></div><div>${av(n[4],n[5]," left")}</div></div>`,"sec rule")+(r.length?re(Oe("Weitere Tools","Kostenlos ausprobieren")+_v(r),"sec rule"):"")},cv=(n,e)=>`<div class="fpage"><div class="fcard reveal">${n}</div><div class="fside reveal" style="--d:.08s">${e}</div></div>`,hv=n=>`<ul class="ticks">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,qd=n=>`<ul class="klist">${n.map(([e,t])=>`<li><b>${e}</b><span>${t}</span></li>`).join("")}</ul>`,C1="1. Januar 2027",Kd=(n,e,t="")=>lt({eyebrow:"Rechtliches",h1:n,desc:`Stand: ${C1}`,acts:[]})+re(`${t?Vr(t):""}<div class="prose">${e.map(([i,r])=>`<h2>${i}</h2>${r.trimStart().startsWith("<")?r:`<p>${r}</p>`}`).join("")}</div>`,"sec rule"),Zd=[{id:"check",n:"Check",tag:"Kostenlos",d:"Der erste Blick: Note und alle Befunde der Grundpr\xFCfung f\xFCr eine Domain, als PDF.",m:"CHF 0",per:"ohne Konto",li:["Sicherheitsnote A bis F mit Punktzahl","Teilnoten in sechs Kategorien","Alle Befunde der Grundpr\xFCfung als PDF","Gratis-Tools mit Zusatzabschnitt zum Thema"],to:"check",cta:"Domain pr\xFCfen",stat:"Verf\xFCgbar"},{id:"report",n:"Report",tag:"Empfohlener Einstieg",hl:1,d:"Der Vollbericht \xFCber sieben Bereiche: jeder Befund mit Massnahme, geordnet nach Dringlichkeit.",m:"CHF 290",per:"einmalig pro Domain",li:["Sieben Bereiche, von E-Mail-Schutz bis Datenlecks","Alle Hosts Ihrer Angriffsfl\xE4che","Fertige DNS-Eintr\xE4ge zum Kopieren","Software mit Support-Ende und Schwachstellen","PDF und eine Nachpr\xFCfung inklusive"],cta:"Report anfragen",stat:"Pilot, auf Anfrage"},{id:"start",n:"Monitor Start",tag:"Abo",d:"Die \xDCberwachung f\xFCr Ihre Domain: t\xE4glich gepr\xFCft, Alarm per E-Mail, sobald sich etwas Wichtiges \xE4ndert.",m:"CHF 79",y:"CHF 66",per:"pro Monat",pery:"pro Monat \xB7 CHF 790 im Jahr",li:["T\xE4gliche Neupr\xFCfung aller sieben Bereiche","Alarm bei neuen Hosts, Zertifikaten, DNS-\xC4nderungen und Datenlecks","Monatsbericht als PDF, Verlauf der Note","Alles per E-Mail, noch ohne Kundenkonto"],cta:"Monitor anfragen",stat:"Pilot, auf Anfrage"},{id:"plus",n:"Monitor Plus",tag:"Abo",d:"Die eigene Domain und die wichtigsten Lieferanten unter Beobachtung.",m:"CHF 190",y:"CHF 158",per:"pro Monat",pery:"pro Monat \xB7 CHF 1'900 im Jahr",li:["Alles aus Monitor Start","Bis zu 10 Lieferanten-Domains","T\xE4gliche Grundpr\xFCfung je Lieferant","Alarm bei Notenwechsel"],cta:"Monitor anfragen",stat:"Pilot, auf Anfrage"}],uv=[{id:"programm",n:"Lieferanten-Programm",tag:"Im Aufbau, auf Anfrage",d:"F\xFCr Firmen, die viele Lieferanten steuern: Register, Einstufung, Frageb\xF6gen und Berichte an die Gesch\xE4ftsleitung.",m:"ab CHF 6'000",per:"pro Jahr, nach Umfang",li:["25 bis 50 Lieferanten, mehr nach Absprache","Einstufung nach Bedeutung f\xFCrs Gesch\xE4ft","Frageb\xF6gen und Nachweise an einem Ort","Einf\xFChrung gemeinsam mit Ihnen"],cta:"Gespr\xE4ch anfragen"},{id:"pruefung",n:"Begleitete Pr\xFCfung",tag:"In Vorbereitung",d:"Die vertiefte, aktive Pr\xFCfung: mit signierter Freigabe, festem Zeitfenster und Abschlussbericht.",m:"ab CHF 1'500",per:"einmalig, nach Umfang",li:["Nur nach Inhaber-Nachweis der Domain","Signierte Freigabe mit Umfang und Zeitfenster","Aktive Erkennung offener Dienste und Schwachstellen","Befunde von einer Fachperson gegengepr\xFCft","Abschlussbericht mit Massnahmen"],cta:"Vormerken"}],P1=[["Sicherheitsnote A bis F mit Punktzahl",1,1,1,1],["Teilnoten in sechs Kategorien",1,1,1,1],["Befunde der Grundpr\xFCfung mit Massnahme",1,1,1,1],["Bericht als PDF",1,1,1,1],["E-Mail-Schutz mit fertigen DNS-Eintr\xE4gen","im Gratis-Tool",1,1,1],["Verschl\xFCsselung und Post-Quanten","im Gratis-Tool",1,1,1],["Angriffsfl\xE4che: Hosts und Subdomains","Anzahl und f\xFCnf Hosts","alle","alle","alle"],["Alle Hosts, Software und bekannte Schwachstellen",0,1,1,1],["Datenlecks: ausgelesene Ger\xE4te und bekannte Lecks","im Gratis-Tool",1,1,1],["Datenlecks je Postfach, nach Inhaber-Nachweis",0,1,1,1],["Doppelg\xE4nger-Domains",0,1,1,1],["Massnahmen nach Dringlichkeit geordnet",1,1,1,1],["Nachpr\xFCfung",0,"eine","t\xE4glich","t\xE4glich"],["Alarme per E-Mail",0,0,1,1],["Monatsbericht als PDF",0,0,1,1],["Verlauf der Note",0,0,1,1],["Lieferanten-Domains \xFCberwachen",0,0,0,"bis 10"],["Trust Center",0,0,0,"folgt"]],I1=[["Signierte Freigabe und Protokoll","Aktive Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe. Jede Anfrage wird in einem verketteten Protokoll festgehalten.","Gebaut"],["KI-Richtlinien-Generator und Vorlagen","Richtlinie aus acht Antworten, dazu Vorlagen als PDF.","Gebaut"],["Schnell-Check und Gratis-Tools","Die Grundpr\xFCfung von DNS, E-Mail-Schutz, HTTPS und Headern, dazu Tools f\xFCr E-Mail-Schutz, Angriffsfl\xE4che, Website, Post-Quanten und Datenlecks. Der Bericht kommt als PDF per E-Mail.","Gebaut"],["Vollbericht","Sieben Bereiche, jeder Befund mit Massnahme, als PDF.","Gebaut"],["\xDCberwachung","T\xE4gliche Neupr\xFCfung mit Alarm per E-Mail bei \xC4nderungen. Noch ohne Kundenkonto.","Gebaut, im Pilot"],["Begleitete Pr\xFCfung","Aktive Erkennung offener Dienste und Schwachstellen, nur mit Inhaber-Nachweis und signierter Freigabe.","In Vorbereitung"],["Lieferanten-Register und Frageb\xF6gen","Lieferanten erfassen, einstufen und befragen.","Geplant"],["Trust Center und Schatten-KI","Nachweise bereitstellen, genutzte KI-Dienste sehen.","Geplant"]],Yd=(n="Benachrichtigen")=>`<form class="form" novalidate>${oo()}<button class="btn btn--p" type="submit">${n}</button>${Zc}</form>`,Sv=[["ki-richtlinie","Generator","KI-Richtlinie","In acht Fragen zur eigenen Richtlinie, mit Leitfaden und Einf\xFChrungsplan.","policy","Erstellen"],...Object.entries(Ja).map(([n,e])=>["vorlage-"+n,"Kostenlos",e.title,e.teaser,n,"Ansehen"])],wv=n=>`<div class="tgrid">${n.map(([e,t,i,r,s,a],o)=>`<a class="tcard reveal" style="--d:${o%4*.06}s" href="#${e}"><div class="sheet" data-cover="${s}"></div><span class="tag">${t}</span><h3>${i}</h3><p>${r}</p><span class="more">${a} ${en}</span></a>`).join("")}</div>`,Mv={phero:lt,sec:re,shead:Oe,photo:ct,ic:Mn,esc:bt,ar:en},Un={plattform:()=>lt({eyebrow:"Plattform",h1:"Eine Plattform.",h1s:"F\xFCnf Blickwinkel auf Ihr Risiko.",desc:"Nox verbindet Lieferanten, Angriffsfl\xE4che, Mitarbeitende, Vertrauensnachweise und Automatisierung. Alles beruht auf derselben Datengrundlage und derselben Skala.",pic:$t("plattform")+ao+Vs(2,1,3)})+Ur()+re(Oe("Produkte","Was zur Plattform geh\xF6rt")+Lt([...Wt.map(n=>[n.icon,n.h,n.tag,n.id]),["rating","Sicherheits-Ratings","Die Note von A bis F, auf der alles aufbaut.","ratings"]]),"sec")+re(Oe("Engine","Darunter arbeitet Vesper","Vesper ist die Pr\xFCf-Engine von Nox. Sie sammelt, was \xF6ffentlich sichtbar ist, ordnet es ein und rechnet daraus die Note.")+Lt([["search","Signale sammeln","DNS, Zertifikate, Hosts, Software und E-Mail-Schutz, aus \xF6ffentlichen Quellen."],["layers","Einordnen","Jeder Fund wird einem Host, einer Kategorie und einer Stufe zugeordnet."],["rating","Gewichten","Dieselben Gewichte f\xFCr alle. Daraus entsteht die Note von A bis F."],["report","Belegen","Zu jedem Punktabzug geh\xF6rt ein Nachweis, den Sie nachpr\xFCfen k\xF6nnen."]],4),"sec rule")+re(po("finanz"),"")+re(Oe("Grunds\xE4tze","Eine Datengrundlage, vier Grunds\xE4tze")+fo(["Einheitlich: eine Skala f\xFCr Ihre Domain und Ihre Lieferanten.","Laufend: die \xDCberwachung meldet, was sich \xE4ndert.","Umsetzbar: jeder Befund nennt den n\xE4chsten Schritt.","Messbar: der Verlauf zeigt, ob es besser wird."]),"sec rule")+re(Oe("Pr\xFCftiefe","F\xFCnf Stufen, klare Grenzen","Je tiefer die Pr\xFCfung, desto mehr Zustimmung braucht sie. Nox erkennt und belegt L\xFCcken. Ausgenutzt wird nichts.")+to(iv.map(([n,e,t,i])=>[e,t,i,n])),"sec rule")+re('<div class="eyebrow reveal">Freigabe</div>'+Hr("Aktive Pr\xFCfungen","nur mit Unterschrift.",`<p>Bevor Nox aktiv pr\xFCft, liegt eine signierte Freigabe vor. Sie ist an Ihre Domain gebunden und l\xE4sst sich nicht nachtr\xE4glich \xE4ndern.</p>${bv(["Umfang, Stufe und Zeitfenster sind festgelegt","Kryptografisch signiert und \xFCberpr\xFCfbar","Jede Anfrage steht in einem manipulationssicheren Protokoll"])}`,Bn("sicherheit","Sicherheit bei Nox"),ct("vault","Gesicherte T\xFCr in einem Technikraum")),"sec rule")+co("r1"),berichte:()=>lt({crumb:[["plattform","Plattform"],"Berichte"],icon:"report",eyebrow:"Berichte",kicker:"F\xFCr Gesch\xE4ftsleitung, IT und Pr\xFCfer",h1:"Vom Befund",h1s:"zur Behebung.",desc:"Der Vollbericht zeigt alle Befunde, ordnet sie nach Risiko und sagt, was als N\xE4chstes zu tun ist. Verst\xE4ndlich f\xFCr die Gesch\xE4ftsleitung, genau genug f\xFCr die IT.",pic:$t("berichte")+ao+Vs(4,2,3)})+Ur()+re(Oe("Vorteile","Ein Bericht, drei Lesergruppen")+Gs([["report","Beleg je Befund","Was wurde wo gesehen, und warum ist es ein Risiko? Jeder Eintrag l\xE4sst sich nachpr\xFCfen."],["check","Reihenfolge nach Risiko","Zuerst, was am meisten bringt. Mit einem klaren Schritt zur Behebung."],["shield","Als PDF","Zusammenfassung f\xFCr die Gesch\xE4ftsleitung, Details f\xFCr die IT, Nachweis f\xFCr Versicherung und Pr\xFCfer."]],"berichte"),"sec")+re(Oe("Ansehen","Sehen, was Sie erhalten")+di([["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Bericht zum Durchbl\xE4ttern.","report"],["programm","Lieferanten","Portfolio-Berichte f\xFCr Ihr Lieferanten-Programm.","boardroom"],["methodik","Methodik","So werden Befunde gewichtet.","binders"]]),"sec rule"),ratings:()=>lt({crumb:[["plattform","Plattform"],"Sicherheits-Ratings"],icon:"rating",eyebrow:"Sicherheits-Ratings",kicker:"A bis F \xB7 sechs Kategorien \xB7 0 bis 1000 Punkte",h1:"Eine Note,",h1s:"die man nachrechnen kann.",desc:"Das Nox-Rating fasst zusammen, wie eine Organisation von aussen dasteht. Sechs Kategorien, eine Skala von A bis F, jeder Punkt mit Beleg.",pic:$t("ratings")+ao+Vs(2,1,3)})+Ur()+re(Oe("Skala","Von A bis F","Die Punktzahl reicht von 0 bis 1000. Jede Note deckt einen festen Bereich ab.")+rv(),"sec")+re(Oe("Vorteile","Warum eine Note hilft")+Gs([["rating","Sechs Kategorien","Website-Sicherheit, Verschl\xFCsselung, E-Mail, DNS, Offenlegung und Software. Jede erh\xE4lt eine eigene Teilnote."],["search","Nachvollziehbar","Hinter jedem Punktabzug steht ein Befund mit Nachweis. Keine Blackbox."],["layers","Vergleichbar","Dieselbe Methodik f\xFCr Ihre Domain, Ihre Lieferanten und Ihre Kunden."]],"ratings"),"sec rule")+re(Oe("Umfang","Was in die Note z\xE4hlt")+Lt([["check","Z\xE4hlt","Die Grundpr\xFCfung: Zertifikat und Verschl\xFCsselung, E-Mail-Schutz, DNS, Web-Header, Cookies und verratene Software-Versionen. Alles von aussen sichtbar."],["eye","Z\xE4hlt nicht","Interne Systeme, Gr\xF6sse und Branche des Unternehmens und alles, was nur mit Zugriff sichtbar w\xE4re. Befunde aus Angriffsfl\xE4che, Datenlecks und Doppelg\xE4nger-Domains stehen im Report, \xE4ndern die Note aber nicht."]],2),"sec rule")+re(Oe("Fairness","So bleibt die Note fair")+Lt([["rating","Gleiche Gewichte","F\xFCr jede Organisation gelten dieselben Kategorien und Gewichte."],["report","Beleg je Abzug","Kein Punktabzug ohne Befund, den Sie selbst nachpr\xFCfen k\xF6nnen."],["mail","Einspruch m\xF6glich","Stimmt ein Befund nicht, wird er nachgepr\xFCft und bei Bedarf korrigiert."]]),"sec rule")+co("r2"),services:()=>lt({crumb:[["plattform","Plattform"],"Services"],eyebrow:"Services",h1:"Wenn es mehr braucht",h1s:"als eine Plattform.",desc:"Manche Aufgaben brauchen Menschen. Nox arbeitet daf\xFCr mit Spezialistinnen und Spezialisten zusammen.",acts:[["kontakt","Anfrage stellen","p"]],pic:ct("boardroom","Besprechungsraum")})+re(Lt([["shield","Begleitete Pr\xFCfung","Vertiefte Sicherheitspr\xFCfung mit signierter Freigabe, festem Zeitfenster und Abschlussbericht."],["layers","Einf\xFChrung","Wir richten Inventar, Lieferanten-Portfolio und Regeln gemeinsam mit Ihnen ein."],["vendor","Lieferantenpr\xFCfung im Auftrag","Wir \xFCbernehmen die Bewertung Ihrer wichtigsten Dienstleister und berichten das Ergebnis."]]),"sec"),"release-notes":()=>lt({crumb:[["plattform","Plattform"],"Release Notes"],eyebrow:"Release Notes",h1:"Was gebaut ist.",h1s:"Und was als N\xE4chstes kommt.",desc:"Nox ist im Aufbau. Hier steht offen, was fertig ist, woran gearbeitet wird und was geplant ist.",acts:[]})+re(to([["Signierte Freigabe und Protokoll","Aktive Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe. Jede Anfrage wird in einem verketteten Protokoll festgehalten.","Gebaut"],["Schnell-Check","Pr\xFCfung von DNS, E-Mail-Schutz, HTTPS und Headern. Der Bericht mit Note und Massnahmen kommt als PDF per E-Mail.","Gebaut"],["Vollbericht","Alle Befunde mit Beleg und Behebung, als PDF.","In Arbeit"],["Lieferanten-Portfolio","Lieferanten erfassen, einstufen und \xFCberwachen.","Geplant"],["Trust Center und Fragebogen-KI","Nachweise bereitstellen und Frageb\xF6gen schneller beantworten.","Geplant"],["Schatten-KI-\xDCberwachung","\xDCbersicht der genutzten KI-Dienste samt Richtlinie.","Geplant"],["Integrationen","Anbindung an Ticket-Systeme, Chat und SIEM.","Geplant"]]),""),touren:()=>lt({crumb:[["plattform","Plattform"],"Touren"],eyebrow:"Touren",h1:"Nox ansehen,",h1s:"ohne Termin.",desc:"Klicken Sie sich durch die Produkte. Gef\xFChrte Touren folgen; bis dahin zeigt jede Produktseite, wie es aussieht.",acts:[["demo","Lieber eine Demo","p"]]})+re(di(Wt.map(n=>[n.id,n.name,n.tag,n.bg,"Ansehen"])),""),loesungen:()=>lt({eyebrow:"L\xF6sungen",h1:"F\xFCr Ihre Branche.",h1s:"F\xFCr Ihre Fragen.",desc:"Jede Organisation hat eine Aussenseite. Was daran wichtig ist, h\xE4ngt davon ab, was Sie tun und wer danach fragt.",pic:ct("towers","B\xFCrot\xFCrme in der D\xE4mmerung")})+re(Oe("Schwerpunkt","KI sicher einsetzen")+di([["ki-sicherheit","KI-Sicherheitszentrum","Schatten-KI erkennen, Regeln setzen, Lieferanten pr\xFCfen.","laptop"],["leitfaden","Leitfaden","Lieferanten-Risiko von Grund auf: in sechs Kapiteln.","library"],["ki-richtlinie","Tool","KI-Richtlinie in f\xFCnf Minuten erstellen.","desk"]]),"sec")+re(Oe("Branchen","Wo Nox eingesetzt wird")+di(hi.map(n=>[n.id,"Branche",n.name+": "+n.short,n.photo,"L\xF6sung ansehen"])),"sec rule"),"ki-sicherheit":()=>lt({crumb:[["loesungen","L\xF6sungen"],"KI-Sicherheitszentrum"],icon:"users",eyebrow:"KI-Sicherheitszentrum",kicker:"Schatten-KI \xB7 Richtlinien \xB7 Lieferanten",h1:"KI nutzen,",h1s:"ohne die Kontrolle abzugeben.",desc:"Mitarbeitende nutzen KI-Dienste l\xE4ngst. Die Frage ist, ob Sie wissen welche, mit welchen Daten, und ob Ihre Lieferanten es genauso halten.",acts:[["ki-richtlinie","KI-Richtlinie erstellen","p"],["demo","Demo buchen","g"]],pic:$t("ki")+fi("people")})+Ur()+re(Oe("Drei Schritte","Von der \xDCbersicht zur Regel")+Gs([["search","Schatten-KI erkennen","Welche KI-Dienste sind im Einsatz, von wem, und mit welchen Daten?"],["flag","Regeln setzen","Eine Richtlinie in klarer Sprache, der Mitarbeitende zustimmen."],["vendor","Lieferanten pr\xFCfen","Wie gehen Ihre Dienstleister mit KI und Ihren Daten um?"]],"ki"),"sec")+re('<div class="eyebrow reveal">Funktionen</div>'+["schatten-ki","richtlinien","hinweise","ki-pruefung"].map((n,e)=>{let t=Jn[n].f;return Hr(`${t[1]}.`,t[2],`<p>${t[3]}</p>`,Bn(n,"Mehr erfahren"),e%2?ct(uo(n)):$t(n)+fi(Jn[n].p.id))}).join(""),"sec")+re(Oe("Kostenloses Tool","Sofort loslegen")+di([["ki-richtlinie","Tool","KI-Richtlinien-Generator: eine Richtlinie in f\xFCnf Minuten.","desk"],["vorlagen","Vorlagen","Vorlagen f\xFCr Richtlinien und Frageb\xF6gen.","binders"],["glossar","Glossar","Was Schatten-KI bedeutet, kurz erkl\xE4rt.","library"]]),"sec rule"),leitfaden:()=>lt({crumb:[["loesungen","L\xF6sungen"],"Leitfaden Lieferanten-Risiko"],eyebrow:"Leitfaden",h1:"Lieferanten-Risiko,",h1s:"von Grund auf.",desc:"Sechs Kapitel, die zeigen, wie man ein Lieferanten-Programm aufbaut: vom ersten Register bis zum Bericht an die Gesch\xE4ftsleitung.",pic:ct("library","B\xFCcherregale in einem Lesesaal")})+re(Lt([["search","1 \xB7 Grundlagen","Was Lieferanten-Risiko ist und warum Kunden und Aufsicht danach fragen.","glossar","Zum Glossar"],["layers","2 \xB7 Erfassen","Ein vollst\xE4ndiges Register ist der Anfang von allem.","onboarding"],["flag","3 \xB7 Einstufen","Nicht jeder Lieferant ist gleich wichtig. So stufen Sie ein.","bewertungen"],["mail","4 \xB7 Befragen","Frageb\xF6gen gezielt einsetzen und Antworten gegenpr\xFCfen.","fragebogen"],["monitor","5 \xB7 \xDCberwachen","Eine Pr\xFCfung ist eine Momentaufnahme. \xDCberwachung schliesst die L\xFCcke.","monitor"],["report","6 \xB7 Berichten","Was die Gesch\xE4ftsleitung wissen muss, auf einer Seite.","programm"]]),"sec")+co("r3"),preise:()=>{let n=`<div class="price">${Zd.map(e=>`<div class="plan${e.hl?" hl":""}"><span class="tag">${e.tag}</span><h3>${e.n}</h3><p>${e.d}</p><div><div class="amt"${e.y?` data-m="${e.m}" data-y="${e.y}"`:""}>${e.m}</div><div class="per"${e.y?` data-m="${e.per}" data-y="${e.pery}"`:""}>${e.per}</div></div><ul>${e.li.map(t=>`<li>${t}</li>`).join("")}</ul><a class="btn btn--${e.hl?"g":"p"}" href="#${e.to||"anfrage"}"${e.to?"":` data-plan="${e.id}"`}>${e.cta}</a><span class="pstat">${e.stat}</span></div>`).join("")}</div>
      <div class="xplans">${uv.map(e=>`<div class="xplan reveal"><div><span class="tag">${e.tag}</span><h3>${e.n}</h3><p>${e.d}</p><div class="amt">${e.m}</div><div class="per">${e.per}</div><a class="btn btn--p" href="#anfrage" data-plan="${e.id}">${e.cta}</a></div>${hv(e.li)}</div>`).join("")}</div>
      <div class="pilot reveal"><div><b>Pilotprogramm: Die ersten zehn Kunden zahlen die H\xE4lfte.</b><p>Im Gegenzug bitten wir um eine ehrliche R\xFCckmeldung und, wenn Sie zufrieden sind, um eine Referenz.</p></div><a class="btn btn--p" href="#anfrage" data-plan="report">Pilotplatz anfragen</a></div>
      <div style="margin-top:22px">${Vr("Preise in CHF. Nox ist nicht mehrwertsteuerpflichtig, es wird keine MWST erhoben. Bestellungen laufen vorerst \xFCber eine Anfrage; verbindlich wird es erst mit unserer Best\xE4tigung. Alle Pr\xFCfungen in Check, Report und Monitor sind passiv. Berichte und Alarme kommen per E-Mail, ein Kundenkonto gibt es noch nicht.")}</div>`;return lt({eyebrow:"Preise",h1:"Gratis starten.",h1s:"Zahlen, wenn es sich lohnt.",desc:"Der Schnell-Check f\xFCr Ihre Domain kostet nichts. Den Vollbericht kaufen Sie einmal, die \xDCberwachung l\xE4uft im Abo.",acts:[],form:'<div class="bill" role="group" aria-label="Zahlweise"><button type="button" class="on" data-bill="m">Monatlich</button><button type="button" data-bill="y">J\xE4hrlich <small>2 Monate geschenkt</small></button></div>'})+re(Et("preise-sperre")?b1("Preise ansehen","Gesch\xE4ftliche E-Mail angeben und alle Pl\xE4ne mit Preisen sofort sehen.","Preise freischalten",n):n,"sec--form")+re(Oe("Auswahl","Welches Angebot passt?")+Lt([["rating","Sie wollen wissen, wo Sie stehen","Der Check liefert Note, Teilnoten und alle Befunde der Grundpr\xFCfung als PDF per E-Mail. Kostenlos, ohne Konto.","check","Domain pr\xFCfen"],["report","Sie m\xFCssen etwas vorlegen","Der Report pr\xFCft sieben Bereiche, nennt zu jedem Befund die Massnahme und ordnet nach Dringlichkeit: f\xFCr Kunden, Versicherung oder Gesch\xE4ftsleitung.","anfrage","Report anfragen"],["bell","Sie wollen nichts verpassen","Monitor pr\xFCft t\xE4glich und meldet per E-Mail, was sich \xE4ndert, bei Ihnen und bei Ihren Lieferanten.","anfrage","Monitor anfragen"]]),"sec rule")+re(Oe("Vergleich","Was in welchem Angebot steckt")+`<div class="cmpw reveal"><table class="cmp"><thead><tr><th></th>${Zd.map(e=>`<th>${e.n}</th>`).join("")}</tr></thead><tbody>${P1.map(([e,...t])=>`<tr><td>${e}</td>${t.map(i=>`<td${i?"":' class="no"'}>${i===1?Mn("check"):i||"\u2013"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`,"sec rule")+re(Oe("Ablauf","Von der Anfrage zum Ergebnis")+fo(["Anfrage stellen: Angebot w\xE4hlen, Domain und E-Mail angeben.","Domain best\xE4tigen: Mit einem DNS-Eintrag weisen Sie nach, dass die Domain Ihnen geh\xF6rt. N\xF6tig f\xFCr Angaben zu einzelnen Postf\xE4chern.","Nox pr\xFCft von aussen, passiv und im vereinbarten Umfang.","Ergebnis: der Vollbericht als PDF per E-Mail, bei Monitor dazu die Alarme."]),"sec rule")+re(Oe("Fragen zu den Preisen","Kurz beantwortet")+lo([["Warum ist der Check gratis?","Weil die Note auf \xF6ffentlich sichtbaren Daten beruht und Ihnen zeigen soll, ob sich ein genauerer Blick lohnt."],["Was unterscheidet Check und Report?","Der Check umfasst die Grundpr\xFCfung mit Note und kommt als PDF per E-Mail. Der Report geht tiefer und deckt sieben Bereiche ab: die Grundpr\xFCfung, den E-Mail-Schutz mit fertigen DNS-Eintr\xE4gen, alle Hosts Ihrer Angriffsfl\xE4che, die Software Ihrer Website mit Support-Ende und bekannten Schwachstellen, Verschl\xFCsselung und Post-Quanten, Datenlecks und Doppelg\xE4nger-Domains."],["Pr\xFCft der Report offene Ports?","Nein. Alle Pr\xFCfungen in Check, Report und Monitor sind passiv: \xF6ffentliches DNS, Aufrufe wie von einem Browser und \xF6ffentliche Register. Eine aktive Erkennung offener Dienste geh\xF6rt zur begleiteten Pr\xFCfung. Sie ist in Vorbereitung."],["Monitor Start oder Monitor Plus?","Start \xFCberwacht Ihre eigene Domain in allen sieben Bereichen. Plus nimmt bis zu zehn Lieferanten-Domains dazu, mit t\xE4glicher Grundpr\xFCfung und Alarm bei Notenwechsel. Das Trust Center folgt sp\xE4ter und ist noch nicht enthalten."],["Wie erhalte ich Alarme und Berichte?","Per E-Mail. Ein Kundenkonto gibt es noch nicht. Ein Alarm kommt, sobald sich etwas \xE4ndert: ein neuer Host, ein ablaufendes Zertifikat, eine andere Note, ein ge\xE4nderter E-Mail-Schutz, ein neuer Datenleck-Fund oder eine neue Doppelg\xE4nger-Domain."],["Was ist das Pilotprogramm?","Die ersten zehn Kunden zahlen die H\xE4lfte des Listenpreises. Daf\xFCr bitten wir um eine ehrliche R\xFCckmeldung und, wenn Sie zufrieden sind, um eine Referenz."],["Kann ich schon bestellen?","Report und Monitor laufen im Pilot. Sie stellen eine Anfrage, wir melden uns pers\xF6nlich und best\xE4tigen Umfang und Preis. Verbindlich wird es erst mit unserer Best\xE4tigung."],["Kann ich monatlich k\xFCndigen?","Die Vertragsbedingungen werden mit dem Start der \xDCberwachung festgelegt und vor Vertragsschluss offengelegt."]]),"sec rule")},anfrage:()=>lt({crumb:[["preise","Preise"],"Anfrage"],eyebrow:"Anfrage",h1:"Angebot w\xE4hlen,",h1s:"Domain angeben.",desc:"Eine Anfrage ist unverbindlich und kostet nichts.",acts:[]})+re(cv(`<form class="form" novalidate><label>Angebot<select name="plan">${[...Zd.slice(1),...uv].map(n=>`<option value="${n.id}">${n.n} \xB7 ${n.m}${n.y?" pro Monat":""}</option>`).join("")}</select></label>${v1}${oo()}<label>Was sollen wir wissen? <span class="hint">optional</span><textarea name="msg"></textarea></label><button class="btn btn--p" type="submit">Anfrage senden</button><span class="hint">Nur Domain und E-Mail. Keine Telefonnummer, keine Zahlungsdaten.</span>${Zc}</form>`,`<div class="eyebrow">So geht es weiter</div>${qd([["Report","Sie nennen die Domain. Der Vollbericht kommt als PDF per E-Mail."],["Monitor","Die \xDCberwachung l\xE4uft im Pilot. Wir melden uns pers\xF6nlich und richten sie mit Ihnen ein. Alarme kommen per E-Mail."],["Programm","Ein Gespr\xE4ch \xFCber Umfang, Lieferanten und Einf\xFChrung."],["Pilotpreis","Die ersten zehn Kunden zahlen die H\xE4lfte."]])}`),"sec--form"),ressourcen:()=>lt({eyebrow:"Ressourcen",h1:"E-Books, Berichte",h1s:"und mehr.",desc:"Leitf\xE4den, Vorlagen und Hintergr\xFCnde zu Cybersicherheit und Lieferanten-Risiko.",acts:[]})+re(di([["methodik","Methodik","So entsteht eine Nox-Note: Skala, Kategorien, Pr\xFCftiefe.","binders"],["beispielbericht","Bericht","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],["leitfaden","Leitfaden","Lieferanten-Risiko von Grund auf, in sechs Kapiteln.","library"],["ki-sicherheit","KI","KI sicher einsetzen: Schatten-KI, Regeln, Lieferanten.","laptop"],["vorlagen","Vorlagen","Frageb\xF6gen und Richtlinien zum Anpassen.","desk"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","boardroom"]]),"")+re(Oe("Compliance","Rahmenwerke im \xDCberblick")+Lt(tr.filter(n=>Et(n[0])).map(n=>["flag",n[1],n[2],n[0]]),4),"sec rule"),blog:()=>lt({crumb:[["ressourcen","Ressourcen"],"Blog"],eyebrow:"Blog",h1:"Hintergr\xFCnde",h1s:"und Anleitungen.",desc:"Aktuelle Themen der Cybersicherheit, verst\xE4ndlich erkl\xE4rt. Die ersten Beitr\xE4ge sind in Arbeit.",acts:[]})+re(di([["blog","In Arbeit","Was eine Sicherheitsnote aussagt und was nicht","report","Folgt"],["blog","In Arbeit","DMARC in f\xFCnf Schritten durchsetzen","servers","Folgt"],["blog","In Arbeit","Lieferanten pr\xFCfen ohne Fragebogen-Flut","port","Folgt"],["blog","In Arbeit","Schatten-KI: Was Mitarbeitende wirklich nutzen","laptop","Folgt"],["blog","In Arbeit","NIS2 und die Lieferkette: Was Schweizer Zulieferer wissen m\xFCssen","cnc","Folgt"],["blog","In Arbeit","Ein Trust Center in einem Nachmittag aufsetzen","desk","Folgt"]]),"")+re(Oe("Auf dem Laufenden bleiben","Neue Beitr\xE4ge per E-Mail")+Yd("Abonnieren"),"sec rule"),labs:()=>lt({crumb:[["ressourcen","Ressourcen"],"Labs"],eyebrow:"Nox Labs",h1:"Auswertungen",h1s:"und Sicherheitsforschung.",desc:"Was sich aus vielen Aussenansichten lernen l\xE4sst. Die ersten Auswertungen sind in Arbeit.",acts:[],pic:ct("servers","Gang zwischen Serverschr\xE4nken")})+re(di([["labs","In Arbeit","Wie gut sind Schweizer KMU-Domains gegen gef\xE4lschte Absender gesch\xFCtzt?","cables","Folgt"],["labs","In Arbeit","Vergessene Subdomains: eine Auswertung","vault","Folgt"],["labs","In Arbeit","Post-Quanten-Verschl\xFCsselung im DACH-Raum: Stand der Umstellung","devs","Folgt"]]),"sec"),glossar:()=>lt({crumb:[["ressourcen","Ressourcen"],"Glossar"],eyebrow:"Glossar",h1:"Begriffe,",h1s:"kurz erkl\xE4rt.",desc:"Die wichtigsten W\xF6rter aus einem Nox-Bericht.",acts:[]})+re(to(Jg),""),events:()=>lt({crumb:[["ressourcen","Ressourcen"],"Events"],eyebrow:"Events",h1:"Webinare",h1s:"und Veranstaltungen.",desc:"Das erste Nox-Webinar ist in Planung: die eigene Aussenansicht in 30 Minuten verstehen. Der Termin folgt.",acts:[],pic:ct("stage","Leere B\xFChne mit Stuhlreihen")})+re(Oe("Vormerken","Wir melden uns, sobald der Termin steht")+Yd("Vormerken"),"sec"),methodik:()=>lt({crumb:[["ressourcen","Ressourcen"],"Methodik"],eyebrow:"Methodik",h1:"So entsteht",h1s:"eine Nox-Note.",desc:"Eine Note ist nur so viel wert wie ihre Herleitung. Deshalb legen wir offen, was gepr\xFCft wird, wie gewichtet wird und wo die Grenzen liegen.",acts:[]})+re(Oe("Skala","Von A bis F","Die Punktzahl reicht von 0 bis 1000. Jede Note deckt einen festen Bereich ab.")+rv()+`<div style="margin-top:22px">${Vr("Skala und Gewichtung sind ein Entwurf und werden vor dem Start mit Fachpersonen \xFCberpr\xFCft.")}</div>`,"sec rule")+re(Oe("Kategorien","Sechs Bereiche, eine Note","Jede Pr\xFCfung hat ein Gewicht nach ihrer Bedeutung. Der Vollbericht erg\xE4nzt sechs Bereiche: E-Mail-Schutz im Detail, Angriffsfl\xE4che, Website-Software, Verschl\xFCsselung und Post-Quanten, Datenlecks und Doppelg\xE4nger-Domains. Sie \xE4ndern die Note nicht.")+Lt([["surface","Website-Sicherheit","Sicherheits-Header und Cookies: Schutz vor eingeschleusten Skripten und Clickjacking."],["lock","Verschl\xFCsselung","Zertifikat, Weiterleitung auf HTTPS, HSTS und die www-Adresse."],["mail","E-Mail","SPF, DKIM und DMARC: Schutz vor gef\xE4lschten Absendern."],["layers","DNS","DNSSEC, erlaubte Zertifizierungsstellen und Nameserver."],["search","Offenlegung","Dateilisten und ein Kontakt f\xFCr Sicherheitsmeldungen."],["flag","Software","Verratene Versionen und Software ohne Sicherheitsupdates."]]),"sec rule")+re(Oe("Pr\xFCftiefe","F\xFCnf Stufen","Note, Gratis-Tools, Report und Monitor nutzen nur die Stufen 1 und 2. Die Stufen 3 bis 5 werden noch nicht angeboten.")+to(iv.map(([n,e,t,i])=>[e,t,i,n])),"sec rule")+re(Oe("Grenzen","Was eine Aussenansicht nicht zeigt")+Lt([["search","Keine Innensicht","Interne Massnahmen wie Schulungen, Backups oder Zugriffsrechte sind von aussen nicht sichtbar."],["clock","Momentaufnahme","Eine Note beschreibt den Stand zum Pr\xFCfzeitpunkt. Deshalb gibt es die \xDCberwachung."],["eye","Keine Portscans","Nox sucht nicht nach offenen Ports und nicht nach versteckten Dateien. Was nur so zu finden w\xE4re, steht in keinem Bericht."],["mail","Einspruch m\xF6glich","Trifft ein Befund nicht zu, l\xE4sst er sich begr\xFCndet beanstanden und wird neu bewertet."]]),"sec rule"),bericht:Z0,ergebnis:()=>`<section class="sec" style="padding-top:clamp(36px,5vw,64px)"><div class="wrap"><div class="phead" style="text-align:left;margin:0 0 6px"><div class="pk"><i class="sq"></i><b>Sicherheitsbericht</b></div><h1 class="h-l">Berichte kommen per E-Mail</h1><p style="max-width:620px;margin:14px 0 0;color:var(--body)">Auf der Website zeigen wir keine Ergebnisse mehr an. Sie erhalten den vollst\xE4ndigen Bericht als PDF. Geben Sie Ihre Domain ein, dann pr\xFCfen wir den aktuellen Stand und schicken Ihnen den Bericht.</p></div><div class="scanbox" data-scanbox style="margin-left:0">${th()}</div></div></section>`,beispielbericht:()=>lt({crumb:[["ressourcen","Ressourcen"],"Bericht-Vorschau"],eyebrow:"Bericht-Vorschau",h1:"So sieht",h1s:"ein Bericht aus.",desc:"Note, Bereiche, Massnahmenplan und jede Pr\xFCfung mit Befund, Erkl\xE4rung und Massnahme. Genau so erhalten Sie den Bericht f\xFCr Ihre Domain, als PDF.",acts:[["check","Eigene Domain pr\xFCfen","p"]]})+re(`<div class="dview" data-doc="bericht"></div><div style="margin-top:22px">${Vr("Arvenwerk AG ist eine Demo-Firma. Der Bericht f\xFCr Ihre Domain entsteht aus dem Schnell-Check, hat denselben Aufbau und kommt als PDF per E-Mail.")}</div>`,"sec--form"),tools:()=>lt({eyebrow:"Kostenlose Tools",left:!0,h1:"Kostenlose Tools",h1s:"f\xFCr Ihre Sicherheit.",desc:`Den Sicherheitsbericht f\xFCr die eigene Domain anfordern, E-Mail-Schutz, Angriffsfl\xE4che, Website und Verschl\xFCsselung pr\xFCfen, eine KI-Richtlinie erstellen oder Vorlagen herunterladen. ${Pi.filter(n=>Et(n[0])).length} Tools stehen bereit, weitere folgen.`,acts:[]})+re(_v(xv("")),"sec--form"),check:()=>yv(d1.check,$t("check")+ao+Vs(2,1,4)),vorlagen:()=>lt({crumb:[["tools","Tools"],"Vorlagen"],icon:"book",eyebrow:"Vorlagen",h1:"Vorlagen,",h1s:"die Arbeit abnehmen.",desc:"Kostenlose Vorlagen f\xFCr Risiko- und Compliance-Arbeit, alle im gleichen, klaren Aufbau. Ansehen, freischalten und als PDF herunterladen.",acts:[]})+re(wv(Sv),"")+re(Oe("In Arbeit","Was als N\xE4chstes kommt")+Lt([["layers","Lieferanten-Register","Alle Lieferanten mit Stufe, Vertrag und Ansprechperson, als Tabelle."],["flag","Formular f\xFCr Ausnahmen","Befristete Ausnahmen sauber begr\xFCnden und freigeben."],["search","Checkliste Aussenpr\xFCfung","Was vor einer Pr\xFCfung von aussen zu kl\xE4ren ist."]])+`<div style="margin-top:36px">${Yd()}</div>`,"sec rule"),kunden:()=>lt({eyebrow:"Kunden",h1:"Teams wie Ihres.",h1s:"Bald mit Namen.",desc:"Nox startet mit Pilotkunden. Bis ihre Geschichten hier stehen, zeigen Szenarien, wof\xFCr Nox gedacht ist.",acts:[["demo","Pilotkunde werden","p"],["loesungen","Alle L\xF6sungen","g"]],pic:ct("boardroom","Besprechungsraum")})+re(hi.slice(0,4).map(n=>po(n.id)).join('<div style="height:8px"></div>'),"sec"),partner:()=>lt({crumb:[["ueber-uns","Unternehmen"],"Partner"],eyebrow:"Partner",h1:"Mit Nox",h1s:"mehr anbieten.",desc:"F\xFCr alle, die Unternehmen in Sicherheitsfragen begleiten: Nox liefert die Aussenansicht, Sie die Beratung.",acts:[["kontakt","Partner werden","p"]],pic:ct("partner","Zwei H\xE4nde beim Handschlag")})+re(Lt([["globe","IT-Dienstleister","\xDCberwachen Sie die Domains Ihrer Kunden und bringen Sie den Bericht ins Jahresgespr\xE4ch mit."],["report","Treuh\xE4nder & Berater","Geben Sie Mandanten eine Einsch\xE4tzung ihrer Aussenwirkung, als Teil Ihrer Beratung."],["shield","Versicherungsbroker","Bereiten Sie Antr\xE4ge f\xFCr Cyberversicherungen mit einer Aussenansicht vor."]]),"sec"),"ueber-uns":()=>lt({eyebrow:"\xDCber uns",h1:"Sicherheit sichtbar machen.",h1s:"F\xFCr alle, nicht nur f\xFCr Konzerne.",desc:"Nox entsteht in der Schweiz. F\xFCr Unternehmen im DACH-Raum, die wissen wollen, wie sie von aussen dastehen, ohne daf\xFCr ein Sicherheitsteam aufzubauen.",acts:[["kontakt","Kontakt aufnehmen","p"],["karriere","Mitbauen","g"]],pic:ct("about-1","Arbeitsplatz am Abend mit Blick auf ein Tal")})+re(`<div class="mission reveal"><div><div class="eyebrow">Unsere Mission</div><h2 class="h-l">Jedes Unternehmen soll wissen, was Angreifer \xFCber es sehen.</h2></div><div><p>Grosse Konzerne haben Sicherheitsteams, Scanner und Berater. Die meisten KMU haben nichts davon und sind trotzdem Ziel derselben Angriffe. Nox schliesst diese L\xFCcke: Wir pr\xFCfen von aussen, was \xF6ffentlich sichtbar ist, und \xFCbersetzen es in eine Note, die jede Gesch\xE4ftsleitung versteht.</p><p>Jeder Befund kommt mit Beleg und einer konkreten Massnahme. Keine Panikmache, kein Fachjargon, sondern eine klare Antwort auf die Frage: Wo stehen wir, und was tun wir als N\xE4chstes?</p></div></div>
      <div class="mosaic reveal">${ct("about-3","Kleines B\xFCro mit Holzbalken und Whiteboard")}${ct("about-2","H\xE4nde auf einer Laptop-Tastatur neben einem Sicherheitsbericht")}${ct("about-5","Netzwerkschrank mit sauber gef\xFChrten Kabeln")}</div>`,"sec")+re(Oe("Werte","Woran wir uns halten","Diese Grunds\xE4tze gelten f\xFCr jede Pr\xFCfung, jeden Bericht und jede Antwort.")+`<div class="vgrid">${[["search","Nachvollziehbar","Jede Note l\xE4sst sich bis zum einzelnen Befund zur\xFCckverfolgen. Die Methodik ist \xF6ffentlich."],["shield","Erkennen, nicht eindringen","Wir belegen, dass eine L\xFCcke besteht. Wir nutzen sie nicht aus und rufen keine Daten ab."],["lock","Zur\xFCckhaltend mit Daten","Was wir nicht brauchen, erheben wir nicht. F\xFCr einen Bericht gen\xFCgen Domain und E-Mail-Adresse."],["book","Klartext","Befunde so beschrieben, dass auch die Gesch\xE4ftsleitung entscheiden kann, nicht nur die IT."],["flag","Schweizer Sorgfalt","Entwickelt in der Schweiz, Datenbank in Z\xFCrich, Rechtstexte nach Schweizer Recht."]].map(([n,e,t],i)=>`<div class="vcard reveal" style="--d:${i%3*.06}s">${Mn(n)}<h3>${e}</h3><p>${t}</p></div>`).join("")}<a class="vcard dk reveal" href="#karriere" style="--d:.12s"><h3>Gef\xE4llt Ihnen, wie wir arbeiten?</h3><p>Nox sucht Menschen, die fr\xFCh mitbauen wollen.</p><span class="vgo" aria-hidden="true">${en}</span></a></div>`,"sec rule")+re(Oe("Wer dahintersteht","Gebaut von einer Person, gepr\xFCft von Fachleuten","Nox ist ein junges Projekt und noch keine eingetragene Firma. Gebaut wird es mit dem Anspruch eines Start-ups: Schritt f\xFCr Schritt und offen \xFCber den Stand.")+`<div class="who reveal"><div><div class="person"><div class="avatar" aria-hidden="true">TH</div><div><b>Timo Hinners</b><span>Gr\xFCnder \xB7 Produkt, Entwicklung und Betrieb</span></div></div><div class="person"><div class="avatar" aria-hidden="true">${Mn("check")}</div><div><b>Externe Pr\xFCfung</b><span>Methodik und Rechtstexte gehen vor dem Start an Fachpersonen.</span></div></div></div>${qd([["Status","Projekt im Aufbau, keine eingetragene Firma"],["Betrieben von","Timo Hinners, Obfelden"],["Start","Dezember 2026"],["Ziel","Ein eigenst\xE4ndiges Unternehmen f\xFCr Sicherheits-Ratings im DACH-Raum"]])}</div>`,"sec rule")+re(`<div class="loc reveal">${ct("about-4","H\xFCgel und ein Dorf im S\xE4uliamt in der Abendd\xE4mmerung, Alpen am Horizont",!0)}<div class="loc-in"><div class="eyebrow">Standort</div><h2 class="h-l">Aus dem S\xE4uliamt,<br>f\xFCr den DACH-Raum.</h2><ul><li><b>Obfelden, Kanton Z\xFCrich</b><span>Entwicklung und Betrieb</span></li><li><b>Z\xFCrich</b><span>Datenbank f\xFCr Anfragen und Ergebnisse</span></li><li><b>Schweiz, Deutschland, \xD6sterreich</b><span>F\xFCr diese M\xE4rkte ist Nox gebaut</span></li></ul></div></div>`,"sec rule")+re(Oe("Stand","Wo Nox heute steht","Was fertig ist, woran gearbeitet wird und was erst geplant ist.")+to(I1),"sec rule")+re('<div class="eyebrow reveal">Der Name</div>'+Hr("Nox heisst Nacht.","","<p>Angriffe geschehen dort, wo niemand hinsieht. Nox schaut hin: auf das, was von aussen sichtbar ist, bevor es jemand anderes tut.</p>",Bn("sicherheit","Sicherheit bei Nox"),ct("valley","Talort bei Nacht mit vereinzelten Lichtern")),"sec rule"),karriere:()=>Dd(Mv),kontakt:()=>lt({eyebrow:"Kontakt",h1:"Schreiben Sie uns.",desc:"Fragen zum Angebot, ein Hinweis oder ein Einwand zu einem Befund: eine Nachricht gen\xFCgt.",acts:[]})+re(cv(`<form class="form" novalidate data-contact>${oo("E-Mail")}<label>Anliegen<select name="topic"><option>Frage zum Angebot</option><option>Befund beanstanden</option><option>Partner werden</option><option>Presse</option><option>Anderes</option></select></label><label>Nachricht<textarea name="msg" required></textarea></label><input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn--p" type="submit">Nachricht senden</button><span class="hint">Nur E-Mail und Nachricht. Keine Telefonnummer n\xF6tig. Bewerbungen bitte \xFCber <a class="ulink" href="#karriere">Karriere</a>.</span><p class="form-msg" hidden></p></form>`,`<div class="eyebrow">Gut zu wissen</div>${qd([["Wer antwortet","Ein Mensch, pers\xF6nlich. Es gibt kein Callcenter und keine Textbausteine."],["Wof\xFCr","Fragen zum Angebot, Hinweise zur Website und Einw\xE4nde zu einem Befund."],["Befund stimmt nicht?","Schreiben Sie die Domain und den Befund dazu. Er wird nachgepr\xFCft."],["Standort","Schweiz. Sprache: Deutsch."]])}<div style="margin-top:24px">${Bn("sicherheit","So pr\xFCft Nox")}</div>`),"sec--form"),support:()=>lt({crumb:[["ueber-uns","Unternehmen"],"Support"],eyebrow:"Support",h1:"Hilfe,",h1s:"wenn Sie sie brauchen.",desc:"Antworten auf die h\xE4ufigsten Fragen. Alles andere beantworten wir pers\xF6nlich.",acts:[["kontakt","Frage stellen","p"]],pic:ct("support","Headset neben einem Laptop")})+re(lo([["Wie starte ich eine Pr\xFCfung?","Im Schnell-Check die Domain eingeben. Nach der Pr\xFCfung geben Sie Ihre E-Mail an und erhalten den Bericht als PDF. Ein Konto braucht es nicht."],["Ein Befund stimmt nicht. Was nun?","Melden Sie ihn \xFCber das Kontaktformular. Er wird gepr\xFCft und die Note gegebenenfalls angepasst."],["Wie verifiziere ich meine Domain?","\xDCber einen DNS-Eintrag vom Typ TXT. Die Anleitung erhalten Sie von uns per E-Mail."],["Kann ich meine Domain ausschliessen?","Ja. Schreiben Sie uns, wir nehmen sie aus der Bewertung."]]),"sec"),sicherheit:()=>lt({crumb:[["ueber-uns","Unternehmen"],"Sicherheit"],eyebrow:"Sicherheit",h1:"Wie wir pr\xFCfen.",h1s:"Und was wir nie tun.",desc:"Wer Sicherheit bewertet, muss selbst klare Regeln haben. Das sind unsere.",acts:[["methodik","Methodik lesen","p"],["kontakt","Befund beanstanden","g"]],pic:ct("vault","Gesicherte T\xFCr in einem Technikraum")})+re(Lt([["search","Nur \xF6ffentlich Sichtbares","Note, Report und \xDCberwachung beruhen auf Daten, die jeder im Internet abrufen kann."],["check","Verifizierung vor aktiver Pr\xFCfung","Aktive Erkennung startet erst, wenn der Inhaber die Domain best\xE4tigt hat."],["report","Signierte Freigabe","Vertiefte Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe mit Umfang, Stufe und Zeitfenster."],["layers","Manipulationssicheres Protokoll","Jede Anfrage wird in einer verketteten Protokolldatei festgehalten, die sich nicht unbemerkt \xE4ndern l\xE4sst."],["lock","Datenminimierung","F\xFCr ein Konto gen\xFCgt eine E-Mail-Adresse. Kein Name, keine Telefonnummer."],["globe","Daten in der Schweiz geplant","Kontodaten und Berichte sollen in der Schweiz gespeichert werden, sobald Konten freigeschaltet sind."]]),"sec")+re(Oe("Grenzen","Was wir nie tun","Diese Regeln gelten f\xFCr Check, Gratis-Tools, Report und Monitor.")+Lt([["search","Keine Portscans","Nox sucht nicht nach offenen Ports. Gepr\xFCft wird, was ein Browser oder ein Mail-Server ohnehin sieht, dazu eine TLS-Verbindung auf Port 443."],["eye","Keine Suche nach sensiblen Dateien","Nox ruft keine versteckten Pfade, Sicherungen oder Konfigurationsdateien ab und meldet sich nirgends an."],["shield","Kein Ausnutzen","Nox nutzt keine L\xFCcke aus, ruft keine Daten ab und ver\xE4ndert nichts."],["lock","Datenlecks nur f\xFCr den Inhaber","Auf der Website gibt es nur Anzahlen, und der Bericht geht nur an eine Adresse der Domain. Details je Postfach gibt es erst nach dem Inhaber-Nachweis."]],4),"sec rule")+re(Oe("H\xE4ufige Fragen","Kurz beantwortet")+lo([["Greift Nox auf unsere Systeme zu?","Nein. Die Aussenansicht beruht auf \xF6ffentlich sichtbaren Signalen. Tiefere Pr\xFCfungen laufen nur mit Ihrer Freigabe."],["Nutzt Nox gefundene L\xFCcken aus?","Nein. Nox erkennt und belegt, dass eine L\xFCcke besteht. Es werden keine Daten abgerufen und keine Systeme ver\xE4ndert."]]),"sec rule"),presse:()=>lt({crumb:[["ueber-uns","Unternehmen"],"Presse"],eyebrow:"Presse",h1:"F\xFCr Medien.",desc:"Kurzprofil und Kontakt. Logo und Bildmaterial folgen.",acts:[["kontakt","Presseanfrage","p"]],pic:ct("press","Mikrofon auf einem Tisch")})+re('<div class="prose"><h2>Kurzprofil</h2><p>Nox Security entwickelt eine Plattform f\xFCr Sicherheits-Ratings und Lieferanten-Risiko f\xFCr Unternehmen in der Schweiz, Deutschland und \xD6sterreich. Nox bewertet von aussen, was \xF6ffentlich sichtbar ist, und belegt jeden Befund.</p><h2>Kontakt</h2><p>Presseanfragen bitte \xFCber das Kontaktformular, Anliegen \xABPresse\xBB.</p></div>',"sec"),demo:()=>lt({eyebrow:"Demo buchen",h1:"In 30 Minuten",h1s:"durch die Plattform.",desc:"Wir zeigen Nox an Ihrer eigenen Domain und beantworten Ihre Fragen.",acts:[]})+re(`<div class="split" style="align-items:start"><form class="form" novalidate>${oo()}<label>Domain<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false"></label><label>Was m\xF6chten Sie sehen? <span class="hint">optional</span><textarea name="msg"></textarea></label><button class="btn btn--p" type="submit">Demo anfragen</button>${Zc}</form><div><div class="pic">${ct("boardroom","Besprechungsraum")}</div><ul>${["Ihre Note, live durchgegangen","Zwei, drei Ihrer Lieferanten nebeneinander","Aufbau eines Vollberichts"].map(n=>`<li>${n}</li>`).join("")}</ul></div></div>`,"sec--form"),login:()=>`<section class="au"><div class="au-pic">${ct("atrium","Lichthof aus Beton mit Glasdach")}<div class="au-cap"><b>Der Zugang f\xFCr das Nox-Team.</b>${hv(["Nur eingetragene Team-Adressen","Kein Passwort, das verloren gehen kann","Direkt ins Team-Dashboard"])}</div></div><div class="au-side"><div class="au-box" data-auth><a class="au-logo" href="#start" aria-label="Nox \u2013 Startseite">${of}<span>Nox Security</span></a><h1>Anmelden</h1><p>F\xFCr das Nox-Team. Kein Passwort: Sie erhalten einen einmaligen Link an Ihre E-Mail-Adresse, g\xFCltig f\xFCr 15 Minuten.</p><form class="form" novalidate data-login>${oo("E-Mail")}<input class="hp" type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn--p" type="submit" style="width:100%">Login-Link senden</button><p class="form-msg" hidden></p></form><p class="au-alt">Eine Frage zu Ihrer Pr\xFCfung? <a class="ulink" href="#kontakt">Schreiben Sie uns</a></p><p class="au-legal">Mit der Anmeldung gilt die <a class="ulink" href="#datenschutz">Datenschutzerkl\xE4rung</a>.</p></div></div></section>`,impressum:()=>Kd("Impressum",[["Betreiber","Nox Security (noxsecure.com) ist ein privates Projekt im Aufbau und keine eingetragene Firma. Verantwortlich f\xFCr Betrieb und Inhalt:<br><br>Timo Hinners<br>H\xF6libachstrasse 122b<br>8912 Obfelden<br>Schweiz"],["Kontakt",'E-Mail: <a class="ulink" href="mailto:timo@hinners.ch">timo@hinners.ch</a>'],["Handelsregister und Mehrwertsteuer","Kein Eintrag im Handelsregister, keine UID. Nox ist nicht mehrwertsteuerpflichtig; auf den angegebenen Preisen wird keine MWST erhoben. Sobald Nox als Firma gegr\xFCndet ist, stehen die Angaben hier."],["Stand des Angebots","Diese Website zeigt ein Produkt im Aufbau. Schnell-Check, Kontakt- und Anfrageformular, Bewerbungen und die Anmeldung sind in Betrieb; weitere Funktionen sind als \xABBald\xBB gekennzeichnet. \xDCber die Website kommt kein Vertrag zustande. Bestellungen sind nur auf Anfrage m\xF6glich und erst mit einer schriftlichen Best\xE4tigung verbindlich."],["Vorlagen und Richtlinien","Die Dokumentvorlagen und die mit dem Richtliniengenerator erstellten Texte sind Muster. Sie ersetzen keine Rechts- oder Sicherheitsberatung im Einzelfall. Pr\xFCfen Sie vor dem Einsatz, ob sie zu Ihrer Situation passen. Sie d\xFCrfen sie f\xFCr Ihre eigene Organisation frei verwenden und anpassen."],["Bilder und Produktansichten","Die Fotos auf dieser Website wurden mit KI-Werkzeugen eigens f\xFCr Nox erzeugt. Sie zeigen keine realen Personen, Orte oder Kunden. Produktansichten und die Bericht-Vorschau zeigen die Demo-Firma Arvenwerk AG; Firma, Hosts und Befunde sind erfunden."],["Marken und Standards","Namen wie OWASP, CVSS, DNSSEC, DMARC oder ISO 27001 bezeichnen offene Standards, Projekte oder Normen. Ihre Nennung beschreibt, woran sich Nox orientiert, und bedeutet keine Partnerschaft, Zertifizierung oder Empfehlung."],["Haftung f\xFCr Inhalte","Die Inhalte wurden sorgf\xE4ltig erstellt. F\xFCr ihre Richtigkeit, Vollst\xE4ndigkeit und Aktualit\xE4t wird keine Gew\xE4hr \xFCbernommen; sie dienen der allgemeinen Information. Soweit gesetzlich zul\xE4ssig, ist die Haftung f\xFCr Sch\xE4den aus dem Zugriff auf die Website, ihrer Nutzung oder dem Vertrauen auf ihre Inhalte ausgeschlossen. Ausgenommen sind Sch\xE4den aus absichtlichem oder grobfahrl\xE4ssigem Verhalten."],["Haftung f\xFCr Links","Verweise auf Websites Dritter liegen ausserhalb unseres Verantwortungsbereichs. F\xFCr deren Inhalte sind allein die jeweiligen Betreiber verantwortlich. Der Zugriff erfolgt auf eigenes Risiko."],["Urheberrecht","Texte, Gestaltung, Logo und Bilder dieser Website geh\xF6ren Nox. Wer sie \xFCber die Vorlagen hinaus verwenden will, fragt vorher an."],["Datenschutz",'Wie Nox mit Personendaten umgeht, steht in der <a class="ulink" href="#datenschutz">Datenschutzerkl\xE4rung</a>.']]),datenschutz:()=>Kd("Datenschutzerkl\xE4rung",[["Worum es geht","Diese Erkl\xE4rung zeigt, welche Personendaten beim Besuch von noxsecure.com und beim Kontakt mit Nox bearbeitet werden, wozu und mit welchen Rechten. Sie richtet sich nach dem Schweizer Datenschutzgesetz (DSG) und, soweit sie anwendbar ist, nach der Datenschutz-Grundverordnung der EU (DSGVO)."],["Verantwortlich",'Timo Hinners<br>H\xF6libachstrasse 122b<br>8912 Obfelden<br>Schweiz<br><a class="ulink" href="mailto:timo@hinners.ch">timo@hinners.ch</a><br><br>Es gibt keine Datenschutzberaterin und keinen Datenschutzberater. Anfragen zum Datenschutz richten Sie direkt an die genannte E-Mail-Adresse.'],["Grundsatz","Nox bearbeitet so wenig Personendaten wie m\xF6glich. Die Website setzt keine Cookies, verwendet keine Werbe- oder Analysedienste Dritter und bindet keine Inhalte Dritter ein (keine Social-Media-Kn\xF6pfe, keine fremden Schriften, Videos oder Karten). Schriften, Bilder und Skripte werden mit der Website selbst ausgeliefert."],["Beim Besuch der Website","Die Website wird \xFCber GitHub Pages ausgeliefert, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf \xFCbermittelt Ihr Browser technisch n\xF6tige Angaben, insbesondere IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser und Betriebssystem sowie die zuvor besuchte Seite. GitHub protokolliert und speichert dabei die IP-Adresse, um die Website auszuliefern und Angriffe abzuwehren. Nox selbst erh\xE4lt diese Protokolle nicht und wertet keine Besuche aus. Wie lange GitHub die Daten aufbewahrt, regelt GitHub in seiner Datenschutzerkl\xE4rung. Rechtsgrundlage nach DSGVO ist das berechtigte Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO)."],["Bekanntgabe ins Ausland","Durch das Hosting bei GitHub werden die genannten technischen Daten in die USA \xFCbermittelt. GitHub ist nach dem Swiss-U.S. Data Privacy Framework und dem EU-U.S. Data Privacy Framework zertifiziert. Der Bundesrat anerkennt seit dem 15. September 2024 f\xFCr so zertifizierte Unternehmen einen angemessenen Datenschutz; f\xFCr die EU gilt der entsprechende Angemessenheitsbeschluss der Europ\xE4ischen Kommission. Die Datenbank f\xFCr den Schnell-Check betreibt Supabase (Supabase Pte. Ltd., Singapur) im Rechenzentrum Z\xFCrich; f\xFCr Wartung und Betrieb k\xF6nnen Unterauftragsverarbeiter in den USA und in Singapur Zugriff haben, abgesichert mit Standardvertragsklauseln. Die Berichte per E-Mail versendet Resend (Resend, Inc., USA), abgesichert mit Standardvertragsklauseln und dem EU-U.S. Data Privacy Framework. Die Domain noxsecure.com und ihre DNS-Eintr\xE4ge verwaltet die Hostpoint AG in Rapperswil-Jona, Schweiz. Bei einer Pr\xFCfung erhalten weitere Stellen im Ausland den Namen der gepr\xFCften Domain; sie sind im Abschnitt \xABVertiefte Pr\xFCfungen und Gratis-Tools\xBB genannt."],["Cookies und Speicher im Browser","Die Website setzt keine Cookies. Wenn Sie Vorlagen oder Inhalte mit Ihrer E-Mail-Adresse freischalten, legt die Website im Speicher Ihres eigenen Browsers (localStorage) nur den Vermerk ab, dass freigeschaltet wurde. Die E-Mail-Adresse selbst wird weder gespeichert noch \xFCbertragen. Den Vermerk k\xF6nnen Sie jederzeit l\xF6schen, indem Sie die Websitedaten in Ihrem Browser l\xF6schen."],["Schnell-Check und Bericht per E-Mail","F\xFCr den Schnell-Check und die Gratis-Pr\xFCfungen geben Sie eine Domain und Ihre E-Mail-Adresse an. Beides geht an unsere Pr\xFCffunktion bei Supabase in Z\xFCrich. Sie fragt \xF6ffentliche DNS-Eintr\xE4ge \xFCber die DNS-Dienste von Cloudflare und Google ab, ruft die Startseite der Domain \xFCber HTTP und HTTPS auf und fragt f\xFCr die Laufzeit des Zertifikats das \xF6ffentliche Zertifikatsregister Cert Spotter (SSLMate, USA) mit dem Domainnamen ab. Aus dem Ergebnis entsteht ein PDF-Bericht, den wir Ihnen \xFCber Resend per E-Mail senden; daf\xFCr brauchen wir Ihre E-Mail-Adresse. Auf der Website wird kein Ergebnis angezeigt. Gespeichert werden das Ergebnis mit Datum, die Domain, Ihre E-Mail-Adresse und ein t\xE4glich wechselnder, nicht umkehrbarer Hashwert Ihrer IP-Adresse, um Missbrauch zu begrenzen; die IP-Adresse selbst speichern wir nicht. Ihre Anfrage erfassen wir zudem als Interessenten in unserer internen Kundenliste. Wir verwenden die Adresse f\xFCr den Versand des Berichts und, falls Sie antworten, f\xFCr die weitere Korrespondenz. Weitere E-Mails erhalten Sie nur, wenn Sie die Tipps zum Ergebnis ausdr\xFCcklich bestellen (siehe n\xE4chster Abschnitt). Wir geben die Adresse nicht f\xFCr Werbung weiter. Ergebnisse und E-Mail-Adressen l\xF6schen wir, sobald sie daf\xFCr nicht mehr n\xF6tig sind, sp\xE4testens zw\xF6lf Monate nach dem letzten Kontakt oder fr\xFCher auf Verlangen. Rechtsgrundlage nach DSGVO ist die Erf\xFCllung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse an einem missbrauchssicheren Dienst (Art. 6 Abs. 1 lit. f DSGVO)."],["Tipps zum Ergebnis (Folgemails)","Beim Schnell-Check k\xF6nnen Sie mit einem eigenen H\xE4kchen zus\xE4tzlich Tipps zu Ihrem Ergebnis bestellen. Das H\xE4kchen ist nicht vorausgew\xE4hlt. Sie erhalten zuerst eine E-Mail mit einem Best\xE4tigungslink; den Bericht selbst erhalten Sie unabh\xE4ngig davon. Erst nach dem Klick senden wir Ihnen in den folgenden zwei Wochen h\xF6chstens zwei weitere E-Mails: nach etwa drei Tagen die drei wichtigsten Schritte f\xFCr Ihre Befunde, nach etwa zehn Tagen das Angebot eines kurzen, kostenlosen Gespr\xE4chs. Danach endet die Reihe. Gespeichert werden Ihre E-Mail-Adresse, die gepr\xFCfte Domain, der Wortlaut Ihrer Einwilligung, Zeitpunkt von Bestellung, Best\xE4tigung und Versand sowie ein t\xE4glich wechselnder, nicht umkehrbarer Hashwert Ihrer IP-Adresse als Nachweis und zum Schutz vor Missbrauch. Nach der Best\xE4tigung wird das Nox-Team benachrichtigt. Die Daten liegen bei Supabase in Z\xFCrich, die E-Mails versendet Resend (Resend, Inc., USA; siehe \xABBekanntgabe ins Ausland\xBB). Jede E-Mail enth\xE4lt einen Link zum Abmelden; Sie k\xF6nnen Ihre Einwilligung auch jederzeit per E-Mail an info@noxsecure.com widerrufen. Nicht best\xE4tigte Bestellungen l\xF6schen wir nach 30 Tagen. Nach einer Abmeldung senden wir nichts mehr und bewahren den Nachweis von Einwilligung und Widerruf h\xF6chstens zwei Jahre auf; Interessentendaten l\xF6schen wir sp\xE4testens zw\xF6lf Monate nach dem letzten Kontakt oder fr\xFCher auf Verlangen. Rechtsgrundlage nach DSGVO ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), f\xFCr den Nachweis unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO)."],["Vertiefte Pr\xFCfungen und Gratis-Tools","Die Tools f\xFCr E-Mail-Schutz, Angriffsfl\xE4che, Website, Post-Quanten und Datenlecks sowie der Vollbericht und die \xDCberwachung nutzen weitere \xF6ffentliche Quellen. Diese Stellen erhalten dabei nur den Namen der gepr\xFCften Domain oder eines ihrer Hosts, nicht Ihre E-Mail-Adresse: f\xFCr die DNS-Aufl\xF6sung Cloudflare und Google, f\xFCr Zertifikatsregister Cert Spotter (SSLMate) und crt.sh (Sectigo), f\xFCr die Zuordnung von IP-Adressen zu Netzen Team Cymru, f\xFCr Angaben zu Software und Schwachstellen OSV.dev (Google) und endoflife.date, f\xFCr Datenlecks Hudson Rock und Have I Been Pwned. Die meisten dieser Stellen haben ihren Sitz in den USA. Die gepr\xFCfte Website und die gefundenen Hosts rufen wir wie ein Browser \xFCber HTTP und HTTPS auf, und wir beginnen eine TLS-Verbindung auf Port 443. Portscans f\xFChren wir nicht durch, und wir rufen keine versteckten Dateien ab. Der Bericht des Dark-Web-Scans geht nur an eine E-Mail-Adresse derselben Domain. Er enth\xE4lt Anzahlen, keine Passw\xF6rter und keine Adressen. F\xFCr Speicherung, L\xF6schung und Rechtsgrundlage gilt dasselbe wie beim Schnell-Check."],["Vollbericht und \xDCberwachung f\xFCr Kunden","F\xFCr Kunden mit Report oder Monitor speichern wir die Domain, die Ergebnisse jeder Pr\xFCfung mit Datum, die Alarme und die E-Mail-Adressen, an die Berichte und Alarme gehen. Mit einem DNS-Eintrag weisen Sie nach, dass die Domain Ihnen geh\xF6rt. Erst danach und nur auf Ihren Wunsch pr\xFCfen wir einzelne Postf\xE4cher, die Sie uns nennen, gegen bekannte Datenlecks. Daf\xFCr geben wir die jeweilige E-Mail-Adresse an den Dienst XposedOrNot weiter. Das Ergebnis nennt das Datenleck und dessen Datum, nie ein Passwort. Die Daten liegen bei Supabase in Z\xFCrich, Berichte und Alarme versendet Resend (siehe \xABBekanntgabe ins Ausland\xBB). Wir l\xF6schen die Daten, sobald sie nicht mehr n\xF6tig sind, sp\xE4testens zw\xF6lf Monate nach dem letzten Kontakt oder fr\xFCher auf Verlangen, ausser eine Aufbewahrungspflicht verlangt etwas anderes. Rechtsgrundlage nach DSGVO ist die Erf\xFCllung des Vertrags (Art. 6 Abs. 1 lit. b DSGVO)."],["Besucherstatistik ohne Cookies","Um zu sehen, welche Seiten gelesen werden, z\xE4hlt Nox Seitenaufrufe selbst, ohne Cookies und ohne Dienste Dritter. Gespeichert werden die aufgerufene Seite, die Herkunftsseite (nur der Domainname), der Ger\xE4tetyp (Handy, Tablet oder Computer) und, falls vorhanden, das Land. Ihre IP-Adresse wird nicht gespeichert. Um Besuche am selben Tag zusammenzufassen, wird aus IP-Adresse, Browserkennung und einem t\xE4glich wechselnden Zufallswert ein nicht umkehrbarer Hashwert gebildet; der Zufallswert wird nach einem Tag gel\xF6scht, danach l\xE4sst sich der Hashwert niemandem mehr zuordnen. Die Daten liegen bei Supabase in Z\xFCrich. Wenn Ihr Browser \xABDo Not Track\xBB oder \xABGlobal Privacy Control\xBB sendet, wird nichts gez\xE4hlt. Rechtsgrundlage nach DSGVO: berechtigtes Interesse an einer verst\xE4ndlichen, datensparsamen Website (Art. 6 Abs. 1 lit. f DSGVO)."],["Kontakt- und Anfrageformulare","Wenn Sie ein Formular absenden, speichern wir Ihre E-Mail-Adresse, Ihre Angaben und den Zeitpunkt in unserer Datenbank bei Supabase in Z\xFCrich, um Ihre Anfrage zu beantworten. \xDCber den E-Mail-Dienst Resend (Resend, Inc., USA) erhalten wir dazu eine Benachrichtigung. Zum Schutz vor Missbrauch wird Ihre IP-Adresse nur als nicht umkehrbarer Hashwert f\xFCr eine Stunde gespeichert. Anfragen l\xF6schen wir sp\xE4testens zw\xF6lf Monate nach Abschluss, ausser eine Aufbewahrungspflicht verlangt etwas anderes. Rechtsgrundlage nach DSGVO: Art. 6 Abs. 1 lit. b und f DSGVO."],["Bewerbungen","Bei einer Bewerbung speichern wir Name, E-Mail-Adresse, Nachricht, Links und die hochgeladenen Dateien in einem nicht \xF6ffentlichen Speicher bei Supabase in Z\xFCrich. Zugriff hat nur, wer \xFCber die Bewerbung entscheidet. Die Unterlagen werden sechs Monate nach Abschluss des Verfahrens gel\xF6scht, ausser Sie willigen in eine l\xE4ngere Aufbewahrung ein."],["Anmeldung","Anmelden k\xF6nnen sich nur Personen, die im Nox-Team eingetragen sind. Gespeichert werden daf\xFCr Name, E-Mail-Adresse und Funktion. F\xFCr die Anmeldung gen\xFCgt die E-Mail-Adresse: Sie erhalten \xFCber Resend einen Link und einen Code, die 15 Minuten und nur einmal gelten. Ist eine Adresse nicht eingetragen, geht an sie nur ein kurzer Hinweis. Nach der Anmeldung legt die Website im Speicher Ihres Browsers (localStorage) einen Sitzungsschl\xFCssel ab, der 30 Tage gilt; bei uns ist er nur als Hashwert gespeichert. Mit \xABAbmelden\xBB wird er gel\xF6scht."],["Vorlagen","PDF-Dateien aus den Vorlagen und dem Richtliniengenerator entstehen nur in Ihrem Browser und werden nicht \xFCbertragen."],["Kontakt per E-Mail","Wenn Sie Nox per E-Mail schreiben, werden Ihre E-Mail-Adresse, Ihr Name und der Inhalt Ihrer Nachricht bearbeitet, um Ihre Anfrage zu beantworten. Die Daten werden gel\xF6scht, wenn sie daf\xFCr nicht mehr n\xF6tig sind, ausser eine gesetzliche Aufbewahrungspflicht verlangt etwas anderes. Rechtsgrundlage nach DSGVO ist die Anbahnung oder Erf\xFCllung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO) oder das berechtigte Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO)."],["Was gepr\xFCft wird","Sicherheitsnoten beruhen auf \xF6ffentlich zug\xE4nglichen technischen Angaben zu Domains, etwa DNS-Eintr\xE4gen, Zertifikaten und den Antworten einer Website. Sie bewerten die Technik einer Domain, nicht Personen. Enth\xE4lt ein \xF6ffentlicher Eintrag ausnahmsweise Personendaten, etwa eine E-Mail-Adresse, werden diese nur f\xFCr die Pr\xFCfung verwendet."],["Keine automatisierten Entscheidungen","Nox trifft \xFCber Sie keine Entscheidungen, die ausschliesslich automatisiert erfolgen und Ihnen gegen\xFCber rechtliche Folgen haben oder Sie erheblich beeintr\xE4chtigen, und erstellt keine Pers\xF6nlichkeitsprofile."],["Datensicherheit","Die Website ist nur verschl\xFCsselt \xFCber HTTPS erreichbar. Unverschl\xFCsselte Aufrufe werden automatisch auf HTTPS umgeleitet."],["Ihre Rechte","Sie k\xF6nnen jederzeit Auskunft dar\xFCber verlangen, ob und welche Personendaten \xFCber Sie bearbeitet werden. Sie k\xF6nnen zudem die Berichtigung unrichtiger Daten, die L\xF6schung, die Einschr\xE4nkung der Bearbeitung und die Herausgabe Ihrer Daten in einem g\xE4ngigen elektronischen Format verlangen und einer Bearbeitung widersprechen. Eine Nachricht an die oben genannte E-Mail-Adresse gen\xFCgt; zum Schutz Ihrer Daten kann ein Identit\xE4tsnachweis n\xF6tig sein."],["Beschwerde","Sie k\xF6nnen sich beim Eidgen\xF6ssischen Datenschutz- und \xD6ffentlichkeitsbeauftragten (ED\xD6B), Feldeggweg 1, 3003 Bern, beschweren. Personen in der EU k\xF6nnen sich auch an die Datenschutzbeh\xF6rde ihres Wohnsitz- oder Arbeitsorts wenden."],["\xC4nderungen","Diese Erkl\xE4rung wird angepasst, sobald weitere Formulare, Konten oder Dienste dazukommen, und zwar bevor sie in Betrieb gehen. Es gilt die jeweils hier ver\xF6ffentlichte Fassung."]]),agb:()=>Kd("Allgemeine Gesch\xE4ftsbedingungen",[["Geltungsbereich","Die Bedingungen f\xFCr Check, Report, Monitor und Enterprise folgen."],["Freigabe f\xFCr aktive Pr\xFCfungen","Aktive Pr\xFCfungen setzen eine signierte Freigabe des Domain-Inhabers voraus. Die vertragliche Regelung folgt."],["Haftung","Regelung folgt."]])},ho=[{k:"branche",q:"In welcher Branche ist Ihre Organisation t\xE4tig?",hint:"Die Branche bestimmt, welche Daten besonders heikel sind und welche Beispiele in der Richtlinie stehen.",cards:[["finanz","Finanz","towers"],["gesundheit","Gesundheit","hospital"],["recht","Recht & Treuhand","desk"],["tech","Tech / Software","devs"],["handel","Handel","port"],["verwaltung","\xD6ffentliche Hand","finance"],["andere","Andere","office1"]]},{k:"region",q:"Wo ist Ihre Organisation haupts\xE4chlich t\xE4tig?",hint:"Je nach Standort von Mitarbeitenden und Kunden gelten unterschiedliche Datenschutzregeln.",rows:[["ch","Nur Schweiz"],["cheu","Schweiz und EU"],["de","Deutschland"],["at","\xD6sterreich"],["dach","Ganzer DACH-Raum"],["intl","International, auch ausserhalb Europas"]]},{k:"groesse",q:"Wie viele Mitarbeitende hat Ihre Organisation?",hint:"Die Gr\xF6sse entscheidet, wie formell die Zust\xE4ndigkeiten geregelt werden und wer Werkzeuge freigibt.",rows:[["s","Unter 50"],["m","50 bis 250"],["l","Mehr als 250"]]},{k:"daten",multi:!0,q:"Mit welchen Daten arbeitet Ihre Organisation regelm\xE4ssig?",hint:"Daraus ergibt sich, was in KI-Werkzeuge eingegeben werden darf und was nicht.",rows:[["kunden","Personendaten von Kunden","Namen, E-Mail-Adressen, Kontaktdaten"],["personal","Personendaten von Mitarbeitenden","Personalakten, Lohndaten"],["finanzen","Finanz- und Transaktionsdaten"],["gesundheit","Gesundheitsdaten"],["recht","Rechtsdokumente und vertrauliche Korrespondenz"],["ip","Geistiges Eigentum und Gesch\xE4ftsgeheimnisse"],["behoerde","Beh\xF6rdliche oder klassifizierte Informationen"],["oeffentlich","\xDCberwiegend \xF6ffentliche Informationen"]]},{k:"stand",q:"Wie gehen Sie heute mit KI um?",hint:"Wer bereits viel informelle Nutzung hat, braucht eine \xDCbergangsfrist. Wer neu beginnt, nicht.",rows:[["neu","Neustart","Es sind noch keine KI-Werkzeuge im Einsatz. Die Richtlinie entsteht von Grund auf."],["kontrolliert","Kontrollierte Einf\xFChrung","Einige freigegebene Werkzeuge sind im Einsatz, mit etwas Aufsicht."],["informell","Informelle Nutzung","Mitarbeitende nutzen KI ohne Freigabe. Eine Richtlinie gibt es noch nicht."],["gemischt","Gemischt","Freigegebene Werkzeuge und Schatten-KI bestehen nebeneinander."],["update","\xDCberarbeitung","Es gibt eine KI-Richtlinie, sie muss aktualisiert werden."]]},{k:"nutzung",multi:!0,q:"Wof\xFCr nutzen Ihre Mitarbeitenden KI haupts\xE4chlich?",hint:"Gute Richtlinien beschreiben, wie Ihr Team wirklich arbeitet. Die gew\xE4hlten Anwendungen werden einzeln geregelt.",rows:[["texte","Texte und Inhalte","E-Mails, Berichte, Offerten, Protokolle"],["hr","Personalprozesse","Rekrutierung, Beurteilung, Einf\xFChrung"],["code","Programmierung und Software-Entwicklung"],["kundendienst","Kundenkommunikation und Support"],["analyse","Datenanalyse und Zusammenfassungen"],["rechtpruef","Pr\xFCfung von Rechts- und Compliance-Dokumenten"],["finanzmodell","Finanzmodelle und Reporting"]]},{k:"freigabe",q:"Wie werden neue Software und Werkzeuge heute freigegeben?",hint:"Der Freigabeweg f\xFCr KI-Werkzeuge soll zu Ihrem bestehenden Ablauf passen.",rows:[["keiner","Kein Ablauf","Mitarbeitende nutzen, was sie wollen."],["informell","Informell","Mitarbeitende nutzen, was sie brauchen. Die IT erf\xE4hrt es gelegentlich."],["teil","Teilweise geregelt","Vorgesetzte geben g\xFCnstige Werkzeuge frei, die IT pr\xFCft alles mit Datenzugriff."],["formal","Formell","Jedes neue Werkzeug durchl\xE4uft vor der Nutzung eine Sicherheitspr\xFCfung."]]},{k:"haltung",post:!0,hint:"Sie k\xF6nnen die Haltung anpassen, wenn eine andere besser zu Ihrer Organisation passt."}],dv={offen:["Offen",["Liste freigegebener Werkzeuge als Empfehlung","Selbstmeldung neuer Werkzeuge innert f\xFCnf Tagen","Bei Verst\xF6ssen zuerst Aufkl\xE4rung"]],ausgewogen:["Ausgewogen",["Freigabeliste mit Schnellverfahren innert drei Tagen","Pr\xFCfung durch einen Menschen bei Ergebnissen mit grosser Tragweite","Auff\xE4lligkeiten pr\xFCfen, keine \xDCberwachung einzelner Personen"]],streng:["Streng",["Nur Werkzeuge auf der Liste sind erlaubt","Kundenseitige KI-Inhalte brauchen eine Freigabe","Die Nutzung von KI-Werkzeugen wird protokolliert"]]},tt={i:0,a:{},full:!1,done:!1,tab:0},fv=()=>{let n=tt.a,e=n.daten||[],t=0;return["finanz","gesundheit","recht","verwaltung"].includes(n.branche)&&t++,e.some(i=>["gesundheit","finanzen","recht","behoerde"].includes(i))&&t++,n.groesse==="l"&&t++,n.freigabe==="formal"&&t++,n.freigabe==="keiner"&&n.groesse==="s"&&t--,e.length===1&&e[0]==="oeffentlich"&&t--,t>=3?"streng":t<=0?"offen":"ausgewogen"};Ev=n=>n==="policy"?C0(tt.a,tt.org):Ja[n],Av=new Map;addEventListener("change",n=>{n.target.matches("[data-org]")&&(tt.org=n.target.value.trim(),Jc(we("#wz")))});document.addEventListener("click",n=>{let e=n.target.closest("[data-bill]");if(e){let c=e.closest("[data-page]");xt("[data-bill]",c).forEach(l=>l.classList.toggle("on",l===e)),xt("[data-m]",c).forEach(l=>l.textContent=l.dataset[e.dataset.bill]);return}let t=n.target.closest("[data-stepback]");if(t){let c=t.closest("form");we('[data-step="2"]',c).hidden=!0,we('[data-step="1"]',c).hidden=!1,we(".form-msg",c).hidden=!0,Yc(c,1);return}let i=n.target.closest("[data-save]");if(!i)return;let[r,s]=Av.get(i.dataset.save),a=we(".dv-msg",i.closest("[data-doc]")),o=i.textContent;i.disabled=!0,i.textContent="PDF wird erstellt \u2026",a.hidden=!0,P0(s).then(c=>I0(r.file+".pdf",c)).then(()=>i.textContent="Gespeichert",c=>{c&&c.code==="declined"||(a.textContent="Der Download ist in dieser Ansicht nicht m\xF6glich. Bitte versuchen Sie es im Browser am Computer noch einmal.",a.hidden=!1)}).finally(()=>{i.disabled=!1,setTimeout(()=>i.textContent=o,2200)})});document.addEventListener("click",n=>{let e=n.target.closest("[data-wz]");if(!e)return;let t=e.dataset.wz,i=ho[tt.i],r=e.dataset.v;if(t==="start"){tt.full=!0,Qd();return}if(t==="opt"){if(i.multi){let s=tt.a[i.k]||(tt.a[i.k]=[]),a=s.indexOf(r);a<0?s.push(r):s.splice(a,1)}else tt.a[i.k]=r;tt.full=!0}else if(t==="next")tt.i===ho.length-1?(tt.done=!0,tt.full=!1):tt.i++;else if(t==="back")tt.i=Math.max(0,tt.i-1);else if(t==="close")tt.full=!1;else if(t==="tab")tt.tab=+r;else if(t==="restart")Object.assign(tt,{i:0,a:{},done:!1,tab:0,full:!0});else if(t==="copy"){let s=we("#wzDoc").innerText;(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>e.textContent="Kopiert").catch(()=>e.textContent="Kopieren nicht m\xF6glich");return}Qd(),t==="next"&&tt.done?we("#wz").scrollIntoView({block:"start"}):tt.full&&(we("#wz").scrollTop=0)});Object.entries(Ja).forEach(([n,e])=>{Un["vorlage-"+n]=()=>lt({crumb:[["tools","Tools"],["vorlagen","Vorlagen"],e.title],icon:"book",eyebrow:"Vorlage",h1:e.title,desc:e.teaser+(n==="bericht"?"":" Angaben in eckigen Klammern ersetzen Sie durch Ihre eigenen."),acts:[]})+re(`<div class="dview" data-doc="${n}"></div><div style="margin-top:22px">${Vr(n==="bericht"?"Arvenwerk AG ist eine Demo-Firma; der Bericht zeigt Aufbau und Umfang.":"Vorlage, keine Rechtsberatung. Lassen Sie das Dokument vor dem Einsatz von einer Fachperson pr\xFCfen.")}</div>`,"")+re(Oe("Weitere Vorlagen","Im gleichen Aufbau")+wv(Sv.filter(t=>t[4]!==n)),"sec rule")});Un["ki-richtlinie"]=()=>`<div class="ainav"><div class="wrap"><b>KI-Sicherheitszentrum</b><a href="#schatten-ki">01 Schatten-KI</a><span class="cur">02 KI-Richtlinien-Paket</span><span>03 KI-Risiko-Check (bald)</span></div></div>
<section class="phero" style="padding-bottom:clamp(28px,4vw,52px)"><div class="wrap"><div class="phead"><div class="pk"><i class="sq"></i><b>KI-Governance</b></div><h1 class="h-l">Ihr kostenloses <span class="serif">KI-Richtlinien-Paket.</span></h1><p class="lead">Mitarbeitende sollen nicht raten m\xFCssen, was erlaubt ist. Erstellen Sie eine KI-Richtlinie, einen Leitfaden und eine Checkliste, an die sich Ihr Team halten kann.</p><div class="acts"><button class="btn btn--p" type="button" data-wz="start">Richtlinie erstellen</button></div></div></div></section>
<section class="wz" id="wz"></section>`+re(Oe("So funktioniert es","Von der leeren Seite zum ersten Entwurf")+fo(["Acht Fragen beantworten: Organisation, KI-Nutzung, Daten und Freigabeweg.","Titelseite ansehen: Ihre Richtlinie, geschrieben aus Ihren Antworten.","Freischalten: E-Mail angeben, alle Seiten sehen und als PDF herunterladen."]),"sec rule")+re(Oe("Das steckt im Paket","Richtlinie, Leitfaden und Checkliste","Drei Unterlagen, die Ihr Team pr\xFCfen, anpassen und einsetzen kann.")+di([["ki-richtlinie","Entwurf","KI-Richtlinie: ein gegliederter Ausgangspunkt, zugeschnitten auf Organisation, Daten und Nutzung.","binders","Erstellen"],["ki-richtlinie","F\xFCr das Team","Leitfaden f\xFCr Mitarbeitende: was erlaubt ist, wo man fragt und was tabu ist.","laptop","Erstellen"],["ki-richtlinie","F\xFCr die Einf\xFChrung","Checkliste: was vor, w\xE4hrend und nach der Einf\xFChrung zu tun ist.","boardroom","Erstellen"]]),"sec rule")+re('<div class="eyebrow reveal">Vom Papier in die Praxis</div>'+Hr("Regeln sind der Anfang.","Sichtbarkeit macht sie wirksam.","<p>Eine Richtlinie hilft erst, wenn Sie wissen, welche KI-Dienste tats\xE4chlich genutzt werden. Nox People zeigt es Ihnen.</p>",Bn("people","Nox People ansehen"),$t("kirl")+fi("people")),"sec rule");jn.forEach(n=>{Un["karriere/"+n.slug]=()=>p0(n.slug,Mv)});Wt.forEach(n=>{Un[n.id]=()=>y1(n),n.subs.forEach(e=>Un[e[0]]=()=>S1(Jn[e[0]]))});hi.forEach(n=>Un[n.id]=()=>w1(n));tr.forEach(n=>Un[n[0]]=()=>M1(n));Pi.forEach(n=>{Un[n[0]]||(Un[n[0]]=()=>yv(n))});ef={rating:"ratings",report:"berichte",treuhand:"finanz","it-dienstleister":"technologie",dsg:"revdsg",vertrauen:"sicherheit",versicherung:"finanz",lieferanten:"vendor"},N1=new Set(["ergebnis","bericht","login","konto",...jn.map(n=>"karriere/"+n.slug),"check","demo","kontakt","karriere","anfrage","impressum","datenschutz","agb"]),An={plattform:"plattform",loesungen:"loesungen","ki-sicherheit":"loesungen",leitfaden:"loesungen",tools:"tools",ressourcen:"ressourcen",methodik:"ressourcen",beispielbericht:"ressourcen"};Wt.forEach(n=>{An[n.id]="plattform",n.subs.forEach(e=>An[e[0]]="plattform")});Za.forEach(([n])=>An[n]="plattform");An.vorlagen="tools";Object.keys(Ja).forEach(n=>An["vorlage-"+n]="tools");hi.forEach(n=>An[n.id]="loesungen");Cd.forEach(([n])=>An[n]="ressourcen");tr.forEach(n=>An[n[0]]="ressourcen");Pi.forEach(n=>An[n[0]]="tools");Ka.forEach(([n])=>An[n]="unternehmen");jn.forEach(n=>An["karriere/"+n.slug]="unternehmen");pv=we("#pages"),Qc=we('[data-page="start"]'),tf=we("#cta"),Ws=null,Di="",$c="",Xs=!1;try{Xs=localStorage.getItem("nox-lead")==="1"}catch{}eh=(n=document)=>{Xs&&xt("[data-gate]",n).forEach(e=>{e.classList.remove("locked"),we(".gate-in",e).removeAttribute("inert")})},Tv=new IntersectionObserver(n=>n.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),Tv.unobserve(e.target))}),{rootMargin:"0px 0px -8% 0px"}),nf=n=>xt(".reveal:not(.in)",n).forEach(e=>Tv.observe(e)),F1={plattform:"plattform",loesungen:"loesungen",ressourcen:"ressourcen",tools:"tools",unternehmen:"ueber-uns"},Rv={demo:["kontakt","Kontakt aufnehmen"]},z1=n=>[Rv[n]?.[0],Jn[n]?.p.id,F1[An[n]],"start"].find(t=>t&&t!==n&&(t==="start"||Et(t)))||"start";Bs="";pi=n=>decodeURIComponent((n||"").replace(/^\/?#/,""))||"start";mo||(addEventListener("hashchange",()=>qs(pi(location.hash))),addEventListener("popstate",()=>qs(pi(location.hash))));B1=n=>{location.href=n==="start"?"/":n==="blog"?"/blog/":n==="pruefen"?"/pruefen/":"/#"+encodeURIComponent(n).replace(/%2F/g,"/")};document.addEventListener("click",n=>{let e=n.target.closest('a[href^="#"]');if(!(!e||n.defaultPrevented||n.metaKey||n.ctrlKey)){if(mo){if(!e.closest("#nav, #mega, #mnav, footer"))return;n.preventDefault(),mi(),B1(pi(e.getAttribute("href")));return}n.preventDefault(),e.dataset.plan&&($c=e.dataset.plan),Cv(pi(e.getAttribute("href")))}});Yc=(n,e)=>xt(".fsteps li",n).forEach((t,i)=>t.classList.toggle("on",i<e));document.addEventListener("submit",n=>{if(mo)return;n.preventDefault();let e=n.target;if(e.dataset.go){Di=(e.domain?.value||"").trim().replace(/^https?:\/\//,"").replace(/\/.*$/,""),Cv(e.dataset.go);return}let t=xt("[required]",e).find(r=>!r.closest("[hidden]")&&(!r.value.trim()||r.type==="email"&&!/^\S+@\S+\.\S+$/.test(r.value)));if(t){t.focus(),t.style.borderColor="var(--accent)",t.addEventListener("input",()=>t.style.borderColor="",{once:!0});return}if("scanJump"in e.dataset){let r=we("[data-scanbox]",e.closest("[data-page]")||document);r&&(r.innerHTML=th(),sf(r,e.domain.value));return}if("scan"in e.dataset){Lv(e);return}if("login"in e.dataset){V1(e);return}if("apply"in e.dataset)return;if("steps"in e.dataset&&we('[data-step="2"]',e).hidden){Pv(e);return}if("unlock"in e.dataset){Xs=!0;try{localStorage.setItem("nox-lead","1")}catch{}eh();let r=we(`[data-page="${Ws}"]`)||Qc;Jc(r),xt(".gate-note",r).forEach(s=>s.hidden=!1);return}if(e.email){O1(e).then(()=>{"steps"in e.dataset&&Yc(e,3)});return}let i=we(".form-msg",e);i&&(i.hidden=!1),"steps"in e.dataset&&Yc(e,3)});U1="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-forms",mv={rate:"Zu viele Versuche. Bitte in einer Stunde erneut versuchen.",invalid:"Bitte die Angaben pr\xFCfen.",auth:"Die Anmeldung ist abgelaufen. Bitte erneut anmelden.",server:"Das hat nicht geklappt. Bitte sp\xE4ter erneut versuchen."},sr=async n=>{let e,t={};try{e=await fetch(U1,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),t=await e.json()}catch{t={ok:!1,error:"server"}}if(!t.ok){let i=new Error(mv[t.error]||mv.server);throw i.code=t.error,i}return t},Ks=(n,e,t=!1)=>{let i=we(".form-msg",n);i&&(i.textContent=e,i.hidden=!1,i.classList.toggle("bad",t))},Zs=(n,e,t)=>{let i=we('button[type="submit"]',n);i&&(e?(i.dataset.label=i.textContent,i.textContent=t,i.disabled=!0):(i.textContent=i.dataset.label||i.textContent,i.disabled=!1))};Br=()=>{location.href="/team/"},Gr=()=>{try{return localStorage.getItem("nox-session")||""}catch{return""}},rf=n=>{try{n?localStorage.setItem("nox-session",n):localStorage.removeItem("nox-session")}catch{}},$s=0,Iv=()=>{try{let n=JSON.parse(localStorage.getItem("nox-poll")||"null");return n&&Date.now()-n.started<15*6e4?n:null}catch{return null}},rr=()=>{clearTimeout($s),$s=0;try{localStorage.removeItem("nox-poll")}catch{}},Hs=`<a class="au-logo" href="#start" aria-label="Nox \u2013 Startseite">${of}<span>Nox Security</span></a>`;G1="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-send",kv=n=>(n||"").trim().toLowerCase().replace(/^[a-z]+:\/\//,"").replace(/^[^@/]*@/,"").replace(/[/?#].*$/,"").replace(/:\d+$/,"").replace(/\.$/,"").replace(/^www\./,""),W1=n=>/^([^\s.@]+\.)+[^\s.@\d][^\s.@]+$/.test(n),th=()=>`<form class="rq" novalidate data-scan><div class="capture capture--l"><input type="text" name="domain" placeholder="ihre-domain.ch" inputmode="url" autocapitalize="none" spellcheck="false" required aria-label="Domain"><button class="btn btn--p" type="submit">Domain pr\xFCfen ${en}</button></div><p class="sc-err" role="alert" hidden></p><span class="hint">Kostenlos, ohne Konto. Gepr\xFCft wird nur, was \xF6ffentlich sichtbar ist.</span></form>`;En=we("#nav"),ar=we("#mega"),Us=we("#megaIn"),lf=we("#scrim"),Wr=we("#mnav"),af=we("#burger"),$1={finanz:"bank",technologie:"code",gesundheit:"health",bildung:"cap",industrie:"factory",handel:"box"},X1={ressourcen:"book",blog:"news",labs:"flask",glossar:"abc",events:"cal"},Os=n=>n.replace('loading="lazy"','loading="eager"'),no=(n,e,t,i)=>`<a class="iitem" href="#${n}">${Mn(e)}<b>${t}</b>${i?`<small>${i}</small>`:""}</a>`,io=(n,e,t,i,r,s)=>`<div class="mfeat">${s?`<div class="mh">${s}</div>`:""}<a class="tpic" href="#${i}" tabindex="-1" aria-hidden="true">${n}</a>${s?"":`<div class="mh" style="margin-bottom:10px">${e}</div>`}<p>${t}</p>${Bn(i,r)}</div>`,cf=[["methodik","Methodik","So entsteht eine Note: Skala, Kategorien, Pr\xFCftiefe.","layers"],["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],...["glossar","blog","events","labs"].map(n=>{let e=Cd.find(t=>t[0]===n);return[n,e[1],e[2],X1[n]]})],q1={"ueber-uns":"users",karriere:"cap",kontakt:"mail",partner:"vendor",support:"bell",presse:"news"},K1=n=>{let e=Math.ceil(n.length/2),t=[];for(let i=0;i<e;i++)t.push(n[i]),n[i+e]&&t.push(n[i+e]);return t},Z1={plattform:()=>{let n=Wt.filter(t=>Et(t.id)),e=Za.filter(([t])=>Et(t));return`<div class="mega-grid" style="grid-template-columns:repeat(${n.length},minmax(0,1fr))">${n.map(t=>`<div class="mega-col">${Mn(t.icon)}<h4>${t.h}</h4><p>${t.tag}</p>${Bn(t.id,"Mehr erfahren")}<ul>${t.subs.filter(i=>Et(i[0])).map(i=>`<li><a href="#${i[0]}">${i[1]}</a></li>`).join("")}</ul></div>`).join("")}</div>${e.length?`<div class="mega-foot"><b>Plattform</b>${e.map(([t,i])=>`<a href="#${t}">${i}</a>`).join("")}</div>`:""}`},loesungen:()=>`<div class="mg mg-sol">${(Et("touren")?io(Os($t("tour"))+fi("vendor"),"","Klicken Sie sich in Ihrem eigenen Tempo durch die Nox-Plattform.","touren","Touren ansehen","Produkt-Tour ansehen"):io(Os($t("tour"))+Os(Vs(1)),"","F\xFCnf Blickwinkel auf Ihr Risiko, eine Note als gemeinsame Sprache.","plattform","Plattform ansehen","Plattform im \xDCberblick")).replace('class="tpic"','class="tpic mini"')}${io(Os(ct("laptop")),"","Ihre Mitarbeitenden nutzen KI l\xE4ngst. Sehen Sie, wohin die Daten gehen, setzen Sie verst\xE4ndliche Regeln und sichern Sie den Einsatz in drei Schritten.","ki-sicherheit","KI-Sicherheitszentrum ansehen","KI-Sicherheitszentrum")}<div><div class="mh">Branchen</div><div class="igrid">${hi.filter(n=>Fr(n.id)).map(n=>no(n.id,$1[n.id],n.name,n.short)).join("")}</div></div></div>`,ressourcen:()=>{let n=tr.filter(e=>Et(e[0]));return`<div class="mg mg-res"><div class="mfeat"><div class="mh" style="margin-bottom:10px">Lieferanten-Risiko-Management</div><p>Alles, was Sie brauchen, um ein Lieferanten-Programm aufzubauen: geordnet nach der Aufgabe, vor der Sie gerade stehen.</p>${Bn("leitfaden","Zum Leitfaden")}</div><div><div class="mh rule">Lernen</div><div class="igrid">${cf.filter(e=>Fr(e[0])).map(e=>no(e[0],e[3],e[1],e[2])).join("")}</div></div></div>${n.length?`<div class="mega-foot"><b>Compliance</b>${n.map(e=>`<a href="#${e[0]}">${e[1]}</a>`).join("")}</div>`:""}`},tools:()=>{let n=K1(Pi.filter(e=>e[0]!=="ki-richtlinie"&&Fr(e[0])).sort((e,t)=>Ii(e[0])-Ii(t[0])));return`<div class="mg mg-tools">${io(Os(ct("desk")),"KI-Richtlinien-Generator","Erstellen Sie kostenlos eine KI-Richtlinie samt Checkliste f\xFCr Ihr Team.","ki-richtlinie","KI-Richtlinie erstellen")}<div><div class="mh rule">Tools</div><div class="igrid">${no("pruefen","check","Gratis pr\xFCfen","DMARC, SPF, SSL und Header. Bericht per E-Mail.")}${n.map(e=>no(e[0],e[7],e[1],e[2])).join("")}</div></div></div>`},unternehmen:()=>`<div class="mg mg-co2">${io(Os(ct("alps")),"\xDCber Nox","Ein Projekt aus der Schweiz, im Aufbau und offen \xFCber den eigenen Stand.","ueber-uns","Mehr \xFCber Nox")}<div><div class="mh rule">Unternehmen</div><div class="igrid">${Ka.filter(([n])=>Fr(n)&&n!=="sicherheit").map(([n,e,t])=>no(n,q1[n]||"flag",e,t)).join("")}</div></div></div>`},$r=null,jc=0,Nv=()=>document.documentElement.style.setProperty("--mtop",Math.round(En.getBoundingClientRect().bottom)+"px");xt("[data-menu]",En).forEach(n=>{n.addEventListener("click",()=>$r===n.dataset.menu?mi():gv(n.dataset.menu)),n.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&performance.now()>jc&&(clearTimeout(jd),jd=setTimeout(()=>gv(n.dataset.menu),$r?40:140))}),n.addEventListener("pointerleave",()=>clearTimeout(jd))});xt(".nav-links>a, .nav-cta, .logo",En).forEach(n=>n.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&$r&&mi()}));ar.addEventListener("pointerleave",n=>{n.pointerType==="mouse"&&!(n.relatedTarget&&En.contains(n.relatedTarget))&&mi()});lf.addEventListener("click",mi);addEventListener("keydown",n=>{n.key==="Escape"&&mi()});ro=(n,e)=>`<details><summary>${n}<i class="chev"></i></summary><div class="sub">${e}</div></details>`,ui=n=>n.map(([e,t])=>`<a href="#${e}">${t}</a>`).join(""),ir=n=>n.filter(([e])=>Fr(e));Wr.innerHTML=ro("Plattform",ui(ir([["plattform","\xDCbersicht"]]))+Wt.filter(n=>Et(n.id)).map(n=>`<span class="grp">${n.h}</span>${ui([[n.id,n.name],...n.subs.filter(e=>Et(e[0])).map(e=>[e[0],e[1]])])}`).join("")+`<span class="grp">Mehr</span>${ui(ir(Za.slice(1)))}`)+ro("L\xF6sungen",ui(ir([["ki-sicherheit","KI-Sicherheitszentrum"],["leitfaden","Leitfaden Lieferanten-Risiko"]]))+`<span class="grp">Branchen</span>${ui(ir(hi.map(n=>[n.id,n.name])))}`)+(Et("preise")?'<a class="top" href="#preise">Preise</a>':"")+ro("Ressourcen",ui(ir(cf))+`<span class="grp">Compliance</span>${ui(ir(tr.map(n=>[n[0],n[1]])))}`)+ro("Tools",ui([["pruefen","Gratis pr\xFCfen"]])+ui(ir(Pi.map(n=>[n[0],n[1]])).sort((n,e)=>Ii(n[0])-Ii(e[0]))))+(Et("kunden")?'<a class="top" href="#kunden">Kunden</a>':"")+ro("Unternehmen",ui(ir(Ka)))+`<div class="acts">${Et("demo")?'<a class="btn btn--p" href="#demo">Demo buchen</a>':""}<a class="btn btn--g" href="#kontakt">Kontakt</a><a class="btn btn--g" href="#login">Login</a></div>`;Or(Wr);xt(".nav-links>a",En).forEach(n=>{Et(pi(n.getAttribute("href")))||n.remove()});xt(".nav-cta a",En).forEach(n=>{Et(pi(n.getAttribute("href")))||n.remove()});af.addEventListener("click",()=>{if(!!Wr.classList.contains("show"))return mi();Nv(),Wr.classList.add("show"),En.classList.add("open"),af.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden"});addEventListener("scroll",()=>{En.classList.toggle("stuck",scrollY>4),jc=Math.max(jc,performance.now()+300)},{passive:!0});addEventListener("resize",()=>{innerWidth>1200&&Wr.classList.contains("show")&&mi()});zr=(n,e)=>{let t=e.filter(([i])=>Et(i));return t.length?`<div><h4>${n}</h4><ul>${t.map(([i,r])=>`<li><a href="#${i}">${r}</a></li>`).join("")}</ul></div>`:""};we("#fcols").innerHTML=zr("Plattform",[...Za,["preise","Preise"]])+zr("Produkte",Wt.map(n=>[n.id,n.h]).concat([["asm","Angriffsfl\xE4chen-Management"],["schatten-ki","Schatten-KI"]]))+zr("L\xF6sungen",[["ki-sicherheit","KI-Sicherheit"],...hi.map(n=>[n.id,n.name]),["leitfaden","Leitfaden"]])+zr("Compliance",tr.map(n=>[n[0],n[1]]))+zr("Ressourcen",[["ressourcen","\xDCbersicht"],...cf.map(([n,e])=>[n,e])])+zr("Tools",Pi.map(n=>[n[0],n[1]]))+zr("Unternehmen",[...Ka.map(([n,e])=>[n,e]),["kunden","Kunden"],["login","Login"]]);we("#fcols").style.setProperty("--n",we("#fcols").children.length);xt("footer .f-bot a").forEach(n=>{Et(pi(n.getAttribute("href")))||n.remove()});if(mo){let n=document.body.dataset.menu||"";xt(".nav-links>*").forEach(e=>e.classList.toggle("cur",!!n&&e.dataset.menu===n)),xt('a.btn[href$="#login"]').forEach(e=>e.textContent=Gr()?"Dashboard":"Login");for(let e of["laptop","desk","alps"])new Image().src=`${Xc}${e}.jpg`}else{let t=function(f,g){let v=so[f];xt(".tab",n).forEach(m=>{let p=m.dataset.tab===f;m.setAttribute("aria-selected",p),m.tabIndex=p?0:-1,p&&g&&m.focus()}),e.innerHTML=`<div class="tabpanel fadein"><div class="txt"><h2 class="h-m">${v.h}</h2><p>${v.tag}</p><a class="btn btn--p" href="#${v.id}">${v.name} ansehen ${en}</a></div><div class="shot">${$t(v.id)}${fi(v.id)}</div></div>`,Or(e)},l=function(f,g){a=(f+s.length)%s.length,xt(".acc-card",i).forEach((v,m)=>v.classList.toggle("on",m===a)),xt("button",r).forEach((v,m)=>{v.classList.remove("on"),m===a&&(v.offsetWidth,v.classList.add("on"))}),clearTimeout(o),!qc&&c&&innerWidth>760&&(o=setTimeout(()=>l(a+1),g?12e3:7e3))};Or(Qc),Or(tf);for(let f of["marq"]){let g=we("#"+f);g.innerHTML+=g.innerHTML,xt(":scope > *",g).slice(g.children.length/2).forEach(v=>v.setAttribute("aria-hidden","true"))}(function(){let g=we("#typed"),v=["Domain","Lieferanten","Mitarbeitenden","Marke"];if(qc)return;let m=0,p=v[0].length,_=-1,M=34;setInterval(()=>{if(M>0){M--;return}p+=_,g.textContent=v[m].slice(0,p),_<0&&p===0?(m=(m+1)%v.length,_=1,M=4):_>0&&p===v[m].length&&(_=-1,M=34)},62)})();let n=we("#tabs"),e=we("#tabpanel");n.innerHTML=Wt.map((f,g)=>`<button class="tab" role="tab" type="button" data-tab="${f.id}" aria-selected="${g===0}" tabindex="${g?-1:0}">${Mn(f.icon)}${f.h}</button>`).join(""),n.addEventListener("click",f=>{let g=f.target.closest(".tab");g&&t(g.dataset.tab)}),n.addEventListener("keydown",f=>{let g=Wt.findIndex(m=>m.id===we('.tab[aria-selected="true"]',n).dataset.tab),v=f.key==="ArrowRight"?1:f.key==="ArrowLeft"?-1:0;v&&(f.preventDefault(),t(Wt[(g+v+Wt.length)%Wt.length].id,!0))}),t(Wt[0].id);let i=we("#acc"),r=we("#accTabs"),s=hi.slice(0,4);i.innerHTML=s.map((f,g)=>`<div class="acc-card${g===0?" on":""}" data-i="${g}" role="group" aria-label="${f.name}">${ct(f.photo,"",!0)}<div class="acc-in"><div><h3>${f.name}</h3><span class="tag">Anwendungsfall</span></div><div class="acc-foot"><p>${f.card}</p><a class="btn btn--s" href="#${f.id}">L\xF6sung ansehen ${en}</a></div></div></div>`).join(""),Or(i),r.innerHTML=s.map((f,g)=>`<button type="button" data-i="${g}" class="${g===0?"on":""}">${f.name}</button>`).join("");let a=0,o,c=!1;i.addEventListener("click",f=>{let g=f.target.closest(".acc-card");g&&!g.classList.contains("on")&&!f.target.closest("a")&&l(+g.dataset.i,!0)}),r.addEventListener("click",f=>{let g=f.target.closest("button");g&&l(+g.dataset.i,!0)}),new IntersectionObserver(([f])=>{c=f.isIntersecting,c?l(a):clearTimeout(o)},{threshold:.3}).observe(i),we("#recogPic").innerHTML=ct("report","Hand h\xE4lt einen gedruckten Nox-Bericht im Lampenlicht");let h=we("#globe"),u=null;try{u=new Intl.DisplayNames(["de-CH"],{type:"region"})}catch{}Yg(h,{accent:"#e5383b",name:f=>{try{return u&&/^[A-Z]{2}$/.test(f.id)&&u.of(f.id)||f.properties.n}catch{return f.properties.n}},chip:f=>`<span>${f}</span>`}),new MutationObserver(()=>{h.dataset.state==="nogl"&&(we("#gMsg").textContent="Die 3D-Weltkugel braucht WebGL. In diesem Browser ist es ausgeschaltet.")}).observe(h,{attributes:!0,attributeFilter:["data-state"]});for(let f of["laptop","desk","alps"])new Image().src=`${Xc}${f}.jpg`;nf(document),qs(pi(location.hash),!1)}v0(document)});fetch("/pages.json",{cache:"no-store"}).then(n=>n.ok?n.json():null).catch(()=>null).then(n=>(window.NOX_PAGES=n,Promise.resolve().then(()=>(Fv(),Y1))));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
