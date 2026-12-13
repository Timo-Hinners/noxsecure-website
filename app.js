(()=>{var xe=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};function fs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Lh(n,e){return(n%e+e)%e}function W0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function $0(n,e,t){return n!==e?(t-n)/(e-n):0}function Vs(n,e,t){return(1-t)*n+t*e}function X0(n,e,t,i){return Vs(n,e,1-Math.exp(-t*i))}function q0(n,e=1){return e-Math.abs(Lh(n,e*2)-e)}function K0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Z0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Y0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function j0(n,e){return n+Math.random()*(e-n)}function J0(n){return n*(.5-Math.random())}function Q0(n){n!==void 0&&($d=n);let e=$d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ev(n){return n*Os}function tv(n){return n*ts}function nv(n){return(n&n-1)===0&&n!==0}function iv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sv(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function kh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qf(){let n=$s("canvas");return n.style.display="block",n}function ns(n){n in qd||(qd[n]=!0,console.warn(n))}function ep(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function av(){let n={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=vi(r.r),r.g=vi(r.g),r.b=vi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pn?Gs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pr]:{primaries:e,whitePoint:i,transfer:Gs,toXYZ:Kd,fromXYZ:Zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Kd,fromXYZ:Zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Vc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Gc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){or.fromArray(n,s);let o=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),h=i.dot(or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function nh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function bv(n,e,t,i,r,s,a,o){let c;if(e.side===Ot?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===_i,o),c===null)return null;po.copy(o),po.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(po);return l<t.near||l>t.far?null:{distance:l,point:po.clone(),object:n}}function mo(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,co),n.getVertexPosition(c,ho),n.getVertexPosition(l,uo);let h=bv(n,e,t,i,co,ho,uo,of);if(h){let u=new k;Fi.getBarycoord(of,co,ho,uo,u),r&&(h.uv=Fi.getInterpolatedAttribute(r,o,c,l,u,new ke)),s&&(h.uv1=Fi.getInterpolatedAttribute(s,o,c,l,u,new ke)),a&&(h.normal=Fi.getInterpolatedAttribute(a,o,c,l,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};Fi.getNormal(co,ho,uo,d.normal),h.face=d,h.barycoord=u}return h}function br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Zt(n){let e={};for(let t=0;t<n.length;t++){let i=br(n[t]);for(let r in i)e[r]=i[r]}return e}function xv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}function vo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Bh(n,e,t,i){let r=Fv(i);switch(t){case Ah:return n*e;case Rh:return n*e/r.components*r.byteLength;case el:return n*e/r.components*r.byteLength;case Ch:return n*e*2/r.components*r.byteLength;case tl:return n*e*2/r.components*r.byteLength;case Th:return n*e*3/r.components*r.byteLength;case In:return n*e*4/r.components*r.byteLength;case nl:return n*e*4/r.components*r.byteLength;case fa:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:case al:return Math.max(n,16)*Math.max(e,8)/4;case il:case sl:return Math.max(n,8)*Math.max(e,8)/2;case ol:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wl:case El:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tl:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cl:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fv(n){switch(n){case Wn:case Sh:return{byteLength:1,components:1};case cs:case Mh:case hs:return{byteLength:2,components:1};case Jo:case Qo:return{byteLength:2,components:4};case Ki:case jo:case ii:return{byteLength:4,components:1};case wh:case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var $i,Xi,df,mh,ff,gh,pf,ti,_i,Ot,ni,bi,dr,vh,_h,bh,mf,Ui,gf,vf,_f,bf,xf,yf,Sf,Mf,bo,xo,wf,Ef,Af,Tf,Rf,Cf,If,Pf,Df,Vo,Ho,Go,fr,Wo,$o,Xo,qo,xh,Lf,Nf,xi,kf,Ff,Uf,zf,Bf,Of,Vf,yh,vr,_r,Ko,Zo,ua,zi,Vn,yo,Rn,Hf,da,_n,Yo,qi,Wn,Sh,Mh,cs,jo,Ki,ii,hs,Jo,Qo,us,wh,Eh,Ah,Th,In,es,ds,Rh,el,Ch,tl,nl,fa,pa,ma,ga,il,rl,sl,al,ol,ll,cl,hl,ul,dl,fl,pl,ml,gl,vl,_l,bl,xl,yl,Sl,Ml,wl,El,Al,Tl,Rl,Cl,Il,Hs,So,_o,oh,lh,ch,Gf,Wf,Ih,$f,Pn,tn,pr,Gs,ht,hr,hh,Xf,qf,Kf,Ph,Zf,Yf,jf,Jf,uh,Dh,Hn,Ws,Jn,Wt,$d,Os,ts,Nh,ke,Cn,k,Bc,Xd,Ve,Oc,qd,Kd,Zd,st,Or,Mo,ov,is,lv,Hc,Kt,Mt,wo,Qn,Xs,Eo,Bi,di,zn,Qa,Vr,Hr,Gr,Ii,Pi,ar,Fs,eo,to,or,cv,Us,Wc,Oi,fi,$c,no,Di,Xc,io,qc,Vi,It,Wr,Bn,hv,uv,Li,ro,gn,Yd,jd,Gn,qs,dv,Jd,$r,pi,so,zs,fv,pv,Qd,ef,tf,nf,mv,Xr,Kc,rn,On,mi,Zc,gi,qr,Kr,rf,Yc,jc,Jc,Qc,eh,th,Fi,tp,Ni,ao,nt,$t,gv,Hi,Ks,Dt,oo,vv,nn,Zs,Ys,qt,_v,An,ih,Zr,vn,Bs,Bt,ei,sf,lr,lo,af,co,ho,uo,rh,fo,of,po,sn,rs,np,yv,Sv,bn,js,ki,lf,cf,Xt,Yr,jr,Ao,Js,To,ur,Mv,ss,Qs,sh,wv,Ev,Tn,cr,Av,go,as,mr,ea,ta,Ro,na,ia,ra,sa,Co,Io,gr,Po,Do,Lo,xn,Gi,No,ko,Fo,aa,Wi,Uo,zo,ip,Bo,oa,ah,hf,uf,dh,la,fh,os,ca,Oo,Uh,Rv,zh,Cv,Iv,Pv,Dv,Lv,Nv,kv,ph,vt,Aw,ls,ha,Oh=xe(()=>{$i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},df=0,mh=1,ff=2,gh=1,pf=2,ti=3,_i=0,Ot=1,ni=2,bi=0,dr=1,vh=2,_h=3,bh=4,mf=5,Ui=100,gf=101,vf=102,_f=103,bf=104,xf=200,yf=201,Sf=202,Mf=203,bo=204,xo=205,wf=206,Ef=207,Af=208,Tf=209,Rf=210,Cf=211,If=212,Pf=213,Df=214,Vo=0,Ho=1,Go=2,fr=3,Wo=4,$o=5,Xo=6,qo=7,xh=0,Lf=1,Nf=2,xi=0,kf=1,Ff=2,Uf=3,zf=4,Bf=5,Of=6,Vf=7,yh=300,vr=301,_r=302,Ko=303,Zo=304,ua=306,zi=1e3,Vn=1001,yo=1002,Rn=1003,Hf=1004,da=1005,_n=1006,Yo=1007,qi=1008,Wn=1009,Sh=1010,Mh=1011,cs=1012,jo=1013,Ki=1014,ii=1015,hs=1016,Jo=1017,Qo=1018,us=1020,wh=35902,Eh=35899,Ah=1021,Th=1022,In=1023,es=1026,ds=1027,Rh=1028,el=1029,Ch=1030,tl=1031,nl=1033,fa=33776,pa=33777,ma=33778,ga=33779,il=35840,rl=35841,sl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,vl=37815,_l=37816,bl=37817,xl=37818,yl=37819,Sl=37820,Ml=37821,wl=36492,El=36494,Al=36495,Tl=36283,Rl=36284,Cl=36285,Il=36286,Hs=2300,So=2301,_o=2302,oh=2400,lh=2401,ch=2402,Gf=3200,Wf=3201,Ih=0,$f=1,Pn="",tn="srgb",pr="srgb-linear",Gs="linear",ht="srgb",hr=7680,hh=519,Xf=512,qf=513,Kf=514,Ph=515,Zf=516,Yf=517,jf=518,Jf=519,uh=35044,Dh="300 es",Hn=2e3,Ws=2001,Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$d=1234567,Os=Math.PI/180,ts=180/Math.PI;Nh={DEG2RAD:Os,RAD2DEG:ts,generateUUID:fs,clamp:Je,euclideanModulo:Lh,mapLinear:W0,inverseLerp:$0,lerp:Vs,damp:X0,pingpong:q0,smoothstep:K0,smootherstep:Z0,randInt:Y0,randFloat:j0,randFloatSpread:J0,seededRandom:Q0,degToRad:ev,radToDeg:tv,isPowerOfTwo:nv,ceilPowerOfTwo:iv,floorPowerOfTwo:rv,setQuaternionFromProperEuler:sv,normalize:en,denormalize:Jr},ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*v,M=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let T=Math.sqrt(w),E=Math.atan2(T,p*M);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let _=o*M;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),u=o(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new k,Xd=new Cn,Ve=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=r[0],m=r[3],p=r[6],M=r[1],w=r[4],_=r[7],T=r[2],E=r[5],C=r[8];return s[0]=a*v+o*M+c*T,s[3]=a*m+o*w+c*E,s[6]=a*p+o*_+c*C,s[1]=l*v+h*M+u*T,s[4]=l*m+h*w+u*E,s[7]=l*p+h*_+u*C,s[2]=d*v+f*M+g*T,s[5]=d*m+f*w+g*E,s[8]=d*p+f*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,g=t*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Oc.makeScale(e,t)),this}rotate(e){return this.premultiply(Oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new Ve;qd={};Kd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st=av();Mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Or===void 0&&(Or=$s("canvas")),Or.width=e.width,Or.height=e.height;let r=Or.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Or}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=vi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ov=0,is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Vc(r[a].image)):s.push(Vc(r[a]))}else s=Vc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};lv=0,Hc=new k,Kt=class n extends Jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vn,r=Vn,s=_n,a=qi,o=In,c=Wn,l=n.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=fs(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=yh;Kt.DEFAULT_ANISOTROPY=1;Mt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,_=(f+1)/2,T=(p+1)/2,E=(h+d)/4,C=(u+v)/4,I=(g+m)/4;return w>_&&w>T?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=E/i,s=C/i):_>T?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=E/r,s=I/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=C/s,r=I/s),this.set(i,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends Jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Kt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new is(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends wo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xs=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Eo=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(s,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qa.copy(i.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),eo.subVectors(this.max,Fs),Vr.subVectors(e.a,Fs),Hr.subVectors(e.b,Fs),Gr.subVectors(e.c,Fs),Ii.subVectors(Hr,Vr),Pi.subVectors(Gr,Hr),ar.subVectors(Vr,Gr);let t=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-ar.z,ar.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,ar.z,0,-ar.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-ar.y,ar.x,0];return!Gc(t,Vr,Hr,Gr,eo)||(t=[1,0,0,0,1,0,0,0,1],!Gc(t,Vr,Hr,Gr,eo))?!1:(to.crossVectors(Ii,Pi),t=[to.x,to.y,to.z],Gc(t,Vr,Hr,Gr,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new k,new k,new k,new k,new k,new k,new k,new k],zn=new k,Qa=new Bi,Vr=new k,Hr=new k,Gr=new k,Ii=new k,Pi=new k,ar=new k,Fs=new k,eo=new k,to=new k,or=new k;cv=new Bi,Us=new k,Wc=new k,Oi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let t=Us.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Us,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Wc)),this.expandByPoint(Us.copy(e.center).sub(Wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fi=new k,$c=new k,no=new k,Di=new k,Xc=new k,io=new k,qc=new k,Vi=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$c.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),Di.copy(this.origin).sub($c);let s=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=Di.dot(this.direction),c=-Di.dot(no),l=Di.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($c).addScaledVector(no,d),f}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let i=fi.dot(this.direction),r=fi.dot(fi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,r,s){Xc.subVectors(t,e),io.subVectors(i,e),qc.crossVectors(Xc,io);let a=this.direction.dot(qc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,e);let c=o*this.direction.dot(io.crossVectors(Di,io));if(c<0)return null;let l=o*this.direction.dot(Xc.cross(Di));if(l<0||c+l>a)return null;let h=-o*Di.dot(qc);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class n{constructor(e,t,i,r,s,a,o,c,l,h,u,d,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,i,r,s,a,o,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Wr.setFromMatrixColumn(e,0).length(),s=1/Wr.setFromMatrixColumn(e,1).length(),a=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hv,e,uv)}lookAt(e,t,i){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Li.crossVectors(i,gn),Li.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Li.crossVectors(i,gn)),Li.normalize(),ro.crossVectors(gn,Li),r[0]=Li.x,r[4]=ro.x,r[8]=gn.x,r[1]=Li.y,r[5]=ro.y,r[9]=gn.y,r[2]=Li.z,r[6]=ro.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],w=i[7],_=i[11],T=i[15],E=r[0],C=r[4],I=r[8],y=r[12],x=r[1],R=r[5],U=r[9],O=r[13],H=r[2],D=r[6],B=r[10],Z=r[14],V=r[3],Q=r[7],le=r[11],fe=r[15];return s[0]=a*E+o*x+c*H+l*V,s[4]=a*C+o*R+c*D+l*Q,s[8]=a*I+o*U+c*B+l*le,s[12]=a*y+o*O+c*Z+l*fe,s[1]=h*E+u*x+d*H+f*V,s[5]=h*C+u*R+d*D+f*Q,s[9]=h*I+u*U+d*B+f*le,s[13]=h*y+u*O+d*Z+f*fe,s[2]=g*E+v*x+m*H+p*V,s[6]=g*C+v*R+m*D+p*Q,s[10]=g*I+v*U+m*B+p*le,s[14]=g*y+v*O+m*Z+p*fe,s[3]=M*E+w*x+_*H+T*V,s[7]=M*C+w*R+_*D+T*Q,s[11]=M*I+w*U+_*B+T*le,s[15]=M*y+w*O+_*Z+T*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*o*d+i*l*d+r*o*f-i*c*f)+v*(+t*c*f-t*l*d+s*a*d-r*a*f+r*l*h-s*c*h)+m*(+t*l*u-t*o*f-s*a*u+i*a*f+s*o*h-i*l*h)+p*(-r*o*h-t*c*u+t*o*d+r*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=u*m*l-v*d*l+v*c*f-o*m*f-u*c*p+o*d*p,w=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,_=h*v*l-g*u*l+g*o*f-a*v*f-h*o*p+a*u*p,T=g*u*c-h*v*c-g*o*d+a*v*d+h*o*m-a*u*m,E=t*M+i*w+r*_+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=M*C,e[1]=(v*d*s-u*m*s-v*r*f+i*m*f+u*r*p-i*d*p)*C,e[2]=(o*m*s-v*c*s+v*r*l-i*m*l-o*r*p+i*c*p)*C,e[3]=(u*c*s-o*d*s-u*r*l+i*d*l+o*r*f-i*c*f)*C,e[4]=w*C,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*C,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*p-t*c*p)*C,e[7]=(a*d*s-h*c*s+h*r*l-t*d*l-a*r*f+t*c*f)*C,e[8]=_*C,e[9]=(g*u*s-h*v*s-g*i*f+t*v*f+h*i*p-t*u*p)*C,e[10]=(a*v*s-g*o*s+g*i*l-t*v*l-a*i*p+t*o*p)*C,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*f-t*o*f)*C,e[12]=T*C,e[13]=(h*v*r-g*u*r+g*i*d-t*v*d-h*i*m+t*u*m)*C,e[14]=(g*o*r-a*v*r-g*i*c+t*v*c+a*i*m-t*o*m)*C,e[15]=(a*u*r-h*o*r+h*i*c-t*u*c-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,g=s*u,v=a*h,m=a*u,p=o*u,M=c*l,w=c*h,_=c*u,T=i.x,E=i.y,C=i.z;return r[0]=(1-(v+p))*T,r[1]=(f+_)*T,r[2]=(g-w)*T,r[3]=0,r[4]=(f-_)*E,r[5]=(1-(d+p))*E,r[6]=(m+M)*E,r[7]=0,r[8]=(g+w)*C,r[9]=(m-M)*C,r[10]=(1-(d+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Wr.set(r[0],r[1],r[2]).length(),a=Wr.set(r[4],r[5],r[6]).length(),o=Wr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Bn.copy(this);let l=1/s,h=1/a,u=1/o;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Hn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),g,v;if(c)g=s/(a-s),v=a*s/(a-s);else if(o===Hn)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Ws)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Hn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),g,v;if(c)g=1/(a-s),v=a/(a-s);else if(o===Hn)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Ws)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Wr=new k,Bn=new It,hv=new k(0,0,0),uv=new k(1,1,1),Li=new k,ro=new k,gn=new k,Yd=new It,jd=new Cn,Gn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jd.setFromEuler(this),this.setFromQuaternion(jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dv=0,Jd=new k,$r=new Cn,pi=new It,so=new k,zs=new k,fv=new k,pv=new Cn,Qd=new k(1,0,0),ef=new k(0,1,0),tf=new k(0,0,1),nf={type:"added"},mv={type:"removed"},Xr={type:"childadded",child:null},Kc={type:"childremoved",child:null},rn=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Gn,i=new Cn,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new It},normalMatrix:{value:new Ve}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Qd,e)}rotateY(e){return this.rotateOnAxis(ef,e)}rotateZ(e){return this.rotateOnAxis(tf,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qd,e)}translateY(e){return this.translateOnAxis(ef,e)}translateZ(e){return this.translateOnAxis(tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(zs,so,this.up):pi.lookAt(so,zs,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(pi),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nf),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mv),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nf),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,fv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,pv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};rn.DEFAULT_UP=new k(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;On=new k,mi=new k,Zc=new k,gi=new k,qr=new k,Kr=new k,rf=new k,Yc=new k,jc=new k,Jc=new k,Qc=new Mt,eh=new Mt,th=new Mt,Fi=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),On.subVectors(e,t),r.cross(On);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){On.subVectors(r,t),mi.subVectors(i,t),Zc.subVectors(e,t);let a=On.dot(On),o=On.dot(mi),c=On.dot(Zc),l=mi.dot(mi),h=mi.dot(Zc),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Qc.setScalar(0),eh.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,i),th.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qc,s.x),a.addScaledVector(eh,s.y),a.addScaledVector(th,s.z),a}static isFrontFacing(e,t,i,r){return On.subVectors(i,t),mi.subVectors(e,t),On.cross(mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),On.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;qr.subVectors(r,i),Kr.subVectors(s,i),Yc.subVectors(e,i);let c=qr.dot(Yc),l=Kr.dot(Yc);if(c<=0&&l<=0)return t.copy(i);jc.subVectors(e,r);let h=qr.dot(jc),u=Kr.dot(jc);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(qr,a);Jc.subVectors(e,s);let f=qr.dot(Jc),g=Kr.dot(Jc);if(g>=0&&f<=g)return t.copy(s);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Kr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return rf.subVectors(s,r),o=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(rf,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(qr,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ao={h:0,s:0,l:0};nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=Lh(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=nh(a,s,e+1/3),this.g=nh(a,s,e),this.b=nh(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=tp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return st.workingToColorSpace($t.copy(this),e),Math.round(Je($t.r*255,0,255))*65536+Math.round(Je($t.g*255,0,255))*256+Math.round(Je($t.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace($t.copy(this),t);let i=$t.r,r=$t.g,s=$t.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=tn){st.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,r=$t.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(ao);let i=Vs(Ni.h,ao.h,t),r=Vs(Ni.s,ao.s,t),s=Vs(Ni.l,ao.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new nt;nt.NAMES=tp;gv=0,Hi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=dr,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=xo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bo&&(i.blendSrc=this.blendSrc),this.blendDst!==xo&&(i.blendDst=this.blendDst),this.blendEquation!==Ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ks=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dt=new k,oo=new ke,vv=0,nn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uh,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=en(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uh&&(e.usage=this.usage),e}},Zs=class extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ys=class extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},qt=class extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},_v=0,An=new It,ih=new rn,Zr=new k,vn=new Bi,Bs=new Bi,Bt=new k,ei=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kh(e)?Ys:Zs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,i){return An.makeTranslation(e,t,i),this.applyMatrix4(An),this}scale(e,t,i){return An.makeScale(e,t,i),this.applyMatrix4(An),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(vn.min,Bs.min),vn.expandByPoint(Bt),Bt.addVectors(vn.max,Bs.max),vn.expandByPoint(Bt)):(vn.expandByPoint(Bs.min),vn.expandByPoint(Bs.max))}vn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Bt.fromBufferAttribute(o,l),c&&(Zr.fromBufferAttribute(e,l),Bt.add(Zr)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<i.count;I++)o[I]=new k,c[I]=new k;let l=new k,h=new k,u=new k,d=new ke,f=new ke,g=new ke,v=new k,m=new k;function p(I,y,x){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,x),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,x),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[I].add(v),o[y].add(v),o[x].add(v),c[I].add(m),c[y].add(m),c[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,y=M.length;I<y;++I){let x=M[I],R=x.start,U=x.count;for(let O=R,H=R+U;O<H;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let w=new k,_=new k,T=new k,E=new k;function C(I){T.fromBufferAttribute(r,I),E.copy(T);let y=o[I];w.copy(y),w.sub(T.multiplyScalar(T.dot(y))).normalize(),_.crossVectors(E,y);let R=_.dot(c[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,R)}for(let I=0,y=M.length;I<y;++I){let x=M[I],R=x.start,U=x.count;for(let O=R,H=R+U;O<H;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new k,s=new k,a=new k,o=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new nn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new It,lr=new Vi,lo=new Oi,af=new k,co=new k,ho=new k,uo=new k,rh=new k,fo=new k,of=new k,po=new k,sn=class extends rn{constructor(e=new ei,t=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){fo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(rh.fromBufferAttribute(u,e),a?fo.addScaledVector(rh,h):fo.addScaledVector(rh.sub(t),h))}t.add(fo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),lr.copy(e.ray).recast(e.near),!(lo.containsPoint(lr.origin)===!1&&(lr.intersectSphere(lo,af)===null||lr.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(sf.copy(s).invert(),lr.copy(e.ray).applyMatrix4(sf),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=w;_<T;_+=3){let E=o.getX(_),C=o.getX(_+1),I=o.getX(_+2);r=mo(this,p,e,i,l,h,u,E,C,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=o.getX(m),w=o.getX(m+1),_=o.getX(m+2);r=mo(this,a,e,i,l,h,u,M,w,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=w;_<T;_+=3){let E=_,C=_+1,I=_+2;r=mo(this,p,e,i,l,h,u,E,C,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=m,w=m+1,_=m+2;r=mo(this,a,e,i,l,h,u,M,w,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};rs=class n extends ei{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(v,m,p,M,w,_,T,E,C,I,y){let x=_/C,R=T/I,U=_/2,O=T/2,H=E/2,D=C+1,B=I+1,Z=0,V=0,Q=new k;for(let le=0;le<B;le++){let fe=le*R-O;for(let Le=0;Le<D;Le++){let Ye=Le*x-U;Q[v]=Ye*M,Q[m]=fe*w,Q[p]=H,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Le/C),u.push(1-le/I),Z+=1}}for(let le=0;le<I;le++)for(let fe=0;fe<C;fe++){let Le=d+fe+D*le,Ye=d+fe+D*(le+1),at=d+(fe+1)+D*(le+1),Xe=d+(fe+1)+D*le;c.push(Le,Ye,Xe),c.push(Ye,at,Xe),V+=6}o.addGroup(f,V,y),f+=V,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};np={clone:br,merge:Zt},yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yv,this.fragmentShader=Sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=xv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},js=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new k,lf=new ke,cf=new ke,Xt=class extends js{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,lf,cf),t.subVectors(cf,lf)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Os*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yr=-90,jr=1,Ao=class extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xt(Yr,jr,e,t);r.layers=this.layers,this.add(r);let s=new Xt(Yr,jr,e,t);s.layers=this.layers,this.add(s);let a=new Xt(Yr,jr,e,t);a.layers=this.layers,this.add(a);let o=new Xt(Yr,jr,e,t);o.layers=this.layers,this.add(o);let c=new Xt(Yr,jr,e,t);c.layers=this.layers,this.add(c);let l=new Xt(Yr,jr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Js=class extends Kt{constructor(e=[],t=vr,i,r,s,a,o,c,l,h){super(e,t,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},To=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Js(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rs(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:bi});s.uniforms.tEquirect.value=t;let a=new sn(r,s),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=_n),new Ao(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},ur=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mv={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mv)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ur;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qs=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},sh=new k,wv=new k,Ev=new Ve,Tn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=sh.subVectors(i,t).cross(wv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(sh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ev.getNormalMatrix(e),r=this.coplanarPoint(sh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new Oi,Av=new ke(.5,.5),go=new k,as=class{constructor(e=new Tn,t=new Tn,i=new Tn,r=new Tn,s=new Tn,a=new Tn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],M=s[12],w=s[13],_=s[14],T=s[15];if(r[0].setComponents(l-a,f-h,p-g,T-M).normalize(),r[1].setComponents(l+a,f+h,p+g,T+M).normalize(),r[2].setComponents(l+o,f+u,p+v,T+w).normalize(),r[3].setComponents(l-o,f-u,p-v,T-w).normalize(),i)r[4].setComponents(c,d,m,_).normalize(),r[5].setComponents(l-c,f-d,p-m,T-_).normalize();else if(r[4].setComponents(l-c,f-d,p-m,T-_).normalize(),t===Hn)r[5].setComponents(l+c,f+d,p+m,T+_).normalize();else if(t===Ws)r[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);let t=Av.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(go.x=r.normal.x>0?e.max.x:e.min.x,go.y=r.normal.y>0?e.max.y:e.min.y,go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mr=class extends Kt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ea=class extends Kt{constructor(e,t,i=Ki,r,s,a,o=Rn,c=Rn,l,h=es,u=1){if(h!==es&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ta=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ro=class n extends ei{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let w=new k,_=new k,T=new k;for(let E=0;E<t.length;E+=3)f(t[E+0],w),f(t[E+1],_),f(t[E+2],T),c(w,_,T,M)}function c(M,w,_,T){let E=T+1,C=[];for(let I=0;I<=E;I++){C[I]=[];let y=M.clone().lerp(_,I/E),x=w.clone().lerp(_,I/E),R=E-I;for(let U=0;U<=R;U++)U===0&&I===E?C[I][U]=y:C[I][U]=y.clone().lerp(x,U/R)}for(let I=0;I<E;I++)for(let y=0;y<2*(E-I)-1;y++){let x=Math.floor(y/2);y%2===0?(d(C[I][x+1]),d(C[I+1][x]),d(C[I][x])):(d(C[I][x+1]),d(C[I+1][x+1]),d(C[I+1][x]))}}function l(M){let w=new k;for(let _=0;_<s.length;_+=3)w.x=s[_+0],w.y=s[_+1],w.z=s[_+2],w.normalize().multiplyScalar(M),s[_+0]=w.x,s[_+1]=w.y,s[_+2]=w.z}function h(){let M=new k;for(let w=0;w<s.length;w+=3){M.x=s[w+0],M.y=s[w+1],M.z=s[w+2];let _=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(_,1-T)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){let w=a[M+0],_=a[M+2],T=a[M+4],E=Math.max(w,_,T),C=Math.min(w,_,T);E>.9&&C<.1&&(w<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,w){let _=M*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function g(){let M=new k,w=new k,_=new k,T=new k,E=new ke,C=new ke,I=new ke;for(let y=0,x=0;y<s.length;y+=9,x+=6){M.set(s[y+0],s[y+1],s[y+2]),w.set(s[y+3],s[y+4],s[y+5]),_.set(s[y+6],s[y+7],s[y+8]),E.set(a[x+0],a[x+1]),C.set(a[x+2],a[x+3]),I.set(a[x+4],a[x+5]),T.copy(M).add(w).add(_).divideScalar(3);let R=m(T);v(E,x+0,M,R),v(C,x+2,w,R),v(I,x+4,_,R)}}function v(M,w,_,T){T<0&&M.x===1&&(a[w]=M.x-1),_.x===0&&_.z===0&&(a[w]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},na=class n extends Ro{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ia=class n extends ei{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*d-a;for(let w=0;w<l;w++){let _=w*u-s;g.push(_,-M,0),v.push(0,0,1),m.push(w/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let w=M+l*p,_=M+l*(p+1),T=M+1+l*(p+1),E=M+1+l*p;f.push(w,_,E),f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ra=class n extends ei{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new k,d=new k,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let M=[],w=p/i,_=0;p===0&&a===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(r+E*s)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(r+E*s)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-w),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let w=h[p][M+1],_=h[p][M],T=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&f.push(w,_,E),(p!==i-1||c<Math.PI)&&f.push(_,T,E)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},sa=class extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Co=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};gr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Po=class extends gr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:s=e,o=2*t-i;break;case ch:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,c=2*i-t;break;case ch:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let T=0;T!==o;++T)s[T]=p*a[h+T]+M*a[l+T]+w*a[c+T]+_*a[u+T];return s}},Do=class extends gr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Lo=class extends gr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vo(t,this.TimeBufferType),this.values=vo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vo(e.times,Array),values:vo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return _o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Tv(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===_o,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=So;Gi=class extends xn{constructor(e,t,i){super(e,t,i)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Hs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;No=class extends xn{constructor(e,t,i,r){super(e,t,i,r)}};No.prototype.ValueTypeName="color";ko=class extends xn{constructor(e,t,i,r){super(e,t,i,r)}};ko.prototype.ValueTypeName="number";Fo=class extends gr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Cn.slerpFlat(s,0,a,l-o,a,l,c);return s}},aa=class extends xn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;Wi=class extends xn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Hs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;Uo=class extends xn{constructor(e,t,i,r){super(e,t,i,r)}};Uo.prototype.ValueTypeName="vector";zo=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ip=new zo,Bo=class{constructor(e){this.manager=e!==void 0?e:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";oa=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ah=new It,hf=new k,uf=new k,dh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},la=class extends js{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fh=class extends dh{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ca=class extends oa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Oo=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Uh="\\[\\]\\.:\\/",Rv=new RegExp("["+Uh+"]","g"),zh="[^"+Uh+"]",Cv="[^"+Uh.replace("\\.","")+"]",Iv=/((?:WC+[\/:])*)/.source.replace("WC",zh),Pv=/(WCOD+)?/.source.replace("WCOD",Cv),Dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),Nv=new RegExp("^"+Iv+Pv+Dv+Lv+"$"),kv=["material","materials","bones","map"],ph=class{constructor(e,t,i){let r=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rv,"")}static parseTrackName(e){let t=Nv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);kv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=ph;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Aw=new Float32Array(1),ls=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ha=class extends Jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Tp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function zv(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}function bx(n,e,t,i,r,s,a){let o=new nt(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function v(w){let _=!1,T=g(w);T===null?p(o,c):T&&T.isColor&&(p(T,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===ua)?(h===void 0&&(h=new sn(new rs(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:br(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),xr.copy(_.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_x.makeRotationFromEuler(xr)),h.material.toneMapped=st.getTransfer(T.colorSpace)!==ht,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new sn(new ia(2,2),new bn({name:"BackgroundMaterial",uniforms:br(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=st.getTransfer(T.colorSpace)!==ht,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,_){w.getRGB(Pl,Fh(n)),i.buffers.color.setClear(Pl.r,Pl.g,Pl.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:v,addToRenderList:m,dispose:M}}function xx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(x,R,U,O,H){let D=!1,B=u(O,U,R);s!==B&&(s=B,l(s.object)),D=f(x,O,U,H),D&&g(x,O,U,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(x,R,U,O),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function u(x,R,U){let O=U.wireframe===!0,H=i[x.id];H===void 0&&(H={},i[x.id]=H);let D=H[R.id];D===void 0&&(D={},H[R.id]=D);let B=D[O];return B===void 0&&(B=d(c()),D[O]=B),B}function d(x){let R=[],U=[],O=[];for(let H=0;H<t;H++)R[H]=0,U[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,R,U,O){let H=s.attributes,D=R.attributes,B=0,Z=U.getAttributes();for(let V in Z)if(Z[V].location>=0){let le=H[V],fe=D[V];if(fe===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(fe=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(fe=x.instanceColor)),le===void 0||le.attribute!==fe||fe&&le.data!==fe.data)return!0;B++}return s.attributesNum!==B||s.index!==O}function g(x,R,U,O){let H={},D=R.attributes,B=0,Z=U.getAttributes();for(let V in Z)if(Z[V].location>=0){let le=D[V];le===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(le=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(le=x.instanceColor));let fe={};fe.attribute=le,le&&le.data&&(fe.data=le.data),H[V]=fe,B++}s.attributes=H,s.attributesNum=B,s.index=O}function v(){let x=s.newAttributes;for(let R=0,U=x.length;R<U;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){let U=s.newAttributes,O=s.enabledAttributes,H=s.attributeDivisors;U[x]=1,O[x]===0&&(n.enableVertexAttribArray(x),O[x]=1),H[x]!==R&&(n.vertexAttribDivisor(x,R),H[x]=R)}function M(){let x=s.newAttributes,R=s.enabledAttributes;for(let U=0,O=R.length;U<O;U++)R[U]!==x[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function w(x,R,U,O,H,D,B){B===!0?n.vertexAttribIPointer(x,R,U,H,D):n.vertexAttribPointer(x,R,U,O,H,D)}function _(x,R,U,O){v();let H=O.attributes,D=U.getAttributes(),B=R.defaultAttributeValues;for(let Z in D){let V=D[Z];if(V.location>=0){let Q=H[Z];if(Q===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let le=Q.normalized,fe=Q.itemSize,Le=e.get(Q);if(Le===void 0)continue;let Ye=Le.buffer,at=Le.type,Xe=Le.bytesPerElement,K=at===n.INT||at===n.UNSIGNED_INT||Q.gpuType===jo;if(Q.isInterleavedBufferAttribute){let j=Q.data,me=j.stride,Ce=Q.offset;if(j.isInstancedInterleavedBuffer){for(let ye=0;ye<V.locationSize;ye++)p(V.location+ye,j.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<V.locationSize;ye++)m(V.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let ye=0;ye<V.locationSize;ye++)w(V.location+ye,fe/V.locationSize,at,le,me*Xe,(Ce+fe/V.locationSize*ye)*Xe,K)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)p(V.location+j,Q.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<V.locationSize;j++)m(V.location+j);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let j=0;j<V.locationSize;j++)w(V.location+j,fe/V.locationSize,at,le,fe*Xe,fe/V.locationSize*j*Xe,K)}}else if(B!==void 0){let le=B[Z];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(V.location,le);break;case 3:n.vertexAttrib3fv(V.location,le);break;case 4:n.vertexAttrib4fv(V.location,le);break;default:n.vertexAttrib1fv(V.location,le)}}}}M()}function T(){I();for(let x in i){let R=i[x];for(let U in R){let O=R[U];for(let H in O)h(O[H].object),delete O[H];delete R[U]}delete i[x]}}function E(x){if(i[x.id]===void 0)return;let R=i[x.id];for(let U in R){let O=R[U];for(let H in O)h(O[H].object),delete O[H];delete R[U]}delete i[x.id]}function C(x){for(let R in i){let U=i[R];if(U[x.id]===void 0)continue;let O=U[x.id];for(let H in O)h(O[H].object),delete O[H];delete U[x.id]}}function I(){y(),a=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function yx(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Sx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==In&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Wn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ii&&!I)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function Mx(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Tn,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let M=s?0:i,w=M*4,_=p.clippingState||null;c.value=_,_=h(g,d,w,f);for(let T=0;T!==w;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,_=f;w!==v;++w,_+=4)a.copy(u[w]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function wx(n){let e=new WeakMap;function t(a,o){return o===Ko?a.mapping=vr:o===Zo&&(a.mapping=_r),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ko||o===Zo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new To(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Ax(n){let e=[],t=[],i=[],r=n,s=n-ms+1+rp.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-ms?c=rp[a-n+ms-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),w=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,I=E>2?0:-1,y=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(y,v*g*E),w.set(d,m*g*E);let x=[E,E,E,E,E,E];_.set(x,p*g*E)}let T=new ei;T.setAttribute("position",new nn(M,v)),T.setAttribute("uv",new nn(w,m)),T.setAttribute("faceIndex",new nn(_,p)),e.push(T),r>ms&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function op(n,e,t){let i=new Qn(n,e,t);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Tx(n,e,t){let i=new Float32Array(Mr),r=new k(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:tu(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function lp(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function cp(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function Rx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ko||c===Zo,h=c===vr||c===_r;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Nl(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Nl(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Cx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ns("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ix(n,e,t,i){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let w=0,_=M.length;w<_;w+=3){let T=M[w+0],E=M[w+1],C=M[w+2];d.push(T,E,E,C,C,T)}}else if(g!==void 0){let M=g.array;v=g.version;for(let w=0,_=M.length/3-1;w<_;w+=3){let T=w+0,E=w+1,C=w+2;d.push(T,E,E,C,C,T)}}else return;let m=new(kh(d)?Ys:Zs)(d,1);m.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Px(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Lx(n,e,t){let i=new WeakMap,r=new Mt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let y=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let _=o.attributes.position.count*w,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*T*4*u),C=new Xs(E,_,T,u);C.type=ii,C.needsUpdate=!0;let I=w*4;for(let x=0;x<u;x++){let R=m[x],U=p[x],O=M[x],H=_*T*4*x;for(let D=0;D<R.count;D++){let B=D*I;f===!0&&(r.fromBufferAttribute(R,D),E[H+B+0]=r.x,E[H+B+1]=r.y,E[H+B+2]=r.z,E[H+B+3]=0),g===!0&&(r.fromBufferAttribute(U,D),E[H+B+4]=r.x,E[H+B+5]=r.y,E[H+B+6]=r.z,E[H+B+7]=0),v===!0&&(r.fromBufferAttribute(O,D),E[H+B+8]=r.x,E[H+B+9]=r.y,E[H+B+10]=r.z,E[H+B+11]=O.itemSize===4?r.w:1)}}d={count:u,texture:C,size:new ke(_,T)},i.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Nx(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}function vs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=up[r];if(s===void 0&&(s=new Float32Array(r),up[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fl(n,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function Bx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,i))return;mp.set(i),n.uniformMatrix2fv(this.addr,!1,mp),Nt(t,i)}}function Ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),Nt(t,i)}}function Vx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Lt(t,i))return;fp.set(i),n.uniformMatrix4fv(this.addr,!1,fp),Nt(t,i)}}function Hx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function $x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function Xx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function Kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function Yx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(hp.compareFunction=Ph,s=hp):s=Rp,t.setTexture2D(e||s,r)}function jx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ip,r)}function Jx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Pp,r)}function Qx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Cp,r)}function ey(n){switch(n){case 5126:return kx;case 35664:return Fx;case 35665:return Ux;case 35666:return zx;case 35674:return Bx;case 35675:return Ox;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return $x;case 5125:return Xx;case 36294:return qx;case 36295:return Kx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Qx}}function ty(n,e){n.uniform1fv(this.addr,e)}function ny(n,e){let t=vs(e,this.size,2);n.uniform2fv(this.addr,t)}function iy(n,e){let t=vs(e,this.size,3);n.uniform3fv(this.addr,t)}function ry(n,e){let t=vs(e,this.size,4);n.uniform4fv(this.addr,t)}function sy(n,e){let t=vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ay(n,e){let t=vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function oy(n,e){let t=vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ly(n,e){n.uniform1iv(this.addr,e)}function cy(n,e){n.uniform2iv(this.addr,e)}function hy(n,e){n.uniform3iv(this.addr,e)}function uy(n,e){n.uniform4iv(this.addr,e)}function dy(n,e){n.uniform1uiv(this.addr,e)}function fy(n,e){n.uniform2uiv(this.addr,e)}function py(n,e){n.uniform3uiv(this.addr,e)}function my(n,e){n.uniform4uiv(this.addr,e)}function gy(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Rp,s[a])}function vy(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ip,s[a])}function _y(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Pp,s[a])}function by(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Lt(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Cp,s[a])}function xy(n){switch(n){case 5126:return ty;case 35664:return ny;case 35665:return iy;case 35666:return ry;case 35674:return sy;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return by}}function gp(n,e){n.seq.push(e),n.map[e.id]=e}function yy(n,e,t){let i=n.name,r=i.length;for(Xh.lastIndex=0;;){let s=Xh.exec(i),a=Xh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){gp(t,l===void 0?new qh(o,n,e):new Kh(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Zh(o),gp(t,u)),t=u}}}function vp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function wy(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Ey(n){st._getMatrix(_p,st.workingColorSpace,n);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Gs:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+wy(n.getShaderSource(e),o)}else return s}function Ay(n,e){let t=Ey(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ty(n,e){let t;switch(e){case kf:t="Linear";break;case Ff:t="Reinhard";break;case Uf:t="Cineon";break;case zf:t="ACESFilmic";break;case Of:t="AgX";break;case Vf:t="Neutral";break;case Bf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ry(){st.getLuminanceCoefficients(Ll);let n=Ll.x.toFixed(4),e=Ll.y.toFixed(4),t=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Iy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Py(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function va(n){return n!==""}function xp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Yh(n){return n.replace(Dy,Ny)}function Ny(n,e){let t=qe[e];if(t===void 0){let i=Ly.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yh(t)}function Sp(n){return n.replace(ky,Fy)}function Fy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Mp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Uy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===pf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(e="SHADOWMAP_TYPE_VSM"),e}function zy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vr:case _r:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function By(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===_r&&(e="ENVMAP_MODE_REFRACTION"),e}function Oy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xh:e="ENVMAP_BLENDING_MULTIPLY";break;case Lf:e="ENVMAP_BLENDING_MIX";break;case Nf:e="ENVMAP_BLENDING_ADD";break}return e}function Vy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Hy(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Uy(t),l=zy(t),h=By(t),u=Oy(t),d=Vy(t),f=Cy(t),g=Iy(s),v=r.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(va).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(va).join(`
`),p.length>0&&(p+=`
`)):(m=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?qe.tonemapping_pars_fragment:"",t.toneMapping!==xi?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Ay("linearToOutputTexel",t.outputColorSpace),Ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),a=Yh(a),a=xp(a,t),a=yp(a,t),o=Yh(o),o=xp(o,t),o=yp(o,t),a=Sp(a),o=Sp(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=M+m+a,_=M+p+o,T=vp(r,r.VERTEX_SHADER,w),E=vp(r,r.FRAGMENT_SHADER,_);r.attachShader(v,T),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(R){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(v)||"",O=r.getShaderInfoLog(T)||"",H=r.getShaderInfoLog(E)||"",D=U.trim(),B=O.trim(),Z=H.trim(),V=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,E);else{let le=bp(r,T,"vertex"),fe=bp(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+le+`
`+fe)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||Z==="")&&(Q=!1);Q&&(R.diagnostics={runnable:V,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:Z,prefix:p}})}r.deleteShader(T),r.deleteShader(E),I=new gs(r,v),y=Py(r,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,Sy)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}function Wy(n,e,t,i,r,s,a){let o=new qs,c=new jh,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,x,R,U,O){let H=U.fog,D=O.geometry,B=y.isMeshStandardMaterial?U.environment:null,Z=(y.isMeshStandardMaterial?t:e).get(y.envMap||B),V=Z&&Z.mapping===ua?Z.image.height:null,Q=g[y.type];y.precision!==null&&(f=r.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let le=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,fe=le!==void 0?le.length:0,Le=0;D.morphAttributes.position!==void 0&&(Le=1),D.morphAttributes.normal!==void 0&&(Le=2),D.morphAttributes.color!==void 0&&(Le=3);let Ye,at,Xe,K;if(Q){let ct=ri[Q];Ye=ct.vertexShader,at=ct.fragmentShader}else Ye=y.vertexShader,at=y.fragmentShader,c.update(y),Xe=c.getVertexShaderID(y),K=c.getFragmentShaderID(y);let j=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ce=O.isInstancedMesh===!0,ye=O.isBatchedMesh===!0,je=!!y.map,zt=!!y.matcap,P=!!Z,ut=!!y.aoMap,Oe=!!y.lightMap,Ie=!!y.bumpMap,$=!!y.normalMap,ve=!!y.displacementMap,se=!!y.emissiveMap,Ae=!!y.metalnessMap,Rt=!!y.roughnessMap,Ct=y.anisotropy>0,A=y.clearcoat>0,b=y.dispersion>0,z=y.iridescence>0,q=y.sheen>0,J=y.transmission>0,X=Ct&&!!y.anisotropyMap,Ee=A&&!!y.clearcoatMap,ae=A&&!!y.clearcoatNormalMap,Se=A&&!!y.clearcoatRoughnessMap,Me=z&&!!y.iridescenceMap,ie=z&&!!y.iridescenceThicknessMap,de=q&&!!y.sheenColorMap,Fe=q&&!!y.sheenRoughnessMap,we=!!y.specularMap,he=!!y.specularColorMap,We=!!y.specularIntensityMap,L=J&&!!y.transmissionMap,re=J&&!!y.thicknessMap,oe=!!y.gradientMap,ge=!!y.alphaMap,ee=y.alphaTest>0,Y=!!y.alphaHash,be=!!y.extensions,Ge=xi;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let mt={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Ye,fragmentShader:at,defines:y.defines,customVertexShaderID:Xe,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ye,batchingColor:ye&&O._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&O.instanceColor!==null,instancingMorph:Ce&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pr,alphaToCoverage:!!y.alphaToCoverage,map:je,matcap:zt,envMap:P,envMapMode:P&&Z.mapping,envMapCubeUVHeight:V,aoMap:ut,lightMap:Oe,bumpMap:Ie,normalMap:$,displacementMap:d&&ve,emissiveMap:se,normalMapObjectSpace:$&&y.normalMapType===$f,normalMapTangentSpace:$&&y.normalMapType===Ih,metalnessMap:Ae,roughnessMap:Rt,anisotropy:Ct,anisotropyMap:X,clearcoat:A,clearcoatMap:Ee,clearcoatNormalMap:ae,clearcoatRoughnessMap:Se,dispersion:b,iridescence:z,iridescenceMap:Me,iridescenceThicknessMap:ie,sheen:q,sheenColorMap:de,sheenRoughnessMap:Fe,specularMap:we,specularColorMap:he,specularIntensityMap:We,transmission:J,transmissionMap:L,thicknessMap:re,gradientMap:oe,opaque:y.transparent===!1&&y.blending===dr&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:ee,alphaHash:Y,combine:y.combine,mapUv:je&&v(y.map.channel),aoMapUv:ut&&v(y.aoMap.channel),lightMapUv:Oe&&v(y.lightMap.channel),bumpMapUv:Ie&&v(y.bumpMap.channel),normalMapUv:$&&v(y.normalMap.channel),displacementMapUv:ve&&v(y.displacementMap.channel),emissiveMapUv:se&&v(y.emissiveMap.channel),metalnessMapUv:Ae&&v(y.metalnessMap.channel),roughnessMapUv:Rt&&v(y.roughnessMap.channel),anisotropyMapUv:X&&v(y.anisotropyMap.channel),clearcoatMapUv:Ee&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(y.sheenRoughnessMap.channel),specularMapUv:we&&v(y.specularMap.channel),specularColorMapUv:he&&v(y.specularColorMap.channel),specularIntensityMapUv:We&&v(y.specularIntensityMap.channel),transmissionMapUv:L&&v(y.transmissionMap.channel),thicknessMapUv:re&&v(y.thicknessMap.channel),alphaMapUv:ge&&v(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&($||Ct),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(je||ge),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:O.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Le,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:je&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===ht,decodeVideoTextureEmissive:se&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===ht,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ni,flipSided:y.side===Ot,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:be&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&y.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)x.push(R),x.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(x,y),w(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function M(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function w(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let x=g[y.type],R;if(x){let U=ri[x];R=np.clone(U.uniforms)}else R=y.uniforms;return R}function T(y,x){let R;for(let U=0,O=h.length;U<O;U++){let H=h[U];if(H.cacheKey===x){R=H,++R.usedTimes;break}}return R===void 0&&(R=new Hy(n,x,y,s),h.push(R)),R}function E(y){if(--y.usedTimes===0){let x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:I}}function $y(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Xy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ep(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Xy),i.length>1&&i.sort(d||wp),r.length>1&&r.sort(d||wp)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function qy(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Ep,n.set(i,[a])):r>=s.length?(a=new Ep,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ky(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new nt};break;case"SpotLight":t={position:new k,direction:new k,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Zy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function jy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jy(n){let e=new Ky,t=Zy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let r=new k,s=new It,a=new It;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,w=0,_=0,T=0,E=0,C=0;l.sort(jy);for(let y=0,x=l.length;y<x;y++){let R=l[y],U=R.color,O=R.intensity,H=R.distance,D=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*O,u+=U.g*O,d+=U.b*O;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],O);C++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,V=t.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=R.shadow.matrix,M++}i.directional[f]=B,f++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(U).multiplyScalar(O),B.distance=H,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[v]=B;let Z=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,Z.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[v]=Z.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=D,_++}v++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(U).multiplyScalar(O),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=B,m++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let Z=R.shadow,V=t.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=R.shadow.matrix,w++}i.point[g]=B,g++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(O),B.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=_+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=C,i.version=Yy++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let w=l[p];if(w.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(w.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(w.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function Ap(n){let e=new Jy(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Qy(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Ap(n),e.set(r,[o])):s>=a.length?(o=new Ap(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function nS(n,e,t){let i=new as,r=new ke,s=new ke,a=new Mt,o=new Co({depthPacking:Wf}),c=new Io,l={},h=t.maxTextureSize,u={[_i]:Ot,[Ot]:_i,[ni]:ni},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:eS,fragmentShader:tS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ei;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new sn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let p=this.type;this.render=function(E,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let y=n.getRenderTarget(),x=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(bi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==ti&&this.type===ti,H=p===ti&&this.type!==ti;for(let D=0,B=E.length;D<B;D++){let Z=E[D],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let Q=V.getFrameExtents();if(r.multiply(Q),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,V.mapSize.y=s.y)),V.map===null||O===!0||H===!0){let fe=this.type!==ti?{minFilter:Rn,magFilter:Rn}:{};V.map!==null&&V.map.dispose(),V.map=new Qn(r.x,r.y,fe),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let le=V.getViewportCount();for(let fe=0;fe<le;fe++){let Le=V.getViewport(fe);a.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),U.viewport(a),V.updateMatrices(Z,fe),i=V.getFrustum(),_(C,I,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===ti&&M(V,I),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,x,R)};function M(E,C){let I=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Qn(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,I,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,I,f,v,null)}function w(E,C,I,y){let x=null,R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)x=R;else if(x=I.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let U=x.uuid,O=C.uuid,H=l[U];H===void 0&&(H={},l[U]=H);let D=H[O];D===void 0&&(D=x.clone(),H[O]=D,C.addEventListener("dispose",T)),x=D}if(x.visible=C.visible,x.wireframe=C.wireframe,y===ti?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:u[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let U=n.properties.get(x);U.light=I}return x}function _(E,C,I,y,x){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===ti)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let O=e.update(E),H=E.material;if(Array.isArray(H)){let D=O.groups;for(let B=0,Z=D.length;B<Z;B++){let V=D[B],Q=H[V.materialIndex];if(Q&&Q.visible){let le=w(E,Q,y,x);E.onBeforeShadow(n,E,C,I,O,le,V),n.renderBufferDirect(I,null,O,le,E,V),E.onAfterShadow(n,E,C,I,O,le,V)}}}else if(H.visible){let D=w(E,H,y,x);E.onBeforeShadow(n,E,C,I,O,D,null),n.renderBufferDirect(I,null,O,D,E,null),E.onAfterShadow(n,E,C,I,O,D,null)}}let U=E.children;for(let O=0,H=U.length;O<H;O++)_(U[O],C,I,y,x)}function T(E){E.target.removeEventListener("dispose",T);for(let I in l){let y=l[I],x=E.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}function rS(n,e){function t(){let L=!1,re=new Mt,oe=null,ge=new Mt(0,0,0,0);return{setMask:function(ee){oe!==ee&&!L&&(n.colorMask(ee,ee,ee,ee),oe=ee)},setLocked:function(ee){L=ee},setClear:function(ee,Y,be,Ge,mt){mt===!0&&(ee*=Ge,Y*=Ge,be*=Ge),re.set(ee,Y,be,Ge),ge.equals(re)===!1&&(n.clearColor(ee,Y,be,Ge),ge.copy(re))},reset:function(){L=!1,oe=null,ge.set(-1,0,0,0)}}}function i(){let L=!1,re=!1,oe=null,ge=null,ee=null;return{setReversed:function(Y){if(re!==Y){let be=e.get("EXT_clip_control");Y?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),re=Y;let Ge=ee;ee=null,this.setClear(Ge)}},getReversed:function(){return re},setTest:function(Y){Y?j(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(Y){oe!==Y&&!L&&(n.depthMask(Y),oe=Y)},setFunc:function(Y){if(re&&(Y=iS[Y]),ge!==Y){switch(Y){case Vo:n.depthFunc(n.NEVER);break;case Ho:n.depthFunc(n.ALWAYS);break;case Go:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case Xo:n.depthFunc(n.GREATER);break;case qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Y}},setLocked:function(Y){L=Y},setClear:function(Y){ee!==Y&&(re&&(Y=1-Y),n.clearDepth(Y),ee=Y)},reset:function(){L=!1,oe=null,ge=null,ee=null,re=!1}}}function r(){let L=!1,re=null,oe=null,ge=null,ee=null,Y=null,be=null,Ge=null,mt=null;return{setTest:function(ct){L||(ct?j(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(ct){re!==ct&&!L&&(n.stencilMask(ct),re=ct)},setFunc:function(ct,ui,jn){(oe!==ct||ge!==ui||ee!==jn)&&(n.stencilFunc(ct,ui,jn),oe=ct,ge=ui,ee=jn)},setOp:function(ct,ui,jn){(Y!==ct||be!==ui||Ge!==jn)&&(n.stencilOp(ct,ui,jn),Y=ct,be=ui,Ge=jn)},setLocked:function(ct){L=ct},setClear:function(ct){mt!==ct&&(n.clearStencil(ct),mt=ct)},reset:function(){L=!1,re=null,oe=null,ge=null,ee=null,Y=null,be=null,Ge=null,mt=null}}}let s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,w=null,_=null,T=null,E=null,C=new nt(0,0,0),I=0,y=!1,x=null,R=null,U=null,O=null,H=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=Z>=2);let Q=null,le={},fe=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),Ye=new Mt().fromArray(fe),at=new Mt().fromArray(Le);function Xe(L,re,oe,ge){let ee=new Uint8Array(4),Y=n.createTexture();n.bindTexture(L,Y),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<oe;be++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(re+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return Y}let K={};K[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(fr),Ie(!1),$(mh),j(n.CULL_FACE),ut(bi);function j(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function me(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Ce(L,re){return u[L]!==re?(n.bindFramebuffer(L,re),u[L]=re,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=re),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=re),!0):!1}function ye(L,re){let oe=f,ge=!1;if(L){oe=d.get(re),oe===void 0&&(oe=[],d.set(re,oe));let ee=L.textures;if(oe.length!==ee.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,be=ee.length;Y<be;Y++)oe[Y]=n.COLOR_ATTACHMENT0+Y;oe.length=ee.length,ge=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,ge=!0);ge&&n.drawBuffers(oe)}function je(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let zt={[Ui]:n.FUNC_ADD,[gf]:n.FUNC_SUBTRACT,[vf]:n.FUNC_REVERSE_SUBTRACT};zt[_f]=n.MIN,zt[bf]=n.MAX;let P={[xf]:n.ZERO,[yf]:n.ONE,[Sf]:n.SRC_COLOR,[bo]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[wf]:n.DST_ALPHA,[Mf]:n.ONE_MINUS_SRC_COLOR,[xo]:n.ONE_MINUS_SRC_ALPHA,[Tf]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[Cf]:n.CONSTANT_COLOR,[If]:n.ONE_MINUS_CONSTANT_COLOR,[Pf]:n.CONSTANT_ALPHA,[Df]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(L,re,oe,ge,ee,Y,be,Ge,mt,ct){if(L===bi){v===!0&&(me(n.BLEND),v=!1);return}if(v===!1&&(j(n.BLEND),v=!0),L!==mf){if(L!==m||ct!==y){if((p!==Ui||_!==Ui)&&(n.blendEquation(n.FUNC_ADD),p=Ui,_=Ui),ct)switch(L){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vh:n.blendFunc(n.ONE,n.ONE);break;case _h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _h:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,w=null,T=null,E=null,C.set(0,0,0),I=0,m=L,y=ct}return}ee=ee||re,Y=Y||oe,be=be||ge,(re!==p||ee!==_)&&(n.blendEquationSeparate(zt[re],zt[ee]),p=re,_=ee),(oe!==M||ge!==w||Y!==T||be!==E)&&(n.blendFuncSeparate(P[oe],P[ge],P[Y],P[be]),M=oe,w=ge,T=Y,E=be),(Ge.equals(C)===!1||mt!==I)&&(n.blendColor(Ge.r,Ge.g,Ge.b,mt),C.copy(Ge),I=mt),m=L,y=!1}function Oe(L,re){L.side===ni?me(n.CULL_FACE):j(n.CULL_FACE);let oe=L.side===Ot;re&&(oe=!oe),Ie(oe),L.blending===dr&&L.transparent===!1?ut(bi):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let ge=L.stencilWrite;o.setTest(ge),ge&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(L){x!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),x=L)}function $(L){L!==df?(j(n.CULL_FACE),L!==R&&(L===mh?n.cullFace(n.BACK):L===ff?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),R=L}function ve(L){L!==U&&(B&&n.lineWidth(L),U=L)}function se(L,re,oe){L?(j(n.POLYGON_OFFSET_FILL),(O!==re||H!==oe)&&(n.polygonOffset(re,oe),O=re,H=oe)):me(n.POLYGON_OFFSET_FILL)}function Ae(L){L?j(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Rt(L){L===void 0&&(L=n.TEXTURE0+D-1),Q!==L&&(n.activeTexture(L),Q=L)}function Ct(L,re,oe){oe===void 0&&(Q===null?oe=n.TEXTURE0+D-1:oe=Q);let ge=le[oe];ge===void 0&&(ge={type:void 0,texture:void 0},le[oe]=ge),(ge.type!==L||ge.texture!==re)&&(Q!==oe&&(n.activeTexture(oe),Q=oe),n.bindTexture(L,re||K[L]),ge.type=L,ge.texture=re)}function A(){let L=le[Q];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(L){Ye.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Ye.copy(L))}function Fe(L){at.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),at.copy(L))}function we(L,re){let oe=l.get(re);oe===void 0&&(oe=new WeakMap,l.set(re,oe));let ge=oe.get(L);ge===void 0&&(ge=n.getUniformBlockIndex(re,L.name),oe.set(L,ge))}function he(L,re){let ge=l.get(re).get(L);c.get(re)!==ge&&(n.uniformBlockBinding(re,ge,L.__bindingPointIndex),c.set(re,ge))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,le={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,w=null,_=null,T=null,E=null,C=new nt(0,0,0),I=0,y=!1,x=null,R=null,U=null,O=null,H=null,Ye.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:me,bindFramebuffer:Ce,drawBuffers:ye,useProgram:je,setBlending:ut,setMaterial:Oe,setFlipSided:Ie,setCullFace:$,setLineWidth:ve,setPolygonOffset:se,setScissorTest:Ae,activeTexture:Rt,bindTexture:Ct,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:Me,texImage3D:ie,updateUBOMapping:we,uniformBlockBinding:he,texStorage2D:ae,texStorage3D:Se,texSubImage2D:q,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:Ee,scissor:de,viewport:Fe,reset:We}}function sS(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):$s("canvas")}function v(A,b,z){let q=1,J=Ct(A);if((J.width>z||J.height>z)&&(q=z/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(q*J.width),Ee=Math.floor(q*J.height);u===void 0&&(u=g(X,Ee));let ae=b?g(X,Ee):u;return ae.width=X,ae.height=Ee,ae.getContext("2d").drawImage(A,0,0,X,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+Ee+")."),ae}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,b,z,q,J=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=b;if(b===n.RED&&(z===n.FLOAT&&(X=n.R32F),z===n.HALF_FLOAT&&(X=n.R16F),z===n.UNSIGNED_BYTE&&(X=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.R8UI),z===n.UNSIGNED_SHORT&&(X=n.R16UI),z===n.UNSIGNED_INT&&(X=n.R32UI),z===n.BYTE&&(X=n.R8I),z===n.SHORT&&(X=n.R16I),z===n.INT&&(X=n.R32I)),b===n.RG&&(z===n.FLOAT&&(X=n.RG32F),z===n.HALF_FLOAT&&(X=n.RG16F),z===n.UNSIGNED_BYTE&&(X=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RG8UI),z===n.UNSIGNED_SHORT&&(X=n.RG16UI),z===n.UNSIGNED_INT&&(X=n.RG32UI),z===n.BYTE&&(X=n.RG8I),z===n.SHORT&&(X=n.RG16I),z===n.INT&&(X=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGB8UI),z===n.UNSIGNED_SHORT&&(X=n.RGB16UI),z===n.UNSIGNED_INT&&(X=n.RGB32UI),z===n.BYTE&&(X=n.RGB8I),z===n.SHORT&&(X=n.RGB16I),z===n.INT&&(X=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),z===n.UNSIGNED_INT&&(X=n.RGBA32UI),z===n.BYTE&&(X=n.RGBA8I),z===n.SHORT&&(X=n.RGBA16I),z===n.INT&&(X=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),b===n.RGBA){let Ee=J?Gs:st.getTransfer(q);z===n.FLOAT&&(X=n.RGBA32F),z===n.HALF_FLOAT&&(X=n.RGBA16F),z===n.UNSIGNED_BYTE&&(X=Ee===ht?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(A,b){let z;return A?b===null||b===Ki||b===us?z=n.DEPTH24_STENCIL8:b===ii?z=n.DEPTH32F_STENCIL8:b===cs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ki||b===us?z=n.DEPTH_COMPONENT24:b===ii?z=n.DEPTH_COMPONENT32F:b===cs&&(z=n.DEPTH_COMPONENT16),z}function T(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Rn&&A.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){let b=A.target;b.removeEventListener("dispose",E),I(b),b.isVideoTexture&&h.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),x(b)}function I(A){let b=i.get(A);if(b.__webglInit===void 0)return;let z=A.source,q=d.get(z);if(q){let J=q[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(A),Object.keys(q).length===0&&d.delete(z)}i.remove(A)}function y(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let z=A.source,q=d.get(z);delete q[b.__cacheKey],a.memory.textures--}function x(A){let b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let J=0;J<b.__webglFramebuffer[q].length;J++)n.deleteFramebuffer(b.__webglFramebuffer[q][J]);else n.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)n.deleteFramebuffer(b.__webglFramebuffer[q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=A.textures;for(let q=0,J=z.length;q<J;q++){let X=i.get(z[q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(z[q])}i.remove(A)}let R=0;function U(){R=0}function O(){let A=R;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),R+=1,A}function H(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function D(A,b){let z=i.get(A);if(A.isVideoTexture&&Ae(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,A,b);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function B(A,b){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){K(z,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function Z(A,b){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){K(z,A,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function V(A,b){let z=i.get(A);if(A.version>0&&z.__version!==A.version){j(z,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let Q={[zi]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[yo]:n.MIRRORED_REPEAT},le={[Rn]:n.NEAREST,[Hf]:n.NEAREST_MIPMAP_NEAREST,[da]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[Yo]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},fe={[Xf]:n.NEVER,[Jf]:n.ALWAYS,[qf]:n.LESS,[Ph]:n.LEQUAL,[Kf]:n.EQUAL,[jf]:n.GEQUAL,[Zf]:n.GREATER,[Yf]:n.NOTEQUAL};function Le(A,b){if(b.type===ii&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===Yo||b.magFilter===da||b.magFilter===qi||b.minFilter===_n||b.minFilter===Yo||b.minFilter===da||b.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Q[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Q[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Q[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,le[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Rn||b.minFilter!==da&&b.minFilter!==qi||b.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ye(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",E));let q=b.source,J=d.get(q);J===void 0&&(J={},d.set(q,J));let X=H(b);if(X!==A.__cacheKey){J[X]===void 0&&(J[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[X].usedTimes++;let Ee=J[A.__cacheKey];Ee!==void 0&&(J[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&y(b)),A.__cacheKey=X,A.__webglTexture=J[X].texture}return z}function at(A,b,z){return Math.floor(Math.floor(A/z)/b)}function Xe(A,b,z,q){let X=A.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,q,b.data);else{X.sort((ie,de)=>ie.start-de.start);let Ee=0;for(let ie=1;ie<X.length;ie++){let de=X[Ee],Fe=X[ie],we=de.start+de.count,he=at(Fe.start,b.width,4),We=at(de.start,b.width,4);Fe.start<=we+1&&he===We&&at(Fe.start+Fe.count-1,b.width,4)===he?de.count=Math.max(de.count,Fe.start+Fe.count-de.start):(++Ee,X[Ee]=Fe)}X.length=Ee+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),Se=n.getParameter(n.UNPACK_SKIP_PIXELS),Me=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ie=0,de=X.length;ie<de;ie++){let Fe=X[ie],we=Math.floor(Fe.start/4),he=Math.ceil(Fe.count/4),We=we%b.width,L=Math.floor(we/b.width),re=he,oe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,We,L,re,oe,z,q,b.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function K(A,b,z){let q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=n.TEXTURE_3D);let J=Ye(A,b),X=b.source;t.bindTexture(q,A.__webglTexture,n.TEXTURE0+z);let Ee=i.get(X);if(X.version!==Ee.__version||J===!0){t.activeTexture(n.TEXTURE0+z);let ae=st.getPrimaries(st.workingColorSpace),Se=b.colorSpace===Pn?null:st.getPrimaries(b.colorSpace),Me=b.colorSpace===Pn||ae===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ie=v(b.image,!1,r.maxTextureSize);ie=Rt(b,ie);let de=s.convert(b.format,b.colorSpace),Fe=s.convert(b.type),we=w(b.internalFormat,de,Fe,b.colorSpace,b.isVideoTexture);Le(q,b);let he,We=b.mipmaps,L=b.isVideoTexture!==!0,re=Ee.__version===void 0||J===!0,oe=X.dataReady,ge=T(b,ie);if(b.isDepthTexture)we=_(b.format===ds,b.type),re&&(L?t.texStorage2D(n.TEXTURE_2D,1,we,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,we,ie.width,ie.height,0,de,Fe,null));else if(b.isDataTexture)if(We.length>0){L&&re&&t.texStorage2D(n.TEXTURE_2D,ge,we,We[0].width,We[0].height);for(let ee=0,Y=We.length;ee<Y;ee++)he=We[ee],L?oe&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,de,Fe,he.data):t.texImage2D(n.TEXTURE_2D,ee,we,he.width,he.height,0,de,Fe,he.data);b.generateMipmaps=!1}else L?(re&&t.texStorage2D(n.TEXTURE_2D,ge,we,ie.width,ie.height),oe&&Xe(b,ie,de,Fe)):t.texImage2D(n.TEXTURE_2D,0,we,ie.width,ie.height,0,de,Fe,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){L&&re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,we,We[0].width,We[0].height,ie.depth);for(let ee=0,Y=We.length;ee<Y;ee++)if(he=We[ee],b.format!==In)if(de!==null)if(L){if(oe)if(b.layerUpdates.size>0){let be=Bh(he.width,he.height,b.format,b.type);for(let Ge of b.layerUpdates){let mt=he.data.subarray(Ge*be/he.data.BYTES_PER_ELEMENT,(Ge+1)*be/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ge,he.width,he.height,1,de,mt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ie.depth,de,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,we,he.width,he.height,ie.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ie.depth,de,Fe,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,we,he.width,he.height,ie.depth,0,de,Fe,he.data)}else{L&&re&&t.texStorage2D(n.TEXTURE_2D,ge,we,We[0].width,We[0].height);for(let ee=0,Y=We.length;ee<Y;ee++)he=We[ee],b.format!==In?de!==null?L?oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,we,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?oe&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,de,Fe,he.data):t.texImage2D(n.TEXTURE_2D,ee,we,he.width,he.height,0,de,Fe,he.data)}else if(b.isDataArrayTexture)if(L){if(re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,we,ie.width,ie.height,ie.depth),oe)if(b.layerUpdates.size>0){let ee=Bh(ie.width,ie.height,b.format,b.type);for(let Y of b.layerUpdates){let be=ie.data.subarray(Y*ee/ie.data.BYTES_PER_ELEMENT,(Y+1)*ee/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,ie.width,ie.height,1,de,Fe,be)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,de,Fe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,we,ie.width,ie.height,ie.depth,0,de,Fe,ie.data);else if(b.isData3DTexture)L?(re&&t.texStorage3D(n.TEXTURE_3D,ge,we,ie.width,ie.height,ie.depth),oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,de,Fe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,we,ie.width,ie.height,ie.depth,0,de,Fe,ie.data);else if(b.isFramebufferTexture){if(re)if(L)t.texStorage2D(n.TEXTURE_2D,ge,we,ie.width,ie.height);else{let ee=ie.width,Y=ie.height;for(let be=0;be<ge;be++)t.texImage2D(n.TEXTURE_2D,be,we,ee,Y,0,de,Fe,null),ee>>=1,Y>>=1}}else if(We.length>0){if(L&&re){let ee=Ct(We[0]);t.texStorage2D(n.TEXTURE_2D,ge,we,ee.width,ee.height)}for(let ee=0,Y=We.length;ee<Y;ee++)he=We[ee],L?oe&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,de,Fe,he):t.texImage2D(n.TEXTURE_2D,ee,we,de,Fe,he);b.generateMipmaps=!1}else if(L){if(re){let ee=Ct(ie);t.texStorage2D(n.TEXTURE_2D,ge,we,ee.width,ee.height)}oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Fe,ie)}else t.texImage2D(n.TEXTURE_2D,0,we,de,Fe,ie);m(b)&&p(q),Ee.__version=X.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function j(A,b,z){if(b.image.length!==6)return;let q=Ye(A,b),J=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let X=i.get(J);if(J.version!==X.__version||q===!0){t.activeTexture(n.TEXTURE0+z);let Ee=st.getPrimaries(st.workingColorSpace),ae=b.colorSpace===Pn?null:st.getPrimaries(b.colorSpace),Se=b.colorSpace===Pn||Ee===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Me=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,de=[];for(let Y=0;Y<6;Y++)!Me&&!ie?de[Y]=v(b.image[Y],!0,r.maxCubemapSize):de[Y]=ie?b.image[Y].image:b.image[Y],de[Y]=Rt(b,de[Y]);let Fe=de[0],we=s.convert(b.format,b.colorSpace),he=s.convert(b.type),We=w(b.internalFormat,we,he,b.colorSpace),L=b.isVideoTexture!==!0,re=X.__version===void 0||q===!0,oe=J.dataReady,ge=T(b,Fe);Le(n.TEXTURE_CUBE_MAP,b);let ee;if(Me){L&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,We,Fe.width,Fe.height);for(let Y=0;Y<6;Y++){ee=de[Y].mipmaps;for(let be=0;be<ee.length;be++){let Ge=ee[be];b.format!==In?we!==null?L?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,0,0,Ge.width,Ge.height,we,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,0,0,Ge.width,Ge.height,we,he,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,We,Ge.width,Ge.height,0,we,he,Ge.data)}}}else{if(ee=b.mipmaps,L&&re){ee.length>0&&ge++;let Y=Ct(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,We,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ie){L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,de[Y].width,de[Y].height,we,he,de[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,We,de[Y].width,de[Y].height,0,we,he,de[Y].data);for(let be=0;be<ee.length;be++){let mt=ee[be].image[Y].image;L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,0,0,mt.width,mt.height,we,he,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,We,mt.width,mt.height,0,we,he,mt.data)}}else{L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,we,he,de[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,We,we,he,de[Y]);for(let be=0;be<ee.length;be++){let Ge=ee[be];L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,0,0,we,he,Ge.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,We,we,he,Ge.image[Y])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),X.__version=J.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function me(A,b,z,q,J,X){let Ee=s.convert(z.format,z.colorSpace),ae=s.convert(z.type),Se=w(z.internalFormat,Ee,ae,z.colorSpace),Me=i.get(b),ie=i.get(z);if(ie.__renderTarget=b,!Me.__hasExternalTextures){let de=Math.max(1,b.width>>X),Fe=Math.max(1,b.height>>X);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,X,Se,de,Fe,b.depth,0,Ee,ae,null):t.texImage2D(J,X,Se,de,Fe,0,Ee,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),se(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,J,ie.__webglTexture,0,ve(b)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,J,ie.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(A,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let q=b.depthTexture,J=q&&q.isDepthTexture?q.type:null,X=_(b.stencilBuffer,J),Ee=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=ve(b);se(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,X,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,X,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,X,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,A)}else{let q=b.textures;for(let J=0;J<q.length;J++){let X=q[J],Ee=s.convert(X.format,X.colorSpace),ae=s.convert(X.type),Se=w(X.internalFormat,Ee,ae,X.colorSpace),Me=ve(b);z&&se(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,Se,b.width,b.height):se(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,Se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Se,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),D(b.depthTexture,0);let J=q.__webglTexture,X=ve(b);if(b.depthTexture.format===es)se(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(b.depthTexture.format===ds)se(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function je(A){let b=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=q}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let q=A.texture.mipmaps;q&&q.length>0?ye(b.__webglFramebuffer[0],A):ye(b.__webglFramebuffer,A)}else if(z){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=n.createRenderbuffer(),Ce(b.__webglDepthbuffer[q],A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}else{let q=A.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ce(b.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(A,b,z){let q=i.get(A);b!==void 0&&me(q.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&je(A)}function P(A){let b=A.texture,z=i.get(A),q=i.get(b);A.addEventListener("dispose",C);let J=A.textures,X=A.isWebGLCubeRenderTarget===!0,Ee=J.length>1;if(Ee||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=b.version,a.memory.textures++),X){z.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ae]=[];for(let Se=0;Se<b.mipmaps.length;Se++)z.__webglFramebuffer[ae][Se]=n.createFramebuffer()}else z.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)z.__webglFramebuffer[ae]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let ae=0,Se=J.length;ae<Se;ae++){let Me=i.get(J[ae]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&se(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ae=0;ae<J.length;ae++){let Se=J[ae];z.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ae]);let Me=s.convert(Se.format,Se.colorSpace),ie=s.convert(Se.type),de=w(Se.internalFormat,Me,ie,Se.colorSpace,A.isXRRenderTarget===!0),Fe=ve(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,de,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,z.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Le(n.TEXTURE_CUBE_MAP,b);for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)me(z.__webglFramebuffer[ae][Se],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se);else me(z.__webglFramebuffer[ae],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ae=0,Se=J.length;ae<Se;ae++){let Me=J[ae],ie=i.get(Me),de=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ie.__webglTexture),Le(de,Me),me(z.__webglFramebuffer,A,Me,n.COLOR_ATTACHMENT0+ae,de,0),m(Me)&&p(de)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ae=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,q.__webglTexture),Le(ae,b),b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)me(z.__webglFramebuffer[Se],A,b,n.COLOR_ATTACHMENT0,ae,Se);else me(z.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ae,0);m(b)&&p(ae),t.unbindTexture()}A.depthBuffer&&je(A)}function ut(A){let b=A.textures;for(let z=0,q=b.length;z<q;z++){let J=b[z];if(m(J)){let X=M(A),Ee=i.get(J).__webglTexture;t.bindTexture(X,Ee),p(X),t.unbindTexture()}}}let Oe=[],Ie=[];function $(A){if(A.samples>0){if(se(A)===!1){let b=A.textures,z=A.width,q=A.height,J=n.COLOR_BUFFER_BIT,X=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(A),ae=b.length>1;if(ae)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Se=A.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let ie=i.get(b[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,z,q,0,0,z,q,J,n.NEAREST),c===!0&&(Oe.length=0,Ie.length=0,Oe.push(n.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Oe.push(X),Ie.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let ie=i.get(b[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ve(A){return Math.min(r.maxSamples,A.samples)}function se(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Rt(A,b){let z=A.colorSpace,q=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==pr&&z!==Pn&&(st.getTransfer(z)===ht?(q!==In||J!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=D,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=zt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=me,this.useMultisampledRTT=se}function aS(n,e){function t(i,r=Pn){let s,a=st.getTransfer(r);if(i===Wn)return n.UNSIGNED_BYTE;if(i===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sh)return n.BYTE;if(i===Mh)return n.SHORT;if(i===cs)return n.UNSIGNED_SHORT;if(i===jo)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===hs)return n.HALF_FLOAT;if(i===Ah)return n.ALPHA;if(i===Th)return n.RGB;if(i===In)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===ds)return n.DEPTH_STENCIL;if(i===Rh)return n.RED;if(i===el)return n.RED_INTEGER;if(i===Ch)return n.RG;if(i===tl)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===fa||i===pa||i===ma||i===ga)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===rl||i===sl||i===al)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===ll||i===cl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ol||i===ll)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===cl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===vl||i===_l||i===bl||i===xl||i===yl||i===Sl||i===Ml)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===El||i===Al)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wl)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Rl||i===Cl||i===Il)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function hS(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Fh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ot&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ot&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),w=M.envMap,_=M.envMapRotation;w&&(m.envMap.value=w,yr.copy(_),yr.x*=-1,yr.y*=-1,yr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),m.envMapRotation.value.setFromMatrix4(cS.makeRotationFromEuler(yr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uS(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){let _=w.program;i.uniformBlockBinding(M,_)}function l(M,w){let _=r[M.id];_===void 0&&(g(M),_=h(M),r[M.id]=_,M.addEventListener("dispose",m));let T=w.program;i.updateUBOMapping(M,T);let E=e.render.frame;s[M.id]!==E&&(d(M),s[M.id]=E)}function h(M){let w=u();M.__bindingPointIndex=w;let _=n.createBuffer(),T=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let w=r[M.id],_=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,C=_.length;E<C;E++){let I=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,x=I.length;y<x;y++){let R=I[y];if(f(R,E,y,T)===!0){let U=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],H=0;for(let D=0;D<O.length;D++){let B=O[D],Z=v(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,U+H,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,w,_,T){let E=M.value,C=w+"_"+_;if(T[C]===void 0)return typeof E=="number"||typeof E=="boolean"?T[C]=E:T[C]=E.clone(),!0;{let I=T[C];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[C]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(M){let w=M.uniforms,_=0,T=16;for(let C=0,I=w.length;C<I;C++){let y=Array.isArray(w[C])?w[C]:[w[C]];for(let x=0,R=y.length;x<R;x++){let U=y[x],O=Array.isArray(U.value)?U.value:[U.value];for(let H=0,D=O.length;H<D;H++){let B=O[H],Z=v(B),V=_%T,Q=V%Z.boundary,le=V+Q;_+=Q,le!==0&&T-le<Z.storage&&(_+=T-le),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=Z.storage}}}let E=_%T;return E>0&&(_+=T-E),M.__size=_,M.__cache={},this}function v(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function m(M){let w=M.target;w.removeEventListener("dispose",m);let _=a.indexOf(w.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Bv,Ov,Vv,Hv,Gv,Wv,$v,Xv,qv,Kv,Zv,Yv,jv,Jv,Qv,e_,t_,n_,i_,r_,s_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,v_,__,b_,x_,y_,S_,M_,w_,E_,A_,T_,R_,C_,I_,P_,D_,L_,N_,k_,F_,U_,z_,B_,O_,V_,H_,G_,W_,$_,X_,q_,K_,Z_,Y_,j_,J_,Q_,eb,tb,nb,ib,rb,sb,ab,ob,lb,cb,hb,ub,db,fb,pb,mb,gb,vb,_b,bb,xb,yb,Sb,Mb,wb,Eb,Ab,Tb,Rb,Cb,Ib,Pb,Db,Lb,Nb,kb,Fb,Ub,zb,Bb,Ob,Vb,Hb,Gb,Wb,$b,Xb,qb,Kb,Zb,Yb,jb,Jb,Qb,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,vx,qe,ce,ri,Pl,xr,_x,ms,rp,Mr,Vh,sp,Hh,Gh,Wh,$h,Sr,ps,ap,Ex,Nl,Rp,hp,Cp,Ip,Pp,up,dp,fp,pp,mp,qh,Kh,Zh,Xh,gs,Sy,My,_p,Ll,Dy,Ly,ky,Gy,jh,Jh,Yy,eS,tS,iS,oS,lS,Qh,eu,yr,cS,kl,nu=xe(()=>{Oh();Oh();Bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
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
#endif`,Vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$v=`#ifdef USE_AOMAP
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
#endif`,Xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qv=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jv=`#ifdef USE_IRIDESCENCE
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
#endif`,Qv=`#ifdef USE_BUMPMAP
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l_=`#define PI 3.141592653589793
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
} // validated`,c_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h_=`vec3 transformedNormal = objectNormal;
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
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m_="gl_FragColor = linearToOutputTexel( gl_FragColor );",g_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A_=`#ifdef USE_GRADIENTMAP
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
}`,T_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I_=`uniform bool receiveShadow;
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
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,D_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F_=`PhysicalMaterial material;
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
#endif`,U_=`struct PhysicalMaterial {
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
}`,z_=`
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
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
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K_=`#if defined( USE_POINTS_UV )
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
#endif`,Z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`#ifdef USE_MORPHTARGETS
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
#endif`,tb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ob=`#ifdef USE_NORMALMAP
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
#endif`,lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mb=`float getShadowMask() {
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
}`,wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eb=`#ifdef USE_SKINNING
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
#endif`,Ab=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,Rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ib=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bb=`uniform sampler2D t2D;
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`#include <common>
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
}`,$b=`#if DEPTH_PACKING == 3200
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
}`,Xb=`#define DISTANCE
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
}`,qb=`#define DISTANCE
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
}`,Kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yb=`uniform float scale;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,Qb=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,lx=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,ux=`#define TOON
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
}`,dx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Bv,alphahash_pars_fragment:Ov,alphamap_fragment:Vv,alphamap_pars_fragment:Hv,alphatest_fragment:Gv,alphatest_pars_fragment:Wv,aomap_fragment:$v,aomap_pars_fragment:Xv,batching_pars_vertex:qv,batching_vertex:Kv,begin_vertex:Zv,beginnormal_vertex:Yv,bsdfs:jv,iridescence_fragment:Jv,bumpmap_pars_fragment:Qv,clipping_planes_fragment:e_,clipping_planes_pars_fragment:t_,clipping_planes_pars_vertex:n_,clipping_planes_vertex:i_,color_fragment:r_,color_pars_fragment:s_,color_pars_vertex:a_,color_vertex:o_,common:l_,cube_uv_reflection_fragment:c_,defaultnormal_vertex:h_,displacementmap_pars_vertex:u_,displacementmap_vertex:d_,emissivemap_fragment:f_,emissivemap_pars_fragment:p_,colorspace_fragment:m_,colorspace_pars_fragment:g_,envmap_fragment:v_,envmap_common_pars_fragment:__,envmap_pars_fragment:b_,envmap_pars_vertex:x_,envmap_physical_pars_fragment:P_,envmap_vertex:y_,fog_vertex:S_,fog_pars_vertex:M_,fog_fragment:w_,fog_pars_fragment:E_,gradientmap_pars_fragment:A_,lightmap_pars_fragment:T_,lights_lambert_fragment:R_,lights_lambert_pars_fragment:C_,lights_pars_begin:I_,lights_toon_fragment:D_,lights_toon_pars_fragment:L_,lights_phong_fragment:N_,lights_phong_pars_fragment:k_,lights_physical_fragment:F_,lights_physical_pars_fragment:U_,lights_fragment_begin:z_,lights_fragment_maps:B_,lights_fragment_end:O_,logdepthbuf_fragment:V_,logdepthbuf_pars_fragment:H_,logdepthbuf_pars_vertex:G_,logdepthbuf_vertex:W_,map_fragment:$_,map_pars_fragment:X_,map_particle_fragment:q_,map_particle_pars_fragment:K_,metalnessmap_fragment:Z_,metalnessmap_pars_fragment:Y_,morphinstance_vertex:j_,morphcolor_vertex:J_,morphnormal_vertex:Q_,morphtarget_pars_vertex:eb,morphtarget_vertex:tb,normal_fragment_begin:nb,normal_fragment_maps:ib,normal_pars_fragment:rb,normal_pars_vertex:sb,normal_vertex:ab,normalmap_pars_fragment:ob,clearcoat_normal_fragment_begin:lb,clearcoat_normal_fragment_maps:cb,clearcoat_pars_fragment:hb,iridescence_pars_fragment:ub,opaque_fragment:db,packing:fb,premultiplied_alpha_fragment:pb,project_vertex:mb,dithering_fragment:gb,dithering_pars_fragment:vb,roughnessmap_fragment:_b,roughnessmap_pars_fragment:bb,shadowmap_pars_fragment:xb,shadowmap_pars_vertex:yb,shadowmap_vertex:Sb,shadowmask_pars_fragment:Mb,skinbase_vertex:wb,skinning_pars_vertex:Eb,skinning_vertex:Ab,skinnormal_vertex:Tb,specularmap_fragment:Rb,specularmap_pars_fragment:Cb,tonemapping_fragment:Ib,tonemapping_pars_fragment:Pb,transmission_fragment:Db,transmission_pars_fragment:Lb,uv_pars_fragment:Nb,uv_pars_vertex:kb,uv_vertex:Fb,worldpos_vertex:Ub,background_vert:zb,background_frag:Bb,backgroundCube_vert:Ob,backgroundCube_frag:Vb,cube_vert:Hb,cube_frag:Gb,depth_vert:Wb,depth_frag:$b,distanceRGBA_vert:Xb,distanceRGBA_frag:qb,equirect_vert:Kb,equirect_frag:Zb,linedashed_vert:Yb,linedashed_frag:jb,meshbasic_vert:Jb,meshbasic_frag:Qb,meshlambert_vert:ex,meshlambert_frag:tx,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:rx,meshnormal_frag:sx,meshphong_vert:ax,meshphong_frag:ox,meshphysical_vert:lx,meshphysical_frag:cx,meshtoon_vert:hx,meshtoon_frag:ux,points_vert:dx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:vx},ce={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},ri={basic:{uniforms:Zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Zt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Zt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Zt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Zt([ce.points,ce.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Zt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Zt([ce.common,ce.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Zt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Zt([ce.sprite,ce.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Zt([ce.common,ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Zt([ce.lights,ce.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ri.physical={uniforms:Zt([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};Pl={r:0,b:0,g:0},xr=new Gn,_x=new It;ms=4,rp=[.125,.215,.35,.446,.526,.582],Mr=20,Vh=new la,sp=new nt,Hh=null,Gh=0,Wh=0,$h=!1,Sr=(1+Math.sqrt(5))/2,ps=1/Sr,ap=[new k(-Sr,ps,0),new k(Sr,ps,0),new k(-ps,0,Sr),new k(ps,0,Sr),new k(0,Sr,-ps),new k(0,Sr,ps),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ex=new k,Nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Ex}=s;Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hh,Gh,Wh),this._renderer.xr.enabled=$h,e.scissorTest=!1,Dl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===_r?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:hs,format:In,colorSpace:pr,depthBuffer:!1},r=op(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=op(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(s)),this._blurMaterial=Tx(s,e,t)}return r}_compileMaterial(e){let t=new sn(this._lodPlanes[0],e);this._renderer.compile(t,Vh)}_sceneToCubeUV(e,t,i,r,s){let c=new Xt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(sp),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new Ks({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),m=new sn(new rs,v),p=!1,M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(sp),p=!0);for(let w=0;w<6;w++){let _=w%3;_===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[w],s.y,s.z)):_===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[w]));let T=this._cubeSize;Dl(r,_*T,w>2?T:0,T,T),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===vr||e.mapping===_r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new sn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Dl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Vh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ap[(r-s-1)%ap.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new sn(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Mr-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Mr;m>Mr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mr}`);let p=[],M=0;for(let C=0;C<Mr;++C){let I=C/v,y=Math.exp(-I*I/2);p.push(y),C===0?M+=y:C<m&&(M+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-i;let _=this._sizeLods[r],T=3*_*(r>w-ms?r-w+ms:0),E=4*(this._cubeSize-_);Dl(t,T,E,3*_,2*_),c.setRenderTarget(t),c.render(u,Vh)}};Rp=new Kt,hp=new ea(1,1),Cp=new Xs,Ip=new Eo,Pp=new Js,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ey(t.type)}},Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xy(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Xh=/(\w+)(\])?(\[|\.)?/g;gs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);yy(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};Sy=37297,My=0;_p=new Ve;Ll=new k;Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;Ly=new Map;ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Gy=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jh(e),t.set(e,i)),i}},Jh=class{constructor(e){this.id=Gy++,this.code=e,this.usedTimes=0}};Yy=0;eS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tS=`uniform sampler2D shadow_pass;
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
}`;iS={[Vo]:Ho,[Go]:Xo,[Wo]:qo,[fr]:$o,[Ho]:Vo,[Xo]:Go,[qo]:Wo,[$o]:fr};oS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lS=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bn({vertexShader:oS,fragmentShader:lS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new ia(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Jn{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Qh,p={},M=t.getContextAttributes(),w=null,_=null,T=[],E=[],C=new ke,I=null,y=new Xt;y.viewport=new Mt;let x=new Xt;x.viewport=new Mt;let R=[y,x],U=new Oo,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=T[K];return j===void 0&&(j=new ss,T[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=T[K];return j===void 0&&(j=new ss,T[K]=j),j.getGripSpace()},this.getHand=function(K){let j=T[K];return j===void 0&&(j=new ss,T[K]=j),j.getHandSpace()};function D(K){let j=E.indexOf(K.inputSource);if(j===-1)return;let me=T[j];me!==void 0&&(me.update(K.inputSource,K.frame,l||a),me.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Z);for(let K=0;K<T.length;K++){let j=E[K];j!==null&&(E[K]=null,T[K].disconnect(j))}O=null,H=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(w),f=null,d=null,u=null,r=null,_=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ce=null,ye=null;M.depth&&(ye=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?ds:es,Ce=M.stencil?us:Ki);let je={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(je),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Qn(d.textureWidth,d.textureHeight,{format:In,type:Wn,depthTexture:new ea(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Qn(f.framebufferWidth,f.framebufferHeight,{format:In,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Xe.setContext(r),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let j=0;j<K.removed.length;j++){let me=K.removed[j],Ce=E.indexOf(me);Ce>=0&&(E[Ce]=null,T[Ce].disconnect(me))}for(let j=0;j<K.added.length;j++){let me=K.added[j],Ce=E.indexOf(me);if(Ce===-1){for(let je=0;je<T.length;je++)if(je>=E.length){E.push(me),Ce=je;break}else if(E[je]===null){E[je]=me,Ce=je;break}if(Ce===-1)break}let ye=T[Ce];ye&&ye.connect(me)}}let V=new k,Q=new k;function le(K,j,me){V.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(me.matrixWorld);let Ce=V.distanceTo(Q),ye=j.projectionMatrix.elements,je=me.projectionMatrix.elements,zt=ye[14]/(ye[10]-1),P=ye[14]/(ye[10]+1),ut=(ye[9]+1)/ye[5],Oe=(ye[9]-1)/ye[5],Ie=(ye[8]-1)/ye[0],$=(je[8]+1)/je[0],ve=zt*Ie,se=zt*$,Ae=Ce/(-Ie+$),Rt=Ae*-Ie;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Rt),K.translateZ(Ae),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ye[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ct=zt+Ae,A=P+Ae,b=ve-Rt,z=se+(Ce-Rt),q=ut*P/A*Ct,J=Oe*P/A*Ct;K.projectionMatrix.makePerspective(b,z,q,J,Ct,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function fe(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let j=K.near,me=K.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(me=m.depthFar)),U.near=x.near=y.near=j,U.far=x.far=y.far=me,(O!==U.near||H!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,H=U.far),U.layers.mask=K.layers.mask|6,y.layers.mask=U.layers.mask&3,x.layers.mask=U.layers.mask&5;let Ce=K.parent,ye=U.cameras;fe(U,Ce);for(let je=0;je<ye.length;je++)fe(ye[je],Ce);ye.length===2?le(U,y,x):U.projectionMatrix.copy(y.projectionMatrix),Le(K,U,Ce)};function Le(K,j,me){me===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ts*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return p[K]};let Ye=null;function at(K,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ce=!1;me.length!==U.cameras.length&&(U.cameras.length=0,Ce=!0);for(let P=0;P<me.length;P++){let ut=me[P],Oe=null;if(f!==null)Oe=f.getViewport(ut);else{let $=u.getViewSubImage(d,ut);Oe=$.viewport,P===0&&(e.setRenderTargetTextures(_,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(_))}let Ie=R[P];Ie===void 0&&(Ie=new Xt,Ie.layers.enable(P),Ie.viewport=new Mt,R[P]=Ie),Ie.matrix.fromArray(ut.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ut.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),P===0&&(U.matrix.copy(Ie.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ce===!0&&U.cameras.push(Ie)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let P=u.getDepthInformation(me[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<me.length;P++){let ut=me[P].camera;if(ut){let Oe=p[ut];Oe||(Oe=new ta,p[ut]=Oe);let Ie=u.getCameraImage(ut);Oe.sourceTexture=Ie}}}}for(let me=0;me<T.length;me++){let Ce=E[me],ye=T[me];Ce!==null&&ye!==void 0&&ye.update(Ce,j,l||a)}Ye&&Ye(K,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Xe=new Tp;Xe.setAnimationLoop(at),this.setAnimationLoop=function(K){Ye=K},this.dispose=function(){}}},yr=new Gn,cS=new It;kl=class{constructor(e={}){let{canvas:t=Qf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,M=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=tn;let E=0,C=0,I=null,y=-1,x=null,R=new Mt,U=new Mt,O=null,H=new nt(0),D=0,B=t.width,Z=t.height,V=1,Q=null,le=null,fe=new Mt(0,0,B,Z),Le=new Mt(0,0,B,Z),Ye=!1,at=new as,Xe=!1,K=!1,j=new It,me=new k,Ce=new Mt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function zt(){return I===null?V:1}let P=i;function ut(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ee,!1),P===null){let N="webgl2";if(P=ut(N,S),P===null)throw ut(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Oe,Ie,$,ve,se,Ae,Rt,Ct,A,b,z,q,J,X,Ee,ae,Se,Me,ie,de,Fe,we,he,We;function L(){Oe=new Cx(P),Oe.init(),we=new aS(P,Oe),Ie=new Sx(P,Oe,e,we),$=new rS(P,Oe),Ie.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),ve=new Dx(P),se=new $y,Ae=new sS(P,Oe,$,se,Ie,we,ve),Rt=new wx(_),Ct=new Rx(_),A=new zv(P),he=new xx(P,A),b=new Ix(P,A,ve,he),z=new Nx(P,b,A,ve),ie=new Lx(P,Ie,Ae),ae=new Mx(se),q=new Wy(_,Rt,Ct,Oe,Ie,he,ae),J=new hS(_,se),X=new qy,Ee=new Qy(Oe),Me=new bx(_,Rt,Ct,$,z,f,c),Se=new nS(_,z,Ie),We=new uS(P,ve,Ie,$),de=new yx(P,Oe,ve),Fe=new Px(P,Oe,ve),ve.programs=q.programs,_.capabilities=Ie,_.extensions=Oe,_.properties=se,_.renderLists=X,_.shadowMap=Se,_.state=$,_.info=ve}L();let re=new eu(_,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(B,Z,!1))},this.getSize=function(S){return S.set(B,Z)},this.setSize=function(S,N,G=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,Z=N,t.width=Math.floor(S*V),t.height=Math.floor(N*V),G===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(B*V,Z*V).floor()},this.setDrawingBufferSize=function(S,N,G){B=S,Z=N,V=G,t.width=Math.floor(S*G),t.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(fe)},this.setViewport=function(S,N,G,W){S.isVector4?fe.set(S.x,S.y,S.z,S.w):fe.set(S,N,G,W),$.viewport(R.copy(fe).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Le)},this.setScissor=function(S,N,G,W){S.isVector4?Le.set(S.x,S.y,S.z,S.w):Le.set(S,N,G,W),$.scissor(U.copy(Le).multiplyScalar(V).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(S){$.setScissorTest(Ye=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){le=S},this.getClearColor=function(S){return S.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,G=!0){let W=0;if(S){let F=!1;if(I!==null){let te=I.texture.format;F=te===nl||te===tl||te===el}if(F){let te=I.texture.type,ue=te===Wn||te===Ki||te===cs||te===us||te===Jo||te===Qo,_e=Me.getClearColor(),pe=Me.getClearAlpha(),Ne=_e.r,ze=_e.g,Te=_e.b;ue?(g[0]=Ne,g[1]=ze,g[2]=Te,g[3]=pe,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Ne,v[1]=ze,v[2]=Te,v[3]=pe,P.clearBufferiv(P.COLOR,0,v))}else W|=P.COLOR_BUFFER_BIT}N&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Me.dispose(),X.dispose(),Ee.dispose(),se.dispose(),Rt.dispose(),Ct.dispose(),z.dispose(),he.dispose(),We.dispose(),q.dispose(),re.dispose(),re.removeEventListener("sessionstart",jn),re.removeEventListener("sessionend",Bd),rr.stop()};function oe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=ve.autoReset,N=Se.enabled,G=Se.autoUpdate,W=Se.needsUpdate,F=Se.type;L(),ve.autoReset=S,Se.enabled=N,Se.autoUpdate=G,Se.needsUpdate=W,Se.type=F}function ee(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Y(S){let N=S.target;N.removeEventListener("dispose",Y),be(N)}function be(S){Ge(S),se.remove(S)}function Ge(S){let N=se.get(S).programs;N!==void 0&&(N.forEach(function(G){q.releaseProgram(G)}),S.isShaderMaterial&&q.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,W,F,te){N===null&&(N=ye);let ue=F.isMesh&&F.matrixWorld.determinant()<0,_e=z0(S,N,G,W,F);$.setMaterial(W,ue);let pe=G.index,Ne=1;if(W.wireframe===!0){if(pe=b.getWireframeAttribute(G),pe===void 0)return;Ne=2}let ze=G.drawRange,Te=G.attributes.position,tt=ze.start*Ne,dt=(ze.start+ze.count)*Ne;te!==null&&(tt=Math.max(tt,te.start*Ne),dt=Math.min(dt,(te.start+te.count)*Ne)),pe!==null?(tt=Math.max(tt,0),dt=Math.min(dt,pe.count)):Te!=null&&(tt=Math.max(tt,0),dt=Math.min(dt,Te.count));let Et=dt-tt;if(Et<0||Et===1/0)return;he.setup(F,W,_e,G,pe);let gt,pt=de;if(pe!==null&&(gt=A.get(pe),pt=Fe,pt.setIndex(gt)),F.isMesh)W.wireframe===!0?($.setLineWidth(W.wireframeLinewidth*zt()),pt.setMode(P.LINES)):pt.setMode(P.TRIANGLES);else if(F.isLine){let Pe=W.linewidth;Pe===void 0&&(Pe=1),$.setLineWidth(Pe*zt()),F.isLineSegments?pt.setMode(P.LINES):F.isLineLoop?pt.setMode(P.LINE_LOOP):pt.setMode(P.LINE_STRIP)}else F.isPoints?pt.setMode(P.POINTS):F.isSprite&&pt.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))pt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Pe=F._multiDrawStarts,yt=F._multiDrawCounts,ot=F._multiDrawCount,pn=pe?A.get(pe).bytesPerElement:1,Br=se.get(W).currentProgram.getUniforms();for(let mn=0;mn<ot;mn++)Br.setValue(P,"_gl_DrawID",mn),pt.render(Pe[mn]/pn,yt[mn])}else if(F.isInstancedMesh)pt.renderInstances(tt,Et,F.count);else if(G.isInstancedBufferGeometry){let Pe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,yt=Math.min(G.instanceCount,Pe);pt.renderInstances(tt,Et,yt)}else pt.render(tt,Et)};function mt(S,N,G){S.transparent===!0&&S.side===ni&&S.forceSinglePass===!1?(S.side=Ot,S.needsUpdate=!0,Ja(S,N,G),S.side=_i,S.needsUpdate=!0,Ja(S,N,G),S.side=ni):Ja(S,N,G)}this.compile=function(S,N,G=null){G===null&&(G=S),p=Ee.get(G),p.init(N),w.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==G&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let te=F.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let _e=te[ue];mt(_e,G,F),W.add(_e)}else mt(te,G,F),W.add(te)}),p=w.pop(),W},this.compileAsync=function(S,N,G=null){let W=this.compile(S,N,G);return new Promise(F=>{function te(){if(W.forEach(function(ue){se.get(ue).currentProgram.isReady()&&W.delete(ue)}),W.size===0){F(S);return}setTimeout(te,10)}Oe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ct=null;function ui(S){ct&&ct(S)}function jn(){rr.stop()}function Bd(){rr.start()}let rr=new Tp;rr.setAnimationLoop(ui),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(S){ct=S,re.setAnimationLoop(S),S===null?rr.stop():rr.start()},re.addEventListener("sessionstart",jn),re.addEventListener("sessionend",Bd),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(N),N=re.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,N,I),p=Ee.get(S,w.length),p.init(N),w.push(p),j.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),at.setFromProjectionMatrix(j,Hn,N.reversedDepth),K=this.localClippingEnabled,Xe=ae.init(this.clippingPlanes,K),m=X.get(S,M.length),m.init(),M.push(m),re.enabled===!0&&re.isPresenting===!0){let te=_.xr.getDepthSensingMesh();te!==null&&Uc(te,N,-1/0,_.sortObjects)}Uc(S,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,le),je=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,je&&Me.addToRenderList(m,S),this.info.render.frame++,Xe===!0&&ae.beginShadows();let G=p.state.shadowsArray;Se.render(G,S,N),Xe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let te=N.cameras;if(F.length>0)for(let ue=0,_e=te.length;ue<_e;ue++){let pe=te[ue];Vd(W,F,S,pe)}je&&Me.render(S);for(let ue=0,_e=te.length;ue<_e;ue++){let pe=te[ue];Od(m,S,pe,pe.viewport)}}else F.length>0&&Vd(W,F,S,N),je&&Me.render(S),Od(m,S,N);I!==null&&C===0&&(Ae.updateMultisampleRenderTarget(I),Ae.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(_,S,N),he.resetDefaultState(),y=-1,x=null,w.pop(),w.length>0?(p=w[w.length-1],Xe===!0&&ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Uc(S,N,G,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||at.intersectsSprite(S)){W&&Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(j);let ue=z.update(S),_e=S.material;_e.visible&&m.push(S,ue,_e,G,Ce.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||at.intersectsObject(S))){let ue=z.update(S),_e=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ce.copy(S.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ce.copy(ue.boundingSphere.center)),Ce.applyMatrix4(S.matrixWorld).applyMatrix4(j)),Array.isArray(_e)){let pe=ue.groups;for(let Ne=0,ze=pe.length;Ne<ze;Ne++){let Te=pe[Ne],tt=_e[Te.materialIndex];tt&&tt.visible&&m.push(S,ue,tt,G,Ce.z,Te)}}else _e.visible&&m.push(S,ue,_e,G,Ce.z,null)}}let te=S.children;for(let ue=0,_e=te.length;ue<_e;ue++)Uc(te[ue],N,G,W)}function Od(S,N,G,W){let F=S.opaque,te=S.transmissive,ue=S.transparent;p.setupLightsView(G),Xe===!0&&ae.setGlobalState(_.clippingPlanes,G),W&&$.viewport(R.copy(W)),F.length>0&&ja(F,N,G),te.length>0&&ja(te,N,G),ue.length>0&&ja(ue,N,G),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Vd(S,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Qn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?hs:Wn,minFilter:qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let te=p.state.transmissionRenderTarget[W.id],ue=W.viewport||R;te.setSize(ue.z*_.transmissionResolutionScale,ue.w*_.transmissionResolutionScale);let _e=_.getRenderTarget(),pe=_.getActiveCubeFace(),Ne=_.getActiveMipmapLevel();_.setRenderTarget(te),_.getClearColor(H),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),je&&Me.render(G);let ze=_.toneMapping;_.toneMapping=xi;let Te=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Xe===!0&&ae.setGlobalState(_.clippingPlanes,W),ja(S,G,W),Ae.updateMultisampleRenderTarget(te),Ae.updateRenderTargetMipmap(te),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let dt=0,Et=N.length;dt<Et;dt++){let gt=N[dt],pt=gt.object,Pe=gt.geometry,yt=gt.material,ot=gt.group;if(yt.side===ni&&pt.layers.test(W.layers)){let pn=yt.side;yt.side=Ot,yt.needsUpdate=!0,Hd(pt,G,W,Pe,yt,ot),yt.side=pn,yt.needsUpdate=!0,tt=!0}}tt===!0&&(Ae.updateMultisampleRenderTarget(te),Ae.updateRenderTargetMipmap(te))}_.setRenderTarget(_e,pe,Ne),_.setClearColor(H,D),Te!==void 0&&(W.viewport=Te),_.toneMapping=ze}function ja(S,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,te=S.length;F<te;F++){let ue=S[F],_e=ue.object,pe=ue.geometry,Ne=ue.group,ze=ue.material;ze.allowOverride===!0&&W!==null&&(ze=W),_e.layers.test(G.layers)&&Hd(_e,N,G,pe,ze,Ne)}}function Hd(S,N,G,W,F,te){S.onBeforeRender(_,N,G,W,F,te),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(_,N,G,W,S,te),F.transparent===!0&&F.side===ni&&F.forceSinglePass===!1?(F.side=Ot,F.needsUpdate=!0,_.renderBufferDirect(G,N,W,F,S,te),F.side=_i,F.needsUpdate=!0,_.renderBufferDirect(G,N,W,F,S,te),F.side=ni):_.renderBufferDirect(G,N,W,F,S,te),S.onAfterRender(_,N,G,W,F,te)}function Ja(S,N,G){N.isScene!==!0&&(N=ye);let W=se.get(S),F=p.state.lights,te=p.state.shadowsArray,ue=F.state.version,_e=q.getParameters(S,F.state,te,N,G),pe=q.getProgramCacheKey(_e),Ne=W.programs;W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?Ct:Rt).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",Y),Ne=new Map,W.programs=Ne);let ze=Ne.get(pe);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===ue)return Wd(S,_e),ze}else _e.uniforms=q.getUniforms(S),S.onBeforeCompile(_e,_),ze=q.acquireProgram(_e,pe),Ne.set(pe,ze),W.uniforms=_e.uniforms;let Te=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=ae.uniform),Wd(S,_e),W.needsLights=O0(S),W.lightsStateVersion=ue,W.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function Gd(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=gs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Wd(S,N){let G=se.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function z0(S,N,G,W,F){N.isScene!==!0&&(N=ye),Ae.resetTextureUnits();let te=N.fog,ue=W.isMeshStandardMaterial?N.environment:null,_e=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:pr,pe=(W.isMeshStandardMaterial?Ct:Rt).get(W.envMap||ue),Ne=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Te=!!G.morphAttributes.position,tt=!!G.morphAttributes.normal,dt=!!G.morphAttributes.color,Et=xi;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Et=_.toneMapping);let gt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=gt!==void 0?gt.length:0,Pe=se.get(W),yt=p.state.lights;if(Xe===!0&&(K===!0||S!==x)){let Qt=S===x&&W.id===y;ae.setState(W,S,Qt)}let ot=!1;W.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==yt.state.version||Pe.outputColorSpace!==_e||F.isBatchedMesh&&Pe.batching===!1||!F.isBatchedMesh&&Pe.batching===!0||F.isBatchedMesh&&Pe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pe.instancing===!1||!F.isInstancedMesh&&Pe.instancing===!0||F.isSkinnedMesh&&Pe.skinning===!1||!F.isSkinnedMesh&&Pe.skinning===!0||F.isInstancedMesh&&Pe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pe.instancingMorph===!1&&F.morphTexture!==null||Pe.envMap!==pe||W.fog===!0&&Pe.fog!==te||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ae.numPlanes||Pe.numIntersection!==ae.numIntersection)||Pe.vertexAlphas!==Ne||Pe.vertexTangents!==ze||Pe.morphTargets!==Te||Pe.morphNormals!==tt||Pe.morphColors!==dt||Pe.toneMapping!==Et||Pe.morphTargetsCount!==pt)&&(ot=!0):(ot=!0,Pe.__version=W.version);let pn=Pe.currentProgram;ot===!0&&(pn=Ja(W,N,F));let Br=!1,mn=!1,ks=!1,St=pn.getUniforms(),wn=Pe.uniforms;if($.useProgram(pn.program)&&(Br=!0,mn=!0,ks=!0),W.id!==y&&(y=W.id,mn=!0),Br||x!==S){$.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),St.setValue(P,"projectionMatrix",S.projectionMatrix),St.setValue(P,"viewMatrix",S.matrixWorldInverse);let un=St.map.cameraPosition;un!==void 0&&un.setValue(P,me.setFromMatrixPosition(S.matrixWorld)),Ie.logarithmicDepthBuffer&&St.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&St.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,mn=!0,ks=!0)}if(F.isSkinnedMesh){St.setOptional(P,F,"bindMatrix"),St.setOptional(P,F,"bindMatrixInverse");let Qt=F.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),St.setValue(P,"boneTexture",Qt.boneTexture,Ae))}F.isBatchedMesh&&(St.setOptional(P,F,"batchingTexture"),St.setValue(P,"batchingTexture",F._matricesTexture,Ae),St.setOptional(P,F,"batchingIdTexture"),St.setValue(P,"batchingIdTexture",F._indirectTexture,Ae),St.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&St.setValue(P,"batchingColorTexture",F._colorsTexture,Ae));let En=G.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&ie.update(F,G,pn),(mn||Pe.receiveShadow!==F.receiveShadow)&&(Pe.receiveShadow=F.receiveShadow,St.setValue(P,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(wn.envMap.value=pe,wn.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(wn.envMapIntensity.value=N.environmentIntensity),mn&&(St.setValue(P,"toneMappingExposure",_.toneMappingExposure),Pe.needsLights&&B0(wn,ks),te&&W.fog===!0&&J.refreshFogUniforms(wn,te),J.refreshMaterialUniforms(wn,W,V,Z,p.state.transmissionRenderTarget[S.id]),gs.upload(P,Gd(Pe),wn,Ae)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(gs.upload(P,Gd(Pe),wn,Ae),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&St.setValue(P,"center",F.center),St.setValue(P,"modelViewMatrix",F.modelViewMatrix),St.setValue(P,"normalMatrix",F.normalMatrix),St.setValue(P,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Qt=W.uniformsGroups;for(let un=0,zc=Qt.length;un<zc;un++){let sr=Qt[un];We.update(sr,pn),We.bind(sr,pn)}}return pn}function B0(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function O0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,N,G){let W=se.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),se.get(S.texture).__webglTexture=N,se.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let G=se.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let V0=P.createFramebuffer();this.setRenderTarget=function(S,N=0,G=0){I=S,E=N,C=G;let W=!0,F=null,te=!1,ue=!1;if(S){let pe=se.get(S);if(pe.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(pe.__webglFramebuffer===void 0)Ae.setupRenderTarget(S);else if(pe.__hasExternalTextures)Ae.rebindTextures(S,se.get(S.texture).__webglTexture,se.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Te=S.depthTexture;if(pe.__boundDepthTexture!==Te){if(Te!==null&&se.has(Te)&&(S.width!==Te.image.width||S.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(S)}}let Ne=S.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ue=!0);let ze=se.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?F=ze[N][G]:F=ze[N],te=!0):S.samples>0&&Ae.useMultisampledRTT(S)===!1?F=se.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?F=ze[G]:F=ze,R.copy(S.viewport),U.copy(S.scissor),O=S.scissorTest}else R.copy(fe).multiplyScalar(V).floor(),U.copy(Le).multiplyScalar(V).floor(),O=Ye;if(G!==0&&(F=V0),$.bindFramebuffer(P.FRAMEBUFFER,F)&&W&&$.drawBuffers(S,F),$.viewport(R),$.scissor(U),$.setScissorTest(O),te){let pe=se.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,pe.__webglTexture,G)}else if(ue){let pe=N;for(let Ne=0;Ne<S.textures.length;Ne++){let ze=se.get(S.textures[Ne]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ne,ze.__webglTexture,G,pe)}}else if(S!==null&&G!==0){let pe=se.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pe.__webglTexture,G)}y=-1},this.readRenderTargetPixels=function(S,N,G,W,F,te,ue,_e=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=se.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue]),pe){$.bindFramebuffer(P.FRAMEBUFFER,pe);try{let Ne=S.textures[_e],ze=Ne.format,Te=Ne.type;if(!Ie.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&G>=0&&G<=S.height-F&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e),P.readPixels(N,G,W,F,we.convert(ze),we.convert(Te),te))}finally{let Ne=I!==null?se.get(I).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,W,F,te,ue,_e=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=se.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue]),pe)if(N>=0&&N<=S.width-W&&G>=0&&G<=S.height-F){$.bindFramebuffer(P.FRAMEBUFFER,pe);let Ne=S.textures[_e],ze=Ne.format,Te=Ne.type;if(!Ie.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e),P.readPixels(N,G,W,F,we.convert(ze),we.convert(Te),0);let dt=I!==null?se.get(I).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,dt);let Et=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ep(P,Et,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(tt),P.deleteSync(Et),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,G=0){let W=Math.pow(2,-G),F=Math.floor(S.image.width*W),te=Math.floor(S.image.height*W),ue=N!==null?N.x:0,_e=N!==null?N.y:0;Ae.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,ue,_e,F,te),$.unbindTexture()};let H0=P.createFramebuffer(),G0=P.createFramebuffer();this.copyTextureToTexture=function(S,N,G=null,W=null,F=0,te=null){te===null&&(F!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=F,F=0):te=0);let ue,_e,pe,Ne,ze,Te,tt,dt,Et,gt=S.isCompressedTexture?S.mipmaps[te]:S.image;if(G!==null)ue=G.max.x-G.min.x,_e=G.max.y-G.min.y,pe=G.isBox3?G.max.z-G.min.z:1,Ne=G.min.x,ze=G.min.y,Te=G.isBox3?G.min.z:0;else{let En=Math.pow(2,-F);ue=Math.floor(gt.width*En),_e=Math.floor(gt.height*En),S.isDataArrayTexture?pe=gt.depth:S.isData3DTexture?pe=Math.floor(gt.depth*En):pe=1,Ne=0,ze=0,Te=0}W!==null?(tt=W.x,dt=W.y,Et=W.z):(tt=0,dt=0,Et=0);let pt=we.convert(N.format),Pe=we.convert(N.type),yt;N.isData3DTexture?(Ae.setTexture3D(N,0),yt=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ae.setTexture2DArray(N,0),yt=P.TEXTURE_2D_ARRAY):(Ae.setTexture2D(N,0),yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let ot=P.getParameter(P.UNPACK_ROW_LENGTH),pn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Br=P.getParameter(P.UNPACK_SKIP_PIXELS),mn=P.getParameter(P.UNPACK_SKIP_ROWS),ks=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ne),P.pixelStorei(P.UNPACK_SKIP_ROWS,ze),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Te);let St=S.isDataArrayTexture||S.isData3DTexture,wn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let En=se.get(S),Qt=se.get(N),un=se.get(En.__renderTarget),zc=se.get(Qt.__renderTarget);$.bindFramebuffer(P.READ_FRAMEBUFFER,un.__webglFramebuffer),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,zc.__webglFramebuffer);for(let sr=0;sr<pe;sr++)St&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,se.get(S).__webglTexture,F,Te+sr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,se.get(N).__webglTexture,te,Et+sr)),P.blitFramebuffer(Ne,ze,ue,_e,tt,dt,ue,_e,P.DEPTH_BUFFER_BIT,P.NEAREST);$.bindFramebuffer(P.READ_FRAMEBUFFER,null),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||S.isRenderTargetTexture||se.has(S)){let En=se.get(S),Qt=se.get(N);$.bindFramebuffer(P.READ_FRAMEBUFFER,H0),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,G0);for(let un=0;un<pe;un++)St?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,En.__webglTexture,F,Te+un):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,En.__webglTexture,F),wn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qt.__webglTexture,te,Et+un):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qt.__webglTexture,te),F!==0?P.blitFramebuffer(Ne,ze,ue,_e,tt,dt,ue,_e,P.COLOR_BUFFER_BIT,P.NEAREST):wn?P.copyTexSubImage3D(yt,te,tt,dt,Et+un,Ne,ze,ue,_e):P.copyTexSubImage2D(yt,te,tt,dt,Ne,ze,ue,_e);$.bindFramebuffer(P.READ_FRAMEBUFFER,null),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else wn?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(yt,te,tt,dt,Et,ue,_e,pe,pt,Pe,gt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(yt,te,tt,dt,Et,ue,_e,pe,pt,gt.data):P.texSubImage3D(yt,te,tt,dt,Et,ue,_e,pe,pt,Pe,gt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,te,tt,dt,ue,_e,pt,Pe,gt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,te,tt,dt,gt.width,gt.height,pt,gt.data):P.texSubImage2D(P.TEXTURE_2D,te,tt,dt,ue,_e,pt,Pe,gt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ot),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Br),P.pixelStorei(P.UNPACK_SKIP_ROWS,mn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ks),te===0&&N.generateMipmaps&&P.generateMipmap(yt),$.unbindTexture()},this.initRenderTarget=function(S){se.get(S).__webglFramebuffer===void 0&&Ae.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ae.setTextureCube(S,0):S.isData3DTexture?Ae.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ae.setTexture2DArray(S,0):Ae.setTexture2D(S,0),$.unbindTexture()},this.resetState=function(){E=0,C=0,I=null,$.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}});function fS(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function pS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function mS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Np),this.state=ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gS(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ft.DOLLY;break;case $i.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}break;case $i.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(ru)}function vS(n){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _S(n){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(n.preventDefault(),this.dispatchEvent(ru),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Np))}function bS(n){this.enabled!==!1&&this._handleKeyDown(n)}function xS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ft.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ft.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(ru)}function yS(n){switch(this._trackPointer(n),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ft.NONE}}function SS(n){this.enabled!==!1&&n.preventDefault()}function MS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wS(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Dp,ru,Np,Ul,Lp,dS,kt,dn,ft,iu,zl,kp=xe(()=>{nu();Dp={type:"change"},ru={type:"start"},Np={type:"end"},Ul=new Vi,Lp=new Tn,dS=Math.cos(70*Nh.DEG2RAD),kt=new k,dn=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},iu=1e-6,zl=class extends ha{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Cn,this._lastTargetPosition=new k,this._quat=new Cn().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ls,this._sphericalDelta=new ls,this._scale=1,this._panOffset=new k,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new k,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pS.bind(this),this._onPointerDown=fS.bind(this),this._onPointerUp=mS.bind(this),this._onContextMenu=SS.bind(this),this._onMouseWheel=_S.bind(this),this._onKeyDown=bS.bind(this),this._onTouchStart=xS.bind(this),this._onTouchMove=yS.bind(this),this._onMouseDown=gS.bind(this),this._onMouseMove=vS.bind(this),this._interceptControlDown=MS.bind(this),this._interceptControlUp=wS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dp),this.update(),this.state=ft.NONE}update(e=null){let t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=dn:i>Math.PI&&(i-=dn),r<-Math.PI?r+=dn:r>Math.PI&&(r-=dn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=kt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ul.origin.copy(this.object.position),Ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ul.direction))<dS?this.object.lookAt(this.target):(Lp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ul.intersectPlane(Lp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>iu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>iu||this._lastTargetPosition.distanceToSquared(this.target)>iu?(this.dispatchEvent(Dp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?dn/60*this.autoRotateSpeed*e:dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;kt.copy(r).sub(this.target);let s=kt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function Bl(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function ES(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function Fp(n){let e,t,i;n.length!==2?(e=Bl,t=(o,c)=>Bl(n(o),c),i=(o,c)=>n(o)-c):(e=n===Bl||n===ES?n:AS,t=n,i=n);function r(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<0?l=u+1:h=u}while(l<h)}return l}function s(o,c,l=0,h=o.length){if(l<h){if(e(c,c)!==0)return h;do{let u=l+h>>>1;t(o[u],c)<=0?l=u+1:h=u}while(l<h)}return l}function a(o,c,l=0,h=o.length){let u=r(o,c,l,h-1);return u>l&&i(o[u-1],c)>-i(o[u],c)?u-1:u}return{left:r,center:a,right:s}}function AS(){return 0}function TS(n){return n===null?NaN:+n}function zp(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:s,height:a}=e;if(!((s=Math.floor(s))>=0))throw new RangeError("invalid width");if(!((a=Math.floor(a!==void 0?a:r.length/s))>=0))throw new RangeError("invalid height");if(!s||!a||!t&&!i)return e;let o=t&&n(t),c=i&&n(i),l=r.slice();return o&&c?(_s(o,l,r,s,a),_s(o,r,l,s,a),_s(o,l,r,s,a),bs(c,r,l,s,a),bs(c,l,r,s,a),bs(c,r,l,s,a)):o?(_s(o,r,l,s,a),_s(o,l,r,s,a),_s(o,r,l,s,a)):c&&(bs(c,r,l,s,a),bs(c,l,r,s,a),bs(c,r,l,s,a)),e}}function _s(n,e,t,i,r){for(let s=0,a=i*r;s<a;)n(e,t,s,s+=i,1)}function bs(n,e,t,i,r){for(let s=0,a=i*r;s<i;++s)n(e,t,s,s+a,i)}function RS(n){let e=Bp(n);return(t,i,r,s,a)=>{r<<=2,s<<=2,a<<=2,e(t,i,r+0,s+0,a),e(t,i,r+1,s+1,a),e(t,i,r+2,s+2,a),e(t,i,r+3,s+3,a)}}function Bp(n){let e=Math.floor(n);if(e===n)return CS(n);let t=n-e,i=2*n+1;return(r,s,a,o,c)=>{if(!((o-=c)>=a))return;let l=e*s[a],h=c*e,u=h+c;for(let d=a,f=a+h;d<f;d+=c)l+=s[Math.min(o,d)];for(let d=a,f=o;d<=f;d+=c)l+=s[Math.min(o,d+h)],r[d]=(l+t*(s[Math.max(a,d-u)]+s[Math.min(o,d+u)]))/i,l-=s[Math.max(a,d-h)]}}function CS(n){let e=2*n+1;return(t,i,r,s,a)=>{if(!((s-=a)>=r))return;let o=n*i[r],c=a*n;for(let l=r,h=r+c;l<h;l+=a)o+=i[Math.min(s,l)];for(let l=r,h=s;l<=h;l+=a)o+=i[Math.min(s,l+c)],t[l]=o/e,o-=i[Math.max(r,l-c)]}}function*PS(n){for(let e of n)yield*e}function Ol(n){return Array.from(PS(n))}function DS(n){return function(t,i=0,r=t.length){let s=r-(i=+i);for(;s;){let a=n()*s--|0,o=t[s+i];t[s+i]=t[a+i],t[a+i]=o}return t}}var Up,JA,QA,eT,tT,nT,_t,IS,iT,rT,sT,aT,oT,si=xe(()=>{Up=Fp(Bl),JA=Up.right,QA=Up.left,eT=Fp(TS).center,tT=zp(Bp),nT=zp(RS);_t=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let s=t[r],a=e+s,o=Math.abs(e)<Math.abs(s)?e-(a-s):s-(a-e);o&&(t[i++]=o),e=a}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,s,a=0;if(t>0){for(a=e[--t];t>0&&(i=a,r=e[--t],a=i+r,s=r-(a-i),!s););t>0&&(s<0&&e[t-1]<0||s>0&&e[t-1]>0)&&(r=s*2,i=a+r,r==i-a&&(a=i))}return a}},IS=Array.prototype,iT=IS.slice,rT=Math.sqrt(50),sT=Math.sqrt(10),aT=Math.sqrt(2);oT=DS(Math.random)});function Hp(n){return n>1?0:n<-1?Qe:Math.acos(n)}function Dn(n){return n>1?an:n<-1?-an:Math.asin(n)}var $e,wr,Qe,an,xs,Ft,Ut,He,et,Op,Yt,Ue,Vl,Be,Vp,Vt,At=xe(()=>{$e=1e-6,wr=1e-12,Qe=Math.PI,an=Qe/2,xs=Qe/4,Ft=Qe*2,Ut=180/Qe,He=Qe/180,et=Math.abs,Op=Math.atan,Yt=Math.atan2,Ue=Math.cos,Vl=Math.hypot,Be=Math.sin,Vp=Math.sign||function(n){return n>0?1:n<0?-1:0},Vt=Math.sqrt});function lt(){}var yi=xe(()=>{});function Hl(n,e){n&&Wp.hasOwnProperty(n.type)&&Wp[n.type](n,e)}function su(n,e,t){var i=-1,r=n.length-t,s;for(e.lineStart();++i<r;)s=n[i],e.point(s[0],s[1],s[2]);e.lineEnd()}function $p(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)su(n[t],e,1);e.polygonEnd()}function jt(n,e){n&&Gp.hasOwnProperty(n.type)?Gp[n.type](n,e):Hl(n,e)}var Gp,Wp,Er=xe(()=>{Gp={Feature:function(n,e){Hl(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)Hl(t[i].geometry,e)}},Wp={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){su(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)su(t[i],e,0)},Polygon:function(n,e){$p(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)$p(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)Hl(t[i],e)}}});function LS(){$n.point=kS}function NS(){Kp(Xp,qp)}function kS(n,e){$n.point=Kp,Xp=n,qp=e,n*=He,e*=He,au=n,ou=Ue(e=e/2+xs),lu=Be(e)}function Kp(n,e){n*=He,e*=He,e=e/2+xs;var t=n-au,i=t>=0?1:-1,r=i*t,s=Ue(e),a=Be(e),o=lu*a,c=ou*s+o*Ue(r),l=o*i*Be(r);_a.add(Yt(l,c)),au=n,ou=s,lu=a}function cu(n){return Gl=new _t,jt(n,$n),Gl*2}var _a,Gl,Xp,qp,au,ou,lu,$n,hu=xe(()=>{si();At();yi();Er();_a=new _t,Gl=new _t,$n={point:lt,lineStart:lt,lineEnd:lt,polygonStart:function(){_a=new _t,$n.lineStart=LS,$n.lineEnd=NS},polygonEnd:function(){var n=+_a;Gl.add(n<0?Ft+n:n),this.lineStart=this.lineEnd=this.point=lt},sphere:function(){Gl.add(Ft)}}});function Ar(n){return[Yt(n[1],n[0]),Dn(n[2])]}function Ln(n){var e=n[0],t=n[1],i=Ue(t);return[i*Ue(e),i*Be(e),Be(t)]}function ba(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Si(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function Wl(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function xa(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function Tr(n){var e=Vt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}var ys=xe(()=>{At()});function uu(n,e){Zi.push(wi=[wt=n,Tt=n]),e<fn&&(fn=e),e>Sn&&(Sn=e)}function em(n,e){var t=Ln([n*He,e*He]);if(Ss){var i=Si(Ss,t),r=[i[1],-i[0],0],s=Si(r,i);Tr(s),s=Ar(s);var a=n-Rr,o=a>0?1:-1,c=s[0]*Ut*o,l,h=et(a)>180;h^(o*Rr<c&&c<o*n)?(l=s[1]*Ut,l>Sn&&(Sn=l)):(c=(c+360)%360-180,h^(o*Rr<c&&c<o*n)?(l=-s[1]*Ut,l<fn&&(fn=l)):(e<fn&&(fn=e),e>Sn&&(Sn=e))),h?n<Rr?yn(wt,n)>yn(wt,Tt)&&(Tt=n):yn(n,Tt)>yn(wt,Tt)&&(wt=n):Tt>=wt?(n<wt&&(wt=n),n>Tt&&(Tt=n)):n>Rr?yn(wt,n)>yn(wt,Tt)&&(Tt=n):yn(n,Tt)>yn(wt,Tt)&&(wt=n)}else Zi.push(wi=[wt=n,Tt=n]);e<fn&&(fn=e),e>Sn&&(Sn=e),Ss=t,Rr=n}function Zp(){Mi.point=em}function Yp(){wi[0]=wt,wi[1]=Tt,Mi.point=uu,Ss=null}function tm(n,e){if(Ss){var t=n-Rr;ya.add(et(t)>180?t+(t>0?360:-360):t)}else Jp=n,Qp=e;$n.point(n,e),em(n,e)}function FS(){$n.lineStart()}function US(){tm(Jp,Qp),$n.lineEnd(),et(ya)>$e&&(wt=-(Tt=180)),wi[0]=wt,wi[1]=Tt,Ss=null}function yn(n,e){return(e-=n)<0?e+360:e}function zS(n,e){return n[0]-e[0]}function jp(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function du(n){var e,t,i,r,s,a,o;if(Sn=Tt=-(wt=fn=1/0),Zi=[],jt(n,Mi),t=Zi.length){for(Zi.sort(zS),e=1,i=Zi[0],s=[i];e<t;++e)r=Zi[e],jp(i,r[0])||jp(i,r[1])?(yn(i[0],r[1])>yn(i[0],i[1])&&(i[1]=r[1]),yn(r[0],i[1])>yn(i[0],i[1])&&(i[0]=r[0])):s.push(i=r);for(a=-1/0,t=s.length-1,e=0,i=s[t];e<=t;i=r,++e)r=s[e],(o=yn(i[1],r[0]))>a&&(a=o,wt=r[0],Tt=i[1])}return Zi=wi=null,wt===1/0||fn===1/0?[[NaN,NaN],[NaN,NaN]]:[[wt,fn],[Tt,Sn]]}var wt,fn,Tt,Sn,Rr,Jp,Qp,Ss,ya,Zi,wi,Mi,nm=xe(()=>{si();hu();ys();At();Er();Mi={point:uu,lineStart:Zp,lineEnd:Yp,polygonStart:function(){Mi.point=tm,Mi.lineStart=FS,Mi.lineEnd=US,ya=new _t,$n.polygonStart()},polygonEnd:function(){$n.polygonEnd(),Mi.point=uu,Mi.lineStart=Zp,Mi.lineEnd=Yp,_a<0?(wt=-(Tt=180),fn=-(Sn=90)):ya>$e?Sn=90:ya<-$e&&(fn=-90),wi[0]=wt,wi[1]=Tt},sphere:function(){wt=-(Tt=180),fn=-(Sn=90)}}});function gu(n,e){n*=He,e*=He;var t=Ue(e);Ma(t*Ue(n),t*Be(n),Be(e))}function Ma(n,e,t){++Sa,Xl+=(n-Xl)/Sa,ql+=(e-ql)/Sa,Kl+=(t-Kl)/Sa}function im(){Xn.point=BS}function BS(n,e){n*=He,e*=He;var t=Ue(e);on=t*Ue(n),ln=t*Be(n),cn=Be(e),Xn.point=OS,Ma(on,ln,cn)}function OS(n,e){n*=He,e*=He;var t=Ue(e),i=t*Ue(n),r=t*Be(n),s=Be(e),a=Yt(Vt((a=ln*s-cn*r)*a+(a=cn*i-on*s)*a+(a=on*r-ln*i)*a),on*i+ln*r+cn*s);$l+=a,Zl+=a*(on+(on=i)),Yl+=a*(ln+(ln=r)),jl+=a*(cn+(cn=s)),Ma(on,ln,cn)}function rm(){Xn.point=gu}function VS(){Xn.point=GS}function HS(){om(sm,am),Xn.point=gu}function GS(n,e){sm=n,am=e,n*=He,e*=He,Xn.point=om;var t=Ue(e);on=t*Ue(n),ln=t*Be(n),cn=Be(e),Ma(on,ln,cn)}function om(n,e){n*=He,e*=He;var t=Ue(e),i=t*Ue(n),r=t*Be(n),s=Be(e),a=ln*s-cn*r,o=cn*i-on*s,c=on*r-ln*i,l=Vl(a,o,c),h=Dn(l),u=l&&-h/l;fu.add(u*a),pu.add(u*o),mu.add(u*c),$l+=h,Zl+=h*(on+(on=i)),Yl+=h*(ln+(ln=r)),jl+=h*(cn+(cn=s)),Ma(on,ln,cn)}function vu(n){Sa=$l=Xl=ql=Kl=Zl=Yl=jl=0,fu=new _t,pu=new _t,mu=new _t,jt(n,Xn);var e=+fu,t=+pu,i=+mu,r=Vl(e,t,i);return r<wr&&(e=Zl,t=Yl,i=jl,$l<$e&&(e=Xl,t=ql,i=Kl),r=Vl(e,t,i),r<wr)?[NaN,NaN]:[Yt(t,e)*Ut,Dn(i/r)*Ut]}var Sa,$l,Xl,ql,Kl,Zl,Yl,jl,fu,pu,mu,sm,am,on,ln,cn,Xn,lm=xe(()=>{si();At();yi();Er();Xn={sphere:lt,point:gu,lineStart:im,lineEnd:rm,polygonStart:function(){Xn.lineStart=VS,Xn.lineEnd=HS},polygonEnd:function(){Xn.lineStart=im,Xn.lineEnd=rm}}});function wa(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}var _u=xe(()=>{});function bu(n,e){return et(n)>Qe&&(n-=Math.round(n/Ft)*Ft),[n,e]}function dm(n,e,t){return(n%=Ft)?e||t?wa(hm(n),um(e,t)):hm(n):e||t?um(e,t):bu}function cm(n){return function(e,t){return e+=n,et(e)>Qe&&(e-=Math.round(e/Ft)*Ft),[e,t]}}function hm(n){var e=cm(n);return e.invert=cm(-n),e}function um(n,e){var t=Ue(n),i=Be(n),r=Ue(e),s=Be(e);function a(o,c){var l=Ue(c),h=Ue(o)*l,u=Be(o)*l,d=Be(c),f=d*t+h*i;return[Yt(u*r-f*s,h*t-d*i),Dn(f*r+u*s)]}return a.invert=function(o,c){var l=Ue(c),h=Ue(o)*l,u=Be(o)*l,d=Be(c),f=d*r-u*s;return[Yt(u*r+d*s,h*t+f*i),Dn(f*t-h*i)]},a}var fm=xe(()=>{_u();At();bu.invert=bu});function mm(n,e,t,i,r,s){if(t){var a=Ue(e),o=Be(e),c=i*t;r==null?(r=e+i*Ft,s=e-c/2):(r=pm(a,r),s=pm(a,s),(i>0?r<s:r>s)&&(r+=i*Ft));for(var l,h=r;i>0?h>s:h<s;h-=c)l=Ar([a,-o*Ue(h),-o*Be(h)]),n.point(l[0],l[1])}}function pm(n,e){e=Ln(e),e[0]-=n,Tr(e);var t=Hp(-e[1]);return((-e[2]<0?-t:t)+Ft-$e)%Ft}var gm=xe(()=>{ys();At()});function Jl(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:lt,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}var xu=xe(()=>{yi()});function Ms(n,e){return et(n[0]-e[0])<$e&&et(n[1]-e[1])<$e}var yu=xe(()=>{At()});function Ql(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function ec(n,e,t,i,r){var s=[],a=[],o,c;if(n.forEach(function(g){if(!((v=g.length-1)<=0)){var v,m=g[0],p=g[v],M;if(Ms(m,p)){if(!m[2]&&!p[2]){for(r.lineStart(),o=0;o<v;++o)r.point((m=g[o])[0],m[1]);r.lineEnd();return}p[0]+=2*$e}s.push(M=new Ql(m,g,null,!0)),a.push(M.o=new Ql(m,null,M,!1)),s.push(M=new Ql(p,g,null,!1)),a.push(M.o=new Ql(p,null,M,!0))}}),!!s.length){for(a.sort(e),vm(s),vm(a),o=0,c=a.length;o<c;++o)a[o].e=t=!t;for(var l=s[0],h,u;;){for(var d=l,f=!0;d.v;)if((d=d.n)===l)return;h=d.z,r.lineStart();do{if(d.v=d.o.v=!0,d.e){if(f)for(o=0,c=h.length;o<c;++o)r.point((u=h[o])[0],u[1]);else i(d.x,d.n.x,1,r);d=d.n}else{if(f)for(h=d.p.z,o=h.length-1;o>=0;--o)r.point((u=h[o])[0],u[1]);else i(d.x,d.p.x,-1,r);d=d.p}d=d.o,h=d.z,f=!f}while(!d.v);r.lineEnd()}}}function vm(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}var Su=xe(()=>{yu();At()});function Mu(n){return et(n[0])<=Qe?n[0]:Vp(n[0])*((et(n[0])+Qe)%Ft-Qe)}function tc(n,e){var t=Mu(e),i=e[1],r=Be(i),s=[Be(t),-Ue(t),0],a=0,o=0,c=new _t;r===1?i=an+$e:r===-1&&(i=-an-$e);for(var l=0,h=n.length;l<h;++l)if(d=(u=n[l]).length)for(var u,d,f=u[d-1],g=Mu(f),v=f[1]/2+xs,m=Be(v),p=Ue(v),M=0;M<d;++M,g=_,m=E,p=C,f=w){var w=u[M],_=Mu(w),T=w[1]/2+xs,E=Be(T),C=Ue(T),I=_-g,y=I>=0?1:-1,x=y*I,R=x>Qe,U=m*E;if(c.add(Yt(U*y*Be(x),p*C+U*Ue(x))),a+=R?I+y*Ft:I,R^g>=t^_>=t){var O=Si(Ln(f),Ln(w));Tr(O);var H=Si(s,O);Tr(H);var D=(R^I>=0?-1:1)*Dn(H[2]);(i>D||i===D&&(O[0]||O[1]))&&(o+=R^I>=0?1:-1)}}return(a<-$e||a<$e&&c<-wr)^o&1}var wu=xe(()=>{si();ys();At()});function nc(n,e,t,i){return function(r){var s=e(r),a=Jl(),o=e(a),c=!1,l,h,u,d={point:f,lineStart:v,lineEnd:m,polygonStart:function(){d.point=p,d.lineStart=M,d.lineEnd=w,h=[],l=[]},polygonEnd:function(){d.point=f,d.lineStart=v,d.lineEnd=m,h=Ol(h);var _=tc(l,i);h.length?(c||(r.polygonStart(),c=!0),ec(h,$S,_,t,r)):_&&(c||(r.polygonStart(),c=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),c&&(r.polygonEnd(),c=!1),h=l=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function f(_,T){n(_,T)&&r.point(_,T)}function g(_,T){s.point(_,T)}function v(){d.point=g,s.lineStart()}function m(){d.point=f,s.lineEnd()}function p(_,T){u.push([_,T]),o.point(_,T)}function M(){o.lineStart(),u=[]}function w(){p(u[0][0],u[0][1]),o.lineEnd();var _=o.clean(),T=a.result(),E,C=T.length,I,y,x;if(u.pop(),l.push(u),u=null,!!C){if(_&1){if(y=T[0],(I=y.length-1)>0){for(c||(r.polygonStart(),c=!0),r.lineStart(),E=0;E<I;++E)r.point((x=y[E])[0],x[1]);r.lineEnd()}return}C>1&&_&2&&T.push(T.pop().concat(T.shift())),h.push(T.filter(WS))}}return d}}function WS(n){return n.length>1}function $S(n,e){return((n=n.x)[0]<0?n[1]-an-$e:an-n[1])-((e=e.x)[0]<0?e[1]-an-$e:an-e[1])}var Eu=xe(()=>{xu();Su();At();wu();si()});function XS(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(s,a){var o=s>0?Qe:-Qe,c=et(s-e);et(c-Qe)<$e?(n.point(e,t=(t+a)/2>0?an:-an),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(s,t),r=0):i!==o&&c>=Qe&&(et(e-i)<$e&&(e-=i*$e),et(s-o)<$e&&(s-=o*$e),t=qS(e,t,s,a),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=s,t=a),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function qS(n,e,t,i){var r,s,a=Be(n-t);return et(a)>$e?Op((Be(e)*(s=Ue(i))*Be(t)-Be(i)*(r=Ue(e))*Be(n))/(r*s*a)):(e+i)/2}function KS(n,e,t,i){var r;if(n==null)r=t*an,i.point(-Qe,r),i.point(0,r),i.point(Qe,r),i.point(Qe,0),i.point(Qe,-r),i.point(0,-r),i.point(-Qe,-r),i.point(-Qe,0),i.point(-Qe,r);else if(et(n[0]-e[0])>$e){var s=n[0]<e[0]?Qe:-Qe;r=t*s/2,i.point(-s,r),i.point(0,r),i.point(s,r)}else i.point(e[0],e[1])}var Au,_m=xe(()=>{Eu();At();Au=nc(function(){return!0},XS,KS,[-Qe,-an])});function bm(n){var e=Ue(n),t=2*He,i=e>0,r=et(e)>$e;function s(h,u,d,f){mm(f,n,t,d,h,u)}function a(h,u){return Ue(h)*Ue(u)>e}function o(h){var u,d,f,g,v;return{lineStart:function(){g=f=!1,v=1},point:function(m,p){var M=[m,p],w,_=a(m,p),T=i?_?0:l(m,p):_?l(m+(m<0?Qe:-Qe),p):0;if(!u&&(g=f=_)&&h.lineStart(),_!==f&&(w=c(u,M),(!w||Ms(u,w)||Ms(M,w))&&(M[2]=1)),_!==f)v=0,_?(h.lineStart(),w=c(M,u),h.point(w[0],w[1])):(w=c(u,M),h.point(w[0],w[1],2),h.lineEnd()),u=w;else if(r&&u&&i^_){var E;!(T&d)&&(E=c(M,u,!0))&&(v=0,i?(h.lineStart(),h.point(E[0][0],E[0][1]),h.point(E[1][0],E[1][1]),h.lineEnd()):(h.point(E[1][0],E[1][1]),h.lineEnd(),h.lineStart(),h.point(E[0][0],E[0][1],3)))}_&&(!u||!Ms(u,M))&&h.point(M[0],M[1]),u=M,f=_,d=T},lineEnd:function(){f&&h.lineEnd(),u=null},clean:function(){return v|(g&&f)<<1}}}function c(h,u,d){var f=Ln(h),g=Ln(u),v=[1,0,0],m=Si(f,g),p=ba(m,m),M=m[0],w=p-M*M;if(!w)return!d&&h;var _=e*p/w,T=-e*M/w,E=Si(v,m),C=xa(v,_),I=xa(m,T);Wl(C,I);var y=E,x=ba(C,y),R=ba(y,y),U=x*x-R*(ba(C,C)-1);if(!(U<0)){var O=Vt(U),H=xa(y,(-x-O)/R);if(Wl(H,C),H=Ar(H),!d)return H;var D=h[0],B=u[0],Z=h[1],V=u[1],Q;B<D&&(Q=D,D=B,B=Q);var le=B-D,fe=et(le-Qe)<$e,Le=fe||le<$e;if(!fe&&V<Z&&(Q=Z,Z=V,V=Q),Le?fe?Z+V>0^H[1]<(et(H[0]-D)<$e?Z:V):Z<=H[1]&&H[1]<=V:le>Qe^(D<=H[0]&&H[0]<=B)){var Ye=xa(y,(-x+O)/R);return Wl(Ye,C),[H,Ar(Ye)]}}}function l(h,u){var d=i?n:Qe-n,f=0;return h<-d?f|=1:h>d&&(f|=2),u<-d?f|=4:u>d&&(f|=8),f}return nc(a,o,s,i?[0,-n]:[-Qe,n-Qe])}var xm=xe(()=>{ys();gm();At();yu();Eu()});function ym(n,e,t,i,r,s){var a=n[0],o=n[1],c=e[0],l=e[1],h=0,u=1,d=c-a,f=l-o,g;if(g=t-a,!(!d&&g>0)){if(g/=d,d<0){if(g<h)return;g<u&&(u=g)}else if(d>0){if(g>u)return;g>h&&(h=g)}if(g=r-a,!(!d&&g<0)){if(g/=d,d<0){if(g>u)return;g>h&&(h=g)}else if(d>0){if(g<h)return;g<u&&(u=g)}if(g=i-o,!(!f&&g>0)){if(g/=f,f<0){if(g<h)return;g<u&&(u=g)}else if(f>0){if(g>u)return;g>h&&(h=g)}if(g=s-o,!(!f&&g<0)){if(g/=f,f<0){if(g>u)return;g>h&&(h=g)}else if(f>0){if(g<h)return;g<u&&(u=g)}return h>0&&(n[0]=a+h*d,n[1]=o+h*f),u<1&&(e[0]=a+u*d,e[1]=o+u*f),!0}}}}}var Sm=xe(()=>{});function Tu(n,e,t,i){function r(l,h){return n<=l&&l<=t&&e<=h&&h<=i}function s(l,h,u,d){var f=0,g=0;if(l==null||(f=a(l,u))!==(g=a(h,u))||c(l,h)<0^u>0)do d.point(f===0||f===3?n:t,f>1?i:e);while((f=(f+u+4)%4)!==g);else d.point(h[0],h[1])}function a(l,h){return et(l[0]-n)<$e?h>0?0:3:et(l[0]-t)<$e?h>0?2:1:et(l[1]-e)<$e?h>0?1:0:h>0?3:2}function o(l,h){return c(l.x,h.x)}function c(l,h){var u=a(l,1),d=a(h,1);return u!==d?u-d:u===0?h[1]-l[1]:u===1?l[0]-h[0]:u===2?l[1]-h[1]:h[0]-l[0]}return function(l){var h=l,u=Jl(),d,f,g,v,m,p,M,w,_,T,E,C={point:I,lineStart:U,lineEnd:O,polygonStart:x,polygonEnd:R};function I(D,B){r(D,B)&&h.point(D,B)}function y(){for(var D=0,B=0,Z=f.length;B<Z;++B)for(var V=f[B],Q=1,le=V.length,fe=V[0],Le,Ye,at=fe[0],Xe=fe[1];Q<le;++Q)Le=at,Ye=Xe,fe=V[Q],at=fe[0],Xe=fe[1],Ye<=i?Xe>i&&(at-Le)*(i-Ye)>(Xe-Ye)*(n-Le)&&++D:Xe<=i&&(at-Le)*(i-Ye)<(Xe-Ye)*(n-Le)&&--D;return D}function x(){h=u,d=[],f=[],E=!0}function R(){var D=y(),B=E&&D,Z=(d=Ol(d)).length;(B||Z)&&(l.polygonStart(),B&&(l.lineStart(),s(null,null,1,l),l.lineEnd()),Z&&ec(d,o,D,s,l),l.polygonEnd()),h=l,d=f=g=null}function U(){C.point=H,f&&f.push(g=[]),T=!0,_=!1,M=w=NaN}function O(){d&&(H(v,m),p&&_&&u.rejoin(),d.push(u.result())),C.point=I,_&&h.lineEnd()}function H(D,B){var Z=r(D,B);if(f&&g.push([D,B]),T)v=D,m=B,p=Z,T=!1,Z&&(h.lineStart(),h.point(D,B));else if(Z&&_)h.point(D,B);else{var V=[M=Math.max(ic,Math.min(Ea,M)),w=Math.max(ic,Math.min(Ea,w))],Q=[D=Math.max(ic,Math.min(Ea,D)),B=Math.max(ic,Math.min(Ea,B))];ym(V,Q,n,e,t,i)?(_||(h.lineStart(),h.point(V[0],V[1])),h.point(Q[0],Q[1]),Z||h.lineEnd(),E=!1):Z&&(h.lineStart(),h.point(D,B),E=!1)}M=D,w=B,_=Z}return C}}var Ea,ic,Mm=xe(()=>{At();xu();Sm();Su();si();Ea=1e9,ic=-Ea});function ZS(){ws.point=jS,ws.lineEnd=YS}function YS(){ws.point=ws.lineEnd=lt}function jS(n,e){n*=He,e*=He,Cu=n,rc=Be(e),sc=Ue(e),ws.point=JS}function JS(n,e){n*=He,e*=He;var t=Be(e),i=Ue(e),r=et(n-Cu),s=Ue(r),a=Be(r),o=i*a,c=sc*t-rc*i*s,l=rc*t+sc*i*s;Ru.add(Yt(Vt(o*o+c*c),l)),Cu=n,rc=t,sc=i}function wm(n){return Ru=new _t,jt(n,ws),+Ru}var Ru,Cu,rc,sc,ws,Em=xe(()=>{si();At();yi();Er();ws={sphere:lt,point:lt,lineStart:ZS,lineEnd:lt,polygonStart:lt,polygonEnd:lt}});function ac(n,e){return Iu[0]=n,Iu[1]=e,wm(QS)}var Iu,QS,Am=xe(()=>{Em();Iu=[null,null],QS={type:"LineString",coordinates:Iu}});function oc(n,e){return n&&Rm.hasOwnProperty(n.type)?Rm[n.type](n,e):!1}function Cm(n,e){return ac(n,e)===0}function Im(n,e){for(var t,i,r,s=0,a=n.length;s<a;s++){if(i=ac(n[s],e),i===0||s>0&&(r=ac(n[s],n[s-1]),r>0&&t<=r&&i<=r&&(t+i-r)*(1-Math.pow((t-i)/r,2))<wr*r))return!0;t=i}return!1}function Pm(n,e){return!!tc(n.map(eM),Dm(e))}function eM(n){return n=n.map(Dm),n.pop(),n}function Dm(n){return[n[0]*He,n[1]*He]}function Pu(n,e){return(n&&Tm.hasOwnProperty(n.type)?Tm[n.type]:oc)(n,e)}var Tm,Rm,Lm=xe(()=>{wu();Am();At();Tm={Feature:function(n,e){return oc(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)if(oc(t[i].geometry,e))return!0;return!1}},Rm={Sphere:function(){return!0},Point:function(n,e){return Cm(n.coordinates,e)},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(Cm(t[i],e))return!0;return!1},LineString:function(n,e){return Im(n.coordinates,e)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(Im(t[i],e))return!0;return!1},Polygon:function(n,e){return Pm(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)if(Pm(t[i],e))return!0;return!1},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)if(oc(t[i],e))return!0;return!1}}});var Aa,Du=xe(()=>{Aa=n=>n});function tM(){Yi.point=nM}function nM(n,e){Yi.point=Fm,Nm=ku=n,km=Fu=e}function Fm(n,e){Nu.add(Fu*n-ku*e),ku=n,Fu=e}function iM(){Fm(Nm,km)}var Lu,Nu,Nm,km,ku,Fu,Yi,Uu,Um=xe(()=>{si();At();yi();Lu=new _t,Nu=new _t,Yi={point:lt,lineStart:lt,lineEnd:lt,polygonStart:function(){Yi.lineStart=tM,Yi.lineEnd=iM},polygonEnd:function(){Yi.lineStart=Yi.lineEnd=Yi.point=lt,Lu.add(et(Nu)),Nu=new _t},result:function(){var n=Lu/2;return Lu=new _t,n}};Uu=Yi});function sM(n,e){n<Es&&(Es=n),n>Ta&&(Ta=n),e<lc&&(lc=e),e>cc&&(cc=e)}var Es,lc,Ta,cc,rM,As,zu=xe(()=>{yi();Es=1/0,lc=Es,Ta=-Es,cc=Ta,rM={point:sM,lineStart:lt,lineEnd:lt,polygonStart:lt,polygonEnd:lt,result:function(){var n=[[Es,lc],[Ta,cc]];return Ta=cc=-(lc=Es=1/0),n}};As=rM});function Cr(n,e){Bu+=n,Ou+=e,++Ra}function zm(){qn.point=aM}function aM(n,e){qn.point=oM,Cr(ai=n,oi=e)}function oM(n,e){var t=n-ai,i=e-oi,r=Vt(t*t+i*i);hc+=r*(ai+n)/2,uc+=r*(oi+e)/2,Ts+=r,Cr(ai=n,oi=e)}function Bm(){qn.point=Cr}function lM(){qn.point=hM}function cM(){Hm(Om,Vm)}function hM(n,e){qn.point=Hm,Cr(Om=ai=n,Vm=oi=e)}function Hm(n,e){var t=n-ai,i=e-oi,r=Vt(t*t+i*i);hc+=r*(ai+n)/2,uc+=r*(oi+e)/2,Ts+=r,r=oi*n-ai*e,Vu+=r*(ai+n),Hu+=r*(oi+e),Ca+=r*3,Cr(ai=n,oi=e)}var Bu,Ou,Ra,hc,uc,Ts,Vu,Hu,Ca,Om,Vm,ai,oi,qn,Gu,Gm=xe(()=>{At();Bu=0,Ou=0,Ra=0,hc=0,uc=0,Ts=0,Vu=0,Hu=0,Ca=0,qn={point:Cr,lineStart:zm,lineEnd:Bm,polygonStart:function(){qn.lineStart=lM,qn.lineEnd=cM},polygonEnd:function(){qn.point=Cr,qn.lineStart=zm,qn.lineEnd=Bm},result:function(){var n=Ca?[Vu/Ca,Hu/Ca]:Ts?[hc/Ts,uc/Ts]:Ra?[Bu/Ra,Ou/Ra]:[NaN,NaN];return Bu=Ou=Ra=hc=uc=Ts=Vu=Hu=Ca=0,n}};Gu=qn});function dc(n){this._context=n}var Wm=xe(()=>{At();yi();dc.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Ft);break}}},result:lt}});function uM(n,e){fc.point=qm,$m=Ia=n,Xm=Pa=e}function qm(n,e){Ia-=n,Pa-=e,$u.add(Vt(Ia*Ia+Pa*Pa)),Ia=n,Pa=e}var $u,Wu,$m,Xm,Ia,Pa,fc,Xu,Km=xe(()=>{si();At();yi();$u=new _t,fc={point:lt,lineStart:function(){fc.point=uM},lineEnd:function(){Wu&&qm($m,Xm),fc.point=lt},polygonStart:function(){Wu=!0},polygonEnd:function(){Wu=null},result:function(){var n=+$u;return $u=new _t,n}};Xu=fc});function Jm(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function dM(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return Jm;if(e!==Zm){let t=10**e;Zm=e,pc=function(r){let s=1;this._+=r[0];for(let a=r.length;s<a;++s)this._+=Math.round(arguments[s]*t)/t+r[s]}}return pc}var Zm,pc,Ym,jm,Rs,Qm=xe(()=>{Rs=class{constructor(e){this._append=e==null?Jm:dM(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==Ym||this._append!==pc){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,Ym=i,pc=this._append,jm=this._,this._=r}this._+=jm;break}}}result(){let e=this._;return this._="",e.length?e:null}}});function qu(n,e){let t=3,i=4.5,r,s;function a(o){return o&&(typeof i=="function"&&s.pointRadius(+i.apply(this,arguments)),jt(o,r(s))),s.result()}return a.area=function(o){return jt(o,r(Uu)),Uu.result()},a.measure=function(o){return jt(o,r(Xu)),Xu.result()},a.bounds=function(o){return jt(o,r(As)),As.result()},a.centroid=function(o){return jt(o,r(Gu)),Gu.result()},a.projection=function(o){return arguments.length?(r=o==null?(n=null,Aa):(n=o).stream,a):n},a.context=function(o){return arguments.length?(s=o==null?(e=null,new Rs(t)):new dc(e=o),typeof i!="function"&&s.pointRadius(i),a):e},a.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(s.pointRadius(+o),+o),a):i},a.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let c=Math.floor(o);if(!(c>=0))throw new RangeError(`invalid digits: ${o}`);t=c}return e===null&&(s=new Rs(t)),a},a.projection(n).digits(t).context(e)}var eg=xe(()=>{Du();Er();Um();zu();Gm();Wm();Km();Qm()});function Da(n){return function(e){var t=new Ku;for(var i in n)t[i]=n[i];return t.stream=e,t}}function Ku(){}var Zu=xe(()=>{Ku.prototype={constructor:Ku,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}}});function Yu(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),jt(t,n.stream(As)),e(As.result()),i!=null&&n.clipExtent(i),n}function ju(n,e,t){return Yu(n,function(i){var r=e[1][0]-e[0][0],s=e[1][1]-e[0][1],a=Math.min(r/(i[1][0]-i[0][0]),s/(i[1][1]-i[0][1])),o=+e[0][0]+(r-a*(i[1][0]+i[0][0]))/2,c=+e[0][1]+(s-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([o,c])},t)}function tg(n,e,t){return ju(n,[[0,0],e],t)}function ng(n,e,t){return Yu(n,function(i){var r=+e,s=r/(i[1][0]-i[0][0]),a=(r-s*(i[1][0]+i[0][0]))/2,o=-s*i[0][1];n.scale(150*s).translate([a,o])},t)}function ig(n,e,t){return Yu(n,function(i){var r=+e,s=r/(i[1][1]-i[0][1]),a=-s*i[0][0],o=(r-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([a,o])},t)}var rg=xe(()=>{Er();zu()});function Ju(n,e){return+e?mM(n,e):pM(n)}function pM(n){return Da({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function mM(n,e){function t(i,r,s,a,o,c,l,h,u,d,f,g,v,m){var p=l-i,M=h-r,w=p*p+M*M;if(w>4*e&&v--){var _=a+d,T=o+f,E=c+g,C=Vt(_*_+T*T+E*E),I=Dn(E/=C),y=et(et(E)-1)<$e||et(s-u)<$e?(s+u)/2:Yt(T,_),x=n(y,I),R=x[0],U=x[1],O=R-i,H=U-r,D=M*O-p*H;(D*D/w>e||et((p*O+M*H)/w-.5)>.3||a*d+o*f+c*g<fM)&&(t(i,r,s,a,o,c,R,U,y,_/=C,T/=C,E,v,m),m.point(R,U),t(R,U,y,_,T,E,l,h,u,d,f,g,v,m))}}return function(i){var r,s,a,o,c,l,h,u,d,f,g,v,m={point:p,lineStart:M,lineEnd:_,polygonStart:function(){i.polygonStart(),m.lineStart=T},polygonEnd:function(){i.polygonEnd(),m.lineStart=M}};function p(I,y){I=n(I,y),i.point(I[0],I[1])}function M(){u=NaN,m.point=w,i.lineStart()}function w(I,y){var x=Ln([I,y]),R=n(I,y);t(u,d,h,f,g,v,u=R[0],d=R[1],h=I,f=x[0],g=x[1],v=x[2],sg,i),i.point(u,d)}function _(){m.point=p,i.lineEnd()}function T(){M(),m.point=E,m.lineEnd=C}function E(I,y){w(r=I,y),s=u,a=d,o=f,c=g,l=v,m.point=w}function C(){t(u,d,h,f,g,v,s,a,r,o,c,l,sg,i),m.lineEnd=_,_()}return m}}var sg,fM,ag=xe(()=>{ys();At();Zu();sg=16,fM=Ue(30*He)});function vM(n){return Da({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function _M(n,e,t,i,r){function s(a,o){return a*=i,o*=r,[e+n*a,t-n*o]}return s.invert=function(a,o){return[(a-e)/n*i,(t-o)/n*r]},s}function og(n,e,t,i,r,s){if(!s)return _M(n,e,t,i,r);var a=Ue(s),o=Be(s),c=a*n,l=o*n,h=a/n,u=o/n,d=(o*t-a*e)/n,f=(o*e+a*t)/n;function g(v,m){return v*=i,m*=r,[c*v-l*m+e,t-l*v-c*m]}return g.invert=function(v,m){return[i*(h*v-u*m+d),r*(f-u*v-h*m)]},g}function Qu(n){return bM(function(){return n})()}function bM(n){var e,t=150,i=480,r=250,s=0,a=0,o=0,c=0,l=0,h,u=0,d=1,f=1,g=null,v=Au,m=null,p,M,w,_=Aa,T=.5,E,C,I,y,x;function R(D){return I(D[0]*He,D[1]*He)}function U(D){return D=I.invert(D[0],D[1]),D&&[D[0]*Ut,D[1]*Ut]}R.stream=function(D){return y&&x===D?y:y=gM(vM(h)(v(E(_(x=D)))))},R.preclip=function(D){return arguments.length?(v=D,g=void 0,H()):v},R.postclip=function(D){return arguments.length?(_=D,m=p=M=w=null,H()):_},R.clipAngle=function(D){return arguments.length?(v=+D?bm(g=D*He):(g=null,Au),H()):g*Ut},R.clipExtent=function(D){return arguments.length?(_=D==null?(m=p=M=w=null,Aa):Tu(m=+D[0][0],p=+D[0][1],M=+D[1][0],w=+D[1][1]),H()):m==null?null:[[m,p],[M,w]]},R.scale=function(D){return arguments.length?(t=+D,O()):t},R.translate=function(D){return arguments.length?(i=+D[0],r=+D[1],O()):[i,r]},R.center=function(D){return arguments.length?(s=D[0]%360*He,a=D[1]%360*He,O()):[s*Ut,a*Ut]},R.rotate=function(D){return arguments.length?(o=D[0]%360*He,c=D[1]%360*He,l=D.length>2?D[2]%360*He:0,O()):[o*Ut,c*Ut,l*Ut]},R.angle=function(D){return arguments.length?(u=D%360*He,O()):u*Ut},R.reflectX=function(D){return arguments.length?(d=D?-1:1,O()):d<0},R.reflectY=function(D){return arguments.length?(f=D?-1:1,O()):f<0},R.precision=function(D){return arguments.length?(E=Ju(C,T=D*D),H()):Vt(T)},R.fitExtent=function(D,B){return ju(R,D,B)},R.fitSize=function(D,B){return tg(R,D,B)},R.fitWidth=function(D,B){return ng(R,D,B)},R.fitHeight=function(D,B){return ig(R,D,B)};function O(){var D=og(t,0,0,d,f,u).apply(null,e(s,a)),B=og(t,i-D[0],r-D[1],d,f,u);return h=dm(o,c,l),C=wa(e,B),I=wa(h,C),E=Ju(C,T),H()}function H(){return y=x=null,R}return function(){return e=n.apply(this,arguments),R.invert=e.invert&&U,O()}}var gM,lg=xe(()=>{_m();xm();Mm();_u();Du();At();fm();Zu();rg();ag();gM=Da({point:function(n,e){this.stream.point(n*He,e*He)}})});function mc(n,e){return[n,e]}function ed(){return Qu(mc).scale(152.63)}var cg=xe(()=>{lg();mc.invert=mc});var hg=xe(()=>{hu();nm();lm();Lm();eg();cg()});function td(n){return n}var nd=xe(()=>{});function gc(n){if(n==null)return td;var e,t,i=n.scale[0],r=n.scale[1],s=n.translate[0],a=n.translate[1];return function(o,c){c||(e=t=0);var l=2,h=o.length,u=new Array(h);for(u[0]=(e+=o[0])*i+s,u[1]=(t+=o[1])*r+a;l<h;)u[l]=o[l],++l;return u}}var vc=xe(()=>{nd()});var id=xe(()=>{vc()});function ug(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}var dg=xe(()=>{});function rd(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return fg(n,t)})}:fg(n,e)}function fg(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,s=_c(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:s}:i==null?{type:"Feature",id:t,properties:r,geometry:s}:{type:"Feature",id:t,bbox:i,properties:r,geometry:s}}function _c(n,e){var t=gc(n.transform),i=n.arcs;function r(h,u){u.length&&u.pop();for(var d=i[h<0?~h:h],f=0,g=d.length;f<g;++f)u.push(t(d[f],f));h<0&&ug(u,g)}function s(h){return t(h)}function a(h){for(var u=[],d=0,f=h.length;d<f;++d)r(h[d],u);return u.length<2&&u.push(u[0]),u}function o(h){for(var u=a(h);u.length<4;)u.push(u[0]);return u}function c(h){return h.map(o)}function l(h){var u=h.type,d;switch(u){case"GeometryCollection":return{type:u,geometries:h.geometries.map(l)};case"Point":d=s(h.coordinates);break;case"MultiPoint":d=h.coordinates.map(s);break;case"LineString":d=a(h.arcs);break;case"MultiLineString":d=h.arcs.map(a);break;case"Polygon":d=c(h.arcs);break;case"MultiPolygon":d=h.arcs.map(c);break;default:return null}return{type:u,coordinates:d}}return l(e)}var bc=xe(()=>{dg();vc()});function sd(n,e){var t={},i={},r={},s=[],a=-1;e.forEach(function(l,h){var u=n.arcs[l<0?~l:l],d;u.length<3&&!u[1][0]&&!u[1][1]&&(d=e[++a],e[a]=l,e[h]=d)}),e.forEach(function(l){var h=o(l),u=h[0],d=h[1],f,g;if(f=r[u])if(delete r[f.end],f.push(l),f.end=d,g=i[d]){delete i[g.start];var v=g===f?f:f.concat(g);i[v.start=f.start]=r[v.end=g.end]=v}else i[f.start]=r[f.end]=f;else if(f=i[d])if(delete i[f.start],f.unshift(l),f.start=u,g=r[u]){delete r[g.end];var m=g===f?f:g.concat(f);i[m.start=g.start]=r[m.end=f.end]=m}else i[f.start]=r[f.end]=f;else f=[l],i[f.start=u]=r[f.end=d]=f});function o(l){var h=n.arcs[l<0?~l:l],u=h[0],d;return n.transform?(d=[0,0],h.forEach(function(f){d[0]+=f[0],d[1]+=f[1]})):d=h[h.length-1],l<0?[d,u]:[u,d]}function c(l,h){for(var u in l){var d=l[u];delete h[d.start],delete d.start,delete d.end,d.forEach(function(f){t[f<0?~f:f]=1}),s.push(d)}}return c(r,i),c(i,r),e.forEach(function(l){t[l<0?~l:l]||s.push([l])}),s}var ad=xe(()=>{});function xc(n){return _c(n,pg.apply(this,arguments))}function pg(n,e,t){var i,r,s;if(arguments.length>1)i=xM(n,e,t);else for(r=0,i=new Array(s=n.arcs.length);r<s;++r)i[r]=r;return{type:"MultiLineString",arcs:sd(n,i)}}function xM(n,e,t){var i=[],r=[],s;function a(u){var d=u<0?~u:u;(r[d]||(r[d]=[])).push({i:u,g:s})}function o(u){u.forEach(a)}function c(u){u.forEach(o)}function l(u){u.forEach(c)}function h(u){switch(s=u,u.type){case"GeometryCollection":u.geometries.forEach(h);break;case"LineString":o(u.arcs);break;case"MultiLineString":case"Polygon":c(u.arcs);break;case"MultiPolygon":l(u.arcs);break}}return h(e),r.forEach(t==null?function(u){i.push(u[0].i)}:function(u){t(u[0].g,u[u.length-1].g)&&i.push(u[0].i)}),i}var mg=xe(()=>{bc();ad()});var gg=xe(()=>{bc();ad()});var vg=xe(()=>{});var _g=xe(()=>{vg()});var od=xe(()=>{nd()});var bg=xe(()=>{id();od()});var xg=xe(()=>{id();bc();mg();gg();_g();bg();vc();od()});function AM(n,e,t){for(let i of n.countries){let[[r,s],[a,o]]=n.bounds.get(i.id);if(!(e<s||e>o)&&!(r<=a?t<r||t>a:t<r&&t>a)&&Pu(i,[t,e]))return i}return null}function TM(n){let e=n.geometry.type==="Polygon"?[n.geometry.coordinates]:n.geometry.type==="MultiPolygon"?n.geometry.coordinates:[],t=n,i=0;for(let a of e){let o={type:"Polygon",coordinates:a},c=cu(o);c>i&&(i=c,t=o)}let[r,s]=vu(t);return{lat:s,lng:r}}function RM(n,e,t){let i=t/2,r=document.createElement("canvas");r.width=t,r.height=i;let s=r.getContext("2d"),a=t/4096,o=cd(s,-180,90,t/360),c=u=>(90-u)/180*i;s.fillStyle="#fbfbfc",s.fillRect(0,0,t,i),s.strokeStyle="rgba(11,13,14,.05)",s.lineWidth=Math.max(1,a),s.beginPath();for(let u=0;u<=360;u+=15)s.moveTo(u/360*t,c(75)),s.lineTo(u/360*t,c(-60));for(let u=-60;u<=75;u+=15)s.moveTo(0,c(u)),s.lineTo(t,c(u));s.stroke();let l=12*a;for(let u=l/2,d=0;u<i;u+=l,d++){let f=90-u/i*180,g=Eg((80-Math.abs(f))/14);if(g<=0)continue;s.fillStyle=`rgba(70,78,86,${(.2*g).toFixed(3)})`;let v=l/Math.cos(f*Kn);for(let m=d%2?v/2:0;m<t;m+=v)s.fillRect(m-a*.9,u-a*.9,a*1.8,a*1.8)}s.beginPath();for(let u of n.countries)o(u);s.fillStyle="#dde0e3",s.fill(),s.save(),s.clip(),s.globalCompositeOperation="lighter",s.globalAlpha=.3,s.drawImage(e,0,0,t,i),s.restore(),s.save(),s.beginPath(),s.rect(2*a,0,t-4*a,c(-85)),s.clip(),s.lineJoin="round",s.beginPath(),o(n.inner),s.strokeStyle="rgba(255,255,255,.95)",s.lineWidth=1.3*a,s.stroke(),s.beginPath(),o(n.coast),s.strokeStyle="rgba(70,78,86,.5)",s.lineWidth=1.1*a,s.stroke(),s.restore();let h=new mr(r);return h.colorSpace=tn,h.wrapS=zi,h}function CM(n,e){let[[t,i],[r,s]]=n.bounds.get(e.id),a=t>r;a?(t=-180,r=180):(t=Math.max(-180,t-1),r=Math.min(180,r+1)),i=Math.max(-90,i-1),s=Math.min(90,s+1);let o=r-t,c=s-i,l=Math.min(90,(a?4096:2048)/o,2048/c),h=document.createElement("canvas");h.width=Math.max(2,Math.round(o*l)),h.height=Math.max(2,Math.round(c*l));let u=h.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,h.width,h.height),u.beginPath(),cd(u,t,s,l)(e),u.fillStyle="rgb(255,0,0)",u.fill(),u.beginPath(),u.rect(2,0,h.width-4,h.height),u.clip(),u.beginPath(),cd(u,t,s,l)(e),u.globalCompositeOperation="lighter",u.strokeStyle="rgb(0,255,0)",u.lineWidth=2.4,u.lineJoin="round",u.stroke();let d=new mr(h);d.colorSpace=Pn,d.generateMipmaps=!1,d.minFilter=_n,d.wrapS=a?zi:Vn,d.wrapT=Vn;let f=o/360,g=c/180,v=(t+180)/360,m=(i+90)/180;return d.repeat.set(1/f,1/g),d.offset.set(-v/f,-m/g),d.updateMatrix(),d}function PM(n){let e=new na(ji,n),t=e.getAttribute("position"),i=new Float32Array(t.count*2),r=new k,s=[0,0,0],a=[0,0,0];for(let o=0;o<t.count;o+=3){for(let l=0;l<3;l++)r.fromBufferAttribute(t,o+l).normalize(),s[l]=Math.atan2(r.x,r.z)/(2*Math.PI)+.5,a[l]=Math.asin(Math.max(-1,Math.min(1,r.y)))/Math.PI+.5;let c=Math.max(s[0],s[1],s[2]);for(let l=0;l<3;l++)c-s[l]>.5&&(s[l]+=1);for(let l=0;l<3;l++)(a[l]>.9999||a[l]<1e-4)&&(s[l]=(s[(l+1)%3]+s[(l+2)%3])/2);for(let l=0;l<3;l++)i[(o+l)*2]=s[l],i[(o+l)*2+1]=a[l]}return e.setAttribute("uv",new nn(i,2)),e}function Ag(n,e={}){let t=n.querySelector("[data-g=host]"),i=n.querySelector("[data-g=state]"),r=n.querySelector("[data-g=tip]"),s=n.querySelector("[data-g=chip]"),a=e.name||(c=>c.properties.n),o=c=>{n.dataset.state=c,i&&(i.hidden=c==="ready")};o("loading"),Promise.all([MM(),wM()]).then(([c,l])=>{let h;try{h=new kl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{o("nogl");return}let u=Math.min(window.innerWidth,window.innerHeight)<700;h.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),h.setClearColor(0,0);let d=h.domElement;t.appendChild(d),d.style.cssText="display:block;width:100%;height:100%;outline:none;cursor:grab",d.setAttribute("aria-label","3D-Weltkugel als Horizont. Ziehen zum Drehen, Land anklicken zum Ausw\xE4hlen.");let f=new Qs,g=new Xt(yg,1,1,4e3);f.add(g),f.add(new ca(16777215,1.75));let v=new os(16777215,2.3);v.position.set(-1.9,1.5,.2),v.target.position.set(0,0,-1),g.add(v,v.target);let m=new os(15133679,.6);m.position.set(2.2,-.9,-1.6),m.target.position.set(0,0,-1),g.add(m,m.target);let p=new Kt(l);p.wrapS=zi,p.needsUpdate=!0;let M=RM(c,l,u||h.capabilities.maxTextureSize<4096?2048:4096);M.anisotropy=Math.min(8,h.capabilities.getMaxAnisotropy());let w=IM(),_={selMap:{value:w},selT:{value:new Ve},selI:{value:0},selCol:{value:new nt(e.accent||"#e5383b")},hovMap:{value:w},hovT:{value:new Ve},hovI:{value:0}},T=new sa({map:M,displacementMap:p,displacementScale:ld,flatShading:!0,roughness:.95,metalness:0});T.onBeforeCompile=$=>{Object.assign($.uniforms,_),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
${DM}`).replace("#include <map_fragment>",`#include <map_fragment>
${LM}`)},f.add(new sn(PM(u?64:128),T)),f.add(new sn(new ra(ji*1.1,64,48),new bn({side:Ot,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec3 n; void main(){ float i = pow(clamp(0.72 - dot(n, vec3(0.0,0.0,1.0)), 0.0, 1.0), 4.5); gl_FragColor = vec4(0.36,0.40,0.44, i * 0.3); }"})));let E=new Map,C=$=>{let ve=E.get($.id);if(!ve&&(ve=CM(c,$),E.set($.id,ve),E.size>40)){for(let[se,Ae]of E)if(Ae!==_.selMap.value&&Ae!==_.hovMap.value&&Ae!==ve){Ae.dispose(),E.delete(se);break}}return ve},I=new zl(g,d);I.enablePan=!1,I.enableZoom=!1,I.enableDamping=!0,I.dampingFactor=.07,I.rotateSpeed=.32,I.minPolarAngle=52*Kn,I.maxPolarAngle=84*Kn,I.autoRotate=!0,I.autoRotateSpeed=.28,d.style.touchAction="pan-y",g.position.copy(wg(20,11,ji*3.3));let y=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;y&&(I.autoRotate=!1);let x=null,R=null,U=0,O=!1,H=0,D=null,B=0,Z,V=!0,Q=0,le=$=>{let ve=$&&$.id!==x?$.id:null;if(ve===D)return;if(D=ve,!ve){_.hovI.value=0;return}let se=C($);_.hovMap.value=se,_.hovT.value.copy(se.matrix),B=performance.now()},fe=$=>{if(clearTimeout(Z),x=$?$.id:null,!$){O=!1,U=performance.now(),H=_.selI.value,R=null,s.style.visibility="hidden",y||(I.autoRotate=!0),e.onSelect&&e.onSelect(null);return}D===$.id&&(D=null,_.hovI.value=0);let ve=C($);_.selMap.value=ve,_.selT.value.copy(ve.matrix),_.selI.value=0,O=!0,U=performance.now();let se=TM($);R=wg(se.lat,se.lng,ji+ld+1),s.innerHTML=e.chip?e.chip(a($),$.id):a($),r.style.opacity="0",I.autoRotate=!1,e.onSelect&&e.onSelect($.id)},Le=new Vi,Ye=new Oi(new k,ji+ld*.3),at=new k,Xe=new k,K=$=>{let ve=d.getBoundingClientRect();if(Xe.set(($.clientX-ve.left)/ve.width*2-1,-(($.clientY-ve.top)/ve.height)*2+1,.5).unproject(g),Le.origin.copy(g.position),Le.direction.copy(Xe.sub(g.position).normalize()),!Le.intersectSphere(Ye,at))return null;let se=EM(at);return AM(c,se.lat,se.lng)},j=null,me=0;d.addEventListener("pointerdown",$=>{j={x:$.clientX,y:$.clientY},d.style.cursor="grabbing"}),d.addEventListener("pointerup",$=>{d.style.cursor="grab";let ve=!j||Math.hypot($.clientX-j.x,$.clientY-j.y)>5;if(j=null,ve)return;let se=K($);fe(se&&se.id!==x?se:null)}),d.addEventListener("pointermove",$=>{if($.pointerType!=="mouse"||$.buttons){r.style.opacity="0",le(null);return}I.autoRotate&&(I.autoRotate=!1,clearTimeout(Z));let ve=performance.now();if(ve-me<40)return;me=ve;let se=K($),Ae=t.getBoundingClientRect();if(d.style.cursor=se?"pointer":"grab",le(se),!se||se.id===x){r.style.opacity="0";return}r.textContent=a(se),r.style.opacity="1",r.style.transform=`translate(${$.clientX-Ae.left+14}px, ${$.clientY-Ae.top+14}px)`}),d.addEventListener("pointerleave",()=>{r.style.opacity="0",le(null),clearTimeout(Z),!y&&!x&&(Z=setTimeout(()=>{x||(I.autoRotate=!0)},1200))}),I.addEventListener("start",()=>{I.autoRotate=!1,clearTimeout(Z)}),I.addEventListener("end",()=>{clearTimeout(Z),y||(Z=setTimeout(()=>{x||(I.autoRotate=!0)},2500))});let Ce=new ke(1,1),ye=($,ve)=>{if(!$||!ve)return;Ce.set($,ve),h.setSize($,ve,!1);let se=Math.min(.92*ve,.8*$),Ae=2*se*Math.tan(yg/2*Kn)/ve;g.position.setLength(ji/Math.sin(Math.atan(Ae))),g.setViewOffset($,ve,0,-.5*ve,$,ve)};new ResizeObserver(([$])=>ye($.contentRect.width,$.contentRect.height)).observe(t),ye(t.clientWidth,t.clientHeight);let je=new k,zt=new k,P=new k,ut=$=>{if(!V)return;Q=requestAnimationFrame(ut),I.update();let ve=($-U)/1e3;if(_.selI.value=O?Mg(ve):H*(1-Eg(ve/.25)),D&&(_.hovI.value=Mg(($-B)/1e3)),R){let se=zt.copy(R).normalize().dot(P.copy(g.position).normalize())>ji/g.position.length()+.02;je.copy(R).project(g);let Ae=(je.x+1)/2*Ce.x,Rt=(1-je.y)/2*Ce.y;s.style.visibility=se&&Rt<Ce.y-8&&Ae>0&&Ae<Ce.x?"visible":"hidden",s.style.transform=`translate(${Ae.toFixed(1)}px, ${Rt.toFixed(1)}px)`}h.render(f,g)},Oe=$=>{$!==V&&(V=$,$?Q=requestAnimationFrame(ut):cancelAnimationFrame(Q))},Ie=!0;new IntersectionObserver(([$])=>{Ie=$.isIntersecting,Oe(Ie&&!document.hidden)}).observe(t),document.addEventListener("visibilitychange",()=>Oe(Ie&&!document.hidden)),window.__noxGlobe={cam:g,controls:I,select:$=>fe($?c.countries.find(ve=>ve.id===$)??null:null)},h.compile(f,g),Q=requestAnimationFrame($=>{ut($),o("ready")})}).catch(()=>o("nogl"))}var ji,ld,Kn,yg,Eg,Sg,Mg,MM,wM,wg,EM,cd,IM,DM,LM,Tg=xe(()=>{nu();kp();hg();xg();ji=100,ld=6.5,Kn=Math.PI/180,yg=20,Eg=n=>Math.max(0,Math.min(1,n)),Sg=[1,.2,.9,.4,1],Mg=n=>n<0?0:Sg[Math.min(Sg.length-1,Math.floor(n/.045))],MM=()=>fetch("world.json").then(n=>n.json()).then(n=>{let e=rd(n,n.objects.countries).features;return{countries:e,coast:xc(n,n.objects.countries,(t,i)=>t===i),inner:xc(n,n.objects.countries,(t,i)=>t!==i),bounds:new Map(e.map(t=>[t.id,du(t)]))}}),wM=()=>new Promise((n,e)=>{let t=new Image;t.onload=()=>n(t),t.onerror=e,t.src="earth-height.jpg"}),wg=(n,e,t=ji)=>new k(Math.cos(n*Kn)*Math.sin(e*Kn)*t,Math.sin(n*Kn)*t,Math.cos(n*Kn)*Math.cos(e*Kn)*t),EM=n=>{let e=n.clone().normalize();return{lat:Math.asin(e.y)/Kn,lng:Math.atan2(e.x,e.z)/Kn}},cd=(n,e,t,i)=>qu(ed().scale(i*180/Math.PI).translate([-e*i,t*i]).precision(0),n);IM=()=>{let n=document.createElement("canvas");n.width=n.height=2;let e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,2,2);let t=new mr(n);return t.colorSpace=Pn,t};DM=`
uniform sampler2D selMap; uniform mat3 selT; uniform float selI; uniform vec3 selCol;
uniform sampler2D hovMap; uniform mat3 hovT; uniform float hovI;`,LM=`
vec4 gSel = texture2D(selMap, (selT * vec3(vMapUv, 1.0)).xy) * selI;
vec4 gHov = texture2D(hovMap, (hovT * vec3(vMapUv, 1.0)).xy) * hovI;
float gLum = dot(diffuseColor.rgb, vec3(0.3333));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5, gHov.r * 0.85);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03), gHov.g * 0.7);
diffuseColor.rgb = mix(diffuseColor.rgb, selCol * (0.45 + gLum * 0.9), gSel.r * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012), gSel.g * 0.9);`});var Ht,li,Ji,Ei,hd,La,Na,Rg,Cg=xe(()=>{Ht=[{id:"vendor",icon:"vendor",name:"Nox Vendor",h:"Lieferanten-Risiko",bg:"port",scn:"industrie",tag:"Lieferanten von aussen bewerten, laufend \xFCberwachen und Befunde bis zur Behebung begleiten.",h1:"Lieferanten bewerten,",h1s:"ohne Fragebogen-Flut.",desc:"Nox Vendor stellt Ihre Dienstleister nebeneinander: nach Note und nach Bedeutung f\xFCrs Gesch\xE4ft. Sie sehen sofort, wo ein Gespr\xE4ch n\xF6tig ist, und begleiten jeden Befund bis zur Behebung.",subs:[["ki-pruefung","KI-gest\xFCtzte Lieferantenpr\xFCfung","Stunden statt Wochen.","Nox liest Nachweise, Frageb\xF6gen und Scan-Ergebnisse zusammen und schl\xE4gt eine Einsch\xE4tzung vor. Die Entscheidung bleibt bei Ihnen.",["Nachweise und Antworten werden automatisch ausgewertet","Jede Aussage verweist auf ihre Quelle","Offene Punkte gehen als R\xFCckfrage an den Lieferanten"]],["bewertungen","Lieferanten-Bewertungen","Ein Verfahren f\xFCr alle.","Von der Einstufung bis zum Entscheid: ein fester Ablauf f\xFCr jede Lieferantenpr\xFCfung, mit der Aussenansicht als Startpunkt.",["Einstufung nach Bedeutung f\xFCrs Gesch\xE4ft","Aussenansicht und Fragebogen in einer Akte","Entscheid und Begr\xFCndung bleiben nachvollziehbar"]],["onboarding","Erfassung & Onboarding","Alle Lieferanten an einem Ort.","Lieferanten per Domain erfassen, aus Listen importieren oder aus der eigenen Angriffsfl\xE4che erkennen lassen.",["Import aus Tabellen","Automatische Erkennung genutzter Dienste","Zust\xE4ndigkeit je Lieferant"]],["fragebogen","Fragebogen-Automatisierung","Fragen, die sich lohnen.","Frageb\xF6gen aus Vorlagen verschicken, Antworten gegen die Aussenansicht pr\xFCfen und Widerspr\xFCche sofort sehen.",["Vorlagen f\xFCr ISO 27001, NIS2, DORA und revDSG","Antworten werden mit Scan-Ergebnissen abgeglichen","Erinnerungen und Fristen laufen von selbst"]],["behebung","Behebung & Ausnahmen","Vom Befund zur L\xF6sung.","Befunde direkt an den Lieferanten geben, Fristen setzen und Ausnahmen begr\xFCndet festhalten.",["Befund mit Beleg teilen","Fortschritt je Lieferant verfolgen","Ausnahmen mit Ablaufdatum dokumentieren"]],["monitor","Laufende \xDCberwachung","Merken, wenn sich etwas \xE4ndert.","Lieferanten werden t\xE4glich neu gepr\xFCft. F\xE4llt eine Note oder taucht ein neuer Befund auf, erfahren Sie es zuerst.",["T\xE4gliche Neupr\xFCfung der Aussenansicht","Meldung bei Notenwechsel oder neuem Host","Verlauf \xFCber Monate einsehbar"]],["programm","Berichte & Programmsteuerung","Der Stand auf einer Seite.","Zeigen Sie Gesch\xE4ftsleitung und Pr\xFCfern, wie es um Ihr Lieferanten-Portfolio steht und was sich bewegt hat.",["Portfolio nach Note und Bedeutung","Entwicklung \xFCber Zeit","Export als PDF"]]],feats:[["vendor","Portfolio statt Excel","Alle Lieferanten in einer Ansicht, sortiert nach Note und Bedeutung f\xFCrs Gesch\xE4ft."],["flag","Stufen nach Bedeutung","Ein Zahlungsanbieter wiegt schwerer als ein Blumenlieferant. Die Einstufung legen Sie fest."],["mail","Befunde weitergeben","Teilen Sie einen Befund direkt mit dem Lieferanten, inklusive Beleg und Behebungsschritt."]],steps:["Lieferanten mit ihrer Domain erfassen.","Bedeutung f\xFCrs Gesch\xE4ft einstufen: kritisch, wichtig, Standard.","Auff\xE4llige Kombinationen zuerst ansprechen."],faq:[["M\xFCssen Lieferanten zustimmen?","F\xFCr die Aussenansicht nicht: Sie beruht auf \xF6ffentlich sichtbaren Daten. Aktive Pr\xFCfungen laufen nur mit Freigabe des Inhabers."],["Ersetzt das den Fragebogen?","Nein. Es zeigt, wo sich ein Fragebogen lohnt und welche Antworten Sie gegenpr\xFCfen sollten."]]},{id:"surface",icon:"surface",name:"Nox Surface",h:"Angriffsfl\xE4che",bg:"servers",scn:"handel",tag:"Die eigene Angriffsfl\xE4che \xFCberwachen, offengelegte Zugangsdaten finden und Markenmissbrauch erkennen.",h1:"Ihre Angriffsfl\xE4che ist",h1s:"gr\xF6sser, als Sie denken.",desc:"Nox Surface zeigt laufend, was von aussen erreichbar ist, sucht nach offengelegten Zugangsdaten und meldet Domains, die Ihre Marke nachahmen.",subs:[["bedrohungen","KI-gest\xFCtzte Bedrohungs\xFCberwachung","Signal statt L\xE4rm.","Nox sortiert eingehende Hinweise vor, verwirft Offensichtliches und erkl\xE4rt in Klartext, was wichtig ist.",["Hinweise werden vorsortiert und begr\xFCndet","Offengelegte Zugangsdaten aus \xF6ffentlichen Quellen","Jede Meldung mit Kontext und n\xE4chstem Schritt"]],["asm","Angriffsfl\xE4chen-Management","Alles finden, was erreichbar ist.","Nox baut ein Inventar Ihrer \xF6ffentlichen Systeme auf: Hosts, Zertifikate, offene Dienste. Auch die vergessenen.",["Subdomains aus DNS und Zertifikats-Protokollen","Vergessene Testumgebungen und Altsysteme","Ablaufende und schwache Zertifikate"]],["markenschutz","Markenschutz","Nachahmer fr\xFCh erkennen.","Nox sucht nach Domains, die Ihrer zum Verwechseln \xE4hnlich sehen, und meldet, wenn darauf etwas aktiv wird.",["\xC4hnliche Domains und Tippfehler-Varianten","Meldung bei neuem Zertifikat oder Mail-Eintrag","Unterlagen f\xFCr die Meldung an Registrar oder Hoster"]]],feats:[["globe","Inventar ohne Zuruf","Subdomains und Hosts werden aus \xF6ffentlichen Quellen wie DNS und Zertifikats-Protokollen zusammengetragen."],["surface","Vergessene Systeme","Alte Testumgebungen, abgel\xF6ste Shops, \xFCbrig gebliebene Admin-Zug\xE4nge. H\xE4ufig der einfachste Weg hinein."],["bell","Meldung mit Mass","Sie legen fest, was eine Meldung wert ist: neuer Host, Notenwechsel, ablaufendes Zertifikat."]],steps:["Nox ermittelt, welche Hosts zu Ihrer Domain geh\xF6ren.","Jeder Host wird einem Typ zugeordnet und passiv gepr\xFCft.","Sie best\xE4tigen das Inventar und schliessen Fremdsysteme aus."],faq:[["Findet Nox auch Systeme bei Dritten?","Ja, sofern sie \xFCber Ihre Domain erreichbar sind, etwa ein Shop bei einem Hosting-Anbieter. Sie entscheiden, was zum Inventar geh\xF6rt."],["Werden Ports gescannt?","In der Gratis-Stufe nicht. Aktive Erkennung erfolgt erst, wenn die Domain verifiziert ist."]]},{id:"people",icon:"users",name:"Nox People",h:"Mitarbeiter-Risiko",bg:"laptop",scn:"technologie",tag:"Sichtbar machen, welche KI-Dienste und Apps im Betrieb genutzt werden, und klare Regeln daf\xFCr setzen.",h1:"Wissen, welche KI",h1s:"im Betrieb mitliest.",desc:"Nox People zeigt, welche KI-Dienste und Apps Ihre Mitarbeitenden nutzen, hilft beim Festlegen klarer Regeln und erinnert im richtigen Moment daran.",subs:[["schatten-ki","Schatten-KI-\xDCberwachung","Sehen, was genutzt wird.","Welche KI-Dienste sind im Einsatz, von wem, und mit welchen Daten? Nox People erstellt die \xDCbersicht.",["\xDCbersicht aller genutzten KI-Dienste","Einstufung nach Risiko des Anbieters","Freigegeben, geduldet oder gesperrt"]],["richtlinien","Richtlinien & Governance","Klare Regeln f\xFCr KI.","Legen Sie fest, welche Dienste erlaubt sind und welche Daten hineind\xFCrfen. Als Richtlinie, die Mitarbeitende verstehen.",["KI-Richtlinie aus Vorlage erstellen","Zustimmung der Mitarbeitenden festhalten","Nachweis f\xFCr Kunden und Pr\xFCfer"]],["hinweise","Hinweise im Arbeitsalltag","Erinnern statt verbieten.","Statt pauschaler Sperren erhalten Mitarbeitende einen kurzen Hinweis, wenn sie einen nicht freigegebenen Dienst \xF6ffnen.",["Hinweis im Moment der Nutzung","Verweis auf die freigegebene Alternative","Auswertung, welche Hinweise wirken"]]],feats:[["search","Sichtbarkeit","Erst wer weiss, welche Dienste genutzt werden, kann dar\xFCber entscheiden."],["flag","Regeln, die gelesen werden","Eine Seite in klarer Sprache statt zwanzig Seiten Juristendeutsch."],["users","Mitarbeitende einbinden","Hinweise erkl\xE4ren, warum eine Regel gilt, und zeigen die erlaubte Alternative."]],steps:["\xDCbersicht der genutzten KI-Dienste erstellen.","Dienste einstufen und Richtlinie festlegen.","Mitarbeitende informieren und Wirkung messen."],faq:[["Wie erkennt Nox genutzte Dienste?","\xDCber die Anbindung an Ihre Anmelde- und Verwaltungssysteme. Welche Quellen genutzt werden, legen Sie fest."],["Werden Inhalte mitgelesen?","Nein. Erfasst wird, welcher Dienst genutzt wird, nicht was eingegeben wird."]]},{id:"trust",icon:"shield",name:"Nox Trust",h:"Trust Center",bg:"desk",scn:"finanz",tag:"Die eigene Sicherheit belegen: Frageb\xF6gen schneller beantworten und Nachweise gezielt freigeben.",h1:"Sicherheit belegen,",h1s:"in Minuten statt Wochen.",desc:"Nox Trust b\xFCndelt Ihre Nachweise an einem Ort. Kunden sehen, was sie sehen d\xFCrfen, und Frageb\xF6gen beantworten sich zum grossen Teil von selbst.",subs:[["fragebogen-ki","Fragebogen-KI","Antworten aus Ihren Unterlagen.","Laden Sie einen Kundenfragebogen hoch. Nox schl\xE4gt Antworten aus Ihren bestehenden Nachweisen vor, Sie pr\xFCfen und geben frei.",["Antwortvorschl\xE4ge mit Quellenangabe","G\xE4ngige Formate wie Excel und PDF","Die Freigabe bleibt bei Ihnen"]],["trust-center","Trust Center","Eine Seite, die Vertrauen schafft.","Eine \xF6ffentliche Seite mit Ihrer Sicherheitsnote, Ihren Massnahmen und Ihren Nachweisen.",["Eigene Adresse und eigenes Erscheinungsbild","Note und Verlauf auf Wunsch sichtbar","Dokumente \xF6ffentlich oder auf Anfrage"]],["sicherheitsprofil","Sicherheitsprofil","Ihre Sicherheit, strukturiert.","Halten Sie Ihre Massnahmen einmal fest und verwenden Sie sie \xFCberall wieder: im Trust Center und in jedem Fragebogen.",["Massnahmen nach Themen geordnet","Zuordnung zu ISO 27001, NIS2 und revDSG","Ein Stand f\xFCr alle Anfragen"]],["bibliothek","Dokumentenbibliothek","Jeder Nachweis an seinem Platz.","Zertifikate, Richtlinien, Testberichte: versioniert, mit Ablaufdatum und Zust\xE4ndigkeit.",["Versionen und G\xFCltigkeit im Blick","Erinnerung vor Ablauf","Quelle f\xFCr Fragebogen-Antworten"]],["freigaben","Freigabe-Steuerung","Sie bestimmen, wer was sieht.","Legen Sie f\xFCr jedes Dokument fest, ob es \xF6ffentlich ist, auf Anfrage oder erst nach Vertraulichkeitserkl\xE4rung.",["Drei Stufen: \xF6ffentlich, auf Anfrage, mit NDA","Protokoll aller Zugriffe","Zugang zeitlich begrenzen"]],["unterauftragnehmer","Unterauftragnehmer-Liste","Offenlegen, wer mitarbeitet.","F\xFChren Sie die Liste Ihrer Unterauftragnehmer \xF6ffentlich und halten Sie Kunden \xFCber \xC4nderungen auf dem Laufenden.",["Liste mit Zweck und Standort","Benachrichtigung bei \xC4nderungen","Hilfreich f\xFCr revDSG und DSGVO"]],["trust-pro","Trust Pro","Mehr Platz, mehr Kontrolle.","Der Bezahlplan f\xFCr Teams, die viele Anfragen erhalten: mehr Nutzer, eigenes Erscheinungsbild, Auswertungen.",["Unbegrenzte Dokumente und Anfragen","Eigene Domain","Auswertung, wer was angesehen hat"]]],feats:[["report","Einmal pflegen","Nachweise liegen an einem Ort und speisen Trust Center und Frageb\xF6gen."],["lock","Gezielt freigeben","\xD6ffentlich, auf Anfrage oder mit Vertraulichkeitserkl\xE4rung: je Dokument."],["clock","Schneller antworten","Antwortvorschl\xE4ge aus den eigenen Unterlagen sparen die Suche."]],steps:["Nachweise und Massnahmen einmal erfassen.","Trust Center ver\xF6ffentlichen und Freigaben festlegen.","Frageb\xF6gen mit Vorschl\xE4gen beantworten."],faq:[["Kostet das Trust Center etwas?","Die Grundversion ist kostenlos. Trust Pro bietet mehr Nutzer, eigenes Erscheinungsbild und Auswertungen."],["Wer sieht meine Dokumente?","Nur wer die von Ihnen festgelegte Stufe erf\xFCllt. Jeder Zugriff wird protokolliert."]]},{id:"flow",icon:"layers",name:"Nox Flow",h:"Automatisierung",bg:"cables",scn:"technologie",tag:"Befunde automatisch einordnen, an die richtigen Stellen leiten und bis zur Erledigung verfolgen.",h1:"Jeder Befund",h1s:"findet seinen Weg.",desc:"Nox Flow verbindet Nox mit den Werkzeugen, die Sie schon nutzen. Befunde werden eingeordnet, zugewiesen und verfolgt, ohne dass jemand kopieren muss.",subs:[["integrationen","Integrationen","Nox dort, wo Sie arbeiten.","Befunde und Noten gelangen in Ticket-System, Chat und Auswertungswerkzeuge: \xFCber Standard-Schnittstellen und eine offene API.",["Ticket-Systeme, Chat und SIEM","Offene API und Webhooks","Einrichtung ohne Programmierung"]],["sichtbarkeit","\xDCbersicht","Ein Bild \xFCber alle Quellen.","Eigene Angriffsfl\xE4che, Lieferanten und Mitarbeiter-Risiko in einer Ansicht, nach Dringlichkeit geordnet.",["Alle Befunde in einer Liste","Ordnung nach Schwere und Bereich","Filter je Team und Zust\xE4ndigkeit"]],["erledigung","Erledigung","Vom Alarm zum Abschluss.","Regeln legen fest, was mit einem Befund geschieht: wer ihn erh\xE4lt, bis wann, und wann er als erledigt gilt.",["Regeln nach Schwere und Bereich","Automatische Nachpr\xFCfung nach der Behebung","Abschluss mit Beleg"]]],feats:[["layers","Kein Kopieren","Befunde landen dort, wo Ihr Team ohnehin arbeitet."],["check","Regeln statt Zuruf","Einmal festlegen, wer was bis wann erh\xE4lt."],["clock","Nachpr\xFCfung inklusive","Nach der Behebung pr\xFCft Nox selbst, ob der Befund verschwunden ist."]],steps:["Werkzeuge verbinden.","Regeln f\xFCr Zuweisung und Fristen festlegen.","Erledigung wird automatisch nachgepr\xFCft."],faq:[["Welche Werkzeuge werden unterst\xFCtzt?","Geplant sind g\xE4ngige Ticket-Systeme, Chat-Werkzeuge und SIEM-L\xF6sungen sowie eine offene API f\xFCr alles andere."],["Brauche ich daf\xFCr Entwickler?","Nein. Regeln werden in der Oberfl\xE4che zusammengestellt."]]}],li=[{id:"finanz",name:"Finanzdienstleister",short:"Wie Nox Banken, Treuh\xE4nder und Versicherer beim Lieferanten-Risiko unterst\xFCtzt.",photo:"towers",h1:"Mandantendaten",h1s:"verdienen eine Aussenpr\xFCfung.",desc:"Banken, Treuh\xE4nder, Verm\xF6gensverwalter und Versicherer arbeiten mit besonders sch\xFCtzenswerten Daten und unter Aufsicht. Nox zeigt, wie die eigene Infrastruktur und die der Dienstleister von aussen wirken.",card:"Kundenportal, Mail-Server, Fernzugang: Ein Treuhandb\xFCro sieht auf einen Blick, welche Systeme von aussen erreichbar sind und wo die Note leidet.",pains:[["mail","Gef\xE4lschte Absender","Ohne durchgesetztes DMARC lassen sich E-Mails im Namen des Hauses versenden."],["lock","Fernzug\xE4nge","VPN- und Remote-Dienste sind beliebte Einstiegspunkte, wenn sie nicht aktuell sind."],["users","Ausgelagerte Dienste","Lohnbuchhaltung, Cloud-Ablage, IT-Betreuung: Das Risiko endet nicht an der eigenen T\xFCr."]],helps:["Note und Teilnoten f\xFCr die eigene Domain","Lieferanten-\xDCbersicht f\xFCr ausgelagerte Dienste, passend zu DORA","Bericht als Nachweis gegen\xFCber Mandanten und Pr\xFCfern"],rel:["vendor","trust","surface"]},{id:"technologie",name:"Technologie",short:"Wie Software-Firmen, Agenturen und IT-Dienstleister sicher wachsen.",photo:"devs",h1:"Zeigen Sie Kunden,",h1s:"wie es um Ihre Sicherheit steht.",desc:"Software-Anbieter und IT-Dienstleister werden st\xE4ndig nach ihrer Sicherheit gefragt. Nox liefert die neutrale Aussenansicht und ein Trust Center, das Frageb\xF6gen verk\xFCrzt.",card:"Ein Software-Anbieter beantwortet Kundenfrageb\xF6gen aus seinem Trust Center und sieht zugleich, welche KI-Dienste das eigene Team nutzt.",pains:[["report","Fragebogen-Flut","Jeder neue Kunde schickt einen anderen Fragebogen."],["users","Schatten-KI","Entwickler nutzen KI-Assistenten, bevor es eine Regel daf\xFCr gibt."],["globe","Viele Umgebungen","Test-, Demo- und Kundensysteme wachsen schneller als das Inventar."]],helps:["Trust Center mit Nachweisen und Note","\xDCbersicht der genutzten KI-Dienste samt Richtlinie","Laufende \xDCberwachung aller \xF6ffentlichen Systeme"],rel:["trust","people","surface"]},{id:"gesundheit",name:"Gesundheitswesen",short:"Lieferanten-Risiko im Griff behalten und die eigene Sicherheit verbessern.",photo:"hospital",h1:"Patientendaten sch\xFCtzen,",h1s:"auch bei den Dienstleistern.",desc:"Praxen, Spit\xE4ler und Labore sind auf viele Software- und Ger\xE4tehersteller angewiesen. Nox zeigt, wie diese von aussen dastehen, und \xFCberwacht die eigenen Portale.",card:"Eine Praxisgruppe pr\xFCft ihre Software-Anbieter vor Vertragsschluss und entdeckt ein Terminportal, das noch mit veralteter Verschl\xFCsselung l\xE4uft.",pains:[["vendor","Viele Hersteller","Praxis-Software, Labor-Schnittstellen, Ger\xE4te mit Fernwartung."],["lock","Besonders sch\xFCtzenswerte Daten","Gesundheitsdaten verlangen ein h\xF6heres Schutzniveau."],["clock","Wenig IT-Personal","Sicherheit l\xE4uft oft nebenher."]],helps:["Bewertung der Anbieter vor Vertragsschluss","\xDCberwachung von Termin- und Patientenportalen","Bericht f\xFCr Tr\xE4gerschaft und Aufsicht"],rel:["vendor","surface","flow"]},{id:"bildung",name:"Bildung",short:"Sicherheitsteams an Hochschulen laufend \xDCberblick geben.",photo:"campus",h1:"Offene Netze,",h1s:"klare \xDCbersicht.",desc:"Hochschulen und Schulen betreiben viele \xF6ffentlich erreichbare Systeme, oft dezentral. Nox baut das Inventar auf und zeigt, wo Institute nachziehen m\xFCssen.",card:"Eine Hochschule findet Dutzende Instituts-Websites auf vergessenen Servern und gibt jedem Institut eine eigene Note.",pains:[["surface","Dezentrale IT","Jedes Institut betreibt eigene Server und Websites."],["users","Wechselnde Nutzer","Studierende und G\xE4ste kommen und gehen."],["search","Forschungsdaten","Offenheit ist gewollt, Datenabfluss nicht."]],helps:["Inventar aller \xF6ffentlich erreichbaren Systeme","Noten je Institut oder Abteilung","KI-Richtlinie f\xFCr Lehre und Verwaltung"],rel:["surface","people","flow"]},{id:"industrie",name:"Industrie & Maschinenbau",short:"Produktion, Fernwartung und lange Lieferketten im Blick.",photo:"cnc",h1:"Wenn die Produktion",h1s:"am Netz h\xE4ngt.",desc:"Fernwartung, Kundenportale und Zulieferer vergr\xF6ssern die Angriffsfl\xE4che von Industriebetrieben. Nox macht sie sichtbar.",card:"Ein Maschinenbauer findet einen vergessenen Fernwartungszugang, bevor es jemand anderes tut, und sieht, welche Zulieferer nachziehen m\xFCssen.",pains:[["surface","Fernwartung","Zug\xE4nge f\xFCr Service-Partner bleiben oft bestehen, lange nachdem das Projekt beendet ist."],["layers","Gewachsene Systeme","Alte Portale und Testumgebungen laufen weiter und werden nicht mehr gepflegt."],["vendor","Lieferkette","Ein Vorfall beim Zulieferer kann die eigene Produktion stoppen."]],helps:["Inventar aller von aussen erreichbaren Systeme","\xDCberwachung mit Meldung bei neuen Hosts","Zulieferer nach Bedeutung und Note sortiert, passend zu NIS2 und TISAX"],rel:["surface","vendor","flow"]},{id:"handel",name:"Handel & Logistik",short:"Shops, Schnittstellen und Zahlungsanbieter absichern.",photo:"port",h1:"Shop, Lager, Schnittstellen:",h1s:"alles h\xE4ngt zusammen.",desc:"Online-Shops und Logistiker sind auf Schnittstellen angewiesen. Nox pr\xFCft, was davon \xF6ffentlich erreichbar ist und wie gut es gesch\xFCtzt ist.",card:"Ein H\xE4ndler entdeckt die alte Shop-Version, die noch unter einer Subdomain l\xE4uft, und sieht, wie sein Zahlungsanbieter abschneidet.",pains:[["surface","Alte Shop-Versionen","Nach einem Relaunch bleibt die Vorg\xE4ngerversion oft erreichbar."],["lock","Schnittstellen","APIs f\xFCr Lager und Versand sind schnell eingerichtet und selten \xFCberpr\xFCft."],["vendor","Zahlungs- und Versandpartner","Die Sicherheit der Partner ist Teil des eigenen Risikos."]],helps:["Erkennung vergessener Shops und Subdomains","Markenschutz gegen nachgeahmte Shop-Domains","Bewertung der wichtigsten Partner"],rel:["surface","vendor","trust"]}],Ji=[["iso-27001","ISO 27001","ISO/IEC 27001","Die internationale Norm f\xFCr Informationssicherheits-Managementsysteme. Sie verlangt unter anderem, Risiken bei Lieferanten zu steuern und technische Schwachstellen zu behandeln.",["Fragebogen-Vorlage nach den Themen der Norm","Befunde den passenden Massnahmen zugeordnet","Nachweise im Trust Center bereitstellen"]],["nist-csf","NIST CSF","NIST Cybersecurity Framework","Das Rahmenwerk der US-Beh\xF6rde NIST ordnet Sicherheitsarbeit in die Funktionen Steuern, Identifizieren, Sch\xFCtzen, Erkennen, Reagieren und Wiederherstellen.",["Inventar als Grundlage f\xFCr \xABIdentifizieren\xBB","Laufende \xDCberwachung f\xFCr \xABErkennen\xBB","Berichte entlang der Funktionen"]],["bsi-grundschutz","BSI IT-Grundschutz","IT-Grundschutz des BSI","Die Methodik des deutschen Bundesamts f\xFCr Sicherheit in der Informationstechnik beschreibt Bausteine und Anforderungen f\xFCr ein angemessenes Sicherheitsniveau.",["Aussenansicht als Erg\xE4nzung zur Selbsteinsch\xE4tzung","Befunde den Bausteinen zugeordnet","Verlauf als Beleg f\xFCr Verbesserungen"]],["revdsg","revDSG","Revidiertes Schweizer Datenschutzgesetz","Das revidierte Datenschutzgesetz der Schweiz ist seit dem 1. September 2023 in Kraft. Es verlangt angemessene technische und organisatorische Massnahmen, auch bei Auftragsbearbeitern.",["Dokumentierter Stand der \xF6ffentlich sichtbaren Sicherheit","Bewertung von Auftragsbearbeitern","\xD6ffentliche Unterauftragnehmer-Liste"]],["dsgvo","DSGVO","Datenschutz-Grundverordnung der EU","Die DSGVO gilt seit dem 25. Mai 2018. Sie verlangt geeignete technische und organisatorische Massnahmen und eine sorgf\xE4ltige Auswahl von Auftragsverarbeitern.",["Aussenansicht als Teil der Sorgfaltspr\xFCfung","Fragebogen f\xFCr Auftragsverarbeiter","Nachweise gezielt freigeben"]],["nis2","NIS2","NIS-2-Richtlinie der EU","Die EU-Richtlinie verlangt von betroffenen Unternehmen ein Risikomanagement, das ausdr\xFCcklich die Lieferkette umfasst. Wer in die EU liefert, wird danach gefragt.",["Eigene Note als Antwort auf Kundenanfragen","Lieferanten-Portfolio mit Einstufung","Laufende \xDCberwachung statt j\xE4hrlicher Stichprobe"]],["dora","DORA","Digital Operational Resilience Act","Die EU-Verordnung \xFCber die digitale operationale Resilienz im Finanzsektor gilt seit dem 17. Januar 2025. Ein Schwerpunkt ist das Risiko durch IKT-Drittdienstleister.",["Register der IKT-Dienstleister mit Einstufung","Laufende \xDCberwachung kritischer Anbieter","Berichte f\xFCr Gesch\xE4ftsleitung und Aufsicht"]],["tisax","TISAX","TISAX in der Automobilindustrie","TISAX ist das Pr\xFCf- und Austauschverfahren f\xFCr Informationssicherheit in der Automobilindustrie, getragen von der ENX Association.",["Aussenansicht zur Vorbereitung auf die Pr\xFCfung","Zulieferer nach Bedeutung bewerten","Nachweise f\xFCr Kunden bereitstellen"]],["nox-fragebogen","Nox-Fragebogen","Ein Fragebogen f\xFCr mehrere Rahmenwerke","Ein Fragebogen, dessen Antworten sich mehreren Rahmenwerken zuordnen lassen. Lieferanten antworten einmal statt f\xFCnfmal.",["Zuordnung zu ISO 27001, NIS2, DORA und revDSG","Antworten werden mit der Aussenansicht abgeglichen","Kostenlose Vorlage zum Start"]]],Ei=[["ki-richtlinie","KI-Richtlinien-Generator","Eine KI-Richtlinie f\xFCr Ihr Unternehmen, in f\xFCnf Minuten.","Beantworten Sie ein paar Fragen zu Branche und Gr\xF6sse. Sie erhalten eine Richtlinie in klarer Sprache, die Sie anpassen k\xF6nnen.","policy","Richtlinie erstellen",["Erlaubte und nicht erlaubte Nutzung","Umgang mit Kunden- und Personendaten","Vorlage als Word-Dokument"],"flag"],["check","Sofort-Sicherheitsnote","Ihre Note von A bis F, in Sekunden.","Domain eingeben, E-Mail best\xE4tigen. Sie erhalten die Note von A bis F, sechs Teilnoten und ausgew\xE4hlte Befunde.","domain","Note anfordern",["Note von A bis F mit Punktzahl","Sechs Teilnoten, von Netzwerk bis Reputation","Ausgew\xE4hlte Befunde mit Beleg"],"rating"],["webscan","Website-Scanner","Eine Website auf offen liegende Risiken pr\xFCfen.","Der Scanner pr\xFCft, was jeder Besucher sehen kann: Verschl\xFCsselung, Sicherheits-Header und erkannte Software.","domain","Website pr\xFCfen",["Sicherheits-Header und Verschl\xFCsselung","Erkannte Software mit bekannten Schwachstellen","Ergebnis mit Erkl\xE4rung"],"search"],["darkweb-scan","Dark-Web-Scan","Pr\xFCfen, ob Zugangsdaten Ihrer Domain in Datenlecks auftauchen.","Geben Sie Ihre gesch\xE4ftliche E-Mail-Adresse an. Sie erfahren, in wie vielen bekannten Datenlecks Konten Ihrer Domain vorkommen.","email","Scan starten",["Anzahl betroffener Konten","Quelle und Zeitraum des Lecks","Keine Passw\xF6rter im Klartext"],"eye"],["flaechen-scan","Angriffsfl\xE4chen-Scan","Sehen, was Angreifer \xFCber Ihre Domain finden.","Der Scan tr\xE4gt zusammen, welche Hosts und Dienste zu Ihrer Domain geh\xF6ren und von aussen erreichbar sind.","domain","Scan starten",["Subdomains und Hosts","Von aussen erreichbare Dienste","Abgelaufene und schwache Zertifikate"],"surface"],["mail-check","E-Mail-Schutz-Check","SPF, DKIM und DMARC Ihrer Domain pr\xFCfen.","Der Check zeigt, ob sich E-Mails im Namen Ihrer Domain f\xE4lschen lassen und was zu \xE4ndern ist.","domain","Domain pr\xFCfen",["SPF- und DKIM-Eintr\xE4ge","DMARC-Richtlinie und ihre Wirkung","Konkrete Eintr\xE4ge zum Kopieren"],"mail"],["pqc-check","Post-Quanten-Check","Pr\xFCfen, ob eine Domain f\xFCr Post-Quanten-Verschl\xFCsselung bereit ist.","Der Check zeigt, ob Ihr Server bereits Schl\xFCsselaustausch-Verfahren anbietet, die auch Quantencomputern standhalten sollen.","domain","Domain pr\xFCfen",["Unterst\xFCtzte Schl\xFCsselaustausch-Verfahren","Einordnung des Zertifikats","Empfehlung f\xFCr die Umstellung"],"lock"],["sicherheitsberichte","Sicherheitsberichte","Aussenansichten bekannter Anbieter nachschlagen.","Suchen Sie nach einem Anbieter und sehen Sie dessen \xF6ffentliche Aussenansicht, bevor Sie einen Vertrag unterschreiben.","search","Anbieter suchen",["Note und Teilnoten","Wichtigste Befunde","Vergleich mit der Branche"],"report"],["vorlagen","Vorlagen","Kostenlose Vorlagen f\xFCr Risiko- und Compliance-Arbeit.","","templates","",[],"book"]],hd=[["ressourcen","E-Books, Berichte & mehr","Leitf\xE4den und Vorlagen zu Cybersicherheit und Lieferanten-Risiko.","library"],["blog","Blog","Aktuelle Themen der Cybersicherheit, verst\xE4ndlich erkl\xE4rt.","desk"],["labs","Labs","Auswertungen und Sicherheitsforschung von Nox.","servers"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","binders"],["events","Events","Webinare und Veranstaltungen.","stage"]],La=[["partner","Partner","Reichweite ausbauen, mit Nox im Angebot."],["ueber-uns","\xDCber uns","Wof\xFCr Nox steht und wer dahintersteht."],["karriere","Karriere","Fr\xFCh mitbauen, bevor es Stellen gibt."],["kontakt","Kontakt","Fragen, Hinweise, Einw\xE4nde."],["support","Support","Hilfe zur Plattform."],["sicherheit","Sicherheit","Wie wir pr\xFCfen und was wir nie tun."],["presse","Presse","Kurzprofil und Pressekontakt."]],Na=[["plattform","Plattform-\xDCbersicht"],["berichte","Berichte"],["services","Services"],["integrationen","Integrationen"],["release-notes","Release Notes"],["ratings","Sicherheits-Ratings"],["touren","Touren"]],Rg=[["Angriffsfl\xE4che","Alle Systeme und Dienste einer Organisation, die von aussen erreichbar sind und damit angegriffen werden k\xF6nnen."],["CVE","\xD6ffentliches Verzeichnis bekannter Schwachstellen. Jede Schwachstelle erh\xE4lt eine eindeutige Kennung."],["CVSS","Bewertungssystem, das die Schwere einer Schwachstelle auf einer Skala von 0 bis 10 angibt."],["DMARC","Regelwerk, mit dem eine Domain festlegt, was mit E-Mails geschieht, die SPF und DKIM nicht bestehen."],["DNSSEC","Erweiterung des DNS, die Antworten signiert und so vor gef\xE4lschten Eintr\xE4gen sch\xFCtzt."],["HSTS","Anweisung an den Browser, eine Website nur noch verschl\xFCsselt aufzurufen."],["Lieferanten-Risiko","Das Risiko, das einer Organisation durch die Sicherheit ihrer Dienstleister und Zulieferer entsteht."],["Post-Quanten-Kryptografie","Verschl\xFCsselungsverfahren, die auch Angriffen mit Quantencomputern standhalten sollen."],["Schatten-IT","Systeme, die ohne Wissen der IT-Verantwortlichen betrieben werden."],["Schatten-KI","KI-Dienste, die Mitarbeitende ohne Freigabe f\xFCr die Arbeit nutzen."],["security.txt","Datei auf einer Website, die angibt, wohin Sicherheitsmeldungen geschickt werden sollen."],["SPF und DKIM","Zwei Verfahren, mit denen sich pr\xFCfen l\xE4sst, ob eine E-Mail wirklich von der angegebenen Domain stammt."],["TLS","Protokoll, das Verbindungen im Internet verschl\xFCsselt. \xC4ltere Versionen gelten als unsicher."],["Trust Center","\xD6ffentliche Seite, auf der ein Unternehmen seine Sicherheitsmassnahmen und Nachweise zeigt."]]});var Ze,Pr,Nn,Ir,yc,Qi,Ig,NM,Pg,Dg,Lg=xe(()=>{Ze=n=>`<path d="${n}"/>`,Pr=n=>`<path class="f" d="${n}"/>`,Nn=(n,e,t)=>`<circle cx="${n}" cy="${e}" r="${t}"/>`,Ir=(n,e,t=1.5)=>`<circle class="f" cx="${n}" cy="${e}" r="${t}"/>`,yc=(n,e,t)=>Pr(`M${n} ${e}h${t}v${t}h${-t}z`),Qi=n=>+n.toFixed(2),Ig=(n,e,t,i,r=.34,s=0)=>Ze(Array.from({length:i},(a,o)=>{let c=s+(o+r/2)/i*2*Math.PI,l=s+(o+1-r/2)/i*2*Math.PI;return`M${Qi(n+t*Math.cos(c))} ${Qi(e+t*Math.sin(c))}A${t} ${t} 0 0 1 ${Qi(n+t*Math.cos(l))} ${Qi(e+t*Math.sin(l))}`}).join("")),NM=(n,e,t,i,r,s=0)=>Ze(Array.from({length:r},(a,o)=>{let c=s+o/r*2*Math.PI,l=Math.cos(c),h=Math.sin(c);return`M${Qi(n+t*l)} ${Qi(e+t*h)}L${Qi(n+i*l)} ${Qi(e+i*h)}`}).join("")),Pg={rating:Ze("M4 20v-4M8 20v-7M12 20v-10M16 20v-13M20 20V4M2.5 21.5h19"),surface:Ze("M3.5 8V3.5H8M16 3.5h4.5V8M20.5 16v4.5H16M8 20.5H3.5V16")+Nn(12,12,3.6)+Ir(12,12,1.2),vendor:Ze("M12 7.4v4.4M12 11.8l-5 4.6M12 11.8l5 4.6")+yc(9.8,3,4.4)+Nn(5.6,18,2.3)+Nn(18.4,18,2.3),monitor:Nn(12,12,8.6)+Ig(12,12,4.8,4,.36,Math.PI/4)+Ze("M12 12l6.1-6.1")+Ir(12,12,1.5),report:Ze("M5 3.5h10l4 4V20.5H5z")+Ze("M8.5 11.5h7M8.5 14.5h7M8.5 17.5h4")+Pr("M15 3.5l4 4h-4z"),shield:Ze("M3.5 3.5h17v17h-17z")+Ze("M12 6.8l5.2 5.2-5.2 5.2L6.8 12z")+Ir(12,12,1.3),lock:Ze("M3.5 3.5h17v17h-17z")+Ze("M3.5 3.5l5.5 5.5M20.5 3.5L15 9M20.5 20.5L15 15M3.5 20.5L9 15")+yc(9,9,6),check:Nn(12,12,8.6)+Ze("M7.8 12.3l2.9 2.9 5.6-6.2"),bell:Ze("M12 3.8l8.8 16H3.2z")+Ze("M12 9.8v4.6")+Ir(12,17,.9),search:Nn(12,12,5.6)+Ze("M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5"),layers:Pr("M12 3.6l8 4-8 4-8-4z")+Ze("M4 12l8 4 8-4M4 16.4l8 4 8-4"),mail:Ze("M3.5 5.5h17v13h-17z")+Ze("M3.5 5.5l8.5 7 8.5-7"),flag:Ze("M3.5 3.5h17v17h-17z")+Pr("M3.5 20.5v-17l17 17z"),users:Nn(9,12,5.6)+Nn(15,12,5.6)+Ir(12,12,1.2),clock:Nn(12,12,8.6)+Ze("M12 7V12h4")+Ze("M12 1.6v1.6M12 20.8v1.6M1.6 12h1.6M20.8 12h1.6"),globe:Nn(12,12,8.6)+'<ellipse cx="12" cy="12" rx="3.7" ry="8.6"/>'+Ze("M3.4 12h17.2M5 7.6h14M5 16.4h14"),bank:Ze("M3.5 8.5L12 3.5l8.5 5z")+Ze("M6.5 11.5v6M10.2 11.5v6M13.8 11.5v6M17.5 11.5v6M3.5 20.5h17"),code:Ze("M5 5.5l6.5 6.5L5 18.5")+Pr("M12.5 5.5L19 12l-6.5 6.5z"),health:Ig(12,12,8.6,4,.22,Math.PI/4)+Ze("M12 7.6v8.8M7.6 12h8.8"),cap:Nn(12,12,8.6)+Ze("M12 6.4l5.2 9H6.8z"),factory:Ze("M12 3.2l7.6 4.4v8.8L12 20.8l-7.6-4.4V7.6z")+Nn(12,12,3)+Ze("M12 3.2V9M4.4 16.4l5-2.9M19.6 16.4l-5-2.9"),box:Ze("M3.5 3.5h17v17h-17z")+Ze("M8 8h8v8H8z")+Ze("M3.5 3.5L8 8M20.5 3.5L16 8M20.5 20.5L16 16M3.5 20.5L8 16"),book:Ze("M3.5 4.5h17v15h-17z")+Ze("M12 4.5v15M6.5 9h2.8M6.5 12h2.8")+Pr("M14.6 8.2h3.2v6.6h-3.2z"),news:Pr("M3.5 4.2h9v3.2h-9z")+Ze("M15.5 5.8h5M3.5 11h17M3.5 15h17M3.5 19h10"),flask:NM(12,12,4.6,9.4,8)+Ze("M9.8 9.8h4.4v4.4H9.8z"),abc:Ze("M7.5 3.5h-4v17h4M16.5 3.5h4v17h-4")+yc(9.4,9.4,5.2),cal:[5,12,19].map(n=>[5,12,19].map(e=>e===12&&n===12?yc(9.4,9.4,5.2):Ir(e,n,1.15)).join("")).join(""),eye:Ir(12,12,1.7)+Ze("M8.3 8.3a5.2 5.2 0 0 0 0 7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4")},Dg=(n,e="ic")=>`<svg class="${e} gl" viewBox="0 0 24 24" aria-hidden="true">${Pg[n]||Pg.check}</svg>`});var kg,Ng=xe(()=>{kg={hinweis:"Schalter je Seite. an = sichtbar und verlinkt. bald = im Men\xFC als \xABBald\xBB angezeigt, nicht anklickbar. aus = gebaut und gespeichert, aber nirgends verlinkt. Seiten, die hier fehlen, sind an. preise-sperre: an = Preise erst nach E-Mail sichtbar.",kern:{preise:"an",anfrage:"an",login:"an",demo:"aus",kunden:"aus"},plattform:{plattform:"an",ratings:"an",berichte:"an",services:"aus","release-notes":"aus",touren:"aus",vendor:"an",surface:"an",people:"an",trust:"an",flow:"an"},funktionen:{bewertungen:"an",fragebogen:"an",monitor:"an","ki-pruefung":"aus",onboarding:"aus",behebung:"aus",programm:"aus",asm:"an",bedrohungen:"an",markenschutz:"aus","schatten-ki":"an",richtlinien:"an",hinweise:"aus","trust-center":"an",sicherheitsprofil:"an","fragebogen-ki":"aus",bibliothek:"aus",freigaben:"aus",unterauftragnehmer:"aus","trust-pro":"aus",sichtbarkeit:"an",erledigung:"an",integrationen:"aus"},loesungen:{loesungen:"an","ki-sicherheit":"an",leitfaden:"an",finanz:"an",technologie:"an",gesundheit:"an",bildung:"an",industrie:"an",handel:"an"},ressourcen:{ressourcen:"an",methodik:"an",beispielbericht:"an",glossar:"an",blog:"aus",labs:"aus",events:"aus"},compliance:{"iso-27001":"an",nis2:"an",revdsg:"an",dsgvo:"an","nist-csf":"aus","bsi-grundschutz":"aus",dora:"aus",tisax:"aus","nox-fragebogen":"aus"},tools:{tools:"an","ki-richtlinie":"an",vorlagen:"an",check:"an","mail-check":"an",webscan:"bald","flaechen-scan":"bald","darkweb-scan":"bald","pqc-check":"bald",sicherheitsberichte:"bald"},unternehmen:{"ueber-uns":"an",karriere:"an",kontakt:"an",sicherheit:"an",partner:"aus",support:"aus",presse:"aus"},schalter:{"preise-sperre":"aus"},recht:{impressum:"an",datenschutz:"an",agb:"aus"}}});var FM,ud,dd,xt,Ai,Dr,Fg=xe(()=>{Ng();FM=typeof window<"u"&&window.NOX_PAGES&&typeof window.NOX_PAGES=="object"&&window.NOX_PAGES||kg,ud={};for(let n of Object.values(FM))if(n&&typeof n=="object")for(let[e,t]of Object.entries(n))(t==="an"||t==="aus"||t==="bald")&&(ud[e]=t);delete ud.start;dd=n=>ud[n]||"an",xt=n=>dd(n)==="an",Ai=n=>dd(n)==="bald",Dr=n=>dd(n)!=="aus"});function UM(n,e){let t=document.createElement("div");t.className="dp",t.style.cssText="position:absolute;left:-9999px;top:0;height:auto;visibility:hidden",t.innerHTML=`<div class="dp-secs" style="display:block">${n.map((c,l)=>$g(l+1,c)).join("")}</div>`,document.body.appendChild(t);let i=[...t.querySelectorAll("section")].map(c=>c.offsetHeight);t.remove();let r=870,s=r-150,a=[[]],o=0;return i.forEach((c,l)=>{let h=a[a.length-1];h.length&&(h.length>=4||o+c>r)?(a.push([l]),o=c):(h.push(l),o+=c)}),e&&o>s&&a[a.length-1].length>1&&a.push([a[a.length-1].pop()]),a}function gd(n){let e=n.sections||[],t=e.length?UM(e,!!n.signers):[],i=1+t.length,r=n.rows?`<div class="dp-rows">${n.rows.map(([a,o])=>`<div>${a}</div><div>${pd(o)}</div>`).join("")}</div><div class="dp-rule"></div>`:"",s=[`<div class="dp dp-cover"><div class="dp-head">${Ug}${zg(n.meta)}</div><h1>${n.word}</h1><div class="dp-rule"></div>${r}${n.body||""}${t.length?"":Og(n.signers)}${Bg(1,i)}</div>`];return t.forEach((a,o)=>s.push(`<div class="dp"><div class="dp-head">${Ug}${zg([[["Dokument","F\xFCr","Seite"],[n.name,n.fuer,`${o+2} von ${i}`]]])}</div><div class="dp-secs">${a.map(c=>$g(c+1,e[c])).join("")}</div>${o===t.length-1?Og(n.signers):""}${Bg(o+2,i)}</div>`)),s}function qg(n,e){let t=n.haltung||"ausgewogen",i=n.daten||[],r=n.nutzung||[],s=n.region!=="ch",a=e?ci(e):"[Ihre Organisation]",o=n.groesse==="s"?"die Gesch\xE4ftsleitung":n.groesse==="m"?"die IT-Verantwortlichen":"die IT-Sicherheit",c={kunden:"Personendaten von Kunden",personal:"Personal- und Lohndaten",finanzen:"Konto- und Zahlungsdaten",gesundheit:"Gesundheitsdaten",recht:"Rechtsdokumente",ip:"Gesch\xE4ftsgeheimnisse und Quellcode",behoerde:"klassifizierte Informationen"},l={texte:["Texte.","Entw\xFCrfe sind erlaubt. Wer verschickt, hat gelesen und verantwortet den Inhalt."],hr:["Personal.","KI darf ordnen und zusammenfassen. \xDCber Personen entscheidet ein Mensch."],code:["Programmierung.","Vorschl\xE4ge werden wie fremder Code gepr\xFCft."],kundendienst:["Kundenkontakt.","Antworten werden vor dem Versand gepr\xFCft."],analyse:["Auswertungen.","Zahlen aus KI-Auswertungen werden gegengerechnet."],rechtpruef:["Rechtsdokumente.","KI hilft beim Durchsehen. Die Beurteilung bleibt bei der Fachperson."],finanzmodell:["Finanzmodelle.","Formeln und Annahmen werden nachvollzogen."]},h={offen:[["Empfehlungsliste.","Die Liste der IT ist eine Empfehlung."],["Andere Werkzeuge.","Erlaubt, wenn sie innert f\xFCnf Arbeitstagen gemeldet werden."]],ausgewogen:[["Freigabeliste.","Erlaubt sind die Werkzeuge auf der Liste."],["Neue Werkzeuge.","Sie werden innert drei Arbeitstagen gepr\xFCft."]],streng:[["Freigabeliste.","Erlaubt sind ausschliesslich die Werkzeuge auf der Liste."],["Neue Werkzeuge.","Bis zum Abschluss der Pr\xFCfung nicht gestattet."]]}[t],u={offen:[["Im Vordergrund.","Aufkl\xE4rung statt Kontrolle."],["Meldung.","Fehler k\xF6nnen ohne Nachteil gemeldet werden."]],ausgewogen:[["Auff\xE4lligkeiten.","Sie werden gepr\xFCft. Einzelne Personen werden nicht \xFCberwacht."],["Verst\xF6sse.","Zuerst im Gespr\xE4ch kl\xE4ren, wiederholte haben Folgen."],["Meldung.","Fehler k\xF6nnen ohne Nachteil gemeldet werden."]],streng:[["Protokoll.","Die Nutzung wird im Rahmen des Rechts protokolliert, nach vorg\xE4ngiger Information."],["Verst\xF6sse.","Sie k\xF6nnen arbeitsrechtliche Folgen haben."]]}[t],d=i.filter(v=>c[v]).map(v=>c[v]).concat(["Passw\xF6rter und Schl\xFCssel"]).join(", "),f=["informell","gemischt"].includes(n.stand),g=n.region==="de"||n.region==="at"?[["Grundlage.","Datenschutz-Grundverordnung (DSGVO)."],["KI-Verordnung.","Die EU verlangt, dass Mitarbeitende im Umgang mit KI geschult sind."]]:[["Schweiz.","Datenschutzgesetz (revDSG)."],...s?[["EU.","Datenschutz-Grundverordnung und KI-Verordnung, soweit anwendbar."]]:[]];return{title:"KI-Richtlinie",file:"KI-Richtlinie"+(e?"-"+e.replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,""):""),word:"Richtlinie",name:"KI-Richtlinie 1.0",fuer:a,meta:[["Organisation",[a]],["Gilt f\xFCr",["Alle Mitarbeitenden","und Beauftragten"]],[["Version","Stand"],["1.0",new Date().toLocaleDateString("de-CH",{day:"numeric",month:"short",year:"numeric"})]]],rows:[["Zweck","Klare Regeln f\xFCr KI im Arbeitsalltag"],["Haltung",md(BM[t])],["Verantwortlich","[Name], [Funktion]"],["Freigabe",`Durch ${o}`],["\xDCberpr\xFCfung","J\xE4hrlich"]],sections:[["Zweck und Geltung",[`Diese Richtlinie regelt den Einsatz von KI-Werkzeugen bei ${a}.`,["Gilt f\xFCr","alle Mitarbeitenden, Lernenden und externen Personen im Auftrag."],...n.stand==="update"?[["Ersetzt","die bisherige KI-Richtlinie."]]:[]]],["Grunds\xE4tze",[["Verantwortung.","Ein Mensch entscheidet und verantwortet das Ergebnis, nie das Werkzeug."],["Pr\xFCfung.","Ergebnisse werden gepr\xFCft, bevor sie verwendet werden."],["Daten.","Heikle Daten geh\xF6ren nur in freigegebene Werkzeuge."],["Im Zweifel.","Zuerst fragen, dann nutzen."]]],["Werkzeuge",[...h,["Freigabe.",`\xDCber neue Werkzeuge entscheidet ${o}.`],["Gepr\xFCft wird.","Anbieter, Speicherort der Daten und Nutzung der Eingaben zum Training."]]],["Daten",[["Nie eingeben.",d+"."],["Erlaubt.","\xD6ffentliche Informationen und eigene Entw\xFCrfe ohne Personenbezug."],["Unsicher.","Daten zuerst anonymisieren oder nachfragen."]]],["Anwendungen",r.length?r.map(v=>l[v]):[["Neue Anwendung.","Zuerst kl\xE4ren, welche Daten betroffen sind, dann das passende Werkzeug w\xE4hlen."]]],["Kennzeichnung",[["Kunden.","Sie erfahren, wenn sie mit einem KI-System sprechen."],["Entscheide.","\xDCber Personen entscheidet immer ein Mensch."],...t!=="offen"?[["Tragweite.","Wichtige Ergebnisse pr\xFCft eine zweite Person."]]:[],...t==="streng"?[["Kundeninhalte.","Sie brauchen eine Freigabe."]]:[]]],["Recht",[...g,...n.region==="intl"?[["Weitere L\xE4nder.","Lokale Regeln pr\xFCfen."]]:[],["Hinweis.","Vorlage, keine Rechtsberatung. Vor der Einf\xFChrung fachlich pr\xFCfen lassen."]]],["Aufsicht",u],...f?[["\xDCbergang",[["Frist.","Bereits genutzte Werkzeuge werden innert 30 Tagen gemeldet und gepr\xFCft."],["Danach.","Es gelten die Regeln zu den Werkzeugen ohne Ausnahme."]]]]:[],["Leitfaden",[["Erlaubt.","Freigegebene Werkzeuge f\xFCr Entw\xFCrfe, Zusammenfassungen und Ideen."],["Vorher fragen.","Neues Werkzeug, interne Unterlagen hochladen, Inhalte f\xFCr Kunden."],["Nicht erlaubt.","Heikle Daten in nicht freigegebenen Werkzeugen, ungepr\xFCfte Ergebnisse weitergeben."]]],["Einf\xFChrung",[["Vorher.","Richtlinie freigeben, Werkzeugliste erstellen, Ansprechperson benennen."],["Start.",`An alle verteilen, kurz schulen${s?" (in der EU verlangt)":""}, Kenntnisnahme festhalten.`],["Danach.","Nach drei Monaten Nutzung erheben, j\xE4hrlich \xFCberpr\xFCfen."]]]],signers:["Gesch\xE4ftsleitung","IT-Verantwortliche"]}}async function Kg(n){await(Hg||(Hg=OM("vendor/jspdf.umd.min.js"))),await document.fonts.ready;let e=await Promise.all([400,500,600].map(s=>fd[s]||(fd[s]=fetch(`fonts/inter-${s}.ttf`).then(a=>{if(!a.ok)throw new Error("font");return a.arrayBuffer()}).then(VM)))),t=new window.jspdf.jsPDF({unit:"pt",format:"a4",compress:!0}),i=.75;[400,500,600].forEach((s,a)=>{t.addFileToVFS(`inter${s}.ttf`,e[a]),t.addFont(`inter${s}.ttf`,"Inter"+s,"normal")});let r=document.createElement("div");r.style.cssText="position:fixed;left:-10000px;top:0;width:794px",r.innerHTML=n.join("")+'<span class="dp" style="display:inline;padding:0;font-size:100px;line-height:1">x<i style="display:inline-block;width:0;height:0"></i></span>',document.body.appendChild(r);try{let s=document.createRange(),a=r.lastElementChild;s.selectNodeContents(a.firstChild);let o=(a.lastElementChild.getBoundingClientRect().bottom-s.getBoundingClientRect().top)/100;return a.remove(),[...r.children].forEach((c,l)=>{l&&t.addPage();let h=c.getBoundingClientRect(),u=v=>(v-h.left)*i,d=v=>(v-h.top)*i;c.querySelectorAll("*").forEach(v=>{let m=getComputedStyle(v),p=v.getBoundingClientRect();for(let M of["Top","Bottom"]){let w=parseFloat(m[`border${M}Width`]);w>0&&m[`border${M}Style`]!=="none"&&(t.setFillColor(...Sc(m[`border${M}Color`])),t.rect(u(p.left),d(M==="Top"?p.top:p.bottom-w),p.width*i,w*i,"F"))}m.backgroundColor!=="rgba(0, 0, 0, 0)"&&p.height>0&&p.height<=3&&(t.setFillColor(...Sc(m.backgroundColor)),t.rect(u(p.left),d(p.top),p.width*i,p.height*i,"F"))});let f=c.querySelector(".dp-name svg");if(f){let v=f.getBoundingClientRect(),m=Math.min(v.width/97.7,v.height/100),p=v.left+(v.width-97.7*m)/2,M=v.top+(v.height-100*m)/2;t.setFillColor(...Sc(getComputedStyle(f).color));for(let w of Gg.matchAll(/([MLZ])([\d.]+)?\s?([\d.]+)?/g))w[1]==="Z"?t.close():t[w[1]==="M"?"moveTo":"lineTo"](u(p+w[2]*m),d(M+w[3]*m));t.fillEvenOdd()}let g=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);for(let v;v=g.nextNode();){let m=v.nodeValue;if(!m.trim())continue;let p=getComputedStyle(v.parentElement),M=parseFloat(p.fontSize),w=+p.fontWeight>=600?600:+p.fontWeight>=500?500:400,_=parseFloat(p.letterSpacing)||0;t.setFont("Inter"+w,"normal"),t.setFontSize(M*i),t.setTextColor(...Sc(p.color));let T=(E,C)=>{s.setStart(v,E),s.setEnd(v,C);let I=s.getClientRects(),y=m.slice(E,C);if(C-E>1&&(I.length!==1||/\d/.test(y))){for(let x=E;x<C;x++)T(x,x+1);return}I[0]&&t.text(y,u(I[0].left),d(I[0].top+o*M),{charSpace:_*i})};for(let E of m.matchAll(/\S+/g))T(E.index,E.index+E[0].length)}}),t.output("blob")}finally{r.remove()}}async function Zg(n,e){if(window.claude&&typeof window.claude.use=="function"){let r=await Promise.race([window.claude.use("downloads"),new Promise(s=>setTimeout(()=>s(null),5e3))]);if(!r)throw Object.assign(new Error("unavailable"),{code:"unavailable"});await r.save({filename:n,data:e});return}let t=document.createElement("a"),i=URL.createObjectURL(e);t.href=i,t.download=n,document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(i),4e3)}var Gg,ci,Wg,pd,Ug,zg,Bg,Og,$g,Vg,vd,Xg,Cs,md,zM,ka,BM,Hg,fd,OM,VM,Sc,Yg=xe(()=>{Gg="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z",ci=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Wg=`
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
`,pd=n=>(Array.isArray(n)?n:[n]).map(e=>`<div>${e}</div>`).join(""),Ug=`<div class="dp-brand"><div class="dp-name"><svg aria-hidden="true" viewBox="0 0 97.7 100"><path fill="currentColor" fill-rule="evenodd" d="${Gg}"/></svg><span>Nox Security</span></div><div class="dp-slogan">Der Blick von aussen</div></div>`,zg=n=>`<div class="dp-meta">${n.map(([e,t])=>`<div class="l">${pd(e)}</div><div>${pd(t)}</div>`).join("")}</div>`,Bg=(n,e)=>`<div class="dp-foot"><span>Nox Security \xB7 noxsecure.com</span><span>Seite ${n} von ${e}</span></div>`,Og=n=>n?`<div class="dp-sign">${n.map(e=>`<div><b>${e}</b><u></u><small>Ort, Datum, Unterschrift</small></div>`).join("")}</div>`:"",$g=(n,[e,t])=>`<section><h2><i>${n}</i>${e}</h2><div>${t.map(i=>Array.isArray(i)?`<div><b>${i[0]}</b> ${i[1]}</div>`:`<div>${i}</div>`).join("")}</div></section>`;Vg=typeof ResizeObserver=="function"?new ResizeObserver(n=>n.forEach(e=>e.target.style.setProperty("--s",e.contentRect.width/794))):null,vd=(n,e="")=>`<div class="sheet ${e}">${n}</div>`,Xg=n=>n.querySelectorAll(".sheet").forEach(e=>{e.style.setProperty("--s",e.clientWidth/794||.4),Vg&&Vg.observe(e)}),Cs=(n,e)=>`<i>${n}</i>${e}`,md=(n,e="")=>`<span class="dp-big">${n}</span>${e?` <span class="dp-g">${e}</span>`:""}`,zM=(n,e,t)=>`<table><thead><tr>${n.map((i,r)=>`<th${t[r]?` style="width:${t[r]}"`:""}>${i}</th>`).join("")}</tr></thead><tbody>${e.map(i=>`<tr>${i.map(r=>`<td>${r}</td>`).join("")}</tr>`).join("")}</tbody></table>`,ka={nda:{title:"Vertraulichkeitsvereinbarung (NDA)",file:"Nox-Vorlage-NDA",teaser:"Eine Seite, sechs Punkte, zwei Unterschriften.",word:"NDA",meta:[["Partei A",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],["Partei B",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],[["Art","Datum"],["Vertraulichkeit","[Datum]"]]],rows:[[Cs(1,"Zweck"),"[Zweck der Zusammenarbeit]"],[Cs(2,"Vertraulich"),"Unterlagen, Befunde, Preise"],[Cs(3,"Dauer"),"[Dauer] ab Unterzeichnung"],[Cs(4,"Ausnahmen"),"\xD6ffentlich bekannte Informationen"],[Cs(5,"R\xFCckgabe"),"Auf Verlangen innert 30 Tagen"],[Cs(6,"Recht"),"Schweizer Recht, Gerichtsstand [Ort]"]],signers:["Partei A","Partei B"]},fragebogen:{title:"Lieferanten-Fragebogen, Kurzfassung",file:"Nox-Vorlage-Lieferanten-Fragebogen",teaser:"18 Fragen in sechs Bereichen, in rund 20 Minuten beantwortet.",word:"Fragebogen",name:"Lieferanten-Fragebogen",fuer:"[Lieferant]",meta:[["Auftraggeber",["[Ihre Firma]","[Ansprechperson]"]],["Lieferant",["[Firma]","[Ansprechperson]"]],[["Version","Datum"],["Kurzfassung","[Datum]"]]],rows:[["Zweck","Sicherheit eines Lieferanten einsch\xE4tzen"],["Umfang","18 Fragen in sechs Bereichen"],["Antworten","Ja, Nein oder Teilweise, mit Nachweis"],["Dauer","Rund 20 Minuten"]],sections:[["Organisation",[["1.1","Gibt es eine verantwortliche Person f\xFCr Informationssicherheit?"],["1.2","Werden Mitarbeitende regelm\xE4ssig geschult?"],["1.3","Gibt es eine schriftliche Sicherheitsrichtlinie?"]]],["Zugriff",[["2.1","Ist die Anmeldung mit zweitem Faktor f\xFCr alle Konten Pflicht?"],["2.2","Werden Zugriffe beim Austritt sofort entzogen?"],["2.3","Werden Administratorrechte getrennt vergeben?"]]],["Daten",[["3.1","Wo werden unsere Daten gespeichert?"],["3.2","Sind die Daten bei \xDCbertragung und Speicherung verschl\xFCsselt?"],["3.3","Werden Unterauftragnehmer eingesetzt?"]]],["Betrieb",[["4.1","Werden Sicherheitsupdates innert 30 Tagen eingespielt?"],["4.2","Gibt es getestete Datensicherungen?"],["4.3","Werden die Systeme auf Schwachstellen gepr\xFCft?"]]],["Vorf\xE4lle",[["5.1","Gibt es einen Ablauf f\xFCr Sicherheitsvorf\xE4lle?"],["5.2","Innert welcher Frist werden Kunden informiert?"],["5.3","Gab es in den letzten 24 Monaten einen Vorfall?"]]],["Nachweise",[["6.1","Liegt eine Zertifizierung vor, etwa ISO 27001?"],["6.2","Wann war die letzte externe Pr\xFCfung?"],["6.3","D\xFCrfen wir Nachweise einsehen?"]]]],signers:["Lieferant","Auftraggeber"]},meldeplan:{title:"Meldeplan f\xFCr Sicherheitsvorf\xE4lle",file:"Nox-Vorlage-Meldeplan",teaser:"Wer im Ernstfall was tut, auf zwei Seiten.",word:"Meldeplan",name:"Meldeplan",fuer:"[Organisation]",meta:[["Organisation",["[Firma]","[Strasse Nr.], [PLZ Ort]"]],["Gilt f\xFCr",["Alle Mitarbeitenden","und Beauftragten"]],[["Version","Stand"],["1.0","[Datum]"]]],rows:[["Zweck","Im Ernstfall wissen, wer was tut"],["Meldestelle","[Name], [Telefon]"],["Erreichbar","[Zeiten]"],["Frist",md("Innert einer Stunde melden")]],sections:[["Erkennen",[["Anzeichen.","Unbekannte Anmeldungen, verschl\xFCsselte Dateien, verd\xE4chtige E-Mails, verlorene Ger\xE4te."],["Im Zweifel.","Lieber einmal zu viel melden."]]],["Melden",[["An wen.","An die Meldestelle, per Telefon."],["Was.","Was ist passiert, wann, auf welchem Ger\xE4t, wer ist betroffen."],["Nicht.","Nichts l\xF6schen und nichts selbst reparieren."]]],["Eind\xE4mmen",[["Ger\xE4t.","Vom Netz trennen, aber nicht ausschalten."],["Zug\xE4nge.","Betroffene Konten sperren und Passw\xF6rter \xE4ndern."],["Spuren.","Bildschirmfotos und Zeitpunkte festhalten."]]],["Informieren",[["Intern.","Die Gesch\xE4ftsleitung entscheidet \xFCber die n\xE4chsten Schritte."],["Kunden.","Betroffene werden offen und rasch informiert."],["Beh\xF6rden.","Meldepflichten mit einer Fachperson pr\xFCfen."]]],["Wiederherstellen",[["Systeme.","Aus gepr\xFCften Sicherungen wiederherstellen."],["Freigabe.","Erst nach Kontrolle wieder in Betrieb nehmen."]]],["Nachbereiten",[["Auswertung.","Was ist passiert, was hat geholfen, was fehlt."],["Massnahmen.","Mit Termin und verantwortlicher Person festhalten."]]]]},bericht:{title:"Sicherheitsbericht",file:"Nox-Bericht-Arvenwerk",teaser:"So sieht ein Nox-Bericht aus.",word:"Bericht",name:"Sicherheitsbericht",fuer:"Arvenwerk AG",meta:[["Erstellt von",["Nox Security","noxsecure.com"]],["F\xFCr",["Arvenwerk AG","Gesch\xE4ftsleitung"]],[["Bericht","Stand","Gepr\xFCft"],["Sicherheit","Dezember 2026","arvenwerk.ch"]]],rows:[["Gesamtnote",md("B","74 von 100")],["Gepr\xFCft","1 Domain, 14 Hosts"],["Befunde",["1 dringend","3 pr\xFCfen","10 in Ordnung"]],["Wichtigster Schritt","Fernzugang aktualisieren"]],sections:[["Zusammenfassung",[["Gesamtnote.","B, 74 von 100 Punkten."],["St\xE4rken.","DNS und Reputation ohne Befund."],["Handlungsbedarf.","Ein veralteter Fernzugang sowie drei Punkte bei E-Mail und Verschl\xFCsselung."]]],["Befunde",[zM(["Befund","Host","Stufe"],[["Veraltete VPN-Software","vpn.arvenwerk.ch","Dringend"],["DMARC nicht durchgesetzt","arvenwerk.ch","Pr\xFCfen"],["TLS 1.0 noch aktiv","mail.arvenwerk.ch","Pr\xFCfen"],["HSTS fehlt","www.arvenwerk.ch","Pr\xFCfen"]],["44%","36%"])]],["Einordnung",[["Dringend.","Innert sieben Tagen beheben."],["Pr\xFCfen.","Innert 30 Tagen beurteilen und einplanen."],["In Ordnung.","Kein Handlungsbedarf."]]],["Noten",[`<div class="dp-pairs">${[["Web-Anwendung","B"],["Verschl\xFCsselung","C"],["Netzwerk","B"],["E-Mail","C"],["DNS","A"],["Reputation","A"]].map(([n,e])=>`<span>${n}</span><b>${e}</b>`).join("")}</div>`]],["N\xE4chste Schritte",[["1.","VPN-Software auf vpn.arvenwerk.ch aktualisieren."],["2.","DMARC auf \xABreject\xBB stellen."],["3.","TLS 1.0 auf dem Mailserver abschalten."],["4.","HSTS f\xFCr die Website aktivieren."]]],["Methode",[["Grundlage.","Nur \xF6ffentlich sichtbare Daten, ohne Zugriff auf Ihre Systeme."],["Hinweis.","Arvenwerk AG ist eine Demo-Firma; der Bericht zeigt Aufbau und Umfang eines Nox-Berichts."]]]]}},BM={offen:"Offen",ausgewogen:"Ausgewogen",streng:"Streng"};fd={},OM=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=()=>t(new Error("load")),document.head.appendChild(i)}),VM=n=>{let e=new Uint8Array(n),t="";for(let i=0;i<e.length;i+=32768)t+=String.fromCharCode.apply(null,e.subarray(i,i+32768));return btoa(t)},Sc=n=>(n.match(/[\d.]+/g)||[0,0,0]).slice(0,3).map(Number)});var ww={};function lw(){if(Ke.done)return`<div class="wrap"><div class="wz-q" style="margin-top:8px"><div class="eyebrow" style="justify-content:center;margin-bottom:16px">Ihre KI-Richtlinie</div><h2 class="h-m">Ihre Richtlinie ist bereit</h2><small>Haltung: ${o0[Ke.a.haltung][0]} \xB7 geschrieben aus Ihren acht Antworten</small></div><div class="dview" data-doc="policy"></div><div style="margin-top:22px">${tr("Vorlage, keine Rechtsberatung. Lassen Sie den Entwurf vor der Einf\xFChrung von einer Fachperson pr\xFCfen.")}</div></div>`;let n=$a[Ke.i],e=Ke.a[n.k],t=n.multi?e&&e.length:!!e,i=Ke.i===$a.length-1,r;if(n.cards)r=`<div class="wz-cards${t?" has":""}">${n.cards.map(([a,o,c])=>`<button type="button" class="wz-card${e===a?" on":""}" data-wz="opt" data-v="${a}">${rt(c)}<span>\u2192 ${o}</span></button>`).join("")}</div>`;else if(n.post){let a=l0();Ke.a.haltung||(Ke.a.haltung=a),r=`<div class="wz-post">${Object.entries(o0).map(([o,[c,l]])=>`<button type="button" class="wz-row${Ke.a.haltung===o?" on":""}" data-wz="opt" data-v="${o}"><b>${c}${o===a?' <span class="tag">Empfohlen</span>':""}</b><ul>${l.map(h=>`<li>${h}</li>`).join("")}</ul></button>`).join("")}</div>`}else r=`<div class="wz-rows${n.multi?" two":""}">${n.rows.map(([a,o,c])=>`<button type="button" class="wz-row${(n.multi?(e||[]).includes(a):e===a)?" on":""}" data-wz="opt" data-v="${a}"><span class="mk${n.multi?" box":""}">${n.multi?"":"\u2192"}</span><span>${o}${c?`<small>${c}</small>`:""}</span></button>`).join("")}</div>`;let s=n.post?`Wir empfehlen eine ${{offen:"offene",ausgewogen:"ausgewogene",streng:"strenge"}[l0()]} Haltung`:n.q;return`<div class="wrap"><div class="wz-top"><span>KI-Richtlinien-Paket</span><button class="wz-x" type="button" data-wz="close" aria-label="Schliessen">\u2715</button></div><div class="wz-meta"><span><b>Schritt ${Ke.i+1}</b> von 8</span><span>noch etwa ${Math.max(1,Math.ceil((8-Ke.i)*.4))} Min.</span></div><div class="wz-bar">${$a.map((a,o)=>`<i class="${o<=Ke.i?"on":""}"></i>`).join("")}</div><div class="wz-q"><h2 class="h-m">${s}</h2>${n.multi?"<small>Mehrfachauswahl m\xF6glich.</small>":""}</div>${r}<div class="wz-foot"><p class="wz-hint">${n.hint}</p><div class="wz-nav"><button class="btn btn--g" type="button" data-wz="back" aria-label="Zur\xFCck"${Ke.i?"":" disabled"}>\u2190</button><button class="btn btn--p" type="button" data-wz="next"${t||n.post?"":" disabled"}>${i?"Richtlinie erstellen":"Weiter"} ${Gt}</button></div></div></div>`}function cw(n){let e=n.dataset.doc,t=M0(e),i=gd(t),r=i.length;w0.set(e,[t,i]);let s=e==="policy"?`<label class="dv-org">Organisation<input type="text" data-org value="${ci(Ke.org||"")}" placeholder="Name Ihrer Organisation" maxlength="60" autocomplete="organization"></label>`:"",a=Ns?`<div class="dv-acts"><button class="btn btn--p" type="button" data-save="${e}">PDF herunterladen</button>${e==="policy"?'<button class="btn btn--g" type="button" data-wz="restart">Neu beginnen</button>':""}</div>`:"",o=`<form class="dv-lock" data-unlock novalidate>${Fn("lock")}<h3>${r>1?`Noch ${r-1} ${r===2?"Seite":"Seiten"} und das PDF`:"Als PDF herunterladen"}</h3><p>Gesch\xE4ftliche E-Mail angeben, dann sehen Sie alles und laden das PDF herunter.</p><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail"><button class="btn btn--p" type="submit">Freischalten</button><span class="hint">Nur eine E-Mail. Keine Telefonnummer, kein Passwort.</span></form>`;n.innerHTML=`<div class="dv-bar"><div><b>${t.title}</b><small>${r} ${r===1?"Seite":"Seiten"} \xB7 A4 \xB7 PDF</small></div>${s}${a}</div><p class="form-msg dv-msg" hidden></p><div class="dv-pages">${Ns?i.map(c=>vd(c)).join(""):vd(i[0])+o}</div><p class="note gate-note" hidden>Vorschau: Die E-Mail-Adresse wird noch nirgends gespeichert. Die Anbindung folgt mit dem Konto-System.</p>`}function Dc(n){bt("[data-doc]",n).forEach(cw),bt("[data-cover]",n).forEach(e=>{e.firstChild||(e.innerHTML=gd(M0(e.dataset.cover))[0])}),Xg(n)}function Ed(){let n=Re("#wz");n&&(n.innerHTML=lw(),n.classList.toggle("full",Ke.full&&!Ke.done),document.body.style.overflow=Ke.full&&!Ke.done?"hidden":"",Nc(n),Dc(n))}function hw(){if(Ke.full){Ke.full=!1,document.body.style.overflow="";let n=Re("#wz");n&&n.classList.remove("full")}}function zr(n){bt('a[href^="#"]',n).forEach(e=>{let t=Ri(e.getAttribute("href"));if(t=E0[t]||t,t==="start"||!Yn[t]||xt(t))return;let i=T0[t];if(i&&xt(i[0])){e.setAttribute("href","#"+i[0]),e.innerHTML=e.innerHTML.replace(/Demo buchen|Demo anfragen|Lieber eine Demo/,i[1]);return}let r=Ai(t),s=e.matches(".rcard, .tcard, .iitem, .cell");if(s&&!r&&!e.matches(".cell")){e.remove();return}if(!s&&e.matches(".more, .btn, .ulink")){e.remove();return}let a=document.createElement(s?"div":"span");if(a.className=e.className+" off"+(r?" soon":""),a.innerHTML=e.innerHTML,bt(".more",a).forEach(o=>o.remove()),r){let o=Re(".tag",a),c=Re("b",a);o?o.textContent="Bald":(e.matches(".iitem")&&c?c:a).insertAdjacentHTML("beforeend",' <span class="tag">Bald</span>')}e.replaceWith(a)})}function kc(n,e=!0){if(n=E0[n]||n,n!=="start"&&!Yn[n]&&(n="start"),n!=="start"&&!xt(n)&&(n=fw(n)),n===Cc){e&&scrollTo({top:0,behavior:Za?"auto":"smooth"});return}Cc=n,Ic=performance.now()+800,(Ur||Fr.classList.contains("show"))&&Ci();let t=n==="start"?Lc:c0.querySelector(`[data-page="${n}"]`);if(t||(t=document.createElement("div"),t.dataset.page=n,t.innerHTML=GM(Yn[n](),n),zr(t),c0.appendChild(t)),bt("[data-page]").forEach(i=>i.hidden=i!==t),Ad.hidden=uw.has(n),Nc(t),hw(),n==="ki-richtlinie"?Ed():Dc(t),bt(".nav-links>*").forEach(i=>i.classList.toggle("cur",i.dataset.menu?Un[n]===i.dataset.menu:i.getAttribute("href")==="#"+n)),Ec){let i=Re('select[name="plan"]',t);i&&(i.value=Ec),Ec=""}if(Va){let i=Re("[data-scanbox]",t),r=Re('input[name="domain"]',t);i?k0(i,P0(Va),i.dataset.focus||"",n):r&&(r.value=Va,r.form&&"steps"in r.form.dataset&&C0(r.form)),Va=""}e&&scrollTo(0,0),Td(t),Td(Ad)}function R0(n){Ci();try{Ri(location.hash)!==n&&history.pushState(null,"","#"+n)}catch{}kc(n)}function C0(n){let e=Re('[data-step="1"]',n),t=Re('[data-step="2"]',n),i=(Re("input",e).value||"").trim().replace(/^https?:\/\//,"").replace(/\/.*$/,"");i&&(e.hidden=!0,t.hidden=!1,Nd(n,2),Re("[data-sum]",t).textContent=i,Re("input",t).focus({preventScroll:!0}))}async function k0(n,e,t,i){n.dataset.domain=e,n.innerHTML=`<div class="sc-card" aria-live="polite">${Ac(e,t)}<ol class="sc-steps">${mw.map(([,l])=>`<li><i></i>${l}</li>`).join("")}</ol></div>`;let r=bt(".sc-steps li",n),s=null,a=null,o=D0({action:"scan",domain:e}).then(l=>s=l).catch(l=>a=l);for(let l=0;l<r.length;l++){r[l].classList.add("run");let h=l===r.length-1,u=performance.now();for(;!(s||a)&&(h||performance.now()-u<650);)await u0(60);if(h||await u0(s||a?220:0),a)break;r[l].classList.remove("run"),r[l].classList.add("done")}if(await o,a){n.innerHTML=`<div class="sc-card">${Ac(e,t)}<p class="sc-err">${ci(a.message)}</p><button class="btn btn--g" type="button" data-scan-again>Andere Domain pr\xFCfen</button></div>`;return}let c=N0(s.checks,t);n.innerHTML=`<div class="sc-card">${Ac(s.domain,t)}${L0(s)}
    <div class="sc-list sc-locked">${c.map(l=>`<div class="sc-row ${l.status}"><span class="sc-st">${I0[l.status]}</span><b>${l.name}</b><p>Ergebnis, Erkl\xE4rung und Massnahme</p></div>`).join("")}</div>
    <form class="sc-unlock" novalidate data-scan-unlock data-id="${s.id}" data-source="${i}"><h3>Vollst\xE4ndiges Ergebnis ansehen</h3><p>Geben Sie Ihre E-Mail an: Sie sehen jeden Befund mit Erkl\xE4rung und Massnahme sofort hier und erhalten das Ergebnis zus\xE4tzlich per E-Mail.</p><div class="capture"><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="E-Mail"><button class="btn btn--p" type="submit">Ergebnis anzeigen ${Gt}</button></div><span class="hint">Nur eine E-Mail, kein Konto. Mehr in der <a class="ulink" href="#datenschutz">Datenschutzerkl\xE4rung</a>.</span></form></div>`,Re(".ring",n)?.scrollIntoView({block:"center",behavior:Za?"auto":"smooth"})}async function vw(n){let e=n.closest("[data-scanbox]"),t=Re("button",n),i=n.email.value.trim();t.disabled=!0,t.innerHTML="Wird geladen \u2026";try{let r=await D0({action:"unlock",id:n.dataset.id,email:i,source:n.dataset.source});Ns=!0;try{localStorage.setItem("nox-lead","1")}catch{}Nc();let s=n.dataset.source==="mail-check"?"mail":"";e.innerHTML=`<div class="sc-card">${Ac(r.domain,s)}${L0(r)}
      <p class="sc-sent">${r.emailed?`Das Ergebnis ist auch unterwegs an <b>${ci(i)}</b>.`:"Das Ergebnis steht hier. Den Versand per E-Mail holen wir nach, sobald er eingerichtet ist."}</p>
      <div class="sc-list">${N0(r.checks,s).map(a=>`<details class="sc-row ${a.status}"${a.status==="fail"?" open":""}><summary><span class="sc-st">${I0[a.status]}</span><b>${ci(a.name)}</b><p>${ci(a.found)}</p></summary><div class="sc-more"><p><span>Warum es z\xE4hlt</span>${ci(a.why)}</p>${a.status==="ok"?"":`<p><span>Massnahme</span>${ci(a.fix)}</p>`}</div></details>`).join("")}</div>
      <div class="sc-foot"><button class="btn btn--g" type="button" data-scan-again>Andere Domain pr\xFCfen</button><a class="btn btn--p" href="#anfrage" data-plan="report">Vollbericht anfragen ${Gt}</a></div>
      <p class="sc-note">Der Schnell-Check pr\xFCft DNS, E-Mail-Schutz sowie HTTPS und Header der Startseite. Der Vollbericht geht tiefer: alle Hosts, offene Dienste, Zertifikate und bekannte Schwachstellen.</p></div>`}catch(r){t.disabled=!1,t.innerHTML=`Ergebnis anzeigen ${Gt}`;let s=Re(".sc-err",n);s||(n.insertAdjacentHTML("beforeend",'<p class="sc-err"></p>'),s=Re(".sc-err",n)),s.textContent=r.message}}function d0(n){if(Ur===n)return;Ur=n,F0(),Ps.innerHTML=Sw[n](),zr(Ps),Ps.classList.remove("fadein"),Ps.offsetWidth,Ps.classList.add("fadein"),nr.classList.add("show"),nr.setAttribute("aria-hidden","false"),kd.classList.add("show"),Mn.classList.add("open");let e=innerHeight-Mn.getBoundingClientRect().bottom,t=Ps.offsetHeight;nr.classList.toggle("tall",t>e),nr.style.height=Math.min(t,e)+"px",bt("[data-menu]",Mn).forEach(i=>{let r=i.dataset.menu===n;i.classList.toggle("on",r),i.setAttribute("aria-expanded",r)})}function Ci(){Ur=null,nr.style.height="0px",nr.classList.remove("show","tall"),nr.setAttribute("aria-hidden","true"),kd.classList.remove("show"),Fr.classList.remove("show"),Mn.classList.remove("open"),Cd.setAttribute("aria-expanded","false"),document.body.style.overflow="",bt("[data-menu]",Mn).forEach(n=>{n.classList.remove("on"),n.setAttribute("aria-expanded","false")})}function Ud(n,e){let t=Ba[n];bt(".tab",Ka).forEach(i=>{let r=i.dataset.tab===n;i.setAttribute("aria-selected",r),i.tabIndex=r?0:-1,r&&e&&i.focus()}),f0.innerHTML=`<div class="tabpanel fadein"><div class="txt"><h2 class="h-m">${t.h}</h2><p>${t.tag}</p><a class="btn btn--p" href="#${t.id}">${t.name} ansehen ${Gt}</a></div><div class="shot">${Jt(t.id)}${hn(t.id)}</div></div>`,zr(f0)}function Fc(n,e){Ha=(n+Pc.length)%Pc.length,bt(".acc-card",Ya).forEach((t,i)=>t.classList.toggle("on",i===Ha)),bt("button",zd).forEach((t,i)=>{t.classList.remove("on"),i===Ha&&(t.offsetWidth,t.classList.add("on"))}),clearTimeout(Id),!Za&&Pd&&innerWidth>760&&(Id=setTimeout(()=>Fc(Ha+1),e?12e3:7e3))}var Re,bt,Za,Fn,Gt,HM,kn,rt,Tc,jg,ir,Xa,Jt,GM,Ba,WM,Zn,$M,p0,Rc,XM,m0,g0,qM,_d,KM,hn,it,De,Pt,wc,ne,Ds,tr,v0,Ga,Oa,ZM,Jg,Nr,Ls,qa,kr,hi,Qg,YM,Wa,e0,Is,t0,jM,JM,wd,n0,QM,ew,tw,i0,nw,iw,_0,b0,rw,x0,r0,s0,bd,sw,xd,yd,a0,aw,ow,Sd,y0,S0,Yn,$a,o0,Ke,l0,M0,w0,E0,uw,Un,c0,Lc,Ad,Cc,Va,Ec,Ns,Nc,A0,Td,dw,T0,fw,Ri,Nd,pw,mw,I0,h0,u0,P0,D0,Ac,gw,L0,N0,Rd,Mn,nr,Ps,kd,Fr,Cd,_w,bw,Fa,Mc,Ua,Fd,xw,yw,Sw,Ur,Md,Ic,F0,za,Ti,er,Lr,Ka,f0,Ya,zd,Pc,Ha,Id,Pd,Dd,Ld,Mw,U0=xe(()=>{Tg();Cg();Lg();Fg();Yg();document.head.insertAdjacentHTML("beforeend",`<style>${Wg}</style>`);Re=(n,e=document)=>e.querySelector(n),bt=(n,e=document)=>[...e.querySelectorAll(n)],Za=matchMedia("(prefers-reduced-motion: reduce)").matches,Fn=Dg,Gt='<span class="ar">\u2192</span>',HM='<svg viewBox="0 0 97.7 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M65.3 0.0L61.0 16.0L21.2 26.6L0.0 75.0L15.9 70.8L45.1 99.9L97.6 94.1L86.0 82.4L96.6 42.5ZM61.1 15.9L73.6 33.0L67.2 56.9L85.9 82.5L65.0 84.8L47.5 67.3L15.9 70.7L24.5 51.4L48.3 45.0Z"/></svg>',kn=(n,e)=>`<a class="more" href="#${n}">${e} ${Gt}</a>`,rt=(n,e="",t=!1)=>`<div class="ph photo${t?" dk":""}"><img src="img/${n}.jpg" alt="${e}" loading="lazy" decoding="async"></div>`,Tc=["servers","cables","laptop","desk","binders","library","boardroom","report","vault","towers","devs","valley","corridor","stairs","rain","switch","antenna","pier","tunnel","notebook","archive","atrium","lake"],jg=["office1","office2","atrium","corridor","lake","valley","alps","rain","stairs","pier"],ir=n=>{let e=7;for(let t of String(n))e=e*31+t.charCodeAt(0)>>>0;return e},Xa=(n,e=0)=>Tc[(ir(n)+e*5)%Tc.length],Jt=n=>rt(jg[ir(n)%jg.length]),GM=(n,e)=>{let t=new Set,i=0;return n.replace(/<img src="img\/([a-z0-9]+)\.jpg" alt="[^"]*"/g,(r,s)=>{if(!t.has(s))return t.add(s),r;let a=s;for(;t.has(a)&&i<80;)a=Tc[(ir(e)+i++*7)%Tc.length];return t.add(a),`<img src="img/${a}.jpg" alt=""`})},Ba=Object.fromEntries(Ht.map(n=>[n.id,n])),WM=Object.fromEntries(li.map(n=>[n.id,n])),Zn={};Ht.forEach(n=>n.subs.forEach(e=>Zn[e[0]]={p:n,f:e}));$M=Object.fromEntries(Ei.map(n=>[n[0],n])),p0=n=>Ba[n]?[Ba[n].icon,Ba[n].h,Ba[n].tag,n]:Zn[n]?[Zn[n].p.icon,Zn[n].f[1],Zn[n].f[3],n]:null,Rc=(n,e,t=74)=>`<div class="ring" style="width:${t}px;height:${t}px;font-size:${t*.38}px"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" fill="none" stroke="#ececea" stroke-width="3"/><circle cx="18" cy="18" r="16" fill="none" stroke="#0b0d0e" stroke-width="3" stroke-dasharray="${n} 100" pathLength="100"/></svg>${e}</div>`,XM=[["Netzwerk",88],["Web-Anwendung",74],["E-Mail",61,"var(--warn)"],["DNS",92],["Verschl\xFCsselung",85],["Reputation",96]],m0=()=>`<div class="rows">${XM.map(([n,e,t])=>`<div class="row"><span>${n}</span><i style="--v:${e}%${t?`;--c:${t}`:""}"></i><b>${e}</b></div>`).join("")}</div>`,g0=[["h","HOCH","Veralteter VPN-Dienst erreichbar","vpn.arvenwerk.ch \xB7 bekannte Schwachstelle in der erkannten Version. Behebung: Update einspielen, Zugang einschr\xE4nken."],["m","MITTEL","DMARC-Richtlinie nicht durchgesetzt","arvenwerk.ch \xB7 Richtlinie steht auf \xABnone\xBB. Behebung: schrittweise auf \xABquarantine\xBB, dann \xABreject\xBB."],["m","MITTEL","TLS 1.0 noch aktiv","mail.arvenwerk.ch \xB7 veraltetes Protokoll wird angeboten. Behebung: TLS 1.0 und 1.1 abschalten."],["l","TIEF","security.txt fehlt","www.arvenwerk.ch \xB7 keine Kontaktstelle f\xFCr Sicherheitsmeldungen hinterlegt."]],qM=[["m","MITTEL","Admin-Oberfl\xE4che \xF6ffentlich erreichbar","alt.arvenwerk.ch \xB7 Anmeldeseite der Verwaltung ohne Zugriffsbeschr\xE4nkung. Behebung: nur aus dem Firmennetz zulassen."],["m","MITTEL","Veraltete CMS-Version","alt.arvenwerk.ch \xB7 erkannte Version erh\xE4lt keine Sicherheitsupdates mehr. Behebung: aktualisieren oder abschalten."],["m","MITTEL","Zertifikat l\xE4uft in 14 Tagen ab","shop.arvenwerk.ch \xB7 keine automatische Erneuerung erkennbar. Behebung: Erneuerung einrichten."],["l","TIEF","HSTS nicht gesetzt","www.arvenwerk.ch \xB7 Browser werden nicht auf verschl\xFCsselte Verbindungen festgelegt."],["l","TIEF","DNSSEC nicht aktiviert","arvenwerk.ch \xB7 DNS-Antworten sind nicht signiert."],["l","TIEF","Server-Version im Header sichtbar","api.arvenwerk.ch \xB7 erleichtert die gezielte Suche nach Schwachstellen."],["l","TIEF","SPF-Eintrag zu weit gefasst","arvenwerk.ch \xB7 der Eintrag erlaubt mehr Absender als n\xF6tig."]],_d=(n,e)=>`<table class="mt"><tr>${n.map(t=>`<th>${t}</th>`).join("")}</tr>${e.map(t=>`<tr>${t.map(i=>`<td>${Array.isArray(i)?`<i class="dot" style="--c:var(--${i[0]})"></i>${i[1]}`:i}</td>`).join("")}</tr>`).join("")}</table>`,KM={rating:()=>`<h5>Sicherheits-Zusammenfassung</h5><div class="mcard grade">${Rc(81,"B")}<div><b>812 <span style="color:var(--soft);font-weight:400">/ 1000</span></b><small>arvenwerk.ch \xB7 6 Kategorien</small></div></div><div class="mcard"><h6>Teilnoten nach Kategorie</h6>${m0()}</div>`,surface:()=>`<h5>Inventar \xB7 14 Hosts</h5><div class="mcard">${_d(["Host","Typ","Befunde","Status"],[["www.arvenwerk.ch","Web",2,["ok","in Ordnung"]],["mail.arvenwerk.ch","Mail",1,["warn","pr\xFCfen"]],["vpn.arvenwerk.ch","Fernzugang",3,["accent","dringend"]],["alt.arvenwerk.ch","Web",5,["accent","vergessen?"]],["shop.arvenwerk.ch","Web",0,["ok","in Ordnung"]],["api.arvenwerk.ch","API",1,["warn","pr\xFCfen"]],["beispie1-ag.ch","Nachahmung",1,["accent","Marke"]]])}</div>`,vendor:()=>`<h5>Lieferanten nach Bedeutung</h5><div class="mcard"><h6>Note \xD7 Bedeutung f\xFCrs Gesch\xE4ft \xB7 29 Lieferanten</h6><div class="heat"><span class="h"></span><span class="h">KRITISCH</span><span class="h">WICHTIG</span><span class="h">STANDARD</span>${[["A",1,3,6,"rgba(31,157,87,.16)"],["B",2,4,5,"rgba(31,157,87,.08)"],["C",0,3,2,"rgba(224,161,27,.16)"],["D",1,0,1,"rgba(229,56,59,.14)"],["F",1,0,0,"rgba(229,56,59,.3)"]].map(([n,e,t,i,r])=>`<em>Note ${n}</em>${[e,t,i].map(s=>`<span style="background:${s?r:"var(--bg2)"}">${s||"\u2013"}</span>`).join("")}`).join("")}</div></div><div class="ev"><time>Heute</time><span><b>Zahlungsdienstleister</b> \xB7 Note D bei Bedeutung \xABkritisch\xBB</span></div>`,monitor:()=>'<h5>Verlauf \xB7 90 Tage</h5><div class="mcard"><h6>Punktzahl arvenwerk.ch</h6><svg class="spark" viewBox="0 0 300 84" preserveAspectRatio="none"><path d="M0 60 L30 58 60 62 90 44 120 46 150 40 165 66 180 64 210 38 240 30 270 26 300 22 V84 H0Z" fill="rgba(11,13,14,.05)"/><path d="M0 60 L30 58 60 62 90 44 120 46 150 40 165 66 180 64 210 38 240 30 270 26 300 22" fill="none" stroke="#0b0d0e" stroke-width="1.5" vector-effect="non-scaling-stroke"/><circle cx="165" cy="66" r="3.5" fill="#e5383b"/></svg></div><div><div class="ev"><time>Heute</time><span>Zertifikat von <b>shop.</b> l\xE4uft in 14 Tagen ab</span></div><div class="ev"><time>Gestern</time><span>Neuer Host entdeckt: <b>stage.arvenwerk.ch</b></span></div><div class="ev"><time>\u221231 T.</time><span style="color:var(--accent)">Note von B auf C gefallen</span></div></div>',report:()=>`<h5>Vollbericht \xB7 11 Befunde</h5><div class="mcard">${g0.map(([n,e,t])=>`<div class="ev" style="align-items:center"><span class="sev ${n}">${e}</span><span>${t}</span></div>`).join("")}</div><div class="mcard"><h6>N\xE4chster Schritt</h6><span style="color:var(--muted)">VPN-Dienst aktualisieren und Zugang auf bekannte Adressen beschr\xE4nken.</span></div>`,people:()=>`<h5>Genutzte KI-Dienste \xB7 14 erkannt</h5><div class="mcard">${_d(["Dienst","Nutzer","Daten","Status"],[["KI-Chat (privates Konto)",38,"Kundendaten m\xF6glich",["accent","nicht freigegeben"]],["Code-Assistent",12,"Quellcode",["ok","freigegeben"]],["\xDCbersetzer-Erweiterung",21,"Dokumente",["warn","geduldet"]],["Transkriptions-App",6,"Gespr\xE4che",["accent","nicht freigegeben"]],["Bildgenerator",9,"keine",["ok","freigegeben"]]])}</div><div class="ev"><time>Heute</time><span>Hinweis an <b>38 Mitarbeitende</b>: freigegebene Alternative nutzen</span></div>`,trust:()=>`<h5>Trust Center \xB7 arvenwerk.ch</h5><div class="mcard grade">${Rc(81,"B",60)}<div><b>812 <span style="color:var(--soft);font-weight:400">/ 1000</span></b><small>Aussenansicht, t\xE4glich gepr\xFCft</small></div></div><div class="mcard">${_d(["Nachweis","G\xFCltig bis","Zugang"],[["Sicherheitsrichtlinie","laufend",["ok","\xF6ffentlich"]],["Testbericht 2026","11.2027",["warn","auf Anfrage"]],["Unterauftragnehmer-Liste","laufend",["ok","\xF6ffentlich"]],["Notfallplan","06.2027",["accent","mit NDA"]]])}</div><div class="ev"><time>Heute</time><span>Fragebogen eines <b>Grosskunden</b>: 84 von 96 Antworten vorgeschlagen</span></div>`,flow:()=>`<h5>Regeln \xB7 6 aktiv</h5><div class="mcard">${[["h","HOCH","Befund \u2192 Ticket an IT-Betrieb, Frist 3 Tage"],["m","MITTEL","Befund \u2192 Ticket, Frist 14 Tage"],["l","TIEF","Befund \u2192 Sammelbericht am Monatsende"]].map(([n,e,t])=>`<div class="ev" style="align-items:center"><span class="sev ${n}">${e}</span><span>${t}</span></div>`).join("")}</div><div class="mcard"><h6>Diese Woche</h6><div class="rows"><div class="row"><span>Zugewiesen</span><i style="--v:100%"></i><b>23</b></div><div class="row"><span>Behoben</span><i style="--v:74%;--c:var(--ok)"></i><b>17</b></div><div class="row"><span>Nachgepr\xFCft</span><i style="--v:65%;--c:var(--ok)"></i><b>15</b></div></div></div>`},hn=n=>`<div class="mock"><div class="mock-rail">${HM.replace("<svg",'<svg class="ic lg"')}${Ht.map(e=>Fn(e.icon,"ic"+(e.id===n?" act":""))).join("")}</div><div class="mock-main"><div class="mock-top">Arvenwerk AG <small>arvenwerk.ch</small></div><div class="mock-body">${KM[n]()}</div></div></div>`,it=({crumb:n,icon:e,eyebrow:t,kicker:i,h1:r,h1s:s,desc:a,acts:o=[["check","Kostenlos pr\xFCfen","p"],["demo","Demo buchen","g"]],pic:c,split:l,left:h,form:u=""})=>`
${n?`<div class="subbar"><div class="wrap">${n.map(d=>Array.isArray(d)?`<a href="#${d[0]}">${d[1]}</a><span>\u203A</span>`:`<b>${d}</b>`).join("")}<a class="more" href="#methodik">Methodik ${Gt}</a></div></div>`:""}
<section class="phero${l?" phs":""}${h?" phl":""}"><div class="wrap"><div class="phead">
  ${t?`<div class="pk">${e?Fn(e):'<i class="sq"></i>'}<b>${t}</b>${i?`<span>${i}</span>`:""}</div>`:""}
  <h1 class="h-l">${r}${s?` <span class="serif">${s}</span>`:""}</h1>${a?`<p class="lead">${a}</p>`:""}${u}
  ${o.length?`<div class="acts">${o.map(([d,f,g])=>`<a class="btn btn--${g}" href="#${d}">${f}</a>`).join("")}</div>`:""}
</div>${c?`<div class="pmedia reveal">${c}</div>`:""}</div></section>`,De=(n,e,t="")=>`<div class="shead reveal"><div><div class="eyebrow">${n}</div><h2 class="h-m">${e}</h2></div>${t?`<p>${t}</p>`:"<span></span>"}</div>`,Pt=(n,e=3)=>`<div class="grid3${e===2?" c2":e===4?" c4":""} reveal">${n.map(([t,i,r,s,a])=>`<${s?`a href="#${s}"`:"div"} class="cell">${Fn(t)}<h3>${i}</h3><p>${r}</p>${s?`<span class="more">${a||"Mehr erfahren"} ${Gt}</span>`:""}</${s?"a":"div"}>`).join("")}</div>`,wc=n=>`<div class="faq reveal">${n.map(([e,t])=>`<details><summary>${e}</summary><p>${t}</p></details>`).join("")}</div>`,ne=(n,e="sec")=>`<section class="${e}"><div class="wrap">${n}</div></section>`,Ds=n=>`<div class="adv-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${n.map((e,t)=>`<div class="reveal" style="--d:${t*.08}s"><h3><span>0${t+1}</span></h3><p style="font-size:17px;color:var(--ink)">${e}</p></div>`).join("")}</div>`,tr=n=>`<p class="note">${n}</p>`,v0=n=>`<ul>${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,Ga='<p class="form-msg" hidden>Vorschau: Dieses Formular ist noch nicht angebunden. Es wurde nichts gesendet.</p>',Oa=(n="Gesch\xE4ftliche E-Mail")=>`<label>${n}<input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required></label>`,ZM='<label>Domain<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required></label>',Jg=(n,e,t,i)=>`<div class="gate locked" data-gate><div class="gate-in" inert>${i}</div><form class="gate-card" data-unlock novalidate>${Fn("lock")}<h3>${n}</h3><p>${e}</p><input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail"><button class="btn btn--p" type="submit">${t}</button><span class="hint">Nur eine E-Mail. Keine Telefonnummer, kein Passwort.</span></form></div><p class="note gate-note" hidden>Vorschau: Die E-Mail-Adresse wird noch nirgends gespeichert. Die Anbindung folgt mit dem Konto-System.</p>`,Nr=()=>Re(".strip",Lc).outerHTML.replace(' id="marq"',""),Ls=(n,e)=>`<div class="bcards">${n.map(([t,i,r],s)=>`<div class="bcard reveal" style="--d:${s*.08}s"><div class="bpic">${rt(Xa(e,s))}<span class="chip">${Fn(t)}${i}</span></div><h3>${i}</h3><p>${r}</p></div>`).join("")}</div>`,qa=n=>{let e=WM[n];return`<div class="scn reveal"><div class="scn-l">${rt(e.photo,"",!0)}<b>${e.name}</b></div><div class="scn-r"><p>${e.card}</p><div class="scn-f"><div><b>Anwendungsfall</b><span>${e.name}</span></div>${kn(e.id,"L\xF6sung ansehen")}</div></div></div>`},kr=(n,e,t,i,r)=>`<div class="caprow reveal"><div><h2 class="h-m">${n}${e?` <span>${e}</span>`:""}</h2>${t}${i}</div><div class="cappic">${r}</div></div>`,hi=n=>`<div class="rcards">${n.map(([e,t,i,r,s],a)=>`<a class="rcard reveal" style="--d:${a%3*.08}s" href="#${e}"><div class="rpic">${rt(r)}</div><span class="tag">${t}</span><h3>${i}</h3><span class="more">${s||"\xD6ffnen"} ${Gt}</span></a>`).join("")}</div>`,Qg=[["methodik","Methodik","So entsteht eine Note: Skala, Kategorien, Pr\xFCftiefe.","binders"],["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],["vorlagen","Vorlagen","NDA, Fragebogen und Meldeplan zum Herunterladen.","notebook"],["ki-richtlinie","Generator","In acht Fragen zur eigenen KI-Richtlinie.","laptop"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","library"],["leitfaden","Leitfaden","Ein Lieferanten-Programm Schritt f\xFCr Schritt aufbauen.","archive"],["check","Kostenlos","Die Sofort-Sicherheitsnote f\xFCr Ihre Domain.","switch"]],YM=(n="")=>hi([0,1,2].map(e=>Qg[(ir(n)+e*2)%Qg.length])),Wa=(n="")=>ne(De("Ressourcen",["Mehr dazu","Zum Weiterlesen","Als N\xE4chstes","Passend dazu"][ir(n)%4])+YM(n),"sec rule"),e0=[["Stufe 1","\xD6ffentliche Quellen","DNS-Eintr\xE4ge, Zertifikats-Protokolle und andere frei zug\xE4ngliche Verzeichnisse. Es wird keine Anfrage an Ihre Systeme gestellt.","Ohne Freigabe"],["Stufe 2","Passive Pr\xFCfung","Gew\xF6hnliche Anfragen, wie sie auch ein Browser oder ein Mail-Server stellt. Grundlage der Gratis-Note.","Ohne Freigabe"],["Stufe 3","Aktive Erkennung","Gezielte Suche nach erreichbaren Diensten und bekannten Schwachstellen. Erst nach Verifizierung der Domain.","Nach Verifizierung"],["Stufe 4","Best\xE4tigung","Ein Verdacht wird belegt, ohne die L\xFCcke auszunutzen und ohne Daten abzurufen. Nur mit signierter Freigabe.","Signierte Freigabe"],["Stufe 5","Begleitete Pr\xFCfung","Vertiefte Pr\xFCfung zusammen mit Spezialistinnen und Spezialisten, nach Vertrag und in einem festen Zeitfenster.","Vertrag"]],Is=n=>`<dl class="dl reveal">${n.map(([e,t,i,r])=>`<div><dt>${r?`<span class="mono" style="display:block;margin-bottom:4px">${r}</span>`:""}${e}</dt><dd>${t}</dd>${i?`<span class="tag">${i}</span>`:"<span></span>"}</div>`).join("")}</dl>`,t0=()=>`<div class="scale reveal">${[["A","900\u20131000","Sehr gut"],["B","800\u2013899","Gut"],["C","700\u2013799","Befriedigend"],["D","600\u2013699","Schwach"],["E","500\u2013599","Kritisch"],["F","0\u2013499","Akut"]].map(([n,e,t])=>`<div><b>${n}</b><span>${e}</span><small>${t}</small></div>`).join("")}</div>`,jM=tr("Diese Seite ist eine Einordnung und keine Rechtsberatung. Welche Pflichten f\xFCr Ihr Unternehmen gelten, kl\xE4rt eine Fachperson."),JM=n=>it({crumb:[["plattform","Plattform"],n.h],icon:n.icon,eyebrow:n.name,kicker:n.subs.slice(0,3).map(e=>e[1]).join(" \xB7 "),h1:n.h1,h1s:n.h1s,desc:n.desc,pic:Jt(n.id)+hn(n.id)})+Nr()+ne(De("Vorteile",`Drei Gr\xFCnde f\xFCr ${n.name}`,n.tag)+Ls(n.feats,n.id),"sec")+ne(qa(n.scn),"")+ne('<div class="eyebrow reveal">Funktionen</div>'+n.subs.map((e,t)=>kr(`${e[1]}.`,e[2],`<p>${e[3]}</p>`,kn(e[0],"Mehr erfahren"),t%2?rt(Xa(e[0])):Jt(e[0])+hn(e[0]==="monitor"?"monitor":n.id))).join(""),"sec")+ne(De("So l\xE4uft es ab",`So startet ${n.name}`)+Ds(n.steps),"sec rule")+Wa(n.id)+ne(De("H\xE4ufige Fragen",`Fragen zu ${n.name}`)+wc(n.faq),"sec rule"),wd=["check","search","clock"],n0=["search","report","check","clock","layers","flag","shield","bell","monitor","users","lock"],QM=({p:n,f:e})=>{let t=Object.keys(Zn).indexOf(e[0])%3,i=hn(e[0]==="monitor"?"monitor":n.id),r=it({crumb:[["plattform","Plattform"],[n.id,n.h],e[1]],icon:n.icon,eyebrow:n.name,kicker:e[1],h1:e[1],h1s:e[2],desc:e[3],split:t===1,pic:t===1||t===2?rt(Xa(e[0],4)):Jt(e[0])+i}),s=ne(t===0?De("Was Sie davon haben",`${e[1]} in drei Punkten`)+Ls(e[4].map((a,o)=>[wd[o],a,""]),e[0]):t===1?`<div class="nsplit reveal"><div class="npic">${Jt(e[0])}${i}</div><div><div class="eyebrow">Im Alltag</div><ol class="nlist">${e[4].map((a,o)=>`<li><span>0${o+1}</span>${a}</li>`).join("")}</ol></div></div>`:De("Auf einen Blick",`Das leistet ${e[1]}`)+Pt(e[4].map((a,o)=>[wd[o],a,""])),"sec");return r+(t===1?"":Nr())+s+(t===0?ne(De("Ablauf",`Mit ${n.name} in drei Schritten`)+Ds(n.steps),"sec rule"):t===2?ne(qa(n.scn),""):"")+ne(De(`Mehr in ${n.name}`,[`Was ${n.name} sonst noch kann`,`Weitere Funktionen von ${n.name}`,`Auch in ${n.name}`][t])+Pt(n.subs.filter(a=>a[0]!==e[0]&&xt(a[0])).slice(0,6).map(a=>[n0[Object.keys(Zn).indexOf(a[0])%n0.length],a[1],a[2],a[0]])),"sec rule")},ew=n=>it({crumb:[["loesungen","L\xF6sungen"],n.name],eyebrow:n.name,kicker:"Branche",h1:n.h1,h1s:n.h1s,desc:n.desc,pic:rt(n.photo,n.name)})+Nr()+ne(De("Ausgangslage",`${n.name}: wo es hakt`)+Ls(n.pains,n.id),"sec")+ne(qa(n.id),"")+ne('<div class="eyebrow reveal">So hilft Nox</div>'+kr("So hilft Nox",`im Bereich ${n.name}.`,v0(n.helps),kn("beispielbericht","Bericht-Vorschau ansehen"),Jt(n.id)+hn(n.rel[0])),"sec")+ne(De("Passende Module",`Der Einstieg f\xFCr ${n.name}`)+Pt(n.rel.map(p0)),"sec rule")+Wa(n.id),tw=([n,e,t,i,r])=>it({crumb:[["ressourcen","Ressourcen"],"Compliance",e],eyebrow:"Compliance",kicker:t,h1:e,h1s:ir(n)%2?"und was Nox dazu beitr\xE4gt.":"und wo Nox Arbeit abnimmt.",desc:i,split:ir(n)%3===0,pic:rt(["binders","archive","library","notebook","report","desk"][ir(n)%6],"")})+ne(De("So hilft Nox",`Drei Beitr\xE4ge zu ${e}`)+Pt(r.map((s,a)=>[["report","search","shield"][a],s,""]))+`<div style="margin-top:28px">${jM}</div>`,"sec")+ne('<div class="eyebrow reveal">Im Produkt</div>'+kr(`${e} belegen,`,"nicht nur ausf\xFCllen.","<p>Frageb\xF6gen, Nachweise und Befunde liegen an einem Ort. So l\xE4sst sich zeigen, was bereits erf\xFCllt ist und wo noch etwas fehlt.</p>",kn("fragebogen","Fragebogen-Automatisierung"),Jt(n)+hn("vendor")),"sec")+ne(De("Passende Funktionen",`Damit arbeiten Sie bei ${e}`)+Pt(["fragebogen","sicherheitsprofil","programm"].map(p0)),"sec rule")+ne(De("Weitere Rahmenwerke",`Neben ${e}`)+Pt(Ji.filter(s=>s[0]!==n&&xt(s[0])).slice(0,8).map(s=>["flag",s[1],s[2],s[0]]),4),"sec rule"),i0=(n,e,t="")=>{let i='<input type="email" name="email" placeholder="name@firma.ch" autocomplete="email" required aria-label="Gesch\xE4ftliche E-Mail">';return n==="email"?`<form class="pform${t}" novalidate><div class="capture">${i}<button class="btn btn--p" type="submit">${e} ${Gt}</button></div><span class="hint">Kostenlos. Nur eine E-Mail n\xF6tig.</span>${Ga}</form>`:n!=="search"&&t===""?`<div class="scanbox" data-scanbox data-btn="${e}">${Rd(e)}</div>`:n!=="search"?Rd(e).replace('class="pform"',`class="pform${t}"`):`<form class="pform${t}" novalidate data-steps><div class="fstep" data-step="1"><div class="capture">${n==="search"?'<input type="text" name="q" placeholder="Anbieter oder Domain" required aria-label="Anbieter oder Domain">':'<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required aria-label="Domain">'}<button class="btn btn--p" type="submit">${e} ${Gt}</button></div><span class="hint">Kostenlos. Gepr\xFCft werden nur \xF6ffentlich sichtbare Daten.</span></div><div class="fstep" data-step="2" hidden><span class="psum">Schritt 2 von 2 \xB7 <b data-sum></b> \xB7 <button class="flink" type="button" data-stepback>\xE4ndern</button></span><div class="capture">${i}<button class="btn btn--p" type="submit">Ergebnis anfordern ${Gt}</button></div><span class="hint">Wohin d\xFCrfen wir das Ergebnis senden? Nur eine E-Mail, kein Passwort.</span></div><p class="form-msg" hidden>Vorschau: Die Pr\xFCfung ist noch nicht angebunden. Es wurde nichts gesendet. <a href="#vorlage-bericht" style="text-decoration:underline">Bericht-Vorschau ansehen</a></p></form>`},nw={check:["Ihre Note,","von aussen gesehen."],"mail-check":["Lassen sich E-Mails","in Ihrem Namen f\xE4lschen?"],webscan:["Was verr\xE4t Ihre Website","jedem Besucher?"],"flaechen-scan":["Was finden Angreifer","\xFCber Ihre Domain?"],"darkweb-scan":["Tauchen Ihre Zugangsdaten","in Datenlecks auf?"],"pqc-check":["Ist Ihre Domain bereit","f\xFCr Post-Quanten-Verschl\xFCsselung?"],sicherheitsberichte:["Wie steht Ihr Anbieter","von aussen da?"]},iw={"ki-richtlinie":"Generator",check:"Note",vorlagen:"Vorlagen",sicherheitsberichte:"Bericht","mail-check":"Check","pqc-check":"Check"},_0=n=>Ei.filter(e=>e[0]!==n&&Dr(e[0])).sort((e,t)=>Ai(e[0])-Ai(t[0])),b0=n=>`<div class="tlgrid">${n.map((e,t)=>{let i=Ai(e[0]);return`<${i?"div":`a href="#${e[0]}"`} class="tlcard reveal${i?" soon":""}" style="--d:${t%3*.06}s"><div class="tl-in"><span class="tk">${iw[e[0]]||"Scanner"}</span><h3>${e[1]}</h3><p>${e[2]}</p></div><div class="tl-foot">${i?"<span>Bald verf\xFCgbar</span>":`<span class="more">Tool \xF6ffnen ${Gt}</span>`}</div></${i?"div":"a"}>`}).join("")}</div>`,rw=n=>n==="email"?[["E-Mail angeben","Ihre gesch\xE4ftliche Adresse zeigt, um welche Domain es geht."],["Abgleich mit bekannten Lecks","Gepr\xFCft wird, ob Konten Ihrer Domain in bekannten Datenlecks vorkommen. Passw\xF6rter werden nie angezeigt."],["Ergebnis lesen","Sie sehen, was gefunden wurde, was es bedeutet und was als N\xE4chstes zu tun ist."]]:[[n==="search"?"Anbieter eingeben":"Domain eingeben",n==="search"?"Der Name oder die Domain des Anbieters gen\xFCgt.":"Die Hauptdomain gen\xFCgt, zum Beispiel firma.ch. Kein Konto, keine Installation."],["Nox pr\xFCft live","Sie sehen, wie DNS, E-Mail-Schutz, HTTPS und Header gepr\xFCft werden. Nur \xF6ffentlich Sichtbares, nichts greift in Ihre Systeme ein."],["Note sehen","Note, Teilnoten und die Zahl der Befunde erscheinen sofort."],["Ergebnis erhalten","Mit Ihrer E-Mail sehen Sie jeden Befund mit Erkl\xE4rung und Massnahme, hier und als E-Mail."]],x0=(n,e)=>{let[t,i]=nw[n[0]]||[n[1],""],r=_0(n[0]).slice(0,3);return it({crumb:[["tools","Tools"],n[1]],icon:n[7],eyebrow:n[1],kicker:"Kostenloses Tool",h1:t,h1s:i,desc:n[3]||n[2],acts:[],form:i0(n[4],n[5]).replace("data-scanbox",n[0]==="mail-check"?'data-scanbox data-focus="mail"':"data-scanbox"),pic:e})+ne(`<div class="how reveal"><div><div class="eyebrow">So funktioniert es</div><h2 class="h-m">Von der Eingabe zum Ergebnis</h2></div><div class="how-steps">${rw(n[4]).map(([s,a],o)=>`<div><h3><span>0${o+1}</span>${s}</h3><p>${a}</p></div>`).join("")}</div></div>`,"sec rule")+ne(De("Ergebnis","Das erhalten Sie")+Pt(n[6].map((s,a)=>[wd[a],s,""])),"sec rule")+ne(`<div class="how reveal" style="align-items:center"><div><div class="eyebrow">${n[1]}</div><h2 class="h-m">Jetzt pr\xFCfen. Kostenlos.</h2></div><div>${i0(n[4],n[5]," left")}</div></div>`,"sec rule")+(r.length?ne(De("Weitere Tools","Kostenlos ausprobieren")+b0(r),"sec rule"):"")},r0=(n,e)=>`<div class="fpage"><div class="fcard reveal">${n}</div><div class="fside reveal" style="--d:.08s">${e}</div></div>`,s0=n=>`<ul class="ticks">${n.map(e=>`<li>${e}</li>`).join("")}</ul>`,bd=n=>`<ul class="klist">${n.map(([e,t])=>`<li><b>${e}</b><span>${t}</span></li>`).join("")}</ul>`,sw="13. Dezember 2026",xd=(n,e,t="")=>it({eyebrow:"Rechtliches",h1:n,desc:`Stand: ${sw}`,acts:[]})+ne(`${t?tr(t):""}<div class="prose">${e.map(([i,r])=>`<h2>${i}</h2>${r.trimStart().startsWith("<")?r:`<p>${r}</p>`}`).join("")}</div>`,"sec rule"),yd=[{id:"check",n:"Check",tag:"Kostenlos",d:"Der erste Blick: Note und die wichtigsten Befunde f\xFCr eine Domain.",m:"CHF 0",per:"einmal pro Domain",li:["Sicherheitsnote A bis F","Teilnoten in sechs Kategorien","Ausgew\xE4hlte Befunde","Nur eine E-Mail n\xF6tig"],to:"check",cta:"Domain pr\xFCfen",stat:"Vorschau"},{id:"report",n:"Report",tag:"Empfohlener Einstieg",hl:1,d:"Der Vollbericht: alle Befunde mit Beleg, geordnet nach dem, was zuerst zu tun ist.",m:"CHF 290",per:"einmalig pro Domain",li:["Alle Befunde mit Nachweis","Massnahmen nach Risiko geordnet","PDF f\xFCr Gesch\xE4ftsleitung und IT","Eine Nachpr\xFCfung inklusive"],cta:"Report anfragen",stat:"Pilot, auf Anfrage"},{id:"start",n:"Monitor Start",tag:"Abo",d:"Die \xDCberwachung f\xFCr Ihre Domain: t\xE4glich gepr\xFCft, Alarm bei jeder \xC4nderung.",m:"CHF 79",y:"CHF 66",per:"pro Monat",pery:"pro Monat \xB7 CHF 790 im Jahr",li:["T\xE4gliche Neupr\xFCfung","Alarme per E-Mail","Verlauf der Note","Vollbericht jederzeit"],cta:"Auf die Warteliste",stat:"Warteliste"},{id:"plus",n:"Monitor Plus",tag:"Abo",d:"Die eigene Domain und die wichtigsten Lieferanten in einer \xDCbersicht.",m:"CHF 190",y:"CHF 158",per:"pro Monat",pery:"pro Monat \xB7 CHF 1'900 im Jahr",li:["Alles aus Monitor Start","Bis zu 10 Lieferanten \xFCberwachen","Trust Center in der Grundversion"],cta:"Auf die Warteliste",stat:"Warteliste"}],a0=[{id:"programm",n:"Lieferanten-Programm",tag:"Auf Anfrage",d:"F\xFCr Firmen, die viele Lieferanten steuern: Register, Einstufung, Frageb\xF6gen und Berichte an die Gesch\xE4ftsleitung.",m:"ab CHF 6'000",per:"pro Jahr, nach Umfang",li:["25 bis 50 Lieferanten, mehr nach Absprache","Einstufung nach Bedeutung f\xFCrs Gesch\xE4ft","Frageb\xF6gen und Nachweise an einem Ort","Einf\xFChrung gemeinsam mit Ihnen"],cta:"Gespr\xE4ch anfragen"},{id:"pruefung",n:"Begleitete Pr\xFCfung",tag:"In Vorbereitung",d:"Die vertiefte, aktive Pr\xFCfung: mit signierter Freigabe, festem Zeitfenster und Abschlussbericht.",m:"ab CHF 1'500",per:"einmalig, nach Umfang",li:["Nur nach Verifizierung der Domain","Signierte Freigabe mit Umfang und Zeitfenster","Befunde von einer Fachperson gegengepr\xFCft","Abschlussbericht mit Massnahmen"],cta:"Vormerken"}],aw=[["Sicherheitsnote A bis F mit Punktzahl",1,1,1,1],["Teilnoten in sechs Kategorien",1,1,1,1],["Befunde","ausgew\xE4hlte","alle, mit Beleg","alle, mit Beleg","alle, mit Beleg"],["Massnahmen nach Risiko geordnet",0,1,1,1],["PDF f\xFCr Gesch\xE4ftsleitung und IT",0,1,1,1],["Nachpr\xFCfung",0,"eine","t\xE4glich","t\xE4glich"],["Alarme per E-Mail",0,0,1,1],["Verlauf der Note",0,0,1,1],["Lieferanten \xFCberwachen",0,0,0,"bis 10"],["Trust Center",0,0,0,"Grundversion"]],ow=[["Signierte Freigabe und Protokoll","Aktive Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe. Jede Anfrage wird in einem verketteten Protokoll festgehalten.","Gebaut"],["KI-Richtlinien-Generator und Vorlagen","Richtlinie aus acht Antworten, dazu Vorlagen als PDF.","Gebaut"],["Schnell-Check","Live-Pr\xFCfung von DNS, E-Mail-Schutz, HTTPS und Headern mit Note und Massnahmen.","Gebaut"],["Vollbericht","Alle Befunde mit Beleg und Behebung, als PDF.","In Arbeit"],["Lieferanten-Portfolio","Lieferanten erfassen, einstufen und \xFCberwachen.","Geplant"],["Trust Center und Schatten-KI","Nachweise bereitstellen, genutzte KI-Dienste sehen.","Geplant"]],Sd=(n="Benachrichtigen")=>`<form class="form" novalidate>${Oa()}<button class="btn btn--p" type="submit">${n}</button>${Ga}</form>`,y0=[["ki-richtlinie","Generator","KI-Richtlinie","In acht Fragen zur eigenen Richtlinie, mit Leitfaden und Einf\xFChrungsplan.","policy","Erstellen"],...Object.entries(ka).map(([n,e])=>["vorlage-"+n,"Kostenlos",e.title,e.teaser,n,"Ansehen"])],S0=n=>`<div class="tgrid">${n.map(([e,t,i,r,s,a],o)=>`<a class="tcard reveal" style="--d:${o%4*.06}s" href="#${e}"><div class="sheet" data-cover="${s}"></div><span class="tag">${t}</span><h3>${i}</h3><p>${r}</p><span class="more">${a} ${Gt}</span></a>`).join("")}</div>`,Yn={plattform:()=>it({eyebrow:"Plattform",h1:"Eine Plattform.",h1s:"F\xFCnf Blickwinkel auf Ihr Risiko.",desc:"Nox verbindet Lieferanten, Angriffsfl\xE4che, Mitarbeitende, Vertrauensnachweise und Automatisierung. Alles beruht auf derselben Datengrundlage und derselben Skala.",pic:Jt("plattform")+hn("rating")})+Nr()+ne(De("Produkte","Was zur Plattform geh\xF6rt")+Pt([...Ht.map(n=>[n.icon,n.h,n.tag,n.id]),["rating","Sicherheits-Ratings","Die Note von A bis F, auf der alles aufbaut.","ratings"]]),"sec")+ne(De("Engine","Darunter arbeitet Vesper","Vesper ist die Pr\xFCf-Engine von Nox. Sie sammelt, was \xF6ffentlich sichtbar ist, ordnet es ein und rechnet daraus die Note.")+Pt([["search","Signale sammeln","DNS, Zertifikate, offene Dienste und E-Mail-Schutz, aus \xF6ffentlichen Quellen."],["layers","Einordnen","Jeder Fund wird einem Host, einer Kategorie und einer Stufe zugeordnet."],["rating","Gewichten","Dieselben Gewichte f\xFCr alle. Daraus entsteht die Note von A bis F."],["report","Belegen","Zu jedem Punktabzug geh\xF6rt ein Nachweis, den Sie nachpr\xFCfen k\xF6nnen."]],4),"sec rule")+ne(qa("finanz"),"")+ne(De("Grunds\xE4tze","Eine Datengrundlage, vier Grunds\xE4tze")+Ds(["Einheitlich: eine Skala f\xFCr Ihre Domain und Ihre Lieferanten.","Laufend: die \xDCberwachung meldet, was sich \xE4ndert.","Umsetzbar: jeder Befund nennt den n\xE4chsten Schritt.","Messbar: der Verlauf zeigt, ob es besser wird."]),"sec rule")+ne(De("Pr\xFCftiefe","F\xFCnf Stufen, klare Grenzen","Je tiefer die Pr\xFCfung, desto mehr Zustimmung braucht sie. Nox erkennt und belegt L\xFCcken. Ausgenutzt wird nichts.")+Is(e0.map(([n,e,t,i])=>[e,t,i,n])),"sec rule")+ne('<div class="eyebrow reveal">Freigabe</div>'+kr("Aktive Pr\xFCfungen","nur mit Unterschrift.",`<p>Bevor Nox aktiv pr\xFCft, liegt eine signierte Freigabe vor. Sie ist an Ihre Domain gebunden und l\xE4sst sich nicht nachtr\xE4glich \xE4ndern.</p>${v0(["Umfang, Stufe und Zeitfenster sind festgelegt","Kryptografisch signiert und \xFCberpr\xFCfbar","Jede Anfrage steht in einem manipulationssicheren Protokoll"])}`,kn("sicherheit","Sicherheit bei Nox"),rt("vault","Gesicherte T\xFCr in einem Technikraum")),"sec rule")+Wa("r1"),berichte:()=>it({crumb:[["plattform","Plattform"],"Berichte"],icon:"report",eyebrow:"Berichte",kicker:"F\xFCr Gesch\xE4ftsleitung, IT und Pr\xFCfer",h1:"Vom Befund",h1s:"zur Behebung.",desc:"Der Vollbericht zeigt alle Befunde, ordnet sie nach Risiko und sagt, was als N\xE4chstes zu tun ist. Verst\xE4ndlich f\xFCr die Gesch\xE4ftsleitung, genau genug f\xFCr die IT.",pic:Jt("berichte")+hn("report")})+Nr()+ne(De("Vorteile","Ein Bericht, drei Lesergruppen")+Ls([["report","Beleg je Befund","Was wurde wo gesehen, und warum ist es ein Risiko? Jeder Eintrag l\xE4sst sich nachpr\xFCfen."],["check","Reihenfolge nach Risiko","Zuerst, was am meisten bringt. Mit einem klaren Schritt zur Behebung."],["shield","Als PDF","Zusammenfassung f\xFCr die Gesch\xE4ftsleitung, Details f\xFCr die IT, Nachweis f\xFCr Versicherung und Pr\xFCfer."]],"berichte"),"sec")+ne(De("Ansehen","Sehen, was Sie erhalten")+hi([["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Bericht zum Durchbl\xE4ttern.","report"],["programm","Lieferanten","Portfolio-Berichte f\xFCr Ihr Lieferanten-Programm.","boardroom"],["methodik","Methodik","So werden Befunde gewichtet.","binders"]]),"sec rule"),ratings:()=>it({crumb:[["plattform","Plattform"],"Sicherheits-Ratings"],icon:"rating",eyebrow:"Sicherheits-Ratings",kicker:"A bis F \xB7 sechs Kategorien \xB7 0 bis 1000 Punkte",h1:"Eine Note,",h1s:"die man nachrechnen kann.",desc:"Das Nox-Rating fasst zusammen, wie eine Organisation von aussen dasteht. Sechs Kategorien, eine Skala von A bis F, jeder Punkt mit Beleg.",pic:Jt("ratings")+hn("rating")})+Nr()+ne(De("Skala","Von A bis F","Die Punktzahl reicht von 0 bis 1000. Jede Note deckt einen festen Bereich ab.")+t0(),"sec")+ne(De("Vorteile","Warum eine Note hilft")+Ls([["rating","Sechs Kategorien","Netzwerk, Web-Anwendung, E-Mail, DNS, Verschl\xFCsselung und Reputation. Jede erh\xE4lt eine eigene Teilnote."],["search","Nachvollziehbar","Hinter jedem Punktabzug steht ein Befund mit Nachweis. Keine Blackbox."],["layers","Vergleichbar","Dieselbe Methodik f\xFCr Ihre Domain, Ihre Lieferanten und Ihre Kunden."]],"ratings"),"sec rule")+ne(De("Umfang","Was in die Note z\xE4hlt")+Pt([["check","Z\xE4hlt","Was von aussen sichtbar ist: erreichbare Dienste, Zertifikate, E-Mail-Schutz, DNS, Web-Header und Eintr\xE4ge auf Sperrlisten."],["eye","Z\xE4hlt nicht","Interne Systeme, Gr\xF6sse und Branche des Unternehmens und alles, was nur mit Zugriff sichtbar w\xE4re."]],2),"sec rule")+ne(De("Fairness","So bleibt die Note fair")+Pt([["rating","Gleiche Gewichte","F\xFCr jede Organisation gelten dieselben Kategorien und Gewichte."],["report","Beleg je Abzug","Kein Punktabzug ohne Befund, den Sie selbst nachpr\xFCfen k\xF6nnen."],["mail","Einspruch m\xF6glich","Stimmt ein Befund nicht, wird er nachgepr\xFCft und bei Bedarf korrigiert."]]),"sec rule")+Wa("r2"),services:()=>it({crumb:[["plattform","Plattform"],"Services"],eyebrow:"Services",h1:"Wenn es mehr braucht",h1s:"als eine Plattform.",desc:"Manche Aufgaben brauchen Menschen. Nox arbeitet daf\xFCr mit Spezialistinnen und Spezialisten zusammen.",acts:[["kontakt","Anfrage stellen","p"]],pic:rt("boardroom","Besprechungsraum")})+ne(Pt([["shield","Begleitete Pr\xFCfung","Vertiefte Sicherheitspr\xFCfung mit signierter Freigabe, festem Zeitfenster und Abschlussbericht."],["layers","Einf\xFChrung","Wir richten Inventar, Lieferanten-Portfolio und Regeln gemeinsam mit Ihnen ein."],["vendor","Lieferantenpr\xFCfung im Auftrag","Wir \xFCbernehmen die Bewertung Ihrer wichtigsten Dienstleister und berichten das Ergebnis."]]),"sec"),"release-notes":()=>it({crumb:[["plattform","Plattform"],"Release Notes"],eyebrow:"Release Notes",h1:"Was gebaut ist.",h1s:"Und was als N\xE4chstes kommt.",desc:"Nox ist im Aufbau. Hier steht offen, was fertig ist, woran gearbeitet wird und was geplant ist.",acts:[]})+ne(Is([["Signierte Freigabe und Protokoll","Aktive Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe. Jede Anfrage wird in einem verketteten Protokoll festgehalten.","Gebaut"],["Schnell-Check","Live-Pr\xFCfung von DNS, E-Mail-Schutz, HTTPS und Headern mit Note und Massnahmen.","Gebaut"],["Vollbericht","Alle Befunde mit Beleg und Behebung, als PDF.","In Arbeit"],["Lieferanten-Portfolio","Lieferanten erfassen, einstufen und \xFCberwachen.","Geplant"],["Trust Center und Fragebogen-KI","Nachweise bereitstellen und Frageb\xF6gen schneller beantworten.","Geplant"],["Schatten-KI-\xDCberwachung","\xDCbersicht der genutzten KI-Dienste samt Richtlinie.","Geplant"],["Integrationen","Anbindung an Ticket-Systeme, Chat und SIEM.","Geplant"]]),""),touren:()=>it({crumb:[["plattform","Plattform"],"Touren"],eyebrow:"Touren",h1:"Nox ansehen,",h1s:"ohne Termin.",desc:"Klicken Sie sich durch die Produkte. Gef\xFChrte Touren folgen; bis dahin zeigt jede Produktseite, wie es aussieht.",acts:[["demo","Lieber eine Demo","p"]]})+ne(hi(Ht.map(n=>[n.id,n.name,n.tag,n.bg,"Ansehen"])),""),loesungen:()=>it({eyebrow:"L\xF6sungen",h1:"F\xFCr Ihre Branche.",h1s:"F\xFCr Ihre Fragen.",desc:"Jede Organisation hat eine Aussenseite. Was daran wichtig ist, h\xE4ngt davon ab, was Sie tun und wer danach fragt.",pic:rt("towers","B\xFCrot\xFCrme in der D\xE4mmerung")})+ne(De("Schwerpunkt","KI sicher einsetzen")+hi([["ki-sicherheit","KI-Sicherheitszentrum","Schatten-KI erkennen, Regeln setzen, Lieferanten pr\xFCfen.","laptop"],["leitfaden","Leitfaden","Lieferanten-Risiko von Grund auf: in sechs Kapiteln.","library"],["ki-richtlinie","Tool","KI-Richtlinie in f\xFCnf Minuten erstellen.","desk"]]),"sec")+ne(De("Branchen","Wo Nox eingesetzt wird")+hi(li.map(n=>[n.id,"Branche",n.name+": "+n.short,n.photo,"L\xF6sung ansehen"])),"sec rule"),"ki-sicherheit":()=>it({crumb:[["loesungen","L\xF6sungen"],"KI-Sicherheitszentrum"],icon:"users",eyebrow:"KI-Sicherheitszentrum",kicker:"Schatten-KI \xB7 Richtlinien \xB7 Lieferanten",h1:"KI nutzen,",h1s:"ohne die Kontrolle abzugeben.",desc:"Mitarbeitende nutzen KI-Dienste l\xE4ngst. Die Frage ist, ob Sie wissen welche, mit welchen Daten, und ob Ihre Lieferanten es genauso halten.",acts:[["ki-richtlinie","KI-Richtlinie erstellen","p"],["demo","Demo buchen","g"]],pic:Jt("ki")+hn("people")})+Nr()+ne(De("Drei Schritte","Von der \xDCbersicht zur Regel")+Ls([["search","Schatten-KI erkennen","Welche KI-Dienste sind im Einsatz, von wem, und mit welchen Daten?"],["flag","Regeln setzen","Eine Richtlinie in klarer Sprache, der Mitarbeitende zustimmen."],["vendor","Lieferanten pr\xFCfen","Wie gehen Ihre Dienstleister mit KI und Ihren Daten um?"]],"ki"),"sec")+ne('<div class="eyebrow reveal">Funktionen</div>'+["schatten-ki","richtlinien","hinweise","ki-pruefung"].map((n,e)=>{let t=Zn[n].f;return kr(`${t[1]}.`,t[2],`<p>${t[3]}</p>`,kn(n,"Mehr erfahren"),e%2?rt(Xa(n)):Jt(n)+hn(Zn[n].p.id))}).join(""),"sec")+ne(De("Kostenloses Tool","Sofort loslegen")+hi([["ki-richtlinie","Tool","KI-Richtlinien-Generator: eine Richtlinie in f\xFCnf Minuten.","desk"],["vorlagen","Vorlagen","Vorlagen f\xFCr Richtlinien und Frageb\xF6gen.","binders"],["glossar","Glossar","Was Schatten-KI bedeutet, kurz erkl\xE4rt.","library"]]),"sec rule"),leitfaden:()=>it({crumb:[["loesungen","L\xF6sungen"],"Leitfaden Lieferanten-Risiko"],eyebrow:"Leitfaden",h1:"Lieferanten-Risiko,",h1s:"von Grund auf.",desc:"Sechs Kapitel, die zeigen, wie man ein Lieferanten-Programm aufbaut: vom ersten Register bis zum Bericht an die Gesch\xE4ftsleitung.",pic:rt("library","B\xFCcherregale in einem Lesesaal")})+ne(Pt([["search","1 \xB7 Grundlagen","Was Lieferanten-Risiko ist und warum Kunden und Aufsicht danach fragen.","glossar","Zum Glossar"],["layers","2 \xB7 Erfassen","Ein vollst\xE4ndiges Register ist der Anfang von allem.","onboarding"],["flag","3 \xB7 Einstufen","Nicht jeder Lieferant ist gleich wichtig. So stufen Sie ein.","bewertungen"],["mail","4 \xB7 Befragen","Frageb\xF6gen gezielt einsetzen und Antworten gegenpr\xFCfen.","fragebogen"],["monitor","5 \xB7 \xDCberwachen","Eine Pr\xFCfung ist eine Momentaufnahme. \xDCberwachung schliesst die L\xFCcke.","monitor"],["report","6 \xB7 Berichten","Was die Gesch\xE4ftsleitung wissen muss, auf einer Seite.","programm"]]),"sec")+Wa("r3"),preise:()=>{let n=`<div class="price">${yd.map(e=>`<div class="plan${e.hl?" hl":""}"><span class="tag">${e.tag}</span><h3>${e.n}</h3><p>${e.d}</p><div><div class="amt"${e.y?` data-m="${e.m}" data-y="${e.y}"`:""}>${e.m}</div><div class="per"${e.y?` data-m="${e.per}" data-y="${e.pery}"`:""}>${e.per}</div></div><ul>${e.li.map(t=>`<li>${t}</li>`).join("")}</ul><a class="btn btn--${e.hl?"g":"p"}" href="#${e.to||"anfrage"}"${e.to?"":` data-plan="${e.id}"`}>${e.cta}</a><span class="pstat">${e.stat}</span></div>`).join("")}</div>
      <div class="xplans">${a0.map(e=>`<div class="xplan reveal"><div><span class="tag">${e.tag}</span><h3>${e.n}</h3><p>${e.d}</p><div class="amt">${e.m}</div><div class="per">${e.per}</div><a class="btn btn--p" href="#anfrage" data-plan="${e.id}">${e.cta}</a></div>${s0(e.li)}</div>`).join("")}</div>
      <div class="pilot reveal"><div><b>Pilotprogramm: Die ersten zehn Kunden zahlen die H\xE4lfte.</b><p>Im Gegenzug bitten wir um eine ehrliche R\xFCckmeldung und, wenn Sie zufrieden sind, um eine Referenz.</p></div><a class="btn btn--p" href="#anfrage" data-plan="report">Pilotplatz anfragen</a></div>
      <div style="margin-top:22px">${tr("Preise in CHF. Nox ist nicht mehrwertsteuerpflichtig, es wird keine MWST erhoben. Bestellungen laufen vorerst \xFCber eine Anfrage; verbindlich wird es erst mit unserer Best\xE4tigung.")}</div>`;return it({eyebrow:"Preise",h1:"Gratis starten.",h1s:"Zahlen, wenn es sich lohnt.",desc:"Die Note f\xFCr Ihre Domain kostet nichts. Den Vollbericht kaufen Sie einmal, die \xDCberwachung l\xE4uft im Abo.",acts:[],form:'<div class="bill" role="group" aria-label="Zahlweise"><button type="button" class="on" data-bill="m">Monatlich</button><button type="button" data-bill="y">J\xE4hrlich <small>2 Monate geschenkt</small></button></div>'})+ne(xt("preise-sperre")?Jg("Preise ansehen","Gesch\xE4ftliche E-Mail angeben und alle Pl\xE4ne mit Preisen sofort sehen.","Preise freischalten",n):n,"sec--form")+ne(De("Auswahl","Welches Angebot passt?")+Pt([["rating","Sie wollen wissen, wo Sie stehen","Der Check zeigt Note, Teilnoten und einzelne Befunde. Kostenlos, ohne Konto.","check","Domain pr\xFCfen"],["report","Sie m\xFCssen etwas vorlegen","Der Report belegt jeden Befund und ordnet die Massnahmen: f\xFCr Kunden, Versicherung oder Gesch\xE4ftsleitung.","anfrage","Report anfragen"],["bell","Sie wollen nichts verpassen","Monitor pr\xFCft t\xE4glich und meldet, was sich \xE4ndert, bei Ihnen und bei Ihren Lieferanten.","anfrage","Vormerken"]]),"sec rule")+ne(De("Vergleich","Was in welchem Angebot steckt")+`<div class="cmpw reveal"><table class="cmp"><thead><tr><th></th>${yd.map(e=>`<th>${e.n}</th>`).join("")}</tr></thead><tbody>${aw.map(([e,...t])=>`<tr><td>${e}</td>${t.map(i=>`<td${i?"":' class="no"'}>${i===1?Fn("check"):i||"\u2013"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`,"sec rule")+ne(De("Ablauf","Von der Anfrage zum Ergebnis")+Ds(["Anfrage stellen: Angebot w\xE4hlen, Domain und E-Mail angeben.","Domain best\xE4tigen: n\xF6tig f\xFCr alles, was \xFCber \xF6ffentlich Sichtbares hinausgeht.","Nox pr\xFCft von aussen, im vereinbarten Umfang.","Ergebnis: der Bericht als PDF oder der Zugang zur \xDCberwachung."]),"sec rule")+ne(De("Fragen zu den Preisen","Kurz beantwortet")+wc([["Warum ist der Check gratis?","Weil die Note auf \xF6ffentlich sichtbaren Daten beruht und Ihnen zeigen soll, ob sich ein genauerer Blick lohnt."],["Was unterscheidet Check und Report?","Der Check zeigt Note, Teilnoten und ausgew\xE4hlte Befunde. Der Report legt alle Befunde mit Beleg und Behebungsschritt offen."],["Monitor Start oder Monitor Plus?","Start \xFCberwacht Ihre eigene Domain. Plus nimmt bis zu zehn Lieferanten dazu und bringt das Trust Center in der Grundversion mit."],["Was ist das Pilotprogramm?","Die ersten zehn Kunden zahlen die H\xE4lfte des Listenpreises. Daf\xFCr bitten wir um eine ehrliche R\xFCckmeldung und, wenn Sie zufrieden sind, um eine Referenz."],["Kann ich schon bestellen?","Noch nicht verbindlich. Nox ist im Aufbau: \xDCber die Anfrage merken Sie sich vor, und wir melden uns, sobald wir liefern k\xF6nnen."],["Kann ich monatlich k\xFCndigen?","Die Vertragsbedingungen werden mit dem Start der \xDCberwachung festgelegt und vor Vertragsschluss offengelegt."]]),"sec rule")},anfrage:()=>it({crumb:[["preise","Preise"],"Anfrage"],eyebrow:"Anfrage",h1:"Angebot w\xE4hlen,",h1s:"Domain angeben.",desc:"Eine Anfrage ist unverbindlich und kostet nichts.",acts:[]})+ne(r0(`<form class="form" novalidate><label>Angebot<select name="plan">${[...yd.slice(1),...a0].map(n=>`<option value="${n.id}">${n.n} \xB7 ${n.m}${n.y?" pro Monat":""}</option>`).join("")}</select></label>${ZM}${Oa()}<label>Was sollen wir wissen? <span class="hint">optional</span><textarea name="msg"></textarea></label><button class="btn btn--p" type="submit">Anfrage senden</button><span class="hint">Nur Domain und E-Mail. Keine Telefonnummer, keine Zahlungsdaten.</span>${Ga}</form>`,`<div class="eyebrow">So geht es weiter</div>${bd([["Report","Sie nennen die Domain. Der Bericht kommt als PDF."],["Monitor","Sie stehen auf der Warteliste und erfahren zuerst, wenn die \xDCberwachung startet."],["Programm","Ein Gespr\xE4ch \xFCber Umfang, Lieferanten und Einf\xFChrung."],["Pilotpreis","Die ersten zehn Kunden zahlen die H\xE4lfte."]])}<div style="margin-top:22px">${tr("Vorschau: Dieses Formular ist noch nicht angebunden. Bis dahin wird nichts gesendet.")}</div>`),"sec--form"),ressourcen:()=>it({eyebrow:"Ressourcen",h1:"E-Books, Berichte",h1s:"und mehr.",desc:"Leitf\xE4den, Vorlagen und Hintergr\xFCnde zu Cybersicherheit und Lieferanten-Risiko.",acts:[]})+ne(hi([["methodik","Methodik","So entsteht eine Nox-Note: Skala, Kategorien, Pr\xFCftiefe.","binders"],["beispielbericht","Bericht","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],["leitfaden","Leitfaden","Lieferanten-Risiko von Grund auf, in sechs Kapiteln.","library"],["ki-sicherheit","KI","KI sicher einsetzen: Schatten-KI, Regeln, Lieferanten.","laptop"],["vorlagen","Vorlagen","Frageb\xF6gen und Richtlinien zum Anpassen.","desk"],["glossar","Glossar","Begriffe der Cybersicherheit in Klartext.","boardroom"]]),"")+ne(De("Compliance","Rahmenwerke im \xDCberblick")+Pt(Ji.filter(n=>xt(n[0])).map(n=>["flag",n[1],n[2],n[0]]),4),"sec rule"),blog:()=>it({crumb:[["ressourcen","Ressourcen"],"Blog"],eyebrow:"Blog",h1:"Hintergr\xFCnde",h1s:"und Anleitungen.",desc:"Aktuelle Themen der Cybersicherheit, verst\xE4ndlich erkl\xE4rt. Die ersten Beitr\xE4ge sind in Arbeit.",acts:[]})+ne(hi([["blog","In Arbeit","Was eine Sicherheitsnote aussagt und was nicht","report","Folgt"],["blog","In Arbeit","DMARC in f\xFCnf Schritten durchsetzen","servers","Folgt"],["blog","In Arbeit","Lieferanten pr\xFCfen ohne Fragebogen-Flut","port","Folgt"],["blog","In Arbeit","Schatten-KI: Was Mitarbeitende wirklich nutzen","laptop","Folgt"],["blog","In Arbeit","NIS2 und die Lieferkette: Was Schweizer Zulieferer wissen m\xFCssen","cnc","Folgt"],["blog","In Arbeit","Ein Trust Center in einem Nachmittag aufsetzen","desk","Folgt"]]),"")+ne(De("Auf dem Laufenden bleiben","Neue Beitr\xE4ge per E-Mail")+Sd("Abonnieren"),"sec rule"),labs:()=>it({crumb:[["ressourcen","Ressourcen"],"Labs"],eyebrow:"Nox Labs",h1:"Auswertungen",h1s:"und Sicherheitsforschung.",desc:"Was sich aus vielen Aussenansichten lernen l\xE4sst. Die ersten Auswertungen sind in Arbeit.",acts:[],pic:rt("servers","Gang zwischen Serverschr\xE4nken")})+ne(hi([["labs","In Arbeit","Wie gut sind Schweizer KMU-Domains gegen gef\xE4lschte Absender gesch\xFCtzt?","cables","Folgt"],["labs","In Arbeit","Vergessene Subdomains: eine Auswertung","vault","Folgt"],["labs","In Arbeit","Post-Quanten-Verschl\xFCsselung im DACH-Raum: Stand der Umstellung","devs","Folgt"]]),"sec"),glossar:()=>it({crumb:[["ressourcen","Ressourcen"],"Glossar"],eyebrow:"Glossar",h1:"Begriffe,",h1s:"kurz erkl\xE4rt.",desc:"Die wichtigsten W\xF6rter aus einem Nox-Bericht.",acts:[]})+ne(Is(Rg),""),events:()=>it({crumb:[["ressourcen","Ressourcen"],"Events"],eyebrow:"Events",h1:"Webinare",h1s:"und Veranstaltungen.",desc:"Das erste Nox-Webinar ist in Planung: die eigene Aussenansicht in 30 Minuten verstehen. Der Termin folgt.",acts:[],pic:rt("stage","Leere B\xFChne mit Stuhlreihen")})+ne(De("Vormerken","Wir melden uns, sobald der Termin steht")+Sd("Vormerken"),"sec"),methodik:()=>it({crumb:[["ressourcen","Ressourcen"],"Methodik"],eyebrow:"Methodik",h1:"So entsteht",h1s:"eine Nox-Note.",desc:"Eine Note ist nur so viel wert wie ihre Herleitung. Deshalb legen wir offen, was gepr\xFCft wird, wie gewichtet wird und wo die Grenzen liegen.",acts:[]})+ne(De("Skala","Von A bis F","Die Punktzahl reicht von 0 bis 1000. Jede Note deckt einen festen Bereich ab.")+t0()+`<div style="margin-top:22px">${tr("Skala und Gewichtung sind ein Entwurf und werden vor dem Start mit Fachpersonen \xFCberpr\xFCft.")}</div>`,"sec rule")+ne(De("Kategorien","Sechs Blickwinkel, eine Note")+Pt([["globe","Netzwerk \xB7 20 %","Von aussen erreichbare Dienste und deren Zustand."],["surface","Web-Anwendung \xB7 25 %","Sicherheits-Header, erkannte Software und bekannte Schwachstellen."],["mail","E-Mail \xB7 15 %","SPF, DKIM und DMARC: Schutz vor gef\xE4lschten Absendern."],["layers","DNS \xB7 10 %","DNSSEC, Konfiguration und verwaiste Eintr\xE4ge."],["lock","Verschl\xFCsselung \xB7 20 %","TLS-Versionen, Zertifikate und HSTS."],["flag","Reputation \xB7 10 %","Eintr\xE4ge auf Sperrlisten und Hinweise auf Missbrauch."]]),"sec rule")+ne(De("Pr\xFCftiefe","F\xFCnf Stufen","Die Gratis-Note nutzt nur die Stufen 1 und 2.")+Is(e0.map(([n,e,t,i])=>[e,t,i,n])),"sec rule")+ne(De("Grenzen","Was eine Aussenansicht nicht zeigt")+Pt([["search","Keine Innensicht","Interne Massnahmen wie Schulungen, Backups oder Zugriffsrechte sind von aussen nicht sichtbar."],["clock","Momentaufnahme","Eine Note beschreibt den Stand zum Pr\xFCfzeitpunkt. Deshalb gibt es die \xDCberwachung."],["mail","Einspruch m\xF6glich","Trifft ein Befund nicht zu, l\xE4sst er sich begr\xFCndet beanstanden und wird neu bewertet."]]),"sec rule"),beispielbericht:()=>it({crumb:[["ressourcen","Ressourcen"],"Bericht-Vorschau"],eyebrow:"Bericht-Vorschau",h1:"So sieht",h1s:"ein Bericht aus.",desc:"Note, Teilnoten und jeder Befund mit Beleg und Massnahme: genau so ist der Bericht f\xFCr Ihre Domain aufgebaut.",acts:[["vorlage-bericht","Als Dokument ansehen","g"]]})+ne(`<div class="report reveal"><div class="report-head"><div class="grade">${Rc(81,"B",96)}<div><b style="font-size:30px">812 <span style="color:var(--soft);font-weight:400">/ 1000</span></b><small style="font-size:13px">arvenwerk.ch \xB7 14 Hosts \xB7 11 Befunde</small></div></div><span class="tag">Stand Dezember 2026</span></div><div class="report-body"><div><div class="mono" style="margin-bottom:18px">Teilnoten</div>${m0().replaceAll('class="row"','class="row" style="font-size:13px;grid-template-columns:128px 1fr 30px"')}</div><div><div class="mono" style="margin-bottom:6px">Befunde</div>${g0.map(([n,e,t,i])=>`<div class="finding"><span class="sev ${n}">${e}</span><b>${t}</b><p>${i}</p></div>`).join("")}${Jg("Alle 11 Befunde ansehen","E-Mail angeben und den vollst\xE4ndigen Bericht sehen.","Bericht freischalten",qM.map(([n,e,t,i])=>`<div class="finding"><span class="sev ${n}">${e}</span><b>${t}</b><p>${i}</p></div>`).join(""))}</div></div></div>`,""),tools:()=>it({eyebrow:"Kostenlose Tools",left:!0,h1:"Kostenlose Tools",h1s:"f\xFCr Ihre Sicherheit.",desc:`Die eigene Note ansehen, den E-Mail-Schutz pr\xFCfen, eine KI-Richtlinie erstellen oder Vorlagen herunterladen. ${Ei.filter(n=>xt(n[0])).length} Tools stehen bereit, weitere folgen.`,acts:[]})+ne(b0(_0("")),"sec--form"),check:()=>x0($M.check,Jt("check")+hn("rating")),vorlagen:()=>it({crumb:[["tools","Tools"],"Vorlagen"],icon:"book",eyebrow:"Vorlagen",h1:"Vorlagen,",h1s:"die Arbeit abnehmen.",desc:"Kostenlose Vorlagen f\xFCr Risiko- und Compliance-Arbeit, alle im gleichen, klaren Aufbau. Ansehen, freischalten und als PDF herunterladen.",acts:[]})+ne(S0(y0),"")+ne(De("In Arbeit","Was als N\xE4chstes kommt")+Pt([["layers","Lieferanten-Register","Alle Lieferanten mit Stufe, Vertrag und Ansprechperson, als Tabelle."],["flag","Formular f\xFCr Ausnahmen","Befristete Ausnahmen sauber begr\xFCnden und freigeben."],["search","Checkliste Aussenpr\xFCfung","Was vor einer Pr\xFCfung von aussen zu kl\xE4ren ist."]])+`<div style="margin-top:36px">${Sd()}</div>`,"sec rule"),kunden:()=>it({eyebrow:"Kunden",h1:"Teams wie Ihres.",h1s:"Bald mit Namen.",desc:"Nox startet mit Pilotkunden. Bis ihre Geschichten hier stehen, zeigen Szenarien, wof\xFCr Nox gedacht ist.",acts:[["demo","Pilotkunde werden","p"],["loesungen","Alle L\xF6sungen","g"]],pic:rt("boardroom","Besprechungsraum")})+ne(li.slice(0,4).map(n=>qa(n.id)).join('<div style="height:8px"></div>'),"sec"),partner:()=>it({crumb:[["ueber-uns","Unternehmen"],"Partner"],eyebrow:"Partner",h1:"Mit Nox",h1s:"mehr anbieten.",desc:"F\xFCr alle, die Unternehmen in Sicherheitsfragen begleiten: Nox liefert die Aussenansicht, Sie die Beratung.",acts:[["kontakt","Partner werden","p"]],pic:rt("partner","Zwei H\xE4nde beim Handschlag")})+ne(Pt([["globe","IT-Dienstleister","\xDCberwachen Sie die Domains Ihrer Kunden und bringen Sie den Bericht ins Jahresgespr\xE4ch mit."],["report","Treuh\xE4nder & Berater","Geben Sie Mandanten eine Einsch\xE4tzung ihrer Aussenwirkung, als Teil Ihrer Beratung."],["shield","Versicherungsbroker","Bereiten Sie Antr\xE4ge f\xFCr Cyberversicherungen mit einer Aussenansicht vor."]]),"sec"),"ueber-uns":()=>it({eyebrow:"\xDCber uns",h1:"Sicherheit sichtbar machen.",h1s:"F\xFCr alle, nicht nur f\xFCr Konzerne.",desc:"Nox entsteht in der Schweiz. F\xFCr Unternehmen im DACH-Raum, die wissen wollen, wie sie von aussen dastehen, ohne daf\xFCr ein Sicherheitsteam aufzubauen.",acts:[["kontakt","Kontakt aufnehmen","p"],["karriere","Mitbauen","g"]],pic:rt("about-1","Arbeitsplatz am Abend mit Blick auf ein Tal")})+ne(`<div class="mission reveal"><div><div class="eyebrow">Unsere Mission</div><h2 class="h-l">Jedes Unternehmen soll wissen, was Angreifer \xFCber es sehen.</h2></div><div><p>Grosse Konzerne haben Sicherheitsteams, Scanner und Berater. Die meisten KMU haben nichts davon und sind trotzdem Ziel derselben Angriffe. Nox schliesst diese L\xFCcke: Wir pr\xFCfen von aussen, was \xF6ffentlich sichtbar ist, und \xFCbersetzen es in eine Note, die jede Gesch\xE4ftsleitung versteht.</p><p>Jeder Befund kommt mit Beleg und einer konkreten Massnahme. Keine Panikmache, kein Fachjargon, sondern eine klare Antwort auf die Frage: Wo stehen wir, und was tun wir als N\xE4chstes?</p></div></div>
      <div class="mosaic reveal">${rt("about-3","Kleines B\xFCro mit Holzbalken und Whiteboard")}${rt("about-2","H\xE4nde auf einer Laptop-Tastatur neben einem Sicherheitsbericht")}${rt("about-5","Netzwerkschrank mit sauber gef\xFChrten Kabeln")}</div>`,"sec")+ne(De("Werte","Woran wir uns halten","Diese Grunds\xE4tze gelten f\xFCr jede Pr\xFCfung, jeden Bericht und jede Antwort.")+`<div class="vgrid">${[["search","Nachvollziehbar","Jede Note l\xE4sst sich bis zum einzelnen Befund zur\xFCckverfolgen. Die Methodik ist \xF6ffentlich."],["shield","Erkennen, nicht eindringen","Wir belegen, dass eine L\xFCcke besteht. Wir nutzen sie nicht aus und rufen keine Daten ab."],["lock","Zur\xFCckhaltend mit Daten","Was wir nicht brauchen, erheben wir nicht. F\xFCr ein Ergebnis gen\xFCgt eine E-Mail-Adresse."],["book","Klartext","Befunde so beschrieben, dass auch die Gesch\xE4ftsleitung entscheiden kann, nicht nur die IT."],["flag","Schweizer Sorgfalt","Entwickelt in der Schweiz, Datenbank in Z\xFCrich, Rechtstexte nach Schweizer Recht."]].map(([n,e,t],i)=>`<div class="vcard reveal" style="--d:${i%3*.06}s">${Fn(n)}<h3>${e}</h3><p>${t}</p></div>`).join("")}<a class="vcard dk reveal" href="#karriere" style="--d:.12s"><h3>Gef\xE4llt Ihnen, wie wir arbeiten?</h3><p>Nox sucht Menschen, die fr\xFCh mitbauen wollen.</p><span class="vgo" aria-hidden="true">${Gt}</span></a></div>`,"sec rule")+ne(De("Wer dahintersteht","Gebaut von einer Person, gepr\xFCft von Fachleuten","Nox ist ein junges Projekt und noch keine eingetragene Firma. Gebaut wird es mit dem Anspruch eines Start-ups: Schritt f\xFCr Schritt und offen \xFCber den Stand.")+`<div class="who reveal"><div><div class="person"><div class="avatar" aria-hidden="true">TH</div><div><b>Timo Hinners</b><span>Gr\xFCnder \xB7 Produkt, Entwicklung und Betrieb</span></div></div><div class="person"><div class="avatar" aria-hidden="true">${Fn("check")}</div><div><b>Externe Pr\xFCfung</b><span>Methodik und Rechtstexte gehen vor dem Start an Fachpersonen.</span></div></div></div>${bd([["Status","Projekt im Aufbau, keine eingetragene Firma"],["Betrieben von","Timo Hinners, Obfelden"],["Start","Dezember 2026"],["Ziel","Ein eigenst\xE4ndiges Unternehmen f\xFCr Sicherheits-Ratings im DACH-Raum"]])}</div>`,"sec rule")+ne(`<div class="loc reveal">${rt("about-4","H\xFCgel und ein Dorf im S\xE4uliamt in der Abendd\xE4mmerung, Alpen am Horizont",!0)}<div class="loc-in"><div class="eyebrow">Standort</div><h2 class="h-l">Aus dem S\xE4uliamt,<br>f\xFCr den DACH-Raum.</h2><ul><li><b>Obfelden, Kanton Z\xFCrich</b><span>Entwicklung und Betrieb</span></li><li><b>Z\xFCrich</b><span>Datenbank f\xFCr Anfragen und Ergebnisse</span></li><li><b>Schweiz, Deutschland, \xD6sterreich</b><span>F\xFCr diese M\xE4rkte ist Nox gebaut</span></li></ul></div></div>`,"sec rule")+ne(De("Stand","Wo Nox heute steht","Was fertig ist, woran gearbeitet wird und was erst geplant ist.")+Is(ow),"sec rule")+ne('<div class="eyebrow reveal">Der Name</div>'+kr("Nox heisst Nacht.","","<p>Angriffe geschehen dort, wo niemand hinsieht. Nox schaut hin: auf das, was von aussen sichtbar ist, bevor es jemand anderes tut.</p>",kn("sicherheit","Sicherheit bei Nox"),rt("valley","Talort bei Nacht mit vereinzelten Lichtern")),"sec rule"),karriere:()=>it({crumb:[["ueber-uns","Unternehmen"],"Karriere"],eyebrow:"Karriere",h1:"Mitbauen,",h1s:"von Anfang an.",desc:"Nox ist ein Projekt im Aufbau, noch ohne Firma und ohne ausgeschriebene Stellen. Wer fr\xFCh mitbauen will, ist trotzdem richtig hier.",acts:[["kontakt","Nachricht schreiben","p"]],pic:rt("notebook","Notizbuch und Stift auf einem Schreibtisch")})+ne(De("Ehrlich gesagt","Was Nox heute bieten kann")+Pt([["clock","Noch keine Stellen","Es gibt heute keine Anstellung mit Lohn. Das \xE4ndert sich erst, wenn Nox als Firma steht."],["layers","Fr\xFCh dabei","Wer jetzt mitmacht, pr\xE4gt Produkt, Methodik und Ton von Grund auf."],["mail","Direkter Draht","Kein Bewerbungsportal. Eine Nachricht gen\xFCgt, die Antwort kommt pers\xF6nlich."]]),"sec")+ne(De("Fachgebiete","Wo Hilfe am meisten z\xE4hlt")+Is([["Sicherheitspr\xFCfung","Befunde gegenpr\xFCfen, Pr\xFCfregeln weiterentwickeln und vertiefte Pr\xFCfungen begleiten.","Fachgebiet"],["Datenschutzrecht DACH","Vertragsgrundlagen, Einwilligungen und die rechtliche Einordnung in CH, DE und AT.","Fachgebiet"],["Produktgestaltung","Bericht, Dashboard und Website so gestalten, dass auch Nicht-Techniker sie verstehen.","Fachgebiet"]])+`<div style="margin-top:26px">${tr("Das sind keine ausgeschriebenen Stellen. Die Liste zeigt, wo Unterst\xFCtzung am meisten bringt.")}</div>`,"sec rule")+ne(De("Ablauf","So kommen wir ins Gespr\xE4ch")+Ds(["Schreiben Sie kurz, was Sie k\xF6nnen und was Sie an Nox reizt.","Wir tauschen uns aus: \xFCber den Stand, die Pl\xE4ne und Ihre Fragen.","Wenn es passt, beginnt es klein, mit einer klar umrissenen Aufgabe."]),"sec rule"),kontakt:()=>it({eyebrow:"Kontakt",h1:"Schreiben Sie uns.",desc:"Fragen zum Angebot, ein Hinweis oder ein Einwand zu einem Befund: eine Nachricht gen\xFCgt.",acts:[]})+ne(r0(`<form class="form" novalidate>${Oa("E-Mail")}<label>Anliegen<select name="topic"><option>Frage zum Angebot</option><option>Befund beanstanden</option><option>Mitbauen</option><option>Anderes</option></select></label><label>Nachricht<textarea name="msg" required></textarea></label><button class="btn btn--p" type="submit">Nachricht senden</button><span class="hint">Nur E-Mail und Nachricht. Keine Telefonnummer n\xF6tig.</span>${Ga}</form>`,`<div class="eyebrow">Gut zu wissen</div>${bd([["Wer antwortet","Timo Hinners, pers\xF6nlich. Es gibt kein Callcenter und keine Textbausteine."],["Wof\xFCr","Fragen zum Angebot, Hinweise zur Website und Einw\xE4nde zu einem Befund."],["Befund stimmt nicht?","Schreiben Sie die Domain und den Befund dazu. Er wird nachgepr\xFCft."],["Standort","Schweiz. Sprache: Deutsch."]])}<div style="margin-top:24px">${kn("sicherheit","So pr\xFCft Nox")}</div>`),"sec--form"),support:()=>it({crumb:[["ueber-uns","Unternehmen"],"Support"],eyebrow:"Support",h1:"Hilfe,",h1s:"wenn Sie sie brauchen.",desc:"Antworten auf die h\xE4ufigsten Fragen. Alles andere beantworten wir pers\xF6nlich.",acts:[["kontakt","Frage stellen","p"]],pic:rt("support","Headset neben einem Laptop")})+ne(wc([["Wie starte ich eine Pr\xFCfung?","Domain eingeben, E-Mail best\xE4tigen. Die Sofort-Sicherheitsnote braucht kein Konto."],["Ein Befund stimmt nicht. Was nun?","Melden Sie ihn \xFCber das Kontaktformular. Er wird gepr\xFCft und die Note gegebenenfalls angepasst."],["Wie verifiziere ich meine Domain?","\xDCber einen DNS-Eintrag oder eine Datei auf Ihrer Website. Die Anleitung erhalten Sie im Konto."],["Kann ich meine Domain ausschliessen?","Ja. Schreiben Sie uns, wir nehmen sie aus der Bewertung."]]),"sec"),sicherheit:()=>it({crumb:[["ueber-uns","Unternehmen"],"Sicherheit"],eyebrow:"Sicherheit",h1:"Wie wir pr\xFCfen.",h1s:"Und was wir nie tun.",desc:"Wer Sicherheit bewertet, muss selbst klare Regeln haben. Das sind unsere.",acts:[["methodik","Methodik lesen","p"],["kontakt","Befund beanstanden","g"]],pic:rt("vault","Gesicherte T\xFCr in einem Technikraum")})+ne(Pt([["search","Nur \xF6ffentlich Sichtbares","Die Gratis-Note beruht auf Daten, die jeder im Internet abrufen kann."],["check","Verifizierung vor aktiver Pr\xFCfung","Aktive Erkennung startet erst, wenn der Inhaber die Domain best\xE4tigt hat."],["report","Signierte Freigabe","Vertiefte Pr\xFCfungen brauchen eine kryptografisch signierte Freigabe mit Umfang, Stufe und Zeitfenster."],["layers","Manipulationssicheres Protokoll","Jede Anfrage wird in einer verketteten Protokolldatei festgehalten, die sich nicht unbemerkt \xE4ndern l\xE4sst."],["lock","Datenminimierung","F\xFCr ein Konto gen\xFCgt eine E-Mail-Adresse. Kein Name, keine Telefonnummer."],["globe","Daten in der Schweiz geplant","Kontodaten und Berichte sollen in der Schweiz gespeichert werden, sobald Konten freigeschaltet sind."]]),"sec")+ne(De("H\xE4ufige Fragen","Kurz beantwortet")+wc([["Greift Nox auf unsere Systeme zu?","Nein. Die Aussenansicht beruht auf \xF6ffentlich sichtbaren Signalen. Tiefere Pr\xFCfungen laufen nur mit Ihrer Freigabe."],["Nutzt Nox gefundene L\xFCcken aus?","Nein. Nox erkennt und belegt, dass eine L\xFCcke besteht. Es werden keine Daten abgerufen und keine Systeme ver\xE4ndert."]]),"sec rule"),presse:()=>it({crumb:[["ueber-uns","Unternehmen"],"Presse"],eyebrow:"Presse",h1:"F\xFCr Medien.",desc:"Kurzprofil und Kontakt. Logo und Bildmaterial folgen.",acts:[["kontakt","Presseanfrage","p"]],pic:rt("press","Mikrofon auf einem Tisch")})+ne('<div class="prose"><h2>Kurzprofil</h2><p>Nox Security entwickelt eine Plattform f\xFCr Sicherheits-Ratings und Lieferanten-Risiko f\xFCr Unternehmen in der Schweiz, Deutschland und \xD6sterreich. Nox bewertet von aussen, was \xF6ffentlich sichtbar ist, und belegt jeden Befund.</p><h2>Kontakt</h2><p>Presseanfragen bitte \xFCber das Kontaktformular, Anliegen \xABPresse\xBB.</p></div>',"sec"),demo:()=>it({eyebrow:"Demo buchen",h1:"In 30 Minuten",h1s:"durch die Plattform.",desc:"Wir zeigen Nox an Ihrer eigenen Domain und beantworten Ihre Fragen.",acts:[]})+ne(`<div class="split" style="align-items:start"><form class="form" novalidate>${Oa()}<label>Domain<input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false"></label><label>Was m\xF6chten Sie sehen? <span class="hint">optional</span><textarea name="msg"></textarea></label><button class="btn btn--p" type="submit">Demo anfragen</button>${Ga}</form><div><div class="pic">${rt("boardroom","Besprechungsraum")}</div><ul>${["Ihre Note, live durchgegangen","Zwei, drei Ihrer Lieferanten nebeneinander","Aufbau eines Vollberichts"].map(n=>`<li>${n}</li>`).join("")}</ul></div></div>`,"sec--form"),login:()=>`<section class="sec auth-sec"><div class="wrap"><div class="auth"><div class="authbox"><span class="tag">Noch nicht freigeschaltet</span><h1>Anmelden</h1><p>Kein Passwort. Sie erhalten einen einmaligen Link an Ihre E-Mail-Adresse.</p><form class="form" novalidate>${Oa("E-Mail")}<button class="btn btn--p" type="submit" style="width:100%">Login-Link senden</button><p class="form-msg" hidden>Vorschau: Die Anmeldung ist noch nicht angebunden. Es wurde kein Link verschickt.</p></form><p class="auth-alt">Noch kein Konto? <a class="ulink" href="#check">Domain kostenlos pr\xFCfen</a></p></div><div class="auth-side">${rt("atrium","")}<div><b>Ein Konto, so schlank wie m\xF6glich.</b>${s0(["Nur eine E-Mail-Adresse","Kein Passwort, das verloren gehen kann","Aktive Pr\xFCfungen erst nach Freigabe"])}</div></div></div></div></section>`,impressum:()=>xd("Impressum",[["Betreiber","Nox Security (noxsecure.com) ist ein privates Projekt im Aufbau und keine eingetragene Firma. Verantwortlich f\xFCr Betrieb und Inhalt:<br><br>Timo Hinners<br>H\xF6libachstrasse 122b<br>8912 Obfelden<br>Schweiz"],["Kontakt",'E-Mail: <a class="ulink" href="mailto:timo@hinners.ch">timo@hinners.ch</a>'],["Handelsregister und Mehrwertsteuer","Kein Eintrag im Handelsregister, keine UID. Nox ist nicht mehrwertsteuerpflichtig; auf den angegebenen Preisen wird keine MWST erhoben. Sobald Nox als Firma gegr\xFCndet ist, stehen die Angaben hier."],["Stand des Angebots","Diese Website zeigt ein Produkt im Aufbau. Der Schnell-Check ist in Betrieb; Anmeldung, Anfrage- und Kontaktformular sind noch nicht angebunden, die betroffenen Seiten weisen darauf hin. \xDCber die Website kommt kein Vertrag zustande. Bestellungen sind nur auf Anfrage m\xF6glich und erst mit einer schriftlichen Best\xE4tigung verbindlich."],["Vorlagen und Richtlinien","Die Dokumentvorlagen und die mit dem Richtliniengenerator erstellten Texte sind Muster. Sie ersetzen keine Rechts- oder Sicherheitsberatung im Einzelfall. Pr\xFCfen Sie vor dem Einsatz, ob sie zu Ihrer Situation passen. Sie d\xFCrfen sie f\xFCr Ihre eigene Organisation frei verwenden und anpassen."],["Bilder und Produktansichten","Die Fotos auf dieser Website wurden mit KI-Werkzeugen eigens f\xFCr Nox erzeugt. Sie zeigen keine realen Personen, Orte oder Kunden. Produktansichten und die Bericht-Vorschau zeigen die Demo-Firma Arvenwerk AG; Firma, Hosts und Befunde sind erfunden."],["Marken und Standards","Namen wie OWASP, CVSS, DNSSEC, DMARC oder ISO 27001 bezeichnen offene Standards, Projekte oder Normen. Ihre Nennung beschreibt, woran sich Nox orientiert, und bedeutet keine Partnerschaft, Zertifizierung oder Empfehlung."],["Haftung f\xFCr Inhalte","Die Inhalte wurden sorgf\xE4ltig erstellt. F\xFCr ihre Richtigkeit, Vollst\xE4ndigkeit und Aktualit\xE4t wird keine Gew\xE4hr \xFCbernommen; sie dienen der allgemeinen Information. Soweit gesetzlich zul\xE4ssig, ist die Haftung f\xFCr Sch\xE4den aus dem Zugriff auf die Website, ihrer Nutzung oder dem Vertrauen auf ihre Inhalte ausgeschlossen. Ausgenommen sind Sch\xE4den aus absichtlichem oder grobfahrl\xE4ssigem Verhalten."],["Haftung f\xFCr Links","Verweise auf Websites Dritter liegen ausserhalb unseres Verantwortungsbereichs. F\xFCr deren Inhalte sind allein die jeweiligen Betreiber verantwortlich. Der Zugriff erfolgt auf eigenes Risiko."],["Urheberrecht","Texte, Gestaltung, Logo und Bilder dieser Website geh\xF6ren Nox. Wer sie \xFCber die Vorlagen hinaus verwenden will, fragt vorher an."],["Datenschutz",'Wie Nox mit Personendaten umgeht, steht in der <a class="ulink" href="#datenschutz">Datenschutzerkl\xE4rung</a>.']]),datenschutz:()=>xd("Datenschutzerkl\xE4rung",[["Worum es geht","Diese Erkl\xE4rung zeigt, welche Personendaten beim Besuch von noxsecure.com und beim Kontakt mit Nox bearbeitet werden, wozu und mit welchen Rechten. Sie richtet sich nach dem Schweizer Datenschutzgesetz (DSG) und, soweit sie anwendbar ist, nach der Datenschutz-Grundverordnung der EU (DSGVO)."],["Verantwortlich",'Timo Hinners<br>H\xF6libachstrasse 122b<br>8912 Obfelden<br>Schweiz<br><a class="ulink" href="mailto:timo@hinners.ch">timo@hinners.ch</a><br><br>Es gibt keine Datenschutzberaterin und keinen Datenschutzberater. Anfragen zum Datenschutz richten Sie direkt an die genannte E-Mail-Adresse.'],["Grundsatz","Nox bearbeitet so wenig Personendaten wie m\xF6glich. Die Website setzt keine Cookies, misst keine Besuche, verwendet keine Werbe- oder Analysedienste und bindet keine Inhalte Dritter ein (keine Social-Media-Kn\xF6pfe, keine fremden Schriften, Videos oder Karten). Schriften, Bilder und Skripte werden mit der Website selbst ausgeliefert."],["Beim Besuch der Website","Die Website wird \xFCber GitHub Pages ausgeliefert, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf \xFCbermittelt Ihr Browser technisch n\xF6tige Angaben, insbesondere IP-Adresse, Zeitpunkt, aufgerufene Seite, Browser und Betriebssystem sowie die zuvor besuchte Seite. GitHub protokolliert und speichert dabei die IP-Adresse, um die Website auszuliefern und Angriffe abzuwehren. Nox selbst erh\xE4lt diese Protokolle nicht und wertet keine Besuche aus. Wie lange GitHub die Daten aufbewahrt, regelt GitHub in seiner Datenschutzerkl\xE4rung. Rechtsgrundlage nach DSGVO ist das berechtigte Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO)."],["Bekanntgabe ins Ausland","Durch das Hosting bei GitHub werden die genannten technischen Daten in die USA \xFCbermittelt. GitHub ist nach dem Swiss-U.S. Data Privacy Framework und dem EU-U.S. Data Privacy Framework zertifiziert. Der Bundesrat anerkennt seit dem 15. September 2024 f\xFCr so zertifizierte Unternehmen einen angemessenen Datenschutz; f\xFCr die EU gilt der entsprechende Angemessenheitsbeschluss der Europ\xE4ischen Kommission. Die Datenbank f\xFCr den Schnell-Check betreibt Supabase (Supabase Pte. Ltd., Singapur) im Rechenzentrum Z\xFCrich; f\xFCr Wartung und Betrieb k\xF6nnen Unterauftragsverarbeiter in den USA und in Singapur Zugriff haben, abgesichert mit Standardvertragsklauseln. Ergebnisse per E-Mail versendet Resend (Resend, Inc., USA), abgesichert mit Standardvertragsklauseln und dem EU-U.S. Data Privacy Framework. Die Domain noxsecure.com und ihre DNS-Eintr\xE4ge verwaltet die Hostpoint AG in Rapperswil-Jona, Schweiz."],["Cookies und Speicher im Browser","Die Website setzt keine Cookies. Wenn Sie Vorlagen oder Inhalte mit Ihrer E-Mail-Adresse freischalten, legt die Website im Speicher Ihres eigenen Browsers (localStorage) nur den Vermerk ab, dass freigeschaltet wurde. Die E-Mail-Adresse selbst wird weder gespeichert noch \xFCbertragen. Den Vermerk k\xF6nnen Sie jederzeit l\xF6schen, indem Sie die Websitedaten in Ihrem Browser l\xF6schen."],["Schnell-Check und Ergebnis per E-Mail","Wenn Sie eine Domain pr\xFCfen, geht die Domain an unsere Pr\xFCffunktion bei Supabase in Z\xFCrich. Sie fragt \xF6ffentliche DNS-Eintr\xE4ge \xFCber den DNS-Dienst von Cloudflare ab und ruft die Startseite der Domain einmal \xFCber HTTP und HTTPS auf. Das Ergebnis wird mit Datum gespeichert, dazu ein t\xE4glich wechselnder, nicht umkehrbarer Hashwert Ihrer IP-Adresse, um Missbrauch zu begrenzen; die IP-Adresse selbst speichern wir nicht. Wenn Sie das vollst\xE4ndige Ergebnis anfordern, speichern wir zus\xE4tzlich Ihre E-Mail-Adresse und senden Ihnen das Ergebnis \xFCber Resend. Wir verwenden die Adresse nur daf\xFCr und, falls Sie antworten, f\xFCr die weitere Korrespondenz; wir senden keinen Newsletter und geben sie nicht weiter. Ergebnisse und E-Mail-Adressen werden gel\xF6scht, sobald sie daf\xFCr nicht mehr n\xF6tig sind oder Sie es verlangen. Rechtsgrundlage nach DSGVO ist die Erf\xFCllung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO) und unser berechtigtes Interesse an einem missbrauchssicheren Dienst (Art. 6 Abs. 1 lit. f DSGVO)."],["Formulare und Vorlagen","Anfrage- und Kontaktformular sowie die Anmeldung sind noch nicht angebunden. Was Sie dort eingeben, bleibt in Ihrem Browser und wird nicht \xFCbertragen. PDF-Dateien aus den Vorlagen und dem Richtliniengenerator entstehen ebenfalls nur in Ihrem Browser."],["Kontakt per E-Mail","Wenn Sie Nox per E-Mail schreiben, werden Ihre E-Mail-Adresse, Ihr Name und der Inhalt Ihrer Nachricht bearbeitet, um Ihre Anfrage zu beantworten. Die Daten werden gel\xF6scht, wenn sie daf\xFCr nicht mehr n\xF6tig sind, ausser eine gesetzliche Aufbewahrungspflicht verlangt etwas anderes. Rechtsgrundlage nach DSGVO ist die Anbahnung oder Erf\xFCllung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO) oder das berechtigte Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO)."],["Was gepr\xFCft wird","Sicherheitsnoten beruhen auf \xF6ffentlich zug\xE4nglichen technischen Angaben zu Domains, etwa DNS-Eintr\xE4gen, Zertifikaten und den Antworten einer Website. Sie bewerten die Technik einer Domain, nicht Personen. Enth\xE4lt ein \xF6ffentlicher Eintrag ausnahmsweise Personendaten, etwa eine E-Mail-Adresse, werden diese nur f\xFCr die Pr\xFCfung verwendet."],["Keine automatisierten Entscheidungen","Nox trifft \xFCber Sie keine Entscheidungen, die ausschliesslich automatisiert erfolgen und Ihnen gegen\xFCber rechtliche Folgen haben oder Sie erheblich beeintr\xE4chtigen, und erstellt keine Pers\xF6nlichkeitsprofile."],["Datensicherheit","Die Website ist nur verschl\xFCsselt \xFCber HTTPS erreichbar. Unverschl\xFCsselte Aufrufe werden automatisch auf HTTPS umgeleitet."],["Ihre Rechte","Sie k\xF6nnen jederzeit Auskunft dar\xFCber verlangen, ob und welche Personendaten \xFCber Sie bearbeitet werden. Sie k\xF6nnen zudem die Berichtigung unrichtiger Daten, die L\xF6schung, die Einschr\xE4nkung der Bearbeitung und die Herausgabe Ihrer Daten in einem g\xE4ngigen elektronischen Format verlangen und einer Bearbeitung widersprechen. Eine Nachricht an die oben genannte E-Mail-Adresse gen\xFCgt; zum Schutz Ihrer Daten kann ein Identit\xE4tsnachweis n\xF6tig sein."],["Beschwerde","Sie k\xF6nnen sich beim Eidgen\xF6ssischen Datenschutz- und \xD6ffentlichkeitsbeauftragten (ED\xD6B), Feldeggweg 1, 3003 Bern, beschweren. Personen in der EU k\xF6nnen sich auch an die Datenschutzbeh\xF6rde ihres Wohnsitz- oder Arbeitsorts wenden."],["\xC4nderungen","Diese Erkl\xE4rung wird angepasst, sobald weitere Formulare, Konten oder Dienste dazukommen, und zwar bevor sie in Betrieb gehen. Es gilt die jeweils hier ver\xF6ffentlichte Fassung."]]),agb:()=>xd("Allgemeine Gesch\xE4ftsbedingungen",[["Geltungsbereich","Die Bedingungen f\xFCr Check, Report, Monitor und Enterprise folgen."],["Freigabe f\xFCr aktive Pr\xFCfungen","Aktive Pr\xFCfungen setzen eine signierte Freigabe des Domain-Inhabers voraus. Die vertragliche Regelung folgt."],["Haftung","Regelung folgt."]])},$a=[{k:"branche",q:"In welcher Branche ist Ihre Organisation t\xE4tig?",hint:"Die Branche bestimmt, welche Daten besonders heikel sind und welche Beispiele in der Richtlinie stehen.",cards:[["finanz","Finanz","towers"],["gesundheit","Gesundheit","hospital"],["recht","Recht & Treuhand","desk"],["tech","Tech / Software","devs"],["handel","Handel","port"],["verwaltung","\xD6ffentliche Hand","finance"],["andere","Andere","office1"]]},{k:"region",q:"Wo ist Ihre Organisation haupts\xE4chlich t\xE4tig?",hint:"Je nach Standort von Mitarbeitenden und Kunden gelten unterschiedliche Datenschutzregeln.",rows:[["ch","Nur Schweiz"],["cheu","Schweiz und EU"],["de","Deutschland"],["at","\xD6sterreich"],["dach","Ganzer DACH-Raum"],["intl","International, auch ausserhalb Europas"]]},{k:"groesse",q:"Wie viele Mitarbeitende hat Ihre Organisation?",hint:"Die Gr\xF6sse entscheidet, wie formell die Zust\xE4ndigkeiten geregelt werden und wer Werkzeuge freigibt.",rows:[["s","Unter 50"],["m","50 bis 250"],["l","Mehr als 250"]]},{k:"daten",multi:!0,q:"Mit welchen Daten arbeitet Ihre Organisation regelm\xE4ssig?",hint:"Daraus ergibt sich, was in KI-Werkzeuge eingegeben werden darf und was nicht.",rows:[["kunden","Personendaten von Kunden","Namen, E-Mail-Adressen, Kontaktdaten"],["personal","Personendaten von Mitarbeitenden","Personalakten, Lohndaten"],["finanzen","Finanz- und Transaktionsdaten"],["gesundheit","Gesundheitsdaten"],["recht","Rechtsdokumente und vertrauliche Korrespondenz"],["ip","Geistiges Eigentum und Gesch\xE4ftsgeheimnisse"],["behoerde","Beh\xF6rdliche oder klassifizierte Informationen"],["oeffentlich","\xDCberwiegend \xF6ffentliche Informationen"]]},{k:"stand",q:"Wie gehen Sie heute mit KI um?",hint:"Wer bereits viel informelle Nutzung hat, braucht eine \xDCbergangsfrist. Wer neu beginnt, nicht.",rows:[["neu","Neustart","Es sind noch keine KI-Werkzeuge im Einsatz. Die Richtlinie entsteht von Grund auf."],["kontrolliert","Kontrollierte Einf\xFChrung","Einige freigegebene Werkzeuge sind im Einsatz, mit etwas Aufsicht."],["informell","Informelle Nutzung","Mitarbeitende nutzen KI ohne Freigabe. Eine Richtlinie gibt es noch nicht."],["gemischt","Gemischt","Freigegebene Werkzeuge und Schatten-KI bestehen nebeneinander."],["update","\xDCberarbeitung","Es gibt eine KI-Richtlinie, sie muss aktualisiert werden."]]},{k:"nutzung",multi:!0,q:"Wof\xFCr nutzen Ihre Mitarbeitenden KI haupts\xE4chlich?",hint:"Gute Richtlinien beschreiben, wie Ihr Team wirklich arbeitet. Die gew\xE4hlten Anwendungen werden einzeln geregelt.",rows:[["texte","Texte und Inhalte","E-Mails, Berichte, Offerten, Protokolle"],["hr","Personalprozesse","Rekrutierung, Beurteilung, Einf\xFChrung"],["code","Programmierung und Software-Entwicklung"],["kundendienst","Kundenkommunikation und Support"],["analyse","Datenanalyse und Zusammenfassungen"],["rechtpruef","Pr\xFCfung von Rechts- und Compliance-Dokumenten"],["finanzmodell","Finanzmodelle und Reporting"]]},{k:"freigabe",q:"Wie werden neue Software und Werkzeuge heute freigegeben?",hint:"Der Freigabeweg f\xFCr KI-Werkzeuge soll zu Ihrem bestehenden Ablauf passen.",rows:[["keiner","Kein Ablauf","Mitarbeitende nutzen, was sie wollen."],["informell","Informell","Mitarbeitende nutzen, was sie brauchen. Die IT erf\xE4hrt es gelegentlich."],["teil","Teilweise geregelt","Vorgesetzte geben g\xFCnstige Werkzeuge frei, die IT pr\xFCft alles mit Datenzugriff."],["formal","Formell","Jedes neue Werkzeug durchl\xE4uft vor der Nutzung eine Sicherheitspr\xFCfung."]]},{k:"haltung",post:!0,hint:"Sie k\xF6nnen die Haltung anpassen, wenn eine andere besser zu Ihrer Organisation passt."}],o0={offen:["Offen",["Liste freigegebener Werkzeuge als Empfehlung","Selbstmeldung neuer Werkzeuge innert f\xFCnf Tagen","Bei Verst\xF6ssen zuerst Aufkl\xE4rung"]],ausgewogen:["Ausgewogen",["Freigabeliste mit Schnellverfahren innert drei Tagen","Pr\xFCfung durch einen Menschen bei Ergebnissen mit grosser Tragweite","Auff\xE4lligkeiten pr\xFCfen, keine \xDCberwachung einzelner Personen"]],streng:["Streng",["Nur Werkzeuge auf der Liste sind erlaubt","Kundenseitige KI-Inhalte brauchen eine Freigabe","Die Nutzung von KI-Werkzeugen wird protokolliert"]]},Ke={i:0,a:{},full:!1,done:!1,tab:0},l0=()=>{let n=Ke.a,e=n.daten||[],t=0;return["finanz","gesundheit","recht","verwaltung"].includes(n.branche)&&t++,e.some(i=>["gesundheit","finanzen","recht","behoerde"].includes(i))&&t++,n.groesse==="l"&&t++,n.freigabe==="formal"&&t++,n.freigabe==="keiner"&&n.groesse==="s"&&t--,e.length===1&&e[0]==="oeffentlich"&&t--,t>=3?"streng":t<=0?"offen":"ausgewogen"};M0=n=>n==="policy"?qg(Ke.a,Ke.org):ka[n],w0=new Map;addEventListener("change",n=>{n.target.matches("[data-org]")&&(Ke.org=n.target.value.trim(),Dc(Re("#wz")))});document.addEventListener("click",n=>{let e=n.target.closest("[data-bill]");if(e){let c=e.closest("[data-page]");bt("[data-bill]",c).forEach(l=>l.classList.toggle("on",l===e)),bt("[data-m]",c).forEach(l=>l.textContent=l.dataset[e.dataset.bill]);return}let t=n.target.closest("[data-stepback]");if(t){let c=t.closest("form");Re('[data-step="2"]',c).hidden=!0,Re('[data-step="1"]',c).hidden=!1,Re(".form-msg",c).hidden=!0,Nd(c,1);return}let i=n.target.closest("[data-save]");if(!i)return;let[r,s]=w0.get(i.dataset.save),a=Re(".dv-msg",i.closest("[data-doc]")),o=i.textContent;i.disabled=!0,i.textContent="PDF wird erstellt \u2026",a.hidden=!0,Kg(s).then(c=>Zg(r.file+".pdf",c)).then(()=>i.textContent="Gespeichert",c=>{c&&c.code==="declined"||(a.textContent="Der Download ist in dieser Ansicht nicht m\xF6glich. Bitte versuchen Sie es im Browser am Computer noch einmal.",a.hidden=!1)}).finally(()=>{i.disabled=!1,setTimeout(()=>i.textContent=o,2200)})});document.addEventListener("click",n=>{let e=n.target.closest("[data-wz]");if(!e)return;let t=e.dataset.wz,i=$a[Ke.i],r=e.dataset.v;if(t==="start"){Ke.full=!0,Ed();return}if(t==="opt"){if(i.multi){let s=Ke.a[i.k]||(Ke.a[i.k]=[]),a=s.indexOf(r);a<0?s.push(r):s.splice(a,1)}else Ke.a[i.k]=r;Ke.full=!0}else if(t==="next")Ke.i===$a.length-1?(Ke.done=!0,Ke.full=!1):Ke.i++;else if(t==="back")Ke.i=Math.max(0,Ke.i-1);else if(t==="close")Ke.full=!1;else if(t==="tab")Ke.tab=+r;else if(t==="restart")Object.assign(Ke,{i:0,a:{},done:!1,tab:0,full:!0});else if(t==="copy"){let s=Re("#wzDoc").innerText;(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>e.textContent="Kopiert").catch(()=>e.textContent="Kopieren nicht m\xF6glich");return}Ed(),t==="next"&&Ke.done?Re("#wz").scrollIntoView({block:"start"}):Ke.full&&(Re("#wz").scrollTop=0)});Object.entries(ka).forEach(([n,e])=>{Yn["vorlage-"+n]=()=>it({crumb:[["tools","Tools"],["vorlagen","Vorlagen"],e.title],icon:"book",eyebrow:"Vorlage",h1:e.title,desc:e.teaser+(n==="bericht"?"":" Angaben in eckigen Klammern ersetzen Sie durch Ihre eigenen."),acts:[]})+ne(`<div class="dview" data-doc="${n}"></div><div style="margin-top:22px">${tr(n==="bericht"?"Arvenwerk AG ist eine Demo-Firma; der Bericht zeigt Aufbau und Umfang.":"Vorlage, keine Rechtsberatung. Lassen Sie das Dokument vor dem Einsatz von einer Fachperson pr\xFCfen.")}</div>`,"")+ne(De("Weitere Vorlagen","Im gleichen Aufbau")+S0(y0.filter(t=>t[4]!==n)),"sec rule")});Yn["ki-richtlinie"]=()=>`<div class="ainav"><div class="wrap"><b>KI-Sicherheitszentrum</b><a href="#schatten-ki">01 Schatten-KI</a><span class="cur">02 KI-Richtlinien-Paket</span><span>03 KI-Risiko-Check (bald)</span></div></div>
<section class="phero" style="padding-bottom:clamp(28px,4vw,52px)"><div class="wrap"><div class="phead"><div class="pk"><i class="sq"></i><b>KI-Governance</b></div><h1 class="h-l">Ihr kostenloses <span class="serif">KI-Richtlinien-Paket.</span></h1><p class="lead">Mitarbeitende sollen nicht raten m\xFCssen, was erlaubt ist. Erstellen Sie eine KI-Richtlinie, einen Leitfaden und eine Checkliste, an die sich Ihr Team halten kann.</p><div class="acts"><button class="btn btn--p" type="button" data-wz="start">Richtlinie erstellen</button></div></div></div></section>
<section class="wz" id="wz"></section>`+ne(De("So funktioniert es","Von der leeren Seite zum ersten Entwurf")+Ds(["Acht Fragen beantworten: Organisation, KI-Nutzung, Daten und Freigabeweg.","Titelseite ansehen: Ihre Richtlinie, geschrieben aus Ihren Antworten.","Freischalten: E-Mail angeben, alle Seiten sehen und als PDF herunterladen."]),"sec rule")+ne(De("Das steckt im Paket","Richtlinie, Leitfaden und Checkliste","Drei Unterlagen, die Ihr Team pr\xFCfen, anpassen und einsetzen kann.")+hi([["ki-richtlinie","Entwurf","KI-Richtlinie: ein gegliederter Ausgangspunkt, zugeschnitten auf Organisation, Daten und Nutzung.","binders","Erstellen"],["ki-richtlinie","F\xFCr das Team","Leitfaden f\xFCr Mitarbeitende: was erlaubt ist, wo man fragt und was tabu ist.","laptop","Erstellen"],["ki-richtlinie","F\xFCr die Einf\xFChrung","Checkliste: was vor, w\xE4hrend und nach der Einf\xFChrung zu tun ist.","boardroom","Erstellen"]]),"sec rule")+ne('<div class="eyebrow reveal">Vom Papier in die Praxis</div>'+kr("Regeln sind der Anfang.","Sichtbarkeit macht sie wirksam.","<p>Eine Richtlinie hilft erst, wenn Sie wissen, welche KI-Dienste tats\xE4chlich genutzt werden. Nox People zeigt es Ihnen.</p>",kn("people","Nox People ansehen"),Jt("kirl")+hn("people")),"sec rule");Ht.forEach(n=>{Yn[n.id]=()=>JM(n),n.subs.forEach(e=>Yn[e[0]]=()=>QM(Zn[e[0]]))});li.forEach(n=>Yn[n.id]=()=>ew(n));Ji.forEach(n=>Yn[n[0]]=()=>tw(n));Ei.forEach(n=>{Yn[n[0]]||(Yn[n[0]]=()=>x0(n))});E0={rating:"ratings",report:"berichte",treuhand:"finanz","it-dienstleister":"technologie",dsg:"revdsg",vertrauen:"sicherheit",versicherung:"finanz",lieferanten:"vendor"},uw=new Set(["login","check","demo","kontakt","karriere","anfrage","impressum","datenschutz","agb"]),Un={plattform:"plattform",loesungen:"loesungen","ki-sicherheit":"loesungen",leitfaden:"loesungen",tools:"tools",ressourcen:"ressourcen",methodik:"ressourcen",beispielbericht:"ressourcen"};Ht.forEach(n=>{Un[n.id]="plattform",n.subs.forEach(e=>Un[e[0]]="plattform")});Na.forEach(([n])=>Un[n]="plattform");Un.vorlagen="tools";Object.keys(ka).forEach(n=>Un["vorlage-"+n]="tools");li.forEach(n=>Un[n.id]="loesungen");hd.forEach(([n])=>Un[n]="ressourcen");Ji.forEach(n=>Un[n[0]]="ressourcen");Ei.forEach(n=>Un[n[0]]="tools");La.forEach(([n])=>Un[n]="unternehmen");c0=Re("#pages"),Lc=Re('[data-page="start"]'),Ad=Re("#cta"),Cc=null,Va="",Ec="",Ns=!1;try{Ns=localStorage.getItem("nox-lead")==="1"}catch{}Nc=(n=document)=>{Ns&&bt("[data-gate]",n).forEach(e=>{e.classList.remove("locked"),Re(".gate-in",e).removeAttribute("inert")})},A0=new IntersectionObserver(n=>n.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),A0.unobserve(e.target))}),{rootMargin:"0px 0px -8% 0px"}),Td=n=>bt(".reveal:not(.in)",n).forEach(e=>A0.observe(e)),dw={plattform:"plattform",loesungen:"loesungen",ressourcen:"ressourcen",tools:"tools",unternehmen:"ueber-uns"},T0={demo:["kontakt","Kontakt aufnehmen"]},fw=n=>[T0[n]?.[0],Zn[n]?.p.id,dw[Un[n]],"start"].find(t=>t&&t!==n&&(t==="start"||xt(t)))||"start";Ri=n=>decodeURIComponent((n||"").replace(/^#/,""))||"start";addEventListener("hashchange",()=>kc(Ri(location.hash)));addEventListener("popstate",()=>kc(Ri(location.hash)));document.addEventListener("click",n=>{let e=n.target.closest('a[href^="#"]');!e||n.defaultPrevented||n.metaKey||n.ctrlKey||(n.preventDefault(),e.dataset.plan&&(Ec=e.dataset.plan),R0(Ri(e.getAttribute("href"))))});Nd=(n,e)=>bt(".fsteps li",n).forEach((t,i)=>t.classList.toggle("on",i<e));document.addEventListener("submit",n=>{n.preventDefault();let e=n.target;if(e.dataset.go){Va=(e.domain?.value||"").trim().replace(/^https?:\/\//,"").replace(/\/.*$/,""),R0(e.dataset.go);return}let t=bt("[required]",e).find(r=>!r.closest("[hidden]")&&(!r.value.trim()||r.type==="email"&&!/^\S+@\S+\.\S+$/.test(r.value)));if(t){t.focus(),t.style.borderColor="var(--accent)",t.addEventListener("input",()=>t.style.borderColor="",{once:!0});return}if("scan"in e.dataset){let r=P0(e.domain.value),s=e.closest("[data-page]")||document,a=Re("[data-scanbox]",s)||e.closest("[data-scanbox]");a&&(a.scrollIntoView({block:"center",behavior:Za?"auto":"smooth"}),k0(a,r,a.dataset.focus||"",Cc||"check"));return}if("scanUnlock"in e.dataset){vw(e);return}if("steps"in e.dataset&&Re('[data-step="2"]',e).hidden){C0(e);return}if("unlock"in e.dataset){Ns=!0;try{localStorage.setItem("nox-lead","1")}catch{}Nc();let r=Re(`[data-page="${Cc}"]`)||Lc;Dc(r),bt(".gate-note",r).forEach(s=>s.hidden=!1);return}let i=Re(".form-msg",e);i&&(i.hidden=!1),"steps"in e.dataset&&Nd(e,3)});pw="https://lkbsfctauvbzpyspkcdw.supabase.co/functions/v1/nox-check",mw=[["dns","DNS-Eintr\xE4ge abfragen"],["dns","DNSSEC, CAA und Nameserver"],["mail","E-Mail-Schutz: SPF, DKIM, DMARC"],["web","HTTPS und Zertifikat"],["web","Sicherheits-Header der Website"],["","Note berechnen"]],I0={ok:"In Ordnung",warn:"Verbessern",fail:"Handeln",info:"Hinweis"},h0={fail:0,warn:1,info:2,ok:3},u0=n=>new Promise(e=>setTimeout(e,n)),P0=n=>(n||"").trim().toLowerCase().replace(/^[a-z]+:\/\//,"").replace(/[/?#].*$/,"").replace(/^www\./,""),D0=async n=>{let e=await fetch(pw,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)}),t={};try{t=await e.json()}catch{}if(!e.ok)throw new Error(t.message||"Die Pr\xFCfung ist gerade nicht erreichbar. Bitte sp\xE4ter erneut versuchen.");return t},Ac=(n,e)=>`<div class="sc-head"><span class="mono">${e==="mail"?"E-Mail-Schutz-Check":"Schnell-Check von aussen"}</span><b>${ci(n)}</b></div>`,gw=n=>`<div class="sc-parts">${n.map(e=>`<div><span>${e.name}</span><i><b style="width:${e.score}%"></b></i><em>${e.score}</em></div>`).join("")}</div>`,L0=n=>`<div class="sc-grade">${Rc(n.score/10,n.letter,92)}<div><b>${n.score} <small>/ 1000</small></b><span>${n.findings.fail} zum Handeln \xB7 ${n.findings.warn} zum Verbessern \xB7 ${n.findings.ok} in Ordnung</span></div></div>${gw(n.parts)}`,N0=(n,e)=>[...n].sort((t,i)=>(e&&t.cat===e!=(i.cat===e)?t.cat===e?-1:1:0)||h0[t.status]-h0[i.status]),Rd=n=>`<form class="pform" novalidate data-scan><div class="capture"><input type="text" name="domain" placeholder="ihre-domain.ch" autocapitalize="none" spellcheck="false" required aria-label="Domain"><button class="btn btn--p" type="submit">${n} ${Gt}</button></div><span class="hint">Kostenlos. Gepr\xFCft wird nur, was \xF6ffentlich sichtbar ist.</span></form>`;document.addEventListener("click",n=>{let e=n.target.closest("[data-scan-again]");if(!e)return;let t=e.closest("[data-scanbox]");t.innerHTML=Rd(t.dataset.btn||"Domain pr\xFCfen"),Re("input",t).focus()});Mn=Re("#nav"),nr=Re("#mega"),Ps=Re("#megaIn"),kd=Re("#scrim"),Fr=Re("#mnav"),Cd=Re("#burger"),_w={finanz:"bank",technologie:"code",gesundheit:"health",bildung:"cap",industrie:"factory",handel:"box"},bw={ressourcen:"book",blog:"news",labs:"flask",glossar:"abc",events:"cal"},Fa=n=>n.replace('loading="lazy"','loading="eager"'),Mc=(n,e,t,i)=>`<a class="iitem" href="#${n}">${Fn(e)}<b>${t}</b>${i?`<small>${i}</small>`:""}</a>`,Ua=(n,e,t,i,r,s)=>`<div class="mfeat">${s?`<div class="mh">${s}</div>`:""}<a class="tpic" href="#${i}" tabindex="-1" aria-hidden="true">${n}</a>${s?"":`<div class="mh" style="margin-bottom:10px">${e}</div>`}<p>${t}</p>${kn(i,r)}</div>`,Fd=[["methodik","Methodik","So entsteht eine Note: Skala, Kategorien, Pr\xFCftiefe.","layers"],["beispielbericht","Bericht-Vorschau","Ein vollst\xE4ndiger Nox-Bericht zum Durchbl\xE4ttern.","report"],...["glossar","blog","events","labs"].map(n=>{let e=hd.find(t=>t[0]===n);return[n,e[1],e[2],bw[n]]})],xw={"ueber-uns":"users",karriere:"cap",kontakt:"mail",partner:"vendor",support:"bell",presse:"news"},yw=n=>{let e=Math.ceil(n.length/2),t=[];for(let i=0;i<e;i++)t.push(n[i]),n[i+e]&&t.push(n[i+e]);return t},Sw={plattform:()=>{let n=Ht.filter(t=>xt(t.id)),e=Na.filter(([t])=>xt(t));return`<div class="mega-grid" style="grid-template-columns:repeat(${n.length},minmax(0,1fr))">${n.map(t=>`<div class="mega-col">${Fn(t.icon)}<h4>${t.h}</h4><p>${t.tag}</p>${kn(t.id,"Mehr erfahren")}<ul>${t.subs.filter(i=>xt(i[0])).map(i=>`<li><a href="#${i[0]}">${i[1]}</a></li>`).join("")}</ul></div>`).join("")}</div>${e.length?`<div class="mega-foot"><b>Plattform</b>${e.map(([t,i])=>`<a href="#${t}">${i}</a>`).join("")}</div>`:""}`},loesungen:()=>`<div class="mg mg-sol">${(xt("touren")?Ua(Fa(Jt("tour"))+hn("vendor"),"","Klicken Sie sich in Ihrem eigenen Tempo durch die Nox-Plattform.","touren","Touren ansehen","Produkt-Tour ansehen"):Ua(Fa(Jt("tour"))+hn("rating"),"","F\xFCnf Blickwinkel auf Ihr Risiko, eine Note als gemeinsame Sprache.","plattform","Plattform ansehen","Plattform im \xDCberblick")).replace('class="tpic"','class="tpic mini"')}${Ua(Fa(rt("laptop")),"","Ihre Mitarbeitenden nutzen KI l\xE4ngst. Sehen Sie, wohin die Daten gehen, setzen Sie verst\xE4ndliche Regeln und sichern Sie den Einsatz in drei Schritten.","ki-sicherheit","KI-Sicherheitszentrum ansehen","KI-Sicherheitszentrum")}<div><div class="mh">Branchen</div><div class="igrid">${li.filter(n=>Dr(n.id)).map(n=>Mc(n.id,_w[n.id],n.name,n.short)).join("")}</div></div></div>`,ressourcen:()=>{let n=Ji.filter(e=>xt(e[0]));return`<div class="mg mg-res"><div class="mfeat"><div class="mh" style="margin-bottom:10px">Lieferanten-Risiko-Management</div><p>Alles, was Sie brauchen, um ein Lieferanten-Programm aufzubauen: geordnet nach der Aufgabe, vor der Sie gerade stehen.</p>${kn("leitfaden","Zum Leitfaden")}</div><div><div class="mh rule">Lernen</div><div class="igrid">${Fd.filter(e=>Dr(e[0])).map(e=>Mc(e[0],e[3],e[1],e[2])).join("")}</div></div></div>${n.length?`<div class="mega-foot"><b>Compliance</b>${n.map(e=>`<a href="#${e[0]}">${e[1]}</a>`).join("")}</div>`:""}`},tools:()=>{let n=yw(Ei.filter(e=>e[0]!=="ki-richtlinie"&&Dr(e[0])).sort((e,t)=>Ai(e[0])-Ai(t[0])));return`<div class="mg mg-tools">${Ua(Fa(rt("desk")),"KI-Richtlinien-Generator","Erstellen Sie kostenlos eine KI-Richtlinie samt Checkliste f\xFCr Ihr Team.","ki-richtlinie","KI-Richtlinie erstellen")}<div><div class="mh rule">Tools</div><div class="igrid">${n.map(e=>Mc(e[0],e[7],e[1],e[2])).join("")}</div></div></div>`},unternehmen:()=>`<div class="mg mg-co2">${Ua(Fa(rt("alps")),"\xDCber Nox","Ein Projekt aus der Schweiz, im Aufbau und offen \xFCber den eigenen Stand.","ueber-uns","Mehr \xFCber Nox")}<div><div class="mh rule">Unternehmen</div><div class="igrid">${La.filter(([n])=>Dr(n)&&n!=="sicherheit").map(([n,e,t])=>Mc(n,xw[n]||"flag",e,t)).join("")}</div></div></div>`},Ur=null,Ic=0,F0=()=>document.documentElement.style.setProperty("--mtop",Math.round(Mn.getBoundingClientRect().bottom)+"px");bt("[data-menu]",Mn).forEach(n=>{n.addEventListener("click",()=>Ur===n.dataset.menu?Ci():d0(n.dataset.menu)),n.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&performance.now()>Ic&&(clearTimeout(Md),Md=setTimeout(()=>d0(n.dataset.menu),Ur?40:140))}),n.addEventListener("pointerleave",()=>clearTimeout(Md))});bt(".nav-links>a, .nav-cta, .logo",Mn).forEach(n=>n.addEventListener("pointerenter",e=>{e.pointerType==="mouse"&&Ur&&Ci()}));nr.addEventListener("pointerleave",n=>{n.pointerType==="mouse"&&!(n.relatedTarget&&Mn.contains(n.relatedTarget))&&Ci()});kd.addEventListener("click",Ci);addEventListener("keydown",n=>{n.key==="Escape"&&Ci()});za=(n,e)=>`<details><summary>${n}<i class="chev"></i></summary><div class="sub">${e}</div></details>`,Ti=n=>n.map(([e,t])=>`<a href="#${e}">${t}</a>`).join(""),er=n=>n.filter(([e])=>Dr(e));Fr.innerHTML=za("Plattform",Ti(er([["plattform","\xDCbersicht"]]))+Ht.filter(n=>xt(n.id)).map(n=>`<span class="grp">${n.h}</span>${Ti([[n.id,n.name],...n.subs.filter(e=>xt(e[0])).map(e=>[e[0],e[1]])])}`).join("")+`<span class="grp">Mehr</span>${Ti(er(Na.slice(1)))}`)+za("L\xF6sungen",Ti(er([["ki-sicherheit","KI-Sicherheitszentrum"],["leitfaden","Leitfaden Lieferanten-Risiko"]]))+`<span class="grp">Branchen</span>${Ti(er(li.map(n=>[n.id,n.name])))}`)+(xt("preise")?'<a class="top" href="#preise">Preise</a>':"")+za("Ressourcen",Ti(er(Fd))+`<span class="grp">Compliance</span>${Ti(er(Ji.map(n=>[n[0],n[1]])))}`)+za("Tools",Ti(er(Ei.map(n=>[n[0],n[1]])).sort((n,e)=>Ai(n[0])-Ai(e[0]))))+(xt("kunden")?'<a class="top" href="#kunden">Kunden</a>':"")+za("Unternehmen",Ti(er(La)))+`<div class="acts">${xt("demo")?'<a class="btn btn--p" href="#demo">Demo buchen</a>':""}<a class="btn btn--g" href="#login">Login</a></div>`;zr(Fr);bt(".nav-links>a",Mn).forEach(n=>{xt(Ri(n.getAttribute("href")))||n.remove()});bt(".nav-cta a",Mn).forEach(n=>{xt(Ri(n.getAttribute("href")))||n.remove()});Cd.addEventListener("click",()=>{if(!!Fr.classList.contains("show"))return Ci();F0(),Fr.classList.add("show"),Mn.classList.add("open"),Cd.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden"});addEventListener("scroll",()=>{Mn.classList.toggle("stuck",scrollY>4),Ic=Math.max(Ic,performance.now()+300)},{passive:!0});addEventListener("resize",()=>{innerWidth>1200&&Fr.classList.contains("show")&&Ci()});Lr=(n,e)=>{let t=e.filter(([i])=>xt(i));return t.length?`<div><h4>${n}</h4><ul>${t.map(([i,r])=>`<li><a href="#${i}">${r}</a></li>`).join("")}</ul></div>`:""};Re("#fcols").innerHTML=Lr("Plattform",[...Na,["preise","Preise"]])+Lr("Produkte",Ht.map(n=>[n.id,n.h]).concat([["asm","Angriffsfl\xE4chen-Management"],["schatten-ki","Schatten-KI"]]))+Lr("L\xF6sungen",[["ki-sicherheit","KI-Sicherheit"],...li.map(n=>[n.id,n.name]),["leitfaden","Leitfaden"]])+Lr("Compliance",Ji.map(n=>[n[0],n[1]]))+Lr("Ressourcen",[["ressourcen","\xDCbersicht"],...Fd.map(([n,e])=>[n,e])])+Lr("Tools",Ei.map(n=>[n[0],n[1]]))+Lr("Unternehmen",[...La.map(([n,e])=>[n,e]),["kunden","Kunden"],["login","Login"]]);Re("#fcols").style.setProperty("--n",Re("#fcols").children.length);bt("footer .f-bot a").forEach(n=>{xt(Ri(n.getAttribute("href")))||n.remove()});zr(Lc);zr(Ad);for(let n of["marq"]){let e=Re("#"+n);e.innerHTML+=e.innerHTML,bt(":scope > *",e).slice(e.children.length/2).forEach(t=>t.setAttribute("aria-hidden","true"))}(function(){let e=Re("#typed"),t=["Domain","Lieferanten","Mitarbeitenden","Marke"];if(Za)return;let i=0,r=t[0].length,s=-1,a=34;setInterval(()=>{if(a>0){a--;return}r+=s,e.textContent=t[i].slice(0,r),s<0&&r===0?(i=(i+1)%t.length,s=1,a=4):s>0&&r===t[i].length&&(s=-1,a=34)},62)})();Ka=Re("#tabs"),f0=Re("#tabpanel");Ka.innerHTML=Ht.map((n,e)=>`<button class="tab" role="tab" type="button" data-tab="${n.id}" aria-selected="${e===0}" tabindex="${e?-1:0}">${Fn(n.icon)}${n.h}</button>`).join("");Ka.addEventListener("click",n=>{let e=n.target.closest(".tab");e&&Ud(e.dataset.tab)});Ka.addEventListener("keydown",n=>{let e=Ht.findIndex(i=>i.id===Re('.tab[aria-selected="true"]',Ka).dataset.tab),t=n.key==="ArrowRight"?1:n.key==="ArrowLeft"?-1:0;t&&(n.preventDefault(),Ud(Ht[(e+t+Ht.length)%Ht.length].id,!0))});Ud(Ht[0].id);Ya=Re("#acc"),zd=Re("#accTabs"),Pc=li.slice(0,4);Ya.innerHTML=Pc.map((n,e)=>`<div class="acc-card${e===0?" on":""}" data-i="${e}" role="group" aria-label="${n.name}">${rt(n.photo,"",!0)}<div class="acc-in"><div><h3>${n.name}</h3><span class="tag">Anwendungsfall</span></div><div class="acc-foot"><p>${n.card}</p><a class="btn btn--s" href="#${n.id}">L\xF6sung ansehen ${Gt}</a></div></div></div>`).join("");zr(Ya);zd.innerHTML=Pc.map((n,e)=>`<button type="button" data-i="${e}" class="${e===0?"on":""}">${n.name}</button>`).join("");Ha=0,Pd=!1;Ya.addEventListener("click",n=>{let e=n.target.closest(".acc-card");e&&!e.classList.contains("on")&&!n.target.closest("a")&&Fc(+e.dataset.i,!0)});zd.addEventListener("click",n=>{let e=n.target.closest("button");e&&Fc(+e.dataset.i,!0)});new IntersectionObserver(([n])=>{Pd=n.isIntersecting,Pd?Fc(Ha):clearTimeout(Id)},{threshold:.3}).observe(Ya);Re("#recogPic").innerHTML=rt("report","Hand h\xE4lt ein ausgedrucktes Berichtsblatt im Lampenlicht");Dd=Re("#globe"),Ld=null;try{Ld=new Intl.DisplayNames(["de-CH"],{type:"region"})}catch{}Mw=n=>{try{return Ld&&/^[A-Z]{2}$/.test(n.id)&&Ld.of(n.id)||n.properties.n}catch{return n.properties.n}};Ag(Dd,{accent:"#e5383b",name:Mw,chip:n=>`<span>${n}</span>`});new MutationObserver(()=>{Dd.dataset.state==="nogl"&&(Re("#gMsg").textContent="Die 3D-Weltkugel braucht WebGL. In diesem Browser ist es ausgeschaltet.")}).observe(Dd,{attributes:!0,attributeFilter:["data-state"]});for(let n of["laptop","desk","alps"])new Image().src=`img/${n}.jpg`;Td(document);kc(Ri(location.hash),!1)});fetch("pages.json",{cache:"no-store"}).then(n=>n.ok?n.json():null).catch(()=>null).then(n=>(window.NOX_PAGES=n,Promise.resolve().then(()=>(U0(),ww))));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
