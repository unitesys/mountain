(()=>{var gg=0,Rf=1,xg=2;var Gp=1,od=2,ji=3,Es=0,wn=1,Ke=2,ws=0,$r=1,Ic=2,If=3,Pf=4,_g=5,tr=100,vg=101,yg=102,Mg=103,bg=104,Sg=200,wg=201,Tg=202,Eg=203,kh=204,Nh=205,Ag=206,Cg=207,Rg=208,Ig=209,Pg=210,Lg=211,Dg=212,Ug=213,kg=214,Fh=0,Oh=1,Bh=2,to=3,zh=4,Vh=5,Hh=6,Gh=7,Wp=0,Ng=1,Fg=2,Ts=0,Og=1,Bg=2,zg=3,Vg=4,Hg=5,Gg=6,Wg=7;var Xp=300,eo=301,no=302,Wh=303,Xh=304,al=306,sa=1e3,nr=1001,qh=1002,Nn=1003,Xg=1004;var Za=1005;var Pi=1006,eh=1007;var ir=1008;var ns=1009,qp=1010,Yp=1011,ra=1012,ad=1013,sr=1014,Li=1015,pa=1016,cd=1017,ld=1018,io=1020,Zp=35902,Jp=1021,$p=1022,ui=1023,Kp=1024,jp=1025,Kr=1026,so=1027,hd=1028,ud=1029,Qp=1030,dd=1031;var fd=1033,Tc=33776,Ec=33777,Ac=33778,Cc=33779,Yh=35840,Zh=35841,Jh=35842,$h=35843,Kh=36196,jh=37492,Qh=37496,tu=37808,eu=37809,nu=37810,iu=37811,su=37812,ru=37813,ou=37814,au=37815,cu=37816,lu=37817,hu=37818,uu=37819,du=37820,fu=37821,Rc=36492,pu=36494,mu=36495,tm=36283,gu=36284,xu=36285,_u=36286;var Pc=2300,vu=2301,nh=2302,Lf=2400,Df=2401,Uf=2402;var qg=3200,Yg=3201;var em=0,Zg=1,Ss="",an="srgb",uo="srgb-linear",cl="linear",ge="srgb";var Ir=7680;var kf=519,Jg=512,$g=513,Kg=514,nm=515,jg=516,Qg=517,tx=518,ex=519,yu=35044;var Nf="300 es",Qi=2e3,Lc=2001,As=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,Qo=Math.PI/180,oa=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function cn(n,t,e){return Math.max(t,Math.min(e,n))}function pd(n,t){return(n%t+t)%t}function nx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ix(n,t,e){return n!==t?(e-n)/(t-n):0}function ta(n,t,e){return(1-e)*n+e*t}function sx(n,t,e,i){return ta(n,t,1-Math.exp(-e*i))}function rx(n,t=1){return t-Math.abs(pd(n,t*2)-t)}function ox(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ax(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function cx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function lx(n,t){return n+Math.random()*(t-n)}function hx(n){return n*(.5-Math.random())}function ux(n){n!==void 0&&(Ff=n);let t=Ff+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dx(n){return n*Qo}function fx(n){return n*oa}function px(n){return(n&n-1)===0&&n!==0}function mx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),c=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*u,l*d,a*h);break;case"YZY":n.set(l*d,a*c,l*u,a*h);break;case"ZXZ":n.set(l*u,l*d,a*c,a*h);break;case"XZX":n.set(a*c,l*p,l*f,a*h);break;case"YXY":n.set(l*f,a*c,l*p,a*h);break;case"ZYZ":n.set(l*p,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ve={DEG2RAD:Qo,RAD2DEG:oa,generateUUID:ts,clamp:cn,euclideanModulo:pd,mapLinear:nx,inverseLerp:ix,lerp:ta,damp:sx,pingpong:rx,smoothstep:ox,smootherstep:ax,randInt:cx,randFloat:lx,randFloatSpread:hx,seededRandom:ux,degToRad:dx,radToDeg:fx,isPowerOfTwo:px,ceilPowerOfTwo:mx,floorPowerOfTwo:gx,setQuaternionFromProperEuler:xx,normalize:me,denormalize:li},vt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],b=s[4],y=s[7],C=s[2],S=s[5],A=s[8];return r[0]=o*x+a*_+l*C,r[3]=o*g+a*b+l*S,r[6]=o*m+a*y+l*A,r[1]=h*x+c*_+u*C,r[4]=h*g+c*b+u*S,r[7]=h*m+c*y+u*A,r[2]=d*x+f*_+p*C,r[5]=d*g+f*b+p*S,r[8]=d*m+f*y+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*h-c*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-h*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ih.makeScale(t,e)),this}rotate(t){return this.premultiply(ih.makeRotation(-t)),this}translate(t,e){return this.premultiply(ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ih=new Wt;function im(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _x(){let n=Dc("canvas");return n.style.display="block",n}var Of={};function Ko(n){n in Of||(Of[n]=!0,console.warn(n))}function vx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function yx(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mx(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(n.r=es(n.r),n.g=es(n.g),n.b=es(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(n.r=jr(n.r),n.g=jr(n.g),n.b=jr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ss?cl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bf=[.64,.33,.3,.6,.15,.06],zf=[.2126,.7152,.0722],Vf=[.3127,.329],Hf=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[uo]:{primaries:Bf,whitePoint:Vf,transfer:cl,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:zf,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Bf,whitePoint:Vf,transfer:ge,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:zf,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var Pr,Mu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pr===void 0&&(Pr=Dc("canvas")),Pr.width=t.width,Pr.height=t.height;let i=Pr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Pr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(es(e[i]/255)*255):e[i]=es(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bx=0,Uc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sh(s[o].image)):r.push(sh(s[o]))}else r=sh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function sh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sx=0,Tn=class n extends As{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=nr,s=nr,r=Pi,o=ir,a=ui,l=ns,h=n.DEFAULT_ANISOTROPY,c=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=ts(),this.name="",this.source=new Uc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case qh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case qh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Xp;Tn.DEFAULT_ANISOTROPY=1;var Ne=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,y=(f+1)/2,C=(m+1)/2,S=(c+d)/4,A=(u+x)/4,I=(p+g)/4;return b>y&&b>C?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=A/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=I/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=I/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(d-c)/_,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bu=class extends As{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Uc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},is=class extends bu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},kc=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Su=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||h!==f||c!==p){let g=1-a,m=l*d+h*f+c*p+u*x,_=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let C=Math.sqrt(b),S=Math.atan2(C,m*_);g=Math.sin(g*S)/C,a=Math.sin(a*S)/C}let y=a*_;if(l=l*g+d*y,h=h*g+f*y,c=c*g+p*y,u=u*g+x*y,g===1-a){let C=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=C,h*=C,c*=C,u*=C}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-a*f,t[e+2]=h*p+c*f+a*d-l*u,t[e+3]=c*p-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new L,Wf=new Cs,di=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ja.copy(i.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),$a.subVectors(this.max,Vo),Lr.subVectors(t.a,Vo),Dr.subVectors(t.b,Vo),Ur.subVectors(t.c,Vo),xs.subVectors(Dr,Lr),_s.subVectors(Ur,Dr),Ys.subVectors(Lr,Ur);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Ys.z,Ys.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Ys.z,0,-Ys.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Ys.y,Ys.x,0];return!oh(e,Lr,Dr,Ur,$a)||(e=[1,0,0,0,1,0,0,0,1],!oh(e,Lr,Dr,Ur,$a))?!1:(Ka.crossVectors(xs,_s),e=[Ka.x,Ka.y,Ka.z],oh(e,Lr,Dr,Ur,$a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Yi=[new L,new L,new L,new L,new L,new L,new L,new L],ri=new L,Ja=new di,Lr=new L,Dr=new L,Ur=new L,xs=new L,_s=new L,Ys=new L,Vo=new L,$a=new L,Ka=new L,Zs=new L;function oh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zs.fromArray(n,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=t.dot(Zs),h=e.dot(Zs),c=i.dot(Zs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var wx=new di,Ho=new L,ah=new L,ss=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);let e=Ho.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(ah)),this.expandByPoint(Ho.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zi=new L,ch=new L,ja=new L,vs=new L,lh=new L,Qa=new L,hh=new L,ro=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ch.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),vs.copy(this.origin).sub(ch);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ja),a=vs.dot(this.direction),l=-vs.dot(ja),h=vs.lengthSq(),c=Math.abs(1-o*o),u,d,f,p;if(c>0)if(u=o*l-a,d=o*a-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let x=1/c;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ch).addScaledVector(ja,d),f}intersectSphere(t,e){Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,r){lh.subVectors(e,t),Qa.subVectors(i,t),hh.crossVectors(lh,Qa);let o=this.direction.dot(hh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,t);let l=a*this.direction.dot(Qa.crossVectors(vs,Qa));if(l<0)return null;let h=a*this.direction.dot(lh.cross(vs));if(h<0||l+h>o)return null;let c=-a*vs.dot(hh);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class n{constructor(t,e,i,s,r,o,a,l,h,c,u,d,f,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,c,u,d,f,p,x,g)}set(t,e,i,s,r,o,a,l,h,c,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/kr.setFromMatrixColumn(t,0).length(),r=1/kr.setFromMatrixColumn(t,1).length(),o=1/kr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,p=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=p+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,x=h*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*c,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,p=a*c,x=a*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=f*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,p=a*l,x=a*h;e[0]=l*c,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*h,p=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=o*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tx,t,Ex)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ys.crossVectors(i,Dn),ys.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ys.crossVectors(i,Dn)),ys.normalize(),tc.crossVectors(Dn,ys),s[0]=ys.x,s[4]=tc.x,s[8]=Dn.x,s[1]=ys.y,s[5]=tc.y,s[9]=Dn.y,s[2]=ys.z,s[6]=tc.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],b=i[7],y=i[11],C=i[15],S=s[0],A=s[4],I=s[8],T=s[12],M=s[1],P=s[5],V=s[9],O=s[13],G=s[2],j=s[6],q=s[10],tt=s[14],W=s[3],lt=s[7],gt=s[11],Pt=s[15];return r[0]=o*S+a*M+l*G+h*W,r[4]=o*A+a*P+l*j+h*lt,r[8]=o*I+a*V+l*q+h*gt,r[12]=o*T+a*O+l*tt+h*Pt,r[1]=c*S+u*M+d*G+f*W,r[5]=c*A+u*P+d*j+f*lt,r[9]=c*I+u*V+d*q+f*gt,r[13]=c*T+u*O+d*tt+f*Pt,r[2]=p*S+x*M+g*G+m*W,r[6]=p*A+x*P+g*j+m*lt,r[10]=p*I+x*V+g*q+m*gt,r[14]=p*T+x*O+g*tt+m*Pt,r[3]=_*S+b*M+y*G+C*W,r[7]=_*A+b*P+y*j+C*lt,r[11]=_*I+b*V+y*q+C*gt,r[15]=_*T+b*O+y*tt+C*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*h*u-r*a*d+i*h*d+s*a*f-i*l*f)+x*(+e*l*f-e*h*d+r*o*d-s*o*f+s*h*c-r*l*c)+g*(+e*h*u-e*a*f-r*o*u+i*o*f+r*a*c-i*h*c)+m*(-s*a*c-e*l*u+e*a*d+s*o*u-i*o*d+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=u*g*h-x*d*h+x*l*f-a*g*f-u*l*m+a*d*m,b=p*d*h-c*g*h-p*l*f+o*g*f+c*l*m-o*d*m,y=c*x*h-p*u*h+p*a*f-o*x*f-c*a*m+o*u*m,C=p*u*l-c*x*l-p*a*d+o*x*d+c*a*g-o*u*g,S=e*_+i*b+s*y+r*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=_*A,t[1]=(x*d*r-u*g*r-x*s*f+i*g*f+u*s*m-i*d*m)*A,t[2]=(a*g*r-x*l*r+x*s*h-i*g*h-a*s*m+i*l*m)*A,t[3]=(u*l*r-a*d*r-u*s*h+i*d*h+a*s*f-i*l*f)*A,t[4]=b*A,t[5]=(c*g*r-p*d*r+p*s*f-e*g*f-c*s*m+e*d*m)*A,t[6]=(p*l*r-o*g*r-p*s*h+e*g*h+o*s*m-e*l*m)*A,t[7]=(o*d*r-c*l*r+c*s*h-e*d*h-o*s*f+e*l*f)*A,t[8]=y*A,t[9]=(p*u*r-c*x*r-p*i*f+e*x*f+c*i*m-e*u*m)*A,t[10]=(o*x*r-p*a*r+p*i*h-e*x*h-o*i*m+e*a*m)*A,t[11]=(c*a*r-o*u*r-c*i*h+e*u*h+o*i*f-e*a*f)*A,t[12]=C*A,t[13]=(c*x*s-p*u*s+p*i*d-e*x*d-c*i*g+e*u*g)*A,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*g-e*a*g)*A,t[15]=(o*u*s-c*a*s+c*i*l-e*u*l-o*i*d+e*a*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,p=r*u,x=o*c,g=o*u,m=a*u,_=l*h,b=l*c,y=l*u,C=i.x,S=i.y,A=i.z;return s[0]=(1-(x+m))*C,s[1]=(f+y)*C,s[2]=(p-b)*C,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+b)*A,s[9]=(g-_)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=kr.set(s[0],s[1],s[2]).length(),o=kr.set(s[4],s[5],s[6]).length(),a=kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let h=1/r,c=1/o,u=1/a;return oi.elements[0]*=h,oi.elements[1]*=h,oi.elements[2]*=h,oi.elements[4]*=c,oi.elements[5]*=c,oi.elements[6]*=c,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Qi){let l=this.elements,h=2*r/(e-t),c=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,p;if(a===Qi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Lc)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Qi){let l=this.elements,h=1/(e-t),c=1/(i-s),u=1/(o-r),d=(e+t)*h,f=(i+s)*c,p,x;if(a===Qi)p=(o+r)*u,x=-2*u;else if(a===Lc)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},kr=new L,oi=new Jt,Tx=new L(0,0,0),Ex=new L(1,1,1),ys=new L,tc=new L,Dn=new L,Xf=new Jt,qf=new Cs,Di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qf.setFromEuler(this),this.setFromQuaternion(qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ax=0,Yf=new L,Nr=new Cs,Ji=new Jt,ec=new L,Go=new L,Cx=new L,Rx=new Cs,Zf=new L(1,0,0),Jf=new L(0,1,0),$f=new L(0,0,1),Kf={type:"added"},Ix={type:"removed"},Fr={type:"childadded",child:null},uh={type:"childremoved",child:null},on=class n extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Di,i=new Cs,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Wt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Zf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis($f,t)}translateOnAxis(t,e){return Yf.copy(t).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis($f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ec.copy(t):ec.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Go,ec,this.up):Ji.lookAt(ec,Go,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kf),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ix),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kf),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,t,Cx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,Rx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};on.DEFAULT_UP=new L(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new L,$i=new L,dh=new L,Ki=new L,Or=new L,Br=new L,jf=new L,fh=new L,ph=new L,mh=new L,gh=new Ne,xh=new Ne,_h=new Ne,hi=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ai.subVectors(s,e),$i.subVectors(i,e),dh.subVectors(t,e);let o=ai.dot(ai),a=ai.dot($i),l=ai.dot(dh),h=$i.dot($i),c=$i.dot(dh),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,p=(o*c-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return gh.setScalar(0),xh.setScalar(0),_h.setScalar(0),gh.fromBufferAttribute(t,e),xh.fromBufferAttribute(t,i),_h.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gh,r.x),o.addScaledVector(xh,r.y),o.addScaledVector(_h,r.z),o}static isFrontFacing(t,e,i,s){return ai.subVectors(i,e),$i.subVectors(t,e),ai.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),ai.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,i),Br.subVectors(r,i),fh.subVectors(t,i);let l=Or.dot(fh),h=Br.dot(fh);if(l<=0&&h<=0)return e.copy(i);ph.subVectors(t,s);let c=Or.dot(ph),u=Br.dot(ph);if(c>=0&&u<=c)return e.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(Or,o);mh.subVectors(t,r);let f=Or.dot(mh),p=Br.dot(mh);if(p>=0&&f<=p)return e.copy(r);let x=f*h-l*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(Br,a);let g=c*p-f*u;if(g<=0&&u-c>=0&&f-p>=0)return jf.subVectors(r,s),a=(u-c)/(u-c+(f-p)),e.copy(s).addScaledVector(jf,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(Or,o).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},nc={h:0,s:0,l:0};function vh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=pd(t,1),e=cn(e,0,1),i=cn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vh(o,r,t+1/3),this.g=vh(o,r,t),this.b=vh(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=sm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ae.fromWorkingColorSpace(pn.copy(this),t),Math.round(cn(pn.r*255,0,255))*65536+Math.round(cn(pn.g*255,0,255))*256+Math.round(cn(pn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=an){ae.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(nc);let i=ta(Ms.h,nc.h,e),s=ta(Ms.s,nc.s,e),r=ta(Ms.l,nc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ct;ct.NAMES=sm;var Px=0,Ui=class extends As{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=ts(),this.name="",this.blending=$r,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Nh,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==Es&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kh&&(i.blendSrc=this.blendSrc),this.blendDst!==Nh&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ki=class extends Ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new L,ic=new vt,ln=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yu,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ic.fromBufferAttribute(this,e),ic.applyMatrix3(t),this.setXY(e,ic.x,ic.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yu&&(t.usage=this.usage),t}};var Nc=class extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fc=class extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lx=0,Yn=new Jt,yh=new on,zr=new L,Un=new di,Wo=new di,sn=new L,Qt=class n extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(im(t)?Fc:Nc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Un.min,Wo.min),Un.expandByPoint(sn),sn.addVectors(Un.max,Wo.max),Un.expandByPoint(sn)):(Un.expandByPoint(Wo.min),Un.expandByPoint(Wo.max))}Un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)sn.fromBufferAttribute(a,h),l&&(zr.fromBufferAttribute(t,h),sn.add(zr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new L,l[I]=new L;let h=new L,c=new L,u=new L,d=new vt,f=new vt,p=new vt,x=new L,g=new L;function m(I,T,M){h.fromBufferAttribute(i,I),c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),c.sub(h),u.sub(h),f.sub(d),p.sub(d);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(c).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(P),a[I].add(x),a[T].add(x),a[M].add(x),l[I].add(g),l[T].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,T=_.length;I<T;++I){let M=_[I],P=M.start,V=M.count;for(let O=P,G=P+V;O<G;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new L,y=new L,C=new L,S=new L;function A(I){C.fromBufferAttribute(s,I),S.copy(C);let T=a[I];b.copy(T),b.sub(C.multiplyScalar(C.dot(T))).normalize(),y.crossVectors(S,T);let P=y.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,P)}for(let I=0,T=_.length;I<T;++I){let M=_[I],P=M.start,V=M.count;for(let O=P,G=P+V;O<G;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,h=new L,c=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),a.add(c),l.add(c),h.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let m=0;m<c;m++)d[p++]=h[f++]}return new ln(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new Jt,Js=new ro,sc=new ss,tp=new L,rc=new L,oc=new L,ac=new L,Mh=new L,cc=new L,ep=new L,lc=new L,qe=class extends on{constructor(t=new Qt,e=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){cc.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(Mh.fromBufferAttribute(u,t),o?cc.addScaledVector(Mh,c):cc.addScaledVector(Mh.sub(e),c))}e.add(cc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(sc.containsPoint(Js.origin)===!1&&(Js.intersectSphere(sc,tp)===null||Js.origin.distanceToSquared(tp)>(t.far-t.near)**2))&&(Qf.copy(r).invert(),Js.copy(t.ray).applyMatrix4(Qf),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,C=b;y<C;y+=3){let S=a.getX(y),A=a.getX(y+1),I=a.getX(y+2);s=hc(this,m,t,i,h,c,u,S,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=hc(this,o,t,i,h,c,u,_,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,C=b;y<C;y+=3){let S=y,A=y+1,I=y+2;s=hc(this,m,t,i,h,c,u,S,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,b=g+1,y=g+2;s=hc(this,o,t,i,h,c,u,_,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Dx(n,t,e,i,s,r,o,a){let l;if(t.side===wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Es,a),l===null)return null;lc.copy(a),lc.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(lc);return h<e.near||h>e.far?null:{distance:h,point:lc.clone(),object:n}}function hc(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,rc),n.getVertexPosition(l,oc),n.getVertexPosition(h,ac);let c=Dx(n,t,e,i,rc,oc,ac,ep);if(c){let u=new L;hi.getBarycoord(ep,rc,oc,ac,u),s&&(c.uv=hi.getInterpolatedAttribute(s,a,l,h,u,new vt)),r&&(c.uv1=hi.getInterpolatedAttribute(r,a,l,h,u,new vt)),o&&(c.normal=hi.getInterpolatedAttribute(o,a,l,h,u,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new L,materialIndex:0};hi.getNormal(rc,oc,ac,d.normal),c.face=d,c.barycoord=u}return c}var Rs=class n extends Qt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(u,2));function p(x,g,m,_,b,y,C,S,A,I,T){let M=y/A,P=C/I,V=y/2,O=C/2,G=S/2,j=A+1,q=I+1,tt=0,W=0,lt=new L;for(let gt=0;gt<q;gt++){let Pt=gt*P-O;for(let $t=0;$t<j;$t++){let _e=$t*M-V;lt[x]=_e*_,lt[g]=Pt*b,lt[m]=G,h.push(lt.x,lt.y,lt.z),lt[x]=0,lt[g]=0,lt[m]=S>0?1:-1,c.push(lt.x,lt.y,lt.z),u.push($t/A),u.push(1-gt/I),tt+=1}}for(let gt=0;gt<I;gt++)for(let Pt=0;Pt<A;Pt++){let $t=d+Pt+j*gt,_e=d+Pt+j*(gt+1),J=d+(Pt+1)+j*(gt+1),rt=d+(Pt+1)+j*gt;l.push($t,_e,rt),l.push(_e,J,rt),W+=6}a.addGroup(f,W,T),f+=W,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function oo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=oo(n[e]);for(let s in i)t[s]=i[s]}return t}function Ux(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rm(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var kx={clone:oo,merge:vn},Nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends Ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nx,this.fragmentShader=Fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oo(t.uniforms),this.uniformsGroups=Ux(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Oc=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new L,np=new vt,ip=new vt,kn=class extends Oc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,np,ip),e.subVectors(ip,np)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vr=-90,Hr=1,wu=class extends on{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Vr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new kn(Vr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new kn(Vr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new kn(Vr,Hr,t,e);a.layers=this.layers,this.add(a);let l=new kn(Vr,Hr,t,e);l.layers=this.layers,this.add(l);let h=new kn(Vr,Hr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Bc=class extends Tn{constructor(t,e,i,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:eo,super(t,e,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tu=class extends is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Bc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:ws});r.uniforms.tEquirect.value=e;let o=new qe(s,r),a=e.minFilter;return e.minFilter===ir&&(e.minFilter=Pi),new wu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},bh=new L,Ox=new L,Bx=new Wt,ci=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=bh.subVectors(i,e).cross(Ox.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bx.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new ss,uc=new L,ca=class{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],_=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-r,d-h,g-f,y-m).normalize(),i[1].setComponents(l+r,d+h,g+f,y+m).normalize(),i[2].setComponents(l+o,d+c,g+p,y+_).normalize(),i[3].setComponents(l-o,d-c,g-p,y-_).normalize(),i[4].setComponents(l-a,d-u,g-x,y-b).normalize(),e===Qi)i[5].setComponents(l+a,d+u,g+x,y+b).normalize();else if(e===Lc)i[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){return $s.center.set(0,0,0),$s.radius=.7071067811865476,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(uc.x=s.normal.x>0?t.max.x:t.min.x,uc.y=s.normal.y>0?t.max.y:t.min.y,uc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function om(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zx(n){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){let c=l.array,u=l.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,c);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var rr=class n extends Qt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<c;m++){let _=m*d-o;for(let b=0;b<h;b++){let y=b*u-r;p.push(y,-_,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let b=_+h*m,y=_+h*(m+1),C=_+1+h*(m+1),S=_+1+h*m;f.push(b,y,S),f.push(y,C,S)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hx=`#ifdef USE_ALPHAHASH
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
#endif`,Gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yx=`#ifdef USE_AOMAP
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
#endif`,Zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jx=`#ifdef USE_BATCHING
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
#endif`,$x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t1=`#ifdef USE_IRIDESCENCE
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
#endif`,e1=`#ifdef USE_BUMPMAP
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
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h1=`#define PI 3.141592653589793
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
} // validated`,u1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d1=`vec3 transformedNormal = objectNormal;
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
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x1="gl_FragColor = linearToOutputTexel( gl_FragColor );",_1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C1=`#ifdef USE_GRADIENTMAP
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
}`,R1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L1=`uniform bool receiveShadow;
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
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,U1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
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
#endif`,B1=`struct PhysicalMaterial {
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
}`,z1=`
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
#endif`,V1=`#if defined( RE_IndirectDiffuse )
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$1=`#if defined( USE_POINTS_UV )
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
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,__=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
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
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,E_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,V_=`uniform sampler2D t2D;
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,Z_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,K_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,av=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,uv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,fv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,vv=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Vx,alphahash_pars_fragment:Hx,alphamap_fragment:Gx,alphamap_pars_fragment:Wx,alphatest_fragment:Xx,alphatest_pars_fragment:qx,aomap_fragment:Yx,aomap_pars_fragment:Zx,batching_pars_vertex:Jx,batching_vertex:$x,begin_vertex:Kx,beginnormal_vertex:jx,bsdfs:Qx,iridescence_fragment:t1,bumpmap_pars_fragment:e1,clipping_planes_fragment:n1,clipping_planes_pars_fragment:i1,clipping_planes_pars_vertex:s1,clipping_planes_vertex:r1,color_fragment:o1,color_pars_fragment:a1,color_pars_vertex:c1,color_vertex:l1,common:h1,cube_uv_reflection_fragment:u1,defaultnormal_vertex:d1,displacementmap_pars_vertex:f1,displacementmap_vertex:p1,emissivemap_fragment:m1,emissivemap_pars_fragment:g1,colorspace_fragment:x1,colorspace_pars_fragment:_1,envmap_fragment:v1,envmap_common_pars_fragment:y1,envmap_pars_fragment:M1,envmap_pars_vertex:b1,envmap_physical_pars_fragment:D1,envmap_vertex:S1,fog_vertex:w1,fog_pars_vertex:T1,fog_fragment:E1,fog_pars_fragment:A1,gradientmap_pars_fragment:C1,lightmap_pars_fragment:R1,lights_lambert_fragment:I1,lights_lambert_pars_fragment:P1,lights_pars_begin:L1,lights_toon_fragment:U1,lights_toon_pars_fragment:k1,lights_phong_fragment:N1,lights_phong_pars_fragment:F1,lights_physical_fragment:O1,lights_physical_pars_fragment:B1,lights_fragment_begin:z1,lights_fragment_maps:V1,lights_fragment_end:H1,logdepthbuf_fragment:G1,logdepthbuf_pars_fragment:W1,logdepthbuf_pars_vertex:X1,logdepthbuf_vertex:q1,map_fragment:Y1,map_pars_fragment:Z1,map_particle_fragment:J1,map_particle_pars_fragment:$1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:j1,morphinstance_vertex:Q1,morphcolor_vertex:t_,morphnormal_vertex:e_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:c_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:f_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:x_,dithering_fragment:__,dithering_pars_fragment:v_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:S_,shadowmap_vertex:w_,shadowmask_pars_fragment:T_,skinbase_vertex:E_,skinning_pars_vertex:A_,skinning_vertex:C_,skinnormal_vertex:R_,specularmap_fragment:I_,specularmap_pars_fragment:P_,tonemapping_fragment:L_,tonemapping_pars_fragment:D_,transmission_fragment:U_,transmission_pars_fragment:k_,uv_pars_fragment:N_,uv_pars_vertex:F_,uv_vertex:O_,worldpos_vertex:B_,background_vert:z_,background_frag:V_,backgroundCube_vert:H_,backgroundCube_frag:G_,cube_vert:W_,cube_frag:X_,depth_vert:q_,depth_frag:Y_,distanceRGBA_vert:Z_,distanceRGBA_frag:J_,equirect_vert:$_,equirect_frag:K_,linedashed_vert:j_,linedashed_frag:Q_,meshbasic_vert:tv,meshbasic_frag:ev,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:ov,meshnormal_frag:av,meshphong_vert:cv,meshphong_frag:lv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:xv,sprite_vert:_v,sprite_frag:vv},at={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ii={basic:{uniforms:vn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:vn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ct(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:vn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:vn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:vn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new ct(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:vn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:vn([at.points,at.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:vn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:vn([at.common,at.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:vn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:vn([at.sprite,at.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:vn([at.common,at.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:vn([at.lights,at.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ii.physical={uniforms:vn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var dc={r:0,b:0,g:0},Ks=new Di,yv=new Jt;function Mv(n,t,e,i,s,r,o){let a=new ct(0),l=r===!0?0:1,h,c,u=null,d=0,f=null;function p(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?e:t).get(b)),b}function x(_){let b=!1,y=p(_);y===null?m(a,l):y&&y.isColor&&(m(y,1),b=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,b){let y=p(b);y&&(y.isCubeTexture||y.mapping===al)?(c===void 0&&(c=new qe(new Rs(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:oo(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ks.copy(b.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(Ks)),c.material.toneMapped=ae.getTransfer(y.colorSpace)!==ge,(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new qe(new rr(2,2),new Ni({name:"BackgroundMaterial",uniforms:oo(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=ae.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function m(_,b){_.getRGB(dc,rm(n)),i.buffers.color.setClear(dc.r,dc.g,dc.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g}}function bv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,P,V,O,G){let j=!1,q=u(O,V,P);r!==q&&(r=q,h(r.object)),j=f(M,O,V,G),j&&p(M,O,V,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(M,P,V,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function h(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function u(M,P,V){let O=V.wireframe===!0,G=i[M.id];G===void 0&&(G={},i[M.id]=G);let j=G[P.id];j===void 0&&(j={},G[P.id]=j);let q=j[O];return q===void 0&&(q=d(l()),j[O]=q),q}function d(M){let P=[],V=[],O=[];for(let G=0;G<e;G++)P[G]=0,V[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,P,V,O){let G=r.attributes,j=P.attributes,q=0,tt=V.getAttributes();for(let W in tt)if(tt[W].location>=0){let gt=G[W],Pt=j[W];if(Pt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Pt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Pt=M.instanceColor)),gt===void 0||gt.attribute!==Pt||Pt&&gt.data!==Pt.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function p(M,P,V,O){let G={},j=P.attributes,q=0,tt=V.getAttributes();for(let W in tt)if(tt[W].location>=0){let gt=j[W];gt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor));let Pt={};Pt.attribute=gt,gt&&gt.data&&(Pt.data=gt.data),G[W]=Pt,q++}r.attributes=G,r.attributesNum=q,r.index=O}function x(){let M=r.newAttributes;for(let P=0,V=M.length;P<V;P++)M[P]=0}function g(M){m(M,0)}function m(M,P){let V=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;V[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),G[M]!==P&&(n.vertexAttribDivisor(M,P),G[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let V=0,O=P.length;V<O;V++)P[V]!==M[V]&&(n.disableVertexAttribArray(V),P[V]=0)}function b(M,P,V,O,G,j,q){q===!0?n.vertexAttribIPointer(M,P,V,G,j):n.vertexAttribPointer(M,P,V,O,G,j)}function y(M,P,V,O){x();let G=O.attributes,j=V.getAttributes(),q=P.defaultAttributeValues;for(let tt in j){let W=j[tt];if(W.location>=0){let lt=G[tt];if(lt===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){let gt=lt.normalized,Pt=lt.itemSize,$t=t.get(lt);if($t===void 0)continue;let _e=$t.buffer,J=$t.type,rt=$t.bytesPerElement,Et=J===n.INT||J===n.UNSIGNED_INT||lt.gpuType===ad;if(lt.isInterleavedBufferAttribute){let ut=lt.data,Ft=ut.stride,Vt=lt.offset;if(ut.isInstancedInterleavedBuffer){for(let Kt=0;Kt<W.locationSize;Kt++)m(W.location+Kt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Kt=0;Kt<W.locationSize;Kt++)g(W.location+Kt);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Kt=0;Kt<W.locationSize;Kt++)b(W.location+Kt,Pt/W.locationSize,J,gt,Ft*rt,(Vt+Pt/W.locationSize*Kt)*rt,Et)}else{if(lt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut,lt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ut=0;ut<W.locationSize;ut++)g(W.location+ut);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let ut=0;ut<W.locationSize;ut++)b(W.location+ut,Pt/W.locationSize,J,gt,Pt*rt,Pt/W.locationSize*ut*rt,Et)}}else if(q!==void 0){let gt=q[tt];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(W.location,gt);break;case 3:n.vertexAttrib3fv(W.location,gt);break;case 4:n.vertexAttrib4fv(W.location,gt);break;default:n.vertexAttrib1fv(W.location,gt)}}}}_()}function C(){I();for(let M in i){let P=i[M];for(let V in P){let O=P[V];for(let G in O)c(O[G].object),delete O[G];delete P[V]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let V in P){let O=P[V];for(let G in O)c(O[G].object),delete O[G];delete P[V]}delete i[M.id]}function A(M){for(let P in i){let V=i[P];if(V[M.id]===void 0)continue;let O=V[M.id];for(let G in O)c(O[G].object),delete O[G];delete V[M.id]}}function I(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Sv(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,u){u!==0&&(n.drawArraysInstanced(i,h,c,u),e.update(c,i,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,i,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<h.length;p++)o(h[p],c[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=c[x]*d[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ui&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===pa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ns&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Li&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:S}}function Tv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ci,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?c(null):h();else{let _=r?0:i,b=_*4,y=m.clippingState||null;l.value=y,y=c(p,d,b,f);for(let C=0;C!==b;++C)y[C]=e[C];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=f;b!==x;++b,y+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ev(n){let t=new WeakMap;function e(o,a){return a===Wh?o.mapping=eo:a===Xh&&(o.mapping=no),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wh||a===Xh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Tu(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ao=class extends Oc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jr=4,sp=[.125,.215,.35,.446,.526,.582],er=20,Sh=new ao,rp=new ct,wh=null,Th=0,Eh=0,Ah=!1,Qs=(1+Math.sqrt(5))/2,Gr=1/Qs,op=[new L(-Qs,Gr,0),new L(Qs,Gr,0),new L(-Gr,0,Qs),new L(Gr,0,Qs),new L(0,Qs,-Gr),new L(0,Qs,Gr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wh,Th,Eh),this._renderer.xr.enabled=Ah,t.scissorTest=!1,fc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===eo||t.mapping===no?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:pa,format:ui,colorSpace:uo,depthBuffer:!1},s=ap(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ap(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Av(r)),this._blurMaterial=Cv(r,t,e)}return s}_compileMaterial(t){let e=new qe(this._lodPlanes[0],t);this._renderer.compile(e,Sh)}_sceneToCubeUV(t,e,i,s){let a=new kn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(rp),c.toneMapping=Ts,c.autoClear=!1;let f=new ki({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),p=new qe(new Rs,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(rp),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let b=this._cubeSize;fc(s,_*b,m>2?b:0,b,b),c.setRenderTarget(s),x&&c.render(p,a),c.render(t,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===eo||t.mapping===no;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;fc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Sh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=op[(s-r-1)%op.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new qe(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*er-1),x=r/p,g=isFinite(r)?1+Math.floor(c*x):er;g>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${er}`);let m=[],_=0;for(let A=0;A<er;++A){let I=A/x,T=Math.exp(-I*I/2);m.push(T),A===0?_+=T:A<g&&(_+=2*T)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let y=this._sizeLods[s],C=3*y*(s>b-Jr?s-b+Jr:0),S=4*(this._cubeSize-y);fc(e,C,S,3*y,2*y),l.setRenderTarget(e),l.render(u,Sh)}};function Av(n){let t=[],e=[],i=[],s=n,r=n-Jr+1+sp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Jr?l=sp[o-n+Jr-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),b=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,I=S>2?0:-1,T=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];_.set(T,x*p*S),b.set(d,g*p*S);let M=[S,S,S,S,S,S];y.set(M,m*p*S)}let C=new Qt;C.setAttribute("position",new ln(_,x)),C.setAttribute("uv",new ln(b,g)),C.setAttribute("faceIndex",new ln(y,m)),t.push(C),s>Jr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ap(n,t,e){let i=new is(n,t,e);return i.texture.mapping=al,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Cv(n,t,e){let i=new Float32Array(er),s=new L(0,1,0);return new Ni({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:md(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function cp(){return new Ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:md(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function lp(){return new Ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ws,depthTest:!1,depthWrite:!1})}function md(){return`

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
	`}function Rv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Wh||l===Xh,c=l===eo||l===no;if(h||c){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new zc(n)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new zc(n)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Iv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ko("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Pv(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let b=0,y=_.length;b<y;b+=3){let C=_[b+0],S=_[b+1],A=_[b+2];d.push(C,S,S,A,A,C)}}else if(p!==void 0){let _=p.array;x=p.version;for(let b=0,y=_.length/3-1;b<y;b+=3){let C=b+0,S=b+1,A=b+2;d.push(C,S,S,A,A,C)}}else return;let g=new(im(d)?Fc:Nc)(d,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function c(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Lv(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function h(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*o,p),e.update(f,i,p))}function c(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,i,1)}function u(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Dv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Uv(n,t,e){let i=new WeakMap,s=new Ne;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==u){let T=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*C*4*u),A=new kc(S,y,C,u);A.type=Li,A.needsUpdate=!0;let I=b*4;for(let M=0;M<u;M++){let P=g[M],V=m[M],O=_[M],G=y*C*4*M;for(let j=0;j<P.count;j++){let q=j*I;f===!0&&(s.fromBufferAttribute(P,j),S[G+q+0]=s.x,S[G+q+1]=s.y,S[G+q+2]=s.z,S[G+q+3]=0),p===!0&&(s.fromBufferAttribute(V,j),S[G+q+4]=s.x,S[G+q+5]=s.y,S[G+q+6]=s.z,S[G+q+7]=0),x===!0&&(s.fromBufferAttribute(O,j),S[G+q+8]=s.x,S[G+q+9]=s.y,S[G+q+10]=s.z,S[G+q+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new vt(y,C)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function kv(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Vc=class extends Tn{constructor(t,e,i,s,r,o,a,l,h,c=Kr){if(c!==Kr&&c!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Kr&&(i=sr),i===void 0&&c===so&&(i=io),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},am=new Tn,hp=new Vc(1,1),cm=new kc,lm=new Su,hm=new Bc,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function fo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ll(n,t){let e=dp[t];e===void 0&&(e=new Int32Array(t),dp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Nv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;mp.set(i),n.uniformMatrix2fv(this.addr,!1,mp),Qe(e,i)}}function Vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),Qe(e,i)}}function Hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;fp.set(i),n.uniformMatrix4fv(this.addr,!1,fp),Qe(e,i)}}function Gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function Yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function Kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hp.compareFunction=nm,r=hp):r=am,e.setTexture2D(t||r,s)}function jv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lm,s)}function Qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hm,s)}function ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cm,s)}function ey(n){switch(n){case 5126:return Nv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return zv;case 35675:return Vv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return Zv;case 36295:return Jv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return ty}}function ny(n,t){n.uniform1fv(this.addr,t)}function iy(n,t){let e=fo(t,this.size,2);n.uniform2fv(this.addr,e)}function sy(n,t){let e=fo(t,this.size,3);n.uniform3fv(this.addr,e)}function ry(n,t){let e=fo(t,this.size,4);n.uniform4fv(this.addr,e)}function oy(n,t){let e=fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ay(n,t){let e=fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cy(n,t){let e=fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ly(n,t){n.uniform1iv(this.addr,t)}function hy(n,t){n.uniform2iv(this.addr,t)}function uy(n,t){n.uniform3iv(this.addr,t)}function dy(n,t){n.uniform4iv(this.addr,t)}function fy(n,t){n.uniform1uiv(this.addr,t)}function py(n,t){n.uniform2uiv(this.addr,t)}function my(n,t){n.uniform3uiv(this.addr,t)}function gy(n,t){n.uniform4uiv(this.addr,t)}function xy(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||am,r[o])}function _y(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lm,r[o])}function vy(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hm,r[o])}function yy(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cm,r[o])}function My(n){switch(n){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return oy;case 35675:return ay;case 35676:return cy;case 5124:case 35670:return ly;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return yy}}var Eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ey(e.type)}},Au=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=My(e.type)}},Cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function gp(n,t){n.seq.push(t),n.map[t.id]=t}function by(n,t,e){let i=n.name,s=i.length;for(Ch.lastIndex=0;;){let r=Ch.exec(i),o=Ch.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){gp(e,h===void 0?new Eu(a,n,t):new Au(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Cu(a),gp(e,u)),e=u}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);by(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function xp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Sy=37297,wy=0;function Ty(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var _p=new Wt;function Ey(n){ae._getMatrix(_p,ae.workingColorSpace,n);let t=`mat3( ${_p.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case cl:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function vp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ty(n.getShaderSource(t),o)}else return s}function Ay(n,t){let e=Ey(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cy(n,t){let e;switch(t){case Og:e="Linear";break;case Bg:e="Reinhard";break;case zg:e="Cineon";break;case Vg:e="ACESFilmic";break;case Gg:e="AgX";break;case Wg:e="Neutral";break;case Hg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pc=new L;function Ry(){ae.getLuminanceCoefficients(pc);let n=pc.x.toFixed(4),t=pc.y.toFixed(4),e=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Py(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ly(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function jo(n){return n!==""}function yp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(n){return n.replace(Dy,ky)}var Uy=new Map;function ky(n,t){let e=qt[t];if(e===void 0){let i=Uy.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ru(e)}var Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(n){return n.replace(Ny,Fy)}function Fy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Oy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===od?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function By(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case eo:case no:t="ENVMAP_TYPE_CUBE";break;case al:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case no:t="ENVMAP_MODE_REFRACTION";break}return t}function Vy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wp:t="ENVMAP_BLENDING_MULTIPLY";break;case Ng:t="ENVMAP_BLENDING_MIX";break;case Fg:t="ENVMAP_BLENDING_ADD";break}return t}function Hy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Gy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Oy(e),h=By(e),c=zy(e),u=Vy(e),d=Hy(e),f=Iy(e),p=Py(r),x=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(jo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(g=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ts?"#define TONE_MAPPING":"",e.toneMapping!==Ts?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ts?Cy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Ay("linearToOutputTexel",e.outputColorSpace),Ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=Ru(o),o=yp(o,e),o=Mp(o,e),a=Ru(a),a=yp(a,e),a=Mp(a,e),o=bp(o),a=bp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=_+g+o,y=_+m+a,C=xp(s,s.VERTEX_SHADER,b),S=xp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(S).trim(),j=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,S);else{let tt=vp(s,C,"vertex"),W=vp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+tt+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||G==="")&&(q=!1);q&&(P.diagnostics={runnable:j,programLog:V,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(C),s.deleteShader(S),I=new Qr(s,x),T=Ly(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Sy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=S,this}var Wy=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pu(t),e.set(t,i)),i}},Pu=class{constructor(t){this.id=Wy++,this.code=t,this.usedTimes=0}};function Xy(n,t,e,i,s,r,o){let a=new aa,l=new Iu,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return h.add(T),T===0?"uv":`uv${T}`}function g(T,M,P,V,O){let G=V.fog,j=O.geometry,q=T.isMeshStandardMaterial?V.environment:null,tt=(T.isMeshStandardMaterial?e:t).get(T.envMap||q),W=tt&&tt.mapping===al?tt.image.height:null,lt=p[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let gt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pt=gt!==void 0?gt.length:0,$t=0;j.morphAttributes.position!==void 0&&($t=1),j.morphAttributes.normal!==void 0&&($t=2),j.morphAttributes.color!==void 0&&($t=3);let _e,J,rt,Et;if(lt){let pe=Ii[lt];_e=pe.vertexShader,J=pe.fragmentShader}else _e=T.vertexShader,J=T.fragmentShader,l.update(T),rt=l.getVertexShaderID(T),Et=l.getFragmentShaderID(T);let ut=n.getRenderTarget(),Ft=n.state.buffers.depth.getReversed(),Vt=O.isInstancedMesh===!0,Kt=O.isBatchedMesh===!0,Pe=!!T.map,re=!!T.matcap,Ve=!!tt,F=!!T.aoMap,Xn=!!T.lightMap,ee=!!T.bumpMap,ne=!!T.normalMap,kt=!!T.displacementMap,we=!!T.emissiveMap,Dt=!!T.metalnessMap,R=!!T.roughnessMap,w=T.anisotropy>0,B=T.clearcoat>0,$=T.dispersion>0,Q=T.iridescence>0,Z=T.sheen>0,At=T.transmission>0,dt=w&&!!T.anisotropyMap,_t=B&&!!T.clearcoatMap,oe=B&&!!T.clearcoatNormalMap,it=B&&!!T.clearcoatRoughnessMap,yt=Q&&!!T.iridescenceMap,Nt=Q&&!!T.iridescenceThicknessMap,Ot=Z&&!!T.sheenColorMap,Mt=Z&&!!T.sheenRoughnessMap,ie=!!T.specularMap,Xt=!!T.specularColorMap,be=!!T.specularIntensityMap,U=At&&!!T.transmissionMap,ht=At&&!!T.thicknessMap,Y=!!T.gradientMap,K=!!T.alphaMap,mt=T.alphaTest>0,ft=!!T.alphaHash,Ht=!!T.extensions,ke=Ts;T.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ke=n.toneMapping);let dn={shaderID:lt,shaderType:T.type,shaderName:T.name,vertexShader:_e,fragmentShader:J,defines:T.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Kt,batchingColor:Kt&&O._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&O.instanceColor!==null,instancingMorph:Vt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:uo,alphaToCoverage:!!T.alphaToCoverage,map:Pe,matcap:re,envMap:Ve,envMapMode:Ve&&tt.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:Xn,bumpMap:ee,normalMap:ne,displacementMap:d&&kt,emissiveMap:we,normalMapObjectSpace:ne&&T.normalMapType===Zg,normalMapTangentSpace:ne&&T.normalMapType===em,metalnessMap:Dt,roughnessMap:R,anisotropy:w,anisotropyMap:dt,clearcoat:B,clearcoatMap:_t,clearcoatNormalMap:oe,clearcoatRoughnessMap:it,dispersion:$,iridescence:Q,iridescenceMap:yt,iridescenceThicknessMap:Nt,sheen:Z,sheenColorMap:Ot,sheenRoughnessMap:Mt,specularMap:ie,specularColorMap:Xt,specularIntensityMap:be,transmission:At,transmissionMap:U,thicknessMap:ht,gradientMap:Y,opaque:T.transparent===!1&&T.blending===$r&&T.alphaToCoverage===!1,alphaMap:K,alphaTest:mt,alphaHash:ft,combine:T.combine,mapUv:Pe&&x(T.map.channel),aoMapUv:F&&x(T.aoMap.channel),lightMapUv:Xn&&x(T.lightMap.channel),bumpMapUv:ee&&x(T.bumpMap.channel),normalMapUv:ne&&x(T.normalMap.channel),displacementMapUv:kt&&x(T.displacementMap.channel),emissiveMapUv:we&&x(T.emissiveMap.channel),metalnessMapUv:Dt&&x(T.metalnessMap.channel),roughnessMapUv:R&&x(T.roughnessMap.channel),anisotropyMapUv:dt&&x(T.anisotropyMap.channel),clearcoatMapUv:_t&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(T.sheenRoughnessMap.channel),specularMapUv:ie&&x(T.specularMap.channel),specularColorMapUv:Xt&&x(T.specularColorMap.channel),specularIntensityMapUv:be&&x(T.specularIntensityMap.channel),transmissionMapUv:U&&x(T.transmissionMap.channel),thicknessMapUv:ht&&x(T.thicknessMap.channel),alphaMapUv:K&&x(T.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ne||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(Pe||K),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ft,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:$t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:Pe&&T.map.isVideoTexture===!0&&ae.getTransfer(T.map.colorSpace)===ge,decodeVideoTextureEmissive:we&&T.emissiveMap.isVideoTexture===!0&&ae.getTransfer(T.emissiveMap.colorSpace)===ge,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ke,flipSided:T.side===wn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ht&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&T.extensions.multiDraw===!0||Kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return dn.vertexUv1s=h.has(1),dn.vertexUv2s=h.has(2),dn.vertexUv3s=h.has(3),h.clear(),dn}function m(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)M.push(P),M.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(_(M,T),b(M,T),M.push(n.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function _(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function b(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let M=p[T.type],P;if(M){let V=Ii[M];P=kx.clone(V.uniforms)}else P=T.uniforms;return P}function C(T,M){let P;for(let V=0,O=c.length;V<O;V++){let G=c[V];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new Gy(n,M,T,r),c.push(P)),P}function S(T){if(--T.usedTimes===0){let M=c.indexOf(T);c[M]=c[c.length-1],c.pop(),T.destroy()}}function A(T){l.remove(T)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:I}}function qy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Yy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,d){e.length>1&&e.sort(u||Yy),i.length>1&&i.sort(d||wp),s.length>1&&s.sort(d||wp)}function c(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function Zy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Tp,n.set(i,[o])):s>=r.length?(o=new Tp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ct};break;case"SpotLight":e={position:new L,direction:new L,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":e={color:new ct,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function $y(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ky=0;function jy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qy(n){let t=new Jy,e=$y(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let s=new L,r=new Jt,o=new Jt;function a(h){let c=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,b=0,y=0,C=0,S=0,A=0;h.sort(jy);for(let T=0,M=h.length;T<M;T++){let P=h[T],V=P.color,O=P.intensity,G=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=V.r*O,u+=V.g*O,d+=V.b*O;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],O);A++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,W=e.get(P);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=P.shadow.matrix,_++}i.directional[f]=q,f++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(V).multiplyScalar(O),q.distance=G,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[x]=q;let tt=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,tt.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[x]=tt.matrix,P.castShadow){let W=e.get(P);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=j,y++}x++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(V).multiplyScalar(O),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=q,g++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let tt=P.shadow,W=e.get(P);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,W.shadowCameraNear=tt.camera.near,W.shadowCameraFar=tt.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=j,i.pointShadowMatrix[p]=P.shadow.matrix,b++}i.point[p]=q,p++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(O),q.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[m]=q,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==_||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==C||I.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+C-S,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,I.directionalLength=f,I.pointLength=p,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=_,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=C,I.numLightProbes=A,i.version=Ky++)}function l(h,c){let u=0,d=0,f=0,p=0,x=0,g=c.matrixWorldInverse;for(let m=0,_=h.length;m<_;m++){let b=h[m];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Ep(n){let t=new Qy(n),e=[],i=[];function s(c){h.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function tM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ep(n),t.set(s,[a])):r>=o.length?(a=new Ep(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lu=class extends Ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Du=class extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},eM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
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
}`;function iM(n,t,e){let i=new ca,s=new vt,r=new vt,o=new Ne,a=new Lu({depthPacking:Yg}),l=new Du,h={},c=e.maxTextureSize,u={[Es]:wn,[wn]:Es,[Ke]:Ke},d=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:eM,fragmentShader:nM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Qt;p.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gp;let m=this.type;this.render=function(S,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let T=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),V=n.state;V.setBlending(ws),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=m!==ji&&this.type===ji,G=m===ji&&this.type!==ji;for(let j=0,q=S.length;j<q;j++){let tt=S[j],W=tt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let lt=W.getFrameExtents();if(s.multiply(lt),r.copy(W.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/lt.x),s.x=r.x*lt.x,W.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/lt.y),s.y=r.y*lt.y,W.mapSize.y=r.y)),W.map===null||O===!0||G===!0){let Pt=this.type!==ji?{minFilter:Nn,magFilter:Nn}:{};W.map!==null&&W.map.dispose(),W.map=new is(s.x,s.y,Pt),W.map.texture.name=tt.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let gt=W.getViewportCount();for(let Pt=0;Pt<gt;Pt++){let $t=W.getViewport(Pt);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),V.viewport(o),W.updateMatrices(tt,Pt),i=W.getFrustum(),y(A,I,W.camera,tt,this.type)}W.isPointLightShadow!==!0&&this.type===ji&&_(W,I),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(T,M,P)};function _(S,A){let I=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new is(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,I,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,I,f,x,null)}function b(S,A,I,T){let M=null,P=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=M.uuid,O=A.uuid,G=h[V];G===void 0&&(G={},h[V]=G);let j=G[O];j===void 0&&(j=M.clone(),G[O]=j,A.addEventListener("dispose",C)),M=j}if(M.visible=A.visible,M.wireframe=A.wireframe,T===ji?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=n.properties.get(M);V.light=I}return M}function y(S,A,I,T,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ji)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let O=t.update(S),G=S.material;if(Array.isArray(G)){let j=O.groups;for(let q=0,tt=j.length;q<tt;q++){let W=j[q],lt=G[W.materialIndex];if(lt&&lt.visible){let gt=b(S,lt,T,M);S.onBeforeShadow(n,S,A,I,O,gt,W),n.renderBufferDirect(I,null,O,gt,S,W),S.onAfterShadow(n,S,A,I,O,gt,W)}}}else if(G.visible){let j=b(S,G,T,M);S.onBeforeShadow(n,S,A,I,O,j,null),n.renderBufferDirect(I,null,O,j,S,null),S.onAfterShadow(n,S,A,I,O,j,null)}}let V=S.children;for(let O=0,G=V.length;O<G;O++)y(V[O],A,I,T,M)}function C(S){S.target.removeEventListener("dispose",C);for(let I in h){let T=h[I],M=S.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var sM={[Fh]:Oh,[Bh]:Hh,[zh]:Gh,[to]:Vh,[Oh]:Fh,[Hh]:Bh,[Gh]:zh,[Vh]:to};function rM(n,t){function e(){let U=!1,ht=new Ne,Y=null,K=new Ne(0,0,0,0);return{setMask:function(mt){Y!==mt&&!U&&(n.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){U=mt},setClear:function(mt,ft,Ht,ke,dn){dn===!0&&(mt*=ke,ft*=ke,Ht*=ke),ht.set(mt,ft,Ht,ke),K.equals(ht)===!1&&(n.clearColor(mt,ft,Ht,ke),K.copy(ht))},reset:function(){U=!1,Y=null,K.set(-1,0,0,0)}}}function i(){let U=!1,ht=!1,Y=null,K=null,mt=null;return{setReversed:function(ft){if(ht!==ft){let Ht=t.get("EXT_clip_control");ht?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let ke=mt;mt=null,this.setClear(ke)}ht=ft},getReversed:function(){return ht},setTest:function(ft){ft?ut(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!U&&(n.depthMask(ft),Y=ft)},setFunc:function(ft){if(ht&&(ft=sM[ft]),K!==ft){switch(ft){case Fh:n.depthFunc(n.NEVER);break;case Oh:n.depthFunc(n.ALWAYS);break;case Bh:n.depthFunc(n.LESS);break;case to:n.depthFunc(n.LEQUAL);break;case zh:n.depthFunc(n.EQUAL);break;case Vh:n.depthFunc(n.GEQUAL);break;case Hh:n.depthFunc(n.GREATER);break;case Gh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ft}},setLocked:function(ft){U=ft},setClear:function(ft){mt!==ft&&(ht&&(ft=1-ft),n.clearDepth(ft),mt=ft)},reset:function(){U=!1,Y=null,K=null,mt=null,ht=!1}}}function s(){let U=!1,ht=null,Y=null,K=null,mt=null,ft=null,Ht=null,ke=null,dn=null;return{setTest:function(pe){U||(pe?ut(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(pe){ht!==pe&&!U&&(n.stencilMask(pe),ht=pe)},setFunc:function(pe,ii,Xi){(Y!==pe||K!==ii||mt!==Xi)&&(n.stencilFunc(pe,ii,Xi),Y=pe,K=ii,mt=Xi)},setOp:function(pe,ii,Xi){(ft!==pe||Ht!==ii||ke!==Xi)&&(n.stencilOp(pe,ii,Xi),ft=pe,Ht=ii,ke=Xi)},setLocked:function(pe){U=pe},setClear:function(pe){dn!==pe&&(n.clearStencil(pe),dn=pe)},reset:function(){U=!1,ht=null,Y=null,K=null,mt=null,ft=null,Ht=null,ke=null,dn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,b=null,y=null,C=null,S=null,A=new ct(0,0,0),I=0,T=!1,M=null,P=null,V=null,O=null,G=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,tt=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=tt>=2);let lt=null,gt={},Pt=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),_e=new Ne().fromArray(Pt),J=new Ne().fromArray($t);function rt(U,ht,Y,K){let mt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(U,ft),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<Y;Ht++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(ht+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return ft}let Et={};Et[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(to),ee(!1),ne(Rf),ut(n.CULL_FACE),F(ws);function ut(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function Ft(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function Vt(U,ht){return u[U]!==ht?(n.bindFramebuffer(U,ht),u[U]=ht,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Kt(U,ht){let Y=f,K=!1;if(U){Y=d.get(ht),Y===void 0&&(Y=[],d.set(ht,Y));let mt=U.textures;if(Y.length!==mt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Ht=mt.length;ft<Ht;ft++)Y[ft]=n.COLOR_ATTACHMENT0+ft;Y.length=mt.length,K=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,K=!0);K&&n.drawBuffers(Y)}function Pe(U){return p!==U?(n.useProgram(U),p=U,!0):!1}let re={[tr]:n.FUNC_ADD,[vg]:n.FUNC_SUBTRACT,[yg]:n.FUNC_REVERSE_SUBTRACT};re[Mg]=n.MIN,re[bg]=n.MAX;let Ve={[Sg]:n.ZERO,[wg]:n.ONE,[Tg]:n.SRC_COLOR,[kh]:n.SRC_ALPHA,[Pg]:n.SRC_ALPHA_SATURATE,[Rg]:n.DST_COLOR,[Ag]:n.DST_ALPHA,[Eg]:n.ONE_MINUS_SRC_COLOR,[Nh]:n.ONE_MINUS_SRC_ALPHA,[Ig]:n.ONE_MINUS_DST_COLOR,[Cg]:n.ONE_MINUS_DST_ALPHA,[Lg]:n.CONSTANT_COLOR,[Dg]:n.ONE_MINUS_CONSTANT_COLOR,[Ug]:n.CONSTANT_ALPHA,[kg]:n.ONE_MINUS_CONSTANT_ALPHA};function F(U,ht,Y,K,mt,ft,Ht,ke,dn,pe){if(U===ws){x===!0&&(Ft(n.BLEND),x=!1);return}if(x===!1&&(ut(n.BLEND),x=!0),U!==_g){if(U!==g||pe!==T){if((m!==tr||y!==tr)&&(n.blendEquation(n.FUNC_ADD),m=tr,y=tr),pe)switch(U){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFunc(n.ONE,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,b=null,C=null,S=null,A.set(0,0,0),I=0,g=U,T=pe}return}mt=mt||ht,ft=ft||Y,Ht=Ht||K,(ht!==m||mt!==y)&&(n.blendEquationSeparate(re[ht],re[mt]),m=ht,y=mt),(Y!==_||K!==b||ft!==C||Ht!==S)&&(n.blendFuncSeparate(Ve[Y],Ve[K],Ve[ft],Ve[Ht]),_=Y,b=K,C=ft,S=Ht),(ke.equals(A)===!1||dn!==I)&&(n.blendColor(ke.r,ke.g,ke.b,dn),A.copy(ke),I=dn),g=U,T=!1}function Xn(U,ht){U.side===Ke?Ft(n.CULL_FACE):ut(n.CULL_FACE);let Y=U.side===wn;ht&&(Y=!Y),ee(Y),U.blending===$r&&U.transparent===!1?F(ws):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let K=U.stencilWrite;a.setTest(K),K&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),we(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function ne(U){U!==gg?(ut(n.CULL_FACE),U!==P&&(U===Rf?n.cullFace(n.BACK):U===xg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),P=U}function kt(U){U!==V&&(q&&n.lineWidth(U),V=U)}function we(U,ht,Y){U?(ut(n.POLYGON_OFFSET_FILL),(O!==ht||G!==Y)&&(n.polygonOffset(ht,Y),O=ht,G=Y)):Ft(n.POLYGON_OFFSET_FILL)}function Dt(U){U?ut(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function R(U){U===void 0&&(U=n.TEXTURE0+j-1),lt!==U&&(n.activeTexture(U),lt=U)}function w(U,ht,Y){Y===void 0&&(lt===null?Y=n.TEXTURE0+j-1:Y=lt);let K=gt[Y];K===void 0&&(K={type:void 0,texture:void 0},gt[Y]=K),(K.type!==U||K.texture!==ht)&&(lt!==Y&&(n.activeTexture(Y),lt=Y),n.bindTexture(U,ht||Et[U]),K.type=U,K.texture=ht)}function B(){let U=gt[lt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(U){_e.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),_e.copy(U))}function Mt(U){J.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function ie(U,ht){let Y=h.get(ht);Y===void 0&&(Y=new WeakMap,h.set(ht,Y));let K=Y.get(U);K===void 0&&(K=n.getUniformBlockIndex(ht,U.name),Y.set(U,K))}function Xt(U,ht){let K=h.get(ht).get(U);l.get(ht)!==K&&(n.uniformBlockBinding(ht,K,U.__bindingPointIndex),l.set(ht,K))}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},lt=null,gt={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,b=null,y=null,C=null,S=null,A=new ct(0,0,0),I=0,T=!1,M=null,P=null,V=null,O=null,G=null,_e.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ft,bindFramebuffer:Vt,drawBuffers:Kt,useProgram:Pe,setBlending:F,setMaterial:Xn,setFlipSided:ee,setCullFace:ne,setLineWidth:kt,setPolygonOffset:we,setScissorTest:Dt,activeTexture:R,bindTexture:w,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:yt,texImage3D:Nt,updateUBOMapping:ie,uniformBlockBinding:Xt,texStorage2D:oe,texStorage3D:it,texSubImage2D:Z,texSubImage3D:At,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Ot,viewport:Mt,reset:be}}function Ap(n,t,e,i){let s=oM(i);switch(e){case Jp:return n*t;case Kp:return n*t;case jp:return n*t*2;case hd:return n*t/s.components*s.byteLength;case ud:return n*t/s.components*s.byteLength;case Qp:return n*t*2/s.components*s.byteLength;case dd:return n*t*2/s.components*s.byteLength;case $p:return n*t*3/s.components*s.byteLength;case ui:return n*t*4/s.components*s.byteLength;case fd:return n*t*4/s.components*s.byteLength;case Tc:case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ac:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zh:case $h:return Math.max(n,16)*Math.max(t,8)/4;case Yh:case Jh:return Math.max(n,8)*Math.max(t,8)/2;case Kh:case jh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case su:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ru:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case cu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case du:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Rc:case pu:case mu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tm:case gu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xu:case _u:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function oM(n){switch(n){case ns:case qp:return{byteLength:1,components:1};case ra:case Yp:case pa:return{byteLength:2,components:1};case cd:case ld:return{byteLength:2,components:4};case sr:case ad:case Li:return{byteLength:4,components:1};case Zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function aM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new vt,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return f?new OffscreenCanvas(R,w):Dc("canvas")}function x(R,w,B){let $=1,Q=Dt(R);if((Q.width>B||Q.height>B)&&($=B/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor($*Q.width),At=Math.floor($*Q.height);u===void 0&&(u=p(Z,At));let dt=w?p(Z,At):u;return dt.width=Z,dt.height=At,dt.getContext("2d").drawImage(R,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+At+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,w,B,$,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=w;if(w===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),w===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),w===n.RGBA){let At=Q?cl:ae.getTransfer($);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=At===ge?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(R,w){let B;return R?w===null||w===sr||w===io?B=n.DEPTH24_STENCIL8:w===Li?B=n.DEPTH32F_STENCIL8:w===ra&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===sr||w===io?B=n.DEPTH_COMPONENT24:w===Li?B=n.DEPTH_COMPONENT32F:w===ra&&(B=n.DEPTH_COMPONENT16),B}function C(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nn&&R.minFilter!==Pi?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){let w=R.target;w.removeEventListener("dispose",S),I(w),w.isVideoTexture&&c.delete(w)}function A(R){let w=R.target;w.removeEventListener("dispose",A),M(w)}function I(R){let w=i.get(R);if(w.__webglInit===void 0)return;let B=R.source,$=d.get(B);if($){let Q=$[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(R),Object.keys($).length===0&&d.delete(B)}i.remove(R)}function T(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let B=R.source,$=d.get(B);delete $[w.__cacheKey],o.memory.textures--}function M(R){let w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let Q=0;Q<w.__webglFramebuffer[$].length;Q++)n.deleteFramebuffer(w.__webglFramebuffer[$][Q]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let B=R.textures;for(let $=0,Q=B.length;$<Q;$++){let Z=i.get(B[$]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(B[$])}i.remove(R)}let P=0;function V(){P=0}function O(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function G(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function j(R,w){let B=i.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,R,w);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function q(R,w){let B=i.get(R);if(R.version>0&&B.__version!==R.version){J(B,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function tt(R,w){let B=i.get(R);if(R.version>0&&B.__version!==R.version){J(B,R,w);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function W(R,w){let B=i.get(R);if(R.version>0&&B.__version!==R.version){rt(B,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}let lt={[sa]:n.REPEAT,[nr]:n.CLAMP_TO_EDGE,[qh]:n.MIRRORED_REPEAT},gt={[Nn]:n.NEAREST,[Xg]:n.NEAREST_MIPMAP_NEAREST,[Za]:n.NEAREST_MIPMAP_LINEAR,[Pi]:n.LINEAR,[eh]:n.LINEAR_MIPMAP_NEAREST,[ir]:n.LINEAR_MIPMAP_LINEAR},Pt={[Jg]:n.NEVER,[ex]:n.ALWAYS,[$g]:n.LESS,[nm]:n.LEQUAL,[Kg]:n.EQUAL,[tx]:n.GEQUAL,[jg]:n.GREATER,[Qg]:n.NOTEQUAL};function $t(R,w){if(w.type===Li&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Pi||w.magFilter===eh||w.magFilter===Za||w.magFilter===ir||w.minFilter===Pi||w.minFilter===eh||w.minFilter===Za||w.minFilter===ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,lt[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,lt[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,lt[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,gt[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,gt[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==Za&&w.minFilter!==ir||w.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function _e(R,w){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",S));let $=w.source,Q=d.get($);Q===void 0&&(Q={},d.set($,Q));let Z=G(w);if(Z!==R.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[Z].usedTimes++;let At=Q[R.__cacheKey];At!==void 0&&(Q[R.__cacheKey].usedTimes--,At.usedTimes===0&&T(w)),R.__cacheKey=Z,R.__webglTexture=Q[Z].texture}return B}function J(R,w,B){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);let Q=_e(R,w),Z=w.source;e.bindTexture($,R.__webglTexture,n.TEXTURE0+B);let At=i.get(Z);if(Z.version!==At.__version||Q===!0){e.activeTexture(n.TEXTURE0+B);let dt=ae.getPrimaries(ae.workingColorSpace),_t=w.colorSpace===Ss?null:ae.getPrimaries(w.colorSpace),oe=w.colorSpace===Ss||dt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let it=x(w.image,!1,s.maxTextureSize);it=we(w,it);let yt=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type),Ot=b(w.internalFormat,yt,Nt,w.colorSpace,w.isVideoTexture);$t($,w);let Mt,ie=w.mipmaps,Xt=w.isVideoTexture!==!0,be=At.__version===void 0||Q===!0,U=Z.dataReady,ht=C(w,it);if(w.isDepthTexture)Ot=y(w.format===so,w.type),be&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,Ot,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Ot,it.width,it.height,0,yt,Nt,null));else if(w.isDataTexture)if(ie.length>0){Xt&&be&&e.texStorage2D(n.TEXTURE_2D,ht,Ot,ie[0].width,ie[0].height);for(let Y=0,K=ie.length;Y<K;Y++)Mt=ie[Y],Xt?U&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,yt,Nt,Mt.data):e.texImage2D(n.TEXTURE_2D,Y,Ot,Mt.width,Mt.height,0,yt,Nt,Mt.data);w.generateMipmaps=!1}else Xt?(be&&e.texStorage2D(n.TEXTURE_2D,ht,Ot,it.width,it.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,yt,Nt,it.data)):e.texImage2D(n.TEXTURE_2D,0,Ot,it.width,it.height,0,yt,Nt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xt&&be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,Ot,ie[0].width,ie[0].height,it.depth);for(let Y=0,K=ie.length;Y<K;Y++)if(Mt=ie[Y],w.format!==ui)if(yt!==null)if(Xt){if(U)if(w.layerUpdates.size>0){let mt=Ap(Mt.width,Mt.height,w.format,w.type);for(let ft of w.layerUpdates){let Ht=Mt.data.subarray(ft*mt/Mt.data.BYTES_PER_ELEMENT,(ft+1)*mt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ft,Mt.width,Mt.height,1,yt,Ht)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,it.depth,yt,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Ot,Mt.width,Mt.height,it.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,it.depth,yt,Nt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Ot,Mt.width,Mt.height,it.depth,0,yt,Nt,Mt.data)}else{Xt&&be&&e.texStorage2D(n.TEXTURE_2D,ht,Ot,ie[0].width,ie[0].height);for(let Y=0,K=ie.length;Y<K;Y++)Mt=ie[Y],w.format!==ui?yt!==null?Xt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Ot,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?U&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,yt,Nt,Mt.data):e.texImage2D(n.TEXTURE_2D,Y,Ot,Mt.width,Mt.height,0,yt,Nt,Mt.data)}else if(w.isDataArrayTexture)if(Xt){if(be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,Ot,it.width,it.height,it.depth),U)if(w.layerUpdates.size>0){let Y=Ap(it.width,it.height,w.format,w.type);for(let K of w.layerUpdates){let mt=it.data.subarray(K*Y/it.data.BYTES_PER_ELEMENT,(K+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,yt,Nt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Nt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,it.width,it.height,it.depth,0,yt,Nt,it.data);else if(w.isData3DTexture)Xt?(be&&e.texStorage3D(n.TEXTURE_3D,ht,Ot,it.width,it.height,it.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Nt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,it.width,it.height,it.depth,0,yt,Nt,it.data);else if(w.isFramebufferTexture){if(be)if(Xt)e.texStorage2D(n.TEXTURE_2D,ht,Ot,it.width,it.height);else{let Y=it.width,K=it.height;for(let mt=0;mt<ht;mt++)e.texImage2D(n.TEXTURE_2D,mt,Ot,Y,K,0,yt,Nt,null),Y>>=1,K>>=1}}else if(ie.length>0){if(Xt&&be){let Y=Dt(ie[0]);e.texStorage2D(n.TEXTURE_2D,ht,Ot,Y.width,Y.height)}for(let Y=0,K=ie.length;Y<K;Y++)Mt=ie[Y],Xt?U&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,yt,Nt,Mt):e.texImage2D(n.TEXTURE_2D,Y,Ot,yt,Nt,Mt);w.generateMipmaps=!1}else if(Xt){if(be){let Y=Dt(it);e.texStorage2D(n.TEXTURE_2D,ht,Ot,Y.width,Y.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Nt,it)}else e.texImage2D(n.TEXTURE_2D,0,Ot,yt,Nt,it);g(w)&&m($),At.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function rt(R,w,B){if(w.image.length!==6)return;let $=_e(R,w),Q=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let Z=i.get(Q);if(Q.version!==Z.__version||$===!0){e.activeTexture(n.TEXTURE0+B);let At=ae.getPrimaries(ae.workingColorSpace),dt=w.colorSpace===Ss?null:ae.getPrimaries(w.colorSpace),_t=w.colorSpace===Ss||At===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let oe=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,yt=[];for(let K=0;K<6;K++)!oe&&!it?yt[K]=x(w.image[K],!0,s.maxCubemapSize):yt[K]=it?w.image[K].image:w.image[K],yt[K]=we(w,yt[K]);let Nt=yt[0],Ot=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type),ie=b(w.internalFormat,Ot,Mt,w.colorSpace),Xt=w.isVideoTexture!==!0,be=Z.__version===void 0||$===!0,U=Q.dataReady,ht=C(w,Nt);$t(n.TEXTURE_CUBE_MAP,w);let Y;if(oe){Xt&&be&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,ie,Nt.width,Nt.height);for(let K=0;K<6;K++){Y=yt[K].mipmaps;for(let mt=0;mt<Y.length;mt++){let ft=Y[mt];w.format!==ui?Ot!==null?Xt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,ft.width,ft.height,Ot,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,ie,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,ft.width,ft.height,Ot,Mt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,ie,ft.width,ft.height,0,Ot,Mt,ft.data)}}}else{if(Y=w.mipmaps,Xt&&be){Y.length>0&&ht++;let K=Dt(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,ie,K.width,K.height)}for(let K=0;K<6;K++)if(it){Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,yt[K].width,yt[K].height,Ot,Mt,yt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ie,yt[K].width,yt[K].height,0,Ot,Mt,yt[K].data);for(let mt=0;mt<Y.length;mt++){let Ht=Y[mt].image[K].image;Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,Ht.width,Ht.height,Ot,Mt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,ie,Ht.width,Ht.height,0,Ot,Mt,Ht.data)}}else{Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ot,Mt,yt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ie,Ot,Mt,yt[K]);for(let mt=0;mt<Y.length;mt++){let ft=Y[mt];Xt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,Ot,Mt,ft.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,ie,Ot,Mt,ft.image[K])}}}g(w)&&m(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Et(R,w,B,$,Q,Z){let At=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),_t=b(B.internalFormat,At,dt,B.colorSpace),oe=i.get(w),it=i.get(B);if(it.__renderTarget=w,!oe.__hasExternalTextures){let yt=Math.max(1,w.width>>Z),Nt=Math.max(1,w.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,_t,yt,Nt,w.depth,0,At,dt,null):e.texImage2D(Q,Z,_t,yt,Nt,0,At,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ne(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Q,it.__webglTexture,0,ee(w)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Q,it.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(R,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let $=w.depthTexture,Q=$&&$.isDepthTexture?$.type:null,Z=y(w.stencilBuffer,Q),At=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=ee(w);ne(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,Z,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,R)}else{let $=w.textures;for(let Q=0;Q<$.length;Q++){let Z=$[Q],At=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),_t=b(Z.internalFormat,At,dt,Z.colorSpace),oe=ee(w);B&&ne(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,_t,w.width,w.height):ne(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,_t,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,_t,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),j(w.depthTexture,0);let Q=$.__webglTexture,Z=ee(w);if(w.depthTexture.format===Kr)ne(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(w.depthTexture.format===so)ne(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Vt(R){let w=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=$}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ft(w.__webglFramebuffer,R)}else if(B){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),ut(w.__webglDepthbuffer[$],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ut(w.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(R,w,B){let $=i.get(R);w!==void 0&&Et($.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Vt(R)}function Pe(R){let w=R.texture,B=i.get(R),$=i.get(w);R.addEventListener("dispose",A);let Q=R.textures,Z=R.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let _t=0;_t<w.mipmaps.length;_t++)B.__webglFramebuffer[dt][_t]=n.createFramebuffer()}else B.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)B.__webglFramebuffer[dt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(At)for(let dt=0,_t=Q.length;dt<_t;dt++){let oe=i.get(Q[dt]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ne(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<Q.length;dt++){let _t=Q[dt];B.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);let oe=r.convert(_t.format,_t.colorSpace),it=r.convert(_t.type),yt=b(_t.internalFormat,oe,it,_t.colorSpace,R.isXRRenderTarget===!0),Nt=ee(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,yt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),$t(n.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)Et(B.__webglFramebuffer[dt][_t],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else Et(B.__webglFramebuffer[dt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let dt=0,_t=Q.length;dt<_t;dt++){let oe=Q[dt],it=i.get(oe);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),$t(n.TEXTURE_2D,oe),Et(B.__webglFramebuffer,R,oe,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),g(oe)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,$.__webglTexture),$t(dt,w),w.mipmaps&&w.mipmaps.length>0)for(let _t=0;_t<w.mipmaps.length;_t++)Et(B.__webglFramebuffer[_t],R,w,n.COLOR_ATTACHMENT0,dt,_t);else Et(B.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,dt,0);g(w)&&m(dt),e.unbindTexture()}R.depthBuffer&&Vt(R)}function re(R){let w=R.textures;for(let B=0,$=w.length;B<$;B++){let Q=w[B];if(g(Q)){let Z=_(R),At=i.get(Q).__webglTexture;e.bindTexture(Z,At),m(Z),e.unbindTexture()}}}let Ve=[],F=[];function Xn(R){if(R.samples>0){if(ne(R)===!1){let w=R.textures,B=R.width,$=R.height,Q=n.COLOR_BUFFER_BIT,Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(R),dt=w.length>1;if(dt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[_t]);let oe=i.get(w[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,B,$,0,0,B,$,Q,n.NEAREST),l===!0&&(Ve.length=0,F.length=0,Ve.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ve.push(Z),F.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,At.__webglColorRenderbuffer[_t]);let oe=i.get(w[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,oe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ee(R){return Math.min(s.maxSamples,R.samples)}function ne(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function kt(R){let w=o.render.frame;c.get(R)!==w&&(c.set(R,w),R.update())}function we(R,w){let B=R.colorSpace,$=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==uo&&B!==Ss&&(ae.getTransfer(B)===ge?($!==ui||Q!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function Dt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=O,this.resetTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=q,this.setTexture3D=tt,this.setTextureCube=W,this.rebindTextures=Kt,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Xn,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ne}function cM(n,t){function e(i,s=Ss){let r,o=ae.getTransfer(s);if(i===ns)return n.UNSIGNED_BYTE;if(i===cd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ld)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qp)return n.BYTE;if(i===Yp)return n.SHORT;if(i===ra)return n.UNSIGNED_SHORT;if(i===ad)return n.INT;if(i===sr)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===pa)return n.HALF_FLOAT;if(i===Jp)return n.ALPHA;if(i===$p)return n.RGB;if(i===ui)return n.RGBA;if(i===Kp)return n.LUMINANCE;if(i===jp)return n.LUMINANCE_ALPHA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===so)return n.DEPTH_STENCIL;if(i===hd)return n.RED;if(i===ud)return n.RED_INTEGER;if(i===Qp)return n.RG;if(i===dd)return n.RG_INTEGER;if(i===fd)return n.RGBA_INTEGER;if(i===Tc||i===Ec||i===Ac||i===Cc)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yh||i===Zh||i===Jh||i===$h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kh||i===jh||i===Qh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kh||i===jh)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===cu||i===lu||i===hu||i===uu||i===du||i===fu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===iu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===su)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ru)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ou)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===au)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===du)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fu)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===pu||i===mu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tm||i===gu||i===xu||i===_u)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Uu=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},rn=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},lM={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ni({vertexShader:hM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends As{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null,x=new ku,g=e.getContextAttributes(),m=null,_=null,b=[],y=[],C=new vt,S=null,A=new kn;A.viewport=new Ne;let I=new kn;I.viewport=new Ne;let T=[A,I],M=new Uu,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let rt=b[J];return rt===void 0&&(rt=new ea,b[J]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(J){let rt=b[J];return rt===void 0&&(rt=new ea,b[J]=rt),rt.getGripSpace()},this.getHand=function(J){let rt=b[J];return rt===void 0&&(rt=new ea,b[J]=rt),rt.getHandSpace()};function O(J){let rt=y.indexOf(J.inputSource);if(rt===-1)return;let Et=b[rt];Et!==void 0&&(Et.update(J.inputSource,J.frame,h||o),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let J=0;J<b.length;J++){let rt=y[J];rt!==null&&(y[J]=null,b[J].disconnect(rt))}P=null,V=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,_=null,_e.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new is(f.framebufferWidth,f.framebufferHeight,{format:ui,type:ns,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,Et=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?so:Kr,Et=g.stencil?io:sr);let Ft={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new is(d.textureWidth,d.textureHeight,{format:ui,type:ns,depthTexture:new Vc(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(J){for(let rt=0;rt<J.removed.length;rt++){let Et=J.removed[rt],ut=y.indexOf(Et);ut>=0&&(y[ut]=null,b[ut].disconnect(Et))}for(let rt=0;rt<J.added.length;rt++){let Et=J.added[rt],ut=y.indexOf(Et);if(ut===-1){for(let Vt=0;Vt<b.length;Vt++)if(Vt>=y.length){y.push(Et),ut=Vt;break}else if(y[Vt]===null){y[Vt]=Et,ut=Vt;break}if(ut===-1)break}let Ft=b[ut];Ft&&Ft.connect(Et)}}let q=new L,tt=new L;function W(J,rt,Et){q.setFromMatrixPosition(rt.matrixWorld),tt.setFromMatrixPosition(Et.matrixWorld);let ut=q.distanceTo(tt),Ft=rt.projectionMatrix.elements,Vt=Et.projectionMatrix.elements,Kt=Ft[14]/(Ft[10]-1),Pe=Ft[14]/(Ft[10]+1),re=(Ft[9]+1)/Ft[5],Ve=(Ft[9]-1)/Ft[5],F=(Ft[8]-1)/Ft[0],Xn=(Vt[8]+1)/Vt[0],ee=Kt*F,ne=Kt*Xn,kt=ut/(-F+Xn),we=kt*-F;if(rt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(we),J.translateZ(kt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ft[10]===-1)J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Dt=Kt+kt,R=Pe+kt,w=ee-we,B=ne+(ut-we),$=re*Pe/R*Dt,Q=Ve*Pe/R*Dt;J.projectionMatrix.makePerspective(w,B,$,Q,Dt,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function lt(J,rt){rt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(rt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let rt=J.near,Et=J.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),M.near=I.near=A.near=rt,M.far=I.far=A.far=Et,(P!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,V=M.far),A.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,M.layers.mask=A.layers.mask|I.layers.mask;let ut=J.parent,Ft=M.cameras;lt(M,ut);for(let Vt=0;Vt<Ft.length;Vt++)lt(Ft[Vt],ut);Ft.length===2?W(M,A,I):M.projectionMatrix.copy(A.projectionMatrix),gt(J,M,ut)};function gt(J,rt,Et){Et===null?J.matrix.copy(rt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(rt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=oa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Pt=null;function $t(J,rt){if(c=rt.getViewerPose(h||o),p=rt,c!==null){let Et=c.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ut=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let Vt=0;Vt<Et.length;Vt++){let Kt=Et[Vt],Pe=null;if(f!==null)Pe=f.getViewport(Kt);else{let Ve=u.getViewSubImage(d,Kt);Pe=Ve.viewport,Vt===0&&(t.setRenderTargetTextures(_,Ve.colorTexture,d.ignoreDepthValues?void 0:Ve.depthStencilTexture),t.setRenderTarget(_))}let re=T[Vt];re===void 0&&(re=new kn,re.layers.enable(Vt),re.viewport=new Ne,T[Vt]=re),re.matrix.fromArray(Kt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Kt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Vt===0&&(M.matrix.copy(re.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(re)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Vt=u.getDepthInformation(Et[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(t,Vt,s.renderState)}}for(let Et=0;Et<b.length;Et++){let ut=y[Et],Ft=b[Et];ut!==null&&Ft!==void 0&&Ft.update(ut,rt,h||o)}Pt&&Pt(J,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}let _e=new om;_e.setAnimationLoop($t),this.setAnimationLoop=function(J){Pt=J},this.dispose=function(){}}},js=new Di,dM=new Jt;function fM(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,rm(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),b=_.envMap,y=_.envMapRotation;b&&(g.envMap.value=b,js.copy(y),js.x*=-1,js.y*=-1,js.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),g.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(js)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pM(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let y=b.program;i.uniformBlockBinding(_,y)}function h(_,b){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",g));let C=b.program;i.updateUBOMapping(_,C);let S=t.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function c(_){let b=u();_.__bindingPointIndex=b;let y=n.createBuffer(),C=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=s[_.id],y=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,A=y.length;S<A;S++){let I=Array.isArray(y[S])?y[S]:[y[S]];for(let T=0,M=I.length;T<M;T++){let P=I[T];if(f(P,S,T,C)===!0){let V=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],G=0;for(let j=0;j<O.length;j++){let q=O[j],tt=x(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,V+G,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,G),G+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,b,y,C){let S=_.value,A=b+"_"+y;if(C[A]===void 0)return typeof S=="number"||typeof S=="boolean"?C[A]=S:C[A]=S.clone(),!0;{let I=C[A];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return C[A]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function p(_){let b=_.uniforms,y=0,C=16;for(let A=0,I=b.length;A<I;A++){let T=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,P=T.length;M<P;M++){let V=T[M],O=Array.isArray(V.value)?V.value:[V.value];for(let G=0,j=O.length;G<j;G++){let q=O[G],tt=x(q),W=y%C,lt=W%tt.boundary,gt=W+lt;y+=lt,gt!==0&&C-gt<tt.storage&&(y+=C-gt),V.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=tt.storage}}}let S=y%C;return S>0&&(y+=C-S),_.__size=y,_.__cache={},this}function x(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Hc=class{constructor(t={}){let{canvas:e=_x(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Ts,this.toneMappingExposure=1;let y=this,C=!1,S=0,A=0,I=null,T=-1,M=null,P=new Ne,V=new Ne,O=null,G=new ct(0),j=0,q=e.width,tt=e.height,W=1,lt=null,gt=null,Pt=new Ne(0,0,q,tt),$t=new Ne(0,0,q,tt),_e=!1,J=new ca,rt=!1,Et=!1,ut=new Jt,Ft=new Jt,Vt=new L,Kt=new Ne,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Ve(){return I===null?W:1}let F=i;function Xn(E,k){return e.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),F===null){let k="webgl2";if(F=Xn(k,E),F===null)throw Xn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ee,ne,kt,we,Dt,R,w,B,$,Q,Z,At,dt,_t,oe,it,yt,Nt,Ot,Mt,ie,Xt,be,U;function ht(){ee=new Iv(F),ee.init(),Xt=new cM(F,ee),ne=new wv(F,ee,t,Xt),kt=new rM(F,ee),ne.reverseDepthBuffer&&d&&kt.buffers.depth.setReversed(!0),we=new Dv(F),Dt=new qy,R=new aM(F,ee,kt,Dt,ne,Xt,we),w=new Ev(y),B=new Rv(y),$=new zx(F),be=new bv(F,$),Q=new Pv(F,$,we,be),Z=new kv(F,Q,$,we),Ot=new Uv(F,ne,R),it=new Tv(Dt),At=new Xy(y,w,B,ee,ne,be,it),dt=new fM(y,Dt),_t=new Zy,oe=new tM(ee),Nt=new Mv(y,w,B,kt,Z,f,l),yt=new iM(y,Z,ne),U=new pM(F,we,ne,kt),Mt=new Sv(F,ee,we),ie=new Lv(F,ee,we),we.programs=At.programs,y.capabilities=ne,y.extensions=ee,y.properties=Dt,y.renderLists=_t,y.shadowMap=yt,y.state=kt,y.info=we}ht();let Y=new Nu(y,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(q,tt,!1))},this.getSize=function(E){return E.set(q,tt)},this.setSize=function(E,k,z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,tt=k,e.width=Math.floor(E*W),e.height=Math.floor(k*W),z===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(q*W,tt*W).floor()},this.setDrawingBufferSize=function(E,k,z){q=E,tt=k,W=z,e.width=Math.floor(E*z),e.height=Math.floor(k*z),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,k,z,H){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,k,z,H),kt.viewport(P.copy(Pt).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy($t)},this.setScissor=function(E,k,z,H){E.isVector4?$t.set(E.x,E.y,E.z,E.w):$t.set(E,k,z,H),kt.scissor(V.copy($t).multiplyScalar(W).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){kt.setScissorTest(_e=E)},this.setOpaqueSort=function(E){lt=E},this.setTransparentSort=function(E){gt=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(E=!0,k=!0,z=!0){let H=0;if(E){let N=!1;if(I!==null){let st=I.texture.format;N=st===fd||st===dd||st===ud}if(N){let st=I.texture.type,pt=st===ns||st===sr||st===ra||st===io||st===cd||st===ld,bt=Nt.getClearColor(),St=Nt.getClearAlpha(),Bt=bt.r,Gt=bt.g,wt=bt.b;pt?(p[0]=Bt,p[1]=Gt,p[2]=wt,p[3]=St,F.clearBufferuiv(F.COLOR,0,p)):(x[0]=Bt,x[1]=Gt,x[2]=wt,x[3]=St,F.clearBufferiv(F.COLOR,0,x))}else H|=F.COLOR_BUFFER_BIT}k&&(H|=F.DEPTH_BUFFER_BIT),z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),oe.dispose(),Dt.dispose(),w.dispose(),B.dispose(),Z.dispose(),be.dispose(),U.dispose(),At.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Mf),Y.removeEventListener("sessionend",bf),qs.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=we.autoReset,k=yt.enabled,z=yt.autoUpdate,H=yt.needsUpdate,N=yt.type;ht(),we.autoReset=E,yt.enabled=k,yt.autoUpdate=z,yt.needsUpdate=H,yt.type=N}function ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ht(E){let k=E.target;k.removeEventListener("dispose",Ht),ke(k)}function ke(E){dn(E),Dt.remove(E)}function dn(E){let k=Dt.get(E).programs;k!==void 0&&(k.forEach(function(z){At.releaseProgram(z)}),E.isShaderMaterial&&At.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,z,H,N,st){k===null&&(k=Pe);let pt=N.isMesh&&N.matrixWorld.determinant()<0,bt=fg(E,k,z,H,N);kt.setMaterial(H,pt);let St=z.index,Bt=1;if(H.wireframe===!0){if(St=Q.getWireframeAttribute(z),St===void 0)return;Bt=2}let Gt=z.drawRange,wt=z.attributes.position,he=Gt.start*Bt,Se=(Gt.start+Gt.count)*Bt;st!==null&&(he=Math.max(he,st.start*Bt),Se=Math.min(Se,(st.start+st.count)*Bt)),St!==null?(he=Math.max(he,0),Se=Math.min(Se,St.count)):wt!=null&&(he=Math.max(he,0),Se=Math.min(Se,wt.count));let Te=Se-he;if(Te<0||Te===1/0)return;be.setup(N,H,bt,z,St);let Sn,de=Mt;if(St!==null&&(Sn=$.get(St),de=ie,de.setIndex(Sn)),N.isMesh)H.wireframe===!0?(kt.setLineWidth(H.wireframeLinewidth*Ve()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(N.isLine){let Ct=H.linewidth;Ct===void 0&&(Ct=1),kt.setLineWidth(Ct*Ve()),N.isLineSegments?de.setMode(F.LINES):N.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else N.isPoints?de.setMode(F.POINTS):N.isSprite&&de.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)de.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))de.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ct=N._multiDrawStarts,qi=N._multiDrawCounts,fe=N._multiDrawCount,si=St?$.get(St).bytesPerElement:1,Rr=Dt.get(H).currentProgram.getUniforms();for(let Ln=0;Ln<fe;Ln++)Rr.setValue(F,"_gl_DrawID",Ln),de.render(Ct[Ln]/si,qi[Ln])}else if(N.isInstancedMesh)de.renderInstances(he,Te,N.count);else if(z.isInstancedBufferGeometry){let Ct=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,qi=Math.min(z.instanceCount,Ct);de.renderInstances(he,Te,qi)}else de.render(he,Te)};function pe(E,k,z){E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,Ya(E,k,z),E.side=Es,E.needsUpdate=!0,Ya(E,k,z),E.side=Ke):Ya(E,k,z)}this.compile=function(E,k,z=null){z===null&&(z=E),m=oe.get(z),m.init(k),b.push(m),z.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),E!==z&&E.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let H=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let st=N.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){let bt=st[pt];pe(bt,z,N),H.add(bt)}else pe(st,z,N),H.add(st)}),b.pop(),m=null,H},this.compileAsync=function(E,k,z=null){let H=this.compile(E,k,z);return new Promise(N=>{function st(){if(H.forEach(function(pt){Dt.get(pt).currentProgram.isReady()&&H.delete(pt)}),H.size===0){N(E);return}setTimeout(st,10)}ee.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ii=null;function Xi(E){ii&&ii(E)}function Mf(){qs.stop()}function bf(){qs.start()}let qs=new om;qs.setAnimationLoop(Xi),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(E){ii=E,Y.setAnimationLoop(E),E===null?qs.stop():qs.start()},Y.addEventListener("sessionstart",Mf),Y.addEventListener("sessionend",bf),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,k,I),m=oe.get(E,b.length),m.init(k),b.push(m),Ft.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),J.setFromProjectionMatrix(Ft),Et=this.localClippingEnabled,rt=it.init(this.clippingPlanes,Et),g=_t.get(E,_.length),g.init(),_.push(g),Y.enabled===!0&&Y.isPresenting===!0){let st=y.xr.getDepthSensingMesh();st!==null&&th(st,k,-1/0,y.sortObjects)}th(E,k,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(lt,gt),re=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,re&&Nt.addToRenderList(g,E),this.info.render.frame++,rt===!0&&it.beginShadows();let z=m.state.shadowsArray;yt.render(z,E,k),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,N=g.transmissive;if(m.setupLights(),k.isArrayCamera){let st=k.cameras;if(N.length>0)for(let pt=0,bt=st.length;pt<bt;pt++){let St=st[pt];wf(H,N,E,St)}re&&Nt.render(E);for(let pt=0,bt=st.length;pt<bt;pt++){let St=st[pt];Sf(g,E,St,St.viewport)}}else N.length>0&&wf(H,N,E,k),re&&Nt.render(E),Sf(g,E,k);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(y,E,k),be.resetDefaultState(),T=-1,M=null,b.pop(),b.length>0?(m=b[b.length-1],rt===!0&&it.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function th(E,k,z,H){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){H&&Kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);let pt=Z.update(E),bt=E.material;bt.visible&&g.push(E,pt,bt,z,Kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let pt=Z.update(E),bt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Kt.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Kt.copy(pt.boundingSphere.center)),Kt.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(bt)){let St=pt.groups;for(let Bt=0,Gt=St.length;Bt<Gt;Bt++){let wt=St[Bt],he=bt[wt.materialIndex];he&&he.visible&&g.push(E,pt,he,z,Kt.z,wt)}}else bt.visible&&g.push(E,pt,bt,z,Kt.z,null)}}let st=E.children;for(let pt=0,bt=st.length;pt<bt;pt++)th(st[pt],k,z,H)}function Sf(E,k,z,H){let N=E.opaque,st=E.transmissive,pt=E.transparent;m.setupLightsView(z),rt===!0&&it.setGlobalState(y.clippingPlanes,z),H&&kt.viewport(P.copy(H)),N.length>0&&qa(N,k,z),st.length>0&&qa(st,k,z),pt.length>0&&qa(pt,k,z),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function wf(E,k,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new is(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?pa:ns,minFilter:ir,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let st=m.state.transmissionRenderTarget[H.id],pt=H.viewport||P;st.setSize(pt.z,pt.w);let bt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(G),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),re&&Nt.render(z);let St=y.toneMapping;y.toneMapping=Ts;let Bt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),rt===!0&&it.setGlobalState(y.clippingPlanes,H),qa(E,z,H),R.updateMultisampleRenderTarget(st),R.updateRenderTargetMipmap(st),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let wt=0,he=k.length;wt<he;wt++){let Se=k[wt],Te=Se.object,Sn=Se.geometry,de=Se.material,Ct=Se.group;if(de.side===Ke&&Te.layers.test(H.layers)){let qi=de.side;de.side=wn,de.needsUpdate=!0,Tf(Te,z,H,Sn,de,Ct),de.side=qi,de.needsUpdate=!0,Gt=!0}}Gt===!0&&(R.updateMultisampleRenderTarget(st),R.updateRenderTargetMipmap(st))}y.setRenderTarget(bt),y.setClearColor(G,j),Bt!==void 0&&(H.viewport=Bt),y.toneMapping=St}function qa(E,k,z){let H=k.isScene===!0?k.overrideMaterial:null;for(let N=0,st=E.length;N<st;N++){let pt=E[N],bt=pt.object,St=pt.geometry,Bt=H===null?pt.material:H,Gt=pt.group;bt.layers.test(z.layers)&&Tf(bt,k,z,St,Bt,Gt)}}function Tf(E,k,z,H,N,st){E.onBeforeRender(y,k,z,H,N,st),E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(y,k,z,H,E,st),N.transparent===!0&&N.side===Ke&&N.forceSinglePass===!1?(N.side=wn,N.needsUpdate=!0,y.renderBufferDirect(z,k,H,N,E,st),N.side=Es,N.needsUpdate=!0,y.renderBufferDirect(z,k,H,N,E,st),N.side=Ke):y.renderBufferDirect(z,k,H,N,E,st),E.onAfterRender(y,k,z,H,N,st)}function Ya(E,k,z){k.isScene!==!0&&(k=Pe);let H=Dt.get(E),N=m.state.lights,st=m.state.shadowsArray,pt=N.state.version,bt=At.getParameters(E,N.state,st,k,z),St=At.getProgramCacheKey(bt),Bt=H.programs;H.environment=E.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(E.isMeshStandardMaterial?B:w).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",Ht),Bt=new Map,H.programs=Bt);let Gt=Bt.get(St);if(Gt!==void 0){if(H.currentProgram===Gt&&H.lightsStateVersion===pt)return Af(E,bt),Gt}else bt.uniforms=At.getUniforms(E),E.onBeforeCompile(bt,y),Gt=At.acquireProgram(bt,St),Bt.set(St,Gt),H.uniforms=bt.uniforms;let wt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(wt.clippingPlanes=it.uniform),Af(E,bt),H.needsLights=mg(E),H.lightsStateVersion=pt,H.needsLights&&(wt.ambientLightColor.value=N.state.ambient,wt.lightProbe.value=N.state.probe,wt.directionalLights.value=N.state.directional,wt.directionalLightShadows.value=N.state.directionalShadow,wt.spotLights.value=N.state.spot,wt.spotLightShadows.value=N.state.spotShadow,wt.rectAreaLights.value=N.state.rectArea,wt.ltc_1.value=N.state.rectAreaLTC1,wt.ltc_2.value=N.state.rectAreaLTC2,wt.pointLights.value=N.state.point,wt.pointLightShadows.value=N.state.pointShadow,wt.hemisphereLights.value=N.state.hemi,wt.directionalShadowMap.value=N.state.directionalShadowMap,wt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,wt.spotShadowMap.value=N.state.spotShadowMap,wt.spotLightMatrix.value=N.state.spotLightMatrix,wt.spotLightMap.value=N.state.spotLightMap,wt.pointShadowMap.value=N.state.pointShadowMap,wt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Gt,H.uniformsList=null,Gt}function Ef(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Qr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Af(E,k){let z=Dt.get(E);z.outputColorSpace=k.outputColorSpace,z.batching=k.batching,z.batchingColor=k.batchingColor,z.instancing=k.instancing,z.instancingColor=k.instancingColor,z.instancingMorph=k.instancingMorph,z.skinning=k.skinning,z.morphTargets=k.morphTargets,z.morphNormals=k.morphNormals,z.morphColors=k.morphColors,z.morphTargetsCount=k.morphTargetsCount,z.numClippingPlanes=k.numClippingPlanes,z.numIntersection=k.numClipIntersection,z.vertexAlphas=k.vertexAlphas,z.vertexTangents=k.vertexTangents,z.toneMapping=k.toneMapping}function fg(E,k,z,H,N){k.isScene!==!0&&(k=Pe),R.resetTextureUnits();let st=k.fog,pt=H.isMeshStandardMaterial?k.environment:null,bt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:uo,St=(H.isMeshStandardMaterial?B:w).get(H.envMap||pt),Bt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Gt=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),wt=!!z.morphAttributes.position,he=!!z.morphAttributes.normal,Se=!!z.morphAttributes.color,Te=Ts;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Te=y.toneMapping);let Sn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,de=Sn!==void 0?Sn.length:0,Ct=Dt.get(H),qi=m.state.lights;if(rt===!0&&(Et===!0||E!==M)){let qn=E===M&&H.id===T;it.setState(H,E,qn)}let fe=!1;H.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==qi.state.version||Ct.outputColorSpace!==bt||N.isBatchedMesh&&Ct.batching===!1||!N.isBatchedMesh&&Ct.batching===!0||N.isBatchedMesh&&Ct.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ct.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ct.instancing===!1||!N.isInstancedMesh&&Ct.instancing===!0||N.isSkinnedMesh&&Ct.skinning===!1||!N.isSkinnedMesh&&Ct.skinning===!0||N.isInstancedMesh&&Ct.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ct.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ct.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ct.instancingMorph===!1&&N.morphTexture!==null||Ct.envMap!==St||H.fog===!0&&Ct.fog!==st||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Bt||Ct.vertexTangents!==Gt||Ct.morphTargets!==wt||Ct.morphNormals!==he||Ct.morphColors!==Se||Ct.toneMapping!==Te||Ct.morphTargetsCount!==de)&&(fe=!0):(fe=!0,Ct.__version=H.version);let si=Ct.currentProgram;fe===!0&&(si=Ya(H,k,N));let Rr=!1,Ln=!1,Bo=!1,Ee=si.getUniforms(),Ri=Ct.uniforms;if(kt.useProgram(si.program)&&(Rr=!0,Ln=!0,Bo=!0),H.id!==T&&(T=H.id,Ln=!0),Rr||M!==E){kt.buffers.depth.getReversed()?(ut.copy(E.projectionMatrix),yx(ut),Mx(ut),Ee.setValue(F,"projectionMatrix",ut)):Ee.setValue(F,"projectionMatrix",E.projectionMatrix),Ee.setValue(F,"viewMatrix",E.matrixWorldInverse);let ms=Ee.map.cameraPosition;ms!==void 0&&ms.setValue(F,Vt.setFromMatrixPosition(E.matrixWorld)),ne.logarithmicDepthBuffer&&Ee.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ee.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ln=!0,Bo=!0)}if(N.isSkinnedMesh){Ee.setOptional(F,N,"bindMatrix"),Ee.setOptional(F,N,"bindMatrixInverse");let qn=N.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Ee.setValue(F,"boneTexture",qn.boneTexture,R))}N.isBatchedMesh&&(Ee.setOptional(F,N,"batchingTexture"),Ee.setValue(F,"batchingTexture",N._matricesTexture,R),Ee.setOptional(F,N,"batchingIdTexture"),Ee.setValue(F,"batchingIdTexture",N._indirectTexture,R),Ee.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&Ee.setValue(F,"batchingColorTexture",N._colorsTexture,R));let zo=z.morphAttributes;if((zo.position!==void 0||zo.normal!==void 0||zo.color!==void 0)&&Ot.update(N,z,si),(Ln||Ct.receiveShadow!==N.receiveShadow)&&(Ct.receiveShadow=N.receiveShadow,Ee.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ri.envMap.value=St,Ri.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(Ri.envMapIntensity.value=k.environmentIntensity),Ln&&(Ee.setValue(F,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&pg(Ri,Bo),st&&H.fog===!0&&dt.refreshFogUniforms(Ri,st),dt.refreshMaterialUniforms(Ri,H,W,tt,m.state.transmissionRenderTarget[E.id]),Qr.upload(F,Ef(Ct),Ri,R)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qr.upload(F,Ef(Ct),Ri,R),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ee.setValue(F,"center",N.center),Ee.setValue(F,"modelViewMatrix",N.modelViewMatrix),Ee.setValue(F,"normalMatrix",N.normalMatrix),Ee.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let qn=H.uniformsGroups;for(let ms=0,gs=qn.length;ms<gs;ms++){let Cf=qn[ms];U.update(Cf,si),U.bind(Cf,si)}}return si}function pg(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function mg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,k,z){Dt.get(E.texture).__webglTexture=k,Dt.get(E.depthTexture).__webglTexture=z;let H=Dt.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){let z=Dt.get(E);z.__webglFramebuffer=k,z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,z=0){I=E,S=k,A=z;let H=!0,N=null,st=!1,pt=!1;if(E){let St=Dt.get(E);if(St.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(St.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(St.__hasExternalTextures)R.rebindTextures(E,Dt.get(E.texture).__webglTexture,Dt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let wt=E.depthTexture;if(St.__boundDepthTexture!==wt){if(wt!==null&&Dt.has(wt)&&(E.width!==wt.image.width||E.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Bt=E.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(pt=!0);let Gt=Dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[k])?N=Gt[k][z]:N=Gt[k],st=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?N=Dt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?N=Gt[z]:N=Gt,P.copy(E.viewport),V.copy(E.scissor),O=E.scissorTest}else P.copy(Pt).multiplyScalar(W).floor(),V.copy($t).multiplyScalar(W).floor(),O=_e;if(kt.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&kt.drawBuffers(E,N),kt.viewport(P),kt.scissor(V),kt.setScissorTest(O),st){let St=Dt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,St.__webglTexture,z)}else if(pt){let St=Dt.get(E.texture),Bt=k||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.__webglTexture,z||0,Bt)}T=-1},this.readRenderTargetPixels=function(E,k,z,H,N,st,pt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){kt.bindFramebuffer(F.FRAMEBUFFER,bt);try{let St=E.texture,Bt=St.format,Gt=St.type;if(!ne.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-H&&z>=0&&z<=E.height-N&&F.readPixels(k,z,H,N,Xt.convert(Bt),Xt.convert(Gt),st)}finally{let St=I!==null?Dt.get(I).__webglFramebuffer:null;kt.bindFramebuffer(F.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(E,k,z,H,N,st,pt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){let St=E.texture,Bt=St.format,Gt=St.type;if(!ne.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-H&&z>=0&&z<=E.height-N){kt.bindFramebuffer(F.FRAMEBUFFER,bt);let wt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,wt),F.bufferData(F.PIXEL_PACK_BUFFER,st.byteLength,F.STREAM_READ),F.readPixels(k,z,H,N,Xt.convert(Bt),Xt.convert(Gt),0);let he=I!==null?Dt.get(I).__webglFramebuffer:null;kt.bindFramebuffer(F.FRAMEBUFFER,he);let Se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await vx(F,Se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,wt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,st),F.deleteBuffer(wt),F.deleteSync(Se),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,z=0){E.isTexture!==!0&&(Ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);let H=Math.pow(2,-z),N=Math.floor(E.image.width*H),st=Math.floor(E.image.height*H),pt=k!==null?k.x:0,bt=k!==null?k.y:0;R.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,pt,bt,N,st),kt.unbindTexture()},this.copyTextureToTexture=function(E,k,z=null,H=null,N=0){E.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],k=arguments[2],N=arguments[3]||0,z=null);let st,pt,bt,St,Bt,Gt,wt,he,Se,Te=E.isCompressedTexture?E.mipmaps[N]:E.image;z!==null?(st=z.max.x-z.min.x,pt=z.max.y-z.min.y,bt=z.isBox3?z.max.z-z.min.z:1,St=z.min.x,Bt=z.min.y,Gt=z.isBox3?z.min.z:0):(st=Te.width,pt=Te.height,bt=Te.depth||1,St=0,Bt=0,Gt=0),H!==null?(wt=H.x,he=H.y,Se=H.z):(wt=0,he=0,Se=0);let Sn=Xt.convert(k.format),de=Xt.convert(k.type),Ct;k.isData3DTexture?(R.setTexture3D(k,0),Ct=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Ct=F.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Ct=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let qi=F.getParameter(F.UNPACK_ROW_LENGTH),fe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),si=F.getParameter(F.UNPACK_SKIP_PIXELS),Rr=F.getParameter(F.UNPACK_SKIP_ROWS),Ln=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Te.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,St),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Gt);let Bo=E.isDataArrayTexture||E.isData3DTexture,Ee=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Ri=Dt.get(E),zo=Dt.get(k),qn=Dt.get(Ri.__renderTarget),ms=Dt.get(zo.__renderTarget);kt.bindFramebuffer(F.READ_FRAMEBUFFER,qn.__webglFramebuffer),kt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ms.__webglFramebuffer);for(let gs=0;gs<bt;gs++)Bo&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(E).__webglTexture,N,Gt+gs),E.isDepthTexture?(Ee&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(k).__webglTexture,N,Se+gs),F.blitFramebuffer(St,Bt,st,pt,wt,he,st,pt,F.DEPTH_BUFFER_BIT,F.NEAREST)):Ee?F.copyTexSubImage3D(Ct,N,wt,he,Se+gs,St,Bt,st,pt):F.copyTexSubImage2D(Ct,N,wt,he,Se+gs,St,Bt,st,pt);kt.bindFramebuffer(F.READ_FRAMEBUFFER,null),kt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ee?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ct,N,wt,he,Se,st,pt,bt,Sn,de,Te.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,N,wt,he,Se,st,pt,bt,Sn,Te.data):F.texSubImage3D(Ct,N,wt,he,Se,st,pt,bt,Sn,de,Te):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,wt,he,st,pt,Sn,de,Te.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,wt,he,Te.width,Te.height,Sn,Te.data):F.texSubImage2D(F.TEXTURE_2D,N,wt,he,st,pt,Sn,de,Te);F.pixelStorei(F.UNPACK_ROW_LENGTH,qi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,si),F.pixelStorei(F.UNPACK_SKIP_ROWS,Rr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ln),N===0&&k.generateMipmaps&&F.generateMipmap(Ct),kt.unbindTexture()},this.copyTextureToTexture3D=function(E,k,z=null,H=null,N=0){return E.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,E=arguments[2],k=arguments[3],N=arguments[4]||0),Ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,z,H,N)},this.initRenderTarget=function(E){Dt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),kt.unbindTexture()},this.resetState=function(){S=0,A=0,I=null,kt.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Gc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ct(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wc=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new L,Xc=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},co=class extends Ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wr,Xo=new L,Xr=new L,qr=new L,Yr=new vt,qo=new vt,um=new Jt,mc=new L,Yo=new L,gc=new L,Cp=new vt,Rh=new vt,Rp=new vt,la=class extends on{constructor(t=new co){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new Qt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fu(e,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new Xc(i,3,0,!1)),Wr.setAttribute("uv",new Xc(i,2,3,!1))}this.geometry=Wr,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),um.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-qr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;xc(mc.set(-.5,-.5,0),qr,o,Xr,s,r),xc(Yo.set(.5,-.5,0),qr,o,Xr,s,r),xc(gc.set(.5,.5,0),qr,o,Xr,s,r),Cp.set(0,0),Rh.set(1,0),Rp.set(1,1);let a=t.ray.intersectTriangle(mc,Yo,gc,!1,Xo);if(a===null&&(xc(Yo.set(-.5,.5,0),qr,o,Xr,s,r),Rh.set(0,1),a=t.ray.intersectTriangle(mc,gc,Yo,!1,Xo),a===null))return;let l=t.ray.origin.distanceTo(Xo);l<t.near||l>t.far||e.push({distance:l,point:Xo.clone(),uv:hi.getInterpolation(Xo,mc,Yo,gc,Cp,Rh,Rp,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function xc(n,t,e,i,s,r){Yr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(qo.x=r*Yr.x-s*Yr.y,qo.y=s*Yr.x+r*Yr.y):qo.copy(Yr),n.copy(t),n.x+=qo.x,n.y+=qo.y,n.applyMatrix4(um)}var Ou=class extends Tn{constructor(t=null,e=1,i=1,s,r,o,a,l,h=Nn,c=Nn,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qc=class extends ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zr=new Jt,Ip=new Jt,_c=[],Pp=new di,mM=new Jt,Zo=new qe,Jo=new ss,or=class extends qe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zr),Pp.copy(t.boundingBox).applyMatrix4(Zr),this.boundingBox.union(Pp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zr),Jo.copy(t.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),Ip.multiplyMatrices(i,Zr),Zo.matrixWorld=Ip,Zo.raycast(t,_c);for(let o=0,a=_c.length;o<a;o++){let l=_c[o];l.instanceId=r,l.object=this,e.push(l)}_c.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ou(new Float32Array(s*this.count),s,this.count,hd,Li));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var rs=class extends Ui{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yc=new L,Zc=new L,Lp=new Jt,$o=new ro,vc=new ss,Ih=new L,Dp=new L,ar=class extends on{constructor(t=new Qt,e=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Yc.fromBufferAttribute(e,s-1),Zc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Yc.distanceTo(Zc);t.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;Lp.copy(s).invert(),$o.copy(t.ray).applyMatrix4(Lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=h){let m=c.getX(x),_=c.getX(x+1),b=yc(this,t,$o,l,m,_);b&&e.push(b)}if(this.isLineLoop){let x=c.getX(p-1),g=c.getX(f),m=yc(this,t,$o,l,x,g);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=h){let m=yc(this,t,$o,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=yc(this,t,$o,l,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yc(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Yc.fromBufferAttribute(o,s),Zc.fromBufferAttribute(o,r),e.distanceSqToSegment(Yc,Zc,Ih,Dp)>i)return;Ih.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ih);if(!(l<t.near||l>t.far))return{distance:l,point:Dp.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Up=new L,kp=new L,ha=class extends ar{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Up.fromBufferAttribute(e,s),kp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Up.distanceTo(kp);t.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ua=class extends Ui{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Np=new Jt,Bu=new ro,Mc=new ss,bc=new L,Jc=class extends on{constructor(t=new Qt,e=new ua){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(s),Mc.radius+=r,t.ray.intersectsSphere(Mc)===!1)return;Np.copy(s).invert(),Bu.copy(t.ray).applyMatrix4(Np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=h.getX(p);bc.fromBufferAttribute(u,g),Fp(bc,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)bc.fromBufferAttribute(u,p),Fp(bc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fp(n,t,e,i,s,r,o){let a=Bu.distanceSqToPoint(n);if(a<e){let l=new L;Bu.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cr=class extends Tn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],d=i[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],o=[],a=new L,l=new Jt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(cn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(cn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},$c=class extends fi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zu=class extends $c{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Sc=new L,Ph=new gd,Lh=new gd,Dh=new gd,da=class extends fi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(Sc.subVectors(s[0],s[1]).add(s[0]),h=Sc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Sc.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ph.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,x,g),Lh.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,x,g),Dh.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,x,g)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Lh.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Dh.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(Ph.calc(l),Lh.calc(l),Dh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Op(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function gM(n,t){let e=1-n;return e*e*t}function xM(n,t){return 2*(1-n)*n*t}function _M(n,t){return n*n*t}function na(n,t,e,i){return gM(n,t)+xM(n,e)+_M(n,i)}function vM(n,t){let e=1-n;return e*e*e*t}function yM(n,t){let e=1-n;return 3*e*e*n*t}function MM(n,t){return 3*(1-n)*n*n*t}function bM(n,t){return n*n*n*t}function ia(n,t,e,i,s){return vM(n,t)+yM(n,e)+MM(n,i)+bM(n,s)}var Vu=class extends fi{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hu=class extends fi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y),ia(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gu=class extends fi{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wu=class extends fi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xu=class extends fi{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends fi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qu=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Op(a,l.x,h.x,c.x,u.x),Op(a,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},SM=Object.freeze({__proto__:null,ArcCurve:zu,CatmullRomCurve3:da,CubicBezierCurve:Vu,CubicBezierCurve3:Hu,EllipseCurve:$c,LineCurve:Gu,LineCurve3:Wu,QuadraticBezierCurve:Xu,QuadraticBezierCurve3:Kc,SplineCurve:qu});var jc=class n extends Qt{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new L,c=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fn=class n extends Qt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function _(){let y=new L,C=new L,S=0,A=(e-t)/i;for(let I=0;I<=r;I++){let T=[],M=I/r,P=M*(e-t)+t;for(let V=0;V<=s;V++){let O=V/s,G=O*l+a,j=Math.sin(G),q=Math.cos(G);C.x=P*j,C.y=-M*i+g,C.z=P*q,u.push(C.x,C.y,C.z),y.set(j,A,q).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-M),T.push(p++)}x.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){let M=x[T][I],P=x[T+1][I],V=x[T+1][I+1],O=x[T][I+1];(t>0||T!==0)&&(c.push(M,P,O),S+=3),(e>0||T!==r-1)&&(c.push(P,V,O),S+=3)}h.addGroup(m,S,0),m+=S}function b(y){let C=p,S=new vt,A=new L,I=0,T=y===!0?t:e,M=y===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let P=p;for(let V=0;V<=s;V++){let G=V/s*l+a,j=Math.cos(G),q=Math.sin(G);A.x=T*q,A.y=g*M,A.z=T*j,u.push(A.x,A.y,A.z),d.push(0,M,0),S.x=j*.5+.5,S.y=q*.5*M+.5,f.push(S.x,S.y),p++}for(let V=0;V<s;V++){let O=C+V,G=P+V;y===!0?c.push(G,G+1,O):c.push(G+1,G,O),I+=3}h.addGroup(m,I,y===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qc=class n extends Fn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tl=class n extends Qt{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new L,y=new L,C=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],y),f(e[S+2],C),l(b,y,C,_)}function l(_,b,y,C){let S=C+1,A=[];for(let I=0;I<=S;I++){A[I]=[];let T=_.clone().lerp(y,I/S),M=b.clone().lerp(y,I/S),P=S-I;for(let V=0;V<=P;V++)V===0&&I===S?A[I][V]=T:A[I][V]=T.clone().lerp(M,V/P)}for(let I=0;I<S;I++)for(let T=0;T<2*(S-I)-1;T++){let M=Math.floor(T/2);T%2===0?(d(A[I][M+1]),d(A[I+1][M]),d(A[I][M])):(d(A[I][M+1]),d(A[I+1][M+1]),d(A[I+1][M]))}}function h(_){let b=new L;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function c(){let _=new L;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=g(_)/2/Math.PI+.5,C=m(_)/Math.PI+.5;o.push(y,1-C)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],y=o[_+2],C=o[_+4],S=Math.max(b,y,C),A=Math.min(b,y,C);S>.9&&A<.1&&(b<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),C<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let _=new L,b=new L,y=new L,C=new L,S=new vt,A=new vt,I=new vt;for(let T=0,M=0;T<r.length;T+=9,M+=6){_.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),C.copy(_).add(b).add(y).divideScalar(3);let P=g(C);x(S,M+0,_,P),x(A,M+2,b,P),x(I,M+4,y,P)}}function x(_,b,y,C){C<0&&_.x===1&&(o[b]=_.x-1),y.x===0&&y.z===0&&(o[b]=C/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},el=class n extends tl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Is=class n extends tl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var lo=class n extends Qt{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],h=[],c=[],u=t,d=(e-t)/s,f=new L,p=new vt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,c.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let _=m+g,b=_,y=_+i+1,C=_+i+2,S=_+1;a.push(b,y,S),a.push(y,C,S)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var lr=class n extends Qt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new L,d=new L,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],b=m/i,y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let S=C/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(S+y,1-b),_.push(h++)}c.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let b=c[m][_+1],y=c[m][_],C=c[m+1][_],S=c[m+1][_+1];(m!==0||o>0)&&f.push(b,y,S),(m!==i-1||l<Math.PI)&&f.push(y,C,S)}this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nl=class n extends Qt{constructor(t=new Kc(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,h=new vt,c=new L,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),_(),m()}function g(b){c=t.getPointAt(b/e,c);let y=o.normals[b],C=o.binormals[b];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,I=Math.sin(A),T=-Math.cos(A);l.x=T*y.x+I*C.x,l.y=T*y.y+I*C.y,l.z=T*y.z+I*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let C=(s+1)*(b-1)+(y-1),S=(s+1)*b+(y-1),A=(s+1)*b+y,I=(s+1)*(b-1)+y;p.push(C,S,I),p.push(S,A,I)}}function _(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)h.x=b/e,h.y=y/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new SM[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Zn=class extends Ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=em,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wc(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ho=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yu=class extends ho{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Df:r=t,a=2*e-i;break;case Uf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Df:o=t,l=2*i-e;break;case Uf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let C=0;C!==a;++C)r[C]=m*o[c+C]+_*o[h+C]+b*o[l+C]+y*o[u+C];return r}},Zu=class extends ho{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(s-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},Ju=class extends ho{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wc(e,this.TimeBufferType),this.values=wc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wc(t.times,Array),values:wc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ju(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pc:e=this.InterpolantFactoryMethodDiscrete;break;case vu:e=this.InterpolantFactoryMethodLinear;break;case nh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pc;case this.InterpolantFactoryMethodLinear:return vu;case this.InterpolantFactoryMethodSmooth:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&wM(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=vu;var hr=class extends pi{constructor(t,e,i){super(t,e,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Pc;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var $u=class extends pi{};$u.prototype.ValueTypeName="color";var Ku=class extends pi{};Ku.prototype.ValueTypeName="number";var ju=class extends ho{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Cs.slerpFlat(r,0,o,h-a,o,h,l);return r}},il=class extends pi{InterpolantFactoryMethodLinear(t){return new ju(this.times,this.values,this.getValueSize(),t)}};il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends pi{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Pc;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Qu=class extends pi{};Qu.prototype.ValueTypeName="vector";var td=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null}}},TM=new td,ed=class{constructor(t){this.manager=t!==void 0?t:TM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ed.DEFAULT_MATERIAL_NAME="__DEFAULT";var sl=class extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},rl=class extends sl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uh=new Jt,Bp=new L,zp=new L,nd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Bp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bp),zp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zp),e.updateMatrixWorld(),Uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var id=class extends nd{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ol=class extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xd="\\[\\]\\.:\\/",EM=new RegExp("["+xd+"]","g"),_d="[^"+xd+"]",AM="[^"+xd.replace("\\.","")+"]",CM=/((?:WC+[\/:])*)/.source.replace("WC",_d),RM=/(WCOD+)?/.source.replace("WCOD",AM),IM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),PM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),LM=new RegExp("^"+CM+RM+IM+PM+"$"),DM=["material","materials","bones","map"],sd=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(EM,"")}static parseTrackName(t){let e=LM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);DM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=sd;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zS=new Float32Array(1);var Vp=new Jt,fa=class{constructor(t,e,i=0,s=1/0){this.ray=new ro(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vp),this}intersectObject(t,e=!0,i=[]){return rd(t,this,i,e),i.sort(Hp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)rd(t[s],this,i,e);return i.sort(Hp),i}};function Hp(n,t){return n.distance-t.distance}function rd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)rd(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var UM="national-park",kM="\u570B\u5BB6\u516C\u5712",NM="mountain.landscape.local",vd=18,fm=(n,t)=>Math.hypot(n-16,t-10)+vd-pm(Math.atan2(t-10,n-16)),On=ve.smoothstep;function pm(n){let t=16.28+1.04*Math.sin(5*n+.72)+.77*Math.cos(8*n-1.1)+.51*Math.sin(13*n)+.31*Math.sin(23*n+.3)+.17*Math.cos(39*n),e=Math.exp(-(((n-1.52)/.41)**4));return Math.min(17.96,Math.max(t,17.46*Math.exp(-(((n-2.01)/.18)**4)),e*(17.82+.1*Math.sin(15*n))))}function mi(n,t){let e=Math.floor(n),i=Math.floor(t),s=On(n-e,0,1),r=On(t-i,0,1);function o(a,l){let h=Math.imul(a,374761393)+Math.imul(l,668265263);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/2147483648-1}return(1-r)*((1-s)*o(e,i)+s*o(e+1,i))+r*((1-s)*o(e,i+1)+s*o(e+1,i+1))}var po=[[15,16,2.36,1.41,.365],[10,9,1.38,.88,.82],[25.6,15.4,1.76,1.03,.54]];function mm(n){return 1+.105*Math.sin(3*n+.7)+.071*Math.cos(5*n)+.027*Math.sin(9*n)}function mo(n,t,e){let i=(n-e[0])/e[2],s=(t-e[1])/e[3];return Math.hypot(i,s)/mm(Math.atan2(s,i))}function FM(n,t){return Math.min(...po.map(e=>mo(n,t,e)))}function hl(n,t=!1){let e=n<16,i=e?(n-9)/7:(n-16)/9,s=e?10+5*i+Math.sin(i*Math.PI*2)*.88:15-6*i+1.24*Math.sin(i*Math.PI*3),r=e?.82-.455*i:.365-.267*i;for(let o of po)Math.abs(n-o[1])>o[3]*1.75||(r=ve.lerp(o[4],r,On(mo(s,n,o),1.04,1.42)));return[s,r,t?.148+.045*Math.cos(n*2.4):.31+.038*Math.cos(n*2.4)+.024*Math.sin(n*1.3)]}function gm(n,[t,e],i){let s=n&&Array.from({length:Math.round((e-t)*30)+1},(o,a)=>{let l=t+a/30;return[n(l)[0],l]});function r(o,a,l=0){let h=i(o,a,l);if(h>0||!s||a<t-.4-l||a>e+.4+l)return h;if(Math.abs(o-n(a)[0])>2.4+l*4)return-1;let c=Math.max(1,Math.floor((a-t-.4-l)*30)),u=Math.min(s.length-1,Math.ceil((a-t+.4+l)*30)),d=1/0,f=a;for(let g=c;g<=u;g++){let m=s[g-1],_=s[g],b=_[0]-m[0],y=_[1]-m[1],C=Math.min(1,Math.max(0,((o-m[0])*b+(a-m[1])*y)/(b*b+y*y))),S=(o-m[0]-C*b)**2+(a-m[1]-C*y)**2;S<d&&(d=S,f=m[1]+C*y)}let[,p,x]=n(f);return d<(x+l)**2?p:-1}return{waterLevel:r,streamAxis:s}}var{waterLevel:OM,streamAxis:BM}=gm(hl,[9,25],(n,t,e)=>{for(let i of po)if(mo(n,t,i)<1+e/i[3])return i[4];return-1});function xm(n,t,e){if(t>=9&&t<=25){let[i,s,r]=hl(t,!0),o=Math.abs(n-i);e=ve.lerp(s-.065,e,On(o,r*.81,r+1.02)),o<r+.25&&(e=ve.lerp(s-.058+.135*On(o,r*.58,r+.19),e,On(o,r+.03,r+.25)))}for(let i of po){let s=mo(n,t,i);if(s<1.68){let r=i[4]+.095;e=s<=1.18?i[4]+.095*Math.tanh((s-1)*9):ve.lerp(r,e,On(s,1.18,1.68))}}if(t>9&&t<25){let[i,s,r]=hl(t,!0),o=Math.abs(n-i);e=ve.lerp(s-.065,e,On(o,r*.83,r+.32));for(let a of po)mo(n,t,a)<.96&&(e=Math.min(e,a[4]-.027))}return e}function _m(n,t){return Math.exp(-(((n-23)/4.4)**4+((t-11.1)/2.7)**4))}function zM(n,t){let e=n+.49*mi(n*.58,t*.58)+.2*mi(n*1.2,t*1.2),i=t+.7*mi(n*.39+8,t*.39)+.17*mi(n*1.8,t*1.8);function s(m,_,b,y,C=0,S=1){let A=e-m,I=i-_;return Math.exp(-(((A/b)**2+((I-A*C)/y)**2)**S))}let r=1-On(t,9,20),o=Math.hypot((e-8.2)/4.6,(i-4)/3.8),l=2.2*Math.exp(-(((o-1)/.36)**2))*(1-.82*On(i,4.6,8.4)*s(8,7.8,2.1,4))+.66*s(5.3,2,1.7,2.5)+.68*s(10,1,2.6,1.45,.34),h=2.16*s(16,3.8,5.4,2.2,.54)+1.14*s(15.2,3.1,1.35,1.3)+.97*s(18,5,1.1,1.3),c=2.1*s(24,2.5,4.8,2.2,-.43)+1.05*s(26,1.8,1.75,2.1)+1.85*s(28.2,6.5,2,2.3,-.15,1.65),u=2.05*s(6,11.8,2.6,1.4,.42)+1.63*s(3.2,10.7,1.28,1.12)+1.48*s(5.9,13.7,1.5,1.08,.25)+1.06*s(7.7,10.7,2.3,1.3,-.4)+1.9*s(14.7,9.4,3.2,1.35,-.35)+1.5*s(30,13,1.7,3),d=Math.hypot(l,h,c,u),f=.16+r*(.56+.18*mi(n*.25,t*.3))+.42*s(16,-2,10,3)+d,p=_m(n,t);f=f*(1-p)+(1.55+.11*Math.sin(n*1.2+t*.53)+.12*mi(n*.6,t*.6))*p,f+=.66*s(9.4,17.7,2.65,1.55,-.22)+.65*s(23.7,18.8,3.2,1.35,-.4),f*=1-.58*s(11.2,12,1.18,5,-.85);let x=.22*mi(n*1.18,t*1.18)+.1*mi(n*2.2,t*2.2)+.046*mi(n*4.1,t*4.1);return f+=x*(.15+d*.38)+.06*mi(n*.8,t*.8),f=Math.max(f,.15+.42*Math.exp(-(((t-15)/3.1)**2))),f=xm(n,t,f),f=ve.lerp(.17,f,On(Math.max(Math.abs(n-15.95)/2.13,Math.abs(t-22.49)/.59),1,1.55)),.08+On(vd-fm(n,t),.45,1.95)*(Math.max(.085,Math.min(4.25,f))-.08)}var VM=[["\u4E03\u661F\u5C71\u4E3B\u5CF0",15.2,3.1,11],["\u4E03\u661F\u5C71\u6771\u5CF0",18,5,9],["\u5927\u5C6F\u5C71\u4E3B\u5CF0",6,11.8,11],["\u5927\u5C6F\u5C71\u897F\u5CF0",3.2,10.7,9],["\u5927\u5C6F\u5C71\u5357\u5CF0",5.9,13.7,9],["\u5C0F\u89C0\u97F3\u5C71",8.3,.5,14],["\u64CE\u5929\u5D17",23,11,12],["\u5C0F\u6CB9\u5751",14.4,4.65,8],["\u7AF9\u5B50\u5C71",26,1.8,12],["\u6620\u5929\u6E56",15,16,10],["\u96F2\u8C37\u6C60",10,9,8],["\u6771\u5DBA\u6E56",25.6,15.4,10],["\u9752\u6EAA",12.4,20.5,10],["\u5E73\u539F\u767B\u5C71\u53E3",16,22,9]],HM=[{k:"center",pts:[[16,22.49]],r:.83,cost:0},{k:"parking",pts:[[14.6,22.49]],r:.94,cost:0},{k:"bus",pts:[[17.23,22.49]],r:.79,cost:0}],GM=[16,22],WM=[[16,22],[16.5,21.5],[16.4,21],[17,20.4],[17.2,19.9],[17.8,19.6],[18,19]],XM=[[14.72,22.5],[14.72,23.31],[17.3,23.31],[18.14,23.58],[18.8,24.25],[19.03,25.5],[19.22,27.19]],qM=[[[18,19],[18.7,18.1],[18.65,17],[18.1,16.2],[18.5,15.2],[17.7,14.65],[16.8,14.2],[15.2,14],[13.8,14.4],[13.4,13.3],[13.1,12]],[[13.1,12],[14.3,12.2],[15.1,11.1],[15.4,10.3],[14.7,9.4],[15.6,8.7],[16.7,8.5],[17.9,9.4],[19,11],[18.6,12.4],[17.7,14.65]],[[18.5,15.2],[19.8,15.4],[20.9,16.3],[22.7,16.1],[24.6,17],[26,17.3],[27.8,16.5],[28.3,15],[27.5,14],[25.6,13.65],[24,14],[22.7,13.5],[21.4,14],[20.9,16.3]],[[16.5,21.5],[17.6,21.5],[19.1,20.8],[20.7,21.5],[22.6,20.6],[23.7,18.8],[24.6,17]],[[23.7,18.8],[25.4,19.1],[26.8,18.6],[27.8,16.5]],[[23,11],[24,12.1],[24,14]],[[19,11],[20.5,10.1],[22,10.5],[23,11],[24.7,10.6],[26.4,11.3],[28.8,11.4],[29.3,12.7],[27.5,14]],[[28.8,11.4],[29.3,10.2],[28.7,8.8],[28.2,6.5],[27,6.3],[25.9,6.9],[24.2,6.7],[22.3,7.6],[22,10.5]],[[16.7,8.5],[17.8,7],[18,5],[19.1,5.5],[20.3,6.8],[22.3,7.6]],[[24.2,6.7],[25.6,5],[24.8,3.8],[25.5,3.1],[26,1.8],[24,1.1],[21.3,2.2],[20.6,3.8],[19.1,5.5]],[[18,5],[17.2,3.8],[15.2,3.1],[14.4,4.65],[13.8,6.4],[12.1,7.1],[11.7,8.8],[12.4,10.2],[13.1,12]],[[21.3,2.2],[20,1.1],[18.5,1.6],[16.6,.7],[14.3,.5],[13.1,-.8],[11.7,.1],[10,1],[8.3,.5],[7,2],[5.3,2],[4.9,4.1],[5.5,6.2],[6.9,7.9],[8.2,7.2],[10,7.4],[12.1,7.1]],[[15.2,3.1],[13.4,2.5],[11.2,3.4],[10,5.8],[10,7.4]],[[10,1],[8.4,2.5],[7.3,4.55],[5.5,6.2]],[[13.1,12],[12.1,12]],[[12.1,12],[11.1,10.6],[9.7,10.4],[8,9.3],[6.9,7.9]],[[5.5,6.2],[3.6,6.9],[2.8,8.7],[3.2,10.7],[4.5,11.5],[6,11.8],[7.7,10.7],[8,9.3]],[[6,11.8],[6.6,12.7],[5.9,13.7],[6.7,14.5],[8.6,15.2],[10.5,14.8],[12.1,12]],[[3.2,10.7],[2.7,12.1],[3.7,14.1],[4.9,16.1],[5.9,17.4],[7.1,17.9],[8.6,15.2]],[[7.1,17.9],[8.3,19.6],[9.9,21]],[[9.9,21],[11.3,21]],[[11.3,21],[12.3,21.2],[13.5,22],[14.1,21.3],[15.1,20.9]],[[8.6,15.2],[9.4,16.5],[10.8,17.2],[11.4,18.4],[9.9,21]],[[14.3,.5],[14.7,-1.5],[16.6,-3.2],[18.7,-2.9],[20.6,-1.9],[20,1.1]]],YM=[["hut",18.5,15.2],["shop",23,11],["lodge",22.7,16.1],["hut",26,17.3],["tap",24.7,10.6],["hut",12.4,10.2],["lodge",9.7,10.4],["tap",10,7.4],["shop",9.9,21],["hut",7.1,17.9],["tap",6.7,14.5],["lodge",16.6,.7],["hut",19.1,5.5],["hut",20.7,21.5],["tap",18.7,18.1],["hut",10.8,17.2],["hut",3.6,6.9],["lodge",25.9,6.9],["tap",13.8,6.4],["hut",28.8,11.4],["tap",17.8,7],["shop",19,11]],ZM=[["hut",[17.7,20.3]],["tap",[16.6,20.2]],["shop",[14.6,20.6]],["lodge",[17.3,18.1]]],JM=[[16,22],[15.5,21.5],[15.1,20.9],[15.3,20.4],[15.1,19.9],[15.6,19.4],[16,18.7],[16.7,18.2]],ma={id:UM,name:kM,saveKey:NM,radius:vd,distance:fm,smooth:On,coast:pm,noise:mi,lakes:po,shore:mm,basin:mo,lake:FM,stream:hl,streamAxis:BM,waterSystem:gm,waterLevel:OM,channels:xm,field:_m,height:zM,spots:VM,campus:HM,origin:GM,demo:WM,entranceDrive:XM,showcaseRoutes:qM,bases:YM,sites:ZM,easyPath:JM};var{smooth:En,noise:gi}=ma,$M="lake-view",KM="\u6E56\u5149\u5C71\u8272",jM="mountain.lake-view.local",Md=18,Ps=.35,ym=(n,t)=>Math.max(Math.abs(n-16),Math.abs(t-10)),QM=n=>Md/Math.max(Math.abs(Math.cos(n)),Math.abs(Math.sin(n))),xo=[[16,10,10.65,9.45,Ps]],xi=[[13.2,10.8,3.8,2.95],[21.3,8.65,1.6,1.32]];function Mm(n){let t=n-Math.PI/2;return 1+(.07*Math.sin(3*t)+.045*Math.sin(5*t)+.025*Math.sin(9*t)+.012*Math.sin(14*t))*(.18+.82*En(1-Math.cos(t),.08,.4))}function bm(n,t){if(t===xo[0])return Mm(n);let e=t===xi[0]?.7:2.1;return 1+.084*Math.sin(3*n+e)+.057*Math.sin(5*n-1)+.023*Math.cos(8*n)}function _a(n,t,e=0){let i=bm(t,n);return[n[0]+(n[2]*i+e)*Math.cos(t),n[1]+(n[3]*i+e)*Math.sin(t)]}function go(n,t,e){let i=(n-e[0])/e[2],s=(t-e[1])/e[3];return(Math.hypot(i,s)-bm(Math.atan2(s,i),e))*Math.min(e[2],e[3])}function va(n,t){return Math.max(go(n,t,xo[0]),-go(n,t,xi[0]),-go(n,t,xi[1]))}var tb=(n,t)=>1+va(n,t)*.85,ga=[-5.6,2.2];function bd(n){let t=En(n,-5.6,.1);return[19.3+.64*Math.sin(1.18*n)+.28*Math.cos(2.1*n),Ps+1.37*(1-t),.32+.04*Math.sin(n*2)+.025*Math.cos(n*3.2)]}var{waterLevel:eb,streamAxis:nb}=ma.waterSystem(bd,ga,(n,t,e)=>va(n,t)<e?Ps:-1);function ib(n,t){let e=va(...n);if(e>t+.075)return;if(e<=0)return n;let i;for(let s of[xo[0],...xi]){let r=Math.atan2((n[1]-s[1])/s[3],(n[0]-s[0])/s[2]),o=_a(s,r,s===xo[0]?-.035:.035),a=Math.hypot(o[0]-n[0],o[1]-n[1]);(!i||a<i.gap)&&(i={q:o,gap:a})}return i.q}var Sm=[[11.2,11.15,.98,.77,.85],[13.1,9.85,1.37,.84,.89],[15.05,11.3,1.09,.76,.78]],wm=[[2,3.1,2.7,2.6,4.1],[6,-2.3,3.45,3.2,2.4],[11.3,-3.8,2.95,2.65,2.35],[16.1,-3.3,3.82,3.45,2.35],[22,-2,3.05,2.7,2.55],[28.5,-2.8,3.66,3.1,2.9],[30,4.2,2.75,2.45,3.7],[30.4,10.5,3.4,2.22,3.32],[29.2,16.4,2.96,2.42,3.4],[26.9,21.7,2.32,2.7,2.7],[29.3,24.4,1.52,2.1,1.85],[23.5,24.6,1.37,1.9,2.6],[2.25,10.4,3.62,2.4,4.2],[2.8,16.5,2.72,2.9,2.8],[5.75,20.15,2.45,2.55,3.22],[2,24,1.71,2.1,2.4],[9,24.7,1.32,2,2.2]];function yd(n,t,[e,i,s,r,o]){return s*Math.exp(-(((n-e)/r)**2+((t-i)/o)**2))}var Tm=(n,t)=>En(t,18.8,20)*(1-En(Math.abs(n-16),5.3,9));function sb(n,t){let e=va(n,t);if(e<0)return Ps-.22*Math.tanh(-e*1.7);let i=.106*Math.tanh(e*4.1);if(go(n,t,xi[0])<=0){let x=0;for(let g of Sm)x+=yd(n,t,g);return Ps+i+En(e,.21,.83)*(.07+x*(1+.012*gi(n*3,t*3)))}if(go(n,t,xi[1])<=0)return Ps+i+En(e,.16,.9)*(.12+.22*gi(n*.73,t*.68)+.25*yd(n,t,[21.4,8.6,1,.85,.74]));let s=n+.48*gi(n*.59,t*.53)+.17*gi(n*1.43,t*1.5),r=t+.54*gi(n*.43+3,t*.52)+.14*gi(n*1.76,t*1.23),o=0;for(let x of wm)o+=yd(s,r,x)**2;let a=Math.sqrt(o),l=.18*gi(n*1.13,t*1.21)+.09*gi(n*2.4,t*2.4)+.055*gi(n*4.2,t*4.2),h=.22+.45*En(e,1,4)+a*(.97+l*.39)+l*.5+.18*gi(n*.44,t*.46),c=Tm(n,t),u=Ps+i+En(e,.55,2.65)*Math.max(0,h)*(1-c),d=(1-En(Math.abs(n-16),5.1,6.1))*En(e,.12,.46),f=Ps+.106,p=u+(f-u)*d*En(t,19.7,20);if(t>=ga[0]-1.4&&t<=ga[1]){let[x,g,m]=bd(Math.max(ga[0],t)),_=Math.hypot(n-x,Math.max(0,ga[0]-t));p=Math.min(p,g+.09+En(_,m,1.6)*4)}return .08+En(Md-ym(n,t),.45,1.95)*(Math.min(4.25,p)-.08)}var Sd=[16,21.35],rb=[{k:"center",pts:[[16,21.84]],r:.83,cost:0},{k:"parking",pts:[[14.6,21.84]],r:.94,cost:0},{k:"bus",pts:[[17.23,21.84]],r:.79,cost:0}],ob=[[14.72,21.85],[14.72,22.66],[17.3,22.66],[18.14,22.93],[18.8,23.6],[19.03,24.82],[19.2,25.6],[19.22,27.19]],Re=Array.from({length:96},(n,t)=>_a(xo[0],Math.PI/2+t*Math.PI/48,.52)),ab=[Sd,[16,20.73],Re[0],...Re.slice(1,8)],cb=[Sd,[16.7,20.83],[17.55,20.25],...Re.slice(86,93).reverse()],lb=[["hut",[15,20.6]],["tap",[16.4,20.1]],["shop",[18.4,20.4]],["lodge",[20.1,19.7]]],xa=_a(xi[0],Math.PI/2,-.36),vm=_a(xi[0],0,-.36),ul=_a(xi[1],Math.PI,-.31),Em=[Re.slice(7,87),[Re[92],Re[93],Re[94],Re[95],Re[0]],[Re[4],xa],[xa,[13.5,12.35],[13.1,9.85],[11.2,11.15],[12,12.4],xa],[[13.1,9.85],[14.1,10.5],[15.05,11.3],vm],[vm,ul],[ul,[21.2,9.1],[22,8.6],[21.3,8.15],ul]];for(let[n,t]of[[15,14],[24,12],[36,1],[48,3],[59,5],[72,7],[82,8]]){let[e,i]=Re[n],[s,r]=wm[t];Em.push([Re[n],[(e+s)/2+.4,n===24?8.8:(i+r)/2],[s,r]])}var hb=[["tap",...Re[12]],["hut",...Re[19]],["shop",...Re[32]],["lodge",...Re[47]],["tap",...Re[60]],["hut",...Re[70]],["toilet",...Re[82]],["hut",...xa]],ub=[["\u6E56\u7554\u5E73\u539F",16.2,23.95,11],["\u93E1\u6708\u6E56",17.65,14.9,27],["\u4E09\u5CF0\u5CF6",13.2,12.55,11],["\u7FE0\u87BA\u5CF6",21.3,9.59,6.8],["\u96F2\u8C37\u6EAA",18.8,-2.4,8],["\u5317\u5C4F\u5C71",16.1,-3.3,13],["\u96F2\u9580\u897F\u5DBA",2.25,10.4,11],["\u671B\u6E56\u6771\u5CF0",30.4,10.5,12],["\u843D\u971E\u5DBA",5.75,20.15,10],["\u6668\u5149\u5C71",26.9,21.7,10],["\u4E09\u5CF0\u897F\u4E18",11.2,11.15,7],["\u4E09\u5CF0\u4E3B\u4E18",13.1,9.85,7],["\u4E09\u5CF0\u6771\u4E18",15.05,11.3,7]],Am={id:$M,name:KM,saveKey:jM,radius:Md,distance:ym,smooth:En,coast:QM,noise:gi,lakes:xo,shore:Mm,lake:tb,waterLevel:eb,bank:va,lakeJoin:ib,stream:bd,streamAxis:nb,field:Tm,height:sb,spots:ub,campus:rb,origin:Sd,demo:ab,entranceDrive:ob,showcaseRoutes:Em,bases:hb,sites:lb,easyPath:cb,islands:xi,peaks:Sm,grove:(n,t)=>go(n,t,xi[1])<-.33,showcaseView:[16,.4,11.8],gardens:[Re[4],Re[16],Re[36],Re[64],Re[81],xa,ul,[15,20.5],[18,20]],summary:"\u74B0\u6E56\u6B65\u9053\u8207\u96D9\u6A4B\u4E32\u9023\u4E09\u5CF0\u5CF6\u3001\u7FE0\u87BA\u5CF6",intro:"\u5F9E\u6E56\u7554\u5E73\u539F\u51FA\u767C\uFF0C\u4E32\u9023\u96D9\u5CF6\u8207\u7FA4\u5CF0\u3002"};var dl=[ma,Am];var D=n=>document.getElementById(n),et=L,le=dl.find(n=>n.id===new URLSearchParams(window.location.search).get("map"))||dl[0],{radius:Mi,distance:zn,smooth:Le,coast:db,noise:Jn,lakes:fl,shore:ZS,basin:Gm,lake:Bd,stream:Wm,streamAxis:gr,waterLevel:In,channels:JS,field:Xm,height:fb,spots:zd,campus:Vd,origin:en,demo:pb,entranceDrive:xr,showcaseRoutes:mb,bases:gb,sites:xb,easyPath:_b}=le,vl=D("parkMap");for(let n of dl)vl.add(new Option(n.name,n.id));vl.value=le.id;vl.onchange=()=>{let n=new URL(window.location.href);n.searchParams.set("map",vl.value),window.location.assign(n)};D("mapName").textContent=le.name;le.intro&&(document.querySelector(".coverCopy p").textContent=le.intro,D("difficulty").querySelector('[value="showcase"]').textContent="\u5C55\u793A \xB7 \u74B0\u6E56\u96D9\u5CF6");var $e=new Wc,Ye=new ao(-20,20,15,-15,.1,200),Vn=new Hc({antialias:!0,alpha:!0}),Be=Vn.domElement;document.querySelector("main").append(Be);Vn.setPixelRatio(Math.min(devicePixelRatio,1.6));var pl=new rl(16775660,10398655,1.52);$e.add(pl);var Cn=new ol(16773589,2.36);Cn.position.set(-34,29,16);$e.add(Cn);var nt=10,Ze=36*nt,Fa=36*nt,nn=new rr(36,36,Ze,Fa).rotateX(-Math.PI/2).translate(16,0,10),Rt=nn.attributes.position,qm=[],Cm=83,ye=()=>(Cm=Cm*16807%2147483647)/2147483647;for(let n=0;n<Rt.count;n++)Rt.setY(n,fb(Rt.getX(n),Rt.getZ(n)));var Bl=n=>Math.hypot(Rt.getY(n+1)-Rt.getY(n-1),Rt.getY(n+Ze+1)-Rt.getY(n-Ze-1))*nt*.5;for(let n=0;n<Rt.count;n++){let t=Rt.getX(n),e=Rt.getZ(n),i=Rt.getY(n),s=Bl(n)||0,r=Jn(t*.7,e*.7)+.32*Jn(t*2,e*2),o=Xm(t,e),a=new ct(10667881).lerp(new ct(3769687),Le(i+r*.5,.25,1.2));a.lerp(new ct(13357419),Math.max(o,Le(i+r*.32,1.7,2.9))),a.lerp(new ct(14924902),Le(r,.21,.98)*.64),a.lerp(new ct(5602130),Le(s,.25,.65)*.63);let l=le.islands?0:Math.exp(-(((t-14.5)/1.47)**2+((e-4.65)/1.23)**2));a.lerp(new ct(7698280),Le(s+r*.18,.64,1.36)),a.lerp(new ct(14797207),Le(l,.22,.8)),a.lerp(new ct(15718545),1-Le(Bd(t,e),.8,1.2)),le.islands&&(a.lerp(new ct(2976338),.35*Le(i,.65,1.7)),a.lerp(new ct(7700618),Le(i+r*.23,2,3.2)),a.lerp(new ct(16053998),Le(i+r*.28,3.05,3.87))),a.multiplyScalar(.96+.09*r+.04*ye()).toArray(qm,3*n)}var So=Array.from({length:Rt.count},(n,t)=>zn(Rt.getX(t),Rt.getZ(t))<=Mi),Ls=[];for(let n=0;n<nn.index.count;n+=3){let t=nn.index.getX(n),e=nn.index.getX(n+1),i=nn.index.getX(n+2);So[t]&&So[e]&&So[i]&&Ls.push(t,e,i)}nn.setIndex(Ls);nn.setAttribute("color",new Yt(qm,3));var Xs=new qe(nn,new Zn({vertexColors:!0,flatShading:!0,roughness:1}));$e.add(Xs);Xs.receiveShadow=!0;Cn.target.position.set(16,0,10);$e.add(Cn.target);Cn.position.set(-13,34,27);Cn.castShadow=!0;Object.assign(Cn.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:85});Cn.shadow.camera.updateProjectionMatrix();Cn.shadow.mapSize.set(2048,2048);Cn.shadow.bias=-21e-5;Cn.shadow.normalBias=.023;Vn.shadowMap.enabled=!0;Vn.shadowMap.type=od;Vn.shadowMap.autoUpdate=!1;var Ei=[];function Fs(n,t,e){let[i,s,r,o]=n.rect;return t*nt>=i-1e-6&&t*nt<=s+1e-6&&e*nt>=r-1e-6&&e*nt<=o+1e-6}function mn(n,t){return Ei.find(e=>Fs(e,n,t))}function It(n,t,e=Rt){if(e===Rt&&Ei.length){let i=mn(n,t);if(i)return i.level}return vo(n,t,e)}function vo(n,t,e=Rt){n+=2,t+=8;let i=Math.min(Ze-1,Math.max(0,Math.floor(n*nt))),s=Math.min(Fa-1,Math.max(0,Math.floor(t*nt))),r=n*nt-i,o=t*nt-s,a=s*(Ze+1)+i,l=e.getY(a),h=e.getY(a+1),c=e.getY(a+Ze+1),u=e.getY(a+Ze+2);return r+o<1?l+(h-l)*r+(c-l)*o:u+(c-u)*(1-r)+(h-u)*(1-o)}var $n=nn.clone();Xs.geometry=$n;var cs=[],Hd=n=>Math.max(.092,n-.105),Pa=new Float32Array(Rt.count).fill(10),Gd=new Float32Array(Rt.count),Ym=new Float32Array(Rt.count);for(let n=0;n<Rt.count;n++){if(!So[n])continue;let t=Rt.getX(n),e=Rt.getZ(n);for(let i of fl){let s=le.bank?le.bank(t,e):(Gm(t,e,i)-1)*Math.min(i[2],i[3]);s<Pa[n]&&(Pa[n]=s,Gd[n]=i[4],Ym[n]=Math.max(0,-s))}}function Zm(n,t,e,i,s){for(let r=1;r<e.length;r++){let o=e[r-1],a=e[r],l=a[0]-o[0],h=a[1]-o[1],c=(i||.32)+.32,u=Math.max(0,Math.floor((Math.min(o[0],a[0])-c+2)*nt)),d=Math.min(Ze,Math.ceil((Math.max(o[0],a[0])+c+2)*nt)),f=Math.max(0,Math.floor((Math.min(o[1],a[1])-c+8)*nt)),p=Math.min(Fa,Math.ceil((Math.max(o[1],a[1])+c+8)*nt));for(let x=f;x<=p;x++)for(let g=u;g<=d;g++){let m=x*(Ze+1)+g,_=Rt.getX(m)-o[0],b=Rt.getZ(m)-o[1],y=ve.clamp((_*l+b*h)/(l*l+h*h||1),0,1),C=i?null:Wm(o[1]+y*h),S=Math.hypot(_-l*y,b-h*y)-(i||C[2]);if(S>=n[m]||S>.32)continue;let A=C?C[1]:s?ve.lerp(s[r-1],s[r],y):Rt.getY(m)+.042;t[m]=ve.lerp(t[m],A,Le(Pa[m],-.04,.13)),n[m]=S}}}gr&&Zm(Pa,Gd,gr);function vb(){let n=Pa.slice(),t=Gd.slice();for(let m of v.works)m.k==="river"&&Zm(n,t,m.pts,m.r*.45,m.heights);let e=$n.attributes.position,i=$n.attributes.color;e.array.set(Rt.array),i.array.set(nn.attributes.color.array);let s=new ct(7362372),r=new ct(13215091),o=new ct;for(let m=0;m<Rt.count;m++){let _=n[m];if(_>.31)continue;let b=Rt.getX(m),y=Rt.getZ(m),C=Rt.getY(m),S=t[m]=Hd(t[m]),A=_<0?Math.max(-.09,_*1.15):Math.min(.15,_*1.25),I=Le(_,.095,.29);e.setY(m,ve.lerp(Math.max(.081,S+A),C,I)),o.copy(s).lerp(r,Le(_,0,.11)).multiplyScalar(.93+.14*Jn(b*5,y*5)),o.lerp(new ct().fromBufferAttribute(nn.attributes.color,m),Le(_,.09,.235)),i.setXYZ(m,o.r,o.g,o.b)}e.needsUpdate=i.needsUpdate=!0,$n.computeBoundingSphere(),$n.computeBoundingBox();let a=[],l=[],h=[],c=new Map,u=new ct(1067120),d=new ct(1346977),f=new ct(4308917),p=new ct(3304804);function x(m,_=m){let b=m===_?m:Rt.count+Math.min(m,_)*Rt.count+Math.max(m,_);if(c.has(b))return c.get(b);let y=m===_?0:n[m]/(n[m]-n[_]),C=ve.lerp(Rt.getX(m),Rt.getX(_),y),S=ve.lerp(Rt.getZ(m),Rt.getZ(_),y),A=m===_?t[m]:ve.lerp(e.getY(m),e.getY(_),y),I=a.length,T=m===_?-n[m]:0;return a.push(new et(C,A,S)),o.copy(p).lerp(f,Le(T,0,.084)).lerp(d,Le(T,.06,.31)).lerp(u,1-Math.exp(-Ym[m]*1.16)),o.multiplyScalar(1+.066*Jn(C*2,S*11)+.024*Jn(C*5,S*24)).toArray(h,I*3),c.set(b,I),I}for(let m=0;m<Ls.length;m+=3){if(n[Ls[m]]>=0&&n[Ls[m+1]]>=0&&n[Ls[m+2]]>=0)continue;let _=[];for(let b=0;b<3;b++){let y=Ls[m+b],C=Ls[m+(b+1)%3],S=n[y]<0;S&&_.push(x(y)),S!==n[C]<0&&_.push(x(y,C))}for(let b=2;b<_.length;b++)l.push(_[0],_[b-1],_[b])}let g=new Qt().setFromPoints(a);if(g.setIndex(l),g.setAttribute("color",new Yt(h,3)),cs.length)cs[0].geometry.dispose(),cs[0].geometry=g;else{let m=new qe(g,new ki({vertexColors:!0,side:Ke}));cs.push(m),$e.add(m)}}var yl=720;function Jm(n){let t=n*2*Math.PI/yl,e=db(t);return[16+e*Math.cos(t),10+e*Math.sin(t)]}function $m(n,t,e){let i=[new et(16,n,10)],s=[];for(let a=0;a<=yl;a++){let[l,h]=Jm(a);i.push(new et(16+(l-16)*t,n,10+(h-10)*t)),a&&s.push(0,a+1,a)}let r=new Qt().setFromPoints(i);r.setIndex(s);let o=new qe(r,new ki({color:e,side:Ke}));return $e.add(o),o}var zl=$m(.0795,1,10335843);$m(-3.16,.979,4079427);{let s=function(o,a){let[l,h]=Jm(o),c=o*2*Math.PI/yl,u=n[a][0],d=.17*Math.sin(5*c+.48*a)+.096*Math.cos(11*c+.31*a)+.041*Jn(l*.64,h*.64),f=a===n.length-1,p=u+(f||a===0?0:d*Math.min(1,-u*1.6)),x=f?.979:a===0?1:1+.004*Jn(l*1.2+a,h*1.2)+u*.003;return new et(16+(l-16)*x,p,10+(h-10)*x)},n=[[.0795,7901252],[-.06,7490357],[-.38,12089163],[-.84,14856570],[-1.04,9986631],[-1.56,6903632],[-1.94,8943211],[-2.13,5328202],[-2.89,3620416],[-3.16,3422011]],t=[],e=[],i=[];for(let o=0;o<n.length-1;o++)for(let a=0;a<=yl;a++){let l=s(a,o),h=s(a,o+1),c=t.length;t.push(l,h);let u=new ct(n[o][1]).multiplyScalar(.92+.14*Jn(l.x*1.2,l.z*1.2)+.09*Jn(l.x*4,l.z*4));u.toArray(e,c*3),u.multiplyScalar(.82).toArray(e,(c+1)*3),a&&i.push(c-2,c,c-1,c,c+1,c-1)}let r=new Qt().setFromPoints(t);r.setAttribute("color",new Yt(e,3)),r.setIndex(i),$e.add(new qe(r,new Zn({flatShading:!0,vertexColors:!0,side:Ke})))}function Wd(n){let t=new rn;if(n==="cedar"||n==="fir"){let i=n==="cedar";for(let s=0;s<4;s++){let r=(i?.149:.126)*(1-s*.17),o=new Qc(r,i?.146:.184,8),a=o.attributes.position;for(let l=0;l<a.count;l++){let h=a.getX(l),c=a.getZ(l);h*h+c*c>1e-5&&a.setY(l,a.getY(l)+.018*Math.cos(Math.atan2(c,h)*4))}o.computeVertexNormals(),xe(t,o,[10665396,12113341,14281153,16774588][s],new et(.011*Math.sin(s*2),.163+s*(i?.071:.089),0)).rotation.y=s*.65}}else({round:[[0,.225,0,.129,.118],[.074,.19,.041,.084,.084],[-.064,.173,-.049,.096,.073],[-.023,.287,.04,.078,.075]],wide:[[-.086,.202,0,.114,.077],[.08,.237,.02,.121,.082],[0,.256,-.075,.098,.072],[.006,.286,.04,.116,.07]],tall:[[0,.241,0,.098,.168],[.05,.185,.035,.071,.11],[-.033,.322,-.022,.065,.125]],wind:[[.047,.215,0,.106,.094],[.13,.26,.038,.097,.064],[-.051,.164,-.038,.08,.058],[.026,.27,-.038,.101,.072]],maple:[[0,.25,0,.093,.124],[.076,.2,.018,.092,.084],[-.074,.221,-.034,.083,.074],[-.027,.316,.002,.081,.082],[0,.214,.078,.083,.077]],cherry:[[-.088,.223,.008,.111,.088],[.081,.211,.055,.114,.082],[0,.272,-.056,.121,.101],[-.013,.269,.066,.11,.087],[.108,.268,-.056,.064,.068]]})[n].forEach(([s,r,o,a,l],h)=>{let c=new Is(1,0),u=xe(t,c,[14870479,13951686,11584170,16774079,16179901][h],new et(s,r,o));u.scale.set(a,l,a*.94),u.rotation.y=h*1.52});let e=Os(t);return e.material.dispose(),e.geometry}var _r=new or(new Is(.14,0),new Zn({flatShading:!0}),8300),wo=0;for(let n=0;n<46e3&&wo<8300;n++){let t=ye()*36-2,e=ye()*36-8,i=It(t,e);if(zn(t,e)>Mi-.52||In(t,e,.14)>0||i>2.68||Xm(t,e)>.4||Jn(t*.45,e*.45)+.45*Jn(t*1.3,e*1.3)<.16+Math.max(0,.47-i)*.79+Math.max(0,i-1.8)*.65&&!(le.grove?.(t,e)&&ye()<.34)||Bl(Math.round((e+8)*nt)*(Ze+1)+Math.round((t+2)*nt))>.84)continue;let r=.5+ye()*.84,o=r*(.74+ye()*.86);_r.setMatrixAt(wo,new Jt().makeScale(r,o,r*.88).setPosition(t,i+.075*o,e));let a=new ct(1531972).lerp(new ct(8827961),ye()*.74);_r.setColorAt(wo++,a)}_r.count=wo;var Km=[];function yb(n,t,e){let i=document.createElement("canvas");i.width=384,i.height=84;let s=i.getContext("2d");s.fillStyle="#103f39e8",s.beginPath(),s.roundRect(0,0,384,84,28),s.fill(),s.fillStyle="#fff7d9",s.textAlign="center",s.font="bold 42px Microsoft JhengHei",s.fillText(n,192,57);let r=new cr(i);r.colorSpace=an;let o=new la(new co({map:r,depthTest:!1,depthWrite:!1}));o.renderOrder=9,o.position.set(t,It(t,e)+.62,e),$e.add(o),Km.push(o)}var ml=!0;for(let[n,[t,e,i]]of zd.entries())yb(t,e,i),D("areas").add(new Option(t,n));D("areas").onchange=()=>{if(D("areas").value==="")return;let[,n,t,e]=zd[+D("areas").value];Pn.set(n,It(n,t),t),ce=e,Je=.69,Ae=0,ni(),D("areas").value=""};D("labels").onclick=()=>{ml=!ml,D("labels").classList.toggle("active",ml),ni()};function un(n){let t=[];return n.forEach(([e,i],s)=>{let[r,o]=n[s-1]||[e,i],a=Math.max(1,Math.ceil(Math.hypot(e-r,i-o)*20));for(let l=1;l<=a;l++){let h=r+(e-r)*l/a,c=o+(i-o)*l/a;t.push(new et(h,It(h,c),c))}}),t}var Lt={plant:["\u7A2E\u690D",0,"\u9EDE\u9078\u4F4D\u7F6E\uFF0C\u534A\u5F91\u70BA\u96F6\u6642\u55AE\u682A\u7A2E\u690D\u3002"],center:["\u904A\u5BA2\u4E2D\u5FC3",0,"\u5E73\u539F\u767B\u5C71\u53E3\u7684\u670D\u52D9\u8207\u5C0E\u89BD\u64DA\u9EDE\u3002"],parking:["\u505C\u8ECA\u4F4D",2400,"\u6CBF\u806F\u5916\u9053\u8DEF\u8A2D\u7F6E\uFF0C\u6BCF\u683C\u53EF\u63A5\u5F85 2 \u4EBA\u3002"],bus:["\u516C\u8ECA",4200,"\u6BCF\u65E5 4 \u73ED\uFF0C\u6BCF\u73ED\u6700\u591A 6 \u4EBA\u3002"],look:["\u5DE1\u8996",0,"\u9EDE\u9078\u767B\u5C71\u5BA2\u67E5\u770B\u884C\u7A0B\uFF0C\u6216\u9078\u53D6\u5DF2\u5EFA\u5DE5\u7A0B\u3002"],cut:["\u6316\u5730",680,"\u65B9\u6846\u5167\u4F9D\u6307\u5B9A\u6DF1\u5EA6\u4E0B\u6316\uFF0C\u6309 R \u53EF\u65CB\u8F49\u6700\u5F8C\u4E00\u584A\u3002"],fill:["\u586B\u571F",750,"\u65B9\u6846\u5167\u4F9D\u6307\u5B9A\u9AD8\u5EA6\u586B\u571F\uFF0C\u6309 R \u53EF\u65CB\u8F49\u6700\u5F8C\u4E00\u584A\u3002"],flat:["\u6574\u5E73",820,"\u6BCF\u584A 400 \xD7 400 \u516C\u5C3A\uFF0C\u53EF\u65CB\u8F49\u6700\u5F8C\u9078\u53D6\u7684\u65B9\u6846\u3002\u6240\u6709\u9078\u5340\u7684\u9EC3\u8272\u683C\u7D71\u4E00\u6574\u5E73\u81F3\u53EF\u65BD\u5DE5\u7BC4\u570D\u7684\u6700\u4F4E\u9AD8\u5EA6\uFF0C\u7D05\u8272\u6B65\u9053\u6703\u62C6\u9664\u3002\u4FDD\u7559\u5EFA\u7BC9\u3001\u6C34\u57DF\u3001\u6A4B\u6881\u3001\u77F3\u968E\u3001\u6728\u68AF\u8207\u68E7\u9053\u3002"],slab:["\u6C34\u6CE5\u5E73\u53F0",1600,"\u6700\u5927\u5761\u5EA6 35%\uFF0C\u5728\u7DE9\u5761\u4E0A\u5EFA\u7ACB\u6C34\u5E73\u57FA\u5EA7\u3002\u5B8C\u5DE5\u5F8C\u9078\u670D\u52D9\u5EFA\u7BC9\u53EF\u76F4\u63A5\u9810\u89BD\u3002"],platform:["\u6728\u9020\u5E73\u53F0",2200,"\u9078\u64C7\u5C3A\u5BF8\uFF0C\u9EDE\u9078\u5761\u5730\u67B6\u8A2D\u6C34\u5E73\u6728\u53F0\u3002\u5EFA\u7BC9\u57FA\u5730\u9808\u5B8C\u6574\u653E\u5728\u53F0\u9762\u5167\u3002"],river:["\u6316\u6CB3\u9053",850,"\u53EF\u9023\u63A5\u6E56\u6CCA\u3001\u6EAA\u6D41\u6216\u65E2\u6709\u6CB3\u9053\uFF0C\u4E5F\u53EF\u5F9E\u6A4B\u4E0B\u7A7F\u904E\uFF0C\u8ACB\u907F\u958B\u5169\u7AEF\u6A4B\u53F0\u3002"],street:["\u99AC\u8DEF",950,"\u5F9E\u806F\u5916\u9053\u8DEF\u3001\u99AC\u8DEF\u6216\u6A4B\u9762\u9EDE\u9078\u8D77\u9EDE\uFF0C\u518D\u9023\u9EDE\u5EF6\u4F38\u3002\u6BCF\u516C\u91CC 950 \u5143\uFF0C\u53EF\u6CBF\u8DEF\u8A2D\u505C\u8ECA\u4F4D\u8207\u516C\u8ECA\u63A5\u99C1\u3002",.48,"#899ba5"],path:["\u6B65\u9053",420,"\u9EDE\u5730\u9762\u3001\u6B65\u9053\u6216\u5EFA\u7BC9\u8D77\u6B65\uFF0C\u79FB\u52D5\u9810\u89BD\uFF0C\u9023\u9EDE\u591A\u6BB5\u518D\u78BA\u8A8D\u3002",.48,"#ffac54"],stone:["\u77F3\u968E",780,"\u6CBF\u9661\u5761\u92EA\u8A2D\u968E\u68AF\u3002",1,"#d7d5c2"],ladder:["\u6728\u68AF",970,"\u5728\u9661\u5761\u8A2D\u7F6E\u96D9\u8ECC\u6728\u68AF\u3002",2.6,"#b87743"],board:["\u6728\u68E7\u9053",1100,"\u92EA\u8A2D\u6728\u677F\u6B65\u9053\u8207\u8B77\u6B04\u3002",.6,"#ffcf90"],bridge:["\u6A4B\u6881",1800,"\u9078\u53D6\u4E7E\u5730\u3001\u9053\u8DEF\u6216\u6A4B\u9762\u4F5C\u70BA\u5169\u7AEF\u63A5\u9EDE\u3002",.32,"#ef6946"],demolish:["\u62C6\u9664",0,"\u9EDE\u9078\u5EFA\u7BC9\u6216\u6574\u689D\u8DEF\u7DDA\u5F8C\u78BA\u8A8D\u62C6\u9664\u3002\u4FDD\u7559\u5DF2\u6574\u5E73\u7684\u5730\u5F62\uFF0C\u7121\u9000\u8CBB\u3002"],close:["\u5C01\u8DEF",0,"\u9EDE\u9078\u5DF2\u5EFA\u8DEF\u7DDA\uFF0C\u518D\u78BA\u8A8D\u5C01\u9589\u6216\u91CD\u958B\u3002"],hut:["\u6DBC\u4EAD",1400,"\u63A5\u901A\u6B65\u9053\u5F8C\u63D0\u4F9B 4 \u500B\u4F11\u606F\u5EA7\u4F4D\u3002"],shop:["\u8CA9\u8CE3\u90E8",2100,"\u63A5\u901A\u6B65\u9053\u5F8C\u6BCF\u65E5\u4F9B\u61C9 20 \u4EFD\u88DC\u7D66\u3002"],toilet:["\u5EC1\u6240",1200,"\u5169\u9593\u5EC1\u6240\uFF0C\u63A5\u901A\u6B65\u9053\u5F8C\u958B\u653E\u4F7F\u7528\u3002"],cable:["\u7E9C\u8ECA",2400,"\u9EDE\u9078\u4E7E\u5730\u4E0A\u7684\u8D77\u7AD9\u8207\u7D42\u7AD9\uFF0C\u81EA\u52D5\u62C9\u7DDA\u3002\u6BCF\u516C\u91CC 2,400 \u5143\uFF0C\u5169\u7AD9\u5171 3,000 \u5143\u3002",1.5,"#df593c"],tap:["\u98F2\u6C34\u7AD9",720,"\u8A2D\u7F6E\u514D\u8CBB\u98F2\u6C34\u7AD9\uFF0C\u88DC\u5145\u767B\u5C71\u5BA2\u6C34\u5206\u3002"],lodge:["\u5C71\u838A",4200,"\u8A2D\u7F6E 6 \u5E8A\u5C71\u838A\uFF0C\u4F9B\u9577\u7A0B\u65C5\u5BA2\u904E\u591C\u3002"]},vr=n=>n==="bridge"||n==="cable",xn=n=>n==="platform"||n==="slab",hn=n=>xn(n)||se(n),La=n=>["cut","fill","flat","river"].includes(n),Fe=n=>n!=="street"&&!!Lt[n][3],Oe=n=>Fe(n)||n==="street",se=n=>["center","parking","bus","hut","shop","tap","toilet","lodge"].includes(n),jt=n=>(n<0?"-":"")+"$"+Math.abs(Math.round(n)).toLocaleString("en-US"),Tt=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),ze=(n,t,e)=>Math.max(t,Math.min(e,n));function Ut(n,t){let e={d:1/0};for(let i=0;i<t.length;i++){let s=t[i],r=t[i+1]||s,o=r[0]-s[0],a=r[1]-s[1],l=ze(((n[0]-s[0])*o+(n[1]-s[1])*a)/(o*o+a*a||1),0,1),h=[s[0]+l*o,s[1]+l*a],c=Tt(h,n);c<e.d&&(e={d:c,q:h,i,t:l})}return e}var Da=le.saveKey,Xd=()=>({mapId:le.id,phase:"build",season:-1,weather:-1,snow:0,preview:10,garden:[],cash:5e4,day:1,hour:6,income:0,spent:0,upkeep:0,last:"",done:0,back:0,wait:0,works:[{k:"path",pts:pb,cost:0},...Vd],people:[]}),v=Xd(),X="look",xt=[],Sa,ot="",bi=!1,hs=1,yn=-1,Vi=-1,Pn=new et(16,0,10),Ae=0,Je=.8,ce=40,Ed=()=>innerWidth<=500||innerWidth<=760&&innerHeight>=innerWidth,Me=new rn,De=new rn;$e.add(Me,De);var jm=Rt.array.slice(),Mb=nn.attributes.color.array.slice(),qd=Array.from({length:wo},(n,t)=>{let e=new Jt;return _r.getMatrixAt(t,e),e});function Yd(n){let t=[],e=[];function i(r,o,a,l){t.push(...r,...o,...a);let h=new ct(l);for(let c=0;c<3;c++)e.push(h.r,h.g,h.b)}for(let r=0;r<8;r++){let o=r*2.4,a=Math.cos(o),l=Math.sin(o),h=.05+.04*(r%3);i([-.019*l,0,.019*a],[.019*l,0,-.019*a],[a*h,.08+.014*(r%4),l*h],r%2?9550916:5475632)}if(n&&n!==16773038)for(let r=0;r<3;r++){let o=r*2.09,a=.055*Math.sin(o),l=.055*Math.cos(o),h=.12+.024*r;i([-.006,0,0],[.006,0,0],[a,h,l],5731896);for(let c=0;c<6;c++){let u=c*Math.PI/3;i([a,h,l],[a+.043*Math.cos(u),h+.015,l+.043*Math.sin(u)],[a+.043*Math.cos(u+1.05),h+.015,l+.043*Math.sin(u+1.05)],n)}i([a-.014,h+.012,l-.012],[a+.014,h+.012,l-.012],[a,h+.012,l+.016],16760354)}if(n===16773038)for(let r=0;r<5;r++){let o=(r-2)*.025,a=.19+Math.cos(r)*.024;i([o-.004,0,0],[o+.004,0,0],[o+.022,a,0],12558929),i([o+.012,a-.024,0],[o+.037,a-.019,.008],[o+.057,a+.069,0],16773833)}let s=new Qt;return s.setAttribute("position",new Yt(t,3)),s.setAttribute("color",new Yt(e,3)),s.computeVertexNormals(),s}var Zd=[];function Oa(n,t,e){let i=new or(n,e,t);return i.count=0,i.receiveShadow=!0,$e.add(i),Zd.push(i),i}var Co=Oa(Yd(0),18e3,new ki({vertexColors:!0,side:Ke})),Jd=[16749182,16772507,16050431,15314431].map(n=>Oa(Yd(n),2200,Co.material)),$d=Oa(new el(.16,0),3400,new Zn({flatShading:!0})),Ro=Oa(new Fn(.024,.036,.22,5),8300,new Zn({color:7949872})),Rm=["round","wide","tall","wind","maple"],Ua=Rm.map(n=>{let t=new or(Wd(n),new Zn({flatShading:!0,vertexColors:!0}),Math.ceil(wo/Rm.length));return t.count=0,t.castShadow=t.receiveShadow=!0,$e.add(t),t}),Qm=qd.map((n,t)=>{let e=Ua[t%Ua.length],i=e.count++,s=new ct;return _r.getColorAt(t,s),e.setColorAt(i,s.multiplyScalar(1.24)),{m:e,id:i}}),Ba=Oa(Wd("cedar"),3300,new Zn({flatShading:!0,vertexColors:!0}));_r.castShadow=_r.receiveShadow=$d.castShadow=Ba.castShadow=!0;function Ml(n,t,e,i,s,r,o=0,a){if(n.count>=n.instanceMatrix.count)return;let l=new Jt().makeRotationY(ye()*6.28).scale(new et(i,s,r)).setPosition(t,It(t,e)+o,e);n.setMatrixAt(n.count,l),a&&n.setColorAt(n.count,new ct(a)),n.count++}for(let n of qd){let t=n.elements[12],e=n.elements[14],i=n.elements[5];Ml(Ro,t,e,i,i,i,.074*i),ye()<.28&&Ml(Ba,t+.07,e+.08,i*.94,i*1.25,i*.94,.012*i,ye()<.5?2058581:3308114)}for(let n=0;n<8100;n++){let t=ye()*36-2,e=ye()*36-8;if(n<274&&(t=ye()*6+14,e=ye()*6+18),zn(t,e)>17.42||In(t,e,.07)>0)continue;let i=It(t,e),s=Bl(Math.round((e+8)*nt)*(Ze+1)+Math.round((t+2)*nt));if(s>.73||Bd(t,e)<1.32||ye()<.064){let o=.26+ye()*(s>.72?1.6:.34);for(let a=0;a<3;a++)Ml($d,t+ye()*.21,e+ye()*.22,o,o*(.54+ye()),o*.8,0,[7633261,9605762,6708817,11839894][n%4]);continue}let r=i<2.8&&ye()<.22?Jd[n%4]:Co;for(let o=0;o<4;o++){let a=.23+ye()*.46;Ml(r,t+ye()*.35,e+ye()*.28,a,a,a)}}for(let n of Zd)n.userData.items=Array.from({length:n.count},(t,e)=>{let i=new Jt;n.getMatrixAt(e,i);let[s,r,o]=i.elements.slice(12,15);return{mat:i,x:s,z:o,offset:r-It(s,o)}});var gl=new Map,t0=[Ro,Ba,Co,...Jd];for(let n of t0){let t=n===Ro?"broad":n===Ba?"fir":n===Co?"reed":"bloom";n.userData.items.forEach((e,i)=>{e.p=[e.x,e.z],e.kind=t,e.key=t+":"+e.x+","+e.z;let s=Math.floor(e.x)+","+Math.floor(e.z);if(gl.has(s)||gl.set(s,[]),gl.get(s).push(e),n===Ro){let{m:r,id:o}=Qm[i];(r.userData.plants??=[])[o]=e}}),n.userData.plants=n.userData.items}function bb(n){let t=new Map;for(let e of n){let i=e.r||.16;for(let s=0;s<e.pts.length;s++){let r=e.pts[s],o=e.pts[s+1]||r,a={pts:[r,o],r:i};for(let l=Math.floor(Math.min(r[0],o[0])-i);l<=Math.floor(Math.max(r[0],o[0])+i);l++)for(let h=Math.floor(Math.min(r[1],o[1])-i);h<=Math.floor(Math.max(r[1],o[1])+i);h++){let c=l*100+h;t.has(c)||t.set(c,[]),t.get(c).push(a)}}}return(e,i)=>t.get(Math.floor(e)*100+Math.floor(i))?.some(s=>Ut([e,i],s.pts).d<s.r)}function Sb(n,t,e){for(let i of Zd)i.userData.items.forEach((s,r)=>{let{mat:o,x:a,z:l,offset:h}=s;i!==Ro&&(s.hidden=e.has(s.key)||t.has(Math.round((l+8)*nt)*(Ze+1)+Math.round((a+2)*nt))||n(a,l)),s.hidden?i.setMatrixAt(r,new Jt().makeScale(0,0,0)):(o.elements[13]=It(a,l,$n.attributes.position)+h,i.setMatrixAt(r,o))}),i.instanceMatrix.needsUpdate=!0,i.boundingSphere=null;Vn.shadowMap.needsUpdate=!0}function Vl(n){for(let t of n.children)t.isInstancedMesh&&t.dispose(),t.geometry.dispose(),t.userData.sign&&t.material.map.dispose(),t.material.dispose();n.clear()}function xe(n,t,e,i,s=!1){let r={color:e,transparent:n===De,opacity:n===De?.8:1},o=new qe(t,s?new ki(r):new Zn(r));return o.position.copy(i),o.castShadow=o.receiveShadow=n===Me&&!s,n.add(o),o}var Ge=([n,t],e=0)=>new et(n,It(n,t)+e,t);function zt(n,t,e,i,s,r,o=0){let a=xe(n,new Rs(e,i,s),r,t);return a.rotation.y=o,a}function Bn(n,t,e,i,s){let r=zt(n,t.clone().lerp(e,.5),i,i,t.distanceTo(e)+.005,s);return r.lookAt(e),r}function Si(n,t,e){let i=t[0],s=t[2];for(let r=1;r<n.length;r++){let o=n[r-1],a=n[r],l=0,h=1;for(let c=0;c<2;c++){let u=a[c]-o[c];if(Math.abs(u)<1e-10){if(o[c]<i[c]||o[c]>s[c]){l=2;break}}else{let d=(i[c]-o[c])/u,f=(s[c]-o[c])/u;l=Math.max(l,Math.min(d,f)),h=Math.min(h,Math.max(d,f))}}if(l<=h)return!0;for(let c of[o,a])if(Math.hypot(c[0]-ze(c[0],i[0],s[0]),c[1]-ze(c[1],i[1],s[1]))<e)return!0;if(t.some(c=>Ut(c,[o,a]).d<e))return!0}return!1}function ds(n){return n.k==="river"?n.r*.52:{path:.0844,stone:.11,ladder:.085,board:.103,bridge:.114,cable:.17}[n.k]}var fs=n=>n==="flat"||n==="cut"||n==="fill",Hl=new WeakMap,To=.2;function e0(n,t){let e=t*Math.PI/4,i=Math.cos(e),s=Math.sin(e),r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([l,h])=>[n[0]+To*(l*i-h*s),n[1]+To*(l*s+h*i)]);function o([l,h]){return l-=n[0],h-=n[1],[l*i+h*s,h*i-l*s]}function a(l){let[h,c]=o(l);return Math.max(Math.abs(h),Math.abs(c))<=To+1e-9}return{p:n,corners:r,local:o,contains:a}}var n0=n=>n.map(t=>e0(t,Hl.get(t)??Ue));function wb(n,t){let e=[],i=[],s=null,r;for(let o=1;o<n.pts.length;o++){let a=n.pts[o-1],l=n.pts[o],h=l[0]-a[0],c=l[1]-a[1];if(h*h+c*c<1e-12)continue;let d=p=>[a[0]+p*h,a[1]+p*c],f=[0,1];for(let p of t){let x=p.local(a),g=p.local(l);for(let m=0;m<2;m++){let _=g[m]-x[m];if(!(Math.abs(_)<1e-10))for(let b of[-To,To]){let y=(b-x[m])/_;y>0&&y<1&&p.contains(d(y))&&f.push(y)}}}f.sort((p,x)=>p-x);for(let p=1;p<f.length;p++){let x=f[p-1],g=f[p];if(g-x<1e-9)continue;let m=d((x+g)/2),_=t.some(b=>b.contains(m));s!==_&&(r=[d(x)],(_?i:e).push(r),s=_),r.push(d(g))}}return{keep:e,remove:i}}function Tb(n,t){let e=[],i=[];for(let s of v.works){if(s.k!=="path"){i.push(s);continue}let{keep:r,remove:o}=wb(s,t);if(!o.length){i.push(s);continue}e.push(...o);let a=Hn(s).km;for(let l of r)i.push({...s,pts:l,deck:s.deck?l.map(h=>Wn(s,h)):void 0,cost:a?Math.round(s.cost*Hn({...s,pts:l}).km/a):0})}e.length&&(n.trim={removed:e,after:i,km:e.reduce((s,r)=>s+Hn({k:"path",pts:r}).km,0)})}function Eb(n){for(let t of n.trim?.removed||[]){let e=un(t);for(let i=1;i<e.length;i++){let s=e[i-1],r=e[i],o=xe(De,new Rs(.17,.013,s.distanceTo(r)+.009),15941170,s.clone().lerp(r,.5).add(new et(0,.066,0)),!0);o.rotation.y=Math.atan2(r.x-s.x,r.z-s.z),o.material.depthTest=!1,o.renderOrder=12}}}function i0(n){let t=new Set,e=new Set,i=1/0,s=n0(n.pts);for(let r of s){let o=r.p,a=Math.ceil(To*Math.SQRT2*nt),l=Math.round((o[0]+2)*nt),h=Math.round((o[1]+8)*nt);for(let c=Math.max(0,Math.floor(h-a));c<=Math.min(Fa,h+a);c++)for(let u=Math.max(0,Math.floor(l-a));u<=Math.min(Ze,l+a);u++){let d=c*(Ze+1)+u;if(!So[d]||t.has(d)||e.has(d))continue;let f=[u/nt-2,c/nt-8];if(!r.contains(f))continue;if(zn(...f)>Mi-.25||In(...f,.14)>0||mr(f)<.4||v.works.some(x=>{if(x.k==="path"&&n.k==="flat")return!1;if(x.k==="cable")return ks(f,x)<.31;if(Fe(x.k)||x.k==="river")return Ut(f,x.pts).d<ds(x)+Math.SQRT2/nt;if(!hn(x.k))return!1;let[g,m,_,b]=Tr(x);return u-2*nt>=g&&u-2*nt<=m&&c-8*nt>=_&&c-8*nt<=b||Tt(f,x.pts[0])<(x.r||.32)+.09})){e.add(d);continue}t.add(d),i=Math.min(i,Rt.getY(d))}}return{cells:t,skipped:e.size,lowest:i,squares:s}}function Ab(n){let{cells:t,skipped:e,lowest:i,squares:s}=i0(n);Tb(n,s),n.level=t.size?i:null,n.cells=[];for(let r of t)Rt.getY(r)>i&&n.cells.push([r,1]);return n.cost=Math.ceil(n.cells.length*Lt.flat[1]/(nt*nt)),{skipped:e,selected:t.size}}function Cb(n){let{cells:t,skipped:e}=i0(n),i=n.k==="fill"?n.depth:-n.depth,s=i>0?v.works.filter(o=>o.k==="cable"):[],r=0;n.cells=[];for(let o of t){let a=Rt.getY(o),l=Math.fround(ze(a+i,.083,4.6));if(a!==l){if(s.length){let h=[Rt.getX(o),Rt.getZ(o)];s.some(c=>Ut(h,c.pts).d<.16&&l>Gl(c,h))&&(ot="\u586B\u571F\u5F8C\u7E9C\u8ECA\u6DE8\u7A7A\u4E0D\u8DB3")}r+=Math.abs(l-a),n.cells.push([o,l])}}return n.cost=Math.ceil(Lt[n.k][1]*r/(nt*nt*.08)),t.size?r?!ot&&n.cost>v.cash&&(ot="\u8CC7\u91D1\u4E0D\u8DB3"):ot=i>0?"\u5DF2\u9054\u6700\u9AD8\u9AD8\u5EA6":"\u5DF2\u9054\u6700\u4F4E\u9AD8\u5EA6":ot="\u9078\u5340\u5167\u6C92\u6709\u53EF\u65BD\u5DE5\u7684\u683C\u9EDE\uFF0C\u8ACB\u79FB\u81F3\u7A7A\u5730","\u5DE5\u4F5C\u5340 "+n.pts.length+" \u8655 \xB7 \u8ABF\u6574 "+n.cells.length+" \u500B\u683C\u9EDE<br>\u4F9D\u5BE6\u969B\u6316\u586B\u91CF\u8A08\u8CBB\uFF0C\u91CD\u758A\u4E0D\u91CD\u7B97"+(e?"<br>\u5DF2\u7565\u904E "+e+" \u500B\u53D7\u4FDD\u8B77\u5730\u5F62\u9EDE":"")}function Rb(n){Eb(n);for(let r of n0(n.pts)){let o=new ar(new Qt().setFromPoints(Rl(r)),new rs({depthTest:!1,color:ot?16733491:16768086}));o.renderOrder=33,De.add(o)}let t=[],e=[];for(let[r]of n.cells){let o=Rt.getX(r),a=Rt.getZ(r),l=.24/nt,h=t.length;for(let[c,u]of[[-l,-l],[l,-l],[l,l],[-l,l]])t.push(Ge([o+c,a+u],.025));e.push(h,h+2,h+1,h,h+3,h+2)}if(!t.length)return;let i=new Qt().setFromPoints(t);i.setIndex(e);let s=xe(De,i,ot?16733491:16768086,new et,!0);s.material.opacity=.51,s.material.depthTest=!1,s.renderOrder=6}function s0({k:n,pts:t,r:e}){let i=n==="river"?un(t).map(r=>[r.x,r.z]):t,s=new Map;for(let[r,o]of i){let a=(r+2)*nt,l=(o+8)*nt;for(let h=Math.max(0,Math.floor(l-e*nt));h<=Math.min(Fa,l+e*nt);h++)for(let c=Math.max(0,Math.floor(a-e*nt));c<=Math.min(Ze,a+e*nt);c++){let u=h*(Ze+1)+c,d=Math.hypot(c-a,h-l)/(e*nt);if(d>=1||!So[u])continue;let f=1-ve.smoothstep(d,n==="flat"?.7:.37,1);f>0&&s.set(u,Math.max(s.get(u)||0,f))}}return s}function Ib(n){let{pts:t,k:e,r:i,depth:s,level:r}=n;if(n.cells){for(let[a,l]of n.cells)Rt.setY(a,e==="flat"?ve.lerp(Rt.getY(a),r,l):l),nn.attributes.color.setXYZ(a,.48,.3,.135);return}if(n.pad){let[a,l,h,c]=n.pad;for(let u=a;u<=l;u++)for(let d=h;d<=c;d++){let f=(d+8*nt)*(Ze+1)+u+2*nt;Rt.setY(f,r),nn.attributes.color.setXYZ(f,.46,.335,.196)}return}let o=s0(n);for(let[a,l]of o){let h=Rt.getY(a),c=e==="flat"?h+(r-h)*l:h+(e==="fill"?1:-1)*s*l;if(e==="river"&&n.heights){let u=[Rt.getX(a),Rt.getZ(a)],d=Ut(u,t).d;if(d<i*.7){let f=Wl(n,u)-.042;c=ve.lerp(f,c,Le(d,i*.49,i*.7))}}Rt.setY(a,ze(c,.083,4.6)),nn.attributes.color.setXYZ(a,.48,.3,.135)}return o.size}function Pb(){Rt.array.set(jm),nn.attributes.color.array.set(Mb);for(let n of v.works)La(n.k)&&Ib(n);Rt.needsUpdate=nn.attributes.color.needsUpdate=!0,nn.computeBoundingSphere(),nn.computeBoundingBox(),vb();for(let n of v.works)if(n.k==="bridge"&&!n.landings&&!n.deck){if(v.works.some(t=>t!==n&&t.deck&&t.pts.some((e,i)=>t.deck[i]!=null&&Ut(e,n.pts).d<.001)))continue;if(l0(n),n.landings){let{path:t,grade:e}=Hn(n);(e>Lt.bridge[3]||t.some(i=>jd(n,i)||i.y<In(i.x,i.z)+.02))&&delete n.landings}}Ob(),r0()}function r0(){let n=new Set(v.clearedPlants||[]),t=v.works.flatMap(o=>o.k==="cable"?o.pts.map(a=>({k:o.k,pts:[a],r:.19})):[o]).filter(o=>!o.cells).filter(o=>Fe(o.k)||o.k==="river"||se(o.k)||o.k==="flat").concat(v.works.filter(o=>o.entry).map(o=>({pts:[o.pts[0],o.entry],r:.15}))).concat([{pts:zi,r:.4}],v.works.filter(o=>o.k==="street").map(o=>({pts:o.pts,r:.4})));for(let o of v.works)We(o.k)&&Rn(o)&&t.push({pts:[o.pts[0],Qn(o.pts[0]).q],r:.24});gr&&t.push({pts:gr,r:.38});let e=bb(t),i=(o,a)=>mn(o,a)||e(o,a),s=v.works.filter(o=>o.k==="cable"),r=new Set;for(let o of v.works)if(o.cells)for(let[a]of o.cells)r.add(a);qd.forEach((o,a)=>{let l=o.elements,h=l[12],c=l[14],u=[h,c],d=Ro.userData.items[a],f=d.hidden=n.has(d.key)||r.has(Math.round((c+8)*nt)*(Ze+1)+Math.round((h+2)*nt))||i(h,c)||s.some(m=>hf(m,u,"broad")),{m:p,id:x}=Qm[a],g=new Jt().makeRotationY(a*2.39996).scale(new et(l[0],l[5],l[10])).setPosition(h,It(h,c,$n.attributes.position),c);p.setMatrixAt(x,f?new Jt().makeScale(0,0,0):g)});for(let o of Ua)o.instanceMatrix.needsUpdate=!0,o.boundingSphere=null;Sb(i,r,n)}var ks=(n,t)=>t.k==="cable"?Math.min(...t.pts.map(e=>Tt(n,e))):Ut(n,t.pts).d,Lb={slab:.08,platform:.08,tap:.35,hut:.58,shop:.5,lodge:.69,toilet:.4,parking:.46,bus:.5,center:.8};function Gl(n,t){let[e,i]=n.pts;return ve.lerp(It(...e),It(...i),Ut(t,n.pts).t)+.68-.32}function o0(n,t,e,i){return n.pts.some(r=>Si([r,r],e,.19))?"\u57FA\u5730\u78B0\u5230\u7E9C\u8ECA\u7AD9\uFF0C\u8ACB\u907F\u958B\u7AD9\u9AD4":Si(n.pts,e,.12)&&un(n.pts).some(r=>{let o=[r.x,r.z];return Si([o,o],e,.14)&&Gl(n,o)<i+Lb[t]})?"\u7E9C\u8ECA\u4E0B\u65B9\u6DE8\u7A7A\u4E0D\u8DB3\uFF0C\u8ACB\u79FB\u958B\u5EFA\u7BC9\u6216\u6539\u9078\u66F4\u9AD8\u7684\u7D22\u7DDA":""}function Im(n,t,e){let i=t.k==="street"?.255:ds(t);return e.some(s=>{let r=[s.x,s.z];return ks(r,n)<i+.17?!t.pts.some(o=>ks(o,n)<.001&&Tt(o,r)<i+.18):Ut(r,n.pts).d<i+.12&&s.y+(t.k==="street"?.34:t.k==="bridge"?.27:.23)>Gl(n,r)})}var a0=n=>n.y<Math.max(It(n.x,n.z),In(n.x,n.z))+.32;function Pm(n,t){let e=mn(...n);if(!e)return 0;let i=1;for(let s=0;s<2;s++){let r=t[s]-n[s];r&&(i=Math.min(i,(e.rect[2*s+ +(r>0)]/nt-n[s])/r))}return Math.max(0,i)}function Kd(n,t,e,i,s){let r=Pm(n,t),o=1-Pm(t,n);return ve.lerp(i,s,ze((e-r)/Math.max(1e-6,o-r),0,1))}function c0(n,t){let e=n.pts[0],i=n.entry;return!i||!mn(...e)?It(...t):Math.max(It(...t),Kd(e,i,Ut(t,[e,i]).t,It(...e),It(...i)))}function Io(n,t){let e=Ut(t,n.pts).t,i=n.deck?.[0]??It(...n.pts[0])+.12,s=n.deck?.[1]??It(...n.pts[1])+.12,r=Kd(n.pts[0],n.pts[1],e,i,s);if(n.landings){for(let o=0;o<2;o++)if(n.landings[o]){let a=n.pts[o];r=Math.min(r,It(...a)+Tt(a,t)*.27)}}return r}function l0(n){if(n.k!=="bridge"||n.pts.length!==2)return;let t=n.pts.map((e,i)=>n.deck?.[i]==null&&!Ai(e)&&v.works.some(s=>s.k==="path"&&!s.closed&&Ut(e,s.pts).d<1e-4&&Math.abs(Wn(s,e)-It(...e))<1e-4));t.some(Boolean)&&(n.landings=t)}function h0(n){return n.deck?.some((t,e)=>t!=null&&Math.abs(Io(n,n.pts[e])-t)>1e-5)}function jd(n,t){let e=[t.x,t.z],i=mn(...e)?0:.02;if(n.landings)for(let s=0;s<2;s++)n.landings[s]&&(i=Math.min(i,Tt(n.pts[s],e)*.05));return t.y+1e-7<It(...e)+i}function u0(n,t){if(!n.landings)return 1;if(!n.deck||n.landings.every(Boolean))return 0;let e=Ut(t,n.pts).t;return n.landings[0]?e:1-e}function za(n){return v.works.find(t=>t.k==="bridge"&&!t.closed&&Ut(n,t.pts).d<1e-4)}function Qd(n){if(!Oe(n.k)||n.k==="cable")return n;let t=n.pts.map(e=>{let i=za(e);if(i)return Io(i,e);let s=mn(...e);if(s)return s.level;let r=v.works.find(o=>!o.closed&&o.deck&&o.k!=="bridge"&&Ut(e,o.pts).d<1e-4);return r&&!(n.k==="bridge"&&r.k==="path"&&Math.abs(Wn(r,e)-It(...e))<1e-4)?Wn(r,e):null});return t.some(e=>e!=null)&&(n.deck=t),l0(n),n}function Wn(n,t){if(n.k==="bridge")return Io(n,t);if(!n.deck)return It(...t);let{i:e,t:i}=Ut(t,n.pts);if(n.deck[e]==null&&n.deck[e+1]==null)return It(...t);let s=n.deck[e]??It(...n.pts[e]),r=n.deck[e+1]??It(...n.pts[e+1]);return Math.max(It(...t),Kd(n.pts[e],n.pts[e+1],i,s,r))}function Va(n){let t=un(n.pts);if(n.k==="cable"&&t.length>1){let e=t[0].y,i=t.at(-1).y;t.forEach((s,r)=>s.y=e+(i-e)*r/(t.length-1)+.68)}else if(t.length>1&&(n.k==="bridge"||n.deck))for(let e of t)e.y=Wn(n,[e.x,e.z]);return t}function Hn(n){let t=Va(n),e=0,i=0,s=0;for(let r=1;r<t.length;r++){let o=t[r-1],a=t[r],l=a.y-o.y;e+=o.distanceTo(a),i+=Math.max(0,l),s=Math.max(s,Math.abs(l)/(Math.hypot(a.x-o.x,a.z-o.z)||1))}return{path:t,km:e,rise:i,grade:s}}function bl(n,t){let e=[],i=(s,r,o,a,l,h)=>{r<=o+t&&e.push({q:s,d:r,name:a,y:l,source:h,gap:Math.max(0,r-o)})};if(gr){let s=Ut(n,gr),[,r,o]=Wm(s.q[1]);Bd(...s.q)>=1&&i(s.q,s.d,o,"\u5929\u7136\u6EAA\u6D41",r+.006,gr)}if(le.lakeJoin){let s=le.lakeJoin(n,t);s&&i(s,Tt(n,s),.075,"\u6E56\u6CCA",fl[0][4],fl[0])}else for(let s of fl){let r=Gm(...n,s);if(r>1+t/Math.min(s[2],s[3]))continue;let o=r<.96?n:n.map((a,l)=>s[l]+(a-s[l])*.96/r);i(o,Tt(n,o),.075,"\u6E56\u6CCA",s[4],s)}for(let s of v.works)if(s.k==="river"){let r=Ut(n,s.pts),o=s.heights?Wl(s,r.q):It(...r.q)+.024;i(r.q,r.d,s.r*.45,"\u65E2\u6709\u6CB3\u9053",o,s)}return e.sort((s,r)=>s.gap-r.gap||s.d-r.d)[0]}function Wl(n,t){let e=Ut(t,n.pts),i=e.i;return ve.lerp(n.heights[i],n.heights[i+1]??n.heights[i],e.t)}function d0(n){let t=n.intersectObjects([Xs,zl,...cs,...Me.children.filter(s=>s.userData.work?.k==="river")])[0];if(!t)return;let e=[t.point.x,t.point.z],i=bl(e,ze(11*ce/innerWidth,.08,.25));return{p:i?.q||e,name:i?.name||"\u5730\u9762",y:i?Hd(i.y):t.point.y}}function Db(n,t,e){let i=v.works.filter(r=>r.k==="bridge");if(!i.length)return"";let s=s0(n);for(let r of i){for(let[o,a]of r.pts.entries()){if(r.deck?.[o]!=null)continue;if(Ut(a,e).d<n.r+Math.SQRT2*.036)return"\u958B\u6316\u7BC4\u570D\u78B0\u5230\u6A4B\u53F0\uFF0C\u8ACB\u5F80\u6A4B\u4E2D\u592E\u79FB\u52D5\u6216\u7E2E\u5C0F\u534A\u5F91";let l=(a[0]+2)*nt,h=(a[1]+8)*nt;for(let c=Math.floor(l);c<=Math.ceil(l);c++)for(let u=Math.floor(h);u<=Math.ceil(h);u++)if(s.has(u*(Ze+1)+c))return"\u958B\u6316\u6703\u5F71\u97FF\u6A4B\u53F0\u5730\u57FA\uFF0C\u8ACB\u79FB\u958B\u6CB3\u9053\u6216\u7E2E\u5C0F\u534A\u5F91"}for(let o of t){let a=[o.x,o.z],l=Ut(a,r.pts);if(l.d<=n.r*.45+ds(r)&&Wl(n,a)+.02>Io(r,l.q))return"\u6CB3\u9053\u6C34\u4F4D\u904E\u9AD8\uFF0C\u8ACB\u6539\u5F9E\u8F03\u9AD8\u7684\u6A4B\u6BB5\u4E0B\u65B9\u7A7F\u904E"}}return""}function Ub(n,t){let e=n.pts.map(r=>bl(r,0));n.heights=n.pts.map((r,o)=>e[o]?.y??Math.max(.107,It(...r)-n.depth+.024));let i=t.map(r=>[r.x,r.z]);for(let r of v.works)if(r.k==="river"&&i.every(o=>Ut(o,r.pts).d<r.r*.25))return"\u8ACB\u52FF\u6CBF\u65E2\u6709\u6CB3\u9053\u91CD\u8907\u958B\u6316";return!(e.some(r=>r?.name==="\u6E56\u6CCA")&&e.some(r=>r?.name==="\u5929\u7136\u6EAA\u6D41"))&&i.every(r=>In(...r)>0)&&!e.some(r=>r?.name==="\u65E2\u6709\u6CB3\u9053")?"\u8ACB\u9078\u64C7\u5CB8\u4E0A\u6216\u53E6\u4E00\u689D\u6CB3\u9053":Db(n,t,i)}function Ai(n){return In(...n)>0||v.works.some(t=>t.k==="river"&&Ut(n,t.pts).d<t.r*.52)}var Xl={dirt:["\u6CE5\u571F",420],concrete:["\u6C34\u6CE5",790],gravel:["\u788E\u77F3",590]},Sl="dirt",wd={};function kb(n){if(wd[n])return wd[n];let t=document.createElement("canvas");t.width=256,t.height=512;let e=t.getContext("2d"),i=31,s=()=>(i=i*48271%2147483647)/2147483647;e.fillStyle={dirt:"#dea35f",concrete:"#c9c6bc",gravel:"#938a77"}[n],e.fillRect(0,0,256,512);for(let o=0;o<12500;o++)e.fillStyle=s()<.5?"#74442b28":"#fff5dc38",e.fillRect(s()*256,s()*512,s()*4+1,s()*2+1);if(n==="concrete"){for(let o=0;o<4;o++){let a=o*128;e.fillStyle="#736b62",e.fillRect(0,a,256,4),e.fillStyle="#f4ece0",e.fillRect(0,a+4,256,2)}for(let o of[12,241])e.fillStyle="#938c80",e.fillRect(o,0,3,512)}else for(let o=0;o<(n==="gravel"?1900:330);o++){let a=s()*256,l=s()*512,h=s()*3,c=n==="gravel"?2+s()*6:1+s()*3;for(let u of[2,0])e.fillStyle=u?"#57432f9a":["#b6a78b","#dbcfad","#837863","#e1c294","#a59e94"][o%5],e.beginPath(),e.ellipse(a,l+u,c,c*.68,h,0,Math.PI*2),e.fill()}let r=new cr(t);return r.wrapT=sa,r.colorSpace=an,r.anisotropy=4,wd[n]=r}function _o(n,t,e,i){let s=document.createElement("canvas");s.width=512,s.height=112;let r=s.getContext("2d");r.fillStyle="#103e36",r.fillRect(0,0,512,112),r.strokeStyle="#fbe1a7",r.lineWidth=6,r.strokeRect(4,4,504,104),r.fillStyle="#fff3cf",r.textAlign="center",r.font="bold 76px Microsoft JhengHei",r.fillText(e,256,82);let o=xe(n,new rr(i,i*.219),16777215,t,!0);o.material.map=new cr(s),o.material.map.colorSpace=an,o.userData.sign=!0}function Os(n,t=0){let e=n.children.slice(t).filter(h=>!h.userData.vehicle&&h.isMesh&&h.material.isMeshStandardMaterial&&!h.material.map);if(!e.length)return;let i=[],s=[],r=[],o=[];for(let h of e){h.updateMatrix();let c=h.geometry.applyMatrix4(h.matrix),u=i.length/3,{position:d,normal:f}=c.attributes;for(let p=0;p<d.count;p++)i.push(d.getX(p),d.getY(p),d.getZ(p)),s.push(f.getX(p),f.getY(p),f.getZ(p)),r.push(h.material.color.r,h.material.color.g,h.material.color.b);for(let p=0;p<(c.index?.count??d.count);p++)o.push(u+(c.index?c.index.getX(p):p));n.remove(h),c.dispose(),h.material.dispose()}let a=new Qt;for(let[h,c]of[["position",i],["normal",s],["color",r]])a.setAttribute(h,new Yt(c,3));a.setIndex(o);let l=xe(n,a,16777215,new et);return l.material.vertexColors=!0,l.material.roughness=.83,l}function f0(n,t,e){let i=new rn;zt(i,new et(0,-.054,0),.015,.108,.015,3228498),zt(i,new et(0,-.108,0),.2,.026,.18,e),zt(i,new et(0,-.167,0),.178,.097,.158,10279660),zt(i,new et(0,-.239,0),.2,.065,.18,e);for(let r of[-.087,.087])for(let o of[-.078,.078])zt(i,new et(r,-.16,o),.013,.11,.013,2571592);let s=Os(i);return s.position.copy(t),n.add(s),s}var Ue=0,yr=n=>(n.turn||0)*Math.PI/2;function Gn(n,[t,e],i=!1){let[s,r]=n.pts[0],o=yr(n)*(i?-1:1),a=Math.round(Math.cos(o)),l=Math.round(Math.sin(o));return[s+a*(t-s)+l*(e-r),r-l*(t-s)+a*(e-r)]}function Nb(n,t){let[e,i,s,r]=n.rect.map(g=>g/nt),o=n.level,a=i-e,l=r-s,h=(e+i)/2,c=(s+r)/2,u=t===De,d=u?16767592:12698556,f=o;for(let g=n.rect[0];g<=n.rect[1];g++)for(let m=n.rect[2];m<=n.rect[3];m++)f=Math.min(f,It(g/nt,m/nt,$n.attributes.position));f-=.025,zt(t,new et(h,(f+o-.022)/2,c),a-.016,o-.022-f,l-.016,u?12883017:8620422),zt(t,new et(h,o-.018,c),a,.014,l,u?14396752:6450024);let p=Math.round(a/.2),x=Math.round(l/.2);for(let g=0;g<p;g++)for(let m=0;m<x;m++){let _=new et(e+a*(g+.5)/p,o-.006,s+l*(m+.5)/x);zt(t,_,a/p-.003,.012,l/x-.003,(g+m)%2||u?d:12106935)}}function Fb(n,t){if(n.k==="slab")return Nb(n,t);let[e,i,s,r]=n.rect.map(_=>_/nt),o=n.level,a=i-e,l=r-s,h=(e+i)/2,c=(s+r)/2,u=n.turn%2,d=t===De?16761680:7749929,f=Math.round((u?a:l)/.085),p=(u?a:l)/f;for(let _=0;_<f;_++){let b=new et(u?e+(_+.5)*p:h,o-.018,u?c:s+(_+.5)*p);zt(t,b,u?p-.003:a,.036,u?l:p-.003,t===De?16767592:[14064217,12683088,13209170,13802083][_%4])}let x=Math.ceil(a/.43),g=Math.ceil(l/.43),m=[];for(let _=0;_<=x;_++){let b=e+.055+_*(a-.11)/x;zt(t,new et(b,o-.062,c),.065,.055,l,d);for(let y=0;y<=g;y++){let C=s+.055+y*(l-.11)/g;_||zt(t,new et(h,o-.061,C),a,.052,.065,d);let S=It(b,C,$n.attributes.position)-.045,A=new et(b,o-.055,C),I=new et(b,S,C);zt(t,A.clone().lerp(I,.5),.065,A.y-S,.065,d),zt(t,new et(b,S+.04,C),.104,.09,.104,7367008);for(let T of[y&&m.at(-1),_&&m.at(-g-1)]){if(!T)continue;let M=Math.max(S,T.foot)+.1;A.y-M<.22||(Bn(t,new et(b,M,C),T.top,.031,d),Bn(t,new et(T.top.x,M,T.top.z),A,.031,d))}m.push({top:A,foot:S})}}}function Ad(n,t,e){if(xn(n.k))return Fb(n,t);if(!se(n.k))return Lm(n,t);if(n.entry&&Tt(n.entry,n.pts[0])>.001){let o=un([n.entry,...E0(n,n.entry)]);for(let a of o)a.y=c0(n,[a.x,a.z]);for(let a=1;a<o.length;a++){let l=o[a],h=o[a-1];if(mn(...n.pts[0])){zt(t,l.clone().lerp(h,.5).add(new et(0,.022,0)),.106,.038,l.distanceTo(h)+.004,13085304).lookAt(h.clone().add(new et(0,.022,0)));continue}zt(t,l.clone().add(new et(0,.022,0)),.106,.038,.05,13085304,Math.atan2(l.x-h.x,l.z-h.z))}}let i=t.children.length;if(Lm(n,t,e),!n.turn)return;let s=Ge(n.pts[0]),r=new et(0,1,0);for(let o of t.children.slice(i))o.userData.vehicle||(o.position.sub(s).applyAxisAngle(r,yr(n)).add(s),o.rotateOnWorldAxis(r,yr(n)))}function Lm(n,t,e){let{k:i,pts:s}=n;if(!s.length)return;let r=t===De?ot?15747147:16768086:null;if(i==="street")return F0(s,t,r,n);if(i==="cable"){let h=r||(n.closed?7897983:14830633),c=s.map(u=>Ge(u,.68));for(let u of c){zt(t,u.clone().add(new et(0,-.65,0)),.34,.085,.34,8746343);for(let d of[-1,1])zt(t,u.clone().add(new et(.135*d,-.32,0)),.036,.64,.036,4282213);zt(t,u.clone().add(new et(0,.033,0)),.39,.067,.31,h)}c.length===2&&(Bn(t,...c,.021,r||2504513),f0(t,c[0].clone().lerp(c[1],t===De?.5:0),h));return}if(se(i)){let h=Ge(s[0]),c=8406316,u=16769195,d=1533785;e!=null&&(h.y=e);let f=(_,b,y)=>h.clone().add(new et(_,b,y)),p=(_,b,y,C,S,A,I)=>zt(t,f(_,b,y),C,S,A,r||I);if(i==="parking"||i==="bus"||i==="center"){let _=i==="parking",b=i==="center",y=b?1.24:_?Al(_i(n)):1.14;if(p(0,.01,0,y,.13,1.02,9997173),p(0,.079,0,y,.026,1.02,b?14137733:6449514),b){for(let C=-1;C<=1;C++){let S=C===0?.55:.38,A=C*.364;p(A,.1+S/2,0,.36,S,.56,15517579);for(let I of[-1,1]){p(A+I*.147,.1+S/2,.3,.034,S,.037,c),p(A+I*.066,.268,.294,.109,.245,.03,3695208),p(A+I*.066,.29,.314,.11,.014,.015,16372631);let T=p(A,.189+S,I*.171,.42,.045,.414,C===0?1401175:3176040);T.rotation.x=I*.47;for(let M=-2;M<=2;M++)Bn(t,f(A+.09*M,S+.31,0),f(A+.09*M,S+.113,I*.365),.016,r||4294005)}p(A,S+.303,0,.453,.032,.05,1592392)}p(0,.508,.317,.51,.135,.056,c),_o(t,f(0,.508,.347),"\u904A\u5BA2\u4E2D\u5FC3",.5);for(let C=0;C<3;C++)p(0,.13-C*.017,.333+C*.067,.407,.031,.075,13153943);for(let C of[-.44,.44]){p(C,.137,.423,.255,.092,.082,c);for(let S=-2;S<=2;S++)xe(t,new Is(.044,0),S%2?16030539:8498494,f(C+S*.044,.192,.42))}for(let C of[-1,0,1]){let S=C*.364,A=C===0?.55:.38;for(let I=0;I<6;I++){let T=.55-I*.099;p(S,A+.112+I*.027,0,.351,.027,T,I%2?9853749:11627838)}for(let I of[-1,1])p(S+I*.145,.295,-.286,.03,.39,.028,c),p(S+I*.072,.314,-.294,.121,.172,.019,3430245),p(S+I*.072,.32,-.31,.009,.188,.018,u),p(S+I*.072,.29,-.311,.125,.012,.019,u);if(p(S,.418,-.31,.317,.034,.065,c),C){p(S,.414,.31,.31,.03,.062,c);for(let I of[-1,1])p(S+I*.068,.276,.313,.012,.264,.015,u),p(S+C*.183,.31,I*.135,.02,.185,.172,4088683),p(S+C*.2,.309,I*.135,.019,.014,.192,u),p(S+C*.2,.309,I*.135,.018,.204,.014,u)}}p(0,.411,.385,.453,.024,.186,2319963).rotation.x=.11;for(let C of[-1,1])p(C*.186,.265,.45,.024,.28,.025,c),p(C*.186,.167,.45,.041,.07,.042,8549225),p(C*.133,.369,.41,.029,.055,.031,16764790),Bn(t,f(C*.186,.321,.453),f(C*.11,.39,.453),.017,c),p(C*.02,.259,.32,.009,.05,.017,16768392),p(C*.084,.599,.286,.115,.079,.013,3169635);for(let C of[-.298,-.233])p(C,.183,.453,.012,.18,.018,c);p(-.266,.258,.453,.109,.091,.019,16777167),p(-.266,.309,.453,.137,.015,.054,d);for(let C=-1;C<=1;C++)p(-.266+C*.025,.257,.467,.022,.043,.009,C?6725492:4955297)}else if(_){let C=_i(n)/4;for(let S=-C;S<=C;S++)for(let A of[-1,1])p(S*.197,.097,A*.334,.011,.007,.298,16774606);for(let S=0;S<_i(n);S++){let A=[15108662,15722970,3770530,12930106,6386802,15589017][S%6],I=S%2,[T,M]=lf(n,S),P=-Math.sign(M),V=t.children.length,O=(G,j,q,tt,W,lt,gt)=>p(T+G,j,M+q*P,tt,W,lt,gt);O(0,.134,0,.131,.035,.246,2635844),O(0,.163,0,.138,.054,.248,A),O(0,.189,.08,.132,.012,.08,A),O(0,.202,-.012,.122,.049,I?.166:.134,2179928),O(0,.232,-.014,.123,.015,I?.159:.116,A),O(0,.213,I?.073:.057,.119,.05,.013,3696500).rotation.x=-P*.41,O(0,.154,.126,.064,.024,.007,1649203);for(let G of[-1,1]){O(G*.045,.172,.126,.035,.018,.009,16773044),O(G*.051,.17,-.126,.028,.02,.009,12333334),O(G*.072,.198,.045,.021,.013,.018,A),O(G*.061,.206,-.012,.007,.045,.009,A),I&&O(G*.045,.245,-.01,.008,.011,.139,3426133);for(let j of[-1,1])for(let[q,tt,W]of[[.031,.063,1911345],[.016,.075,12764604]])xe(t,new Fn(q,q,q>.02?.023:.005,10),W,f(T+G*tt,.123,M+j*.078)).rotation.z=Math.PI/2}t===Me&&Nm(Os(t,V),h,T,M,S,"parking",P<0?Math.PI:0)}for(let S=-C;S<C;S++)for(let A of[-1,1])p((S+.5)*.197,.105,A*.47,.12,.023,.027,14537129);p(.08-y/2,.251,.32,.024,.32,.023,c),_o(t,f(.08-y/2,.41,.34),"P "+_i(n)+" \u683C",.34)}else{p(0,.111,-.23,1.1,.044,.39,12761253);for(let S of[-.32,.32])p(S,.288,-.28,.032,.304,.035,c);p(0,.447,-.25,.814,.046,.33,d),p(0,.204,-.202,.53,.042,.087,c),_o(t,f(0,.42,-.074),"\u516C\u8ECA\u7AD9",.37);let C=t.children.length;p(0,.222,.22,.726,.195,.205,15982229),p(0,.281,.22,.732,.085,.212,2377049),p(0,.343,.22,.733,.04,.218,16642245),p(0,.177,.22,.738,.04,.217,d);for(let S=-3;S<=3;S++)p(S*.103,.281,.327,.012,.093,.01,14539978);for(let S of[-1,1])for(let A of[-1,1])xe(t,new Fn(.06,.06,.036,12),2437691,f(S*.225,.147,.22+.099*A)).rotation.x=Math.PI/2;for(let S of[-1,1]){p(S*.374,.294,.341,.026,.039,.026,2177346);for(let A of[-1,1])xe(t,new Fn(.032,.032,.012,12),13683643,f(S*.225,.149,.22+A*.121)).rotation.x=Math.PI/2,p(S*.371,.22,.22+A*.068,.019,.026,.045,S>0?16774862:14108720)}p(0,.373,.22,.208,.041,.121,12174775);for(let S=-3;S<=3;S++)p(S*.024,.395,.22,.01,.008,.092,6518396);for(let S of[-1,1]){p(.306,.231,.22+S*.111,.085,.18,.012,1786184);for(let A of[-1,1])p(.306+.02*A,.24,.22+S*.119,.031,.136,.008,5342865);p(0,.208,.22+S*.111,.493,.013,.009,4557173),p(S*.371,.155,.22,.021,.033,.18,2507337)}if(p(.372,.313,.22,.01,.03,.109,15440702),t===Me){let S=Os(t,C);Nm(S,h,0,.22,0,"bus",Math.PI/2);let A=S.clone();A.userData.slot=1,t.add(A)}for(let S of[-1,1])p(S*.153,.293,-.302,.284,.215,.014,7576726),p(S*.21,.169,-.204,.023,.091,.06,c);p(0,.228,-.24,.533,.075,.017,c);for(let S=-5;S<=5;S++)p(.072*S,.474,-.25,.012,.012,.34,5217417);p(-.454,.291,-.096,.018,.337,.019,3296841),xe(t,new Fn(.059,.059,.018,12),15181891,f(-.454,.45,-.096)).rotation.x=Math.PI/2}return}let x=i==="lodge"?.61:i==="tap"?.24:.4;p(0,.022,0,x+.05,.115,x*.85,8680040);for(let _=0;_<3;_++)p(0,.021+_*.021,x*.47-_*.036,x*.51,.036,.075,12232585);if(i==="toilet"){p(0,.219,0,.39,.285,.31,u);for(let _ of[-1,1])p(_*.095,.193,.158,.145,.229,.014,_<0?2517638:d),p(_*.048,.19,.169,.014,.014,.012,16765048),p(_*.095,.265,.168,.076,.026,.01,12445422);p(0,.373,0,.46,.036,.39,d),_o(t,f(0,.346,.2),"\u5EC1\u6240 WC",.27);return}if(i==="tap"){p(0,.109,0,.23,.058,.16,13357494),p(0,.14,.014,.19,.012,.094,2603981),p(0,.195,-.064,.16,.18,.04,d),p(0,.228,-.02,.026,.028,.082,12242120),p(0,.183,.019,.009,.073,.009,6545919),p(0,.298,-.064,.22,.025,.085,c);for(let _ of[-1,1])p(.103*_,.151,.012,.019,.032,.14,15589564),p(.08*_,.191,-.085,.018,.213,.02,c),p(_*.053,.232,-.032,.026,.015,.038,6006445);p(0,.15,.085,.197,.028,.015,15062968),p(0,.249,-.015,.047,.012,.015,11617328);for(let _ of[-1,1])p(0,.326,-.064+.04*_,.273,.017,.101,d).rotation.x=_*.32;return}for(let _=0;_<8;_++)p(0,.086,(_-3.5)*x*.1,x,.017,x*.094,_%2?13470290:11893064);let g=i==="lodge"?.44:.36;for(let _ of[-1,1])for(let b of[-1,1])p(_*x*.43,g/2+.04,b*x*.32,.032,g-.065,.032,c),p(_*x*.43,.11,b*x*.32,.051,.06,.051,6843235);if(i==="hut"){for(let _ of[-1,1]){for(let b of[-1,1])Bn(t,f(_*.17,.261,b*.128),f(_*.086,.338,b*.128),.016,c),Bn(t,f(_*.17,.261,b*.128),f(_*.17,.338,b*.05),.016,c),Bn(t,f(_*.254,.371,b*.254),f(_*.039,.538,b*.039),.018,6728589);p(_*.172,.317,0,.02,.032,.329,c),p(0,.317,_*.132,.373,.031,.022,c),p(_*.144,.151,0,.069,.022,.222,c),p(_*.162,.128,0,.021,.08,.177,c),p(_*.17,.202,0,.024,.025,.25,c)}p(0,.2,0,.131,.024,.142,12546113),p(0,.14,0,.036,.116,.036,c);for(let _=0;_<5;_++){let b=.54-_*.083;xe(t,new Fn((b-.095)*.71,b*.71,.046,4),r||(_%2?d:2654575),f(0,g+_*.037,0)).rotation.y=Math.PI/4}xe(t,new lr(.028,8,6),r||15052882,f(0,.55,0));return}p(0,(g+.08)/2,0,x*.86,g-.08,x*.63,u);for(let _ of[-1,1])p(_*x*.247,g*.63,x*.33,x*.21,.123,.021,c),p(_*x*.247,g*.63,x*.35,x*.16,.086,.013,4285546),p(_*x*.247,g*.63,x*.365,.012,.091,.01,u);p(0,.19,x*.33,.089,.19,.023,c),p(.025,.18,x*.36,.012,.012,.017,15842898);let m=x*.22;for(let _ of[-1,1]){for(let b=0;b<5;b++)p(_*x*.433,.132+b*.057,0,.009,.01,x*.63,13076554),p(0,.132+b*.057,-x*.32,x*.85,.011,.01,13076554);p(_*x*.211,.249,-x*.343,x*.24,.121,.021,c),p(_*x*.211,.249,-x*.362,x*.19,.09,.012,3232090),p(_*x*.211,.249,-x*.38,.011,.097,.012,u),p(_*x*.447,.243,0,.029,.137,x*.31,c),p(_*x*.477,.243,0,.014,.101,x*.25,3628645),p(_*x*.49,.243,0,.012,.111,.013,u),p(_*x*.49,.24,0,.012,.012,x*.25,u);for(let b=0;b<5;b++)p(_*x*.43,g+m*(b+.49)/5,0,.015,m/5,x*.71*(1-b/5),b%2?c:11299133)}if(i==="lodge"){p(0,.118,.237,.537,.034,.107,12155974);for(let _ of[-1,1]){for(let b=0;b<5;b++)p(_*(.077+.044*b),.165,.282,.011,.077,.012,c);p(_*.165,.208,.282,.195,.021,.022,c);for(let b=0;b<3;b++){let y=xe(t,new Fn(.021,.021,.126,8),9985848,f(_*.276,.114+b*.038,-.091));y.rotation.x=Math.PI/2}}_o(t,f(0,.342,.232),"\u5C71 \u838A",.174)}else{for(let _=0;_<4;_++){let b=-.113+.067*_;p(b,.226,.224,.053,.019,.04,12154680);for(let y=0;y<2;y++)xe(t,new Is(.013,0),[16757799,15557163,8764473,16308826][_],f(b+(y-.5)*.027,.244,.229))}_o(t,f(0,.155,.224),"\u767B\u5C71\u88DC\u7D66",.247)}for(let _ of[-1,1]){let b=p(0,g+m*.5,_*x*.21,x*1.14,.035,x*.51,i==="shop"?12143405:3428452);b.rotation.x=_*.49;for(let y=-4;y<=4;y++)Bn(t,f(y*x*.128,g+m+.026,0),f(y*x*.128,g+.019,_*x*.43),.012,r||(i==="shop"?15174218:5863042))}if(p(0,g+m+.018,0,x*1.19,.04,.043,c),i==="shop"){for(let _=-3;_<=3;_++){let b=_%2?16770991:14832940;p(_*.05,.312,.188,.05,.021,.143,b).rotation.x=.22,p(_*.05,.28,.254,.05,.04,.012,b)}p(0,.146,.198,.35,.096,.046,c),p(0,.2,.19,.371,.018,.107,u);for(let _=0;_<5;_++)p(-.128+_*.05,.226,.2,.027,.035,.03,[11123013,15488813,16761912][_%3])}else{p(-.173,.545,-.087,.065,.242,.075,9982527),p(-.173,.667,-.087,.084,.032,.087,6307893),p(0,.34,.212,.174,.055,.034,c);for(let _ of[-1,1])p(_*.064,.283,.234,.024,.043,.026,16764503)}return}if(La(i)&&t===De)for(let h of s){let c=xe(t,new lo(n.r*.92,n.r,64),r,Ge(h,.12),!0);c.rotation.x=-Math.PI/2,c.material.depthTest=!1,c.renderOrder=6}if(La(i)&&i!=="river")return;let o=Va(n);if(o.length<2)return;let a=r||(n.closed?5455169:i==="river"?2276834:Lt[i][4]);if(i==="path"&&t===Me){let h=[],c=[],u=[],d=[],f=0;for(let g=0;g<o.length;g++){g&&(f+=o[g].distanceTo(o[g-1]));let m=o[g],_=o[Math.min(g+1,o.length-1)].clone().sub(o[Math.max(0,g-1)]),b=new et(_.z,0,-_.x).normalize();for(let y=0;y<4;y++){let C=m.clone().addScaledVector(b,[-.08,-.055,.055,.08][y]*(1+.055*Math.sin(g*.62)));C.y=(n.deck?Math.max(m.y,It(C.x,C.z)):It(C.x,C.z))+(y===0||y===3?.012:.028);let S=h.push(C)-1;d.push(y/3,f/.31),new ct(n.closed?5455169:y===0||y===3?9859921:16777215).multiplyScalar(.94+.06*Math.sin(g)).toArray(u,S*3),g&&y&&c.push(S-5,S-4,S,S-5,S,S-1)}if(g%5===2&&!n.deck){let y=m.clone().addScaledVector(b,g%2?.068:-.068);y.y=It(y.x,y.z)+.029,xe(t,new Is(.016,0),12166535,y).scale.set(1.4,.64,1)}if(g%31===8&&!n.deck){let y=m.clone().addScaledVector(b,.121);y.y=It(y.x,y.z),zt(t,y.clone().add(new et(0,.086,0)),.02,.18,.02,7750187),zt(t,y.clone().add(new et(0,.155,0)),.127,.044,.024,10180136),zt(t,y.clone().add(new et(0,.155,.013)),.064,.009,.007,16769444)}}let p=new Qt().setFromPoints(h);p.setIndex(c),p.setAttribute("color",new Yt(u,3)),p.setAttribute("uv",new Yt(d,2));let x=xe(t,p,16777215,new et,!0);x.material.vertexColors=!0,x.material.side=Ke,x.material.map=kb(n.paving||"dirt");return}if(i==="river"&&t===Me)return;if(i==="river"&&n.heights){let h=[],c=[],u=[];for(let p=0;p<o.length;p++){let x=o[p],g=[x.x,x.z],m=Hd(Wl(n,g)),_=o[Math.min(p+1,o.length-1)].clone().sub(o[Math.max(p-1,0)]),b=new et(_.z,0,-_.x).normalize();for(let y=-1;y<=1;y++){let C=x.clone().addScaledVector(b,y*n.r*.45);C.y=m;let S=h.push(C)-1;new ct(r||(y===0?2268348:8643279)).toArray(u,S*3),p&&y>-1&&c.push(S-4,S-3,S,S-4,S,S-1)}}let d=new Qt().setFromPoints(h);d.setIndex(c),d.setAttribute("color",new Yt(u,3));let f=xe(t,d,16777215,new et,!0);f.material.vertexColors=!0,f.material.side=Ke,f.material.depthTest=!1,f.renderOrder=5;return}let l=o.map(h=>h.clone().add(new et(0,i==="river"?.024:n.landings?.0075+.0375*u0(n,[h.x,h.z]):.045,0)));if(i==="path"||i==="river"||t===De){let h=xe(t,new nl(new da(l),l.length*2,i==="river"?n.r*.45:.055,6,!1),a,new et,!0);if(i==="river"){let c=h.geometry.attributes.position,u=h.geometry.parameters.path;for(let d=0;d<c.count;d++){let f=u.getPointAt(Math.floor(d/7)/(l.length*2));c.setY(d,f.y+(c.getY(d)-f.y)*.07)}}return}for(let h=1;h<l.length;h++){let c=l[h-1],u=l[h],d=c.clone().lerp(u,.5),f=Math.atan2(u.x-c.x,u.z-c.z),p=new et(Math.cos(f),0,-Math.sin(f));if(i==="stone")zt(t,d,.17+Math.sin(h)*.008,Math.abs(u.y-c.y)+.05,.055,n.closed?a:[11775904,14077366,11053212][h%3],f),h%3===1&&zt(t,d.clone().addScaledVector(p,.097),.025,.066,.049,8683623,f);else if(i==="ladder"){zt(t,d,.17,.025,.027,n.closed?a:h%2?13668946:12547383,f);for(let x of[-.068,.068])Bn(t,c.clone().addScaledVector(p,x),u.clone().addScaledVector(p,x),.024,n.closed?a:7423014)}else{let x=zt(t,d,.2,.041,n.landings?c.distanceTo(u)+.001:.048,n.closed?a:h%2?13932120:12155202,f);if(n.landings&&x.lookAt(u),i==="bridge"&&(n.landings?.some((g,m)=>g&&Tt(s[m],[d.x,d.z])<.13)||v.works.some(g=>g!==n&&Oe(g.k)&&g.k!=="cable"&&g.pts.some(m=>Ut(m,s).d<.001&&Tt(m,[d.x,d.z])<(g.k==="street"?.29:.13)))))continue;if(h%8===1&&i==="bridge")for(let g of[-.093,.093]){let m=c.clone().addScaledVector(p,g);zt(t,m.clone().add(new et(0,.089,0)),.032,.193,.033,11223078,f),zt(t,m.clone().add(new et(0,.188,0)),.04,.025,.04,16764284,f)}for(let g of[-.093,.093]){let m=p.clone().multiplyScalar(g).add(new et(0,.107,0));Bn(t,c.clone().add(m),u.clone().add(m),.019,i==="bridge"?12206119:6766882),h%4===1&&zt(t,c.clone().addScaledVector(m,.99).add(new et(0,-.05,0)),.017,.12,.017,6766882)}if(i==="bridge"&&h%12===1){let g=c.y-It(c.x,c.z,$n.attributes.position);g>0&&zt(t,c.clone().add(new et(0,-g/2,0)),.072,g,.072,7427397)}}}}var yo=[],Ha=[],Gi=0;function p0(n){let t=(i,s)=>i[0]*s[1]-i[1]*s[0],e=(i,s)=>[i[0]-s[0],i[1]-s[1]];for(let i=0;i<n.length;i++){let s=n[i],r=e(s.b,s.a);for(let o of n.slice(i+1)){let a=e(o.b,o.a),l=t(r,a);if(Math.abs(l)<1e-8){for(let[d,f]of[[s,o],[o,s]])if(d.kind!=="cable")for(let p of[f.a,f.b]){let x=Ut(p,[d.a,d.b]);x.d<1e-4&&d.ts.push(x.t)}continue}let h=e(o.a,s.a),c=t(h,a)/l,u=t(h,r)/l;c<-1e-6||c>1.000001||u<-1e-6||u>1.000001||(s.bridge||o.bridge)&&c>1e-6&&c<1-1e-6&&u>1e-6&&u<1-1e-6||s.kind==="cable"&&c>1e-6&&c<1-1e-6||o.kind==="cable"&&u>1e-6&&u<1-1e-6||(s.ts.push(c),o.ts.push(u))}}}function Ob(){xl=null,yo=[];let n=r=>{let o=yo.find(a=>Tt(a.p,r)<.001);return o||(o={p:r,links:[],cost:1/0},yo.push(o)),o},t=n(en),e=[];Gi=0;for(let[r,o]of v.works.entries())Oe(o.k)&&!o.closed&&(Fe(o.k)&&(Gi+=Hn(o).km),o.pts.slice(1).forEach((a,l)=>e.push({id:r,a:o.pts[l],b:a,ts:[0,1],kind:o.k,bridge:vr(o.k)})));let i=v.works.findIndex(r=>r.k==="center");if(i>=0&&(Sr.length||e.some(r=>[r.a,r.b].some(o=>Ut(o,Bi).d<.001)))){let r=Ut(en,Bi).q;e.push({id:i,a:en,b:r,ts:[0,1]}),Bi.slice(1).forEach((o,a)=>e.push({id:i,a:Bi[a],b:o,ts:[0,1]}))}for(let[r,o]of v.works.entries())if(se(o.k)){let a=o.pts[0];if(We(o.k))continue;if(o.k==="center"){e.push({id:r,a,b:en,ts:[0,1],bridge:!1});continue}let l=Hs(o),h=d=>e.some(f=>Tt(f.a,d)<.001||Tt(f.b,d)<.001);if(!h(a)&&!h(l))continue;let c=h(l)?l:a,u;for(let d=0;d<r;d++){let f=v.works[d];if(!Fe(f.k)||f.closed||vr(f.k))continue;let p=Ut(a,f.pts);p.d<=z0(o.k)&&(!u||p.d<u.d)&&(u={...p,id:d})}u&&u.d>.001&&!v.works[u.id].closed&&!un([a,u.q]).some(d=>Ai([d.x,d.z]))&&e.push({id:u.id,a:c,b:u.q,ts:[0,1],bridge:!1})}p0(e);for(let{id:r,a:o,b:a,ts:l}of e){let h;for(let c of l.sort((u,d)=>u-d)){let u=n(o.map((d,f)=>d+(a[f]-d)*c));if(h&&u!==h){let d=v.works[r].k==="cable"?Tt(u.p,h.p)*.28:Tt(u.p,h.p)+Math.abs(Wn(v.works[r],u.p)-Wn(v.works[r],h.p))*3;h.links.push({n:u,cost:d,id:r}),u.links.push({n:h,cost:d,id:r})}h=u}}t.cost=0;let s=[t];for(;s.length;){let r=s.shift();for(let{n:o,cost:a,id:l}of r.links)o.cost>r.cost+a&&(o.cost=r.cost+a,o.prev=r,o.id=l,s.push(o))}Ha=yo.filter(r=>r.prev).sort((r,o)=>r.cost-o.cost),fS(),Id.clear(),Ma.clear();for(let r of v.works)if(No(r.k)&&Rn(r)){Id.add(r);for(let[o,a]of v.works.entries())!a.closed&&Fe(a.k)&&a.k!=="cable"&&Ut(r.entry,a.pts).d<.01&&(Ma.has(o)||Ma.set(o,[]),Ma.get(o).push(r))}}var wa=[];function m0(n){for(;wa.length<n;){let t=wa.length,e=new rn,i=[15098665,2188921,13845843,4683593,15642677,4678822][t%6],s=[2317162,13198893,4536156,13322546][t%4],r=[15908744,15314553,13077086][t%3],o=2307657,a=(c,u,d,f,p,x,g)=>zt(e,new et(c,u,d),f,p,x,g),l=(c,u,d,f,p,x)=>xe(e,new Fn(f,f*.91,p,10),x,new et(c,u,d));a(0,.079,0,.046,.058,.038,i),a(0,.06,0,.048,.009,.04,o),a(0,.084,-.028,.054,.063,.032,s),a(0,.08,-.047,.04,.029,.014,2506315),a(0,.111,-.033,.054,.009,.035,13410901),l(0,.112,0,.019,.012,15255927);for(let c of[-1,1])a(c*.016,.086,.021,.007,.043,.005,s),a(c*.027,.077,-.032,.009,.027,.016,7915461);xe(e,new lr(.026,10,7),r,new et(0,.135,.002)),a(0,.138,-.015,.042,.029,.019,4467491),a(0,.137,.025,.042,.009,.006,o);let h=t%3===1?15307298:16768927;l(0,.151,.002,t%2?.03:.037,.006,h),l(0,.16,0,.025,.017,h),l(0,.155,0,.026,.005,s),t%2&&a(0,.15,.023,.044,.005,.026,h),Os(e),e.userData.limbs=[];for(let c of[-1,1]){let u=new rn,d=new rn;u.position.set(c*.013,.055,0),d.position.set(c*.029,.1,.001),zt(u,new et(0,-.023,0),.018,.046,.02,o),zt(u,new et(0,-.047,.005),.021,.016,.034,5519403),zt(u,new et(0,-.054,.005),.022,.005,.034,1778989),zt(d,new et(0,-.016,0),.016,.036,.022,i),Bn(d,new et(0,-.03,0),new et(0,-.045,.017),.012,r),c===1&&t%2&&(Bn(d,new et(0,-.031,.022),new et(.005,-.093,-.008),.004,14932663),zt(d,new et(0,-.04,.018),.008,.02,.009,o)),Os(d),Os(u),e.add(d,u),e.userData.limbs.push({arm:d,leg:u,side:c})}$e.add(e),wa.push(e)}}var Ga=()=>v.people.filter(n=>n.trip&&!n.finished&&(n.ticketed!==!1||v.phase==="closing")).length,Bb=["\u6625","\u590F","\u79CB","\u51AC"],zb=["\u6674\u6717","\u591A\u96F2","\u96E8\u5929","\u5C71\u9727","\u964D\u96EA"],Vb=["\u2600","\u2601","\u2602","\u224B","\u2744"],ya={cover:{value:0},season:{value:0},sunlight:{value:1}},Dm="",us=!0,Um=-10;function Hb(){let n=v.season<0?Math.floor((v.day-1)/4)%4:v.season,t=v.phase==="build"?v.preview:v.hour,e=[[0,2,3,1],[0,1,2,0],[0,3,1,0],[4,4,3,4]][n][(v.day-1)%4];return{season:n,time:t,weather:v.weather<0?e:v.weather}}function Po(n,t){let e=n.material;e.userData.climate||(e.userData.climate=t,e.customProgramCacheKey=()=>t,e.onBeforeCompile=i=>{Object.assign(i.uniforms,ya),i.vertexShader=`varying vec3 geoWorld;varying float upFace;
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
  `)},e.needsUpdate=!0)}Po(Xs,"terrain");Ua.forEach(n=>Po(n,"leaves"));Po(Ba,"pine");Po($d,"rock");function Gb(){for(let n of wr.children)Po(n,n.userData.kind.startsWith("canopy")?"garden":"pine");for(let n of Me.children)n.material.isMeshStandardMaterial&&Po(n,"structure");us=!0}var wl=new rn;$e.add(wl);var Tl=document.createElement("canvas");Tl.width=Tl.height=96;var tf=Tl.getContext("2d"),ql=tf.createRadialGradient(48,48,1,48,48,47);ql.addColorStop(0,"#fffee8");ql.addColorStop(.17,"#ffd484be");ql.addColorStop(1,"#ffac4000");tf.fillStyle=ql;tf.fillRect(0,0,96,96);var g0=new cr(Tl);g0.colorSpace=an;function Wb(){wl.clear();for(let n of v.works)if(se(n.k)){let t=new la(new co({map:g0,transparent:!0,depthWrite:!1,blending:Ic}));t.position.copy(Ge(n.pts[0],n.k==="center"?.31:.29)),t.material.opacity=.63,t.position.x+=Math.sin(yr(n))*.23,t.position.z+=Math.cos(yr(n))*(n.k==="center"?.39:.23),t.scale.setScalar(n.k==="center"?1.1:.64),wl.add(t)}}var ef=new Qt,x0=new Float32Array(1500*3),nf=new Qt,Cd=new Float32Array(1500*6),km=Array.from({length:1500},()=>[ye(),ye(),ye(),ye()]);ef.setAttribute("position",new ln(x0,3));nf.setAttribute("position",new ln(Cd,3));var dr=new Jc(ef,new ua({color:16777215,size:3.25,sizeAttenuation:!1,transparent:!0,opacity:.85,depthWrite:!1})),Ta=new ha(nf,new rs({color:12182271,transparent:!0,opacity:.53,depthWrite:!1}));dr.frustumCulled=Ta.frustumCulled=!1;$e.add(dr,Ta);function Xb(n,t){if(dr.visible=t===4,Ta.visible=t===2,!Ta.visible&&!dr.visible)return;let e=new et(Math.cos(Ae),0,-Math.sin(Ae)),i=new et(-Math.sin(Ae)*Math.sin(Je),Math.cos(Je),-Math.cos(Ae)*Math.sin(Je)),s=n*.001;for(let r=0;r<km.length;r++){let[o,a,l,h]=km[r],c=(o-.5)*ce*1.3+(dr.visible?.006*ce*Math.sin(s+h*37):0),u=((a+s*(Ta.visible?.82:.075)*(1+h))%1-.5)*ce*innerHeight/innerWidth*1.4,d=Pn.clone().addScaledVector(e,c).addScaledVector(i,-u);d.y+=(l-.15)*Math.min(4,ce*.29),dr.visible?d.toArray(x0,r*3):(d.toArray(Cd,r*6),d.addScaledVector(i,-ce*.012).addScaledVector(e,-ce*.002).toArray(Cd,r*6+3))}(dr.visible?ef:nf).attributes.position.needsUpdate=!0,Hi=!0}function qb(n,t){let{season:e,time:i,weather:s}=Hb(),r=v.phase==="build"||!bi,o=s===4?.047:e===3?-.0025:s===2?-.089:-.046;r&&(v.snow=ze(v.snow+t*o*(v.phase==="build"?1:sf()),0,1));let a=Math.round(v.snow*100)/100;ya.cover.value!==a&&(ya.cover.value=a,Hi=!0,us=!0);let l=[e,Math.floor(i*12),s].join(",");if(Dm!==l||us){Dm=l,us=!1,Hi=!0;let h=(i-6)*Math.PI/12,c=Le(Math.sin(h),-.17,.39),u=1-Le(Math.abs(Math.sin(h)),0,.46),d=s===0?1:s===1?.66:s===3?.28:.42;ya.sunlight.value=c,ya.season.value=e,Cn.position.set(16-38*Math.cos(h),Math.max(8,33*Math.sin(h)),28),Cn.color.set(16773852).lerp(new ct(16751444),u),Cn.intensity=(.17+c*2.35)*d,pl.intensity=1.05+c*.62,pl.color.set(8495057).lerp(new ct(16776170),c).lerp(new ct(16760728),u*.25),pl.groundColor.set(4216189).lerp(new ct(10398655),c);let f=new ct(1321286).lerp(new ct(s===0?12838619:10862542),c).lerp(new ct(15772530),u*.6);document.body.style.background="radial-gradient(ellipse at 55% 45%,#"+f.getHexString()+",#"+f.clone().multiplyScalar(.57).getHexString()+")",$e.fog=new Gc(f,s===3?58:s===4?66:78,s===3?99:s===4?116:153),wl.visible=c<.62;for(let p of Me.children)p.material.isMeshBasicMaterial&&!p.userData.sign&&(p.userData.baseColor??=p.material.color.clone(),p.material.color.copy(p.userData.baseColor).multiplyScalar(.32+.68*c));Co.material.color.setScalar(.21+.79*c);for(let p of cs)p.material.color.setScalar(.23+.77*c);Co.visible=ce<32&&a<.35,Jd.forEach(p=>p.visible=ce<35&&a<.23&&e!==3),Math.abs(i-Um)>.55&&(Vn.shadowMap.needsUpdate=!0,Um=i),D("climate").textContent=Vb[s]+" "+Bb[e]+"\u5B63 "+zb[s]+(a?" \xB7 \u7A4D\u96EA "+Math.round(a*100)+"%":""),D("clockLabel").textContent="\u65E5\u7167 "+String(Math.floor(i)).padStart(2,"0")+":"+String(Math.floor(i%1*60)).padStart(2,"0"),D("clock").value=i}Xb(n,s)}D("climate").onclick=()=>{D("weatherPanel").hidden=!D("weatherPanel").hidden,D("stats").hidden=!0};D("season").onchange=()=>{v.season=+D("season").value,us=!0};D("weather").onchange=()=>{v.weather=+D("weather").value,us=!0};D("clock").oninput=()=>{v.phase==="build"&&(v.preview=+D("clock").value),us=!0};var _0={1:8,3:16,8:24};function Eo(){return v.phase==="open"&&(v.hour>=18||v.hour<6)}function sf(){return Eo()?_0[hs]:hs}function Yl(){let n=D("speed"),t=sf(),e=(Eo()?"\u263E":"")+t+"\xD7";n.textContent!==e&&(n.textContent=e),n.title=Eo()?"\u591C\u9593\u81EA\u52D5\u52A0\u901F\uFF0C06:00 \u6062\u5FA9 "+hs+"\xD7":"18:00 \u81EA\u52D5\u52A0\u901F\u81F3 "+_0[hs]+"\xD7",n.setAttribute("aria-label","\u5207\u63DB\u901F\u5EA6\uFF0C\u76EE\u524D"+(Eo()?"\u591C\u9593":"\u65E5\u9593")+t+"\u500D")}var ps=()=>v.phase==="build"||v.phase==="open";function rf(){Us=0,Ao=!1,Oo(!1),Hi=!0;let n=v.phase==="build",t=v.phase==="closing";v.preview??=10,v.snow??=0,v.weather??=-1,v.season??=-1,D("clock").disabled=!n,D("season").value=v.season,D("weather").value=v.weather,us=!0,D("phase").textContent=n?"\u958B\u653E\u71DF\u904B":t?"\u6E05\u5712\u4E2D":"\u505C\u6B62\u5165\u5712",D("phase").disabled=t,D("pause").hidden=D("speed").hidden=n||t,D("pause").textContent=bi?"\u7E7C\u7E8C":"\u66AB\u505C",D("tools").hidden=!ps(),D("panelTitle").textContent=n?"\u5EFA\u9020\u6574\u4FEE":t?"\u6E05\u5712\u8FD4\u7A0B":"\u958B\u653E\u71DF\u904B",D("report").textContent=n?"\u5DE5\u7A0B\u7E3D\u89BD":"\u71DF\u904B\u65E5\u5831",document.body.dataset.phase=v.phase,MS(),Gs("look"),Ti()}function v0(){Hi=!0,v.people=[],v.rides=[],v.clearTime=0,v.phase="build",Wa(),bi=!1,rf(),Zt("\u5DF2\u5168\u6578\u96E2\u5712\uFF0C\u5712\u5340\u5DF2\u9589\u5712\u3002")}D("phase").onclick=()=>{if(v.phase==="build"){if(xt.length)return Oo(!1),Zt("\u8ACB\u5148\u78BA\u8A8D\u65BD\u5DE5\u6216\u6E05\u9664\u8349\u7A3F\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");if(!w0(!1).length)return Zt("\u8ACB\u5F9E\u904A\u5BA2\u4E2D\u5FC3\u63A5\u901A\u53EF\u901A\u884C\u7684\u6B65\u9053\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");if(!wi().transit)return Zt("\u8ACB\u5728\u300C\u670D\u52D9\u300D\u9078\u64C7\u300C\u505C\u8ECA\u4F4D\u300D\u6216\u300C\u516C\u8ECA\u300D\u4E26\u5B8C\u6210\u65BD\u5DE5\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");v.phase="open",bi=!1,of()}else if(v.phase==="open"){if(xt.length&&!confirm("\u505C\u6B62\u5165\u5712\u6703\u6E05\u9664\u5C1A\u672A\u65BD\u5DE5\u7684\u8349\u7A3F\uFF0C\u8981\u7E7C\u7E8C\u55CE\uFF1F"))return;v.phase="closing",bi=!1;for(let n of v.people)if(n.trip&&!n.finished){if(n.visit?.stage==="pickup")continue;eS(n),n.forced=!n.returning&&!n.sleep,n.sleep=!1,n.rest=0,n.start=0,n.returning=!0,n.early=n.early||n.forced,n.reason="\u9589\u5712\u8FD4\u7A0B"}for(let n of v.rides||[])!n.pickup&&n.at>Wi()&&(n.cancelled=!0);if(!Ga()&&!b0()){v.income>0&&Pd(),v.hour=6,v0();return}}rf()};function Mr(){return v.daily??={entries:0,sales:0,beds:0,rests:0,drinks:0,rated:0,points:0,thirst:0,tired:0,late:0,full:0}}var Yb={center:12,hut:4,tap:2,toilet:4,shop:8,lodge:6},El=n=>n.k==="parking"?_i(n):n.k==="bus"?12:Yb[n.k],xl;function wi(){if(xl)return xl;let n={},t=0;for(let i of v.works)!El(i)||!Rn(i)||(We(i.k)&&(t+=Cl(i)),n[i.k]=(n[i.k]||0)+El(i));let e=Object.values(n).reduce((i,s)=>i+s,0);return xl={counts:n,transit:t,facilityLimit:e,total:Math.min(t,e)}}function y0(){return Math.round(wi().total*ze(.8+((v.reputation??75)-75)*.01,.15,1.15))}function M0(n){return Math.min(y0(),Math.max(0,wi().total-n))}function Zb(n){if(n.forced)return;let t=Mr(),e=n.completed??n.used.length,i=Math.min(20,Math.round((n.wait||0)*30)),s=(n.water<20?8:0)+(n.energy<20?8:0),r=ze((n.early?48:82)+Math.min(15,e*5)-i-s,0,100);t.points+=r,t.rated++,n.rating=r,n.issue&&t[n.issue]++}function of(){if(v.phase!=="open")return;Vi=-1;let n=v.people.filter(t=>t.trip&&!t.finished);v.people=n.slice(),n.forEach((t,e)=>{t.id=e,t.start=6,t.sleep&&(t.wake=!0,t.sleep=!1,t.returning=!0,t.energy=100,t.water=100,t.reason="\u4F4F\u5BBF\u5F8C\u8FD4\u7A0B")}),v.clearTime=0,v.rides=(v.rides||[]).filter(t=>!t.cancelled&&(t.end>Wi()||t.key&&n.some(e=>e.ride===t.key))),S0(M0(n.length)),m0(v.people.length)}var Wi=()=>v.day*24+v.hour+(v.clearTime||0),br=n=>n.ride&&v.rides?.find(t=>t.key===n.ride),b0=()=>v.rides?.some(n=>!n.cancelled&&n.at<=Wi()&&(!n.end||n.end>Wi()));function S0(n){let t=[];for(let[i,s]of v.works.entries()){if(!We(s.k)||!Rn(s))continue;let r=s.k==="bus",o=r?4:_i(s);for(let a=0;a<o;a++)!r&&v.rides.some(l=>l.site===i&&l.slot===a&&!l.end)||t.push({site:i,slot:r?0:a,bus:r,time:6.62+(r?.24+a*1.62:a*5.4/o)})}t.sort((i,s)=>i.time-s.time);let e=Math.max(6.45,v.hour+.46);for(let i of t){if(n<=0||(i.time=Math.max(e+.14,i.time),e=i.time,e>=16.9))break;i.key=v.day+"-"+i.site+"-"+i.time,i.at=v.day*24+i.time,i.bus&&(i.leave=i.at+.18,i.end=i.leave+.57),v.rides.push(i);let s=Math.min(n,i.bus?6:2);for(let r=0;r<s;r++){let o=v.people.length;v.people.push({id:o,ride:i.key,seat:r,family:o%2===0,start:i.time+r*.019,energy:100,water:100,reason:i.bus?"\u642D\u4E58\u516C\u8ECA":"\u642D\u4E58\u6C7D\u8ECA",used:[]})}n-=s}}function Rd(n){v.cash+=n,v.income+=n}function w0(n){return Ha.filter(t=>t.cost<=(n?7:24)&&!v.works.some(e=>["center","parking","bus"].includes(e.k)&&Tt(e.pts[0],t.p)<.01)&&t.links.some(e=>Fe(v.works[e.id]?.k)))}var Id=new Set,Ma=new Map,Jb=(n,t)=>Id.has(n)&&(Tt(n.pts[0],t)<.39||n.entry&&Tt(n.entry,t)<.135),Ea={center:[3,.09,"\u8CFC\u7968"],parking:[4,.09,"\u505C\u8ECA\u4E0B\u8ECA"],bus:[6,.08,"\u63A5\u99C1\u4E0B\u8ECA"],hut:[4,.32,"\u6DBC\u4EAD\u4F11\u606F"],toilet:[2,.09,"\u4F7F\u7528\u5EC1\u6240"],tap:[1,.095,"\u88DC\u5145\u98F2\u6C34"],shop:[2,.17,"\u9078\u8CFC\u88DC\u7D66"],lodge:[6,.12,"\u8FA6\u7406\u5165\u4F4F"]};function T0(n){let t=v.people.filter(e=>!e.finished&&e.visit&&v.works[e.visit.id]===n);return{serving:t.filter(e=>["inside","stay","seat"].includes(e.visit.stage)),queue:t.filter(e=>e.visit.stage==="queue").sort((e,i)=>e.visit.order-i.visit.order)}}function Hs(n){return Gn(n,af(n))}function af(n){let[t,e]=n.pts[0];return[t,e+({shop:.29,tap:.15,toilet:.23,hut:.22,lodge:.32,center:.54,parking:0,bus:0}[n.k]||0)]}function $b(n,t){return Gn(n,Kb(n,t))}function Kb(n,t){let[e,i]=n.pts[0];return n.k==="hut"?[e+(t%2?.144:-.144),i+(t>1?.068:-.068)]:n.k==="shop"?[e+(t?.077:-.077),i+.225]:n.k==="toilet"?[e+(t?.092:-.092),i+.06]:n.k==="tap"?[e,i+.1]:n.k==="center"?[e+(t-1)*.078,i+.18]:[e,i+.06]}function E0(n,t){t=Gn(n,t,!0);let e=[],i=af(n),[s,r]=n.pts[0],o=n.k,a=o==="lodge"?.36:o==="tap"?.164:.268,l=s+(t[0]<s?-a:a);return t[1]<i[1]-.01&&Tt(t,n.pts[0])>.001&&(t[1]<r-a&&e.push([l,r-a]),e.push([l,i[1]])),e.push(i),e.map(h=>Gn(n,h))}function cf(n,t,e){let i=v.works[t],s=i.k,[r,o]=i.pts[0],a=Hs(i),l=n.visit={id:t,q:e.slice(),stage:"approach",route:[],walk:0,wait:0};s==="center"?(br(n)?l.route.push(...I0(br(n),n.seat)):Math.abs(e[0]-r)>.6&&l.route.push([e[0],o+.58]),l.route.push(a)):s==="bus"||s==="parking"?(l.stage="inside",l.left=Ea[s][1],l.slot=n.id%Ea[s][0]):l.route=E0(i,i.entry||e),l.back=[e.slice(),...l.route.map(h=>h.slice())].reverse(),n.reason=s==="parking"||s==="bus"?Ea[s][2]:"\u524D\u5F80"+Lt[s][0]}function A0(n,t){let e=v.works.findIndex(i=>i.k==="center");e>=0?cf(n,e,t):(delete n.visit,C0(n))}function C0(n){n.ticketed||(n.ticketed=!0,Mr().entries++,Rd(25))}function R0(n,t){let e=v.works[n.site],[i,s]=e.pts[0];if(n.bus)return Gn(e,[i+.25-t*.085,s+.063]);let[r,o]=lf(e,n.slot);return Gn(e,[i+r+(t?.037:-.037),s+Math.sign(o)*.135])}function jb(n){let t=br(n);if(t)return cf(n,t.site,R0(t,n.seat));A0(n,Hs(v.works.find(e=>e.k==="center")))}function Qb(n){let t=br(n);if(!t){n.finished=!0;return}let e=Hs(v.works.find(i=>i.k==="center"));n.visit={id:t.site,q:en.slice(),stage:"pickup",walk:0,route:[e,...I0(t,n.seat).reverse(),R0(t,n.seat)]},n.reason=t.bus?"\u6B65\u884C\u81F3\u516C\u8ECA\u5019\u8ECA\u8655":"\u6B65\u884C\u8FD4\u56DE\u505C\u8ECA\u4F4D"}function I0(n,t){let e=Hs(v.works.find(o=>o.k==="center")),{line:i,i:s}=k0(v.works[n.site].pts[0]),r=Ut(e,xr);for(let o=s;o>r.i;o--)i.push(xr[o]);for(let o=s+1;o<=r.i;o++)i.push(xr[o]);return i.push(r.q),i.some(o=>za(o))?i:i.map(([o,a])=>[o-.17,a-.19])}function tS(){let n=Wi();for(let t of v.rides||[])t.cancelled||t.at>n||t.bus||t.released||!v.people.filter(i=>i.ride===t.key).every(i=>i.finished)||(t.released=!0,t.leave=n+.06,t.end=t.leave+.57)}function Mo(n){let t=n.visit,e=v.works[t.id],i=e.k;t.stage="out",t.route=i==="center"?[[en[0],en[1]+.08],en]:t.back.map(s=>s.slice()),n.reason="\u96E2\u958B"+Lt[i][0]}function eS(n){let t=n.visit;if(!t||t.stage==="out")return;let e=v.works[t.id].k;if(!n.ticketed&&["parking","bus","center"].includes(e)){n.finished=!0,delete n.visit;return}t.stage==="approach"&&(t.back=t.back.slice(t.route.length)),Mo(n)}function nS(n,t){let e=n.visit,i=v.works[e.id],s=i.k,[r,o,a]=Ea[s],l=()=>{if(!e.route.length)return!0;let c=e.q,u=e.route[0],d=Tt(c,u),f=Math.min(d,t*(n.family?2.2:3));return d>1e-5&&(e.yaw=Math.atan2(u[0]-c[0],u[1]-c[1]),e.walk+=f),f>=d?(e.q=e.route.shift(),!e.route.length):(e.q=c.map((p,x)=>p+(u[x]-p)*f/d),!1)};if(e.stage==="pickup"){if(!l())return;let c=br(n);if(c?.bus&&!n.boardAt){let u=Wi(),d=v.rides.find(f=>f.pickup&&f.site===c.site&&f.leave>u&&f.load<6);if(!d){let p=Math.max(u,...v.rides.filter(x=>x.pickup&&x.site===c.site).map(x=>x.end))+.57;for(let x of v.rides)!x.cancelled&&x.bus&&!x.pickup&&x.site===c.site&&Math.abs(x.at-p)<.59&&(p=x.at+.59);d={site:c.site,slot:1,bus:!0,pickup:!0,at:p,leave:p+.16,end:p+.73,load:0},v.rides.push(d)}n.boardAt=d.at,d.load++,n.reason="\u7B49\u5019\u56DE\u7A0B\u516C\u8ECA"}if(n.boardAt>Wi())return;n.finished=!0,n.reason="\u5DF2\u642D\u8ECA\u96E2\u5712",delete n.visit;return}if(e.stage==="out"){l()&&(delete n.visit,n.reason=n.returning?"\u8FD4\u7A0B":"\u4E0A\u5C71");return}if(e.stage==="approach"){if(!l())return;e.stage="queue",v.queueSerial=(v.queueSerial||0)+1,e.order=v.queueSerial}if(e.stage==="queue"){let{serving:c,queue:u}=T0(i),d=u.indexOf(n);if(s==="lodge"&&c.length>=r){n.returning=!0,n.early=!0,n.issue="full",Mo(n),n.reason="\u5C71\u838A\u6EFF\u5E8A\u6298\u8FD4";return}if(s==="shop"&&!i.stock){Mo(n),n.reason="\u88DC\u7D66\u552E\u7F44";return}if(d>0||c.length>=r||s==="shop"&&c.length>=i.stock){e.wait+=t,n.wait=(n.wait||0)+t,v.wait+=t;let[f,p]=af(i);e.route=[Gn(i,[f+(d%4-.5)*.076,p+.06+.07*Math.floor(d/4)])],l(),n.reason="\u6392\u968A \xB7 "+Lt[s][0]+" \u7B2C "+(d+1)+" \u4F4D",e.wait>=.5&&s!=="center"&&(Mo(n),n.reason="\u7B49\u5019\u904E\u4E45\uFF0C\u7E7C\u7E8C\u884C\u7A0B");return}for(e.slot=0;c.some(f=>f.visit.slot===e.slot);)e.slot++;e.stage="seat",e.route=[$b(i,e.slot)],n.reason="\u9032\u5165"+Lt[s][0]}if(e.stage==="seat"){if(!l())return;e.stage="inside",e.left=o,n.reason=a}if(e.stage!=="inside"||(e.left-=t,e.left>0))return;let h=Mr();if(i.served=(i.served||0)+1,s==="parking"||s==="bus"){A0(n,e.q);return}if(No(s)&&(n.completed=(n.completed||0)+1),s==="center"&&(C0(n),i.takings=(i.takings||0)+25),s==="hut"&&(h.rests++,n.energy=Math.min(100,n.energy+35)),s==="tap"&&(h.drinks++,n.water=100),s==="shop"&&i.stock>0&&(i.stock--,h.sales++,Rd(40),i.takings=(i.takings||0)+40,n.water=100,n.energy=Math.min(100,n.energy+20)),s==="lodge"){n.sleep=!0,n.bed=e.id,n.reason="\u5C71\u838A\u904E\u591C",e.stage="stay",h.beds++,Rd(180),i.takings=(i.takings||0)+180;return}Mo(n)}function iS(n,t,e){for(let i of Ma.get(t.id)||[]){let s=v.works.indexOf(i),r=i.k;if(!(!i.entry||Tt(e,i.entry)>.099||n.used.includes(s)||Ut(i.entry,[t.a,t.b]).d>.01)&&!(r==="toilet"&&n.used.some(o=>v.works[o]?.k==="toilet"))&&!(r==="lodge"&&(n.family||n.returning||!(v.hour>=12||n.energy<50||n.edge===n.trip.length-1)))&&!(r==="hut"&&n.energy>=85||r==="tap"&&n.water>=90||r==="shop"&&(!i.stock||n.water>=90)))return n.completed??=0,n.used.push(s),cf(n,s,e),Tt(e,i.entry)>.001&&(n.visit.route.unshift(i.entry),n.visit.back.splice(-1,0,i.entry)),!0}return!1}function sS(n){if(v.phase!=="open")return;let t=w0(n.family);if(!t.length){n.reason="\u7121\u5408\u9069\u901A\u8DEF",n.finished=!0;return}let e=t[Math.floor((.55+.44*(n.id*7%13)/12)*t.length)];if(!n.family&&n.id%3===1){let i=t.filter(s=>v.works.some(r=>r.k==="lodge"&&Jb(r,s.p)));i.length&&(e=i.at(-1))}for(n.trip=[];e.prev;)n.trip.unshift({a:e.prev.p,b:e.p,id:e.id}),e=e.prev;n.edge=0,n.f=0,n.reason="\u524D\u5F80\u767B\u5C71\u53E3",n.ticketed=!1,jb(n)}function P0(n){if(n.visit)return n.visit.q;let t=n.trip[n.edge];return t.a.map((e,i)=>e+(t.b[i]-e)*n.f)}function L0(n){if(v.phase==="build")return;let t=v.phase==="closing";t?v.clearTime=(v.clearTime||0)+n:v.hour+=n;for(let e of v.people){if(e.finished||e.sleep||!e.trip&&e.start>v.hour||!t&&e.wake&&v.hour<6||(e.wake&&e.visit?.stage==="stay"&&Mo(e),e.wake=!1,!t&&!e.trip&&v.hour>=6&&v.hour<17&&sS(e),!e.trip))continue;if(e.visit){nS(e,n);continue}if(e.rest>0){e.rest-=n;continue}let i=e.trip[e.edge],s=P0(e),r=e.family?2.3:3.6,o=v.works[i.id].k==="cable";if(o&&(r=12,e.reason="\u642D\u4E58\u7E9C\u8ECA"),!o&&!t&&iS(e,i,s))continue;!o&&!e.returning&&(v.hour>=14||e.energy<48||e.water<48)&&(e.returning=!0,e.early=!0,e.issue=v.hour>=14?"late":e.energy<48?"tired":"thirst",e.reason=v.hour>=14?"\u65E5\u7167\u4E0D\u8DB3\u6298\u8FD4":e.energy<48?"\u9AD4\u529B\u4E0D\u8DB3\u6298\u8FD4":"\u7F3A\u6C34\u6298\u8FD4"),!o&&!e.early&&(e.reason=e.returning?"\u8FD4\u7A0B":"\u4E0A\u5C71");let a=Tt(i.a,i.b),l=o?0:Math.abs(Wn(v.works[i.id],i.b)-Wn(v.works[i.id],i.a))/a,h=Math.min(r*n/(1+l*3),a*(e.returning?e.f:1-e.f));e.f=ze(e.f+(e.returning?-1:1)*h/a,0,1),o||(e.energy=Math.max(0,e.energy-h*(e.family?10:5)*(1+l*3))),o||(e.water=Math.max(0,e.water-h*(e.family?8:5))),!e.returning&&e.f>.99999?e.edge===e.trip.length-1?e.returning=!0:(e.edge++,e.f=0):e.returning&&e.f<1e-5&&(e.edge===0?(Zb(e),e.reason="\u5DF2\u4E0B\u5C71",Qb(e),e.early?v.back++:v.done++):(e.edge--,e.f=1))}if(tS(),t&&!Ga()&&!b0()){Pd(),v0();return}v.hour>=24&&(Pd(),of())}function Pd(){let n=Math.round(Gi*8+v.works.filter(i=>se(i.k)).length*35+v.works.reduce((i,s)=>i+(s.k==="shop"?(20-s.stock)*14:0),0)),t=Mr(),e=Ga();t.rated&&(v.reputation=.55*(v.reputation??75)+.45*t.points/t.rated),v.cash-=n,v.lastReport={day:v.day,income:v.income,spent:v.spent,upkeep:n,net:v.income-v.spent-n,done:v.done,back:v.back,sleep:v.people.filter(i=>i.sleep).length,wait:Math.round(v.wait*60),demand:y0(),limit:M0(e),daily:{...t},reputation:Math.round(v.reputation??75)},v.last="",FS(v.lastReport),v.daily=null;for(let i of v.works)i.k==="shop"&&(i.stock=20),se(i.k)&&(i.served=0,i.takings=0);v.day++,v.hour=v.phase==="closing"?6:0,v.income=v.spent=v.done=v.back=v.wait=0}var D0=[];function lf(n,t){return[(Math.floor(t/2)+.5-_i(n)/4)*.197,t%2?.33:-.33]}function Nm(n,t,e,i,s,r,o){n.geometry.translate(-t.x-e,-t.y,-t.z-i),n.geometry.rotateY(-o),n.userData={slot:s,vehicle:r},n.visible=!1}function rS(n,t){let e=n.pts[0],i=n.k==="bus",[s,r]=i?[0,.22]:lf(n,t),o=Gn(n,[e[0]+s,e[1]+r]),a=k0(e),l=xr.slice(a.i+1).reverse().concat(a.line.reverse());return i?l.push(Gn(n,[e[0]+s+.43,e[1]+r])):l.push(e,Gn(n,[e[0]+s,e[1]])),l.push(o),{route:un(l).map(h=>(h.y=U0([h.x,h.z]),h)),stop:o,yaw:yr(n)+(i?-Math.PI/2:r<0?Math.PI:0)}}function oS(){let n=Wi();for(let t of D0){let{work:e,slot:i}=t.userData,s=v.phase!=="build"&&v.rides?.find(b=>!b.cancelled&&v.works[b.site]===e&&b.slot===i&&n>=b.at-.57&&(!b.end||n<b.end));if(t.visible=!!s,!s)continue;let{route:r,stop:o,yaw:a}=t.userData.path??=rS(e,i),l=n>=s.leave,h=ze(l?(s.end-n)/.57:1-(s.at-n)/.57,0,1),c=h*(r.length-1),u=Math.min(r.length-2,Math.floor(c)),d=r[u].clone().lerp(r[u+1],c-u),f=r[Math.min(r.length-1,u+3)].clone().sub(r[Math.max(0,u-2)]),p=Math.atan2(f.x,f.z),x=(l?-1:1)*(d.y>It(d.x,d.z)+.045?0:.112)*(1-Le(h,.69,.9));d.x+=Math.cos(p)*x,d.z-=Math.sin(p)*x;let g=Tt([d.x,d.z],o);d.y=Math.max(d.y,It(d.x,d.z))-.067*Le(g,.17,.66),t.position.copy(d);let m=p+(l?Math.PI:0),_=Math.atan2(Math.sin(m-a),Math.cos(m-a));t.rotation.y=a+_*(1-Le(h,.87,1)),t.rotation.x=(l?1:-1)*Math.atan2(f.y,Math.hypot(f.x,f.z))*(1-Le(h,.88,1))}}function Wa(){oS(),m0(v.people.length),wa.forEach((n,t)=>{let e=v.people[t];if(n.userData.car&&(n.userData.car.visible=!1),n.visible=v.phase!=="build"&&!!e?.trip&&!e.finished&&!e.sleep,!n.visible)return;let i=e.trip[e.edge],s=P0(e);if(!e.visit&&v.works[i.id].k==="cable"){let f=n.userData.car??=f0($e,new et,16756008);f.position.copy(Ge(i.a,.68)).lerp(Ge(i.b,.68),e.f),f.visible=!0,n.visible=!1,n.position.copy(f.position);return}n.position.copy(Ge(s,.107)),(v.works[i.id].k==="bridge"||v.works[i.id].deck)&&(n.position.y=Wn(v.works[i.id],s)+(v.works[i.id].k==="bridge"?.033+.047*u0(v.works[i.id],s):.05));let r=e.returning?-1:1;n.rotation.y=Math.atan2(i.b[0]-i.a[0],i.b[1]-i.a[1])+(r<0?Math.PI:0);let o=e.visit,a=o&&v.works[o.id],l=o&&["inside","queue","stay"].includes(o.stage),h=l&&a.k==="hut"&&o.stage==="inside";o&&(n.rotation.y=l?yr(a)+(h?(o.slot%2?-1:1)*Math.PI/2:Math.PI):o.yaw||0);let c=l||e.rest>0?0:Math.sin((o?o.walk:e.f*Tt(i.a,i.b))*65)*.48;for(let{arm:f,leg:p,side:x}of n.userData.limbs)p.rotation.x=h?-1.34:c*x,f.rotation.x=h?-.76:l&&a.k==="tap"?-1.2:-c*x-.13;let u=ze(ce/10,.56,1.18)*(e.family?.94:1);if(n.scale.setScalar(u),v.works[i.id].k==="path"&&(n.position.y=Wn(v.works[i.id],s)+.033),o){let f=a.pts[0],p=It(...f),x=Tt(s,f);n.position.y=(a.k==="center"||o.stage==="pickup"?U0(s):c0(a,s))+.047,["center","parking","bus"].includes(a.k)&&x<(a.r||.8)?n.position.y=p+.1:x<(a.k==="lodge"?.32:a.k==="tap"?.15:.24)&&(n.position.y=p+.097),h&&(n.position.y=p+.166-.054*u),(o.stage==="stay"||o.stage==="inside"&&["center","lodge","toilet"].includes(a.k))&&(n.visible=!1)}n.position.y+=Math.abs(c)*.009*u})}function Ld(n,t=!1){let e={d:1/0};return v.works.forEach((i,s)=>{if(!(t?Oe(i.k):Fe(i.k))||!t&&i.closed)return;let r=Ut(n,i.pts);r.d<e.d&&(e={...r,id:s,o:i})}),e}var Bi=xr.slice(1),zi=[],Sr=[];function aS(n,t,e,i){return n.some(s=>Ut(s,t).d<.001&&Tt(s,[e.x,e.z])<i*2.5)}function Dd(n,t,e=0){let i=[n.x,n.z];return!Ai(i)&&!(e&&In(...i,e)>0)?!1:!t.deck||n.y<=Math.max(It(...i),In(...i))+.02||!t.pts.some((s,r)=>t.deck[r]!=null&&za(s)&&Tt(s,i)<=.15)}function mr(n){let t=Ut(n,zi).d;for(let e of v.works)e.k==="street"&&(t=Math.min(t,Ut(n,e.pts).d));return t}function Zl(n=null,t=null){let e=v.works.filter(a=>a!==n&&!a.closed&&(a.k==="street"||a.k==="bridge"));t&&e.push(t);let i=[];for(let a of[{k:"street",pts:Bi},...e])a.pts.slice(1).forEach((l,h)=>i.push({work:a,i:h,a:a.pts[h],b:l,ts:[0,1],kind:a.k,bridge:a.k==="bridge"}));p0(i);let s=new Map(e.map(a=>[a,[]]));for(let{work:a,a:l,b:h,i:c,ts:u}of i){let d=s.get(a);if(d)for(let f of u)d.push({q:l.map((p,x)=>p+(h[x]-p)*f),at:c+f})}let r=[],o=!0;for(;o;){o=!1;for(let[a,l]of s)for(let{q:h,at:c}of l){let u=Qn(h,!0,r);if(!(u.d>=1e-4)){r.push({pts:a.pts,parent:u,work:a,at:c}),s.delete(a),o=!0;break}}}return r}function U0(n){let t=Qn(n,!0);return t.street&&t.d<.001?Wn(t.street.work,n)+(t.street.work.k==="bridge"?.05:0):It(...n)}function k0(n){let t=Qn(n),e=[t.q];for(;t.street;){let{pts:i,parent:s,at:r}=t.street,o=t.i+t.t;if(o>r)for(let a=Math.ceil(o)-1;a>r;a--)e.push(i[a]);if(o<r)for(let a=Math.floor(o)+1;a<r;a++)e.push(i[a]);Tt(e.at(-1),s.q)>1e-4&&e.push(s.q),t=s}return{line:e,i:t.i}}var cS=.255;function N0(n,t){let e=n[Math.min(t+1,n.length-1)].clone().sub(n[Math.max(t-1,0)]),i=new et(e.z,0,-e.x).normalize().multiplyScalar(cS);return{d:e,left:n[t].clone().sub(i),right:n[t].clone().add(i)}}var Td=new WeakMap;function lS(n){if(Td.has(n))return Td.get(n);let t=un(n),e=[],i,s;for(let r=0;r<t.length;r++){let{left:o,right:a}=N0(t,r);o.y=a.y=0,r&&e.push(new hi(i,s,o),new hi(o,s,a)),i=o,s=a}return Td.set(n,e),e}function hS(n){let[[t,e],,[i,s]]=n,r=1e-7,o=new di(new et(t+r,-1,e+r),new et(i-r,1,s-r)),a=l=>lS(l).some(h=>o.intersectsTriangle(h));return a(zi)||v.works.some(l=>l.k==="street"&&a(l.pts))}function F0(n=zi,t=Me,e=null,i=null){if(n.length<2)return;let s=i?Va(i):un(n),r=[],o=[];for(let c=0;c<s.length;c++){let u=s[c],{d,left:f,right:p}=N0(s,c);for(let g of[f,p])g.y=(i?.deck?Math.max(u.y,It(g.x,g.z)):It(g.x,g.z))+.017,r.push(g);let x=c*2;c&&o.push(x-2,x-1,x,x,x-1,x+1),c%5===1&&(n!==zi||c>10&&Math.abs(u.x-en[0])>.26)&&zt(t,u.clone().add(new et(0,.024,0)),.018,.007,.128,16767360,Math.atan2(d.x,d.z))}let a=new Qt().setFromPoints(r);if(a.setIndex(o),xe(t,a,e||(i?.closed?8534829:6843500),new et,!0).material.side=Ke,n!==zi)return;let[l,h]=Ut(en,zi).q;for(let c=-3;c<=3;c++)zt(Me,Ge([l,h+c*.065],.03),.28,.01,.033,16775916);for(let c of[l-.3,l+.3])zt(Me,Ge([c,h-.3],.154),.022,.299,.022,3623756),zt(Me,Ge([c,h-.3],.31),.079,.066,.079,16766063)}var Bs={broad:["\u95CA\u8449\u6A39",38],fir:["\u91DD\u8449\u6A39",42],maple:["\u6953\u6A39",62],cherry:["\u6AFB\u82B1",75],bloom:["\u82B1\u53E2",15],reed:["\u8292\u8349",10],erase:["\u79FB\u9664\u690D\u88AB",5]},wr=new rn;$e.add(wr);var O0="broad";function Mn(){return O0}D("spread").oninput=tn;function Jl(n,t=Mn()){return mn(...n)||zn(...n)>17.7||In(...n,.1)>0||Ai(n)||mr(n)<.38||Bl(Math.round((n[1]+8)*nt)*(Ze+1)+Math.round((n[0]+2)*nt))>1?!1:!v.works.some(e=>(Fe(e.k)||se(e.k)||e.k==="river")&&(ks(n,e)<(e.r||.17)+.095||e.k==="cable"&&hf(e,n,t)))}function hf(n,t,e){let i=e==="bloom"||e==="reed";return Ut(t,n.pts).d<(i?.16:.28)&&It(...t)+(i?.12:.58)>Gl(n,t)}function uS(n,t){let e=new Set;for(let s of n){let[r,o]=s,a=t||.17,l,h=1/0,c=u=>{if(u.hidden)return;let d=Tt(u.p,s);d>a+1e-7||(t?e.add(u):d<h&&(l=u,h=d))};v.garden.forEach(c);for(let u=Math.floor(r-a);u<=Math.floor(r+a);u++)for(let d=Math.floor(o-a);d<=Math.floor(o+a);d++)gl.get(u+","+d)?.forEach(c);l&&e.add(l)}let i=[...e];return{items:[],removed:i,cost:i.length*Bs.erase[1]}}function dS(n){let t=Mn(),e=+D("spread").value*.1,i=[],s=[];if(t==="erase")return uS(n,e);for(let[r,o]of n){let a=t==="bloom"||t==="reed",l=1+Math.round(e*e*(a?56:23));for(let h=0;h<l;h++){let c=h*2.39996,u=e*Math.sqrt(h/l),d=[r+u*Math.cos(c),o+u*Math.sin(c)];!Jl(d)||v.garden.some(f=>Tt(f.p,d)<.135)||i.some(f=>Tt(f.p,d)<(a?.112:.245))||i.push({p:d,kind:t})}}return{items:i,removed:s,cost:(i.length+s.length)*Bs[t][1]}}function Ud(n,t,e=!1){let i=new Map,s;function r(o,a,l,h,c,u,d,f,p,x,g=!1){i.has(o)||i.set(o,{g:a(),vertex:g,list:[]}),i.get(o).list.push({source:s,p:h.clone().add(new et(c,u,d)),w:f,h:p,d:x,c:l})}for(s of n){let{p:o,kind:a}=s,l=new et(o[0],It(...o,$n.attributes.position),o[1]),h=.94+Jn(o[0]*7,o[1]*7)*.18;if(e){let d=a==="reed"||a==="bloom";r("remove",()=>new lr(.08,8,6),16726318,l,0,d?.06:.28,0,d?.6:1,d?.6:1,d?.6:1);continue}if(a==="bloom"||a==="reed"){let d=a==="reed",f=d?.65:1,p=d?.78:.92;for(let x=0;x<5;x++)r(a,()=>Yd(d?16773038:16744615),16777215,l,Math.sin(x*2.4)*.07*f,0,Math.cos(x*2.4)*.085*f,h*f,p,h*f,!0);continue}let c=a==="broad"?["wide","wind","round","tall"][Math.abs(Math.floor(o[0]*34+o[1]*17))%4]:a,u=a==="cherry"?16758992:a==="maple"?13653034:a==="fir"?3376731:6595393;r("trunk",()=>new Fn(.016,.031,.235,7),7554602,l,0,.11*h,0,h,h,h),r((a==="fir"?"pine":"canopy")+c,()=>Wd(c),u,l,0,0,0,h*1.22,h*1.26,h*1.22,!0)}for(let[o,{g:a,list:l,vertex:h}]of i){let c=new or(a,new Zn({vertexColors:h,flatShading:!0,side:Ke,transparent:t===De,opacity:t===De?.7:1}),l.length);l.forEach(({p:u,w:d,h:f,d:p,c:x},g)=>{c.setMatrixAt(g,new Jt().makeRotationY(u.x*13+u.z*8).scale(new et(d,f,p)).setPosition(u)),c.setColorAt(g,new ct(x))}),e?(c.renderOrder=42,c.material.depthTest=!1,c.material.depthWrite=!1):t===wr&&(c.userData.plants=l.map(u=>u.source)),c.userData.kind=o,c.castShadow=c.receiveShadow=t===wr,t.add(c)}}function B0(){Vl(wr),Ud(v.garden,wr),Gb(),Vn.shadowMap.needsUpdate=!0}var No=n=>["hut","shop","tap","toilet","lodge"].includes(n),z0=n=>(n==="lodge"?.61:n==="tap"?.24:.4)/2+.54;function V0(n,t){let e,i=z0(n);for(let s of v.works){if(!Fe(s.k)||s.closed||vr(s.k))continue;let r=Ut(t,s.pts);if(r.d>i||un([t,r.q]).some(a=>Ai([a.x,a.z])||mr([a.x,a.z])<.28)||v.works.some(a=>se(a.k)&&Tt(a.pts[0],t)>.001&&Si([t,r.q],Aa(a),.035)))continue;let o=kd.has(s);(!e||o&&!e.live||o===e.live&&r.d<e.d)&&(e={...r,live:o})}return e?.q}function Rn(n){return We(n.k)?mf(n,Qn(n.pts[0])):No(n.k)?n.entry?yo.some(t=>Number.isFinite(t.cost)&&t.links.some(e=>{let i=v.works[e.id];return Fe(i.k)&&i.k!=="cable"&&!i.closed&&Ut(n.entry,[t.p,e.n.p]).d<.01&&Ut(n.entry,i.pts).d<.01})):!1:!0}var kd=new Set;function fS(){kd.clear();for(let n of yo)if(Number.isFinite(n.cost))for(let t of n.links)kd.add(v.works[t.id]);for(let n of v.works)if(No(n.k)){let t=V0(n.k,n.pts[0]);t?n.entry=t:delete n.entry}}var We=n=>n==="parking"||n==="bus",_i=n=>n.spaces||12,Al=n=>n*.0985+.3,Cl=n=>n.k==="parking"?_i(n)*2:24;function H0(n){let t=Ut(n,Bi);for(let e of v.works){if(e.closed||e.k!=="street"&&e.k!=="bridge")continue;let i=Ut(n,e.pts);i.d<t.d&&(t={...i,street:{work:e}})}return t}function Qn(n,t=!1,e=Sr){let i=Ut(n,Bi);i.i++;for(let s of e){if(!t&&s.work.k==="bridge")continue;let r=Ut(n,s.pts);r.d<i.d&&(i={...r,street:s})}return i}function Fo(n,t,e,i){xn(n)&&(n=D("deckSize").value);let s=n==="parking"?Al(i):n==="bus"?1.14:n==="center"?1.24:n==="lodge"?.61:n==="tap"?.24:.4,r=s/2+.025,o=We(n)||n==="center"?.52:s*.425,a=We(n)||n==="center"?.52:s*.47+.038,l={pts:[t],turn:e},[h,c]=t,u=[[h-r,c-o],[h+r,c+a]].map(f=>Gn(l,f)),d=f=>u.map(p=>p[f]*nt);return[Math.floor(Math.min(...d(0))+1e-7),Math.ceil(Math.max(...d(0))-1e-7),Math.floor(Math.min(...d(1))+1e-7),Math.ceil(Math.max(...d(1))-1e-7)]}var Tr=n=>n.rect||Fo(n.k,n.pts[0],n.turn,_i(n)),Nd=([n,t,e,i],[s,r,o,a])=>n<r&&t>s&&e<a&&i>o;function G0(n,t){let[e,i,s,r]=Tr(n),[o,a,l,h]=Fo(X,[0,0],Ue,+D("lotSize").value),[c,u]=Do(n.pts[0]);return[[(e-a)/nt,u],[(i-o)/nt,u],[c,(s-h)/nt],[c,(r-l)/nt]][t]}var os=null;function uf(n){if(xn(X))return null;let[t,e,i,s]=Fo(X,n,Ue,+D("lotSize").value);for(let r of v.works)if(se(r.k)){let[o,a,l,h]=Tr(r),c=i<h&&s>l&&e===o?0:i<h&&s>l&&t===a?1:t<a&&e>o&&s===l?2:t<a&&e>o&&i===h?3:-1;if(c>=0)return{anchor:r,side:c}}return null}function df(n){if(!(!hn(X)||!ps())){if(xt.length&&!os&&(os=uf(xt[0])),Ue=n,kl="",xt.length&&!os&&(xt=[ff(xt[0])]),xt.length&&os){let{anchor:t,side:e}=os,i=G0(t,e);i[e<2?1:0]=xt[0][e<2?1:0],xt=[i]}tn(),os&&xt.length&&ei(X,xt[0]).reason&&Zt("\u539F\u5074\u7121\u6CD5\u8CBC\u9F4A\u65BD\u5DE5\uFF0C\u8ACB\u6539\u8B8A\u65B9\u5411\u6216\u91CD\u65B0\u9078\u4F4D")}}function ff(n){if(!se(X))return n;let t=mn(...n);if(!t)return n;let[e,i,s,r]=t.rect,[o,a,l,h]=Fo(X,[0,0],Ue,+D("lotSize").value);return a-o>i-e||h-l>r-s?n:[ze(Math.round(n[0]*nt),e-o,i-a)/nt,ze(Math.round(n[1]*nt),s-l,r-h)/nt]}function W0(n){if(xn(X))return n;if(mn(...n))return ff(n);let t=v.works.find(i=>se(i.k)&&Nd(Tr(i),Fo(X,n,Ue,+D("lotSize").value)));return t&&[0,1,2,3].map(i=>G0(t,i)).sort((i,s)=>Tt(i,n)-Tt(s,n)).find(i=>!ei(X,i).reason)||n}var X0=.03;function q0(n,t,e){return{k:"flat",pts:[n],level:t.lowest,r:.12,pad:t.rect,cost:e}}var pS=.35;function mS(n,t){let e=0;for(let i=0;i<n.length-t;i++){if((i+1)%t===0)continue;let s=n[i],r=n[i+1],o=n[i+t],a=n[i+t+1];e=Math.max(e,Math.hypot(r-s,o-s),Math.hypot(a-o,a-r))}return e*nt}function pf(n){return(n*100).toFixed(1)+"%"}function ei(n,t){let[e,i,s,r]=Fo(n,t,n===X?Ue:0,+D("lotSize").value),o=[[e,s],[i,s],[i,r],[e,r]].map(([M,P])=>[M/nt,P/nt]),a=[];for(let M=e;M<=i;M++)for(let P=s;P<=r;P++)a.push([M/nt,P/nt]);let l=[e,i,s,r],h=xn(n),c=!h&&Ei.find(M=>o.every(P=>Fs(M,...P))),u=!c&&Ei.some(M=>Nd(l,M.rect)),d=a.map(M=>h?Math.max(vo(...M),vo(...M,$n.attributes.position)):c?c.level:vo(...M)),f=v.works.filter(M=>se(M.k)&&!mn(...M.pts[0])).map(Tr).filter(([M,P,V,O])=>M<=i&&P>=e&&V<=r&&O>=s),p=a.filter(([M,P])=>f.some(([V,O,G,j])=>M*nt>=V-1e-6&&M*nt<=O+1e-6&&P*nt>=G-1e-6&&P*nt<=j+1e-6)).map(M=>vo(...M)),x=n==="slab",g=x?mS(d,r-s+1):0,m=h?Math.max(...d)+(x?.032:.095):c?c.level:p.length?p[0]:Math.min(...d),_=Math.max(...d)-Math.min(...d),b=(i-e)*(r-s)/(nt*nt),y=Math.ceil(h?b*(Lt[n][1]+_*(x?1800:650)):820*b+_*1200),C={get q(){return V0(n,t)}},S=v.works.filter(M=>M.k==="cable").map(M=>o0(M,n,o,m)).find(Boolean),A="";a.some(M=>zn(...M)>Mi-.24)?A="\u57FA\u5730\u8D85\u51FA\u5730\u5716\u908A\u754C":a.some(M=>In(...M,.075)>0)?A="\u57FA\u5730\u78B0\u5230\u5929\u7136\u6C34\u57DF\uFF0C\u8ACB\u5F80\u5CB8\u4E0A\u79FB":hS(o)?A="\u57FA\u5730\u8207\u8DEF\u9762\u91CD\u758A\uFF0C\u8ACB\u5F80\u8DEF\u65C1\u79FB":v.works.some(M=>se(M.k)&&Nd([e,i,s,r],Tr(M)))?A="\u5730\u57FA\u8207\u5176\u4ED6\u5EFA\u7BC9\u91CD\u758A":u?A=h?"\u5E73\u53F0\u7BC4\u570D\u91CD\u758A\uFF0C\u8ACB\u79FB\u81F3\u908A\u7DE3\u76F8\u63A5\u8655":"\u8ACB\u5C07\u6574\u500B\u57FA\u5730\u653E\u5728\u5E73\u53F0\u5167\uFF0C\u6216\u79FB\u81F3\u5E73\u53F0\u5916":h&&v.works.some(M=>M.entry&&Si([M.entry,M.pts[0]],o,.06))?A="\u8ACB\u907F\u958B\u5EFA\u7BC9\u51FA\u5165\u53E3":!h&&!c&&p.some(M=>Math.abs(M-m)>1e-5)?A="\u76F8\u9130\u57FA\u5730\u9AD8\u5EA6\u4E0D\u540C\uFF0C\u8ACB\u6539\u9078\u53E6\u4E00\u5074":S?A=S:v.works.some(M=>Fe(M.k)&&M.k!=="cable"&&Si(M.pts,o,ds(M)))?A="\u57FA\u5730\u8207\u6B65\u9053\u91CD\u758A\uFF0C\u8ACB\u5F80\u8DEF\u65C1\u79FB":v.works.some(M=>M.k==="river"&&Si(M.pts,o,ds(M)))?A="\u57FA\u5730\u78B0\u5230\u4EBA\u5DE5\u6CB3\u9053\uFF0C\u8ACB\u5F80\u5CB8\u4E0A\u79FB":We(n)&&Qn(t).d>1.85?A="\u8ACB\u9760\u8FD1\u99AC\u8DEF\uFF0C\u6216\u5148\u7528\u300C\u92EA\u8A2D \u2192 \u99AC\u8DEF\u300D\u5EF6\u4F38\u9053\u8DEF":We(n)&&v.works.some(M=>se(M.k)&&Ut(M.pts[0],[t,Qn(t).q]).d<(M.r||.32)+.08)?A="\u51FA\u5165\u53E3\u53D7\u963B\uFF0C\u8ACB\u79FB\u81F3\u9053\u8DEF\u65C1\u7A7A\u5730":We(n)&&un([t,Qn(t).q]).some(M=>Ai([M.x,M.z]))?A="\u8ECA\u9053\u7121\u6CD5\u8DE8\u6C34":x&&g>pS+1e-6?A="\u6700\u5927\u5761\u5EA6 "+pf(g)+"\uFF0C\u8D85\u904E 35%\uFF0C\u8ACB\u6539\u7528\u6728\u9020\u5E73\u53F0":!h&&_>.32&&(A="\u5761\u9762\u843D\u5DEE\u904E\u5927\uFF0C\u8ACB\u5148\u5206\u5340\u6574\u5730");let I=h||c||_<1e-5,T=!I&&!A&&_<=X0+1e-6;return{x0:e,x1:i,z0:s,z1:r,corners:o,samples:a,lowest:m,adjacent:!!p.length,delta:_,reason:A,cost:y,center:C,rect:l,deck:h,grade:g,support:c,autoLevel:T,ready:!!I||T}}function Rl(n){let t=[];for(let e=0;e<4;e++){let i=n.corners[e],s=n.corners[(e+1)%4];t.push(...un([i,s]).map(r=>(n.deck||n.support||n.autoLevel?r.y=n.lowest:n.rect&&(r.y=vo(r.x,r.z)),r.add(new et(0,.052,0)))))}return t}D("rotateSite").onclick=()=>{if(ps())if(fs(X)){Ue=(Ue+1)%8,xt.length&&Hl.set(xt.at(-1),Ue);let n=Vs;tn(),n&&(Vs=n,eg(n))}else hn(X)&&df((Ue+1)%4)};window.addEventListener("keydown",n=>{Ci&&(hn(X)||fs(X))&&n.code==="KeyR"&&!n.repeat&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&!n.isComposing&&!n.target.matches?.("input,select,textarea")&&(n.preventDefault(),D("rotateSite").click())});D("levelSite").onclick=()=>{if(!ps()||!hn(X)||!xt.length)return;let n=xt[0],t=ei(X,n);if(t.reason||t.ready||v.cash<t.cost)return;let e=t.cost+Sa.cost;e>v.cash&&!confirm("\u6574\u5730\u8207\u5EFA\u7BC9\u5408\u8A08 "+jt(e)+"\uFF0C\u5C1A\u7F3A "+jt(e-v.cash)+"\u3002\u8981\u5148\u652F\u4ED8 "+jt(t.cost)+" \u53EA\u6574\u5E73\u57FA\u5730\u55CE\uFF1F")||(v.works.push(q0(n,t,t.cost)),v.spent+=t.cost,v.cash-=t.cost,Il(),tn(),Ti(),bn(),ot||Zt("\u57FA\u5730\u5DF2\u6574\u5E73\uFF0C\u8ACB\u78BA\u8A8D\u5EFA\u7BC9\u65BD\u5DE5\u3002"))};function mf(n,t){let e=n.pts[0];return t.d<=1.85&&!un([e,t.q]).some(i=>Ai([i.x,i.z]))&&!v.works.some(i=>i!==n&&se(i.k)&&Ut(i.pts[0],[e,t.q]).d<(i.r||.32)+.08)}function gS(n){if(!Sr.some(e=>e.work===n))return"";let t=Zl(n);if(Sr.some(e=>e.work!==n&&!t.some(i=>i.work===e.work)))return"\u6B64\u64CD\u4F5C\u6703\u4F7F\u5176\u4ED6\u99AC\u8DEF\u6216\u6A4B\u6881\u5931\u806F\uFF0C\u8ACB\u5148\u63A5\u901A\u66FF\u4EE3\u8DEF\u7DDA";for(let e of v.works)if(We(e.k)){let i=e.pts[0],s=Qn(i),r=Qn(i,!1,t);if(s.street?.work!==n)continue;if(Rn(e)&&!mf(e,r))return"\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u7AD9\u6C92\u6709\u5176\u4ED6\u53EF\u7528\u8ECA\u9053\uFF0C\u8ACB\u5148\u63A5\u901A\u66FF\u4EE3\u8DEF\u7DDA"}return""}function Y0(n){if(v.phase!=="open")return"";let t=s=>n.has(v.works[s]);if(v.people.some(s=>!s.finished&&(s.visit&&t(s.visit.id)||s.trip?.some(r=>t(r.id)))))return"\u65C5\u5BA2\u6B63\u5728\u4F7F\u7528\u9019\u6BB5\u884C\u7A0B\u6216\u8A2D\u65BD\uFF0C\u8ACB\u7B49\u5019\u8FD4\u7A0B\u6216\u6539\u9078\u5176\u4ED6\u4F4D\u7F6E\u3002";let e=n.size===1?n.values().next().value:null;if(!e||!We(e.k)&&e.k!=="street"&&e.k!=="bridge")return"";let i=We(e.k)?null:Zl(e);for(let s of v.rides||[]){if(s.cancelled||s.end<=Wi()&&!v.people.some(o=>!o.finished&&o.ride===s.key))continue;let r=v.works[s.site];if(r===e||i&&r&&Rn(r)&&!mf(r,Qn(r.pts[0],!1,i)))return"\u63A5\u99C1\u73ED\u6B21\u4ECD\u9700\u4F7F\u7528\u9019\u5EA7\u8A2D\u65BD\u6216\u8ECA\u9053\uFF0C\u8ACB\u7B49\u5019\u63A5\u99C1\u7D50\u675F\u6216\u5148\u63A5\u901A\u66FF\u4EE3\u9053\u8DEF\u3002"}return""}function Fm(n){if(v.phase==="open"){let t=new Map(n.map((i,s)=>[i,s])),e=i=>t.get(v.works[i]);for(let i of v.people){if(i.finished)delete i.trip,delete i.visit;else{for(let s of i.trip||[])s.id=e(s.id);i.visit&&(i.visit.id=e(i.visit.id))}i.bed!=null&&(i.bed=e(i.bed)),i.used=(i.used||[]).map(e).filter(s=>s!=null)}v.rides=(v.rides||[]).filter(i=>e(i.site)!=null);for(let i of v.rides)i.site=e(i.site)}v.works=n}function xS(n){return!n||!hn(n.k)&&!Oe(n.k)?"\u8ACB\u9EDE\u9078\u5EFA\u7BC9\u6216\u8DEF\u7DDA":n.k==="center"?"\u904A\u5BA2\u4E2D\u5FC3\u662F\u767B\u5C71\u53E3\uFF0C\u7121\u6CD5\u62C6\u9664":xn(n.k)&&v.works.some(t=>se(t.k)&&Fs(n,...t.pts[0])||Oe(t.k)&&t.pts.some(e=>Fs(n,...e)))?"\u5E73\u53F0\u4E0A\u4ECD\u6709\u5EFA\u7BC9\u6216\u8DEF\u7DDA\uFF0C\u8ACB\u5148\u79FB\u9664\u4E0A\u65B9\u5DE5\u7A0B":Y0(new Set([n]))}function _S(n){let t=[];for(let e of v.works)if(Oe(e.k)&&e.k==="cable"==(n.k==="cable"))for(let i=1;i<e.pts.length;i++)t.push([e.pts[i-1],e.pts[i]]);if(n.k==="street")for(let e=1;e<Bi.length;e++)t.push([Bi[e-1],Bi[e]]);for(let e=1;e<n.pts.length;e++){let i=n.pts[e-1],s=n.pts[e],r=Tt(i,s);if(r<.001)return!0;let o=(s[0]-i[0])/r,a=(s[1]-i[1])/r,l=c=>Math.abs((c[0]-i[0])*a-(c[1]-i[1])*o),h=c=>(c[0]-i[0])*o+(c[1]-i[1])*a;for(let[c,u]of t){if(l(c)>.001||l(u)>.001)continue;let d=h(c),f=h(u);if(Math.min(r,Math.max(d,f))-Math.max(0,Math.min(d,f))>.001)return!0}t.push([i,s])}return!1}function Aa(n){let[t,e,i,s]=Tr(n);return[[t,i],[e,i],[e,s],[t,s]].map(r=>r.map(o=>o/nt))}function vS(n,t){let e=t.k==="center"?en:Hs(t),i=Aa(t),s=n.pts;for(let r=1;r<s.length;r++){let o=s[r-1],a=s[r];if(!Si([o,a],i,ds(n)))continue;let l=r===1&&Tt(o,e)<.001?a:r===s.length-1&&Tt(a,e)<.001?o:null;if(!l||We(t.k)||t.k==="center"&&l[1]>en[1]+.001||t.k!=="center"&&Gn(t,l,!0)[1]<e[1]-.001||Si([l,l],i,ds(n)))return!0}return!1}function gf(){let n=X,t=xt,e=+D("size").value/10,i=+D("depth").value/1e3,s={k:n,pts:t,cost:Lt[n][1]},r=Lt[n][2];if(ot="",n==="demolish"){let c=t.length&&v.works[yn];return ot=xS(c),c&&(r=Lt[c.k][0]+(Oe(c.k)?" \xB7 \u6574\u689D "+Hn(c).km.toFixed(2)+" km":" \xB7 1 \u5EA7")+"<br>\u53EA\u62C6\u9664\u9078\u53D6\u7684\u5DE5\u7A0B\uFF0C\u4E0D\u9000\u8CBB\u3002\u4FDD\u7559\u5730\u5F62\u53CA\u5176\u4ED6\u5DE5\u7A0B\uFF0C\u65B7\u8DEF\u7684\u8A2D\u65BD\u5C07\u66AB\u505C\u670D\u52D9\u3002"),{o:s,message:r}}if(n==="parking"&&(s.spaces=+D("lotSize").value,s.cost=s.spaces*600),n==="path"&&(s.paving=Sl),n==="plant"&&t.length){Object.assign(s,dS(t));let c=s.items.length+s.removed.length;if(r=Bs[Mn()][0]+"\u3000"+c+" \u682A",Mn()==="erase"&&c){let u=s.removed.filter(d=>d.key).length;r+="<br>\u539F\u751F "+u+" \u682A \xB7 \u81EA\u7A2E "+(c-u)+" \u682A\uFF0C\u78BA\u8A8D\u5F8C\u6C38\u4E45\u79FB\u9664"}return c?s.cost>v.cash&&(ot="\u8CC7\u91D1\u4E0D\u8DB3"):ot=Mn()==="erase"?"\u7BC4\u570D\u5167\u6C92\u6709\u53EF\u79FB\u9664\u7684\u690D\u88AB":"\u8ACB\u907F\u958B\u6C34\u57DF\u3001\u9661\u5761\u3001\u9053\u8DEF\u6216\u5DF2\u7A2E\u690D\u5340",{o:s,message:r}}if(!t.length)return ot="\u8ACB\u5148\u9EDE\u9078\u4F4D\u7F6E",n==="plant"&&(r=Bs[Mn()][0]+"\u3000"+jt(Bs[Mn()][1])+"\uFF0F\u682A \xB7 \u9EDE\u9078\u5730\u9762"),We(n)?r=jt(s.cost)+" \xB7 \u6BCF\u65E5\u6700\u591A "+Cl(s)+" \u4EBA<br>\u9EDE\u9078\u99AC\u8DEF\u6216\u806F\u5916\u9053\u8DEF\u65C1\u7A7A\u5730"+(n==="bus"?" \xB7 4 \u73ED \xD7 6 \u4EBA":" \xB7 \u6BCF\u683C 2 \u4EBA"):se(n)&&(r="\u6BCF\u683C 100 m \xB7 \u53EF\u5148\u84CB\u518D\u63A5\u6B65\u9053<br>\u7DA0\u9EDE\u53EF\u84CB\uFF0C\u843D\u5DEE "+X0*1e3+" m \u5167\u514D\u8CBB\u6574\u5E73\u3002\u9EC3\u9EDE\u5148\u6574\u5E73\uFF0C\u7D05\u9EDE\u4E0D\u53EF\u7528\u3002"),{o:s,message:r};Qd(s);let{path:o,km:a,rise:l,grade:h}=Hn(s);if(La(n)){if(Object.assign(s,{r:e,depth:i,level:It(...t[0])}),n==="flat"){delete s.r,delete s.depth;let{skipped:u,selected:d}=Ab(s);if(r=d?"\u8ABF\u6574 "+s.cells.length+" \u500B\u683C\u9EDE\u3000\u6700\u4F4E\u9AD8\u5EA6 "+Math.round(s.level*1e3)+" m":"\u9078\u5340\u5167\u6C92\u6709\u53EF\u65BD\u5DE5\u7684\u683C\u9EDE",u&&(r+="<br>\u5DF2\u7565\u904E "+u+" \u500B\u53D7\u4FDD\u8B77\u5730\u5F62\u9EDE"),s.trim&&(r+='<br><b class="cutWarning">\u7D05\u8272\u6B65\u9053\u5C07\u79FB\u9664 '+Math.round(s.trim.km*1e3)+" m\uFF0C\u53EF\u80FD\u4E2D\u65B7\u901A\u884C</b>"),s.trim&&v.phase==="open"){let f=new Set(s.trim.after);ot=Y0(new Set(v.works.filter(p=>!f.has(p))))}return!s.cells.length&&!s.trim?ot=d?"\u6B64\u8655\u5DF2\u5E73\u6574":"\u6C92\u6709\u53EF\u6574\u5E73\u7684\u5340\u57DF\uFF0C\u8ACB\u79FB\u81F3\u7A7A\u5730":s.cost>v.cash&&(ot="\u8CC7\u91D1\u4E0D\u8DB3"),{o:s,message:r}}if(n==="cut"||n==="fill")return delete s.r,delete s.level,{o:s,message:Cb(s)};if(n==="river"&&t.length<2)return ot="\u8ACB\u9078\u6CB3\u9053\u7D42\u9EDE",{o:s,message:"\u8D77\u9EDE \xB7 "+(bl(t[0],0)?.name||"\u5730\u9762")};let c=o.map(u=>[u.x,u.z]);c.some(u=>mr(u)<e+.26)?ot="\u8ACB\u907F\u958B\u99AC\u8DEF\u8207\u806F\u5916\u9053\u8DEF":c.some(u=>zn(...u)>Mi-e-.25)?ot="\u5DE5\u7A0B\u8D85\u51FA\u5730\u57FA\u7BC4\u570D":c.some(u=>v.works.some(d=>d.k!=="bridge"&&(Fe(d.k)||se(d.k))&&ks(u,d)<e+(d.r||.13)))&&(ot="\u8ACB\u907F\u958B\u6B65\u9053\u3001\u7E9C\u8ECA\u7AD9\u8207\u5EFA\u7BC9"),!ot&&Ei.some(u=>Si(t,Aa(u),e))&&(ot="\u8ACB\u907F\u958B\u5E73\u53F0"),ot||(ot=Ub(s,o)),s.cost=Math.round(Lt[n][1]*Math.max(.1,a)*2*e*i/.08),r="\u6CB3\u9053 "+a.toFixed(2)+" km<br>"+t.map(u=>bl(u,0)?.name||"\u5730\u9762").join(" \u2192 ")}else if(n==="street")s.r=.35,s.cost=Math.ceil(a*Lt.street[1]),r=t.length===1?"\u5DF2\u63A5\u4E0A\u9053\u8DEF\uFF0C\u8ACB\u9EDE\u9078\u4E0B\u4E00\u9EDE\u3002":"\u99AC\u8DEF "+a.toFixed(2)+" km \xB7 \u6700\u5927\u5761\u5EA6 "+Math.round(h*100)+"%<br>\u53EF\u7E7C\u7E8C\u9078\u9EDE\uFF0C\u6216\u78BA\u8A8D\u65BD\u5DE5\u5F8C\u5728\u8DEF\u65C1\u8208\u5EFA\u4EA4\u901A\u8A2D\u65BD\u3002",H0(t[0]).d>.001&&!v.works.some(c=>Fe(c.k)&&c.k!=="cable"&&!c.closed&&Ut(t[0],c.pts).d<.001)?ot="\u8ACB\u5F9E\u65E2\u6709\u9053\u8DEF\u6216\u6A4B\u6881\u958B\u59CB":t.length<2?ot="\u8ACB\u9EDE\u4E0B\u4E00\u9EDE":h>Lt.street[3]?ot="\u99AC\u8DEF\u5761\u5EA6\u8D85\u904E 48%\uFF0C\u8ACB\u7E5E\u5761":o.some(c=>zn(c.x,c.z)>Mi-.3)?ot="\u99AC\u8DEF\u8D85\u51FA\u5730\u5716\u908A\u754C":o.some(c=>Dd(c,s,.25))?ot="\u8DE8\u6C34\u8ACB\u6539\u7528\u6A4B\u6881\uFF0C\u99AC\u8DEF\u53EA\u80FD\u5728\u6A4B\u982D\u77ED\u8DDD\u96E2\u63A5\u5761":t.slice(1).some((c,u)=>un([t[u],c]).every(d=>mr([d.x,d.z])<.08))?ot="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5":v.works.some(c=>se(c.k)&&o.some(u=>{let[d,f]=c.pts[0];if(We(c.k)||c.k==="center"){let p=c.k==="parking"?Al(_i(c))/2:c.k==="bus"?.57:.62,[x,g]=Gn(c,[u.x,u.z],!0);return Math.abs(x-d)<p+.25&&Math.abs(g-f)<.76}return Tt([u.x,u.z],c.pts[0])<(c.r||.32)+.24}))?ot="\u99AC\u8DEF\u8ACB\u7E5E\u958B\u5EFA\u7BC9\u8207\u505C\u8ECA\u5834":v.works.some(c=>Fe(c.k)&&o.some(u=>ks([u.x,u.z],c)<.25+ds(c)&&!aS(t,c.pts,u,.25+ds(c))))&&(ot="\u99AC\u8DEF\u8ACB\u907F\u958B\u6B65\u9053\u8207\u7E9C\u8ECA\u7AD9");else if(Fe(n)){if(t.length<2)ot=n==="cable"?"\u8ACB\u9EDE\u9078\u7E9C\u8ECA\u7D42\u7AD9":"\u8ACB\u9EDE\u4E0B\u4E00\u9EDE";else if(n==="cable"){if(t.length!==2||Tt(...t)<.36?ot="\u8ACB\u9078\u64C7\u76F8\u8DDD\u81F3\u5C11 360 m \u7684\u5169\u7AD9":t.some(Ai)?ot="\u7E9C\u8ECA\u7AD9\u9808\u4F4D\u65BC\u4E7E\u5730":o.some(a0)?ot="\u8ECA\u5EC2\u6DE8\u7A7A\u4E0D\u8DB3\uFF0C\u8ACB\u6539\u9078\u8D77\u8A16\u9EDE":t.some(c=>v.works.some(u=>se(u.k)&&Tt(c,u.pts[0])<(u.r||.32)+.17&&!(u.k==="center"&&Tt(c,en)<.01)))&&(ot="\u7E9C\u8ECA\u7AD9\u8ACB\u907F\u958B\u5EFA\u7BC9\u7269"),!ot)for(let c of v.works){if(hn(c.k)){if(c.k==="center"&&t.some(u=>Tt(u,en)<.001))continue;ot=o0(s,c.k,Aa(c),It(...c.pts[0]))}else Oe(c.k)&&c.k!=="cable"&&Im(s,c,Va(c))&&(ot="\u7E9C\u8ECA\u8207\u65E2\u6709\u8DEF\u7DDA\u6DE8\u7A7A\u4E0D\u8DB3");if(ot)break}}else n==="bridge"?t.some((c,u)=>Ai(c)&&s.deck?.[u]==null)?ot="\u8ACB\u9078\u64C7\u4E7E\u5730\u6216\u65E2\u6709\u6A4B\u9762":h0(s)?ot="\u6A4B\u9762\u9AD8\u4F4E\u5DEE\u904E\u5927\uFF0C\u8ACB\u62C9\u9577\u63A5\u5761\u8DDD\u96E2":o.some(c=>jd(s,c))?ot="\u6A4B\u9762\u78B0\u5230\u5C71\u5761\uFF0C\u8ACB\u6539\u9078\u6A4B\u53F0":o.some(c=>c.y<In(c.x,c.z)+.02)&&(ot="\u6A4B\u9762\u4F4E\u65BC\u6E56\u9762"):o.some(c=>Dd(c,s))&&(ot="\u8DE8\u6C34\u8ACB\u6539\u7528\u6A4B\u6881");if(!ot&&h>Lt[n][3]&&(ot="\u904E\u9661\uFF0C\u4E0A\u9650 "+Math.round(Lt[n][3]*100)+"%\uFF0C\u8ACB\u7E5E\u5761\u6216\u63DB\u5DE5\u6CD5"),s.cost=Math.ceil(a*(n==="path"?Xl[Sl][1]:Lt[n][1])+l*550),r=t.length+" \u9EDE \xB7 "+a.toFixed(2)+" km\u3000\u722C\u5347 "+Math.round(l*1e3)+" m<br>\u6700\u5927\u5761\u5EA6 "+Math.round(h*100)+"%",s.landings&&(r+="<br>"+s.landings.map((c,u)=>c?u?"\u7D42\u9EDE":"\u8D77\u9EDE":"").filter(Boolean).join("\u3001")+"\u5DF2\u81EA\u52D5\u929C\u63A5\u6B65\u9053"),n==="cable"&&(s.cost=t.length===2?3e3+Math.ceil(a*Lt[n][1]):0,r=t.length===1?"\u8D77\u7AD9\u5DF2\u9078\u5B9A\uFF0C\u8ACB\u9EDE\u9078\u7D42\u7AD9\u3002":"\u8D77\u7AD9 \u2192 \u7D42\u7AD9 \xB7 "+a.toFixed(2)+" km<br>\u5169\u7AD9\u53EF\u929C\u63A5\u6B65\u9053\uFF0C\u6CBF\u7DDA\u4E0D\u505C\u9760\u3002"),o.length>1){let c=Math.min(...o.map(d=>d.y)),u=Math.max(...o.map(d=>d.y));r+='<svg viewBox="0 0 220 46"><polyline fill="none" stroke="#fada8d" stroke-width="2" points="'+o.map((d,f)=>[f*220/(o.length-1),43-40*(d.y-c)/Math.max(.03,u-c)].join(",")).join(" ")+'"/></svg>'}}else if(xn(n)){let c=ei(n,t[0]);Object.assign(s,{rect:c.rect,level:c.lowest,cost:c.cost,turn:Ue}),ot=c.reason,r=c.x1-c.x0+" \xD7 "+(c.z1-c.z0)+" \u683C \xB7 \u9AD8\u4F4E\u5DEE "+Math.round(c.delta*1e3)+" m<br>"+(n==="slab"?"\u6700\u5927\u5761\u5EA6 "+pf(c.grade)+"\uFF08\u4E0A\u9650 35%\uFF09":"\u67B6\u9AD8\u4FDD\u7559\u539F\u5761\u9762")+" \xB7 \u53F0\u4E0A\u5EFA\u7BC9\u514D\u6574\u5730"}else if(se(n)){s.turn=Ue;let c=ei(n,t[0]);if(r=(c.adjacent?"\u7DCA\u9130\u64F4\u5EFA \xB7 ":"")+(c.x1-c.x0)+" \xD7 "+(c.z1-c.z0)+" \u683C \xB7 \u9AD8\u4F4E\u5DEE "+(c.delta*1e3).toFixed(1)+" m\u3000"+(c.autoLevel?"\u65BD\u5DE5\u6642\u514D\u8CBB\u6574\u5E73":c.ready?"\u5DF2\u5E73\u6574":"\u672A\u6574\u5E73"),c.support&&(r+="<br>"+Lt[c.support.k][0]+" \xB7 \u514D\u6574\u5730"),ot=c.reason||(c.ready?"":"\u8ACB\u5148\u6574\u5E73\u57FA\u5730\uFF0C\u518D\u78BA\u8A8D\u5EFA\u7BC9\u65BD\u5DE5\u3002"),s.r=n==="lodge"?.45:n==="tap"?.23:.34,We(n)?(s.r=Math.hypot(n==="parking"?Al(s.spaces)/2:.57,.52),r+="<br>\u6BCF\u65E5\u6700\u591A\u63A5\u9001 "+Cl(s)+" \u4EBA"):c.center.q?s.entry=c.center.q:r+="<br>\u53EF\u5148\u84CB\uFF0C\u63A5\u901A\u6B65\u9053\u5F8C\u958B\u59CB\u670D\u52D9",!c.reason&&!c.ready){let u=c.cost+s.cost;r+="<br>\u6574\u5730 "+jt(c.cost)+" \uFF0B \u5EFA\u7BC9 "+jt(s.cost)+" \uFF1D "+jt(u),u>v.cash&&(r+='<br><b class="cutWarning">\u5C1A\u7F3A '+jt(u-v.cash)+"\uFF0C\u6574\u5730\u5F8C\u7121\u6CD5\u7ACB\u5373\u5EFA\u9020</b>")}n==="shop"&&(s.stock=20)}else if(n==="close"){let c=v.works[yn];!c||!Oe(c.k)?ot="\u8ACB\u9078\u64C7\u8DEF\u7DDA":(r=(c.closed?"\u91CD\u65B0\u958B\u653E":"\u5C01\u9589")+Lt[c.k][0],!c.closed&&(c.k==="bridge"||c.k==="street")&&(ot=gS(c)),!c.closed&&v.people.some(u=>!u.finished&&u.trip?.some(d=>d.id===yn))&&(ot="\u4ECD\u6709\u65C5\u5BA2\u4F7F\u7528\u6B64\u884C\u7A0B\uFF0C\u8ACB\u5F85\u5176\u8FD4\u7A0B"))}if((Fe(n)||n==="river")&&o.some(c=>zn(c.x,c.z)>Mi-.15)&&(ot="\u9078\u7DDA\u8D85\u51FA\u5730\u57FA\u908A\u754C"),Oe(n)&&n!=="cable"&&Ei.some(c=>t.slice(1).some((u,d)=>!Fs(c,...u)&&!Fs(c,...t[d])&&Si([t[d],u],Aa(c),.001)))&&(ot="\u8DEF\u7DDA\u7D93\u904E\u5E73\u53F0\uFF0C\u8ACB\u5728\u53F0\u9762\u52A0\u8A2D\u63A5\u9EDE"),!ot&&Oe(n)&&n!=="cable"&&v.works.some(c=>c.k==="cable"&&Im(c,s,o))&&(ot="\u8ACB\u907F\u958B\u7E9C\u8ECA\u7AD9\u6216\u4FDD\u7559\u8ECA\u5EC2\u4E0B\u65B9\u6DE8\u7A7A"),Oe(n)&&t.length>1&&_S(s)&&(ot="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5\u6216\u539F\u8DEF\u6298\u8FD4"),Fe(n)&&n!=="cable"&&v.works.some(c=>se(c.k)&&vS(s,c))&&(ot="\u8ACB\u7E5E\u958B\u5EFA\u7BC9\u57FA\u5730\uFF0C\u50C5\u53EF\u5728\u8D77\u9EDE\u6216\u7D42\u9EDE\u63A5\u4E0A\u5165\u53E3"),Fe(n)&&(n==="cable"?[o[0],o.at(-1)]:o).some(c=>mr([c.x,c.z])<.28&&(n==="cable"||!t.some(u=>mr(u)<.001&&Tt(u,[c.x,c.z])<.65)))&&(ot="\u8ACB\u907F\u958B\u99AC\u8DEF\u8207\u806F\u5916\u9053\u8DEF"),!ot&&(Oe(n)||hn(n)||n==="river")){let c=v.garden.filter(u=>xn(n)?Fs(s,...u.p):ks(u.p,s)<(s.r||.17)+.095||n==="cable"&&hf(s,u.p,u.kind));c.length&&(r+="<br>\u65BD\u5DE5\u6703\u79FB\u9664 "+c.length+" \u682A\u690D\u7269")}return n==="street"&&!ot&&!Zl(null,s).some(c=>c.work===s)&&(r+="<br>\u5F85\u63A5\u901A\u806F\u5916\u9053\u8DEF\uFF0C\u624D\u80FD\u8A2D\u7F6E\u505C\u8ECA\u4F4D\u8207\u516C\u8ECA\u63A5\u99C1\u3002"),n==="street"&&t.length>1&&v.works.some(c=>Fe(c.k)&&o.every(u=>ks([u.x,u.z],c)<.01))&&(ot="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5"),!ot&&s.cost>v.cash&&s.cost>0&&(ot="\u8CC7\u91D1\u4E0D\u8DB3"),{o:s,message:r}}function Zt(n){n&&D("drawer").hidden&&Oo(!1),D("notice").textContent=n}function tn(){D("levelSite").hidden=!0,Cr.hidden=!0;let n=fs(X),t=n?45:90;D("rotateSite").hidden=!hn(X)&&!n;let e=xn(X)?"\u65CB\u8F49\u5E73\u53F0":n?"\u65CB\u8F49\u9078\u5340":"\u65CB\u8F49\u5EFA\u7BC9";if(D("rotationHint").hidden=D("rotateSite").hidden,D("rotationAction").textContent=e+" "+t+"\xB0",D("rotateSite").textContent="\u21BB "+e+" "+t+"\xB0 \xB7 \u76EE\u524D "+Ue*t+"\xB0",vi(),Vl(De),D("gardenPanel").hidden=X!=="plant",D("radiusText").textContent=+D("spread").value?"\u534A\u5F91 "+ +D("spread").value*100+" m":Mn()==="erase"?"\u55AE\u682A\u79FB\u9664":"\u55AE\u682A\u7A2E\u690D",D("spread").setAttribute("aria-label",Mn()==="erase"?"\u79FB\u9664\u534A\u5F91":"\u7A2E\u690D\u534A\u5F91"),Kl.hidden=!xn(X),$l.hidden=X!=="parking",D("surfaceType").hidden=X!=="path",D("brush").hidden=!La(X),D("edit").hidden=X==="look",D("size").hidden=n,D("sizeText").textContent=n?Lt[X][0]+"\u3000400 \xD7 400 m":"\u534A\u5F91 "+ +D("size").value*100+" m",D("depthText").textContent=(X==="fill"?"\u586B\u9AD8 ":"\u4E0B\u6316 ")+D("depth").value+" m",D("depthText").hidden=D("depth").hidden=X==="flat",X==="look"){D("details").innerHTML=v.phase==="build"?"<b>"+le.name+(le.islands?"\u3000\u65B9\u5F62\u5C71\u57DF 36 \xD7 36 km":"\u3000\u5C71\u57DF\u5BEC\u7D04 35 km")+"</b><br>\u9589\u5712\u65BD\u5DE5\u4E2D\uFF0C\u6642\u9593\u66AB\u505C\u3002\u9078\u64C7\u5DE5\u5177\u5F8C\u9EDE\u9078\u5730\u9762\uFF0C\u78BA\u8A8D\u624D\u6263\u6B3E\u3002":v.phase==="closing"?"\u5DF2\u505C\u6B62\u5165\u5712\uFF0C\u6B63\u5728\u52A0\u901F\u8FD4\u7A0B\u3002\u5168\u54E1\u96E2\u5712\u5F8C\u81EA\u52D5\u7D50\u7B97\u4E26\u958B\u653E\u6574\u4FEE\u3002":"\u9EDE\u9078\u767B\u5C71\u5BA2\u67E5\u770B\u884C\u7A0B\uFF0C\u6216\u9078\u64C7\u5DE5\u5177\u76F4\u63A5\u65BD\u5DE5\u3002";return}let{o:i,message:s}=gf();if(Sa=i,D("details").innerHTML="<b>"+Lt[X][0]+"\u3000"+(xt.length?jt(i.cost):"")+"</b><br>"+s,D("build").disabled=!!ot,D("build").lastChild.textContent=X==="close"&&xt.length?v.works[yn]?.closed?"\u78BA\u8A8D\u91CD\u958B":"\u78BA\u8A8D\u5C01\u9589":X==="demolish"?"\u78BA\u8A8D\u62C6\u9664":i.trim?"\u62C6\u8DEF\u6574\u5E73":"\u78BA\u8A8D\u65BD\u5DE5",Zt(xt.length?ot||(X==="close"?"\u8ACB\u78BA\u8A8D\u8DEF\u7DDA\u6216\u91CD\u65B0\u9078\u53D6\u3002":X==="demolish"?"\u5DF2\u6A19\u793A\u62C6\u9664\u7BC4\u570D\uFF0C\u8ACB\u78BA\u8A8D\u6216\u6E05\u9664\u3002":X==="cable"?"\u8D77\u8A16\u9EDE\u5DF2\u9078\u5B9A\uFF0C\u8ACB\u78BA\u8A8D\u65BD\u5DE5\u6216\u9000\u4E00\u6B65\u3002":matchMedia("(pointer:coarse)").matches?"\u53EF\u7E7C\u7E8C\u8F15\u9EDE\u9078\u4F4D\uFF0C\u6216\u9EDE\u300C\u78BA\u8A8D\u65BD\u5DE5\u300D\u3002":"\u53EF\u7E7C\u7E8C\u9078\u9EDE\uFF0C\u6216\u6309 Enter \u78BA\u8A8D\u65BD\u5DE5\u3002"):""),!!xt.length){if(X==="demolish"){let r=v.works[yn];if(r)for(let o of Me.children){if(o.userData.work!==r||o.userData.vehicle)continue;let a=new qe(o.geometry.clone(),new ki({color:16730421,depthTest:!1,transparent:!0,opacity:.55,side:Ke}));a.position.copy(o.position),a.quaternion.copy(o.quaternion),a.scale.copy(o.scale),a.renderOrder=20,De.add(a)}return}if(fs(X)){Rb(i);return}if(X==="plant"){Ud(i.items,De),Ud(i.removed,De,!0);return}if(hn(X)){let r=ei(X,xt[0]);r.reason&&Q0()&&(Cr.hidden=!1),!r.ready&&!r.reason&&(D("levelSite").hidden=!1,D("levelSite").textContent=(r.adjacent?"\u6574\u5E73\u81F3\u9130\u68DF\u9AD8\u5EA6\u3000":"\u6574\u5E73\u57FA\u5730\u3000")+jt(r.cost),D("levelSite").disabled=r.cost>v.cash,r.cost>v.cash?Zt("\u6574\u5E73\u8CBB\u7528\u8D85\u904E\u9918\u984D"):r.cost+i.cost>v.cash&&Zt("\u9810\u7B97\u4E0D\u8DB3\uFF0C\u50C5\u6574\u5730\u9700\u53E6\u884C\u78BA\u8A8D\u3002")),r.reason||Ad(i,De,r.autoLevel?r.lowest:void 0);let o=new ar(new Qt().setFromPoints(Rl(r)),new rs({depthTest:!1,color:r.reason?16733491:r.ready?2686873:16761413}));o.renderOrder=33,De.add(o);return}X!=="close"&&Ad(i,De);for(let r of xt)xe(De,new lr(ze(ce*.003,.04,.16),8,6),ot?16010048:16766292,Ge(r,.107),!0)}}for(let[n,[t,e]]of Object.entries(Xl)){let i=document.createElement("button");i.id=n,i.textContent=t,i.title=e+" \u5143\uFF0F\u516C\u91CC",i.classList.toggle("active",Sl===n),i.onclick=()=>{Sl=n;for(let s of D("surfaceType").children)s.classList.toggle("active",s===i);tn()},D("surfaceType").append(i)}var Ds=null;function Gs(n){if(!(!ps()&&n!=="look")){if(os=null,n!==X&&(Ue=0),zs=-1,X=n,xt=[],yn=Vi=-1,Zt(""),Ds&&No(n)&&Ei.includes(Ds)){Ue=Ds.turn;let t=ff(Ds.pts[0]);ei(n,t).support&&(xt=[t])}Ds=null,D("look").classList.toggle("active",n==="look");for(let t of D("tools").children){let e="";for(let i of t.querySelectorAll(".toolGrid button")){let s=i.dataset.kind?n==="plant"&&i.dataset.kind===Mn():i.id===n;i.classList.toggle("active",s),i.setAttribute("aria-pressed",String(s)),s&&(e=n==="plant"?Bs[Mn()][0]:Lt[n][0])}t.classList.toggle("selected",!!e),t.querySelector("small").textContent=e}tn()}}for(let[n,t,e,i]of[["terrain","\u5730\u5F62",["cut","fill","flat","river","platform","slab"],"brush"],["trails","\u92EA\u8A2D",["path","stone","ladder","board","bridge","street","close","demolish"],"surfaceType"],["service","\u670D\u52D9",["hut","shop","tap","toilet","lodge","cable","parking","bus"]],["plants","\u7A2E\u690D",Object.keys(Bs),"gardenPanel"]]){let s=document.createElement("details"),r=document.createElement("summary");s.className="toolCard",s.open=n==="trails",s.id=n+"Card",r.id=(n==="plants"?"plant":e[0])+"Heading";let o=document.createElement("img");o.src="./images/card-"+n+".png",o.alt="";let a=document.createElement("span");a.textContent=t,r.append(o,a,document.createElement("small"));let l=document.createElement("div");l.className="toolGrid",s.append(r,l),D("tools").append(s),i&&s.append(D(i));for(let h of e){let c=document.createElement("button");if(n==="plants"){c.id=h==="broad"?"plant":h,c.dataset.kind=h;let[u,d]=Bs[h];c.title=u+"\u3000"+jt(d)+"\uFF0F\u682A",c.setAttribute("aria-label",c.title);let f=document.createElement("span"),p=document.createElement("small");f.textContent=u,p.textContent=jt(d)+"/\u682A",c.append(f,p),c.onclick=()=>{X==="plant"&&Mn()===h&&xt.length||(O0=h,Gs("plant"))}}else c.id=h,c.textContent=Lt[h][0],c.title=Lt[h][2],Oe(h)&&c.style.setProperty("--mark",Lt[h][4]),c.onclick=()=>{X!==h||!xt.length?Gs(h):Zt(ot||"\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF0C\u53EF\u7E7C\u7E8C\u9078\u9EDE\u6216\u78BA\u8A8D\u65BD\u5DE5\u3002")};l.append(c)}}var $l=document.createElement("label");$l.id="parkingOptions";$l.innerHTML='\u505C\u8ECA\u898F\u6A21 <select id="lotSize" aria-label="\u505C\u8ECA\u4F4D\u6578\u91CF"><option value="4">4 \u683C \xB7 8 \u4EBA</option><option value="8">8 \u683C \xB7 16 \u4EBA</option><option value="12">12 \u683C \xB7 24 \u4EBA</option></select>';D("serviceCard").append($l);D("lotSize").onchange=()=>df(Ue);D("look").onclick=()=>Gs("look");var Kl=document.createElement("label");Kl.id="platformOptions";Kl.innerHTML='\u5E73\u53F0\u5C3A\u5BF8 <select id="deckSize"><option value="hut">\u6A19\u6E96 \xB7 6 \xD7 5 \u683C</option><option value="lodge">\u52A0\u5927 \xB7 8 \xD7 7 \u683C</option></select>';D("terrainCard").append(Kl);D("deckSize").onchange=()=>df(Ue);var yS={slab:"M2 11l5-6h14l-4 6H2v7h15l4-6V5M17 11v7M7 11l5-6M12 11l5-6M4 15h2M9 15h2M14 15h1",platform:"M2 5h20v4H2zM5 9v12M19 9v12M5 19l14-10M19 19L5 9M9 5v4M15 5v4",cut:"M19 3l2 2-3 3-2-2zM17 7l-7 7M4 12l8 8q-10 3-8-8zM6 14l3-3 5 5-3 3",fill:"M2 19l6-9 5 6 3-3 6 6zM17 3v7m-3-3 3-4 3 4",flat:"M2 18h20M4 13h16M8 3v7L5 7m3 3 3-3M16 3v7l-3-3m3 3 3-3",river:"M6 2q12 4 2 10T6 22M14 2q12 4 2 10t-2 10M4 5h2M18 19h3",path:"M7 3h7q9 2 0 7T16 21H4q-3-6 5-10t-2-8z",stone:"M2 20v-4h5v-4h5V8h5V4h5v16zM8 16h13m-8-4h8m-3-4h3",ladder:"M5 21 10 3m4 18 5-18M9 6h9M8 10h9M7 14h9M6 18h9",board:"M2 20 8 5h8l6 15zM4 16h16M6 12h12M7 8h10M3 10v7m18-7v7",street:"M3 21 8 3h8l5 18M12 4v3m0 4v3m0 4v3",demolish:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",bridge:"M2 16h20M5 20V4m14 16V4M2 12l3-6q7 11 14 0l3 6M9 10v6m6-6v6",close:"M2 7h20v8H2zM5 15v5m14-5v5M3 14l5-7m1 8 6-8m0 8 6-8",parking:"M3 3h18v18H3zM9 17V7h4a3 3 0 0 1 0 6H9",bus:"M5 17h14V5Q12 1 5 5zM5 11h14M8 14h1m6 0h1M7 17v3m10-3v3",hut:"M2 10q7-2 10-7 3 5 10 7H2zM5 11v9m14-9v9M2 20h20M8 15h8m-4 0v5",shop:"M3 10l2-6h14l2 6q-2 4-5 0-4 4-8 0-3 4-5 0zM5 13v7h14v-7M9 20v-5h4v5M9 4l-1 6m7-6 1 6",toilet:"M12 2v20M5 4h1m-4 7 3-4h1l3 4M5 8v8l-1 5m2-6 1 6M18 4h1m-1 3-4 9h8l-3-9m-2 10v4m3-4v4",cable:"M2 8 22 2M12 5v5M5 10h14l2 5v5H3v-5zM4 16h16m-8-6v6",tap:"M2 10h6V7h7v3q7 0 6 6h-5v-2H2zM11 3v4M7 3h8M19 19v2",lodge:"M2 11 12 3l10 8M5 10v11h14V10M9 21v-7h6v7M16 6V3h3v6",plant:"M12 22v-8M8 15a5 5 0 0 1-2-9 6 6 0 0 1 12 0 5 5 0 0 1-2 9H8M9 10l3 4 4-5",fir:"M12 2 6 9h3l-5 6h4l-5 4h18l-5-4h4l-5-6h3zM12 19v3",maple:"M12 22v-7m0 3-7 1 1-3-4-5 4 1 1-4 3 3-1-6 3-3 3 3-1 6 3-3 1 4 4-1-4 5 1 3z",cherry:"M12 8C6 0 3 8 7 10c-8 1-4 9 2 5-2 8 8 8 6 0 6 4 10-4 2-5 4-2 1-10-5-2zM10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0",bloom:"M12 22V12M9 7a3 3 0 1 1 6 0c6-1 5 6 0 4-1 5-5 5-6 0-5 2-6-5 0-4M12 20q-7 0-8-5 5 0 8 5 3-5 8-5-1 5-8 5",reed:"M7 22 5 10m7 12V8m5 14 2-11M5 11Q1 8 4 4q4 3 1 7M12 9q-3-4 0-7 3 3 0 7m7 3q-2-5 2-7 2 5-2 7M11 22l-3-7m5 7 3-6",erase:"M3 20h18M8 20l-5-5L15 3l6 6-11 11M8 10l6 6",look:"M2 12Q12-3 22 12 12 27 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",dirt:"M2 17q5-5 10-2t10-1M4 11l5-4m7 4 3-3M3 20h18",gravel:"M3 7l3-3 4 3-2 4H4zM13 8l5-3 3 6-5 2zM4 17l6-3 3 5-7 1zM16 18l3-2 2 3-4 2z",concrete:"M3 5h18v14H3zM3 12h18M9 5v7m6 0v7",base:"M12 22s8-8 8-13A8 8 0 1 0 4 9q0 5 8 13zM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",undo:"M9 5l-6 6 6 6M3 11h11q7 0 7 8",clear:"M4 4l16 16M20 4 4 20",build:"M3 12l6 6L21 5",fold:"M15 5l-7 7 7 7"};for(let[n,t]of Object.entries(yS)){let e=D(n),i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true"),i.classList.add("glyph");let s=document.createElementNS(i.namespaceURI,"path");s.setAttribute("d",t),i.append(s),e.prepend(i)}function Oo(n){D("drawer").hidden=n,D("base").hidden=n,D("look").hidden=n,D("fold").setAttribute("aria-expanded",String(!n)),D("fold").title=n?"\u5C55\u958B\u5DE5\u5177":"\u6536\u8D77\u5DE5\u5177",D("fold").setAttribute("aria-label",D("fold").title),D("panel").classList.toggle("folded",n),D("panel").scrollTop=0,vi()}D("fold").onclick=()=>Oo(!D("drawer").hidden);D("panelTitle").onclick=()=>D("fold").click();function Il(){Ei=v.works.filter(n=>xn(n.k)),Sr=Zl(),Vl(Me),Pb(),zi.length&&F0();for(let n of v.works){let t=Me.children.length;if(Ad(n,Me),We(n.k)&&Rn(n)){let e=n.pts[0],i=Qn(e).q,s=mn(...e)?Va(Qd({k:"street",pts:[e,i]})):un([e,i]);for(let r=1;r<s.length;r++){let o=s[r],a=s[r-1];if(mn(...e)){zt(Me,o.clone().lerp(a,.5).add(new et(0,.014,0)),.32,.012,o.distanceTo(a)+.004,6843500).lookAt(a.clone().add(new et(0,.014,0)));continue}zt(Me,o.clone().add(new et(0,.014,0)),.32,.012,.066,6843500,Math.atan2(o.x-a.x,o.z-a.z))}}(hn(n.k)||Oe(n.k))&&Os(Me,t);for(let e=t;e<Me.children.length;e++)Me.children[e].userData.work=n}D0=Me.children.filter(n=>n.userData.vehicle),v.garden=v.garden.filter(n=>Jl(n.p,n.kind)),B0(),Wb(),Wa(),ni()}D("build").onclick=()=>{if(!ps())return;let{o:n}=gf();if(ot){tn();return}if(X==="demolish"){let e=v.works[yn];Fm(v.works.filter((i,s)=>s!==yn)),Il(),Gs(X),Zt("\u5DF2\u62C6\u9664"+Lt[e.k][0]),Ti(),bn();return}if(X==="plant"){let e=new Set(n.removed);v.garden=v.garden.filter(s=>!e.has(s)).concat(n.items);let i=n.removed.filter(s=>s.key).map(s=>s.key);i.length&&(v.clearedPlants=[...new Set([...v.clearedPlants||[],...i])],r0())}else if(n.trim)Fm(n.trim.after),delete n.trim,n.cells.length&&v.works.push(n);else if(X==="close")v.works[yn].closed=!v.works[yn].closed;else{if(se(n.k)){let e=ei(n.k,n.pts[0]);e.autoLevel&&v.works.push(q0(n.pts[0],e,0))}v.works.push(n)}v.cash-=n.cost,v.spent+=n.cost,X==="plant"?B0():Il();let t=X==="close"?(v.works[yn].closed?"\u5DF2\u5C01\u9589":"\u5DF2\u91CD\u65B0\u958B\u653E")+Lt[v.works[yn].k][0]:"\u5DF2\u5B8C\u6210\u5DE5\u7A0B\u3000"+jt(n.cost);Gs(X),n.k==="slab"&&(Ds=n,D("serviceCard").open=!0,D("serviceCard").scrollIntoView({block:"nearest"})),Zt(t+(Ds?" \xB7 \u9078\u670D\u52D9\u5EFA\u7BC9\u53EF\u76F4\u63A5\u9810\u89BD":"")+(No(n.k)&&!Rn(n)?" \xB7 \u5F85\u63A5\u901A\uFF0C\u8ACB\u92EA\u6B65\u9053\u9023\u81F3\u767B\u5C71\u53E3":"")),Ti(),bn()};D("undo").onclick=()=>{xt.pop(),fs(X)&&xt.length&&(Ue=Hl.get(xt.at(-1))??Ue),tn()};D("clear").onclick=()=>Gs(X);D("size").oninput=D("depth").oninput=tn;D("base").onclick=ng;D("pause").onclick=()=>{bi=!bi,D("pause").textContent=bi?"\u7E7C\u7E8C":"\u66AB\u505C"};D("speed").onclick=()=>{hs=hs===1?3:hs===3?8:1,Yl()};D("report").onclick=()=>{D("weatherPanel").hidden=!0,D("stats").hidden=!D("stats").hidden,Ti()};var Er={easy:["\u7C21\u55AE",8e4,"\u5169\u689D\u5B8C\u6574\u6B65\u9053\u3001\u904A\u5BA2\u4E2D\u5FC3\u3001\u505C\u8ECA\u5834\u3001\u516C\u8ECA\u7AD9\u3001\u6DBC\u4EAD\u3001\u98F2\u6C34\u7AD9\u3001\u8CA9\u8CE3\u90E8\u3001\u5C71\u838A"],normal:["\u666E\u901A",5e4,"\u4E00\u689D\u6CE5\u571F\u6B65\u9053\u3001\u904A\u5BA2\u4E2D\u5FC3\u3001\u505C\u8ECA\u5834\u3001\u516C\u8ECA\u7AD9\u3001\u6DBC\u4EAD\u3001\u98F2\u6C34\u7AD9"],showcase:["\u5C55\u793A",12e4,le.summary||"\u7D04 70% \u5340\u57DF\u53EF\u5230\u9054\u6B65\u9053 \xB7 \u4E09\u6E56\u3001\u5C71\u7A1C\u8207\u5169\u5EA7\u6A4B\u6881\u3002\u7368\u7ACB\u958B\u5712\u9AD4\u9A57\u3002"],hard:["\u56F0\u96E3",25e3,"\u50C5\u6709\u904A\u5BA2\u4E2D\u5FC3\uFF0C\u9808\u92EA\u6B65\u9053\u4E26\u8A2D\u7F6E\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u63A5\u99C1"]},Pl=Da+".resume",Ll=Da+".previous",Z0=()=>v.difficulty==="showcase"?Da+".showManual":Da+".manual",Dl=!1,Ca=!1,Ns="",Om;function Lo(){return JSON.stringify({...v,mapId:le.id,revision:2,paused:bi,speed:hs,camera:{focus:Pn.toArray(),angle:Ae,pitch:Je,span:ce}})}function jl(n){return!!((n?.mapId||"national-park")===le.id&&n?.works?.length&&Array.isArray(n.people)&&Array.isArray(n.garden)&&(n.clearedPlants==null||Array.isArray(n.clearedPlants)&&n.clearedPlants.every(t=>typeof t=="string"))&&Number.isFinite(n.cash)&&Object.hasOwn(Er,n.difficulty)&&["build","open","closing"].includes(n.phase)&&n.works.every(t=>Object.hasOwn(Lt,t.k)&&(!xn(t.k)||t.rect?.length===4&&t.rect.every(Number.isFinite)&&Number.isFinite(t.level))&&t.pts?.length&&t.pts.every(e=>Array.isArray(e)&&e.length===2&&e.every(Number.isFinite))))}function Ar(n){if(!jl(n))throw Error("Invalid local game");if(Ei=n.works.filter(t=>xn(t.k)),Dl=!1,v=n,zi=xr,hs=[1,3,8].includes(n.speed)?n.speed:1,bi=v.phase==="open"&&!!n.paused,Yl(),v.phase==="build"&&(v.people=[]),n.camera?.focus?.length===3?(Pn.fromArray(n.camera.focus),Ae=n.camera.angle,Je=n.camera.pitch,ce=n.camera.span):ng(),Il(),!v.rides&&(v.rides=[],v.phase==="open")){let t=v.people.filter(e=>!e.trip&&!e.finished).length;v.people=v.people.filter(e=>e.trip||e.finished),v.people.forEach((e,i)=>e.id=i),S0(Math.min(t,Math.max(0,wi().total-v.people.length)))}if(v.phase==="open"&&!(n.revision>=2)&&v.people.length>wi().total){let t=v.people.filter(i=>i.trip),e=v.people.filter(i=>!i.trip).slice(0,Math.max(0,wi().total-t.length));v.people=t.concat(e),v.people.forEach((i,s)=>i.id=s),Wa()}rf(),Dl=!0}function bn(){if(!Dl)return!1;if(v.difficulty==="showcase")try{return localStorage.setItem(xf,Lo()),!0}catch{return Zt("\u5C55\u793A\u9032\u5EA6\u5132\u5B58\u5931\u6557"),!1}if(!Ci&&Dl&&Ns||Ca)return!1;try{let n=Lo();return n===Ns?!0:localStorage.getItem(Pl)!==(Ns||null)?(Ca=!0,Zt("\u5176\u4ED6\u8996\u7A97\u5DF2\u66F4\u65B0\u9032\u5EA6\u3002\u81EA\u52D5\u5B58\u6A94\u66AB\u505C\uFF0C\u8ACB\u91CD\u65B0\u958B\u555F\u6216\u624B\u52D5\u5B58\u6A94\u3002"),!1):(localStorage.setItem(Pl,n),Ns=n,!0)}catch{return Ca=!0,Zt("\u7121\u6CD5\u81EA\u52D5\u5B58\u6A94\uFF0C\u8ACB\u78BA\u8A8D\u672C\u6A5F\u700F\u89BD\u5668\u5132\u5B58\u7A7A\u9593\u3002"),!1}}function MS(){clearTimeout(Om),Om=setTimeout(bn,450)}function bS(){for(let[n,t]of mb.entries()){if(t.length===2){v.works.push({k:"bridge",pts:t,cost:0});continue}let e;for(let i=1;i<t.length;i++){let s=t.slice(i-1,i+1),r=Hn({k:"path",pts:s}).grade;if(un(s).some(l=>In(l.x,l.z)>0)){e?.k==="bridge"?e.pts[1]=t[i]:(e={k:"bridge",pts:s,cost:0},v.works.push(e));continue}let o=r>1?"ladder":r>.6?"stone":r>.48||n===2&&i<=5?"board":"path",a=n%5===3?"concrete":n%3===1?"gravel":"dirt";e?.k===o?e.pts.push(t[i]):(e={k:o,pts:s,paving:a,cost:0},v.works.push(e))}}for(let[n,t,e]of gb){let i;for(let o=0;o<55;o++){let a=o*2.39996,l=.42+o*.017,h=Do([t+l*Math.sin(a),e+l*Math.cos(a)]),c=ei(n,h);if(!(c.reason||!c.center.q)&&((!i||i.d.delta>c.delta)&&(i={p:h,d:c}),c.delta<.045))break}if(!i)continue;let{p:s,d:r}=i;v.works.push({k:"flat",pts:[s],level:It(...s),r:.12,pad:[r.x0,r.x1,r.z0,r.z1],cost:0}),v.works.push({k:n,pts:[s],r:n==="lodge"?.45:n==="tap"?.23:.34,entry:r.center.q,cost:0,stock:n==="shop"?20:0})}for(let[n,t]of le.gardens||[[14.3,21],[16.7,21],[18.8,19],[9.9,21],[23,11],[26,17.3],[19,11],[22.6,20.6],[6.9,7.9]])for(let e=0;e<16;e++){let i=[n+Math.cos(e*2.4)*(.4+e*.051),t+Math.sin(e*2.4)*(.4+e*.051)];Jl(i)&&v.garden.push({p:i,kind:["cherry","maple","bloom","fir","reed"][e%5]})}v.weather=0,v.season=0,v.phase="open",v.reputation=90}var xf=Da+".showcase",_l=null;function SS(n=!1){if(v.difficulty==="showcase")return;bn(),_l=JSON.parse(Lo());let t;if(n)try{t=JSON.parse(localStorage.getItem(xf))}catch{}if(t?.difficulty==="showcase"&&jl(t))Ar(t);else{Ul("showcase"),of();for(let e=0;e<125;e++)L0(.025);Pn.set(...le.showcaseView||[15.8,.54,17.9]),Ae=le.islands?0:-.31,Je=le.islands?.85:.64,ce=le.islands?Math.max(32,22*innerWidth/innerHeight):16,ni(),Wa()}yi=null,Ol(),Ti(),bn(),Zt("\u5C55\u793A\u5712\u5340 \xB7 \u53F3\u4E0B\u89D2\u300C\u5168\u5340\u300D\u53EF\u67E5\u770B\u5B8C\u6574\u8DEF\u7DB2\u3002\u9032\u5EA6\u7368\u7ACB\u5132\u5B58\u3002")}function Ul(n){Ei=[],zi=xr,Sr=[],v=Xd(),v.works=v.works.map(t=>({...t})),v.difficulty=n,v.cash=Er[n][1],Rt.array.set(jm),n==="hard"&&(v.works=[{...Vd[0]}]),(n==="easy"||n==="showcase")&&(v.works[0].paving="gravel",v.works.splice(1,0,{k:"path",pts:_b,paving:"dirt",cost:0}));for(let[t,e]of xb.slice(0,n==="easy"||n==="showcase"?4:n==="normal"?2:0)){let i=ei(t,e);if(i.reason)throw Error(Lt[t][0]+i.reason);v.works.push({k:"flat",pts:[e],level:It(...e),r:.12,pad:[i.x0,i.x1,i.z0,i.z1],cost:0}),v.works.push({k:t,pts:[e],r:t==="lodge"?.45:t==="tap"?.23:.34,entry:i.center.q,cost:0,stock:t==="shop"?20:0})}n==="showcase"&&bS(),Ar(v)}function wS(n){try{let t=JSON.parse(localStorage.getItem(n));if(!jl(t))return Zt("\u5C1A\u7121\u53EF\u8B80\u53D6\u7684\u5B58\u6A94\u3002");if(!confirm(v.difficulty==="showcase"?"\u8B80\u53D6\u624B\u52D5\u5132\u5B58\u7684\u5C55\u793A\u9032\u5EA6\uFF1F":"\u8981\u8B80\u53D6\u9019\u4EFD\u9032\u5EA6\u55CE\uFF1F\u76EE\u524D\u9032\u5EA6\u6703\u4FDD\u7559\u5728\u4E0A\u4E00\u5C40\u3002"))return;v.difficulty!=="showcase"&&localStorage.setItem(Ll,Lo()),Ar(t),Ol(),bn(),Zt("\u5DF2\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\u3002")}catch{Zt("\u7121\u6CD5\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\uFF0C\u539F\u8CC7\u6599\u4ECD\u4FDD\u7559\u3002")}}D("save").onclick=()=>{try{localStorage.setItem(Z0(),Lo()),Zt("\u5DF2\u624B\u52D5\u5B58\u6A94\uFF0C\u4E0D\u542B\u5C1A\u672A\u65BD\u5DE5\u7684\u8349\u7A3F\u3002"),bn()}catch{Zt("\u672C\u6A5F\u5B58\u6A94\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5132\u5B58\u6B0A\u9650\u8207\u7A7A\u9593\u3002")}};D("load").onclick=()=>wS(Z0());D("newGame").onclick=()=>{let n=v.difficulty==="showcase";dg(),n||(as.value="new",yf())};function TS(){try{if(Ns=localStorage.getItem(Pl)||"",Ns){Ar(JSON.parse(Ns)),Zt("\u5DF2\u81EA\u52D5\u8F09\u5165\u672C\u6A5F\u9032\u5EA6\u3002");return}let n=le.id==="national-park"&&JSON.parse(localStorage.getItem("mountain.v2.local"));if(n?.works?.length&&Array.isArray(n.people)&&confirm("\u627E\u5230\u820A\u7248\u5B58\u6A94\u3002\u5730\u5F62\u5DF2\u66F4\u65B0\uFF0C\u90E8\u5206\u8DEF\u6BB5\u53EF\u80FD\u4E0D\u9069\u7528\u3002\u8981\u532F\u5165\u5DE5\u7A0B\u526F\u672C\u55CE\uFF1F")){let t={...Xd(),...n,difficulty:"normal",phase:"build",people:[],garden:[]};t.works.push(...Vd),Ar(t),bn();return}}catch{Ul("normal"),Ca=!0,Zt("\u672C\u6A5F\u5B58\u6A94\u7121\u6CD5\u8F09\u5165\uFF0C\u66AB\u505C\u81EA\u52D5\u8986\u5BEB\u3002");return}Ul("normal"),bn()}window.addEventListener("pagehide",bn);document.addEventListener("visibilitychange",()=>{document.hidden&&bn()});setInterval(bn,5e3);var Us=0,Ao=!1,J0=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),Fd=(n,t=100)=>Math.round(ze(t?n/t:0,0,1)*100),Kn=(n,t=2)=>'<div class="tiles" style="--cols:'+t+'">'+n.map(([e,i])=>"<div><span>"+e+"</span><strong>"+i+"</strong></div>").join("")+"</div>",ue=(n,t)=>'<div class="metric"><span>'+n+"</span><b>"+t+"</b></div>",ka=(n,t=100,e="mint")=>'<div class="track '+e+'"><div style="width:'+Fd(n,t)+'%"></div></div>',ti=(n,t,e,i=t,s="mint")=>'<div class="barRow"><span>'+n+"</span>"+ka(t,e,s)+"<b>"+i+"</b></div>",Ws=n=>'<div class="dashNote">'+n+"</div>",gn=n=>'<div class="dashTitle">'+n+"</div>";function $0(){let{counts:n,facilityLimit:t,transit:e}=wi();return ue("\u8A2D\u65BD\u914D\u984D",t+" \u4EBA")+ue("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",e+" \u4EBA")+Object.entries(n).map(([i,s])=>ti(Lt[i][0],s,t,s+" \u4EBA")).join("")}function ES(n){return'<div class="scores">'+ue("\u6EFF\u610F\u5EA6",n.rated?Math.round(n.points/n.rated)+" \u5206 \xB7 "+n.rated+" \u8A55":"\u5F85\u56DE\u7A0B\u8A55\u5206")+ka(n.rated?n.points/n.rated:0)+ue("\u5712\u5340\u53E3\u7891",Math.round(v.reputation??75)+" \u5206")+ka(v.reputation??75,100,"gold")+"</div>"}var zs=-1;function AS(n){if(We(n.k)){if(!Rn(n))return'<div class="board">'+gn(Lt[n.k][0])+Ws("\u5F85\u63A5\u901A \xB7 \u8ACB\u63A5\u56DE\u806F\u5916\u9053\u8DEF\u4E26\u4FDD\u6301\u51FA\u5165\u53E3\u66A2\u901A\u3002")+'<button id="backLive">\u8FD4\u56DE</button></div>';let l=Wi(),h=n.k==="bus",c=(v.rides||[]).filter(d=>!d.cancelled&&v.works[d.site]===n&&!d.pickup),u=c.filter(d=>d.at<=l&&(!d.leave||l<d.leave)).length;return'<div class="board">'+gn(Lt[n.k][0])+ue(h?"\u4ECA\u65E5\u5230\u7AD9":"\u5DF2\u505C\u8ECA\u4F4D",h?c.filter(d=>d.at<=l&&d.at>=v.day*24).length+" / 4 \u73ED":u+" / "+_i(n)+" \u683C")+ue("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",Cl(n)+" \u4EBA")+ue("\u4ECA\u65E5\u4E0B\u8ECA",(n.served||0)+" \u4EBA")+ue("\u63A5\u5F85\u914D\u984D","+"+El(n)+" \u4EBA")+'<button id="backLive">\u8FD4\u56DE</button></div>'}let[t,,e]=Ea[n.k],{serving:i,queue:s}=T0(n),r=s.length,o=i.length,a=Rn(n);return'<div class="board">'+ue(Lt[n.k][0],a?v.phase==="build"?"\u9589\u5712":o>=t?"\u5DF2\u6EFF":e:"\u5F85\u63A5\u901A")+ue(n.k==="lodge"?"\u5165\u4F4F\u5E8A\u4F4D":"\u4F7F\u7528\u4EBA\u6578",o+" / "+t)+ka(o,t,o===t?"gold":"mint")+Kn([["\u6392\u968A",r+" \u4EBA"],["\u4ECA\u65E5\u670D\u52D9",(n.served||0)+" \u4EBA\u6B21"]])+(n.k==="shop"?ue("\u5269\u9918\u88DC\u7D66",n.stock+" \u4EFD"):"")+ue("\u4ECA\u65E5\u71DF\u6536",jt(n.takings||0))+Ws(Lt[n.k][2])+'<button id="backLive">\u8FD4\u56DE'+(v.phase==="build"?"\u5DE1\u8996":"\u5712\u5340\u52D5\u614B")+"</button></div>"}function CS(){let{total:n}=wi(),t=v.people.length,e=Mr(),i=Math.max(0,n-t);return'<div class="board"><div class="quotaTop"><div class="quotaRing" style="--arc:'+Fd(t,n)+'%"><strong>'+Fd(t,n)+"%</strong></div><div>"+gn("\u6BCF\u65E5\u914D\u984D \xB7 "+n+" \u4EBA")+ue("\u5DF2\u5206\u914D",t)+ue("\u5269\u9918\u540D\u984D",i)+'</div></div><button id="quotaToggle" aria-expanded="'+Ao+'">\u8A2D\u65BD\u914D\u984D\u660E\u7D30 <span>'+(Ao?"\u2212":"\uFF0B")+"</span></button>"+(Ao?$0():"")+Kn([["\u76EE\u524D\u5728\u5712",Ga()+" \u4EBA"],["\u4ECA\u65E5\u5165\u5712",e.entries+" \u4EBA"]])+'<div class="moneyStrip">'+ue("\u4ECA\u65E5\u6536\u5165",jt(v.income))+"</div>"+ES(e)+Ws("\u9EDE\u9078\u8A2D\u65BD\u770B\u4F7F\u7528\u7387\uFF0C\u9EDE\u9078\u65C5\u5BA2\u770B\u884C\u7A0B")+"</div>"}function RS(n){return'<div class="board">'+ue((n.family?"\u89AA\u5B50\u5BA2":"\u5065\u8173\u5BA2")+" #"+(Vi+1),J0(n.reason))+(br(n)?ue("\u4F86\u5712\u4EA4\u901A",br(n).bus?"\u516C\u8ECA":"\u6C7D\u8ECA"):"")+ti("\u9AD4\u529B",n.energy,100,Math.round(n.energy))+ti("\u6C34\u5206",n.water,100,Math.round(n.water),"blue")+(n.rating!=null?ue("\u6EFF\u610F\u5EA6",n.rating+" \u5206"):"")+'<button id="backLive">\u8FD4\u56DE\u5712\u5340\u52D5\u614B</button></div>'}function IS(n){let t=[["\u7F3A\u6C34",n.thirst],["\u75B2\u52DE",n.tired],["\u5929\u8272\u665A",n.late],["\u6EFF\u5E8A",n.full]];return Kn([["\u5728\u5C71",v.people.filter(e=>e.trip&&e.ticketed!==!1&&!e.finished&&!e.sleep).length],["\u4F4F\u5BBF",v.people.filter(e=>e.sleep).length],["\u5DF2\u5165\u5712",n.entries]],3)+gn("\u65C5\u7A0B\u9032\u5EA6")+ti("\u5B8C\u7A0B",v.done,v.done+v.back,v.done+" \u4EBA")+ti("\u6298\u8FD4",v.back,v.done+v.back,v.back+" \u4EBA","peach")+gn("\u6298\u8FD4\u539F\u56E0")+Kn(t,4)+gn("\u6CBF\u7DDA\u670D\u52D9")+Kn([["\u6DBC\u4EAD\u4F11\u606F",n.rests+" \u6B21"],["\u98F2\u6C34",n.drinks+" \u6B21"],["\u6392\u968A\u4EBA\u5206",Math.round(v.wait*60)]],3)}function PS(n){return gn("\u4ECA\u65E5\u6536\u5165 \xB7 \u672A\u6263\u990A\u8B77")+'<div class="balance">'+jt(v.income)+"</div>"+ti("\u9580\u7968",n.entries*25,v.income,jt(n.entries*25),"gold")+ti("\u8CA9\u8CE3\u90E8",n.sales*40,v.income,jt(n.sales*40))+ti("\u5C71\u838A",n.beds*180,v.income,jt(n.beds*180),"blue")+'<div class="rule"></div>'+ue("\u4ECA\u65E5\u65BD\u5DE5\u8CBB",jt(v.spent))+ue("\u6536\u652F\u5DEE\u984D \xB7 \u672A\u6263\u990A\u8B77",jt(v.income-v.spent))+Kn([["\u958B\u653E\u6B65\u9053",Gi.toFixed(1)+" km"],["\u53EF\u9054\u7BC0\u9EDE",Ha.length+1]])+Ws("\u6BCF\u65E5\u5348\u591C\u7D50\u7B97\u990A\u8B77\u53CA\u904B\u88DC\u8CBB\u7528")}function LS(n){if(typeof n!="string"||!n.includes("\u53EF\u63A5\u65B0\u5BA2"))return;let t=n.split("<br>").map(T=>(T.replaceAll(",","").match(/-?\d+/g)||[]).map(Number));if(t.length!==12||[1,2,1,1,3,1,2,2,2,4,null,2].some((T,M)=>T!==null&&t[M].length!==T)||![1,3].includes(t[10].length))return;let[[e],[i,s],[r],[o],[a,l,h],[c],[u,d],[f,p],[x,g],[m,_,b,y],C,[S,A]]=t;if(d!==u*25||f%40||p%180||i!==d+f+p||i-s-r!==o)return;let I=C.length===3?C[1]:0;return{day:e,income:i,spent:s,upkeep:r,net:o,done:a,back:l,sleep:h,wait:c,demand:S,limit:A,reputation:C.at(-1),daily:{entries:u,sales:f/40,beds:p/180,rests:x,drinks:g,thirst:m,tired:_,late:b,full:y,rated:I,points:I*C[0]}}}function DS(){let n=v.lastReport||LS(v.last);if(!n)return v.last?String(v.last).split("<br>").map(e=>Ws(J0(e))).join(""):Ws("\u5C1A\u7121\u7D50\u7B97\u7D00\u9304\uFF0C\u71DF\u904B\u7D50\u675F\u5F8C\u986F\u793A\u3002");let t=n.daily;return gn("\u7B2C "+Number(n.day)+" \u65E5 \xB7 \u7D50\u7B97\u6DE8\u984D")+'<div class="balance">'+jt(n.net)+"</div>"+ue("\u7E3D\u6536\u5165",jt(n.income))+ue("\u65BD\u5DE5\u8CBB",jt(n.spent))+ue("\u990A\u8B77\u53CA\u904B\u88DC",jt(n.upkeep))+Kn([["\u5B8C\u7A0B",n.done],["\u6298\u8FD4",n.back],["\u4F4F\u5BBF",n.sleep]],3)+Kn([["\u9694\u65E5\u9700\u6C42",n.demand+" \u4EBA"],["\u53EF\u63A5\u65B0\u5BA2",n.limit+" \u4EBA"]])+gn("\u65C5\u5BA2\u8A55\u50F9")+ue("\u6EFF\u610F\u5EA6",t.rated?Math.round(t.points/t.rated)+" \u5206 \xB7 "+t.rated+" \u8A55":"\u5F85\u56DE\u7A0B\u8A55\u5206")+ue("\u5712\u5340\u53E3\u7891",n.reputation+" \u5206")+'<details class="history"><summary>\u7576\u65E5\u71DF\u904B\u660E\u7D30</summary>'+Kn([["\u5165\u5712",t.entries],["\u6392\u968A\u4EBA\u5206",n.wait],["\u4F11\u606F",t.rests],["\u98F2\u6C34",t.drinks]])+ti("\u9580\u7968",t.entries*25,n.income,jt(t.entries*25),"gold")+ti("\u8CA9\u8CE3\u90E8",t.sales*40,n.income,jt(t.sales*40))+ti("\u4F4F\u5BBF",t.beds*180,n.income,jt(t.beds*180),"blue")+Kn([["\u7F3A\u6C34",t.thirst],["\u75B2\u52DE",t.tired],["\u5929\u8272\u665A",t.late],["\u6EFF\u5E8A",t.full]],4)+"</details>"}function US(){let n={},t=v.works.filter(r=>se(r.k)),e=t.filter(Rn).length;for(let r of v.works){if(!Fe(r.k)||r.closed)continue;let o=r.k==="path"?r.paving||"dirt":r.k;n[o]=(n[o]||0)+Hn(r).km}let s=Object.entries(n).sort((r,o)=>o[1]-r[1]).map(([r,o],a)=>ti((Xl[r]||Lt[r])[0],o,Gi,o.toFixed(2)+" km",["gold","mint","blue","peach"][a%4])).join("");return'<div class="engTop"><div>'+gn("\u958B\u653E\u8DEF\u7DDA\u7E3D\u9577")+'<div class="balance">'+Gi.toFixed(2)+" km</div></div><div>"+gn("\u672C\u6B21\u65BD\u5DE5")+'<div class="balance">'+jt(v.spent)+"</div></div></div>"+(s||Ws("\u5C1A\u672A\u92EA\u8A2D\u6B65\u9053\uFF0C\u5F9E\u904A\u5BA2\u4E2D\u5FC3\u958B\u59CB\u9078\u7DDA\u3002"))+'<div class="rule"></div>'+ue("\u8A2D\u65BD\u63A5\u901A\u9032\u5EA6",e+" / "+t.length+" \u5EA7")+ka(e,t.length)+Kn([["\u53EF\u9054\u7BC0\u9EDE",Ha.length+1],["\u5DF2\u7A2E\u690D\u7269",v.garden.length+" \u682A"],["\u5F85\u63A5\u901A",t.length-e+" \u5EA7"]],3)+ue("\u81EA\u5EFA\u99AC\u8DEF",v.works.filter(r=>r.k==="street").reduce((r,o)=>r+Hn({k:"street",pts:o.pts}).km,0).toFixed(2)+" km")+ue("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",wi().transit+" \u4EBA")+ue("\u6BCF\u65E5\u63A5\u5F85\u914D\u984D",wi().total+" \u4EBA")+(e<t.length?'<button class="jumpList" data-page="1">\u67E5\u770B\u5F85\u63A5\u901A\u8A2D\u65BD\u3000\u2192</button>':"")}function kS(){let n=v.works.map((i,s)=>({o:i,id:s})).filter(({o:i})=>se(i.k)),t=n.filter(({o:i})=>!Rn(i)),e=({o:i,id:s})=>'<button class="siteRow" data-site="'+s+'"><span>'+Lt[i.k][0]+"</span><span>"+(Rn(i)?"\u914D\u984D +"+El(i):"\u5F85\u63A5\u901A")+"</span><span>\u5B9A\u4F4D \u2197</span></button>";return(t.length?gn("\u5F85\u63A5\u901A \xB7 "+t.length+" \u5EA7")+t.map(e).join(""):Ws("\u6240\u6709\u8A2D\u65BD\u5DF2\u63A5\u901A"))+gn("\u5DF2\u63A5\u901A \xB7 "+(n.length-t.length)+" \u5EA7")+n.filter(({o:i})=>Rn(i)).map(e).join("")}D("reportBody").onclick=n=>{let t=n.target.closest("[data-page]"),e=n.target.closest("[data-site]");if(t){Us=1,_f();return}if(!e||v.phase!=="build")return;let i=v.works[Number(e.dataset.site)];if(!i||!se(i.k))return;let[s,r]=i.pts[0];Pn.set(s,It(s,r)+.16,r),ce=4.8,ni(),D("stats").hidden=!0};function _f(){let n=v.phase==="build",e=(n?["\u5DE5\u7A0B","\u8A2D\u65BD","\u914D\u984D","\u4E0A\u6B21\u7D50\u7B97"]:["\u6536\u652F","\u65C5\u5BA2","\u4E0A\u6B21\u7D50\u7B97"]).map((s,r)=>'<button data-page="'+r+'" aria-pressed="'+(r===Us)+'">'+s+"</button>").join("");D("reportNav").dataset.key!==e&&(D("reportNav").innerHTML=e,D("reportNav").dataset.key=e,D("reportBody").scrollTop=0);let i=Us===(n?3:2)?DS():n?Us===1?kS():Us===2?gn("\u6BCF\u65E5\u914D\u984D \xB7 "+wi().total+" \u4EBA")+$0():US():Us?IS(Mr()):PS(Mr());D("reportBody").lastMarkup!==i&&(D("reportBody").innerHTML=i,D("reportBody").lastMarkup=i)}D("reportNav").onclick=n=>{let t=n.target.closest("button[data-page]");t&&(Us=Number(t.dataset.page),_f())};D("details").onclick=n=>{if(n.target.closest("#quotaToggle"))Ao=!Ao;else if(n.target.closest("#backLive"))Vi=zs=-1,v.phase==="build"&&tn();else return;Ti()};function Ti(){if(Yl(),v.phase==="open"&&xt.length&&X!=="look"&&Sa){let n=ot;(X==="demolish"||X==="close"||Sa.trim||ot==="\u8CC7\u91D1\u4E0D\u8DB3"||Sa.cost>v.cash)&&(gf(),n!==ot&&tn())}if(D("cash").textContent=jt(v.cash),D("newGame").textContent=v.difficulty==="showcase"?"\u5C55\u793A \xB7 \u56DE\u9996\u9801":Er[v.difficulty][0]+" \xB7 \u91CD\u73A9",D("time").textContent=v.phase==="build"?"\u9589\u5712 \xB7 \u65BD\u5DE5\u4E2D":Ga()+" \u4EBA\u5728\u5712\u3000\u7B2C "+v.day+" \u65E5\u3000"+Math.floor(v.hour)+":"+String(Math.floor(v.hour%1*60)).padStart(2,"0"),D("stats").hidden||_f(),(v.phase==="open"||zs>=0)&&X==="look"){let n=zs>=0?AS(v.works[zs]):Vi>=0&&v.people[Vi]?RS(v.people[Vi]):CS(),t=D("details");(t.lastMarkup!==n||!t.querySelector(".board"))&&(t.innerHTML=n,t.lastMarkup=n)}}var Oi=new rn,Ie=document.createElement("div");$e.add(Oi);Ie.id="guide";Ie.hidden=!0;document.body.append(Ie);var An=xe(Oi,new lo(.65,1,32),16769672,new et,!0);An.rotation.x=-Math.PI/2;var He=new ar(new Qt,new rs);Oi.add(He);Oi.visible=!1;for(let n of[An,He])n.material.depthTest=!1,n.material.depthWrite=!1,n.renderOrder=30;var Vs=null,Hi=!0,fr=n=>hn(n)||fs(n),Do=n=>n.map(t=>Math.round(t*nt)/nt),pr=new rn;$e.add(pr);var kl="";function K0(n){let t=[];for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){let s=Do([n[0]+e/nt,n[1]+i/nt]),r=ei(X,s);t.push({q:s,d:r,step:e*e+i*i})}return t}function j0(n){return n.reason?16734535:n.ready?2420127:16761667}function Bm(n){let t=hn(X)?0:fs(X)?4:Math.ceil(+D("size").value)+2,e=[n[0],n[1],X,t].join("/");if(pr.visible=!0,e!==kl){if(kl=e,Vl(pr),!hn(X)){let i=[];for(let r=-t;r<=t;r++)for(let o=-t;o<=t;o++){let a=n[0]+r/nt,l=n[1]+o/nt;if(zn(a,l)>Mi-.18)continue;let h=Ge([a,l],.018),c=mn(a,l);r<t&&mn(a+1/nt,l)===c&&i.push(h,Ge([a+1/nt,l],.018)),o<t&&mn(a,l+1/nt)===c&&i.push(h,Ge([a,l+1/nt],.018))}let s=new ha(new Qt().setFromPoints(i),new rs({color:1522994,transparent:!0,opacity:.44,depthTest:!1,depthWrite:!1}));s.renderOrder=23,pr.add(s);return}for(let{q:i,d:s,step:r}of K0(n)){let o=xe(pr,new jc(r?.032:.042,14),j0(s),Ge(i,.027),!0);o.rotation.x=-Math.PI/2,o.material.depthTest=!1,o.material.depthWrite=!1,o.renderOrder=37;let a=xe(pr,new lo(r?.032:.042,r?.039:.05,14),r?1324333:16777215,Ge(i,.027),!0);a.rotation.x=-Math.PI/2,a.material.depthTest=!1,a.material.depthWrite=!1,a.renderOrder=38}}}var Cr=document.createElement("button");Cr.id="nearbySite";Cr.textContent="\u79FB\u81F3\u9130\u8FD1\u53EF\u7528\u683C";Cr.hidden=!0;D("levelSite").before(Cr);function Q0(){if(!(!hn(X)||!xt.length))return K0(xt[0]).filter(n=>n.step&&!n.d.reason).sort((n,t)=>n.step-t.step||Number(t.d.ready)-Number(n.d.ready)||n.d.cost-t.d.cost)[0]}Cr.onclick=()=>{let n=Q0();!n||!ps()||(xt=[n.q],os=uf(n.q),tn())};function zm(n,t){Ie.hidden=!1,Ie.textContent=t,Ie.style.left=Math.max(0,Math.min(innerWidth-Ie.offsetWidth-8,n.clientX+17))+"px",Ie.style.top=Math.max(4,n.clientY-48)+"px"}function vi(){pr.visible=!1,kl="",Hi=!0,Vs=null,Oi.visible=!1,Ie.hidden=!0}function Ra(n){let t=new fa;return t.setFromCamera(new vt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Ye),t}function Nl(n){let t=n.intersectObjects([Xs,zl,...cs])[0];if(!se(X)&&!Oe(X))return t;for(let e of Ei){let i=n.ray.intersectPlane(new ci(new et(0,1,0),-e.level),new et);if(!i||!Fs(e,i.x,i.z))continue;let s=i.distanceTo(n.ray.origin);(!t||s<t.distance)&&(t={point:i,distance:s,deck:e})}return t}function tg(n){let t=Ra(n),e=Nl(t);if(!e)return;t.far=e.distance+.01;let i=t.intersectObjects(Me.children,!1)[0],s=i?.object.userData.work;if(e.deck&&(!s||xn(s.k)))return{p:[e.point.x,e.point.z],name:Lt[e.deck.k][0]+"\u63A5\u9EDE",h:.06};if(!s?.closed&&X!=="cable"&&s?.k!=="bridge"&&(!s||s.k==="street"||X==="street")){let c=[e.point.x,e.point.z],u=H0(c);if(u.d<(X==="street"?.32:.25)){let d=u.street?.work?.k==="bridge";return{p:u.q,name:d?"\u6A4B\u9762\u63A5\u9EDE":u.street?"\u99AC\u8DEF\u63A5\u9EDE":"\u806F\u5916\u9053\u8DEF\u63A5\u9EDE",h:d?Io(u.street.work,u.q)-It(...u.q)+.08:.045}}if(X==="street"){let d=Ld(c);if(d.d<.16&&d.o.k!=="cable")return{p:d.q,name:Lt[d.o.k][0]+"\u63A5\u9EDE",h:.09};if(!xt.length)return{p:c,name:"\u8ACB\u5148\u9EDE\u9078\u806F\u5916\u9053\u8DEF\u3001\u99AC\u8DEF\u3001\u6B65\u9053\u6216\u6A4B\u6881",bad:!0}}if(X==="street")return{p:c,name:"\u99AC\u8DEF\u5EF6\u4F38\u9EDE"}}if(s?.closed)return{p:[e.point.x,e.point.z],name:"\u8ACB\u5148\u91CD\u65B0\u958B\u653E\u8DEF\u7DDA",bad:!0};if(X==="bridge"&&s?.k==="path"){let c=[i.point.x,i.point.z],u=ze(ce*9/innerWidth,.055,.27),f=s.pts.filter(p=>Tt(p,c)<u).sort((p,x)=>Tt(p,c)-Tt(x,c))[0]||Ut(c,s.pts).q;return{p:f,name:"\u6B65\u9053\u63A5\u9EDE",h:Wn(s,f)-It(...f)+.028}}if(s?.k==="center")return{p:en,name:"\u904A\u5BA2\u4E2D\u5FC3\u767B\u5C71\u53E3",h:.16};if(s&&We(s.k))return{p:s.pts[0],name:"\u8ACB\u63A5\u5230\u99AC\u8DEF\uFF0C\u907F\u958B\u8ECA\u7AD9\u6216\u505C\u8ECA\u5834",bad:!0};if(s&&se(s.k))return{p:Hs(s),name:Lt[s.k][0]+"\u5165\u53E3",h:.12};let r=[e.point.x,e.point.z];if(zn(...r)>Mi-.15)return;let o=ze(ce*9/innerWidth,.055,.27),a=v.works.find(c=>se(c.k)&&Tt(c.pts[0],r)<o);if(a&&!We(a.k))return{p:a.k==="center"?en:Hs(a),name:Lt[a.k][0]+"\u5165\u53E3",h:.16};let l=s&&Fe(s.k)&&!s.closed;l&&(r=[i.point.x,i.point.z]);let h=l?{o:s,...Ut(r,s.pts)}:Ld(r);if(h.d<o||l){let c=h.o.pts.filter(u=>Tt(u,r)<o).sort((u,d)=>Tt(u,r)-Tt(d,r))[0];if(l&&s.k==="cable"){let u=s.pts.find(d=>Tt(d,r)<Math.max(.21,o));if(u)return{p:u,name:"\u7E9C\u8ECA\u7AD9",h:.68}}if(h.o.k==="bridge"&&X!=="cable"){let u=c||h.q;return{p:u,name:"\u6A4B\u9762\u63A5\u9EDE",h:Io(h.o,u)-It(...u)+.08}}if(c||!vr(h.o.k))return{p:c||h.q,name:Lt[h.o.k][0]+"\u63A5\u9EDE",h:.09};if(l)return{p:r,name:"\u8ACB\u9078"+Lt[h.o.k][0]+"\u5169\u7AEF",bad:!0}}return{p:r,name:"\u5730\u9762"}}function eg(n){if(An.visible=!0,X==="river"){let h=d0(Ra(n));if(!h){vi();return}let{p:c,name:u,y:d}=h;Oi.visible=!0,He.visible=!!xt.length,An.position.set(c[0],d+.05,c[1]),An.scale.setScalar(Math.max(.09,ce*.008)),An.material.color.setHex(u==="\u5730\u9762"?16768086:2359251),He.visible&&(He.geometry.dispose(),He.geometry=new Qt().setFromPoints(un([xt.at(-1),c]).map(f=>f.add(new et(0,.08,0)))),He.material.color.setHex(1636066)),Ie.hidden=!1,Ie.textContent=(xt.length?"\u9023\u81F3":"\u8D77\u9EDE \xB7 ")+u,Ie.style.left=Math.max(0,Math.min(innerWidth-Ie.offsetWidth-8,n.clientX+16))+"px",Ie.style.top=Math.max(4,n.clientY-45)+"px";return}if(hn(X)){let h=Nl(Ra(n));if(!h){vi();return}let c=W0(Do([h.point.x,h.point.z]));Bm(c);let u=ei(X,c);An.visible=!1,Oi.visible=He.visible=!0,He.geometry.dispose(),He.geometry=new Qt().setFromPoints(Rl(u)),He.material.color.setHex(j0(u)),Ie.hidden=!1,Ie.textContent=u.reason||(u.deck?(X==="slab"?"\u6700\u5927\u5761\u5EA6 "+pf(u.grade):"\u67B6\u8A2D\u6728\u53F0")+" \xB7 "+jt(u.cost):u.support?Lt[u.support.k][0]+" \xB7 \u514D\u6574\u5730":u.autoLevel?"\u53EF\u76F4\u63A5\u5EFA\u9020 \xB7 \u514D\u8CBB\u6574\u5E73":u.ready?"\u5730\u9762\u5E73\u6574\uFF0C\u53EF\u5EFA\u9020":"\u5148\u6574\u5E73 \xB7 "+jt(u.cost)+" \xB7 \u843D\u5DEE "+(u.delta*1e3).toFixed(1)+" m"),Ie.style.left=Math.max(0,Math.min(innerWidth-Ie.offsetWidth-8,n.clientX+16))+"px",Ie.style.top=Math.max(4,n.clientY-45)+"px";return}if(X==="plant"||fr(X)){let h=Ra(n).intersectObjects([Xs,zl,...cs])[0];if(!h){vi();return}let c=[h.point.x,h.point.z],u=fr(X)?Do(c):c,d=+(fr(X)?D("size"):D("spread")).value*.1;if(fr(X)){if(Bm(u),fs(X)){An.visible=!1,Oi.visible=He.visible=!0,He.geometry.dispose(),He.geometry=new Qt().setFromPoints(Rl(e0(u,Ue))),He.material.color.setHex(16768086),zm(n,Lt[X][0]+" \xB7 400 \xD7 400 m \xB7 "+Ue*45+"\xB0");return}zm(n,Lt[X][0]+" \xB7 \u534A\u5F91 "+Math.round(d*1e3)+" m")}let f=Mn()==="erase"||Jl(u);He.visible=!1,Oi.visible=!0,An.position.copy(Ge(u,.055)),An.scale.setScalar(d||.13),An.material.color.setHex(fr(X)?16768086:Mn()==="erase"?16750401:f?5046178:16732215);return}let t=tg(n);if(!t){vi();return}let{p:e,name:i,h:s}=t,r=xt.at(-1),o=t.bad||Ai(e)&&(!za(e)||X==="cable"),a=i;if(He.visible=!1,r){let h=Qd({k:X,pts:[r,e]}),{path:c,grade:u,km:d}=Hn(h);o=o||c.some(f=>zn(f.x,f.z)>Mi-.15)||d<.06||u>Lt[X][3]||(X==="cable"?Tt(r,e)<.36||c.some(a0):X==="bridge"?h0(h)||c.some(f=>jd(h,f)||f.y<In(f.x,f.z)+.02):c.some(f=>Dd(f,h))),He.geometry.dispose(),He.geometry=new Qt().setFromPoints(c.map(f=>f.clone().add(new et(0,.09,0)))),He.visible=!0,a+=" \xB7 "+d.toFixed(2)+" km \xB7 "+Math.round(u*100)+"%"}let l=o?16733248:i==="\u5730\u9762"?851857:16766284;An.material.color.setHex(l),He.material.color.setHex(l),An.position.copy(Ge(e,s||.045)),An.scale.setScalar(11*ce/innerWidth),Oi.visible=!0,Ie.hidden=!1,Ie.textContent=(r?"\u7B2C "+(xt.length+1)+" \u9EDE \xB7 ":"\u8D77\u9EDE \xB7 ")+a,Ie.style.left=Math.max(0,Math.min(innerWidth-Ie.offsetWidth-8,n.clientX+17))+"px",Ie.style.top=Math.max(4,n.clientY-43)+"px"}Be.addEventListener("pointermove",n=>{!D("drawer").hidden&&(Oe(X)||X==="river"||X==="plant"||fr(X))&&!te&&!n.buttons&&!(vr(X)&&xt.length>=2)&&(Vs=n)});Be.addEventListener("pointerleave",vi);Be.addEventListener("pointerdown",vi);function Fl(n){if(D("drawer").hidden){if(X==="look"&&n.pointerType!=="touch")return;Oo(!1)}if(X==="river"){let o=d0(Ra(n));if(!o)return Zt("\u8ACB\u9EDE\u9078\u5730\u5716\u4E0A\u7684\u6CB3\u5CB8\u6216\u5730\u9762");if(xt.length&&Tt(xt.at(-1),o.p)<.025)return Zt("\u8ACB\u9078\u64C7\u4E0D\u540C\u7684\u6CB3\u9053\u63A5\u9EDE");xt.push(o.p),tn(),document.querySelector("aside").scrollTop=9999;return}if(Oe(X)){if(vr(X)&&xt.length===2)return Zt(Lt[X][0]+"\u5DF2\u9078\u5169\u7AEF\uFF0C\u8ACB\u78BA\u8A8D\u6216\u9000\u4E00\u6B65\u3002");let o=tg(n);if(!o||o.bad)return Zt(o?.name||"\u8ACB\u9078\u64C7\u5730\u57FA\u5167\u7684\u4F4D\u7F6E");let{p:a,name:l}=o;if(xt.length&&Tt(a,xt.at(-1))<.06)return Zt("\u5169\u9EDE\u8DDD\u96E2\u904E\u8FD1");if(Ai(a)&&(!za(a)||X==="cable"))return Zt(X==="street"?"\u99AC\u8DEF\u8ACB\u907F\u958B\u6C34\u57DF":"\u8ACB\u9078\u64C7\u4E7E\u5730\uFF0C\u8DE8\u6C34\u8ACB\u7528\u6A4B\u6881");xt.push(a),tn(),xt.length===1&&Zt("\u8D77\u9EDE\u5DF2\u9078\u5B9A \xB7 "+l+(X==="cable"?"\uFF0C\u8ACB\u9EDE\u9078\u7D42\u7AD9":"\uFF0C\u8ACB\u9EDE\u4E0B\u4E00\u9EDE")),document.querySelector("aside").scrollTop=9999;return}let t=new fa,e=new vt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2);if(t.setFromCamera(e,Ye),X==="demolish"){let o=t.intersectObjects([Xs,zl,...cs])[0];o&&(t.far=o.distance+.08);let a=t.intersectObjects(Me.children,!1).find(l=>l.object.visible&&l.object.userData.work)?.object.userData.work;yn=v.works.indexOf(a),xt=a?[a.pts[0]]:[],tn(),a||Zt("\u8ACB\u9EDE\u9078\u8981\u62C6\u9664\u7684\u5EFA\u7BC9\u6216\u8DEF\u7DDA"),document.querySelector("aside").scrollTop=9999;return}if(X==="look"){let o=n.pointerType==="touch"?22:12;Vi=zs=-1;let a=t.intersectObjects(Me.children,!1)[0]?.object.userData.work;if(xn(a?.k)){D("details").innerHTML="<b>"+Lt[a.k][0]+"</b><br>\u53F0\u9762\u9AD8\u5EA6 "+Math.round(a.level*1e3)+" m \xB7 \u53EF\u76F4\u63A5\u5B89\u7F6E\u5EFA\u7BC9";return}if(a?.k==="street"){D("details").innerHTML="<b>\u99AC\u8DEF</b>\u3000"+Hn(a).km.toFixed(2)+" km<br>"+(a.closed?"\u5DF2\u5C01\u9589":Sr.some(l=>l.work===a)?"\u5DF2\u9023\u63A5\u806F\u5916\u9053\u8DEF\uFF0C\u53EF\u5728\u8DEF\u65C1\u8A2D\u7F6E\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u3002":"\u5F85\u63A5\u901A\u806F\u5916\u9053\u8DEF");return}if(a&&se(a.k)){zs=v.works.indexOf(a),Ti();return}if(wa.forEach((l,h)=>{if(!l.visible&&!l.userData.car?.visible)return;let c=l.position.clone().project(Ye),u=Math.hypot((c.x-e.x)*innerWidth/2,(c.y-e.y)*innerHeight/2);u<o&&(Vi=h,o=u)}),Vi>=0){Ti();return}}if(X==="plant"&&Mn()==="erase"&&!+D("spread").value){let o=Nl(t);o&&(t.far=o.distance+.001);let a=t.intersectObjects([...Ua,...t0,...wr.children],!1).find(l=>{let h=l.object.userData.plants?.[l.instanceId];return h&&!h.hidden});if(a){xt.push(a.object.userData.plants[a.instanceId].p.slice()),tn(),D("panel").scrollTop=9999;return}}let i=Nl(t);if(!i)return Zt("\u8ACB\u5728\u5730\u5716\u7BC4\u570D\u5167\u9078\u9EDE");let s=[i.point.x,i.point.z];if(fr(X)&&(s=Do(s)),zn(...s)>Mi-.15)return Zt("\u8ACB\u5728\u5730\u57FA\u5167\u5074\u65BD\u5DE5");let r=Ld(s,!0);if(X==="look"||X==="close"){let o=t.intersectObjects(Me.children,!1)[0],a=o?.object.userData.work;if(a&&Oe(a.k)){let l=o.point;r={id:v.works.indexOf(a),o:a,d:0,q:Ut([l.x,l.z],a.pts).q}}}if(X==="look"){let o=v.works.find(a=>se(a.k)&&Tt(a.pts[0],s)<.32);o?(zs=v.works.indexOf(o),Ti()):r.d<.25?D("details").innerHTML="<b>"+Lt[r.o.k][0]+(r.o.k==="path"?" \xB7 "+Xl[r.o.paving||"dirt"][0]:"")+"</b>\u3000"+Hn(r.o).km.toFixed(2)+" km<br>"+(r.o.closed?"\u5DF2\u5C01\u9589":Ha.some(a=>a.links.some(l=>l.id===r.id))?"\u5DF2\u9023\u63A5\u767B\u5C71\u53E3":"\u5C1A\u672A\u9023\u901A"):tn();return}if(X==="close"){if(r.d>.3)return yn=-1,xt=[],tn(),Zt("\u8ACB\u9EDE\u9078\u99AC\u8DEF\u3001\u6B65\u9053\u3001\u6A4B\u6881\u6216\u7E9C\u8ECA");yn=r.id,xt=[r.q]}else if(hn(X))Ds=null,xt=[W0(s)],os=uf(xt[0]);else{if(xt.length&&Tt(s,xt.at(-1))<.06)return Zt(ot||"\u5DF2\u9078\u53D6\u6B64\u4F4D\u7F6E\uFF0C\u8ACB\u78BA\u8A8D\u65BD\u5DE5\u6216\u53E6\u9078\u4F4D\u7F6E\u3002");fs(X)&&Hl.set(s,Ue),xt.push(s)}tn(),document.querySelector("aside").scrollTop=9999}window.addEventListener("keydown",n=>{Ci&&n.key==="Escape"&&Gs("look")});function ni(){us=!0,vi(),D("angles").textContent=Math.round(ve.radToDeg(Ae)%360+360)%360+"\xB0 \uFF0F "+Math.round(ve.radToDeg(Je))+"\xB0";let n=ce,t=n*innerHeight/innerWidth,e=Ed()?0:n*115/innerWidth,i=Ed()?t*.135:0;Ye.left=-n/2-e,Ye.right=n/2-e,Ye.top=t/2-i,Ye.bottom=-t/2-i,Ye.position.copy(Pn).add(new et(75*Math.cos(Je)*Math.sin(Ae),75*Math.sin(Je),75*Math.cos(Je)*Math.cos(Ae))),Ye.lookAt(Pn),Ye.updateProjectionMatrix(),Ye.updateMatrixWorld();let s=[];Km.forEach((r,o)=>{let[,a,l]=zd[o];r.position.set(a,It(a,l)+.49,l),r.scale.set(95*n/innerWidth,21*n/innerWidth,1);let h=r.position.clone().project(Ye);r.visible=ml&&ce>6&&!(le.islands?o>=9&&ce>13:ce>28&&[1,3,4,7,10,12].includes(o))&&!s.some(c=>Math.abs(c.x-h.x)*innerWidth<200&&Math.abs(c.y-h.y)*innerHeight<50),r.visible&&s.push(h)})}function ng(){Pn.set(en[0]+.05,le.islands?It(...en):.27,en[1]-.5),Ae=0,Je=.69,ce=le.islands?ze(6.5*innerWidth/innerHeight,8,12):Math.min(8,4.45*innerWidth/innerHeight),ni()}function NS(){Pn.set(16,0,le.islands?11.6:10),Je=le.islands?.79:.72,Ae=0,ce=Math.max(Ed()?40:39*innerWidth/Math.max(390,innerWidth-278),(le.islands?36.5:31)*innerWidth/innerHeight),ni()}function vf(n){ce=Math.min(110,Math.max(1.8,ce*n)),ni()}D("reset").onclick=NS;D("plus").onclick=()=>vf(.75);D("minus").onclick=()=>vf(1.33);D("turn").onclick=()=>{Ae+=Math.PI/4,ni()};Be.onwheel=n=>{n.preventDefault(),vf(Math.exp(n.deltaY*.001))};var te,Uo=!1;Be.tabIndex=0;Be.addEventListener("keydown",n=>{if(!(n.key!=="Enter"||n.repeat||n.isComposing||!ps()||X==="look")){if(n.preventDefault(),D("drawer").hidden&&Oo(!1),!xt.length)return Zt("\u8ACB\u5148\u5728\u5730\u5716\u4E0A\u9078\u9EDE");if(D("build").disabled)return Zt(ot||"\u8ACB\u6AA2\u67E5\u65BD\u5DE5\u689D\u4EF6");D("build").click()}});window.addEventListener("keydown",n=>{Ci&&n.code==="Space"&&!n.repeat&&(n.preventDefault(),Uo=!0,Be.style.cursor="grab")});window.addEventListener("keyup",n=>{n.code==="Space"&&(Uo=!1,te||(Be.style.cursor=""))});var jn=new Map,Fi=null;function ig(){let[n,t]=jn.values();return t?{x:(n.x+t.x)/2,y:(n.y+t.y)/2,d:Math.max(8,Math.hypot(t.x-n.x,t.y-n.y)),r:Math.atan2(t.y-n.y,t.x-n.x)}:{x:n.x,y:n.y}}function sg(n){let t=ce/innerWidth,e=ce/(Ye.right-Ye.left),i=(n.x-innerWidth/2)*t+(Ye.left+Ye.right)*e/2,s=((n.y-innerHeight/2)*t-(Ye.top+Ye.bottom)*e/2)/Math.sin(Je);return new et(i*Math.cos(Ae)+s*Math.sin(Ae),0,-i*Math.sin(Ae)+s*Math.cos(Ae))}function rg(n){if(!jn.size){Fi=null;return}let t=ig();Fi={p:t,tap:n,anchor:sg(t).add(Pn),angle:Ae,pitch:Je,span:ce,mode:X,phase:v.phase}}function og(n){if(!jn.has(n.pointerId)||(jn.set(n.pointerId,{x:n.clientX,y:n.clientY}),jn.size>2))return;let t=Fi,e=ig(),i=t.p;t.tap&&Math.hypot(e.x-i.x,e.y-i.y)<9||(t.tap=!1,jn.size===2&&(ce=ve.clamp(t.span*i.d/e.d,1.8,110),Ae=t.angle+Math.atan2(Math.sin(e.r-i.r),Math.cos(e.r-i.r)),Je=ve.clamp(t.pitch+(e.y-i.y)*.005,.24,1.49)),Pn.copy(t.anchor).sub(sg(e)),ni())}function ag(n,t){if(!jn.has(n.pointerId))return;!t&&Fi.tap&&Math.hypot(n.clientX-Fi.p.x,n.clientY-Fi.p.y)>=9&&og(n);let e=!t&&Fi.tap&&Fi.mode===X&&Fi.phase===v.phase;jn.delete(n.pointerId),rg(!1),e&&Ci&&document.elementFromPoint(n.clientX,n.clientY)===Be&&(Be.focus({preventScroll:!0}),Fl(n))}function Ql(){jn.clear(),Fi=null,Uo=!1,Na(),vi()}window.addEventListener("blur",Ql);document.addEventListener("visibilitychange",()=>{document.hidden&&Ql()});Be.oncontextmenu=n=>n.preventDefault();Be.onpointerdown=n=>{if(n.pointerType==="touch"){if(n.preventDefault(),te||!Ci)return;jn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Be.setPointerCapture(n.pointerId),rg(jn.size===1);return}if(!jn.size&&(te&&te.id===n.pointerId&&Na(),!(te||n.button>2||n.isPrimary===!1))){if(n.preventDefault(),te={id:n.pointerId,x:n.clientX,y:n.clientY,pan:n.button===1||Uo,draw:n.button===0&&!Uo,moved:!1},Be.setPointerCapture&&Be.setPointerCapture(n.pointerId),te.draw&&X!=="look"&&ps()){Be.focus({preventScroll:!0}),te.buildMode=X;let t=xt.length,e=t&&(Oe(X)||X==="river")?Ge(xt.at(-1)).project(Ye):null,i=e&&Math.hypot((e.x+1)*innerWidth/2-n.clientX,(1-e.y)*innerHeight/2-n.clientY)<28;Fl(n),te.line=(Oe(X)||X==="river")&&xt.length>0&&(!t||xt.length===t&&i)&&!(vr(X)&&xt.length>=2)}Be.style.cursor=te.pan?"grabbing":"move"}};function cg(n){if(n.pointerType==="touch")return og(n);if(!te||te.id!==n.pointerId)return;if(te.buildMode){te.line&&X===te.buildMode&&(Vs=n);return}let t=n.clientX-te.x,e=n.clientY-te.y,i=ce/innerWidth;!te.moved&&Math.hypot(t,e)<(te.draw?5:1)||(te.moved=!0,te.x=n.clientX,te.y=n.clientY,te.pan?(Pn.x-=i*(t*Math.cos(Ae)+e*Math.sin(Ae)/Math.sin(Je)),Pn.z-=i*(-t*Math.sin(Ae)+e*Math.cos(Ae)/Math.sin(Je))):(Ae-=t*.008,Je=ve.clamp(Je+e*.006,.24,1.49)),ni())}window.addEventListener("pointermove",cg);function Na(){te=null,Be.style.cursor=Uo?"grab":""}Be.onpointercancel=Be.onlostpointercapture=n=>{n.pointerType==="touch"?ag(n,!0):te?.id===n.pointerId&&Na()};window.addEventListener("pointerup",n=>{if(n.pointerType==="touch")return ag(n,!1);if(!te||te.id!==n.pointerId)return;if(te.buildMode){let e=te.line&&X===te.buildMode&&Math.hypot(n.clientX-te.x,n.clientY-te.y)>=16;Na(),vi(),e&&n.target===Be&&Fl(n);return}cg(n);let t=te.draw&&!te.moved;Na(),t&&Fl(n)});window.onresize=()=>{Ql(),Vn.setSize(innerWidth,innerHeight),ni()};var yi=null,Ci=!1,lg=D("landing"),Xa=D("difficulty"),as=D("progressMode"),ls,Ia;function Od(n){try{let t=JSON.parse(localStorage.getItem(n));return t&&jl(t)?t:null}catch{return null}}function hg(){ls=Od(Ll),Ia=Od(xf),Xa.value=v.difficulty,ug(),D("enterPark").disabled=!1}function ug(){let n=Xa.value;as.replaceChildren(),n===v.difficulty&&as.add(new Option("\u76EE\u524D\u5712\u5340 \xB7 \u7B2C "+v.day+" \u65E5","current")),n==="showcase"&&Ia&&as.add(new Option("\u7E7C\u7E8C\u5C55\u793A","demo")),as.add(new Option(n==="showcase"?"\u5168\u65B0\u5C55\u793A":"\u65B0\u5712\u5340","new")),ls?.difficulty===n&&as.add(new Option("\u4E0A\u4E00\u5C40 \xB7 \u7B2C "+ls.day+" \u65E5","previous")),yf()}function yf(){let n=Xa.value,t=as.value,[e,i,s]=Er[n],r={current:v,previous:ls,demo:Ia}[t];D("saveBrief").textContent=r?le.name+"\u3000\xB7\u3000"+e+"\u3000\u7B2C "+r.day+" \u65E5\u3000\xB7\u3000"+jt(r.cash)+(r===v?"\u3000\xB7\u3000"+Gi.toFixed(1)+" km":""):"\u8D77\u59CB\u8CC7\u91D1 "+jt(i)+"\u3000\xB7\u3000"+e;let o={easy:"\u5169\u689D\u5B8C\u6574\u6B65\u9053\uFF0C\u6240\u6709\u8A2D\u65BD\u9F4A\u5099",normal:"\u4E00\u689D\u6CE5\u571F\u6B65\u9053\uFF0C\u57FA\u672C\u8A2D\u65BD\u9F4A\u5099",hard:"\u50C5\u904A\u5BA2\u4E2D\u5FC3\uFF0C\u9700\u5EFA\u6B65\u9053\u8207\u4EA4\u901A\u8A2D\u65BD",showcase:le.summary||"\u6B65\u9053\u8986\u84CB\u7D04 70%\uFF0C\u4E32\u9023\u4E09\u6E56\u8207\u5169\u5EA7\u6A4B"};D("levelNote").title=r&&(t!=="current"||v.spent||v.day>1||v.phase!=="build")?"":s,D("levelNote").textContent=r&&t!=="current"?"\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\uFF0C\u5F9E\u7B2C "+r.day+" \u65E5\u7E7C\u7E8C\u7D93\u71DF\u3002":t==="current"&&(v.spent||v.day>1||v.phase!=="build")?"\u76EE\u524D\u5712\u5340 \xB7 "+Gi.toFixed(1)+" km \u6B65\u9053\uFF0C\u53E3\u7891 "+Math.round(v.reputation??75)+" \u5206\u3002":o[n],D("enterPark").textContent=(n==="showcase"?r?"\u7E7C\u7E8C\u5C55\u793A":Ia?"\u91CD\u8A2D\u5C55\u793A":"\u9032\u5165\u5C55\u793A":t==="previous"?"\u8B80\u53D6\u4E0A\u4E00\u5C40":t==="new"?"\u5EFA\u7ACB\u65B0\u5712\u5340":v.day>1||v.spent||v.phase!=="build"||v.garden.length?"\u7E7C\u7E8C\u7D93\u71DF":"\u958B\u59CB\u7D93\u71DF")+"\u3000\u25B6",D("slotHint").textContent=(t==="new"?n==="showcase"?Ia?"\u5C07\u53D6\u4EE3\u5C55\u793A\u5B58\u6A94\u3002":"\u5C55\u793A\u9032\u5EA6\u7368\u7ACB\u5132\u5B58\u3002":"\u76EE\u524D\u5712\u5340\u5C07\u4FDD\u7559\u70BA\u4E0A\u4E00\u5C40\u3002":ls?"\u4E0A\u4E00\u5C40 \xB7 "+Er[ls.difficulty][0]+"\u3000\u7B2C "+ls.day+" \u65E5":"")+(xt.length&&t!=="current"?" \u672A\u65BD\u5DE5\u8349\u7A3F\u5C07\u6E05\u9664\u3002":"")}Xa.onchange=ug;as.onchange=yf;D("enterPark").onclick=()=>{let n=Xa.value,t=as.value;if(n==="showcase")return SS(t==="demo");if(t==="current")return Ol();try{if(Ca||localStorage.getItem(Pl)!==(Ns||null)||t==="previous"&&JSON.stringify(Od(Ll))!==JSON.stringify(ls))throw Error();localStorage.setItem(Ll,Lo())}catch{D("slotHint").textContent="\u7121\u6CD5\u4FDD\u7559\u4E0A\u4E00\u5C40\uFF0C\u8ACB\u78BA\u8A8D\u5132\u5B58\u6B0A\u9650\u6216\u91CD\u65B0\u8F09\u5165\u3002";return}t==="previous"?Ar(ls):Ul(n),Ol(),bn()};function Ol(){if(Ci)return;Ci=!0,lg.hidden=!0,document.body.classList.remove("onCover");let n=window.parkAccount;yi=n?.beginSession()||null,v.difficulty!=="showcase"&&n?.recordPlay(yi),Hi=!0,ba=performance.now()}function dg(){Ci&&(bn(),v.difficulty==="showcase"&&_l&&(Ar(_l),_l=null,Zt("\u5DF2\u8FD4\u56DE\u539F\u672C\u5712\u5340\u3002")),yi=null,Ci=!1,Ql(),D("stats").hidden=D("weatherPanel").hidden=!0,document.body.classList.add("onCover"),lg.hidden=!1,hg())}function FS(n){if(v.difficulty==="showcase"||!yi||yi.u.uid!==window.parkAccount?.memberId())return;let t={ended:Date.now(),mode:Er[v.difficulty][0],day:n.day,entries:n.daily.entries,meters:Math.round(Gi*1e3),income:n.income,net:n.net,done:n.done,back:n.back,beds:n.daily.beds,reputation:n.reputation};window.parkAccount.finishSession(yi,t).catch(()=>{}),yi=window.parkAccount.beginSession()}var bo=D("movieBox"),ko=D("parkMovie");D("tryDemo").onclick=()=>{bo.showModal(),ko.currentTime=0,ko.play().catch(()=>{})};bo.addEventListener("close",()=>ko.pause());bo.addEventListener("click",n=>{if(n.target===bo){let e=bo.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&bo.close()}let t=n.target.closest("[data-seconds]");t&&(ko.currentTime=Number(t.dataset.seconds),ko.play().catch(()=>{}))});ko.addEventListener("error",()=>{D("movieError").hidden=!1});D("goHome").onclick=dg;D("preferences").onclick=()=>D("settings").showModal();D("quality").onchange=()=>{Vn.setPixelRatio(Math.min(devicePixelRatio,Number(D("quality").value))),window.onresize()};var Vm;document.addEventListener("click",n=>{if(!D("soundFx").checked||!n.target.closest("button,input")||!window.AudioContext)return;Vm??=new AudioContext;let t=Vm,e=t.createOscillator(),i=t.createGain(),s=t.currentTime;e.frequency.value=650,i.gain.value=.038,i.gain.exponentialRampToValueAtTime(1e-4,s+.065),e.connect(i).connect(t.destination),e.start(),e.stop(s+.07)});function OS(){let{availWidth:n,availHeight:t,availLeft:e=0,availTop:i=0}=window.screen,s=Math.min(1024,n-16),r=Math.min(820,t-80),o=Math.round(ze(window.screenX+(window.outerWidth-s)/2,e,e+n-s)),a=Math.round(ze(window.screenY+(window.outerHeight-r)/2,i,i+t-r-70)),l=window.open("./guide.html","mountainGuide","popup=yes,resizable=yes,scrollbars=yes,width="+s+",height="+r+",left="+o+",top="+a);l?l.focus():alert("\u8ACB\u5141\u8A31\u958B\u555F\u5F48\u51FA\u5F0F\u8996\u7A97\uFF0C\u518D\u9EDE\u4E00\u6B21\u73A9\u6CD5\u8AAA\u660E\u3002")}D("playGuide").onclick=D("parkGuide").onclick=OS;for(let n of document.querySelectorAll("[data-dismiss]"))n.onclick=()=>n.closest("dialog").close();D("showStats").onclick=async()=>{D("playStats").showModal(),D("parkTotals").innerHTML=gn("\u76EE\u524D\u5712\u5340 \xB7 "+Er[v.difficulty][0])+Kn([["\u7D93\u71DF\u65E5\u6578",v.day],["\u6B65\u9053\u7E3D\u9577",Gi.toFixed(2)+" km"],["\u8A2D\u65BD",v.works.filter(n=>se(n.k)).length+" \u5EA7"],["\u53E3\u7891",Math.round(v.reputation??75)+" \u5206"]])+ue("\u53EF\u7528\u8CC7\u91D1",jt(v.cash))+(v.lastReport?ue("\u4E0A\u6B21\u7D50\u7B97\u6DE8\u984D",jt(v.lastReport.net)):""),D("totals").textContent="\u8B80\u53D6\u904A\u73A9\u6B21\u6578\u2026";try{let[n,t,e,i]=await window.parkAccount.playTotals();D("totals").innerHTML=gn(n+" \xB7 \u6BCF\u6B21\u9032\u5165\u7D93\u71DF\u8A08\u4E00\u6B21\uFF0C\u5C55\u793A\u9664\u5916")+[["\u6703\u54E1\u904A\u73A9",t],["\u8A2A\u5BA2\u904A\u73A9",e],["\u5408\u8A08\u904A\u73A9",i]].map(([s,r])=>ue(s,r.toLocaleString("zh-TW")+" \u6B21")).join("")}catch{D("totals").textContent="\u904A\u73A9\u6B21\u6578\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\u3002"}};D("account").onclick=()=>{window.parkAccount||alert("\u6703\u54E1\u670D\u52D9\u5C1A\u672A\u8F09\u5165\uFF0C\u53EF\u76F4\u63A5\u4EE5\u8A2A\u5BA2\u958B\u59CB\u7D93\u71DF\u3002")};window.addEventListener("identitychange",()=>{yi&&yi.u.uid!==window.parkAccount?.memberId()&&(yi=null)});window.onresize();TS();hg();function BS(n){let t=Eo();for(;!bi&&v.phase!=="build"&&n>1e-9;){let e=v.phase==="closing",i=e?12:sf(),s=v.hour<6?6:v.hour<18?18:24,r=Math.min(.025,n*i/9,e?1/0:s-v.hour);L0(r),n-=r*9/i}t!==Eo()&&Yl()}var ba=performance.now(),Hm=0;Vn.setAnimationLoop(n=>{if(!Ci){ba=n;return}let t=Math.min(.35,Math.max(0,(n-ba)/1e3));if(qb(n,Math.min(.5,Math.max(0,(n-ba)/1e3))),ba=n,BS(t),v.phase!=="build"&&Wa(),v.phase!=="build"&&n-Hm>300&&(Ti(),Hm=n),Vs){Hi=!0;let e=Vs;Vs=null,eg(e)}(Hi||v.phase!=="build"||Vn.shadowMap.needsUpdate)&&(Vn.render($e,Ye),Hi=!1)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
