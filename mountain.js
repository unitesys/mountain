(()=>{var jh="170";var cm=0,id=1,hm=2;var _f=1,Qh=2,wi=3,ns=0,cn=1,He=2,ts=0,pr=1,La=2,sd=3,rd=4,um=5,Ms=100,dm=101,fm=102,pm=103,mm=104,gm=200,xm=201,_m=202,vm=203,Ac=204,Cc=205,ym=206,Mm=207,bm=208,Sm=209,wm=210,Tm=211,Em=212,Am=213,Cm=214,Rc=0,Ic=1,Pc=2,_r=3,Lc=4,Dc=5,Uc=6,Nc=7,vf=0,Rm=1,Im=2,es=0,Pm=1,Lm=2,Dm=3,Um=4,Nm=5,Fm=6,Om=7;var yf=300,vr=301,yr=302,Fc=303,Oc=304,cl=306,co=1e3,Ss=1001,kc=1002,Mn=1003,km=1004;var $o=1005;var ti=1006,Yl=1007;var ws=1008;var Ri=1009,Mf=1010,bf=1011,ho=1012,tu=1013,Ts=1014,ei=1015,yo=1016,eu=1017,nu=1018,Mr=1020,Sf=35902,wf=1021,Tf=1022,Gn=1023,Ef=1024,Af=1025,mr=1026,br=1027,iu=1028,su=1029,Cf=1030,ru=1031;var ou=1033,Aa=33776,Ca=33777,Ra=33778,Ia=33779,Bc=35840,zc=35841,Vc=35842,Hc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,Jc=37811,$c=37812,Kc=37813,jc=37814,Qc=37815,th=37816,eh=37817,nh=37818,ih=37819,sh=37820,rh=37821,Pa=36492,oh=36494,ah=36495,Rf=36283,lh=36284,ch=36285,hh=36286;var Da=2300,uh=2301,Zl=2302,od=2400,ad=2401,ld=2402;var Bm=3200,zm=3201;var If=0,Vm=1,ji="",qe="srgb",Ir="srgb-linear",hl="linear",pe="srgb";var Zs=7680;var cd=519,Hm=512,Gm=513,Wm=514,Pf=515,Xm=516,qm=517,Ym=518,Zm=519,dh=35044;var hd="300 es",Ei=2e3,Ua=2001,is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,so=Math.PI/180,uo=180/Math.PI;function Ai(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Ye(n,t,e){return Math.max(t,Math.min(e,n))}function au(n,t){return(n%t+t)%t}function Jm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $m(n,t,e){return n!==t?(e-n)/(t-n):0}function ro(n,t,e){return(1-e)*n+e*t}function Km(n,t,e,i){return ro(n,t,1-Math.exp(-e*i))}function jm(n,t=1){return t-Math.abs(au(n,t*2)-t)}function Qm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function t0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function e0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function n0(n,t){return n+Math.random()*(t-n)}function i0(n){return n*(.5-Math.random())}function s0(n){n!==void 0&&(ud=n);let t=ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function r0(n){return n*so}function o0(n){return n*uo}function a0(n){return(n&n-1)===0&&n!==0}function l0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function c0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function h0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function de(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var We={DEG2RAD:so,RAD2DEG:uo,generateUUID:Ai,clamp:Ye,euclideanModulo:au,mapLinear:Jm,inverseLerp:$m,lerp:ro,damp:Km,pingpong:jm,smoothstep:Qm,smootherstep:t0,randInt:e0,randFloat:n0,randFloatSpread:i0,seededRandom:s0,degToRad:r0,radToDeg:o0,isPowerOfTwo:a0,ceilPowerOfTwo:l0,floorPowerOfTwo:c0,setQuaternionFromProperEuler:h0,normalize:de,denormalize:Hn},mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],E=s[2],A=s[5],R=s[8];return r[0]=o*x+a*y+l*E,r[3]=o*g+a*v+l*A,r[6]=o*p+a*_+l*R,r[1]=c*x+h*y+d*E,r[4]=c*g+h*v+d*A,r[7]=c*p+h*_+d*R,r[2]=f*x+u*y+m*E,r[5]=f*g+u*v+m*A,r[8]=f*p+u*_+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+i*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jl.makeScale(t,e)),this}rotate(t){return this.premultiply(Jl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new kt;function Lf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function u0(){let n=Na("canvas");return n.style.display="block",n}var dd={};function no(n){n in dd||(dd[n]=!0,console.warn(n))}function d0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function f0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function p0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=Ci(n.r),n.g=Ci(n.g),n.b=Ci(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=gr(n.r),n.g=gr(n.g),n.b=gr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ji?hl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fd=[.64,.33,.3,.6,.15,.06],pd=[.2126,.7152,.0722],md=[.3127,.329],gd=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Ir]:{primaries:fd,whitePoint:md,transfer:hl,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:pd,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:fd,whitePoint:md,transfer:pe,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:pd,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});var Js,fh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Js===void 0&&(Js=Na("canvas")),Js.width=t.width,Js.height=t.height;let i=Js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m0=0,Fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($l(s[o].image)):r.push($l(s[o]))}else r=$l(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g0=0,hn=class n extends is{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ss,s=Ss,r=ti,o=ws,a=Gn,l=Ri,c=n.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ai(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case co:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case co:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=yf;hn.DEFAULT_ANISOTROPY=1;var Pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(u+1)/2,E=(p+1)/2,A=(h+f)/4,R=(d+x)/4,I=(m+g)/4;return v>_&&v>E?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=R/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=I/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=I/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ph=class extends is{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new hn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends ph{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oa=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mh=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==f||c!==u||h!==m){let g=1-a,p=l*f+c*u+h*m+d*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),A=Math.atan2(E,p*y);g=Math.sin(g*A)/E,a=Math.sin(a*A)/E}let _=a*y;if(l=l*g+f*_,c=c*g+u*_,h=h*g+m*_,d=d*g+x*_,g===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new P,_d=new ss,Pi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ko.copy(i.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),jo.subVectors(this.max,qr),$s.subVectors(t.a,qr),Ks.subVectors(t.b,qr),js.subVectors(t.c,qr),qi.subVectors(Ks,$s),Yi.subVectors(js,Ks),ps.subVectors($s,js);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ps.z,ps.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ps.z,0,-ps.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ps.y,ps.x,0];return!jl(e,$s,Ks,js,jo)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,$s,Ks,js,jo))?!1:(Qo.crossVectors(qi,Yi),e=[Qo.x,Qo.y,Qo.z],jl(e,$s,Ks,js,jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vi=[new P,new P,new P,new P,new P,new P,new P,new P],Bn=new P,Ko=new Pi,$s=new P,Ks=new P,js=new P,qi=new P,Yi=new P,ps=new P,qr=new P,jo=new P,Qo=new P,ms=new P;function jl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ms.fromArray(n,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var x0=new Pi,Yr=new P,Ql=new P,Li=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):x0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Ql)),this.expandByPoint(Yr.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new P,tc=new P,ta=new P,Zi=new P,ec=new P,ea=new P,nc=new P,Sr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){tc.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ta),a=Zi.dot(this.direction),l=-Zi.dot(ta),c=Zi.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(tc).addScaledVector(ta,f),u}intersectSphere(t,e){yi.subVectors(t.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,s,r){ec.subVectors(e,t),ea.subVectors(i,t),nc.crossVectors(ec,ea);let o=this.direction.dot(nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);let l=a*this.direction.dot(ea.crossVectors(Zi,ea));if(l<0)return null;let c=a*this.direction.dot(ec.cross(Zi));if(c<0||l+c>o)return null;let h=-a*Zi.dot(nc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class n{constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,m=c*h,x=c*d;e[0]=f+x*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,m=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_0,t,v0)}lookAt(t,e,i){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ji.crossVectors(i,_n),Ji.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ji.crossVectors(i,_n)),Ji.normalize(),na.crossVectors(_n,Ji),s[0]=Ji.x,s[4]=na.x,s[8]=_n.x,s[1]=Ji.y,s[5]=na.y,s[9]=_n.y,s[2]=Ji.z,s[6]=na.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],v=i[7],_=i[11],E=i[15],A=s[0],R=s[4],I=s[8],T=s[12],S=s[1],L=s[5],z=s[9],k=s[13],G=s[2],K=s[6],q=s[10],Q=s[14],W=s[3],st=s[7],ft=s[11],Et=s[15];return r[0]=o*A+a*S+l*G+c*W,r[4]=o*R+a*L+l*K+c*st,r[8]=o*I+a*z+l*q+c*ft,r[12]=o*T+a*k+l*Q+c*Et,r[1]=h*A+d*S+f*G+u*W,r[5]=h*R+d*L+f*K+u*st,r[9]=h*I+d*z+f*q+u*ft,r[13]=h*T+d*k+f*Q+u*Et,r[2]=m*A+x*S+g*G+p*W,r[6]=m*R+x*L+g*K+p*st,r[10]=m*I+x*z+g*q+p*ft,r[14]=m*T+x*k+g*Q+p*Et,r[3]=y*A+v*S+_*G+E*W,r[7]=y*R+v*L+_*K+E*st,r[11]=y*I+v*z+_*q+E*ft,r[15]=y*T+v*k+_*Q+E*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*f+i*c*f+s*a*u-i*l*u)+x*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+g*(+e*c*d-e*a*u-r*o*d+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*o*d-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=d*g*c-x*f*c+x*l*u-a*g*u-d*l*p+a*f*p,v=m*f*c-h*g*c-m*l*u+o*g*u+h*l*p-o*f*p,_=h*x*c-m*d*c+m*a*u-o*x*u-h*a*p+o*d*p,E=m*d*l-h*x*l-m*a*f+o*x*f+h*a*g-o*d*g,A=e*y+i*v+s*_+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=y*R,t[1]=(x*f*r-d*g*r-x*s*u+i*g*u+d*s*p-i*f*p)*R,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*R,t[3]=(d*l*r-a*f*r-d*s*c+i*f*c+a*s*u-i*l*u)*R,t[4]=v*R,t[5]=(h*g*r-m*f*r+m*s*u-e*g*u-h*s*p+e*f*p)*R,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*u+e*l*u)*R,t[8]=_*R,t[9]=(m*d*r-h*x*r-m*i*u+e*x*u+h*i*p-e*d*p)*R,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*u-e*a*u)*R,t[12]=E*R,t[13]=(h*x*s-m*d*s+m*i*f-e*x*f-h*i*g+e*d*g)*R,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*R,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,x=o*h,g=o*d,p=a*d,y=l*c,v=l*h,_=l*d,E=i.x,A=i.y,R=i.z;return s[0]=(1-(x+p))*E,s[1]=(u+_)*E,s[2]=(m-v)*E,s[3]=0,s[4]=(u-_)*A,s[5]=(1-(f+p))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(m+v)*R,s[9]=(g-y)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let c=1/r,h=1/o,d=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,e.setFromRotationMatrix(zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ei){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),u,m;if(a===Ei)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ua)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ei){let l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-r),f=(e+t)*c,u=(i+s)*h,m,x;if(a===Ei)m=(o+r)*d,x=-2*d;else if(a===Ua)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Qs=new P,zn=new Ht,_0=new P(0,0,0),v0=new P(1,1,1),Ji=new P,na=new P,_n=new P,vd=new Ht,yd=new ss,ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Md=new P,tr=new ss,Mi=new Ht,ia=new P,Zr=new P,M0=new P,b0=new ss,bd=new P(1,0,0),Sd=new P(0,1,0),wd=new P(0,0,1),Td={type:"added"},S0={type:"removed"},er={type:"childadded",child:null},ic={type:"childremoved",child:null},Ge=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new ni,i=new ss,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new kt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(bd,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(wd,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bd,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ia.copy(t):ia.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Zr,ia,this.up):Mi.lookAt(ia,Zr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Mi),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Td),er.child=t,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Td),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new P(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new P,bi=new P,sc=new P,Si=new P,nr=new P,ir=new P,Ed=new P,rc=new P,oc=new P,ac=new P,lc=new Pe,cc=new Pe,hc=new Pe,Qi=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),bi.subVectors(i,e),sc.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(bi),l=Vn.dot(sc),c=bi.dot(bi),h=bi.dot(sc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,i),hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lc,r.x),o.addScaledVector(cc,r.y),o.addScaledVector(hc,r.z),o}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),bi.subVectors(t,e),Vn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Vn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,i),ir.subVectors(r,i),rc.subVectors(t,i);let l=nr.dot(rc),c=ir.dot(rc);if(l<=0&&c<=0)return e.copy(i);oc.subVectors(t,s);let h=nr.dot(oc),d=ir.dot(oc);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(nr,o);ac.subVectors(t,r);let u=nr.dot(ac),m=ir.dot(ac);if(m>=0&&u<=m)return e.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(ir,a);let g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return Ed.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(Ed,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},sa={h:0,s:0,l:0};function uc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=au(t,1),e=Ye(e,0,1),i=Ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=uc(o,r,t+1/3),this.g=uc(o,r,t),this.b=uc(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let i=Df[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ee.fromWorkingColorSpace(nn.copy(this),t),Math.round(Ye(nn.r*255,0,255))*65536+Math.round(Ye(nn.g*255,0,255))*256+Math.round(Ye(nn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=qe){ee.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(sa);let i=ro($i.h,sa.h,e),s=ro($i.s,sa.s,e),r=ro($i.l,sa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new dt;dt.NAMES=Df;var w0=0,ii=class extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Ai(),this.name="",this.blending=pr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Cc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ac&&(i.blendSrc=this.blendSrc),this.blendDst!==Cc&&(i.blendDst=this.blendDst),this.blendEquation!==Ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Di=class extends ii{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new P,ra=new mt,Je=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dh,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dh&&(t.usage=this.usage),t}};var ka=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ba=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},T0=0,Cn=new Ht,dc=new Ge,sr=new P,vn=new Pi,Jr=new Pi,Ve=new P,jt=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lf(t)?Ba:ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(vn.min,Jr.min),vn.expandByPoint(Ve),Ve.addVectors(vn.max,Jr.max),vn.expandByPoint(Ve)):(vn.expandByPoint(Jr.min),vn.expandByPoint(Jr.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),Ve.add(sr)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new P,l[I]=new P;let c=new P,h=new P,d=new P,f=new mt,u=new mt,m=new mt,x=new P,g=new P;function p(I,T,S){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,S),f.fromBufferAttribute(r,I),u.fromBufferAttribute(r,T),m.fromBufferAttribute(r,S),h.sub(c),d.sub(c),u.sub(f),m.sub(f);let L=1/(u.x*m.y-m.x*u.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(L),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(L),a[I].add(x),a[T].add(x),a[S].add(x),l[I].add(g),l[T].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,T=y.length;I<T;++I){let S=y[I],L=S.start,z=S.count;for(let k=L,G=L+z;k<G;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new P,_=new P,E=new P,A=new P;function R(I){E.fromBufferAttribute(s,I),A.copy(E);let T=a[I];v.copy(T),v.sub(E.multiplyScalar(E.dot(T))).normalize(),_.crossVectors(A,T);let L=_.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,L)}for(let I=0,T=y.length;I<T;++I){let S=y[I],L=S.start,z=S.count;for(let k=L,G=L+z;k<G;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[u++]}return new Je(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ad=new Ht,gs=new Sr,oa=new Li,Cd=new P,aa=new P,la=new P,ca=new P,fc=new P,ha=new P,Rd=new P,ua=new P,Oe=class extends Ge{constructor(t=new jt,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(fc.fromBufferAttribute(d,t),o?ha.addScaledVector(fc,h):ha.addScaledVector(fc.sub(e),h))}e.add(ha)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(oa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(oa,Cd)===null||gs.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Ad.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,E=v;_<E;_+=3){let A=a.getX(_),R=a.getX(_+1),I=a.getX(_+2);s=da(this,p,t,i,c,h,d,A,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=da(this,o,t,i,c,h,d,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,E=v;_<E;_+=3){let A=_,R=_+1,I=_+2;s=da(this,p,t,i,c,h,d,A,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=da(this,o,t,i,c,h,d,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function E0(n,t,e,i,s,r,o,a){let l;if(t.side===cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ns,a),l===null)return null;ua.copy(a),ua.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ua);return c<e.near||c>e.far?null:{distance:c,point:ua.clone(),object:n}}function da(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,aa),n.getVertexPosition(l,la),n.getVertexPosition(c,ca);let h=E0(n,t,e,i,aa,la,ca,Rd);if(h){let d=new P;Qi.getBarycoord(Rd,aa,la,ca,d),s&&(h.uv=Qi.getInterpolatedAttribute(s,a,l,c,d,new mt)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,l,c,d,new mt)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,l,c,d,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Qi.getNormal(aa,la,ca,f.normal),h.face=f,h.barycoord=d}return h}var rs=class n extends jt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function m(x,g,p,y,v,_,E,A,R,I,T){let S=_/R,L=E/I,z=_/2,k=E/2,G=A/2,K=R+1,q=I+1,Q=0,W=0,st=new P;for(let ft=0;ft<q;ft++){let Et=ft*L-k;for(let Gt=0;Gt<K;Gt++){let xe=Gt*S-z;st[x]=xe*y,st[g]=Et*v,st[p]=G,c.push(st.x,st.y,st.z),st[x]=0,st[g]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),d.push(Gt/R),d.push(1-ft/I),Q+=1}}for(let ft=0;ft<I;ft++)for(let Et=0;Et<R;Et++){let Gt=f+Et+K*ft,xe=f+Et+K*(ft+1),Z=f+(Et+1)+K*(ft+1),nt=f+(Et+1)+K*ft;l.push(Gt,xe,nt),l.push(xe,Z,nt),W+=6}a.addGroup(u,W,T),u+=W,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function wr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=wr(n[e]);for(let s in i)t[s]=i[s]}return t}function A0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var C0={clone:wr,merge:on},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends ii{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=A0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},za=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new P,Id=new mt,Pd=new mt,yn=class extends za{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Id,Pd),e.subVectors(Pd,Id)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rr=-90,or=1,gh=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new yn(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new yn(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new yn(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new yn(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new yn(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Va=class extends hn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:vr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xh=class extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Va(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:ts});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===ws&&(e.minFilter=ti),new gh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pc=new P,P0=new P,L0=new kt,Ti=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pc.subVectors(i,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(pc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||L0.getNormalMatrix(t),s=this.coplanarPoint(pc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new Li,fa=new P,po=class{constructor(t=new Ti,e=new Ti,i=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],u=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,g-u,_-p).normalize(),i[1].setComponents(l+r,f+c,g+u,_+p).normalize(),i[2].setComponents(l+o,f+h,g+m,_+y).normalize(),i[3].setComponents(l-o,f-h,g-m,_-y).normalize(),i[4].setComponents(l-a,f-d,g-x,_-v).normalize(),e===Ei)i[5].setComponents(l+a,f+d,g+x,_+v).normalize();else if(e===Ua)i[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){return xs.center.set(0,0,0),xs.radius=.7071067811865476,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function D0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Es=class n extends jt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<c;v++){let _=v*d-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),E=y+1+c*(p+1),A=y+1+c*p;u.push(v,_,A),u.push(_,E,A)}this.setIndex(u),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Lg=`struct PhysicalMaterial {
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
}`,Dg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,n_=`#define PHONG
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
}`,i_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,r_=`#define TOON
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
}`,o_=`#define TOON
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
}`,a_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:U0,alphahash_pars_fragment:N0,alphamap_fragment:F0,alphamap_pars_fragment:O0,alphatest_fragment:k0,alphatest_pars_fragment:B0,aomap_fragment:z0,aomap_pars_fragment:V0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:Y0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:j0,color_fragment:Q0,color_pars_fragment:tg,color_pars_vertex:eg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Eg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:_g,fog_fragment:vg,fog_pars_fragment:yg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:bg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:wg,lights_pars_begin:Tg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Cg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ug,lights_fragment_end:Ng,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:Vg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:Zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:$g,normal_fragment_begin:Kg,normal_fragment_maps:jg,normal_pars_fragment:Qg,normal_pars_vertex:tx,normal_vertex:ex,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ox,opaque_fragment:ax,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:dx,roughnessmap_fragment:fx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:_x,skinbase_vertex:vx,skinning_pars_vertex:yx,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:Sx,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ex,transmission_fragment:Ax,transmission_pars_fragment:Cx,uv_pars_fragment:Rx,uv_pars_vertex:Ix,uv_vertex:Px,worldpos_vertex:Lx,background_vert:Dx,background_frag:Ux,backgroundCube_vert:Nx,backgroundCube_frag:Fx,cube_vert:Ox,cube_frag:kx,depth_vert:Bx,depth_frag:zx,distanceRGBA_vert:Vx,distanceRGBA_frag:Hx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:Zx,meshlambert_vert:Jx,meshlambert_frag:$x,meshmatcap_vert:Kx,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:t_,meshphong_vert:e_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:s_,meshtoon_vert:r_,meshtoon_frag:o_,points_vert:a_,points_frag:l_,shadow_vert:c_,shadow_frag:h_,sprite_vert:u_,sprite_frag:d_},it={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Qn={basic:{uniforms:on([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:on([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new dt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:on([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:on([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:on([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new dt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:on([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:on([it.points,it.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:on([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:on([it.common,it.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:on([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:on([it.sprite,it.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:on([it.common,it.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:on([it.lights,it.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Qn.physical={uniforms:on([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var pa={r:0,b:0,g:0},_s=new ni,f_=new Ht;function p_(n,t,e,i,s,r,o){let a=new dt(0),l=r===!0?0:1,c,h,d=null,f=0,u=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=m(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===cl)?(h===void 0&&(h=new Oe(new rs(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:wr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_s.copy(v.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(_s)),h.material.toneMapped=ee.getTransfer(_.colorSpace)!==pe,(d!==_||f!==_.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Oe(new Es(2,2),new si({name:"BackgroundMaterial",uniforms:wr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ee.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(pa,Uf(n)),i.buffers.color.setClear(pa.r,pa.g,pa.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g}}function m_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,L,z,k,G){let K=!1,q=d(k,z,L);r!==q&&(r=q,c(r.object)),K=u(S,k,z,G),K&&m(S,k,z,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(S,L,z,k),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,L,z){let k=z.wireframe===!0,G=i[S.id];G===void 0&&(G={},i[S.id]=G);let K=G[L.id];K===void 0&&(K={},G[L.id]=K);let q=K[k];return q===void 0&&(q=f(l()),K[k]=q),q}function f(S){let L=[],z=[],k=[];for(let G=0;G<e;G++)L[G]=0,z[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:k,object:S,attributes:{},index:null}}function u(S,L,z,k){let G=r.attributes,K=L.attributes,q=0,Q=z.getAttributes();for(let W in Q)if(Q[W].location>=0){let ft=G[W],Et=K[W];if(Et===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor)),ft===void 0||ft.attribute!==Et||Et&&ft.data!==Et.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function m(S,L,z,k){let G={},K=L.attributes,q=0,Q=z.getAttributes();for(let W in Q)if(Q[W].location>=0){let ft=K[W];ft===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor));let Et={};Et.attribute=ft,ft&&ft.data&&(Et.data=ft.data),G[W]=Et,q++}r.attributes=G,r.attributesNum=q,r.index=k}function x(){let S=r.newAttributes;for(let L=0,z=S.length;L<z;L++)S[L]=0}function g(S){p(S,0)}function p(S,L){let z=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;z[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),G[S]!==L&&(n.vertexAttribDivisor(S,L),G[S]=L)}function y(){let S=r.newAttributes,L=r.enabledAttributes;for(let z=0,k=L.length;z<k;z++)L[z]!==S[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function v(S,L,z,k,G,K,q){q===!0?n.vertexAttribIPointer(S,L,z,G,K):n.vertexAttribPointer(S,L,z,k,G,K)}function _(S,L,z,k){x();let G=k.attributes,K=z.getAttributes(),q=L.defaultAttributeValues;for(let Q in K){let W=K[Q];if(W.location>=0){let st=G[Q];if(st===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){let ft=st.normalized,Et=st.itemSize,Gt=t.get(st);if(Gt===void 0)continue;let xe=Gt.buffer,Z=Gt.type,nt=Gt.bytesPerElement,bt=Z===n.INT||Z===n.UNSIGNED_INT||st.gpuType===tu;if(st.isInterleavedBufferAttribute){let ot=st.data,It=ot.stride,Dt=st.offset;if(ot.isInstancedInterleavedBuffer){for(let Wt=0;Wt<W.locationSize;Wt++)p(W.location+Wt,ot.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)g(W.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let Wt=0;Wt<W.locationSize;Wt++)v(W.location+Wt,Et/W.locationSize,Z,ft,It*nt,(Dt+Et/W.locationSize*Wt)*nt,bt)}else{if(st.isInstancedBufferAttribute){for(let ot=0;ot<W.locationSize;ot++)p(W.location+ot,st.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ot=0;ot<W.locationSize;ot++)g(W.location+ot);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let ot=0;ot<W.locationSize;ot++)v(W.location+ot,Et/W.locationSize,Z,ft,Et*nt,Et/W.locationSize*ot*nt,bt)}}else if(q!==void 0){let ft=q[Q];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(W.location,ft);break;case 3:n.vertexAttrib3fv(W.location,ft);break;case 4:n.vertexAttrib4fv(W.location,ft);break;default:n.vertexAttrib1fv(W.location,ft)}}}}y()}function E(){I();for(let S in i){let L=i[S];for(let z in L){let k=L[z];for(let G in k)h(k[G].object),delete k[G];delete L[z]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let z in L){let k=L[z];for(let G in k)h(k[G].object),delete k[G];delete L[z]}delete i[S.id]}function R(S){for(let L in i){let z=i[L];if(z[S.id]===void 0)continue;let k=z[S.id];for(let G in k)h(k[G].object),delete k[G];delete z[S.id]}}function I(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function g_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,i,1)}function l(c,h,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function x_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Gn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===yo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ri&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ei&&!I)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function __(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ti,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,v=y*4,_=p.clippingState||null;l.value=_,_=h(m,f,v,u);for(let E=0;E!==v;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=u+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=u;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function v_(n){let t=new WeakMap;function e(o,a){return a===Fc?o.mapping=vr:a===Oc&&(o.mapping=yr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fc||a===Oc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xh(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Tr=class extends za{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fr=4,Ld=[.125,.215,.35,.446,.526,.582],bs=20,mc=new Tr,Dd=new dt,gc=null,xc=0,_c=0,vc=!1,ys=(1+Math.sqrt(5))/2,ar=1/ys,Ud=[new P(-ys,ar,0),new P(ys,ar,0),new P(-ar,0,ys),new P(ar,0,ys),new P(0,ys,-ar),new P(0,ys,ar),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Ha=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gc,xc,_c),this._renderer.xr.enabled=vc,t.scissorTest=!1,ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vr||t.mapping===yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:yo,format:Gn,colorSpace:Ir,depthBuffer:!1},s=Nd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y_(r)),this._blurMaterial=M_(r,t,e)}return s}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,mc)}_sceneToCubeUV(t,e,i,s){let a=new yn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Dd),h.toneMapping=es,h.autoClear=!1;let u=new Di({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new Oe(new rs,u),x=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,x=!0):(u.color.copy(Dd),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;ma(s,y*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vr||t.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ma(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,mc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ud[(s-r-1)%Ud.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Oe(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*bs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):bs;g>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bs}`);let p=[],y=0;for(let R=0;R<bs;++R){let I=R/x,T=Math.exp(-I*I/2);p.push(T),R===0?y+=T:R<g&&(y+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let _=this._sizeLods[s],E=3*_*(s>v-fr?s-v+fr:0),A=4*(this._cubeSize-_);ma(e,E,A,3*_,2*_),l.setRenderTarget(e),l.render(d,mc)}};function y_(n){let t=[],e=[],i=[],s=n,r=n-fr+1+Ld.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-fr?l=Ld[o-n+fr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*u),v=new Float32Array(g*m*u),_=new Float32Array(p*m*u);for(let A=0;A<u;A++){let R=A%3*2/3-1,I=A>2?0:-1,T=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];y.set(T,x*m*A),v.set(f,g*m*A);let S=[A,A,A,A,A,A];_.set(S,p*m*A)}let E=new jt;E.setAttribute("position",new Je(y,x)),E.setAttribute("uv",new Je(v,g)),E.setAttribute("faceIndex",new Je(_,p)),t.push(E),s>fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nd(n,t,e){let i=new Ii(n,t,e);return i.texture.mapping=cl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ma(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function M_(n,t,e){let i=new Float32Array(bs),s=new P(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Fd(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Od(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function lu(){return`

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
	`}function b_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fc||l===Oc,h=l===vr||l===yr;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ha(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Ha(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function S_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&no("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function w_(n,t,e,i){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let m in f)t.update(f[m],n.ARRAY_BUFFER);let u=d.morphAttributes;for(let m in u){let x=u[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(d){let f=[],u=d.index,m=d.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let v=0,_=y.length;v<_;v+=3){let E=y[v+0],A=y[v+1],R=y[v+2];f.push(E,A,A,R,R,E)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let E=v+0,A=v+1,R=v+2;f.push(E,A,A,R,R,E)}}else return;let g=new(Lf(f)?Ba:ka)(f,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function T_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*o,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,i,1)}function d(f,u,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=u[y]*x[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function E_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function A_(n,t,e){let i=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let T=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;u===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*E*4*d),R=new Oa(A,_,E,d);R.type=ei,R.needsUpdate=!0;let I=v*4;for(let S=0;S<d;S++){let L=g[S],z=p[S],k=y[S],G=_*E*4*S;for(let K=0;K<L.count;K++){let q=K*I;u===!0&&(s.fromBufferAttribute(L,K),A[G+q+0]=s.x,A[G+q+1]=s.y,A[G+q+2]=s.z,A[G+q+3]=0),m===!0&&(s.fromBufferAttribute(z,K),A[G+q+4]=s.x,A[G+q+5]=s.y,A[G+q+6]=s.z,A[G+q+7]=0),x===!0&&(s.fromBufferAttribute(k,K),A[G+q+8]=s.x,A[G+q+9]=s.y,A[G+q+10]=s.z,A[G+q+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new mt(_,E)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function C_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ga=class extends hn{constructor(t,e,i,s,r,o,a,l,c,h=mr){if(h!==mr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===mr&&(i=Ts),i===void 0&&h===br&&(i=Mr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ff=new hn,kd=new Ga(1,1),Of=new Oa,kf=new mh,Bf=new Va,Bd=[],zd=[],Vd=new Float32Array(16),Hd=new Float32Array(9),Gd=new Float32Array(4);function Pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ul(n,t){let e=zd[t];e===void 0&&(e=new Int32Array(t),zd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function R_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function D_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,i))return;Gd.set(i),n.uniformMatrix2fv(this.addr,!1,Gd),Be(e,i)}}function U_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,i))return;Hd.set(i),n.uniformMatrix3fv(this.addr,!1,Hd),Be(e,i)}}function N_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,i))return;Vd.set(i),n.uniformMatrix4fv(this.addr,!1,Vd),Be(e,i)}}function F_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function z_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function H_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function W_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kd.compareFunction=Pf,r=kd):r=Ff,e.setTexture2D(t||r,s)}function X_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kf,s)}function q_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bf,s)}function Y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Of,s)}function Z_(n){switch(n){case 5126:return R_;case 35664:return I_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return U_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return k_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return V_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function J_(n,t){n.uniform1fv(this.addr,t)}function $_(n,t){let e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function K_(n,t){let e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function j_(n,t){let e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function Q_(n,t){let e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tv(n,t){let e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ev(n,t){let e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function nv(n,t){n.uniform1iv(this.addr,t)}function iv(n,t){n.uniform2iv(this.addr,t)}function sv(n,t){n.uniform3iv(this.addr,t)}function rv(n,t){n.uniform4iv(this.addr,t)}function ov(n,t){n.uniform1uiv(this.addr,t)}function av(n,t){n.uniform2uiv(this.addr,t)}function lv(n,t){n.uniform3uiv(this.addr,t)}function cv(n,t){n.uniform4uiv(this.addr,t)}function hv(n,t,e){let i=this.cache,s=t.length,r=ul(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ff,r[o])}function uv(n,t,e){let i=this.cache,s=t.length,r=ul(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kf,r[o])}function dv(n,t,e){let i=this.cache,s=t.length,r=ul(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bf,r[o])}function fv(n,t,e){let i=this.cache,s=t.length,r=ul(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Of,r[o])}function pv(n){switch(n){case 5126:return J_;case 35664:return $_;case 35665:return K_;case 35666:return j_;case 35674:return Q_;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}var _h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Z_(e.type)}},vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pv(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},yc=/(\w+)(\])?(\[|\.)?/g;function Wd(n,t){n.seq.push(t),n.map[t.id]=t}function mv(n,t,e){let i=n.name,s=i.length;for(yc.lastIndex=0;;){let r=yc.exec(i),o=yc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Wd(e,c===void 0?new _h(a,n,t):new vh(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new yh(a),Wd(e,d)),e=d}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Xd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var gv=37297,xv=0;function _v(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var qd=new kt;function vv(n){ee._getMatrix(qd,ee.workingColorSpace,n);let t=`mat3( ${qd.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case hl:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_v(n.getShaderSource(t),o)}else return s}function yv(n,t){let e=vv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mv(n,t){let e;switch(t){case Pm:e="Linear";break;case Lm:e="Reinhard";break;case Dm:e="Cineon";break;case Um:e="ACESFilmic";break;case Fm:e="AgX";break;case Om:e="Neutral";break;case Nm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ga=new P;function bv(){ee.getLuminanceCoefficients(ga);let n=ga.x.toFixed(4),t=ga.y.toFixed(4),e=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function wv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function io(n){return n!==""}function Zd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(n){return n.replace(Ev,Cv)}var Av=new Map;function Cv(n,t){let e=zt[t];if(e===void 0){let i=Av.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mh(e)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(n){return n.replace(Rv,Iv)}function Iv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Pv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function Lv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vr:case yr:t="ENVMAP_TYPE_CUBE";break;case cl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yr:t="ENVMAP_MODE_REFRACTION";break}return t}function Uv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vf:t="ENVMAP_BLENDING_MULTIPLY";break;case Rm:t="ENVMAP_BLENDING_MIX";break;case Im:t="ENVMAP_BLENDING_ADD";break}return t}function Nv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Fv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Pv(e),c=Lv(e),h=Dv(e),d=Uv(e),f=Nv(e),u=Sv(e),m=wv(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),p.length>0&&(p+=`
`)):(g=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?zt.tonemapping_pars_fragment:"",e.toneMapping!==es?Mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,yv("linearToOutputTexel",e.outputColorSpace),bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),o=Mh(o),o=Zd(o,e),o=Jd(o,e),a=Mh(a),a=Zd(a,e),a=Jd(a,e),o=$d(o),a=$d(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,E=Xd(s,s.VERTEX_SHADER,v),A=Xd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(L){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(E).trim(),G=s.getShaderInfoLog(A).trim(),K=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,A);else{let Q=Yd(s,E,"vertex"),W=Yd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+Q+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||G==="")&&(q=!1);q&&(L.diagnostics={runnable:K,programLog:z,vertexShader:{log:k,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(E),s.deleteShader(A),I=new xr(s,x),T=Tv(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,gv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var Ov=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sh(t),e.set(t,i)),i}},Sh=class{constructor(t){this.id=Ov++,this.code=t,this.usedTimes=0}};function kv(n,t,e,i,s,r,o){let a=new fo,l=new bh,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,S,L,z,k){let G=z.fog,K=k.geometry,q=T.isMeshStandardMaterial?z.environment:null,Q=(T.isMeshStandardMaterial?e:t).get(T.envMap||q),W=Q&&Q.mapping===cl?Q.image.height:null,st=m[T.type];T.precision!==null&&(u=s.getMaxPrecision(T.precision),u!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",u,"instead."));let ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Et=ft!==void 0?ft.length:0,Gt=0;K.morphAttributes.position!==void 0&&(Gt=1),K.morphAttributes.normal!==void 0&&(Gt=2),K.morphAttributes.color!==void 0&&(Gt=3);let xe,Z,nt,bt;if(st){let ue=Qn[st];xe=ue.vertexShader,Z=ue.fragmentShader}else xe=T.vertexShader,Z=T.fragmentShader,l.update(T),nt=l.getVertexShaderID(T),bt=l.getFragmentShaderID(T);let ot=n.getRenderTarget(),It=n.state.buffers.depth.getReversed(),Dt=k.isInstancedMesh===!0,Wt=k.isBatchedMesh===!0,Ce=!!T.map,Qt=!!T.matcap,De=!!Q,F=!!T.aoMap,En=!!T.lightMap,Jt=!!T.bumpMap,$t=!!T.normalMap,Ct=!!T.displacementMap,Me=!!T.emissiveMap,At=!!T.metalnessMap,C=!!T.roughnessMap,b=T.anisotropy>0,B=T.clearcoat>0,J=T.dispersion>0,j=T.iridescence>0,Y=T.sheen>0,St=T.transmission>0,at=b&&!!T.anisotropyMap,pt=B&&!!T.clearcoatMap,te=B&&!!T.clearcoatNormalMap,tt=B&&!!T.clearcoatRoughnessMap,gt=j&&!!T.iridescenceMap,Rt=j&&!!T.iridescenceThicknessMap,Pt=Y&&!!T.sheenColorMap,xt=Y&&!!T.sheenRoughnessMap,Kt=!!T.specularMap,Bt=!!T.specularColorMap,_e=!!T.specularIntensityMap,D=St&&!!T.transmissionMap,rt=St&&!!T.thicknessMap,X=!!T.gradientMap,$=!!T.alphaMap,ut=T.alphaTest>0,ct=!!T.alphaHash,Ft=!!T.extensions,Ie=es;T.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ie=n.toneMapping);let tn={shaderID:st,shaderType:T.type,shaderName:T.name,vertexShader:xe,fragmentShader:Z,defines:T.defines,customVertexShaderID:nt,customFragmentShaderID:bt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:u,batching:Wt,batchingColor:Wt&&k._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&k.instanceColor!==null,instancingMorph:Dt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ir,alphaToCoverage:!!T.alphaToCoverage,map:Ce,matcap:Qt,envMap:De,envMapMode:De&&Q.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:En,bumpMap:Jt,normalMap:$t,displacementMap:f&&Ct,emissiveMap:Me,normalMapObjectSpace:$t&&T.normalMapType===Vm,normalMapTangentSpace:$t&&T.normalMapType===If,metalnessMap:At,roughnessMap:C,anisotropy:b,anisotropyMap:at,clearcoat:B,clearcoatMap:pt,clearcoatNormalMap:te,clearcoatRoughnessMap:tt,dispersion:J,iridescence:j,iridescenceMap:gt,iridescenceThicknessMap:Rt,sheen:Y,sheenColorMap:Pt,sheenRoughnessMap:xt,specularMap:Kt,specularColorMap:Bt,specularIntensityMap:_e,transmission:St,transmissionMap:D,thicknessMap:rt,gradientMap:X,opaque:T.transparent===!1&&T.blending===pr&&T.alphaToCoverage===!1,alphaMap:$,alphaTest:ut,alphaHash:ct,combine:T.combine,mapUv:Ce&&x(T.map.channel),aoMapUv:F&&x(T.aoMap.channel),lightMapUv:En&&x(T.lightMap.channel),bumpMapUv:Jt&&x(T.bumpMap.channel),normalMapUv:$t&&x(T.normalMap.channel),displacementMapUv:Ct&&x(T.displacementMap.channel),emissiveMapUv:Me&&x(T.emissiveMap.channel),metalnessMapUv:At&&x(T.metalnessMap.channel),roughnessMapUv:C&&x(T.roughnessMap.channel),anisotropyMapUv:at&&x(T.anisotropyMap.channel),clearcoatMapUv:pt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:xt&&x(T.sheenRoughnessMap.channel),specularMapUv:Kt&&x(T.specularMap.channel),specularColorMapUv:Bt&&x(T.specularColorMap.channel),specularIntensityMapUv:_e&&x(T.specularIntensityMap.channel),transmissionMapUv:D&&x(T.transmissionMap.channel),thicknessMapUv:rt&&x(T.thicknessMap.channel),alphaMapUv:$&&x(T.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&($t||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&(Ce||$),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:k.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Ce&&T.map.isVideoTexture===!0&&ee.getTransfer(T.map.colorSpace)===pe,decodeVideoTextureEmissive:Me&&T.emissiveMap.isVideoTexture===!0&&ee.getTransfer(T.emissiveMap.colorSpace)===pe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===He,flipSided:T.side===cn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ft&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&T.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let L in T.defines)S.push(L),S.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(y(S,T),v(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function v(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){let S=m[T.type],L;if(S){let z=Qn[S];L=C0.clone(z.uniforms)}else L=T.uniforms;return L}function E(T,S){let L;for(let z=0,k=h.length;z<k;z++){let G=h[z];if(G.cacheKey===S){L=G,++L.usedTimes;break}}return L===void 0&&(L=new Fv(n,S,T,r),h.push(L)),L}function A(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function R(T){l.remove(T)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function Bv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function jd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,f,u,m,x,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,f,u,m,x,g){let p=o(d,f,u,m,x,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,m,x,g){let p=o(d,f,u,m,x,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||zv),i.length>1&&i.sort(f||jd),s.length>1&&s.sort(f||jd)}function h(){for(let d=t,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Vv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Qd,n.set(i,[o])):s>=r.length?(o=new Qd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new dt};break;case"SpotLight":e={position:new P,direction:new P,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Gv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Wv=0;function Xv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qv(n){let t=new Hv,e=Gv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Ht,o=new Ht;function a(c){let h=0,d=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,E=0,A=0,R=0;c.sort(Xv);for(let T=0,S=c.length;T<S;T++){let L=c[T],z=L.color,k=L.intensity,G=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*k,d+=z.g*k,f+=z.b*k;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],k);R++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,W=e.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.directionalShadow[u]=W,i.directionalShadowMap[u]=K,i.directionalShadowMatrix[u]=L.shadow.matrix,y++}i.directional[u]=q,u++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(z).multiplyScalar(k),q.distance=G,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[x]=q;let Q=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,Q.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=Q.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=K,_++}x++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(z).multiplyScalar(k),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=q,g++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let Q=L.shadow,W=e.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=L.shadow.matrix,v++}i.point[m]=q,m++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(k),q.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[p]=q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==u||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==E||I.numLightProbes!==R)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,I.directionalLength=u,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=E,I.numLightProbes=R,i.version=Wv++)}function l(c,h){let d=0,f=0,u=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function tf(n){let t=new qv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Yv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new tf(n),t.set(s,[a])):r>=o.length?(a=new tf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wh=class extends ii{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Th=class extends ii{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`;function $v(n,t,e){let i=new po,s=new mt,r=new mt,o=new Pe,a=new wh({depthPacking:zm}),l=new Th,c={},h=e.maxTextureSize,d={[ns]:cn,[cn]:ns,[He]:He},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Zv,fragmentShader:Jv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new jt;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_f;let p=this.type;this.render=function(A,R,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(ts),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=p!==wi&&this.type===wi,G=p===wi&&this.type!==wi;for(let K=0,q=A.length;K<q;K++){let Q=A[K],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let st=W.getFrameExtents();if(s.multiply(st),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,W.mapSize.y=r.y)),W.map===null||k===!0||G===!0){let Et=this.type!==wi?{minFilter:Mn,magFilter:Mn}:{};W.map!==null&&W.map.dispose(),W.map=new Ii(s.x,s.y,Et),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ft=W.getViewportCount();for(let Et=0;Et<ft;Et++){let Gt=W.getViewport(Et);o.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),z.viewport(o),W.updateMatrices(Q,Et),i=W.getFrustum(),_(R,I,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===wi&&y(W,I),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,S,L)};function y(A,R){let I=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,I,f,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,I,u,x,null)}function v(A,R,I,T){let S=null,L=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=S.uuid,k=R.uuid,G=c[z];G===void 0&&(G={},c[z]=G);let K=G[k];K===void 0&&(K=S.clone(),G[k]=K,R.addEventListener("dispose",E)),S=K}if(S.visible=R.visible,S.wireframe=R.wireframe,T===wi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:d[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=n.properties.get(S);z.light=I}return S}function _(A,R,I,T,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===wi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let k=t.update(A),G=A.material;if(Array.isArray(G)){let K=k.groups;for(let q=0,Q=K.length;q<Q;q++){let W=K[q],st=G[W.materialIndex];if(st&&st.visible){let ft=v(A,st,T,S);A.onBeforeShadow(n,A,R,I,k,ft,W),n.renderBufferDirect(I,null,k,ft,A,W),A.onAfterShadow(n,A,R,I,k,ft,W)}}}else if(G.visible){let K=v(A,G,T,S);A.onBeforeShadow(n,A,R,I,k,K,null),n.renderBufferDirect(I,null,k,K,A,null),A.onAfterShadow(n,A,R,I,k,K,null)}}let z=A.children;for(let k=0,G=z.length;k<G;k++)_(z[k],R,I,T,S)}function E(A){A.target.removeEventListener("dispose",E);for(let I in c){let T=c[I],S=A.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var Kv={[Rc]:Ic,[Pc]:Uc,[Lc]:Nc,[_r]:Dc,[Ic]:Rc,[Uc]:Pc,[Nc]:Lc,[Dc]:_r};function jv(n,t){function e(){let D=!1,rt=new Pe,X=null,$=new Pe(0,0,0,0);return{setMask:function(ut){X!==ut&&!D&&(n.colorMask(ut,ut,ut,ut),X=ut)},setLocked:function(ut){D=ut},setClear:function(ut,ct,Ft,Ie,tn){tn===!0&&(ut*=Ie,ct*=Ie,Ft*=Ie),rt.set(ut,ct,Ft,Ie),$.equals(rt)===!1&&(n.clearColor(ut,ct,Ft,Ie),$.copy(rt))},reset:function(){D=!1,X=null,$.set(-1,0,0,0)}}}function i(){let D=!1,rt=!1,X=null,$=null,ut=null;return{setReversed:function(ct){if(rt!==ct){let Ft=t.get("EXT_clip_control");rt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let Ie=ut;ut=null,this.setClear(Ie)}rt=ct},getReversed:function(){return rt},setTest:function(ct){ct?ot(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(ct){X!==ct&&!D&&(n.depthMask(ct),X=ct)},setFunc:function(ct){if(rt&&(ct=Kv[ct]),$!==ct){switch(ct){case Rc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Pc:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=ct}},setLocked:function(ct){D=ct},setClear:function(ct){ut!==ct&&(rt&&(ct=1-ct),n.clearDepth(ct),ut=ct)},reset:function(){D=!1,X=null,$=null,ut=null,rt=!1}}}function s(){let D=!1,rt=null,X=null,$=null,ut=null,ct=null,Ft=null,Ie=null,tn=null;return{setTest:function(ue){D||(ue?ot(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(ue){rt!==ue&&!D&&(n.stencilMask(ue),rt=ue)},setFunc:function(ue,On,xi){(X!==ue||$!==On||ut!==xi)&&(n.stencilFunc(ue,On,xi),X=ue,$=On,ut=xi)},setOp:function(ue,On,xi){(ct!==ue||Ft!==On||Ie!==xi)&&(n.stencilOp(ue,On,xi),ct=ue,Ft=On,Ie=xi)},setLocked:function(ue){D=ue},setClear:function(ue){tn!==ue&&(n.clearStencil(ue),tn=ue)},reset:function(){D=!1,rt=null,X=null,$=null,ut=null,ct=null,Ft=null,Ie=null,tn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,u=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,E=null,A=null,R=new dt(0,0,0),I=0,T=!1,S=null,L=null,z=null,k=null,G=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Q>=2);let st=null,ft={},Et=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),xe=new Pe().fromArray(Et),Z=new Pe().fromArray(Gt);function nt(D,rt,X,$){let ut=new Uint8Array(4),ct=n.createTexture();n.bindTexture(D,ct),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<X;Ft++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(rt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return ct}let bt={};bt[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(_r),Jt(!1),$t(id),ot(n.CULL_FACE),F(ts);function ot(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function It(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Dt(D,rt){return d[D]!==rt?(n.bindFramebuffer(D,rt),d[D]=rt,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=rt),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Wt(D,rt){let X=u,$=!1;if(D){X=f.get(rt),X===void 0&&(X=[],f.set(rt,X));let ut=D.textures;if(X.length!==ut.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Ft=ut.length;ct<Ft;ct++)X[ct]=n.COLOR_ATTACHMENT0+ct;X.length=ut.length,$=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,$=!0);$&&n.drawBuffers(X)}function Ce(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let Qt={[Ms]:n.FUNC_ADD,[dm]:n.FUNC_SUBTRACT,[fm]:n.FUNC_REVERSE_SUBTRACT};Qt[pm]=n.MIN,Qt[mm]=n.MAX;let De={[gm]:n.ZERO,[xm]:n.ONE,[_m]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[wm]:n.SRC_ALPHA_SATURATE,[bm]:n.DST_COLOR,[ym]:n.DST_ALPHA,[vm]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[Sm]:n.ONE_MINUS_DST_COLOR,[Mm]:n.ONE_MINUS_DST_ALPHA,[Tm]:n.CONSTANT_COLOR,[Em]:n.ONE_MINUS_CONSTANT_COLOR,[Am]:n.CONSTANT_ALPHA,[Cm]:n.ONE_MINUS_CONSTANT_ALPHA};function F(D,rt,X,$,ut,ct,Ft,Ie,tn,ue){if(D===ts){x===!0&&(It(n.BLEND),x=!1);return}if(x===!1&&(ot(n.BLEND),x=!0),D!==um){if(D!==g||ue!==T){if((p!==Ms||_!==Ms)&&(n.blendEquation(n.FUNC_ADD),p=Ms,_=Ms),ue)switch(D){case pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case La:n.blendFunc(n.ONE,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case La:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,E=null,A=null,R.set(0,0,0),I=0,g=D,T=ue}return}ut=ut||rt,ct=ct||X,Ft=Ft||$,(rt!==p||ut!==_)&&(n.blendEquationSeparate(Qt[rt],Qt[ut]),p=rt,_=ut),(X!==y||$!==v||ct!==E||Ft!==A)&&(n.blendFuncSeparate(De[X],De[$],De[ct],De[Ft]),y=X,v=$,E=ct,A=Ft),(Ie.equals(R)===!1||tn!==I)&&(n.blendColor(Ie.r,Ie.g,Ie.b,tn),R.copy(Ie),I=tn),g=D,T=!1}function En(D,rt){D.side===He?It(n.CULL_FACE):ot(n.CULL_FACE);let X=D.side===cn;rt&&(X=!X),Jt(X),D.blending===pr&&D.transparent===!1?F(ts):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let $=D.stencilWrite;a.setTest($),$&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Me(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function $t(D){D!==cm?(ot(n.CULL_FACE),D!==L&&(D===id?n.cullFace(n.BACK):D===hm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),L=D}function Ct(D){D!==z&&(q&&n.lineWidth(D),z=D)}function Me(D,rt,X){D?(ot(n.POLYGON_OFFSET_FILL),(k!==rt||G!==X)&&(n.polygonOffset(rt,X),k=rt,G=X)):It(n.POLYGON_OFFSET_FILL)}function At(D){D?ot(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function C(D){D===void 0&&(D=n.TEXTURE0+K-1),st!==D&&(n.activeTexture(D),st=D)}function b(D,rt,X){X===void 0&&(st===null?X=n.TEXTURE0+K-1:X=st);let $=ft[X];$===void 0&&($={type:void 0,texture:void 0},ft[X]=$),($.type!==D||$.texture!==rt)&&(st!==X&&(n.activeTexture(X),st=X),n.bindTexture(D,rt||bt[D]),$.type=D,$.texture=rt)}function B(){let D=ft[st];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){xe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),xe.copy(D))}function xt(D){Z.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Kt(D,rt){let X=c.get(rt);X===void 0&&(X=new WeakMap,c.set(rt,X));let $=X.get(D);$===void 0&&($=n.getUniformBlockIndex(rt,D.name),X.set(D,$))}function Bt(D,rt){let $=c.get(rt).get(D);l.get(rt)!==$&&(n.uniformBlockBinding(rt,$,D.__bindingPointIndex),l.set(rt,$))}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,ft={},d={},f=new WeakMap,u=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,E=null,A=null,R=new dt(0,0,0),I=0,T=!1,S=null,L=null,z=null,k=null,G=null,xe.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:It,bindFramebuffer:Dt,drawBuffers:Wt,useProgram:Ce,setBlending:F,setMaterial:En,setFlipSided:Jt,setCullFace:$t,setLineWidth:Ct,setPolygonOffset:Me,setScissorTest:At,activeTexture:C,bindTexture:b,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:j,texImage2D:gt,texImage3D:Rt,updateUBOMapping:Kt,uniformBlockBinding:Bt,texStorage2D:te,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:St,compressedTexSubImage2D:at,compressedTexSubImage3D:pt,scissor:Pt,viewport:xt,reset:_e}}function ef(n,t,e,i){let s=Qv(i);switch(e){case wf:return n*t;case Ef:return n*t;case Af:return n*t*2;case iu:return n*t/s.components*s.byteLength;case su:return n*t/s.components*s.byteLength;case Cf:return n*t*2/s.components*s.byteLength;case ru:return n*t*2/s.components*s.byteLength;case Tf:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case ou:return n*t*4/s.components*s.byteLength;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zc:case Hc:return Math.max(n,16)*Math.max(t,8)/4;case Bc:case Vc:return Math.max(n,8)*Math.max(t,8)/2;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Pa:case oh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rf:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ch:case hh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qv(n){switch(n){case Ri:case Mf:return{byteLength:1,components:1};case ho:case bf:case yo:return{byteLength:2,components:1};case eu:case nu:return{byteLength:2,components:4};case Ts:case tu:case ei:return{byteLength:4,components:1};case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ty(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return u?new OffscreenCanvas(C,b):Na("canvas")}function x(C,b,B){let J=1,j=At(C);if((j.width>B||j.height>B)&&(J=B/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(J*j.width),St=Math.floor(J*j.height);d===void 0&&(d=m(Y,St));let at=b?m(Y,St):d;return at.width=Y,at.height=St,at.getContext("2d").drawImage(C,0,0,Y,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+St+")."),at}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,b,B,J,j=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=b;if(b===n.RED&&(B===n.FLOAT&&(Y=n.R32F),B===n.HALF_FLOAT&&(Y=n.R16F),B===n.UNSIGNED_BYTE&&(Y=n.R8)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.R8UI),B===n.UNSIGNED_SHORT&&(Y=n.R16UI),B===n.UNSIGNED_INT&&(Y=n.R32UI),B===n.BYTE&&(Y=n.R8I),B===n.SHORT&&(Y=n.R16I),B===n.INT&&(Y=n.R32I)),b===n.RG&&(B===n.FLOAT&&(Y=n.RG32F),B===n.HALF_FLOAT&&(Y=n.RG16F),B===n.UNSIGNED_BYTE&&(Y=n.RG8)),b===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RG8UI),B===n.UNSIGNED_SHORT&&(Y=n.RG16UI),B===n.UNSIGNED_INT&&(Y=n.RG32UI),B===n.BYTE&&(Y=n.RG8I),B===n.SHORT&&(Y=n.RG16I),B===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),B===n.UNSIGNED_INT&&(Y=n.RGB32UI),B===n.BYTE&&(Y=n.RGB8I),B===n.SHORT&&(Y=n.RGB16I),B===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),B===n.UNSIGNED_INT&&(Y=n.RGBA32UI),B===n.BYTE&&(Y=n.RGBA8I),B===n.SHORT&&(Y=n.RGBA16I),B===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),b===n.RGBA){let St=j?hl:ee.getTransfer(J);B===n.FLOAT&&(Y=n.RGBA32F),B===n.HALF_FLOAT&&(Y=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Y=St===pe?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(C,b){let B;return C?b===null||b===Ts||b===Mr?B=n.DEPTH24_STENCIL8:b===ei?B=n.DEPTH32F_STENCIL8:b===ho&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ts||b===Mr?B=n.DEPTH_COMPONENT24:b===ei?B=n.DEPTH_COMPONENT32F:b===ho&&(B=n.DEPTH_COMPONENT16),B}function E(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Mn&&C.minFilter!==ti?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){let b=C.target;b.removeEventListener("dispose",A),I(b),b.isVideoTexture&&h.delete(b)}function R(C){let b=C.target;b.removeEventListener("dispose",R),S(b)}function I(C){let b=i.get(C);if(b.__webglInit===void 0)return;let B=C.source,J=f.get(B);if(J){let j=J[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(C),Object.keys(J).length===0&&f.delete(B)}i.remove(C)}function T(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let B=C.source,J=f.get(B);delete J[b.__cacheKey],o.memory.textures--}function S(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let j=0;j<b.__webglFramebuffer[J].length;j++)n.deleteFramebuffer(b.__webglFramebuffer[J][j]);else n.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)n.deleteFramebuffer(b.__webglFramebuffer[J]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=C.textures;for(let J=0,j=B.length;J<j;J++){let Y=i.get(B[J]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(B[J])}i.remove(C)}let L=0;function z(){L=0}function k(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function G(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function K(C,b){let B=i.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,C,b);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function q(C,b){let B=i.get(C);if(C.version>0&&B.__version!==C.version){Z(B,C,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function Q(C,b){let B=i.get(C);if(C.version>0&&B.__version!==C.version){Z(B,C,b);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function W(C,b){let B=i.get(C);if(C.version>0&&B.__version!==C.version){nt(B,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}let st={[co]:n.REPEAT,[Ss]:n.CLAMP_TO_EDGE,[kc]:n.MIRRORED_REPEAT},ft={[Mn]:n.NEAREST,[km]:n.NEAREST_MIPMAP_NEAREST,[$o]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[Yl]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},Et={[Hm]:n.NEVER,[Zm]:n.ALWAYS,[Gm]:n.LESS,[Pf]:n.LEQUAL,[Wm]:n.EQUAL,[Ym]:n.GEQUAL,[Xm]:n.GREATER,[qm]:n.NOTEQUAL};function Gt(C,b){if(b.type===ei&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ti||b.magFilter===Yl||b.magFilter===$o||b.magFilter===ws||b.minFilter===ti||b.minFilter===Yl||b.minFilter===$o||b.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,st[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,st[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,st[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ft[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Mn||b.minFilter!==$o&&b.minFilter!==ws||b.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function xe(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));let J=b.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let Y=G(b);if(Y!==C.__cacheKey){j[Y]===void 0&&(j[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[Y].usedTimes++;let St=j[C.__cacheKey];St!==void 0&&(j[C.__cacheKey].usedTimes--,St.usedTimes===0&&T(b)),C.__cacheKey=Y,C.__webglTexture=j[Y].texture}return B}function Z(C,b,B){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);let j=xe(C,b),Y=b.source;e.bindTexture(J,C.__webglTexture,n.TEXTURE0+B);let St=i.get(Y);if(Y.version!==St.__version||j===!0){e.activeTexture(n.TEXTURE0+B);let at=ee.getPrimaries(ee.workingColorSpace),pt=b.colorSpace===ji?null:ee.getPrimaries(b.colorSpace),te=b.colorSpace===ji||at===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let tt=x(b.image,!1,s.maxTextureSize);tt=Me(b,tt);let gt=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),Pt=v(b.internalFormat,gt,Rt,b.colorSpace,b.isVideoTexture);Gt(J,b);let xt,Kt=b.mipmaps,Bt=b.isVideoTexture!==!0,_e=St.__version===void 0||j===!0,D=Y.dataReady,rt=E(b,tt);if(b.isDepthTexture)Pt=_(b.format===br,b.type),_e&&(Bt?e.texStorage2D(n.TEXTURE_2D,1,Pt,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,tt.width,tt.height,0,gt,Rt,null));else if(b.isDataTexture)if(Kt.length>0){Bt&&_e&&e.texStorage2D(n.TEXTURE_2D,rt,Pt,Kt[0].width,Kt[0].height);for(let X=0,$=Kt.length;X<$;X++)xt=Kt[X],Bt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,gt,Rt,xt.data):e.texImage2D(n.TEXTURE_2D,X,Pt,xt.width,xt.height,0,gt,Rt,xt.data);b.generateMipmaps=!1}else Bt?(_e&&e.texStorage2D(n.TEXTURE_2D,rt,Pt,tt.width,tt.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,tt.width,tt.height,gt,Rt,tt.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,tt.width,tt.height,0,gt,Rt,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,rt,Pt,Kt[0].width,Kt[0].height,tt.depth);for(let X=0,$=Kt.length;X<$;X++)if(xt=Kt[X],b.format!==Gn)if(gt!==null)if(Bt){if(D)if(b.layerUpdates.size>0){let ut=ef(xt.width,xt.height,b.format,b.type);for(let ct of b.layerUpdates){let Ft=xt.data.subarray(ct*ut/xt.data.BYTES_PER_ELEMENT,(ct+1)*ut/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ct,xt.width,xt.height,1,gt,Ft)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,tt.depth,gt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Pt,xt.width,xt.height,tt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xt.width,xt.height,tt.depth,gt,Rt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Pt,xt.width,xt.height,tt.depth,0,gt,Rt,xt.data)}else{Bt&&_e&&e.texStorage2D(n.TEXTURE_2D,rt,Pt,Kt[0].width,Kt[0].height);for(let X=0,$=Kt.length;X<$;X++)xt=Kt[X],b.format!==Gn?gt!==null?Bt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,gt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,xt.width,xt.height,gt,Rt,xt.data):e.texImage2D(n.TEXTURE_2D,X,Pt,xt.width,xt.height,0,gt,Rt,xt.data)}else if(b.isDataArrayTexture)if(Bt){if(_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,rt,Pt,tt.width,tt.height,tt.depth),D)if(b.layerUpdates.size>0){let X=ef(tt.width,tt.height,b.format,b.type);for(let $ of b.layerUpdates){let ut=tt.data.subarray($*X/tt.data.BYTES_PER_ELEMENT,($+1)*X/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,gt,Rt,ut)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,gt,Rt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,tt.width,tt.height,tt.depth,0,gt,Rt,tt.data);else if(b.isData3DTexture)Bt?(_e&&e.texStorage3D(n.TEXTURE_3D,rt,Pt,tt.width,tt.height,tt.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,gt,Rt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,tt.width,tt.height,tt.depth,0,gt,Rt,tt.data);else if(b.isFramebufferTexture){if(_e)if(Bt)e.texStorage2D(n.TEXTURE_2D,rt,Pt,tt.width,tt.height);else{let X=tt.width,$=tt.height;for(let ut=0;ut<rt;ut++)e.texImage2D(n.TEXTURE_2D,ut,Pt,X,$,0,gt,Rt,null),X>>=1,$>>=1}}else if(Kt.length>0){if(Bt&&_e){let X=At(Kt[0]);e.texStorage2D(n.TEXTURE_2D,rt,Pt,X.width,X.height)}for(let X=0,$=Kt.length;X<$;X++)xt=Kt[X],Bt?D&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,gt,Rt,xt):e.texImage2D(n.TEXTURE_2D,X,Pt,gt,Rt,xt);b.generateMipmaps=!1}else if(Bt){if(_e){let X=At(tt);e.texStorage2D(n.TEXTURE_2D,rt,Pt,X.width,X.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Rt,tt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,gt,Rt,tt);g(b)&&p(J),St.__version=Y.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function nt(C,b,B){if(b.image.length!==6)return;let J=xe(C,b),j=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let Y=i.get(j);if(j.version!==Y.__version||J===!0){e.activeTexture(n.TEXTURE0+B);let St=ee.getPrimaries(ee.workingColorSpace),at=b.colorSpace===ji?null:ee.getPrimaries(b.colorSpace),pt=b.colorSpace===ji||St===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let te=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,gt=[];for(let $=0;$<6;$++)!te&&!tt?gt[$]=x(b.image[$],!0,s.maxCubemapSize):gt[$]=tt?b.image[$].image:b.image[$],gt[$]=Me(b,gt[$]);let Rt=gt[0],Pt=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Kt=v(b.internalFormat,Pt,xt,b.colorSpace),Bt=b.isVideoTexture!==!0,_e=Y.__version===void 0||J===!0,D=j.dataReady,rt=E(b,Rt);Gt(n.TEXTURE_CUBE_MAP,b);let X;if(te){Bt&&_e&&e.texStorage2D(n.TEXTURE_CUBE_MAP,rt,Kt,Rt.width,Rt.height);for(let $=0;$<6;$++){X=gt[$].mipmaps;for(let ut=0;ut<X.length;ut++){let ct=X[ut];b.format!==Gn?Pt!==null?Bt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,ct.width,ct.height,Pt,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Kt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,ct.width,ct.height,Pt,xt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Kt,ct.width,ct.height,0,Pt,xt,ct.data)}}}else{if(X=b.mipmaps,Bt&&_e){X.length>0&&rt++;let $=At(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,rt,Kt,$.width,$.height)}for(let $=0;$<6;$++)if(tt){Bt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,gt[$].width,gt[$].height,Pt,xt,gt[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Kt,gt[$].width,gt[$].height,0,Pt,xt,gt[$].data);for(let ut=0;ut<X.length;ut++){let Ft=X[ut].image[$].image;Bt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Ft.width,Ft.height,Pt,xt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Kt,Ft.width,Ft.height,0,Pt,xt,Ft.data)}}else{Bt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Pt,xt,gt[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Kt,Pt,xt,gt[$]);for(let ut=0;ut<X.length;ut++){let ct=X[ut];Bt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Pt,xt,ct.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Kt,Pt,xt,ct.image[$])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),Y.__version=j.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function bt(C,b,B,J,j,Y){let St=r.convert(B.format,B.colorSpace),at=r.convert(B.type),pt=v(B.internalFormat,St,at,B.colorSpace),te=i.get(b),tt=i.get(B);if(tt.__renderTarget=b,!te.__hasExternalTextures){let gt=Math.max(1,b.width>>Y),Rt=Math.max(1,b.height>>Y);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,pt,gt,Rt,b.depth,0,St,at,null):e.texImage2D(j,Y,pt,gt,Rt,0,St,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),$t(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,j,tt.__webglTexture,0,Jt(b)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,j,tt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(C,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let J=b.depthTexture,j=J&&J.isDepthTexture?J.type:null,Y=_(b.stencilBuffer,j),St=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Jt(b);$t(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,Y,b.width,b.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,C)}else{let J=b.textures;for(let j=0;j<J.length;j++){let Y=J[j],St=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),pt=v(Y.internalFormat,St,at,Y.colorSpace),te=Jt(b);B&&$t(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,pt,b.width,b.height):$t(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,pt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,pt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);let j=J.__webglTexture,Y=Jt(b);if(b.depthTexture.format===mr)$t(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(b.depthTexture.format===br)$t(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Dt(C){let b=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=J}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");It(b.__webglFramebuffer,C)}else if(B){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=n.createRenderbuffer(),ot(b.__webglDepthbuffer[J],C,!1);else{let j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ot(b.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(C,b,B){let J=i.get(C);b!==void 0&&bt(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Dt(C)}function Ce(C){let b=C.texture,B=i.get(C),J=i.get(b);C.addEventListener("dispose",R);let j=C.textures,Y=C.isWebGLCubeRenderTarget===!0,St=j.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[at]=[];for(let pt=0;pt<b.mipmaps.length;pt++)B.__webglFramebuffer[at][pt]=n.createFramebuffer()}else B.__webglFramebuffer[at]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)B.__webglFramebuffer[at]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(St)for(let at=0,pt=j.length;at<pt;at++){let te=i.get(j[at]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&$t(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let at=0;at<j.length;at++){let pt=j[at];B.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[at]);let te=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),gt=v(pt.internalFormat,te,tt,pt.colorSpace,C.isXRRenderTarget===!0),Rt=Jt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,gt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,B.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)bt(B.__webglFramebuffer[at][pt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,pt);else bt(B.__webglFramebuffer[at],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let at=0,pt=j.length;at<pt;at++){let te=j[at],tt=i.get(te);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture),Gt(n.TEXTURE_2D,te),bt(B.__webglFramebuffer,C,te,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),g(te)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,J.__webglTexture),Gt(at,b),b.mipmaps&&b.mipmaps.length>0)for(let pt=0;pt<b.mipmaps.length;pt++)bt(B.__webglFramebuffer[pt],C,b,n.COLOR_ATTACHMENT0,at,pt);else bt(B.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,at,0);g(b)&&p(at),e.unbindTexture()}C.depthBuffer&&Dt(C)}function Qt(C){let b=C.textures;for(let B=0,J=b.length;B<J;B++){let j=b[B];if(g(j)){let Y=y(C),St=i.get(j).__webglTexture;e.bindTexture(Y,St),p(Y),e.unbindTexture()}}}let De=[],F=[];function En(C){if(C.samples>0){if($t(C)===!1){let b=C.textures,B=C.width,J=C.height,j=n.COLOR_BUFFER_BIT,Y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(C),at=b.length>1;if(at)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);let te=i.get(b[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,B,J,0,0,B,J,j,n.NEAREST),l===!0&&(De.length=0,F.length=0,De.push(n.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(De.push(Y),F.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,St.__webglColorRenderbuffer[pt]);let te=i.get(b[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Jt(C){return Math.min(s.maxSamples,C.samples)}function $t(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Me(C,b){let B=C.colorSpace,J=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Ir&&B!==ji&&(ee.getTransfer(B)===pe?(J!==Gn||j!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function At(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Wt,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=En,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=$t}function ey(n,t){function e(i,s=ji){let r,o=ee.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mf)return n.BYTE;if(i===bf)return n.SHORT;if(i===ho)return n.UNSIGNED_SHORT;if(i===tu)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===yo)return n.HALF_FLOAT;if(i===wf)return n.ALPHA;if(i===Tf)return n.RGB;if(i===Gn)return n.RGBA;if(i===Ef)return n.LUMINANCE;if(i===Af)return n.LUMINANCE_ALPHA;if(i===mr)return n.DEPTH_COMPONENT;if(i===br)return n.DEPTH_STENCIL;if(i===iu)return n.RED;if(i===su)return n.RED_INTEGER;if(i===Cf)return n.RG;if(i===ru)return n.RG_INTEGER;if(i===ou)return n.RGBA_INTEGER;if(i===Aa||i===Ca||i===Ra||i===Ia)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bc||i===zc||i===Vc||i===Hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Wc)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===jc||i===Qc||i===th||i===eh||i===nh||i===ih||i===sh||i===rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===th)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pa||i===oh||i===ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Pa)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rf||i===lh||i===ch||i===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Eh=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ze=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new si({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends is{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,x=new Ah,g=e.getContextAttributes(),p=null,y=null,v=[],_=[],E=new mt,A=null,R=new yn;R.viewport=new Pe;let I=new yn;I.viewport=new Pe;let T=[R,I],S=new Eh,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=v[Z];return nt===void 0&&(nt=new oo,v[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=v[Z];return nt===void 0&&(nt=new oo,v[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=v[Z];return nt===void 0&&(nt=new oo,v[Z]=nt),nt.getHandSpace()};function k(Z){let nt=_.indexOf(Z.inputSource);if(nt===-1)return;let bt=v[nt];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||o),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<v.length;Z++){let nt=_[Z];nt!==null&&(_[Z]=null,v[Z].disconnect(nt))}L=null,z=null,x.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,y=null,xe.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Ii(u.framebufferWidth,u.framebufferHeight,{format:Gn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,bt=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?br:mr,bt=g.stencil?Mr:Ts);let It={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ii(f.textureWidth,f.textureHeight,{format:Gn,type:Ri,depthTexture:new Ga(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(Z){for(let nt=0;nt<Z.removed.length;nt++){let bt=Z.removed[nt],ot=_.indexOf(bt);ot>=0&&(_[ot]=null,v[ot].disconnect(bt))}for(let nt=0;nt<Z.added.length;nt++){let bt=Z.added[nt],ot=_.indexOf(bt);if(ot===-1){for(let Dt=0;Dt<v.length;Dt++)if(Dt>=_.length){_.push(bt),ot=Dt;break}else if(_[Dt]===null){_[Dt]=bt,ot=Dt;break}if(ot===-1)break}let It=v[ot];It&&It.connect(bt)}}let q=new P,Q=new P;function W(Z,nt,bt){q.setFromMatrixPosition(nt.matrixWorld),Q.setFromMatrixPosition(bt.matrixWorld);let ot=q.distanceTo(Q),It=nt.projectionMatrix.elements,Dt=bt.projectionMatrix.elements,Wt=It[14]/(It[10]-1),Ce=It[14]/(It[10]+1),Qt=(It[9]+1)/It[5],De=(It[9]-1)/It[5],F=(It[8]-1)/It[0],En=(Dt[8]+1)/Dt[0],Jt=Wt*F,$t=Wt*En,Ct=ot/(-F+En),Me=Ct*-F;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Me),Z.translateZ(Ct),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),It[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let At=Wt+Ct,C=Ce+Ct,b=Jt-Me,B=$t+(ot-Me),J=Qt*Ce/C*At,j=De*Ce/C*At;Z.projectionMatrix.makePerspective(b,B,J,j,At,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function st(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let nt=Z.near,bt=Z.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),S.near=I.near=R.near=nt,S.far=I.far=R.far=bt,(L!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,z=S.far),R.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,S.layers.mask=R.layers.mask|I.layers.mask;let ot=Z.parent,It=S.cameras;st(S,ot);for(let Dt=0;Dt<It.length;Dt++)st(It[Dt],ot);It.length===2?W(S,R,I):S.projectionMatrix.copy(R.projectionMatrix),ft(Z,S,ot)};function ft(Z,nt,bt){bt===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=uo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Et=null;function Gt(Z,nt){if(h=nt.getViewerPose(c||o),m=nt,h!==null){let bt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let ot=!1;bt.length!==S.cameras.length&&(S.cameras.length=0,ot=!0);for(let Dt=0;Dt<bt.length;Dt++){let Wt=bt[Dt],Ce=null;if(u!==null)Ce=u.getViewport(Wt);else{let De=d.getViewSubImage(f,Wt);Ce=De.viewport,Dt===0&&(t.setRenderTargetTextures(y,De.colorTexture,f.ignoreDepthValues?void 0:De.depthStencilTexture),t.setRenderTarget(y))}let Qt=T[Dt];Qt===void 0&&(Qt=new yn,Qt.layers.enable(Dt),Qt.viewport=new Pe,T[Dt]=Qt),Qt.matrix.fromArray(Wt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Wt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Dt===0&&(S.matrix.copy(Qt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ot===!0&&S.cameras.push(Qt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let Dt=d.getDepthInformation(bt[0]);Dt&&Dt.isValid&&Dt.texture&&x.init(t,Dt,s.renderState)}}for(let bt=0;bt<v.length;bt++){let ot=_[bt],It=v[bt];ot!==null&&It!==void 0&&It.update(ot,nt,c||o)}Et&&Et(Z,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),m=null}let xe=new Nf;xe.setAnimationLoop(Gt),this.setAnimationLoop=function(Z){Et=Z},this.dispose=function(){}}},vs=new ni,ry=new Ht;function oy(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Uf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,vs.copy(_),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(vs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ay(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));let E=v.program;i.updateUBOMapping(y,E);let A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let v=d();y.__bindingPointIndex=v;let _=n.createBuffer(),E=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,R=_.length;A<R;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let T=0,S=I.length;T<S;T++){let L=I[T];if(u(L,A,T,E)===!0){let z=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],G=0;for(let K=0;K<k.length;K++){let q=k[K],Q=x(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,z+G,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,v,_,E){let A=y.value,R=v+"_"+_;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{let I=E[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return E[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function m(y){let v=y.uniforms,_=0,E=16;for(let R=0,I=v.length;R<I;R++){let T=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,L=T.length;S<L;S++){let z=T[S],k=Array.isArray(z.value)?z.value:[z.value];for(let G=0,K=k.length;G<K;G++){let q=k[G],Q=x(q),W=_%E,st=W%Q.boundary,ft=W+st;_+=st,ft!==0&&E-ft<Q.storage&&(_+=E-ft),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=Q.storage}}}let A=_%E;return A>0&&(_+=E-A),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Wa=class{constructor(t={}){let{canvas:e=u0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=es,this.toneMappingExposure=1;let _=this,E=!1,A=0,R=0,I=null,T=-1,S=null,L=new Pe,z=new Pe,k=null,G=new dt(0),K=0,q=e.width,Q=e.height,W=1,st=null,ft=null,Et=new Pe(0,0,q,Q),Gt=new Pe(0,0,q,Q),xe=!1,Z=new po,nt=!1,bt=!1,ot=new Ht,It=new Ht,Dt=new P,Wt=new Pe,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function De(){return I===null?W:1}let F=i;function En(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jh}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ct,!1),F===null){let U="webgl2";if(F=En(U,w),F===null)throw En(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Jt,$t,Ct,Me,At,C,b,B,J,j,Y,St,at,pt,te,tt,gt,Rt,Pt,xt,Kt,Bt,_e,D;function rt(){Jt=new S_(F),Jt.init(),Bt=new ey(F,Jt),$t=new x_(F,Jt,t,Bt),Ct=new jv(F,Jt),$t.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),Me=new E_(F),At=new Bv,C=new ty(F,Jt,Ct,At,$t,Bt,Me),b=new v_(_),B=new b_(_),J=new D0(F),_e=new m_(F,J),j=new w_(F,J,Me,_e),Y=new C_(F,j,J,Me),Pt=new A_(F,$t,C),tt=new __(At),St=new kv(_,b,B,Jt,$t,_e,tt),at=new oy(_,At),pt=new Vv,te=new Yv(Jt),Rt=new p_(_,b,B,Ct,Y,u,l),gt=new $v(_,Y,$t),D=new ay(F,Me,$t,Ct),xt=new g_(F,Jt,Me),Kt=new T_(F,Jt,Me),Me.programs=St.programs,_.capabilities=$t,_.extensions=Jt,_.properties=At,_.renderLists=pt,_.shadowMap=gt,_.state=Ct,_.info=Me}rt();let X=new Ch(_,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,Q,!1))},this.getSize=function(w){return w.set(q,Q)},this.setSize=function(w,U,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,Q=U,e.width=Math.floor(w*W),e.height=Math.floor(U*W),V===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(q*W,Q*W).floor()},this.setDrawingBufferSize=function(w,U,V){q=w,Q=U,W=V,e.width=Math.floor(w*V),e.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Et)},this.setViewport=function(w,U,V,H){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,U,V,H),Ct.viewport(L.copy(Et).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,U,V,H){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,U,V,H),Ct.scissor(z.copy(Gt).multiplyScalar(W).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(w){Ct.setScissorTest(xe=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(w=!0,U=!0,V=!0){let H=0;if(w){let N=!1;if(I!==null){let et=I.texture.format;N=et===ou||et===ru||et===su}if(N){let et=I.texture.type,ht=et===Ri||et===Ts||et===ho||et===Mr||et===eu||et===nu,_t=Rt.getClearColor(),vt=Rt.getClearAlpha(),Lt=_t.r,Ot=_t.g,yt=_t.b;ht?(m[0]=Lt,m[1]=Ot,m[2]=yt,m[3]=vt,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=Lt,x[1]=Ot,x[2]=yt,x[3]=vt,F.clearBufferiv(F.COLOR,0,x))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT),V&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),pt.dispose(),te.dispose(),At.dispose(),b.dispose(),B.dispose(),Y.dispose(),_e.dispose(),D.dispose(),St.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ju),X.removeEventListener("sessionend",$u),fs.stop()};function $(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=Me.autoReset,U=gt.enabled,V=gt.autoUpdate,H=gt.needsUpdate,N=gt.type;rt(),Me.autoReset=w,gt.enabled=U,gt.autoUpdate=V,gt.needsUpdate=H,gt.type=N}function ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ft(w){let U=w.target;U.removeEventListener("dispose",Ft),Ie(U)}function Ie(w){tn(w),At.remove(w)}function tn(w){let U=At.get(w).programs;U!==void 0&&(U.forEach(function(V){St.releaseProgram(V)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,H,N,et){U===null&&(U=Ce);let ht=N.isMesh&&N.matrixWorld.determinant()<0,_t=om(w,U,V,H,N);Ct.setMaterial(H,ht);let vt=V.index,Lt=1;if(H.wireframe===!0){if(vt=j.getWireframeAttribute(V),vt===void 0)return;Lt=2}let Ot=V.drawRange,yt=V.attributes.position,re=Ot.start*Lt,ve=(Ot.start+Ot.count)*Lt;et!==null&&(re=Math.max(re,et.start*Lt),ve=Math.min(ve,(et.start+et.count)*Lt)),vt!==null?(re=Math.max(re,0),ve=Math.min(ve,vt.count)):yt!=null&&(re=Math.max(re,0),ve=Math.min(ve,yt.count));let be=ve-re;if(be<0||be===1/0)return;_e.setup(N,H,_t,V,vt);let ln,ce=xt;if(vt!==null&&(ln=J.get(vt),ce=Kt,ce.setIndex(ln)),N.isMesh)H.wireframe===!0?(Ct.setLineWidth(H.wireframeLinewidth*De()),ce.setMode(F.LINES)):ce.setMode(F.TRIANGLES);else if(N.isLine){let wt=H.linewidth;wt===void 0&&(wt=1),Ct.setLineWidth(wt*De()),N.isLineSegments?ce.setMode(F.LINES):N.isLineLoop?ce.setMode(F.LINE_LOOP):ce.setMode(F.LINE_STRIP)}else N.isPoints?ce.setMode(F.POINTS):N.isSprite&&ce.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ce.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))ce.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let wt=N._multiDrawStarts,_i=N._multiDrawCounts,he=N._multiDrawCount,kn=vt?J.get(vt).bytesPerElement:1,Ys=At.get(H).currentProgram.getUniforms();for(let xn=0;xn<he;xn++)Ys.setValue(F,"_gl_DrawID",xn),ce.render(wt[xn]/kn,_i[xn])}else if(N.isInstancedMesh)ce.renderInstances(re,be,N.count);else if(V.isInstancedBufferGeometry){let wt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_i=Math.min(V.instanceCount,wt);ce.renderInstances(re,be,_i)}else ce.render(re,be)};function ue(w,U,V){w.transparent===!0&&w.side===He&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,Jo(w,U,V),w.side=ns,w.needsUpdate=!0,Jo(w,U,V),w.side=He):Jo(w,U,V)}this.compile=function(w,U,V=null){V===null&&(V=w),p=te.get(V),p.init(U),v.push(p),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==V&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let H=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let et=N.material;if(et)if(Array.isArray(et))for(let ht=0;ht<et.length;ht++){let _t=et[ht];ue(_t,V,N),H.add(_t)}else ue(et,V,N),H.add(et)}),v.pop(),p=null,H},this.compileAsync=function(w,U,V=null){let H=this.compile(w,U,V);return new Promise(N=>{function et(){if(H.forEach(function(ht){At.get(ht).currentProgram.isReady()&&H.delete(ht)}),H.size===0){N(w);return}setTimeout(et,10)}Jt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let On=null;function xi(w){On&&On(w)}function Ju(){fs.stop()}function $u(){fs.start()}let fs=new Nf;fs.setAnimationLoop(xi),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(w){On=w,X.setAnimationLoop(w),w===null?fs.stop():fs.start()},X.addEventListener("sessionstart",Ju),X.addEventListener("sessionend",$u),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,U,I),p=te.get(w,v.length),p.init(U),v.push(p),It.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(It),bt=this.localClippingEnabled,nt=tt.init(this.clippingPlanes,bt),g=pt.get(w,y.length),g.init(),y.push(g),X.enabled===!0&&X.isPresenting===!0){let et=_.xr.getDepthSensingMesh();et!==null&&ql(et,U,-1/0,_.sortObjects)}ql(w,U,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(st,ft),Qt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Qt&&Rt.addToRenderList(g,w),this.info.render.frame++,nt===!0&&tt.beginShadows();let V=p.state.shadowsArray;gt.render(V,w,U),nt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){let et=U.cameras;if(N.length>0)for(let ht=0,_t=et.length;ht<_t;ht++){let vt=et[ht];ju(H,N,w,vt)}Qt&&Rt.render(w);for(let ht=0,_t=et.length;ht<_t;ht++){let vt=et[ht];Ku(g,w,vt,vt.viewport)}}else N.length>0&&ju(H,N,w,U),Qt&&Rt.render(w),Ku(g,w,U);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(_,w,U),_e.resetDefaultState(),T=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],nt===!0&&tt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ql(w,U,V,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){H&&Wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);let ht=Y.update(w),_t=w.material;_t.visible&&g.push(w,ht,_t,V,Wt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let ht=Y.update(w),_t=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Wt.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Wt.copy(ht.boundingSphere.center)),Wt.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(_t)){let vt=ht.groups;for(let Lt=0,Ot=vt.length;Lt<Ot;Lt++){let yt=vt[Lt],re=_t[yt.materialIndex];re&&re.visible&&g.push(w,ht,re,V,Wt.z,yt)}}else _t.visible&&g.push(w,ht,_t,V,Wt.z,null)}}let et=w.children;for(let ht=0,_t=et.length;ht<_t;ht++)ql(et[ht],U,V,H)}function Ku(w,U,V,H){let N=w.opaque,et=w.transmissive,ht=w.transparent;p.setupLightsView(V),nt===!0&&tt.setGlobalState(_.clippingPlanes,V),H&&Ct.viewport(L.copy(H)),N.length>0&&Zo(N,U,V),et.length>0&&Zo(et,U,V),ht.length>0&&Zo(ht,U,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ju(w,U,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Ii(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?yo:Ri,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let et=p.state.transmissionRenderTarget[H.id],ht=H.viewport||L;et.setSize(ht.z,ht.w);let _t=_.getRenderTarget();_.setRenderTarget(et),_.getClearColor(G),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Qt&&Rt.render(V);let vt=_.toneMapping;_.toneMapping=es;let Lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),nt===!0&&tt.setGlobalState(_.clippingPlanes,H),Zo(w,V,H),C.updateMultisampleRenderTarget(et),C.updateRenderTargetMipmap(et),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let yt=0,re=U.length;yt<re;yt++){let ve=U[yt],be=ve.object,ln=ve.geometry,ce=ve.material,wt=ve.group;if(ce.side===He&&be.layers.test(H.layers)){let _i=ce.side;ce.side=cn,ce.needsUpdate=!0,Qu(be,V,H,ln,ce,wt),ce.side=_i,ce.needsUpdate=!0,Ot=!0}}Ot===!0&&(C.updateMultisampleRenderTarget(et),C.updateRenderTargetMipmap(et))}_.setRenderTarget(_t),_.setClearColor(G,K),Lt!==void 0&&(H.viewport=Lt),_.toneMapping=vt}function Zo(w,U,V){let H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,et=w.length;N<et;N++){let ht=w[N],_t=ht.object,vt=ht.geometry,Lt=H===null?ht.material:H,Ot=ht.group;_t.layers.test(V.layers)&&Qu(_t,U,V,vt,Lt,Ot)}}function Qu(w,U,V,H,N,et){w.onBeforeRender(_,U,V,H,N,et),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(_,U,V,H,w,et),N.transparent===!0&&N.side===He&&N.forceSinglePass===!1?(N.side=cn,N.needsUpdate=!0,_.renderBufferDirect(V,U,H,N,w,et),N.side=ns,N.needsUpdate=!0,_.renderBufferDirect(V,U,H,N,w,et),N.side=He):_.renderBufferDirect(V,U,H,N,w,et),w.onAfterRender(_,U,V,H,N,et)}function Jo(w,U,V){U.isScene!==!0&&(U=Ce);let H=At.get(w),N=p.state.lights,et=p.state.shadowsArray,ht=N.state.version,_t=St.getParameters(w,N.state,et,U,V),vt=St.getProgramCacheKey(_t),Lt=H.programs;H.environment=w.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(w.isMeshStandardMaterial?B:b).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",Ft),Lt=new Map,H.programs=Lt);let Ot=Lt.get(vt);if(Ot!==void 0){if(H.currentProgram===Ot&&H.lightsStateVersion===ht)return ed(w,_t),Ot}else _t.uniforms=St.getUniforms(w),w.onBeforeCompile(_t,_),Ot=St.acquireProgram(_t,vt),Lt.set(vt,Ot),H.uniforms=_t.uniforms;let yt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(yt.clippingPlanes=tt.uniform),ed(w,_t),H.needsLights=lm(w),H.lightsStateVersion=ht,H.needsLights&&(yt.ambientLightColor.value=N.state.ambient,yt.lightProbe.value=N.state.probe,yt.directionalLights.value=N.state.directional,yt.directionalLightShadows.value=N.state.directionalShadow,yt.spotLights.value=N.state.spot,yt.spotLightShadows.value=N.state.spotShadow,yt.rectAreaLights.value=N.state.rectArea,yt.ltc_1.value=N.state.rectAreaLTC1,yt.ltc_2.value=N.state.rectAreaLTC2,yt.pointLights.value=N.state.point,yt.pointLightShadows.value=N.state.pointShadow,yt.hemisphereLights.value=N.state.hemi,yt.directionalShadowMap.value=N.state.directionalShadowMap,yt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,yt.spotShadowMap.value=N.state.spotShadowMap,yt.spotLightMatrix.value=N.state.spotLightMatrix,yt.spotLightMap.value=N.state.spotLightMap,yt.pointShadowMap.value=N.state.pointShadowMap,yt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ot,H.uniformsList=null,Ot}function td(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=xr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function ed(w,U){let V=At.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function om(w,U,V,H,N){U.isScene!==!0&&(U=Ce),C.resetTextureUnits();let et=U.fog,ht=H.isMeshStandardMaterial?U.environment:null,_t=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ir,vt=(H.isMeshStandardMaterial?B:b).get(H.envMap||ht),Lt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ot=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),yt=!!V.morphAttributes.position,re=!!V.morphAttributes.normal,ve=!!V.morphAttributes.color,be=es;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(be=_.toneMapping);let ln=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ce=ln!==void 0?ln.length:0,wt=At.get(H),_i=p.state.lights;if(nt===!0&&(bt===!0||w!==S)){let An=w===S&&H.id===T;tt.setState(H,w,An)}let he=!1;H.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==_i.state.version||wt.outputColorSpace!==_t||N.isBatchedMesh&&wt.batching===!1||!N.isBatchedMesh&&wt.batching===!0||N.isBatchedMesh&&wt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&wt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&wt.instancing===!1||!N.isInstancedMesh&&wt.instancing===!0||N.isSkinnedMesh&&wt.skinning===!1||!N.isSkinnedMesh&&wt.skinning===!0||N.isInstancedMesh&&wt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&wt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&wt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&wt.instancingMorph===!1&&N.morphTexture!==null||wt.envMap!==vt||H.fog===!0&&wt.fog!==et||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==tt.numPlanes||wt.numIntersection!==tt.numIntersection)||wt.vertexAlphas!==Lt||wt.vertexTangents!==Ot||wt.morphTargets!==yt||wt.morphNormals!==re||wt.morphColors!==ve||wt.toneMapping!==be||wt.morphTargetsCount!==ce)&&(he=!0):(he=!0,wt.__version=H.version);let kn=wt.currentProgram;he===!0&&(kn=Jo(H,U,N));let Ys=!1,xn=!1,Wr=!1,Se=kn.getUniforms(),jn=wt.uniforms;if(Ct.useProgram(kn.program)&&(Ys=!0,xn=!0,Wr=!0),H.id!==T&&(T=H.id,xn=!0),Ys||S!==w){Ct.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),f0(ot),p0(ot),Se.setValue(F,"projectionMatrix",ot)):Se.setValue(F,"projectionMatrix",w.projectionMatrix),Se.setValue(F,"viewMatrix",w.matrixWorldInverse);let Wi=Se.map.cameraPosition;Wi!==void 0&&Wi.setValue(F,Dt.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&Se.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Se.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,xn=!0,Wr=!0)}if(N.isSkinnedMesh){Se.setOptional(F,N,"bindMatrix"),Se.setOptional(F,N,"bindMatrixInverse");let An=N.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Se.setValue(F,"boneTexture",An.boneTexture,C))}N.isBatchedMesh&&(Se.setOptional(F,N,"batchingTexture"),Se.setValue(F,"batchingTexture",N._matricesTexture,C),Se.setOptional(F,N,"batchingIdTexture"),Se.setValue(F,"batchingIdTexture",N._indirectTexture,C),Se.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&Se.setValue(F,"batchingColorTexture",N._colorsTexture,C));let Xr=V.morphAttributes;if((Xr.position!==void 0||Xr.normal!==void 0||Xr.color!==void 0)&&Pt.update(N,V,kn),(xn||wt.receiveShadow!==N.receiveShadow)&&(wt.receiveShadow=N.receiveShadow,Se.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(jn.envMap.value=vt,jn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(jn.envMapIntensity.value=U.environmentIntensity),xn&&(Se.setValue(F,"toneMappingExposure",_.toneMappingExposure),wt.needsLights&&am(jn,Wr),et&&H.fog===!0&&at.refreshFogUniforms(jn,et),at.refreshMaterialUniforms(jn,H,W,Q,p.state.transmissionRenderTarget[w.id]),xr.upload(F,td(wt),jn,C)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(xr.upload(F,td(wt),jn,C),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Se.setValue(F,"center",N.center),Se.setValue(F,"modelViewMatrix",N.modelViewMatrix),Se.setValue(F,"normalMatrix",N.normalMatrix),Se.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let An=H.uniformsGroups;for(let Wi=0,Xi=An.length;Wi<Xi;Wi++){let nd=An[Wi];D.update(nd,kn),D.bind(nd,kn)}}return kn}function am(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function lm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,U,V){At.get(w.texture).__webglTexture=U,At.get(w.depthTexture).__webglTexture=V;let H=At.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||Jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let V=At.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,V=0){I=w,A=U,R=V;let H=!0,N=null,et=!1,ht=!1;if(w){let vt=At.get(w);if(vt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(vt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(vt.__hasExternalTextures)C.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let yt=w.depthTexture;if(vt.__boundDepthTexture!==yt){if(yt!==null&&At.has(yt)&&(w.width!==yt.image.width||w.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ht=!0);let Ot=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?N=Ot[U][V]:N=Ot[U],et=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?N=At.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?N=Ot[V]:N=Ot,L.copy(w.viewport),z.copy(w.scissor),k=w.scissorTest}else L.copy(Et).multiplyScalar(W).floor(),z.copy(Gt).multiplyScalar(W).floor(),k=xe;if(Ct.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&Ct.drawBuffers(w,N),Ct.viewport(L),Ct.scissor(z),Ct.setScissorTest(k),et){let vt=At.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,V)}else if(ht){let vt=At.get(w.texture),Lt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,V||0,Lt)}T=-1},this.readRenderTargetPixels=function(w,U,V,H,N,et,ht){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){Ct.bindFramebuffer(F.FRAMEBUFFER,_t);try{let vt=w.texture,Lt=vt.format,Ot=vt.type;if(!$t.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&V>=0&&V<=w.height-N&&F.readPixels(U,V,H,N,Bt.convert(Lt),Bt.convert(Ot),et)}finally{let vt=I!==null?At.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,H,N,et,ht){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){let vt=w.texture,Lt=vt.format,Ot=vt.type;if(!$t.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-H&&V>=0&&V<=w.height-N){Ct.bindFramebuffer(F.FRAMEBUFFER,_t);let yt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,yt),F.bufferData(F.PIXEL_PACK_BUFFER,et.byteLength,F.STREAM_READ),F.readPixels(U,V,H,N,Bt.convert(Lt),Bt.convert(Ot),0);let re=I!==null?At.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,re);let ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await d0(F,ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,yt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,et),F.deleteBuffer(yt),F.deleteSync(ve),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,V=0){w.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let H=Math.pow(2,-V),N=Math.floor(w.image.width*H),et=Math.floor(w.image.height*H),ht=U!==null?U.x:0,_t=U!==null?U.y:0;C.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,ht,_t,N,et),Ct.unbindTexture()},this.copyTextureToTexture=function(w,U,V=null,H=null,N=0){w.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let et,ht,_t,vt,Lt,Ot,yt,re,ve,be=w.isCompressedTexture?w.mipmaps[N]:w.image;V!==null?(et=V.max.x-V.min.x,ht=V.max.y-V.min.y,_t=V.isBox3?V.max.z-V.min.z:1,vt=V.min.x,Lt=V.min.y,Ot=V.isBox3?V.min.z:0):(et=be.width,ht=be.height,_t=be.depth||1,vt=0,Lt=0,Ot=0),H!==null?(yt=H.x,re=H.y,ve=H.z):(yt=0,re=0,ve=0);let ln=Bt.convert(U.format),ce=Bt.convert(U.type),wt;U.isData3DTexture?(C.setTexture3D(U,0),wt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),wt=F.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),wt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let _i=F.getParameter(F.UNPACK_ROW_LENGTH),he=F.getParameter(F.UNPACK_IMAGE_HEIGHT),kn=F.getParameter(F.UNPACK_SKIP_PIXELS),Ys=F.getParameter(F.UNPACK_SKIP_ROWS),xn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,be.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Lt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ot);let Wr=w.isDataArrayTexture||w.isData3DTexture,Se=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let jn=At.get(w),Xr=At.get(U),An=At.get(jn.__renderTarget),Wi=At.get(Xr.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let Xi=0;Xi<_t;Xi++)Wr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(w).__webglTexture,N,Ot+Xi),w.isDepthTexture?(Se&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(U).__webglTexture,N,ve+Xi),F.blitFramebuffer(vt,Lt,et,ht,yt,re,et,ht,F.DEPTH_BUFFER_BIT,F.NEAREST)):Se?F.copyTexSubImage3D(wt,N,yt,re,ve+Xi,vt,Lt,et,ht):F.copyTexSubImage2D(wt,N,yt,re,ve+Xi,vt,Lt,et,ht);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Se?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(wt,N,yt,re,ve,et,ht,_t,ln,ce,be.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,N,yt,re,ve,et,ht,_t,ln,be.data):F.texSubImage3D(wt,N,yt,re,ve,et,ht,_t,ln,ce,be):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,yt,re,et,ht,ln,ce,be.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,yt,re,be.width,be.height,ln,be.data):F.texSubImage2D(F.TEXTURE_2D,N,yt,re,et,ht,ln,ce,be);F.pixelStorei(F.UNPACK_ROW_LENGTH,_i),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he),F.pixelStorei(F.UNPACK_SKIP_PIXELS,kn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ys),F.pixelStorei(F.UNPACK_SKIP_IMAGES,xn),N===0&&U.generateMipmaps&&F.generateMipmap(wt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,U,V=null,H=null,N=0){return w.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,V,H,N)},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,Ct.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Xa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new dt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qa=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new P,Ya=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Hn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Er=class extends ii{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lr,$r=new P,cr=new P,hr=new P,ur=new mt,Kr=new mt,zf=new Ht,xa=new P,jr=new P,_a=new P,nf=new mt,Mc=new mt,sf=new mt,mo=class extends Ge{constructor(t=new Er){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new jt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Rh(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Ya(i,3,0,!1)),lr.setAttribute("uv",new Ya(i,2,3,!1))}this.geometry=lr,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;va(xa.set(-.5,-.5,0),hr,o,cr,s,r),va(jr.set(.5,-.5,0),hr,o,cr,s,r),va(_a.set(.5,.5,0),hr,o,cr,s,r),nf.set(0,0),Mc.set(1,0),sf.set(1,1);let a=t.ray.intersectTriangle(xa,jr,_a,!1,$r);if(a===null&&(va(jr.set(-.5,.5,0),hr,o,cr,s,r),Mc.set(0,1),a=t.ray.intersectTriangle(xa,_a,jr,!1,$r),a===null))return;let l=t.ray.origin.distanceTo($r);l<t.near||l>t.far||e.push({distance:l,point:$r.clone(),uv:Qi.getInterpolation($r,xa,jr,_a,nf,Mc,sf,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function va(n,t,e,i,s,r){ur.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Kr.x=r*ur.x-s*ur.y,Kr.y=s*ur.x+r*ur.y):Kr.copy(ur),n.copy(t),n.x+=Kr.x,n.y+=Kr.y,n.applyMatrix4(zf)}var Ih=class extends hn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Mn,h=Mn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Za=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new Ht,rf=new Ht,ya=[],of=new Pi,ly=new Ht,Qr=new Oe,to=new Li,As=class extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ly)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),of.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(of)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),to.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(to)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(i),t.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),rf.multiplyMatrices(i,dr),Qr.matrixWorld=rf,Qr.raycast(t,ya);for(let o=0,a=ya.length;o<a;o++){let l=ya[o];l.instanceId=r,l.object=this,e.push(l)}ya.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ih(new Float32Array(s*this.count),s,this.count,iu,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var os=class extends ii{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ja=new P,$a=new P,af=new Ht,eo=new Sr,Ma=new Li,bc=new P,lf=new P,Ar=class extends Ge{constructor(t=new jt,e=new os){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ja.fromBufferAttribute(e,s-1),$a.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ja.distanceTo($a);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;af.copy(s).invert(),eo.copy(t.ray).applyMatrix4(af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=c){let p=h.getX(x),y=h.getX(x+1),v=ba(this,t,eo,l,p,y);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(u),p=ba(this,t,eo,l,x,g);p&&e.push(p)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=c){let p=ba(this,t,eo,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=ba(this,t,eo,l,m-1,u);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ba(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Ja.fromBufferAttribute(o,s),$a.fromBufferAttribute(o,r),e.distanceSqToSegment(Ja,$a,bc,lf)>i)return;bc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(bc);if(!(l<t.near||l>t.far))return{distance:l,point:lf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var cf=new P,hf=new P,go=class extends Ar{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)cf.fromBufferAttribute(e,s),hf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cf.distanceTo(hf);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xo=class extends ii{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uf=new Ht,Ph=new Sr,Sa=new Li,wa=new P,Ka=class extends Ge{constructor(t=new jt,e=new xo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;uf.copy(s).invert(),Ph.copy(t.ray).applyMatrix4(uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,x=u;m<x;m++){let g=c.getX(m);wa.fromBufferAttribute(d,g),df(wa,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,x=u;m<x;m++)wa.fromBufferAttribute(d,m),df(wa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function df(n,t,e,i,s,r,o){let a=Ph.distanceSqToPoint(n);if(a<e){let l=new P;Ph.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cs=class extends hn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],o=[],a=new P,l=new Ht;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ye(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ye(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ja=class extends Wn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lh=class extends ja{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ta=new P,Sc=new cu,wc=new cu,Tc=new cu,_o=class extends Wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),c=Ta);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Sc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,x,g),wc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,x,g),Tc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),wc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Tc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Sc.calc(l),wc.calc(l),Tc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ff(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function cy(n,t){let e=1-n;return e*e*t}function hy(n,t){return 2*(1-n)*n*t}function uy(n,t){return n*n*t}function ao(n,t,e,i){return cy(n,t)+hy(n,e)+uy(n,i)}function dy(n,t){let e=1-n;return e*e*e*t}function fy(n,t){let e=1-n;return 3*e*e*n*t}function py(n,t){return 3*(1-n)*n*n*t}function my(n,t){return n*n*n*t}function lo(n,t,e,i,s){return dy(n,t)+fy(n,e)+py(n,i)+my(n,s)}var Dh=class extends Wn{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uh=class extends Wn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y),lo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nh=class extends Wn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fh=class extends Wn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oh=class extends Wn{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Wn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y),ao(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kh=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(ff(a,l.x,c.x,h.x,d.x),ff(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},gy=Object.freeze({__proto__:null,ArcCurve:Lh,CatmullRomCurve3:_o,CubicBezierCurve:Dh,CubicBezierCurve3:Uh,EllipseCurve:ja,LineCurve:Nh,LineCurve3:Fh,QuadraticBezierCurve:Oh,QuadraticBezierCurve3:Qa,SplineCurve:kh});var tl=class n extends jt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class n extends jt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(u,2));function y(){let _=new P,E=new P,A=0,R=(e-t)/i;for(let I=0;I<=r;I++){let T=[],S=I/r,L=S*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,G=k*l+a,K=Math.sin(G),q=Math.cos(G);E.x=L*K,E.y=-S*i+g,E.z=L*q,d.push(E.x,E.y,E.z),_.set(K,R,q).normalize(),f.push(_.x,_.y,_.z),u.push(k,1-S),T.push(m++)}x.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){let S=x[T][I],L=x[T+1][I],z=x[T+1][I+1],k=x[T][I+1];(t>0||T!==0)&&(h.push(S,L,k),A+=3),(e>0||T!==r-1)&&(h.push(L,z,k),A+=3)}c.addGroup(p,A,0),p+=A}function v(_){let E=m,A=new mt,R=new P,I=0,T=_===!0?t:e,S=_===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*S,0),f.push(0,S,0),u.push(.5,.5),m++;let L=m;for(let z=0;z<=s;z++){let G=z/s*l+a,K=Math.cos(G),q=Math.sin(G);R.x=T*q,R.y=g*S,R.z=T*K,d.push(R.x,R.y,R.z),f.push(0,S,0),A.x=K*.5+.5,A.y=q*.5*S+.5,u.push(A.x,A.y),m++}for(let z=0;z<s;z++){let k=E+z,G=L+z;_===!0?h.push(G,G+1,k):h.push(G+1,G,k),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},el=class n extends bn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class n extends jt{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new P,_=new P,E=new P;for(let A=0;A<e.length;A+=3)u(e[A+0],v),u(e[A+1],_),u(e[A+2],E),l(v,_,E,y)}function l(y,v,_,E){let A=E+1,R=[];for(let I=0;I<=A;I++){R[I]=[];let T=y.clone().lerp(_,I/A),S=v.clone().lerp(_,I/A),L=A-I;for(let z=0;z<=L;z++)z===0&&I===A?R[I][z]=T:R[I][z]=T.clone().lerp(S,z/L)}for(let I=0;I<A;I++)for(let T=0;T<2*(A-I)-1;T++){let S=Math.floor(T/2);T%2===0?(f(R[I][S+1]),f(R[I+1][S]),f(R[I][S])):(f(R[I][S+1]),f(R[I+1][S+1]),f(R[I+1][S]))}}function c(y){let v=new P;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new P;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=g(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(_,1-E)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],E=o[y+4],A=Math.max(v,_,E),R=Math.min(v,_,E);A>.9&&R<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let y=new P,v=new P,_=new P,E=new P,A=new mt,R=new mt,I=new mt;for(let T=0,S=0;T<r.length;T+=9,S+=6){y.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),E.copy(y).add(v).add(_).divideScalar(3);let L=g(E);x(A,S+0,y,L),x(R,S+2,v,L),x(I,S+4,_,L)}}function x(y,v,_,E){E<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},il=class n extends nl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var as=class n extends nl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Cr=class n extends jt{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new P,m=new mt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}d+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let y=p+g,v=y,_=y+i+1,E=y+i+2,A=y+1;a.push(v,_,A),a.push(_,E,A)}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Rs=class n extends jt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new P,f=new P,u=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let A=E/e;d.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(A+_,1-v),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],E=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&u.push(v,_,A),(p!==i-1||l<Math.PI)&&u.push(_,E,A)}this.setIndex(u),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sl=class n extends jt{constructor(t=new Qa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new mt,h=new P,d=[],f=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(u,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),p()}function g(v){h=t.getPointAt(v/e,h);let _=o.normals[v],E=o.binormals[v];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,I=Math.sin(R),T=-Math.cos(R);l.x=T*_.x+I*E.x,l.y=T*_.y+I*E.y,l.z=T*_.z+I*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let E=(s+1)*(v-1)+(_-1),A=(s+1)*v+(_-1),R=(s+1)*v+_,I=(s+1)*(v-1)+_;m.push(E,A,I),m.push(A,R,I)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new gy[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Rn=class extends ii{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ea(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function xy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bh=class extends Rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:od,endingEnd:od}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ad:r=t,a=2*e-i;break;case ld:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ad:o=t,l=2*i-e;break;case ld:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-u)*g+(1.5+u)*x+.5*m,_=u*g-u*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+y*o[c+E]+v*o[l+E]+_*o[d+E];return r}},zh=class extends Rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Vh=class extends Rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ea(e,this.TimeBufferType),this.values=Ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ea(t.times,Array),values:Ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case uh:e=this.InterpolantFactoryMethodLinear;break;case Zl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return uh;case this.InterpolantFactoryMethodSmooth:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&xy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[f+m]||x!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=uh;var Is=class extends Xn{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Da;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends Xn{};Hh.prototype.ValueTypeName="color";var Gh=class extends Xn{};Gh.prototype.ValueTypeName="number";var Wh=class extends Rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ss.slerpFlat(r,0,o,c-a,o,c,l);return r}},rl=class extends Xn{InterpolantFactoryMethodLinear(t){return new Wh(this.times,this.values,this.getValueSize(),t)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Xn{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Da;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends Xn{};Xh.prototype.ValueTypeName="vector";var qh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},_y=new qh,Yh=class{constructor(t){this.manager=t!==void 0?t:_y,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ol=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},al=class extends ol{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ec=new Ht,pf=new P,mf=new P,Zh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(pf),mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mf),e.updateMatrixWorld(),Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jh=class extends Zh{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ll=class extends ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Jh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hu="\\[\\]\\.:\\/",vy=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",yy="[^"+hu.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",uu),by=/(WCOD+)?/.source.replace("WCOD",yy),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Ty=new RegExp("^"+My+by+Sy+wy+"$"),Ey=["material","materials","bones","map"],$h=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vy,"")}static parseTrackName(t){let e=Ty.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ey.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=$h;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var gf=new Ht,vo=class{constructor(t,e,i=0,s=1/0){this.ray=new Sr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(t,e=!0,i=[]){return Kh(t,this,i,e),i.sort(xf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Kh(t[s],this,i,e);return i.sort(xf),i}};function xf(n,t){return n.distance-t.distance}function Kh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Kh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jh);var Ay="national-park",Cy="\u570B\u5BB6\u516C\u5712",Ry="mountain.landscape.local",du=18,Hf=(n,t)=>Math.hypot(n-16,t-10)+du-Gf(Math.atan2(t-10,n-16)),Sn=We.smoothstep;function Gf(n){let t=16.28+1.04*Math.sin(5*n+.72)+.77*Math.cos(8*n-1.1)+.51*Math.sin(13*n)+.31*Math.sin(23*n+.3)+.17*Math.cos(39*n),e=Math.exp(-(((n-1.52)/.41)**4));return Math.min(17.96,Math.max(t,17.46*Math.exp(-(((n-2.01)/.18)**4)),e*(17.82+.1*Math.sin(15*n))))}function qn(n,t){let e=Math.floor(n),i=Math.floor(t),s=Sn(n-e,0,1),r=Sn(t-i,0,1);function o(a,l){let c=Math.imul(a,374761393)+Math.imul(l,668265263);return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/2147483648-1}return(1-r)*((1-s)*o(e,i)+s*o(e+1,i))+r*((1-s)*o(e,i+1)+s*o(e+1,i+1))}var Lr=[[15,16,2.36,1.41,.365],[10,9,1.38,.88,.82],[25.6,15.4,1.76,1.03,.54]];function Wf(n){return 1+.105*Math.sin(3*n+.7)+.071*Math.cos(5*n)+.027*Math.sin(9*n)}function Dr(n,t,e){let i=(n-e[0])/e[2],s=(t-e[1])/e[3];return Math.hypot(i,s)/Wf(Math.atan2(s,i))}function Iy(n,t){return Math.min(...Lr.map(e=>Dr(n,t,e)))}function dl(n){let t=n<16,e=t?(n-9)/7:(n-16)/9,i=t?10+5*e+Math.sin(e*Math.PI*2)*.88:15-6*e+1.24*Math.sin(e*Math.PI*3),s=t?.82-.455*e:.365-.267*e;for(let r of Lr)Math.abs(n-r[1])>r[3]*1.75||(s=We.lerp(r[4],s,Sn(Dr(i,n,r),1.04,1.42)));return[i,s,.148+.045*Math.cos(n*2.4)]}function Py(n,t,e=0){for(let i of Lr)if(Dr(n,t,i)<1+e/i[3])return i[4];if(t>=9-e&&t<=25+e){let[i,s,r]=dl(t);if(Math.abs(n-i)<r+e*2)return s}return-1}function Xf(n,t,e){if(t>=9&&t<=25){let[i,s,r]=dl(t),o=Math.abs(n-i);e=We.lerp(s-.065,e,Sn(o,r*.81,r+1.02)),o<r+.25&&(e=We.lerp(s-.058+.135*Sn(o,r*.58,r+.19),e,Sn(o,r+.03,r+.25)))}for(let i of Lr){let s=Dr(n,t,i);if(s<1.68){let r=i[4]+.095;e=s<=1.18?i[4]+.095*Math.tanh((s-1)*9):We.lerp(r,e,Sn(s,1.18,1.68))}}if(t>9&&t<25){let[i,s,r]=dl(t),o=Math.abs(n-i);e=We.lerp(s-.065,e,Sn(o,r*.83,r+.32));for(let a of Lr)Dr(n,t,a)<.96&&(e=Math.min(e,a[4]-.027))}return e}function qf(n,t){return Math.exp(-(((n-23)/4.4)**4+((t-11.1)/2.7)**4))}function Ly(n,t){let e=n+.49*qn(n*.58,t*.58)+.2*qn(n*1.2,t*1.2),i=t+.7*qn(n*.39+8,t*.39)+.17*qn(n*1.8,t*1.8);function s(p,y,v,_,E=0,A=1){let R=e-p,I=i-y;return Math.exp(-(((R/v)**2+((I-R*E)/_)**2)**A))}let r=1-Sn(t,9,20),o=Math.hypot((e-8.2)/4.6,(i-4)/3.8),l=2.2*Math.exp(-(((o-1)/.36)**2))*(1-.82*Sn(i,4.6,8.4)*s(8,7.8,2.1,4))+.66*s(5.3,2,1.7,2.5)+.68*s(10,1,2.6,1.45,.34),c=2.16*s(16,3.8,5.4,2.2,.54)+1.14*s(15.2,3.1,1.35,1.3)+.97*s(18,5,1.1,1.3),h=2.1*s(24,2.5,4.8,2.2,-.43)+1.05*s(26,1.8,1.75,2.1)+1.85*s(28.2,6.5,2,2.3,-.15,1.65),d=2.05*s(6,11.8,2.6,1.4,.42)+1.63*s(3.2,10.7,1.28,1.12)+1.48*s(5.9,13.7,1.5,1.08,.25)+1.06*s(7.7,10.7,2.3,1.3,-.4)+1.9*s(14.7,9.4,3.2,1.35,-.35)+1.5*s(30,13,1.7,3),f=Math.hypot(l,c,h,d),u=.16+r*(.56+.18*qn(n*.25,t*.3))+.42*s(16,-2,10,3)+f,m=qf(n,t);u=u*(1-m)+(1.55+.11*Math.sin(n*1.2+t*.53)+.12*qn(n*.6,t*.6))*m,u+=.66*s(9.4,17.7,2.65,1.55,-.22)+.65*s(23.7,18.8,3.2,1.35,-.4),u*=1-.58*s(11.2,12,1.18,5,-.85);let x=.22*qn(n*1.18,t*1.18)+.1*qn(n*2.2,t*2.2)+.046*qn(n*4.1,t*4.1);return u+=x*(.15+f*.38)+.06*qn(n*.8,t*.8),u=Math.max(u,.15+.42*Math.exp(-(((t-15)/3.1)**2))),u=Xf(n,t,u),u=We.lerp(.17,u,Sn(Math.max(Math.abs(n-15.95)/2.13,Math.abs(t-22.49)/.59),1,1.55)),.08+Sn(du-Hf(n,t),.45,1.95)*(Math.max(.085,Math.min(4.25,u))-.08)}var Dy=[["\u4E03\u661F\u5C71\u4E3B\u5CF0",15.2,3.1,11],["\u4E03\u661F\u5C71\u6771\u5CF0",18,5,9],["\u5927\u5C6F\u5C71\u4E3B\u5CF0",6,11.8,11],["\u5927\u5C6F\u5C71\u897F\u5CF0",3.2,10.7,9],["\u5927\u5C6F\u5C71\u5357\u5CF0",5.9,13.7,9],["\u5C0F\u89C0\u97F3\u5C71",8.3,.5,14],["\u64CE\u5929\u5D17",23,11,12],["\u5C0F\u6CB9\u5751",14.4,4.65,8],["\u7AF9\u5B50\u5C71",26,1.8,12],["\u6620\u5929\u6E56",15,16,10],["\u96F2\u8C37\u6C60",10,9,8],["\u6771\u5DBA\u6E56",25.6,15.4,10],["\u9752\u6EAA",12.4,20.5,10],["\u5E73\u539F\u767B\u5C71\u53E3",16,22,9]],Uy=[{k:"center",pts:[[16,22.49]],r:.83,cost:0},{k:"parking",pts:[[14.6,22.49]],r:.94,cost:0},{k:"bus",pts:[[17.23,22.49]],r:.79,cost:0}],Ny=[16,22],Fy=[[16,22],[16.5,21.5],[16.4,21],[17,20.4],[17.2,19.9],[17.8,19.6],[18,19]],Oy=[[14.72,22.5],[14.72,23.31],[17.3,23.31],[18.14,23.58],[18.8,24.25],[19.03,25.5],[19.22,27.19]],ky=[[[18,19],[18.7,18.1],[18.65,17],[18.1,16.2],[18.5,15.2],[17.7,14.65],[16.8,14.2],[15.2,14],[13.8,14.4],[13.4,13.3],[13.1,12]],[[13.1,12],[14.3,12.2],[15.1,11.1],[15.4,10.3],[14.7,9.4],[15.6,8.7],[16.7,8.5],[17.9,9.4],[19,11],[18.6,12.4],[17.7,14.65]],[[18.5,15.2],[19.8,15.4],[20.9,16.3],[22.7,16.1],[24.6,17],[26,17.3],[27.8,16.5],[28.3,15],[27.5,14],[25.6,13.65],[24,14],[22.7,13.5],[21.4,14],[20.9,16.3]],[[16.5,21.5],[17.6,21.5],[19.1,20.8],[20.7,21.5],[22.6,20.6],[23.7,18.8],[24.6,17]],[[23.7,18.8],[25.4,19.1],[26.8,18.6],[27.8,16.5]],[[23,11],[24,12.1],[24,14]],[[19,11],[20.5,10.1],[22,10.5],[23,11],[24.7,10.6],[26.4,11.3],[28.8,11.4],[29.3,12.7],[27.5,14]],[[28.8,11.4],[29.3,10.2],[28.7,8.8],[28.2,6.5],[27,6.3],[25.9,6.9],[24.2,6.7],[22.3,7.6],[22,10.5]],[[16.7,8.5],[17.8,7],[18,5],[19.1,5.5],[20.3,6.8],[22.3,7.6]],[[24.2,6.7],[25.6,5],[24.8,3.8],[25.5,3.1],[26,1.8],[24,1.1],[21.3,2.2],[20.6,3.8],[19.1,5.5]],[[18,5],[17.2,3.8],[15.2,3.1],[14.4,4.65],[13.8,6.4],[12.1,7.1],[11.7,8.8],[12.4,10.2],[13.1,12]],[[21.3,2.2],[20,1.1],[18.5,1.6],[16.6,.7],[14.3,.5],[13.1,-.8],[11.7,.1],[10,1],[8.3,.5],[7,2],[5.3,2],[4.9,4.1],[5.5,6.2],[6.9,7.9],[8.2,7.2],[10,7.4],[12.1,7.1]],[[15.2,3.1],[13.4,2.5],[11.2,3.4],[10,5.8],[10,7.4]],[[10,1],[8.4,2.5],[7.3,4.55],[5.5,6.2]],[[13.1,12],[12.1,12]],[[12.1,12],[11.1,10.6],[9.7,10.4],[8,9.3],[6.9,7.9]],[[5.5,6.2],[3.6,6.9],[2.8,8.7],[3.2,10.7],[4.5,11.5],[6,11.8],[7.7,10.7],[8,9.3]],[[6,11.8],[6.6,12.7],[5.9,13.7],[6.7,14.5],[8.6,15.2],[10.5,14.8],[12.1,12]],[[3.2,10.7],[2.7,12.1],[3.7,14.1],[4.9,16.1],[5.9,17.4],[7.1,17.9],[8.6,15.2]],[[7.1,17.9],[8.3,19.6],[9.9,21]],[[9.9,21],[11.3,21]],[[11.3,21],[12.3,21.2],[13.5,22],[14.1,21.3],[15.1,20.9]],[[8.6,15.2],[9.4,16.5],[10.8,17.2],[11.4,18.4],[9.9,21]],[[14.3,.5],[14.7,-1.5],[16.6,-3.2],[18.7,-2.9],[20.6,-1.9],[20,1.1]]],By=[["hut",18.5,15.2],["shop",23,11],["lodge",22.7,16.1],["hut",26,17.3],["tap",24.7,10.6],["hut",12.4,10.2],["lodge",9.7,10.4],["tap",10,7.4],["shop",9.9,21],["hut",7.1,17.9],["tap",6.7,14.5],["lodge",16.6,.7],["hut",19.1,5.5],["hut",20.7,21.5],["tap",18.7,18.1],["hut",10.8,17.2],["hut",3.6,6.9],["lodge",25.9,6.9],["tap",13.8,6.4],["hut",28.8,11.4],["tap",17.8,7],["shop",19,11]],zy=[["hut",[17.7,20.3]],["tap",[16.6,20.2]],["shop",[14.6,20.6]],["lodge",[17.3,18.1]]],Vy=[[16,22],[15.5,21.5],[15.1,20.9],[15.3,20.4],[15.1,19.9],[15.6,19.4],[16,18.7],[16.7,18.2]],Yf={id:Ay,name:Cy,saveKey:Ry,radius:du,distance:Hf,smooth:Sn,coast:Gf,noise:qn,lakes:Lr,shore:Wf,basin:Dr,lake:Iy,stream:dl,waterLevel:Py,channels:Xf,field:qf,height:Ly,spots:Dy,campus:Uy,origin:Ny,demo:Fy,entranceDrive:Oy,showcaseRoutes:ky,bases:By,sites:zy,easyPath:Vy};var fl=[Yf];var O=n=>document.getElementById(n),Mt=P,gi=fl.find(n=>n.id===new URLSearchParams(Fo.search).get("map"))||fl[0],{radius:di,distance:Un,smooth:Ke,coast:Hy,noise:Ni,lakes:op,shore:Gy,basin:Wy,lake:Fl,stream:wu,waterLevel:fi,channels:lM,field:ap,height:Xy,spots:Tu,campus:Eu,origin:Ln,demo:qy,entranceDrive:Vo,showcaseRoutes:Yy,bases:Zy,sites:Jy,easyPath:$y}=gi,_l=O("parkMap");for(let n of fl)_l.add(new Option(n.name,n.id));_l.value=gi.id;_l.onchange=()=>{let n=new URL(Fo.href);n.searchParams.set("map",_l.value),Fo.assign(n)};O("mapName").textContent=gi.name;var ze=new qa,Ne=new Tr(-20,20,15,-15,.1,200),Tn=new Wa({antialias:!0,alpha:!0}),Le=Tn.domElement;document.querySelector("main").append(Le);Tn.setPixelRatio(Math.min(devicePixelRatio,1.6));var pl=new al(16775660,10398655,1.52);ze.add(pl);var fn=new ll(16773589,2.36);fn.position.set(-34,29,16);ze.add(fn);var Tt=10,Qe=36*Tt,Ol=36*Tt,sn=new Es(36,36,Qe,Ol).rotateX(-Math.PI/2).translate(16,0,10),ne=sn.attributes.position,lp=[],Zf=83,ye=()=>(Zf=Zf*16807%2147483647)/2147483647;for(let n=0;n<ne.count;n++)ne.setY(n,Xy(ne.getX(n),ne.getZ(n)));var kl=n=>Math.hypot(ne.getY(n+1)-ne.getY(n-1),ne.getY(n+Qe+1)-ne.getY(n-Qe-1))*Tt*.5;for(let n=0;n<ne.count;n++){let t=ne.getX(n),e=ne.getZ(n),i=ne.getY(n),s=kl(n)||0,r=Ni(t*.7,e*.7)+.32*Ni(t*2,e*2),o=ap(t,e),a=new dt(10667881).lerp(new dt(3769687),Ke(i+r*.5,.25,1.2));a.lerp(new dt(13357419),Math.max(o,Ke(i+r*.32,1.7,2.9))),a.lerp(new dt(14924902),Ke(r,.21,.98)*.64),a.lerp(new dt(5602130),Ke(s,.25,.65)*.63);let l=Math.exp(-(((t-14.5)/1.47)**2+((e-4.65)/1.23)**2));a.lerp(new dt(7698280),Ke(s+r*.18,.64,1.36)),a.lerp(new dt(14797207),Ke(l,.22,.8)),a.lerp(new dt(15718545),1-Ke(Fl(t,e),.8,1.2)),a.multiplyScalar(.96+.09*r+.04*ye()).toArray(lp,3*n)}var Eo=Array.from({length:ne.count},(n,t)=>Un(ne.getX(t),ne.getZ(t))<=di),cp=[];for(let n=0;n<sn.index.count;n+=3){let t=sn.index.getX(n),e=sn.index.getX(n+1),i=sn.index.getX(n+2);Eo[t]&&Eo[e]&&Eo[i]&&cp.push(t,e,i)}sn.setIndex(cp);sn.setAttribute("color",new Vt(lp,3));var ds=new Oe(sn,new Rn({vertexColors:!0,flatShading:!0,roughness:1}));ze.add(ds);ds.receiveShadow=!0;fn.target.position.set(16,0,10);ze.add(fn.target);fn.position.set(-13,34,27);fn.castShadow=!0;Object.assign(fn.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:85});fn.shadow.camera.updateProjectionMatrix();fn.shadow.mapSize.set(2048,2048);fn.shadow.bias=-21e-5;fn.shadow.normalBias=.023;Tn.shadowMap.enabled=!0;Tn.shadowMap.type=Qh;Tn.shadowMap.autoUpdate=!1;function Xt(n,t){n+=2,t+=8;let e=Math.min(Qe-1,Math.max(0,Math.floor(n*Tt))),i=Math.min(Ol-1,Math.max(0,Math.floor(t*Tt))),s=n*Tt-e,r=t*Tt-i,o=i*(Qe+1)+e,a=ne.getY(o),l=ne.getY(o+1),c=ne.getY(o+Qe+1),h=ne.getY(o+Qe+2);return s+r<1?a+(l-a)*s+(c-a)*r:h+(c-h)*(1-s)+(l-h)*(1-r)}var Os=[];function hp(n,t,e){let i=new jt().setFromPoints(n);i.setIndex(t),i.setAttribute("color",new Vt(e,3));let s=new Oe(i,new Di({vertexColors:!0,side:He}));Os.push(s),ze.add(s)}function up(n){return new dt(1342622).lerp(new dt(4834751),Math.min(1,n)).lerp(new dt(12055247),Ke(n,.75,1))}for(let[n,t,e,i,s]of op){let r=[],o=[],a=[];for(let l=0;l<=12;l++)for(let c=0;c<=128;c++){let h=c*Math.PI/64,d=l/12*Gy(h),f=r.length;r.push(new Mt(n+e*d*Math.cos(h),s,t+i*d*Math.sin(h))),up(l/12).toArray(a,f*3),l&&c&&o.push(f-130,f-129,f,f-130,f,f-1)}hp(r,o,a)}{let n=[],t=[],e=[];for(let i=0;i<=480;i++){let s=9+i/30,[r,o,a]=wu(s);for(let l=-1;l<=1;l++){let c=n.length,h=r+a*l,d=Fl(h,s),f=Ke(d,.97,1.18);n.push(new Mt(h,o+.006-.045*(1-Ke(d,.86,.99)),s)),up(d).lerp(new dt(l===0?2268348:8643279),f).toArray(e,c*3),i&&l>-1&&t.push(c-4,c-3,c,c-4,c,c-1)}}hp(n,t,e)}var vl=720;function dp(n){let t=n*2*Math.PI/vl,e=Hy(t);return[16+e*Math.cos(t),10+e*Math.sin(t)]}function fp(n,t,e){let i=[new Mt(16,n,10)],s=[];for(let a=0;a<=vl;a++){let[l,c]=dp(a);i.push(new Mt(16+(l-16)*t,n,10+(c-10)*t)),a&&s.push(0,a+1,a)}let r=new jt().setFromPoints(i);r.setIndex(s);let o=new Oe(r,new Di({color:e,side:He}));return ze.add(o),o}var Do=fp(.0795,1,10335843);fp(-3.16,.979,4079427);{let s=function(o,a){let[l,c]=dp(o),h=o*2*Math.PI/vl,d=n[a][0],f=.17*Math.sin(5*h+.48*a)+.096*Math.cos(11*h+.31*a)+.041*Ni(l*.64,c*.64),u=a===n.length-1,m=d+(u||a===0?0:f*Math.min(1,-d*1.6)),x=u?.979:a===0?1:1+.004*Ni(l*1.2+a,c*1.2)+d*.003;return new Mt(16+(l-16)*x,m,10+(c-10)*x)},n=[[.0795,7901252],[-.06,7490357],[-.38,12089163],[-.84,14856570],[-1.04,9986631],[-1.56,6903632],[-1.94,8943211],[-2.13,5328202],[-2.89,3620416],[-3.16,3422011]],t=[],e=[],i=[];for(let o=0;o<n.length-1;o++)for(let a=0;a<=vl;a++){let l=s(a,o),c=s(a,o+1),h=t.length;t.push(l,c);let d=new dt(n[o][1]).multiplyScalar(.92+.14*Ni(l.x*1.2,l.z*1.2)+.09*Ni(l.x*4,l.z*4));d.toArray(e,h*3),d.multiplyScalar(.82).toArray(e,(h+1)*3),a&&i.push(h-2,h,h-1,h,h+1,h-1)}let r=new jt().setFromPoints(t);r.setAttribute("color",new Vt(e,3)),r.setIndex(i),ze.add(new Oe(r,new Rn({flatShading:!0,vertexColors:!0,side:He})))}function Au(n){let t=new Ze;if(n==="cedar"||n==="fir"){let i=n==="cedar";for(let s=0;s<4;s++){let r=(i?.149:.126)*(1-s*.17),o=new el(r,i?.146:.184,8),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getZ(l);c*c+h*h>1e-5&&a.setY(l,a.getY(l)+.018*Math.cos(Math.atan2(h,c)*4))}o.computeVertexNormals(),me(t,o,[10665396,12113341,14281153,16774588][s],new Mt(.011*Math.sin(s*2),.163+s*(i?.071:.089),0)).rotation.y=s*.65}}else({round:[[0,.225,0,.129,.118],[.074,.19,.041,.084,.084],[-.064,.173,-.049,.096,.073],[-.023,.287,.04,.078,.075]],wide:[[-.086,.202,0,.114,.077],[.08,.237,.02,.121,.082],[0,.256,-.075,.098,.072],[.006,.286,.04,.116,.07]],tall:[[0,.241,0,.098,.168],[.05,.185,.035,.071,.11],[-.033,.322,-.022,.065,.125]],wind:[[.047,.215,0,.106,.094],[.13,.26,.038,.097,.064],[-.051,.164,-.038,.08,.058],[.026,.27,-.038,.101,.072]],maple:[[0,.25,0,.093,.124],[.076,.2,.018,.092,.084],[-.074,.221,-.034,.083,.074],[-.027,.316,.002,.081,.082],[0,.214,.078,.083,.077]],cherry:[[-.088,.223,.008,.111,.088],[.081,.211,.055,.114,.082],[0,.272,-.056,.121,.101],[-.013,.269,.066,.11,.087],[.108,.268,-.056,.064,.068]]})[n].forEach(([s,r,o,a,l],c)=>{let h=new as(1,0),d=me(t,h,[14870479,13951686,11584170,16774079,16179901][c],new Mt(s,r,o));d.scale.set(a,l,a*.94),d.rotation.y=c*1.52});let e=Ns(t);return e.material.dispose(),e.geometry}var ks=new As(new as(.14,0),new Rn({flatShading:!0}),8300),Nr=0;for(let n=0;n<46e3&&Nr<8300;n++){let t=ye()*36-2,e=ye()*36-8,i=Xt(t,e);if(Un(t,e)>di-.52||fi(t,e,.14)>0||i>2.68||ap(t,e)>.4||Ni(t*.45,e*.45)+.45*Ni(t*1.3,e*1.3)<.16+Math.max(0,.47-i)*.79+Math.max(0,i-1.8)*.65||kl(Math.round((e+8)*Tt)*(Qe+1)+Math.round((t+2)*Tt))>.84)continue;let r=.5+ye()*.84,o=r*(.74+ye()*.86);ks.setMatrixAt(Nr,new Ht().makeScale(r,o,r*.88).setPosition(t,i+.075*o,e));let a=new dt(1531972).lerp(new dt(8827961),ye()*.74);ks.setColorAt(Nr++,a)}ks.count=Nr;var pp=[];function Ky(n,t,e){let i=document.createElement("canvas");i.width=384,i.height=84;let s=i.getContext("2d");s.fillStyle="#103f39e8",s.beginPath(),s.roundRect(0,0,384,84,28),s.fill(),s.fillStyle="#fff7d9",s.textAlign="center",s.font="bold 42px Microsoft JhengHei",s.fillText(n,192,57);let r=new Cs(i);r.colorSpace=qe;let o=new mo(new Er({map:r,depthTest:!1,depthWrite:!1}));o.renderOrder=9,o.position.set(t,Xt(t,e)+.62,e),ze.add(o),pp.push(o)}var ml=!0;for(let[n,[t,e,i]]of Tu.entries())Ky(t,e,i),O("areas").add(new Option(t,n));O("areas").onchange=()=>{if(O("areas").value==="")return;let[,n,t,e]=Tu[+O("areas").value];mn.set(n,Xt(n,t),t),ae=e,Fe=.69,Te=0,Fn(),O("areas").value=""};O("labels").onclick=()=>{ml=!ml,O("labels").classList.toggle("active",ml),Fn()};function Nn(n){let t=[];return n.forEach(([e,i],s)=>{let[r,o]=n[s-1]||[e,i],a=Math.max(1,Math.ceil(Math.hypot(e-r,i-o)*20));for(let l=1;l<=a;l++){let c=r+(e-r)*l/a,h=o+(i-o)*l/a;t.push(new Mt(c,Xt(c,h),h))}}),t}var ie={plant:["\u7A2E\u690D",0,"\u9EDE\u9078\u4F4D\u7F6E\uFF0C\u534A\u5F91\u70BA\u96F6\u6642\u55AE\u682A\u7A2E\u690D\u3002"],center:["\u904A\u5BA2\u4E2D\u5FC3",0,"\u5E73\u539F\u767B\u5C71\u53E3\u7684\u670D\u52D9\u8207\u5C0E\u89BD\u64DA\u9EDE\u3002"],parking:["\u505C\u8ECA\u4F4D",2400,"\u6CBF\u806F\u5916\u9053\u8DEF\u8A2D\u7F6E\uFF0C\u6BCF\u683C\u53EF\u63A5\u5F85 2 \u4EBA\u3002"],bus:["\u516C\u8ECA\u7AD9\u724C",4200,"\u6BCF\u65E5 4 \u73ED\uFF0C\u6BCF\u73ED\u6700\u591A 6 \u4EBA\u3002"],look:["\u5DE1\u8996",0,"\u9EDE\u9078\u767B\u5C71\u5BA2\u67E5\u770B\u884C\u7A0B\uFF0C\u6216\u9078\u53D6\u5DF2\u5EFA\u5DE5\u7A0B\u3002"],cut:["\u6316\u5730",680,"\u9EDE\u9078\u6316\u6398\u4E2D\u5FC3\uFF0C\u53EF\u9023\u7E8C\u589E\u52A0\u5DE5\u4F5C\u5340\u3002"],fill:["\u586B\u571F",750,"\u9010\u9EDE\u62AC\u9AD8\u5730\u9762\uFF0C\u589E\u52A0\u5730\u5F62\u9AD8\u5EA6\u3002"],flat:["\u6574\u5E73",820,"\u9EC3\u8272\u683C\u6574\u5E73\u81F3\u7B2C\u4E00\u9EDE\u9AD8\u5EA6\uFF0C\u7D05\u8272\u6B65\u9053\u6703\u62C6\u9664\u3002\u4FDD\u7559\u5EFA\u7BC9\u3001\u6C34\u57DF\u3001\u6A4B\u6881\u3001\u77F3\u968E\u3001\u6728\u68AF\u8207\u68E7\u9053\u3002"],river:["\u6316\u6CB3\u9053",850,"\u9EDE\u9078\u65E2\u6709\u6CB3\u9053\uFF0C\u518D\u9EDE\u6EAA\u6D41\u6216\u6E56\u5CB8\uFF0C\u53EF\u76F4\u63A5\u63A5\u901A\u3002"],path:["\u6B65\u9053",420,"\u9EDE\u5730\u9762\u3001\u6B65\u9053\u6216\u5EFA\u7BC9\u8D77\u6B65\uFF0C\u79FB\u52D5\u9810\u89BD\uFF0C\u9023\u9EDE\u591A\u6BB5\u518D\u78BA\u8A8D\u3002",.48,"#ffac54"],stone:["\u77F3\u968E",780,"\u6CBF\u9661\u5761\u92EA\u8A2D\u968E\u68AF\u3002",1,"#d7d5c2"],ladder:["\u6728\u68AF",970,"\u5728\u9661\u5761\u8A2D\u7F6E\u96D9\u8ECC\u6728\u68AF\u3002",2.6,"#b87743"],board:["\u6728\u68E7\u9053",1100,"\u92EA\u8A2D\u6728\u677F\u6B65\u9053\u8207\u8B77\u6B04\u3002",.6,"#ffcf90"],bridge:["\u6A4B\u6881",1800,"\u9078\u5169\u7AEF\u6A4B\u53F0\uFF0C\u8DE8\u8D8A\u6CB3\u6D41\u3001\u6E56\u6CCA\u6216\u8C37\u5730\u3002",.32,"#ef6946"],close:["\u5C01\u8DEF",0,"\u9EDE\u9078\u5DF2\u5EFA\u8DEF\u7DDA\uFF0C\u518D\u78BA\u8A8D\u5C01\u9589\u6216\u91CD\u958B\u3002"],hut:["\u6DBC\u4EAD",1400,"\u63A5\u901A\u6B65\u9053\u5F8C\u63D0\u4F9B 4 \u500B\u4F11\u606F\u5EA7\u4F4D\u3002"],shop:["\u8CA9\u8CE3\u90E8",2100,"\u63A5\u901A\u6B65\u9053\u5F8C\u6BCF\u65E5\u4F9B\u61C9 20 \u4EFD\u88DC\u7D66\u3002"],tap:["\u98F2\u6C34\u7AD9",720,"\u8A2D\u7F6E\u514D\u8CBB\u98F2\u6C34\u7AD9\uFF0C\u88DC\u5145\u767B\u5C71\u5BA2\u6C34\u5206\u3002"],lodge:["\u5C71\u838A",4200,"\u8A2D\u7F6E 6 \u5E8A\u5C71\u838A\uFF0C\u4F9B\u9577\u7A0B\u65C5\u5BA2\u904E\u591C\u3002"]},Uo=n=>["cut","fill","flat","river"].includes(n),ge=n=>!!ie[n][3],se=n=>["center","parking","bus","hut","shop","tap","lodge"].includes(n),fe=n=>(n<0?"-":"")+"$"+Math.abs(Math.round(n)).toLocaleString("en-US"),qt=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),pn=(n,t,e)=>Math.max(t,Math.min(e,n));function le(n,t){let e={d:1/0};for(let i=0;i<t.length;i++){let s=t[i],r=t[i+1]||s,o=r[0]-s[0],a=r[1]-s[1],l=pn(((n[0]-s[0])*o+(n[1]-s[1])*a)/(o*o+a*a||1),0,1),c=[s[0]+l*o,s[1]+l*a],h=qt(c,n);h<e.d&&(e={d:h,q:c,i,t:l})}return e}var No=gi.saveKey,Cu=()=>({phase:"build",season:-1,weather:-1,snow:0,preview:10,garden:[],cash:5e4,day:1,hour:6,income:0,spent:0,upkeep:0,last:"",done:0,back:0,wait:0,works:[{k:"path",pts:qy,cost:0},...Eu],people:[]}),M=Cu(),lt="look",Nt=[],jy,Ut="",Jn=!1,ai=1,kr=-1,ci=-1,mn=new Mt(16,0,10),Te=0,Fe=.8,ae=40,pu=()=>innerWidth<=500||innerWidth<=760&&innerHeight>=innerWidth,Re=new Ze,je=new Ze;ze.add(Re,je);var mp=ne.array.slice(),Qy=sn.attributes.color.array.slice(),Ru=Array.from({length:Nr},(n,t)=>{let e=new Ht;return ks.getMatrixAt(t,e),e});function Iu(n){let t=[],e=[];function i(r,o,a,l){t.push(...r,...o,...a);let c=new dt(l);for(let h=0;h<3;h++)e.push(c.r,c.g,c.b)}for(let r=0;r<8;r++){let o=r*2.4,a=Math.cos(o),l=Math.sin(o),c=.05+.04*(r%3);i([-.019*l,0,.019*a],[.019*l,0,-.019*a],[a*c,.08+.014*(r%4),l*c],r%2?9550916:5475632)}if(n&&n!==16773038)for(let r=0;r<3;r++){let o=r*2.09,a=.055*Math.sin(o),l=.055*Math.cos(o),c=.12+.024*r;i([-.006,0,0],[.006,0,0],[a,c,l],5731896);for(let h=0;h<6;h++){let d=h*Math.PI/3;i([a,c,l],[a+.043*Math.cos(d),c+.015,l+.043*Math.sin(d)],[a+.043*Math.cos(d+1.05),c+.015,l+.043*Math.sin(d+1.05)],n)}i([a-.014,c+.012,l-.012],[a+.014,c+.012,l-.012],[a,c+.012,l+.016],16760354)}if(n===16773038)for(let r=0;r<5;r++){let o=(r-2)*.025,a=.19+Math.cos(r)*.024;i([o-.004,0,0],[o+.004,0,0],[o+.022,a,0],12558929),i([o+.012,a-.024,0],[o+.037,a-.019,.008],[o+.057,a+.069,0],16773833)}let s=new jt;return s.setAttribute("position",new Vt(t,3)),s.setAttribute("color",new Vt(e,3)),s.computeVertexNormals(),s}var Pu=[];function Ho(n,t,e){let i=new As(n,e,t);return i.count=0,i.receiveShadow=!0,ze.add(i),Pu.push(i),i}var yl=Ho(Iu(0),18e3,new Di({vertexColors:!0,side:He})),gp=[16749182,16772507,16050431,15314431].map(n=>Ho(Iu(n),2200,yl.material)),Lu=Ho(new il(.16,0),3400,new Rn({flatShading:!0})),t1=Ho(new bn(.024,.036,.22,5),8300,new Rn({color:7949872})),Jf=["round","wide","tall","wind","maple"],Ml=Jf.map(n=>{let t=new As(Au(n),new Rn({flatShading:!0,vertexColors:!0}),Math.ceil(Nr/Jf.length));return t.count=0,t.castShadow=t.receiveShadow=!0,ze.add(t),t}),e1=Ru.map((n,t)=>{let e=Ml[t%Ml.length],i=e.count++,s=new dt;return ks.getColorAt(t,s),e.setColorAt(i,s.multiplyScalar(1.24)),{m:e,id:i}}),Du=Ho(Au("cedar"),3300,new Rn({flatShading:!0,vertexColors:!0}));ks.castShadow=ks.receiveShadow=Lu.castShadow=Du.castShadow=!0;function bl(n,t,e,i,s,r,o=0,a){if(n.count>=n.instanceMatrix.count)return;let l=new Ht().makeRotationY(ye()*6.28).scale(new Mt(i,s,r)).setPosition(t,Xt(t,e)+o,e);n.setMatrixAt(n.count,l),a&&n.setColorAt(n.count,new dt(a)),n.count++}for(let n of Ru){let t=n.elements[12],e=n.elements[14],i=n.elements[5];bl(t1,t,e,i,i,i,.074*i),ye()<.28&&bl(Du,t+.07,e+.08,i*.94,i*1.25,i*.94,.012*i,ye()<.5?2058581:3308114)}for(let n=0;n<8100;n++){let t=ye()*36-2,e=ye()*36-8;if(n<274&&(t=ye()*6+14,e=ye()*6+18),Un(t,e)>17.42||fi(t,e,.07)>0)continue;let i=Xt(t,e),s=kl(Math.round((e+8)*Tt)*(Qe+1)+Math.round((t+2)*Tt));if(s>.73||Fl(t,e)<1.32||ye()<.064){let o=.26+ye()*(s>.72?1.6:.34);for(let a=0;a<3;a++)bl(Lu,t+ye()*.21,e+ye()*.22,o,o*(.54+ye()),o*.8,0,[7633261,9605762,6708817,11839894][n%4]);continue}let r=i<2.8&&ye()<.22?gp[n%4]:yl;for(let o=0;o<4;o++){let a=.23+ye()*.46;bl(r,t+ye()*.35,e+ye()*.28,a,a,a)}}for(let n of Pu)n.userData.items=Array.from({length:n.count},(t,e)=>{let i=new Ht;n.getMatrixAt(e,i);let[s,r,o]=i.elements.slice(12,15);return{mat:i,x:s,z:o,offset:r-Xt(s,o)}});function n1(n){let t=new Map;for(let e of n){let i=e.r||.16;for(let s=0;s<e.pts.length;s++){let r=e.pts[s],o=e.pts[s+1]||r,a={pts:[r,o],r:i};for(let l=Math.floor(Math.min(r[0],o[0])-i);l<=Math.floor(Math.max(r[0],o[0])+i);l++)for(let c=Math.floor(Math.min(r[1],o[1])-i);c<=Math.floor(Math.max(r[1],o[1])+i);c++){let h=l*100+c;t.has(h)||t.set(h,[]),t.get(h).push(a)}}}return(e,i)=>t.get(Math.floor(e)*100+Math.floor(i))?.some(s=>le([e,i],s.pts).d<s.r)}function i1(n,t){for(let e of Pu)e.userData.items.forEach(({mat:i,x:s,z:r,offset:o},a)=>{t.has(Math.round((r+8)*Tt)*(Qe+1)+Math.round((s+2)*Tt))||n(s,r)?e.setMatrixAt(a,new Ht().makeScale(0,0,0)):(i.elements[13]=Xt(s,r)+o,e.setMatrixAt(a,i))}),e.instanceMatrix.needsUpdate=!0;Tn.shadowMap.needsUpdate=!0}function Bl(n){for(let t of n.children)t.isInstancedMesh&&t.dispose(),t.geometry.dispose(),t.userData.sign&&t.material.map.dispose(),t.material.dispose();n.clear()}function me(n,t,e,i,s=!1){let r={color:e,transparent:n===je,opacity:n===je?.8:1},o=new Oe(t,s?new Di(r):new Rn(r));return o.position.copy(i),o.castShadow=o.receiveShadow=n===Re&&!s,n.add(o),o}var Xe=([n,t],e=0)=>new Mt(n,Xt(n,t)+e,t);function we(n,t,e,i,s,r,o=0){let a=me(n,new rs(e,i,s),r,t);return a.rotation.y=o,a}function ri(n,t,e,i,s){let r=we(n,t.clone().lerp(e,.5),i,i,t.distanceTo(e)+.005,s);return r.lookAt(e),r}function $f(n,t,e){let i=t[0],s=t[2];for(let r=1;r<n.length;r++){let o=n[r-1],a=n[r],l=0,c=1;for(let h=0;h<2;h++){let d=a[h]-o[h];if(Math.abs(d)<1e-10){if(o[h]<i[h]||o[h]>s[h]){l=2;break}}else{let f=(i[h]-o[h])/d,u=(s[h]-o[h])/d;l=Math.max(l,Math.min(f,u)),c=Math.min(c,Math.max(f,u))}}if(l<=c)return!0;for(let h of[o,a])if(Math.hypot(h[0]-pn(h[0],i[0],s[0]),h[1]-pn(h[1],i[1],s[1]))<e)return!0;if(t.some(h=>le(h,[o,a]).d<e))return!0}return!1}function mu(n){return n.k==="river"?n.r*.52:{path:.0844,stone:.11,ladder:.085,board:.103,bridge:.114}[n.k]}function s1(n,t){let e=[],i=[],s=null,r;for(let o=1;o<n.pts.length;o++){let a=n.pts[o-1],l=n.pts[o],c=l[0]-a[0],h=l[1]-a[1],d=c*c+h*h;if(d<1e-12)continue;let f=m=>[a[0]+m*c,a[1]+m*h],u=[0,1];for(let m of t.pts){let x=m[0]-a[0],g=m[1]-a[1],p=(x*c+g*h)/d,y=t.r**2-(x*h-g*c)**2/d;if(y<=0)continue;let v=Math.sqrt(y/d);for(let _ of[p-v,p+v])_>0&&_<1&&u.push(_)}u.sort((m,x)=>m-x);for(let m=1;m<u.length;m++){let x=u[m-1],g=u[m];if(g-x<1e-9)continue;let p=f((x+g)/2),y=t.pts.some(v=>qt(p,v)<t.r);s!==y&&(r=[f(x)],(y?i:e).push(r),s=y),r.push(f(g))}}return{keep:e,remove:i}}function r1(n){let t=[],e=[];for(let i of M.works){if(i.k!=="path"){e.push(i);continue}let{keep:s,remove:r}=s1(i,n);if(!r.length){e.push(i);continue}t.push(...r);let o=Bi(i).km;for(let a of s)e.push({...i,pts:a,cost:o?Math.round(i.cost*Bi({...i,pts:a}).km/o):0})}t.length&&(n.trim={removed:t,after:e,km:t.reduce((i,s)=>i+Bi({k:"path",pts:s}).km,0)})}function o1(n){for(let t of n.trim?.removed||[]){let e=Nn(t);for(let i=1;i<e.length;i++){let s=e[i-1],r=e[i],o=me(je,new rs(.17,.013,s.distanceTo(r)+.009),15941170,s.clone().lerp(r,.5).add(new Mt(0,.066,0)),!0);o.rotation.y=Math.atan2(r.x-s.x,r.z-s.z),o.material.depthTest=!1,o.renderOrder=12}}}function a1(n){let t=new Map,e=new Set;for(let i of n.pts){let s=(i[0]+2)*Tt,r=(i[1]+8)*Tt,o=n.r*Tt;for(let a=Math.max(0,Math.floor(r-o));a<=Math.min(Ol,r+o);a++)for(let l=Math.max(0,Math.floor(s-o));l<=Math.min(Qe,s+o);l++){let c=a*(Qe+1)+l;if(Math.hypot(l-s,a-r)/o>=1-1e-8||!Eo[c]||e.has(c))continue;let d=[l/Tt-2,a/Tt-8];if(Un(...d)>di-.25||fi(...d,.14)>0||le(d,Kn).d<.4||M.works.some(m=>m.k==="path"?!1:ge(m.k)||m.k==="river"?le(d,m.pts).d<mu(m)+Math.SQRT2/Tt:se(m.k)?qt(d,m.pts[0])<(m.r||.32)+.09:!1)){e.add(c);continue}let u=1;Math.abs(ne.getY(c)-n.level)*u>1e-6&&t.set(c,Math.max(t.get(c)||0,u))}}return r1(n),n.cells=Array.from(t),n.cost=Math.ceil(n.cells.length*ie.flat[1]/(Tt*Tt)),e.size}function l1(n){o1(n);let t=[],e=[];for(let[r]of n.cells){let o=ne.getX(r),a=ne.getZ(r),l=.46/Tt,c=t.length;for(let[h,d]of[[-l,-l],[l,-l],[l,l],[-l,l]])t.push(Xe([o+h,a+d],.025));e.push(c,c+2,c+1,c,c+3,c+2)}if(!t.length)return;let i=new jt().setFromPoints(t);i.setIndex(e);let s=me(je,i,Ut?16733491:16768086,new Mt,!0);s.material.opacity=.51,s.material.depthTest=!1,s.renderOrder=6}function c1(n){let{pts:t,k:e,r:i,depth:s,level:r}=n;if(n.cells){for(let[l,c]of n.cells)ne.setY(l,We.lerp(ne.getY(l),r,c)),sn.attributes.color.setXYZ(l,.48,.3,.135);return}if(n.pad){let[l,c,h,d]=n.pad;for(let f=l;f<=c;f++)for(let u=h;u<=d;u++){let m=(u+8*Tt)*(Qe+1)+f+2*Tt;ne.setY(m,r),sn.attributes.color.setXYZ(m,.46,.335,.196)}return}let o=e==="river"?Nn(t).map(l=>[l.x,l.z]):t,a=new Map;for(let[l,c]of o){let h=(l+2)*Tt,d=(c+8)*Tt;for(let f=Math.max(0,Math.floor(d-i*Tt));f<=Math.min(Ol,d+i*Tt);f++)for(let u=Math.max(0,Math.floor(h-i*Tt));u<=Math.min(Qe,h+i*Tt);u++){let m=f*(Qe+1)+u,x=Math.hypot(u-h,f-d)/(i*Tt);if(x>=1||!Eo[m])continue;let g=1-We.smoothstep(x,e==="flat"?.7:.37,1);a.set(m,Math.max(a.get(m)||0,g))}}for(let[l,c]of a){let h=ne.getY(l),d=e==="flat"?h+(r-h)*c:h+(e==="fill"?1:-1)*s*c;if(e==="river"&&n.heights){let f=[ne.getX(l),ne.getZ(l)],u=le(f,t).d;if(u<i*.7){let m=Uu(n,f)-.042;d=We.lerp(m,d,Ke(u,i*.49,i*.7))}}ne.setY(l,pn(d,.083,4.6)),sn.attributes.color.setXYZ(l,.48,.3,.135)}return a.size}function h1(){ne.array.set(mp),sn.attributes.color.array.set(Qy);for(let i of M.works)Uo(i.k)&&c1(i);ne.needsUpdate=sn.attributes.color.needsUpdate=!0,sn.computeBoundingSphere(),sn.computeBoundingBox();let n=M.works.filter(i=>!i.cells).filter(i=>ge(i.k)||i.k==="river"||se(i.k)||i.k==="flat").concat(M.works.filter(i=>i.entry).map(i=>({pts:[i.pts[0],i.entry],r:.15}))).concat([{pts:Kn,r:.4}]);for(let i of M.works)un(i.k)&&n.push({pts:[i.pts[0],Vi(i.pts[0]).q],r:.24});let t=n1(n),e=new Set;for(let i of M.works)if(i.cells)for(let[s]of i.cells)e.add(s);Ru.forEach((i,s)=>{let r=i.elements,o=r[12],a=r[14],l=[o,a],c=e.has(Math.round((a+8)*Tt)*(Qe+1)+Math.round((o+2)*Tt))||t(o,a),{m:h,id:d}=e1[s],f=new Ht().makeRotationY(s*2.39996).scale(new Mt(r[0],r[5],r[10])).setPosition(o,Xt(o,a),a);h.setMatrixAt(d,c?new Ht().makeScale(0,0,0):f)});for(let i of Ml)i.instanceMatrix.needsUpdate=!0,i.boundingSphere=null;i1(t,e)}function xp(n){let t=Nn(n.pts);if(n.k==="bridge"&&t.length>1){let e=t[0].y,i=t.at(-1).y;t.forEach((s,r)=>s.y=e+(i-e)*r/(t.length-1)+.12)}return t}function Bi(n){let t=xp(n),e=0,i=0,s=0;for(let r=1;r<t.length;r++){let o=t[r-1],a=t[r],l=a.y-o.y;e+=o.distanceTo(a),i+=Math.max(0,l),s=Math.max(s,Math.abs(l)/(Math.hypot(a.x-o.x,a.z-o.z)||1))}return{path:t,km:e,rise:i,grade:s}}var Kf=Array.from({length:481},(n,t)=>{let e=9+t/30;return[wu(e)[0],e]});function Sl(n,t){let e=[],i=(a,l,c,h,d,f)=>{l<=c+t&&e.push({q:a,d:l,name:h,y:d,source:f,gap:Math.max(0,l-c)})},s=le(n,Kf),[,r,o]=wu(s.q[1]);Fl(...s.q)>=1&&i(s.q,s.d,o,"\u5929\u7136\u6EAA\u6D41",r+.006,Kf);for(let a of op){let l=Wy(...n,a);if(l>1+t/Math.min(a[2],a[3]))continue;let c=l<.96?n:n.map((h,d)=>a[d]+(h-a[d])*.96/l);i(c,qt(n,c),.075,"\u6E56\u6CCA",a[4],a)}for(let a of M.works)if(a.k==="river"){let l=le(n,a.pts),c=a.heights?Uu(a,l.q):Xt(...l.q)+.024;i(l.q,l.d,a.r*.45,"\u65E2\u6709\u6CB3\u9053",c,a)}return e.sort((a,l)=>a.gap-l.gap||a.d-l.d)[0]}function Uu(n,t){let e=le(t,n.pts),i=e.i;return We.lerp(n.heights[i],n.heights[i+1]??n.heights[i],e.t)}function _p(n){let t=n.intersectObjects([ds,Do,...Os,...Re.children.filter(s=>s.userData.work?.k==="river")])[0];if(!t)return;let e=[t.point.x,t.point.z],i=Sl(e,pn(11*ae/innerWidth,.08,.25));return{p:i?.q||e,name:i?.name||"\u5730\u9762",y:i?.y??t.point.y}}function u1(n,t){let e=n.pts.map(s=>Sl(s,0));n.heights=n.pts.map((s,r)=>e[r]?.y??Math.max(.107,Xt(...s)-n.depth+.024));let i=t.map(s=>[s.x,s.z]);for(let s of M.works)if(s.k==="river"&&i.every(r=>le(r,s.pts).d<s.r*.25))return"\u8ACB\u52FF\u6CBF\u65E2\u6709\u6CB3\u9053\u91CD\u8907\u958B\u6316";return i.every(s=>fi(...s)>0)&&!e.some(s=>s?.name==="\u65E2\u6709\u6CB3\u9053")?"\u8ACB\u9078\u64C7\u5CB8\u4E0A\u6216\u53E6\u4E00\u689D\u6CB3\u9053":""}function Hi(n){return fi(...n)>0||M.works.some(t=>t.k==="river"&&le(n,t.pts).d<t.r*.52)}var zl={dirt:["\u6CE5\u571F",420],concrete:["\u6C34\u6CE5",790],gravel:["\u788E\u77F3",590]},wl="dirt",fu={};function d1(n){if(fu[n])return fu[n];let t=document.createElement("canvas");t.width=256,t.height=512;let e=t.getContext("2d"),i=31,s=()=>(i=i*48271%2147483647)/2147483647;e.fillStyle={dirt:"#dea35f",concrete:"#c9c6bc",gravel:"#938a77"}[n],e.fillRect(0,0,256,512);for(let o=0;o<12500;o++)e.fillStyle=s()<.5?"#74442b28":"#fff5dc38",e.fillRect(s()*256,s()*512,s()*4+1,s()*2+1);if(n==="concrete"){for(let o=0;o<4;o++){let a=o*128;e.fillStyle="#736b62",e.fillRect(0,a,256,4),e.fillStyle="#f4ece0",e.fillRect(0,a+4,256,2)}for(let o of[12,241])e.fillStyle="#938c80",e.fillRect(o,0,3,512)}else for(let o=0;o<(n==="gravel"?1900:330);o++){let a=s()*256,l=s()*512,c=s()*3,h=n==="gravel"?2+s()*6:1+s()*3;for(let d of[2,0])e.fillStyle=d?"#57432f9a":["#b6a78b","#dbcfad","#837863","#e1c294","#a59e94"][o%5],e.beginPath(),e.ellipse(a,l+d,h,h*.68,c,0,Math.PI*2),e.fill()}let r=new Cs(t);return r.wrapT=co,r.colorSpace=qe,r.anisotropy=4,fu[n]=r}function Mo(n,t,e,i){let s=document.createElement("canvas");s.width=512,s.height=112;let r=s.getContext("2d");r.fillStyle="#103e36",r.fillRect(0,0,512,112),r.strokeStyle="#fbe1a7",r.lineWidth=6,r.strokeRect(4,4,504,104),r.fillStyle="#fff3cf",r.textAlign="center",r.font="bold 76px Microsoft JhengHei",r.fillText(e,256,82);let o=me(n,new Es(i,i*.219),16777215,t,!0);o.material.map=new Cs(s),o.material.map.colorSpace=qe,o.userData.sign=!0}function Ns(n,t=0){let e=n.children.slice(t).filter(c=>!c.userData.vehicle&&c.isMesh&&c.material.isMeshStandardMaterial&&!c.material.map);if(!e.length)return;let i=[],s=[],r=[],o=[];for(let c of e){c.updateMatrix();let h=c.geometry.applyMatrix4(c.matrix),d=i.length/3,{position:f,normal:u}=h.attributes;for(let m=0;m<f.count;m++)i.push(f.getX(m),f.getY(m),f.getZ(m)),s.push(u.getX(m),u.getY(m),u.getZ(m)),r.push(c.material.color.r,c.material.color.g,c.material.color.b);for(let m=0;m<(h.index?.count??f.count);m++)o.push(d+(h.index?h.index.getX(m):m));n.remove(c),h.dispose(),c.material.dispose()}let a=new jt;for(let[c,h]of[["position",i],["normal",s],["color",r]])a.setAttribute(c,new Vt(h,3));a.setIndex(o);let l=me(n,a,16777215,new Mt);return l.material.vertexColors=!0,l.material.roughness=.83,l}function gu(n,t){let{k:e,pts:i}=n;if(!i.length)return;let s=t===je?Ut?15747147:16768086:null;if(se(e)){if(n.entry&&qt(n.entry,i[0])>.001){let p=Nn([n.entry,...Rp(n,n.entry)]);for(let y=1;y<p.length;y++){let v=p[y],_=p[y-1];we(t,v.clone().add(new Mt(0,.022,0)),.106,.038,.05,13085304,Math.atan2(v.x-_.x,v.z-_.z))}}let l=Xe(i[0]),c=8406316,h=16769195,d=1533785,f=(p,y,v)=>l.clone().add(new Mt(p,y,v)),u=(p,y,v,_,E,A,R)=>we(t,f(p,y,v),_,E,A,s||R);if(e==="parking"||e==="bus"||e==="center"){let p=e==="parking",y=e==="center",v=y?1.24:p?Gu(Fi(n)):1.14;if(u(0,.01,0,v,.13,1.02,9997173),u(0,.079,0,v,.026,1.02,y?14137733:6449514),y){for(let _=-1;_<=1;_++){let E=_===0?.55:.38,A=_*.364;u(A,.1+E/2,0,.36,E,.56,15517579);for(let R of[-1,1]){u(A+R*.147,.1+E/2,.3,.034,E,.037,c),u(A+R*.066,.268,.294,.109,.245,.03,3695208),u(A+R*.066,.29,.314,.11,.014,.015,16372631);let I=u(A,.189+E,R*.171,.42,.045,.414,_===0?1401175:3176040);I.rotation.x=R*.47;for(let T=-2;T<=2;T++)ri(t,f(A+.09*T,E+.31,0),f(A+.09*T,E+.113,R*.365),.016,s||4294005)}u(A,E+.303,0,.453,.032,.05,1592392)}u(0,.508,.317,.51,.135,.056,c),Mo(t,f(0,.508,.347),"\u904A\u5BA2\u4E2D\u5FC3",.5);for(let _=0;_<3;_++)u(0,.13-_*.017,.333+_*.067,.407,.031,.075,13153943);for(let _ of[-.44,.44]){u(_,.137,.423,.255,.092,.082,c);for(let E=-2;E<=2;E++)me(t,new as(.044,0),E%2?16030539:8498494,f(_+E*.044,.192,.42))}for(let _ of[-1,0,1]){let E=_*.364,A=_===0?.55:.38;for(let R=0;R<6;R++){let I=.55-R*.099;u(E,A+.112+R*.027,0,.351,.027,I,R%2?9853749:11627838)}for(let R of[-1,1])u(E+R*.145,.295,-.286,.03,.39,.028,c),u(E+R*.072,.314,-.294,.121,.172,.019,3430245),u(E+R*.072,.32,-.31,.009,.188,.018,h),u(E+R*.072,.29,-.311,.125,.012,.019,h);if(u(E,.418,-.31,.317,.034,.065,c),_){u(E,.414,.31,.31,.03,.062,c);for(let R of[-1,1])u(E+R*.068,.276,.313,.012,.264,.015,h),u(E+_*.183,.31,R*.135,.02,.185,.172,4088683),u(E+_*.2,.309,R*.135,.019,.014,.192,h),u(E+_*.2,.309,R*.135,.018,.204,.014,h)}}u(0,.411,.385,.453,.024,.186,2319963).rotation.x=.11;for(let _ of[-1,1])u(_*.186,.265,.45,.024,.28,.025,c),u(_*.186,.167,.45,.041,.07,.042,8549225),u(_*.133,.369,.41,.029,.055,.031,16764790),ri(t,f(_*.186,.321,.453),f(_*.11,.39,.453),.017,c),u(_*.02,.259,.32,.009,.05,.017,16768392),u(_*.084,.599,.286,.115,.079,.013,3169635);for(let _ of[-.298,-.233])u(_,.183,.453,.012,.18,.018,c);u(-.266,.258,.453,.109,.091,.019,16777167),u(-.266,.309,.453,.137,.015,.054,d);for(let _=-1;_<=1;_++)u(-.266+_*.025,.257,.467,.022,.043,.009,_?6725492:4955297)}else if(p){let _=Fi(n)/4;for(let E=-_;E<=_;E++)for(let A of[-1,1])u(E*.197,.097,A*.334,.011,.007,.298,16774606);for(let E=0;E<Fi(n);E++){let A=[15108662,15722970,3770530,12930106,6386802,15589017][E%6],R=E%2,[I,T]=Hu(n,E),S=-Math.sign(T),L=t.children.length,z=(k,G,K,q,Q,W,st)=>u(I+k,G,T+K*S,q,Q,W,st);z(0,.134,0,.131,.035,.246,2635844),z(0,.163,0,.138,.054,.248,A),z(0,.189,.08,.132,.012,.08,A),z(0,.202,-.012,.122,.049,R?.166:.134,2179928),z(0,.232,-.014,.123,.015,R?.159:.116,A),z(0,.213,R?.073:.057,.119,.05,.013,3696500).rotation.x=-S*.41,z(0,.154,.126,.064,.024,.007,1649203);for(let k of[-1,1]){z(k*.045,.172,.126,.035,.018,.009,16773044),z(k*.051,.17,-.126,.028,.02,.009,12333334),z(k*.072,.198,.045,.021,.013,.018,A),z(k*.061,.206,-.012,.007,.045,.009,A),R&&z(k*.045,.245,-.01,.008,.011,.139,3426133);for(let G of[-1,1])for(let[K,q,Q]of[[.031,.063,1911345],[.016,.075,12764604]])me(t,new bn(K,K,K>.02?.023:.005,10),Q,f(I+k*q,.123,T+G*.078)).rotation.z=Math.PI/2}t===Re&&ep(Ns(t,L),l,I,T,E,"parking",S<0?Math.PI:0)}for(let E=-_;E<_;E++)for(let A of[-1,1])u((E+.5)*.197,.105,A*.47,.12,.023,.027,14537129);u(.08-v/2,.251,.32,.024,.32,.023,c),Mo(t,f(.08-v/2,.41,.34),"P "+Fi(n)+" \u683C",.34)}else{u(0,.111,-.23,1.1,.044,.39,12761253);for(let E of[-.32,.32])u(E,.288,-.28,.032,.304,.035,c);u(0,.447,-.25,.814,.046,.33,d),u(0,.204,-.202,.53,.042,.087,c),Mo(t,f(0,.42,-.074),"\u516C\u8ECA\u7AD9",.37);let _=t.children.length;u(0,.222,.22,.726,.195,.205,15982229),u(0,.281,.22,.732,.085,.212,2377049),u(0,.343,.22,.733,.04,.218,16642245),u(0,.177,.22,.738,.04,.217,d);for(let E=-3;E<=3;E++)u(E*.103,.281,.327,.012,.093,.01,14539978);for(let E of[-1,1])for(let A of[-1,1])me(t,new bn(.06,.06,.036,12),2437691,f(E*.225,.147,.22+.099*A)).rotation.x=Math.PI/2;for(let E of[-1,1]){u(E*.374,.294,.341,.026,.039,.026,2177346);for(let A of[-1,1])me(t,new bn(.032,.032,.012,12),13683643,f(E*.225,.149,.22+A*.121)).rotation.x=Math.PI/2,u(E*.371,.22,.22+A*.068,.019,.026,.045,E>0?16774862:14108720)}u(0,.373,.22,.208,.041,.121,12174775);for(let E=-3;E<=3;E++)u(E*.024,.395,.22,.01,.008,.092,6518396);for(let E of[-1,1]){u(.306,.231,.22+E*.111,.085,.18,.012,1786184);for(let A of[-1,1])u(.306+.02*A,.24,.22+E*.119,.031,.136,.008,5342865);u(0,.208,.22+E*.111,.493,.013,.009,4557173),u(E*.371,.155,.22,.021,.033,.18,2507337)}if(u(.372,.313,.22,.01,.03,.109,15440702),t===Re){let E=Ns(t,_);ep(E,l,0,.22,0,"bus",Math.PI/2);let A=E.clone();A.userData.slot=1,t.add(A)}for(let E of[-1,1])u(E*.153,.293,-.302,.284,.215,.014,7576726),u(E*.21,.169,-.204,.023,.091,.06,c);u(0,.228,-.24,.533,.075,.017,c);for(let E=-5;E<=5;E++)u(.072*E,.474,-.25,.012,.012,.34,5217417);u(-.454,.291,-.096,.018,.337,.019,3296841),me(t,new bn(.059,.059,.018,12),15181891,f(-.454,.45,-.096)).rotation.x=Math.PI/2}return}let m=e==="lodge"?.61:e==="tap"?.24:.4;u(0,.022,0,m+.05,.115,m*.85,8680040);for(let p=0;p<3;p++)u(0,.021+p*.021,m*.47-p*.036,m*.51,.036,.075,12232585);if(e==="tap"){u(0,.109,0,.23,.058,.16,13357494),u(0,.14,.014,.19,.012,.094,2603981),u(0,.195,-.064,.16,.18,.04,d),u(0,.228,-.02,.026,.028,.082,12242120),u(0,.183,.019,.009,.073,.009,6545919),u(0,.298,-.064,.22,.025,.085,c);for(let p of[-1,1])u(.103*p,.151,.012,.019,.032,.14,15589564),u(.08*p,.191,-.085,.018,.213,.02,c),u(p*.053,.232,-.032,.026,.015,.038,6006445);u(0,.15,.085,.197,.028,.015,15062968),u(0,.249,-.015,.047,.012,.015,11617328);for(let p of[-1,1])u(0,.326,-.064+.04*p,.273,.017,.101,d).rotation.x=p*.32;return}for(let p=0;p<8;p++)u(0,.086,(p-3.5)*m*.1,m,.017,m*.094,p%2?13470290:11893064);let x=e==="lodge"?.44:.36;for(let p of[-1,1])for(let y of[-1,1])u(p*m*.43,x/2+.04,y*m*.32,.032,x-.065,.032,c),u(p*m*.43,.11,y*m*.32,.051,.06,.051,6843235);if(e==="hut"){for(let p of[-1,1]){for(let y of[-1,1])ri(t,f(p*.17,.261,y*.128),f(p*.086,.338,y*.128),.016,c),ri(t,f(p*.17,.261,y*.128),f(p*.17,.338,y*.05),.016,c),ri(t,f(p*.254,.371,y*.254),f(p*.039,.538,y*.039),.018,6728589);u(p*.172,.317,0,.02,.032,.329,c),u(0,.317,p*.132,.373,.031,.022,c),u(p*.144,.151,0,.069,.022,.222,c),u(p*.162,.128,0,.021,.08,.177,c),u(p*.17,.202,0,.024,.025,.25,c)}u(0,.2,0,.131,.024,.142,12546113),u(0,.14,0,.036,.116,.036,c);for(let p=0;p<5;p++){let y=.54-p*.083;me(t,new bn((y-.095)*.71,y*.71,.046,4),s||(p%2?d:2654575),f(0,x+p*.037,0)).rotation.y=Math.PI/4}me(t,new Rs(.028,8,6),s||15052882,f(0,.55,0));return}u(0,(x+.08)/2,0,m*.86,x-.08,m*.63,h);for(let p of[-1,1])u(p*m*.247,x*.63,m*.33,m*.21,.123,.021,c),u(p*m*.247,x*.63,m*.35,m*.16,.086,.013,4285546),u(p*m*.247,x*.63,m*.365,.012,.091,.01,h);u(0,.19,m*.33,.089,.19,.023,c),u(.025,.18,m*.36,.012,.012,.017,15842898);let g=m*.22;for(let p of[-1,1]){for(let y=0;y<5;y++)u(p*m*.433,.132+y*.057,0,.009,.01,m*.63,13076554),u(0,.132+y*.057,-m*.32,m*.85,.011,.01,13076554);u(p*m*.211,.249,-m*.343,m*.24,.121,.021,c),u(p*m*.211,.249,-m*.362,m*.19,.09,.012,3232090),u(p*m*.211,.249,-m*.38,.011,.097,.012,h),u(p*m*.447,.243,0,.029,.137,m*.31,c),u(p*m*.477,.243,0,.014,.101,m*.25,3628645),u(p*m*.49,.243,0,.012,.111,.013,h),u(p*m*.49,.24,0,.012,.012,m*.25,h);for(let y=0;y<5;y++)u(p*m*.43,x+g*(y+.49)/5,0,.015,g/5,m*.71*(1-y/5),y%2?c:11299133)}if(e==="lodge"){u(0,.118,.237,.537,.034,.107,12155974);for(let p of[-1,1]){for(let y=0;y<5;y++)u(p*(.077+.044*y),.165,.282,.011,.077,.012,c);u(p*.165,.208,.282,.195,.021,.022,c);for(let y=0;y<3;y++){let v=me(t,new bn(.021,.021,.126,8),9985848,f(p*.276,.114+y*.038,-.091));v.rotation.x=Math.PI/2}}Mo(t,f(0,.342,.232),"\u5C71 \u838A",.174)}else{for(let p=0;p<4;p++){let y=-.113+.067*p;u(y,.226,.224,.053,.019,.04,12154680);for(let v=0;v<2;v++)me(t,new as(.013,0),[16757799,15557163,8764473,16308826][p],f(y+(v-.5)*.027,.244,.229))}Mo(t,f(0,.155,.224),"\u767B\u5C71\u88DC\u7D66",.247)}for(let p of[-1,1]){let y=u(0,x+g*.5,p*m*.21,m*1.14,.035,m*.51,e==="shop"?12143405:3428452);y.rotation.x=p*.49;for(let v=-4;v<=4;v++)ri(t,f(v*m*.128,x+g+.026,0),f(v*m*.128,x+.019,p*m*.43),.012,s||(e==="shop"?15174218:5863042))}if(u(0,x+g+.018,0,m*1.19,.04,.043,c),e==="shop"){for(let p=-3;p<=3;p++){let y=p%2?16770991:14832940;u(p*.05,.312,.188,.05,.021,.143,y).rotation.x=.22,u(p*.05,.28,.254,.05,.04,.012,y)}u(0,.146,.198,.35,.096,.046,c),u(0,.2,.19,.371,.018,.107,h);for(let p=0;p<5;p++)u(-.128+p*.05,.226,.2,.027,.035,.03,[11123013,15488813,16761912][p%3])}else{u(-.173,.545,-.087,.065,.242,.075,9982527),u(-.173,.667,-.087,.084,.032,.087,6307893),u(0,.34,.212,.174,.055,.034,c);for(let p of[-1,1])u(p*.064,.283,.234,.024,.043,.026,16764503)}return}if(Uo(e)&&t===je)for(let l of i){let c=me(t,new Cr(n.r*.92,n.r,64),s,Xe(l,.12),!0);c.rotation.x=-Math.PI/2,c.material.depthTest=!1,c.renderOrder=6}if(Uo(e)&&e!=="river")return;let r=xp(n);if(r.length<2)return;let o=s||(n.closed?5455169:e==="river"?2276834:ie[e][4]);if(e==="path"&&t===Re){let l=[],c=[],h=[],d=[],f=0;for(let x=0;x<r.length;x++){x&&(f+=r[x].distanceTo(r[x-1]));let g=r[x],p=r[Math.min(x+1,r.length-1)].clone().sub(r[Math.max(0,x-1)]),y=new Mt(p.z,0,-p.x).normalize();for(let v=0;v<4;v++){let _=g.clone().addScaledVector(y,[-.08,-.055,.055,.08][v]*(1+.055*Math.sin(x*.62)));_.y=Xt(_.x,_.z)+(v===0||v===3?.012:.028);let E=l.push(_)-1;d.push(v/3,f/.31),new dt(n.closed?5455169:v===0||v===3?9859921:16777215).multiplyScalar(.94+.06*Math.sin(x)).toArray(h,E*3),x&&v&&c.push(E-5,E-4,E,E-5,E,E-1)}if(x%5===2){let v=g.clone().addScaledVector(y,x%2?.068:-.068);v.y=Xt(v.x,v.z)+.029,me(t,new as(.016,0),12166535,v).scale.set(1.4,.64,1)}if(x%31===8){let v=g.clone().addScaledVector(y,.121);v.y=Xt(v.x,v.z),we(t,v.clone().add(new Mt(0,.086,0)),.02,.18,.02,7750187),we(t,v.clone().add(new Mt(0,.155,0)),.127,.044,.024,10180136),we(t,v.clone().add(new Mt(0,.155,.013)),.064,.009,.007,16769444)}}let u=new jt().setFromPoints(l);u.setIndex(c),u.setAttribute("color",new Vt(h,3)),u.setAttribute("uv",new Vt(d,2));let m=me(t,u,16777215,new Mt,!0);m.material.vertexColors=!0,m.material.side=He,m.material.map=d1(n.paving||"dirt");return}if(e==="river"&&n.heights){let l=[],c=[],h=[];for(let u=0;u<r.length;u++){let m=r[u],x=[m.x,m.z],g=Uu(n,x),p=r[Math.min(u+1,r.length-1)].clone().sub(r[Math.max(u-1,0)]),y=new Mt(p.z,0,-p.x).normalize();for(let v=-1;v<=1;v++){let _=m.clone().addScaledVector(y,v*n.r*.45);_.y=g;let E=l.push(_)-1;new dt(s||(v===0?2268348:8643279)).toArray(h,E*3),u&&v>-1&&c.push(E-4,E-3,E,E-4,E,E-1)}}let d=new jt().setFromPoints(l);d.setIndex(c),d.setAttribute("color",new Vt(h,3));let f=me(t,d,16777215,new Mt,!0);f.material.vertexColors=!0,f.material.side=He;return}let a=r.map(l=>l.clone().add(new Mt(0,e==="river"?.024:.045,0)));if(e==="path"||e==="river"||t===je){let l=me(t,new sl(new _o(a),a.length*2,e==="river"?n.r*.45:.055,6,!1),o,new Mt,!0);if(e==="river"){let c=l.geometry.attributes.position,h=l.geometry.parameters.path;for(let d=0;d<c.count;d++){let f=h.getPointAt(Math.floor(d/7)/(a.length*2));c.setY(d,f.y+(c.getY(d)-f.y)*.07)}}return}for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l],d=c.clone().lerp(h,.5),f=Math.atan2(h.x-c.x,h.z-c.z),u=new Mt(Math.cos(f),0,-Math.sin(f));if(e==="stone")we(t,d,.17+Math.sin(l)*.008,Math.abs(h.y-c.y)+.05,.055,n.closed?o:[11775904,14077366,11053212][l%3],f),l%3===1&&we(t,d.clone().addScaledVector(u,.097),.025,.066,.049,8683623,f);else if(e==="ladder"){we(t,d,.17,.025,.027,n.closed?o:l%2?13668946:12547383,f);for(let m of[-.068,.068])ri(t,c.clone().addScaledVector(u,m),h.clone().addScaledVector(u,m),.024,n.closed?o:7423014)}else{if(we(t,d,.2,.041,.048,n.closed?o:l%2?13932120:12155202,f),l%8===1&&e==="bridge")for(let m of[-.093,.093]){let x=c.clone().addScaledVector(u,m);we(t,x.clone().add(new Mt(0,.089,0)),.032,.193,.033,11223078,f),we(t,x.clone().add(new Mt(0,.188,0)),.04,.025,.04,16764284,f)}for(let m of[-.093,.093]){let x=u.clone().multiplyScalar(m).add(new Mt(0,.107,0));ri(t,c.clone().add(x),h.clone().add(x),.019,e==="bridge"?12206119:6766882),l%4===1&&we(t,c.clone().addScaledVector(x,.99).add(new Mt(0,-.05,0)),.017,.12,.017,6766882)}if(e==="bridge"&&l%12===1){let m=c.y-Xt(c.x,c.z);m>0&&we(t,c.clone().add(new Mt(0,-m/2,0)),.072,m,.072,7427397)}}}}var bo=[],Go=[],pi=0;function f1(){gl=null,bo=[];let n=o=>{let a=bo.find(l=>qt(l.p,o)<.001);return a||(a={p:o,links:[],cost:1/0},bo.push(a)),a},t=n(Ln),e=[];pi=0;for(let[o,a]of M.works.entries())ge(a.k)&&!a.closed&&(pi+=Bi(a).km,a.pts.slice(1).forEach((l,c)=>e.push({id:o,a:a.pts[c],b:l,ts:[0,1],bridge:a.k==="bridge"})));for(let[o,a]of M.works.entries())if(se(a.k)){let l=a.pts[0];if(un(a.k))continue;if(a.k==="center"){e.push({id:o,a:l,b:Ln,ts:[0,1],bridge:!1});continue}if(!e.some(h=>qt(h.a,l)<.001||qt(h.b,l)<.001))continue;let c;for(let h=0;h<o;h++){let d=M.works[h];if(!ge(d.k)||d.k==="bridge")continue;let f=le(l,d.pts);f.d<=(a.entry?.length?.87:.36)&&(!c||f.d<c.d)&&(c={...f,id:h})}c&&c.d>.001&&!M.works[c.id].closed&&!Nn([l,c.q]).some(h=>Hi([h.x,h.z]))&&e.push({id:c.id,a:l,b:c.q,ts:[0,1],bridge:!1})}let i=(o,a)=>o[0]*a[1]-o[1]*a[0],s=(o,a)=>[o[0]-a[0],o[1]-a[1]];for(let o=0;o<e.length;o++){let a=e[o],l=s(a.b,a.a);for(let c of e.slice(o+1)){let h=s(c.b,c.a),d=i(l,h);if(Math.abs(d)<1e-8){for(let[x,g]of[[a,c],[c,a]])if(!x.bridge)for(let p of[g.a,g.b]){let y=le(p,[x.a,x.b]);y.d<1e-4&&x.ts.push(y.t)}continue}let f=s(c.a,a.a),u=i(f,h)/d,m=i(f,l)/d;u<-1e-6||u>1.000001||m<-1e-6||m>1.000001||a.bridge&&u>.001&&u<.999||c.bridge&&m>.001&&m<.999||(a.ts.push(u),c.ts.push(m))}}for(let{id:o,a,b:l,ts:c}of e){let h;for(let d of c.sort((f,u)=>f-u)){let f=n(a.map((u,m)=>u+(l[m]-u)*d));if(h&&f!==h){let u=qt(f.p,h.p)+Math.abs(Xt(...f.p)-Xt(...h.p))*3;h.links.push({n:f,cost:u,id:o}),f.links.push({n:h,cost:u,id:o})}h=f}}t.cost=0;let r=[t];for(;r.length;){let o=r.shift();for(let{n:a,cost:l,id:c}of o.links)a.cost>o.cost+l&&(a.cost=o.cost+l,a.prev=o,a.id=c,r.push(a))}Go=bo.filter(o=>o.prev).sort((o,a)=>o.cost-a.cost),vu.clear(),wo.clear();for(let o of M.works)if(qo(o.k)&&hs(o)){vu.add(o);for(let[a,l]of M.works.entries())ge(l.k)&&le(o.entry,l.pts).d<.01&&(wo.has(a)||wo.set(a,[]),wo.get(a).push(o))}}var Ao=[];function vp(n){for(;Ao.length<n;){let t=Ao.length,e=new Ze,i=[15098665,2188921,13845843,4683593,15642677,4678822][t%6],s=[2317162,13198893,4536156,13322546][t%4],r=[15908744,15314553,13077086][t%3],o=2307657,a=(h,d,f,u,m,x,g)=>we(e,new Mt(h,d,f),u,m,x,g),l=(h,d,f,u,m,x)=>me(e,new bn(u,u*.91,m,10),x,new Mt(h,d,f));a(0,.079,0,.046,.058,.038,i),a(0,.06,0,.048,.009,.04,o),a(0,.084,-.028,.054,.063,.032,s),a(0,.08,-.047,.04,.029,.014,2506315),a(0,.111,-.033,.054,.009,.035,13410901),l(0,.112,0,.019,.012,15255927);for(let h of[-1,1])a(h*.016,.086,.021,.007,.043,.005,s),a(h*.027,.077,-.032,.009,.027,.016,7915461);me(e,new Rs(.026,10,7),r,new Mt(0,.135,.002)),a(0,.138,-.015,.042,.029,.019,4467491),a(0,.137,.025,.042,.009,.006,o);let c=t%3===1?15307298:16768927;l(0,.151,.002,t%2?.03:.037,.006,c),l(0,.16,0,.025,.017,c),l(0,.155,0,.026,.005,s),t%2&&a(0,.15,.023,.044,.005,.026,c),Ns(e),e.userData.limbs=[];for(let h of[-1,1]){let d=new Ze,f=new Ze;d.position.set(h*.013,.055,0),f.position.set(h*.029,.1,.001),we(d,new Mt(0,-.023,0),.018,.046,.02,o),we(d,new Mt(0,-.047,.005),.021,.016,.034,5519403),we(d,new Mt(0,-.054,.005),.022,.005,.034,1778989),we(f,new Mt(0,-.016,0),.016,.036,.022,i),ri(f,new Mt(0,-.03,0),new Mt(0,-.045,.017),.012,r),h===1&&t%2&&(ri(f,new Mt(0,-.031,.022),new Mt(.005,-.093,-.008),.004,14932663),we(f,new Mt(0,-.04,.018),.008,.02,.009,o)),Ns(f),Ns(d),e.add(f,d),e.userData.limbs.push({arm:f,leg:d,side:h})}ze.add(e),Ao.push(e)}}var Wo=()=>M.people.filter(n=>n.trip&&!n.finished&&(n.ticketed!==!1||M.phase==="closing")).length,p1=["\u6625","\u590F","\u79CB","\u51AC"],m1=["\u6674\u6717","\u591A\u96F2","\u96E8\u5929","\u5C71\u9727","\u964D\u96EA"],g1=["\u2600","\u2601","\u2602","\u224B","\u2744"],So={cover:{value:0},season:{value:0},sunlight:{value:1}},jf="",zi=!0,Qf=-10;function x1(){let n=M.season<0?Math.floor((M.day-1)/4)%4:M.season,t=M.phase==="build"?M.preview:M.hour,e=[[0,2,3,1],[0,1,2,0],[0,3,1,0],[4,4,3,4]][n][(M.day-1)%4];return{season:n,time:t,weather:M.weather<0?e:M.weather}}function Br(n,t){let e=n.material;e.userData.climate||(e.userData.climate=t,e.customProgramCacheKey=()=>t,e.onBeforeCompile=i=>{Object.assign(i.uniforms,So),i.vertexShader=`varying vec3 geoWorld;varying float upFace;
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
  `)},e.needsUpdate=!0)}Br(ds,"terrain");Ml.forEach(n=>Br(n,"leaves"));Br(Du,"pine");Br(Lu,"rock");function _1(){for(let n of Oo.children)Br(n,n.userData.kind.startsWith("canopy")?"garden":"pine");for(let n of Re.children)n.material.isMeshStandardMaterial&&Br(n,"structure");zi=!0}var Tl=new Ze;ze.add(Tl);var El=document.createElement("canvas");El.width=El.height=96;var Nu=El.getContext("2d"),Vl=Nu.createRadialGradient(48,48,1,48,48,47);Vl.addColorStop(0,"#fffee8");Vl.addColorStop(.17,"#ffd484be");Vl.addColorStop(1,"#ffac4000");Nu.fillStyle=Vl;Nu.fillRect(0,0,96,96);var yp=new Cs(El);yp.colorSpace=qe;function v1(){Tl.clear();for(let n of M.works)if(se(n.k)){let t=new mo(new Er({map:yp,transparent:!0,depthWrite:!1,blending:La}));t.position.copy(Xe(n.pts[0],n.k==="center"?.31:.29)),t.material.opacity=.63,t.position.z+=n.k==="center"?.39:.23,t.scale.setScalar(n.k==="center"?1.1:.64),Tl.add(t)}}var Fu=new jt,Mp=new Float32Array(1500*3),Ou=new jt,xu=new Float32Array(1500*6),tp=Array.from({length:1500},()=>[ye(),ye(),ye(),ye()]);Fu.setAttribute("position",new Je(Mp,3));Ou.setAttribute("position",new Je(xu,3));var Ls=new Ka(Fu,new xo({color:16777215,size:3.25,sizeAttenuation:!1,transparent:!0,opacity:.85,depthWrite:!1})),Co=new go(Ou,new os({color:12182271,transparent:!0,opacity:.53,depthWrite:!1}));Ls.frustumCulled=Co.frustumCulled=!1;ze.add(Ls,Co);function y1(n,t){if(Ls.visible=t===4,Co.visible=t===2,!Co.visible&&!Ls.visible)return;let e=new Mt(Math.cos(Te),0,-Math.sin(Te)),i=new Mt(-Math.sin(Te)*Math.sin(Fe),Math.cos(Fe),-Math.cos(Te)*Math.sin(Fe)),s=n*.001;for(let r=0;r<tp.length;r++){let[o,a,l,c]=tp[r],h=(o-.5)*ae*1.3+(Ls.visible?.006*ae*Math.sin(s+c*37):0),d=((a+s*(Co.visible?.82:.075)*(1+c))%1-.5)*ae*innerHeight/innerWidth*1.4,f=mn.clone().addScaledVector(e,h).addScaledVector(i,-d);f.y+=(l-.15)*Math.min(4,ae*.29),Ls.visible?f.toArray(Mp,r*3):(f.toArray(xu,r*6),f.addScaledVector(i,-ae*.012).addScaledVector(e,-ae*.002).toArray(xu,r*6+3))}(Ls.visible?Fu:Ou).attributes.position.needsUpdate=!0,ui=!0}function M1(n,t){let{season:e,time:i,weather:s}=x1(),r=M.phase==="build"||!Jn,o=s===4?.047:e===3?-.0025:s===2?-.089:-.046;r&&(M.snow=pn(M.snow+t*o*(M.phase==="build"?1:ai),0,1));let a=Math.round(M.snow*100)/100;So.cover.value!==a&&(So.cover.value=a,ui=!0,zi=!0);let l=[e,Math.floor(i*12),s].join(",");if(jf!==l||zi){jf=l,zi=!1,ui=!0;let c=(i-6)*Math.PI/12,h=Ke(Math.sin(c),-.17,.39),d=1-Ke(Math.abs(Math.sin(c)),0,.46),f=s===0?1:s===1?.66:s===3?.28:.42;So.sunlight.value=h,So.season.value=e,fn.position.set(16-38*Math.cos(c),Math.max(8,33*Math.sin(c)),28),fn.color.set(16773852).lerp(new dt(16751444),d),fn.intensity=(.17+h*2.35)*f,pl.intensity=1.05+h*.62,pl.color.set(8495057).lerp(new dt(16776170),h).lerp(new dt(16760728),d*.25),pl.groundColor.set(4216189).lerp(new dt(10398655),h);let u=new dt(1321286).lerp(new dt(s===0?12838619:10862542),h).lerp(new dt(15772530),d*.6);document.body.style.background="radial-gradient(ellipse at 55% 45%,#"+u.getHexString()+",#"+u.clone().multiplyScalar(.57).getHexString()+")",ze.fog=new Xa(u,s===3?58:s===4?66:78,s===3?99:s===4?116:153),Tl.visible=h<.62;for(let m of Re.children)m.material.isMeshBasicMaterial&&!m.userData.sign&&(m.userData.baseColor??=m.material.color.clone(),m.material.color.copy(m.userData.baseColor).multiplyScalar(.32+.68*h));yl.material.color.setScalar(.21+.79*h);for(let m of Os)m.material.color.setScalar(.23+.77*h);yl.visible=ae<32&&a<.35,gp.forEach(m=>m.visible=ae<35&&a<.23&&e!==3),Math.abs(i-Qf)>.55&&(Tn.shadowMap.needsUpdate=!0,Qf=i),O("climate").textContent=g1[s]+" "+p1[e]+"\u5B63 "+m1[s]+(a?" \xB7 \u7A4D\u96EA "+Math.round(a*100)+"%":""),O("clockLabel").textContent="\u65E5\u7167 "+String(Math.floor(i)).padStart(2,"0")+":"+String(Math.floor(i%1*60)).padStart(2,"0"),O("clock").value=i}y1(n,s)}O("climate").onclick=()=>{O("weatherPanel").hidden=!O("weatherPanel").hidden,O("stats").hidden=!0};O("season").onchange=()=>{M.season=+O("season").value,zi=!0};O("weather").onchange=()=>{M.weather=+O("weather").value,zi=!0};O("clock").oninput=()=>{M.phase==="build"&&(M.preview=+O("clock").value),zi=!0};function ku(){ls=0,Fr=!1,Gr(!1),ui=!0;let n=M.phase==="build",t=M.phase==="closing";M.preview??=10,M.snow??=0,M.weather??=-1,M.season??=-1,O("clock").disabled=!n,O("season").value=M.season,O("weather").value=M.weather,zi=!0,O("phase").textContent=n?"\u958B\u653E\u71DF\u904B":t?"\u6E05\u5712\u4E2D":"\u505C\u6B62\u5165\u5712",O("phase").disabled=t,O("pause").hidden=O("speed").hidden=n||t,O("pause").textContent=Jn?"\u7E7C\u7E8C":"\u66AB\u505C",O("tools").hidden=!n,O("panelTitle").textContent=n?"\u5EFA\u9020\u6574\u4FEE":t?"\u6E05\u5712\u8FD4\u7A0B":"\u958B\u653E\u71DF\u904B",O("report").textContent=n?"\u5DE5\u7A0B\u7E3D\u89BD":"\u71DF\u904B\u65E5\u5831",document.body.dataset.phase=M.phase,B1(),Vs("look"),hi()}function bp(){ui=!0,M.people=[],M.rides=[],M.clearTime=0,M.phase="build",Xo(),Jn=!1,ku(),Zt("\u5DF2\u5168\u6578\u96E2\u5712\uFF0C\u53EF\u4EE5\u958B\u59CB\u6574\u4FEE\u3002")}O("phase").onclick=()=>{if(M.phase==="build"){if(Nt.length)return Gr(!1),Zt("\u8ACB\u5148\u78BA\u8A8D\u65BD\u5DE5\u6216\u6E05\u9664\u8349\u7A3F\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");if(!Ap(!1).length)return Zt("\u8ACB\u5F9E\u904A\u5BA2\u4E2D\u5FC3\u63A5\u901A\u53EF\u901A\u884C\u7684\u6B65\u9053\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");if(!$n().transit)return Zt("\u8ACB\u5728\u670D\u52D9\u9078\u55AE\u5EFA\u9020\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u7AD9\u724C\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");M.phase="open",Jn=!1,Bu()}else if(M.phase==="open"){M.phase="closing",Jn=!1;for(let n of M.people)if(n.trip&&!n.finished){if(n.visit?.stage==="pickup")continue;R1(n),n.forced=!n.returning&&!n.sleep,n.sleep=!1,n.rest=0,n.start=0,n.returning=!0,n.early=n.early||n.forced,n.reason="\u9589\u5712\u8FD4\u7A0B"}for(let n of M.rides||[])!n.pickup&&n.at>Gi()&&(n.cancelled=!0);if(!Wo()&&!Tp()){M.income>0&&yu(),M.hour=6,bp();return}}ku()};function Bs(){return M.daily??={entries:0,sales:0,beds:0,rests:0,drinks:0,rated:0,points:0,thirst:0,tired:0,late:0,full:0}}var b1={center:12,hut:4,tap:2,shop:8,lodge:6},Al=n=>n.k==="parking"?Fi(n):n.k==="bus"?12:b1[n.k],gl;function $n(){if(gl)return gl;let n={},t=0;for(let i of M.works)un(i.k)&&(t+=Cl(i)),Al(i)&&hs(i)&&(n[i.k]=(n[i.k]||0)+Al(i));let e=Object.values(n).reduce((i,s)=>i+s,0);return gl={counts:n,transit:t,facilityLimit:e,total:Math.min(t,e)}}function Sp(){return Math.round($n().total*pn(.8+((M.reputation??75)-75)*.01,.15,1.15))}function wp(n){return Math.min(Sp(),Math.max(0,$n().total-n))}function S1(n){if(n.forced)return;let t=Bs(),e=n.completed??n.used.length,i=Math.min(20,Math.round((n.wait||0)*30)),s=(n.water<20?8:0)+(n.energy<20?8:0),r=pn((n.early?48:82)+Math.min(15,e*5)-i-s,0,100);t.points+=r,t.rated++,n.rating=r,n.issue&&t[n.issue]++}function Bu(){if(M.phase!=="open")return;ci=-1;let n=M.people.filter(t=>t.trip&&!t.finished);M.people=n.slice(),n.forEach((t,e)=>{t.id=e,t.start=6,t.sleep&&(t.wake=!0,t.sleep=!1,t.returning=!0,t.energy=100,t.water=100,t.reason="\u4F4F\u5BBF\u5F8C\u8FD4\u7A0B")}),M.clearTime=0,M.rides=(M.rides||[]).filter(t=>!t.cancelled&&(t.end>Gi()||t.key&&n.some(e=>e.ride===t.key))),Ep(wp(n.length)),vp(M.people.length)}var Gi=()=>M.day*24+M.hour+(M.clearTime||0),zs=n=>n.ride&&M.rides?.find(t=>t.key===n.ride),Tp=()=>M.rides?.some(n=>!n.cancelled&&n.at<=Gi()&&(!n.end||n.end>Gi()));function Ep(n){let t=[];for(let[i,s]of M.works.entries()){if(!un(s.k))continue;let r=s.k==="bus",o=r?4:Fi(s);for(let a=0;a<o;a++)!r&&M.rides.some(l=>l.site===i&&l.slot===a&&!l.end)||t.push({site:i,slot:r?0:a,bus:r,time:6.62+(r?.24+a*1.62:a*5.4/o)})}t.sort((i,s)=>i.time-s.time);let e=Math.max(6.45,M.hour+.46);for(let i of t){if(n<=0||(i.time=Math.max(e+.14,i.time),e=i.time,e>=16.9))break;i.key=M.day+"-"+i.site+"-"+i.time,i.at=M.day*24+i.time,i.bus&&(i.leave=i.at+.18,i.end=i.leave+.57),M.rides.push(i);let s=Math.min(n,i.bus?6:2);for(let r=0;r<s;r++){let o=M.people.length;M.people.push({id:o,ride:i.key,seat:r,family:o%2===0,start:i.time+r*.019,energy:100,water:100,reason:i.bus?"\u642D\u4E58\u516C\u8ECA":"\u642D\u4E58\u6C7D\u8ECA",used:[]})}n-=s}}function _u(n){M.cash+=n,M.income+=n}function Ap(n){return Go.filter(t=>t.cost<=(n?7:24)&&!M.works.some(e=>["center","parking","bus"].includes(e.k)&&qt(e.pts[0],t.p)<.01)&&t.links.some(e=>ge(M.works[e.id]?.k)))}var vu=new Set,wo=new Map,w1=(n,t)=>vu.has(n)&&(qt(n.pts[0],t)<.39||n.entry&&qt(n.entry,t)<.135),Ro={center:[3,.09,"\u8CFC\u7968"],parking:[4,.09,"\u505C\u8ECA\u4E0B\u8ECA"],bus:[6,.08,"\u63A5\u99C1\u4E0B\u8ECA"],hut:[4,.32,"\u6DBC\u4EAD\u4F11\u606F"],tap:[1,.095,"\u88DC\u5145\u98F2\u6C34"],shop:[2,.17,"\u9078\u8CFC\u88DC\u7D66"],lodge:[6,.12,"\u8FA6\u7406\u5165\u4F4F"]};function Cp(n){let t=M.people.filter(e=>!e.finished&&e.visit&&M.works[e.visit.id]===n);return{serving:t.filter(e=>["inside","stay","seat"].includes(e.visit.stage)),queue:t.filter(e=>e.visit.stage==="queue").sort((e,i)=>e.visit.order-i.visit.order)}}function Hr(n){let[t,e]=n.pts[0];return[t,e+({shop:.29,tap:.15,hut:.22,lodge:.32,center:.54,parking:0,bus:0}[n.k]||0)]}function T1(n,t){let[e,i]=n.pts[0];return n.k==="hut"?[e+(t%2?.144:-.144),i+(t>1?.068:-.068)]:n.k==="shop"?[e+(t?.077:-.077),i+.225]:n.k==="tap"?[e,i+.1]:n.k==="center"?[e+(t-1)*.078,i+.18]:[e,i+.06]}function Rp(n,t){let e=[],i=Hr(n),[s,r]=n.pts[0],o=n.k,a=o==="lodge"?.36:o==="tap"?.164:.268,l=s+(t[0]<s?-a:a);return t[1]<i[1]-.01&&qt(t,n.pts[0])>.001&&(t[1]<r-a&&e.push([l,r-a]),e.push([l,i[1]])),e.push(i),e}function zu(n,t,e){let i=M.works[t],s=i.k,[r,o]=i.pts[0],a=Hr(i),l=n.visit={id:t,q:e.slice(),stage:"approach",route:[],walk:0,wait:0};s==="center"?(zs(n)?l.route.push(...Lp(zs(n),n.seat)):Math.abs(e[0]-r)>.6&&l.route.push([e[0],o+.58]),l.route.push(a)):s==="bus"||s==="parking"?(l.stage="inside",l.left=Ro[s][1],l.slot=n.id%Ro[s][0]):l.route=Rp(i,i.entry||e),l.back=[e.slice(),...l.route.map(c=>c.slice())].reverse(),n.reason=s==="parking"||s==="bus"?Ro[s][2]:"\u524D\u5F80"+ie[s][0]}function Ip(n,t){let e=M.works.findIndex(i=>i.k==="center");e>=0?zu(n,e,t):(delete n.visit,Pp(n))}function Pp(n){n.ticketed||(n.ticketed=!0,Bs().entries++,_u(25))}function Vu(n,t){let e=M.works[n.site],[i,s]=e.pts[0];if(n.bus)return[i+.25-t*.085,s+.063];let[r,o]=Hu(e,n.slot);return[i+r+(t?.037:-.037),s+Math.sign(o)*.135]}function E1(n){let t=zs(n);if(t)return zu(n,t.site,Vu(t,n.seat));Ip(n,Hr(M.works.find(e=>e.k==="center")))}function A1(n){let t=zs(n);if(!t){n.finished=!0;return}let e=Hr(M.works.find(i=>i.k==="center"));n.visit={id:t.site,q:Ln.slice(),stage:"pickup",walk:0,route:[e,...Lp(t,n.seat).reverse(),Vu(t,n.seat)]},n.reason=t.bus?"\u6B65\u884C\u81F3\u516C\u8ECA\u7AD9\u724C":"\u6B65\u884C\u8FD4\u56DE\u505C\u8ECA\u4F4D"}function Lp(n,t){let e=Vu(n,t),i=Hr(M.works.find(a=>a.k==="center")),s=Vi(e),r=Vi(i),o=[s.q];for(let a=s.i;a>r.i;a--)o.push(Vo[a]);return o.push(r.q),o.map(([a,l])=>[a-.17,l-.19])}function C1(){let n=Gi();for(let t of M.rides||[])t.cancelled||t.at>n||t.bus||t.released||!M.people.filter(i=>i.ride===t.key).every(i=>i.finished)||(t.released=!0,t.leave=n+.06,t.end=t.leave+.57)}function Ur(n){let t=n.visit,e=M.works[t.id],i=e.k;t.stage="out",t.route=i==="center"?[[Ln[0],Ln[1]+.08],Ln]:t.back.map(s=>s.slice()),n.reason="\u96E2\u958B"+ie[i][0]}function R1(n){let t=n.visit;if(!t||t.stage==="out")return;let e=M.works[t.id].k;if(!n.ticketed&&["parking","bus","center"].includes(e)){n.finished=!0,delete n.visit;return}t.stage==="approach"&&(t.back=t.back.slice(t.route.length)),Ur(n)}function I1(n,t){let e=n.visit,i=M.works[e.id],s=i.k,[r,o,a]=Ro[s],l=()=>{if(!e.route.length)return!0;let h=e.q,d=e.route[0],f=qt(h,d),u=Math.min(f,t*(n.family?2.2:3));return f>1e-5&&(e.yaw=Math.atan2(d[0]-h[0],d[1]-h[1]),e.walk+=u),u>=f?(e.q=e.route.shift(),!e.route.length):(e.q=h.map((m,x)=>m+(d[x]-m)*u/f),!1)};if(e.stage==="pickup"){if(!l())return;let h=zs(n);if(h?.bus&&!n.boardAt){let d=Gi(),f=M.rides.find(u=>u.pickup&&u.site===h.site&&u.leave>d&&u.load<6);if(!f){let m=Math.max(d,...M.rides.filter(x=>x.pickup&&x.site===h.site).map(x=>x.end))+.57;for(let x of M.rides)!x.cancelled&&x.bus&&!x.pickup&&x.site===h.site&&Math.abs(x.at-m)<.59&&(m=x.at+.59);f={site:h.site,slot:1,bus:!0,pickup:!0,at:m,leave:m+.16,end:m+.73,load:0},M.rides.push(f)}n.boardAt=f.at,f.load++,n.reason="\u7B49\u5019\u56DE\u7A0B\u516C\u8ECA"}if(n.boardAt>Gi())return;n.finished=!0,n.reason="\u5DF2\u642D\u8ECA\u96E2\u5712",delete n.visit;return}if(e.stage==="out"){l()&&(delete n.visit,n.reason=n.returning?"\u8FD4\u7A0B":"\u4E0A\u5C71");return}if(e.stage==="approach"){if(!l())return;e.stage="queue",M.queueSerial=(M.queueSerial||0)+1,e.order=M.queueSerial}if(e.stage==="queue"){let{serving:h,queue:d}=Cp(i),f=d.indexOf(n);if(s==="lodge"&&h.length>=r){n.returning=!0,n.early=!0,n.issue="full",Ur(n),n.reason="\u5C71\u838A\u6EFF\u5E8A\u6298\u8FD4";return}if(s==="shop"&&!i.stock){Ur(n),n.reason="\u88DC\u7D66\u552E\u7F44";return}if(f>0||h.length>=r||s==="shop"&&h.length>=i.stock){e.wait+=t,n.wait=(n.wait||0)+t,M.wait+=t;let[u,m]=Hr(i);e.route=[[u+(f%4-.5)*.076,m+.06+.07*Math.floor(f/4)]],l(),n.reason="\u6392\u968A \xB7 "+ie[s][0]+" \u7B2C "+(f+1)+" \u4F4D",e.wait>=.5&&s!=="center"&&(Ur(n),n.reason="\u7B49\u5019\u904E\u4E45\uFF0C\u7E7C\u7E8C\u884C\u7A0B");return}for(e.slot=0;h.some(u=>u.visit.slot===e.slot);)e.slot++;e.stage="seat",e.route=[T1(i,e.slot)],n.reason="\u9032\u5165"+ie[s][0]}if(e.stage==="seat"){if(!l())return;e.stage="inside",e.left=o,n.reason=a}if(e.stage!=="inside"||(e.left-=t,e.left>0))return;let c=Bs();if(i.served=(i.served||0)+1,s==="parking"||s==="bus"){Ip(n,e.q);return}if(qo(s)&&(n.completed=(n.completed||0)+1),s==="center"&&(Pp(n),i.takings=(i.takings||0)+25),s==="hut"&&(c.rests++,n.energy=Math.min(100,n.energy+35)),s==="tap"&&(c.drinks++,n.water=100),s==="shop"&&i.stock>0&&(i.stock--,c.sales++,_u(40),i.takings=(i.takings||0)+40,n.water=100,n.energy=Math.min(100,n.energy+20)),s==="lodge"){n.sleep=!0,n.bed=e.id,n.reason="\u5C71\u838A\u904E\u591C",e.stage="stay",c.beds++,_u(180),i.takings=(i.takings||0)+180;return}Ur(n)}function P1(n,t,e){for(let i of wo.get(t.id)||[]){let s=M.works.indexOf(i),r=i.k;if(!(!i.entry||qt(e,i.entry)>.099||n.used.includes(s)||le(i.entry,[t.a,t.b]).d>.01)&&!(r==="lodge"&&(n.family||n.returning||!(M.hour>=12||n.energy<50||n.edge===n.trip.length-1)))&&!(r==="hut"&&n.energy>=85||r==="tap"&&n.water>=90||r==="shop"&&(!i.stock||n.water>=90)))return n.completed??=0,n.used.push(s),zu(n,s,e),qt(e,i.entry)>.001&&(n.visit.route.unshift(i.entry),n.visit.back.splice(-1,0,i.entry)),!0}return!1}function L1(n){if(M.phase!=="open")return;let t=Ap(n.family);if(!t.length){n.reason="\u7121\u5408\u9069\u901A\u8DEF",n.finished=!0;return}let e=t[Math.floor((.55+.44*(n.id*7%13)/12)*t.length)];if(!n.family&&n.id%3===1){let i=t.filter(s=>M.works.some(r=>r.k==="lodge"&&w1(r,s.p)));i.length&&(e=i.at(-1))}for(n.trip=[];e.prev;)n.trip.unshift({a:e.prev.p,b:e.p,id:e.id}),e=e.prev;n.edge=0,n.f=0,n.reason="\u524D\u5F80\u767B\u5C71\u53E3",n.ticketed=!1,E1(n)}function Fo(n){if(n.visit)return n.visit.q;let t=n.trip[n.edge];return t.a.map((e,i)=>e+(t.b[i]-e)*n.f)}function Dp(n){if(M.phase==="build")return;let t=M.phase==="closing";t?M.clearTime=(M.clearTime||0)+n:M.hour+=n;for(let e of M.people){if(e.finished||e.sleep||!e.trip&&e.start>M.hour||!t&&e.wake&&M.hour<6||(e.wake&&e.visit?.stage==="stay"&&Ur(e),e.wake=!1,!t&&!e.trip&&M.hour>=6&&M.hour<17&&L1(e),!e.trip))continue;if(e.visit){I1(e,n);continue}if(e.rest>0){e.rest-=n;continue}let i=e.trip[e.edge],s=Fo(e),r=e.family?2.3:3.6;if(!t&&P1(e,i,s))continue;!e.returning&&(M.hour>=14||e.energy<48||e.water<48)&&(e.returning=!0,e.early=!0,e.issue=M.hour>=14?"late":e.energy<48?"tired":"thirst",e.reason=M.hour>=14?"\u65E5\u7167\u4E0D\u8DB3\u6298\u8FD4":e.energy<48?"\u9AD4\u529B\u4E0D\u8DB3\u6298\u8FD4":"\u7F3A\u6C34\u6298\u8FD4"),e.early||(e.reason=e.returning?"\u8FD4\u7A0B":"\u4E0A\u5C71");let o=qt(i.a,i.b),a=Math.abs(Xt(...i.b)-Xt(...i.a))/o,l=Math.min(r*n/(1+a*3),o*(e.returning?e.f:1-e.f));e.f=pn(e.f+(e.returning?-1:1)*l/o,0,1),e.energy=Math.max(0,e.energy-l*(e.family?10:5)*(1+a*3)),e.water=Math.max(0,e.water-l*(e.family?8:5)),!e.returning&&e.f>.99999?e.edge===e.trip.length-1?e.returning=!0:(e.edge++,e.f=0):e.returning&&e.f<1e-5&&(e.edge===0?(S1(e),e.reason="\u5DF2\u4E0B\u5C71",A1(e),e.early?M.back++:M.done++):(e.edge--,e.f=1))}if(C1(),t&&!Wo()&&!Tp()){yu(),bp();return}M.hour>=24&&(yu(),Bu())}function yu(){let n=Math.round(pi*8+M.works.filter(i=>se(i.k)).length*35+M.works.reduce((i,s)=>i+(s.k==="shop"?(20-s.stock)*14:0),0)),t=Bs(),e=Wo();t.rated&&(M.reputation=.55*(M.reputation??75)+.45*t.points/t.rated),M.cash-=n,M.lastReport={day:M.day,income:M.income,spent:M.spent,upkeep:n,net:M.income-M.spent-n,done:M.done,back:M.back,sleep:M.people.filter(i=>i.sleep).length,wait:Math.round(M.wait*60),demand:Sp(),limit:wp(e),daily:{...t},reputation:Math.round(M.reputation??75)},M.last="",nM(M.lastReport),M.daily=null;for(let i of M.works)i.k==="shop"&&(i.stock=20),se(i.k)&&(i.served=0,i.takings=0);M.day++,M.hour=M.phase==="closing"?6:0,M.income=M.spent=M.done=M.back=M.wait=0}var Up=[];function Hu(n,t){return[(Math.floor(t/2)+.5-Fi(n)/4)*.197,t%2?.33:-.33]}function ep(n,t,e,i,s,r,o){n.geometry.translate(-t.x-e,-t.y,-t.z-i),n.geometry.rotateY(-o),n.userData={slot:s,vehicle:r},n.visible=!1}function D1(n,t){let e=n.pts[0],i=n.k==="bus",[s,r]=i?[0,.22]:Hu(n,t),o=[e[0]+s,e[1]+r],a=Vi(e),l=Vo.slice(a.i+1).reverse().concat([a.q]);return i?l.push([o[0]+.43,o[1]]):l.push(e,[o[0],e[1]]),l.push(o),{route:Nn(l),stop:o,yaw:i?-Math.PI/2:r<0?Math.PI:0}}function U1(){let n=Gi();for(let t of Up){let{work:e,slot:i}=t.userData,s=M.phase!=="build"&&M.rides?.find(v=>!v.cancelled&&M.works[v.site]===e&&v.slot===i&&n>=v.at-.57&&(!v.end||n<v.end));if(t.visible=!!s,!s)continue;let{route:r,stop:o,yaw:a}=t.userData.path??=D1(e,i),l=n>=s.leave,c=pn(l?(s.end-n)/.57:1-(s.at-n)/.57,0,1),h=c*(r.length-1),d=Math.min(r.length-2,Math.floor(h)),f=r[d].clone().lerp(r[d+1],h-d),u=r[Math.min(r.length-1,d+3)].clone().sub(r[Math.max(0,d-2)]),m=Math.atan2(u.x,u.z),x=(l?-1:1)*.112*(1-Ke(c,.69,.9));f.x+=Math.cos(m)*x,f.z-=Math.sin(m)*x;let g=qt([f.x,f.z],o);f.y=Xt(f.x,f.z)-.067*Ke(g,.17,.66),t.position.copy(f);let p=m+(l?Math.PI:0),y=Math.atan2(Math.sin(p-a),Math.cos(p-a));t.rotation.y=a+y*(1-Ke(c,.87,1)),t.rotation.x=(l?1:-1)*Math.atan2(u.y,Math.hypot(u.x,u.z))*(1-Ke(c,.88,1))}}function Xo(){U1(),vp(M.people.length),Ao.forEach((n,t)=>{let e=M.people[t];if(n.visible=M.phase!=="build"&&!!e?.trip&&!e.finished&&!e.sleep,!n.visible)return;let i=e.trip[e.edge],s=Fo(e);n.position.copy(Xe(s,.107)),M.works[i.id].k==="bridge"&&(n.position.y=Xt(...i.a)*(1-e.f)+Xt(...i.b)*e.f+.2);let r=e.returning?-1:1;n.rotation.y=Math.atan2(i.b[0]-i.a[0],i.b[1]-i.a[1])+(r<0?Math.PI:0);let o=e.visit,a=o&&M.works[o.id],l=o&&["inside","queue","stay"].includes(o.stage),c=l&&a.k==="hut"&&o.stage==="inside";o&&(n.rotation.y=c?(o.slot%2?-1:1)*Math.PI/2:l?Math.PI:o.yaw||0);let h=l||e.rest>0?0:Math.sin((o?o.walk:e.f*qt(i.a,i.b))*65)*.48;for(let{arm:u,leg:m,side:x}of n.userData.limbs)m.rotation.x=c?-1.34:h*x,u.rotation.x=c?-.76:l&&a.k==="tap"?-1.2:-h*x-.13;let d=pn(ae/10,.56,1.18)*(e.family?.94:1);if(n.scale.setScalar(d),M.works[i.id].k==="path"&&(n.position.y=Xt(...s)+.033),o){let u=a.pts[0],m=Xt(...u),x=qt(s,u);n.position.y=Xt(...s)+.047,["center","parking","bus"].includes(a.k)&&x<(a.r||.8)?n.position.y=m+.1:x<(a.k==="lodge"?.32:a.k==="tap"?.15:.24)&&(n.position.y=m+.097),c&&(n.position.y=m+.166-.054*d),(o.stage==="stay"||o.stage==="inside"&&["center","lodge"].includes(a.k))&&(n.visible=!1)}n.position.y+=Math.abs(h)*.009*d})}function Np(n,t=!1){let e={d:1/0};return M.works.forEach((i,s)=>{if(!ge(i.k)||!t&&i.closed)return;let r=le(n,i.pts);r.d<e.d&&(e={...r,id:s,o:i})}),e}var Kn=[];function N1(){let n=Nn(Kn),t=[],e=[];for(let o=0;o<n.length;o++){let a=n[o],l=n[Math.min(o+1,n.length-1)].clone().sub(n[Math.max(o-1,0)]),c=new Mt(l.z,0,-l.x).normalize();for(let d of[-.255,.255]){let f=a.clone().addScaledVector(c,d);f.y=Xt(f.x,f.z)+.017,t.push(f)}let h=o*2;o&&e.push(h-2,h-1,h,h,h-1,h+1),o%5===1&&o>10&&Math.abs(a.x-Ln[0])>.26&&we(Re,a.clone().add(new Mt(0,.024,0)),.018,.007,.128,16767360,Math.atan2(l.x,l.z))}let i=new jt().setFromPoints(t);i.setIndex(e),me(Re,i,6843500,new Mt,!0).material.side=He;let[s,r]=Vi(Ln).q;for(let o=-3;o<=3;o++)we(Re,Xe([s,r+o*.065],.03),.28,.01,.033,16775916);for(let o of[s-.3,s+.3])we(Re,Xe([o,r-.3],.154),.022,.299,.022,3623756),we(Re,Xe([o,r-.3],.31),.079,.066,.079,16766063)}var Fs={broad:["\u95CA\u8449\u6A39",38],fir:["\u91DD\u8449\u6A39",42],maple:["\u6953\u6A39",62],cherry:["\u6AFB\u82B1",75],bloom:["\u82B1\u53E2",15],reed:["\u8292\u8349",10],erase:["\u79FB\u9664\u7A2E\u690D",5]},Oo=new Ze;ze.add(Oo);var Fp="broad";function li(){return Fp}O("spread").oninput=dn;function Hl(n){return Un(...n)>17.7||fi(...n,.1)>0||Hi(n)||le(n,Kn).d<.38||kl(Math.round((n[1]+8)*Tt)*(Qe+1)+Math.round((n[0]+2)*Tt))>1?!1:!M.works.some(t=>(ge(t.k)||se(t.k)||t.k==="river")&&le(n,t.pts).d<(t.r||.17)+.095)}function F1(n){let t=li(),e=+O("spread").value*.1,i=[],s=[];for(let[r,o]of n){if(t==="erase"){let c=M.garden.filter(h=>qt(h.p,[r,o])<=Math.max(.17,e)).sort((h,d)=>qt(h.p,[r,o])-qt(d.p,[r,o]));for(let h of e?c:c.slice(0,1))s.includes(h)||s.push(h);continue}let a=t==="bloom"||t==="reed",l=1+Math.round(e*e*(a?56:23));for(let c=0;c<l;c++){let h=c*2.39996,d=e*Math.sqrt(c/l),f=[r+d*Math.cos(h),o+d*Math.sin(h)];!Hl(f)||M.garden.some(u=>qt(u.p,f)<.135)||i.some(u=>qt(u.p,f)<(a?.112:.245))||i.push({p:f,kind:t})}}return{items:i,removed:s,cost:(i.length+s.length)*Fs[t][1]}}function Mu(n,t,e=!1){let i=new Map;function s(r,o,a,l,c,h,d,f,u,m,x=!1){i.has(r)||i.set(r,{g:o(),vertex:x,list:[]}),i.get(r).list.push({p:l.clone().add(new Mt(c,h,d)),w:f,h:u,d:m,c:a})}for(let{p:r,kind:o}of n){let a=Xe(r),l=.94+Ni(r[0]*7,r[1]*7)*.18;if(e){s("remove",()=>new Rs(.16,8,6),16733491,a,0,.15,0,1,1,1);continue}if(o==="bloom"||o==="reed"){for(let d=0;d<5;d++)s(o,()=>Iu(o==="bloom"?16744615:16773038),16777215,a,Math.sin(d*2.4)*.07,0,Math.cos(d*2.4)*.085,l,o==="reed"?1.55:.92,l,!0);continue}let c=o==="broad"?["wide","wind","round","tall"][Math.abs(Math.floor(r[0]*34+r[1]*17))%4]:o,h=o==="cherry"?16758992:o==="maple"?13653034:o==="fir"?3376731:6595393;s("trunk",()=>new bn(.016,.031,.235,7),7554602,a,0,.11*l,0,l,l,l),s((o==="fir"?"pine":"canopy")+c,()=>Au(c),h,a,0,0,0,l*1.22,l*1.26,l*1.22,!0)}for(let[r,{g:o,list:a,vertex:l}]of i){let c=new As(o,new Rn({vertexColors:l,flatShading:!0,side:He,transparent:t===je,opacity:t===je?.7:1}),a.length);a.forEach(({p:h,w:d,h:f,d:u,c:m},x)=>{c.setMatrixAt(x,new Ht().makeRotationY(h.x*13+h.z*8).scale(new Mt(d,f,u)).setPosition(h)),c.setColorAt(x,new dt(m))}),c.userData.kind=r,c.castShadow=c.receiveShadow=t===Oo,t.add(c)}}function Op(){Bl(Oo),Mu(M.garden,Oo),_1(),Tn.shadowMap.needsUpdate=!0}var qo=n=>["hut","shop","tap","lodge"].includes(n);function kp(n,t){let e,i=(n==="lodge"?.61:n==="tap"?.24:.4)/2+.54;for(let s of M.works){if(!ge(s.k)||s.closed||s.k==="bridge")continue;let r=le(t,s.pts);if(!(r.d>i||r.d>=(e?.d??1/0))){if(r.d<.001)return t;Nn([t,r.q]).some(o=>Hi([o.x,o.z])||le([o.x,o.z],Kn).d<.28)||M.works.some(o=>se(o.k)&&qt(o.pts[0],t)>.001&&le(o.pts[0],[t,r.q]).d<(o.r||.32)*.7)||(e=r)}}return e?.q}function hs(n){return qo(n.k)?n.entry?bo.some(t=>Number.isFinite(t.cost)&&t.links.some(e=>{let i=M.works[e.id];return ge(i.k)&&!i.closed&&le(n.entry,[t.p,e.n.p]).d<.01&&le(n.entry,i.pts).d<.01})):!1:!0}function O1(){for(let n of M.works)if(qo(n.k)){let t=kp(n.k,n.pts[0]);t?n.entry=t:delete n.entry}}var un=n=>n==="parking"||n==="bus",Fi=n=>n.spaces||12,Gu=n=>n*.0985+.3,Cl=n=>n.k==="parking"?Fi(n)*2:24;function Vi(n){let t=le(n,Vo.slice(1));return{...t,i:t.i+1}}function qs(n,t){let[e,i]=t,s=n==="parking"?Gu(+O("lotSize").value):n==="bus"?1.14:n==="lodge"?.61:n==="tap"?.24:.4,r=Math.floor((e-s/2-.025)*Tt),o=Math.ceil((e+s/2+.025)*Tt),a=Math.floor((i-(un(n)?.52:s*.425))*Tt),l=Math.ceil((i+(un(n)?.52:s*.47+.038))*Tt),c=[[r,a],[o,a],[o,l],[r,l]].map(([p,y])=>[p/Tt,y/Tt]),h=[];for(let p=r;p<=o;p++)for(let y=a;y<=l;y++)h.push([p/Tt,y/Tt]);let d=h.map(p=>Xt(...p)),f=Math.max(...d)-Math.min(...d),u=(o-r)*(l-a)/(Tt*Tt),m=Math.ceil(820*u+f*1200),x={get q(){return kp(n,t)}},g="";return h.some(p=>Un(...p)>di-.24)?g="\u57FA\u5730\u8D85\u51FA\u5730\u5716\u908A\u754C":h.some(p=>fi(...p,.075)>0)?g="\u57FA\u5730\u78B0\u5230\u5929\u7136\u6C34\u57DF\uFF0C\u8ACB\u5F80\u5CB8\u4E0A\u79FB":h.some(p=>le(p,Kn).d<.34)?g="\u5730\u57FA\u78B0\u5230\u806F\u5916\u9053\u8DEF":M.works.some(p=>se(p.k)&&h.some(y=>qt(y,p.pts[0])<(p.r||.32)+.09))?g="\u5730\u57FA\u8207\u5176\u4ED6\u5EFA\u7BC9\u91CD\u758A":M.works.some(p=>ge(p.k)&&$f(p.pts,c,mu(p)))?g="\u57FA\u5730\u8207\u6B65\u9053\u91CD\u758A\uFF0C\u8ACB\u5F80\u8DEF\u65C1\u79FB":M.works.some(p=>p.k==="river"&&$f(p.pts,c,mu(p)))?g="\u57FA\u5730\u78B0\u5230\u4EBA\u5DE5\u6CB3\u9053\uFF0C\u8ACB\u5F80\u5CB8\u4E0A\u79FB":un(n)&&Vi(t).d>1.85?g="\u8ACB\u79FB\u81F3\u767B\u5C71\u53E3\u806F\u5916\u9053\u8DEF\u65C1":un(n)&&M.works.some(p=>se(p.k)&&le(p.pts[0],[t,Vi(t).q]).d<(p.r||.32)+.08)?g="\u51FA\u5165\u53E3\u53D7\u963B\uFF0C\u8ACB\u79FB\u81F3\u9053\u8DEF\u65C1\u7A7A\u5730":un(n)&&Nn([t,Vi(t).q]).some(p=>Hi([p.x,p.z]))?g="\u8ECA\u9053\u7121\u6CD5\u8DE8\u6C34":f>.32&&(g="\u5761\u9762\u843D\u5DEE\u904E\u5927\uFF0C\u8ACB\u5148\u5206\u5340\u6574\u5730"),{x0:r,x1:o,z0:a,z1:l,corners:c,samples:h,delta:f,reason:g,cost:m,center:x,flat:f<1e-5}}function Bp(n){let t=[];for(let e=0;e<4;e++){let i=n.corners[e],s=n.corners[(e+1)%4];t.push(...Nn([i,s]).map(r=>r.add(new Mt(0,.052,0))))}return t}O("levelSite").onclick=()=>{if(M.phase!=="build"||!se(lt)||!Nt.length)return;let n=Nt[0],t=qs(lt,n);t.reason||t.flat||M.cash<t.cost||(M.works.push({k:"flat",pts:[n],level:Xt(...n),r:.12,pad:[t.x0,t.x1,t.z0,t.z1],cost:t.cost}),M.spent+=t.cost,M.cash-=t.cost,Wu(),dn(),hi(),gn(),Ut||Zt("\u57FA\u5730\u5DF2\u6574\u5E73\uFF0C\u8ACB\u78BA\u8A8D\u5EFA\u7BC9\u65BD\u5DE5\u3002"))};function zp(){let n=lt,t=Nt,e=+O("size").value/10,i=+O("depth").value/1e3,s={k:n,pts:t,cost:ie[n][1]},r=ie[n][2];if(Ut="",n==="parking"&&(s.spaces=+O("lotSize").value,s.cost=s.spaces*600),n==="path"&&(s.paving=wl),n==="plant"&&t.length){Object.assign(s,F1(t));let h=s.items.length+s.removed.length;return r=Fs[li()][0]+"\u3000"+h+" \u682A",h?s.cost>M.cash&&(Ut="\u8CC7\u91D1\u4E0D\u8DB3"):Ut=li()==="erase"?"\u7BC4\u570D\u5167\u7121\u5DF2\u7A2E\u690D\u7269":"\u8ACB\u907F\u958B\u6C34\u57DF\u3001\u9661\u5761\u3001\u9053\u8DEF\u6216\u5DF2\u7A2E\u690D\u5340",{o:s,message:r}}if(!t.length)return Ut="\u8ACB\u5148\u9EDE\u9078\u4F4D\u7F6E",n==="plant"&&(r=Fs[li()][0]+"\u3000"+fe(Fs[li()][1])+"\uFF0F\u682A \xB7 \u9EDE\u9078\u5730\u9762"),un(n)?r=fe(s.cost)+" \xB7 \u6BCF\u65E5\u6700\u591A "+Cl(s)+" \u4EBA<br>\u9EDE\u9078\u767B\u5C71\u53E3\u806F\u5916\u9053\u8DEF\u65C1\u7A7A\u5730"+(n==="bus"?" \xB7 4 \u73ED \xD7 6 \u4EBA":" \xB7 \u6BCF\u683C 2 \u4EBA"):se(n)&&(r="\u6BCF\u683C 100 m \xB7 \u53EF\u5148\u84CB\u518D\u63A5\u6B65\u9053<br>\u7DA0\u9EDE\u53EF\u84CB\uFF0C\u9EC3\u9EDE\u5148\u6574\u5E73\uFF0C\u7D05\u9EDE\u4E0D\u53EF\u7528\u3002"),{o:s,message:r};let{path:o,km:a,rise:l,grade:c}=Bi(s);if(Uo(n)){if(Object.assign(s,{r:e,depth:i,level:Xt(...t[0])}),n==="flat"){let d=a1(s);return r="\u6574\u5E73 "+(s.cells.length/(Tt*Tt)).toFixed(2)+" km\xB2\u3000\u57FA\u6E96 "+Math.round(s.level*1e3)+" m",d&&(r+="<br>\u5DF2\u7565\u904E "+d+" \u500B\u53D7\u4FDD\u8B77\u5730\u5F62\u9EDE"),s.trim&&(r+='<br><b class="cutWarning">\u7D05\u8272\u6B65\u9053\u5C07\u79FB\u9664 '+Math.round(s.trim.km*1e3)+" m\uFF0C\u53EF\u80FD\u4E2D\u65B7\u901A\u884C</b>"),!s.cells.length&&!s.trim?Ut=d?"\u6C92\u6709\u53EF\u6574\u5E73\u7684\u5340\u57DF\uFF0C\u8ACB\u79FB\u81F3\u7A7A\u5730":"\u6B64\u8655\u5DF2\u5E73\u6574":s.cost>M.cash&&(Ut="\u8CC7\u91D1\u4E0D\u8DB3"),{o:s,message:r}}if(n==="river"&&t.length<2)return Ut="\u8ACB\u9078\u6CB3\u9053\u7D42\u9EDE",{o:s,message:"\u8D77\u9EDE \xB7 "+(Sl(t[0],0)?.name||"\u5730\u9762")};let h=n==="river"?o.map(d=>[d.x,d.z]):t;h.some(d=>le(d,Kn).d<e+.26)?Ut="\u8ACB\u907F\u958B\u806F\u5916\u9053\u8DEF":h.some(d=>Un(...d)>di-e-.25)?Ut="\u5DE5\u7A0B\u8D85\u51FA\u5730\u57FA\u7BC4\u570D":h.some(d=>fi(...d,e)>0&&n!=="river")?Ut="\u8ACB\u907F\u958B\u5929\u7136\u6C34\u57DF":h.some(d=>M.works.some(f=>(ge(f.k)||se(f.k)||f.k==="river"&&n!=="river")&&le(d,f.pts).d<e+(f.k==="river"?f.r*.52:f.r||.13)))?Ut=n==="river"?"\u8ACB\u907F\u958B\u6B65\u9053\u3001\u5EFA\u7BC9\u8207\u6A4B\u53F0":"\u8ACB\u907F\u958B\u65E2\u6709\u6B65\u9053\u3001\u6C34\u9053\u8207\u8A2D\u65BD":n==="cut"&&t.every(d=>Xt(...d)<.087)&&(Ut="\u5DF2\u9054\u6700\u4F4E\u9AD8\u5EA6"),n==="river"&&!Ut&&(Ut=u1(s,o)),s.cost=Math.round(ie[n][1]*(n==="river"?Math.max(.1,a)*2*e:t.length*Math.PI*e*e)*(n==="flat"?1:i/.08)),r=n==="river"?"\u6CB3\u9053 "+a.toFixed(2)+" km<br>"+t.map(d=>Sl(d,0)?.name||"\u5730\u9762").join(" \u2192 "):"\u5DE5\u4F5C\u5340 "+t.length+" \u8655\u3000\u57FA\u6E96 "+Math.round(s.level*1e3)+" m"}else if(ge(n)){if(t.length<2?Ut="\u8ACB\u9EDE\u4E0B\u4E00\u9EDE":n==="bridge"?t.some(Hi)?Ut="\u6A4B\u53F0\u9808\u4F4D\u65BC\u4E7E\u5730":o.some(h=>h.y<Xt(h.x,h.z)+.02)?Ut="\u6A4B\u9762\u78B0\u5230\u5C71\u5761\uFF0C\u8ACB\u6539\u9078\u6A4B\u53F0":o.some(h=>h.y<fi(h.x,h.z)+.02)&&(Ut="\u6A4B\u9762\u4F4E\u65BC\u6E56\u9762"):o.some(h=>Hi([h.x,h.z]))&&(Ut="\u8DE8\u6C34\u8ACB\u6539\u7528\u6A4B\u6881"),!Ut&&c>ie[n][3]&&(Ut="\u904E\u9661\uFF0C\u4E0A\u9650 "+Math.round(ie[n][3]*100)+"%\uFF0C\u8ACB\u7E5E\u5761\u6216\u63DB\u5DE5\u6CD5"),s.cost=Math.ceil(a*(n==="path"?zl[wl][1]:ie[n][1])+l*550),r=t.length+" \u9EDE \xB7 "+a.toFixed(2)+" km\u3000\u722C\u5347 "+Math.round(l*1e3)+" m<br>\u6700\u5927\u5761\u5EA6 "+Math.round(c*100)+"%",o.length>1){let h=Math.min(...o.map(f=>f.y)),d=Math.max(...o.map(f=>f.y));r+='<svg viewBox="0 0 220 46"><polyline fill="none" stroke="#fada8d" stroke-width="2" points="'+o.map((f,u)=>[u*220/(o.length-1),43-40*(f.y-h)/Math.max(.03,d-h)].join(",")).join(" ")+'"/></svg>'}}else if(se(n)){let h=qs(n,t[0]);r=h.x1-h.x0+" \xD7 "+(h.z1-h.z0)+" \u683C \xB7 \u9AD8\u4F4E\u5DEE "+(h.delta*1e3).toFixed(1)+" m\u3000"+(h.flat?"\u5DF2\u5E73\u6574":"\u672A\u6574\u5E73"),Ut=h.reason||(h.flat?"":"\u8ACB\u5148\u6574\u5E73\u57FA\u5730\uFF0C\u518D\u78BA\u8A8D\u5EFA\u7BC9\u65BD\u5DE5\u3002"),s.r=n==="lodge"?.45:n==="tap"?.23:.34,un(n)?(s.r=Math.hypot(n==="parking"?Gu(s.spaces)/2:.57,.52),r+="<br>\u6BCF\u65E5\u6700\u591A\u63A5\u9001 "+Cl(s)+" \u4EBA"):h.center.q?s.entry=h.center.q:r+="<br>\u53EF\u5148\u84CB\uFF0C\u63A5\u901A\u6B65\u9053\u5F8C\u958B\u59CB\u670D\u52D9",n==="shop"&&(s.stock=20)}else if(n==="close"){let h=M.works[kr];!h||!ge(h.k)?Ut="\u8ACB\u9078\u64C7\u8DEF\u7DDA":(r=(h.closed?"\u91CD\u65B0\u958B\u653E":"\u5C01\u9589")+ie[h.k][0],!h.closed&&M.people.some(d=>!d.finished&&d.trip?.some(f=>f.id===kr))&&(Ut="\u4ECD\u6709\u65C5\u5BA2\u4F7F\u7528\u6B64\u884C\u7A0B\uFF0C\u8ACB\u5F85\u5176\u8FD4\u7A0B"))}if((ge(n)||n==="river")&&o.some(h=>Un(h.x,h.z)>di-.15)&&(Ut="\u9078\u7DDA\u8D85\u51FA\u5730\u57FA\u908A\u754C"),ge(n)&&t.length>1&&M.works.some(h=>ge(h.k)&&o.every(d=>le([d.x,d.z],h.pts).d<.01))&&(Ut="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5"),ge(n)&&o.slice(3,-3).some(h=>M.works.some(d=>se(d.k)&&qt(d.pts[0],[h.x,h.z])<(d.r||.25)*.7&&!t.some(f=>qt(f,d.pts[0])<.001)))&&(Ut="\u8ACB\u7E5E\u958B\u5EFA\u7BC9\u57FA\u5EA7"),ge(n)&&o.some(h=>le([h.x,h.z],Kn).d<.28)&&(Ut="\u8ACB\u907F\u958B\u806F\u5916\u9053\u8DEF"),!Ut&&(ge(n)||se(n)||n==="river")){let h=M.garden.filter(d=>le(d.p,t).d<(s.r||.17)+.095);h.length&&(r+="<br>\u65BD\u5DE5\u6703\u79FB\u9664 "+h.length+" \u682A\u690D\u7269")}return!Ut&&s.cost>M.cash&&s.cost>0&&(Ut="\u8CC7\u91D1\u4E0D\u8DB3"),{o:s,message:r}}function Zt(n){n&&O("drawer").hidden&&Gr(!1),O("notice").textContent=n}function dn(){if(O("levelSite").hidden=!0,Xs.hidden=!0,Yn(),Bl(je),O("gardenPanel").hidden=lt!=="plant",O("radiusText").textContent=+O("spread").value?"\u534A\u5F91 "+ +O("spread").value*100+" m":"\u55AE\u682A\u7A2E\u690D",Gl.hidden=lt!=="parking",O("surfaceType").hidden=lt!=="path",O("brush").hidden=!Uo(lt),O("edit").hidden=lt==="look",O("sizeText").textContent="\u534A\u5F91 "+ +O("size").value*100+" m",O("depthText").textContent=(lt==="fill"?"\u586B\u9AD8 ":"\u4E0B\u6316 ")+O("depth").value+" m",O("depthText").hidden=O("depth").hidden=lt==="flat",lt==="look"){O("details").innerHTML=M.phase==="build"?"<b>"+gi.name+"\u3000\u5C71\u57DF\u5BEC\u7D04 35 km</b><br>\u9589\u5712\u65BD\u5DE5\u4E2D\uFF0C\u6642\u9593\u66AB\u505C\u3002\u9078\u64C7\u5DE5\u5177\u5F8C\u9EDE\u9078\u5730\u9762\uFF0C\u78BA\u8A8D\u624D\u6263\u6B3E\u3002":M.phase==="closing"?"\u5DF2\u505C\u6B62\u5165\u5712\uFF0C\u6B63\u5728\u52A0\u901F\u8FD4\u7A0B\u3002\u5168\u54E1\u96E2\u5712\u5F8C\u81EA\u52D5\u7D50\u7B97\u4E26\u958B\u653E\u6574\u4FEE\u3002":"\u9EDE\u9078\u767B\u5C71\u5BA2\u67E5\u770B\u884C\u7A0B\u3002\u505C\u6B62\u5165\u5712\u5F8C\uFF0C\u5F85\u5168\u54E1\u8FD4\u7A0B\u5373\u53EF\u65BD\u5DE5\u3002";return}let{o:n,message:t}=zp();if(jy=n,O("details").innerHTML="<b>"+ie[lt][0]+"\u3000"+(Nt.length?fe(n.cost):"")+"</b><br>"+t,O("build").disabled=!!Ut,O("build").lastChild.textContent=n.trim?"\u62C6\u8DEF\u6574\u5E73":"\u78BA\u8A8D\u65BD\u5DE5",Zt(Nt.length?Ut||(matchMedia("(pointer:coarse)").matches?"\u53EF\u7E7C\u7E8C\u8F15\u9EDE\u9078\u4F4D\uFF0C\u6216\u9EDE\u300C\u78BA\u8A8D\u65BD\u5DE5\u300D\u3002":"\u53EF\u7E7C\u7E8C\u9078\u9EDE\uFF0C\u6216\u6309 Enter \u78BA\u8A8D\u65BD\u5DE5\u3002"):""),!!Nt.length){if(lt==="flat"){l1(n);return}if(lt==="plant"){Mu(n.items,je),Mu(n.removed,je,!0);return}if(se(lt)){let e=qs(lt,Nt[0]);e.reason&&Yp()&&(Xs.hidden=!1),!e.flat&&!e.reason&&(O("levelSite").hidden=!1,O("levelSite").textContent="\u6574\u5E73\u57FA\u5730\u3000"+fe(e.cost),O("levelSite").disabled=e.cost>M.cash,e.cost>M.cash&&Zt("\u6574\u5E73\u8CBB\u7528\u8D85\u904E\u9918\u984D")),Ut||gu(n,je);let i=new Ar(new jt().setFromPoints(Bp(e)),new os({depthTest:!1,color:e.reason?16733491:e.flat?2686873:16761413}));i.renderOrder=33,je.add(i);return}lt!=="close"&&gu(n,je);for(let e of Nt)me(je,new Rs(pn(ae*.003,.04,.16),8,6),Ut?16010048:16766292,Xe(e,.107),!0)}}for(let[n,[t,e]]of Object.entries(zl)){let i=document.createElement("button");i.id=n,i.textContent=t,i.title=e+" \u5143\uFF0F\u516C\u91CC",i.classList.toggle("active",wl===n),i.onclick=()=>{wl=n;for(let s of O("surfaceType").children)s.classList.toggle("active",s===i);dn()},O("surfaceType").append(i)}function Vs(n){if(!(M.phase!=="build"&&n!=="look")){us=-1,lt=n,Nt=[],kr=ci=-1,Zt(""),O("look").classList.toggle("active",n==="look");for(let t of O("tools").children){let e="";for(let i of t.querySelectorAll(".toolGrid button")){let s=i.dataset.kind?n==="plant"&&i.dataset.kind===li():i.id===n;i.classList.toggle("active",s),i.setAttribute("aria-pressed",String(s)),s&&(e=n==="plant"?Fs[li()][0]:ie[n][0])}t.classList.toggle("selected",!!e),t.querySelector("small").textContent=e}dn()}}for(let[n,t,e,i]of[["terrain","\u5730\u5F62",["cut","fill","flat","river"],"brush"],["trails","\u92EA\u8A2D",["path","stone","ladder","board","bridge","close"],"surfaceType"],["service","\u670D\u52D9",["hut","shop","tap","lodge","parking","bus"]],["plants","\u7A2E\u690D",Object.keys(Fs),"gardenPanel"]]){let s=document.createElement("details"),r=document.createElement("summary");s.className="toolCard",s.open=n==="trails",s.id=n+"Card",r.id=(n==="plants"?"plant":e[0])+"Heading";let o=document.createElement("img");o.src="./images/card-"+n+".png",o.alt="";let a=document.createElement("span");a.textContent=t,r.append(o,a,document.createElement("small"));let l=document.createElement("div");l.className="toolGrid",s.append(r,l),O("tools").append(s),i&&s.append(O(i));for(let c of e){let h=document.createElement("button");if(n==="plants"){h.id=c==="broad"?"plant":c,h.dataset.kind=c;let[d,f]=Fs[c];h.title=d+"\u3000"+fe(f)+"\uFF0F\u682A",h.setAttribute("aria-label",h.title);let u=document.createElement("span"),m=document.createElement("small");u.textContent=d,m.textContent=fe(f)+"/\u682A",h.append(u,m),h.onclick=()=>{lt==="plant"&&li()===c&&Nt.length||(Fp=c,Vs("plant"))}}else h.id=c,h.textContent=ie[c][0],h.title=ie[c][2],ge(c)&&h.style.setProperty("--mark",ie[c][4]),h.onclick=()=>{lt!==c||!Nt.length?Vs(c):Zt(Ut||"\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF0C\u53EF\u7E7C\u7E8C\u9078\u9EDE\u6216\u78BA\u8A8D\u65BD\u5DE5\u3002")};l.append(h)}}var Gl=document.createElement("label");Gl.id="parkingOptions";Gl.innerHTML='\u505C\u8ECA\u898F\u6A21 <select id="lotSize" aria-label="\u505C\u8ECA\u4F4D\u6578\u91CF"><option value="4">4 \u683C \xB7 8 \u4EBA</option><option value="8">8 \u683C \xB7 16 \u4EBA</option><option value="12">12 \u683C \xB7 24 \u4EBA</option></select>';O("serviceCard").append(Gl);O("lotSize").onchange=()=>{Dl="",dn()};O("look").onclick=()=>Vs("look");var k1={cut:"M19 3l2 2-3 3-2-2zM17 7l-7 7M4 12l8 8q-10 3-8-8zM6 14l3-3 5 5-3 3",fill:"M2 19l6-9 5 6 3-3 6 6zM17 3v7m-3-3 3-4 3 4",flat:"M2 18h20M4 13h16M8 3v7L5 7m3 3 3-3M16 3v7l-3-3m3 3 3-3",river:"M6 2q12 4 2 10T6 22M14 2q12 4 2 10t-2 10M4 5h2M18 19h3",path:"M7 3h7q9 2 0 7T16 21H4q-3-6 5-10t-2-8z",stone:"M2 20v-4h5v-4h5V8h5V4h5v16zM8 16h13m-8-4h8m-3-4h3",ladder:"M5 21 10 3m4 18 5-18M9 6h9M8 10h9M7 14h9M6 18h9",board:"M2 20 8 5h8l6 15zM4 16h16M6 12h12M7 8h10M3 10v7m18-7v7",bridge:"M2 16h20M5 20V4m14 16V4M2 12l3-6q7 11 14 0l3 6M9 10v6m6-6v6",close:"M2 7h20v8H2zM5 15v5m14-5v5M3 14l5-7m1 8 6-8m0 8 6-8",parking:"M3 3h18v18H3zM9 17V7h4a3 3 0 0 1 0 6H9",bus:"M5 17h14V5Q12 1 5 5zM5 11h14M8 14h1m6 0h1M7 17v3m10-3v3",hut:"M2 10q7-2 10-7 3 5 10 7H2zM5 11v9m14-9v9M2 20h20M8 15h8m-4 0v5",shop:"M3 10l2-6h14l2 6q-2 4-5 0-4 4-8 0-3 4-5 0zM5 13v7h14v-7M9 20v-5h4v5M9 4l-1 6m7-6 1 6",tap:"M2 10h6V7h7v3q7 0 6 6h-5v-2H2zM11 3v4M7 3h8M19 19v2",lodge:"M2 11 12 3l10 8M5 10v11h14V10M9 21v-7h6v7M16 6V3h3v6",plant:"M12 22v-8M8 15a5 5 0 0 1-2-9 6 6 0 0 1 12 0 5 5 0 0 1-2 9H8M9 10l3 4 4-5",fir:"M12 2 6 9h3l-5 6h4l-5 4h18l-5-4h4l-5-6h3zM12 19v3",maple:"M12 22v-7m0 3-7 1 1-3-4-5 4 1 1-4 3 3-1-6 3-3 3 3-1 6 3-3 1 4 4-1-4 5 1 3z",cherry:"M12 8C6 0 3 8 7 10c-8 1-4 9 2 5-2 8 8 8 6 0 6 4 10-4 2-5 4-2 1-10-5-2zM10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0",bloom:"M12 22V12M9 7a3 3 0 1 1 6 0c6-1 5 6 0 4-1 5-5 5-6 0-5 2-6-5 0-4M12 20q-7 0-8-5 5 0 8 5 3-5 8-5-1 5-8 5",reed:"M7 22 5 10m7 12V8m5 14 2-11M5 11Q1 8 4 4q4 3 1 7M12 9q-3-4 0-7 3 3 0 7m7 3q-2-5 2-7 2 5-2 7M11 22l-3-7m5 7 3-6",erase:"M3 20h18M8 20l-5-5L15 3l6 6-11 11M8 10l6 6",look:"M2 12Q12-3 22 12 12 27 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",dirt:"M2 17q5-5 10-2t10-1M4 11l5-4m7 4 3-3M3 20h18",gravel:"M3 7l3-3 4 3-2 4H4zM13 8l5-3 3 6-5 2zM4 17l6-3 3 5-7 1zM16 18l3-2 2 3-4 2z",concrete:"M3 5h18v14H3zM3 12h18M9 5v7m6 0v7",base:"M12 22s8-8 8-13A8 8 0 1 0 4 9q0 5 8 13zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",undo:"M9 5l-6 6 6 6M3 11h11q7 0 7 8",clear:"M4 4l16 16M20 4 4 20",build:"M3 12l6 6L21 5",fold:"M15 5l-7 7 7 7"};for(let[n,t]of Object.entries(k1)){let e=O(n),i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true"),i.classList.add("glyph");let s=document.createElementNS(i.namespaceURI,"path");s.setAttribute("d",t),i.append(s),e.prepend(i)}function Gr(n){O("drawer").hidden=n,O("base").hidden=n,O("look").hidden=n,O("fold").setAttribute("aria-expanded",String(!n)),O("fold").title=n?"\u5C55\u958B\u5DE5\u5177":"\u6536\u8D77\u5DE5\u5177",O("fold").setAttribute("aria-label",O("fold").title),O("panel").classList.toggle("folded",n),O("panel").scrollTop=0,Yn()}O("fold").onclick=()=>Gr(!O("drawer").hidden);O("panelTitle").onclick=()=>O("fold").click();function Wu(){O1(),Bl(Re),h1(),Kn.length&&N1();for(let n of M.works){let t=Re.children.length;if(gu(n,Re),un(n.k)){let e=n.pts[0],i=Vi(e).q,s=Nn([e,i]);for(let r=1;r<s.length;r++){let o=s[r],a=s[r-1];we(Re,o.clone().add(new Mt(0,.014,0)),.32,.012,.066,6843500,Math.atan2(o.x-a.x,o.z-a.z))}}(se(n.k)||ge(n.k))&&Ns(Re,t);for(let e=t;e<Re.children.length;e++)Re.children[e].userData.work=n}Up=Re.children.filter(n=>n.userData.vehicle),M.garden=M.garden.filter(n=>Hl(n.p)),Op(),v1(),f1(),Xo(),Fn()}O("build").onclick=()=>{if(M.phase!=="build")return;let{o:n}=zp();if(Ut){dn();return}lt==="plant"?M.garden=M.garden.filter(t=>!n.removed.includes(t)).concat(n.items):n.trim?(M.works=n.trim.after,delete n.trim,n.cells.length&&M.works.push(n)):lt==="close"?M.works[kr].closed=!M.works[kr].closed:M.works.push(n),M.cash-=n.cost,M.spent+=n.cost,lt==="plant"?Op():Wu(),Vs(lt),Zt("\u5DF2\u5B8C\u6210\u5DE5\u7A0B\u3000"+fe(n.cost)+(qo(n.k)&&!hs(n)?" \xB7 \u5F85\u63A5\u901A\uFF0C\u8ACB\u92EA\u6B65\u9053\u9023\u81F3\u767B\u5C71\u53E3":"")),hi(),gn()};O("undo").onclick=()=>{Nt.pop(),dn()};O("clear").onclick=()=>Vs(lt);O("size").oninput=O("depth").oninput=dn;O("base").onclick=Jp;O("pause").onclick=()=>{Jn=!Jn,O("pause").textContent=Jn?"\u7E7C\u7E8C":"\u66AB\u505C"};O("speed").onclick=()=>{ai=ai===1?3:ai===3?8:1,O("speed").textContent=ai+"\xD7"};O("report").onclick=()=>{O("weatherPanel").hidden=!0,O("stats").hidden=!O("stats").hidden,hi()};var Hs={easy:["\u7C21\u55AE",8e4,"\u5169\u689D\u5B8C\u6574\u6B65\u9053\u3001\u904A\u5BA2\u4E2D\u5FC3\u3001\u505C\u8ECA\u5834\u3001\u516C\u8ECA\u7AD9\u3001\u6DBC\u4EAD\u3001\u98F2\u6C34\u7AD9\u3001\u8CA9\u8CE3\u90E8\u3001\u5C71\u838A"],normal:["\u666E\u901A",5e4,"\u4E00\u689D\u6CE5\u571F\u6B65\u9053\u3001\u904A\u5BA2\u4E2D\u5FC3\u3001\u505C\u8ECA\u5834\u3001\u516C\u8ECA\u7AD9\u3001\u6DBC\u4EAD\u3001\u98F2\u6C34\u7AD9"],showcase:["\u5C55\u793A",12e4,"\u7D04 70% \u5340\u57DF\u53EF\u5230\u9054\u6B65\u9053 \xB7 \u4E09\u6E56\u3001\u5C71\u7A1C\u8207\u5169\u5EA7\u6A4B\u6881\u3002\u7368\u7ACB\u958B\u5712\u9AD4\u9A57\u3002"],hard:["\u56F0\u96E3",25e3,"\u50C5\u6709\u904A\u5BA2\u4E2D\u5FC3\uFF0C\u9808\u92EA\u6B65\u9053\u4E26\u5EFA\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u7AD9\u724C"]},Rl=No+".resume",Il=No+".previous",Vp=()=>M.difficulty==="showcase"?No+".showManual":No+".manual",Pl=!1,Io=!1,cs="",np;function zr(){return JSON.stringify({...M,mapId:gi.id,revision:1,paused:Jn,speed:ai,camera:{focus:mn.toArray(),angle:Te,pitch:Fe,span:ae}})}function Wl(n){return!!((n?.mapId||"national-park")===gi.id&&n?.works?.length&&Array.isArray(n.people)&&Array.isArray(n.garden)&&Number.isFinite(n.cash)&&Object.hasOwn(Hs,n.difficulty)&&["build","open","closing"].includes(n.phase)&&n.works.every(t=>Object.hasOwn(ie,t.k)&&t.pts?.length&&t.pts.every(e=>Array.isArray(e)&&e.length===2&&e.every(Number.isFinite))))}function Gs(n){if(!Wl(n))throw Error("Invalid local game");if(Pl=!1,M=n,Kn=Vo,ai=[1,3,8].includes(n.speed)?n.speed:1,Jn=M.phase==="open"&&!!n.paused,O("speed").textContent=ai+"\xD7",M.phase==="build"&&(M.people=[]),n.camera?.focus?.length===3?(mn.fromArray(n.camera.focus),Te=n.camera.angle,Fe=n.camera.pitch,ae=n.camera.span):Jp(),Wu(),!M.rides&&(M.rides=[],M.phase==="open")){let t=M.people.filter(e=>!e.trip&&!e.finished).length;M.people=M.people.filter(e=>e.trip||e.finished),M.people.forEach((e,i)=>e.id=i),Ep(Math.min(t,Math.max(0,$n().total-M.people.length)))}if(M.phase==="open"&&M.people.length>$n().total){let t=M.people.filter(i=>i.trip),e=M.people.filter(i=>!i.trip).slice(0,Math.max(0,$n().total-t.length));M.people=t.concat(e),M.people.forEach((i,s)=>i.id=s),Xo()}ku(),Pl=!0}function gn(){if(!Pl)return!1;if(M.difficulty==="showcase")try{return localStorage.setItem(Xu,zr()),!0}catch{return Zt("\u5C55\u793A\u9032\u5EA6\u5132\u5B58\u5931\u6557"),!1}if(!mi&&Pl&&cs||Io)return!1;try{let n=zr();return n===cs?!0:localStorage.getItem(Rl)!==(cs||null)?(Io=!0,Zt("\u5176\u4ED6\u8996\u7A97\u5DF2\u66F4\u65B0\u9032\u5EA6\u3002\u81EA\u52D5\u5B58\u6A94\u66AB\u505C\uFF0C\u8ACB\u91CD\u65B0\u958B\u555F\u6216\u624B\u52D5\u5B58\u6A94\u3002"),!1):(localStorage.setItem(Rl,n),cs=n,!0)}catch{return Io=!0,Zt("\u7121\u6CD5\u81EA\u52D5\u5B58\u6A94\uFF0C\u8ACB\u78BA\u8A8D\u672C\u6A5F\u700F\u89BD\u5668\u5132\u5B58\u7A7A\u9593\u3002"),!1}}function B1(){clearTimeout(np),np=setTimeout(gn,450)}function z1(){for(let[n,t]of Yy.entries()){if(t.length===2){M.works.push({k:"bridge",pts:t,cost:0});continue}let e;for(let i=1;i<t.length;i++){let s=t.slice(i-1,i+1),r=Bi({k:"path",pts:s}).grade,o=r>1?"ladder":r>.6?"stone":r>.48||n===2&&i<=5?"board":"path",a=n%5===3?"concrete":n%3===1?"gravel":"dirt";e?.k===o?e.pts.push(t[i]):(e={k:o,pts:s,paving:a,cost:0},M.works.push(e))}}for(let[n,t,e]of Zy){let i;for(let o=0;o<55;o++){let a=o*2.39996,l=.42+o*.017,c=Bo([t+l*Math.sin(a),e+l*Math.cos(a)]),h=qs(n,c);if(!(h.reason||!h.center.q)&&((!i||i.d.delta>h.delta)&&(i={p:c,d:h}),h.delta<.045))break}if(!i)continue;let{p:s,d:r}=i;M.works.push({k:"flat",pts:[s],level:Xt(...s),r:.12,pad:[r.x0,r.x1,r.z0,r.z1],cost:0}),M.works.push({k:n,pts:[s],r:n==="lodge"?.45:n==="tap"?.23:.34,entry:r.center.q,cost:0,stock:n==="shop"?20:0})}for(let[n,t]of[[14.3,21],[16.7,21],[18.8,19],[9.9,21],[23,11],[26,17.3],[19,11],[22.6,20.6],[6.9,7.9]])for(let e=0;e<16;e++){let i=[n+Math.cos(e*2.4)*(.4+e*.051),t+Math.sin(e*2.4)*(.4+e*.051)];Hl(i)&&M.garden.push({p:i,kind:["cherry","maple","bloom","fir","reed"][e%5]})}M.weather=0,M.season=0,M.phase="open",M.reputation=90}var Xu=No+".showcase",xl=null;function Hp(n=!1){if(M.difficulty==="showcase")return;gn(),xl=JSON.parse(zr());let t;if(n)try{t=JSON.parse(localStorage.getItem(Xu))}catch{}if(t?.difficulty==="showcase"&&Wl(t))Gs(t);else{Ll("showcase"),Bu();for(let e=0;e<125;e++)Dp(.025);mn.set(15.8,.54,17.9),Te=-.31,Fe=.64,ae=16,Fn(),Xo()}Zn=null,Nl(),hi(),gn(),Zt("\u5C55\u793A\u5712\u5340 \xB7 \u53F3\u4E0B\u89D2\u300C\u5168\u5340\u300D\u53EF\u67E5\u770B\u5B8C\u6574\u8DEF\u7DB2\u3002\u9032\u5EA6\u7368\u7ACB\u5132\u5B58\u3002")}function Ll(n){Kn=Vo,M=Cu(),M.works=M.works.map(t=>({...t})),M.difficulty=n,M.cash=Hs[n][1],ne.array.set(mp),n==="hard"&&(M.works=[{...Eu[0]}]),(n==="easy"||n==="showcase")&&(M.works[0].paving="gravel",M.works.splice(1,0,{k:"path",pts:$y,paving:"dirt",cost:0}));for(let[t,e]of Jy.slice(0,n==="easy"||n==="showcase"?4:n==="normal"?2:0)){let i=qs(t,e);if(i.reason)throw Error(ie[t][0]+i.reason);M.works.push({k:"flat",pts:[e],level:Xt(...e),r:.12,pad:[i.x0,i.x1,i.z0,i.z1],cost:0}),M.works.push({k:t,pts:[e],r:t==="lodge"?.45:t==="tap"?.23:.34,entry:i.center.q,cost:0,stock:t==="shop"?20:0})}n==="showcase"&&z1(),Gs(M)}function V1(n){try{let t=JSON.parse(localStorage.getItem(n));if(!Wl(t))return Zt("\u5C1A\u7121\u53EF\u8B80\u53D6\u7684\u5B58\u6A94\u3002");if(!confirm(M.difficulty==="showcase"?"\u8B80\u53D6\u624B\u52D5\u5132\u5B58\u7684\u5C55\u793A\u9032\u5EA6\uFF1F":"\u8981\u8B80\u53D6\u9019\u4EFD\u9032\u5EA6\u55CE\uFF1F\u76EE\u524D\u9032\u5EA6\u6703\u4FDD\u7559\u5728\u4E0A\u4E00\u5C40\u3002"))return;M.difficulty!=="showcase"&&localStorage.setItem(Il,zr()),Gs(t),Nl(),gn(),Zt("\u5DF2\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\u3002")}catch{Zt("\u7121\u6CD5\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\uFF0C\u539F\u8CC7\u6599\u4ECD\u4FDD\u7559\u3002")}}O("save").onclick=()=>{try{localStorage.setItem(Vp(),zr()),Zt("\u5DF2\u624B\u52D5\u5B58\u6A94\uFF0C\u4E0D\u542B\u5C1A\u672A\u65BD\u5DE5\u7684\u8349\u7A3F\u3002"),gn()}catch{Zt("\u672C\u6A5F\u5B58\u6A94\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5132\u5B58\u6B0A\u9650\u8207\u7A7A\u9593\u3002")}};O("load").onclick=()=>V1(Vp());O("newGame").onclick=()=>{let n=M.difficulty==="showcase";rm(),n||(Ui.value="new",Zu())};function H1(){try{if(cs=localStorage.getItem(Rl)||"",cs){Gs(JSON.parse(cs)),Zt("\u5DF2\u81EA\u52D5\u8F09\u5165\u672C\u6A5F\u9032\u5EA6\u3002");return}let n=gi.id==="national-park"&&JSON.parse(localStorage.getItem("mountain.v2.local"));if(n?.works?.length&&Array.isArray(n.people)&&confirm("\u627E\u5230\u820A\u7248\u5B58\u6A94\u3002\u5730\u5F62\u5DF2\u66F4\u65B0\uFF0C\u90E8\u5206\u8DEF\u6BB5\u53EF\u80FD\u4E0D\u9069\u7528\u3002\u8981\u532F\u5165\u5DE5\u7A0B\u526F\u672C\u55CE\uFF1F")){let t={...Cu(),...n,difficulty:"normal",phase:"build",people:[],garden:[]};t.works.push(...Eu),Gs(t),gn();return}}catch{Ll("normal"),Io=!0,Zt("\u672C\u6A5F\u5B58\u6A94\u7121\u6CD5\u8F09\u5165\uFF0C\u66AB\u505C\u81EA\u52D5\u8986\u5BEB\u3002");return}Ll("normal"),gn()}window.addEventListener("pagehide",gn);document.addEventListener("visibilitychange",()=>{document.hidden&&gn()});setInterval(gn,5e3);var ls=0,Fr=!1,Gp=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),bu=(n,t=100)=>Math.round(pn(t?n/t:0,0,1)*100),In=(n,t=2)=>'<div class="tiles" style="--cols:'+t+'">'+n.map(([e,i])=>"<div><span>"+e+"</span><strong>"+i+"</strong></div>").join("")+"</div>",oe=(n,t)=>'<div class="metric"><span>'+n+"</span><b>"+t+"</b></div>",ko=(n,t=100,e="mint")=>'<div class="track '+e+'"><div style="width:'+bu(n,t)+'%"></div></div>',Dn=(n,t,e,i=t,s="mint")=>'<div class="barRow"><span>'+n+"</span>"+ko(t,e,s)+"<b>"+i+"</b></div>",Ws=n=>'<div class="dashNote">'+n+"</div>",an=n=>'<div class="dashTitle">'+n+"</div>";function Wp(){let{counts:n,facilityLimit:t,transit:e}=$n();return oe("\u8A2D\u65BD\u914D\u984D",t+" \u4EBA")+oe("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",e+" \u4EBA")+Object.entries(n).map(([i,s])=>Dn(ie[i][0],s,t,s+" \u4EBA")).join("")}function G1(n){return'<div class="scores">'+oe("\u6EFF\u610F\u5EA6",n.rated?Math.round(n.points/n.rated)+" \u5206 \xB7 "+n.rated+" \u8A55":"\u5F85\u56DE\u7A0B\u8A55\u5206")+ko(n.rated?n.points/n.rated:0)+oe("\u5712\u5340\u53E3\u7891",Math.round(M.reputation??75)+" \u5206")+ko(M.reputation??75,100,"gold")+"</div>"}var us=-1;function W1(n){if(un(n.k)){let l=Gi(),c=n.k==="bus",h=(M.rides||[]).filter(f=>!f.cancelled&&M.works[f.site]===n&&!f.pickup),d=h.filter(f=>f.at<=l&&(!f.leave||l<f.leave)).length;return'<div class="board">'+an(ie[n.k][0])+oe(c?"\u4ECA\u65E5\u5230\u7AD9":"\u5DF2\u505C\u8ECA\u4F4D",c?h.filter(f=>f.at<=l&&f.at>=M.day*24).length+" / 4 \u73ED":d+" / "+Fi(n)+" \u683C")+oe("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",Cl(n)+" \u4EBA")+oe("\u4ECA\u65E5\u4E0B\u8ECA",(n.served||0)+" \u4EBA")+oe("\u63A5\u5F85\u914D\u984D","+"+Al(n)+" \u4EBA")+'<button id="backLive">\u8FD4\u56DE</button></div>'}let[t,,e]=Ro[n.k],{serving:i,queue:s}=Cp(n),r=s.length,o=i.length,a=hs(n);return'<div class="board">'+oe(ie[n.k][0],a?M.phase==="build"?"\u9589\u5712":o>=t?"\u5DF2\u6EFF":e:"\u5F85\u63A5\u901A")+oe(n.k==="lodge"?"\u5165\u4F4F\u5E8A\u4F4D":"\u4F7F\u7528\u4EBA\u6578",o+" / "+t)+ko(o,t,o===t?"gold":"mint")+In([["\u6392\u968A",r+" \u4EBA"],["\u4ECA\u65E5\u670D\u52D9",(n.served||0)+" \u4EBA\u6B21"]])+(n.k==="shop"?oe("\u5269\u9918\u88DC\u7D66",n.stock+" \u4EFD"):"")+oe("\u4ECA\u65E5\u71DF\u6536",fe(n.takings||0))+Ws(ie[n.k][2])+'<button id="backLive">\u8FD4\u56DE'+(M.phase==="build"?"\u5DE1\u8996":"\u5712\u5340\u52D5\u614B")+"</button></div>"}function X1(){let{total:n}=$n(),t=M.people.length,e=Bs(),i=Math.max(0,n-t);return'<div class="board"><div class="quotaTop"><div class="quotaRing" style="--arc:'+bu(t,n)+'%"><strong>'+bu(t,n)+"%</strong></div><div>"+an("\u6BCF\u65E5\u914D\u984D \xB7 "+n+" \u4EBA")+oe("\u5DF2\u5206\u914D",t)+oe("\u5269\u9918\u540D\u984D",i)+'</div></div><button id="quotaToggle" aria-expanded="'+Fr+'">\u8A2D\u65BD\u914D\u984D\u660E\u7D30 <span>'+(Fr?"\u2212":"\uFF0B")+"</span></button>"+(Fr?Wp():"")+In([["\u76EE\u524D\u5728\u5712",Wo()+" \u4EBA"],["\u4ECA\u65E5\u5165\u5712",e.entries+" \u4EBA"]])+'<div class="moneyStrip">'+oe("\u4ECA\u65E5\u6536\u5165",fe(M.income))+"</div>"+G1(e)+Ws("\u9EDE\u9078\u8A2D\u65BD\u770B\u4F7F\u7528\u7387\uFF0C\u9EDE\u9078\u65C5\u5BA2\u770B\u884C\u7A0B")+"</div>"}function q1(n){return'<div class="board">'+oe((n.family?"\u89AA\u5B50\u5BA2":"\u5065\u8173\u5BA2")+" #"+(ci+1),Gp(n.reason))+(zs(n)?oe("\u4F86\u5712\u4EA4\u901A",zs(n).bus?"\u516C\u8ECA":"\u6C7D\u8ECA"):"")+Dn("\u9AD4\u529B",n.energy,100,Math.round(n.energy))+Dn("\u6C34\u5206",n.water,100,Math.round(n.water),"blue")+(n.rating!=null?oe("\u6EFF\u610F\u5EA6",n.rating+" \u5206"):"")+'<button id="backLive">\u8FD4\u56DE\u5712\u5340\u52D5\u614B</button></div>'}function Y1(n){let t=[["\u7F3A\u6C34",n.thirst],["\u75B2\u52DE",n.tired],["\u5929\u8272\u665A",n.late],["\u6EFF\u5E8A",n.full]];return In([["\u5728\u5C71",M.people.filter(e=>e.trip&&e.ticketed!==!1&&!e.finished&&!e.sleep).length],["\u4F4F\u5BBF",M.people.filter(e=>e.sleep).length],["\u5DF2\u5165\u5712",n.entries]],3)+an("\u65C5\u7A0B\u9032\u5EA6")+Dn("\u5B8C\u7A0B",M.done,M.done+M.back,M.done+" \u4EBA")+Dn("\u6298\u8FD4",M.back,M.done+M.back,M.back+" \u4EBA","peach")+an("\u6298\u8FD4\u539F\u56E0")+In(t,4)+an("\u6CBF\u7DDA\u670D\u52D9")+In([["\u6DBC\u4EAD\u4F11\u606F",n.rests+" \u6B21"],["\u98F2\u6C34",n.drinks+" \u6B21"],["\u6392\u968A\u4EBA\u5206",Math.round(M.wait*60)]],3)}function Z1(n){return an("\u4ECA\u65E5\u6536\u5165 \xB7 \u672A\u6263\u990A\u8B77")+'<div class="balance">'+fe(M.income)+"</div>"+Dn("\u9580\u7968",n.entries*25,M.income,fe(n.entries*25),"gold")+Dn("\u8CA9\u8CE3\u90E8",n.sales*40,M.income,fe(n.sales*40))+Dn("\u5C71\u838A",n.beds*180,M.income,fe(n.beds*180),"blue")+'<div class="rule"></div>'+oe("\u4ECA\u65E5\u65BD\u5DE5\u8CBB",fe(M.spent))+oe("\u6536\u652F\u5DEE\u984D \xB7 \u672A\u6263\u990A\u8B77",fe(M.income-M.spent))+In([["\u958B\u653E\u6B65\u9053",pi.toFixed(1)+" km"],["\u53EF\u9054\u7BC0\u9EDE",Go.length+1]])+Ws("\u6BCF\u65E5\u5348\u591C\u7D50\u7B97\u990A\u8B77\u53CA\u904B\u88DC\u8CBB\u7528")}function J1(n){if(typeof n!="string"||!n.includes("\u53EF\u63A5\u65B0\u5BA2"))return;let t=n.split("<br>").map(T=>(T.replaceAll(",","").match(/-?\d+/g)||[]).map(Number));if(t.length!==12||[1,2,1,1,3,1,2,2,2,4,null,2].some((T,S)=>T!==null&&t[S].length!==T)||![1,3].includes(t[10].length))return;let[[e],[i,s],[r],[o],[a,l,c],[h],[d,f],[u,m],[x,g],[p,y,v,_],E,[A,R]]=t;if(f!==d*25||u%40||m%180||i!==f+u+m||i-s-r!==o)return;let I=E.length===3?E[1]:0;return{day:e,income:i,spent:s,upkeep:r,net:o,done:a,back:l,sleep:c,wait:h,demand:A,limit:R,reputation:E.at(-1),daily:{entries:d,sales:u/40,beds:m/180,rests:x,drinks:g,thirst:p,tired:y,late:v,full:_,rated:I,points:I*E[0]}}}function $1(){let n=M.lastReport||J1(M.last);if(!n)return M.last?String(M.last).split("<br>").map(e=>Ws(Gp(e))).join(""):Ws("\u5C1A\u7121\u7D50\u7B97\u7D00\u9304\uFF0C\u71DF\u904B\u7D50\u675F\u5F8C\u986F\u793A\u3002");let t=n.daily;return an("\u7B2C "+Number(n.day)+" \u65E5 \xB7 \u7D50\u7B97\u6DE8\u984D")+'<div class="balance">'+fe(n.net)+"</div>"+oe("\u7E3D\u6536\u5165",fe(n.income))+oe("\u65BD\u5DE5\u8CBB",fe(n.spent))+oe("\u990A\u8B77\u53CA\u904B\u88DC",fe(n.upkeep))+In([["\u5B8C\u7A0B",n.done],["\u6298\u8FD4",n.back],["\u4F4F\u5BBF",n.sleep]],3)+In([["\u9694\u65E5\u9700\u6C42",n.demand+" \u4EBA"],["\u53EF\u63A5\u65B0\u5BA2",n.limit+" \u4EBA"]])+an("\u65C5\u5BA2\u8A55\u50F9")+oe("\u6EFF\u610F\u5EA6",t.rated?Math.round(t.points/t.rated)+" \u5206 \xB7 "+t.rated+" \u8A55":"\u5F85\u56DE\u7A0B\u8A55\u5206")+oe("\u5712\u5340\u53E3\u7891",n.reputation+" \u5206")+'<details class="history"><summary>\u7576\u65E5\u71DF\u904B\u660E\u7D30</summary>'+In([["\u5165\u5712",t.entries],["\u6392\u968A\u4EBA\u5206",n.wait],["\u4F11\u606F",t.rests],["\u98F2\u6C34",t.drinks]])+Dn("\u9580\u7968",t.entries*25,n.income,fe(t.entries*25),"gold")+Dn("\u8CA9\u8CE3\u90E8",t.sales*40,n.income,fe(t.sales*40))+Dn("\u4F4F\u5BBF",t.beds*180,n.income,fe(t.beds*180),"blue")+In([["\u7F3A\u6C34",t.thirst],["\u75B2\u52DE",t.tired],["\u5929\u8272\u665A",t.late],["\u6EFF\u5E8A",t.full]],4)+"</details>"}function K1(){let n={},t=M.works.filter(r=>se(r.k)),e=t.filter(hs).length;for(let r of M.works){if(!ge(r.k)||r.closed)continue;let o=r.k==="path"?r.paving||"dirt":r.k;n[o]=(n[o]||0)+Bi(r).km}let s=Object.entries(n).sort((r,o)=>o[1]-r[1]).map(([r,o],a)=>Dn((zl[r]||ie[r])[0],o,pi,o.toFixed(2)+" km",["gold","mint","blue","peach"][a%4])).join("");return'<div class="engTop"><div>'+an("\u958B\u653E\u8DEF\u7DDA\u7E3D\u9577")+'<div class="balance">'+pi.toFixed(2)+" km</div></div><div>"+an("\u672C\u6B21\u65BD\u5DE5")+'<div class="balance">'+fe(M.spent)+"</div></div></div>"+(s||Ws("\u5C1A\u672A\u92EA\u8A2D\u6B65\u9053\uFF0C\u5F9E\u904A\u5BA2\u4E2D\u5FC3\u958B\u59CB\u9078\u7DDA\u3002"))+'<div class="rule"></div>'+oe("\u8A2D\u65BD\u63A5\u901A\u9032\u5EA6",e+" / "+t.length+" \u5EA7")+ko(e,t.length)+In([["\u53EF\u9054\u7BC0\u9EDE",Go.length+1],["\u5DF2\u7A2E\u690D\u7269",M.garden.length+" \u682A"],["\u5F85\u63A5\u901A",t.length-e+" \u5EA7"]],3)+oe("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",$n().transit+" \u4EBA")+oe("\u6BCF\u65E5\u63A5\u5F85\u914D\u984D",$n().total+" \u4EBA")+(e<t.length?'<button class="jumpList" data-page="1">\u67E5\u770B\u5F85\u63A5\u901A\u8A2D\u65BD\u3000\u2192</button>':"")}function j1(){let n=M.works.map((i,s)=>({o:i,id:s})).filter(({o:i})=>se(i.k)),t=n.filter(({o:i})=>!hs(i)),e=({o:i,id:s})=>'<button class="siteRow" data-site="'+s+'"><span>'+ie[i.k][0]+"</span><span>"+(hs(i)?"\u914D\u984D +"+Al(i):"\u5F85\u63A5\u901A")+"</span><span>\u5B9A\u4F4D \u2197</span></button>";return(t.length?an("\u5F85\u63A5\u901A \xB7 "+t.length+" \u5EA7")+t.map(e).join(""):Ws("\u6240\u6709\u8A2D\u65BD\u5DF2\u63A5\u901A"))+an("\u5DF2\u63A5\u901A \xB7 "+(n.length-t.length)+" \u5EA7")+n.filter(({o:i})=>hs(i)).map(e).join("")}O("reportBody").onclick=n=>{let t=n.target.closest("[data-page]"),e=n.target.closest("[data-site]");if(t){ls=1,qu();return}if(!e||M.phase!=="build")return;let i=M.works[Number(e.dataset.site)];if(!i||!se(i.k))return;let[s,r]=i.pts[0];mn.set(s,Xt(s,r)+.16,r),ae=4.8,Fn(),O("stats").hidden=!0};function qu(){let n=M.phase==="build",e=(n?["\u5DE5\u7A0B","\u8A2D\u65BD","\u914D\u984D","\u4E0A\u6B21\u7D50\u7B97"]:["\u6536\u652F","\u65C5\u5BA2","\u4E0A\u6B21\u7D50\u7B97"]).map((s,r)=>'<button data-page="'+r+'" aria-pressed="'+(r===ls)+'">'+s+"</button>").join("");O("reportNav").dataset.key!==e&&(O("reportNav").innerHTML=e,O("reportNav").dataset.key=e,O("reportBody").scrollTop=0);let i=ls===(n?3:2)?$1():n?ls===1?j1():ls===2?an("\u6BCF\u65E5\u914D\u984D \xB7 "+$n().total+" \u4EBA")+Wp():K1():ls?Y1(Bs()):Z1(Bs());O("reportBody").lastMarkup!==i&&(O("reportBody").innerHTML=i,O("reportBody").lastMarkup=i)}O("reportNav").onclick=n=>{let t=n.target.closest("button[data-page]");t&&(ls=Number(t.dataset.page),qu())};O("details").onclick=n=>{if(n.target.closest("#quotaToggle"))Fr=!Fr;else if(n.target.closest("#backLive"))ci=us=-1,M.phase==="build"&&dn();else return;hi()};function hi(){if(O("cash").textContent=fe(M.cash),O("newGame").textContent=M.difficulty==="showcase"?"\u5C55\u793A \xB7 \u56DE\u9996\u9801":Hs[M.difficulty][0]+" \xB7 \u91CD\u73A9",O("time").textContent=M.phase==="build"?"\u9589\u5712 \xB7 \u65BD\u5DE5\u4E2D":Wo()+" \u4EBA\u5728\u5712\u3000\u7B2C "+M.day+" \u65E5\u3000"+Math.floor(M.hour)+":"+String(Math.floor(M.hour%1*60)).padStart(2,"0"),O("stats").hidden||qu(),(M.phase==="open"||us>=0)&&lt==="look"){let n=us>=0?W1(M.works[us]):ci>=0&&M.people[ci]?q1(M.people[ci]):X1(),t=O("details");(t.lastMarkup!==n||!t.querySelector(".board"))&&(t.innerHTML=n,t.lastMarkup=n)}}var Oi=new Ze,Ae=document.createElement("div");ze.add(Oi);Ae.id="guide";Ae.hidden=!0;document.body.append(Ae);var wn=me(Oi,new Cr(.65,1,32),16769672,new Mt,!0);wn.rotation.x=-Math.PI/2;var $e=new Ar(new jt,new os);Oi.add($e);Oi.visible=!1;for(let n of[wn,$e])n.material.depthTest=!1,n.material.depthWrite=!1,n.renderOrder=30;var Or=null,ui=!0,Ds=n=>se(n)||["cut","fill","flat"].includes(n),Bo=n=>n.map(t=>Math.round(t*Tt)/Tt),Us=new Ze;ze.add(Us);var Dl="";function Xp(n){let t=[];for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){let s=Bo([n[0]+e/Tt,n[1]+i/Tt]),r=qs(lt,s);t.push({q:s,d:r,step:e*e+i*i})}return t}function qp(n){return n.reason?16734535:n.flat?2420127:16761667}function ip(n){let t=un(lt)?10:se(lt)?6:Math.ceil(+O("size").value)+2,e=[n[0],n[1],lt,t].join("/");if(Us.visible=!0,e===Dl)return;Dl=e,Bl(Us);let i=[];for(let r=-t;r<=t;r++)for(let o=-t;o<=t;o++){let a=n[0]+r/Tt,l=n[1]+o/Tt;if(Un(a,l)>di-.18)continue;let c=Xe([a,l],.018);r<t&&i.push(c,Xe([a+1/Tt,l],.018)),o<t&&i.push(c,Xe([a,l+1/Tt],.018))}let s=new go(new jt().setFromPoints(i),new os({color:1522994,transparent:!0,opacity:.44,depthTest:!1,depthWrite:!1}));if(s.renderOrder=23,Us.add(s),!!se(lt))for(let{q:r,d:o,step:a}of Xp(n)){let l=me(Us,new tl(a?.032:.042,14),qp(o),Xe(r,.027),!0);l.rotation.x=-Math.PI/2,l.material.depthTest=!1,l.material.depthWrite=!1,l.renderOrder=37;let c=me(Us,new Cr(a?.032:.042,a?.039:.05,14),a?1324333:16777215,Xe(r,.027),!0);c.rotation.x=-Math.PI/2,c.material.depthTest=!1,c.material.depthWrite=!1,c.renderOrder=38}}var Xs=document.createElement("button");Xs.id="nearbySite";Xs.textContent="\u79FB\u81F3\u9130\u8FD1\u53EF\u7528\u683C";Xs.hidden=!0;O("levelSite").before(Xs);function Yp(){if(!(!se(lt)||!Nt.length))return Xp(Nt[0]).filter(n=>n.step&&!n.d.reason).sort((n,t)=>n.step-t.step||Number(t.d.flat)-Number(n.d.flat)||n.d.cost-t.d.cost)[0]}Xs.onclick=()=>{let n=Yp();!n||M.phase!=="build"||(Nt=[n.q],dn())};function Q1(n,t){Ae.hidden=!1,Ae.textContent=t,Ae.style.left=Math.max(0,Math.min(innerWidth-Ae.offsetWidth-8,n.clientX+17))+"px",Ae.style.top=Math.max(4,n.clientY-48)+"px"}function Yn(){Us.visible=!1,Dl="",ui=!0,Or=null,Oi.visible=!1,Ae.hidden=!0}function Po(n){let t=new vo;return t.setFromCamera(new mt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Ne),t}function Zp(n){let t=Po(n),e=t.intersectObjects([ds,Do,...Os])[0];if(!e)return;t.far=e.distance+.01;let i=t.intersectObjects(Re.children,!1)[0],s=i?.object.userData.work;if(s?.k==="center")return{p:Ln,name:"\u904A\u5BA2\u4E2D\u5FC3\u767B\u5C71\u53E3",h:.16};if(s&&se(s.k))return{p:s.pts[0],name:ie[s.k][0],h:s.k==="tap"?.34:.5};let r=[e.point.x,e.point.z];if(Un(...r)>di-.15)return;let o=pn(ae*9/innerWidth,.055,.27),a=M.works.find(h=>se(h.k)&&qt(h.pts[0],r)<o);if(a)return{p:a.k==="center"?Ln:a.pts[0],name:ie[a.k][0],h:.16};let l=s&&ge(s.k)&&!s.closed;l&&(r=[i.point.x,i.point.z]);let c=l?{o:s,...le(r,s.pts)}:Np(r);if(c.d<o||l){let h=c.o.pts.filter(d=>qt(d,r)<o).sort((d,f)=>qt(d,r)-qt(f,r))[0];if(h||c.o.k!=="bridge")return{p:h||c.q,name:ie[c.o.k][0]+"\u63A5\u9EDE",h:.09};if(l)return{p:r,name:"\u8ACB\u9078\u6A4B\u6881\u5169\u7AEF",bad:!0}}return{p:r,name:"\u5730\u9762"}}function tM(n){if(wn.visible=!0,lt==="river"){let c=_p(Po(n));if(!c){Yn();return}let{p:h,name:d,y:f}=c;Oi.visible=!0,$e.visible=!!Nt.length,wn.position.set(h[0],f+.05,h[1]),wn.scale.setScalar(Math.max(.09,ae*.008)),wn.material.color.setHex(d==="\u5730\u9762"?16768086:2359251),$e.visible&&($e.geometry.dispose(),$e.geometry=new jt().setFromPoints(Nn([Nt.at(-1),h]).map(u=>u.add(new Mt(0,.08,0)))),$e.material.color.setHex(1636066)),Ae.hidden=!1,Ae.textContent=(Nt.length?"\u9023\u81F3":"\u8D77\u9EDE \xB7 ")+d,Ae.style.left=Math.max(0,Math.min(innerWidth-Ae.offsetWidth-8,n.clientX+16))+"px",Ae.style.top=Math.max(4,n.clientY-45)+"px";return}if(se(lt)){let c=Po(n).intersectObjects([ds,Do,...Os])[0];if(!c){Yn();return}let h=Bo([c.point.x,c.point.z]);ip(h);let d=qs(lt,h);wn.visible=!1,Oi.visible=$e.visible=!0,$e.geometry.dispose(),$e.geometry=new jt().setFromPoints(Bp(d)),$e.material.color.setHex(qp(d)),Ae.hidden=!1,Ae.textContent=d.reason||(d.flat?"\u5730\u9762\u5E73\u6574\uFF0C\u53EF\u5EFA\u9020":"\u5148\u6574\u5E73 \xB7 "+fe(d.cost)+" \xB7 \u843D\u5DEE "+(d.delta*1e3).toFixed(1)+" m"),Ae.style.left=Math.max(0,Math.min(innerWidth-Ae.offsetWidth-8,n.clientX+16))+"px",Ae.style.top=Math.max(4,n.clientY-45)+"px";return}if(lt==="plant"||Ds(lt)){let c=Po(n).intersectObjects([ds,Do,...Os])[0];if(!c){Yn();return}let h=[c.point.x,c.point.z],d=Ds(lt)?Bo(h):h,f=+(Ds(lt)?O("size"):O("spread")).value*.1;Ds(lt)&&(ip(d),Q1(n,ie[lt][0]+" \xB7 \u534A\u5F91 "+Math.round(f*1e3)+" m"));let u=li()==="erase"||Hl(d);$e.visible=!1,Oi.visible=!0,wn.position.copy(Xe(d,.055)),wn.scale.setScalar(f||.13),wn.material.color.setHex(Ds(lt)?16768086:li()==="erase"?16750401:u?5046178:16732215);return}let t=Zp(n);if(!t){Yn();return}let{p:e,name:i,h:s}=t,r=Nt.at(-1),o=t.bad||Hi(e),a=i;if($e.visible=!1,r){let c={k:lt,pts:[r,e]},{path:h,grade:d,km:f}=Bi(c);o=o||h.some(u=>Un(u.x,u.z)>di-.15)||f<.06||d>ie[lt][3]||(lt==="bridge"?h.some(u=>u.y<Xt(u.x,u.z)+.02||u.y<fi(u.x,u.z)+.02):h.some(u=>Hi([u.x,u.z]))),$e.geometry.dispose(),$e.geometry=new jt().setFromPoints(h.map(u=>u.clone().add(new Mt(0,.09,0)))),$e.visible=!0,a+=" \xB7 "+f.toFixed(2)+" km \xB7 "+Math.round(d*100)+"%"}let l=o?16733248:i==="\u5730\u9762"?851857:16766284;wn.material.color.setHex(l),$e.material.color.setHex(l),wn.position.copy(Xe(e,s||.045)),wn.scale.setScalar(11*ae/innerWidth),Oi.visible=!0,Ae.hidden=!1,Ae.textContent=(r?"\u7B2C "+(Nt.length+1)+" \u9EDE \xB7 ":"\u8D77\u9EDE \xB7 ")+a,Ae.style.left=Math.max(0,Math.min(innerWidth-Ae.offsetWidth-8,n.clientX+17))+"px",Ae.style.top=Math.max(4,n.clientY-43)+"px"}Le.addEventListener("pointermove",n=>{!O("drawer").hidden&&(ge(lt)||lt==="river"||lt==="plant"||Ds(lt))&&!Yt&&!n.buttons&&!(lt==="bridge"&&Nt.length>=2)&&(Or=n)});Le.addEventListener("pointerleave",Yn);Le.addEventListener("pointerdown",Yn);function Ul(n){if(O("drawer").hidden){if(lt==="look"&&n.pointerType!=="touch")return;Gr(!1)}if(lt==="river"){let o=_p(Po(n));if(!o)return Zt("\u8ACB\u9EDE\u9078\u5730\u5716\u4E0A\u7684\u6CB3\u5CB8\u6216\u5730\u9762");if(Nt.length&&qt(Nt.at(-1),o.p)<.025)return Zt("\u8ACB\u9078\u64C7\u4E0D\u540C\u7684\u6CB3\u9053\u63A5\u9EDE");Nt.push(o.p),dn(),document.querySelector("aside").scrollTop=9999;return}if(ge(lt)){if(lt==="bridge"&&Nt.length===2)return Zt("\u6A4B\u6881\u5DF2\u9078\u5169\u7AEF\uFF0C\u8ACB\u78BA\u8A8D\u6216\u9000\u4E00\u6B65\u3002");let o=Zp(n);if(!o||o.bad)return Zt(o?.name||"\u8ACB\u9078\u64C7\u5730\u57FA\u5167\u7684\u4F4D\u7F6E");let{p:a,name:l}=o;if(Nt.length&&qt(a,Nt.at(-1))<.06)return Zt("\u5169\u9EDE\u8DDD\u96E2\u904E\u8FD1");if(Hi(a))return Zt("\u8ACB\u9078\u64C7\u4E7E\u5730\uFF0C\u8DE8\u6C34\u8ACB\u7528\u6A4B\u6881");Nt.push(a),dn(),Nt.length===1&&Zt("\u8D77\u9EDE\u5DF2\u9078\u5B9A \xB7 "+l+"\uFF0C\u8ACB\u9EDE\u4E0B\u4E00\u9EDE"),document.querySelector("aside").scrollTop=9999;return}let t=new vo,e=new mt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2);if(t.setFromCamera(e,Ne),lt==="look"){let o=n.pointerType==="touch"?22:12;ci=us=-1;let a=t.intersectObjects(Re.children,!1)[0]?.object.userData.work;if(a&&se(a.k)){us=M.works.indexOf(a),hi();return}if(Ao.forEach((l,c)=>{if(!l.visible)return;let h=l.position.clone().project(Ne),d=Math.hypot((h.x-e.x)*innerWidth/2,(h.y-e.y)*innerHeight/2);d<o&&(ci=c,o=d)}),ci>=0){hi();return}}let i=t.intersectObjects([ds,Do,...Os])[0];if(!i)return Zt("\u8ACB\u5728\u5730\u5716\u7BC4\u570D\u5167\u9078\u9EDE");let s=[i.point.x,i.point.z];if(Ds(lt)&&(s=Bo(s)),Un(...s)>di-.15)return Zt("\u8ACB\u5728\u5730\u57FA\u5167\u5074\u65BD\u5DE5");let r=Np(s,!0);if(lt==="look"){let o=M.works.find(a=>se(a.k)&&qt(a.pts[0],s)<.32);o?(us=M.works.indexOf(o),hi()):r.d<.25?O("details").innerHTML="<b>"+ie[r.o.k][0]+(r.o.k==="path"?" \xB7 "+zl[r.o.paving||"dirt"][0]:"")+"</b>\u3000"+Bi(r.o).km.toFixed(2)+" km<br>"+(r.o.closed?"\u5DF2\u5C01\u9589":Go.some(a=>a.links.some(l=>l.id===r.id))?"\u5DF2\u9023\u63A5\u767B\u5C71\u53E3":"\u5C1A\u672A\u9023\u901A"):dn();return}if(lt==="close"){if(r.d>.3)return Zt("\u8ACB\u9EDE\u9078\u6B65\u9053");kr=r.id,Nt=[r.q]}else if(se(lt))Nt=[s];else{if(Nt.length&&qt(s,Nt.at(-1))<.06)return Zt(Ut||"\u5DF2\u9078\u53D6\u6B64\u4F4D\u7F6E\uFF0C\u8ACB\u78BA\u8A8D\u65BD\u5DE5\u6216\u53E6\u9078\u4F4D\u7F6E\u3002");Nt.push(s)}dn(),document.querySelector("aside").scrollTop=9999}window.addEventListener("keydown",n=>{mi&&n.key==="Escape"&&Vs("look")});function Fn(){zi=!0,Yn(),O("angles").textContent=Math.round(We.radToDeg(Te)%360+360)%360+"\xB0 \uFF0F "+Math.round(We.radToDeg(Fe))+"\xB0";let n=ae,t=n*innerHeight/innerWidth,e=pu()?0:n*115/innerWidth,i=pu()?t*.135:0;Ne.left=-n/2-e,Ne.right=n/2-e,Ne.top=t/2-i,Ne.bottom=-t/2-i,Ne.position.copy(mn).add(new Mt(75*Math.cos(Fe)*Math.sin(Te),75*Math.sin(Fe),75*Math.cos(Fe)*Math.cos(Te))),Ne.lookAt(mn),Ne.updateProjectionMatrix(),Ne.updateMatrixWorld();let s=[];pp.forEach((r,o)=>{let[,a,l]=Tu[o];r.position.set(a,Xt(a,l)+.49,l),r.scale.set(95*n/innerWidth,21*n/innerWidth,1);let c=r.position.clone().project(Ne);r.visible=ml&&ae>6&&!(ae>28&&[1,3,4,7,10,12].includes(o))&&!s.some(h=>Math.abs(h.x-c.x)*innerWidth<200&&Math.abs(h.y-c.y)*innerHeight<50),r.visible&&s.push(c)})}function Jp(){mn.set(Ln[0]+.05,.27,Ln[1]-.5),Te=0,Fe=.69,ae=Math.min(8,4.45*innerWidth/innerHeight),Fn()}function eM(){mn.set(16,0,10),Fe=.72,Te=0,ae=Math.max(pu()?40:39*innerWidth/Math.max(390,innerWidth-278),31*innerWidth/innerHeight),Fn()}function Yu(n){ae=Math.min(110,Math.max(1.8,ae*n)),Fn()}O("reset").onclick=eM;O("plus").onclick=()=>Yu(.75);O("minus").onclick=()=>Yu(1.33);O("turn").onclick=()=>{Te+=Math.PI/4,Fn()};Le.onwheel=n=>{n.preventDefault(),Yu(Math.exp(n.deltaY*.001))};var Yt,Vr=!1;Le.tabIndex=0;Le.addEventListener("keydown",n=>{if(!(n.key!=="Enter"||n.repeat||n.isComposing||M.phase!=="build"||lt==="look")){if(n.preventDefault(),O("drawer").hidden&&Gr(!1),!Nt.length)return Zt("\u8ACB\u5148\u5728\u5730\u5716\u4E0A\u9078\u9EDE");if(O("build").disabled)return Zt(Ut||"\u8ACB\u6AA2\u67E5\u65BD\u5DE5\u689D\u4EF6");O("build").click()}});window.addEventListener("keydown",n=>{mi&&n.code==="Space"&&!n.repeat&&(n.preventDefault(),Vr=!0,Le.style.cursor="grab")});window.addEventListener("keyup",n=>{n.code==="Space"&&(Vr=!1,Yt||(Le.style.cursor=""))});var Pn=new Map,oi=null;function $p(){let[n,t]=Pn.values();return t?{x:(n.x+t.x)/2,y:(n.y+t.y)/2,d:Math.max(8,Math.hypot(t.x-n.x,t.y-n.y)),r:Math.atan2(t.y-n.y,t.x-n.x)}:{x:n.x,y:n.y}}function Kp(n){let t=ae/innerWidth,e=ae/(Ne.right-Ne.left),i=(n.x-innerWidth/2)*t+(Ne.left+Ne.right)*e/2,s=((n.y-innerHeight/2)*t-(Ne.top+Ne.bottom)*e/2)/Math.sin(Fe);return new Mt(i*Math.cos(Te)+s*Math.sin(Te),0,-i*Math.sin(Te)+s*Math.cos(Te))}function jp(n){if(!Pn.size){oi=null;return}let t=$p();oi={p:t,tap:n,anchor:Kp(t).add(mn),angle:Te,pitch:Fe,span:ae,mode:lt,phase:M.phase}}function Qp(n){if(!Pn.has(n.pointerId)||(Pn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Pn.size>2))return;let t=oi,e=$p(),i=t.p;t.tap&&Math.hypot(e.x-i.x,e.y-i.y)<9||(t.tap=!1,Pn.size===2&&(ae=We.clamp(t.span*i.d/e.d,1.8,110),Te=t.angle+Math.atan2(Math.sin(e.r-i.r),Math.cos(e.r-i.r)),Fe=We.clamp(t.pitch+(e.y-i.y)*.005,.24,1.49)),mn.copy(t.anchor).sub(Kp(e)),Fn())}function tm(n,t){if(!Pn.has(n.pointerId))return;!t&&oi.tap&&Math.hypot(n.clientX-oi.p.x,n.clientY-oi.p.y)>=9&&Qp(n);let e=!t&&oi.tap&&oi.mode===lt&&oi.phase===M.phase;Pn.delete(n.pointerId),jp(!1),e&&mi&&document.elementFromPoint(n.clientX,n.clientY)===Le&&(Le.focus({preventScroll:!0}),Ul(n))}function Xl(){Pn.clear(),oi=null,Vr=!1,zo(),Yn()}window.addEventListener("blur",Xl);document.addEventListener("visibilitychange",()=>{document.hidden&&Xl()});Le.oncontextmenu=n=>n.preventDefault();Le.onpointerdown=n=>{if(n.pointerType==="touch"){if(n.preventDefault(),Yt||!mi)return;Pn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Le.setPointerCapture(n.pointerId),jp(Pn.size===1);return}if(!Pn.size&&(Yt&&Yt.id===n.pointerId&&zo(),!(Yt||n.button>2||n.isPrimary===!1))){if(n.preventDefault(),Yt={id:n.pointerId,x:n.clientX,y:n.clientY,pan:n.button===1||Vr,draw:n.button===0&&!Vr,moved:!1},Le.setPointerCapture&&Le.setPointerCapture(n.pointerId),Yt.draw&&lt!=="look"&&M.phase==="build"){Le.focus({preventScroll:!0}),Yt.buildMode=lt;let t=Nt.length,e=t&&(ge(lt)||lt==="river")?Xe(Nt.at(-1)).project(Ne):null,i=e&&Math.hypot((e.x+1)*innerWidth/2-n.clientX,(1-e.y)*innerHeight/2-n.clientY)<28;Ul(n),Yt.line=(ge(lt)||lt==="river")&&Nt.length>0&&(!t||Nt.length===t&&i)&&!(lt==="bridge"&&Nt.length>=2)}Le.style.cursor=Yt.pan?"grabbing":"move"}};function em(n){if(n.pointerType==="touch")return Qp(n);if(!Yt||Yt.id!==n.pointerId)return;if(Yt.buildMode){Yt.line&&lt===Yt.buildMode&&(Or=n);return}let t=n.clientX-Yt.x,e=n.clientY-Yt.y,i=ae/innerWidth;!Yt.moved&&Math.hypot(t,e)<(Yt.draw?5:1)||(Yt.moved=!0,Yt.x=n.clientX,Yt.y=n.clientY,Yt.pan?(mn.x-=i*(t*Math.cos(Te)+e*Math.sin(Te)/Math.sin(Fe)),mn.z-=i*(-t*Math.sin(Te)+e*Math.cos(Te)/Math.sin(Fe))):(Te-=t*.008,Fe=We.clamp(Fe+e*.006,.24,1.49)),Fn())}window.addEventListener("pointermove",em);function zo(){Yt=null,Le.style.cursor=Vr?"grab":""}Le.onpointercancel=Le.onlostpointercapture=n=>{n.pointerType==="touch"?tm(n,!0):Yt?.id===n.pointerId&&zo()};window.addEventListener("pointerup",n=>{if(n.pointerType==="touch")return tm(n,!1);if(!Yt||Yt.id!==n.pointerId)return;if(Yt.buildMode){let e=Yt.line&&lt===Yt.buildMode&&Math.hypot(n.clientX-Yt.x,n.clientY-Yt.y)>=16;zo(),Yn(),e&&n.target===Le&&Ul(n);return}em(n);let t=Yt.draw&&!Yt.moved;zo(),t&&Ul(n)});window.onresize=()=>{Xl(),Tn.setSize(innerWidth,innerHeight),Fn()};var Zn=null,mi=!1,nm=O("landing"),Yo=O("difficulty"),Ui=O("progressMode"),ki,Lo;function Su(n){try{let t=JSON.parse(localStorage.getItem(n));return t&&Wl(t)?t:null}catch{return null}}function im(){ki=Su(Il),Lo=Su(Xu),Yo.value=M.difficulty,sm(),O("enterPark").disabled=!1}function sm(){let n=Yo.value;Ui.replaceChildren(),n===M.difficulty&&Ui.add(new Option("\u76EE\u524D\u5712\u5340 \xB7 \u7B2C "+M.day+" \u65E5","current")),n==="showcase"&&Lo&&Ui.add(new Option("\u7E7C\u7E8C\u5C55\u793A","demo")),Ui.add(new Option(n==="showcase"?"\u5168\u65B0\u5C55\u793A":"\u65B0\u5712\u5340","new")),ki?.difficulty===n&&Ui.add(new Option("\u4E0A\u4E00\u5C40 \xB7 \u7B2C "+ki.day+" \u65E5","previous")),Zu()}function Zu(){let n=Yo.value,t=Ui.value,[e,i,s]=Hs[n],r={current:M,previous:ki,demo:Lo}[t];O("saveBrief").textContent=r?gi.name+"\u3000\xB7\u3000"+e+"\u3000\u7B2C "+r.day+" \u65E5\u3000\xB7\u3000"+fe(r.cash)+(r===M?"\u3000\xB7\u3000"+pi.toFixed(1)+" km":""):"\u8D77\u59CB\u8CC7\u91D1 "+fe(i)+"\u3000\xB7\u3000"+e;let o={easy:"\u5169\u689D\u5B8C\u6574\u6B65\u9053\uFF0C\u6240\u6709\u8A2D\u65BD\u9F4A\u5099",normal:"\u4E00\u689D\u6CE5\u571F\u6B65\u9053\uFF0C\u57FA\u672C\u8A2D\u65BD\u9F4A\u5099",hard:"\u50C5\u904A\u5BA2\u4E2D\u5FC3\uFF0C\u9700\u5EFA\u6B65\u9053\u8207\u4EA4\u901A\u8A2D\u65BD",showcase:"\u6B65\u9053\u8986\u84CB\u7D04 70%\uFF0C\u4E32\u9023\u4E09\u6E56\u8207\u5169\u5EA7\u6A4B"};O("levelNote").title=r&&(t!=="current"||M.spent||M.day>1||M.phase!=="build")?"":s,O("levelNote").textContent=r&&t!=="current"?"\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\uFF0C\u5F9E\u7B2C "+r.day+" \u65E5\u7E7C\u7E8C\u7D93\u71DF\u3002":t==="current"&&(M.spent||M.day>1||M.phase!=="build")?"\u76EE\u524D\u5712\u5340 \xB7 "+pi.toFixed(1)+" km \u6B65\u9053\uFF0C\u53E3\u7891 "+Math.round(M.reputation??75)+" \u5206\u3002":o[n],O("enterPark").textContent=(n==="showcase"?r?"\u7E7C\u7E8C\u5C55\u793A":Lo?"\u91CD\u8A2D\u5C55\u793A":"\u9032\u5165\u5C55\u793A":t==="previous"?"\u8B80\u53D6\u4E0A\u4E00\u5C40":t==="new"?"\u5EFA\u7ACB\u65B0\u5712\u5340":M.day>1||M.spent||M.phase!=="build"||M.garden.length?"\u7E7C\u7E8C\u7D93\u71DF":"\u958B\u59CB\u7D93\u71DF")+"\u3000\u25B6",O("slotHint").textContent=(t==="new"?n==="showcase"?Lo?"\u5C07\u53D6\u4EE3\u5C55\u793A\u5B58\u6A94\u3002":"\u5C55\u793A\u9032\u5EA6\u7368\u7ACB\u5132\u5B58\u3002":"\u76EE\u524D\u5712\u5340\u5C07\u4FDD\u7559\u70BA\u4E0A\u4E00\u5C40\u3002":ki?"\u4E0A\u4E00\u5C40 \xB7 "+Hs[ki.difficulty][0]+"\u3000\u7B2C "+ki.day+" \u65E5":"")+(Nt.length&&t!=="current"?" \u672A\u65BD\u5DE5\u8349\u7A3F\u5C07\u6E05\u9664\u3002":"")}Yo.onchange=sm;Ui.onchange=Zu;O("enterPark").onclick=()=>{let n=Yo.value,t=Ui.value;if(n==="showcase")return Hp(t==="demo");if(t==="current")return Nl();try{if(Io||localStorage.getItem(Rl)!==(cs||null)||t==="previous"&&JSON.stringify(Su(Il))!==JSON.stringify(ki))throw Error();localStorage.setItem(Il,zr())}catch{O("slotHint").textContent="\u7121\u6CD5\u4FDD\u7559\u4E0A\u4E00\u5C40\uFF0C\u8ACB\u78BA\u8A8D\u5132\u5B58\u6B0A\u9650\u6216\u91CD\u65B0\u8F09\u5165\u3002";return}t==="previous"?Gs(ki):Ll(n),Nl(),gn()};function Nl(){if(mi)return;mi=!0,nm.hidden=!0,document.body.classList.remove("onCover");let n=window.parkAccount;Zn=n?.beginSession()||null,M.difficulty!=="showcase"&&n?.recordPlay(Zn),ui=!0,To=performance.now()}function rm(){mi&&(gn(),M.difficulty==="showcase"&&xl&&(Gs(xl),xl=null,Zt("\u5DF2\u8FD4\u56DE\u539F\u672C\u5712\u5340\u3002")),Zn=null,mi=!1,Xl(),O("stats").hidden=O("weatherPanel").hidden=!0,document.body.classList.add("onCover"),nm.hidden=!1,im())}function nM(n){if(M.difficulty==="showcase"||!Zn||Zn.u.uid!==window.parkAccount?.memberId())return;let t={ended:Date.now(),mode:Hs[M.difficulty][0],day:n.day,entries:n.daily.entries,meters:Math.round(pi*1e3),income:n.income,net:n.net,done:n.done,back:n.back,beds:n.daily.beds,reputation:n.reputation};window.parkAccount.finishSession(Zn,t).catch(()=>{}),Zn=window.parkAccount.beginSession()}O("tryDemo").onclick=()=>Hp(!0);O("goHome").onclick=rm;O("preferences").onclick=()=>O("settings").showModal();O("quality").onchange=()=>{Tn.setPixelRatio(Math.min(devicePixelRatio,Number(O("quality").value))),window.onresize()};var sp;document.addEventListener("click",n=>{if(!O("soundFx").checked||!n.target.closest("button,input")||!window.AudioContext)return;sp??=new AudioContext;let t=sp,e=t.createOscillator(),i=t.createGain(),s=t.currentTime;e.frequency.value=650,i.gain.value=.038,i.gain.exponentialRampToValueAtTime(1e-4,s+.065),e.connect(i).connect(t.destination),e.start(),e.stop(s+.07)});O("playGuide").onclick=()=>O("howPlay").showModal();for(let n of document.querySelectorAll("[data-dismiss]"))n.onclick=()=>n.closest("dialog").close();O("showStats").onclick=async()=>{O("playStats").showModal(),O("parkTotals").innerHTML=an("\u76EE\u524D\u5712\u5340 \xB7 "+Hs[M.difficulty][0])+In([["\u7D93\u71DF\u65E5\u6578",M.day],["\u6B65\u9053\u7E3D\u9577",pi.toFixed(2)+" km"],["\u8A2D\u65BD",M.works.filter(n=>se(n.k)).length+" \u5EA7"],["\u53E3\u7891",Math.round(M.reputation??75)+" \u5206"]])+oe("\u53EF\u7528\u8CC7\u91D1",fe(M.cash))+(M.lastReport?oe("\u4E0A\u6B21\u7D50\u7B97\u6DE8\u984D",fe(M.lastReport.net)):""),O("totals").textContent="\u8B80\u53D6\u904A\u73A9\u6B21\u6578\u2026";try{let[n,t,e,i]=await window.parkAccount.playTotals();O("totals").innerHTML=an(n+" \xB7 \u6BCF\u6B21\u9032\u5165\u7D93\u71DF\u8A08\u4E00\u6B21\uFF0C\u5C55\u793A\u9664\u5916")+[["\u6703\u54E1\u904A\u73A9",t],["\u8A2A\u5BA2\u904A\u73A9",e],["\u5408\u8A08\u904A\u73A9",i]].map(([s,r])=>oe(s,r.toLocaleString("zh-TW")+" \u6B21")).join("")}catch{O("totals").textContent="\u904A\u73A9\u6B21\u6578\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\u3002"}};O("account").onclick=()=>{window.parkAccount||alert("\u6703\u54E1\u670D\u52D9\u5C1A\u672A\u8F09\u5165\uFF0C\u53EF\u76F4\u63A5\u4EE5\u8A2A\u5BA2\u958B\u59CB\u7D93\u71DF\u3002")};window.addEventListener("identitychange",()=>{Zn&&Zn.u.uid!==window.parkAccount?.memberId()&&(Zn=null)});window.onresize();H1();im();var To=performance.now(),rp=0;Tn.setAnimationLoop(n=>{if(!mi){To=n;return}let t=Math.min(.35,Math.max(0,(n-To)/1e3))*ai/9;if(M1(n,Math.min(.5,Math.max(0,(n-To)/1e3))),To=n,M.phase==="closing"&&(t=t*12/ai),!Jn&&M.phase!=="build")for(;t>0;){let e=Math.min(.025,t);Dp(e),t-=e}if(M.phase!=="build"&&Xo(),M.phase!=="build"&&n-rp>300&&(hi(),rp=n),Or){ui=!0;let e=Or;Or=null,tM(e)}(ui||M.phase!=="build"||Tn.shadowMap.needsUpdate)&&(Tn.render(ze,Ne),ui=!1)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
