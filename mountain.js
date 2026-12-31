(()=>{var ax=0,Up=1,cx=2;var Jm=1,od=2,xs=3,Ji=0,Bn=1,Ue=2,Zs=0,Io=1,xl=2,Np=3,Fp=4,lx=5,Dr=100,hx=101,ux=102,fx=103,dx=104,px=200,mx=201,gx=202,xx=203,Uu=204,Nu=205,vx=206,_x=207,yx=208,Mx=209,bx=210,wx=211,Sx=212,Tx=213,Ex=214,Fu=0,Ou=1,Bu=2,Do=3,zu=4,Vu=5,Hu=6,Gu=7,$m=0,Ax=1,Cx=2,Js=0,Rx=1,Ix=2,Px=3,kx=4,Lx=5,Dx=6,Ux=7;var Km=300,Uo=301,No=302,Wu=303,Xu=304,Yl=306,$s=1e3,Nr=1001,qu=1002,Kn=1003,Nx=1004;var Uc=1005;var ci=1006,eu=1007;var vs=1008;var bs=1009,jm=1010,Qm=1011,Ha=1012,ad=1013,Fr=1014,Zi=1015,Ka=1016,cd=1017,ld=1018,Fo=1020,t0=35902,e0=1021,n0=1022,Ai=1023,i0=1024,s0=1025,Po=1026,Oo=1027,ja=1028,hd=1029,r0=1030,ud=1031;var fd=1033,fl=33776,dl=33777,pl=33778,ml=33779,Yu=35840,Zu=35841,Ju=35842,$u=35843,Ku=36196,ju=37492,Qu=37496,tf=37808,ef=37809,nf=37810,sf=37811,rf=37812,of=37813,af=37814,cf=37815,lf=37816,hf=37817,uf=37818,ff=37819,df=37820,pf=37821,gl=36492,mf=36494,gf=36495,o0=36283,xf=36284,vf=36285,_f=36286;var vl=2300,yf=2301,nu=2302,Op=2400,Bp=2401,zp=2402;var Fx=3200,Ox=3201;var a0=0,Bx=1,Ys="",dn="srgb",qo="srgb-linear",Zl="linear",Se="srgb";var lo=7680;var Vp=519,zx=512,Vx=513,Hx=514,c0=515,Gx=516,Wx=517,Xx=518,qx=519,Mf=35044,Jl=35048;var Hp="300 es",_s=2e3,_l=2001,Ks=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gp=1234567,Fa=Math.PI/180,Ga=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function pn(n,t,e){return Math.max(t,Math.min(e,n))}function dd(n,t){return(n%t+t)%t}function Yx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Zx(n,t,e){return n!==t?(e-n)/(t-n):0}function Oa(n,t,e){return(1-e)*n+e*t}function Jx(n,t,e,i){return Oa(n,t,1-Math.exp(-e*i))}function $x(n,t=1){return t-Math.abs(dd(n,t*2)-t)}function Kx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Qx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function tv(n,t){return n+Math.random()*(t-n)}function ev(n){return n*(.5-Math.random())}function nv(n){n!==void 0&&(Gp=n);let t=Gp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function iv(n){return n*Fa}function sv(n){return n*Ga}function rv(n){return(n&n-1)===0&&n!==0}function ov(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function av(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cv(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),h=r((t+i)/2),l=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*l,c*u,c*f,o*h);break;case"YZY":n.set(c*f,o*l,c*u,o*h);break;case"ZXZ":n.set(c*u,c*f,o*l,o*h);break;case"XZX":n.set(o*l,c*g,c*d,o*h);break;case"YXY":n.set(c*d,o*l,c*g,o*h);break;case"ZYZ":n.set(c*g,c*d,o*l,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xe={DEG2RAD:Fa,RAD2DEG:Ga,generateUUID:ys,clamp:pn,euclideanModulo:dd,mapLinear:Yx,inverseLerp:Zx,lerp:Oa,damp:Jx,pingpong:$x,smoothstep:Kx,smootherstep:jx,randInt:Qx,randFloat:tv,randFloatSpread:ev,seededRandom:nv,degToRad:iv,radToDeg:sv,isPowerOfTwo:rv,ceilPowerOfTwo:ov,floorPowerOfTwo:av,setQuaternionFromProperEuler:cv,normalize:Me,denormalize:Ti},Et=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,a,o,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,h)}set(t,e,i,s,r,a,o,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],l=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],S=s[1],_=s[4],v=s[7],A=s[2],T=s[5],E=s[8];return r[0]=a*x+o*S+c*A,r[3]=a*m+o*_+c*T,r[6]=a*p+o*v+c*E,r[1]=h*x+l*S+u*A,r[4]=h*m+l*_+u*T,r[7]=h*p+l*v+u*E,r[2]=f*x+d*S+g*A,r[5]=f*m+d*_+g*T,r[8]=f*p+d*v+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8];return e*a*l-e*o*h-i*r*l+i*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],u=l*a-o*h,f=o*c-l*r,d=h*r-a*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*h-l*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-h*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(iu.makeScale(t,e)),this}rotate(t){return this.premultiply(iu.makeRotation(-t)),this}translate(t,e){return this.premultiply(iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},iu=new Kt;function l0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function yl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lv(){let n=yl("canvas");return n.style.display="block",n}var Wp={};function Ua(n){n in Wp||(Wp[n]=!0,console.warn(n))}function hv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function uv(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fv(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(n.r=ko(n.r),n.g=ko(n.g),n.b=ko(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ys?Zl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xp=[.64,.33,.3,.6,.15,.06],qp=[.2126,.7152,.0722],Yp=[.3127,.329],Zp=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[qo]:{primaries:Xp,whitePoint:Yp,transfer:Zl,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:qp,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:Xp,whitePoint:Yp,transfer:Se,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:qp,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}});var ho,bf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ho===void 0&&(ho=yl("canvas")),ho.width=t.width,ho.height=t.height;let i=ho.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ho}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ms(e[i]/255)*255):e[i]=Ms(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dv=0,Ml=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(su(s[a].image)):r.push(su(s[a]))}else r=su(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pv=0,zn=class n extends Ks{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Nr,s=Nr,r=ci,a=vs,o=Ai,c=bs,h=n.DEFAULT_ANISOTROPY,l=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=ys(),this.name="",this.source=new Ml(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Km)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case Nr:t.x=t.x<0?0:1;break;case qu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case Nr:t.y=t.y<0?0:1;break;case qu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Km;zn.DEFAULT_ANISOTROPY=1;var We=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],l=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(d+1)/2,A=(p+1)/2,T=(l+f)/4,E=(u+x)/4,I=(g+m)/4;return _>v&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=E/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=I/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-l)/S,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wf=class extends Ks{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new zn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ml(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ws=class extends wf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},bl=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sf=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var js=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],h=i[s+1],l=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||h!==d||l!==g){let m=1-o,p=c*f+h*d+l*g+u*x,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),T=Math.atan2(A,p*S);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}let v=o*S;if(c=c*m+f*v,h=h*m+d*v,l=l*m+g*v,u=u*m+x*v,m===1-o){let A=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=A,h*=A,l*=A,u*=A}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],h=i[s+2],l=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+l*u+c*d-h*f,t[e+1]=c*g+l*f+h*u-o*d,t[e+2]=h*g+l*d+o*f-c*u,t[e+3]=l*g-o*u-c*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(i/2),l=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*l*u+h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u-f*d*g;break;case"YXZ":this._x=f*l*u+h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u+f*d*g;break;case"ZXY":this._x=f*l*u-h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u-f*d*g;break;case"ZYX":this._x=f*l*u-h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u+f*d*g;break;case"YZX":this._x=f*l*u+h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u-f*d*g;break;case"XZY":this._x=f*l*u-h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],l=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(l-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,l=e._w;return this._x=i*l+a*o+s*h-r*c,this._y=s*l+a*c+r*o-i*h,this._z=r*l+a*h+i*c-s*o,this._w=a*l-i*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,o),u=Math.sin((1-e)*l)/h,f=Math.sin(e*l)/h;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($p.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($p.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*i),l=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*h+a*u-o*l,this.y=i+c*l+o*h-r*u,this.z=s+c*u+r*l-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ru.copy(this).projectOnVector(t),this.sub(ru)}reflect(t){return this.sub(ru.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ru=new U,$p=new js,jn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nc.copy(i.boundingBox)),Nc.applyMatrix4(t.matrixWorld),this.union(Nc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ta),Fc.subVectors(this.max,Ta),uo.subVectors(t.a,Ta),fo.subVectors(t.b,Ta),po.subVectors(t.c,Ta),Vs.subVectors(fo,uo),Hs.subVectors(po,fo),Ar.subVectors(uo,po);let e=[0,-Vs.z,Vs.y,0,-Hs.z,Hs.y,0,-Ar.z,Ar.y,Vs.z,0,-Vs.x,Hs.z,0,-Hs.x,Ar.z,0,-Ar.x,-Vs.y,Vs.x,0,-Hs.y,Hs.x,0,-Ar.y,Ar.x,0];return!ou(e,uo,fo,po,Fc)||(e=[1,0,0,0,1,0,0,0,1],!ou(e,uo,fo,po,Fc))?!1:(Oc.crossVectors(Vs,Hs),e=[Oc.x,Oc.y,Oc.z],ou(e,uo,fo,po,Fc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fs=[new U,new U,new U,new U,new U,new U,new U,new U],Mi=new U,Nc=new jn,uo=new U,fo=new U,po=new U,Vs=new U,Hs=new U,Ar=new U,Ta=new U,Fc=new U,Oc=new U,Cr=new U;function ou(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cr.fromArray(n,r);let o=s.x*Math.abs(Cr.x)+s.y*Math.abs(Cr.y)+s.z*Math.abs(Cr.z),c=t.dot(Cr),h=e.dot(Cr),l=i.dot(Cr);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var mv=new jn,Ea=new U,au=new U,Ss=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):mv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(au.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(au)),this.expandByPoint(Ea.copy(t.center).sub(au))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ds=new U,cu=new U,Bc=new U,Gs=new U,lu=new U,zc=new U,hu=new U,Bo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){cu.copy(t).add(e).multiplyScalar(.5),Bc.copy(e).sub(t).normalize(),Gs.copy(this.origin).sub(cu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Bc),o=Gs.dot(this.direction),c=-Gs.dot(Bc),h=Gs.lengthSq(),l=Math.abs(1-a*a),u,f,d,g;if(l>0)if(u=a*c-o,f=a*o-c,g=r*l,u>=0)if(f>=-g)if(f<=g){let x=1/l;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+h;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cu).addScaledVector(Bc,f),d}intersectSphere(t,e){ds.subVectors(t.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),l>=0?(r=(t.min.y-f.y)*l,a=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,a=(t.min.y-f.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,i,s,r){lu.subVectors(e,t),zc.subVectors(i,t),hu.crossVectors(lu,zc);let a=this.direction.dot(hu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gs.subVectors(this.origin,t);let c=o*this.direction.dot(zc.crossVectors(Gs,zc));if(c<0)return null;let h=o*this.direction.dot(lu.cross(Gs));if(h<0||c+h>a)return null;let l=-o*Gs.dot(hu);return l<0?null:this.at(l/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class n{constructor(t,e,i,s,r,a,o,c,h,l,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,h,l,u,f,d,g,x,m)}set(t,e,i,s,r,a,o,c,h,l,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=l,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/mo.setFromMatrixColumn(t,0).length(),r=1/mo.setFromMatrixColumn(t,1).length(),a=1/mo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*l,d=a*u,g=o*l,x=o*u;e[0]=c*l,e[4]=-c*u,e[8]=h,e[1]=d+g*h,e[5]=f-x*h,e[9]=-o*c,e[2]=x-f*h,e[6]=g+d*h,e[10]=a*c}else if(t.order==="YXZ"){let f=c*l,d=c*u,g=h*l,x=h*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*l,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*l,d=c*u,g=h*l,x=h*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*l,e[9]=x-f*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*l,d=a*u,g=o*l,x=o*u;e[0]=c*l,e[4]=g*h-d,e[8]=f*h+x,e[1]=c*u,e[5]=x*h+f,e[9]=d*h-g,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*h,g=o*c,x=o*h;e[0]=c*l,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*l,e[9]=-o*l,e[2]=-h*l,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*h,g=o*c,x=o*h;e[0]=c*l,e[4]=-u,e[8]=h*l,e[1]=f*u+x,e[5]=a*l,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*l,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gv,t,xv)}lookAt(t,e,i){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ws.crossVectors(i,Zn),Ws.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ws.crossVectors(i,Zn)),Ws.normalize(),Vc.crossVectors(Zn,Ws),s[0]=Ws.x,s[4]=Vc.x,s[8]=Zn.x,s[1]=Ws.y,s[5]=Vc.y,s[9]=Zn.y,s[2]=Ws.z,s[6]=Vc.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],l=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],_=i[7],v=i[11],A=i[15],T=s[0],E=s[4],I=s[8],w=s[12],M=s[1],P=s[5],D=s[9],z=s[13],H=s[2],N=s[6],X=s[10],nt=s[14],J=s[3],ct=s[7],dt=s[11],Tt=s[15];return r[0]=a*T+o*M+c*H+h*J,r[4]=a*E+o*P+c*N+h*ct,r[8]=a*I+o*D+c*X+h*dt,r[12]=a*w+o*z+c*nt+h*Tt,r[1]=l*T+u*M+f*H+d*J,r[5]=l*E+u*P+f*N+d*ct,r[9]=l*I+u*D+f*X+d*dt,r[13]=l*w+u*z+f*nt+d*Tt,r[2]=g*T+x*M+m*H+p*J,r[6]=g*E+x*P+m*N+p*ct,r[10]=g*I+x*D+m*X+p*dt,r[14]=g*w+x*z+m*nt+p*Tt,r[3]=S*T+_*M+v*H+A*J,r[7]=S*E+_*P+v*N+A*ct,r[11]=S*I+_*D+v*X+A*dt,r[15]=S*w+_*z+v*nt+A*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],l=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*h*u-r*o*f+i*h*f+s*o*d-i*c*d)+x*(+e*c*d-e*h*f+r*a*f-s*a*d+s*h*l-r*c*l)+m*(+e*h*u-e*o*d-r*a*u+i*a*d+r*o*l-i*h*l)+p*(-s*o*l-e*c*u+e*o*f+s*a*u-i*a*f+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*h-x*f*h+x*c*d-o*m*d-u*c*p+o*f*p,_=g*f*h-l*m*h-g*c*d+a*m*d+l*c*p-a*f*p,v=l*x*h-g*u*h+g*o*d-a*x*d-l*o*p+a*u*p,A=g*u*c-l*x*c-g*o*f+a*x*f+l*o*m-a*u*m,T=e*S+i*_+s*v+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=S*E,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*E,t[2]=(o*m*r-x*c*r+x*s*h-i*m*h-o*s*p+i*c*p)*E,t[3]=(u*c*r-o*f*r-u*s*h+i*f*h+o*s*d-i*c*d)*E,t[4]=_*E,t[5]=(l*m*r-g*f*r+g*s*d-e*m*d-l*s*p+e*f*p)*E,t[6]=(g*c*r-a*m*r-g*s*h+e*m*h+a*s*p-e*c*p)*E,t[7]=(a*f*r-l*c*r+l*s*h-e*f*h-a*s*d+e*c*d)*E,t[8]=v*E,t[9]=(g*u*r-l*x*r-g*i*d+e*x*d+l*i*p-e*u*p)*E,t[10]=(a*x*r-g*o*r+g*i*h-e*x*h-a*i*p+e*o*p)*E,t[11]=(l*o*r-a*u*r-l*i*h+e*u*h+a*i*d-e*o*d)*E,t[12]=A*E,t[13]=(l*x*s-g*u*s+g*i*f-e*x*f-l*i*m+e*u*m)*E,t[14]=(g*o*s-a*x*s-g*i*c+e*x*c+a*i*m-e*o*m)*E,t[15]=(a*u*s-l*o*s+l*i*c-e*u*c-a*i*f+e*o*f)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,h=r*a,l=r*o;return this.set(h*a+i,h*o-s*c,h*c+s*o,0,h*o+s*c,l*o+i,l*c-s*a,0,h*c-s*o,l*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,l=a+a,u=o+o,f=r*h,d=r*l,g=r*u,x=a*l,m=a*u,p=o*u,S=c*h,_=c*l,v=c*u,A=i.x,T=i.y,E=i.z;return s[0]=(1-(x+p))*A,s[1]=(d+v)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+_)*E,s[9]=(m-S)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=mo.set(s[0],s[1],s[2]).length(),a=mo.set(s[4],s[5],s[6]).length(),o=mo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);let h=1/r,l=1/a,u=1/o;return bi.elements[0]*=h,bi.elements[1]*=h,bi.elements[2]*=h,bi.elements[4]*=l,bi.elements[5]*=l,bi.elements[6]*=l,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=_s){let c=this.elements,h=2*r/(e-t),l=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(o===_s)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===_l)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=_s){let c=this.elements,h=1/(e-t),l=1/(i-s),u=1/(a-r),f=(e+t)*h,d=(i+s)*l,g,x;if(o===_s)g=(a+r)*u,x=-2*u;else if(o===_l)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},mo=new U,bi=new Zt,gv=new U(0,0,0),xv=new U(1,1,1),Ws=new U,Vc=new U,Zn=new U,Kp=new Zt,jp=new js,$i=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jp.setFromEuler(this),this.setFromQuaternion(jp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vv=0,Qp=new U,go=new js,ps=new Zt,Hc=new U,Aa=new U,_v=new U,yv=new js,tm=new U(1,0,0),em=new U(0,1,0),nm=new U(0,0,1),im={type:"added"},Mv={type:"removed"},xo={type:"childadded",child:null},uu={type:"childremoved",child:null},Ze=class n extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new $i,i=new js,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Kt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return go.setFromAxisAngle(t,e),this.quaternion.multiply(go),this}rotateOnWorldAxis(t,e){return go.setFromAxisAngle(t,e),this.quaternion.premultiply(go),this}rotateX(t){return this.rotateOnAxis(tm,t)}rotateY(t){return this.rotateOnAxis(em,t)}rotateZ(t){return this.rotateOnAxis(nm,t)}translateOnAxis(t,e){return Qp.copy(t).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tm,t)}translateY(t){return this.translateOnAxis(em,t)}translateZ(t){return this.translateOnAxis(nm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hc.copy(t):Hc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Aa,Hc,this.up):ps.lookAt(Hc,Aa,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),go.setFromRotationMatrix(ps),this.quaternion.premultiply(go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(im),xo.child=t,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mv),uu.child=t,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(im),xo.child=t,this.dispatchEvent(xo),xo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,t,_v),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,yv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),l=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new U(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new U,ms=new U,fu=new U,gs=new U,vo=new U,_o=new U,sm=new U,du=new U,pu=new U,mu=new U,gu=new We,xu=new We,vu=new We,Ei=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wi.subVectors(s,e),ms.subVectors(i,e),fu.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(ms),c=wi.dot(fu),h=ms.dot(ms),l=ms.dot(fu),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*c-o*l)*f,g=(a*l-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gs.x),c.addScaledVector(a,gs.y),c.addScaledVector(o,gs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return gu.setScalar(0),xu.setScalar(0),vu.setScalar(0),gu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,i),vu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gu,r.x),a.addScaledVector(xu,r.y),a.addScaledVector(vu,r.z),a}static isFrontFacing(t,e,i,s){return wi.subVectors(i,e),ms.subVectors(t,e),wi.cross(ms).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),wi.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;vo.subVectors(s,i),_o.subVectors(r,i),du.subVectors(t,i);let c=vo.dot(du),h=_o.dot(du);if(c<=0&&h<=0)return e.copy(i);pu.subVectors(t,s);let l=vo.dot(pu),u=_o.dot(pu);if(l>=0&&u<=l)return e.copy(s);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return a=c/(c-l),e.copy(i).addScaledVector(vo,a);mu.subVectors(t,r);let d=vo.dot(mu),g=_o.dot(mu);if(g>=0&&d<=g)return e.copy(r);let x=d*h-c*g;if(x<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(_o,o);let m=l*g-d*u;if(m<=0&&u-l>=0&&d-g>=0)return sm.subVectors(r,s),o=(u-l)/(u-l+(d-g)),e.copy(s).addScaledVector(sm,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(vo,a).addScaledVector(_o,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},h0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xs={h:0,s:0,l:0},Gc={h:0,s:0,l:0};function _u(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=dd(t,1),e=pn(e,0,1),i=pn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_u(a,r,t+1/3),this.g=_u(a,r,t),this.b=_u(a,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let i=h0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return he.fromWorkingColorSpace(Mn.copy(this),t),Math.round(pn(Mn.r*255,0,255))*65536+Math.round(pn(Mn.g*255,0,255))*256+Math.round(pn(Mn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Mn.copy(this),e);let i=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let u=a-o;switch(h=l<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=dn){he.fromWorkingColorSpace(Mn.copy(this),t);let e=Mn.r,i=Mn.g,s=Mn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xs),this.setHSL(Xs.h+t,Xs.s+e,Xs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xs),t.getHSL(Gc);let i=Oa(Xs.h,Gc.h,e),s=Oa(Xs.s,Gc.s,e),r=Oa(Xs.l,Gc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ut;ut.NAMES=h0;var bv=0,Ki=class extends Ks{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=ys(),this.name="",this.blending=Io,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=Nu,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Io&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uu&&(i.blendSrc=this.blendSrc),this.blendDst!==Nu&&(i.blendDst=this.blendDst),this.blendEquation!==Dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},li=class extends Ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=$m,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new U,Wc=new Et,hn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mf,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wc.fromBufferAttribute(this,e),Wc.applyMatrix3(t),this.setXY(e,Wc.x,Wc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mf&&(t.usage=this.usage),t}};var wl=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sl=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},wv=0,ai=new Zt,yu=new Ze,yo=new U,Jn=new jn,Ca=new jn,ln=new U,Qt=class n extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?Sl:wl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,i){return ai.makeTranslation(t,e,i),this.applyMatrix4(ai),this}scale(t,e,i){return ai.makeScale(t,e,i),this.applyMatrix4(ai),this}lookAt(t){return yu.lookAt(t),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Jn.min,Ca.min),Jn.expandByPoint(ln),ln.addVectors(Jn.max,Ca.max),Jn.expandByPoint(ln)):(Jn.expandByPoint(Ca.min),Jn.expandByPoint(Ca.max))}Jn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)ln.fromBufferAttribute(o,h),c&&(yo.fromBufferAttribute(t,h),ln.add(yo)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<i.count;I++)o[I]=new U,c[I]=new U;let h=new U,l=new U,u=new U,f=new Et,d=new Et,g=new Et,x=new U,m=new U;function p(I,w,M){h.fromBufferAttribute(i,I),l.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),l.sub(h),u.sub(h),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(l).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(l,-g.x).multiplyScalar(P),o[I].add(x),o[w].add(x),o[M].add(x),c[I].add(m),c[w].add(m),c[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,w=S.length;I<w;++I){let M=S[I],P=M.start,D=M.count;for(let z=P,H=P+D;z<H;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new U,v=new U,A=new U,T=new U;function E(I){A.fromBufferAttribute(s,I),T.copy(A);let w=o[I];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(T,w);let P=v.dot(c[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,P)}for(let I=0,w=S.length;I<w;++I){let M=S[I],P=M.start,D=M.count;for(let z=P,H=P+D;z<H;z+=3)E(t.getX(z+0)),E(t.getX(z+1)),E(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,h=new U,l=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(l),c.add(l),h.add(l),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,c){let h=o.array,l=o.itemSize,u=o.normalized,f=new h.constructor(c.length*l),d=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*l;for(let p=0;p<l;p++)f[g++]=h[d++]}return new hn(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let l=0,u=h.length;l<u;l++){let f=h[l],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];l.push(d.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],u=r[h];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,l=a.length;h<l;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rm=new Zt,Rr=new Bo,Xc=new Ss,om=new U,qc=new U,Yc=new U,Zc=new U,Mu=new U,Jc=new U,am=new U,$c=new U,Xe=class extends Ze{constructor(t=new Qt,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Jc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=o[c],u=r[c];l!==0&&(Mu.fromBufferAttribute(u,t),a?Jc.addScaledVector(Mu,l):Jc.addScaledVector(Mu.sub(e),l))}e.add(Jc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xc.copy(i.boundingSphere),Xc.applyMatrix4(r),Rr.copy(t.ray).recast(t.near),!(Xc.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(Xc,om)===null||Rr.origin.distanceToSquared(om)>(t.far-t.near)**2))&&(rm.copy(r).invert(),Rr.copy(t.ray).applyMatrix4(rm),!(i.boundingBox!==null&&Rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,A=_;v<A;v+=3){let T=o.getX(v),E=o.getX(v+1),I=o.getX(v+2);s=Kc(this,p,t,i,h,l,u,T,E,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=Kc(this,a,t,i,h,l,u,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,A=_;v<A;v+=3){let T=v,E=v+1,I=v+2;s=Kc(this,p,t,i,h,l,u,T,E,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,_=m+1,v=m+2;s=Kc(this,a,t,i,h,l,u,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sv(n,t,e,i,s,r,a,o){let c;if(t.side===Bn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Ji,o),c===null)return null;$c.copy(o),$c.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo($c);return h<e.near||h>e.far?null:{distance:h,point:$c.clone(),object:n}}function Kc(n,t,e,i,s,r,a,o,c,h){n.getVertexPosition(o,qc),n.getVertexPosition(c,Yc),n.getVertexPosition(h,Zc);let l=Sv(n,t,e,i,qc,Yc,Zc,am);if(l){let u=new U;Ei.getBarycoord(am,qc,Yc,Zc,u),s&&(l.uv=Ei.getInterpolatedAttribute(s,o,c,h,u,new Et)),r&&(l.uv1=Ei.getInterpolatedAttribute(r,o,c,h,u,new Et)),a&&(l.normal=Ei.getInterpolatedAttribute(a,o,c,h,u,new U),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:c,c:h,normal:new U,materialIndex:0};Ei.getNormal(qc,Yc,Zc,f.normal),l.face=f,l.barycoord=u}return l}var Qs=class n extends Qt{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],l=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(u,2));function g(x,m,p,S,_,v,A,T,E,I,w){let M=v/E,P=A/I,D=v/2,z=A/2,H=T/2,N=E+1,X=I+1,nt=0,J=0,ct=new U;for(let dt=0;dt<X;dt++){let Tt=dt*P-z;for(let Wt=0;Wt<N;Wt++){let fe=Wt*M-D;ct[x]=fe*S,ct[m]=Tt*_,ct[p]=H,h.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[p]=T>0?1:-1,l.push(ct.x,ct.y,ct.z),u.push(Wt/E),u.push(1-dt/I),nt+=1}}for(let dt=0;dt<I;dt++)for(let Tt=0;Tt<E;Tt++){let Wt=f+Tt+N*dt,fe=f+Tt+N*(dt+1),Q=f+(Tt+1)+N*(dt+1),ot=f+(Tt+1)+N*dt;c.push(Wt,fe,ot),c.push(fe,Q,ot),J+=6}o.addGroup(d,J,w),d+=J,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=zo(n[e]);for(let s in i)t[s]=i[s]}return t}function Tv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function u0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Ev={clone:zo,merge:Cn},Av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ji=class extends Ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Av,this.fragmentShader=Cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zo(t.uniforms),this.uniformsGroups=Tv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Tl=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=_s}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qs=new U,cm=new Et,lm=new Et,$n=class extends Tl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qs.x,qs.y).multiplyScalar(-t/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qs.x,qs.y).multiplyScalar(-t/qs.z)}getViewSize(t,e){return this.getViewBounds(t,cm,lm),e.subVectors(lm,cm)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/h,s*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mo=-90,bo=1,Tf=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $n(Mo,bo,t,e);s.layers=this.layers,this.add(s);let r=new $n(Mo,bo,t,e);r.layers=this.layers,this.add(r);let a=new $n(Mo,bo,t,e);a.layers=this.layers,this.add(a);let o=new $n(Mo,bo,t,e);o.layers=this.layers,this.add(o);let c=new $n(Mo,bo,t,e);c.layers=this.layers,this.add(c);let h=new $n(Mo,bo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===_s)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_l)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,l),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},El=class extends zn{constructor(t,e,i,s,r,a,o,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:Uo,super(t,e,i,s,r,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ef=class extends ws{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new El(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qs(5,5,5),r=new ji({name:"CubemapFromEquirect",uniforms:zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Zs});r.uniforms.tEquirect.value=e;let a=new Xe(s,r),o=e.minFilter;return e.minFilter===vs&&(e.minFilter=ci),new Tf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},bu=new U,Rv=new U,Iv=new Kt,Si=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=bu.subVectors(i,e).cross(Rv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Iv.getNormalMatrix(t),s=this.coplanarPoint(bu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ir=new Ss,jc=new U,Or=class{constructor(t=new Si,e=new Si,i=new Si,s=new Si,r=new Si,a=new Si){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_s){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],l=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],S=s[13],_=s[14],v=s[15];if(i[0].setComponents(c-r,f-h,m-d,v-p).normalize(),i[1].setComponents(c+r,f+h,m+d,v+p).normalize(),i[2].setComponents(c+a,f+l,m+g,v+S).normalize(),i[3].setComponents(c-a,f-l,m-g,v-S).normalize(),i[4].setComponents(c-o,f-u,m-x,v-_).normalize(),e===_s)i[5].setComponents(c+o,f+u,m+x,v+_).normalize();else if(e===_l)i[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){return Ir.center.set(0,0,0),Ir.radius=.7071067811865476,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jc.x=s.normal.x>0?t.max.x:t.min.x,jc.y=s.normal.y>0?t.max.y:t.min.y,jc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function f0(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pv(n){let t=new WeakMap;function e(o,c){let h=o.array,l=o.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,l),o.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let l=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,l);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(h,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var tr=class n extends Qt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),h=o+1,l=c+1,u=t/o,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<l;p++){let S=p*f-a;for(let _=0;_<h;_++){let v=_*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let _=S+h*p,v=S+h*(p+1),A=S+1+h*(p+1),T=S+1+h*p;d.push(_,v,T),d.push(v,A,T)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ov=`#ifdef USE_AOMAP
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
#endif`,Bv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zv=`#ifdef USE_BATCHING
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
#endif`,Vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xv=`#ifdef USE_IRIDESCENCE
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
#endif`,qv=`#ifdef USE_BUMPMAP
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e_=`#define PI 3.141592653589793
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
} // validated`,n_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i_=`vec3 transformedNormal = objectNormal;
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
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",l_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,__=`#ifdef USE_GRADIENTMAP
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
}`,y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w_=`uniform bool receiveShadow;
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
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,T_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R_=`PhysicalMaterial material;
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
#endif`,I_=`struct PhysicalMaterial {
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
}`,P_=`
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
#endif`,k_=`#if defined( RE_IndirectDiffuse )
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V_=`#if defined( USE_POINTS_UV )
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
#endif`,H_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`#ifdef USE_MORPHTARGETS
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
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ty=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gy=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vy=`#ifdef USE_SKINNING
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
#endif`,_y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,My=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ky=`uniform sampler2D t2D;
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`#include <common>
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
}`,Oy=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,By=`#define DISTANCE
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
}`,zy=`#define DISTANCE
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,Zy=`#define LAMBERT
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
}`,Jy=`#define MATCAP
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
}`,$y=`#define MATCAP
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
}`,Ky=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,Qy=`#define PHONG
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
}`,tM=`#define PHONG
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
}`,eM=`#define STANDARD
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
}`,nM=`#define STANDARD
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
}`,iM=`#define TOON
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
}`,sM=`#define TOON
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
}`,rM=`uniform float size;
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
}`,oM=`uniform vec3 diffuse;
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
}`,aM=`#include <common>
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
}`,cM=`uniform vec3 color;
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
}`,lM=`uniform float rotation;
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
}`,hM=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:kv,alphahash_pars_fragment:Lv,alphamap_fragment:Dv,alphamap_pars_fragment:Uv,alphatest_fragment:Nv,alphatest_pars_fragment:Fv,aomap_fragment:Ov,aomap_pars_fragment:Bv,batching_pars_vertex:zv,batching_vertex:Vv,begin_vertex:Hv,beginnormal_vertex:Gv,bsdfs:Wv,iridescence_fragment:Xv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Yv,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:$v,color_fragment:Kv,color_pars_fragment:jv,color_pars_vertex:Qv,color_vertex:t_,common:e_,cube_uv_reflection_fragment:n_,defaultnormal_vertex:i_,displacementmap_pars_vertex:s_,displacementmap_vertex:r_,emissivemap_fragment:o_,emissivemap_pars_fragment:a_,colorspace_fragment:c_,colorspace_pars_fragment:l_,envmap_fragment:h_,envmap_common_pars_fragment:u_,envmap_pars_fragment:f_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:S_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:g_,fog_fragment:x_,fog_pars_fragment:v_,gradientmap_pars_fragment:__,lightmap_pars_fragment:y_,lights_lambert_fragment:M_,lights_lambert_pars_fragment:b_,lights_pars_begin:w_,lights_toon_fragment:T_,lights_toon_pars_fragment:E_,lights_phong_fragment:A_,lights_phong_pars_fragment:C_,lights_physical_fragment:R_,lights_physical_pars_fragment:I_,lights_fragment_begin:P_,lights_fragment_maps:k_,lights_fragment_end:L_,logdepthbuf_fragment:D_,logdepthbuf_pars_fragment:U_,logdepthbuf_pars_vertex:N_,logdepthbuf_vertex:F_,map_fragment:O_,map_pars_fragment:B_,map_particle_fragment:z_,map_particle_pars_fragment:V_,metalnessmap_fragment:H_,metalnessmap_pars_fragment:G_,morphinstance_vertex:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:Y_,morphtarget_vertex:Z_,normal_fragment_begin:J_,normal_fragment_maps:$_,normal_pars_fragment:K_,normal_pars_vertex:j_,normal_vertex:Q_,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:oy,premultiplied_alpha_fragment:ay,project_vertex:cy,dithering_fragment:ly,dithering_pars_fragment:hy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:vy,skinning_vertex:_y,skinnormal_vertex:yy,specularmap_fragment:My,specularmap_pars_fragment:by,tonemapping_fragment:wy,tonemapping_pars_fragment:Sy,transmission_fragment:Ty,transmission_pars_fragment:Ey,uv_pars_fragment:Ay,uv_pars_vertex:Cy,uv_vertex:Ry,worldpos_vertex:Iy,background_vert:Py,background_frag:ky,backgroundCube_vert:Ly,backgroundCube_frag:Dy,cube_vert:Uy,cube_frag:Ny,depth_vert:Fy,depth_frag:Oy,distanceRGBA_vert:By,distanceRGBA_frag:zy,equirect_vert:Vy,equirect_frag:Hy,linedashed_vert:Gy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:Zy,meshmatcap_vert:Jy,meshmatcap_frag:$y,meshnormal_vert:Ky,meshnormal_frag:jy,meshphong_vert:Qy,meshphong_frag:tM,meshphysical_vert:eM,meshphysical_frag:nM,meshtoon_vert:iM,meshtoon_frag:sM,points_vert:rM,points_frag:oM,shadow_vert:aM,shadow_frag:cM,sprite_vert:lM,sprite_frag:hM},vt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Yi={basic:{uniforms:Cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ut(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Cn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Cn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ut(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Cn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Cn([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Cn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Cn([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Cn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Cn([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Cn([vt.common,vt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Cn([vt.lights,vt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Yi.physical={uniforms:Cn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Qc={r:0,b:0,g:0},Pr=new $i,uM=new Zt;function fM(n,t,e,i,s,r,a){let o=new ut(0),c=r===!0?0:1,h,l,u=null,f=0,d=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function x(S){let _=!1,v=g(S);v===null?p(o,c):v&&v.isColor&&(p(v,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Yl)?(l===void 0&&(l=new Xe(new Qs(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:zo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Pr.copy(_.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(uM.makeRotationFromEuler(Pr)),l.material.toneMapped=he.getTransfer(v.colorSpace)!==Se,(u!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new Xe(new tr(2,2),new ji({name:"BackgroundMaterial",uniforms:zo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=he.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function p(S,_){S.getRGB(Qc,u0(n)),i.buffers.color.setClear(Qc.r,Qc.g,Qc.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:x,addToRenderList:m}}function dM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(M,P,D,z,H){let N=!1,X=u(z,D,P);r!==X&&(r=X,h(r.object)),N=d(M,z,D,H),N&&g(M,z,D,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,v(M,P,D,z),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function h(M){return n.bindVertexArray(M)}function l(M){return n.deleteVertexArray(M)}function u(M,P,D){let z=D.wireframe===!0,H=i[M.id];H===void 0&&(H={},i[M.id]=H);let N=H[P.id];N===void 0&&(N={},H[P.id]=N);let X=N[z];return X===void 0&&(X=f(c()),N[z]=X),X}function f(M){let P=[],D=[],z=[];for(let H=0;H<e;H++)P[H]=0,D[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,P,D,z){let H=r.attributes,N=P.attributes,X=0,nt=D.getAttributes();for(let J in nt)if(nt[J].location>=0){let dt=H[J],Tt=N[J];if(Tt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),dt===void 0||dt.attribute!==Tt||Tt&&dt.data!==Tt.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function g(M,P,D,z){let H={},N=P.attributes,X=0,nt=D.getAttributes();for(let J in nt)if(nt[J].location>=0){let dt=N[J];dt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let Tt={};Tt.attribute=dt,dt&&dt.data&&(Tt.data=dt.data),H[J]=Tt,X++}r.attributes=H,r.attributesNum=X,r.index=z}function x(){let M=r.newAttributes;for(let P=0,D=M.length;P<D;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let D=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;D[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),H[M]!==P&&(n.vertexAttribDivisor(M,P),H[M]=P)}function S(){let M=r.newAttributes,P=r.enabledAttributes;for(let D=0,z=P.length;D<z;D++)P[D]!==M[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function _(M,P,D,z,H,N,X){X===!0?n.vertexAttribIPointer(M,P,D,H,N):n.vertexAttribPointer(M,P,D,z,H,N)}function v(M,P,D,z){x();let H=z.attributes,N=D.getAttributes(),X=P.defaultAttributeValues;for(let nt in N){let J=N[nt];if(J.location>=0){let ct=H[nt];if(ct===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let dt=ct.normalized,Tt=ct.itemSize,Wt=t.get(ct);if(Wt===void 0)continue;let fe=Wt.buffer,Q=Wt.type,ot=Wt.bytesPerElement,Rt=Q===n.INT||Q===n.UNSIGNED_INT||ct.gpuType===ad;if(ct.isInterleavedBufferAttribute){let gt=ct.data,zt=gt.stride,Ht=ct.offset;if(gt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<J.locationSize;Yt++)p(J.location+Yt,gt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Yt=0;Yt<J.locationSize;Yt++)m(J.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Yt=0;Yt<J.locationSize;Yt++)_(J.location+Yt,Tt/J.locationSize,Q,dt,zt*ot,(Ht+Tt/J.locationSize*Yt)*ot,Rt)}else{if(ct.isInstancedBufferAttribute){for(let gt=0;gt<J.locationSize;gt++)p(J.location+gt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let gt=0;gt<J.locationSize;gt++)m(J.location+gt);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let gt=0;gt<J.locationSize;gt++)_(J.location+gt,Tt/J.locationSize,Q,dt,Tt*ot,Tt/J.locationSize*gt*ot,Rt)}}else if(X!==void 0){let dt=X[nt];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(J.location,dt);break;case 3:n.vertexAttrib3fv(J.location,dt);break;case 4:n.vertexAttrib4fv(J.location,dt);break;default:n.vertexAttrib1fv(J.location,dt)}}}}S()}function A(){I();for(let M in i){let P=i[M];for(let D in P){let z=P[D];for(let H in z)l(z[H].object),delete z[H];delete P[D]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let D in P){let z=P[D];for(let H in z)l(z[H].object),delete z[H];delete P[D]}delete i[M.id]}function E(M){for(let P in i){let D=i[P];if(D[M.id]===void 0)continue;let z=D[M.id];for(let H in z)l(z[H].object),delete z[H];delete D[M.id]}}function I(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function pM(n,t,e){let i;function s(h){i=h}function r(h,l){n.drawArrays(i,h,l),e.update(l,i,1)}function a(h,l,u){u!==0&&(n.drawArraysInstanced(i,h,l,u),e.update(l,i,u))}function o(h,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,u);let d=0;for(let g=0;g<u;g++)d+=l[g];e.update(d,i,1)}function c(h,l,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)a(h[g],l[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,l,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=l[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function mM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Ai&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===Ka&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==bs&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zi&&!I)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function gM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Si,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?l(null):h();else{let S=r?0:i,_=S*4,v=p.clippingState||null;c.value=v,v=l(g,f,_,d);for(let A=0;A!==_;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function xM(n){let t=new WeakMap;function e(a,o){return o===Wu?a.mapping=Uo:o===Xu&&(a.mapping=No),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wu||o===Xu)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Ef(c.height);return h.fromEquirectangularTexture(n,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Vo=class extends Tl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ro=4,hm=[.125,.215,.35,.446,.526,.582],Ur=20,wu=new Vo,um=new ut,Su=null,Tu=0,Eu=0,Au=!1,Lr=(1+Math.sqrt(5))/2,wo=1/Lr,fm=[new U(-Lr,wo,0),new U(Lr,wo,0),new U(-wo,0,Lr),new U(wo,0,Lr),new U(0,Lr,-wo),new U(0,Lr,wo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Al=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Su=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Su,Tu,Eu),this._renderer.xr.enabled=Au,t.scissorTest=!1,tl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Uo||t.mapping===No?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Su=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Eu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Ka,format:Ai,colorSpace:qo,depthBuffer:!1},s=dm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vM(r)),this._blurMaterial=_M(r,t,e)}return s}_compileMaterial(t){let e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,wu)}_sceneToCubeUV(t,e,i,s){let o=new $n(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(um),l.toneMapping=Js,l.autoClear=!1;let d=new li({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),g=new Xe(new Qs,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(um),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(h[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,h[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,h[p]));let _=this._cubeSize;tl(s,S*_,p>2?_:0,_,_),l.setRenderTarget(s),x&&l.render(g,o),l.render(t,o)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=f,l.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Uo||t.mapping===No;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;tl(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,wu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fm[(s-r-1)%fm.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Xe(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ur-1),x=r/g,m=isFinite(r)?1+Math.floor(l*x):Ur;m>Ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ur}`);let p=[],S=0;for(let E=0;E<Ur;++E){let I=E/x,w=Math.exp(-I*I/2);p.push(w),E===0?S+=w:E<m&&(S+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let v=this._sizeLods[s],A=3*v*(s>_-Ro?s-_+Ro:0),T=4*(this._cubeSize-v);tl(e,A,T,3*v,2*v),c.setRenderTarget(e),c.render(u,wu)}};function vM(n){let t=[],e=[],i=[],s=n,r=n-Ro+1+hm.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Ro?c=hm[a-n+Ro-1]:a===0&&(c=0),i.push(c);let h=1/(o-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,I=T>2?0:-1,w=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];S.set(w,x*g*T),_.set(f,m*g*T);let M=[T,T,T,T,T,T];v.set(M,p*g*T)}let A=new Qt;A.setAttribute("position",new hn(S,x)),A.setAttribute("uv",new hn(_,m)),A.setAttribute("faceIndex",new hn(v,p)),t.push(A),s>Ro&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function dm(n,t,e){let i=new ws(n,t,e);return i.texture.mapping=Yl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function _M(n,t,e){let i=new Float32Array(Ur),s=new U(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pd(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function pm(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pd(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function mm(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function pd(){return`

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
	`}function yM(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,h=c===Wu||c===Xu,l=c===Uo||c===No;if(h||l){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Al(n)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return h&&d&&d.height>0||l&&d&&s(d)?(e===null&&(e=new Al(n)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,h=6;for(let l=0;l<h;l++)o[l]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function MM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ua("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bM(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let _=0,v=S.length;_<v;_+=3){let A=S[_+0],T=S[_+1],E=S[_+2];f.push(A,T,T,E,E,A)}}else if(g!==void 0){let S=g.array;x=g.version;for(let _=0,v=S.length/3-1;_<v;_+=3){let A=_+0,T=_+1,E=_+2;f.push(A,T,T,E,E,A)}}else return;let m=new(l0(f)?Sl:wl)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function l(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:l}}function wM(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function h(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function l(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)h(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function SM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function TM(n,t,e){let i=new WeakMap,s=new We;function r(a,o,c){let h=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,f=i.get(o);if(f===void 0||f.count!==u){let w=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*A*4*u),E=new bl(T,v,A,u);E.type=Zi,E.needsUpdate=!0;let I=_*4;for(let M=0;M<u;M++){let P=m[M],D=p[M],z=S[M],H=v*A*4*M;for(let N=0;N<P.count;N++){let X=N*I;d===!0&&(s.fromBufferAttribute(P,N),T[H+X+0]=s.x,T[H+X+1]=s.y,T[H+X+2]=s.z,T[H+X+3]=0),g===!0&&(s.fromBufferAttribute(D,N),T[H+X+4]=s.x,T[H+X+5]=s.y,T[H+X+6]=s.z,T[H+X+7]=0),x===!0&&(s.fromBufferAttribute(z,N),T[H+X+8]=s.x,T[H+X+9]=s.y,T[H+X+10]=s.z,T[H+X+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Et(v,A)},i.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function EM(n,t,e,i){let s=new WeakMap;function r(c){let h=i.render.frame,l=c.geometry,u=t.get(c,l);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Cl=class extends zn{constructor(t,e,i,s,r,a,o,c,h,l=Po){if(l!==Po&&l!==Oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===Po&&(i=Fr),i===void 0&&l===Oo&&(i=Fo),super(null,s,r,a,o,c,l,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Kn,this.minFilter=c!==void 0?c:Kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},d0=new zn,gm=new Cl(1,1),p0=new bl,m0=new Sf,g0=new El,xm=[],vm=[],_m=new Float32Array(16),ym=new Float32Array(9),Mm=new Float32Array(4);function Yo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xm[s];if(r===void 0&&(r=new Float32Array(s),xm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $l(n,t){let e=vm[t];e===void 0&&(e=new Int32Array(t),vm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function AM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function CM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function RM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function IM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function PM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;Mm.set(i),n.uniformMatrix2fv(this.addr,!1,Mm),rn(e,i)}}function kM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;ym.set(i),n.uniformMatrix3fv(this.addr,!1,ym),rn(e,i)}}function LM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;_m.set(i),n.uniformMatrix4fv(this.addr,!1,_m),rn(e,i)}}function DM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function UM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function OM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function BM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function zM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function VM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function HM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gm.compareFunction=c0,r=gm):r=d0,e.setTexture2D(t||r,s)}function GM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||m0,s)}function WM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||g0,s)}function XM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||p0,s)}function qM(n){switch(n){case 5126:return AM;case 35664:return CM;case 35665:return RM;case 35666:return IM;case 35674:return PM;case 35675:return kM;case 35676:return LM;case 5124:case 35670:return DM;case 35667:case 35671:return UM;case 35668:case 35672:return NM;case 35669:case 35673:return FM;case 5125:return OM;case 36294:return BM;case 36295:return zM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return GM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}function YM(n,t){n.uniform1fv(this.addr,t)}function ZM(n,t){let e=Yo(t,this.size,2);n.uniform2fv(this.addr,e)}function JM(n,t){let e=Yo(t,this.size,3);n.uniform3fv(this.addr,e)}function $M(n,t){let e=Yo(t,this.size,4);n.uniform4fv(this.addr,e)}function KM(n,t){let e=Yo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jM(n,t){let e=Yo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function QM(n,t){let e=Yo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function tb(n,t){n.uniform1iv(this.addr,t)}function eb(n,t){n.uniform2iv(this.addr,t)}function nb(n,t){n.uniform3iv(this.addr,t)}function ib(n,t){n.uniform4iv(this.addr,t)}function sb(n,t){n.uniform1uiv(this.addr,t)}function rb(n,t){n.uniform2uiv(this.addr,t)}function ob(n,t){n.uniform3uiv(this.addr,t)}function ab(n,t){n.uniform4uiv(this.addr,t)}function cb(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||d0,r[a])}function lb(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||m0,r[a])}function hb(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||g0,r[a])}function ub(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||p0,r[a])}function fb(n){switch(n){case 5126:return YM;case 35664:return ZM;case 35665:return JM;case 35666:return $M;case 35674:return KM;case 35675:return jM;case 35676:return QM;case 5124:case 35670:return tb;case 35667:case 35671:return eb;case 35668:case 35672:return nb;case 35669:case 35673:return ib;case 5125:return sb;case 36294:return rb;case 36295:return ob;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return hb;case 36289:case 36303:case 36311:case 36292:return ub}}var Af=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qM(e.type)}},Cf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fb(e.type)}},Rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function bm(n,t){n.seq.push(t),n.map[t.id]=t}function db(n,t,e){let i=n.name,s=i.length;for(Cu.lastIndex=0;;){let r=Cu.exec(i),a=Cu.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){bm(e,h===void 0?new Af(o,n,t):new Cf(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Rf(o),bm(e,u)),e=u}}}var Lo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);db(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function wm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var pb=37297,mb=0;function gb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Sm=new Kt;function xb(n){he._getMatrix(Sm,he.workingColorSpace,n);let t=`mat3( ${Sm.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Zl:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+gb(n.getShaderSource(t),a)}else return s}function vb(n,t){let e=xb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _b(n,t){let e;switch(t){case Rx:e="Linear";break;case Ix:e="Reinhard";break;case Px:e="Cineon";break;case kx:e="ACESFilmic";break;case Dx:e="AgX";break;case Ux:e="Neutral";break;case Lx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new U;function yb(){he.getLuminanceCoefficients(el);let n=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function bb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function wb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Na(n){return n!==""}function Em(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Am(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(n){return n.replace(Sb,Eb)}var Tb=new Map;function Eb(n,t){let e=jt[t];if(e===void 0){let i=Tb.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return If(e)}var Ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(n){return n.replace(Ab,Cb)}function Cb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rm(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Rb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jm?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===od?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xs&&(t="SHADOWMAP_TYPE_VSM"),t}function Ib(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Uo:case No:t="ENVMAP_TYPE_CUBE";break;case Yl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pb(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case No:t="ENVMAP_MODE_REFRACTION";break}return t}function kb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $m:t="ENVMAP_BLENDING_MULTIPLY";break;case Ax:t="ENVMAP_BLENDING_MIX";break;case Cx:t="ENVMAP_BLENDING_ADD";break}return t}function Lb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Db(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Rb(e),h=Ib(e),l=Pb(e),u=kb(e),f=Lb(e),d=Mb(e),g=bb(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Na).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Na).join(`
`),p.length>0&&(p+=`
`)):(m=[Rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),p=[Rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Js?"#define TONE_MAPPING":"",e.toneMapping!==Js?jt.tonemapping_pars_fragment:"",e.toneMapping!==Js?_b("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,vb("linearToOutputTexel",e.outputColorSpace),yb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),a=If(a),a=Em(a,e),a=Am(a,e),o=If(o),o=Em(o,e),o=Am(o,e),a=Cm(a),o=Cm(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=S+m+a,v=S+p+o,A=wm(s,s.VERTEX_SHADER,_),T=wm(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(A).trim(),H=s.getShaderInfoLog(T).trim(),N=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,T);else{let nt=Tm(s,A,"vertex"),J=Tm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+nt+`
`+J)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(z===""||H==="")&&(X=!1);X&&(P.diagnostics={runnable:N,programLog:D,vertexShader:{log:z,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(A),s.deleteShader(T),I=new Lo(s,x),w=wb(s,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,pb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mb++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var Ub=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kf(t),e.set(t,i)),i}},kf=class{constructor(t){this.id=Ub++,this.code=t,this.usedTimes=0}};function Nb(n,t,e,i,s,r,a){let o=new Wa,c=new Pf,h=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,D,z){let H=D.fog,N=z.geometry,X=w.isMeshStandardMaterial?D.environment:null,nt=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),J=nt&&nt.mapping===Yl?nt.image.height:null,ct=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let dt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Tt=dt!==void 0?dt.length:0,Wt=0;N.morphAttributes.position!==void 0&&(Wt=1),N.morphAttributes.normal!==void 0&&(Wt=2),N.morphAttributes.color!==void 0&&(Wt=3);let fe,Q,ot,Rt;if(ct){let ye=Yi[ct];fe=ye.vertexShader,Q=ye.fragmentShader}else fe=w.vertexShader,Q=w.fragmentShader,c.update(w),ot=c.getVertexShaderID(w),Rt=c.getFragmentShaderID(w);let gt=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),Ht=z.isInstancedMesh===!0,Yt=z.isBatchedMesh===!0,we=!!w.map,se=!!w.matcap,He=!!nt,V=!!w.aoMap,vn=!!w.lightMap,re=!!w.bumpMap,ie=!!w.normalMap,Vt=!!w.displacementMap,Ee=!!w.emissiveMap,Y=!!w.metalnessMap,R=!!w.roughnessMap,b=w.anisotropy>0,L=w.clearcoat>0,G=w.dispersion>0,W=w.iridescence>0,q=w.sheen>0,ft=w.transmission>0,tt=b&&!!w.anisotropyMap,lt=L&&!!w.clearcoatMap,Ut=L&&!!w.clearcoatNormalMap,st=L&&!!w.clearcoatRoughnessMap,xt=W&&!!w.iridescenceMap,At=W&&!!w.iridescenceThicknessMap,Dt=q&&!!w.sheenColorMap,yt=q&&!!w.sheenRoughnessMap,ee=!!w.specularMap,Gt=!!w.specularColorMap,pe=!!w.specularIntensityMap,F=ft&&!!w.transmissionMap,_t=ft&&!!w.thicknessMap,j=!!w.gradientMap,et=!!w.alphaMap,wt=w.alphaTest>0,Mt=!!w.alphaHash,Jt=!!w.extensions,Ge=Js;w.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let _n={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:Q,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:Rt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Yt,batchingColor:Yt&&z._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&z.instanceColor!==null,instancingMorph:Ht&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:qo,alphaToCoverage:!!w.alphaToCoverage,map:we,matcap:se,envMap:He,envMapMode:He&&nt.mapping,envMapCubeUVHeight:J,aoMap:V,lightMap:vn,bumpMap:re,normalMap:ie,displacementMap:f&&Vt,emissiveMap:Ee,normalMapObjectSpace:ie&&w.normalMapType===Bx,normalMapTangentSpace:ie&&w.normalMapType===a0,metalnessMap:Y,roughnessMap:R,anisotropy:b,anisotropyMap:tt,clearcoat:L,clearcoatMap:lt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:st,dispersion:G,iridescence:W,iridescenceMap:xt,iridescenceThicknessMap:At,sheen:q,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:ee,specularColorMap:Gt,specularIntensityMap:pe,transmission:ft,transmissionMap:F,thicknessMap:_t,gradientMap:j,opaque:w.transparent===!1&&w.blending===Io&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:wt,alphaHash:Mt,combine:w.combine,mapUv:we&&x(w.map.channel),aoMapUv:V&&x(w.aoMap.channel),lightMapUv:vn&&x(w.lightMap.channel),bumpMapUv:re&&x(w.bumpMap.channel),normalMapUv:ie&&x(w.normalMap.channel),displacementMapUv:Vt&&x(w.displacementMap.channel),emissiveMapUv:Ee&&x(w.emissiveMap.channel),metalnessMapUv:Y&&x(w.metalnessMap.channel),roughnessMapUv:R&&x(w.roughnessMap.channel),anisotropyMapUv:tt&&x(w.anisotropyMap.channel),clearcoatMapUv:lt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:At&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(w.sheenRoughnessMap.channel),specularMapUv:ee&&x(w.specularMap.channel),specularColorMapUv:Gt&&x(w.specularColorMap.channel),specularIntensityMapUv:pe&&x(w.specularIntensityMap.channel),transmissionMapUv:F&&x(w.transmissionMap.channel),thicknessMapUv:_t&&x(w.thicknessMap.channel),alphaMapUv:et&&x(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ie||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!N.attributes.uv&&(we||et),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:z.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:we&&w.map.isVideoTexture===!0&&he.getTransfer(w.map.colorSpace)===Se,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&he.getTransfer(w.emissiveMap.colorSpace)===Se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ue,flipSided:w.side===Bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Jt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&w.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _n.vertexUv1s=h.has(1),_n.vertexUv2s=h.has(2),_n.vertexUv3s=h.has(3),h.clear(),_n}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(S(M,w),_(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function S(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let M=g[w.type],P;if(M){let D=Yi[M];P=Ev.clone(D.uniforms)}else P=w.uniforms;return P}function A(w,M){let P;for(let D=0,z=l.length;D<z;D++){let H=l[D];if(H.cacheKey===M){P=H,++P.usedTimes;break}}return P===void 0&&(P=new Db(n,M,w,r),l.push(P)),P}function T(w){if(--w.usedTimes===0){let M=l.indexOf(w);l[M]=l[l.length-1],l.pop(),w.destroy()}}function E(w){c.remove(w)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:l,dispose:I}}function Fb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ob(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Im(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,f){e.length>1&&e.sort(u||Ob),i.length>1&&i.sort(f||Im),s.length>1&&s.sort(f||Im)}function l(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:l,sort:h}}function Bb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Pm,n.set(i,[a])):s>=r.length?(a=new Pm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function zb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ut};break;case"SpotLight":e={position:new U,direction:new U,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Vb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hb=0;function Gb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Wb(n){let t=new zb,e=Vb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new U);let s=new U,r=new Zt,a=new Zt;function o(h){let l=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,_=0,v=0,A=0,T=0,E=0;h.sort(Gb);for(let w=0,M=h.length;w<M;w++){let P=h[w],D=P.color,z=P.intensity,H=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=D.r*z,u+=D.g*z,f+=D.b*z;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],z);E++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,J=e.get(P);J.shadowIntensity=nt.intensity,J.shadowBias=nt.bias,J.shadowNormalBias=nt.normalBias,J.shadowRadius=nt.radius,J.shadowMapSize=nt.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=P.shadow.matrix,S++}i.directional[d]=X,d++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(D).multiplyScalar(z),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[x]=X;let nt=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,nt.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=nt.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=nt.intensity,J.shadowBias=nt.bias,J.shadowNormalBias=nt.normalBias,J.shadowRadius=nt.radius,J.shadowMapSize=nt.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=N,v++}x++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(D).multiplyScalar(z),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=X,m++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let nt=P.shadow,J=e.get(P);J.shadowIntensity=nt.intensity,J.shadowBias=nt.bias,J.shadowNormalBias=nt.normalBias,J.shadowRadius=nt.radius,J.shadowMapSize=nt.mapSize,J.shadowCameraNear=nt.camera.near,J.shadowCameraFar=nt.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=X,g++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(z),X.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==A||I.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=A,I.numLightProbes=E,i.version=Hb++)}function c(h,l){let u=0,f=0,d=0,g=0,x=0,m=l.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){let _=h[p];if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function km(n){let t=new Wb(n),e=[],i=[];function s(l){h.camera=l,e.length=0,i.length=0}function r(l){e.push(l)}function a(l){i.push(l)}function o(){t.setup(e)}function c(l){t.setupView(e,l)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Xb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new km(n),t.set(s,[o])):r>=a.length?(o=new km(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lf=class extends Ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Df=class extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yb=`uniform sampler2D shadow_pass;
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
}`;function Zb(n,t,e){let i=new Or,s=new Et,r=new Et,a=new We,o=new Lf({depthPacking:Ox}),c=new Df,h={},l=e.maxTextureSize,u={[Ji]:Bn,[Bn]:Ji,[Ue]:Ue},f=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:qb,fragmentShader:Yb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jm;let p=this.type;this.render=function(T,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Zs),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=p!==xs&&this.type===xs,H=p===xs&&this.type!==xs;for(let N=0,X=T.length;N<X;N++){let nt=T[N],J=nt.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ct=J.getFrameExtents();if(s.multiply(ct),r.copy(J.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/ct.x),s.x=r.x*ct.x,J.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/ct.y),s.y=r.y*ct.y,J.mapSize.y=r.y)),J.map===null||z===!0||H===!0){let Tt=this.type!==xs?{minFilter:Kn,magFilter:Kn}:{};J.map!==null&&J.map.dispose(),J.map=new ws(s.x,s.y,Tt),J.map.texture.name=nt.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let dt=J.getViewportCount();for(let Tt=0;Tt<dt;Tt++){let Wt=J.getViewport(Tt);a.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),D.viewport(a),J.updateMatrices(nt,Tt),i=J.getFrustum(),v(E,I,J.camera,nt,this.type)}J.isPointLightShadow!==!0&&this.type===xs&&S(J,I),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,P)};function S(T,E){let I=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ws(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,I,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,I,d,x,null)}function _(T,E,I,w){let M=null,P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?c:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=M.uuid,z=E.uuid,H=h[D];H===void 0&&(H={},h[D]=H);let N=H[z];N===void 0&&(N=M.clone(),H[z]=N,E.addEventListener("dispose",A)),M=N}if(M.visible=E.visible,M.wireframe=E.wireframe,w===xs?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=n.properties.get(M);D.light=I}return M}function v(T,E,I,w,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===xs)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let z=t.update(T),H=T.material;if(Array.isArray(H)){let N=z.groups;for(let X=0,nt=N.length;X<nt;X++){let J=N[X],ct=H[J.materialIndex];if(ct&&ct.visible){let dt=_(T,ct,w,M);T.onBeforeShadow(n,T,E,I,z,dt,J),n.renderBufferDirect(I,null,z,dt,T,J),T.onAfterShadow(n,T,E,I,z,dt,J)}}}else if(H.visible){let N=_(T,H,w,M);T.onBeforeShadow(n,T,E,I,z,N,null),n.renderBufferDirect(I,null,z,N,T,null),T.onAfterShadow(n,T,E,I,z,N,null)}}let D=T.children;for(let z=0,H=D.length;z<H;z++)v(D[z],E,I,w,M)}function A(T){T.target.removeEventListener("dispose",A);for(let I in h){let w=h[I],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Jb={[Fu]:Ou,[Bu]:Hu,[zu]:Gu,[Do]:Vu,[Ou]:Fu,[Hu]:Bu,[Gu]:zu,[Vu]:Do};function $b(n,t){function e(){let F=!1,_t=new We,j=null,et=new We(0,0,0,0);return{setMask:function(wt){j!==wt&&!F&&(n.colorMask(wt,wt,wt,wt),j=wt)},setLocked:function(wt){F=wt},setClear:function(wt,Mt,Jt,Ge,_n){_n===!0&&(wt*=Ge,Mt*=Ge,Jt*=Ge),_t.set(wt,Mt,Jt,Ge),et.equals(_t)===!1&&(n.clearColor(wt,Mt,Jt,Ge),et.copy(_t))},reset:function(){F=!1,j=null,et.set(-1,0,0,0)}}}function i(){let F=!1,_t=!1,j=null,et=null,wt=null;return{setReversed:function(Mt){if(_t!==Mt){let Jt=t.get("EXT_clip_control");_t?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let Ge=wt;wt=null,this.setClear(Ge)}_t=Mt},getReversed:function(){return _t},setTest:function(Mt){Mt?gt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(Mt){j!==Mt&&!F&&(n.depthMask(Mt),j=Mt)},setFunc:function(Mt){if(_t&&(Mt=Jb[Mt]),et!==Mt){switch(Mt){case Fu:n.depthFunc(n.NEVER);break;case Ou:n.depthFunc(n.ALWAYS);break;case Bu:n.depthFunc(n.LESS);break;case Do:n.depthFunc(n.LEQUAL);break;case zu:n.depthFunc(n.EQUAL);break;case Vu:n.depthFunc(n.GEQUAL);break;case Hu:n.depthFunc(n.GREATER);break;case Gu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=Mt}},setLocked:function(Mt){F=Mt},setClear:function(Mt){wt!==Mt&&(_t&&(Mt=1-Mt),n.clearDepth(Mt),wt=Mt)},reset:function(){F=!1,j=null,et=null,wt=null,_t=!1}}}function s(){let F=!1,_t=null,j=null,et=null,wt=null,Mt=null,Jt=null,Ge=null,_n=null;return{setTest:function(ye){F||(ye?gt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(ye){_t!==ye&&!F&&(n.stencilMask(ye),_t=ye)},setFunc:function(ye,_i,hs){(j!==ye||et!==_i||wt!==hs)&&(n.stencilFunc(ye,_i,hs),j=ye,et=_i,wt=hs)},setOp:function(ye,_i,hs){(Mt!==ye||Jt!==_i||Ge!==hs)&&(n.stencilOp(ye,_i,hs),Mt=ye,Jt=_i,Ge=hs)},setLocked:function(ye){F=ye},setClear:function(ye){_n!==ye&&(n.clearStencil(ye),_n=ye)},reset:function(){F=!1,_t=null,j=null,et=null,wt=null,Mt=null,Jt=null,Ge=null,_n=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,h=new WeakMap,l={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,_=null,v=null,A=null,T=null,E=new ut(0,0,0),I=0,w=!1,M=null,P=null,D=null,z=null,H=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,nt=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=nt>=1):J.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=nt>=2);let ct=null,dt={},Tt=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),fe=new We().fromArray(Tt),Q=new We().fromArray(Wt);function ot(F,_t,j,et){let wt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(F,Mt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<j;Jt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(_t+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Mt}let Rt={};Rt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(n.DEPTH_TEST),a.setFunc(Do),re(!1),ie(Up),gt(n.CULL_FACE),V(Zs);function gt(F){l[F]!==!0&&(n.enable(F),l[F]=!0)}function zt(F){l[F]!==!1&&(n.disable(F),l[F]=!1)}function Ht(F,_t){return u[F]!==_t?(n.bindFramebuffer(F,_t),u[F]=_t,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function Yt(F,_t){let j=d,et=!1;if(F){j=f.get(_t),j===void 0&&(j=[],f.set(_t,j));let wt=F.textures;if(j.length!==wt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Jt=wt.length;Mt<Jt;Mt++)j[Mt]=n.COLOR_ATTACHMENT0+Mt;j.length=wt.length,et=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,et=!0);et&&n.drawBuffers(j)}function we(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let se={[Dr]:n.FUNC_ADD,[hx]:n.FUNC_SUBTRACT,[ux]:n.FUNC_REVERSE_SUBTRACT};se[fx]=n.MIN,se[dx]=n.MAX;let He={[px]:n.ZERO,[mx]:n.ONE,[gx]:n.SRC_COLOR,[Uu]:n.SRC_ALPHA,[bx]:n.SRC_ALPHA_SATURATE,[yx]:n.DST_COLOR,[vx]:n.DST_ALPHA,[xx]:n.ONE_MINUS_SRC_COLOR,[Nu]:n.ONE_MINUS_SRC_ALPHA,[Mx]:n.ONE_MINUS_DST_COLOR,[_x]:n.ONE_MINUS_DST_ALPHA,[wx]:n.CONSTANT_COLOR,[Sx]:n.ONE_MINUS_CONSTANT_COLOR,[Tx]:n.CONSTANT_ALPHA,[Ex]:n.ONE_MINUS_CONSTANT_ALPHA};function V(F,_t,j,et,wt,Mt,Jt,Ge,_n,ye){if(F===Zs){x===!0&&(zt(n.BLEND),x=!1);return}if(x===!1&&(gt(n.BLEND),x=!0),F!==lx){if(F!==m||ye!==w){if((p!==Dr||v!==Dr)&&(n.blendEquation(n.FUNC_ADD),p=Dr,v=Dr),ye)switch(F){case Io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFunc(n.ONE,n.ONE);break;case Np:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Np:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,_=null,A=null,T=null,E.set(0,0,0),I=0,m=F,w=ye}return}wt=wt||_t,Mt=Mt||j,Jt=Jt||et,(_t!==p||wt!==v)&&(n.blendEquationSeparate(se[_t],se[wt]),p=_t,v=wt),(j!==S||et!==_||Mt!==A||Jt!==T)&&(n.blendFuncSeparate(He[j],He[et],He[Mt],He[Jt]),S=j,_=et,A=Mt,T=Jt),(Ge.equals(E)===!1||_n!==I)&&(n.blendColor(Ge.r,Ge.g,Ge.b,_n),E.copy(Ge),I=_n),m=F,w=!1}function vn(F,_t){F.side===Ue?zt(n.CULL_FACE):gt(n.CULL_FACE);let j=F.side===Bn;_t&&(j=!j),re(j),F.blending===Io&&F.transparent===!1?V(Zs):V(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let et=F.stencilWrite;o.setTest(et),et&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function ie(F){F!==ax?(gt(n.CULL_FACE),F!==P&&(F===Up?n.cullFace(n.BACK):F===cx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),P=F}function Vt(F){F!==D&&(X&&n.lineWidth(F),D=F)}function Ee(F,_t,j){F?(gt(n.POLYGON_OFFSET_FILL),(z!==_t||H!==j)&&(n.polygonOffset(_t,j),z=_t,H=j)):zt(n.POLYGON_OFFSET_FILL)}function Y(F){F?gt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+N-1),ct!==F&&(n.activeTexture(F),ct=F)}function b(F,_t,j){j===void 0&&(ct===null?j=n.TEXTURE0+N-1:j=ct);let et=dt[j];et===void 0&&(et={type:void 0,texture:void 0},dt[j]=et),(et.type!==F||et.texture!==_t)&&(ct!==j&&(n.activeTexture(j),ct=j),n.bindTexture(F,_t||Rt[F]),et.type=F,et.texture=_t)}function L(){let F=dt[ct];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function G(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(F){fe.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),fe.copy(F))}function yt(F){Q.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function ee(F,_t){let j=h.get(_t);j===void 0&&(j=new WeakMap,h.set(_t,j));let et=j.get(F);et===void 0&&(et=n.getUniformBlockIndex(_t,F.name),j.set(F,et))}function Gt(F,_t){let et=h.get(_t).get(F);c.get(_t)!==et&&(n.uniformBlockBinding(_t,et,F.__bindingPointIndex),c.set(_t,et))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},ct=null,dt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,_=null,v=null,A=null,T=null,E=new ut(0,0,0),I=0,w=!1,M=null,P=null,D=null,z=null,H=null,fe.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:zt,bindFramebuffer:Ht,drawBuffers:Yt,useProgram:we,setBlending:V,setMaterial:vn,setFlipSided:re,setCullFace:ie,setLineWidth:Vt,setPolygonOffset:Ee,setScissorTest:Y,activeTexture:R,bindTexture:b,unbindTexture:L,compressedTexImage2D:G,compressedTexImage3D:W,texImage2D:xt,texImage3D:At,updateUBOMapping:ee,uniformBlockBinding:Gt,texStorage2D:Ut,texStorage3D:st,texSubImage2D:q,texSubImage3D:ft,compressedTexSubImage2D:tt,compressedTexSubImage3D:lt,scissor:Dt,viewport:yt,reset:pe}}function Lm(n,t,e,i){let s=Kb(i);switch(e){case e0:return n*t;case i0:return n*t;case s0:return n*t*2;case ja:return n*t/s.components*s.byteLength;case hd:return n*t/s.components*s.byteLength;case r0:return n*t*2/s.components*s.byteLength;case ud:return n*t*2/s.components*s.byteLength;case n0:return n*t*3/s.components*s.byteLength;case Ai:return n*t*4/s.components*s.byteLength;case fd:return n*t*4/s.components*s.byteLength;case fl:case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zu:case $u:return Math.max(n,16)*Math.max(t,8)/4;case Yu:case Ju:return Math.max(n,8)*Math.max(t,8)/2;case Ku:case ju:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ef:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case of:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case af:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ff:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case df:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case pf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gl:case mf:case gf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case o0:case xf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vf:case _f:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kb(n){switch(n){case bs:case jm:return{byteLength:1,components:1};case Ha:case Qm:case Ka:return{byteLength:2,components:1};case cd:case ld:return{byteLength:2,components:4};case Fr:case ad:case Zi:return{byteLength:4,components:1};case t0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function jb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Et,l=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return d?new OffscreenCanvas(R,b):yl("canvas")}function x(R,b,L){let G=1,W=Y(R);if((W.width>L||W.height>L)&&(G=L/Math.max(W.width,W.height)),G<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(G*W.width),ft=Math.floor(G*W.height);u===void 0&&(u=g(q,ft));let tt=b?g(q,ft):u;return tt.width=q,tt.height=ft,tt.getContext("2d").drawImage(R,0,0,q,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+q+"x"+ft+")."),tt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,b,L,G,W=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=b;if(b===n.RED&&(L===n.FLOAT&&(q=n.R32F),L===n.HALF_FLOAT&&(q=n.R16F),L===n.UNSIGNED_BYTE&&(q=n.R8)),b===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(q=n.R8UI),L===n.UNSIGNED_SHORT&&(q=n.R16UI),L===n.UNSIGNED_INT&&(q=n.R32UI),L===n.BYTE&&(q=n.R8I),L===n.SHORT&&(q=n.R16I),L===n.INT&&(q=n.R32I)),b===n.RG&&(L===n.FLOAT&&(q=n.RG32F),L===n.HALF_FLOAT&&(q=n.RG16F),L===n.UNSIGNED_BYTE&&(q=n.RG8)),b===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(q=n.RG8UI),L===n.UNSIGNED_SHORT&&(q=n.RG16UI),L===n.UNSIGNED_INT&&(q=n.RG32UI),L===n.BYTE&&(q=n.RG8I),L===n.SHORT&&(q=n.RG16I),L===n.INT&&(q=n.RG32I)),b===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(q=n.RGB8UI),L===n.UNSIGNED_SHORT&&(q=n.RGB16UI),L===n.UNSIGNED_INT&&(q=n.RGB32UI),L===n.BYTE&&(q=n.RGB8I),L===n.SHORT&&(q=n.RGB16I),L===n.INT&&(q=n.RGB32I)),b===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),L===n.UNSIGNED_INT&&(q=n.RGBA32UI),L===n.BYTE&&(q=n.RGBA8I),L===n.SHORT&&(q=n.RGBA16I),L===n.INT&&(q=n.RGBA32I)),b===n.RGB&&L===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),b===n.RGBA){let ft=W?Zl:he.getTransfer(G);L===n.FLOAT&&(q=n.RGBA32F),L===n.HALF_FLOAT&&(q=n.RGBA16F),L===n.UNSIGNED_BYTE&&(q=ft===Se?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(R,b){let L;return R?b===null||b===Fr||b===Fo?L=n.DEPTH24_STENCIL8:b===Zi?L=n.DEPTH32F_STENCIL8:b===Ha&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Fr||b===Fo?L=n.DEPTH_COMPONENT24:b===Zi?L=n.DEPTH_COMPONENT32F:b===Ha&&(L=n.DEPTH_COMPONENT16),L}function A(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Kn&&R.minFilter!==ci?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){let b=R.target;b.removeEventListener("dispose",T),I(b),b.isVideoTexture&&l.delete(b)}function E(R){let b=R.target;b.removeEventListener("dispose",E),M(b)}function I(R){let b=i.get(R);if(b.__webglInit===void 0)return;let L=R.source,G=f.get(L);if(G){let W=G[b.__cacheKey];W.usedTimes--,W.usedTimes===0&&w(R),Object.keys(G).length===0&&f.delete(L)}i.remove(R)}function w(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let L=R.source,G=f.get(L);delete G[b.__cacheKey],a.memory.textures--}function M(R){let b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let W=0;W<b.__webglFramebuffer[G].length;W++)n.deleteFramebuffer(b.__webglFramebuffer[G][W]);else n.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)n.deleteFramebuffer(b.__webglFramebuffer[G]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let L=R.textures;for(let G=0,W=L.length;G<W;G++){let q=i.get(L[G]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(L[G])}i.remove(R)}let P=0;function D(){P=0}function z(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function H(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function N(R,b){let L=i.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version){let G=R.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(L,R,b);return}}e.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+b)}function X(R,b){let L=i.get(R);if(R.version>0&&L.__version!==R.version){Q(L,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+b)}function nt(R,b){let L=i.get(R);if(R.version>0&&L.__version!==R.version){Q(L,R,b);return}e.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+b)}function J(R,b){let L=i.get(R);if(R.version>0&&L.__version!==R.version){ot(L,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+b)}let ct={[$s]:n.REPEAT,[Nr]:n.CLAMP_TO_EDGE,[qu]:n.MIRRORED_REPEAT},dt={[Kn]:n.NEAREST,[Nx]:n.NEAREST_MIPMAP_NEAREST,[Uc]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[eu]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},Tt={[zx]:n.NEVER,[qx]:n.ALWAYS,[Vx]:n.LESS,[c0]:n.LEQUAL,[Hx]:n.EQUAL,[Xx]:n.GEQUAL,[Gx]:n.GREATER,[Wx]:n.NOTEQUAL};function Wt(R,b){if(b.type===Zi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ci||b.magFilter===eu||b.magFilter===Uc||b.magFilter===vs||b.minFilter===ci||b.minFilter===eu||b.minFilter===Uc||b.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ct[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ct[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ct[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,dt[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,dt[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kn||b.minFilter!==Uc&&b.minFilter!==vs||b.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function fe(R,b){let L=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));let G=b.source,W=f.get(G);W===void 0&&(W={},f.set(G,W));let q=H(b);if(q!==R.__cacheKey){W[q]===void 0&&(W[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,L=!0),W[q].usedTimes++;let ft=W[R.__cacheKey];ft!==void 0&&(W[R.__cacheKey].usedTimes--,ft.usedTimes===0&&w(b)),R.__cacheKey=q,R.__webglTexture=W[q].texture}return L}function Q(R,b,L){let G=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=n.TEXTURE_3D);let W=fe(R,b),q=b.source;e.bindTexture(G,R.__webglTexture,n.TEXTURE0+L);let ft=i.get(q);if(q.version!==ft.__version||W===!0){e.activeTexture(n.TEXTURE0+L);let tt=he.getPrimaries(he.workingColorSpace),lt=b.colorSpace===Ys?null:he.getPrimaries(b.colorSpace),Ut=b.colorSpace===Ys||tt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let st=x(b.image,!1,s.maxTextureSize);st=Ee(b,st);let xt=r.convert(b.format,b.colorSpace),At=r.convert(b.type),Dt=_(b.internalFormat,xt,At,b.colorSpace,b.isVideoTexture);Wt(G,b);let yt,ee=b.mipmaps,Gt=b.isVideoTexture!==!0,pe=ft.__version===void 0||W===!0,F=q.dataReady,_t=A(b,st);if(b.isDepthTexture)Dt=v(b.format===Oo,b.type),pe&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Dt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Dt,st.width,st.height,0,xt,At,null));else if(b.isDataTexture)if(ee.length>0){Gt&&pe&&e.texStorage2D(n.TEXTURE_2D,_t,Dt,ee[0].width,ee[0].height);for(let j=0,et=ee.length;j<et;j++)yt=ee[j],Gt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,yt.width,yt.height,xt,At,yt.data):e.texImage2D(n.TEXTURE_2D,j,Dt,yt.width,yt.height,0,xt,At,yt.data);b.generateMipmaps=!1}else Gt?(pe&&e.texStorage2D(n.TEXTURE_2D,_t,Dt,st.width,st.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,xt,At,st.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,st.width,st.height,0,xt,At,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Gt&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Dt,ee[0].width,ee[0].height,st.depth);for(let j=0,et=ee.length;j<et;j++)if(yt=ee[j],b.format!==Ai)if(xt!==null)if(Gt){if(F)if(b.layerUpdates.size>0){let wt=Lm(yt.width,yt.height,b.format,b.type);for(let Mt of b.layerUpdates){let Jt=yt.data.subarray(Mt*wt/yt.data.BYTES_PER_ELEMENT,(Mt+1)*wt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Mt,yt.width,yt.height,1,xt,Jt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,st.depth,xt,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Dt,yt.width,yt.height,st.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,st.depth,xt,At,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,Dt,yt.width,yt.height,st.depth,0,xt,At,yt.data)}else{Gt&&pe&&e.texStorage2D(n.TEXTURE_2D,_t,Dt,ee[0].width,ee[0].height);for(let j=0,et=ee.length;j<et;j++)yt=ee[j],b.format!==Ai?xt!==null?Gt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,Dt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,yt.width,yt.height,xt,At,yt.data):e.texImage2D(n.TEXTURE_2D,j,Dt,yt.width,yt.height,0,xt,At,yt.data)}else if(b.isDataArrayTexture)if(Gt){if(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Dt,st.width,st.height,st.depth),F)if(b.layerUpdates.size>0){let j=Lm(st.width,st.height,b.format,b.type);for(let et of b.layerUpdates){let wt=st.data.subarray(et*j/st.data.BYTES_PER_ELEMENT,(et+1)*j/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,xt,At,wt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,At,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,st.width,st.height,st.depth,0,xt,At,st.data);else if(b.isData3DTexture)Gt?(pe&&e.texStorage3D(n.TEXTURE_3D,_t,Dt,st.width,st.height,st.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,At,st.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,st.width,st.height,st.depth,0,xt,At,st.data);else if(b.isFramebufferTexture){if(pe)if(Gt)e.texStorage2D(n.TEXTURE_2D,_t,Dt,st.width,st.height);else{let j=st.width,et=st.height;for(let wt=0;wt<_t;wt++)e.texImage2D(n.TEXTURE_2D,wt,Dt,j,et,0,xt,At,null),j>>=1,et>>=1}}else if(ee.length>0){if(Gt&&pe){let j=Y(ee[0]);e.texStorage2D(n.TEXTURE_2D,_t,Dt,j.width,j.height)}for(let j=0,et=ee.length;j<et;j++)yt=ee[j],Gt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,xt,At,yt):e.texImage2D(n.TEXTURE_2D,j,Dt,xt,At,yt);b.generateMipmaps=!1}else if(Gt){if(pe){let j=Y(st);e.texStorage2D(n.TEXTURE_2D,_t,Dt,j.width,j.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,At,st)}else e.texImage2D(n.TEXTURE_2D,0,Dt,xt,At,st);m(b)&&p(G),ft.__version=q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ot(R,b,L){if(b.image.length!==6)return;let G=fe(R,b),W=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+L);let q=i.get(W);if(W.version!==q.__version||G===!0){e.activeTexture(n.TEXTURE0+L);let ft=he.getPrimaries(he.workingColorSpace),tt=b.colorSpace===Ys?null:he.getPrimaries(b.colorSpace),lt=b.colorSpace===Ys||ft===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Ut=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,xt=[];for(let et=0;et<6;et++)!Ut&&!st?xt[et]=x(b.image[et],!0,s.maxCubemapSize):xt[et]=st?b.image[et].image:b.image[et],xt[et]=Ee(b,xt[et]);let At=xt[0],Dt=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),ee=_(b.internalFormat,Dt,yt,b.colorSpace),Gt=b.isVideoTexture!==!0,pe=q.__version===void 0||G===!0,F=W.dataReady,_t=A(b,At);Wt(n.TEXTURE_CUBE_MAP,b);let j;if(Ut){Gt&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,ee,At.width,At.height);for(let et=0;et<6;et++){j=xt[et].mipmaps;for(let wt=0;wt<j.length;wt++){let Mt=j[wt];b.format!==Ai?Dt!==null?Gt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,Mt.width,Mt.height,Dt,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,ee,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,Mt.width,Mt.height,Dt,yt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,ee,Mt.width,Mt.height,0,Dt,yt,Mt.data)}}}else{if(j=b.mipmaps,Gt&&pe){j.length>0&&_t++;let et=Y(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,ee,et.width,et.height)}for(let et=0;et<6;et++)if(st){Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,xt[et].width,xt[et].height,Dt,yt,xt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,xt[et].width,xt[et].height,0,Dt,yt,xt[et].data);for(let wt=0;wt<j.length;wt++){let Jt=j[wt].image[et].image;Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,Jt.width,Jt.height,Dt,yt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,ee,Jt.width,Jt.height,0,Dt,yt,Jt.data)}}else{Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Dt,yt,xt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Dt,yt,xt[et]);for(let wt=0;wt<j.length;wt++){let Mt=j[wt];Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,Dt,yt,Mt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,ee,Dt,yt,Mt.image[et])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),q.__version=W.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Rt(R,b,L,G,W,q){let ft=r.convert(L.format,L.colorSpace),tt=r.convert(L.type),lt=_(L.internalFormat,ft,tt,L.colorSpace),Ut=i.get(b),st=i.get(L);if(st.__renderTarget=b,!Ut.__hasExternalTextures){let xt=Math.max(1,b.width>>q),At=Math.max(1,b.height>>q);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?e.texImage3D(W,q,lt,xt,At,b.depth,0,ft,tt,null):e.texImage2D(W,q,lt,xt,At,0,ft,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ie(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,W,st.__webglTexture,0,re(b)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,W,st.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(R,b,L){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let G=b.depthTexture,W=G&&G.isDepthTexture?G.type:null,q=v(b.stencilBuffer,W),ft=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=re(b);ie(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,q,b.width,b.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,R)}else{let G=b.textures;for(let W=0;W<G.length;W++){let q=G[W],ft=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),lt=_(q.internalFormat,ft,tt,q.colorSpace),Ut=re(b);L&&ie(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,lt,b.width,b.height):ie(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,lt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,lt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(b.depthTexture);G.__renderTarget=b,(!G.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);let W=G.__webglTexture,q=re(b);if(b.depthTexture.format===Po)ie(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0);else if(b.depthTexture.format===Oo)ie(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Ht(R){let b=i.get(R),L=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let G=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){let W=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",W)};G.addEventListener("dispose",W),b.__depthDisposeCallback=W}b.__boundDepthTexture=G}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");zt(b.__webglFramebuffer,R)}else if(L){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=n.createRenderbuffer(),gt(b.__webglDepthbuffer[G],R,!1);else{let W=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),gt(b.__webglDepthbuffer,R,!1);else{let G=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,W)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(R,b,L){let G=i.get(R);b!==void 0&&Rt(G.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Ht(R)}function we(R){let b=R.texture,L=i.get(R),G=i.get(b);R.addEventListener("dispose",E);let W=R.textures,q=R.isWebGLCubeRenderTarget===!0,ft=W.length>1;if(ft||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=b.version,a.memory.textures++),q){L.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(b.mipmaps&&b.mipmaps.length>0){L.__webglFramebuffer[tt]=[];for(let lt=0;lt<b.mipmaps.length;lt++)L.__webglFramebuffer[tt][lt]=n.createFramebuffer()}else L.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){L.__webglFramebuffer=[];for(let tt=0;tt<b.mipmaps.length;tt++)L.__webglFramebuffer[tt]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(ft)for(let tt=0,lt=W.length;tt<lt;tt++){let Ut=i.get(W[tt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ie(R)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let tt=0;tt<W.length;tt++){let lt=W[tt];L.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[tt]);let Ut=r.convert(lt.format,lt.colorSpace),st=r.convert(lt.type),xt=_(lt.internalFormat,Ut,st,lt.colorSpace,R.isXRRenderTarget===!0),At=re(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,xt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,L.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(L.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,b);for(let tt=0;tt<6;tt++)if(b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)Rt(L.__webglFramebuffer[tt][lt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,lt);else Rt(L.__webglFramebuffer[tt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let tt=0,lt=W.length;tt<lt;tt++){let Ut=W[tt],st=i.get(Ut);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),Wt(n.TEXTURE_2D,Ut),Rt(L.__webglFramebuffer,R,Ut,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,0),m(Ut)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,G.__webglTexture),Wt(tt,b),b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)Rt(L.__webglFramebuffer[lt],R,b,n.COLOR_ATTACHMENT0,tt,lt);else Rt(L.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,tt,0);m(b)&&p(tt),e.unbindTexture()}R.depthBuffer&&Ht(R)}function se(R){let b=R.textures;for(let L=0,G=b.length;L<G;L++){let W=b[L];if(m(W)){let q=S(R),ft=i.get(W).__webglTexture;e.bindTexture(q,ft),p(q),e.unbindTexture()}}}let He=[],V=[];function vn(R){if(R.samples>0){if(ie(R)===!1){let b=R.textures,L=R.width,G=R.height,W=n.COLOR_BUFFER_BIT,q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(R),tt=b.length>1;if(tt)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[lt]);let Ut=i.get(b[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ut,0)}n.blitFramebuffer(0,0,L,G,0,0,L,G,W,n.NEAREST),c===!0&&(He.length=0,V.length=0,He.push(n.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(He.push(q),V.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,ft.__webglColorRenderbuffer[lt]);let Ut=i.get(b[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function re(R){return Math.min(s.maxSamples,R.samples)}function ie(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Vt(R){let b=a.render.frame;l.get(R)!==b&&(l.set(R,b),R.update())}function Ee(R,b){let L=R.colorSpace,G=R.format,W=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||L!==qo&&L!==Ys&&(he.getTransfer(L)===Se?(G!==Ai||W!==bs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),b}function Y(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=X,this.setTexture3D=nt,this.setTextureCube=J,this.rebindTextures=Yt,this.setupRenderTarget=we,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=vn,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ie}function Qb(n,t){function e(i,s=Ys){let r,a=he.getTransfer(s);if(i===bs)return n.UNSIGNED_BYTE;if(i===cd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ld)return n.UNSIGNED_SHORT_5_5_5_1;if(i===t0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jm)return n.BYTE;if(i===Qm)return n.SHORT;if(i===Ha)return n.UNSIGNED_SHORT;if(i===ad)return n.INT;if(i===Fr)return n.UNSIGNED_INT;if(i===Zi)return n.FLOAT;if(i===Ka)return n.HALF_FLOAT;if(i===e0)return n.ALPHA;if(i===n0)return n.RGB;if(i===Ai)return n.RGBA;if(i===i0)return n.LUMINANCE;if(i===s0)return n.LUMINANCE_ALPHA;if(i===Po)return n.DEPTH_COMPONENT;if(i===Oo)return n.DEPTH_STENCIL;if(i===ja)return n.RED;if(i===hd)return n.RED_INTEGER;if(i===r0)return n.RG;if(i===ud)return n.RG_INTEGER;if(i===fd)return n.RGBA_INTEGER;if(i===fl||i===dl||i===pl||i===ml)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yu||i===Zu||i===Ju||i===$u)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ju)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ku||i===ju||i===Qu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ku||i===ju)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qu)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tf||i===ef||i===nf||i===sf||i===rf||i===of||i===af||i===cf||i===lf||i===hf||i===uf||i===ff||i===df||i===pf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tf)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ef)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nf)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sf)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rf)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===of)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===af)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cf)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lf)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hf)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uf)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ff)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===df)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pf)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===mf||i===gf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gl)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===o0||i===xf||i===vf||i===_f)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_f)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Uf=class extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},t2={type:"move"},Ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},e2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n2=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new zn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ji({vertexShader:e2,fragmentShader:n2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ff=class extends Ks{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,l=null,u=null,f=null,d=null,g=null,x=new Nf,m=e.getContextAttributes(),p=null,S=null,_=[],v=[],A=new Et,T=null,E=new $n;E.viewport=new We;let I=new $n;I.viewport=new We;let w=[E,I],M=new Uf,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=_[Q];return ot===void 0&&(ot=new Ba,_[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=_[Q];return ot===void 0&&(ot=new Ba,_[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=_[Q];return ot===void 0&&(ot=new Ba,_[Q]=ot),ot.getHandSpace()};function z(Q){let ot=v.indexOf(Q.inputSource);if(ot===-1)return;let Rt=_[ot];Rt!==void 0&&(Rt.update(Q.inputSource,Q.frame,h||a),Rt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",N);for(let Q=0;Q<_.length;Q++){let ot=v[Q];ot!==null&&(v[Q]=null,_[Q].disconnect(ot))}P=null,D=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,S=null,fe.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ws(d.framebufferWidth,d.framebufferHeight,{format:Ai,type:bs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Rt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Oo:Po,Rt=m.stencil?Fo:Fr);let zt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new ws(f.textureWidth,f.textureHeight,{format:Ai,type:bs,depthTexture:new Cl(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(Q){for(let ot=0;ot<Q.removed.length;ot++){let Rt=Q.removed[ot],gt=v.indexOf(Rt);gt>=0&&(v[gt]=null,_[gt].disconnect(Rt))}for(let ot=0;ot<Q.added.length;ot++){let Rt=Q.added[ot],gt=v.indexOf(Rt);if(gt===-1){for(let Ht=0;Ht<_.length;Ht++)if(Ht>=v.length){v.push(Rt),gt=Ht;break}else if(v[Ht]===null){v[Ht]=Rt,gt=Ht;break}if(gt===-1)break}let zt=_[gt];zt&&zt.connect(Rt)}}let X=new U,nt=new U;function J(Q,ot,Rt){X.setFromMatrixPosition(ot.matrixWorld),nt.setFromMatrixPosition(Rt.matrixWorld);let gt=X.distanceTo(nt),zt=ot.projectionMatrix.elements,Ht=Rt.projectionMatrix.elements,Yt=zt[14]/(zt[10]-1),we=zt[14]/(zt[10]+1),se=(zt[9]+1)/zt[5],He=(zt[9]-1)/zt[5],V=(zt[8]-1)/zt[0],vn=(Ht[8]+1)/Ht[0],re=Yt*V,ie=Yt*vn,Vt=gt/(-V+vn),Ee=Vt*-V;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ee),Q.translateZ(Vt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),zt[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Y=Yt+Vt,R=we+Vt,b=re-Ee,L=ie+(gt-Ee),G=se*we/R*Y,W=He*we/R*Y;Q.projectionMatrix.makePerspective(b,L,G,W,Y,R),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ct(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ot=Q.near,Rt=Q.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),M.near=I.near=E.near=ot,M.far=I.far=E.far=Rt,(P!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,D=M.far),E.layers.mask=Q.layers.mask|2,I.layers.mask=Q.layers.mask|4,M.layers.mask=E.layers.mask|I.layers.mask;let gt=Q.parent,zt=M.cameras;ct(M,gt);for(let Ht=0;Ht<zt.length;Ht++)ct(zt[Ht],gt);zt.length===2?J(M,E,I):M.projectionMatrix.copy(E.projectionMatrix),dt(Q,M,gt)};function dt(Q,ot,Rt){Rt===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(Rt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ga*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Tt=null;function Wt(Q,ot){if(l=ot.getViewerPose(h||a),g=ot,l!==null){let Rt=l.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let gt=!1;Rt.length!==M.cameras.length&&(M.cameras.length=0,gt=!0);for(let Ht=0;Ht<Rt.length;Ht++){let Yt=Rt[Ht],we=null;if(d!==null)we=d.getViewport(Yt);else{let He=u.getViewSubImage(f,Yt);we=He.viewport,Ht===0&&(t.setRenderTargetTextures(S,He.colorTexture,f.ignoreDepthValues?void 0:He.depthStencilTexture),t.setRenderTarget(S))}let se=w[Ht];se===void 0&&(se=new $n,se.layers.enable(Ht),se.viewport=new We,w[Ht]=se),se.matrix.fromArray(Yt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Yt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(we.x,we.y,we.width,we.height),Ht===0&&(M.matrix.copy(se.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),gt===!0&&M.cameras.push(se)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Ht=u.getDepthInformation(Rt[0]);Ht&&Ht.isValid&&Ht.texture&&x.init(t,Ht,s.renderState)}}for(let Rt=0;Rt<_.length;Rt++){let gt=v[Rt],zt=_[Rt];gt!==null&&zt!==void 0&&zt.update(gt,ot,h||a)}Tt&&Tt(Q,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}let fe=new f0;fe.setAnimationLoop(Wt),this.setAnimationLoop=function(Q){Tt=Q},this.dispose=function(){}}},kr=new $i,i2=new Zt;function s2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,u0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,_):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),_=S.envMap,v=S.envMapRotation;_&&(m.envMap.value=_,kr.copy(v),kr.x*=-1,kr.y*=-1,kr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),m.envMapRotation.value.setFromMatrix4(i2.makeRotationFromEuler(kr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r2(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,_){let v=_.program;i.uniformBlockBinding(S,v)}function h(S,_){let v=s[S.id];v===void 0&&(g(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",m));let A=_.program;i.updateUBOMapping(S,A);let T=t.render.frame;r[S.id]!==T&&(f(S),r[S.id]=T)}function l(S){let _=u();S.__bindingPointIndex=_;let v=n.createBuffer(),A=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let _=s[S.id],v=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,E=v.length;T<E;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,M=I.length;w<M;w++){let P=I[w];if(d(P,T,w,A)===!0){let D=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],H=0;for(let N=0;N<z.length;N++){let X=z[N],nt=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,D+H,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,H),H+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,_,v,A){let T=S.value,E=_+"_"+v;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{let I=A[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(S){let _=S.uniforms,v=0,A=16;for(let E=0,I=_.length;E<I;E++){let w=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,P=w.length;M<P;M++){let D=w[M],z=Array.isArray(D.value)?D.value:[D.value];for(let H=0,N=z.length;H<N;H++){let X=z[H],nt=x(X),J=v%A,ct=J%nt.boundary,dt=J+ct;v+=ct,dt!==0&&A-dt<nt.storage&&(v+=A-dt),D.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=nt.storage}}}let T=v%A;return T>0&&(v+=A-T),S.__size=v,S.__cache={},this}function x(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){let _=S.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:h,dispose:p}}var Rl=class{constructor(t={}){let{canvas:e=lv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=Js,this.toneMappingExposure=1;let v=this,A=!1,T=0,E=0,I=null,w=-1,M=null,P=new We,D=new We,z=null,H=new ut(0),N=0,X=e.width,nt=e.height,J=1,ct=null,dt=null,Tt=new We(0,0,X,nt),Wt=new We(0,0,X,nt),fe=!1,Q=new Or,ot=!1,Rt=!1,gt=new Zt,zt=new Zt,Ht=new U,Yt=new We,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function He(){return I===null?J:1}let V=i;function vn(C,O){return e.getContext(C,O)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),V===null){let O="webgl2";if(V=vn(O,C),V===null)throw vn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let re,ie,Vt,Ee,Y,R,b,L,G,W,q,ft,tt,lt,Ut,st,xt,At,Dt,yt,ee,Gt,pe,F;function _t(){re=new MM(V),re.init(),Gt=new Qb(V,re),ie=new mM(V,re,t,Gt),Vt=new $b(V,re),ie.reverseDepthBuffer&&f&&Vt.buffers.depth.setReversed(!0),Ee=new SM(V),Y=new Fb,R=new jb(V,re,Vt,Y,ie,Gt,Ee),b=new xM(v),L=new yM(v),G=new Pv(V),pe=new dM(V,G),W=new bM(V,G,Ee,pe),q=new EM(V,W,G,Ee),Dt=new TM(V,ie,R),st=new gM(Y),ft=new Nb(v,b,L,re,ie,pe,st),tt=new s2(v,Y),lt=new Bb,Ut=new Xb(re),At=new fM(v,b,L,Vt,q,d,c),xt=new Zb(v,q,ie),F=new r2(V,Ee,ie,Vt),yt=new pM(V,re,Ee),ee=new wM(V,re,Ee),Ee.programs=ft.programs,v.capabilities=ie,v.extensions=re,v.properties=Y,v.renderLists=lt,v.shadowMap=xt,v.state=Vt,v.info=Ee}_t();let j=new Ff(v,V);this.xr=j,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(X,nt,!1))},this.getSize=function(C){return C.set(X,nt)},this.setSize=function(C,O,$=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,nt=O,e.width=Math.floor(C*J),e.height=Math.floor(O*J),$===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(X*J,nt*J).floor()},this.setDrawingBufferSize=function(C,O,$){X=C,nt=O,J=$,e.width=Math.floor(C*$),e.height=Math.floor(O*$),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(Tt)},this.setViewport=function(C,O,$,K){C.isVector4?Tt.set(C.x,C.y,C.z,C.w):Tt.set(C,O,$,K),Vt.viewport(P.copy(Tt).multiplyScalar(J).round())},this.getScissor=function(C){return C.copy(Wt)},this.setScissor=function(C,O,$,K){C.isVector4?Wt.set(C.x,C.y,C.z,C.w):Wt.set(C,O,$,K),Vt.scissor(D.copy(Wt).multiplyScalar(J).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(C){Vt.setScissorTest(fe=C)},this.setOpaqueSort=function(C){ct=C},this.setTransparentSort=function(C){dt=C},this.getClearColor=function(C){return C.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(C=!0,O=!0,$=!0){let K=0;if(C){let B=!1;if(I!==null){let ht=I.texture.format;B=ht===fd||ht===ud||ht===hd}if(B){let ht=I.texture.type,bt=ht===bs||ht===Fr||ht===Ha||ht===Fo||ht===cd||ht===ld,Pt=At.getClearColor(),kt=At.getClearAlpha(),Xt=Pt.r,$t=Pt.g,Lt=Pt.b;bt?(g[0]=Xt,g[1]=$t,g[2]=Lt,g[3]=kt,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=Xt,x[1]=$t,x[2]=Lt,x[3]=kt,V.clearBufferiv(V.COLOR,0,x))}else K|=V.COLOR_BUFFER_BIT}O&&(K|=V.DEPTH_BUFFER_BIT),$&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),lt.dispose(),Ut.dispose(),Y.dispose(),b.dispose(),L.dispose(),q.dispose(),pe.dispose(),F.dispose(),ft.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ap),j.removeEventListener("sessionend",Cp),Er.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=Ee.autoReset,O=xt.enabled,$=xt.autoUpdate,K=xt.needsUpdate,B=xt.type;_t(),Ee.autoReset=C,xt.enabled=O,xt.autoUpdate=$,xt.needsUpdate=K,xt.type=B}function Mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Jt(C){let O=C.target;O.removeEventListener("dispose",Jt),Ge(O)}function Ge(C){_n(C),Y.remove(C)}function _n(C){let O=Y.get(C).programs;O!==void 0&&(O.forEach(function($){ft.releaseProgram($)}),C.isShaderMaterial&&ft.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,$,K,B,ht){O===null&&(O=we);let bt=B.isMesh&&B.matrixWorld.determinant()<0,Pt=sx(C,O,$,K,B);Vt.setMaterial(K,bt);let kt=$.index,Xt=1;if(K.wireframe===!0){if(kt=W.getWireframeAttribute($),kt===void 0)return;Xt=2}let $t=$.drawRange,Lt=$.attributes.position,de=$t.start*Xt,Re=($t.start+$t.count)*Xt;ht!==null&&(de=Math.max(de,ht.start*Xt),Re=Math.min(Re,(ht.start+ht.count)*Xt)),kt!==null?(de=Math.max(de,0),Re=Math.min(Re,kt.count)):Lt!=null&&(de=Math.max(de,0),Re=Math.min(Re,Lt.count));let Pe=Re-de;if(Pe<0||Pe===1/0)return;pe.setup(B,K,Pt,$,kt);let On,me=yt;if(kt!==null&&(On=G.get(kt),me=ee,me.setIndex(On)),B.isMesh)K.wireframe===!0?(Vt.setLineWidth(K.wireframeLinewidth*He()),me.setMode(V.LINES)):me.setMode(V.TRIANGLES);else if(B.isLine){let Nt=K.linewidth;Nt===void 0&&(Nt=1),Vt.setLineWidth(Nt*He()),B.isLineSegments?me.setMode(V.LINES):B.isLineLoop?me.setMode(V.LINE_LOOP):me.setMode(V.LINE_STRIP)}else B.isPoints?me.setMode(V.POINTS):B.isSprite&&me.setMode(V.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)me.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))me.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Nt=B._multiDrawStarts,us=B._multiDrawCounts,ge=B._multiDrawCount,yi=kt?G.get(kt).bytesPerElement:1,co=Y.get(K).currentProgram.getUniforms();for(let Yn=0;Yn<ge;Yn++)co.setValue(V,"_gl_DrawID",Yn),me.render(Nt[Yn]/yi,us[Yn])}else if(B.isInstancedMesh)me.renderInstances(de,Pe,B.count);else if($.isInstancedBufferGeometry){let Nt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,us=Math.min($.instanceCount,Nt);me.renderInstances(de,Pe,us)}else me.render(de,Pe)};function ye(C,O,$){C.transparent===!0&&C.side===Ue&&C.forceSinglePass===!1?(C.side=Bn,C.needsUpdate=!0,Dc(C,O,$),C.side=Ji,C.needsUpdate=!0,Dc(C,O,$),C.side=Ue):Dc(C,O,$)}this.compile=function(C,O,$=null){$===null&&($=C),p=Ut.get($),p.init(O),_.push(p),$.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),C!==$&&C.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let K=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ht=B.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){let Pt=ht[bt];ye(Pt,$,B),K.add(Pt)}else ye(ht,$,B),K.add(ht)}),_.pop(),p=null,K},this.compileAsync=function(C,O,$=null){let K=this.compile(C,O,$);return new Promise(B=>{function ht(){if(K.forEach(function(bt){Y.get(bt).currentProgram.isReady()&&K.delete(bt)}),K.size===0){B(C);return}setTimeout(ht,10)}re.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let _i=null;function hs(C){_i&&_i(C)}function Ap(){Er.stop()}function Cp(){Er.start()}let Er=new f0;Er.setAnimationLoop(hs),typeof self<"u"&&Er.setContext(self),this.setAnimationLoop=function(C){_i=C,j.setAnimationLoop(C),C===null?Er.stop():Er.start()},j.addEventListener("sessionstart",Ap),j.addEventListener("sessionend",Cp),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(O),O=j.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,O,I),p=Ut.get(C,_.length),p.init(O),_.push(p),zt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(zt),Rt=this.localClippingEnabled,ot=st.init(this.clippingPlanes,Rt),m=lt.get(C,S.length),m.init(),S.push(m),j.enabled===!0&&j.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&tu(ht,O,-1/0,v.sortObjects)}tu(C,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ct,dt),se=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,se&&At.addToRenderList(m,C),this.info.render.frame++,ot===!0&&st.beginShadows();let $=p.state.shadowsArray;xt.render($,C,O),ot===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ht=O.cameras;if(B.length>0)for(let bt=0,Pt=ht.length;bt<Pt;bt++){let kt=ht[bt];Ip(K,B,C,kt)}se&&At.render(C);for(let bt=0,Pt=ht.length;bt<Pt;bt++){let kt=ht[bt];Rp(m,C,kt,kt.viewport)}}else B.length>0&&Ip(K,B,C,O),se&&At.render(C),Rp(m,C,O);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(v,C,O),pe.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],ot===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function tu(C,O,$,K){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Q.intersectsSprite(C)){K&&Yt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(zt);let bt=q.update(C),Pt=C.material;Pt.visible&&m.push(C,bt,Pt,$,Yt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Q.intersectsObject(C))){let bt=q.update(C),Pt=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Yt.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Yt.copy(bt.boundingSphere.center)),Yt.applyMatrix4(C.matrixWorld).applyMatrix4(zt)),Array.isArray(Pt)){let kt=bt.groups;for(let Xt=0,$t=kt.length;Xt<$t;Xt++){let Lt=kt[Xt],de=Pt[Lt.materialIndex];de&&de.visible&&m.push(C,bt,de,$,Yt.z,Lt)}}else Pt.visible&&m.push(C,bt,Pt,$,Yt.z,null)}}let ht=C.children;for(let bt=0,Pt=ht.length;bt<Pt;bt++)tu(ht[bt],O,$,K)}function Rp(C,O,$,K){let B=C.opaque,ht=C.transmissive,bt=C.transparent;p.setupLightsView($),ot===!0&&st.setGlobalState(v.clippingPlanes,$),K&&Vt.viewport(P.copy(K)),B.length>0&&Lc(B,O,$),ht.length>0&&Lc(ht,O,$),bt.length>0&&Lc(bt,O,$),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function Ip(C,O,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new ws(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ka:bs,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let ht=p.state.transmissionRenderTarget[K.id],bt=K.viewport||P;ht.setSize(bt.z,bt.w);let Pt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(H),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),se&&At.render($);let kt=v.toneMapping;v.toneMapping=Js;let Xt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),ot===!0&&st.setGlobalState(v.clippingPlanes,K),Lc(C,$,K),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht),re.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Lt=0,de=O.length;Lt<de;Lt++){let Re=O[Lt],Pe=Re.object,On=Re.geometry,me=Re.material,Nt=Re.group;if(me.side===Ue&&Pe.layers.test(K.layers)){let us=me.side;me.side=Bn,me.needsUpdate=!0,Pp(Pe,$,K,On,me,Nt),me.side=us,me.needsUpdate=!0,$t=!0}}$t===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht))}v.setRenderTarget(Pt),v.setClearColor(H,N),Xt!==void 0&&(K.viewport=Xt),v.toneMapping=kt}function Lc(C,O,$){let K=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ht=C.length;B<ht;B++){let bt=C[B],Pt=bt.object,kt=bt.geometry,Xt=K===null?bt.material:K,$t=bt.group;Pt.layers.test($.layers)&&Pp(Pt,O,$,kt,Xt,$t)}}function Pp(C,O,$,K,B,ht){C.onBeforeRender(v,O,$,K,B,ht),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(v,O,$,K,C,ht),B.transparent===!0&&B.side===Ue&&B.forceSinglePass===!1?(B.side=Bn,B.needsUpdate=!0,v.renderBufferDirect($,O,K,B,C,ht),B.side=Ji,B.needsUpdate=!0,v.renderBufferDirect($,O,K,B,C,ht),B.side=Ue):v.renderBufferDirect($,O,K,B,C,ht),C.onAfterRender(v,O,$,K,B,ht)}function Dc(C,O,$){O.isScene!==!0&&(O=we);let K=Y.get(C),B=p.state.lights,ht=p.state.shadowsArray,bt=B.state.version,Pt=ft.getParameters(C,B.state,ht,O,$),kt=ft.getProgramCacheKey(Pt),Xt=K.programs;K.environment=C.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(C.isMeshStandardMaterial?L:b).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",Jt),Xt=new Map,K.programs=Xt);let $t=Xt.get(kt);if($t!==void 0){if(K.currentProgram===$t&&K.lightsStateVersion===bt)return Lp(C,Pt),$t}else Pt.uniforms=ft.getUniforms(C),C.onBeforeCompile(Pt,v),$t=ft.acquireProgram(Pt,kt),Xt.set(kt,$t),K.uniforms=Pt.uniforms;let Lt=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Lt.clippingPlanes=st.uniform),Lp(C,Pt),K.needsLights=ox(C),K.lightsStateVersion=bt,K.needsLights&&(Lt.ambientLightColor.value=B.state.ambient,Lt.lightProbe.value=B.state.probe,Lt.directionalLights.value=B.state.directional,Lt.directionalLightShadows.value=B.state.directionalShadow,Lt.spotLights.value=B.state.spot,Lt.spotLightShadows.value=B.state.spotShadow,Lt.rectAreaLights.value=B.state.rectArea,Lt.ltc_1.value=B.state.rectAreaLTC1,Lt.ltc_2.value=B.state.rectAreaLTC2,Lt.pointLights.value=B.state.point,Lt.pointLightShadows.value=B.state.pointShadow,Lt.hemisphereLights.value=B.state.hemi,Lt.directionalShadowMap.value=B.state.directionalShadowMap,Lt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Lt.spotShadowMap.value=B.state.spotShadowMap,Lt.spotLightMatrix.value=B.state.spotLightMatrix,Lt.spotLightMap.value=B.state.spotLightMap,Lt.pointShadowMap.value=B.state.pointShadowMap,Lt.pointShadowMatrix.value=B.state.pointShadowMatrix),K.currentProgram=$t,K.uniformsList=null,$t}function kp(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Lo.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Lp(C,O){let $=Y.get(C);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function sx(C,O,$,K,B){O.isScene!==!0&&(O=we),R.resetTextureUnits();let ht=O.fog,bt=K.isMeshStandardMaterial?O.environment:null,Pt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:qo,kt=(K.isMeshStandardMaterial?L:b).get(K.envMap||bt),Xt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,$t=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Lt=!!$.morphAttributes.position,de=!!$.morphAttributes.normal,Re=!!$.morphAttributes.color,Pe=Js;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Pe=v.toneMapping);let On=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,me=On!==void 0?On.length:0,Nt=Y.get(K),us=p.state.lights;if(ot===!0&&(Rt===!0||C!==M)){let oi=C===M&&K.id===w;st.setState(K,C,oi)}let ge=!1;K.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==us.state.version||Nt.outputColorSpace!==Pt||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==kt||K.fog===!0&&Nt.fog!==ht||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==st.numPlanes||Nt.numIntersection!==st.numIntersection)||Nt.vertexAlphas!==Xt||Nt.vertexTangents!==$t||Nt.morphTargets!==Lt||Nt.morphNormals!==de||Nt.morphColors!==Re||Nt.toneMapping!==Pe||Nt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Nt.__version=K.version);let yi=Nt.currentProgram;ge===!0&&(yi=Dc(K,O,B));let co=!1,Yn=!1,wa=!1,ke=yi.getUniforms(),qi=Nt.uniforms;if(Vt.useProgram(yi.program)&&(co=!0,Yn=!0,wa=!0),K.id!==w&&(w=K.id,Yn=!0),co||M!==C){Vt.buffers.depth.getReversed()?(gt.copy(C.projectionMatrix),uv(gt),fv(gt),ke.setValue(V,"projectionMatrix",gt)):ke.setValue(V,"projectionMatrix",C.projectionMatrix),ke.setValue(V,"viewMatrix",C.matrixWorldInverse);let Bs=ke.map.cameraPosition;Bs!==void 0&&Bs.setValue(V,Ht.setFromMatrixPosition(C.matrixWorld)),ie.logarithmicDepthBuffer&&ke.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ke.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Yn=!0,wa=!0)}if(B.isSkinnedMesh){ke.setOptional(V,B,"bindMatrix"),ke.setOptional(V,B,"bindMatrixInverse");let oi=B.skeleton;oi&&(oi.boneTexture===null&&oi.computeBoneTexture(),ke.setValue(V,"boneTexture",oi.boneTexture,R))}B.isBatchedMesh&&(ke.setOptional(V,B,"batchingTexture"),ke.setValue(V,"batchingTexture",B._matricesTexture,R),ke.setOptional(V,B,"batchingIdTexture"),ke.setValue(V,"batchingIdTexture",B._indirectTexture,R),ke.setOptional(V,B,"batchingColorTexture"),B._colorsTexture!==null&&ke.setValue(V,"batchingColorTexture",B._colorsTexture,R));let Sa=$.morphAttributes;if((Sa.position!==void 0||Sa.normal!==void 0||Sa.color!==void 0)&&Dt.update(B,$,yi),(Yn||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,ke.setValue(V,"receiveShadow",B.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(qi.envMap.value=kt,qi.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&(qi.envMapIntensity.value=O.environmentIntensity),Yn&&(ke.setValue(V,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&rx(qi,wa),ht&&K.fog===!0&&tt.refreshFogUniforms(qi,ht),tt.refreshMaterialUniforms(qi,K,J,nt,p.state.transmissionRenderTarget[C.id]),Lo.upload(V,kp(Nt),qi,R)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Lo.upload(V,kp(Nt),qi,R),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ke.setValue(V,"center",B.center),ke.setValue(V,"modelViewMatrix",B.modelViewMatrix),ke.setValue(V,"normalMatrix",B.normalMatrix),ke.setValue(V,"modelMatrix",B.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let oi=K.uniformsGroups;for(let Bs=0,zs=oi.length;Bs<zs;Bs++){let Dp=oi[Bs];F.update(Dp,yi),F.bind(Dp,yi)}}return yi}function rx(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function ox(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,O,$){Y.get(C.texture).__webglTexture=O,Y.get(C.depthTexture).__webglTexture=$;let K=Y.get(C);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,O){let $=Y.get(C);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,$=0){I=C,T=O,E=$;let K=!0,B=null,ht=!1,bt=!1;if(C){let kt=Y.get(C);if(kt.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(V.FRAMEBUFFER,null),K=!1;else if(kt.__webglFramebuffer===void 0)R.setupRenderTarget(C);else if(kt.__hasExternalTextures)R.rebindTextures(C,Y.get(C.texture).__webglTexture,Y.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Lt=C.depthTexture;if(kt.__boundDepthTexture!==Lt){if(Lt!==null&&Y.has(Lt)&&(C.width!==Lt.image.width||C.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(C)}}let Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);let $t=Y.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[O])?B=$t[O][$]:B=$t[O],ht=!0):C.samples>0&&R.useMultisampledRTT(C)===!1?B=Y.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?B=$t[$]:B=$t,P.copy(C.viewport),D.copy(C.scissor),z=C.scissorTest}else P.copy(Tt).multiplyScalar(J).floor(),D.copy(Wt).multiplyScalar(J).floor(),z=fe;if(Vt.bindFramebuffer(V.FRAMEBUFFER,B)&&K&&Vt.drawBuffers(C,B),Vt.viewport(P),Vt.scissor(D),Vt.setScissorTest(z),ht){let kt=Y.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+O,kt.__webglTexture,$)}else if(bt){let kt=Y.get(C.texture),Xt=O||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,kt.__webglTexture,$||0,Xt)}w=-1},this.readRenderTargetPixels=function(C,O,$,K,B,ht,bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){Vt.bindFramebuffer(V.FRAMEBUFFER,Pt);try{let kt=C.texture,Xt=kt.format,$t=kt.type;if(!ie.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-K&&$>=0&&$<=C.height-B&&V.readPixels(O,$,K,B,Gt.convert(Xt),Gt.convert($t),ht)}finally{let kt=I!==null?Y.get(I).__webglFramebuffer:null;Vt.bindFramebuffer(V.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(C,O,$,K,B,ht,bt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){let kt=C.texture,Xt=kt.format,$t=kt.type;if(!ie.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=C.width-K&&$>=0&&$<=C.height-B){Vt.bindFramebuffer(V.FRAMEBUFFER,Pt);let Lt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Lt),V.bufferData(V.PIXEL_PACK_BUFFER,ht.byteLength,V.STREAM_READ),V.readPixels(O,$,K,B,Gt.convert(Xt),Gt.convert($t),0);let de=I!==null?Y.get(I).__webglFramebuffer:null;Vt.bindFramebuffer(V.FRAMEBUFFER,de);let Re=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await hv(V,Re,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Lt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ht),V.deleteBuffer(Lt),V.deleteSync(Re),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,O=null,$=0){C.isTexture!==!0&&(Ua("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,C=arguments[1]);let K=Math.pow(2,-$),B=Math.floor(C.image.width*K),ht=Math.floor(C.image.height*K),bt=O!==null?O.x:0,Pt=O!==null?O.y:0;R.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,bt,Pt,B,ht),Vt.unbindTexture()},this.copyTextureToTexture=function(C,O,$=null,K=null,B=0){C.isTexture!==!0&&(Ua("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1],O=arguments[2],B=arguments[3]||0,$=null);let ht,bt,Pt,kt,Xt,$t,Lt,de,Re,Pe=C.isCompressedTexture?C.mipmaps[B]:C.image;$!==null?(ht=$.max.x-$.min.x,bt=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,kt=$.min.x,Xt=$.min.y,$t=$.isBox3?$.min.z:0):(ht=Pe.width,bt=Pe.height,Pt=Pe.depth||1,kt=0,Xt=0,$t=0),K!==null?(Lt=K.x,de=K.y,Re=K.z):(Lt=0,de=0,Re=0);let On=Gt.convert(O.format),me=Gt.convert(O.type),Nt;O.isData3DTexture?(R.setTexture3D(O,0),Nt=V.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Nt=V.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Nt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,O.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,O.unpackAlignment);let us=V.getParameter(V.UNPACK_ROW_LENGTH),ge=V.getParameter(V.UNPACK_IMAGE_HEIGHT),yi=V.getParameter(V.UNPACK_SKIP_PIXELS),co=V.getParameter(V.UNPACK_SKIP_ROWS),Yn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Pe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,kt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Xt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,$t);let wa=C.isDataArrayTexture||C.isData3DTexture,ke=O.isDataArrayTexture||O.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let qi=Y.get(C),Sa=Y.get(O),oi=Y.get(qi.__renderTarget),Bs=Y.get(Sa.__renderTarget);Vt.bindFramebuffer(V.READ_FRAMEBUFFER,oi.__webglFramebuffer),Vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Bs.__webglFramebuffer);for(let zs=0;zs<Pt;zs++)wa&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(C).__webglTexture,B,$t+zs),C.isDepthTexture?(ke&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(O).__webglTexture,B,Re+zs),V.blitFramebuffer(kt,Xt,ht,bt,Lt,de,ht,bt,V.DEPTH_BUFFER_BIT,V.NEAREST)):ke?V.copyTexSubImage3D(Nt,B,Lt,de,Re+zs,kt,Xt,ht,bt):V.copyTexSubImage2D(Nt,B,Lt,de,Re+zs,kt,Xt,ht,bt);Vt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ke?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Nt,B,Lt,de,Re,ht,bt,Pt,On,me,Pe.data):O.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,B,Lt,de,Re,ht,bt,Pt,On,Pe.data):V.texSubImage3D(Nt,B,Lt,de,Re,ht,bt,Pt,On,me,Pe):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,B,Lt,de,ht,bt,On,me,Pe.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,B,Lt,de,Pe.width,Pe.height,On,Pe.data):V.texSubImage2D(V.TEXTURE_2D,B,Lt,de,ht,bt,On,me,Pe);V.pixelStorei(V.UNPACK_ROW_LENGTH,us),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ge),V.pixelStorei(V.UNPACK_SKIP_PIXELS,yi),V.pixelStorei(V.UNPACK_SKIP_ROWS,co),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Yn),B===0&&O.generateMipmaps&&V.generateMipmap(Nt),Vt.unbindTexture()},this.copyTextureToTexture3D=function(C,O,$=null,K=null,B=0){return C.isTexture!==!0&&(Ua("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,C=arguments[2],O=arguments[3],B=arguments[4]||0),Ua('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,O,$,K,B)},this.initRenderTarget=function(C){Y.get(C).__webglFramebuffer===void 0&&R.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),Vt.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,Vt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _s}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Il=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pl=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Of=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mf,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ys()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ys()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new U,kl=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ti(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ho=class extends Ki{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},So,Ra=new U,To=new U,Eo=new U,Ao=new Et,Ia=new Et,x0=new Zt,nl=new U,Pa=new U,il=new U,Dm=new Et,Ru=new Et,Um=new Et,Xa=class extends Ze{constructor(t=new Ho){if(super(),this.isSprite=!0,this.type="Sprite",So===void 0){So=new Qt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Of(e,5);So.setIndex([0,1,2,0,2,3]),So.setAttribute("position",new kl(i,3,0,!1)),So.setAttribute("uv",new kl(i,2,3,!1))}this.geometry=So,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),To.setFromMatrixScale(this.matrixWorld),x0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Eo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&To.multiplyScalar(-Eo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;sl(nl.set(-.5,-.5,0),Eo,a,To,s,r),sl(Pa.set(.5,-.5,0),Eo,a,To,s,r),sl(il.set(.5,.5,0),Eo,a,To,s,r),Dm.set(0,0),Ru.set(1,0),Um.set(1,1);let o=t.ray.intersectTriangle(nl,Pa,il,!1,Ra);if(o===null&&(sl(Pa.set(-.5,.5,0),Eo,a,To,s,r),Ru.set(0,1),o=t.ray.intersectTriangle(nl,il,Pa,!1,Ra),o===null))return;let c=t.ray.origin.distanceTo(Ra);c<t.near||c>t.far||e.push({distance:c,point:Ra.clone(),uv:Ei.getInterpolation(Ra,nl,Pa,il,Dm,Ru,Um,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function sl(n,t,e,i,s,r){Ao.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ia.x=r*Ao.x-s*Ao.y,Ia.y=s*Ao.x+r*Ao.y):Ia.copy(Ao),n.copy(t),n.x+=Ia.x,n.y+=Ia.y,n.applyMatrix4(x0)}var qa=class extends zn{constructor(t=null,e=1,i=1,s,r,a,o,c,h=Kn,l=Kn,u,f){super(null,a,o,c,h,l,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Go=class extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Co=new Zt,Nm=new Zt,rl=[],Fm=new jn,o2=new Zt,ka=new Xe,La=new Ss,Ci=class extends Xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,o2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Co),Fm.copy(t.boundingBox).applyMatrix4(Co),this.boundingBox.union(Fm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Co),La.copy(t.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),t.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Co),Nm.multiplyMatrices(i,Co),ka.matrixWorld=Nm,ka.raycast(t,rl);for(let a=0,o=rl.length;a<o;a++){let c=rl[a];c.instanceId=r,c.object=this,e.push(c)}rl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qa(new Float32Array(s*this.count),s,this.count,ja,Zi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qi=class extends Ki{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ll=new U,Dl=new U,Om=new Zt,Da=new Bo,ol=new Ss,Iu=new U,Bm=new U,Ts=class extends Ze{constructor(t=new Qt,e=new Qi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ll.fromBufferAttribute(e,s-1),Dl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ll.distanceTo(Dl);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;Om.copy(s).invert(),Da.copy(t.ray).applyMatrix4(Om);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=h){let p=l.getX(x),S=l.getX(x+1),_=al(this,t,Da,c,p,S);_&&e.push(_)}if(this.isLineLoop){let x=l.getX(g-1),m=l.getX(d),p=al(this,t,Da,c,x,m);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=h){let p=al(this,t,Da,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=al(this,t,Da,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function al(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Ll.fromBufferAttribute(a,s),Dl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ll,Dl,Iu,Bm)>i)return;Iu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Iu);if(!(c<t.near||c>t.far))return{distance:c,point:Bm.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var zm=new U,Vm=new U,Ul=class extends Ts{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)zm.fromBufferAttribute(e,s),Vm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zm.distanceTo(Vm);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ya=class extends Ki{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hm=new Zt,Bf=new Bo,cl=new Ss,ll=new U,Nl=class extends Ze{constructor(t=new Qt,e=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;Hm.copy(s).invert(),Bf.copy(t.ray).applyMatrix4(Hm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let m=h.getX(g);ll.fromBufferAttribute(u,m),Gm(ll,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)ll.fromBufferAttribute(u,g),Gm(ll,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gm(n,t,e,i,s,r,a){let o=Bf.distanceSqToPoint(n);if(o<e){let c=new U;Bf.closestPointToPoint(n,c),c.applyMatrix4(i);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var er=class extends zn{constructor(t,e,i,s,r,a,o,c,h){super(t,e,i,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let l=i[s],f=i[s+1]-l,d=(a-l)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Et:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new U,s=[],r=[],a=[],o=new U,c=new Zt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=h&&(h=l,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(pn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(pn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fl=class extends Ri{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=h-this.aY;c=f*l-d*u+this.aX,h=f*u+d*l+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zf=class extends Fl{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function md(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,l,u){let f=(a-r)/h-(o-r)/(h+l)+(o-a)/l,d=(o-a)/l-(c-a)/(l+u)+(c-o)/u;f*=l,d*=l,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var hl=new U,Pu=new md,ku=new md,Lu=new md,Za=class extends Ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,l;this.closed||o>0?h=s[(o-1)%r]:(hl.subVectors(s[0],s[1]).add(s[0]),h=hl);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(hl.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=hl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(l),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Pu.initNonuniformCatmullRom(h.x,u.x,f.x,l.x,g,x,m),ku.initNonuniformCatmullRom(h.y,u.y,f.y,l.y,g,x,m),Lu.initNonuniformCatmullRom(h.z,u.z,f.z,l.z,g,x,m)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(h.x,u.x,f.x,l.x,this.tension),ku.initCatmullRom(h.y,u.y,f.y,l.y,this.tension),Lu.initCatmullRom(h.z,u.z,f.z,l.z,this.tension));return i.set(Pu.calc(c),ku.calc(c),Lu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wm(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function a2(n,t){let e=1-n;return e*e*t}function c2(n,t){return 2*(1-n)*n*t}function l2(n,t){return n*n*t}function za(n,t,e,i){return a2(n,t)+c2(n,e)+l2(n,i)}function h2(n,t){let e=1-n;return e*e*e*t}function u2(n,t){let e=1-n;return 3*e*e*n*t}function f2(n,t){return 3*(1-n)*n*n*t}function d2(n,t){return n*n*n*t}function Va(n,t,e,i,s){return h2(n,t)+u2(n,e)+f2(n,i)+d2(n,s)}var Vf=class extends Ri{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Va(t,s.x,r.x,a.x,o.x),Va(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hf=class extends Ri{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Va(t,s.x,r.x,a.x,o.x),Va(t,s.y,r.y,a.y,o.y),Va(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gf=class extends Ri{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wf=class extends Ri{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xf=class extends Ri{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(za(t,s.x,r.x,a.x),za(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends Ri{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(za(t,s.x,r.x,a.x),za(t,s.y,r.y,a.y),za(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qf=class extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],l=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Wm(o,c.x,h.x,l.x,u.x),Wm(o,c.y,h.y,l.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},p2=Object.freeze({__proto__:null,ArcCurve:zf,CatmullRomCurve3:Za,CubicBezierCurve:Vf,CubicBezierCurve3:Hf,EllipseCurve:Fl,LineCurve:Gf,LineCurve3:Wf,QuadraticBezierCurve:Xf,QuadraticBezierCurve3:Ol,SplineCurve:qf});var Ja=class n extends Qt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],h=new U,l=new Et;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),l.x=(a[f]/t+1)/2,l.y=(a[f+1]/t+1)/2,c.push(l.x,l.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qn=class n extends Qt{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;S(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(l),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function S(){let v=new U,A=new U,T=0,E=(e-t)/i;for(let I=0;I<=r;I++){let w=[],M=I/r,P=M*(e-t)+t;for(let D=0;D<=s;D++){let z=D/s,H=z*c+o,N=Math.sin(H),X=Math.cos(H);A.x=P*N,A.y=-M*i+m,A.z=P*X,u.push(A.x,A.y,A.z),v.set(N,E,X).normalize(),f.push(v.x,v.y,v.z),d.push(z,1-M),w.push(g++)}x.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let M=x[w][I],P=x[w+1][I],D=x[w+1][I+1],z=x[w][I+1];(t>0||w!==0)&&(l.push(M,P,z),T+=3),(e>0||w!==r-1)&&(l.push(P,D,z),T+=3)}h.addGroup(p,T,0),p+=T}function _(v){let A=g,T=new Et,E=new U,I=0,w=v===!0?t:e,M=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let D=0;D<=s;D++){let H=D/s*c+o,N=Math.cos(H),X=Math.sin(H);E.x=w*X,E.y=m*M,E.z=w*N,u.push(E.x,E.y,E.z),f.push(0,M,0),T.x=N*.5+.5,T.y=X*.5*M+.5,d.push(T.x,T.y),g++}for(let D=0;D<s;D++){let z=A+D,H=P+D;v===!0?l.push(H,H+1,z):l.push(H+1,H,z),I+=3}h.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wo=class n extends Qn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bl=class n extends Qt{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),h(i),l(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let _=new U,v=new U,A=new U;for(let T=0;T<e.length;T+=3)d(e[T+0],_),d(e[T+1],v),d(e[T+2],A),c(_,v,A,S)}function c(S,_,v,A){let T=A+1,E=[];for(let I=0;I<=T;I++){E[I]=[];let w=S.clone().lerp(v,I/T),M=_.clone().lerp(v,I/T),P=T-I;for(let D=0;D<=P;D++)D===0&&I===T?E[I][D]=w:E[I][D]=w.clone().lerp(M,D/P)}for(let I=0;I<T;I++)for(let w=0;w<2*(T-I)-1;w++){let M=Math.floor(w/2);w%2===0?(f(E[I][M+1]),f(E[I+1][M]),f(E[I][M])):(f(E[I][M+1]),f(E[I+1][M+1]),f(E[I+1][M]))}}function h(S){let _=new U;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(S),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function l(){let S=new U;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let v=m(S)/2/Math.PI+.5,A=p(S)/Math.PI+.5;a.push(v,1-A)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){let _=a[S+0],v=a[S+2],A=a[S+4],T=Math.max(_,v,A),E=Math.min(_,v,A);T>.9&&E<.1&&(_<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),A<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,_){let v=S*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let S=new U,_=new U,v=new U,A=new U,T=new Et,E=new Et,I=new Et;for(let w=0,M=0;w<r.length;w+=9,M+=6){S.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),T.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),A.copy(S).add(_).add(v).divideScalar(3);let P=m(A);x(T,M+0,S,P),x(E,M+2,_,P),x(I,M+4,v,P)}}function x(S,_,v,A){A<0&&S.x===1&&(a[_]=S.x-1),v.x===0&&v.z===0&&(a[_]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},zl=class n extends Bl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var nr=class n extends Bl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ir=class n extends Qt{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],h=[],l=[],u=t,f=(e-t)/s,d=new U,g=new Et;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),h.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,l.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let S=p+m,_=S,v=S+i+1,A=S+i+2,T=S+1;o.push(_,v,T),o.push(v,A,T)}}this.setIndex(o),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ts=class n extends Qt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),h=0,l=[],u=new U,f=new U,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let S=[],_=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let T=A/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+v,1-_),S.push(h++)}l.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){let _=l[p][S+1],v=l[p][S],A=l[p+1][S],T=l[p+1][S+1];(p!==0||a>0)&&d.push(_,v,T),(p!==i-1||c<Math.PI)&&d.push(v,A,T)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vl=class n extends Qt{constructor(t=new Ol(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,h=new Et,l=new U,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),S(),p()}function m(_){l=t.getPointAt(_/e,l);let v=a.normals[_],A=a.binormals[_];for(let T=0;T<=s;T++){let E=T/s*Math.PI*2,I=Math.sin(E),w=-Math.cos(E);c.x=w*v.x+I*A.x,c.y=w*v.y+I*A.y,c.z=w*v.z+I*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=l.x+i*c.x,o.y=l.y+i*c.y,o.z=l.z+i*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let A=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),E=(s+1)*_+v,I=(s+1)*(_-1)+v;g.push(A,T,I),g.push(T,E,I)}}function S(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)h.x=_/e,h.y=v/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new p2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var bn=class extends Ki{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=a0,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Hl=class extends Qi{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ul(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function m2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xo=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yf=class extends Xo{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Op,endingEnd:Op}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bp:r=t,o=2*e-i;break;case zp:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Bp:a=t,c=2*i-e;break;case zp:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let h=(i-e)*.5,l=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-i),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let A=0;A!==o;++A)r[A]=p*a[l+A]+S*a[h+A]+_*a[c+A]+v*a[u+A];return r}},Zf=class extends Xo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=(i-e)/(s-e),u=1-l;for(let f=0;f!==o;++f)r[f]=a[h+f]*u+a[c+f]*l;return r}},Jf=class extends Xo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ul(e,this.TimeBufferType),this.values=ul(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ul(t.times,Array),values:ul(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vl:e=this.InterpolantFactoryMethodDiscrete;break;case yf:e=this.InterpolantFactoryMethodLinear;break;case nu:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vl;case this.InterpolantFactoryMethodLinear:return yf;case this.InterpolantFactoryMethodSmooth:return nu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&m2(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nu,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],l=t[o+1];if(h!==l&&(o!==1||h!==t[0]))if(s)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,h=0;h!==i;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=yf;var Br=class extends Ii{constructor(t,e,i){super(t,e,i)}};Br.prototype.ValueTypeName="bool";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=vl;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var $f=class extends Ii{};$f.prototype.ValueTypeName="color";var Kf=class extends Ii{};Kf.prototype.ValueTypeName="number";var jf=class extends Xo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),h=t*o;for(let l=h+o;h!==l;h+=4)js.slerpFlat(r,0,a,h-o,a,h,c);return r}},Gl=class extends Ii{InterpolantFactoryMethodLinear(t){return new jf(this.times,this.values,this.getValueSize(),t)}};Gl.prototype.ValueTypeName="quaternion";Gl.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Ii{constructor(t,e,i){super(t,e,i)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=vl;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qf=class extends Ii{};Qf.prototype.ValueTypeName="vector";var td=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],g=h[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return g}return null}}},g2=new td,ed=class{constructor(t){this.manager=t!==void 0?t:g2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ed.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wl=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xl=class extends Wl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Du=new Zt,Xm=new U,qm=new U,nd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xm),qm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qm),e.updateMatrixWorld(),Du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var id=class extends nd{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ql=class extends Wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gd="\\[\\]\\.:\\/",x2=new RegExp("["+gd+"]","g"),xd="[^"+gd+"]",v2="[^"+gd.replace("\\.","")+"]",_2=/((?:WC+[\/:])*)/.source.replace("WC",xd),y2=/(WCOD+)?/.source.replace("WCOD",v2),M2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),b2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),w2=new RegExp("^"+_2+y2+M2+b2+"$"),S2=["material","materials","bones","map"],sd=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x2,"")}static parseTrackName(t){let e=w2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);S2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=sd;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hT=new Float32Array(1);var Ym=new Zt,$a=class{constructor(t,e,i=0,s=1/0){this.ray=new Bo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ym.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ym),this}intersectObject(t,e=!0,i=[]){return rd(t,this,i,e),i.sort(Zm),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)rd(t[s],this,i,e);return i.sort(Zm),i}};function Zm(n,t){return n.distance-t.distance}function rd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)rd(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function T2(n){let t=[],e=[];function i(o,c,h,l){let u=new ut(l);for(let f of[o,c,h])t.push(...f),e.push(u.r,u.g,u.b)}let s=(o,c,h)=>[c*Math.cos(o),h,c*Math.sin(o)];function r(o,c,h,l){let u=Array.from({length:5},(f,d)=>[o[0]+c*Math.cos(d*1.257),o[1]+h*.13*Math.sin(d*3.7),o[2]+c*Math.sin(d*1.257)]);for(let f=0;f<5;f++){let[d,g,x]=o,m=u[f],p=u[(f+1)%5];i(m,[d,g+h,x],p,l),i(m,p,[d,g-h*.72,x],l)}}if(n==="leaves")for(let o=0;o<6;o++){let c=o*2.4,h=.185+.024*o;r(s(c,.119,h),.045+.012*(o%2),.04,o%2?15335358:11720605);for(let l of[-1,1])i(s(c,.129,h),s(c+l*.15,.171,h+.02),s(c+l*.28,.141,h+.032),16515024)}else if(n==="pine")for(let o=0;o<14;o++){let c=o*2.4,h=.164-o*.005,l=.115+o*.016;i(s(c-.29,h*.72,l+.017),s(c,h,l-.019),s(c+.29,h*.72,l+.017),o%2?13100973:16187336)}else if(n==="wood")for(let o=0;o<5;o++){let c=o*2.4;i(s(c-.37,.031,-.068),s(c,.083,-.077),s(c,.026,.002),5847079),i(s(c,.083,-.077),s(c+.36,.031,-.07),s(c,.026,.002),9986107),i(s(c-.32,.024,-.008),s(c+.38,.022,-.009),s(c,.109,.094),6767663)}else if(n==="rock")r([.119,-.012,.082],.081,.096,14010812),r([-.121,-.018,-.067],.053,.067,16116435),r([.036,.132,.028],.069,.022,9877349),r([-.025,.139,.012],.046,.021,7640141);else for(let o=0;o<10;o++){let c=o*2.4,h=.055+.024*(o%3),l=.061+.02*(o%4),u=s(c,.04,l*.73),f=s(c,h,l);i(s(c-.46,.024,-.012),s(c+.43,.024,-.012),u,4684853),i(s(c-.46,.024,-.012),u,f,o%2?11192660:7185218)}let a=new Qt;return a.setAttribute("position",new qt(t,3)),a.setAttribute("color",new qt(e,3)),a.computeVertexNormals(),a}function E2(n,t){let e=127,i=Uint8Array.from({length:16384},()=>(e=e*16807%2147483647)%256),s=new qa(i,128,128,ja);s.wrapS=s.wrapT=$s,s.generateMipmaps=!0,s.minFilter=vs,s.magFilter=ci,s.needsUpdate=!0;let r=n.clone();return r.customProgramCacheKey=()=>"park-soil",r.onBeforeCompile=a=>{n.onBeforeCompile(a),a.uniforms.parkGrain={value:s},a.uniforms.parkDetail=t,a.vertexShader=`attribute float bankGap; varying float shoreGap;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
shoreGap=bankGap;`),a.fragmentShader=`varying float shoreGap;uniform sampler2D parkGrain;uniform float parkDetail;
`+a.fragmentShader.replace("float snow=smoothstep",`
   vec2 soilUV=geoWorld.xz+geoWorld.y*vec2(.31,-.43);
   float dust=texture2D(parkGrain,soilUV*.64).r;
   float mottle=texture2D(parkGrain,soilUV*.085).r;
   vec3 earth=c*(.99+.36*(dust-.5)+.32*(mottle-.5));
   earth*=mix(vec3(.90,1.,.94),vec3(1.09,1.,.87),mottle);
   if(shoreGap<.22){
    float bank=1.-smoothstep(.085,.22,shoreGap+.038*(dust-.5));
    earth*=1.-.30*(1.-smoothstep(.01,.084,shoreGap));
    vec2 cell=mat2(.81,.59,-.59,.81)*geoWorld.xz*23.+vec2(mottle,.7*mottle);
    float seed=texture2D(parkGrain,(floor(cell)+.5)/128.).r;
    vec2 jitter=vec2(fract(seed*31.),fract(seed*67.));
    vec2 offset=fract(cell)-.5+(jitter-.5)*.54;
    float size=.09+.155*fract(seed*17.);
    float pebble=1.-smoothstep(size*.55,size,length(offset*vec2(1.,1.+jitter.x)));
    earth=mix(earth,mix(vec3(.17,.134,.106),vec3(.56,.48,.36),fract(seed*9.)+.32*offset.y),bank*pebble*smoothstep(.27,.55,seed));
   }
   c=mix(c,earth,parkDetail);
   float snow=smoothstep`)},r}function v0({scene:n,camera:t,terrain:e,forest:i,stems:s,grass:r,rocks:a,pines:o,garden:c,climateShader:h}){let l=e.material,u={value:0},f=new Map,d=new Map,g=new Zt,x=new Or,m=new U,p=new ut,S,_=!0,v="";function A(w,M){let P=M.instanceMatrix.array;for(let D=0;D<M.count;D++){let z=D*16;if(!P[z+5])continue;let H=P[z+12],N=P[z+13],X=P[z+14],nt=Math.floor(H/2)*64+Math.floor(X/2);d.has(nt)||d.set(nt,{box:new jn,items:[]});let J=d.get(nt);J.box.expandByPoint(m.set(H,N,X)),J.items.push({kind:w,source:M,i:D})}}function T(){d.clear();for(let w of i)A("leaves",w);A("pine",o),A("wood",s),A("grass",r),A("rock",a);for(let w of c.children){let M=w.userData.kind;A(M==="trunk"?"wood":M.startsWith("canopy")?"leaves":M.startsWith("pine")?"pine":"grass",w)}for(let w of d.values())w.box.expandByScalar(.85);_=!1}function E(w){let M=new bn({vertexColors:!0,flatShading:!0,side:Ue}),P=new Ci(T2(w),M,w==="grass"?2600:1100);return P.receiveShadow=!0,P.frustumCulled=!1,P.count=0,P.instanceMatrix.setUsage(Jl),h(P,w==="grass"?"terrain":w),f.set(w,P),n.add(P),P}function I(w,M,P){let D=[w,M,P,t.left,t.top,t.bottom,...t.matrixWorld.elements].join(",");if(v===D)return;v=D;let z=M==="2",H=(z?16:10)*(P?.76:1);u.value=M==="0.8"?0:1-xe.smoothstep(w,H*.45,H);for(let N of f.values())N.visible=!1,N.count=0;if(!u.value){e.material=l;return}e.material=S??=E2(l,u),_&&T(),x.setFromProjectionMatrix(g.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(let N of d.values())if(x.intersectsBox(N.box))for(let{kind:X,source:nt,i:J}of N.items){let ct=u.value*(!z&&X==="grass"?.52:1);if((J*.618034+.37)%1>=ct||(nt.getMatrixAt(J,g),m.setFromMatrixPosition(g).project(t),Math.abs(m.x)>1+1.1/w||Math.abs(m.y)>1+1.6/(t.top-t.bottom)))continue;let dt=f.get(X)||E(X);dt.count>=dt.instanceMatrix.count||(dt.setMatrixAt(dt.count,g),nt.instanceColor&&(nt.getColorAt(J,p),dt.setColorAt(dt.count,p)),dt.count++)}for(let N of f.values())N.visible=N.count>0,N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0)}return{draw:I,invalidate(){_=!0,v=null}}}var Zo=([n,t],e,i)=>[n+i*Math.cos(e),t+i*Math.sin(e)],_0=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e),vd=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function y0({lakes:n,bank:t,basin:e,sea:i,distance:s,radius:r}){let a=(m,p)=>t?t(...m):(e(...m,p)-1)*Math.min(p[2],p[3]),o=m=>!i||s(...m)<r-.23,c=m=>n.findIndex(p=>a(m,p)<.95);function h(m){let p=c(m);if(p<0)return;let S=n[p];if(a(m,S)<0)return;let v,A=1/0;for(let T=0;T<32;T++){let E=T*Math.PI/16,I=a(Zo(m,E,.65),S);I<A&&(v=E,A=I)}for(let T=.35;T<1.25;T+=.05){let E=Zo(m,v,T);if(o(E)&&a(E,S)<-.24)return{lake:p,q:E}}}function l(m){let p=n[c(m)];if(!p||a(m,p)<-.55||a(m,p)>.45)return m;let S=m;for(let v=0;v<24;v++){let A=Zo(m,v*Math.PI/12,.15);a(A,p)>a(S,p)&&(S=A)}let _=Math.atan2(S[1]-m[1],S[0]-m[0]);for(let v=0;v<=1.2;v+=.05){let A=Zo(m,_,v);if(a(A,p)>.49)return A}return m}let u=new WeakMap,f=[];function d(m){f=m,u=new WeakMap}function g(m,p){let S=u.get(m);S||(S=new WeakMap,u.set(m,S));let _=p||m;return S.has(_)||S.set(_,x(m,p)),S.get(_)}function x(m,p){let S=n[m.lake],_=m.q,v=p?.q,A=w=>o(w)&&a(w,S)<-.16&&!f.some(([M,P,D,z])=>w[0]>M-.19&&w[0]<P+.19&&w[1]>D-.19&&w[1]<z+.19);function T(w,M){let P=Math.ceil(vd(w,M)/.06);for(let D=1;D<=P;D++)if(!A(_0(w,M,D/P)))return!1;return!0}if(!v){for(let w=Math.min(2.5,S[3]*.6);w>.06;w*=.72)for(let M=0;M<16;M++){let P=M*Math.PI/8,D=Zo(_,P,w),z=[_];for(let H=1;H<=24;H++){let N=H===24?_:Zo(D,P+Math.PI+H*Math.PI/12,w);if(!T(z.at(-1),N))break;z.push(N)}if(z.length===25)return z}return null}if(m.lake!==p.lake)return null;if(T(_,v))return[_,v];let E=[{p:_,x:0,z:0}],I=new Set(["0,0"]);for(let w=0;w<E.length;w++){let M=E[w];if(vd(M.p,v)<.45&&T(M.p,v)){let P=[v];for(let D=M;D;D=D.prev)D.prev&&T(P[0],D.prev.p)||P.unshift(D.p);return P}for(let P=-1;P<=1;P++)for(let D=-1;D<=1;D++){let z=M.x+P,H=M.z+D,N=z+","+H;if(I.has(N))continue;let X=[_[0]+z*.23,_[1]+H*.23];if(!A(X)){I.add(N);continue}T(M.p,X)&&(I.add(N),E.push({p:X,x:z,z:H,prev:M}))}}return null}return{berth:h,snap:l,route:g,setObstacles:d}}function M0(n,t){for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e],r=vd(i,s);if(t<=r||e===n.length-1)return{q:_0(i,s,Math.min(1,t/(r||1))),yaw:Math.atan2(s[0]-i[0],s[1]-i[1])};t-=r}}function b0({scene:n,camera:t,seed:e,inside:i,ground:s,water:r,clearLand:a,small:o,lakes:c,origin:h}){let{sin:l,cos:u,PI:f,hypot:d}=Math,g=f*2,x=new Ke;x.name="\u91CE\u751F\u52D5\u7269",n.add(x);let m=[],p=new Ze,S=new Ze,_=new Zt,v=new Map;function A(Y,R,b=!1){let L=new bn({flatShading:!0,roughness:.95,transparent:!0,depthWrite:!b,opacity:b?.64:1,side:b?Ue:Ji}),G=new Go(new Float32Array(R),1);Y.setAttribute("wildAlpha",G),L.onBeforeCompile=q=>{q.vertexShader=`attribute float wildAlpha; varying float wildOpacity;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 wildOpacity=wildAlpha;`),q.fragmentShader=`varying float wildOpacity;
`+q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=wildOpacity;`)};let W=new Ci(Y,L,R);return W.count=0,W.frustumCulled=!1,W.renderOrder=b?2:1,W.instanceMatrix.setUsage(Jl),x.add(W),m.push(W),W}let T=A(new ts(1,8,5),512),E=A(new Wo(1,2,6),256),I=A(new ir(.91,1,22).rotateX(-f/2),40,!0),w=1;function M(Y,R,b,L,G,W,q,ft,tt=0,lt=0,Ut=0,st=1){let xt=Y.count++;p.position.set(b,L,G),p.rotation.set(tt,lt,Ut,"YXZ"),p.scale.set(W,q,ft),p.updateMatrix(),Y.setMatrixAt(xt,_.multiplyMatrices(S.matrix,p.matrix)),v.has(R)||v.set(R,new ut(R)),Y.setColorAt(xt,v.get(R)),Y.geometry.attributes.wildAlpha.setX(xt,st*w)}let P=2104867,D=16774361,z=16756521;function H(Y,R,b,L){for(let G of[-1,1])M(T,P,Y*G,R,b,L,L,L)}function N(Y,R){let b=Y?7357226:2647448,L=Y?3483434:1257036,G=Y?.08+.32*l(R*5)*Math.max(0,u(R*.8)):.56*l(R*17);M(T,b,0,0,0,.31,.32,.73),M(T,Y?13077585:16239206,0,-.1,.18,.285,.26,.52),M(T,Y?14661227:b,0,.16,.57,.25,.25,.31),M(E,z,0,.14,.9,.105,.18,.11,f/2),H(.212,.22,.68,.054);for(let W of[-1,1]){let q=u(G),ft=l(G);M(T,b,W*(.18+.42*q),.1+.42*ft,0,.56,.092,.36,0,0,W*G);let tt=G*.68-.14;M(T,L,W*(.18+.85*q+.43*u(tt)),.1+.85*ft+.43*l(tt),-.13,.64,.063,.29,0,.3*W,W*tt),M(T,L,.112*W,.015,-.77,.13,.065,.46,.04,-W*.18)}}function X(Y,R,b){if(Y){let L=.05*l(R*3);M(T,12693920,0,.13,0,.43,.35,.79),M(T,9192743,0,.25,.37,.37,.34,.42),M(T,D,0,.52,.44,.256,.105,.245),M(T,1072716,0,.73+L,.5,.295,.306,.32),M(T,z,0,.655+L,.88,.179,.071,.246),H(.264,.778+L,.6,.046);for(let G of[-1,1])M(T,5524808,G*.3,.25,-.12,.155,.2,.55,-.1),M(T,3694747,G*.417,.205,-.18,.042,.085,.245);M(E,P,0,.33,-.69,.22,.37,.13,-1.13),M(I,13235950,0,.048,-.56,.66+.07*l(R*3),1,1.29,0,0,0,.55)}else{let L=.29*l(R*11),G=b>.55?16750662:8838347;M(T,G,0,0,0,.23,.31,.75),M(T,2649210,0,.16,-.04,.18,.18,.58),M(E,G,L*.58,0,-.81,.19,.31,.37,f/2,-L),M(E,2253417,0,.35,-.09,.06,.17,.23,-.5),H(.153,.12,.45,.054);for(let W of[-1,1])M(T,G,W*.216,.025,.025,.15,.054,.26,0,-W*.73)}}function nt(Y,R,b,L){let G=Y?12744765:12820871,W=5255975,q=Y?.94:.42;M(T,G,0,q,0,.33,Y?.4:.415,Y?.74:.57),M(T,D,0,q+.07,Y?-.69:-.52,.143,.165,.157);let ft=Y?1.31-L*1.65:.5,tt=Y?q+.64*l(ft):.79,lt=Y?.49+.64*u(ft):.43;Y&&M(T,G,0,(tt+q)/2,(lt+.49)/2,.21,.49,.24,f/2-ft),M(T,G,0,tt,lt,.256,.268,.323),M(T,D,0,tt-.1,lt+.238,.17,.132,.193),M(T,P,0,tt-.067,lt+.403,.078,.061,.055),H(.224,tt+.044,lt+.12,.046);for(let Ut of[-1,1]){let st=Ut*(.22+.085*l(R*2+Ut)),xt=Y?.19:.37;if(M(T,G,Ut*.17,tt+xt+.13,lt-.065,.088,xt,.085,-.18,0,-st),Y||M(T,15840930,Ut*.17,tt+xt+.14,lt-.005,.047,.27,.029,-.18,0,-st),Y){M(E,W,Ut*.17,tt+.39,lt-.12,.059,.29,.055,-.31,0,-Ut*.32),M(E,W,Ut*.235,tt+.45,lt-.055,.037,.16,.038,.54,0,-Ut*.54);for(let At=0;At<3;At++)M(T,D,Ut*.301,q+.116,-.3+.22*At,.033,.04,.055)}for(let At of[-1,1]){let Dt=Y?Ut*At*.46*b:At*.24*b,yt=Y?.38:.155,ee=At*(Y?.42:.285);M(T,G,Ut*.173,yt+.095,ee+yt*l(Dt),Y?.073:.13,yt+.086,.096,-Dt),M(T,Y?W:D,Ut*.173,.07+.11*Math.abs(Dt),ee+2*yt*l(Dt)+.032,.082,.065,.132)}}}let J=.6,ct={bird:[4,17,.083],eagle:[2,85,.19],fish:[4,10,.097],duck:[2,15,.125],deer:[2,14,.167],rabbit:[2,10,.116]},dt=[],Tt=new Set,Wt=new U,fe=e,Q=()=>(fe=fe*16807%2147483647)/2147483647;function ot(Y,R,b,L,G=1,W=0){dt.push({kind:Y,x:R,z:b,r:L,ratio:G,heading:W,phase:Q(),angle:Q()*g,time:Q()*16+Math.random()*12,luck:Math.random(),alpha:0,size:ct[Y][2]*(.86+Q()*.23)})}for(let Y=0;Y<33;Y+=1.65)for(let R=-6;R<27;R+=1.65){let b=Y+Q()*1.5,L=R+Q()*1.5;if(!i(b,L))continue;let G=s(b,L);Q()<.53&&ot("bird",b,L,.48+Q()*.48,.64),G>1.38&&Q()<.29&&ot("eagle",b,L,1.16+Q()*.82,.8),Q()<.73&&ot(Q()<.52?"deer":"rabbit",b,L,.16+Q()*.17,.68),Q()<.75&&ot("duck",b,L,.36+Q()*.3,.76),ot("fish",b+.23,L-.28,.22+Q()*.27,.66)}for(let[Y,R,b,L]of c)for(let G=0;G<3;G++)ot("duck",Y+b*(G-1)*.25,R+.13*G,.28,.76),ot("fish",Y+.15*G,R-L*.32,.28,.58);for(let Y=0;Y<3;Y++)ot("bird",h[0]+.2*Y-.6,h[1]-1.4,.7,.56);let Rt=fe;function gt(Y,R){let b=u(R)*Y.r,L=l(R)*Y.r*Y.ratio,G=u(Y.heading),W=l(Y.heading);return[Y.x+b*G-L*W,Y.z+L*G+b*W]}let zt=0,Ht=0,Yt=0,we=!1;function se(){zt++,Ht=0}function He(Y){for(fe=Rt;dt.at(-1)?.stream;)Tt.delete(dt.pop());for(let R of Y){let b=.32;for(let L=1;L<R.length;L++){let[G,W]=R[L-1],q=R[L][0]-G,ft=R[L][1]-W,tt=d(q,ft);for(;b<tt;b+=1.08)ot("fish",G+q*b/tt,W+ft*b/tt,.2,.22,Math.atan2(ft,q)),dt.at(-1).stream=!0;b-=tt}}se()}function V(Y){if(Y.checked===zt)return Y.ok;Y.checked=zt,Y.ok=!1;let R=Y.kind==="bird"||Y.kind==="eagle",b=Y.kind==="fish"||Y.kind==="duck",L=-1/0,G=1/0;for(let W=0;W<20;W++){let[q,ft]=gt(Y,g*W/20);if(!i(q,ft))return!1;let tt=r(q,ft,Y.kind==="duck"?.105:Y.kind==="fish"?.036:0);if(b){if(tt==null)return!1}else if(!R&&(tt!=null||!a(q,ft)))return!1;let lt=b?tt:s(q,ft);L=Math.max(L,lt),G=Math.min(G,lt)}return!R&&!b&&L-G>Y.r*.86?!1:(Y.y=L+(R?Y.kind==="eagle"?1.32:.96:0),Y.ok=!0)}let vn=Y=>Math.max(0,Math.min(1,Y));function re(Y){let R={};for(let b of Tt)b.wanted=!1;for(let b of dt){let L=ct[b.kind][1];Y<.08||L<=ie||(Wt.set(b.x,b.y??s(b.x,b.z),b.z).project(t),!(Math.abs(Wt.x)>1.23||Math.abs(Wt.y)>1.35||!V(b))&&(Wt.set(b.x,b.y,b.z).project(t),!(Math.abs(Wt.x)>1.18||Math.abs(Wt.y)>1.18)&&(b.score=d(Wt.x,Wt.y)+b.luck*.42-(Tt.has(b)?.15:0),(R[b.kind]??=[]).push(b))))}for(let[b,L]of Object.entries(R)){let G=o()?Math.ceil(ct[b][0]/2):ct[b][0];L.sort((W,q)=>W.score-q.score);for(let W of L.slice(0,G))W.wanted=!0,Tt.add(W)}}let ie=0;function Vt(Y,R){let{kind:b,phase:L,size:G}=Y,W=Y.time+=R,q=b==="deer",ft=q||b==="rabbit",tt=b==="bird"||b==="eagle",lt=tt?b==="bird"?1.12:.49:ft?q?.63:1.14:b==="duck"?.42:1.18,Ut=ft?vn(.5+l(W*.83)*1.65):1,st=ft&&!q?Math.max(0,l(W*9.3))*Ut:0,xt=L>.5?1:-1;Y.angle+=xt*R*lt*(ft&&!q?st*2:Ut);let[At,Dt]=gt(Y,Y.angle),[yt,ee]=gt(Y,Y.angle+.01*xt),Gt=s(At,Dt),pe=0,F=0;if(tt)Gt=Y.y+.072*l(W*2.14),F=-xt*(.24+.063*l(W*1.9));else if(ft){if(!a(At,Dt)||r(At,Dt,0)!=null){Y.ok=!1,Y.wanted=!1;return}Gt+=st*.09*J,pe=-st*.2}else{let j=r(At,Dt,.01);if(j==null){Y.ok=!1,Y.wanted=!1;return}if(Gt=j,b==="fish"){let et=W%(8+L*4)/.72;et<1?(Gt+=J*.15*4*et*(1-et),pe=(et-.5)*1.62):Gt-=.008*J}}let _t=G*J;S.position.set(At,Gt,Dt),S.rotation.set(pe,Math.atan2(yt-At,ee-Dt),F,"YXZ"),S.scale.setScalar(_t),S.updateMatrix(),w=Y.alpha,tt?N(b==="eagle",W):ft?nt(q,W,q?Ut*l(W*6):st,(1-Ut)*(.9+.09*l(W*4))):X(b==="duck",W,L)}function Ee(Y,R,b,L,G){if(!L||b<.02){x.visible=!1;for(let lt of Tt)lt.alpha=0;Tt.clear(),Ht=0;let tt=we;return we=!1,tt}if(G||(Yt+=Y,Yt<1/(o()?15:24)))return!1;let W=Math.min(Yt,.12);if(Yt=0,ie=R,Ht-=W,Ht<=0&&(re(b),Ht=.42),!Tt.size&&!we)return!1;for(let tt of m)tt.count=0;let q={},ft=o();for(let tt of Tt){let lt=ct[tt.kind][1],Ut=tt.wanted&&tt.ok?vn((lt-R)/2)*vn(b*3):0;if(tt.alpha+=Math.sign(Ut-tt.alpha)*Math.min(W*2,Math.abs(Ut-tt.alpha)),tt.alpha<=0){Tt.delete(tt);continue}let st=ft?Math.ceil(ct[tt.kind][0]/2):ct[tt.kind][0];(q[tt.kind]??0)>=st||(q[tt.kind]=(q[tt.kind]||0)+1,Vt(tt,W))}for(let tt of m)tt.visible=tt.count>0,tt.visible&&(tt.instanceMatrix.needsUpdate=!0,tt.instanceColor.needsUpdate=!0,tt.geometry.attributes.wildAlpha.needsUpdate=!0);return x.visible=we=Tt.size>0,!0}return{update:Ee,streams:He,invalidate:se}}var A2="national-park",C2="\u570B\u5BB6\u516C\u5712",R2="mountain.landscape.local",_d=18,w0=(n,t)=>Math.hypot(n-16,t-10)+_d-S0(Math.atan2(t-10,n-16)),ti=xe.smoothstep;function S0(n){let t=16.28+1.04*Math.sin(5*n+.72)+.77*Math.cos(8*n-1.1)+.51*Math.sin(13*n)+.31*Math.sin(23*n+.3)+.17*Math.cos(39*n),e=Math.exp(-(((n-1.52)/.41)**4));return Math.min(17.96,Math.max(t,17.46*Math.exp(-(((n-2.01)/.18)**4)),e*(17.82+.1*Math.sin(15*n))))}function Pi(n,t){let e=Math.floor(n),i=Math.floor(t),s=ti(n-e,0,1),r=ti(t-i,0,1);function a(o,c){let h=Math.imul(o,374761393)+Math.imul(c,668265263);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/2147483648-1}return(1-r)*((1-s)*a(e,i)+s*a(e+1,i))+r*((1-s)*a(e,i+1)+s*a(e+1,i+1))}var Jo=[[15,16,2.36,1.41,.365],[10,9,1.38,.88,.82],[25.6,15.4,1.76,1.03,.54]];function T0(n){return 1+.105*Math.sin(3*n+.7)+.071*Math.cos(5*n)+.027*Math.sin(9*n)}function $o(n,t,e){let i=(n-e[0])/e[2],s=(t-e[1])/e[3];return Math.hypot(i,s)/T0(Math.atan2(s,i))}function I2(n,t){return Math.min(...Jo.map(e=>$o(n,t,e)))}function jl(n,t=!1){let e=n<16,i=e?(n-9)/7:(n-16)/9,s=e?10+5*i+Math.sin(i*Math.PI*2)*.88:15-6*i+1.24*Math.sin(i*Math.PI*3),r=e?.82-.455*i:.365-.267*i;for(let a of Jo)Math.abs(n-a[1])>a[3]*1.75||(r=xe.lerp(a[4],r,ti($o(s,n,a),1.04,1.42)));return[s,r,t?.148+.045*Math.cos(n*2.4):.31+.038*Math.cos(n*2.4)+.024*Math.sin(n*1.3)]}function E0(n,[t,e],i){let s=n&&Array.from({length:Math.round((e-t)*30)+1},(a,o)=>{let c=t+o/30;return[n(c)[0],c]});function r(a,o,c=0){let h=i(a,o,c);if(h>0||!s||o<t-.4-c||o>e+.4+c)return h;if(Math.abs(a-n(o)[0])>2.4+c*4)return-1;let l=Math.max(1,Math.floor((o-t-.4-c)*30)),u=Math.min(s.length-1,Math.ceil((o-t+.4+c)*30)),f=1/0,d=o;for(let m=l;m<=u;m++){let p=s[m-1],S=s[m],_=S[0]-p[0],v=S[1]-p[1],A=Math.min(1,Math.max(0,((a-p[0])*_+(o-p[1])*v)/(_*_+v*v))),T=(a-p[0]-A*_)**2+(o-p[1]-A*v)**2;T<f&&(f=T,d=p[1]+A*v)}let[,g,x]=n(d);return f<(x+c)**2?g:-1}return{waterLevel:r,streamAxis:s}}var{waterLevel:P2,streamAxis:k2}=E0(jl,[9,25],(n,t,e)=>{for(let i of Jo)if($o(n,t,i)<1+e/i[3])return i[4];return-1});function A0(n,t,e){if(t>=9&&t<=25){let[i,s,r]=jl(t,!0),a=Math.abs(n-i);e=xe.lerp(s-.065,e,ti(a,r*.81,r+1.02)),a<r+.25&&(e=xe.lerp(s-.058+.135*ti(a,r*.58,r+.19),e,ti(a,r+.03,r+.25)))}for(let i of Jo){let s=$o(n,t,i);if(s<1.68){let r=i[4]+.095;e=s<=1.18?i[4]+.095*Math.tanh((s-1)*9):xe.lerp(r,e,ti(s,1.18,1.68))}}if(t>9&&t<25){let[i,s,r]=jl(t,!0),a=Math.abs(n-i);e=xe.lerp(s-.065,e,ti(a,r*.83,r+.32));for(let o of Jo)$o(n,t,o)<.96&&(e=Math.min(e,o[4]-.027))}return e}function C0(n,t){return Math.exp(-(((n-23)/4.4)**4+((t-11.1)/2.7)**4))}function L2(n,t){let e=n+.49*Pi(n*.58,t*.58)+.2*Pi(n*1.2,t*1.2),i=t+.7*Pi(n*.39+8,t*.39)+.17*Pi(n*1.8,t*1.8);function s(p,S,_,v,A=0,T=1){let E=e-p,I=i-S;return Math.exp(-(((E/_)**2+((I-E*A)/v)**2)**T))}let r=1-ti(t,9,20),a=Math.hypot((e-8.2)/4.6,(i-4)/3.8),c=2.2*Math.exp(-(((a-1)/.36)**2))*(1-.82*ti(i,4.6,8.4)*s(8,7.8,2.1,4))+.66*s(5.3,2,1.7,2.5)+.68*s(10,1,2.6,1.45,.34),h=2.16*s(16,3.8,5.4,2.2,.54)+1.14*s(15.2,3.1,1.35,1.3)+.97*s(18,5,1.1,1.3),l=2.1*s(24,2.5,4.8,2.2,-.43)+1.05*s(26,1.8,1.75,2.1)+1.85*s(28.2,6.5,2,2.3,-.15,1.65),u=2.05*s(6,11.8,2.6,1.4,.42)+1.63*s(3.2,10.7,1.28,1.12)+1.48*s(5.9,13.7,1.5,1.08,.25)+1.06*s(7.7,10.7,2.3,1.3,-.4)+1.9*s(14.7,9.4,3.2,1.35,-.35)+1.5*s(30,13,1.7,3),f=Math.hypot(c,h,l,u),d=.16+r*(.56+.18*Pi(n*.25,t*.3))+.42*s(16,-2,10,3)+f,g=C0(n,t);d=d*(1-g)+(1.55+.11*Math.sin(n*1.2+t*.53)+.12*Pi(n*.6,t*.6))*g,d+=.66*s(9.4,17.7,2.65,1.55,-.22)+.65*s(23.7,18.8,3.2,1.35,-.4),d*=1-.58*s(11.2,12,1.18,5,-.85);let x=.22*Pi(n*1.18,t*1.18)+.1*Pi(n*2.2,t*2.2)+.046*Pi(n*4.1,t*4.1);return d+=x*(.15+f*.38)+.06*Pi(n*.8,t*.8),d=Math.max(d,.15+.42*Math.exp(-(((t-15)/3.1)**2))),d=A0(n,t,d),d=xe.lerp(.17,d,ti(Math.max(Math.abs(n-15.95)/2.13,Math.abs(t-22.49)/.59),1,1.55)),.08+ti(_d-w0(n,t),.45,1.95)*(Math.max(.085,Math.min(4.25,d))-.08)}var D2=[["\u4E03\u661F\u5C71\u4E3B\u5CF0",15.2,3.1,11],["\u4E03\u661F\u5C71\u6771\u5CF0",18,5,9],["\u5927\u5C6F\u5C71\u4E3B\u5CF0",6,11.8,11],["\u5927\u5C6F\u5C71\u897F\u5CF0",3.2,10.7,9],["\u5927\u5C6F\u5C71\u5357\u5CF0",5.9,13.7,9],["\u5C0F\u89C0\u97F3\u5C71",8.3,.5,14],["\u64CE\u5929\u5D17",23,11,12],["\u5C0F\u6CB9\u5751",14.4,4.65,8],["\u7AF9\u5B50\u5C71",26,1.8,12],["\u6620\u5929\u6E56",15,16,10],["\u96F2\u8C37\u6C60",10,9,8],["\u6771\u5DBA\u6E56",25.6,15.4,10],["\u9752\u6EAA",12.4,20.5,10],["\u5E73\u539F\u767B\u5C71\u53E3",16,22,9]],U2=[{k:"center",pts:[[16,22.49]],r:.83,cost:0},{k:"parking",pts:[[14.6,22.49]],r:.94,cost:0},{k:"bus",pts:[[17.23,22.49]],r:.79,cost:0}],N2=[16,22],F2=[[16,22],[16.5,21.5],[16.4,21],[17,20.4],[17.2,19.9],[17.8,19.6],[18,19]],O2=[[14.72,22.5],[14.72,23.31],[17.3,23.31],[18.14,23.58],[18.8,24.25],[19.03,25.5],[19.22,27.19]],B2=[[[18,19],[18.7,18.1],[18.65,17],[18.1,16.2],[18.5,15.2],[17.7,14.65],[16.8,14.2],[15.2,14],[13.8,14.4],[13.4,13.3],[13.1,12]],[[13.1,12],[14.3,12.2],[15.1,11.1],[15.4,10.3],[14.7,9.4],[15.6,8.7],[16.7,8.5],[17.9,9.4],[19,11],[18.6,12.4],[17.7,14.65]],[[18.5,15.2],[19.8,15.4],[20.9,16.3],[22.7,16.1],[24.6,17],[26,17.3],[27.8,16.5],[28.3,15],[27.5,14],[25.6,13.65],[24,14],[22.7,13.5],[21.4,14],[20.9,16.3]],[[16.5,21.5],[17.6,21.5],[19.1,20.8],[20.7,21.5],[22.6,20.6],[23.7,18.8],[24.6,17]],[[23.7,18.8],[25.4,19.1],[26.8,18.6],[27.8,16.5]],[[23,11],[24,12.1],[24,14]],[[19,11],[20.5,10.1],[22,10.5],[23,11],[24.7,10.6],[26.4,11.3],[28.8,11.4],[29.3,12.7],[27.5,14]],[[28.8,11.4],[29.3,10.2],[28.7,8.8],[28.2,6.5],[27,6.3],[25.9,6.9],[24.2,6.7],[22.3,7.6],[22,10.5]],[[16.7,8.5],[17.8,7],[18,5],[19.1,5.5],[20.3,6.8],[22.3,7.6]],[[24.2,6.7],[25.6,5],[24.8,3.8],[25.5,3.1],[26,1.8],[24,1.1],[21.3,2.2],[20.6,3.8],[19.1,5.5]],[[18,5],[17.2,3.8],[15.2,3.1],[14.4,4.65],[13.8,6.4],[12.1,7.1],[11.7,8.8],[12.4,10.2],[13.1,12]],[[21.3,2.2],[20,1.1],[18.5,1.6],[16.6,.7],[14.3,.5],[13.1,-.8],[11.7,.1],[10,1],[8.3,.5],[7,2],[5.3,2],[4.9,4.1],[5.5,6.2],[6.9,7.9],[8.2,7.2],[10,7.4],[12.1,7.1]],[[15.2,3.1],[13.4,2.5],[11.2,3.4],[10,5.8],[10,7.4]],[[10,1],[8.4,2.5],[7.3,4.55],[5.5,6.2]],[[13.1,12],[12.1,12]],[[12.1,12],[11.1,10.6],[9.7,10.4],[8,9.3],[6.9,7.9]],[[5.5,6.2],[3.6,6.9],[2.8,8.7],[3.2,10.7],[4.5,11.5],[6,11.8],[7.7,10.7],[8,9.3]],[[6,11.8],[6.6,12.7],[5.9,13.7],[6.7,14.5],[8.6,15.2],[10.5,14.8],[12.1,12]],[[3.2,10.7],[2.7,12.1],[3.7,14.1],[4.9,16.1],[5.9,17.4],[7.1,17.9],[8.6,15.2]],[[7.1,17.9],[8.3,19.6],[9.9,21]],[[9.9,21],[11.3,21]],[[11.3,21],[12.3,21.2],[13.5,22],[14.1,21.3],[15.1,20.9]],[[8.6,15.2],[9.4,16.5],[10.8,17.2],[11.4,18.4],[9.9,21]],[[14.3,.5],[14.7,-1.5],[16.6,-3.2],[18.7,-2.9],[20.6,-1.9],[20,1.1]]],z2=[["hut",18.5,15.2],["shop",23,11],["lodge",22.7,16.1],["hut",26,17.3],["tap",24.7,10.6],["hut",12.4,10.2],["lodge",9.7,10.4],["tap",10,7.4],["shop",9.9,21],["hut",7.1,17.9],["tap",6.7,14.5],["lodge",16.6,.7],["hut",19.1,5.5],["hut",20.7,21.5],["tap",18.7,18.1],["hut",10.8,17.2],["hut",3.6,6.9],["lodge",25.9,6.9],["tap",13.8,6.4],["hut",28.8,11.4],["tap",17.8,7],["shop",19,11]],V2=[["hut",[17.7,20.3]],["tap",[16.6,20.2]],["shop",[14.6,20.6]],["lodge",[17.3,18.1]]],H2=[[16,22],[15.5,21.5],[15.1,20.9],[15.3,20.4],[15.1,19.9],[15.6,19.4],[16,18.7],[16.7,18.2]],ei={id:A2,name:C2,saveKey:R2,radius:_d,distance:w0,smooth:ti,coast:S0,noise:Pi,lakes:Jo,shore:T0,basin:$o,lake:I2,stream:jl,streamAxis:k2,waterSystem:E0,waterLevel:P2,channels:A0,field:C0,height:L2,spots:D2,campus:U2,origin:N2,demo:F2,entranceDrive:O2,showcaseRoutes:B2,bases:z2,sites:V2,easyPath:H2};var{smooth:Hr,noise:ui}=ei,G2="coastal-range",W2="\u6D77\u5CB8\u5C71\u8108",X2="mountain.coastal-range.local",yd=18,P0=17.85,k0=14.9,L0=(n,t)=>yd*Math.hypot((n-16)/P0,(t-10)/k0),q2=n=>1/Math.hypot(Math.cos(n)/P0,Math.sin(n)/k0),D0=.197,Y2=[[26,10,6.5,12,D0]],R0=[[18,-8],[19.4,-3.5],[21.5,-1.6],[20.5,-.4],[21.1,.7],[24.6,1.85],[24.8,2.3],[21.3,2.65],[19.65,3.65],[19.4,4.55],[20.4,5.55],[22.7,6.3],[22.3,6.95],[23.1,7.5],[26.1,8.55],[25.9,9.05],[22.2,9.25],[20.1,10.15],[19.5,11.35],[20,12.4],[22.3,13.3],[24.6,13.9],[23.7,14.55],[21.35,15.1],[20.55,16.25],[20.7,17.5],[22,18.55],[21.35,19.3],[20.95,20.5],[21.45,22.3],[20.4,25],[20,28]],Vr=([n,t])=>[n-.73*(1-Hr(t,14,17)),t],Z2=R0.map(Vr).slice(1).map(([n,t],e)=>{let[i,s]=Vr(R0[e]),r=n-i,a=t-s;return{x:i,z:s,dx:r,dz:a,v:t,len:r*r+a*a}});function Gr(n,t){if(n<16)return 18-n;let e=1/0,i=!1;for(let s of Z2){let r=n-s.x,a=t-s.z;if(a>=0&&t<s.v&&(i=r*s.dz<a*s.dx),a<0&&a*a>e||t>s.v&&(t-s.v)**2>e)continue;let o=Math.max(0,Math.min(1,(r*s.dx+a*s.dz)/s.len));e=Math.min(e,(r-o*s.dx)**2+(a-o*s.dz)**2)}return(i?1:-1)*Math.sqrt(e)+.17*ui(n*2,t*2)+.056*ui(n*5,t*5)}var J2=(n,t)=>1+Gr(n,t),$2=(n,t,e=0)=>Gr(n,t)<e?D0:-1;function K2(n,t){if(Gr(...n)<=0)return n;if(!(Gr(...n)>t+.25))for(let e=.035;e<=t+.075;e+=.035)for(let i=0;i<24;i++){let s=i*Math.PI/12,r=[n[0]+e*Math.cos(s),n[1]+e*Math.sin(s)];if(Gr(...r)<0)return r}}var hi=n=>Math.exp(-n*n),j2=n=>10.1-.32*(n-9)+1.18*Math.sin(n*.54)+.57*Math.cos(n*1.02),U0=(n,t)=>Hr(t,13.15,16.8)*(1-Hr(Math.abs(n-16),3.45,5.7));function Q2(n,t){let e=Hr(yd-L0(n,t),.4,1.95);if(!e)return .08;let i=Gr(n,t);if(i<=0)return .08+.012*e;let s=n+.63*ui(n*.56,t*.52)+.17*ui(n*1.45,t*1.45),r=t+.55*ui(n*.41+4,t*.43)+.18*ui(n*1.26,t*1.4),a=s-j2(r),o=hi(a/2.65)*(1.32+1.14*hi((r-2)/2.25)+1.43*hi((r-9)/2.15)+1.15*hi((r-15.2)/2.1)+.24*Math.cos(r*2.1)),c=hi((a+5.8)/2.2)*(1.38+.51*Math.sin(r*1.24)+.3*Math.cos(r*.4)),h=hi((a-5.5)/2.15)*(1.18+.48*Math.cos(r*1.27)),l=(p,S,_)=>hi((r-p-(s-S)*.36)/_)*hi((s-S)/6.4),u=1.27*l(-.65,17,1.24)+1.26*l(5.5,17,1.45)+1.2*l(11.3,16,1.3)+.86*l(16,12,1.45),f=.17*ui(n*1.4,t*.88)+.08*ui(n*2.8,t*2.5)+.046*ui(n*5,t*4),d=.28+Math.hypot(o,c,h,u)+.42*hi(a/7)+f+.15*ui(n*.49,t*.44),x=(hi((t-2)/.95)+hi((t-8.6)/1.25)+hi((t-13.9)/.95))*(.48+.13*Math.cos((n*.35-t)*11)+.12*ui(n*2,t*2)),m=.245+Hr(i,.08,.7)*x+Hr(i,.25,4.15)*d*(1-U0(n,t));return .08+e*(Math.min(3.86,m)-.08)}var Ko=([n,t])=>[n,Math.round((t-2.6)*100)/100],tw=Ko(ei.origin),ew=ei.campus.map(n=>({...n,pts:n.pts.map(Ko)})),nw=ei.entranceDrive.slice(0,-1).map(Ko).concat([[19.18,24.42]]),iw=ei.demo.map(Ko),sw=ei.easyPath.map(Ko),rw=ei.sites.map(([n,t])=>[n,n==="lodge"?[14.3,17]:Ko(t)]),ow=[["\u6D77\u7063\u5E73\u539F",16,21.7,10],["\u6F6E\u97F3\u7063",21.7,16.7,9],["\u9577\u9F3B\u5CAC",24.52,8.7,8],["\u9752\u810A\u4E3B\u5CF0",9.2,9,11],["\u96D9\u5CA9\u89D2",22.87,2.12,8],["\u5357\u7A1C\u5C71",9.4,15.2,10],["\u5317\u671B\u5CF0",13.1,2,10],["\u5C64\u5CA9\u5CAC",22.57,14,8],["\u78A7\u6D6A\u7063",20.3,4.25,8],["\u897F\u5DBA",4,9.7,9],["\u6D77\u98A8\u978D\u90E8",14.8,12.7,9],["\u85CD\u7063",20.7,11.3,8]],aw=[[18,16.4],[19.6,16.4],[20,15.3],[20.9,14.7],[22.9,14],[21.8,13.6],[19.4,12.7],[18.95,11.3],[19.6,9.8],[22,8.85],[24.5,8.72],[22.7,7.85],[21.65,7.1],[21.9,6.5],[19.9,5.95],[18.85,4.5],[19.25,3.25],[21.15,2.25],[23,2.06]],I0=[[16.7,15.6],[14.4,15],[12,15.7],[9.4,15.2],[9.1,13.3],[9.6,11.6],[9.2,9],[10.5,7.3],[11.6,5.6],[13.1,2],[15.8,1.5],[18.5,1.9],[21.15,2.25]],cw=[aw.map(Vr),I0.slice(0,-1).concat([Vr(I0.at(-1))]),[[18,16.4],[17.4,15.8],[16.7,15.6]],[[9.6,11.6],[12,11.7],[14.8,12.7],[16.9,12.1],Vr([18.95,11.3])],[[11.6,5.6],[14.4,5.3],[16.2,6.5],Vr([19.6,9.8])],[[9.4,15.2],[6.5,14],[4,9.7],[6,7.5],[10.5,7.3]]],lw=[["hut",19.6,16.4],["shop",20.9,14.7],["tap",18.95,11.3],["hut",22,8.85],["toilet",18.85,4.5],["lodge",14.4,15],["hut",9.6,11.6],["tap",11.6,5.6]].map(([n,t,e])=>[n,...t>18?Vr([t,e]):[t,e]]),N0={id:G2,name:W2,saveKey:X2,radius:yd,distance:L0,coast:q2,smooth:Hr,noise:ui,lakes:Y2,lake:J2,bank:Gr,waterLevel:$2,lakeJoin:K2,field:U0,height:Q2,spots:ow,campus:ew,origin:tw,demo:iw,entranceDrive:nw,sites:rw,easyPath:sw,showcaseRoutes:cw,bases:lw,sea:!0,showcaseView:[16,.4,10],gardens:[[14,18],[17,18.5],[19.5,16],[17.6,11.8],[16,5],[9,13]],intro:"\u5F9E\u5C71\u8173\u5E73\u539F\u51FA\u767C\uFF0C\u6CBF\u8457\u6D77\u7063\u8207\u5CAC\u89D2\u8D70\u4E0A\u5C71\u7A1C\u3002",summary:"\u4E32\u9023\u4E09\u5EA7\u5CA9\u5CAC\u3001\u6D77\u7063\u548C\u9752\u810A\u4E3B\u5CF0\u7684\u5C71\u6D77\u6B65\u9053"};var{smooth:Vn,noise:ki}=ei,hw="lake-view",uw="\u6E56\u5149\u5C71\u8272",fw="mountain.lake-view.local",bd=18,sr=.35,O0=(n,t)=>Math.max(Math.abs(n-16),Math.abs(t-10)),dw=n=>bd/Math.max(Math.abs(Math.cos(n)),Math.abs(Math.sin(n))),Qo=[[16,10,10.65,9.45,sr]],Li=[[13.2,10.8,3.8,2.95],[21.3,8.65,1.6,1.32]];function B0(n){let t=n-Math.PI/2;return 1+(.07*Math.sin(3*t)+.045*Math.sin(5*t)+.025*Math.sin(9*t)+.012*Math.sin(14*t))*(.18+.82*Vn(1-Math.cos(t),.08,.4))}function z0(n,t){if(t===Qo[0])return B0(n);let e=t===Li[0]?.7:2.1;return 1+.084*Math.sin(3*n+e)+.057*Math.sin(5*n-1)+.023*Math.cos(8*n)}function ec(n,t,e=0){let i=z0(t,n);return[n[0]+(n[2]*i+e)*Math.cos(t),n[1]+(n[3]*i+e)*Math.sin(t)]}function jo(n,t,e){let i=(n-e[0])/e[2],s=(t-e[1])/e[3];return(Math.hypot(i,s)-z0(Math.atan2(s,i),e))*Math.min(e[2],e[3])}function nc(n,t){return Math.max(jo(n,t,Qo[0]),-jo(n,t,Li[0]),-jo(n,t,Li[1]))}var pw=(n,t)=>1+nc(n,t)*.85,Qa=[-5.6,2.2];function wd(n){let t=Vn(n,-5.6,.1);return[19.3+.64*Math.sin(1.18*n)+.28*Math.cos(2.1*n),sr+1.37*(1-t),.32+.04*Math.sin(n*2)+.025*Math.cos(n*3.2)]}var{waterLevel:mw,streamAxis:gw}=ei.waterSystem(wd,Qa,(n,t,e)=>nc(n,t)<e?sr:-1);function xw(n,t){let e=nc(...n);if(e>t+.075)return;if(e<=0)return n;let i;for(let s of[Qo[0],...Li]){let r=Math.atan2((n[1]-s[1])/s[3],(n[0]-s[0])/s[2]),a=ec(s,r,s===Qo[0]?-.035:.035),o=Math.hypot(a[0]-n[0],a[1]-n[1]);(!i||o<i.gap)&&(i={q:a,gap:o})}return i.q}var V0=[[11.2,11.15,.98,.77,.85],[13.1,9.85,1.37,.84,.89],[15.05,11.3,1.09,.76,.78]],H0=[[2,3.1,2.7,2.6,4.1],[6,-2.3,3.45,3.2,2.4],[11.3,-3.8,2.95,2.65,2.35],[16.1,-3.3,3.82,3.45,2.35],[22,-2,3.05,2.7,2.55],[28.5,-2.8,3.66,3.1,2.9],[30,4.2,2.75,2.45,3.7],[30.4,10.5,3.4,2.22,3.32],[29.2,16.4,2.96,2.42,3.4],[26.9,21.7,2.32,2.7,2.7],[29.3,24.4,1.52,2.1,1.85],[23.5,24.6,1.37,1.9,2.6],[2.25,10.4,3.62,2.4,4.2],[2.8,16.5,2.72,2.9,2.8],[5.75,20.15,2.45,2.55,3.22],[2,24,1.71,2.1,2.4],[9,24.7,1.32,2,2.2]];function Md(n,t,[e,i,s,r,a]){return s*Math.exp(-(((n-e)/r)**2+((t-i)/a)**2))}var G0=(n,t)=>Vn(t,18.8,20)*(1-Vn(Math.abs(n-16),5.3,9));function vw(n,t){let e=nc(n,t);if(e<0)return sr-.22*Math.tanh(-e*1.7);let i=.106*Math.tanh(e*4.1);if(jo(n,t,Li[0])<=0){let x=0;for(let m of V0)x+=Md(n,t,m);return sr+i+Vn(e,.21,.83)*(.07+x*(1+.012*ki(n*3,t*3)))}if(jo(n,t,Li[1])<=0)return sr+i+Vn(e,.16,.9)*(.12+.22*ki(n*.73,t*.68)+.25*Md(n,t,[21.4,8.6,1,.85,.74]));let s=n+.48*ki(n*.59,t*.53)+.17*ki(n*1.43,t*1.5),r=t+.54*ki(n*.43+3,t*.52)+.14*ki(n*1.76,t*1.23),a=0;for(let x of H0)a+=Md(s,r,x)**2;let o=Math.sqrt(a),c=.18*ki(n*1.13,t*1.21)+.09*ki(n*2.4,t*2.4)+.055*ki(n*4.2,t*4.2),h=.22+.45*Vn(e,1,4)+o*(.97+c*.39)+c*.5+.18*ki(n*.44,t*.46),l=G0(n,t),u=sr+i+Vn(e,.55,2.65)*Math.max(0,h)*(1-l),f=(1-Vn(Math.abs(n-16),5.1,6.1))*Vn(e,.12,.46),d=sr+.106,g=u+(d-u)*f*Vn(t,19.7,20);if(t>=Qa[0]-1.4&&t<=Qa[1]){let[x,m,p]=wd(Math.max(Qa[0],t)),S=Math.hypot(n-x,Math.max(0,Qa[0]-t));g=Math.min(g,m+.09+Vn(S,p,1.6)*4)}return .08+Vn(bd-O0(n,t),.45,1.95)*(Math.min(4.25,g)-.08)}var Sd=[16,21.35],_w=[{k:"center",pts:[[16,21.84]],r:.83,cost:0},{k:"parking",pts:[[14.6,21.84]],r:.94,cost:0},{k:"bus",pts:[[17.23,21.84]],r:.79,cost:0}],yw=[[14.72,21.85],[14.72,22.66],[17.3,22.66],[18.14,22.93],[18.8,23.6],[19.03,24.82],[19.2,25.6],[19.22,27.19]],Ne=Array.from({length:96},(n,t)=>ec(Qo[0],Math.PI/2+t*Math.PI/48,.52)),Mw=[Sd,[16,20.73],Ne[0],...Ne.slice(1,8)],bw=[Sd,[16.7,20.83],[17.55,20.25],...Ne.slice(86,93).reverse()],ww=[["hut",[15,20.6]],["tap",[16.4,20.1]],["shop",[18.4,20.4]],["lodge",[20.1,19.7]]],tc=ec(Li[0],Math.PI/2,-.36),F0=ec(Li[0],0,-.36),Ql=ec(Li[1],Math.PI,-.31),W0=[Ne.slice(7,87),[Ne[92],Ne[93],Ne[94],Ne[95],Ne[0]],[Ne[4],tc],[tc,[13.5,12.35],[13.1,9.85],[11.2,11.15],[12,12.4],tc],[[13.1,9.85],[14.1,10.5],[15.05,11.3],F0],[F0,Ql],[Ql,[21.2,9.1],[22,8.6],[21.3,8.15],Ql]];for(let[n,t]of[[15,14],[24,12],[36,1],[48,3],[59,5],[72,7],[82,8]]){let[e,i]=Ne[n],[s,r]=H0[t];W0.push([Ne[n],[(e+s)/2+.4,n===24?8.8:(i+r)/2],[s,r]])}var Sw=[["tap",...Ne[12]],["hut",...Ne[19]],["shop",...Ne[32]],["lodge",...Ne[47]],["tap",...Ne[60]],["hut",...Ne[70]],["toilet",...Ne[82]],["hut",...tc]],Tw=[["\u6E56\u7554\u5E73\u539F",16.2,23.95,11],["\u93E1\u6708\u6E56",17.65,14.9,27],["\u4E09\u5CF0\u5CF6",13.2,12.55,11],["\u7FE0\u87BA\u5CF6",21.3,9.59,6.8],["\u96F2\u8C37\u6EAA",18.8,-2.4,8],["\u5317\u5C4F\u5C71",16.1,-3.3,13],["\u96F2\u9580\u897F\u5DBA",2.25,10.4,11],["\u671B\u6E56\u6771\u5CF0",30.4,10.5,12],["\u843D\u971E\u5DBA",5.75,20.15,10],["\u6668\u5149\u5C71",26.9,21.7,10],["\u4E09\u5CF0\u897F\u4E18",11.2,11.15,7],["\u4E09\u5CF0\u4E3B\u4E18",13.1,9.85,7],["\u4E09\u5CF0\u6771\u4E18",15.05,11.3,7]],X0={id:hw,name:uw,saveKey:fw,radius:bd,distance:O0,smooth:Vn,coast:dw,noise:ki,lakes:Qo,shore:B0,lake:pw,waterLevel:mw,bank:nc,lakeJoin:xw,stream:wd,streamAxis:gw,field:G0,height:vw,spots:Tw,campus:_w,origin:Sd,demo:Mw,entranceDrive:yw,showcaseRoutes:W0,bases:Sw,sites:ww,easyPath:bw,islands:Li,peaks:V0,grove:(n,t)=>jo(n,t,Li[1])<-.33,showcaseView:[16,.4,11.8],gardens:[Ne[4],Ne[16],Ne[36],Ne[64],Ne[81],tc,Ql,[15,20.5],[18,20]],summary:"\u74B0\u6E56\u6B65\u9053\u8207\u96D9\u6A4B\u4E32\u9023\u4E09\u5CF0\u5CF6\u3001\u7FE0\u87BA\u5CF6",intro:"\u5F9E\u6E56\u7554\u5E73\u539F\u51FA\u767C\uFF0C\u4E32\u9023\u96D9\u5CF6\u8207\u7FA4\u5CF0\u3002"};function Ew(n){let[t,e]=n.campus.find(r=>r.k==="center").pts[0],i=n.height(t,e);function s(r,a){let o=Math.hypot(Math.max(0,Math.abs(r-t)-3.6),Math.max(0,Math.abs(a-e)-3.3));if(o>=1.2)return 0;let h=n.smooth(n.radius-n.distance(r,a),.45,1.95)*(1-n.smooth(o,0,1.2));if(n.waterLevel(r,a,.8)>0){if(n.waterLevel(r,a,.25)>0)return 0;let l=.25,u=.8;for(let f=0;f<6;f++){let d=(l+u)/2;n.waterLevel(r,a,d)>0?u=d:l=d}h*=n.smooth(l,.25,.8)}return h}return{...n,height(r,a){let o=s(r,a);return o===1?i:i*o+n.height(r,a)*(1-o)}}}var th=[ei,X0,N0].map(Ew);var k=n=>document.getElementById(n),it=U,It=th.find(n=>n.id===new URLSearchParams(window.location.search).get("map"))||th[0],{radius:Vi,distance:ii,smooth:ue,coast:Aw,noise:fi,lakes:fr,shore:AT,basin:hg,lake:Ph,stream:ug,streamAxis:dr,waterLevel:Un,channels:CT,field:fg,height:Cw,spots:Bd,campus:zd,origin:Oe,demo:Rw,entranceDrive:Zr,showcaseRoutes:Iw,bases:Pw,sites:kw,easyPath:Lw}=It,oh=k("parkMap");for(let n of th)oh.add(new Option(n.name,n.id));oh.value=It.id;oh.onchange=()=>{let n=new URL(window.location.href);n.searchParams.set("map",oh.value),window.location.assign(n)};k("mapName").textContent=It.name;It.intro&&(document.querySelector(".coverCopy p").textContent=It.intro,k("difficulty").querySelector('[value="showcase"]').textContent=It.sea?"\u5C55\u793A \xB7 \u5C71\u6D77\u7A1C\u7DDA":"\u5C55\u793A \xB7 \u74B0\u6E56\u96D9\u5CF6");var Ve=new Pl,qe=new Vo(-20,20,15,-15,.1,200),Gn=new Rl({antialias:!0,alpha:!0}),Ye=Gn.domElement;document.querySelector("main").append(Ye);Gn.setPixelRatio(Math.min(devicePixelRatio,1.6));var nh=new Xl(16775660,10398655,1.52);Ve.add(nh);var Wn=new ql(16773589,2.36);Wn.position.set(-34,29,16);Ve.add(Wn);var at=10,tn=36*at,yc=36*at,Je=new tr(36,36,tn,yc).rotateX(-Math.PI/2).translate(16,0,10),Ct=Je.attributes.position,dg=[],q0=83,Ae=()=>(q0=q0*16807%2147483647)/2147483647;for(let n=0;n<Ct.count;n++)Ct.setY(n,Cw(Ct.getX(n),Ct.getZ(n)));var kh=n=>Math.hypot(Ct.getY(n+1)-Ct.getY(n-1),Ct.getY(n+tn+1)-Ct.getY(n-tn-1))*at*.5;for(let n=0;n<Ct.count;n++){let t=Ct.getX(n),e=Ct.getZ(n),i=Ct.getY(n),s=kh(n)||0,r=fi(t*.7,e*.7)+.32*fi(t*2,e*2),a=fg(t,e),o=new ut(10667881).lerp(new ut(3769687),ue(i+r*.5,.25,1.2));o.lerp(new ut(13357419),Math.max(a,ue(i+r*.32,1.7,2.9))),o.lerp(new ut(14924902),ue(r,.21,.98)*.64),o.lerp(new ut(5602130),ue(s,.25,.65)*.63);let c=It.islands||It.sea?0:Math.exp(-(((t-14.5)/1.47)**2+((e-4.65)/1.23)**2));if(o.lerp(new ut(7698280),ue(s+r*.18,.64,1.36)),o.lerp(new ut(14797207),ue(c,.22,.8)),o.lerp(new ut(15718545),1-ue(Ph(t,e),.8,1.2)),It.sea){let h=It.bank(t,e);o.lerp(new ut(2319448),.63*ue(i,.5,1.95)),o.lerp(new ut(11649375),ue(i+.32*r,2.3,3.7)),o.lerp(new ut(9664866),ue(s,.45,1.15)*(1-ue(h,.7,2.8))),o.lerp(new ut(8750973),ue(s+.15*r,.76,1.35))}It.islands&&(o.lerp(new ut(2976338),.35*ue(i,.65,1.7)),o.lerp(new ut(7700618),ue(i+r*.23,2,3.2)),o.lerp(new ut(16053998),ue(i+r*.28,3.05,3.87))),o.multiplyScalar(.96+.09*r+.04*Ae()).toArray(dg,3*n)}var ia=Array.from({length:Ct.count},(n,t)=>ii(Ct.getX(t),Ct.getZ(t))<=Vi),rr=[];for(let n=0;n<Je.index.count;n+=3){let t=Je.index.getX(n),e=Je.index.getX(n+1),i=Je.index.getX(n+2);ia[t]&&ia[e]&&ia[i]&&rr.push(t,e,i)}Je.setIndex(rr);Je.setAttribute("color",new qt(dg,3));var Fs=new Xe(Je,new bn({vertexColors:!0,flatShading:!0,roughness:1}));Ve.add(Fs);Fs.receiveShadow=!0;Wn.target.position.set(16,0,10);Ve.add(Wn.target);Wn.position.set(-13,34,27);Wn.castShadow=!0;Object.assign(Wn.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:85});Wn.shadow.camera.updateProjectionMatrix();Wn.shadow.mapSize.set(2048,2048);Wn.shadow.bias=-21e-5;Wn.shadow.normalBias=.023;Gn.shadowMap.enabled=!0;Gn.shadowMap.type=od;Gn.shadowMap.autoUpdate=!1;var Ln=[];function As(n,t,e){let[i,s,r,a]=n.rect;return t*at>=i-1e-6&&t*at<=s+1e-6&&e*at>=r-1e-6&&e*at<=a+1e-6}function nn(n,t){return Ln.find(e=>As(e,n,t))}function St(n,t,e=Ct){if(e===Ct&&Ln.length){let i=nn(n,t);if(i)return i.level}return je(n,t,e)}function je(n,t,e=Ct){n+=2,t+=8;let i=Math.min(tn-1,Math.max(0,Math.floor(n*at))),s=Math.min(yc-1,Math.max(0,Math.floor(t*at))),r=n*at-i,a=t*at-s,o=s*(tn+1)+i,c=e.getY(o),h=e.getY(o+1),l=e.getY(o+tn+1),u=e.getY(o+tn+2);return r+a<1?c+(h-c)*r+(l-c)*a:u+(l-u)*(1-r)+(h-u)*(1-a)}var mn=Je.clone();Fs.geometry=mn;var rs=[],Lh=n=>Math.max(.092,n-.105),fc=new Float32Array(Ct.count).fill(10),Vd=new Float32Array(Ct.count),Hd=new Float32Array(Ct.count);for(let n=0;n<Ct.count;n++){if(!ia[n])continue;let t=Ct.getX(n),e=Ct.getZ(n);for(let i of fr){let s=It.bank?It.bank(t,e):(hg(t,e,i)-1)*Math.min(i[2],i[3]);s<fc[n]&&(fc[n]=s,Vd[n]=i[4],Hd[n]=Math.max(0,-s))}}var pg=new Map;function mg(n,t,e,i,s,r=pg){let a=0,o=s&&s[0]<s.at(-1)?-1:1;for(let c=1;c<e.length;c++){let h=e[c-1],l=e[c],u=l[0]-h[0],f=l[1]-h[1],d=a,g=Math.hypot(u,f);if(!g)continue;let x=E=>1+.85*(1-ue(Ph(...E),.96,1.45)),m=x(h),p=x(l)-m;a+=g*(m+p*.5);let S=(i||.32)+.32,_=Math.max(0,Math.floor((Math.min(h[0],l[0])-S+2)*at)),v=Math.min(tn,Math.ceil((Math.max(h[0],l[0])+S+2)*at)),A=Math.max(0,Math.floor((Math.min(h[1],l[1])-S+8)*at)),T=Math.min(yc,Math.ceil((Math.max(h[1],l[1])+S+8)*at));for(let E=A;E<=T;E++)for(let I=_;I<=v;I++){let w=E*(tn+1)+I,M=Ct.getX(w)-h[0],P=Ct.getZ(w)-h[1],D=xe.clamp((M*u+P*f)/(u*u+f*f||1),0,1),z=i?null:ug(h[1]+D*f),H=Math.hypot(M-u*D,P-f*D)-(i||z[2]);if(H>=n[w]||H>.32)continue;let N=z?z[1]:s?xe.lerp(s[c-1],s[c],D):Ct.getY(w)+.042;t[w]=xe.lerp(t[w],N,ue(fc[w],-.04,.13)),n[w]=H,r.set(w,[o*(d+g*D*(m+p*.5*D)),(u*P-f*M)/g,1-ue(Hd[w],0,.25)])}}}dr&&mg(fc,Vd,dr);var Jr,Mc,gg;function Dw(){let n=fc.slice(),t=Vd.slice(),e=new Map(pg);for(let v of y.works)v.k==="river"&&mg(n,t,v.pts,v.r*.45,v.heights,e);let i=mn.attributes.position,s=mn.attributes.color;i.array.set(Ct.array),s.array.set(Je.attributes.color.array);let r=new ut(7362372),a=new ut(13215091),o=new ut;for(let v=0;v<Ct.count;v++){let A=n[v];if(A>.31)continue;let T=Ct.getX(v),E=Ct.getZ(v),I=Ct.getY(v),w=t[v]=Lh(t[v]),M=A<0?Math.max(-.09,A*1.15):Math.min(.15,A*1.25),P=ue(A,.095,.29);i.setY(v,xe.lerp(Math.max(.081,w+M),I,P)),o.copy(r).lerp(a,ue(A,0,.11)).multiplyScalar(.93+.14*fi(T*5,E*5)),o.lerp(new ut().fromBufferAttribute(Je.attributes.color,v),ue(A,.09,.235)),s.setXYZ(v,o.r,o.g,o.b)}let c=mn.getAttribute("bankGap");c?(c.array.set(n),c.needsUpdate=!0):mn.setAttribute("bankGap",new hn(n,1)),Jr={getY:v=>n[v]},Mc={getY:v=>t[v]},Qh.streams([dr,...y.works.filter(v=>v.k==="river").map(v=>v.pts)].filter(Boolean)),i.needsUpdate=s.needsUpdate=!0,mn.computeBoundingSphere(),mn.computeBoundingBox();let h=[],l=[],u=[],f=[],d=new Map,g=new ut(It.sea?1067132:1067120),x=new ut(It.sea?1085358:1346977),m=new ut(It.sea?6151377:4308917),p=new ut(It.sea?14876657:3304804);function S(v,A=v){let T=v===A?v:Ct.count+Math.min(v,A)*Ct.count+Math.max(v,A);if(d.has(T))return d.get(T);let E=v===A?0:n[v]/(n[v]-n[A]),I=xe.lerp(Ct.getX(v),Ct.getX(A),E),w=xe.lerp(Ct.getZ(v),Ct.getZ(A),E),M=v===A?t[v]:xe.lerp(i.getY(v),i.getY(A),E),P=h.length,D=v===A?-n[v]:0;h.push(new it(I,M,w));let z=e.get(v);return z?f.push(...z):f.push(0,0,0),o.copy(p).lerp(m,ue(D,0,.084)).lerp(x,ue(D,.06,.31)).lerp(g,1-Math.exp(-Hd[v]*(It.sea?.38:1.16))),o.multiplyScalar(1+.066*fi(I*2,w*11)+.024*fi(I*5,w*24)).toArray(u,P*3),d.set(T,P),P}for(let v=0;v<rr.length;v+=3){if(n[rr[v]]>=0&&n[rr[v+1]]>=0&&n[rr[v+2]]>=0)continue;let A=[];for(let T=0;T<3;T++){let E=rr[v+T],I=rr[v+(T+1)%3],w=n[E]<0;w&&A.push(S(E)),w!==n[I]<0&&A.push(S(E,I))}for(let T=2;T<A.length;T++)l.push(A[0],A[T-1],A[T])}let _=new Qt().setFromPoints(h);if(_.setIndex(l),_.setAttribute("color",new qt(u,3)),_.setAttribute("channel",new qt(f,3)),rs.length)rs[0].geometry.dispose(),rs[0].geometry=_;else{let v=new Xe(_,rT());rs.push(v),Ve.add(v)}}var dc=720;function Gd(n){let t=n*2*Math.PI/dc,e=Aw(t);return[16+e*Math.cos(t),10+e*Math.sin(t)]}function xg(n,t,e){let i=[new it(16,n,10)],s=[];for(let o=0;o<=dc;o++){let[c,h]=Gd(o);i.push(new it(16+(c-16)*t,n,10+(h-10)*t)),o&&s.push(0,o+1,o)}let r=new Qt().setFromPoints(i);r.setIndex(s);let a=new Xe(r,new li({color:e,side:Ue}));return Ve.add(a),a}var Dh=xg(.0795,1,10335843);if(It.sea){let n=[],t=[],e=[];for(let s=0;s<=dc;s++){let[r,a]=Gd(s),o=It.bank(r,a),c=new ut(1085358).lerp(new ut(1067132),1-Math.exp(Math.min(0,o)*.38));for(let l of[.981,1])n.push(new it(16+(r-16)*l,.0802,10+(a-10)*l)),t.push(c.r,c.g,c.b);let h=s*2;s&&o<0&&e.push(h-2,h-1,h,h,h-1,h+1)}let i=new Qt().setFromPoints(n);i.setIndex(e),i.setAttribute("color",new qt(t,3)),Ve.add(new Xe(i,new li({vertexColors:!0,side:Ue})))}xg(-3.16,.979,4079427);{let s=function(a,o){let[c,h]=Gd(a),l=a*2*Math.PI/dc,u=n[o][0],f=.17*Math.sin(5*l+.48*o)+.096*Math.cos(11*l+.31*o)+.041*fi(c*.64,h*.64),d=o===n.length-1,g=u+(d||o===0?0:f*Math.min(1,-u*1.6)),x=d?.979:o===0?1:1+.004*fi(c*1.2+o,h*1.2)+u*.003;return new it(16+(c-16)*x,g,10+(h-10)*x)},n=[[.0795,7901252],[-.06,7490357],[-.38,12089163],[-.84,14856570],[-1.04,9986631],[-1.56,6903632],[-1.94,8943211],[-2.13,5328202],[-2.89,3620416],[-3.16,3422011]],t=[],e=[],i=[];for(let a=0;a<n.length-1;a++)for(let o=0;o<=dc;o++){let c=s(o,a),h=s(o,a+1),l=t.length;t.push(c,h);let u=new ut(n[a][1]).multiplyScalar(.92+.14*fi(c.x*1.2,c.z*1.2)+.09*fi(c.x*4,c.z*4));u.toArray(e,l*3),u.multiplyScalar(.82).toArray(e,(l+1)*3),o&&i.push(l-2,l,l-1,l,l+1,l-1)}let r=new Qt().setFromPoints(t);r.setAttribute("color",new qt(e,3)),r.setIndex(i),Ve.add(new Xe(r,new bn({flatShading:!0,vertexColors:!0,side:Ue})))}function Wd(n){let t=new Ke;if(n==="cedar"||n==="fir"){let i=n==="cedar";for(let s=0;s<4;s++){let r=(i?.149:.126)*(1-s*.17),a=new Wo(r,i?.146:.184,8),o=a.attributes.position;for(let c=0;c<o.count;c++){let h=o.getX(c),l=o.getZ(c);h*h+l*l>1e-5&&o.setY(c,o.getY(c)+.018*Math.cos(Math.atan2(l,h)*4))}a.computeVertexNormals(),ve(t,a,[10665396,12113341,14281153,16774588][s],new it(.011*Math.sin(s*2),.163+s*(i?.071:.089),0)).rotation.y=s*.65}}else({round:[[0,.225,0,.129,.118],[.074,.19,.041,.084,.084],[-.064,.173,-.049,.096,.073],[-.023,.287,.04,.078,.075]],wide:[[-.086,.202,0,.114,.077],[.08,.237,.02,.121,.082],[0,.256,-.075,.098,.072],[.006,.286,.04,.116,.07]],tall:[[0,.241,0,.098,.168],[.05,.185,.035,.071,.11],[-.033,.322,-.022,.065,.125]],wind:[[.047,.215,0,.106,.094],[.13,.26,.038,.097,.064],[-.051,.164,-.038,.08,.058],[.026,.27,-.038,.101,.072]],maple:[[0,.25,0,.093,.124],[.076,.2,.018,.092,.084],[-.074,.221,-.034,.083,.074],[-.027,.316,.002,.081,.082],[0,.214,.078,.083,.077]],cherry:[[-.088,.223,.008,.111,.088],[.081,.211,.055,.114,.082],[0,.272,-.056,.121,.101],[-.013,.269,.066,.11,.087],[.108,.268,-.056,.064,.068]]})[n].forEach(([s,r,a,o,c],h)=>{let l=new nr(1,0),u=ve(t,l,[14870479,13951686,11584170,16774079,16179901][h],new it(s,r,a));u.scale.set(o,c,o*.94),u.rotation.y=h*1.52});let e=Rs(t);return e.material.dispose(),e.geometry}var $r=new Ci(new nr(.14,0),new bn({flatShading:!0}),8300),sa=0;for(let n=0;n<46e3&&sa<8300;n++){let t=Ae()*36-2,e=Ae()*36-8,i=St(t,e);if(ii(t,e)>Vi-.52||Un(t,e,.14)>0||i>2.68||fg(t,e)>.4||fi(t*.45,e*.45)+.45*fi(t*1.3,e*1.3)<.16+Math.max(0,.47-i)*.79+Math.max(0,i-1.8)*.65&&!(It.grove?.(t,e)&&Ae()<.34)||kh(Math.round((e+8)*at)*(tn+1)+Math.round((t+2)*at))>.84)continue;let r=.5+Ae()*.84,a=r*(.74+Ae()*.86);$r.setMatrixAt(sa,new Zt().makeScale(r,a,r*.88).setPosition(t,i+.075*a,e));let o=new ut(1531972).lerp(new ut(8827961),Ae()*.74);$r.setColorAt(sa++,o)}$r.count=sa;var vg=[];function Uw(n,t,e){let i=document.createElement("canvas");i.width=384,i.height=84;let s=i.getContext("2d");s.fillStyle="#103f39e8",s.beginPath(),s.roundRect(0,0,384,84,28),s.fill(),s.fillStyle="#fff7d9",s.textAlign="center",s.font="bold 42px Microsoft JhengHei",s.fillText(n,192,57);let r=new er(i);r.colorSpace=dn;let a=new Xa(new Ho({map:r,depthTest:!1,depthWrite:!1}));a.renderOrder=9,a.position.set(t,St(t,e)+.62,e),Ve.add(a),vg.push(a)}var ih=!0;for(let[n,[t,e,i]]of Bd.entries())Uw(t,e,i),k("areas").add(new Option(t,n));k("areas").onchange=()=>{if(k("areas").value==="")return;if(k("areas").value==="entrance"){k("areas").value="",B1();return}let[,n,t,e]=Bd[+k("areas").value];Nn.set(n,St(n,t),t),ne=e,en=.69,Be=0,ri(),k("areas").value=""};k("labels").onclick=()=>{ih=!ih,k("labels").classList.toggle("active",ih),ri()};function cn(n){let t=[];return n.forEach(([e,i],s)=>{let[r,a]=n[s-1]||[e,i],o=Math.max(1,Math.ceil(Math.hypot(e-r,i-a)*20));for(let c=1;c<=o;c++){let h=r+(e-r)*c/o,l=a+(i-a)*c/o;t.push(new it(h,St(h,l),l))}}),t}var Ft={plant:["\u7A2E\u690D",0,"\u9EDE\u9078\u4F4D\u7F6E\uFF0C\u534A\u5F91\u70BA\u96F6\u6642\u55AE\u682A\u7A2E\u690D\u3002"],center:["\u904A\u5BA2\u4E2D\u5FC3",0,"\u5E73\u539F\u767B\u5C71\u53E3\u7684\u670D\u52D9\u8207\u5C0E\u89BD\u64DA\u9EDE\u3002"],parking:["\u505C\u8ECA\u4F4D",2400,"\u6CBF\u806F\u5916\u9053\u8DEF\u8A2D\u7F6E\uFF0C\u6BCF\u683C\u53EF\u63A5\u5F85 2 \u4EBA\u3002"],bus:["\u516C\u8ECA",4200,"\u6BCF\u65E5 4 \u73ED\uFF0C\u6BCF\u73ED\u6700\u591A 6 \u4EBA\u3002"],look:["\u67E5\u770B\u8CC7\u8A0A",0,"\u9EDE\u9078\u767B\u5C71\u5BA2\u67E5\u770B\u884C\u7A0B\uFF0C\u6216\u9078\u53D6\u5DF2\u5EFA\u5DE5\u7A0B\u3002"],cut:["\u6316\u5730",680,"\u65B9\u6846\u5167\u4F9D\u6307\u5B9A\u6DF1\u5EA6\u4E0B\u6316\uFF0C\u6309 R \u53EF\u65CB\u8F49\u6700\u5F8C\u4E00\u584A\u3002"],fill:["\u586B\u571F",750,"\u65B9\u6846\u5167\u4F9D\u6307\u5B9A\u9AD8\u5EA6\u586B\u571F\uFF0C\u6309 R \u53EF\u65CB\u8F49\u6700\u5F8C\u4E00\u584A\u3002"],flat:["\u6574\u5E73",820,"\u6BCF\u584A 400 \xD7 400 \u516C\u5C3A\uFF0C\u53EF\u65CB\u8F49\u6700\u5F8C\u9078\u53D6\u7684\u65B9\u6846\u3002\u6240\u6709\u9078\u5340\u7684\u9EC3\u8272\u683C\u7D71\u4E00\u6574\u5E73\u81F3\u53EF\u65BD\u5DE5\u7BC4\u570D\u7684\u6700\u4F4E\u9AD8\u5EA6\uFF0C\u7D05\u8272\u6B65\u9053\u6703\u62C6\u9664\u3002\u4FDD\u7559\u5EFA\u7BC9\u3001\u6C34\u57DF\u3001\u6A4B\u6881\u3001\u77F3\u968E\u3001\u6728\u68AF\u8207\u68E7\u9053\u3002"],slab:["\u6C34\u6CE5\u5E73\u53F0",1600,"\u6700\u5927\u5761\u5EA6 35%\uFF0C\u5728\u7DE9\u5761\u4E0A\u5EFA\u7ACB\u6C34\u5E73\u57FA\u5EA7\u3002\u5B8C\u5DE5\u5F8C\u9078\u670D\u52D9\u5EFA\u7BC9\u53EF\u76F4\u63A5\u9810\u89BD\u3002"],platform:["\u6728\u9020\u5E73\u53F0",2200,"\u53EF\u5728\u5761\u5730\u6216\u6C34\u5CB8\u67B6\u8A2D\u6728\u53F0\uFF0C\u53F0\u5FC3\u53EF\u5EF6\u4F38\u81F3\u96E2\u5CB8 500 \u516C\u5C3A\u5167\u3002\u5EFA\u7BC9\u9808\u5B8C\u6574\u653E\u5728\u53F0\u9762\u5167\u3002"],river:["\u6316\u6CB3\u9053",850,It.sea?"\u53EF\u9023\u63A5\u6D77\u5CB8\u6216\u65E2\u6709\u6CB3\u9053\uFF0C\u8ACB\u907F\u958B\u6A4B\u53F0\u3002":"\u53EF\u9023\u63A5\u6E56\u6CCA\u3001\u6EAA\u6D41\u6216\u65E2\u6709\u6CB3\u9053\uFF0C\u4E5F\u53EF\u5F9E\u6A4B\u4E0B\u7A7F\u904E\uFF0C\u8ACB\u907F\u958B\u5169\u7AEF\u6A4B\u53F0\u3002"],street:["\u99AC\u8DEF",950,"\u5F9E\u806F\u5916\u9053\u8DEF\u3001\u99AC\u8DEF\u6216\u6A4B\u9762\u9EDE\u9078\u8D77\u9EDE\uFF0C\u518D\u9023\u9EDE\u5EF6\u4F38\u3002\u6BCF\u516C\u91CC 950 \u5143\uFF0C\u53EF\u6CBF\u8DEF\u8A2D\u505C\u8ECA\u4F4D\u8207\u516C\u8ECA\u63A5\u99C1\u3002",.48,"#899ba5"],path:["\u6B65\u9053",420,"\u9EDE\u5730\u9762\u3001\u6B65\u9053\u6216\u5EFA\u7BC9\u8D77\u6B65\uFF0C\u79FB\u52D5\u9810\u89BD\uFF0C\u9023\u9EDE\u591A\u6BB5\u518D\u78BA\u8A8D\u3002",.48,"#ffac54"],stone:["\u77F3\u968E",780,"\u6CBF\u9661\u5761\u92EA\u8A2D\u968E\u68AF\u3002",1,"#d7d5c2"],ladder:["\u6728\u68AF",970,"\u5728\u9661\u5761\u8A2D\u7F6E\u96D9\u8ECC\u6728\u68AF\u3002",2.6,"#b87743"],tunnel:["\u96A7\u9053",2600,"\u9078\u5C71\u810A\u5169\u5074\u4E7E\u5730\u4F5C\u6D1E\u53E3\uFF0C\u76F4\u7DDA\u7A7F\u5C71\uFF0C\u6B65\u884C\u5761\u5EA6\u4E0A\u9650 30%\u3002",.3,"#c2ad91"],board:["\u6728\u68E7\u9053",1100,"\u9AD8\u67B6\u6728\u68E7\u9053\u53EF\u6CBF\u5C71\u58C1\u6216\u8FD1\u5CB8 500 \u516C\u5C3A\u5167\u92EA\u8A2D\uFF0C\u8D85\u904E 60% \u81EA\u52D5\u6539\u6210\u6728\u968E\uFF0C\u5761\u5EA6\u4E0A\u9650 100%\u3002",1,"#ffcf90"],bridge:["\u6A4B\u6881",1800,"\u9078\u53D6\u4E7E\u5730\u3001\u9053\u8DEF\u6216\u6A4B\u9762\u4F5C\u70BA\u5169\u7AEF\u63A5\u9EDE\u3002",.32,"#ef6946"],demolish:["\u62C6\u9664",0,"\u9EDE\u9078\u5EFA\u7BC9\u3001\u8DEF\u7DDA\u6216\u4EBA\u5DE5\u6CB3\u9053\u3002\u62C6\u9664\u4E0D\u9000\u8CBB\uFF0C\u4EBA\u5DE5\u6CB3\u9053\u6703\u6574\u6BB5\u56DE\u586B\u3002"],close:["\u5C01\u8DEF",0,"\u9EDE\u9078\u5DF2\u5EFA\u8DEF\u7DDA\uFF0C\u518D\u78BA\u8A8D\u5C01\u9589\u6216\u91CD\u958B\u3002"],hut:["\u6DBC\u4EAD",1400,"\u63A5\u901A\u9053\u8DEF\u5F8C\u63D0\u4F9B 4 \u500B\u4F11\u606F\u5EA7\u4F4D\u3002"],shop:["\u8CA9\u8CE3\u90E8",2100,"\u63A5\u901A\u9053\u8DEF\u5F8C\u6BCF\u65E5\u4F9B\u61C9 20 \u4EFD\u88DC\u7D66\u3002"],toilet:["\u5EC1\u6240",1200,"\u5169\u9593\u5EC1\u6240\uFF0C\u63A5\u901A\u9053\u8DEF\u5F8C\u958B\u653E\u4F7F\u7528\u3002"],cable:["\u7E9C\u8ECA",2400,"\u9EDE\u9078\u4E7E\u5730\u4E0A\u7684\u8D77\u7AD9\u8207\u7D42\u7AD9\uFF0C\u81EA\u52D5\u62C9\u7DDA\u3002\u6BCF\u516C\u91CC 2,400 \u5143\uFF0C\u5169\u7AD9\u5171 3,000 \u5143\u3002",1.5,"#df593c"],tap:["\u98F2\u6C34\u7AD9",720,"\u8A2D\u7F6E\u514D\u8CBB\u98F2\u6C34\u7AD9\uFF0C\u88DC\u5145\u767B\u5C71\u5BA2\u6C34\u5206\u3002"],dock:["\u78BC\u982D",3200,It.sea?"\u9EDE\u9078\u6D77\u5CB8\uFF0C\u68E7\u6A4B\u81EA\u52D5\u671D\u5411\u6D77\u9762\u3002\u63A5\u901A\u6B65\u9053\u5F8C\u53EF\u8F09 6 \u4EBA\u89C0\u6D77\uFF0C\u4E5F\u53EF\u63A5\u99C1\u5176\u4ED6\u78BC\u982D\u3002":"\u9EDE\u9078\u5929\u7136\u6E56\u5CB8\uFF0C\u68E7\u6A4B\u81EA\u52D5\u671D\u5411\u6E56\u9762\u3002\u63A5\u901A\u6B65\u9053\u5F8C\u53EF\u8F09 6 \u4EBA\u904A\u6E56\uFF0C\u540C\u6E56\u6709\u5176\u4ED6\u78BC\u982D\u6642\u81EA\u52D5\u63A5\u99C1\u3002"],lodge:["\u5C71\u838A",4200,"\u8A2D\u7F6E 6 \u5E8A\u5C71\u838A\uFF0C\u4F9B\u9577\u7A0B\u65C5\u5BA2\u904E\u591C\u3002"]},ro=n=>n==="bridge"||n==="cable"||n==="tunnel",Tn=n=>n==="platform"||n==="slab",En=n=>Tn(n)||oe(n),xr=n=>["cut","fill","flat","river"].includes(n),un=n=>n!=="street"&&!!Ft[n][3],be=n=>un(n)||n==="street",oe=n=>["center","parking","bus","hut","shop","tap","toilet","lodge","dock"].includes(n),le=n=>(n<0?"-":"")+"$"+Math.abs(Math.round(n)).toLocaleString("en-US"),rt=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),Ie=(n,t,e)=>Math.max(t,Math.min(e,n));function Ot(n,t){let e={d:1/0};for(let i=0;i<t.length;i++){let s=t[i],r=t[i+1]||s,a=r[0]-s[0],o=r[1]-s[1],c=Ie(((n[0]-s[0])*a+(n[1]-s[1])*o)/(a*a+o*o||1),0,1),h=[s[0]+c*a,s[1]+c*o],l=rt(h,n);l<e.d&&(e={d:l,q:h,i,t:c})}return e}var cs=It.saveKey,Xd=()=>({mapId:It.id,phase:"build",season:-1,weather:-1,snow:0,preview:10,garden:[],cash:5e4,day:1,hour:6,income:0,spent:0,upkeep:0,last:"",done:0,back:0,wait:0,works:[{k:"path",pts:Rw,cost:0},...zd],people:[]}),y=Xd(),Z="look",mt=[],sc,pt="",si=!1,Cs=1,on=-1,Ui=-1,Nn=new it(16,0,10),Be=0,en=.8,ne=40,Kr=()=>innerWidth<=500||innerWidth<=760&&innerHeight>=innerWidth,_e=new Ke,Te=new Ke;Ve.add(_e,Te);var qd=Ct.array.slice(),Nw=Je.attributes.color.array.slice(),Yd=Array.from({length:sa},(n,t)=>{let e=new Zt;return $r.getMatrixAt(t,e),e});function Zd(n){let t=[],e=[];function i(r,a,o,c){t.push(...r,...a,...o);let h=new ut(c);for(let l=0;l<3;l++)e.push(h.r,h.g,h.b)}for(let r=0;r<8;r++){let a=r*2.4,o=Math.cos(a),c=Math.sin(a),h=.05+.04*(r%3);i([-.019*c,0,.019*o],[.019*c,0,-.019*o],[o*h,.08+.014*(r%4),c*h],r%2?9550916:5475632)}if(n&&n!==16773038)for(let r=0;r<3;r++){let a=r*2.09,o=.055*Math.sin(a),c=.055*Math.cos(a),h=.12+.024*r;i([-.006,0,0],[.006,0,0],[o,h,c],5731896);for(let l=0;l<6;l++){let u=l*Math.PI/3;i([o,h,c],[o+.043*Math.cos(u),h+.015,c+.043*Math.sin(u)],[o+.043*Math.cos(u+1.05),h+.015,c+.043*Math.sin(u+1.05)],n)}i([o-.014,h+.012,c-.012],[o+.014,h+.012,c-.012],[o,h+.012,c+.016],16760354)}if(n===16773038)for(let r=0;r<5;r++){let a=(r-2)*.025,o=.19+Math.cos(r)*.024;i([a-.004,0,0],[a+.004,0,0],[a+.022,o,0],12558929),i([a+.012,o-.024,0],[a+.037,o-.019,.008],[a+.057,o+.069,0],16773833)}let s=new Qt;return s.setAttribute("position",new qt(t,3)),s.setAttribute("color",new qt(e,3)),s.computeVertexNormals(),s}var Jd=[];function bc(n,t,e){let i=new Ci(n,e,t);return i.count=0,i.receiveShadow=!0,Ve.add(i),Jd.push(i),i}var jr=bc(Zd(0),18e3,new li({vertexColors:!0,side:Ue})),$d=[16749182,16772507,16050431,15314431].map(n=>bc(Zd(n),2200,jr.material)),Uh=bc(new zl(.16,0),3400,new bn({flatShading:!0})),Qr=bc(new Qn(.024,.036,.22,5),8300,new bn({color:7949872})),Y0=["round","wide","tall","wind","maple"],ua=Y0.map(n=>{let t=new Ci(Wd(n),new bn({flatShading:!0,vertexColors:!0}),Math.ceil(sa/Y0.length));return t.count=0,t.castShadow=t.receiveShadow=!0,Ve.add(t),t}),_g=Yd.map((n,t)=>{let e=ua[t%ua.length],i=e.count++,s=new ut;return $r.getColorAt(t,s),e.setColorAt(i,s.multiplyScalar(1.24)),{m:e,id:i}}),xa=bc(Wd("cedar"),3300,new bn({flatShading:!0,vertexColors:!0}));$r.castShadow=$r.receiveShadow=Uh.castShadow=xa.castShadow=!0;function ah(n,t,e,i,s,r,a=0,o){if(n.count>=n.instanceMatrix.count)return;let c=new Zt().makeRotationY(Ae()*6.28).scale(new it(i,s,r)).setPosition(t,St(t,e)+a,e);n.setMatrixAt(n.count,c),o&&n.setColorAt(n.count,new ut(o)),n.count++}for(let n of Yd){let t=n.elements[12],e=n.elements[14],i=n.elements[5];ah(Qr,t,e,i,i,i,.074*i),Ae()<.28&&ah(xa,t+.07,e+.08,i*.94,i*1.25,i*.94,.012*i,Ae()<.5?2058581:3308114)}for(let n=0;n<8100;n++){let t=Ae()*36-2,e=Ae()*36-8;if(n<274&&(t=Ae()*6+14,e=Ae()*6+18),ii(t,e)>17.42||Un(t,e,.07)>0)continue;let i=St(t,e),s=kh(Math.round((e+8)*at)*(tn+1)+Math.round((t+2)*at));if(s>.73||Ph(t,e)<1.32||Ae()<.064){let a=.26+Ae()*(s>.72?1.6:.34);for(let o=0;o<3;o++)ah(Uh,t+Ae()*.21,e+Ae()*.22,a,a*(.54+Ae()),a*.8,0,[7633261,9605762,6708817,11839894][n%4]);continue}let r=i<2.8&&Ae()<.22?$d[n%4]:jr;for(let a=0;a<4;a++){let o=.23+Ae()*.46;ah(r,t+Ae()*.35,e+Ae()*.28,o,o,o)}}for(let n of Jd)n.userData.items=Array.from({length:n.count},(t,e)=>{let i=new Zt;n.getMatrixAt(e,i);let[s,r,a]=i.elements.slice(12,15);return{mat:i,x:s,z:a,offset:r-St(s,a)}});var rc=new Map,yg=[Qr,xa,jr,...$d];for(let n of yg){let t=n===Qr?"broad":n===xa?"fir":n===jr?"reed":"bloom";n.userData.items.forEach((e,i)=>{e.p=[e.x,e.z],e.kind=t,e.key=t+":"+e.x+","+e.z;let s=Math.floor(e.x)+","+Math.floor(e.z);if(rc.has(s)||rc.set(s,[]),rc.get(s).push(e),n===Qr){let{m:r,id:a}=_g[i];(r.userData.plants??=[])[a]=e}}),n.userData.plants=n.userData.items}function Fw(n){let t=new Map;for(let e of n){let i=e.r||.16;for(let s=0;s<e.pts.length;s++){let r=e.pts[s],a=e.pts[s+1]||r,o={pts:[r,a],r:i};for(let c=Math.floor(Math.min(r[0],a[0])-i);c<=Math.floor(Math.max(r[0],a[0])+i);c++)for(let h=Math.floor(Math.min(r[1],a[1])-i);h<=Math.floor(Math.max(r[1],a[1])+i);h++){let l=c*100+h;t.has(l)||t.set(l,[]),t.get(l).push(o)}}}return(e,i)=>t.get(Math.floor(e)*100+Math.floor(i))?.some(s=>Ot([e,i],s.pts).d<s.r)}function Ow(n,t,e){for(let i of Jd)i.userData.items.forEach((s,r)=>{let{mat:a,x:o,z:c,offset:h}=s;i!==Qr&&(s.hidden=e.has(s.key)||t.has(Math.round((c+8)*at)*(tn+1)+Math.round((o+2)*at))||n(o,c)),s.hidden?i.setMatrixAt(r,new Zt().makeScale(0,0,0)):(a.elements[13]=St(o,c,mn.attributes.position)+h,i.setMatrixAt(r,a))}),i.instanceMatrix.needsUpdate=!0,i.boundingSphere=null;Gn.shadowMap.needsUpdate=!0}function Nh(n){for(let t of n.children)t.isInstancedMesh&&t.dispose(),t.geometry.dispose(),t.userData.sign&&t.material.map.dispose(),t.material.dispose();n.clear()}function ve(n,t,e,i,s=!1){let r={color:e,transparent:n===Te,opacity:n===Te?.8:1},a=new Xe(t,s?new li(r):new bn(r));return a.position.copy(i),a.castShadow=a.receiveShadow=n===_e&&!s,n.add(a),a}var an=([n,t],e=0)=>new it(n,St(n,t)+e,t);function Bt(n,t,e,i,s,r,a=0){let o=ve(n,new Qs(e,i,s),r,t);return o.rotation.y=a,o}function Rn(n,t,e,i,s){let r=Bt(n,t.clone().lerp(e,.5),i,i,t.distanceTo(e)+.005,s);return r.lookAt(e),r}function wn(n,t,e){let i=t[0],s=t[2];for(let r=1;r<n.length;r++){let a=n[r-1],o=n[r],c=0,h=1;for(let l=0;l<2;l++){let u=o[l]-a[l];if(Math.abs(u)<1e-10){if(a[l]<i[l]||a[l]>s[l]){c=2;break}}else{let f=(i[l]-a[l])/u,d=(s[l]-a[l])/u;c=Math.max(c,Math.min(f,d)),h=Math.min(h,Math.max(f,d))}}if(c<=h)return!0;for(let l of[a,o])if(Math.hypot(l[0]-Ie(l[0],i[0],s[0]),l[1]-Ie(l[1],i[1],s[1]))<e)return!0;if(t.some(l=>Ot(l,[a,o]).d<e))return!0}return!1}function Ls(n){return n.k==="river"?n.r*.52:{path:.0844,stone:.11,ladder:.085,board:.103,tunnel:.15,bridge:.114,cable:.17}[n.k]}var vr=n=>n==="flat"||n==="cut"||n==="fill",Fh=new WeakMap,ra=.2;function Mg(n,t){let e=t*Math.PI/4,i=Math.cos(e),s=Math.sin(e),r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,h])=>[n[0]+ra*(c*i-h*s),n[1]+ra*(c*s+h*i)]);function a([c,h]){return c-=n[0],h-=n[1],[c*i+h*s,h*i-c*s]}function o(c){let[h,l]=a(c);return Math.max(Math.abs(h),Math.abs(l))<=ra+1e-9}return{p:n,corners:r,local:a,contains:o}}var bg=n=>n.map(t=>Mg(t,Fh.get(t)??Ce));function Bw(n,t){let e=[],i=[],s=null,r;for(let a=1;a<n.pts.length;a++){let o=n.pts[a-1],c=n.pts[a],h=c[0]-o[0],l=c[1]-o[1];if(h*h+l*l<1e-12)continue;let f=g=>[o[0]+g*h,o[1]+g*l],d=[0,1];for(let g of t){let x=g.local(o),m=g.local(c);for(let p=0;p<2;p++){let S=m[p]-x[p];if(!(Math.abs(S)<1e-10))for(let _ of[-ra,ra]){let v=(_-x[p])/S;v>0&&v<1&&g.contains(f(v))&&d.push(v)}}}d.sort((g,x)=>g-x);for(let g=1;g<d.length;g++){let x=d[g-1],m=d[g];if(m-x<1e-9)continue;let p=f((x+m)/2),S=t.some(_=>_.contains(p));s!==S&&(r=[f(x)],(S?i:e).push(r),s=S),r.push(f(m))}}return{keep:e,remove:i}}function zw(n,t){let e=[],i=[];for(let s of y.works){if(s.k!=="path"){i.push(s);continue}let{keep:r,remove:a}=Bw(s,t);if(!a.length){i.push(s);continue}e.push(...a);let o=Dn(s).km;for(let c of r)i.push({...s,pts:c,deck:s.deck?c.map(h=>fn(s,h)):void 0,cost:o?Math.round(s.cost*Dn({...s,pts:c}).km/o):0})}e.length&&(n.trim={removed:e,after:i,km:e.reduce((s,r)=>s+Dn({k:"path",pts:r}).km,0)})}function Vw(n){for(let t of n.trim?.removed||[]){let e=cn(t);for(let i=1;i<e.length;i++){let s=e[i-1],r=e[i],a=ve(Te,new Qs(.17,.013,s.distanceTo(r)+.009),15941170,s.clone().lerp(r,.5).add(new it(0,.066,0)),!0);a.rotation.y=Math.atan2(r.x-s.x,r.z-s.z),a.material.depthTest=!1,a.renderOrder=12}}}function wg(n){let t=new Set,e=new Set,i=1/0,s=bg(n.pts);for(let r of s){let a=r.p,o=Math.ceil(ra*Math.SQRT2*at),c=Math.round((a[0]+2)*at),h=Math.round((a[1]+8)*at);for(let l=Math.max(0,Math.floor(h-o));l<=Math.min(yc,h+o);l++)for(let u=Math.max(0,Math.floor(c-o));u<=Math.min(tn,c+o);u++){let f=l*(tn+1)+u;if(!ia[f]||t.has(f)||e.has(f))continue;let d=[u/at-2,l/at-8];if(!r.contains(d))continue;if(ii(...d)>Vi-.25||Un(...d,.14)>0||ca(d)<.4||y.works.some(x=>{if(x.k==="path"&&n.k==="flat")return!1;if(x.k==="cable")return Ni(d,x)<.31;if(un(x.k)||x.k==="river")return Ot(d,x.pts).d<Ls(x)+Math.SQRT2/at;if(!En(x.k))return!1;let[m,p,S,_]=vi(x);return u-2*at>=m&&u-2*at<=p&&l-8*at>=S&&l-8*at<=_||rt(d,x.pts[0])<(x.r||.32)+.09})){e.add(f);continue}t.add(f),i=Math.min(i,Ct.getY(f))}}return{cells:t,skipped:e.size,lowest:i,squares:s}}function Hw(n){let{cells:t,skipped:e,lowest:i,squares:s}=wg(n);zw(n,s),n.level=t.size?i:null,n.cells=[];for(let r of t)Ct.getY(r)>i&&n.cells.push([r,1]);return n.cost=Math.ceil(n.cells.length*Ft.flat[1]/(at*at)),{skipped:e,selected:t.size}}function Gw(n){let{cells:t,skipped:e}=wg(n),i=n.k==="fill"?n.depth:-n.depth,s=i>0?y.works.filter(a=>a.k==="cable"):[],r=0;n.cells=[];for(let a of t){let o=Ct.getY(a),c=Math.fround(Ie(o+i,.083,4.6));if(o!==c){if(s.length){let h=[Ct.getX(a),Ct.getZ(a)];s.some(l=>Ot(h,l.pts).d<.16&&c>Oh(l,h))&&(pt="\u586B\u571F\u5F8C\u7E9C\u8ECA\u6DE8\u7A7A\u4E0D\u8DB3")}r+=Math.abs(c-o),n.cells.push([a,c])}}return n.cost=Math.ceil(Ft[n.k][1]*r/(at*at*.08)),t.size?r?!pt&&n.cost>y.cash&&(pt="\u8CC7\u91D1\u4E0D\u8DB3"):pt=i>0?"\u5DF2\u9054\u6700\u9AD8\u9AD8\u5EA6":"\u5DF2\u9054\u6700\u4F4E\u9AD8\u5EA6":pt="\u9078\u5340\u5167\u6C92\u6709\u53EF\u65BD\u5DE5\u7684\u683C\u9EDE\uFF0C\u8ACB\u79FB\u81F3\u7A7A\u5730","\u5DE5\u4F5C\u5340 "+n.pts.length+" \u8655 \xB7 \u8ABF\u6574 "+n.cells.length+" \u500B\u683C\u9EDE<br>\u4F9D\u5BE6\u969B\u6316\u586B\u91CF\u8A08\u8CBB\uFF0C\u91CD\u758A\u4E0D\u91CD\u7B97"+(e?"<br>\u5DF2\u7565\u904E "+e+" \u500B\u53D7\u4FDD\u8B77\u5730\u5F62\u9EDE":"")}function Ww(n){Vw(n);for(let r of bg(n.pts)){let a=new Ts(new Qt().setFromPoints(yh(r)),new Qi({depthTest:!1,color:pt?16733491:16768086}));a.renderOrder=33,Te.add(a)}let t=[],e=[];for(let[r]of n.cells){let a=Ct.getX(r),o=Ct.getZ(r),c=.24/at,h=t.length;for(let[l,u]of[[-c,-c],[c,-c],[c,c],[-c,c]])t.push(an([a+l,o+u],.025));e.push(h,h+2,h+1,h,h+3,h+2)}if(!t.length)return;let i=new Qt().setFromPoints(t);i.setIndex(e);let s=ve(Te,i,pt?16733491:16768086,new it,!0);s.material.opacity=.51,s.material.depthTest=!1,s.renderOrder=6}function Sg({k:n,pts:t,r:e}){let i=n==="river"?cn(t).map(r=>[r.x,r.z]):t,s=new Map;for(let[r,a]of i){let o=(r+2)*at,c=(a+8)*at;for(let h=Math.max(0,Math.floor(c-e*at));h<=Math.min(yc,c+e*at);h++)for(let l=Math.max(0,Math.floor(o-e*at));l<=Math.min(tn,o+e*at);l++){let u=h*(tn+1)+l,f=Math.hypot(l-o,h-c)/(e*at);if(f>=1||!ia[u])continue;let d=1-xe.smoothstep(f,n==="flat"?.7:.37,1);d>0&&s.set(u,Math.max(s.get(u)||0,d))}}return s}function Tg(n){let{pts:t,k:e,r:i,depth:s,level:r}=n;if(n.cells){for(let[o,c]of n.cells)Ct.setY(o,e==="flat"?xe.lerp(Ct.getY(o),r,c):c),Je.attributes.color.setXYZ(o,.48,.3,.135);return}if(n.pad){let[o,c,h,l]=n.pad;for(let u=o;u<=c;u++)for(let f=h;f<=l;f++){let d=(f+8*at)*(tn+1)+u+2*at;Ct.setY(d,r),Je.attributes.color.setXYZ(d,.46,.335,.196)}return}let a=Sg(n);for(let[o,c]of a){let h=Ct.getY(o),l=e==="flat"?h+(r-h)*c:h+(e==="fill"?1:-1)*s*c;if(e==="river"&&n.heights){let u=[Ct.getX(o),Ct.getZ(o)],f=Ot(u,t).d;if(f<i*.7){let d=zh(n,u)-.042;l=xe.lerp(d,l,ue(f,i*.49,i*.7))}}Ct.setY(o,Ie(l,.083,4.6)),Je.attributes.color.setXYZ(o,.48,.3,.135)}return a.size}function Xw(){Ct.array.set(qd),Je.attributes.color.array.set(Nw);for(let n of y.works)xr(n.k)&&Tg(n);Ct.needsUpdate=Je.attributes.color.needsUpdate=!0,Je.computeBoundingSphere(),Je.computeBoundingBox(),Dw();for(let n of y.works)if(n.k==="bridge"&&!n.landings&&!n.deck){if(y.works.some(t=>t!==n&&t.deck&&t.pts.some((e,i)=>t.deck[i]!=null&&Ot(e,n.pts).d<.001)))continue;if(Ig(n),n.landings){let{path:t,grade:e}=Dn(n);(e>Ft.bridge[3]||t.some(i=>Bh(n,i)||i.y<Un(i.x,i.z)+.02))&&delete n.landings}}for(let n of y.works)n.k==="board"&&!n.planks&&Dg(n);sS(),Eg()}function Eg(){Ep.invalidate();let n=new Set(y.clearedPlants||[]),t=y.works.flatMap(a=>a.k==="cable"||a.k==="tunnel"?a.pts.map(o=>({k:a.k,pts:[o],r:.19})):[a]).filter(a=>!a.cells).filter(a=>un(a.k)||a.k==="river"||oe(a.k)||a.k==="flat").concat(y.works.filter(a=>a.entry).map(a=>({pts:[a.entry,...qh(a,a.entry)],r:.15}))).concat([{pts:os,r:.4}],y.works.filter(a=>a.k==="street").map(a=>({pts:a.pts,r:.4})));for(let a of y.works)ze(a.k)&&gn(a)&&t.push({pts:pp(a).line.slice(0,2),r:.24});dr&&t.push({pts:dr,r:.38});for(let a of gh.values())for(let o of a)t.push({pts:o,r:.13});let e=Fw(t),i=(a,o)=>nn(a,o)||e(a,o),s=y.works.filter(a=>a.k==="cable"),r=new Set;for(let a of y.works)if(a.cells)for(let[o]of a.cells)r.add(o);Yd.forEach((a,o)=>{let c=a.elements,h=c[12],l=c[14],u=[h,l],f=Qr.userData.items[o],d=f.hidden=n.has(f.key)||r.has(Math.round((l+8)*at)*(tn+1)+Math.round((h+2)*at))||i(h,l)||s.some(p=>xp(p,u,"broad")),{m:g,id:x}=_g[o],m=new Zt().makeRotationY(o*2.39996).scale(new it(c[0],c[5],c[10])).setPosition(h,St(h,l,mn.attributes.position),l);g.setMatrixAt(x,d?new Zt().makeScale(0,0,0):m)});for(let a of ua)a.instanceMatrix.needsUpdate=!0,a.boundingSphere=null;Ow(i,r,n),gg=i,Qh.invalidate()}var Ni=(n,t)=>t.k==="cable"||t.k==="tunnel"?Math.min(...t.pts.map(e=>rt(n,e))):Ot(n,t.pts).d,qw={dock:.4,slab:.08,platform:.08,tap:.35,hut:.58,shop:.5,lodge:.69,toilet:.4,parking:.46,bus:.5,center:.8};function Oh(n,t){let[e,i]=n.pts;return xe.lerp(St(...e),St(...i),Ot(t,n.pts).t)+.68-.32}function Ag(n,t,e,i){return n.pts.some(r=>wn([r,r],e,.19))?"\u57FA\u5730\u78B0\u5230\u7E9C\u8ECA\u7AD9\uFF0C\u8ACB\u907F\u958B\u7AD9\u9AD4":wn(n.pts,e,.12)&&cn(n.pts).some(r=>{let a=[r.x,r.z];return wn([a,a],e,.14)&&Oh(n,a)<i+qw[t]})?"\u7E9C\u8ECA\u4E0B\u65B9\u6DE8\u7A7A\u4E0D\u8DB3\uFF0C\u8ACB\u79FB\u958B\u5EFA\u7BC9\u6216\u6539\u9078\u66F4\u9AD8\u7684\u7D22\u7DDA":""}function Z0(n,t,e){let i=t.k==="street"?.255:Ls(t);return e.some(s=>{let r=[s.x,s.z];return Ni(r,n)<i+.17?!t.pts.some(a=>Ni(a,n)<.001&&rt(a,r)<i+.18):Ot(r,n.pts).d<i+.12&&s.y+(t.k==="street"?.34:t.k==="bridge"?.27:.23)>Oh(n,r)})}var Cg=n=>n.y<Math.max(St(n.x,n.z),Un(n.x,n.z))+.32;function J0(n,t){let e=nn(...n);if(!e)return 0;let i=1;for(let s=0;s<2;s++){let r=t[s]-n[s];r&&(i=Math.min(i,(e.rect[2*s+ +(r>0)]/at-n[s])/r))}return Math.max(0,i)}function Kd(n,t,e,i,s){let r=J0(n,t),a=1-J0(t,n);return xe.lerp(i,s,Ie((e-r)/Math.max(1e-6,a-r),0,1))}function Rg(n,t){let e=n.accessEdge||n.pts[0],i=n.entry;if(!i||rt(e,i)<1e-4)return St(...t);let s=y.works[br.get(n)?.id],r=s?fn(s,i):St(...i);if(!nn(...n.pts[0])&&Math.abs(r-St(...i))<.001)return St(...t);let a=Ot(t,[e,i]);return a.d>.001?St(...t):Math.max(St(...t),Kd(e,i,a.t,St(...e),r))}function wc(n,t){let e=Ot(t,n.pts).t,i=n.deck?.[0]??St(...n.pts[0])+.12,s=n.deck?.[1]??St(...n.pts[1])+.12,r=Kd(n.pts[0],n.pts[1],e,i,s);if(n.landings){for(let a=0;a<2;a++)if(n.landings[a]){let o=n.pts[a];r=Math.min(r,St(...o)+rt(o,t)*.27)}}return r}function Ig(n){if(n.k!=="bridge"||n.pts.length!==2)return;let t=n.pts.map((e,i)=>n.deck?.[i]==null&&!Wi(e)&&y.works.some(s=>s.k==="path"&&!s.closed&&Ot(e,s.pts).d<1e-4&&Math.abs(fn(s,e)-St(...e))<1e-4));t.some(Boolean)&&(n.landings=t)}function Pg(n){return n.deck?.some((t,e)=>t!=null&&Math.abs(wc(n,n.pts[e])-t)>1e-5)}function Bh(n,t){let e=[t.x,t.z],i=nn(...e)?0:.02;if(n.landings)for(let s=0;s<2;s++)n.landings[s]&&(i=Math.min(i,rt(n.pts[s],e)*.05));return t.y+1e-7<St(...e)+i}function kg(n,t){if(!n.landings)return 1;if(!n.deck||n.landings.every(Boolean))return 0;let e=Ot(t,n.pts).t;return n.landings[0]?e:1-e}function Sc(n){return y.works.find(t=>t.k==="bridge"&&!t.closed&&Ot(n,t.pts).d<1e-4)}var Lg=(n,t)=>Math.max(1,Math.ceil(rt(n,t)*20));function Dg(n){let t=cn(n.pts),e=[0],i=new Map,s=[0],r=[],a=[];for(let o=1;o<n.pts.length;o++)e.push(e[o-1]+Lg(n.pts[o-1],n.pts[o]));for(let[o,c]of n.pts.entries()){let h=n.deck?.[o],l=y.works.some(u=>u!==n&&!u.closed&&be(u.k)&&u.k!=="cable"&&(u.k==="tunnel"?Ni(c,u):Ot(c,u.pts).d)<1e-4);(h!=null||l||rt(c,Oe)<.001||ca(c)<.001||y.works.some(u=>oe(u.k)&&rt(c,Ic(vi(u),c))<.001))&&i.set(e[o],h??St(...c))}for(let o=0;o<t.length;o++){let c=t[o],h=t[Math.max(0,o-1)],l=t[Math.min(o+1,t.length-1)];o&&s.push(s[o-1]+Math.hypot(c.x-h.x,c.z-h.z));let u=new it(l.z-h.z,0,h.x-l.x).normalize(),f=nn(c.x,c.z);if(f){i.set(o,f.level),r.push(f.level),a.push(f.level);continue}let d=c.y;for(let x of[-.1,0,.1]){let m=c.x+x*u.x,p=c.z+x*u.z;d=Math.max(d,je(m,p,mn.attributes.position),je(m,p,Jr)<0?je(m,p,Mc)+.11:0)}let g=Math.min(Math.hypot(c.x-t[0].x,c.z-t[0].z),Math.hypot(c.x-t.at(-1).x,c.z-t.at(-1).z));g<.26&&!Wi([c.x,c.z])&&(d=xe.lerp(c.y,d,ue(g,0,.26))),r.push(d),a.push(d+.115)}for(let o of[0,t.length-1])!Wi(n.pts[o?n.pts.length-1:0])&&!i.has(o)&&(a[o]=t[o].y);for(let[o,c]of i)a[o]=c;for(let o of[1,-1])for(let c=o>0?1:t.length-2;c>=0&&c<t.length;c+=o){let h=c-o,l=Math.abs(s[c]-s[h]);i.has(c)||(a[c]=Math.max(r[c],Math.min(a[c],a[h]+l*.45)))}for(let o of[1,-1])for(let c=o>0?1:t.length-2;c>=0&&c<t.length;c+=o){let h=c-o;i.has(c)||(a[c]=Math.max(a[c],a[h]-Math.abs(s[c]-s[h])*.94))}return n.deck=e.map(o=>a[o]),n.planks=e.slice(1).map((o,c)=>a.slice(e[c],o+1)),n}function Ug(n){return n.some(t=>je(t.x,t.z,Jr)<-.5&&!nn(t.x,t.z))}function Ng(n,t){let[e,i]=n.pts;if(!i||rt(e,i)<.65)return"\u96A7\u9053\u81F3\u5C11 650 \u516C\u5C3A\uFF0C\u8ACB\u5728\u5C71\u810A\u5169\u5074\u9078\u6D1E\u53E3";if(n.pts.some(r=>Wi(r)||nn(...r)||Sc(r)||Math.abs(St(...r)-fn(n,r))>.001))return"\u6D1E\u53E3\u8ACB\u9078\u5C71\u5761\u4E0A\u7684\u4E7E\u5730";if(t.some(r=>Wi([r.x,r.z])))return"\u96A7\u9053\u8ACB\u907F\u958B\u6C34\u57DF";let s=0;for(let r of t){let a=[r.x,r.z],o=St(...a)-r.y,c=Math.min(rt(e,a),rt(i,a));if(o<Math.min(.12,c*.31)-.018)return"\u8986\u571F\u4E0D\u8DB3\uFF0C\u8ACB\u628A\u6D1E\u53E3\u5F80\u5C71\u5761\u5167\u79FB\uFF0C\u907F\u958B\u4E2D\u9014\u7684\u4F4E\u8C37";s=Math.max(s,o)}return s<.2?"\u5C71\u9AD4\u592A\u8584\uFF0C\u8ACB\u9078\u64C7\u8F03\u539A\u7684\u5C71\u810A":y.works.some(r=>r.k==="tunnel"&&t.some(a=>{let o=[a.x,a.z];return Ni(o,r)>.26&&Ot(o,r.pts).d<.2&&Math.abs(a.y-fn(r,o))<.2}))?"\u8207\u65E2\u6709\u96A7\u9053\u904E\u8FD1\uFF0C\u8ACB\u8ABF\u6574\u6D1E\u53E3":""}function Yw(n){return y.works.find(t=>t.k==="board"&&!t.closed&&Ot(n,t.pts).d<1e-4)}function Fg(n){return Z!=="board"&&lh(n)&&(Z==="cable"||!Sc(n)&&!(Z==="bridge"&&Yw(n)))}function jd(n){if(!be(n.k)||n.k==="cable")return n;let t=n.pts.map(e=>{let i=Sc(e);if(i)return wc(i,e);let s=nn(...e);if(s)return s.level;let r=y.works.find(a=>!a.closed&&a.deck&&a.k!=="bridge"&&a.k!=="tunnel"&&Ot(e,a.pts).d<1e-4);return r&&!(n.k==="bridge"&&r.k==="path"&&Math.abs(fn(r,e)-St(...e))<1e-4)?fn(r,e):null});return t.some(e=>e!=null)&&(n.deck=t),n.k==="tunnel"&&(n.deck=n.pts.map((e,i)=>t[i]??St(...e))),n.k==="board"&&n.pts.length>1?Dg(n):(Ig(n),n)}function fn(n,t){if(n.k==="bridge")return wc(n,t);if(n.pts.length===1)return n.deck?.[0]??St(...t);if(!n.deck)return St(...t);let{i:e,t:i}=Ot(t,n.pts);if(n.k==="tunnel")return xe.lerp(n.deck[0],n.deck[1],i);if(n.planks){let a=n.planks[e];if(!a)return n.deck.at(-1);let o=i*(a.length-1),c=Math.min(a.length-2,Math.floor(o));return xe.lerp(a[c],a[c+1],o-c)}if(n.deck[e]==null&&n.deck[e+1]==null)return St(...t);let s=n.deck[e]??St(...n.pts[e]),r=n.deck[e+1]??St(...n.pts[e+1]);return Math.max(St(...t),Kd(n.pts[e],n.pts[e+1],i,s,r))}function oo(n){let t=cn(n.pts);if(n.k==="cable"&&t.length>1){let e=t[0].y,i=t.at(-1).y;t.forEach((s,r)=>s.y=e+(i-e)*r/(t.length-1)+.68)}else if(n.planks){let e=0;for(let i of n.planks)for(let s=0;s<i.length-1;s++)t[e++].y=i[s];t.at(-1).y=n.deck.at(-1)}else if(t.length>1&&(n.k==="bridge"||n.deck))for(let e of t)e.y=fn(n,[e.x,e.z]);return t}function Dn(n){let t=oo(n),e=0,i=0,s=0;for(let r=1;r<t.length;r++){let a=t[r-1],o=t[r],c=o.y-a.y;e+=a.distanceTo(o),i+=Math.max(0,c),s=Math.max(s,Math.abs(c)/(Math.hypot(o.x-a.x,o.z-a.z)||1))}return{path:t,km:e,rise:i,grade:s}}function ch(n,t){let e=[],i=(s,r,a,o,c,h)=>{r<=a+t&&e.push({q:s,d:r,name:o,y:c,source:h,gap:Math.max(0,r-a)})};if(dr){let s=Ot(n,dr),[,r,a]=ug(s.q[1]);Ph(...s.q)>=1&&i(s.q,s.d,a,"\u5929\u7136\u6EAA\u6D41",r+.006,dr)}if(It.lakeJoin){let s=It.lakeJoin(n,t);s&&i(s,rt(n,s),.075,It.sea?"\u6D77\u5CB8":"\u6E56\u6CCA",fr[0][4],fr[0])}else for(let s of fr){let r=hg(...n,s);if(r>1+t/Math.min(s[2],s[3]))continue;let a=r<.96?n:n.map((o,c)=>s[c]+(o-s[c])*.96/r);i(a,rt(n,a),.075,"\u6E56\u6CCA",s[4],s)}for(let s of y.works)if(s.k==="river"){let r=Ot(n,s.pts),a=s.heights?zh(s,r.q):St(...r.q)+.024;i(r.q,r.d,s.r*.45,"\u65E2\u6709\u6CB3\u9053",a,s)}return e.sort((s,r)=>s.gap-r.gap||s.d-r.d)[0]}function zh(n,t){let e=Ot(t,n.pts),i=e.i;return xe.lerp(n.heights[i],n.heights[i+1]??n.heights[i],e.t)}function Og(n){let t=n.intersectObjects([Fs,Dh,...rs,..._e.children.filter(s=>s.userData.work?.k==="river")])[0];if(!t)return;let e=[t.point.x,t.point.z],i=ch(e,Ie(11*ne/innerWidth,.08,.25));return{p:i?.q||e,name:i?.name||"\u5730\u9762",y:i?Lh(i.y):t.point.y}}function Zw(n,t,e){let i=y.works.filter(r=>r.k==="bridge");if(!i.length)return"";let s=Sg(n);for(let r of i){for(let[a,o]of r.pts.entries()){if(r.deck?.[a]!=null)continue;if(Ot(o,e).d<n.r+Math.SQRT2*.036)return"\u958B\u6316\u7BC4\u570D\u78B0\u5230\u6A4B\u53F0\uFF0C\u8ACB\u5F80\u6A4B\u4E2D\u592E\u79FB\u52D5\u6216\u7E2E\u5C0F\u534A\u5F91";let c=(o[0]+2)*at,h=(o[1]+8)*at;for(let l=Math.floor(c);l<=Math.ceil(c);l++)for(let u=Math.floor(h);u<=Math.ceil(h);u++)if(s.has(u*(tn+1)+l))return"\u958B\u6316\u6703\u5F71\u97FF\u6A4B\u53F0\u5730\u57FA\uFF0C\u8ACB\u79FB\u958B\u6CB3\u9053\u6216\u7E2E\u5C0F\u534A\u5F91"}for(let a of t){let o=[a.x,a.z],c=Ot(o,r.pts);if(c.d<=n.r*.45+Ls(r)&&zh(n,o)+.02>wc(r,c.q))return"\u6CB3\u9053\u6C34\u4F4D\u904E\u9AD8\uFF0C\u8ACB\u6539\u5F9E\u8F03\u9AD8\u7684\u6A4B\u6BB5\u4E0B\u65B9\u7A7F\u904E"}}return""}function Jw(n,t){let e=n.pts.map(r=>ch(r,0));n.heights=n.pts.map((r,a)=>e[a]?.y??Math.max(.107,St(...r)-n.depth+.024));let i=t.map(r=>[r.x,r.z]);for(let r of y.works)if(r.k==="river"&&i.every(a=>Ot(a,r.pts).d<r.r*.25))return"\u8ACB\u52FF\u6CBF\u65E2\u6709\u6CB3\u9053\u91CD\u8907\u958B\u6316";return!(e.some(r=>r?.name==="\u6E56\u6CCA")&&e.some(r=>r?.name==="\u5929\u7136\u6EAA\u6D41"))&&i.every(r=>Un(...r)>0)&&!e.some(r=>r?.name==="\u65E2\u6709\u6CB3\u9053")?"\u8ACB\u9078\u64C7\u5CB8\u4E0A\u6216\u53E6\u4E00\u689D\u6CB3\u9053":Zw(n,t,i)}function lh(n){return Wi(n)&&!nn(...n)}function Wi(n){return Un(...n)>0||y.works.some(t=>t.k==="river"&&Ot(n,t.pts).d<t.r*.52)}var Tc={dirt:["\u6CE5\u571F",420],concrete:["\u6C34\u6CE5",790],gravel:["\u788E\u77F3",590]},hh="dirt",Td={};function $w(n){if(Td[n])return Td[n];let t=document.createElement("canvas");t.width=256,t.height=512;let e=t.getContext("2d"),i=31,s=()=>(i=i*48271%2147483647)/2147483647;e.fillStyle={dirt:"#dea35f",concrete:"#c9c6bc",gravel:"#938a77"}[n],e.fillRect(0,0,256,512);for(let a=0;a<12500;a++)e.fillStyle=s()<.5?"#74442b28":"#fff5dc38",e.fillRect(s()*256,s()*512,s()*4+1,s()*2+1);if(n==="concrete"){for(let a=0;a<4;a++){let o=a*128;e.fillStyle="#736b62",e.fillRect(0,o,256,4),e.fillStyle="#f4ece0",e.fillRect(0,o+4,256,2)}for(let a of[12,241])e.fillStyle="#938c80",e.fillRect(a,0,3,512)}else for(let a=0;a<(n==="gravel"?1900:330);a++){let o=s()*256,c=s()*512,h=s()*3,l=n==="gravel"?2+s()*6:1+s()*3;for(let u of[2,0])e.fillStyle=u?"#57432f9a":["#b6a78b","#dbcfad","#837863","#e1c294","#a59e94"][a%5],e.beginPath(),e.ellipse(o,c+u,l,l*.68,h,0,Math.PI*2),e.fill()}let r=new er(t);return r.wrapT=$s,r.colorSpace=dn,r.anisotropy=4,Td[n]=r}function ta(n,t,e,i){let s=document.createElement("canvas");s.width=512,s.height=112;let r=s.getContext("2d");r.fillStyle="#103e36",r.fillRect(0,0,512,112),r.strokeStyle="#fbe1a7",r.lineWidth=6,r.strokeRect(4,4,504,104),r.fillStyle="#fff3cf",r.textAlign="center",r.font="bold 76px Microsoft JhengHei",r.fillText(e,256,82);let a=ve(n,new tr(i,i*.219),16777215,t,!0);a.material.map=new er(s),a.material.map.colorSpace=dn,a.userData.sign=!0}function Rs(n,t=0){let e=n.children.slice(t).filter(h=>!h.userData.vehicle&&h.isMesh&&h.material.isMeshStandardMaterial&&!h.material.map);if(!e.length)return;let i=[],s=[],r=[],a=[];for(let h of e){h.updateMatrix();let l=h.geometry.applyMatrix4(h.matrix),u=i.length/3,{position:f,normal:d}=l.attributes;for(let g=0;g<f.count;g++)i.push(f.getX(g),f.getY(g),f.getZ(g)),s.push(d.getX(g),d.getY(g),d.getZ(g)),r.push(h.material.color.r,h.material.color.g,h.material.color.b);for(let g=0;g<(l.index?.count??f.count);g++)a.push(u+(l.index?l.index.getX(g):g));n.remove(h),l.dispose(),h.material.dispose()}let o=new Qt;for(let[h,l]of[["position",i],["normal",s],["color",r]])o.setAttribute(h,new qt(l,3));o.setIndex(a);let c=ve(n,o,16777215,new it);return c.material.vertexColors=!0,c.material.roughness=.83,c}function Bg(n,t,e){let i=new Ke;Bt(i,new it(0,-.054,0),.015,.108,.015,3228498),Bt(i,new it(0,-.108,0),.2,.026,.18,e),Bt(i,new it(0,-.167,0),.178,.097,.158,10279660),Bt(i,new it(0,-.239,0),.2,.065,.18,e);for(let r of[-.087,.087])for(let a of[-.078,.078])Bt(i,new it(r,-.16,a),.013,.11,.013,2571592);let s=Rs(i);return s.position.copy(t),n.add(s),s}var Ce=0,_r=n=>(n.turn||0)*Math.PI/2;function In(n,[t,e],i=!1){let[s,r]=n.pts[0],a=_r(n)*(i?-1:1),o=Math.round(Math.cos(a)),c=Math.round(Math.sin(a));return[s+o*(t-s)+c*(e-r),r-c*(t-s)+o*(e-r)]}function Kw(n,t){let[e,i,s,r]=n.rect.map(m=>m/at),a=n.level,o=i-e,c=r-s,h=(e+i)/2,l=(s+r)/2,u=t===Te,f=u?16767592:12698556,d=a;for(let m=n.rect[0];m<=n.rect[1];m++)for(let p=n.rect[2];p<=n.rect[3];p++)d=Math.min(d,St(m/at,p/at,mn.attributes.position));d-=.025,Bt(t,new it(h,(d+a-.022)/2,l),o-.016,a-.022-d,c-.016,u?12883017:8620422),Bt(t,new it(h,a-.018,l),o,.014,c,u?14396752:6450024);let g=Math.round(o/.2),x=Math.round(c/.2);for(let m=0;m<g;m++)for(let p=0;p<x;p++){let S=new it(e+o*(m+.5)/g,a-.006,s+c*(p+.5)/x);Bt(t,S,o/g-.003,.012,c/x-.003,(m+p)%2||u?f:12106935)}}function jw(n,t){if(n.k==="slab")return Kw(n,t);let[e,i,s,r]=n.rect.map(S=>S/at),a=n.level,o=i-e,c=r-s,h=(e+i)/2,l=(s+r)/2,u=n.turn%2,f=t===Te?16761680:7749929,d=Math.round((u?o:c)/.085),g=(u?o:c)/d;for(let S=0;S<d;S++){let _=new it(u?e+(S+.5)*g:h,a-.018,u?l:s+(S+.5)*g);Bt(t,_,u?g-.003:o,.036,u?c:g-.003,t===Te?16767592:[14064217,12683088,13209170,13802083][S%4])}let x=Math.ceil(o/.43),m=Math.ceil(c/.43),p=[];for(let S=0;S<=x;S++){let _=e+.055+S*(o-.11)/x;Bt(t,new it(_,a-.062,l),.065,.055,c,f);for(let v=0;v<=m;v++){let A=s+.055+v*(c-.11)/m;S||Bt(t,new it(h,a-.061,A),o,.052,.065,f);let T=St(_,A,mn.attributes.position)-.045,E=new it(_,a-.055,A),I=new it(_,T,A);Bt(t,E.clone().lerp(I,.5),.065,E.y-T,.065,f),Bt(t,new it(_,T+.04,A),.104,.09,.104,7367008);for(let w of[v&&p.at(-1),S&&p.at(-m-1)]){if(!w)continue;let M=Math.max(T,w.foot)+.1;E.y-M<.22||(Rn(t,new it(_,M,A),w.top,.031,f),Rn(t,new it(w.top.x,M,w.top.z),E,.031,f))}p.push({top:E,foot:T})}}}var Qd=n=>It.sea?Lh(fr[n][4]):fr[n][4];function Qw(n,t,e){let i=t===Te?pt||Z==="demolish"?16730421:16768086:null,[s,r]=n.pts[0],a=e??St(s,r),o=_r(n),c=(p,S,_,v,A,T,E)=>{let[I,w]=In(n,[s+p,r+_]);Bt(t,new it(I,a+S,w),v,A,T,i||E,o)};c(0,.035,0,.4,.08,.4,9659199);for(let p of[-.156,.156])for(let S of[-.13,.13])c(p,.18,S,.028,.24,.028,7882281);if(c(0,.302,0,.42,.045,.36,1070944),c(0,.334,0,.36,.025,.28,2655617),c(0,.15,-.1,.28,.14,.07,15779461),c(0,.228,-.1,.31,.024,.1,7882281),!n.berth)return;let{q:h,lake:l}=n.berth,u=Qd(l),f=new it(s,a+.065,r),d=new it(h[0],u+.075,h[1]),g=f.clone().lerp(d,1-.17/f.distanceTo(d));g.y=d.y;let x=Math.ceil(f.distanceTo(g)/.065),m=Math.atan2(d.x-s,d.z-r);for(let p=1;p<=x;p++){let S=f.clone().lerp(g,p/x);if(Bt(t,S,.18,.036,f.distanceTo(g)/x+.003,i||(p%2?12552534:14066539),m),p%3===0||p===x)for(let _ of[-1,1]){let v=S.clone().add(new it(.091*_*Math.cos(m),-.067,-.091*_*Math.sin(m)));Bt(t,v,.026,.29,.026,i||6503985,m),v.y+=.15,Bt(t,v,.032,.02,.032,i||16767616,m)}}}function tS(n){let t=_e.children.length,e=(s,r,a,o,c,h,l)=>Bt(_e,new it(s,r,a),o,c,h,l);e(0,.022,0,.168,.065,.36,1263717),e(0,.061,0,.18,.026,.365,16760133),e(0,.093,-.012,.152,.048,.263,16774093),e(0,.146,-.012,.144,.066,.254,2380645);for(let s of[-.137,-.051,.035,.113])e(0,.147,s,.153,.074,.012,16774093);e(0,.188,-.012,.177,.025,.29,15291952),e(0,.223,-.08,.042,.05,.044,16774093),e(0,.251,-.08,.046,.012,.048,2309192);for(let s of[-1,1])for(let r of[-.1,.095])e(s*.085,.07,r,.015,.042,.05,15291952);let i=Rs(_e,t);i.userData.work=n,hp.set(n,i)}function eS(){for(let n of mi){let t=hp.get(n),{q:e,yaw:i}=s1(n);t.position.set(e[0],Qd(n.berth.lake)+.01,e[1]),t.rotation.y=i}}function Cd(n,t,e){if(Tn(n.k))return jw(n,t);if(!oe(n.k))return Rd(n,t);if(n.entry&&Ds(n.k)&&rt(n.entry,n.pts[0])>.001){let a=cn([n.entry,...qh(n,n.entry)]);for(let o of a)o.y=Rg(n,[o.x,o.z]);for(let o=1;o<a.length;o++){let c=a[o],h=a[o-1];if(!(rt([c.x,c.z],[h.x,h.z])<1e-6)){if(nn(...n.pts[0])||Math.abs(c.y-h.y)>.018){Bt(t,c.clone().lerp(h,.5).add(new it(0,.022,0)),.106,.038,c.distanceTo(h)+.004,13085304).lookAt(h.clone().add(new it(0,.022,0)));continue}Bt(t,c.clone().add(new it(0,.022,0)),.106,.038,.05,13085304,Math.atan2(c.x-h.x,c.z-h.z))}}}let i=t.children.length;if(n.k==="dock")return Qw(n,t,e);if(Rd(n,t,e),!n.turn)return;let s=an(n.pts[0]),r=new it(0,1,0);for(let a of t.children.slice(i))a.userData.vehicle||(a.position.sub(s).applyAxisAngle(r,_r(n)).add(s),a.rotateOnWorldAxis(r,_r(n)))}function nS(n,t,e,i){let s=t.clone();s.y-=.036,Bt(n,s,.23,.034,.042,7422760,i);for(let r of[-1,1]){let a=s.clone().addScaledVector(e,.078*r),o=je(a.x,a.z,mn.attributes.position)-.025,c=a.y-o;c<.018||(Bt(n,new it(a.x,o+c/2,a.z),.033,c,.033,6635563,i),c>.13&&Rn(n,a.clone().add(new it(0,-Math.min(.21,c*.8),0)),s.clone().addScaledVector(e,-r*.045),.021,11762500))}}function iS(n,t,e){let i=oo(n),s=[i[0],i.at(-1)];if(t===Te){let r=new Ts(new Qt().setFromPoints(s),new Hl({color:e,dashSize:.12,gapSize:.06,depthTest:!1,transparent:!0}));r.computeLineDistances(),r.renderOrder=35,t.add(r)}for(let[r,a]of s.entries()){let o=s[1-r].clone().sub(a);o.y=0,o.normalize();let c=new it(o.z,0,-o.x),h=Math.atan2(o.x,o.z),l=(d,g,x)=>a.clone().addScaledVector(c,d).addScaledVector(o,x).add(new it(0,g,0)),u=(d,g,x,m,p,S,_)=>Bt(t,l(d,g,x),m,p,S,e||_,h);u(0,.012,.02,.29,.034,.34,11440752),u(0,.084,-.041,.204,.12,.019,1515045);let f=ve(t,new Ja(.102,24),e||1515045,l(0,.135,-.05));f.rotation.y=h+Math.PI;for(let d of[-1,1])u(d*.125,.06,.068,.049,.17,.29,8682608),u(d*.126,.026,-.043,.069,.056,.093,12297601),u(d*.122,.132,-.084,.021,.036,.02,16762720);for(let d=0;d<12;d++){let g=d*Math.PI/12,x=(d+1)*Math.PI/12;u(.126*Math.cos((g+x)/2),.135+.126*Math.sin((g+x)/2),.07,.052,.034,.296,d%2?14205855:11379343).rotateZ((g+x)/2)}u(0,.252,-.075,.058,.047,.036,14863512),n.closed&&u(0,.089,-.093,.235,.036,.021,13192246)}}function Rd(n,t,e){let{k:i,pts:s}=n;if(!s.length)return;let r=t===Te?pt||Z==="demolish"?16730421:16768086:null;if(i==="street")return g1(s,t,r,n);if(i==="cable"){let l=r||(n.closed?7897983:14830633),u=s.map(f=>an(f,.68));for(let f of u){Bt(t,f.clone().add(new it(0,-.65,0)),.34,.085,.34,8746343);for(let d of[-1,1])Bt(t,f.clone().add(new it(.135*d,-.32,0)),.036,.64,.036,4282213);Bt(t,f.clone().add(new it(0,.033,0)),.39,.067,.31,l)}for(let f of gh.get(n)||[]){let d=cn(f).map(g=>g.add(new it(0,.032,0)));for(let g=1;g<d.length;g++)Rn(t,d[g-1],d[g],.09,13085304)}u.length===2&&(Rn(t,...u,.021,r||2504513),Bg(t,u[0].clone().lerp(u[1],t===Te?.5:0),l));return}if(oe(i)){let l=an(s[0]),u=8406316,f=16769195,d=1533785;e!=null&&(l.y=e);let g=(_,v,A)=>l.clone().add(new it(_,v,A)),x=(_,v,A,T,E,I,w)=>Bt(t,g(_,v,A),T,E,I,r||w);if(i==="parking"||i==="bus"||i==="center"){let _=i==="parking",v=i==="center",A=gp(i,Fi(n));if(x(0,.01,0,A,.13,mh,9997173),x(0,.079,0,A,.026,mh,v?14137733:6449514),v){for(let T=-1;T<=1;T++){let E=T===0?.55:.38,I=T*.364;x(I,.1+E/2,0,.36,E,.56,15517579);for(let w of[-1,1]){x(I+w*.147,.1+E/2,.3,.034,E,.037,u),x(I+w*.066,.268,.294,.109,.245,.03,3695208),x(I+w*.066,.29,.314,.11,.014,.015,16372631);let M=x(I,.189+E,w*.171,.42,.045,.414,T===0?1401175:3176040);M.rotation.x=w*.47;for(let P=-2;P<=2;P++)Rn(t,g(I+.09*P,E+.31,0),g(I+.09*P,E+.113,w*.365),.016,r||4294005)}x(I,E+.303,0,.453,.032,.05,1592392)}x(0,.508,.317,.51,.135,.056,u),ta(t,g(0,.508,.347),"\u904A\u5BA2\u4E2D\u5FC3",.5);for(let T=0;T<3;T++)x(0,.13-T*.017,.333+T*.067,.407,.031,.075,13153943);for(let T of[-.44,.44]){x(T,.137,.423,.255,.092,.082,u);for(let E=-2;E<=2;E++)ve(t,new nr(.044,0),E%2?16030539:8498494,g(T+E*.044,.192,.42))}for(let T of[-1,0,1]){let E=T*.364,I=T===0?.55:.38;for(let w=0;w<6;w++){let M=.55-w*.099;x(E,I+.112+w*.027,0,.351,.027,M,w%2?9853749:11627838)}for(let w of[-1,1])x(E+w*.145,.295,-.286,.03,.39,.028,u),x(E+w*.072,.314,-.294,.121,.172,.019,3430245),x(E+w*.072,.32,-.31,.009,.188,.018,f),x(E+w*.072,.29,-.311,.125,.012,.019,f);if(x(E,.418,-.31,.317,.034,.065,u),T){x(E,.414,.31,.31,.03,.062,u);for(let w of[-1,1])x(E+w*.068,.276,.313,.012,.264,.015,f),x(E+T*.183,.31,w*.135,.02,.185,.172,4088683),x(E+T*.2,.309,w*.135,.019,.014,.192,f),x(E+T*.2,.309,w*.135,.018,.204,.014,f)}}x(0,.411,.385,.453,.024,.186,2319963).rotation.x=.11;for(let T of[-1,1])x(T*.186,.265,.45,.024,.28,.025,u),x(T*.186,.167,.45,.041,.07,.042,8549225),x(T*.133,.369,.41,.029,.055,.031,16764790),Rn(t,g(T*.186,.321,.453),g(T*.11,.39,.453),.017,u),x(T*.02,.259,.32,.009,.05,.017,16768392),x(T*.084,.599,.286,.115,.079,.013,3169635);for(let T of[-.298,-.233])x(T,.183,.453,.012,.18,.018,u);x(-.266,.258,.453,.109,.091,.019,16777167),x(-.266,.309,.453,.137,.015,.054,d);for(let T=-1;T<=1;T++)x(-.266+T*.025,.257,.467,.022,.043,.009,T?6725492:4955297)}else if(_){let T=Fi(n)/4;for(let E=-T;E<=T;E++)for(let I of[-1,1])x(E*.197,.097,I*.334,.011,.007,.298,16774606);for(let E=0;E<Fi(n);E++){let I=[15108662,15722970,3770530,12930106,6386802,15589017][E%6],w=E%2,[M,P]=dp(n,E),D=-Math.sign(P),z=t.children.length,H=(N,X,nt,J,ct,dt,Tt)=>x(M+N,X,P+nt*D,J,ct,dt,Tt);H(0,.134,0,.131,.035,.246,2635844),H(0,.163,0,.138,.054,.248,I),H(0,.189,.08,.132,.012,.08,I),H(0,.202,-.012,.122,.049,w?.166:.134,2179928),H(0,.232,-.014,.123,.015,w?.159:.116,I),H(0,.213,w?.073:.057,.119,.05,.013,3696500).rotation.x=-D*.41,H(0,.154,.126,.064,.024,.007,1649203);for(let N of[-1,1]){H(N*.045,.172,.126,.035,.018,.009,16773044),H(N*.051,.17,-.126,.028,.02,.009,12333334),H(N*.072,.198,.045,.021,.013,.018,I),H(N*.061,.206,-.012,.007,.045,.009,I),w&&H(N*.045,.245,-.01,.008,.011,.139,3426133);for(let X of[-1,1])for(let[nt,J,ct]of[[.031,.063,1911345],[.016,.075,12764604]])ve(t,new Qn(nt,nt,nt>.02?.023:.005,10),ct,g(M+N*J,.123,P+X*.078)).rotation.z=Math.PI/2}t===_e&&tg(Rs(t,z),l,M,P,E,"parking",D<0?Math.PI:0)}for(let E=-T;E<T;E++)for(let I of[-1,1])x((E+.5)*.197,.105,I*.47,.12,.023,.027,14537129);x(.08-A/2,.251,.32,.024,.32,.023,u),ta(t,g(.08-A/2,.41,.34),"P "+Fi(n)+" \u683C",.34)}else{x(0,.111,-.23,1.1,.044,.39,12761253);for(let E of[-.32,.32])x(E,.288,-.28,.032,.304,.035,u);x(0,.447,-.25,.814,.046,.33,d),x(0,.204,-.202,.53,.042,.087,u),ta(t,g(0,.42,-.074),"\u516C\u8ECA\u7AD9",.37);let T=t.children.length;x(0,.222,.22,.726,.195,.205,15982229),x(0,.281,.22,.732,.085,.212,2377049),x(0,.343,.22,.733,.04,.218,16642245),x(0,.177,.22,.738,.04,.217,d);for(let E=-3;E<=3;E++)x(E*.103,.281,.327,.012,.093,.01,14539978);for(let E of[-1,1])for(let I of[-1,1])ve(t,new Qn(.06,.06,.036,12),2437691,g(E*.225,.147,.22+.099*I)).rotation.x=Math.PI/2;for(let E of[-1,1]){x(E*.374,.294,.341,.026,.039,.026,2177346);for(let I of[-1,1])ve(t,new Qn(.032,.032,.012,12),13683643,g(E*.225,.149,.22+I*.121)).rotation.x=Math.PI/2,x(E*.371,.22,.22+I*.068,.019,.026,.045,E>0?16774862:14108720)}x(0,.373,.22,.208,.041,.121,12174775);for(let E=-3;E<=3;E++)x(E*.024,.395,.22,.01,.008,.092,6518396);for(let E of[-1,1]){x(.306,.231,.22+E*.111,.085,.18,.012,1786184);for(let I of[-1,1])x(.306+.02*I,.24,.22+E*.119,.031,.136,.008,5342865);x(0,.208,.22+E*.111,.493,.013,.009,4557173),x(E*.371,.155,.22,.021,.033,.18,2507337)}if(x(.372,.313,.22,.01,.03,.109,15440702),t===_e){let E=Rs(t,T);tg(E,l,0,.22,0,"bus",Math.PI/2);let I=E.clone();I.userData.slot=1,t.add(I)}for(let E of[-1,1])x(E*.153,.293,-.302,.284,.215,.014,7576726),x(E*.21,.169,-.204,.023,.091,.06,u);x(0,.228,-.24,.533,.075,.017,u);for(let E=-5;E<=5;E++)x(.072*E,.474,-.25,.012,.012,.34,5217417);x(-.454,.291,-.096,.018,.337,.019,3296841),ve(t,new Qn(.059,.059,.018,12),15181891,g(-.454,.45,-.096)).rotation.x=Math.PI/2}return}let m=i==="lodge"?.61:i==="tap"?.24:.4;x(0,.022,0,m+.05,.115,m*.85,8680040);for(let _=0;_<3;_++)x(0,.021+_*.021,m*.47-_*.036,m*.51,.036,.075,12232585);if(i==="toilet"){x(0,.219,0,.39,.285,.31,f);for(let _ of[-1,1])x(_*.095,.193,.158,.145,.229,.014,_<0?2517638:d),x(_*.048,.19,.169,.014,.014,.012,16765048),x(_*.095,.265,.168,.076,.026,.01,12445422);x(0,.373,0,.46,.036,.39,d),ta(t,g(0,.346,.2),"\u5EC1\u6240 WC",.27);return}if(i==="tap"){x(0,.109,0,.23,.058,.16,13357494),x(0,.14,.014,.19,.012,.094,2603981),x(0,.195,-.064,.16,.18,.04,d),x(0,.228,-.02,.026,.028,.082,12242120),x(0,.183,.019,.009,.073,.009,6545919),x(0,.298,-.064,.22,.025,.085,u);for(let _ of[-1,1])x(.103*_,.151,.012,.019,.032,.14,15589564),x(.08*_,.191,-.085,.018,.213,.02,u),x(_*.053,.232,-.032,.026,.015,.038,6006445);x(0,.15,.085,.197,.028,.015,15062968),x(0,.249,-.015,.047,.012,.015,11617328);for(let _ of[-1,1])x(0,.326,-.064+.04*_,.273,.017,.101,d).rotation.x=_*.32;return}for(let _=0;_<8;_++)x(0,.086,(_-3.5)*m*.1,m,.017,m*.094,_%2?13470290:11893064);let p=i==="lodge"?.44:.36;for(let _ of[-1,1])for(let v of[-1,1])x(_*m*.43,p/2+.04,v*m*.32,.032,p-.065,.032,u),x(_*m*.43,.11,v*m*.32,.051,.06,.051,6843235);if(i==="hut"){for(let _ of[-1,1]){for(let v of[-1,1])Rn(t,g(_*.17,.261,v*.128),g(_*.086,.338,v*.128),.016,u),Rn(t,g(_*.17,.261,v*.128),g(_*.17,.338,v*.05),.016,u),Rn(t,g(_*.254,.371,v*.254),g(_*.039,.538,v*.039),.018,6728589);x(_*.172,.317,0,.02,.032,.329,u),x(0,.317,_*.132,.373,.031,.022,u),x(_*.144,.151,0,.069,.022,.222,u),x(_*.162,.128,0,.021,.08,.177,u),x(_*.17,.202,0,.024,.025,.25,u)}x(0,.2,0,.131,.024,.142,12546113),x(0,.14,0,.036,.116,.036,u);for(let _=0;_<5;_++){let v=.54-_*.083;ve(t,new Qn((v-.095)*.71,v*.71,.046,4),r||(_%2?d:2654575),g(0,p+_*.037,0)).rotation.y=Math.PI/4}ve(t,new ts(.028,8,6),r||15052882,g(0,.55,0));return}x(0,(p+.08)/2,0,m*.86,p-.08,m*.63,f);for(let _ of[-1,1])x(_*m*.247,p*.63,m*.33,m*.21,.123,.021,u),x(_*m*.247,p*.63,m*.35,m*.16,.086,.013,4285546),x(_*m*.247,p*.63,m*.365,.012,.091,.01,f);x(0,.19,m*.33,.089,.19,.023,u),x(.025,.18,m*.36,.012,.012,.017,15842898);let S=m*.22;for(let _ of[-1,1]){for(let v=0;v<5;v++)x(_*m*.433,.132+v*.057,0,.009,.01,m*.63,13076554),x(0,.132+v*.057,-m*.32,m*.85,.011,.01,13076554);x(_*m*.211,.249,-m*.343,m*.24,.121,.021,u),x(_*m*.211,.249,-m*.362,m*.19,.09,.012,3232090),x(_*m*.211,.249,-m*.38,.011,.097,.012,f),x(_*m*.447,.243,0,.029,.137,m*.31,u),x(_*m*.477,.243,0,.014,.101,m*.25,3628645),x(_*m*.49,.243,0,.012,.111,.013,f),x(_*m*.49,.24,0,.012,.012,m*.25,f);for(let v=0;v<5;v++)x(_*m*.43,p+S*(v+.49)/5,0,.015,S/5,m*.71*(1-v/5),v%2?u:11299133)}if(i==="lodge"){x(0,.118,.237,.537,.034,.107,12155974);for(let _ of[-1,1]){for(let v=0;v<5;v++)x(_*(.077+.044*v),.165,.282,.011,.077,.012,u);x(_*.165,.208,.282,.195,.021,.022,u);for(let v=0;v<3;v++){let A=ve(t,new Qn(.021,.021,.126,8),9985848,g(_*.276,.114+v*.038,-.091));A.rotation.x=Math.PI/2}}ta(t,g(0,.342,.232),"\u5C71 \u838A",.174)}else{for(let _=0;_<4;_++){let v=-.113+.067*_;x(v,.226,.224,.053,.019,.04,12154680);for(let A=0;A<2;A++)ve(t,new nr(.013,0),[16757799,15557163,8764473,16308826][_],g(v+(A-.5)*.027,.244,.229))}ta(t,g(0,.155,.224),"\u767B\u5C71\u88DC\u7D66",.247)}for(let _ of[-1,1]){let v=x(0,p+S*.5,_*m*.21,m*1.14,.035,m*.51,i==="shop"?12143405:3428452);v.rotation.x=_*.49;for(let A=-4;A<=4;A++)Rn(t,g(A*m*.128,p+S+.026,0),g(A*m*.128,p+.019,_*m*.43),.012,r||(i==="shop"?15174218:5863042))}if(x(0,p+S+.018,0,m*1.19,.04,.043,u),i==="shop"){for(let _=-3;_<=3;_++){let v=_%2?16770991:14832940;x(_*.05,.312,.188,.05,.021,.143,v).rotation.x=.22,x(_*.05,.28,.254,.05,.04,.012,v)}x(0,.146,.198,.35,.096,.046,u),x(0,.2,.19,.371,.018,.107,f);for(let _=0;_<5;_++)x(-.128+_*.05,.226,.2,.027,.035,.03,[11123013,15488813,16761912][_%3])}else{x(-.173,.545,-.087,.065,.242,.075,9982527),x(-.173,.667,-.087,.084,.032,.087,6307893),x(0,.34,.212,.174,.055,.034,u);for(let _ of[-1,1])x(_*.064,.283,.234,.024,.043,.026,16764503)}return}if(xr(i)&&t===Te)for(let l of s){let u=ve(t,new ir(n.r*.92,n.r,64),r,an(l,.12),!0);u.rotation.x=-Math.PI/2,u.material.depthTest=!1,u.renderOrder=6}if(xr(i)&&i!=="river")return;let a=oo(n);if(a.length<2)return;let o=r||(n.closed?5455169:i==="river"?2276834:Ft[i][4]);if(i==="tunnel")return iS(n,t,r);if(i==="path"&&t===_e){let l=[],u=[],f=[],d=[],g=0;for(let p=0;p<a.length;p++){p&&(g+=a[p].distanceTo(a[p-1]));let S=a[p],_=a[Math.min(p+1,a.length-1)].clone().sub(a[Math.max(0,p-1)]),v=new it(_.z,0,-_.x).normalize();for(let A=0;A<4;A++){let T=S.clone().addScaledVector(v,[-.08,-.055,.055,.08][A]*(1+.055*Math.sin(p*.62)));T.y=(n.deck?Math.max(S.y,St(T.x,T.z)):St(T.x,T.z))+(A===0||A===3?.012:.028);let E=l.push(T)-1;d.push(A/3,g/.31),new ut(n.closed?5455169:A===0||A===3?9859921:16777215).multiplyScalar(.94+.06*Math.sin(p)).toArray(f,E*3),p&&A&&u.push(E-5,E-4,E,E-5,E,E-1)}if(p%5===2&&!n.deck){let A=S.clone().addScaledVector(v,p%2?.068:-.068);A.y=St(A.x,A.z)+.029,ve(t,new nr(.016,0),12166535,A).scale.set(1.4,.64,1)}if(p%31===8&&!n.deck){let A=S.clone().addScaledVector(v,.121);A.y=St(A.x,A.z),Bt(t,A.clone().add(new it(0,.086,0)),.02,.18,.02,7750187),Bt(t,A.clone().add(new it(0,.155,0)),.127,.044,.024,10180136),Bt(t,A.clone().add(new it(0,.155,.013)),.064,.009,.007,16769444)}}let x=new Qt().setFromPoints(l);x.setIndex(u),x.setAttribute("color",new qt(f,3)),x.setAttribute("uv",new qt(d,2));let m=ve(t,x,16777215,new it,!0);m.material.vertexColors=!0,m.material.side=Ue,m.material.map=$w(n.paving||"dirt");return}if(i==="river"&&t===_e)return;if(i==="river"&&n.heights){let l=[],u=[],f=[];for(let x=0;x<a.length;x++){let m=a[x],p=[m.x,m.z],S=Lh(zh(n,p)),_=a[Math.min(x+1,a.length-1)].clone().sub(a[Math.max(x-1,0)]),v=new it(_.z,0,-_.x).normalize();for(let A=-1;A<=1;A++){let T=m.clone().addScaledVector(v,A*n.r*.45);T.y=S;let E=l.push(T)-1;new ut(r||(A===0?2268348:8643279)).toArray(f,E*3),x&&A>-1&&u.push(E-4,E-3,E,E-4,E,E-1)}}let d=new Qt().setFromPoints(l);d.setIndex(u),d.setAttribute("color",new qt(f,3));let g=ve(t,d,16777215,new it,!0);g.material.vertexColors=!0,g.material.side=Ue,g.material.depthTest=!1,g.renderOrder=5;return}let c=[];if(i==="board")for(let l=1;l<s.length-1;l++){let u=s[l-1],f=s[l],d=s[l+1];((f[0]-u[0])*(d[0]-f[0])+(f[1]-u[1])*(d[1]-f[1]))/(rt(u,f)*rt(f,d))>.95||(c.push(f),Bt(t,new it(f[0],n.deck[l]+.006,f[1]),.2,.042,.2,r||11497533,Math.atan2(f[0]-u[0],f[1]-u[1])))}let h=a.map(l=>l.clone().add(new it(0,i==="river"?.024:n.planks?.0075:n.landings?.0075+.0375*kg(n,[l.x,l.z]):.045,0)));if(i==="path"||i==="river"||t===Te&&i!=="board"){let l=ve(t,new Vl(new Za(h),h.length*2,i==="river"?n.r*.45:.055,6,!1),o,new it,!0);if(i==="river"){let u=l.geometry.attributes.position,f=l.geometry.parameters.path;for(let d=0;d<u.count;d++){let g=f.getPointAt(Math.floor(d/7)/(h.length*2));u.setY(d,g.y+(u.getY(d)-g.y)*.07)}}return}for(let l=1;l<h.length;l++){let u=h[l-1],f=h[l],d=u.clone().lerp(f,.5),g=Math.atan2(f.x-u.x,f.z-u.z),x=new it(Math.cos(g),0,-Math.sin(g));if(i==="stone")Bt(t,d,.17+Math.sin(l)*.008,Math.abs(f.y-u.y)+.05,.055,n.closed?o:[11775904,14077366,11053212][l%3],g),l%3===1&&Bt(t,d.clone().addScaledVector(x,.097),.025,.066,.049,8683623,g);else if(i==="ladder"){Bt(t,d,.17,.025,.027,n.closed?o:l%2?13668946:12547383,g);for(let m of[-.068,.068])Rn(t,u.clone().addScaledVector(x,m),f.clone().addScaledVector(x,m),.024,n.closed?o:7423014)}else{let m=Math.hypot(f.x-u.x,f.z-u.z),p=Math.abs(f.y-u.y),S=i==="board"&&p>m*.600001,_=Bt(t,d,.2,S?p+.036:.041,S?m+.003:n.landings||n.planks?u.distanceTo(f)+.001:.048,r||(n.closed?o:l%2?13932120:12155202),g);if(S?_.position.y-=p/2:(n.landings||n.planks)&&_.lookAt(f),i==="board"&&(l%5===1||l===h.length-1)&&nS(t,u,x,g),i==="board"&&c.some(v=>rt(v,[d.x,d.z])<.113)||i==="board"&&y.works.some(v=>v!==n&&be(v.k)&&v.k!=="cable"&&v.pts.some(A=>rt(A,[d.x,d.z])<.135&&Ot(A,s).d<.001&&Math.abs(lr(n,A)-lr(v,A))<.001))||i==="bridge"&&(n.landings?.some((v,A)=>v&&rt(s[A],[d.x,d.z])<.13)||y.works.some(v=>v!==n&&be(v.k)&&v.k!=="cable"&&v.pts.some(A=>Ot(A,s).d<.001&&Math.abs(lr(n,A)-lr(v,A))<.001&&rt(A,[d.x,d.z])<(v.k==="street"?.29:.13)))))continue;if(l%8===1&&i==="bridge")for(let v of[-.093,.093]){let A=u.clone().addScaledVector(x,v);Bt(t,A.clone().add(new it(0,.089,0)),.032,.193,.033,11223078,g),Bt(t,A.clone().add(new it(0,.188,0)),.04,.025,.04,16764284,g)}for(let v of[-.093,.093]){let A=x.clone().multiplyScalar(v).add(new it(0,.107,0));Rn(t,u.clone().add(A),f.clone().add(A),.019,i==="bridge"?12206119:6766882),l%4===1&&Bt(t,u.clone().addScaledVector(A,.99).add(new it(0,-.05,0)),.017,.12,.017,6766882)}if(i==="bridge"&&l%12===1){let v=u.y-St(u.x,u.z,mn.attributes.position);v>0&&Bt(t,u.clone().add(new it(0,-v/2,0)),.072,v,.072,7427397)}}}}var or=[],va=[],yr=0;function lr(n,t){if(!n||n.k==="cable"||n.k==="bridge"&&n.pts.some((i,s)=>rt(t,i)<1e-4&&n.deck?.[s]==null)||n.k!=="bridge"&&!n.deck||n.deck&&y.works.some(i=>i.k==="bridge"&&!i.closed&&i.pts.some((s,r)=>i.deck?.[r]==null&&rt(t,s)<1e-4)))return 0;let e=fn(n,t)-St(...t);return Math.abs(e)<.001?0:e}function zg(n){let t=(s,r,a)=>{if([s,r].some(c=>c.kind==="tunnel"&&rt(a,c.a)>.001&&rt(a,c.b)>.001))return!1;if(!s.bridge&&!r.bridge)return!0;let o=c=>c.work||y.works[c.id];return Math.abs(lr(o(s),a)-lr(o(r),a))<.001},e=(s,r)=>s[0]*r[1]-s[1]*r[0],i=(s,r)=>[s[0]-r[0],s[1]-r[1]];for(let s=0;s<n.length;s++){let r=n[s],a=i(r.b,r.a);for(let o of n.slice(s+1)){let c=i(o.b,o.a),h=e(a,c);if(Math.abs(h)<1e-8){for(let[d,g]of[[r,o],[o,r]])if(d.kind!=="cable")for(let x of[g.a,g.b]){let m=Ot(x,[d.a,d.b]);m.d<1e-4&&t(d,g,x)&&d.ts.push(m.t)}continue}let l=i(o.a,r.a),u=e(l,c)/h,f=e(l,a)/h;u<-1e-6||u>1.000001||f<-1e-6||f>1.000001||(r.bridge||o.bridge)&&u>1e-6&&u<1-1e-6&&f>1e-6&&f<1-1e-6||r.kind==="cable"&&u>1e-6&&u<1-1e-6||o.kind==="cable"&&f>1e-6&&f<1-1e-6||t(r,o,[r.a[0]+u*a[0],r.a[1]+u*a[1]])&&(r.ts.push(u),o.ts.push(f))}}}function sS(){sh=null,or=[];let n=(a,o)=>{let c=lr(o,a),h=or.find(l=>rt(l.p,a)<.001&&Math.abs(l.layer-c)<.001);return h||(h={p:a,layer:c,links:[],cost:1/0},or.push(h)),h},t=n(Oe),e=[];gh.clear(),pr.clear(),yr=0;for(let[a,o]of y.works.entries())be(o.k)&&!o.closed&&(un(o.k)&&(yr+=Dn(o).km),o.pts.slice(1).forEach((c,h)=>e.push({id:a,a:o.pts[h],b:c,ts:[0,1],kind:o.k,bridge:ro(o.k)})));let i=y.works.findIndex(a=>a.k==="center");if(i>=0){let a=Ot(Oe,Xn).q;e.push({id:i,a:Oe,b:a,ts:[0,1]}),Xn.slice(1).forEach((o,c)=>e.push({id:i,a:Xn[c],b:o,ts:[0,1]}))}i>=0&&e.push({id:i,a:y.works[i].pts[0],b:Oe,ts:[0,1]});for(let a of y.works)if(a.k==="cable"&&!a.closed){let o=[];for(let c of a.pts){if(e.some(d=>d.kind!=="cable"&&Ot(c,[d.a,d.b]).d<.001))continue;let[h,l]=c,u=[h-.17,h+.17,l-.17,l+.17].map(d=>d*at),f=xh({pts:[c],rect:u},!0);!f||rt(c,f.q)<.001||(e.push({id:f.id,a:c,b:f.q,ts:[0,1],kind:"path"}),o.push([c,f.q]))}gh.set(a,o)}zg(e);function s(){or=[t],t.links=[],t.cost=0;for(let{id:o,a:c,b:h,ts:l}of e){let u;for(let f of l.sort((d,g)=>d-g)){let d=n(c.map((g,x)=>g+(h[x]-g)*f),y.works[o]);if(u&&d!==u){let g=y.works[o].k==="cable"?rt(d.p,u.p)*.28:rt(d.p,u.p)+Math.abs(fn(y.works[o],d.p)-fn(y.works[o],u.p))*3;u.links.push({n:d,cost:g,id:o}),d.links.push({n:u,cost:g,id:o})}u=d}}t.cost=0;let a=[t];for(;a.length;){let o=a.shift();for(let{n:c,cost:h,id:l}of o.links)c.cost>o.cost+h&&(c.cost=o.cost+h,c.prev=o,c.id=l,a.push(c))}}s(),pr.clear();for(let a of or)if(Number.isFinite(a.cost))for(let o of a.links)pr.add(y.works[o.id]);let r=!1;for(let a of y.works)if(Ds(a.k)){let o=xh(a);if(y1(a,o),!o)continue;for(let c of e)if(c.id===o.id){let h=Ot(o.q,[c.a,c.b]);h.d<1e-4&&h.t>0&&h.t<1&&(c.ts.push(h.t),r=!0)}}r&&s(),va=or.filter(a=>a.prev).sort((a,o)=>a.cost-o.cost),ph.clear(),ea.clear();for(let a of y.works)if(Ds(a.k)&&gn(a)){ph.add(a);let{id:o}=br.get(a);ea.has(o)||ea.set(o,[]),ea.get(o).push(a)}}var oc=[];function Vg(n){for(;oc.length<n;){let t=oc.length,e=new Ke,i=[15098665,2188921,13845843,4683593,15642677,4678822][t%6],s=[2317162,13198893,4536156,13322546][t%4],r=[15908744,15314553,13077086][t%3],a=2307657,o=(l,u,f,d,g,x,m)=>Bt(e,new it(l,u,f),d,g,x,m),c=(l,u,f,d,g,x)=>ve(e,new Qn(d,d*.91,g,10),x,new it(l,u,f));o(0,.079,0,.046,.058,.038,i),o(0,.06,0,.048,.009,.04,a),o(0,.084,-.028,.054,.063,.032,s),o(0,.08,-.047,.04,.029,.014,2506315),o(0,.111,-.033,.054,.009,.035,13410901),c(0,.112,0,.019,.012,15255927);for(let l of[-1,1])o(l*.016,.086,.021,.007,.043,.005,s),o(l*.027,.077,-.032,.009,.027,.016,7915461);ve(e,new ts(.026,10,7),r,new it(0,.135,.002)),o(0,.138,-.015,.042,.029,.019,4467491),o(0,.137,.025,.042,.009,.006,a);let h=t%3===1?15307298:16768927;c(0,.151,.002,t%2?.03:.037,.006,h),c(0,.16,0,.025,.017,h),c(0,.155,0,.026,.005,s),t%2&&o(0,.15,.023,.044,.005,.026,h),Rs(e),e.userData.limbs=[];for(let l of[-1,1]){let u=new Ke,f=new Ke;u.position.set(l*.013,.055,0),f.position.set(l*.029,.1,.001),Bt(u,new it(0,-.023,0),.018,.046,.02,a),Bt(u,new it(0,-.047,.005),.021,.016,.034,5519403),Bt(u,new it(0,-.054,.005),.022,.005,.034,1778989),Bt(f,new it(0,-.016,0),.016,.036,.022,i),Rn(f,new it(0,-.03,0),new it(0,-.045,.017),.012,r),l===1&&t%2&&(Rn(f,new it(0,-.031,.022),new it(.005,-.093,-.008),.004,14932663),Bt(f,new it(0,-.04,.018),.008,.02,.009,a)),Rs(f),Rs(u),e.add(f,u),e.userData.limbs.push({arm:f,leg:u,side:l})}Ve.add(e),oc.push(e)}}var Ec=()=>y.people.filter(n=>n.trip&&!n.finished&&(n.ticketed!==!1||y.phase==="closing")).length,rS=["\u6625","\u590F","\u79CB","\u51AC"],oS=["\u6674\u6717","\u591A\u96F2","\u96E8\u5929","\u5C71\u9727","\u964D\u96EA"],aS=["\u2600","\u2601","\u2602","\u224B","\u2744"],qr={cover:{value:0},season:{value:0},sunlight:{value:1}},$0="",Is=!0,K0=-10;function Hg(){let n=y.season<0?Math.floor((y.day-1)/4)%4:y.season,t=y.phase==="build"?y.preview:y.hour,e=[[0,2,3,1],[0,1,2,0],[0,3,1,0],[4,4,3,4]][n][(y.day-1)%4];return{season:n,time:t,weather:y.weather<0?e:y.weather}}function to(n,t){let e=n.material;e.userData.climate||(e.userData.climate=t,e.customProgramCacheKey=()=>t,e.onBeforeCompile=i=>{Object.assign(i.uniforms,qr),i.vertexShader=`varying vec3 geoWorld;varying float upFace;
`+i.vertexShader.replace("#include <project_vertex>",`
   vec4 geoPoint=vec4(transformed,1.);
   #ifdef USE_INSTANCING
     geoPoint=instanceMatrix*geoPoint;
   #endif
   geoWorld=(modelMatrix*geoPoint).xyz;
   upFace=(mat3(modelMatrix)*normal).y;
   #include <project_vertex>`),i.fragmentShader=`uniform float cover;uniform float season;uniform float sunlight;varying vec3 geoWorld;varying float upFace;
`+i.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float n=0.5+0.25*sin(geoWorld.x*7.4+geoWorld.z*5.)+0.25*cos(geoWorld.z*4.1-geoWorld.x*3.);
   vec3 c=diffuseColor.rgb;
   ${t==="leaves"||t==="garden"?`
    if(c.g>c.r*0.79||season>=1.){
     if(season==0.) c=mix(c,vec3(.20,.58,.063),.25);
     if(season==1.) c=mix(c,vec3(.02,.30,.071),.52);
     if(season==2.) c=mix(vec3(.44,.031,.011),vec3(.98,.31,.018),n);
     if(season==3.) c=mix(c,vec3(.19,.15,.096),.64);
    }`:""}
   ${t==="terrain"?`
    if(c.g>c.r*.85){
     if(season==1.) c*=vec3(.67,.91,.84);
     if(season==2.) c=mix(c,vec3(.68,.36,.074),.39);
     if(season==3.) c=mix(c,vec3(.32,.36,.32),.54);
    }`:""}
   float snow=smoothstep(.03,.51,cover*(.86+min(geoWorld.y,4.)*.17)+n*.13-.13);
   float facing=smoothstep(.03,.62,upFace+snow*.23);
   ${t==="terrain"?"facing=1.;":""}
   diffuseColor.rgb=mix(c,vec3(.80,.91,.99),snow*facing*.96);
  `)},e.needsUpdate=!0)}to(Fs,"terrain");ua.forEach(n=>to(n,"leaves"));to(xa,"pine");to(Uh,"rock");function cS(){for(let n of Mr.children)to(n,n.userData.kind.startsWith("canopy")?"garden":"pine");for(let n of _e.children)n.material.isMeshStandardMaterial&&to(n,"structure");Is=!0}var uh=new Ke;Ve.add(uh);var fh=document.createElement("canvas");fh.width=fh.height=96;var tp=fh.getContext("2d"),Vh=tp.createRadialGradient(48,48,1,48,48,47);Vh.addColorStop(0,"#fffee8");Vh.addColorStop(.17,"#ffd484be");Vh.addColorStop(1,"#ffac4000");tp.fillStyle=Vh;tp.fillRect(0,0,96,96);var Gg=new er(fh);Gg.colorSpace=dn;function lS(){uh.clear();for(let n of y.works)if(oe(n.k)){let t=new Xa(new Ho({map:Gg,transparent:!0,depthWrite:!1,blending:xl}));t.position.copy(an(n.pts[0],n.k==="center"?.31:.29)),t.material.opacity=.63,t.position.x+=Math.sin(_r(n))*.23,t.position.z+=Math.cos(_r(n))*(n.k==="center"?.39:.23),t.scale.setScalar(n.k==="center"?1.1:.64),uh.add(t)}}var ep=new Qt,Wg=new Float32Array(1500*3),np=new Qt,Id=new Float32Array(1500*6),j0=Array.from({length:1500},()=>[Ae(),Ae(),Ae(),Ae()]);ep.setAttribute("position",new hn(Wg,3));np.setAttribute("position",new hn(Id,3));var Wr=new Nl(ep,new Ya({color:16777215,size:3.25,sizeAttenuation:!1,transparent:!0,opacity:.85,depthWrite:!1})),ac=new Ul(np,new Qi({color:12182271,transparent:!0,opacity:.53,depthWrite:!1}));Wr.frustumCulled=ac.frustumCulled=!1;Ve.add(Wr,ac);function hS(n,t){if(Wr.visible=t===4,ac.visible=t===2,!ac.visible&&!Wr.visible)return;let e=new it(Math.cos(Be),0,-Math.sin(Be)),i=new it(-Math.sin(Be)*Math.sin(en),Math.cos(en),-Math.cos(Be)*Math.sin(en)),s=n*.001;for(let r=0;r<j0.length;r++){let[a,o,c,h]=j0[r],l=(a-.5)*ne*1.3+(Wr.visible?.006*ne*Math.sin(s+h*37):0),u=((o+s*(ac.visible?.82:.075)*(1+h))%1-.5)*ne*innerHeight/innerWidth*1.4,f=Nn.clone().addScaledVector(e,l).addScaledVector(i,-u);f.y+=(c-.15)*Math.min(4,ne*.29),Wr.visible?f.toArray(Wg,r*3):(f.toArray(Id,r*6),f.addScaledVector(i,-ne*.012).addScaledVector(e,-ne*.002).toArray(Id,r*6+3))}(Wr.visible?ep:np).attributes.position.needsUpdate=!0,Sn=!0}function uS(n,t){let{season:e,time:i,weather:s}=Hg(),r=y.phase==="build"||!si,a=s===4?.047:e===3?-.0025:s===2?-.089:-.046;r&&(y.snow=Ie(y.snow+t*a*(y.phase==="build"?1:rp()),0,1));let o=Math.round(y.snow*100)/100;qr.cover.value!==o&&(qr.cover.value=o,Sn=!0,Is=!0);let c=[e,Math.floor(i*12),s].join(",");if($0!==c||Is){$0=c,Is=!1,Sn=!0;let h=(i-6)*Math.PI/12,l=ue(Math.sin(h),-.17,.39),u=1-ue(Math.abs(Math.sin(h)),0,.46),f=s===0?1:s===1?.66:s===3?.28:.42;qr.sunlight.value=l,qr.season.value=e,Wn.position.set(16-38*Math.cos(h),Math.max(8,33*Math.sin(h)),28),Wn.color.set(16773852).lerp(new ut(16751444),u),Wn.intensity=(.17+l*2.35)*f,nh.intensity=1.05+l*.62,nh.color.set(8495057).lerp(new ut(16776170),l).lerp(new ut(16760728),u*.25),nh.groundColor.set(4216189).lerp(new ut(10398655),l);let d=new ut(1321286).lerp(new ut(s===0?12838619:10862542),l).lerp(new ut(15772530),u*.6);document.body.style.background="radial-gradient(ellipse at 55% 45%,#"+d.getHexString()+",#"+d.clone().multiplyScalar(.57).getHexString()+")",Ve.fog=new Il(d,s===3?58:s===4?66:78,s===3?99:s===4?116:153),uh.visible=l<.62;for(let g of _e.children)g.material.isMeshBasicMaterial&&!g.userData.sign&&(g.userData.baseColor??=g.material.color.clone(),g.material.color.copy(g.userData.baseColor).multiplyScalar(.32+.68*l));jr.material.color.setScalar(.21+.79*l);for(let g of rs)g.material.color.setScalar(.23+.77*l);jr.visible=ne<32&&o<.35,$d.forEach(g=>g.visible=ne<35&&o<.23&&e!==3),Math.abs(i-K0)>.55&&(Gn.shadowMap.needsUpdate=!0,K0=i),k("climate").textContent=aS[s]+" "+rS[e]+"\u5B63 "+oS[s]+(o?" \xB7 \u7A4D\u96EA "+Math.round(o*100)+"%":""),k("clockLabel").textContent="\u65E5\u7167 "+String(Math.floor(i)).padStart(2,"0")+":"+String(Math.floor(i%1*60)).padStart(2,"0"),k("clock").value=i}hS(n,s)}var ip=k("globe"),Hh=k("mapTools");function Ac(n){Hh.hidden=!n,ip.setAttribute("aria-expanded",String(n)),n&&Cc(!1)}ip.onclick=()=>Ac(Hh.hidden);document.addEventListener("pointerdown",n=>{!Hh.hidden&&!k("mapNav").contains(n.target)&&Ac(!1)});var Gh=k("mapHelpToggle");function Cc(n){n&&Ac(!1),k("mapTips").hidden=!n,Gh.setAttribute("aria-expanded",String(n))}Gh.onclick=()=>Cc(k("mapTips").hidden);document.addEventListener("pointerdown",n=>{!k("mapTips").hidden&&!k("mapHelp").contains(n.target)&&Cc(!1)});var Wh=k("parkBar"),sp=[...Wh.querySelectorAll(":scope > button[aria-controls]")];function _a(n){for(let t of sp){let e=k(t.getAttribute("aria-controls"));e.hidden=t.id!==n,t.setAttribute("aria-expanded",String(!e.hidden))}n==="report"&&kn()}for(let n of sp)n.onclick=()=>_a(n.getAttribute("aria-expanded")==="true"?null:n.id);Wh.addEventListener("click",n=>{n.target.closest("#gameMenu button")&&_a(null)},!0);document.addEventListener("pointerdown",n=>{!k("gameMenu").hidden&&!Wh.contains(n.target)&&_a(null)});k("season").onchange=()=>{y.season=+k("season").value,Is=!0};k("weather").onchange=()=>{y.weather=+k("weather").value,Is=!0};k("clock").oninput=()=>{y.phase==="build"&&(y.preview=+k("clock").value),Is=!0};var Xg={1:8,3:16,8:24};function oa(){return y.phase==="open"&&(y.hour>=18||y.hour<6)}function rp(){return oa()?Xg[Cs]:Cs}function Xh(){let n=k("speed"),t=rp(),e=(oa()?"\u263E":"")+t+"\xD7";n.textContent!==e&&(n.textContent=e),n.title=oa()?"\u591C\u9593\u81EA\u52D5\u52A0\u901F\uFF0C06:00 \u6062\u5FA9 "+Cs+"\xD7":"18:00 \u81EA\u52D5\u52A0\u901F\u81F3 "+Xg[Cs]+"\xD7",n.setAttribute("aria-label","\u5207\u63DB\u901F\u5EA6\uFF0C\u76EE\u524D"+(oa()?"\u591C\u9593":"\u65E5\u9593")+t+"\u500D")}var Os=()=>y.phase==="build"||y.phase==="open";function op(){cr=0,la=!1,Ma(!1),Sn=!0;let n=y.phase==="build",t=y.phase==="closing";y.preview??=10,y.snow??=0,y.weather??=-1,y.season??=-1,k("clock").disabled=!n,k("season").value=y.season,k("weather").value=y.weather,Is=!0,k("phase").textContent=n?"\u958B\u653E\u71DF\u904B":t?"\u6E05\u5712\u4E2D":"\u505C\u6B62\u5165\u5712",k("phase").disabled=t,k("pause").hidden=k("speed").hidden=n||t,k("pause").textContent=si?"\u7E7C\u7E8C":"\u66AB\u505C",wr=null,k("construct").disabled=t,k("report").textContent=n?"\u5DE5\u7A0B\u7E3D\u89BD":"\u71DF\u904B\u65E5\u5831",document.body.dataset.phase=y.phase,BS(),Us("look",n),kn()}function qg(){y.hour>=6&&(y.income>0||y.daily?.entries||y.clearTime>0)&&l1(),y.hour=6,fS()}function fS(){for(let n of mi)delete n.sail;Sn=!0,y.people=[],y.rides=[],y.clearTime=0,y.phase="build",Rc(),si=!1,op(),te("\u5DF2\u5168\u6578\u96E2\u5712\uFF0C\u5712\u5340\u5DF2\u9589\u5712\u3002")}k("phase").onclick=()=>{if(y.phase==="build"){if(mt.length||wr?.draft.length)return Oi&&k("construct").click(),Ma(!1),te("\u8ACB\u5148\u78BA\u8A8D\u65BD\u5DE5\u6216\u6E05\u9664\u8349\u7A3F\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");if(!Kg(!1).length)return te("\u8ACB\u5F9E\u904A\u5BA2\u4E2D\u5FC3\u63A5\u901A\u53EF\u901A\u884C\u7684\u6B65\u9053\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");if(!Hi().transit)return te("\u8ACB\u5728\u300C\u670D\u52D9\u300D\u9078\u64C7\u300C\u505C\u8ECA\u4F4D\u300D\u6216\u300C\u516C\u8ECA\u300D\u4E26\u5B8C\u6210\u65BD\u5DE5\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");y.phase="open",si=!1,ap()}else if(y.phase==="open"){if((mt.length||wr?.draft.length)&&!confirm("\u505C\u6B62\u5165\u5712\u6703\u6E05\u9664\u5C1A\u672A\u65BD\u5DE5\u7684\u8349\u7A3F\uFF0C\u8981\u7E7C\u7E8C\u55CE\uFF1F"))return;y.phase="closing",si=!1;for(let n of y.people)if(n.trip&&!n.finished){if(n.visit?.stage==="pickup")continue;yS(n),n.forced=!n.returning&&!n.sleep,n.sleep=!1,n.rest=0,n.start=0,n.returning=!0,n.early=n.early||n.forced,n.reason="\u9589\u5712\u8FD4\u7A0B"}for(let n of y.rides||[])!n.pickup&&n.at>ls()&&(n.cancelled=!0);if(!Ec()&&!Jg()){qg();return}}op()};function eo(){return y.daily??={entries:0,sales:0,beds:0,rests:0,drinks:0,rated:0,points:0,thirst:0,tired:0,late:0,full:0}}var dS={dock:6,center:12,hut:4,tap:2,toilet:4,shop:8,lodge:6},dh=n=>n.k==="parking"?Fi(n):n.k==="bus"?12:dS[n.k],sh;function Hi(){if(sh)return sh;let n={},t=0;for(let i of y.works)!dh(i)||!gn(i)||(ze(i.k)&&(t+=vh(i)),n[i.k]=(n[i.k]||0)+dh(i));let e=Object.values(n).reduce((i,s)=>i+s,0);return sh={counts:n,transit:t,facilityLimit:e,total:Math.min(t,e)}}function Yg(){return Math.round(Hi().total*Ie(.8+((y.reputation??75)-75)*.01,.15,1.15))}function Zg(n){return Math.min(Yg(),Math.max(0,Hi().total-n))}function pS(n){if(n.forced)return;let t=eo(),e=n.completed??n.used.length,i=Math.min(20,Math.round((n.wait||0)*30)),s=(n.water<20?8:0)+(n.energy<20?8:0),r=Ie((n.early?48:82)+Math.min(15,e*5)-i-s,0,100);t.points+=r,t.rated++,n.rating=r,n.issue&&t[n.issue]++}function ap(){if(y.phase!=="open")return;Ui=-1;let n=y.people.filter(t=>t.trip&&!t.finished);y.people=n.slice(),n.forEach((t,e)=>{t.id=e,t.start=6,t.sleep&&(t.wake=!0,t.sleep=!1,t.returning=!0,t.energy=100,t.water=100,t.reason="\u4F4F\u5BBF\u5F8C\u8FD4\u7A0B")}),y.clearTime=0,y.rides=(y.rides||[]).filter(t=>!t.cancelled&&(t.end>ls()||t.key&&n.some(e=>e.ride===t.key))),$g(Zg(n.length)),Vg(y.people.length)}var ls=()=>y.day*24+y.hour+(y.clearTime||0),no=n=>n.ride&&y.rides?.find(t=>t.key===n.ride),Jg=()=>y.rides?.some(n=>!n.cancelled&&n.at<=ls()&&(!n.end||n.end>ls()));function $g(n){let t=[];for(let[i,s]of y.works.entries()){if(!ze(s.k)||!gn(s))continue;let r=s.k==="bus",a=r?4:Fi(s);for(let o=0;o<a;o++)!r&&y.rides.some(c=>c.site===i&&c.slot===o&&!c.end)||t.push({site:i,slot:r?0:o,bus:r,time:6.62+(r?.24+o*1.62:o*5.4/a)})}t.sort((i,s)=>i.time-s.time);let e=Math.max(6.45,y.hour+.46);for(let i of t){if(n<=0||(i.time=Math.max(e+.14,i.time),e=i.time,e>=16.9))break;i.key=y.day+"-"+i.site+"-"+i.time,i.at=y.day*24+i.time,i.bus&&(i.leave=i.at+.18,i.end=i.leave+.57),y.rides.push(i);let s=Math.min(n,i.bus?6:2);for(let r=0;r<s;r++){let a=y.people.length;y.people.push({id:a,ride:i.key,seat:r,family:a%2===0,start:i.time+r*.019,energy:100,water:100,reason:i.bus?"\u642D\u4E58\u516C\u8ECA":"\u642D\u4E58\u6C7D\u8ECA",used:[]})}n-=s}}function Pd(n){y.cash+=n,y.income+=n}function Kg(n){return va.filter(t=>t.cost<=(n?7:24)&&!y.works.some(e=>["center","parking","bus"].includes(e.k)&&rt(e.pts[0],t.p)<.01)&&(t.links.some(e=>un(y.works[e.id]?.k))||t.links.some(e=>ea.get(e.id)?.some(i=>rt(i.entry,t.p)<.001))))}var ph=new Set,ea=new Map,jg=(n,t)=>ph.has(n)&&(rt(n.pts[0],t)<.39||n.entry&&rt(n.entry,t)<.135),aa={dock:[6,.12,"\u6E21\u8F2A\u5019\u8239"],center:[3,.09,"\u8CFC\u7968"],parking:[4,.09,"\u505C\u8ECA\u4E0B\u8ECA"],bus:[6,.08,"\u63A5\u99C1\u4E0B\u8ECA"],hut:[4,.32,"\u6DBC\u4EAD\u4F11\u606F"],toilet:[2,.09,"\u4F7F\u7528\u5EC1\u6240"],tap:[1,.095,"\u88DC\u5145\u98F2\u6C34"],shop:[2,.17,"\u9078\u8CFC\u88DC\u7D66"],lodge:[6,.12,"\u8FA6\u7406\u5165\u4F4F"]};function Qg(n){let t=y.people.filter(e=>!e.finished&&e.visit&&y.works[e.visit.id]===n);return{serving:t.filter(e=>["inside","stay","seat"].includes(e.visit.stage)),queue:t.filter(e=>e.visit.stage==="queue").sort((e,i)=>e.visit.order-i.visit.order)}}function io(n){return In(n,cp(n))}function cp(n){let[t,e]=n.pts[0];return[t,e+({shop:.29,tap:.15,toilet:.23,hut:.22,lodge:.32,center:.54,parking:0,bus:0}[n.k]||0)]}function mS(n,t){return In(n,gS(n,t))}function gS(n,t){let[e,i]=n.pts[0];return n.k==="hut"?[e+(t%2?.144:-.144),i+(t>1?.068:-.068)]:n.k==="shop"?[e+(t?.077:-.077),i+.225]:n.k==="toilet"?[e+(t?.092:-.092),i+.06]:n.k==="tap"?[e,i+.1]:n.k==="center"?[e+(t-1)*.078,i+.18]:[e,i+.06]}function qh(n,t){let e=n.accessEdge||t,[i,s]=In(n,e,!0),[r,a]=n.pts[0],o=cp(n),c=gi(n).map(x=>In(n,x,!0)),h=Math.min(...c.map(x=>x[0])),l=Math.max(...c.map(x=>x[0])),u=Math.max(...c.map(x=>x[1])),f=Math.min(...c.map(x=>x[1])),d=i<r?h:l,g=[e];return s<o[1]-.001&&(s<=f+.001&&g.push(In(n,[d,f])),g.push(In(n,[d,u]))),g.push(In(n,[r,u]),io(n)),g.filter((x,m)=>rt(x,m?g[m-1]:t)>1e-5)}function lp(n,t,e){let i=y.works[t],s=i.k,[r,a]=i.pts[0],o=io(i),c=n.visit={id:t,q:e.slice(),stage:"approach",route:[],walk:0,wait:0};s==="center"?(no(n)?c.route.push(...i1(no(n),n.seat)):Math.abs(e[0]-r)>.6&&c.route.push([e[0],a+.58]),c.route.push(o)):s==="bus"||s==="parking"?(c.stage="inside",c.left=aa[s][1],c.slot=n.id%aa[s][0]):c.route=qh(i,i.entry||e),c.back=[e.slice(),...c.route.map(h=>h.slice())].reverse(),n.reason=s==="parking"||s==="bus"?aa[s][2]:"\u524D\u5F80"+Ft[s][0]}function t1(n,t){let e=y.works.findIndex(i=>i.k==="center");e>=0?lp(n,e,t):(delete n.visit,e1(n))}function e1(n){n.ticketed||(n.ticketed=!0,eo().entries++,Pd(25))}function n1(n,t){let e=y.works[n.site],[i,s]=e.pts[0];if(n.bus)return In(e,[i+.25-t*.085,s+.063]);let[r,a]=dp(e,n.slot);return In(e,[i+r+(t?.037:-.037),s+Math.sign(a)*.135])}function xS(n){let t=no(n);if(t)return lp(n,t.site,n1(t,n.seat));t1(n,io(y.works.find(e=>e.k==="center")))}function vS(n){let t=no(n);if(!t){n.finished=!0;return}let e=io(y.works.find(i=>i.k==="center"));n.visit={id:t.site,q:Oe.slice(),stage:"pickup",walk:0,route:[e,...i1(t,n.seat).reverse(),n1(t,n.seat)]},n.reason=t.bus?"\u6B65\u884C\u81F3\u516C\u8ECA\u5019\u8ECA\u8655":"\u6B65\u884C\u8FD4\u56DE\u505C\u8ECA\u4F4D"}function i1(n,t){let e=io(y.works.find(a=>a.k==="center")),{line:i,i:s}=pp(y.works[n.site]),r=Ot(e,Zr);for(let a=s;a>r.i;a--)i.push(Zr[a]);for(let a=s+1;a<=r.i;a++)i.push(Zr[a]);return i.push(r.q),i.some(a=>Sc(a))?i:i.map(([a,o])=>[a-.17,o-.19])}function _S(){let n=ls();for(let t of y.rides||[])t.cancelled||t.at>n||t.bus||t.released||!y.people.filter(i=>i.ride===t.key).every(i=>i.finished)||(t.released=!0,t.leave=n+.06,t.end=t.leave+.57)}function hr(n){let t=n.visit,e=y.works[t.id],i=e.k;t.stage="out",t.route=i==="center"?[[Oe[0],Oe[1]+.08],Oe]:t.back.map(s=>s.slice()),n.reason="\u96E2\u958B"+Ft[i][0]}function yS(n){let t=n.visit;if(!t||t.stage==="out"||t.stage==="inside"&&y.works[t.id].k==="dock")return;let e=y.works[t.id].k;if(!n.ticketed&&["parking","bus","center"].includes(e)){n.finished=!0,delete n.visit;return}e==="dock"&&t.stage==="seat"&&t.back.unshift(y.works[t.id].pts[0]),t.stage==="approach"&&(t.back=t.back.slice(t.route.length)),hr(n)}var fa=y0(It),mi=[],hp=new WeakMap;function up(n){return mi.filter(t=>t!==n&&t.berth.lake===n.berth.lake)}function fp(n){return n.entry&&va.find(t=>rt(t.p,n.entry)<.001&&t.links.some(e=>e.id===br.get(n)?.id))}function s1(n){let t=n.sail;if(!t)return{q:n.berth.q,yaw:Math.atan2(n.berth.q[0]-n.pts[0][0],n.berth.q[1]-n.pts[0][1])};let e=t.km>t.length,i=M0(t.path,e?2*t.length-t.km:t.km);return e&&(i.yaw+=Math.PI),i}function Q0(n,t,e){let i=n.visit;if(n.completed=(n.completed||0)+1,n.energy=Math.min(100,n.energy+15),e){let r=fp(e);if(!r)return;for(n.trip=[];r.prev;)n.trip.unshift({a:r.prev.p,b:r.p,id:r.id}),r=r.prev;n.edge=n.trip.length-1,n.f=1,n.returning=!0,i.id=y.works.indexOf(e),n.used.push(i.id),i.back=[e.entry,...qh(e,e.entry)].reverse()}let s=e||t;hr(n),i.q=s.berth.q,i.route.unshift(s.pts[0]),n.reason=e?"\u62B5\u9054\u5C0D\u5CB8\uFF0C\u6CBF\u6B65\u9053\u8FD4\u7A0B":It.sea?"\u89C0\u6D77\u7D50\u675F\uFF0C\u4E0B\u8239":"\u904A\u6E56\u7D50\u675F\uFF0C\u4E0B\u8239"}function MS(n){for(let t of mi){let e=y.works.indexOf(t),i=y.people.filter(r=>!r.finished&&r.visit?.id===e&&r.visit.stage==="inside");if(!t.sail){if(!i.length||y.people.some(h=>!h.finished&&h.visit?.id===e&&h.visit.stage==="seat")||(i[0].visit.left-=n)>0&&i.length<aa.dock[0])continue;let r=up(t),a=r.length?r[(t.trips||0)%r.length]:null,o=a&&fa.route(t.berth,a.berth)||fa.route(t.berth);if(!o){for(let h of i)hr(h);continue}let c=o.slice(1).reduce((h,l,u)=>h+rt(o[u],l),0);t.sail={path:o,length:c,km:0,to:a&&rt(o.at(-1),a.berth.q)<.001?a.pts[0]:null},t.trips=(t.trips||0)+1,t.served=(t.served||0)+i.length;for(let h of i)h.cruised=!0,h.reason=t.sail.to?"\u642D\u6E21\u8F2A\u524D\u5F80\u5C0D\u5CB8":It.sea?"\u642D\u6E21\u8F2A\u89C0\u6D77":"\u642D\u6E21\u8F2A\u904A\u6E56"}let s=t.sail;if(s.pause>0){s.pause-=n;continue}if(s.km+=n*12,s.to&&!s.arrived&&s.km>=s.length){s.km=s.length,s.arrived=!0,s.pause=.1;let r=mi.find(a=>rt(a.pts[0],s.to)<.001);for(let a of i)r&&fp(r)&&y.phase==="open"?Q0(a,t,r):a.reason="\u505C\u9760\u5C0D\u5CB8\uFF0C\u96A8\u8239\u8FD4\u56DE"}if(s.km>=s.length*(s.to?2:1)){for(let r of i)Q0(r,t);delete t.sail}else{let{q:r}=s1(t);for(let a of i)a.visit.stage==="inside"&&(a.visit.q=r,s.arrived&&(a.reason="\u642D\u6E21\u8F2A\u8FD4\u822A"))}}}function bS(n,t){let e=n.visit,i=y.works[e.id],s=i.k,[r,a,o]=aa[s],c=()=>{if(!e.route.length)return!0;let l=e.q,u=e.route[0],f=rt(l,u),d=Math.min(f,t*(n.family?2.2:3));return f>1e-5&&(e.yaw=Math.atan2(u[0]-l[0],u[1]-l[1]),e.walk+=d),d>=f?(e.q=e.route.shift(),!e.route.length):(e.q=l.map((g,x)=>g+(u[x]-g)*d/f),!1)};if(e.stage==="pickup"){if(!c())return;let l=no(n);if(l?.bus&&!n.boardAt){let u=ls(),f=y.rides.find(d=>d.pickup&&d.site===l.site&&d.leave>u&&d.load<6);if(!f){let g=Math.max(u,...y.rides.filter(x=>x.pickup&&x.site===l.site).map(x=>x.end))+.57;for(let x of y.rides)!x.cancelled&&x.bus&&!x.pickup&&x.site===l.site&&Math.abs(x.at-g)<.59&&(g=x.at+.59);f={site:l.site,slot:1,bus:!0,pickup:!0,at:g,leave:g+.16,end:g+.73,load:0},y.rides.push(f)}n.boardAt=f.at,f.load++,n.reason="\u7B49\u5019\u56DE\u7A0B\u516C\u8ECA"}if(n.boardAt>ls())return;n.finished=!0,n.reason="\u5DF2\u642D\u8ECA\u96E2\u5712",delete n.visit;return}if(e.stage==="out"){c()&&(delete n.visit,n.reason=n.returning?"\u8FD4\u7A0B":"\u4E0A\u5C71");return}if(e.stage==="approach"){if(!c())return;e.stage="queue",y.queueSerial=(y.queueSerial||0)+1,e.order=y.queueSerial}if(e.stage==="queue"){let{serving:l,queue:u}=Qg(i),f=u.indexOf(n);if(s==="lodge"&&l.length>=r){n.returning=!0,n.early=!0,n.issue="full",hr(n),n.reason="\u5C71\u838A\u6EFF\u5E8A\u6298\u8FD4";return}if(s==="shop"&&!i.stock){hr(n),n.reason="\u88DC\u7D66\u552E\u7F44";return}if(i.sail||f>0||l.length>=r||s==="shop"&&l.length>=i.stock){e.wait+=t,n.wait=(n.wait||0)+t,y.wait+=t;let[d,g]=cp(i);e.route=[In(i,[d+(f%4-.5)*.076,g+.06+.07*Math.floor(f/4)])],c(),n.reason="\u6392\u968A \xB7 "+Ft[s][0]+" \u7B2C "+(f+1)+" \u4F4D",e.wait>=.5&&s!=="center"&&(hr(n),n.reason="\u7B49\u5019\u904E\u4E45\uFF0C\u7E7C\u7E8C\u884C\u7A0B");return}for(e.slot=0;l.some(d=>d.visit.slot===e.slot);)e.slot++;e.stage="seat",e.route=s==="dock"?[i.pts[0],i.berth.q]:[mS(i,e.slot)],n.reason=s==="dock"?"\u6CBF\u68E7\u6A4B\u767B\u8239":"\u9032\u5165"+Ft[s][0]}if(e.stage==="seat"){if(!c())return;e.stage="inside",e.left=a,n.reason=o}if(e.stage!=="inside"||s==="dock"||(e.left-=t,e.left>0))return;let h=eo();if(i.served=(i.served||0)+1,s==="parking"||s==="bus"){t1(n,e.q);return}if(Ds(s)&&(n.completed=(n.completed||0)+1),s==="center"&&(e1(n),i.takings=(i.takings||0)+25),s==="hut"&&(h.rests++,n.energy=Math.min(100,n.energy+35)),s==="tap"&&(h.drinks++,n.water=100),s==="shop"&&i.stock>0&&(i.stock--,h.sales++,Pd(40),i.takings=(i.takings||0)+40,n.water=100,n.energy=Math.min(100,n.energy+20)),s==="lodge"){n.sleep=!0,n.bed=e.id,n.reason="\u5C71\u838A\u904E\u591C",e.stage="stay",h.beds++,Pd(180),i.takings=(i.takings||0)+180;return}hr(n)}function wS(n,t,e){for(let i of ea.get(t.id)||[]){let s=y.works.indexOf(i),r=i.k;if(!(!i.entry||rt(e,i.entry)>.099||n.used.includes(s)||Ot(i.entry,[t.a,t.b]).d>.01)&&!(n.trek&&!n.returning&&(r==="dock"||r==="lodge"))&&!(r==="dock"&&(n.cruised||i.sail))&&!(r==="toilet"&&n.used.some(a=>y.works[a]?.k==="toilet"))&&!(r==="lodge"&&(n.family||n.returning||!(y.hour>=12||n.energy<50||n.edge===n.trip.length-1)))&&!(r==="hut"&&n.energy>=85||r==="tap"&&n.water>=90||r==="shop"&&(!i.stock||n.water>=90)))return n.completed??=0,n.used.push(s),lp(n,s,e),rt(e,i.entry)>.001&&(n.visit.route.unshift(i.entry),n.visit.back.splice(-1,0,i.entry)),!0}return!1}var r1=5.6,o1=30;function SS(n){if(n.family||n.id%4!==1||y.hour>=11)return;let t=Math.min(o1,(14-y.hour-1.65)*r1),e=[];for(let[d,g]of y.works.entries()){if(g.k!=="tunnel"||g.closed||!pr.has(g))continue;let x=or.filter(_=>_.links.some(v=>v.id===d)).sort((_,v)=>_.cost-v.cost)[0];if(!x)continue;let m=x.links.find(_=>_.id===d),p=x.cost+m.cost;if(p>t)continue;let S=y.people.filter(_=>_.trip?.some(v=>v.id===d)).length;e.push({id:d,start:x,exit:m.n,cost:p,count:S})}if(!e.length)return;let{id:i,start:s,exit:r,cost:a}=e.sort((d,g)=>d.count-g.count||d.cost-g.cost)[0],o=[{a:s.p,b:r.p,id:i}];for(let d=s;d.prev;d=d.prev)o.unshift({a:d.prev.p,b:d.p,id:d.id});let c=r,h=0,l=[r],u=new Set;for(;l.length;){let d=l.pop(),g=d.cost-r.cost;if(g+a>t||u.has(d))continue;u.add(d);let x=g+([...ph].some(m=>m.k==="hut"&&jg(m,d.p))?10:0);x>h&&(c=d,h=x);for(let m of d.links)m.n.prev===d&&m.n!==s&&m.n.id===m.id&&l.push(m.n)}let f=[];for(let d=c;d!==r;d=d.prev)f.unshift({a:d.prev.p,b:d.p,id:d.id});return o.concat(f)}function TS(n){let t=y.works.indexOf(n),e=y.people.filter(o=>!o.finished&&o.trip?.some(c=>c.id===t)),i=e.filter(o=>!o.visit&&o.trip[o.edge]?.id===t&&o.f>0&&o.f<1).length,s=or.filter(o=>o.links.some(c=>c.id===t)),r=Math.min(...s.map(o=>o.cost+o.links.find(c=>c.id===t).cost)),a=n.closed?"\u5DF2\u5C01\u9589":pr.has(n)?"\u5DF2\u9023\u63A5\u767B\u5C71\u53E3":"\u672A\u9023\u63A5\u767B\u5C71\u53E3";return'<div class="board">'+xn("\u6B65\u884C\u96A7\u9053 \xB7 "+Dn(n).km.toFixed(2)+" km")+ce("\u901A\u884C\u72C0\u614B",a)+ni([["\u6D1E\u5167\u904A\u5BA2",i+" \u4EBA"],["\u4ECA\u65E5\u901A\u904E",(n.crossings||0)+" \u4EBA\u6B21"]])+ce("\u884C\u7A0B\u542B\u6B64\u96A7\u9053",e.length+" \u4EBA")+Ns(pr.has(n)?r>o1?"\u8DEF\u7A0B\u8207\u722C\u5347\u8D85\u51FA\u9577\u7A0B\u884C\u7A0B\u7BC4\u570D\uFF0C\u53EF\u7E2E\u77ED\u9032\u5C71\u8DEF\u7DDA\u6216\u7528\u7E9C\u8ECA\u63A5\u99C1\u3002":"\u53BB\u7A0B\u8207\u8FD4\u7A0B\u5404\u8A08\u4E00\u6B21\u3002\u9032\u5165\u5C71\u9AD4\u5F8C\uFF0C\u904A\u5BA2\u6703\u5728\u53E6\u4E00\u7AEF\u6D1E\u53E3\u73FE\u8EAB\u3002":"\u8ACB\u78BA\u8A8D\u6D1E\u53E3\u662F\u5426\u63A5\u4E0A\u958B\u653E\u4E2D\u7684\u6B65\u9053\u3002")+'<button id="backLive">\u8FD4\u56DE</button></div>'}function ES(n){if(y.phase!=="open")return;let t=Kg(n.family);if(!t.length){n.reason="\u7121\u5408\u9069\u901A\u8DEF",n.finished=!0;return}let e=t[Math.floor((.55+.44*(n.id*7%13)/12)*t.length)];if(!n.family&&n.id%3===1){let s=t.filter(r=>y.works.some(a=>a.k==="lodge"&&jg(a,r.p)));s.length&&(e=s.at(-1))}if(n.id%3===0){let s=mi.map(fp).filter(r=>r&&r.cost<=(n.family?7:24));s.length&&(e=s[Math.floor(n.id/3)%s.length])}let i=SS(n);if(i)n.trip=i,n.trek=!0;else for(n.trip=[];e.prev;)n.trip.unshift({a:e.prev.p,b:e.p,id:e.id}),e=e.prev;n.edge=0,n.f=0,n.reason="\u524D\u5F80\u767B\u5C71\u53E3",n.ticketed=!1,xS(n)}function a1(n){if(n.visit)return n.visit.q;let t=n.trip[n.edge];return t.a.map((e,i)=>e+(t.b[i]-e)*n.f)}function c1(n){if(y.phase==="build")return;let t=y.phase==="closing";t?y.clearTime=(y.clearTime||0)+n:y.hour+=n,MS(n);for(let e of y.people){if(e.finished||e.sleep||!e.trip&&e.start>y.hour||!t&&e.wake&&y.hour<6||(e.wake&&e.visit?.stage==="stay"&&hr(e),e.wake=!1,!t&&!e.trip&&y.hour>=6&&y.hour<17&&ES(e),!e.trip))continue;if(e.visit){bS(e,n);continue}if(e.rest>0){e.rest-=n;continue}let i=e.trip[e.edge],s=a1(e),r=e.trek?r1:e.family?2.3:3.6,a=y.works[i.id].k==="cable";if(a&&(r=12,e.reason="\u642D\u4E58\u7E9C\u8ECA"),!a&&!t&&wS(e,i,s))continue;let o=y.works[i.id].k==="tunnel",c=e.trek&&e.edge===e.trip.length-1&&rt(s,i.b)<=.1;!a&&!c&&!(o&&e.f>0)&&!e.returning&&(y.hour>=14||e.energy<48||e.water<48)&&(e.returning=!0,e.early=!0,e.issue=y.hour>=14?"late":e.energy<48?"tired":"thirst",e.reason=y.hour>=14?"\u65E5\u7167\u4E0D\u8DB3\u6298\u8FD4":e.energy<48?"\u9AD4\u529B\u4E0D\u8DB3\u6298\u8FD4":"\u7F3A\u6C34\u6298\u8FD4"),!a&&!e.early&&(e.reason=y.works[i.id].k==="tunnel"?"\u7A7F\u8D8A\u96A7\u9053":e.returning?"\u8FD4\u7A0B":"\u4E0A\u5C71");let h=rt(i.a,i.b),l=a?0:Math.abs(fn(y.works[i.id],i.b)-fn(y.works[i.id],i.a))/h,u=Math.min(r*n/(1+l*3),h*(e.returning?e.f:1-e.f));if(e.f=Ie(e.f+(e.returning?-1:1)*u/h,0,1),a||(e.energy=Math.max(0,e.energy-u*(e.trek?1.7:e.family?10:5)*(1+l*3))),a||(e.water=Math.max(0,e.water-u*(e.trek?1.7:e.family?8:5))),o&&u>0&&(e.returning?e.f<1e-5:e.f>.99999)){let f=y.works[i.id];f.crossings=(f.crossings||0)+1}!e.returning&&e.f>.99999?e.edge===e.trip.length-1?e.returning=!0:(e.edge++,e.f=0):e.returning&&e.f<1e-5&&(e.edge===0?(pS(e),e.reason="\u5DF2\u4E0B\u5C71",vS(e),e.early?y.back++:y.done++):(e.edge--,e.f=1))}if(_S(),t&&!Ec()&&!Jg()){qg();return}y.hour>=24&&(l1(),ap())}function l1(){let n=Math.round(yr*8+y.works.filter(i=>oe(i.k)).length*35+y.works.reduce((i,s)=>i+(s.k==="shop"?(20-s.stock)*14:0),0)),t=eo(),e=Ec();t.rated&&(y.reputation=.55*(y.reputation??75)+.45*t.points/t.rated),y.cash-=n,y.lastReport={day:y.day,income:y.income,spent:y.spent,upkeep:n,net:y.income-y.spent-n,done:y.done,back:y.back,sleep:y.people.filter(i=>i.sleep).length,wait:Math.round(y.wait*60),demand:Yg(),limit:Zg(e),daily:{...t},reputation:Math.round(y.reputation??75)},y.last="",nT(y.lastReport),y.daily=null;for(let i of y.works)i.k==="tunnel"&&(i.crossings=0),i.k==="shop"&&(i.stock=20),oe(i.k)&&(i.served=0,i.takings=0);y.day++,y.hour=y.phase==="closing"?6:0,y.income=y.spent=y.done=y.back=y.wait=0}var h1=[];function dp(n,t){return[(Math.floor(t/2)+.5-Fi(n)/4)*.197,t%2?.33:-.33]}function tg(n,t,e,i,s,r,a){n.geometry.translate(-t.x-e,-t.y,-t.z-i),n.geometry.rotateY(-a),n.userData={slot:s,vehicle:r},n.visible=!1}function AS(n,t){let e=n.pts[0],i=n.k==="bus",[s,r]=i?[0,.22]:dp(n,t),a=In(n,[e[0]+s,e[1]+r]),o=pp(n),c=Zr.slice(o.i+1).reverse().concat(o.line.reverse());return i?c.push(In(n,[e[0]+s+.43,e[1]+r])):c.push(e,In(n,[e[0]+s,e[1]])),c.push(a),{route:cn(c).map(h=>(h.y=f1([h.x,h.z]),h)),stop:a,yaw:_r(n)+(i?-Math.PI/2:r<0?Math.PI:0)}}function CS(){let n=ls();for(let t of h1){let{work:e,slot:i}=t.userData,s=y.phase!=="build"&&y.rides?.find(_=>!_.cancelled&&y.works[_.site]===e&&_.slot===i&&n>=_.at-.57&&(!_.end||n<_.end));if(t.visible=!!s,!s)continue;let{route:r,stop:a,yaw:o}=t.userData.path??=AS(e,i),c=n>=s.leave,h=Ie(c?(s.end-n)/.57:1-(s.at-n)/.57,0,1),l=h*(r.length-1),u=Math.min(r.length-2,Math.floor(l)),f=r[u].clone().lerp(r[u+1],l-u),d=r[Math.min(r.length-1,u+3)].clone().sub(r[Math.max(0,u-2)]),g=Math.atan2(d.x,d.z),x=(c?-1:1)*(f.y>St(f.x,f.z)+.045?0:.112)*(1-ue(h,.69,.9));f.x+=Math.cos(g)*x,f.z-=Math.sin(g)*x;let m=rt([f.x,f.z],a);f.y=Math.max(f.y,St(f.x,f.z))-.067*ue(m,.17,.66),t.position.copy(f);let p=g+(c?Math.PI:0),S=Math.atan2(Math.sin(p-o),Math.cos(p-o));t.rotation.y=o+S*(1-ue(h,.87,1)),t.rotation.x=(c?1:-1)*Math.atan2(d.y,Math.hypot(d.x,d.z))*(1-ue(h,.88,1))}}function Rc(){eS(),CS(),Vg(y.people.length),oc.forEach((n,t)=>{let e=y.people[t];if(n.userData.car&&(n.userData.car.visible=!1),n.visible=y.phase!=="build"&&!!e?.trip&&!e.finished&&!e.sleep,!n.visible)return;let i=e.trip[e.edge],s=a1(e);if(e.visit?.stage==="inside"&&y.works[e.visit.id].k==="dock"){n.visible=!1,n.position.copy(hp.get(y.works[e.visit.id]).position);return}if(!e.visit&&y.works[i.id].k==="cable"){let d=n.userData.car??=Bg(Ve,new it,16756008);d.position.copy(an(i.a,.68)).lerp(an(i.b,.68),e.f),d.visible=!0,n.visible=!1,n.position.copy(d.position);return}n.position.copy(an(s,.107)),(y.works[i.id].k==="bridge"||y.works[i.id].deck)&&(n.position.y=fn(y.works[i.id],s)+(y.works[i.id].k==="bridge"?.033+.047*kg(y.works[i.id],s):.05));let r=e.returning?-1:1;n.rotation.y=Math.atan2(i.b[0]-i.a[0],i.b[1]-i.a[1])+(r<0?Math.PI:0);let a=e.visit,o=a&&y.works[a.id],c=a&&["inside","queue","stay"].includes(a.stage),h=c&&o.k==="hut"&&a.stage==="inside";a&&(n.rotation.y=c?_r(o)+(h?(a.slot%2?-1:1)*Math.PI/2:Math.PI):a.yaw||0);let l=c||e.rest>0?0:Math.sin((a?a.walk:e.f*rt(i.a,i.b))*65)*.48;for(let{arm:d,leg:g,side:x}of n.userData.limbs)g.rotation.x=h?-1.34:l*x,d.rotation.x=h?-.76:c&&o.k==="tap"?-1.2:-l*x-.13;let u=Ie(ne/10,.56,1.18)*(e.family?.94:1);n.scale.setScalar(u);let f=y.works[i.id].k;if(f==="tunnel"&&!a&&Math.min(rt(s,i.a),rt(s,i.b))>.08&&(n.visible=!1),f==="path"&&(n.position.y=fn(y.works[i.id],s)+.033),a){let d=o.pts[0],g=St(...d),x=rt(s,d);if(n.position.y=(o.k==="center"||a.stage==="pickup"?f1(s):Rg(o,s))+.047,["center","parking","bus"].includes(o.k)&&x<(o.r||.8)?n.position.y=g+.1:x<(o.k==="lodge"?.32:o.k==="tap"?.15:.24)&&(n.position.y=g+.097),o.k==="dock"&&(a.stage==="seat"||a.stage==="out")){let m=Ot(s,[d,o.berth.q]);m.d<.001&&(n.position.y=g+.09+(Qd(o.berth.lake)-g)*Math.min(1,m.t*1.25))}h&&(n.position.y=g+.166-.054*u),(a.stage==="stay"||a.stage==="inside"&&["center","lodge","toilet"].includes(o.k))&&(n.visible=!1)}n.position.y+=Math.abs(l)*.009*u})}function u1(n,t=!1){let e={d:1/0};return y.works.forEach((i,s)=>{if(!(t?be(i.k):un(i.k))||!t&&i.closed)return;let r=Ot(n,i.pts);i.k==="tunnel"&&Ni(n,i)>.19||r.d<e.d&&(e={...r,id:s,o:i})}),e}var Xn=Zr.slice(1),os=[],Gi=[];function eg(n,t,e,i,s=!0){let r=[e.x,e.z];if(n.some(a=>Ot(a,t).d<.001&&rt(a,r)<i*2.5))return!0;if(!s)return!1;for(let a=1;a<n.length;a++){let o=n[a-1],c=n[a],h=c[0]-o[0],l=c[1]-o[1];for(let u=1;u<t.length;u++){let f=t[u-1],d=t[u],g=d[0]-f[0],x=d[1]-f[1],m=h*x-l*g;if(Math.abs(m)<1e-8)continue;let p=((f[0]-o[0])*x-(f[1]-o[1])*g)/m,S=((f[0]-o[0])*l-(f[1]-o[1])*h)/m;if(!(p<0||p>1||S<0||S>1)&&rt(r,[o[0]+p*h,o[1]+p*l])<i*2.5)return!0}}return!1}function kd(n,t,e=0){let i=[n.x,n.z];return nn(...i)||!Wi(i)&&!(e&&Un(...i,e)>0)?!1:!t.deck||n.y<=Math.max(St(...i),Un(...i))+.02||!t.pts.some((s,r)=>t.deck[r]!=null&&Sc(s)&&rt(s,i)<=.15)}function ca(n){let t=Ot(n,os).d;for(let e of y.works)e.k==="street"&&(t=Math.min(t,Ot(n,e.pts).d));return t}function Yh(n=null,t=null){let e=y.works.filter(u=>u!==n&&!u.closed&&(u.k==="street"||u.k==="bridge"));t&&e.push(t);let i=[];for(let u of[{k:"street",pts:Xn},...e])u.pts.slice(1).forEach((f,d)=>i.push({work:u,i:d,a:u.pts[d],b:f,ts:[0,1],kind:u.k,bridge:u.k==="bridge"}));zg(i);let s=[],r=new Map(e.map(u=>[u,[]])),a=(u,f)=>{let d=lr(f,u),g=s.find(x=>rt(x.p,u)<1e-4&&Math.abs(x.layer-d)<.001);return g||(g={p:u,layer:d,cost:1/0,links:[]},s.push(g)),g},o=[];for(let{work:u,a:f,b:d,i:g,ts:x}of i){let m,p=r.get(u);for(let S of x.sort((_,v)=>_-v)){let _=a(f.map((v,A)=>v+(d[A]-v)*S),u);if(p?p.push({node:_,at:g+S}):o.at(-1)?.node!==_&&o.push({node:_,i:g+1}),p&&m&&m!==_){let v=rt(m.p,_.p);m.links.push({n:_,d:v}),_.links.push({n:m,d:v})}m=_}}let c=0,h=[];for(let u=o.length-1;u>=0;u--){let{node:f,i:d}=o[u];u+1<o.length&&(c+=rt(f.p,o[u+1].node.p)),c<f.cost&&(f.cost=c,f.exit=d,h.push(f))}for(let u=0;u<h.length;u++){let f=h[u];for(let{n:d,d:g}of f.links)f.cost+g<d.cost-1e-8&&(d.cost=f.cost+g,d.next=f,h.push(d))}let l=[];for(let[u,f]of r)f.some(d=>Number.isFinite(d.node.cost))&&l.push({work:u,pts:u.pts,list:f});return l}function f1(n){let t=b1(n,!0);return t.street&&t.d<.001?fn(t.street.work,n)+(t.street.work.k==="bridge"?.05:0):St(...n)}function pp(n){let t=ao(n)||b1(n.pts[0]),e=t.edge?[t.edge,t.q]:[t.q];if(!t.street)return{line:e,i:t.i};let i=1/0,s;for(let r of t.street.list){if(r.at<t.i-1e-7||r.at>t.i+1+1e-7)continue;let a=rt(t.q,r.node.p)+r.node.cost;a<i&&(i=a,s=r.node)}for(;s;){if(rt(e.at(-1),s.p)>1e-4&&e.push(s.p),!s.next)return{line:e,i:s.exit};s=s.next}return{line:e,i:Ot(t.q,Xn).i+1}}var mp=.255;function d1(n,t){let e=n[Math.min(t+1,n.length-1)].clone().sub(n[Math.max(t-1,0)]),i=new it(e.z,0,-e.x).normalize().multiplyScalar(mp);return{d:e,left:n[t].clone().sub(i),right:n[t].clone().add(i)}}var Ed=new WeakMap;function RS(n,t=!0){if(t&&Ed.has(n))return Ed.get(n);let e=cn(n),i=[],s,r;for(let a=0;a<e.length;a++){let{left:o,right:c}=d1(e,a);o.y=c.y=0,a&&i.push(new Ei(s,r,o),new Ei(o,r,c)),s=o,r=c}return t&&Ed.set(n,i),i}var mh=1.02;function gp(n,t){return n==="parking"?M1(t):n==="bus"?1.14:1.24}function p1(n,t){if(!ze(n.k)&&n.k!=="center")return t||gi(n);let[e,i]=n.pts[0],s=gp(n.k,Fi(n)),[r,a]=n.turn%2?[mh/2,s/2]:[s/2,mh/2];return[[e-r,i-a],[e+r,i-a],[e+r,i+a],[e-r,i+a]]}function m1(n,t){let[[e,i],,[s,r]]=n,a=1e-7,o=new jn(new it(e+a,-1,i+a),new it(s-a,1,r-a)),c=h=>RS(h,!t).some(l=>o.intersectsTriangle(l));return t?c(t):c(os)||y.works.some(h=>h.k==="street"&&c(h.pts))}function g1(n=os,t=_e,e=null,i=null){if(n.length<2)return;let s=i?oo(i):cn(n),r=[],a=[];for(let l=0;l<s.length;l++){let u=s[l],{d:f,left:d,right:g}=d1(s,l);for(let m of[d,g])m.y=(i?.deck?Math.max(u.y,St(m.x,m.z)):St(m.x,m.z))+.017,r.push(m);let x=l*2;l&&a.push(x-2,x-1,x,x,x-1,x+1),l%5===1&&(n!==os||l>10&&Math.abs(u.x-Oe[0])>.26)&&Bt(t,u.clone().add(new it(0,.024,0)),.018,.007,.128,16767360,Math.atan2(f.x,f.z))}let o=new Qt().setFromPoints(r);if(o.setIndex(a),ve(t,o,e||(i?.closed?8534829:6843500),new it,!0).material.side=Ue,n!==os)return;let[c,h]=Ot(Oe,os).q;for(let l=-3;l<=3;l++)Bt(_e,an([c,h+l*.065],.03),.28,.01,.033,16775916);for(let l of[c-.3,c+.3])Bt(_e,an([l,h-.3],.154),.022,.299,.022,3623756),Bt(_e,an([l,h-.3],.31),.079,.066,.079,16766063)}var Ps={broad:["\u95CA\u8449\u6A39",38],fir:["\u91DD\u8449\u6A39",42],maple:["\u6953\u6A39",62],cherry:["\u6AFB\u82B1",75],bloom:["\u82B1\u53E2",15],reed:["\u8292\u8349",10],erase:["\u79FB\u9664\u690D\u88AB",5]},Mr=new Ke;Ve.add(Mr);var x1="broad";function Pn(){return x1}k("spread").oninput=Qe;function Zh(n,t=Pn()){return nn(...n)||ii(...n)>17.7||Un(...n,.1)>0||Wi(n)||ca(n)<.38||kh(Math.round((n[1]+8)*at)*(tn+1)+Math.round((n[0]+2)*at))>1?!1:!y.works.some(e=>(un(e.k)||oe(e.k)||e.k==="river")&&(Ni(n,e)<(e.r||.17)+.095||e.k==="cable"&&xp(e,n,t)))}function xp(n,t,e){let i=e==="bloom"||e==="reed";return Ot(t,n.pts).d<(i?.16:.28)&&St(...t)+(i?.12:.58)>Oh(n,t)}function IS(n,t){let e=new Set;for(let s of n){let[r,a]=s,o=t||.17,c,h=1/0,l=u=>{if(u.hidden)return;let f=rt(u.p,s);f>o+1e-7||(t?e.add(u):f<h&&(c=u,h=f))};y.garden.forEach(l);for(let u=Math.floor(r-o);u<=Math.floor(r+o);u++)for(let f=Math.floor(a-o);f<=Math.floor(a+o);f++)rc.get(u+","+f)?.forEach(l);c&&e.add(c)}let i=[...e];return{items:[],removed:i,cost:i.length*Ps.erase[1]}}function PS(n){let t=Pn(),e=+k("spread").value*.1,i=[],s=[];if(t==="erase")return IS(n,e);for(let[r,a]of n){let o=t==="bloom"||t==="reed",c=1+Math.round(e*e*(o?56:23));for(let h=0;h<c;h++){let l=h*2.39996,u=e*Math.sqrt(h/c),f=[r+u*Math.cos(l),a+u*Math.sin(l)];!Zh(f)||y.garden.some(d=>rt(d.p,f)<.135)||i.some(d=>rt(d.p,f)<(o?.112:.245))||i.push({p:f,kind:t})}}return{items:i,removed:s,cost:(i.length+s.length)*Ps[t][1]}}function Ld(n,t,e=!1){let i=new Map,s;function r(a,o,c,h,l,u,f,d,g,x,m=!1){i.has(a)||i.set(a,{g:o(),vertex:m,list:[]}),i.get(a).list.push({source:s,p:h.clone().add(new it(l,u,f)),w:d,h:g,d:x,c})}for(s of n){let{p:a,kind:o}=s,c=new it(a[0],St(...a,mn.attributes.position),a[1]),h=.94+fi(a[0]*7,a[1]*7)*.18;if(e){let f=o==="reed"||o==="bloom";r("remove",()=>new ts(.08,8,6),16726318,c,0,f?.06:.28,0,f?.6:1,f?.6:1,f?.6:1);continue}if(o==="bloom"||o==="reed"){let f=o==="reed",d=f?.65:1,g=f?.78:.92;for(let x=0;x<5;x++)r(o,()=>Zd(f?16773038:16744615),16777215,c,Math.sin(x*2.4)*.07*d,0,Math.cos(x*2.4)*.085*d,h*d,g,h*d,!0);continue}let l=o==="broad"?["wide","wind","round","tall"][Math.abs(Math.floor(a[0]*34+a[1]*17))%4]:o,u=o==="cherry"?16758992:o==="maple"?13653034:o==="fir"?3376731:6595393;r("trunk",()=>new Qn(.016,.031,.235,7),7554602,c,0,.11*h,0,h,h,h),r((o==="fir"?"pine":"canopy")+l,()=>Wd(l),u,c,0,0,0,h*1.22,h*1.26,h*1.22,!0)}for(let[a,{g:o,list:c,vertex:h}]of i){let l=new Ci(o,new bn({vertexColors:h,flatShading:!0,side:Ue,transparent:t===Te,opacity:t===Te?.7:1}),c.length);c.forEach(({p:u,w:f,h:d,d:g,c:x},m)=>{l.setMatrixAt(m,new Zt().makeRotationY(u.x*13+u.z*8).scale(new it(f,d,g)).setPosition(u)),l.setColorAt(m,new ut(x))}),e?(l.renderOrder=42,l.material.depthTest=!1,l.material.depthWrite=!1):t===Mr&&(l.userData.plants=c.map(u=>u.source)),l.userData.kind=a,l.castShadow=l.receiveShadow=t===Mr,t.add(l)}}function v1(){Ep.invalidate(),Qh.invalidate(),Nh(Mr),Ld(y.garden,Mr),cS(),Gn.shadowMap.needsUpdate=!0}var Ds=n=>["hut","shop","tap","toilet","lodge","dock"].includes(n);function Ic(n,t){let[e,i,s,r]=n.map(c=>c/at),a=Ie(t[0],e,i),o=Ie(t[1],s,r);return a===e||a===i||o===s||o===r?[a,o]:[[e,o],[i,o],[a,s],[a,r]].sort((c,h)=>rt(t,c)-rt(t,h))[0]}function _1(n,t,e,i=!1){let s=vi(n),r=n.pts[0],a=gi(n),o=[],c=new Set,h=e+Math.max(...a.map(l=>rt(l,r)));for(let l of t){let u=l.pts;for(let f=1;f<u.length;f++){let d=u[f-1],g=u[f],x=[d,g];if(!(Ot(r,x).d>h))for(let m of[r,...a,d,g]){let{q:p,t:S}=Ot(m,x),_=Ic(s,p),v=rt(_,p);if(v>e+1e-6)continue;let A=l.id+"/"+p.map(T=>T.toFixed(5)).join(",");c.has(A)||(c.add(A),o.push({...l,q:p,edge:_,d:v,i:f-1+(l.main?1:0),t:S,center:rt(r,p)}))}}}o.sort((l,u)=>Number(u.live)-Number(l.live)||l.d-u.d||l.center-u.center);for(let l of o){let u=[l.edge,l.q];if(!y.works.some(f=>oe(f.k)&&f!==n&&rt(f.pts[0],r)>.001&&wn(u,gi(f),i?.15:.032))&&!Ln.some(f=>!As(f,...r)&&wn(u,gi(f),.01))&&!cn(u).some(f=>lh([f.x,f.z])))return l}}var pr=new Set,br=new WeakMap,gh=new Map;function xh(n,t=!1){let e=[];for(let[i,s]of y.works.entries())if(!s.closed){if(s.k==="center")e.push({id:i,main:!0,pts:Xn,live:!t});else if(be(s.k)&&s.k!=="cable"){if(t&&(s.k==="bridge"||s.k==="tunnel"))continue;if(s.k==="bridge"||s.k==="tunnel")for(let r of s.pts)e.push({id:i,pts:[r,r],live:pr.has(s)});else e.push({id:i,pts:s.pts,live:pr.has(s)})}}return _1(n,e,t?.42:.6)}function y1(n,t){t?(n.entry=t.q,n.accessEdge=t.edge,br.set(n,t)):(delete n.entry,delete n.accessEdge,br.delete(n))}function gn(n){return ze(n.k)?!!ao(n):Ds(n.k)?!!br.get(n)?.live:!0}var cc=new WeakMap;function ao(n,t=Gi){if(t===Gi&&cc.has(n))return cc.get(n);let e=[{main:!0,id:-1,pts:Xn,live:!0}];for(let[s,r]of t.entries())r.work.k==="street"&&e.push({id:s,street:r,pts:r.pts,live:!0});let i=_1(n,e,1.3,!0);return t===Gi&&cc.set(n,i),i}var ze=n=>n==="parking"||n==="bus",Fi=n=>n.spaces||12,M1=n=>n*.0985+.3,vh=n=>n.k==="parking"?Fi(n)*2:24;function ng(n){let t=Ot(n,Xn);for(let e of y.works){if(e.closed||e.k!=="street"&&e.k!=="bridge")continue;let i=Ot(n,e.pts);i.d<t.d&&(t={...i,street:{work:e}})}return t}function b1(n,t=!1,e=Gi){let i=Ot(n,Xn);i.i++;for(let s of e){if(!t&&s.work.k==="bridge")continue;let r=Ot(n,s.pts);r.d<i.d&&(i={...r,street:s})}return i}function ya(n,t,e,i){Tn(n)&&(n=k("deckSize").value);let s=ze(n)||n==="center"?gp(n,i):n==="lodge"?.61:n==="tap"?.24:.4,r=s/2+.025,a=ze(n)||n==="center"?.52:s*.425,o=ze(n)||n==="center"?.52:s*.47+.038,c={pts:[t],turn:e},[h,l]=t,u=[[h-r,l-a],[h+r,l+o]].map(d=>In(c,d)),f=d=>u.map(g=>g[d]*at);return[Math.floor(Math.min(...f(0))+1e-7),Math.ceil(Math.max(...f(0))-1e-7),Math.floor(Math.min(...f(1))+1e-7),Math.ceil(Math.max(...f(1))-1e-7)]}var vi=n=>n.rect||ya(n.k,n.pts[0],n.turn,Fi(n)),Dd=([n,t,e,i],[s,r,a,o])=>n<r&&t>s&&e<o&&i>a;function w1(n,t){let[e,i,s,r]=vi(n),[a,o,c,h]=ya(Z,[0,0],Ce,+k("lotSize").value),[l,u]=Tr(n.pts[0]);return[[(e-o)/at,u],[(i-a)/at,u],[l,(s-h)/at],[l,(r-c)/at]][t]}var Di=null;function vp(n){if(Tn(Z))return null;let[t,e,i,s]=ya(Z,n,Ce,+k("lotSize").value);for(let r of y.works)if(oe(r.k)){let[a,o,c,h]=vi(r),l=i<h&&s>c&&e===a?0:i<h&&s>c&&t===o?1:t<o&&e>a&&s===c?2:t<o&&e>a&&i===h?3:-1;if(l>=0)return{anchor:r,side:l}}return null}function _p(n){if(!(!En(Z)||!Os())){if(mt.length&&!Di&&(Di=vp(mt[0])),Ce=n,Th="",mt.length&&!Di&&(mt=[_h(mt[0])]),mt.length&&Di){let{anchor:t,side:e}=Di,i=w1(t,e);i[e<2?1:0]=mt[0][e<2?1:0],mt=[i]}Qe(),Di&&mt.length&&qn(Z,mt[0]).reason&&te("\u539F\u5074\u7121\u6CD5\u8CBC\u9F4A\u65BD\u5DE5\uFF0C\u8ACB\u6539\u8B8A\u65B9\u5411\u6216\u91CD\u65B0\u9078\u4F4D")}}function _h(n){if(!oe(Z))return n;let t=nn(...n);if(!t)return n;let[e,i,s,r]=t.rect,[a,o,c,h]=ya(Z,[0,0],Ce,+k("lotSize").value);return o-a>i-e||h-c>r-s?n:[Ie(Math.round(n[0]*at),e-a,i-o)/at,Ie(Math.round(n[1]*at),s-c,r-h)/at]}function S1(n){if(Z==="dock"&&nn(...n))return _h(n);if(Z==="dock"){let i=Tr(fa.snap(n));if(!fa.berth(i)||!qn(Z,i).reason)return i;for(let s=1;s<=4;s++)for(let[r,a]of[[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]]){let o=Tr([i[0]+r*s/at,i[1]+a*s/at]);if(!qn(Z,o).reason)return o}return i}if(Tn(Z))return n;if(nn(...n))return _h(n);let t=y.works.find(i=>oe(i.k)&&Dd(vi(i),ya(Z,n,Ce,+k("lotSize").value)));return t&&[0,1,2,3].map(i=>w1(t,i)).sort((i,s)=>rt(i,n)-rt(s,n)).find(i=>!qn(Z,i).reason)||n}var T1=.03;function E1(n,t,e){return{k:"flat",pts:[n],level:t.lowest,r:.12,pad:t.rect,cost:e}}var kS=.35;function LS(n,t){let e=0;for(let i=0;i<n.length-t;i++){if((i+1)%t===0)continue;let s=n[i],r=n[i+1],a=n[i+t],o=n[i+t+1];e=Math.max(e,Math.hypot(r-s,a-s),Math.hypot(o-a,o-r))}return e*at}function yp(n){return(n*100).toFixed(1)+"%"}function qn(n,t){let[e,i,s,r]=ya(n,t,n===Z?Ce:0,+k("lotSize").value),a=[[e,s],[i,s],[i,r],[e,r]].map(([N,X])=>[N/at,X/at]),o=[];for(let N=e;N<=i;N++)for(let X=s;X<=r;X++)o.push([N/at,X/at]);let c=[e,i,s,r],h=Tn(n),l=!h&&Ln.find(N=>a.every(X=>As(N,...X))),u=!l&&Ln.some(N=>Dd(c,N.rect)),f=n==="platform",d=f||l?.k==="platform",g=o.map(N=>{if(!h)return l?l.level:je(...N);let X=Math.max(je(...N),je(...N,mn.attributes.position));return f&&je(...N,Jr)<=0?Math.max(X,je(...N,Mc)+.045,Un(...N)-.055):X}),x=y.works.filter(N=>oe(N.k)&&!nn(...N.pts[0])).map(vi).filter(([N,X,nt,J])=>N<=i&&X>=e&&nt<=r&&J>=s),m=o.filter(([N,X])=>x.some(([nt,J,ct,dt])=>N*at>=nt-1e-6&&N*at<=J+1e-6&&X*at>=ct-1e-6&&X*at<=dt+1e-6)).map(N=>je(...N)),p=n==="dock"?fa.berth(t):null,S=n==="slab",_=S?LS(g,r-s+1):0,v=h?Math.max(...g)+(S?.032:.095):l?l.level:m.length?m[0]:Math.min(...g),A=Math.max(...g)-Math.min(...g),T=(i-e)*(r-s)/(at*at),E=Math.ceil(h?T*(Ft[n][1]+A*(S?1800:650)):820*T+A*1200),I={k:n,pts:[t],rect:c},w={get q(){return xh(I)?.q}},M=ze(n)?ao(I):null,P=y.works.filter(N=>N.k==="cable").map(N=>Ag(N,n,a,v)).find(Boolean),D="";o.some(N=>ii(...N)>Vi-.24)?D="\u57FA\u5730\u8D85\u51FA\u5730\u5716\u908A\u754C":n==="dock"&&!p?D=It.sea?"\u8ACB\u9078\u6D77\u5CB8\u65C1\u7684\u7A7A\u5730":"\u8ACB\u9078\u5929\u7136\u6E56\u6CCA\u7684\u5CB8\u908A\u7A7A\u5730":mi.some(N=>wn([N.pts[0],N.berth.q],a,.09))?D="\u8ACB\u907F\u958B\u78BC\u982D\u68E7\u6A4B":p&&mi.some(N=>rt(N.berth.q,p.q)<.55)?D="\u8ACB\u8207\u5176\u4ED6\u6CCA\u4F4D\u4FDD\u6301\u8DDD\u96E2":p&&y.works.some(N=>oe(N.k)&&wn([t,p.q],gi(N),.09))?D="\u68E7\u6A4B\u78B0\u5230\u5176\u4ED6\u5EFA\u7BC9":f&&je(...t,Jr)<-.5?D="\u8ACB\u5C07\u6728\u53F0\u4E2D\u5FC3\u79FB\u5230\u96E2\u5CB8 500 \u516C\u5C3A\u5167":f&&mi.some(N=>N.sail&&wn(N.sail.path,a,.2))?D="\u6E21\u8F2A\u6B63\u5728\u901A\u904E\uFF0C\u8ACB\u7B49\u5019\u8FD4\u822A\u6216\u79FB\u958B\u5E73\u53F0":p&&Ln.some(N=>N!==l&&wn([t,p.q],gi(N),.12))?D="\u78BC\u982D\u68E7\u6A4B\u78B0\u5230\u5176\u4ED6\u5E73\u53F0":!d&&o.some(N=>Un(...N,.075)>0)?D="\u57FA\u5730\u78B0\u5230\u5929\u7136\u6C34\u57DF\uFF0C\u8ACB\u5F80\u5CB8\u4E0A\u79FB":m1(p1({k:n,pts:[t],turn:n===Z?Ce:0,spaces:+k("lotSize").value},a))?D="\u57FA\u5730\u8207\u8DEF\u9762\u91CD\u758A\uFF0C\u8ACB\u5F80\u8DEF\u65C1\u79FB":y.works.some(N=>oe(N.k)&&Dd([e,i,s,r],vi(N)))?D="\u5730\u57FA\u8207\u5176\u4ED6\u5EFA\u7BC9\u91CD\u758A":u?D=h?"\u5E73\u53F0\u7BC4\u570D\u91CD\u758A\uFF0C\u8ACB\u79FB\u81F3\u908A\u7DE3\u76F8\u63A5\u8655":"\u8ACB\u5C07\u6574\u500B\u57FA\u5730\u653E\u5728\u5E73\u53F0\u5167\uFF0C\u6216\u79FB\u81F3\u5E73\u53F0\u5916":h&&y.works.some(N=>N.entry&&wn([N.entry,N.pts[0]],a,.06))?D="\u8ACB\u907F\u958B\u5EFA\u7BC9\u51FA\u5165\u53E3":!h&&!l&&m.some(N=>Math.abs(N-v)>1e-5)?D="\u76F8\u9130\u57FA\u5730\u9AD8\u5EA6\u4E0D\u540C\uFF0C\u8ACB\u6539\u9078\u53E6\u4E00\u5074":P?D=P:y.works.some(N=>un(N.k)&&N.k!=="cable"&&(h||ze(n)?wn(N.pts,a,Ls(N)):C1(N,I)))?D="\u57FA\u5730\u8207\u6B65\u9053\u91CD\u758A\uFF0C\u8ACB\u5F80\u8DEF\u65C1\u79FB":!d&&y.works.some(N=>N.k==="river"&&wn(N.pts,a,Ls(N)))?D="\u57FA\u5730\u78B0\u5230\u4EBA\u5DE5\u6CB3\u9053\uFF0C\u8ACB\u5F80\u5CB8\u4E0A\u79FB":ze(n)&&!M?D="\u8ACB\u9760\u8FD1\u5DF2\u9023\u901A\u7684\u99AC\u8DEF\uFF0C\u4E26\u4FDD\u6301\u5730\u57FA\u5230\u8DEF\u9762\u7684\u8ECA\u9053\u66A2\u901A":S&&_>kS+1e-6?D="\u6700\u5927\u5761\u5EA6 "+yp(_)+"\uFF0C\u8D85\u904E 35%\uFF0C\u8ACB\u6539\u7528\u6728\u9020\u5E73\u53F0":!h&&A>.32&&(D="\u5761\u9762\u843D\u5DEE\u904E\u5927\uFF0C\u8ACB\u5148\u5206\u5340\u6574\u5730");let z=h||l||A<1e-5,H=!z&&!D&&A<=(n==="dock"?.2:T1)+1e-6;return{berth:p,x0:e,x1:i,z0:s,z1:r,corners:a,samples:o,lowest:v,adjacent:!!m.length,delta:A,reason:D,cost:E,center:w,rect:c,deck:h,grade:_,support:l,autoLevel:H,ready:!!z||H}}function yh(n){let t=[];for(let e=0;e<4;e++){let i=n.corners[e],s=n.corners[(e+1)%4];t.push(...cn([i,s]).map(r=>(n.deck||n.support||n.autoLevel?r.y=n.lowest:n.rect&&(r.y=je(r.x,r.z)),r.add(new it(0,.052,0)))))}return t}k("rotateSite").onclick=()=>{if(Os())if(vr(Z)){Ce=(Ce+1)%8,mt.length&&Fh.set(mt.at(-1),Ce);let n=gr;Qe(),n&&(gr=n,O1(n))}else En(Z)&&_p((Ce+1)%4)};window.addEventListener("keydown",n=>{Xi&&(En(Z)||vr(Z))&&n.code==="KeyR"&&!n.repeat&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&!n.isComposing&&!n.target.matches?.("input,select,textarea")&&(n.preventDefault(),k("rotateSite").click())});k("levelSite").onclick=()=>{if(!Os()||!En(Z)||!mt.length)return;let n=mt[0],t=qn(Z,n);if(t.reason||t.ready||y.cash<t.cost)return;let e=t.cost+sc.cost;e>y.cash&&!confirm("\u6574\u5730\u8207\u5EFA\u7BC9\u5408\u8A08 "+le(e)+"\uFF0C\u5C1A\u7F3A "+le(e-y.cash)+"\u3002\u8981\u5148\u652F\u4ED8 "+le(t.cost)+" \u53EA\u6574\u5E73\u57FA\u5730\u55CE\uFF1F")||(y.works.push(E1(n,t,t.cost)),y.spent+=t.cost,y.cash-=t.cost,bh(),Qe(),kn(),Fn(),pt||te("\u57FA\u5730\u5DF2\u6574\u5E73\uFF0C\u8ACB\u78BA\u8A8D\u5EFA\u7BC9\u65BD\u5DE5\u3002"))};function DS(n){if(!Gi.some(e=>e.work===n))return"";let t=Yh(n);if(Gi.some(e=>e.work!==n&&!t.some(i=>i.work===e.work)))return"\u6B64\u64CD\u4F5C\u6703\u4F7F\u5176\u4ED6\u99AC\u8DEF\u6216\u6A4B\u6881\u5931\u806F\uFF0C\u8ACB\u5148\u63A5\u901A\u66FF\u4EE3\u8DEF\u7DDA";for(let e of y.works)if(ze(e.k)&&gn(e)&&!ao(e,t))return"\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u7AD9\u6C92\u6709\u5176\u4ED6\u53EF\u7528\u8ECA\u9053\uFF0C\u8ACB\u5148\u63A5\u901A\u66FF\u4EE3\u8DEF\u7DDA";return""}function A1(n){if(y.phase!=="open")return"";let t=s=>n.has(y.works[s]);if(y.people.some(s=>!s.finished&&(s.visit&&t(s.visit.id)||s.trip?.some(r=>t(r.id)))))return"\u65C5\u5BA2\u6B63\u5728\u4F7F\u7528\u9019\u6BB5\u884C\u7A0B\u6216\u8A2D\u65BD\uFF0C\u8ACB\u7B49\u5019\u8FD4\u7A0B\u6216\u6539\u9078\u5176\u4ED6\u4F4D\u7F6E\u3002";let e=n.size===1?n.values().next().value:null;if(!e||!ze(e.k)&&e.k!=="street"&&e.k!=="bridge")return"";let i=ze(e.k)?null:Yh(e);for(let s of y.rides||[]){if(s.cancelled||s.end<=ls()&&!y.people.some(a=>!a.finished&&a.ride===s.key))continue;let r=y.works[s.site];if(r===e||i&&r&&gn(r)&&!ao(r,i))return"\u63A5\u99C1\u73ED\u6B21\u4ECD\u9700\u4F7F\u7528\u9019\u5EA7\u8A2D\u65BD\u6216\u8ECA\u9053\uFF0C\u8ACB\u7B49\u5019\u63A5\u99C1\u7D50\u675F\u6216\u5148\u63A5\u901A\u66FF\u4EE3\u9053\u8DEF\u3002"}return""}function ig(n){if(y.phase==="open"){let t=new Map(n.map((i,s)=>[i,s])),e=i=>t.get(y.works[i]);for(let i of y.people){if(i.finished)delete i.trip,delete i.visit;else{for(let s of i.trip||[])s.id=e(s.id);i.visit&&(i.visit.id=e(i.visit.id))}i.bed!=null&&(i.bed=e(i.bed)),i.used=(i.used||[]).map(e).filter(s=>s!=null)}y.rides=(y.rides||[]).filter(i=>e(i.site)!=null);for(let i of y.rides)i.site=e(i.site)}y.works=n}function sg(n,t){let e=n.filter(r=>y.works.includes(r)&&!gn(r)),i=[];t?.k==="street"&&!t.closed&&!Gi.some(r=>r.work===t)&&i.push("\u5C1A\u672A\u63A5\u901A\u806F\u5916\u9053\u8DEF\uFF0C\u7121\u6CD5\u63D0\u4F9B\u63A5\u99C1");let s=y.works.filter(r=>r.k==="street"&&!r.closed&&!Gi.some(a=>a.work===r));return!i.length&&s.length&&i.push("\u76EE\u524D\u6709 "+s.length+" \u689D\u99AC\u8DEF\u672A\u63A5\u901A\u806F\u5916\u9053\u8DEF"),e.length&&i.push(e.length+" \u5EA7\u8A2D\u65BD\u5931\u806F\uFF0C\u66AB\u505C\u670D\u52D9"),i.length?" \xB7 "+i.join(" \xB7 "):""}function US(n){let t=Ln.filter(r=>r.k==="platform"&&wn(n.pts,gi(r),n.r+.15)),e=y.works.filter(r=>r.k==="bridge"&&cn(r.pts).some(a=>Ot([a.x,a.z],n.pts).d<n.r+.2));if(!e.length&&!t.length)return"";let i=Ct.array.slice(),s=Je.attributes.color.array.slice();try{Ct.array.set(qd);for(let r of y.works)r!==n&&xr(r.k)&&Tg(r);for(let r of t){let[a,o,c,h]=r.rect;for(let l=a;l<=o;l++)for(let u=c;u<=h;u++)if(je(l/at,u/at)>r.level-.09)return"\u56DE\u586B\u5F8C\u6703\u78B0\u5230\u6728\u9020\u5E73\u53F0\uFF0C\u8ACB\u5148\u79FB\u958B\u5E73\u53F0"}for(let r of e)if(oo(r).some(a=>Bh(r,a)))return"\u56DE\u586B\u5F8C\u5C71\u5761\u6703\u78B0\u5230\u6A4B\u9762\uFF0C\u8ACB\u5148\u8ABF\u6574\u6A4B\u6881"}finally{Ct.array.set(i),Je.attributes.color.array.set(s)}return""}function NS(n){return n?.k==="dock"&&mi.some(t=>t.sail&&(t===n||t.sail.to&&rt(t.sail.to,n.pts[0])<.001))?"\u6E21\u8F2A\u6B63\u5728\u822A\u884C\uFF0C\u8ACB\u7B49\u5019\u8FD4\u822A":n?.k==="river"?US(n):!n||!En(n.k)&&!be(n.k)?"\u8ACB\u9EDE\u9078\u5EFA\u7BC9\u3001\u8DEF\u7DDA\u6216\u4EBA\u5DE5\u6CB3\u9053":n.k==="center"?"\u904A\u5BA2\u4E2D\u5FC3\u662F\u767B\u5C71\u53E3\uFF0C\u7121\u6CD5\u62C6\u9664":Tn(n.k)&&y.works.some(t=>oe(t.k)&&As(n,...t.pts[0])||be(t.k)&&t.pts.some(e=>As(n,...e)))?"\u5E73\u53F0\u4E0A\u4ECD\u6709\u5EFA\u7BC9\u6216\u8DEF\u7DDA\uFF0C\u8ACB\u5148\u79FB\u9664\u4E0A\u65B9\u5DE5\u7A0B":A1(new Set([n]))}function FS(n){let t=[];for(let e of y.works)if(be(e.k)&&e.k==="cable"==(n.k==="cable"))for(let i=1;i<e.pts.length;i++)t.push([e.pts[i-1],e.pts[i]]);if(n.k!=="cable")for(let e=1;e<Xn.length;e++)t.push([Xn[e-1],Xn[e]]);for(let e=1;e<n.pts.length;e++){let i=n.pts[e-1],s=n.pts[e],r=rt(i,s);if(r<.001)return!0;let a=(s[0]-i[0])/r,o=(s[1]-i[1])/r,c=l=>Math.abs((l[0]-i[0])*o-(l[1]-i[1])*a),h=l=>(l[0]-i[0])*a+(l[1]-i[1])*o;for(let[l,u]of t){if(c(l)>.001||c(u)>.001)continue;let f=h(l),d=h(u);if(Math.min(r,Math.max(f,d))-Math.max(0,Math.min(f,d))>.001)return!0}t.push([i,s])}return!1}function gi(n){let[t,e,i,s]=vi(n);return[[t,i],[e,i],[e,s],[t,s]].map(r=>r.map(a=>a/at))}function C1(n,t){let e=gi(t),i=n.pts;for(let s=1;s<i.length;s++){let r=i[s-1],a=i[s];if(!wn([r,a],e,Ls(n)))continue;let o=(c,h)=>{if(t.k==="center")return rt(c,Oe)<.001&&h[1]<=Oe[1]+.001;if(ze(t.k))return!1;let l=Ic(vi(t),c);if(rt(c,l)>.001)return!1;let[u,f]=c,[d,g]=h,[[x,m],,[p,S]]=e;return u<=x+.001&&d<x||u>=p-.001&&d>p||f<=m+.001&&g<m||f>=S-.001&&g>S};if(!(s===1&&o(r,a)||s===i.length-1&&o(a,r)))return!0}return!1}var R1=new WeakMap;function Ud(n,t){let e=Ic(vi(n),t);if(Z==="street"){let i=t[0]-e[0],s=t[1]-e[1],r=Math.hypot(i,s);if(r>0){let a=mp*Math.min(Math.abs(i),Math.abs(s))/Math.max(Math.abs(i),Math.abs(s));e[0]+=i*a/r,e[1]+=s*a/r}}return R1.set(e,n),e}function I1(n,t){let e=R1.get(n);return e?Ud(e,t):n}function Mp(){let n=Z,t=mt,e=+k("size").value/10,i=+k("depth").value/1e3,s={k:n,pts:t,cost:Ft[n][1]},r=Ft[n][2];if(pt="",n==="demolish"){let l=t.length&&y.works[on];return pt=NS(l),l?.k==="river"?r="\u56DE\u586B\u4EBA\u5DE5\u6CB3\u9053 \xB7 "+Dn(l).km.toFixed(2)+" km<br>\u6574\u6BB5\u79FB\u9664\uFF0C\u4E0D\u9000\u8CBB\u3002\u4FDD\u7559\u5929\u7136\u6EAA\u6E56\u8207\u5176\u4ED6\u5DE5\u7A0B\u3002":l&&(r=Ft[l.k][0]+(be(l.k)?" \xB7 \u6574\u689D "+Dn(l).km.toFixed(2)+" km":" \xB7 1 \u5EA7")+"<br>\u53EA\u62C6\u9664\u9078\u53D6\u7684\u5DE5\u7A0B\uFF0C\u4E0D\u9000\u8CBB\u3002\u4FDD\u7559\u5730\u5F62\u53CA\u5176\u4ED6\u5DE5\u7A0B\uFF0C\u65B7\u8DEF\u7684\u8A2D\u65BD\u5C07\u66AB\u505C\u670D\u52D9\u3002"),{o:s,message:r}}if(n==="parking"&&(s.spaces=+k("lotSize").value,s.cost=s.spaces*600),n==="path"&&(s.paving=hh),n==="plant"&&t.length){Object.assign(s,PS(t));let l=s.items.length+s.removed.length;if(r=Ps[Pn()][0]+"\u3000"+l+" \u682A",Pn()==="erase"&&l){let u=s.removed.filter(f=>f.key).length;r+="<br>\u539F\u751F "+u+" \u682A \xB7 \u81EA\u7A2E "+(l-u)+" \u682A\uFF0C\u78BA\u8A8D\u5F8C\u6C38\u4E45\u79FB\u9664"}return l?s.cost>y.cash&&(pt="\u8CC7\u91D1\u4E0D\u8DB3"):pt=Pn()==="erase"?"\u7BC4\u570D\u5167\u6C92\u6709\u53EF\u79FB\u9664\u7684\u690D\u88AB":"\u8ACB\u907F\u958B\u6C34\u57DF\u3001\u9661\u5761\u3001\u9053\u8DEF\u6216\u5DF2\u7A2E\u690D\u5340",{o:s,message:r}}if(!t.length)return pt="\u8ACB\u5148\u9EDE\u9078\u4F4D\u7F6E",n==="plant"&&(r=Ps[Pn()][0]+"\u3000"+le(Ps[Pn()][1])+"\uFF0F\u682A \xB7 \u9EDE\u9078\u5730\u9762"),ze(n)?r=le(s.cost)+" \xB7 \u6BCF\u65E5\u6700\u591A "+vh(s)+" \u4EBA<br>\u9EDE\u9078\u99AC\u8DEF\u6216\u806F\u5916\u9053\u8DEF\u65C1\u7A7A\u5730"+(n==="bus"?" \xB7 4 \u73ED \xD7 6 \u4EBA":" \xB7 \u6BCF\u683C 2 \u4EBA"):n==="dock"?r=Ft.dock[2]:oe(n)&&(r="\u6BCF\u683C 100 m \xB7 \u5730\u57FA\u81EA\u52D5\u63A5\u9130\u8FD1\u9053\u8DEF<br>\u7DA0\u9EDE\u53EF\u84CB\uFF0C\u843D\u5DEE "+T1*1e3+" m \u5167\u514D\u8CBB\u6574\u5E73\u3002\u9EC3\u9EDE\u5148\u6574\u5E73\uFF0C\u7D05\u9EDE\u4E0D\u53EF\u7528\u3002"),{o:s,message:r};jd(s);let{path:a,km:o,rise:c,grade:h}=Dn(s);if(xr(n)){if(Object.assign(s,{r:e,depth:i,level:St(...t[0])}),n==="flat"){delete s.r,delete s.depth;let{skipped:u,selected:f}=Hw(s);if(r=f?"\u8ABF\u6574 "+s.cells.length+" \u500B\u683C\u9EDE\u3000\u6700\u4F4E\u9AD8\u5EA6 "+Math.round(s.level*1e3)+" m":"\u9078\u5340\u5167\u6C92\u6709\u53EF\u65BD\u5DE5\u7684\u683C\u9EDE",u&&(r+="<br>\u5DF2\u7565\u904E "+u+" \u500B\u53D7\u4FDD\u8B77\u5730\u5F62\u9EDE"),s.trim&&(r+='<br><b class="cutWarning">\u7D05\u8272\u6B65\u9053\u5C07\u79FB\u9664 '+Math.round(s.trim.km*1e3)+" m\uFF0C\u53EF\u80FD\u4E2D\u65B7\u901A\u884C</b>"),s.trim&&y.phase==="open"){let d=new Set(s.trim.after);pt=A1(new Set(y.works.filter(g=>!d.has(g))))}return!s.cells.length&&!s.trim?pt=f?"\u6B64\u8655\u5DF2\u5E73\u6574":"\u6C92\u6709\u53EF\u6574\u5E73\u7684\u5340\u57DF\uFF0C\u8ACB\u79FB\u81F3\u7A7A\u5730":s.cost>y.cash&&(pt="\u8CC7\u91D1\u4E0D\u8DB3"),{o:s,message:r}}if(n==="cut"||n==="fill")return delete s.r,delete s.level,{o:s,message:Gw(s)};if(n==="river"&&t.length<2)return pt="\u8ACB\u9078\u6CB3\u9053\u7D42\u9EDE",{o:s,message:"\u8D77\u9EDE \xB7 "+(ch(t[0],0)?.name||"\u5730\u9762")};let l=a.map(u=>[u.x,u.z]);l.some(u=>ca(u)<e+.26)?pt="\u8ACB\u907F\u958B\u99AC\u8DEF\u8207\u806F\u5916\u9053\u8DEF":l.some(u=>ii(...u)>Vi-e-.25)?pt="\u5DE5\u7A0B\u8D85\u51FA\u5730\u57FA\u7BC4\u570D":l.some(u=>y.works.some(f=>f.k!=="bridge"&&(un(f.k)||oe(f.k))&&Ni(u,f)<e+(f.r||.13)))&&(pt="\u8ACB\u907F\u958B\u6B65\u9053\u3001\u7E9C\u8ECA\u7AD9\u8207\u5EFA\u7BC9"),!pt&&Ln.some(u=>wn(t,gi(u),e))&&(pt="\u8ACB\u907F\u958B\u5E73\u53F0"),pt||(pt=Jw(s,a)),s.cost=Math.round(Ft[n][1]*Math.max(.1,o)*2*e*i/.08),r="\u6CB3\u9053 "+o.toFixed(2)+" km<br>"+t.map(u=>ch(u,0)?.name||"\u5730\u9762").join(" \u2192 ")}else if(n==="street")s.r=.35,s.cost=Math.ceil(o*Ft.street[1]),r=t.length===1?"\u5DF2\u63A5\u4E0A\u9053\u8DEF\uFF0C\u8ACB\u9EDE\u9078\u4E0B\u4E00\u9EDE\u3002":"\u99AC\u8DEF "+o.toFixed(2)+" km \xB7 \u6700\u5927\u5761\u5EA6 "+Math.round(h*100)+"%<br>\u53EF\u7E7C\u7E8C\u9078\u9EDE\uFF0C\u6216\u78BA\u8A8D\u65BD\u5DE5\u5F8C\u5728\u8DEF\u65C1\u8208\u5EFA\u4EA4\u901A\u8A2D\u65BD\u3002",ng(t[0]).d>.001&&!t.slice(1).some(l=>ng(l).d<.001)&&!y.works.some(l=>un(l.k)&&l.k!=="cable"&&!l.closed&&Ot(t[0],l.pts).d<.001)?pt="\u8ACB\u5F9E\u65E2\u6709\u9053\u8DEF\u6216\u6A4B\u6881\u958B\u59CB":t.length<2?pt="\u8ACB\u9EDE\u4E0B\u4E00\u9EDE":h>Ft.street[3]?pt="\u99AC\u8DEF\u5761\u5EA6\u8D85\u904E 48%\uFF0C\u8ACB\u7E5E\u5761":a.some(l=>ii(l.x,l.z)>Vi-.3)?pt="\u99AC\u8DEF\u8D85\u51FA\u5730\u5716\u908A\u754C":a.some(l=>kd(l,s,.25))?pt="\u8DE8\u6C34\u8ACB\u6539\u7528\u6A4B\u6881\uFF0C\u99AC\u8DEF\u53EA\u80FD\u5728\u6A4B\u982D\u77ED\u8DDD\u96E2\u63A5\u5761":t.slice(1).some((l,u)=>cn([t[u],l]).every(f=>ca([f.x,f.z])<.08))?pt="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5":y.works.some(l=>oe(l.k)&&m1(p1(l),t))?pt="\u99AC\u8DEF\u8ACB\u7E5E\u958B\u5EFA\u7BC9\u8207\u505C\u8ECA\u5834":y.works.some(l=>un(l.k)&&a.some(u=>Ni([u.x,u.z],l)<.25+Ls(l)&&!eg(t,l.pts,u,.25+Ls(l),!ro(l.k))))&&(pt="\u99AC\u8DEF\u8ACB\u907F\u958B\u6B65\u9053\u8207\u7E9C\u8ECA\u7AD9");else if(un(n)){if(t.length<2)pt=n==="cable"?"\u8ACB\u9EDE\u9078\u7E9C\u8ECA\u7D42\u7AD9":"\u8ACB\u9EDE\u4E0B\u4E00\u9EDE";else if(n==="cable"){if(t.length!==2||rt(...t)<.36?pt="\u8ACB\u9078\u64C7\u76F8\u8DDD\u81F3\u5C11 360 m \u7684\u5169\u7AD9":t.some(Wi)?pt="\u7E9C\u8ECA\u7AD9\u9808\u4F4D\u65BC\u4E7E\u5730":a.some(Cg)?pt="\u8ECA\u5EC2\u6DE8\u7A7A\u4E0D\u8DB3\uFF0C\u8ACB\u6539\u9078\u8D77\u8A16\u9EDE":t.some(l=>y.works.some(u=>oe(u.k)&&rt(l,u.pts[0])<(u.r||.32)+.17&&!(u.k==="center"&&rt(l,Oe)<.01)))&&(pt="\u7E9C\u8ECA\u7AD9\u8ACB\u907F\u958B\u5EFA\u7BC9\u7269"),!pt)for(let l of y.works){if(En(l.k)){if(l.k==="center"&&t.some(u=>rt(u,Oe)<.001))continue;pt=Ag(s,l.k,gi(l),St(...l.pts[0]))}else be(l.k)&&l.k!=="cable"&&Z0(s,l,oo(l))&&(pt="\u7E9C\u8ECA\u8207\u65E2\u6709\u8DEF\u7DDA\u6DE8\u7A7A\u4E0D\u8DB3");if(pt)break}}else n==="board"?Ug(a)&&(pt="\u6728\u68E7\u9053\u8ACB\u6CBF\u5CB8 500 \u516C\u5C3A\u5167\u92EA\u8A2D\uFF0C\u9060\u8DDD\u8DE8\u6C34\u8ACB\u7528\u6A4B\u6881"):n==="tunnel"?pt=Ng(s,a):n==="bridge"?t.some((l,u)=>Wi(l)&&s.deck?.[u]==null)?pt="\u8ACB\u9078\u64C7\u4E7E\u5730\u6216\u65E2\u6709\u6A4B\u9762":Pg(s)?pt="\u6A4B\u9762\u9AD8\u4F4E\u5DEE\u904E\u5927\uFF0C\u8ACB\u62C9\u9577\u63A5\u5761\u8DDD\u96E2":a.some(l=>Bh(s,l))?pt="\u6A4B\u9762\u78B0\u5230\u5C71\u5761\uFF0C\u8ACB\u6539\u9078\u6A4B\u53F0":a.some(l=>l.y<Un(l.x,l.z)+.02)&&(pt="\u6A4B\u9762\u4F4E\u65BC\u6C34\u9762"):a.some(l=>kd(l,s))&&(pt="\u8DE8\u6C34\u8ACB\u6539\u7528\u6A4B\u6881");if(!pt&&h>Ft[n][3]&&(pt="\u904E\u9661\uFF0C\u4E0A\u9650 "+Math.round(Ft[n][3]*100)+"%\uFF0C\u8ACB\u7E5E\u5761\u6216\u63DB\u5DE5\u6CD5"),s.cost=Math.ceil(o*(n==="path"?Tc[hh][1]:Ft[n][1])+c*550),r=t.length+" \u9EDE \xB7 "+o.toFixed(2)+" km\u3000\u722C\u5347 "+Math.round(c*1e3)+" m<br>\u6700\u5927\u5761\u5EA6 "+Math.round(h*100)+"%",n==="board"&&(r+="<br>\u9AD8\u67B6\u6728\u68E7\u9053"+(h>.600001?" \xB7 \u9661\u5761\u6BB5\u81EA\u52D5\u92EA\u8A2D\u6728\u968E":" \xB7 \u6728\u677F\u8207\u8B77\u6B04")),n==="tunnel"&&(r+="<br>"+(t.length<2?"\u8ACB\u9EDE\u9078\u53E6\u4E00\u5074\u6D1E\u53E3":"\u6B65\u884C\u96A7\u9053 \xB7 \u50C5\u5169\u7AEF\u53EF\u901A\u884C")),s.landings&&(r+="<br>"+s.landings.map((l,u)=>l?u?"\u7D42\u9EDE":"\u8D77\u9EDE":"").filter(Boolean).join("\u3001")+"\u5DF2\u81EA\u52D5\u929C\u63A5\u6B65\u9053"),n==="cable"&&(s.cost=t.length===2?3e3+Math.ceil(o*Ft[n][1]):0,r=t.length===1?"\u8D77\u7AD9\u5DF2\u9078\u5B9A\uFF0C\u8ACB\u9EDE\u9078\u7D42\u7AD9\u3002":"\u8D77\u7AD9 \u2192 \u7D42\u7AD9 \xB7 "+o.toFixed(2)+" km<br>\u5169\u7AD9\u53EF\u929C\u63A5\u6B65\u9053\uFF0C\u6CBF\u7DDA\u4E0D\u505C\u9760\u3002"),a.length>1){let l=Math.min(...a.map(f=>f.y)),u=Math.max(...a.map(f=>f.y));r+='<svg viewBox="0 0 220 46"><polyline fill="none" stroke="#fada8d" stroke-width="2" points="'+a.map((f,d)=>[d*220/(a.length-1),43-40*(f.y-l)/Math.max(.03,u-l)].join(",")).join(" ")+'"/></svg>'}}else if(Tn(n)){let l=qn(n,t[0]);Object.assign(s,{rect:l.rect,level:l.lowest,cost:l.cost,turn:Ce}),pt=l.reason,r=l.x1-l.x0+" \xD7 "+(l.z1-l.z0)+" \u683C \xB7 \u9AD8\u4F4E\u5DEE "+Math.round(l.delta*1e3)+" m<br>"+(n==="slab"?"\u6700\u5927\u5761\u5EA6 "+yp(l.grade)+"\uFF08\u4E0A\u9650 35%\uFF09":"\u67B6\u9AD8\u4FDD\u7559\u539F\u5761\u9762")+" \xB7 \u53F0\u4E0A\u5EFA\u7BC9\u514D\u6574\u5730"}else if(oe(n)){s.turn=Ce;let l=qn(n,t[0]);if(r=(l.adjacent?"\u7DCA\u9130\u64F4\u5EFA \xB7 ":"")+(l.x1-l.x0)+" \xD7 "+(l.z1-l.z0)+" \u683C \xB7 \u9AD8\u4F4E\u5DEE "+(l.delta*1e3).toFixed(1)+" m\u3000"+(l.autoLevel?"\u65BD\u5DE5\u6642\u514D\u8CBB\u6574\u5E73":l.ready?"\u5DF2\u5E73\u6574":"\u672A\u6574\u5E73"),l.support&&(r+="<br>"+Ft[l.support.k][0]+" \xB7 \u514D\u6574\u5730"),pt=l.reason||(l.ready?"":"\u8ACB\u5148\u6574\u5E73\u57FA\u5730\uFF0C\u518D\u78BA\u8A8D\u5EFA\u7BC9\u65BD\u5DE5\u3002"),s.r=n==="lodge"?.45:n==="tap"?.23:.34,ze(n))s.r=Math.hypot(n==="parking"?M1(s.spaces)/2:.57,.52),r+="<br>\u6BCF\u65E5\u6700\u591A\u63A5\u9001 "+vh(s)+" \u4EBA",l.reason||(r+="<br>\u5730\u57FA\u81EA\u52D5\u929C\u63A5\u99AC\u8DEF");else{let u=xh(s);y1(s,u),u?r+="<br>\u5730\u57FA\u81EA\u52D5\u929C\u63A5"+(u.main?"\u806F\u5916\u9053\u8DEF":Ft[y.works[u.id].k][0])+(u.live?"":" \xB7 \u5F85\u63A5\u901A\u767B\u5C71\u53E3"):r+="<br>\u53EF\u5148\u84CB\uFF0C\u9130\u8FD1\u9053\u8DEF\u63A5\u901A\u5F8C\u958B\u59CB\u670D\u52D9"}if(!l.reason&&!l.ready){let u=l.cost+s.cost;r+="<br>\u6574\u5730 "+le(l.cost)+" \uFF0B \u5EFA\u7BC9 "+le(s.cost)+" \uFF1D "+le(u),u>y.cash&&(r+='<br><b class="cutWarning">\u5C1A\u7F3A '+le(u-y.cash)+"\uFF0C\u6574\u5730\u5F8C\u7121\u6CD5\u7ACB\u5373\u5EFA\u9020</b>")}n==="dock"&&l.berth&&(s.berth=l.berth,r+="<br>"+(up(s).length?It.sea?"\u6CBF\u5CB8\u63A5\u99C1":"\u540C\u6E56\u78BC\u982D\u63A5\u99C1":It.sea?"\u89C0\u6D77\u904A\u8239":"\u74B0\u6E56\u904A\u8239")+" \xB7 \u6BCF\u8239 6 \u4EBA"),n==="shop"&&(s.stock=20)}else if(n==="close"){let l=y.works[on];!l||!be(l.k)?pt="\u8ACB\u9078\u64C7\u8DEF\u7DDA":(r=(l.closed?"\u91CD\u65B0\u958B\u653E":"\u5C01\u9589")+Ft[l.k][0],!l.closed&&(l.k==="bridge"||l.k==="street")&&(pt=DS(l)),!l.closed&&y.people.some(u=>!u.finished&&u.trip?.some(f=>f.id===on))&&(pt="\u4ECD\u6709\u65C5\u5BA2\u4F7F\u7528\u6B64\u884C\u7A0B\uFF0C\u8ACB\u5F85\u5176\u8FD4\u7A0B"))}if((un(n)||n==="river")&&a.some(l=>ii(l.x,l.z)>Vi-.15)&&(pt="\u9078\u7DDA\u8D85\u51FA\u5730\u57FA\u908A\u754C"),be(n)&&n!=="cable"&&Ln.some(l=>t.slice(1).some((u,f)=>!As(l,...u)&&!As(l,...t[f])&&wn([t[f],u],gi(l),.001)))&&(pt="\u8DEF\u7DDA\u7D93\u904E\u5E73\u53F0\uFF0C\u8ACB\u5728\u53F0\u9762\u52A0\u8A2D\u63A5\u9EDE"),!pt&&be(n)&&n!=="cable"&&y.works.some(l=>l.k==="cable"&&Z0(l,s,a))&&(pt="\u8ACB\u907F\u958B\u7E9C\u8ECA\u7AD9\u6216\u4FDD\u7559\u8ECA\u5EC2\u4E0B\u65B9\u6DE8\u7A7A"),be(n)&&t.length>1&&FS(s)&&(pt="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5\u6216\u539F\u8DEF\u6298\u8FD4"),un(n)&&n!=="cable"&&y.works.some(l=>oe(l.k)&&C1(s,l))&&(pt="\u8ACB\u7E5E\u958B\u5EFA\u7BC9\uFF0C\u8D77\u9EDE\u6216\u7D42\u9EDE\u53EF\u63A5\u5730\u57FA\u5916\u7DE3"),un(n)){let l=[Xn,...y.works.filter(u=>u.k==="street"&&!u.closed).map(u=>u.pts)];(n==="cable"?[a[0],a.at(-1)]:a).some(u=>ca([u.x,u.z])<.28&&(n==="cable"||!l.some(f=>eg(t,f,u,.28,n!=="bridge"))))&&(pt="\u8ACB\u907F\u958B\u99AC\u8DEF\u8207\u806F\u5916\u9053\u8DEF")}if(!pt&&(be(n)||En(n)||n==="river")){let l=y.garden.filter(u=>Tn(n)?As(s,...u.p):Ni(u.p,s)<(s.r||.17)+.095||n==="cable"&&xp(s,u.p,u.kind));l.length&&(r+="<br>\u65BD\u5DE5\u6703\u79FB\u9664 "+l.length+" \u682A\u690D\u7269")}return n==="street"&&!pt&&!Yh(null,s).some(l=>l.work===s)&&(r+="<br>\u5F85\u63A5\u901A\u806F\u5916\u9053\u8DEF\uFF0C\u624D\u80FD\u8A2D\u7F6E\u505C\u8ECA\u4F4D\u8207\u516C\u8ECA\u63A5\u99C1\u3002"),n==="street"&&t.length>1&&y.works.some(l=>un(l.k)&&a.every(u=>Ni([u.x,u.z],l)<.01))&&(pt="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5"),!pt&&s.cost>y.cash&&s.cost>0&&(pt="\u8CC7\u91D1\u4E0D\u8DB3"),{o:s,message:r}}function te(n){n&&k("drawer").hidden&&Ma(!1),k("notice").textContent=n}function Qe(){k("levelSite").hidden=!0,so.hidden=!0;let n=vr(Z),t=n?45:90;k("rotateSite").hidden=!En(Z)&&!n;let e=Tn(Z)?"\u65CB\u8F49\u5E73\u53F0":n?"\u65CB\u8F49\u9078\u5340":"\u65CB\u8F49\u5EFA\u7BC9";if(k("rotationHint").hidden=k("rotateSite").hidden,k("rotationAction").textContent=e+" "+t+"\xB0",k("rotateSite").textContent="\u21BB "+e+" "+t+"\xB0 \xB7 \u76EE\u524D "+Ce*t+"\xB0",Bi(),Nh(Te),k("gardenPanel").hidden=Z!=="plant",k("radiusText").textContent=+k("spread").value?"\u534A\u5F91 "+ +k("spread").value*100+" m":Pn()==="erase"?"\u55AE\u682A\u79FB\u9664":"\u55AE\u682A\u7A2E\u690D",k("spread").setAttribute("aria-label",Pn()==="erase"?"\u79FB\u9664\u534A\u5F91":"\u7A2E\u690D\u534A\u5F91"),$h.hidden=!Tn(Z),Jh.hidden=Z!=="parking",k("surfaceType").hidden=Z!=="path",k("brush").hidden=!xr(Z),k("edit").hidden=Z==="look",k("size").hidden=n,k("sizeText").textContent=n?Ft[Z][0]+"\u3000400 \xD7 400 m":"\u534A\u5F91 "+ +k("size").value*100+" m",k("depthText").textContent=(Z==="fill"?"\u586B\u9AD8 ":"\u4E0B\u6316 ")+k("depth").value+" m",k("depthText").hidden=k("depth").hidden=Z==="flat",Z==="look"){if(!Oi){k("details").textContent="\u9078\u64C7\u5DE5\u5177\u5F8C\u9EDE\u9078\u5730\u5716\uFF0C\u78BA\u8A8D\u65BD\u5DE5\u624D\u6263\u6B3E\u3002";return}k("details").innerHTML=y.phase==="build"?"<b>"+It.name+(It.sea?"\u3000\u6A62\u5713\u5C71\u57DF 35.7 \xD7 29.8 km":It.islands?"\u3000\u65B9\u5F62\u5C71\u57DF 36 \xD7 36 km":"\u3000\u5C71\u57DF\u5BEC\u7D04 35 km")+"</b><br>\u9589\u5712\u65BD\u5DE5\u4E2D\uFF0C\u6642\u9593\u66AB\u505C\u3002":y.phase==="closing"?y.hour<6?"\u6E05\u6668\u9001\u56DE\u7559\u5BBF\u65C5\u5BA2\uFF0C\u5B8C\u6210\u5F8C\u65BC\u4ECA\u65E5 06:00 \u958B\u653E\u6574\u4FEE\u3002":"\u5DF2\u505C\u6B62\u5165\u5712\uFF0C\u6B63\u5728\u52A0\u901F\u8FD4\u7A0B\u3002\u5168\u54E1\u96E2\u5712\u5F8C\u958B\u653E\u6574\u4FEE\u3002":"\u9EDE\u9078\u767B\u5C71\u5BA2\u67E5\u770B\u884C\u7A0B\uFF0C\u6216\u9078\u64C7\u5DE5\u5177\u76F4\u63A5\u65BD\u5DE5\u3002";return}let{o:i,message:s}=Mp();if(sc=i,k("details").innerHTML="<b>"+Ft[Z][0]+"\u3000"+(mt.length?le(i.cost):"")+"</b><br>"+s,k("build").disabled=!!pt,k("build").lastChild.textContent=Z==="close"&&mt.length?y.works[on]?.closed?"\u78BA\u8A8D\u91CD\u958B":"\u78BA\u8A8D\u5C01\u9589":Z==="demolish"?y.works[on]?.k==="river"?"\u78BA\u8A8D\u56DE\u586B":"\u78BA\u8A8D\u62C6\u9664":i.trim?"\u62C6\u8DEF\u6574\u5E73":"\u78BA\u8A8D\u65BD\u5DE5",te(mt.length?pt||(Z==="close"?"\u8ACB\u78BA\u8A8D\u8DEF\u7DDA\u6216\u91CD\u65B0\u9078\u53D6\u3002":Z==="demolish"?"\u5DF2\u6A19\u793A\u62C6\u9664\u7BC4\u570D\uFF0C\u8ACB\u78BA\u8A8D\u6216\u6E05\u9664\u3002":Z==="cable"?"\u8D77\u8A16\u9EDE\u5DF2\u9078\u5B9A\uFF0C\u8ACB\u78BA\u8A8D\u65BD\u5DE5\u6216\u9000\u4E00\u6B65\u3002":matchMedia("(pointer:coarse)").matches?"\u53EF\u7E7C\u7E8C\u8F15\u9EDE\u9078\u4F4D\uFF0C\u6216\u9EDE\u300C\u78BA\u8A8D\u65BD\u5DE5\u300D\u3002":"\u53EF\u7E7C\u7E8C\u9078\u9EDE\uFF0C\u6216\u6309 Enter \u78BA\u8A8D\u65BD\u5DE5\u3002"):""),!!mt.length){if(Z==="demolish"){let r=y.works[on];if(r?.k==="river"){Rd(r,Te);return}if(r)for(let a of _e.children){if(a.userData.work!==r||a.userData.vehicle)continue;let o=new Xe(a.geometry.clone(),new li({color:16730421,depthTest:!1,transparent:!0,opacity:.55,side:Ue}));o.position.copy(a.position),o.quaternion.copy(a.quaternion),o.scale.copy(a.scale),o.renderOrder=20,Te.add(o)}return}if(vr(Z)){Ww(i);return}if(Z==="plant"){Ld(i.items,Te),Ld(i.removed,Te,!0);return}if(En(Z)){let r=qn(Z,mt[0]);if(r.reason&&N1()&&(so.hidden=!1),!r.ready&&!r.reason&&(k("levelSite").hidden=!1,k("levelSite").textContent=(r.adjacent?"\u6574\u5E73\u81F3\u9130\u68DF\u9AD8\u5EA6\u3000":"\u6574\u5E73\u57FA\u5730\u3000")+le(r.cost),k("levelSite").disabled=r.cost>y.cash,r.cost>y.cash?te("\u6574\u5E73\u8CBB\u7528\u8D85\u904E\u9918\u984D"):r.cost+i.cost>y.cash&&te("\u9810\u7B97\u4E0D\u8DB3\uFF0C\u50C5\u6574\u5730\u9700\u53E6\u884C\u78BA\u8A8D\u3002")),!r.reason){Cd(i,Te,r.autoLevel?r.lowest:void 0);let o=ze(i.k)?ao(i):br.get(i);if(o){let c=cn([o.edge,o.q]),h=new Ts(new Qt().setFromPoints(c.map(l=>l.add(new it(0,.065,0)))),new Qi({color:o.live?4521936:16758085,depthTest:!1}));h.renderOrder=38,Te.add(h);for(let l of[o.edge,o.q])ve(Te,new ts(.047,10,7),o.live?4521936:16758085,an(l,.069),!0)}}let a=new Ts(new Qt().setFromPoints(yh(r)),new Qi({depthTest:!1,color:r.reason?16733491:r.ready?2686873:16761413}));a.renderOrder=33,Te.add(a);return}Z!=="close"&&Cd(i,Te);for(let r of mt)ve(Te,new ts(Ie(ne*.003,.04,.16),8,6),pt?16010048:16766292,an(r,i.planks?fn(i,r)-St(...r)+.107:.107),!0)}}for(let[n,[t,e]]of Object.entries(Tc)){let i=document.createElement("button");i.id=n,i.textContent=t,i.title=e+" \u5143\uFF0F\u516C\u91CC",i.classList.toggle("active",hh===n),i.onclick=()=>{hh=n;for(let s of k("surfaceType").children)s.classList.toggle("active",s===i);Qe()},k("surfaceType").append(i)}var ar=null,Oi=!1,wr=null;function Us(n,t=n!=="look"){if(!(!Os()&&n!=="look")){Di=null,n!==Z&&(Ce=0),mr=-1,Z=n,mt=[],on=Ui=-1,te(""),is=!1,Oi=!t,k("tools").hidden=Oi,Mh(Oi);for(let e of["look","construct"]){let i=e==="look"===Oi;k(e).classList.toggle("active",i),k(e).setAttribute("aria-pressed",String(i))}if(ar&&Ds(n)&&Ln.includes(ar)){Ce=ar.turn;let e=_h(ar.pts[0]);qn(n,e).support&&(mt=[e])}ar=null;for(let e of k("tools").children){let i="";for(let s of e.querySelectorAll(".toolGrid button")){let r=s.dataset.kind?n==="plant"&&s.dataset.kind===Pn():s.id===n;s.classList.toggle("active",r),s.setAttribute("aria-pressed",String(r)),r&&(i=n==="plant"?Ps[Pn()][0]:Ft[n][0])}e.classList.toggle("selected",!!i),e.querySelector("small").textContent=i}Qe()}}for(let[n,t,e,i]of[["terrain","\u5730\u5F62",["cut","fill","flat","river","platform","slab"],"brush"],["trails","\u92EA\u8A2D",["path","stone","ladder","board","bridge","tunnel","street","close","demolish"],"surfaceType"],["service","\u670D\u52D9",["hut","shop","tap","toilet","lodge","cable","parking","bus","dock"]],["plants","\u7A2E\u690D",Object.keys(Ps),"gardenPanel"]]){let s=document.createElement("details"),r=document.createElement("summary");s.className="toolCard",s.open=n==="trails",s.id=n+"Card",r.id=(n==="plants"?"plant":e[0])+"Heading";let a=document.createElement("img");a.src="./images/card-"+n+".png",a.alt="";let o=document.createElement("span");o.textContent=t,r.append(a,o,document.createElement("small"));let c=document.createElement("div");c.className="toolGrid",s.append(r,c),k("tools").append(s),i&&s.append(k(i));for(let h of e){let l=document.createElement("button");if(n==="plants"){l.id=h==="broad"?"plant":h,l.dataset.kind=h;let[u,f]=Ps[h];l.title=u+"\u3000"+le(f)+"\uFF0F\u682A",l.setAttribute("aria-label",l.title);let d=document.createElement("span"),g=document.createElement("small");d.textContent=u,g.textContent=le(f)+"/\u682A",l.append(d,g),l.onclick=()=>{Z==="plant"&&Pn()===h&&mt.length||(x1=h,Us("plant"))}}else l.id=h,l.textContent=h==="tunnel"?"\u6316\u96A7\u9053":Ft[h][0],l.title=Ft[h][2],be(h)&&l.style.setProperty("--mark",Ft[h][4]),l.onclick=()=>{Z!==h||!mt.length?Us(h):te(pt||"\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF0C\u53EF\u7E7C\u7E8C\u9078\u9EDE\u6216\u78BA\u8A8D\u65BD\u5DE5\u3002")};c.append(l)}}var Jh=document.createElement("label");Jh.id="parkingOptions";Jh.innerHTML='\u505C\u8ECA\u898F\u6A21 <select id="lotSize" aria-label="\u505C\u8ECA\u4F4D\u6578\u91CF"><option value="4">4 \u683C \xB7 8 \u4EBA</option><option value="8">8 \u683C \xB7 16 \u4EBA</option><option value="12">12 \u683C \xB7 24 \u4EBA</option></select>';k("serviceCard").append(Jh);k("lotSize").onchange=()=>_p(Ce);function Mh(n){let t=k("inspection"),e=k("details");t.hidden=!n,n?(t.append(e),k("inspectTip").textContent=y.phase==="build"?"\u9EDE\u5EFA\u7BC9\u770B\u8A2D\u65BD\u8CC7\u6599\uFF0C\u9EDE\u9053\u8DEF\u6216\u6A4B\u6881\u770B\u9023\u901A\u72C0\u614B\u3002":"\u9EDE\u65C5\u5BA2\u770B\u884C\u7A0B\u3001\u9EDE\u8A2D\u65BD\u770B\u6392\u968A\uFF0C\u6216\u9EDE\u8DEF\u7DDA\u770B\u9023\u901A\u72C0\u614B\u3002",k("panel").scrollTop=0):t.contains(e)&&k("drawer").insertBefore(e,k("levelSite"))}k("look").onclick=()=>{!Oi&&Z!=="look"&&(wr={mode:Z,draft:mt,chosen:on,facing:Ce,siteAnchor:Di}),Us("look"),kn()};k("construct").onclick=()=>{if(!Os()||!Oi)return;let n=wr;wr=null,Us(n?.mode||"look",!0),n&&(mt=n.draft,on=n.chosen,Ce=n.facing,Di=n.siteAnchor,Qe()),k("panel").scrollTop=0};var $h=document.createElement("label");$h.id="platformOptions";$h.innerHTML='\u5E73\u53F0\u5C3A\u5BF8 <select id="deckSize"><option value="hut">\u6A19\u6E96 \xB7 6 \xD7 5 \u683C</option><option value="lodge">\u52A0\u5927 \xB7 8 \xD7 7 \u683C</option></select>';k("terrainCard").append($h);k("deckSize").onchange=()=>_p(Ce);var OS={slab:"M2 11l5-6h14l-4 6H2v7h15l4-6V5M17 11v7M7 11l5-6M12 11l5-6M4 15h2M9 15h2M14 15h1",platform:"M2 5h20v4H2zM5 9v12M19 9v12M5 19l14-10M19 19L5 9M9 5v4M15 5v4",cut:"M19 3l2 2-3 3-2-2zM17 7l-7 7M4 12l8 8q-10 3-8-8zM6 14l3-3 5 5-3 3",fill:"M2 19l6-9 5 6 3-3 6 6zM17 3v7m-3-3 3-4 3 4",flat:"M2 18h20M4 13h16M8 3v7L5 7m3 3 3-3M16 3v7l-3-3m3 3 3-3",river:"M6 2q12 4 2 10T6 22M14 2q12 4 2 10t-2 10M4 5h2M18 19h3",path:"M7 3h7q9 2 0 7T16 21H4q-3-6 5-10t-2-8z",stone:"M2 20v-4h5v-4h5V8h5V4h5v16zM8 16h13m-8-4h8m-3-4h3",ladder:"M5 21 10 3m4 18 5-18M9 6h9M8 10h9M7 14h9M6 18h9",tunnel:"M2 21V11a10 10 0 0 1 20 0v10h-5V11a5 5 0 0 0-10 0v10H2zM12 2v4M4 5l4 3m12-3-4 3M2 12h5m10 0h5",board:"M2 20 8 5h8l6 15zM4 16h16M6 12h12M7 8h10M3 10v7m18-7v7",street:"M3 21 8 3h8l5 18M12 4v3m0 4v3m0 4v3",demolish:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",bridge:"M2 16h20M5 20V4m14 16V4M2 12l3-6q7 11 14 0l3 6M9 10v6m6-6v6",close:"M2 7h20v8H2zM5 15v5m14-5v5M3 14l5-7m1 8 6-8m0 8 6-8",parking:"M3 3h18v18H3zM9 17V7h4a3 3 0 0 1 0 6H9",bus:"M5 17h14V5Q12 1 5 5zM5 11h14M8 14h1m6 0h1M7 17v3m10-3v3",hut:"M2 10q7-2 10-7 3 5 10 7H2zM5 11v9m14-9v9M2 20h20M8 15h8m-4 0v5",shop:"M3 10l2-6h14l2 6q-2 4-5 0-4 4-8 0-3 4-5 0zM5 13v7h14v-7M9 20v-5h4v5M9 4l-1 6m7-6 1 6",toilet:"M12 2v20M5 4h1m-4 7 3-4h1l3 4M5 8v8l-1 5m2-6 1 6M18 4h1m-1 3-4 9h8l-3-9m-2 10v4m3-4v4",cable:"M2 8 22 2M12 5v5M5 10h14l2 5v5H3v-5zM4 16h16m-8-6v6",tap:"M2 10h6V7h7v3q7 0 6 6h-5v-2H2zM11 3v4M7 3h8M19 19v2",dock:"M3 13 12 10l9 3-3 5H6zM6 12V6h12v6M12 6V2M2 21q3-2 5 0 3-2 5 0 3-2 5 0 3-2 5 0",lodge:"M2 11 12 3l10 8M5 10v11h14V10M9 21v-7h6v7M16 6V3h3v6",plant:"M12 22v-8M8 15a5 5 0 0 1-2-9 6 6 0 0 1 12 0 5 5 0 0 1-2 9H8M9 10l3 4 4-5",fir:"M12 2 6 9h3l-5 6h4l-5 4h18l-5-4h4l-5-6h3zM12 19v3",maple:"M12 22v-7m0 3-7 1 1-3-4-5 4 1 1-4 3 3-1-6 3-3 3 3-1 6 3-3 1 4 4-1-4 5 1 3z",cherry:"M12 8C6 0 3 8 7 10c-8 1-4 9 2 5-2 8 8 8 6 0 6 4 10-4 2-5 4-2 1-10-5-2zM10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0",bloom:"M12 22V12M9 7a3 3 0 1 1 6 0c6-1 5 6 0 4-1 5-5 5-6 0-5 2-6-5 0-4M12 20q-7 0-8-5 5 0 8 5 3-5 8-5-1 5-8 5",reed:"M7 22 5 10m7 12V8m5 14 2-11M5 11Q1 8 4 4q4 3 1 7M12 9q-3-4 0-7 3 3 0 7m7 3q-2-5 2-7 2 5-2 7M11 22l-3-7m5 7 3-6",erase:"M3 20h18M8 20l-5-5L15 3l6 6-11 11M8 10l6 6",look:"M2 12Q12-3 22 12 12 27 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",dirt:"M2 17q5-5 10-2t10-1M4 11l5-4m7 4 3-3M3 20h18",gravel:"M3 7l3-3 4 3-2 4H4zM13 8l5-3 3 6-5 2zM4 17l6-3 3 5-7 1zM16 18l3-2 2 3-4 2z",concrete:"M3 5h18v14H3zM3 12h18M9 5v7m6 0v7",construct:"m3 17 10-10 4 4L7 21H3zM11 5l3-3 8 8-3 3z",undo:"M9 5l-6 6 6 6M3 11h11q7 0 7 8",clear:"M4 4l16 16M20 4 4 20",build:"M3 12l6 6L21 5",fold:"M15 5l-7 7 7 7"};for(let[n,t]of Object.entries(OS)){let e=k(n),i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true"),i.classList.add("glyph");let s=document.createElementNS(i.namespaceURI,"path");s.setAttribute("d",t),i.append(s),e.prepend(i)}function Ma(n){k("drawer").hidden=n,k("construct").hidden=n,k("look").hidden=n,k("fold").setAttribute("aria-expanded",String(!n)),k("fold").title=n?"\u5C55\u958B\u5DE5\u5177":"\u6536\u8D77\u5DE5\u5177",k("fold").setAttribute("aria-label",k("fold").title),k("panel").classList.toggle("folded",n),k("panel").scrollTop=0,Bi()}k("fold").onclick=()=>Ma(!k("drawer").hidden);function bh(){cc=new WeakMap,Ln=y.works.filter(n=>Tn(n.k)),Gi=Yh(),Nh(_e),Xw(),os.length&&g1();for(let n of y.works){let t=_e.children.length;if(Cd(n,_e),ze(n.k)&&gn(n)){let{edge:e,q:i}=ao(n),s=nn(...e)?oo(jd({k:"street",pts:[e,i]})):cn([e,i]);for(let r=1;r<s.length;r++){let a=s[r],o=s[r-1];if(nn(...e)){Bt(_e,a.clone().lerp(o,.5).add(new it(0,.014,0)),.32,.012,a.distanceTo(o)+.004,6843500).lookAt(o.clone().add(new it(0,.014,0)));continue}Bt(_e,a.clone().add(new it(0,.014,0)),.32,.012,.066,6843500,Math.atan2(a.x-o.x,a.z-o.z))}}(En(n.k)||be(n.k))&&Rs(_e,t);for(let e=t;e<_e.children.length;e++)_e.children[e].userData.work=n}mi=y.works.filter(n=>n.k==="dock"),fa.setObstacles(Ln.filter(n=>n.k==="platform").map(n=>n.rect.map(t=>t/at)));for(let n of mi)tS(n);h1=_e.children.filter(n=>n.userData.vehicle),y.garden=y.garden.filter(n=>Zh(n.p,n.kind)),v1(),lS(),Rc(),ri()}k("build").onclick=()=>{if(!Os())return;let{o:n}=Mp();if(pt){Qe();return}if(Z==="demolish"){let i=y.works[on],s=y.works.filter(r=>oe(r.k)&&gn(r));ig(y.works.filter((r,a)=>a!==on)),bh(),Us(Z),te((i.k==="river"?"\u5DF2\u56DE\u586B\u4EBA\u5DE5\u6CB3\u9053":"\u5DF2\u62C6\u9664"+Ft[i.k][0])+sg(s)),kn(),Fn();return}let t=Z==="close"?y.works.filter(i=>oe(i.k)&&gn(i)):[];if(Z==="plant"){let i=new Set(n.removed);y.garden=y.garden.filter(r=>!i.has(r)).concat(n.items);let s=n.removed.filter(r=>r.key).map(r=>r.key);s.length&&(y.clearedPlants=[...new Set([...y.clearedPlants||[],...s])],Eg())}else if(n.trim)ig(n.trim.after),delete n.trim,n.cells.length&&y.works.push(n);else if(Z==="close")y.works[on].closed=!y.works[on].closed;else{if(oe(n.k)){let i=qn(n.k,n.pts[0]);i.autoLevel&&y.works.push(E1(n.pts[0],i,0))}y.works.push(n)}y.cash-=n.cost,y.spent+=n.cost,Z==="plant"?v1():bh();let e=Z==="close"?(y.works[on].closed?"\u5DF2\u5C01\u9589":"\u5DF2\u91CD\u65B0\u958B\u653E")+Ft[y.works[on].k][0]+sg(t,y.works[on]):"\u5DF2\u5B8C\u6210\u5DE5\u7A0B\u3000"+le(n.cost);Us(Z),n.k==="slab"&&(ar=n,k("serviceCard").open=!0,k("serviceCard").scrollIntoView({block:"nearest"})),te(e+(ar?" \xB7 \u9078\u670D\u52D9\u5EFA\u7BC9\u53EF\u76F4\u63A5\u9810\u89BD":"")+(Ds(n.k)&&!gn(n)?" \xB7 \u5F85\u63A5\u901A\uFF0C\u8ACB\u92EA\u6B65\u9053\u9023\u81F3\u767B\u5C71\u53E3":"")),kn(),Fn()};k("undo").onclick=()=>{mt.pop(),vr(Z)&&mt.length&&(Ce=Fh.get(mt.at(-1))??Ce),Qe()};k("clear").onclick=()=>Us(Z);k("size").oninput=k("depth").oninput=Qe;k("pause").onclick=()=>{si=!si,k("pause").textContent=si?"\u7E7C\u7E8C":"\u66AB\u505C"};k("speed").onclick=()=>{Cs=Cs===1?3:Cs===3?8:1,Xh()};var Pc={easy:["\u7C21\u55AE",8e4,"\u5169\u689D\u5B8C\u6574\u6B65\u9053\u3001\u904A\u5BA2\u4E2D\u5FC3\u3001\u505C\u8ECA\u5834\u3001\u516C\u8ECA\u7AD9\u3001\u6DBC\u4EAD\u3001\u98F2\u6C34\u7AD9\u3001\u8CA9\u8CE3\u90E8\u3001\u5C71\u838A"],normal:["\u666E\u901A",5e4,"\u4E00\u689D\u6CE5\u571F\u6B65\u9053\u3001\u904A\u5BA2\u4E2D\u5FC3\u3001\u505C\u8ECA\u5834\u3001\u516C\u8ECA\u7AD9\u3001\u6DBC\u4EAD\u3001\u98F2\u6C34\u7AD9"],showcase:["\u5C55\u793A",12e4,It.summary||"\u7D04 70% \u5340\u57DF\u53EF\u5230\u9054\u6B65\u9053 \xB7 \u4E09\u6E56\u3001\u5C71\u7A1C\u8207\u5169\u5EA7\u6A4B\u6881\u3002\u7368\u7ACB\u958B\u5712\u9AD4\u9A57\u3002"],hard:["\u56F0\u96E3",25e3,"\u50C5\u6709\u904A\u5BA2\u4E2D\u5FC3\uFF0C\u9808\u92EA\u6B65\u9053\u4E26\u8A2D\u7F6E\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u63A5\u99C1"]},pc=cs+".resume",Nd=cs+".previous",P1=()=>y.difficulty==="showcase"?cs+".showManual":cs+".manual",wh=!1,lc=!1,di="",rg,ks=!1;function da(){return JSON.stringify({...y,mapId:It.id,revision:2,paused:si,speed:Cs,camera:{focus:Nn.toArray(),angle:Be,pitch:en,span:ne}})}function Kh(n){let t=Number.isFinite,e=Number.isSafeInteger,i=o=>Array.isArray(o)&&o.length===2&&o.every(c=>t(c)&&Math.abs(c)<100),s=(o,c)=>Array.isArray(o)&&o.every(c),r=o=>e(o)&&o>=0&&o<n.works.length,a=o=>s(o,c=>e(c)&&Math.abs(c)<500)&&o.length===4&&o[0]<=o[1]&&o[2]<=o[3];if(!n||(n.mapId||"national-park")!==It.id||typeof n.difficulty!="string"||!Object.hasOwn(Pc,n.difficulty)||!["build","open","closing"].includes(n.phase)||!e(n.day)||n.day<1||!t(n.hour)||n.hour<0||n.hour>=24||![n.cash,n.income,n.spent,n.done,n.back,n.wait].every(t))return!1;for(let[o,c]of[[n.weather,4],[n.season,3]])if(o!=null&&(!e(o)||o<-1||o>c))return!1;if(n.preview!=null&&(!t(n.preview)||n.preview<0||n.preview>=24)||n.snow!=null&&!t(n.snow)||n.reputation!=null&&!t(n.reputation)||n.daily!=null&&(!t(n.daily.entries)||!t(n.daily.points)||!t(n.daily.rated))||n.lastReport!=null&&(!t(n.lastReport.day)||!t(n.lastReport.net)))return!1;if(n.camera){let{focus:o,angle:c,pitch:h,span:l}=n.camera;if(!s(o,t)||o.length!==3||![c,h,l].every(t)||l<=0||h<=0||h>=Math.PI/2)return!1}return!s(n.works,o=>!(!o||typeof o.k!="string"||!Object.hasOwn(Ft,o.k)||!(En(o.k)||be(o.k)||xr(o.k))||!s(o.pts,i)||!o.pts.length||(be(o.k)||o.k==="river")&&o.pts.length<2||ro(o.k)&&o.pts.length!==2||Tn(o.k)&&(!a(o.rect)||!t(o.level))||o.k==="dock"&&(!i(o.berth?.q)||!e(o.berth.lake)||!fr[o.berth.lake])||o.sail&&(o.k!=="dock"||!s(o.sail.path,i)||o.sail.path.length<2||!t(o.sail.km)||!t(o.sail.length)||o.sail.to&&!i(o.sail.to))||o.entry&&!i(o.entry)||o.accessEdge&&!i(o.accessEdge)||o.landings&&(!Array.isArray(o.landings)||o.landings.length!==2)||o.k==="parking"&&o.spaces!=null&&(!e(o.spaces)||o.spaces<1||o.spaces>200)||o.pad&&!a(o.pad)||o.k==="flat"&&!t(o.level)||o.cells&&!s(o.cells,c=>Array.isArray(c)&&e(c[0])&&c[0]>=0&&c[0]<Ct.count&&t(c[1]))||xr(o.k)&&!o.cells&&!o.pad&&(!(o.r>0&&o.r<=10)||o.k!=="flat"&&!t(o.depth))||o.k==="path"&&o.paving&&!Object.hasOwn(Tc,o.paving)||o.k==="shop"&&o.stock!=null&&!t(o.stock)||o.crossings!=null&&(!e(o.crossings)||o.crossings<0)||o.k==="tunnel"&&(!o.deck||!s(o.deck,t))||o.planks&&(o.k!=="board"||!o.deck||!s(o.deck,t)||!s(o.planks,c=>s(c,t))||o.planks.length!==o.pts.length-1||o.planks.some((c,h)=>c.length!==1+Lg(o.pts[h],o.pts[h+1])))||o.deck&&(!s(o.deck,c=>c==null||t(c))||o.deck.length!==o.pts.length)||o.heights&&(!s(o.heights,t)||o.heights.length!==o.pts.length)))||!n.works.some(o=>o.k==="center")||!s(n.garden,o=>o&&i(o.p)&&Object.hasOwn(Ps,o.kind))||n.clearedPlants!=null&&!s(n.clearedPlants,o=>typeof o=="string")||n.rides!=null&&!s(n.rides,o=>o&&r(o.site)&&ze(n.works[o.site].k)&&t(o.at))?!1:s(n.people,o=>{if(!o||!e(o.id)||o.id<0||o.id>=n.people.length)return!1;if(o.finished)return!0;if(o.trip&&!Array.isArray(o.used)||o.used&&!s(o.used,r)||o.bed!=null&&!r(o.bed)||o.trip&&(!s(o.trip,h=>h&&r(h.id)&&i(h.a)&&i(h.b))||!e(o.edge)||!o.trip[o.edge]||!t(o.f)))return!1;let c=o.visit;return!c||!!o.trip&&r(c.id)&&oe(n.works[c.id].k)&&i(c.q)&&s(c.route,i)&&(c.stage==="pickup"||s(c.back,i))})}function Sr(n){if(!Kh(n))throw Error("Invalid local game");if(Ln=n.works.filter(t=>Tn(t.k)),wh=!1,y=n,os=Zr,Cs=[1,3,8].includes(n.speed)?n.speed:1,si=y.phase==="open"&&!!n.paused,Xh(),y.phase==="build"&&(y.people=[]),n.camera?.focus?.length===3?(Nn.fromArray(n.camera.focus),Be=n.camera.angle,en=n.camera.pitch,ne=n.camera.span):B1(),bh(),!y.rides&&(y.rides=[],y.phase==="open")){let t=y.people.filter(e=>!e.trip&&!e.finished).length;y.people=y.people.filter(e=>e.trip||e.finished),y.people.forEach((e,i)=>e.id=i),$g(Math.min(t,Math.max(0,Hi().total-y.people.length)))}if(y.phase==="open"&&!(n.revision>=2)&&y.people.length>Hi().total){let t=y.people.filter(i=>i.trip),e=y.people.filter(i=>!i.trip).slice(0,Math.max(0,Hi().total-t.length));y.people=t.concat(e),y.people.forEach((i,s)=>i.id=s),Rc()}op(),wh=!0}function Fn(){if(!wh||ks&&y.difficulty!=="showcase")return!1;if(y.difficulty==="showcase")try{return localStorage.setItem(bp,da()),!0}catch{return te("\u5C55\u793A\u9032\u5EA6\u5132\u5B58\u5931\u6557"),!1}if(!Xi&&wh&&di||lc)return!1;try{let n=da();return n===di?!0:localStorage.getItem(pc)!==(di||null)?(lc=!0,te("\u5176\u4ED6\u8996\u7A97\u5DF2\u66F4\u65B0\u9032\u5EA6\u3002\u81EA\u52D5\u5B58\u6A94\u66AB\u505C\uFF0C\u8ACB\u91CD\u65B0\u958B\u555F\u6216\u624B\u52D5\u5B58\u6A94\u3002"),!1):(localStorage.setItem(pc,n),di=n,!0)}catch{return lc=!0,te("\u7121\u6CD5\u81EA\u52D5\u5B58\u6A94\uFF0C\u8ACB\u78BA\u8A8D\u672C\u6A5F\u700F\u89BD\u5668\u5132\u5B58\u7A7A\u9593\u3002"),!1}}function BS(){clearTimeout(rg),rg=setTimeout(Fn,450)}function zS(){for(let[n,t]of Iw.entries()){if(t.length===2){y.works.push({k:"bridge",pts:t,cost:0});continue}let e;for(let i=1;i<t.length;i++){let s=t.slice(i-1,i+1),r=Dn({k:"path",pts:s}).grade;if(cn(s).some(c=>Un(c.x,c.z)>0)){e?.k==="bridge"?e.pts[1]=t[i]:(e={k:"bridge",pts:s,cost:0},y.works.push(e));continue}let a=r>1?"ladder":r>.6?"stone":r>.48||n===2&&i<=5?"board":"path",o=n%5===3?"concrete":n%3===1?"gravel":"dirt";e?.k===a?e.pts.push(t[i]):(e={k:a,pts:s,paving:o,cost:0},y.works.push(e))}}for(let[n,t,e]of Pw){let i;for(let a=0;a<55;a++){let o=a*2.39996,c=.42+a*.017,h=Tr([t+c*Math.sin(o),e+c*Math.cos(o)]),l=qn(n,h);if(!(l.reason||!l.center.q)&&((!i||i.d.delta>l.delta)&&(i={p:h,d:l}),l.delta<.045))break}if(!i)continue;let{p:s,d:r}=i;y.works.push({k:"flat",pts:[s],level:St(...s),r:.12,pad:[r.x0,r.x1,r.z0,r.z1],cost:0}),y.works.push({k:n,pts:[s],r:n==="lodge"?.45:n==="tap"?.23:.34,entry:r.center.q,cost:0,stock:n==="shop"?20:0})}for(let[n,t]of It.gardens||[[14.3,21],[16.7,21],[18.8,19],[9.9,21],[23,11],[26,17.3],[19,11],[22.6,20.6],[6.9,7.9]])for(let e=0;e<16;e++){let i=[n+Math.cos(e*2.4)*(.4+e*.051),t+Math.sin(e*2.4)*(.4+e*.051)];Zh(i)&&y.garden.push({p:i,kind:["cherry","maple","bloom","fir","reed"][e%5]})}y.weather=0,y.season=0,y.phase="open",y.reputation=90}var bp=cs+".showcase",rh=null;function VS(n=!1){if(y.difficulty==="showcase")return;Fn(),rh=JSON.parse(da());let t;if(n)try{t=JSON.parse(localStorage.getItem(bp))}catch{}if(t?.difficulty==="showcase"&&Kh(t))Sr(t);else{Sh("showcase"),ap();for(let e=0;e<125;e++)c1(.025);It.sea?z1():(Nn.set(...It.showcaseView||[15.8,.54,17.9]),Be=It.islands?0:-.31,en=It.islands?.85:.64,ne=It.islands?Math.max(32,22*innerWidth/innerHeight):16,ri()),Rc()}zi=null,Ch(),kn(),Fn(),te("\u5C55\u793A\u5712\u5340 \xB7 \u53F3\u4E0B\u89D2\u300C\u5168\u5340\u300D\u53EF\u67E5\u770B\u5B8C\u6574\u8DEF\u7DB2\u3002\u9032\u5EA6\u7368\u7ACB\u5132\u5B58\u3002")}function Sh(n){cc=new WeakMap,Ln=[],os=Zr,Gi=[],y=Xd(),y.works=y.works.map(t=>({...t})),y.difficulty=n,y.cash=Pc[n][1],Ct.array.set(qd),n==="hard"&&(y.works=[{...zd[0]}]),(n==="easy"||n==="showcase")&&(y.works[0].paving="gravel",y.works.splice(1,0,{k:"path",pts:Lw,paving:"dirt",cost:0}));for(let[t,e]of kw.slice(0,n==="easy"||n==="showcase"?4:n==="normal"?2:0)){let i=qn(t,e);if(i.reason)throw Error(Ft[t][0]+i.reason);y.works.push({k:"flat",pts:[e],level:St(...e),r:.12,pad:[i.x0,i.x1,i.z0,i.z1],cost:0}),y.works.push({k:t,pts:[e],r:t==="lodge"?.45:t==="tap"?.23:.34,entry:i.center.q,cost:0,stock:t==="shop"?20:0})}n==="showcase"&&zS(),Sr(y)}function HS(n){try{let t=JSON.parse(localStorage.getItem(n));if(!Kh(t))return te("\u5C1A\u7121\u53EF\u8B80\u53D6\u7684\u5B58\u6A94\u3002");if(!confirm(y.difficulty==="showcase"?"\u8B80\u53D6\u624B\u52D5\u5132\u5B58\u7684\u5C55\u793A\u9032\u5EA6\uFF1F":"\u8981\u8B80\u53D6\u9019\u4EFD\u9032\u5EA6\u55CE\uFF1F\u9019\u5C07\u53D6\u4EE3\u76EE\u524D\u7684\u81EA\u52D5\u9032\u5EA6\u3002"))return;if(y.difficulty!=="showcase"){if(localStorage.getItem(pc)!==(di||null))return te("\u5176\u4ED6\u8996\u7A97\u5DF2\u66F4\u65B0\u9032\u5EA6\uFF0C\u8ACB\u91CD\u65B0\u8F09\u5165\u3002");$1(t.difficulty)}Sr(t),Ch(),Fn(),te("\u5DF2\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\u3002")}catch{te("\u7121\u6CD5\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\uFF0C\u539F\u8CC7\u6599\u4ECD\u4FDD\u7559\u3002")}}k("save").onclick=()=>{try{localStorage.setItem(P1(),da()),te("\u5DF2\u624B\u52D5\u5B58\u6A94\uFF0C\u4E0D\u542B\u5C1A\u672A\u65BD\u5DE5\u7684\u8349\u7A3F\u3002"),Fn()}catch{te("\u672C\u6A5F\u5B58\u6A94\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5132\u5B58\u6B0A\u9650\u8207\u7A7A\u9593\u3002")}};k("load").onclick=()=>HS(P1());k("newGame").onclick=()=>{let n=y.difficulty==="showcase";Q1(),n||(Es.value="new",Tp())};function GS(){try{if(di=localStorage.getItem(pc)||"",di){Sr(JSON.parse(di));return}let n=It.id==="national-park"&&JSON.parse(localStorage.getItem("mountain.v2.local"));if(n?.works?.length&&Array.isArray(n.people)&&confirm("\u627E\u5230\u820A\u7248\u5B58\u6A94\u3002\u5730\u5F62\u5DF2\u66F4\u65B0\uFF0C\u90E8\u5206\u8DEF\u6BB5\u53EF\u80FD\u4E0D\u9069\u7528\u3002\u8981\u532F\u5165\u5DE5\u7A0B\u526F\u672C\u55CE\uFF1F")){let t={...Xd(),...n,difficulty:"normal",phase:"build",people:[],garden:[]};t.works.push(...zd),Sr(t),Fn();return}}catch{ks=!!di,lc=!ks,Sh("normal"),te("\u539F\u9032\u5EA6\u7121\u6CD5\u8B80\u53D6\uFF0C\u8ACB\u9078\u624B\u52D5\u5B58\u6A94\u6216\u65B0\u5712\u5340\u3002");return}Sh("normal"),Fn()}window.addEventListener("pagehide",Fn);document.addEventListener("visibilitychange",()=>{document.hidden&&Fn()});setInterval(Fn,5e3);var cr=0,la=!1,k1=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),Fd=(n,t=100)=>Math.round(Ie(t?n/t:0,0,1)*100),ni=(n,t=2)=>'<div class="tiles" style="--cols:'+t+'">'+n.map(([e,i])=>"<div><span>"+e+"</span><strong>"+i+"</strong></div>").join("")+"</div>",ce=(n,t)=>'<div class="metric"><span>'+n+"</span><b>"+t+"</b></div>",mc=(n,t=100,e="mint")=>'<div class="track '+e+'"><div style="width:'+Fd(n,t)+'%"></div></div>',xi=(n,t,e,i=t,s="mint")=>'<div class="barRow"><span>'+n+"</span>"+mc(t,e,s)+"<b>"+i+"</b></div>",Ns=n=>'<div class="dashNote">'+n+"</div>",xn=n=>'<div class="dashTitle">'+n+"</div>";function L1(){let{counts:n,facilityLimit:t,transit:e}=Hi();return ce("\u8A2D\u65BD\u914D\u984D",t+" \u4EBA")+ce("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",e+" \u4EBA")+Object.entries(n).map(([i,s])=>xi(Ft[i][0],s,t,s+" \u4EBA")).join("")}function WS(n){return'<div class="scores">'+ce("\u6EFF\u610F\u5EA6",n.rated?Math.round(n.points/n.rated)+" \u5206 \xB7 "+n.rated+" \u8A55":"\u5F85\u56DE\u7A0B\u8A55\u5206")+mc(n.rated?n.points/n.rated:0)+ce("\u5712\u5340\u53E3\u7891",Math.round(y.reputation??75)+" \u5206")+mc(y.reputation??75,100,"gold")+"</div>"}var mr=-1,is=!1;function XS(n){if(ze(n.k)){if(!gn(n))return'<div class="board">'+xn(Ft[n.k][0])+Ns("\u5F85\u63A5\u901A \xB7 \u8ACB\u63A5\u56DE\u806F\u5916\u9053\u8DEF\u4E26\u4FDD\u6301\u51FA\u5165\u53E3\u66A2\u901A\u3002")+'<button id="backLive">\u8FD4\u56DE</button></div>';let c=ls(),h=n.k==="bus",l=(y.rides||[]).filter(f=>!f.cancelled&&y.works[f.site]===n&&!f.pickup),u=l.filter(f=>f.at<=c&&(!f.leave||c<f.leave)).length;return'<div class="board">'+xn(Ft[n.k][0])+ce(h?"\u4ECA\u65E5\u5230\u7AD9":"\u5DF2\u505C\u8ECA\u4F4D",h?l.filter(f=>f.at<=c&&f.at>=y.day*24).length+" / 4 \u73ED":u+" / "+Fi(n)+" \u683C")+ce("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",vh(n)+" \u4EBA")+ce("\u4ECA\u65E5\u4E0B\u8ECA",(n.served||0)+" \u4EBA")+ce("\u63A5\u5F85\u914D\u984D","+"+dh(n)+" \u4EBA")+'<button id="backLive">\u8FD4\u56DE</button></div>'}let[t,,e]=aa[n.k],{serving:i,queue:s}=Qg(n),r=s.length,a=i.length,o=gn(n);return'<div class="board">'+ce(Ft[n.k][0],o?y.phase==="build"?"\u9589\u5712":a>=t?"\u5DF2\u6EFF":e:"\u5F85\u63A5\u901A")+ce(n.k==="lodge"?"\u5165\u4F4F\u5E8A\u4F4D":"\u4F7F\u7528\u4EBA\u6578",a+" / "+t)+mc(a,t,a===t?"gold":"mint")+ni([["\u6392\u968A",r+" \u4EBA"],["\u4ECA\u65E5\u670D\u52D9",(n.served||0)+" \u4EBA\u6B21"]])+(n.k==="dock"?ce("\u6E21\u8F2A",n.sail?n.sail.to?n.sail.arrived?"\u8FD4\u822A\u4E2D":"\u524D\u5F80\u5C0D\u5CB8":It.sea?"\u89C0\u6D77\u4E2D":"\u904A\u6E56\u4E2D":up(n).length?It.sea?"\u6CBF\u5CB8\u63A5\u99C1":"\u540C\u6E56\u63A5\u99C1":It.sea?"\u89C0\u6D77\u904A\u8239":"\u74B0\u6E56\u904A\u8239"):"")+(n.k==="shop"?ce("\u5269\u9918\u88DC\u7D66",n.stock+" \u4EFD"):"")+ce("\u4ECA\u65E5\u71DF\u6536",le(n.takings||0))+Ns(Ft[n.k][2])+'<button id="backLive">\u8FD4\u56DE'+(y.phase==="build"?"\u67E5\u770B\u8CC7\u8A0A":"\u5712\u5340\u52D5\u614B")+"</button></div>"}function qS(){let{total:n}=Hi(),t=y.people.length,e=eo(),i=Math.max(0,n-t);return'<div class="board"><div class="quotaTop"><div class="quotaRing" style="--arc:'+Fd(t,n)+'%"><strong>'+Fd(t,n)+"%</strong></div><div>"+xn("\u6BCF\u65E5\u914D\u984D \xB7 "+n+" \u4EBA")+ce("\u5DF2\u5206\u914D",t)+ce("\u5269\u9918\u540D\u984D",i)+'</div></div><button id="quotaToggle" aria-expanded="'+la+'">\u8A2D\u65BD\u914D\u984D\u660E\u7D30 <span>'+(la?"\u2212":"\uFF0B")+"</span></button>"+(la?L1():"")+ni([["\u76EE\u524D\u5728\u5712",Ec()+" \u4EBA"],["\u4ECA\u65E5\u5165\u5712",e.entries+" \u4EBA"]])+'<div class="moneyStrip">'+ce("\u4ECA\u65E5\u6536\u5165",le(y.income))+"</div>"+WS(e)+Ns("\u9EDE\u9078\u8A2D\u65BD\u770B\u4F7F\u7528\u7387\uFF0C\u9EDE\u9078\u65C5\u5BA2\u770B\u884C\u7A0B")+"</div>"}function YS(n){return'<div class="board">'+ce((n.trek?"\u9577\u7A0B\u5065\u8173\u5BA2":n.family?"\u89AA\u5B50\u5BA2":"\u5065\u8173\u5BA2")+" #"+(Ui+1),k1(n.reason))+(no(n)?ce("\u4F86\u5712\u4EA4\u901A",no(n).bus?"\u516C\u8ECA":"\u6C7D\u8ECA"):"")+xi("\u9AD4\u529B",n.energy,100,Math.round(n.energy))+xi("\u6C34\u5206",n.water,100,Math.round(n.water),"blue")+(n.rating!=null?ce("\u6EFF\u610F\u5EA6",n.rating+" \u5206"):"")+'<button id="backLive">\u8FD4\u56DE\u5712\u5340\u52D5\u614B</button></div>'}function ZS(n){let t=[["\u7F3A\u6C34",n.thirst],["\u75B2\u52DE",n.tired],["\u5929\u8272\u665A",n.late],["\u6EFF\u5E8A",n.full]];return ni([["\u5728\u5C71",y.people.filter(e=>e.trip&&e.ticketed!==!1&&!e.finished&&!e.sleep).length],["\u4F4F\u5BBF",y.people.filter(e=>e.sleep).length],["\u5DF2\u5165\u5712",n.entries]],3)+xn("\u65C5\u7A0B\u9032\u5EA6")+xi("\u5B8C\u7A0B",y.done,y.done+y.back,y.done+" \u4EBA")+xi("\u6298\u8FD4",y.back,y.done+y.back,y.back+" \u4EBA","peach")+xn("\u6298\u8FD4\u539F\u56E0")+ni(t,4)+xn("\u6CBF\u7DDA\u670D\u52D9")+ni([["\u6DBC\u4EAD\u4F11\u606F",n.rests+" \u6B21"],["\u98F2\u6C34",n.drinks+" \u6B21"],["\u6392\u968A\u4EBA\u5206",Math.round(y.wait*60)]],3)}function JS(n){return xn("\u4ECA\u65E5\u6536\u5165 \xB7 \u672A\u6263\u990A\u8B77")+'<div class="balance">'+le(y.income)+"</div>"+xi("\u9580\u7968",n.entries*25,y.income,le(n.entries*25),"gold")+xi("\u8CA9\u8CE3\u90E8",n.sales*40,y.income,le(n.sales*40))+xi("\u5C71\u838A",n.beds*180,y.income,le(n.beds*180),"blue")+'<div class="rule"></div>'+ce("\u4ECA\u65E5\u65BD\u5DE5\u8CBB",le(y.spent))+ce("\u6536\u652F\u5DEE\u984D \xB7 \u672A\u6263\u990A\u8B77",le(y.income-y.spent))+ni([["\u958B\u653E\u6B65\u9053",yr.toFixed(1)+" km"],["\u53EF\u9054\u7BC0\u9EDE",va.length+1]])+Ns("\u6BCF\u65E5\u5348\u591C\u7D50\u7B97\u990A\u8B77\u53CA\u904B\u88DC\u8CBB\u7528")}function $S(n){if(typeof n!="string"||!n.includes("\u53EF\u63A5\u65B0\u5BA2"))return;let t=n.split("<br>").map(w=>(w.replaceAll(",","").match(/-?\d+/g)||[]).map(Number));if(t.length!==12||[1,2,1,1,3,1,2,2,2,4,null,2].some((w,M)=>w!==null&&t[M].length!==w)||![1,3].includes(t[10].length))return;let[[e],[i,s],[r],[a],[o,c,h],[l],[u,f],[d,g],[x,m],[p,S,_,v],A,[T,E]]=t;if(f!==u*25||d%40||g%180||i!==f+d+g||i-s-r!==a)return;let I=A.length===3?A[1]:0;return{day:e,income:i,spent:s,upkeep:r,net:a,done:o,back:c,sleep:h,wait:l,demand:T,limit:E,reputation:A.at(-1),daily:{entries:u,sales:d/40,beds:g/180,rests:x,drinks:m,thirst:p,tired:S,late:_,full:v,rated:I,points:I*A[0]}}}function KS(){let n=y.lastReport||$S(y.last);if(!n)return y.last?String(y.last).split("<br>").map(e=>Ns(k1(e))).join(""):Ns("\u5C1A\u7121\u7D50\u7B97\u7D00\u9304\uFF0C\u71DF\u904B\u7D50\u675F\u5F8C\u986F\u793A\u3002");let t=n.daily;return xn("\u7B2C "+Number(n.day)+" \u65E5 \xB7 \u7D50\u7B97\u6DE8\u984D")+'<div class="balance">'+le(n.net)+"</div>"+ce("\u7E3D\u6536\u5165",le(n.income))+ce("\u65BD\u5DE5\u8CBB",le(n.spent))+ce("\u990A\u8B77\u53CA\u904B\u88DC",le(n.upkeep))+ni([["\u5B8C\u7A0B",n.done],["\u6298\u8FD4",n.back],["\u4F4F\u5BBF",n.sleep]],3)+ni([["\u9694\u65E5\u9700\u6C42",n.demand+" \u4EBA"],["\u53EF\u63A5\u65B0\u5BA2",n.limit+" \u4EBA"]])+xn("\u65C5\u5BA2\u8A55\u50F9")+ce("\u6EFF\u610F\u5EA6",t.rated?Math.round(t.points/t.rated)+" \u5206 \xB7 "+t.rated+" \u8A55":"\u5F85\u56DE\u7A0B\u8A55\u5206")+ce("\u5712\u5340\u53E3\u7891",n.reputation+" \u5206")+'<details class="history"><summary>\u7576\u65E5\u71DF\u904B\u660E\u7D30</summary>'+ni([["\u5165\u5712",t.entries],["\u6392\u968A\u4EBA\u5206",n.wait],["\u4F11\u606F",t.rests],["\u98F2\u6C34",t.drinks]])+xi("\u9580\u7968",t.entries*25,n.income,le(t.entries*25),"gold")+xi("\u8CA9\u8CE3\u90E8",t.sales*40,n.income,le(t.sales*40))+xi("\u4F4F\u5BBF",t.beds*180,n.income,le(t.beds*180),"blue")+ni([["\u7F3A\u6C34",t.thirst],["\u75B2\u52DE",t.tired],["\u5929\u8272\u665A",t.late],["\u6EFF\u5E8A",t.full]],4)+"</details>"}function jS(){let n={},t=y.works.filter(r=>oe(r.k)),e=t.filter(gn).length;for(let r of y.works){if(!un(r.k)||r.closed)continue;let a=r.k==="path"?r.paving||"dirt":r.k;n[a]=(n[a]||0)+Dn(r).km}let s=Object.entries(n).sort((r,a)=>a[1]-r[1]).map(([r,a],o)=>xi((Tc[r]||Ft[r])[0],a,yr,a.toFixed(2)+" km",["gold","mint","blue","peach"][o%4])).join("");return'<div class="engTop"><div>'+xn("\u958B\u653E\u8DEF\u7DDA\u7E3D\u9577")+'<div class="balance">'+yr.toFixed(2)+" km</div></div><div>"+xn("\u672C\u6B21\u65BD\u5DE5")+'<div class="balance">'+le(y.spent)+"</div></div></div>"+(s||Ns("\u5C1A\u672A\u92EA\u8A2D\u6B65\u9053\uFF0C\u5F9E\u904A\u5BA2\u4E2D\u5FC3\u958B\u59CB\u9078\u7DDA\u3002"))+'<div class="rule"></div>'+ce("\u8A2D\u65BD\u63A5\u901A\u9032\u5EA6",e+" / "+t.length+" \u5EA7")+mc(e,t.length)+ni([["\u53EF\u9054\u7BC0\u9EDE",va.length+1],["\u5DF2\u7A2E\u690D\u7269",y.garden.length+" \u682A"],["\u5F85\u63A5\u901A",t.length-e+" \u5EA7"]],3)+ce("\u81EA\u5EFA\u99AC\u8DEF",y.works.filter(r=>r.k==="street").reduce((r,a)=>r+Dn({k:"street",pts:a.pts}).km,0).toFixed(2)+" km")+ce("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",Hi().transit+" \u4EBA")+ce("\u6BCF\u65E5\u63A5\u5F85\u914D\u984D",Hi().total+" \u4EBA")+(e<t.length?'<button class="jumpList" data-page="1">\u67E5\u770B\u5F85\u63A5\u901A\u8A2D\u65BD\u3000\u2192</button>':"")}function QS(){let n=y.works.map((i,s)=>({o:i,id:s})).filter(({o:i})=>oe(i.k)),t=n.filter(({o:i})=>!gn(i)),e=({o:i,id:s})=>'<button class="siteRow" data-site="'+s+'"><span>'+Ft[i.k][0]+"</span><span>"+(gn(i)?"\u914D\u984D +"+dh(i):"\u5F85\u63A5\u901A")+"</span><span>\u5B9A\u4F4D \u2197</span></button>";return(t.length?xn("\u5F85\u63A5\u901A \xB7 "+t.length+" \u5EA7")+t.map(e).join(""):Ns("\u6240\u6709\u8A2D\u65BD\u5DF2\u63A5\u901A"))+xn("\u5DF2\u63A5\u901A \xB7 "+(n.length-t.length)+" \u5EA7")+n.filter(({o:i})=>gn(i)).map(e).join("")}k("reportBody").onclick=n=>{let t=n.target.closest("[data-page]"),e=n.target.closest("[data-site]");if(t){cr=1,wp();return}if(!e||y.phase!=="build")return;let i=y.works[Number(e.dataset.site)];if(!i||!oe(i.k))return;let[s,r]=i.pts[0];Nn.set(s,St(s,r)+.16,r),ne=4.8,ri(),_a(null)};function wp(){let n=y.phase==="build",e=(n?["\u5DE5\u7A0B","\u8A2D\u65BD","\u914D\u984D","\u4E0A\u6B21\u7D50\u7B97"]:["\u6536\u652F","\u65C5\u5BA2","\u4E0A\u6B21\u7D50\u7B97"]).map((s,r)=>'<button data-page="'+r+'" aria-pressed="'+(r===cr)+'">'+s+"</button>").join("");k("reportNav").dataset.key!==e&&(k("reportNav").innerHTML=e,k("reportNav").dataset.key=e,k("reportBody").scrollTop=0);let i=cr===(n?3:2)?KS():n?cr===1?QS():cr===2?xn("\u6BCF\u65E5\u914D\u984D \xB7 "+Hi().total+" \u4EBA")+L1():jS():cr?ZS(eo()):JS(eo());k("reportBody").lastMarkup!==i&&(k("reportBody").innerHTML=i,k("reportBody").lastMarkup=i)}k("reportNav").onclick=n=>{let t=n.target.closest("button[data-page]");t&&(cr=Number(t.dataset.page),wp())};k("details").onclick=n=>{if(n.target.closest("#quotaToggle"))la=!la;else if(n.target.closest("#backLive"))Ui=mr=-1,is=!1,Mh(!0),Qe();else return;kn()};function kn(){if(Xh(),y.phase==="open"&&mt.length&&Z!=="look"&&sc){let n=pt;(Z==="demolish"||Z==="close"||sc.trim||pt==="\u8CC7\u91D1\u4E0D\u8DB3"||sc.cost>y.cash)&&(Mp(),n!==pt&&Qe())}if(k("cash").textContent=le(y.cash),k("newGame").textContent=y.difficulty==="showcase"?"\u5C55\u793A \xB7 \u56DE\u9996\u9801":Pc[y.difficulty][0]+" \xB7 \u91CD\u73A9",k("time").textContent=y.phase==="build"?"\u9589\u5712 \xB7 \u65BD\u5DE5\u4E2D":Ec()+" \u4EBA\u5728\u5712\u3000\u7B2C "+y.day+" \u65E5\u3000"+Math.floor(y.hour)+":"+String(Math.floor(y.hour%1*60)).padStart(2,"0"),k("stats").hidden||wp(),Oi&&is?.k==="tunnel"&&Z==="look"){let n=TS(is),t=k("details");(t.lastMarkup!==n||!t.querySelector(".board"))&&(t.innerHTML=n,t.lastMarkup=n)}if(Oi&&!is&&(y.phase==="open"||mr>=0||Ui>=0)&&Z==="look"){let n=mr>=0?XS(y.works[mr]):Ui>=0&&y.people[Ui]?YS(y.people[Ui]):qS(),t=k("details");(t.lastMarkup!==n||!t.querySelector(".board"))&&(t.innerHTML=n,t.lastMarkup=n)}}var ss=new Ke,Fe=document.createElement("div");Ve.add(ss);Fe.id="guide";Fe.hidden=!0;document.body.append(Fe);var Hn=ve(ss,new ir(.65,1,32),16769672,new it,!0);Hn.rotation.x=-Math.PI/2;var Le=new Ts(new Qt,new Qi);ss.add(Le);ss.visible=!1;for(let n of[Hn,Le])n.material.depthTest=!1,n.material.depthWrite=!1,n.renderOrder=30;var gr=null,Sn=!0,Xr=n=>En(n)||vr(n),Tr=n=>n.map(t=>Math.round(t*at)/at),na=new Ke;Ve.add(na);var Th="";function D1(n){let t=[];for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){let s=Tr([n[0]+e/at,n[1]+i/at]),r=qn(Z,s);t.push({q:s,d:r,step:e*e+i*i})}return t}function U1(n){return n.reason?16734535:n.ready?2420127:16761667}function tT(n){let t=[n[0],n[1],Z,Ce].join("/");if(na.visible=!0,t!==Th){Th=t,Nh(na);for(let{q:e,d:i,step:s}of D1(n)){let r=ve(na,new Ja(s?.032:.042,14),U1(i),an(e,.027),!0);r.rotation.x=-Math.PI/2,r.material.depthTest=!1,r.material.depthWrite=!1,r.renderOrder=37;let a=ve(na,new ir(s?.032:.042,s?.039:.05,14),s?1324333:16777215,an(e,.027),!0);a.rotation.x=-Math.PI/2,a.material.depthTest=!1,a.material.depthWrite=!1,a.renderOrder=38}}}var so=document.createElement("button");so.id="nearbySite";so.textContent="\u79FB\u81F3\u9130\u8FD1\u53EF\u7528\u683C";so.hidden=!0;k("levelSite").before(so);function N1(){if(!(!En(Z)||!mt.length))return D1(mt[0]).filter(n=>n.step&&!n.d.reason).sort((n,t)=>n.step-t.step||Number(t.d.ready)-Number(n.d.ready)||n.d.cost-t.d.cost)[0]}so.onclick=()=>{let n=N1();!n||!Os()||(mt=[n.q],Di=vp(n.q),Qe())};function og(n,t){Fe.hidden=!1,Fe.textContent=t,Fe.style.left=Math.max(0,Math.min(innerWidth-Fe.offsetWidth-8,n.clientX+17))+"px",Fe.style.top=Math.max(4,n.clientY-48)+"px"}function Bi(){Le.material.depthTest=!0,Le.renderOrder=0,na.visible=!1,Th="",Sn=!0,gr=null,ss.visible=!1,Fe.hidden=!0}function hc(n){let t=new $a;return t.setFromCamera(new Et(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),qe),t}function Eh(n){let t=n.intersectObjects([Fs,Dh,...rs])[0];if(!oe(Z)&&!be(Z))return t;for(let e of Ln){let i=n.ray.intersectPlane(new Si(new it(0,1,0),-e.level),new it);if(!i||!As(e,i.x,i.z))continue;let s=i.distanceTo(n.ray.origin);(!t||s<t.distance)&&(t={point:i,distance:s,deck:e})}return t}function Ad(n,t){let e,i=Ie(12*ne/innerWidth,.1,.22);function s(r,a,o){let c=Ot(n,r),h=a==="street"?mp:Ls(o);if(!t&&c.d>h+i)return;let l=c.q,u=[r[c.i],r[c.i+1]].filter(Boolean).sort((d,g)=>rt(d,n)-rt(g,n))[0];if(rt(u,l)<i&&rt(u,n)<h+i&&(l=u),!t&&mt.length&&rt(l,mt.at(-1))<.06||a==="tunnel"&&rt(l,r[0])>.001&&rt(l,r.at(-1))>.001||!t&&a!=="bridge"&&a!=="board"&&(lh(l)||c.d>h&&cn([n,l]).some(d=>lh([d.x,d.z]))))return;let f=c.d-(a==="bridge"?.015:0);(!e||f<e.score)&&(e={p:l,score:f,name:(o?Ft[a][0]:"\u806F\u5916\u9053\u8DEF")+"\u63A5\u9EDE",h:o?fn(o,l)-St(...l)+.06:.045})}if(t)s(t.pts,t.k,t);else{s(Xn,"street");for(let r of y.works)be(r.k)&&!r.closed&&r.k!=="cable"&&s(r.pts,r.k,r)}return e}function F1(n){let t=hc(n),e=Eh(t);if(!e)return;t.far=e.distance+.01;let i=t.intersectObjects(_e.children,!1)[0],s=i?.object.userData.work;if(e.deck&&(!s||Tn(s.k)))return{p:[e.point.x,e.point.z],name:Ft[e.deck.k][0]+"\u63A5\u9EDE",h:.06};if(Z!=="cable"&&!s?.closed){let l=[e.point.x,e.point.z],u=i?[i.point.x,i.point.z]:l;if(s&&be(s.k)&&s.k!=="cable"){let f=Ad(u,s);if(f)return f}if(s&&(Ds(s.k)||Z==="street"&&ze(s.k))){let f=br.get(s);return f&&rt(u,f.q)<.09?Ad(f.q,f.main?void 0:y.works[f.id]):{p:Ud(s,mt.at(-1)||u),name:Ft[s.k][0]+"\u5730\u57FA\u63A5\u9EDE",h:.055}}if(!s){let f=Ad(l);if(f)return f;if(Z!=="street"){let d=y.works.filter(g=>Ds(g.k)).map(g=>({site:g,d:rt(l,Ic(vi(g),l))})).filter(g=>g.d<.14).sort((g,x)=>g.d-x.d)[0];if(d)return{p:Ud(d.site,mt.at(-1)||l),name:Ft[d.site.k][0]+"\u5730\u57FA\u63A5\u9EDE",h:.055}}}}if(Z==="street"&&!s){let l=[e.point.x,e.point.z];return mt.length?{p:l,name:"\u99AC\u8DEF\u5EF6\u4F38\u9EDE"}:{p:l,name:"\u8ACB\u5148\u9EDE\u9078\u806F\u5916\u9053\u8DEF\u3001\u99AC\u8DEF\u3001\u6B65\u9053\u6216\u6A4B\u6881",bad:!0}}if(s?.closed)return{p:[e.point.x,e.point.z],name:"\u8ACB\u5148\u91CD\u65B0\u958B\u653E\u8DEF\u7DDA",bad:!0};if(s?.k==="center")return{p:Oe,name:"\u904A\u5BA2\u4E2D\u5FC3\u767B\u5C71\u53E3",h:.16};if(s&&ze(s.k))return{p:s.pts[0],name:"\u8ACB\u63A5\u5230\u99AC\u8DEF\uFF0C\u907F\u958B\u8ECA\u7AD9\u6216\u505C\u8ECA\u5834",bad:!0};if(s&&oe(s.k))return{p:io(s),name:Ft[s.k][0]+"\u5165\u53E3",h:.12};let r=[e.point.x,e.point.z];if(ii(...r)>Vi-.15)return;let a=Ie(ne*9/innerWidth,.055,.27),o=y.works.find(l=>oe(l.k)&&rt(l.pts[0],r)<a);if(o&&!ze(o.k))return{p:o.k==="center"?Oe:io(o),name:Ft[o.k][0]+"\u5165\u53E3",h:.16};let c=s&&un(s.k)&&!s.closed;c&&(r=[i.point.x,i.point.z]);let h=c?{o:s,...Ot(r,s.pts)}:u1(r);if(h.d<a||c){let l=h.o.pts.filter(u=>rt(u,r)<a).sort((u,f)=>rt(u,r)-rt(f,r))[0];if(c&&s.k==="cable"){let u=s.pts.find(f=>rt(f,r)<Math.max(.21,a));if(u)return{p:u,name:"\u7E9C\u8ECA\u7AD9",h:.68}}if(h.o.k==="bridge"&&Z!=="cable"){let u=l||h.q;return{p:u,name:"\u6A4B\u9762\u63A5\u9EDE",h:wc(h.o,u)-St(...u)+.08}}if(l||!ro(h.o.k))return{p:l||h.q,name:Ft[h.o.k][0]+"\u63A5\u9EDE",h:.09};if(c)return{p:r,name:"\u8ACB\u9078"+Ft[h.o.k][0]+"\u5169\u7AEF",bad:!0}}return Z==="board"&&Wi(r)?{p:r,name:"\u6C34\u4E0A\u68E7\u9053",h:je(...r,Mc)-St(...r)+.25}:{p:r,name:"\u5730\u9762"}}function O1(n){if(Hn.visible=!0,Z==="river"){let l=Og(hc(n));if(!l){Bi();return}let{p:u,name:f,y:d}=l;ss.visible=!0,Le.visible=!!mt.length,Hn.position.set(u[0],d+.05,u[1]),Hn.scale.setScalar(Math.max(.09,ne*.008)),Hn.material.color.setHex(f==="\u5730\u9762"?16768086:2359251),Le.visible&&(Le.geometry.dispose(),Le.geometry=new Qt().setFromPoints(cn([mt.at(-1),u]).map(g=>g.add(new it(0,.08,0)))),Le.material.color.setHex(1636066)),Fe.hidden=!1,Fe.textContent=(mt.length?"\u9023\u81F3":"\u8D77\u9EDE \xB7 ")+f,Fe.style.left=Math.max(0,Math.min(innerWidth-Fe.offsetWidth-8,n.clientX+16))+"px",Fe.style.top=Math.max(4,n.clientY-45)+"px";return}if(En(Z)){let l=Eh(hc(n));if(!l){Bi();return}let u=S1(Tr([l.point.x,l.point.z]));tT(u);let f=qn(Z,u);Hn.visible=!1,ss.visible=Le.visible=!0,Le.geometry.dispose(),Le.geometry=new Qt().setFromPoints(yh(f)),Le.material.color.setHex(U1(f)),Fe.hidden=!1,Fe.textContent=f.reason||(f.deck?(Z==="slab"?"\u6700\u5927\u5761\u5EA6 "+yp(f.grade):"\u67B6\u8A2D\u6728\u53F0")+" \xB7 "+le(f.cost):f.support?Ft[f.support.k][0]+" \xB7 \u514D\u6574\u5730":f.autoLevel?"\u53EF\u76F4\u63A5\u5EFA\u9020 \xB7 \u514D\u8CBB\u6574\u5E73":f.ready?"\u5730\u9762\u5E73\u6574\uFF0C\u53EF\u5EFA\u9020":"\u5148\u6574\u5E73 \xB7 "+le(f.cost)+" \xB7 \u843D\u5DEE "+(f.delta*1e3).toFixed(1)+" m"),Fe.style.left=Math.max(0,Math.min(innerWidth-Fe.offsetWidth-8,n.clientX+16))+"px",Fe.style.top=Math.max(4,n.clientY-45)+"px";return}if(Z==="plant"||Xr(Z)){let l=hc(n).intersectObjects([Fs,Dh,...rs])[0];if(!l){Bi();return}let u=[l.point.x,l.point.z],f=Xr(Z)?Tr(u):u,d=+(Xr(Z)?k("size"):k("spread")).value*.1;if(Xr(Z)){if(vr(Z)){Hn.visible=!1,ss.visible=Le.visible=!0,Le.geometry.dispose(),Le.geometry=new Qt().setFromPoints(yh(Mg(f,Ce))),Le.material.color.setHex(16768086),og(n,Ft[Z][0]+" \xB7 400 \xD7 400 m \xB7 "+Ce*45+"\xB0");return}og(n,Ft[Z][0]+" \xB7 \u534A\u5F91 "+Math.round(d*1e3)+" m")}let g=Pn()==="erase"||Zh(f);Le.visible=!1,ss.visible=!0,Hn.position.copy(an(f,.055)),Hn.scale.setScalar(d||.13),Hn.material.color.setHex(Xr(Z)?16768086:Pn()==="erase"?16750401:g?5046178:16732215);return}let t=F1(n);if(!t){Bi();return}Le.material.depthTest=Z!=="tunnel",Le.renderOrder=Z==="tunnel"?36:0;let{p:e,name:i,h:s}=t,r=mt.length===1?I1(mt[0],e):mt.at(-1),a=s,o=t.bad||Fg(e)||Z==="board"&&!nn(...e)&&je(...e,Jr)<-.5,c=i;if(Le.visible=!1,r){let l=jd({k:Z,pts:Z==="board"&&mt.length>1?[...mt,e]:[r,e]}),{path:u,grade:f,km:d}=Dn(l);Z==="board"&&(a=u.at(-1).y-St(...e)+.09),o=o||u.some(g=>ii(g.x,g.z)>Vi-.15)||d<.06||f>Ft[Z][3]||(Z==="cable"?rt(r,e)<.36||u.some(Cg):Z==="bridge"?Pg(l)||u.some(g=>Bh(l,g)||g.y<Un(g.x,g.z)+.02):Z==="board"?Ug(u):Z==="tunnel"?!!Ng(l,u):u.some(g=>kd(g,l))),Le.geometry.dispose(),Le.geometry=new Qt().setFromPoints(u.map(g=>g.clone().add(new it(0,.09,0)))),Le.visible=!0,c+=" \xB7 "+d.toFixed(2)+" km \xB7 "+Math.round(f*100)+"%"+(Z==="board"&&f>.600001?" \xB7 \u6728\u968E":"")}let h=o?16733248:i==="\u5730\u9762"?851857:16766284;Hn.material.color.setHex(h),Le.material.color.setHex(h),Hn.position.copy(an(e,a||.045)),Hn.scale.setScalar(11*ne/innerWidth),ss.visible=!0,Fe.hidden=!1,Fe.textContent=(r?"\u7B2C "+(mt.length+1)+" \u9EDE \xB7 ":"\u8D77\u9EDE \xB7 ")+c,Fe.style.left=Math.max(0,Math.min(innerWidth-Fe.offsetWidth-8,n.clientX+17))+"px",Fe.style.top=Math.max(4,n.clientY-43)+"px"}Ye.addEventListener("pointermove",n=>{!k("drawer").hidden&&(be(Z)||Z==="river"||Z==="plant"||Xr(Z))&&!ae&&!n.buttons&&!(ro(Z)&&mt.length>=2)&&(gr=n)});Ye.addEventListener("pointerleave",Bi);Ye.addEventListener("pointerdown",Bi);function Ah(n){if(Z==="look"&&!Oi){k("drawer").hidden||te("\u8ACB\u5148\u9078\u64C7\u65BD\u5DE5\u5DE5\u5177\uFF0C\u6216\u5207\u63DB\u81F3\u300C\u67E5\u770B\u8CC7\u8A0A\u300D\u3002");return}if(k("drawer").hidden){if(Z==="look"&&n.pointerType!=="touch")return;Ma(!1)}if(Z==="river"){let a=Og(hc(n));if(!a)return te("\u8ACB\u9EDE\u9078\u5730\u5716\u4E0A\u7684\u6CB3\u5CB8\u6216\u5730\u9762");if(mt.length&&rt(mt.at(-1),a.p)<.025)return te("\u8ACB\u9078\u64C7\u4E0D\u540C\u7684\u6CB3\u9053\u63A5\u9EDE");mt.push(a.p),Qe(),document.querySelector("aside").scrollTop=9999;return}if(be(Z)){if(ro(Z)&&mt.length===2)return te(Ft[Z][0]+"\u5DF2\u9078\u5169\u7AEF\uFF0C\u8ACB\u78BA\u8A8D\u6216\u9000\u4E00\u6B65\u3002");let a=F1(n);if(!a||a.bad)return te(a?.name||"\u8ACB\u9078\u64C7\u5730\u57FA\u5167\u7684\u4F4D\u7F6E");let{p:o,name:c}=a,h=mt.length===1?I1(mt[0],o):mt.at(-1);if(h&&rt(o,h)<.06)return te("\u5169\u9EDE\u8DDD\u96E2\u904E\u8FD1");if(Fg(o))return te(Z==="street"?"\u99AC\u8DEF\u8ACB\u907F\u958B\u6C34\u57DF":"\u8ACB\u9078\u64C7\u4E7E\u5730\uFF0C\u8DE8\u6C34\u8ACB\u7528\u6A4B\u6881");mt.length===1&&(mt[0]=h),mt.push(o),Qe(),mt.length===1&&te("\u8D77\u9EDE\u5DF2\u9078\u5B9A \xB7 "+c+(Z==="cable"?"\uFF0C\u8ACB\u9EDE\u9078\u7D42\u7AD9":"\uFF0C\u8ACB\u9EDE\u4E0B\u4E00\u9EDE")),document.querySelector("aside").scrollTop=9999;return}let t=new $a,e=new Et(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2);if(t.setFromCamera(e,qe),Z==="demolish"){let a=t.intersectObjects([Fs,Dh,...rs])[0];a&&(t.far=a.distance+.08);let o=t.intersectObjects(_e.children,!1).find(c=>c.object.visible&&c.object.userData.work)?.object.userData.work;if(!o&&a){let c=t.intersectObjects(rs)[0]||a,h=[c.point.x,c.point.z],l=1/0;for(let u of y.works)if(u.k==="river"){let f=Ot(h,u.pts).d;f<=u.r*.52+.025&&f<l&&(l=f,o=u)}}on=y.works.indexOf(o),mt=o?[o.pts[0]]:[],Qe(),o||te("\u8ACB\u9EDE\u9078\u8981\u62C6\u9664\u7684\u5EFA\u7BC9\u3001\u8DEF\u7DDA\u6216\u4EBA\u5DE5\u6CB3\u9053"),document.querySelector("aside").scrollTop=9999;return}if(Z==="look"){let a=n.pointerType==="touch"?22:12;Ui=mr=-1,is=!1,Mh(!0);let o=t.intersectObjects(_e.children,!1)[0]?.object.userData.work;if(Tn(o?.k)){is=!0,k("details").innerHTML="<b>"+Ft[o.k][0]+"</b><br>\u53F0\u9762\u9AD8\u5EA6 "+Math.round(o.level*1e3)+" m \xB7 \u53EF\u76F4\u63A5\u5B89\u7F6E\u5EFA\u7BC9";return}if(o?.k==="street"){is=!0,k("details").innerHTML="<b>\u99AC\u8DEF</b>\u3000"+Dn(o).km.toFixed(2)+" km<br>"+(o.closed?"\u5DF2\u5C01\u9589":Gi.some(c=>c.work===o)?"\u5DF2\u9023\u63A5\u806F\u5916\u9053\u8DEF\uFF0C\u53EF\u5728\u8DEF\u65C1\u8A2D\u7F6E\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u3002":"\u5F85\u63A5\u901A\u806F\u5916\u9053\u8DEF");return}if(o&&oe(o.k)){mr=y.works.indexOf(o),kn();return}if(oc.forEach((c,h)=>{if(!c.visible&&!c.userData.car?.visible)return;let l=c.position.clone().project(qe),u=Math.hypot((l.x-e.x)*innerWidth/2,(l.y-e.y)*innerHeight/2);u<a&&(Ui=h,a=u)}),Ui>=0){kn();return}}if(Z==="plant"&&Pn()==="erase"&&!+k("spread").value){let a=Eh(t);a&&(t.far=a.distance+.001);let o=t.intersectObjects([...ua,...yg,...Mr.children],!1).find(c=>{let h=c.object.userData.plants?.[c.instanceId];return h&&!h.hidden});if(o){mt.push(o.object.userData.plants[o.instanceId].p.slice()),Qe(),k("panel").scrollTop=9999;return}}let i=Eh(t);if(!i)return te("\u8ACB\u5728\u5730\u5716\u7BC4\u570D\u5167\u9078\u9EDE");let s=[i.point.x,i.point.z];if(Xr(Z)&&(s=Tr(s)),ii(...s)>Vi-.15)return te("\u8ACB\u5728\u5730\u57FA\u5167\u5074\u65BD\u5DE5");let r=u1(s,!0);if(Z==="look"||Z==="close"){let a=t.intersectObjects(_e.children,!1)[0],o=a?.object.userData.work;if(o&&be(o.k)){let c=a.point;r={id:y.works.indexOf(o),o,d:0,q:Ot([c.x,c.z],o.pts).q}}}if(Z==="look"){let a=y.works.find(o=>oe(o.k)&&rt(o.pts[0],s)<.32);if(r.d<.25&&r.o.k==="tunnel"){is=r.o,kn();return}a?(mr=y.works.indexOf(a),kn()):r.d<.25?(is=!0,k("details").innerHTML="<b>"+Ft[r.o.k][0]+(r.o.k==="path"?" \xB7 "+Tc[r.o.paving||"dirt"][0]:"")+"</b>\u3000"+Dn(r.o).km.toFixed(2)+" km<br>"+(r.o.closed?"\u5DF2\u5C01\u9589":va.some(o=>o.links.some(c=>c.id===r.id))?"\u5DF2\u9023\u63A5\u767B\u5C71\u53E3":"\u5C1A\u672A\u9023\u901A")):(Mh(!0),Qe(),kn());return}if(Z==="close"){if(r.d>.3)return on=-1,mt=[],Qe(),te("\u8ACB\u9EDE\u9078\u99AC\u8DEF\u3001\u6B65\u9053\u3001\u6A4B\u6881\u6216\u7E9C\u8ECA");on=r.id,mt=[r.q]}else if(En(Z))ar=null,mt=[S1(s)],Di=vp(mt[0]);else{if(mt.length&&rt(s,mt.at(-1))<.06)return te(pt||"\u5DF2\u9078\u53D6\u6B64\u4F4D\u7F6E\uFF0C\u8ACB\u78BA\u8A8D\u65BD\u5DE5\u6216\u53E6\u9078\u4F4D\u7F6E\u3002");vr(Z)&&Fh.set(s,Ce),mt.push(s)}Qe(),document.querySelector("aside").scrollTop=9999}window.addEventListener("keydown",n=>{if(!Xi||n.key!=="Escape"||document.querySelector("dialog[open]"))return;if(!Hh.hidden){Ac(!1),ip.focus();return}if(!k("mapTips").hidden){Cc(!1),Gh.focus();return}let t=sp.find(e=>e.getAttribute("aria-expanded")==="true");if(t){_a(null),t.focus();return}wr=null,Us("look"),kn()});function ri(){Is=!0,Bi();let n=ne,t=n*innerHeight/innerWidth,e=Kr()?0:n*115/innerWidth,i=Kr()?t*.135:0;qe.left=-n/2-e,qe.right=n/2-e,qe.top=t/2-i,qe.bottom=-t/2-i,qe.position.copy(Nn).add(new it(75*Math.cos(en)*Math.sin(Be),75*Math.sin(en),75*Math.cos(en)*Math.cos(Be))),qe.lookAt(Nn),qe.updateProjectionMatrix(),qe.updateMatrixWorld();let s=[];vg.forEach((r,a)=>{let[,o,c]=Bd[a];r.position.set(o,St(o,c)+.49,c),r.scale.set(95*n/innerWidth,21*n/innerWidth,1);let h=r.position.clone().project(qe);r.visible=ih&&ne>6&&!(It.islands?a>=9&&ne>13:ne>28&&[1,3,4,7,10,12].includes(a))&&!s.some(l=>Math.abs(l.x-h.x)*innerWidth<200&&Math.abs(l.y-h.y)*innerHeight<50),r.visible&&s.push(h)})}function B1(){if(Nn.set(Oe[0]+.05,It.islands?St(...Oe):.27,Oe[1]-.5),Be=0,en=.69,It.sea){Nn.set(Oe[0]+1.65,St(...Oe),Oe[1]-1.2),en=.75,ne=Kr()?Ie(9*innerWidth/innerHeight,11,15):Ie(10*innerWidth/innerHeight,14.5,18),ri();return}ne=It.islands?Ie(6.5*innerWidth/innerHeight,8,12):Math.min(8,4.45*innerWidth/innerHeight),ri()}function z1(){Nn.set(16,0,It.islands?11.6:10),en=It.islands?.79:.72,Be=0,ne=Math.max(Kr()?40:39*innerWidth/Math.max(390,innerWidth-278),(It.islands?36.5:31)*innerWidth/innerHeight),ri()}function Sp(n){ne=Math.min(110,Math.max(1.8,ne*n)),ri()}k("reset").onclick=z1;k("plus").onclick=()=>Sp(.75);k("minus").onclick=()=>Sp(1.33);k("turn").onclick=()=>{Be+=Math.PI/4,ri()};Ye.onwheel=n=>{n.preventDefault(),Sp(Math.exp(n.deltaY*.001))};var ae,pa=!1;Ye.tabIndex=0;Ye.addEventListener("keydown",n=>{if(!(n.key!=="Enter"||n.repeat||n.isComposing||!Os()||Z==="look")){if(n.preventDefault(),k("drawer").hidden&&Ma(!1),!mt.length)return te("\u8ACB\u5148\u5728\u5730\u5716\u4E0A\u9078\u9EDE");if(k("build").disabled)return te(pt||"\u8ACB\u6AA2\u67E5\u65BD\u5DE5\u689D\u4EF6");k("build").click()}});window.addEventListener("keydown",n=>{Xi&&n.code==="Space"&&!n.repeat&&!Wh.contains(n.target)&&n.target!==Gh&&!k("mapNav").contains(n.target)&&!document.querySelector("dialog[open]")&&(n.preventDefault(),pa=!0,Ye.style.cursor="grab")});window.addEventListener("keyup",n=>{n.code==="Space"&&(pa=!1,ae||(Ye.style.cursor=""))});var pi=new Map,ns=null;function V1(){let[n,t]=pi.values();return t?{x:(n.x+t.x)/2,y:(n.y+t.y)/2,d:Math.max(8,Math.hypot(t.x-n.x,t.y-n.y)),r:Math.atan2(t.y-n.y,t.x-n.x)}:{x:n.x,y:n.y}}function H1(n){let t=ne/innerWidth,e=ne/(qe.right-qe.left),i=(n.x-innerWidth/2)*t+(qe.left+qe.right)*e/2,s=((n.y-innerHeight/2)*t-(qe.top+qe.bottom)*e/2)/Math.sin(en);return new it(i*Math.cos(Be)+s*Math.sin(Be),0,-i*Math.sin(Be)+s*Math.cos(Be))}function G1(n){if(!pi.size){ns=null;return}let t=V1();ns={p:t,tap:n,anchor:H1(t).add(Nn),angle:Be,pitch:en,span:ne,mode:Z,phase:y.phase}}function W1(n){if(!pi.has(n.pointerId)||(pi.set(n.pointerId,{x:n.clientX,y:n.clientY}),pi.size>2))return;let t=ns,e=V1(),i=t.p;t.tap&&Math.hypot(e.x-i.x,e.y-i.y)<9||(t.tap=!1,pi.size===2&&(ne=xe.clamp(t.span*i.d/e.d,1.8,110),Be=t.angle+Math.atan2(Math.sin(e.r-i.r),Math.cos(e.r-i.r)),en=xe.clamp(t.pitch+(e.y-i.y)*.005,.24,1.49)),Nn.copy(t.anchor).sub(H1(e)),ri())}function X1(n,t){if(!pi.has(n.pointerId))return;!t&&ns.tap&&Math.hypot(n.clientX-ns.p.x,n.clientY-ns.p.y)>=9&&W1(n);let e=!t&&ns.tap&&ns.mode===Z&&ns.phase===y.phase;pi.delete(n.pointerId),G1(!1),e&&Xi&&document.elementFromPoint(n.clientX,n.clientY)===Ye&&(Ye.focus({preventScroll:!0}),Ah(n))}function jh(){pi.clear(),ns=null,pa=!1,gc(),Bi()}window.addEventListener("blur",jh);document.addEventListener("visibilitychange",()=>{document.hidden&&jh()});Ye.oncontextmenu=n=>n.preventDefault();Ye.onpointerdown=n=>{if(n.pointerType==="touch"){if(n.preventDefault(),ae||!Xi)return;pi.set(n.pointerId,{x:n.clientX,y:n.clientY}),Ye.setPointerCapture(n.pointerId),G1(pi.size===1);return}if(!pi.size&&(ae&&ae.id===n.pointerId&&gc(),!(ae||n.button>2||n.isPrimary===!1))){if(n.preventDefault(),ae={id:n.pointerId,x:n.clientX,y:n.clientY,pan:n.button===1||pa,draw:n.button===0&&!pa,moved:!1},Ye.setPointerCapture&&Ye.setPointerCapture(n.pointerId),ae.draw&&Z!=="look"&&Os()){Ye.focus({preventScroll:!0}),ae.buildMode=Z;let t=mt.length,e=t&&(be(Z)||Z==="river")?an(mt.at(-1)).project(qe):null,i=e&&Math.hypot((e.x+1)*innerWidth/2-n.clientX,(1-e.y)*innerHeight/2-n.clientY)<28;Ah(n),ae.line=(be(Z)||Z==="river")&&mt.length>0&&(!t||mt.length===t&&i)&&!(ro(Z)&&mt.length>=2)}Ye.style.cursor=ae.pan?"grabbing":"move"}};function q1(n){if(n.pointerType==="touch")return W1(n);if(!ae||ae.id!==n.pointerId)return;if(ae.buildMode){ae.line&&Z===ae.buildMode&&(gr=n);return}let t=n.clientX-ae.x,e=n.clientY-ae.y,i=ne/innerWidth;!ae.moved&&Math.hypot(t,e)<(ae.draw?5:1)||(ae.moved=!0,ae.x=n.clientX,ae.y=n.clientY,ae.pan?(Nn.x-=i*(t*Math.cos(Be)+e*Math.sin(Be)/Math.sin(en)),Nn.z-=i*(-t*Math.sin(Be)+e*Math.cos(Be)/Math.sin(en))):(Be-=t*.008,en=xe.clamp(en+e*.006,.24,1.49)),ri())}window.addEventListener("pointermove",q1);function gc(){ae=null,Ye.style.cursor=pa?"grab":""}Ye.onpointercancel=Ye.onlostpointercapture=n=>{n.pointerType==="touch"?X1(n,!0):ae?.id===n.pointerId&&gc()};window.addEventListener("pointerup",n=>{if(n.pointerType==="touch")return X1(n,!1);if(!ae||ae.id!==n.pointerId)return;if(ae.buildMode){let e=ae.line&&Z===ae.buildMode&&Math.hypot(n.clientX-ae.x,n.clientY-ae.y)>=16;gc(),Bi(),e&&n.target===Ye&&Ah(n);return}q1(n);let t=ae.draw&&!ae.moved;gc(),t&&Ah(n)});window.onresize=()=>{jh(),Gn.setSize(innerWidth,innerHeight),ri()};var zi=null,Xi=!1,Y1=k("landing"),kc=k("difficulty"),Es=k("progressMode"),xc,uc,ha,Z1=n=>cs+".level."+n;function J1(n){let t=ma(Nd);if(t?.difficulty===n)return t;let e=ma(Z1(n));return e?.difficulty===n?e:null}var eT=n=>cs+".undo."+n;function $1(n){n===y.difficulty&&localStorage.setItem(eT(y.difficulty),da());let t=ma(Nd);t&&t.difficulty!==y.difficulty&&t.difficulty!=="showcase"&&localStorage.setItem(Z1(t.difficulty),JSON.stringify(t)),localStorage.setItem(Nd,da())}function ma(n){try{let t=JSON.parse(localStorage.getItem(n));return t&&Kh(t)?t:null}catch{return null}}function K1(){uc=ma(bp),kc.value=y.difficulty,j1(),k("enterPark").disabled=!1}function j1(){let n=kc.value;Es.replaceChildren(),xc=n===y.difficulty&&!ks||n==="showcase"?null:J1(n);let t=n==="showcase"?uc:n===y.difficulty&&!ks?y:xc;t&&Es.add(new Option("\u7B2C "+t.day+" \u65E5",n==="showcase"?"demo":t===y?"current":"previous")),ha=ks?ma(cs+".manual"):null,ha?.difficulty===n&&Es.add(new Option("\u624B\u52D5\u5B58\u6A94 \xB7 \u7B2C "+ha.day+" \u65E5","manual")),Es.add(new Option(n==="showcase"?"\u5168\u65B0\u5C55\u793A":"\u65B0\u5712\u5340","new")),Tp()}function Tp(){let n=kc.value,t=Es.value,e={current:y,previous:xc,demo:uc,manual:ha}[t];k("enterPark").textContent=(n==="showcase"?e?"\u7E7C\u7E8C\u5C55\u793A":uc?"\u91CD\u8A2D\u5C55\u793A":"\u9032\u5165\u5C55\u793A":t==="new"?"\u5EFA\u7ACB\u65B0\u5712\u5340":"\u7E7C\u7E8C\u7D93\u71DF")+"\u3000\u25B6",k("slotHint").textContent=(t==="new"?n==="showcase"?uc?"\u5C07\u53D6\u4EE3\u5C55\u793A\u5B58\u6A94\u3002":"\u5C55\u793A\u9032\u5EA6\u7368\u7ACB\u5132\u5B58\u3002":"\u5F9E\u7B2C 1 \u65E5\u91CD\u65B0\u958B\u59CB\u3002":"")+((mt.length||wr?.draft.length)&&t!=="current"?" \u672A\u65BD\u5DE5\u8349\u7A3F\u5C07\u6E05\u9664\u3002":""),ks?k("slotHint").textContent="\u539F\u9032\u5EA6\u7570\u5E38\uFF0C\u5C07\u5148\u5099\u4EFD\u518D\u958B\u59CB\u3002\u53EF\u5207\u63DB\u96E3\u5EA6\u5C0B\u627E\u624B\u52D5\u5B58\u6A94\u3002":n===y.difficulty&&t==="new"&&(k("slotHint").textContent+="\u5C07\u53D6\u4EE3\u76EE\u524D\u7B2C "+y.day+" \u65E5\u7684\u9032\u5EA6\u3002")}kc.onchange=j1;Es.onchange=Tp;k("enterPark").onclick=()=>{let n=kc.value,t=Es.value;if(n==="showcase")return VS(t==="demo");if(t==="current")return Ch();if(Es.value){try{if(lc||localStorage.getItem(pc)!==(di||null)||t==="previous"&&JSON.stringify(J1(n))!==JSON.stringify(xc)||t==="manual"&&JSON.stringify(ma(cs+".manual"))!==JSON.stringify(ha))throw Error();ks?(di&&localStorage.setItem(cs+".damaged."+Date.now(),di),ks=!1):$1(n)}catch{k("slotHint").textContent="\u7121\u6CD5\u5099\u4EFD\u76EE\u524D\u9032\u5EA6\uFF0C\u8ACB\u78BA\u8A8D\u5132\u5B58\u6B0A\u9650\u6216\u91CD\u65B0\u8F09\u5165\u3002";return}t==="manual"?Sr(ha):t==="previous"?Sr(xc):Sh(n),Ch(),Fn()}};function Ch(){if(Xi)return;Xi=!0,Y1.hidden=!0,document.body.classList.remove("onCover");let n=window.parkAccount;zi=n?.beginSession()||null,y.difficulty!=="showcase"&&n?.recordPlay(zi),Sn=!0,ic=performance.now()}function Q1(){Ac(!1),Cc(!1),Xi&&(Fn(),y.difficulty==="showcase"&&rh&&(Sr(rh),rh=null,te("\u5DF2\u8FD4\u56DE\u539F\u672C\u5712\u5340\u3002")),zi=null,Xi=!1,jh(),_a(null),document.body.classList.add("onCover"),Y1.hidden=!1,K1())}function nT(n){if(y.difficulty==="showcase"||!zi||zi.u.uid!==window.parkAccount?.memberId())return;let t={ended:Date.now(),mode:Pc[y.difficulty][0],day:n.day,entries:n.daily.entries,meters:Math.round(yr*1e3),income:n.income,net:n.net,done:n.done,back:n.back,beds:n.daily.beds,reputation:n.reputation};window.parkAccount.finishSession(zi,t).catch(()=>{}),zi=window.parkAccount.beginSession()}var Yr=k("movieBox"),ga=k("parkMovie");k("tryDemo").onclick=()=>{Yr.showModal(),ur.pause(),ga.currentTime=0,ga.play().catch(()=>{})};Yr.addEventListener("close",()=>{ga.pause(),ba()});Yr.addEventListener("click",n=>{if(n.target===Yr){let e=Yr.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&Yr.close()}let t=n.target.closest("[data-seconds]");t&&(ga.currentTime=Number(t.dataset.seconds),ga.play().catch(()=>{}))});ga.addEventListener("error",()=>{k("movieError").hidden=!1});k("goHome").onclick=Q1;k("preferences").onclick=()=>k("settings").showModal();var Ep=v0({scene:Ve,camera:qe,terrain:Fs,forest:ua,stems:Qr,grass:jr,rocks:Uh,pines:xa,garden:Mr,climateShader:to}),tx=[...k("quality").querySelectorAll("input")],as="1.6";try{as=tx.find(n=>n.value===localStorage.getItem("mountain.quality"))?.value||as}catch{}for(let n of tx)n.checked=n.value===as;Gn.setPixelRatio(Math.min(devicePixelRatio,Number(as)));k("quality").onchange=n=>{as=n.target.value;try{localStorage.setItem("mountain.quality",as)}catch{}Gn.setPixelRatio(Math.min(devicePixelRatio,Number(as))),window.onresize(),Sn=!0};var ur=k("parkMusic"),vc=k("musicOn"),_c=k("musicVolume"),ex="mountain.music.v1",Rh=!1;try{let n=JSON.parse(localStorage.getItem(ex));typeof n?.on=="boolean"&&(vc.checked=n.on),Number.isFinite(n?.volume)&&(_c.value=n.volume)}catch{}function ba(){let n=Number(_c.value);if(ur.volume=n/100,k("volumeValue").textContent=n+"%",_c.disabled=!vc.checked,!(Rh&&vc.checked&&n>0&&!document.hidden&&!Yr.open)){ur.pause();return}ur.paused&&ur.play().catch(e=>{e.name==="NotAllowedError"?Rh=!1:e.name!=="AbortError"&&(k("musicError").hidden=!1)})}function iT(){try{localStorage.setItem(ex,JSON.stringify({on:vc.checked,volume:Number(_c.value)}))}catch{}ba()}vc.onchange=_c.oninput=iT;ur.addEventListener("playing",()=>{k("musicError").hidden=!0});function nx(n){!n.isTrusted||Rh&&!ur.paused||(Rh=!0,ba())}document.addEventListener("click",nx);document.addEventListener("keydown",nx);document.addEventListener("visibilitychange",ba);window.addEventListener("pagehide",()=>ur.pause());window.addEventListener("pageshow",ba);ba();var ag;document.addEventListener("click",n=>{if(!k("soundFx").checked||!n.target.closest("button,input")||!window.AudioContext)return;ag??=new AudioContext;let t=ag,e=t.createOscillator(),i=t.createGain(),s=t.currentTime;e.frequency.value=650,i.gain.value=.038,i.gain.exponentialRampToValueAtTime(1e-4,s+.065),e.connect(i).connect(t.destination),e.start(),e.stop(s+.07)});function sT(){let{availWidth:n,availHeight:t,availLeft:e=0,availTop:i=0}=window.screen,s=Math.min(1024,n-16),r=Math.min(820,t-80),a=Math.round(Ie(window.screenX+(window.outerWidth-s)/2,e,e+n-s)),o=Math.round(Ie(window.screenY+(window.outerHeight-r)/2,i,i+t-r-70)),c=window.open("./guide.html","mountainGuide","popup=yes,resizable=yes,scrollbars=yes,width="+s+",height="+r+",left="+a+",top="+o);c?c.focus():alert("\u8ACB\u5141\u8A31\u958B\u555F\u5F48\u51FA\u5F0F\u8996\u7A97\uFF0C\u518D\u9EDE\u4E00\u6B21\u73A9\u6CD5\u8AAA\u660E\u3002")}k("playGuide").onclick=k("parkGuide").onclick=sT;for(let n of document.querySelectorAll("[data-dismiss]"))n.onclick=()=>n.closest("dialog").close();k("showStats").onclick=async()=>{k("playStats").showModal(),k("parkTotals").innerHTML=xn("\u76EE\u524D\u5712\u5340 \xB7 "+Pc[y.difficulty][0])+ni([["\u7D93\u71DF\u65E5\u6578",y.day],["\u6B65\u9053\u7E3D\u9577",yr.toFixed(2)+" km"],["\u8A2D\u65BD",y.works.filter(n=>oe(n.k)).length+" \u5EA7"],["\u53E3\u7891",Math.round(y.reputation??75)+" \u5206"]])+ce("\u53EF\u7528\u8CC7\u91D1",le(y.cash))+(y.lastReport?ce("\u4E0A\u6B21\u7D50\u7B97\u6DE8\u984D",le(y.lastReport.net)):""),k("totals").textContent="\u8B80\u53D6\u904A\u73A9\u6B21\u6578\u2026";try{let[n,t,e,i]=await window.parkAccount.playTotals();k("totals").innerHTML=xn(n+" \xB7 \u6BCF\u6B21\u9032\u5165\u7D93\u71DF\u8A08\u4E00\u6B21\uFF0C\u5C55\u793A\u9664\u5916")+[["\u6703\u54E1\u904A\u73A9",t],["\u8A2A\u5BA2\u904A\u73A9",e],["\u5408\u8A08\u904A\u73A9",i]].map(([s,r])=>ce(s,r.toLocaleString("zh-TW")+" \u6B21")).join("")}catch{k("totals").textContent="\u904A\u73A9\u6B21\u6578\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\u3002"}};k("account").onclick=()=>{window.parkAccount||alert("\u6703\u54E1\u670D\u52D9\u5C1A\u672A\u8F09\u5165\uFF0C\u53EF\u76F4\u63A5\u4EE5\u8A2A\u5BA2\u958B\u59CB\u7D93\u71DF\u3002")};window.addEventListener("identitychange",()=>{zi&&zi.u.uid!==window.parkAccount?.memberId()&&(zi=null)});var es={flowTime:{value:0},waveTime:{value:0},windPower:{value:0},rainPower:{value:0},showFlow:{value:!1},showWaves:{value:!1},detailFade:{value:1}};function rT(){let n=new li({vertexColors:!0,side:Ue});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,es),t.vertexShader=`attribute vec3 channel; varying vec3 route; varying vec2 waterXZ;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 route=vec3(channel.xy*channel.z,channel.z);waterXZ=position.xz;`),t.fragmentShader=`varying vec3 route; varying vec2 waterXZ; uniform float flowTime,waveTime,windPower,rainPower,detailFade; uniform bool showFlow,showWaves;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=waterXZ;
   float river=smoothstep(.02,.98,route.z);
   float light=0.;
   if(showFlow && river>0.){
    vec2 along=route.xy/max(route.z,.02);
    float crossFlow=along.y*44.;
    float s=along.x*14.-flowTime*3.7;
    float crest=sin(s+1.8*sin(crossFlow*.43)+.35*sin(s*.7));
    float streak=sin(crossFlow+sin(s*.6)+sin(along.x*3.));
    light+=river*(.095*crest+.065*streak+detailFade*.42*smoothstep(1.37,1.98,crest+streak));
   }
   if(showWaves){
    float swell=sin(p.x*1.65+p.y*1.23+waveTime*.38)+sin(p.y*2.6-p.x*.84-waveTime*.29);
    float a=sin(swell*1.65+p.x*5.+p.y*13.-waveTime*1.4+sin(p.y*4.+waveTime*.42));
    float b=sin(swell+p.y*22.-p.x*3.+waveTime*1.8+1.4*sin(p.x*6.));
    light+=(1.-river)*(.55+windPower)*(.065*a+detailFade*(.048*b+.5*smoothstep(1.65,2.,a+b)));
    if(rainPower>0. && detailFade>0.){
     vec2 cell=p*3.6;
     vec3 h=fract(vec3(floor(cell).xyx)*vec3(.1031,.11369,.13787));
     h+=dot(h,h.yzx+19.19);
     h=fract((h.xxy+h.yzz)*h.zyx);
     float age=fract(waveTime*1.46+h.z);
     float r=length(fract(cell)-.3-h.xy*.4);
     light+=rainPower*detailFade*(1.-age)*.72*(1.-smoothstep(.012,.045,abs(r-.3*age)));
    }
   }
   diffuseColor.rgb*=1.+light;
   diffuseColor.rgb+=vec3(.13,.15,.15)*max(light,0.)*diffuseColor.g;
  `)},n}function oT(){let n=document.createElement("canvas");n.width=n.height=512;let t=n.getContext("2d"),e=149,i=()=>(e=e*16807%2147483647)/2147483647;for(let a=0;a<20;a++){let o=i()*512,c=i()*512;for(let h=0;h<9;h++){let l=o+i()*72-36,u=c+i()*26-13,f=12+i()*29;for(let d of[l-512,l,l+512])for(let g of[u-512,u,u+512]){if(d+f<0||g+f<0||d-f>512||g-f>512)continue;let x=t.createRadialGradient(d,g,0,d,g,f);x.addColorStop(0,"rgba(255,255,255,.62)"),x.addColorStop(.55,"rgba(255,255,255,.38)"),x.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=x,t.fillRect(d-f,g-f,2*f,2*f)}}}let s=new er(n);s.wrapS=s.wrapT=$s,s.repeat.set(12,12);let r=new Xe(new tr(288,288),new li({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.rotation.x=-Math.PI/2,r.position.set(16,7,10),r.renderOrder=4,Ve.add(r),r}var Od=oT(),aT=["flowOn","cloudOn","wavesOn"];function ix(){es.showFlow.value=k("flowOn").checked,es.showWaves.value=k("wavesOn").checked,Od.visible=k("cloudOn").checked,Sn=!0}for(let n of aT){let t=k(n);try{t.checked=localStorage.getItem("mountain."+n)!=="off"}catch{}t.onchange=()=>{try{localStorage.setItem("mountain."+n,t.checked?"on":"off")}catch{}ix()}}ix();k("weatherSettings").onclick=()=>k("settings").showModal();var eh=0,cg=0;function cT(n,t){let e=es.showFlow.value,i=es.showWaves.value,s=Od.visible;if(!e&&!i&&!s||document.hidden)return;eh+=n;let r=Kr()||as==="0.8";if(eh<1/(r?15:24)&&!Sn)return;let a=si?0:Math.min(.18,eh);eh=0,cg+=a;let o=[.18,.48,.9,.12,.56][t]*(1+.21*Math.sin(cg*.58));if(es.windPower.value=o,es.rainPower.value=t===2?1:0,es.detailFade.value=1-ue(ne,r?9:16,r?21:36),e&&(es.flowTime.value+=a),i&&(es.waveTime.value+=a*(.68+o*.62)),s){let c=Od.material;c.map.offset.x=(c.map.offset.x-a*(.003+.009*o))%1,c.map.offset.y=(c.map.offset.y+a*.002)%1,c.opacity=[.18,.35,.42,.28,.39][t]*(.27+.73*ue(ne,3,25)),c.color.set([16775657,15332095,8492200,14083557,14937599][t]).multiplyScalar(.13+.87*qr.sunlight.value)}a&&(Sn=!0)}var Ih=k("wildlifeOn");try{Ih.checked=localStorage.getItem("mountain.wildlife")!=="off"}catch{}var Qh=b0({scene:Ve,camera:qe,lakes:fr,origin:Oe,seed:It.islands?173:83,small:()=>Kr()||matchMedia("(pointer:coarse)").matches||as==="0.8",inside:(n,t)=>ii(n,t)<Vi-.32,ground:(n,t)=>je(n,t,mn.attributes.position),water:(n,t,e)=>je(n,t,Jr)<-e?je(n,t,Mc):null,clearLand:(n,t)=>{if(gg(n,t)||y.garden.some(e=>rt(e.p,[n,t])<.18))return!1;for(let e=Math.floor(n-.13);e<=Math.floor(n+.13);e++)for(let i=Math.floor(t-.13);i<=Math.floor(t+.13);i++)if(rc.get(e+","+i)?.some(s=>!s.hidden&&(s.kind==="broad"||s.kind==="fir")&&(s.x-n)**2+(s.z-t)**2<.017))return!1;return!0}});Ih.onchange=()=>{try{localStorage.setItem("mountain.wildlife",Ih.checked?"on":"off")}catch{}Sn=!0};window.onresize();GS();K1();function lT(n){let t=oa();for(;!si&&y.phase!=="build"&&n>1e-9;){let e=y.phase==="closing",i=e?12:rp(),s=y.hour<6?6:y.hour<18?18:24,r=Math.min(.025,n*i/9,e?1/0:s-y.hour);c1(r),n-=r*9/i}t!==oa()&&Xh()}var ic=performance.now(),lg=0;Gn.setAnimationLoop(n=>{if(!Xi){ic=n;return}let t=Math.min(.35,Math.max(0,(n-ic)/1e3));if(uS(n,Math.min(.5,Math.max(0,(n-ic)/1e3))),ic=n,lT(t),cT(t,Hg().weather),Qh.update(t,ne,qr.sunlight.value,Ih.checked,si||document.hidden)&&(Sn=!0),y.phase!=="build"&&Rc(),y.phase!=="build"&&n-lg>300&&(kn(),lg=n),gr){Sn=!0;let e=gr;gr=null,O1(e)}(Sn||y.phase!=="build"||Gn.shadowMap.needsUpdate)&&(Ep.draw(ne,as,Kr()||matchMedia("(pointer:coarse)").matches),Gn.render(Ve,qe),Sn=!1)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
