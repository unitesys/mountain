(()=>{var no=([n,t],e,i)=>[n+i*Math.cos(e),t+i*Math.sin(e)],kp=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e),Jh=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]);function Lp({lakes:n,bank:t,basin:e,sea:i,distance:s,radius:r}){let o=(m,p)=>t?t(...m):(e(...m,p)-1)*Math.min(p[2],p[3]),a=m=>!i||s(...m)<r-.23,c=m=>n.findIndex(p=>o(m,p)<.95);function h(m){let p=c(m);if(p<0)return;let w=n[p];if(o(m,w)<0)return;let _,C=1/0;for(let T=0;T<32;T++){let E=T*Math.PI/16,I=o(no(m,E,.65),w);I<C&&(_=E,C=I)}for(let T=.35;T<1.25;T+=.05){let E=no(m,_,T);if(a(E)&&o(E,w)<-.24)return{lake:p,q:E}}}function l(m){let p=n[c(m)];if(!p||o(m,p)<-.55||o(m,p)>.45)return m;let w=m;for(let _=0;_<24;_++){let C=no(m,_*Math.PI/12,.15);o(C,p)>o(w,p)&&(w=C)}let v=Math.atan2(w[1]-m[1],w[0]-m[0]);for(let _=0;_<=1.2;_+=.05){let C=no(m,v,_);if(o(C,p)>.49)return C}return m}let u=new WeakMap,f=[];function d(m){f=m,u=new WeakMap}function g(m,p){let w=u.get(m);w||(w=new WeakMap,u.set(m,w));let v=p||m;return w.has(v)||w.set(v,x(m,p)),w.get(v)}function x(m,p){let w=n[m.lake],v=m.q,_=p?.q,C=S=>a(S)&&o(S,w)<-.16&&!f.some(([b,P,U,V])=>S[0]>b-.19&&S[0]<P+.19&&S[1]>U-.19&&S[1]<V+.19);function T(S,b){let P=Math.ceil(Jh(S,b)/.06);for(let U=1;U<=P;U++)if(!C(kp(S,b,U/P)))return!1;return!0}if(!_){for(let S=Math.min(2.5,w[3]*.6);S>.06;S*=.72)for(let b=0;b<16;b++){let P=b*Math.PI/8,U=no(v,P,S),V=[v];for(let H=1;H<=24;H++){let N=H===24?v:no(U,P+Math.PI+H*Math.PI/12,S);if(!T(V.at(-1),N))break;V.push(N)}if(V.length===25)return V}return null}if(m.lake!==p.lake)return null;if(T(v,_))return[v,_];let E=[{p:v,x:0,z:0}],I=new Set(["0,0"]);for(let S=0;S<E.length;S++){let b=E[S];if(Jh(b.p,_)<.45&&T(b.p,_)){let P=[_];for(let U=b;U;U=U.prev)U.prev&&T(P[0],U.prev.p)||P.unshift(U.p);return P}for(let P=-1;P<=1;P++)for(let U=-1;U<=1;U++){let V=b.x+P,H=b.z+U,N=V+","+H;if(I.has(N))continue;let q=[v[0]+V*.23,v[1]+H*.23];if(!C(q)){I.add(N);continue}T(b.p,q)&&(I.add(N),E.push({p:q,x:V,z:H,prev:b}))}}return null}return{berth:h,snap:l,route:g,setObstacles:d}}function Dp(n,t){for(let e=1;e<n.length;e++){let i=n[e-1],s=n[e],r=Jh(i,s);if(t<=r||e===n.length-1)return{q:kp(i,s,Math.min(1,t/(r||1))),yaw:Math.atan2(s[0]-i[0],s[1]-i[1])};t-=r}}var ix=0,Up=1,sx=2;var Jm=1,nd=2,ms=3,Zi=0,On=1,Ge=2,Xs=0,So=1,pl=2,Np=3,Fp=4,rx=5,Ir=100,ox=101,ax=102,cx=103,lx=104,hx=200,ux=201,fx=202,dx=203,Iu=204,Pu=205,px=206,mx=207,gx=208,xx=209,vx=210,_x=211,yx=212,Mx=213,bx=214,ku=0,Lu=1,Du=2,Co=3,Uu=4,Nu=5,Fu=6,Ou=7,$m=0,wx=1,Sx=2,qs=0,Tx=1,Ex=2,Ax=3,Cx=4,Rx=5,Ix=6,Px=7;var Km=300,Ro=301,Io=302,Bu=303,zu=304,Wl=306,Po=1e3,kr=1001,Vu=1002,$n=1003,kx=1004;var kc=1005;var qi=1006,$h=1007;var Lr=1008;var _s=1009,jm=1010,Qm=1011,Oa=1012,id=1013,Dr=1014,Yi=1015,Ya=1016,sd=1017,rd=1018,ko=1020,t0=35902,e0=1021,n0=1022,Ti=1023,i0=1024,s0=1025,To=1026,Lo=1027,od=1028,ad=1029,r0=1030,cd=1031;var ld=1033,ll=33776,hl=33777,ul=33778,fl=33779,Hu=35840,Gu=35841,Wu=35842,Xu=35843,qu=36196,Yu=37492,Zu=37496,Ju=37808,$u=37809,Ku=37810,ju=37811,Qu=37812,tf=37813,ef=37814,nf=37815,sf=37816,rf=37817,of=37818,af=37819,cf=37820,lf=37821,dl=36492,hf=36494,uf=36495,o0=36283,ff=36284,df=36285,pf=36286;var ml=2300,mf=2301,Kh=2302,Op=2400,Bp=2401,zp=2402;var Lx=3200,Dx=3201;var a0=0,Ux=1,Ws="",fn="srgb",Vo="srgb-linear",Xl="linear",we="srgb";var io=7680;var Vp=519,Nx=512,Fx=513,Ox=514,c0=515,Bx=516,zx=517,Vx=518,Hx=519,gf=35044,l0=35048;var Hp="300 es",gs=2e3,gl=2001,Ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gp=1234567,La=Math.PI/180,Ba=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function dn(n,t,e){return Math.max(t,Math.min(e,n))}function hd(n,t){return(n%t+t)%t}function Gx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Wx(n,t,e){return n!==t?(e-n)/(t-n):0}function Da(n,t,e){return(1-e)*n+e*t}function Xx(n,t,e,i){return Da(n,t,1-Math.exp(-e*i))}function qx(n,t=1){return t-Math.abs(hd(n,t*2)-t)}function Yx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Zx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $x(n,t){return n+Math.random()*(t-n)}function Kx(n){return n*(.5-Math.random())}function jx(n){n!==void 0&&(Gp=n);let t=Gp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qx(n){return n*La}function tv(n){return n*Ba}function ev(n){return(n&n-1)===0&&n!==0}function nv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function iv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sv(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+i)/2),l=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*l,c*u,c*f,a*h);break;case"YZY":n.set(c*f,a*l,c*u,a*h);break;case"ZXZ":n.set(c*u,c*f,a*l,a*h);break;case"XZX":n.set(a*l,c*g,c*d,a*h);break;case"YXY":n.set(c*d,a*l,c*g,a*h);break;case"ZYZ":n.set(c*g,c*d,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Se={DEG2RAD:La,RAD2DEG:Ba,generateUUID:xs,clamp:dn,euclideanModulo:hd,mapLinear:Gx,inverseLerp:Wx,lerp:Da,damp:Xx,pingpong:qx,smoothstep:Yx,smootherstep:Zx,randInt:Jx,randFloat:$x,randFloatSpread:Kx,seededRandom:jx,degToRad:Qx,radToDeg:tv,isPowerOfTwo:ev,ceilPowerOfTwo:nv,floorPowerOfTwo:iv,setQuaternionFromProperEuler:sv,normalize:ye,denormalize:wi},Et=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class n{constructor(t,e,i,s,r,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h)}set(t,e,i,s,r,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],l=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],w=s[1],v=s[4],_=s[7],C=s[2],T=s[5],E=s[8];return r[0]=o*x+a*w+c*C,r[3]=o*m+a*v+c*T,r[6]=o*p+a*_+c*E,r[1]=h*x+l*w+u*C,r[4]=h*m+l*v+u*T,r[7]=h*p+l*_+u*E,r[2]=f*x+d*w+g*C,r[5]=f*m+d*v+g*T,r[8]=f*p+d*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-i*r*l+i*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=l*o-a*h,f=a*c-l*r,d=h*r-o*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*h-l*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-h*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jh.makeScale(t,e)),this}rotate(t){return this.premultiply(jh.makeRotation(-t)),this}translate(t,e){return this.premultiply(jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jh=new Jt;function h0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function xl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rv(){let n=xl("canvas");return n.style.display="block",n}var Wp={};function Pa(n){n in Wp||(Wp[n]=!0,console.warn(n))}function ov(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function av(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cv(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:Vo,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===we&&(n.r=vs(n.r),n.g=vs(n.g),n.b=vs(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===we&&(n.r=Eo(n.r),n.g=Eo(n.g),n.b=Eo(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ws?Xl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Eo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xp=[.64,.33,.3,.6,.15,.06],qp=[.2126,.7152,.0722],Yp=[.3127,.329],Zp=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[Vo]:{primaries:Xp,whitePoint:Yp,transfer:Xl,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:qp,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:Xp,whitePoint:Yp,transfer:we,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:qp,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var so,xf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{so===void 0&&(so=xl("canvas")),so.width=t.width,so.height=t.height;let i=so.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=so}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vs(e[i]/255)*255):e[i]=vs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lv=0,vl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qh(s[o].image)):r.push(Qh(s[o]))}else r=Qh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hv=0,Bn=class n extends Ys{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=kr,s=kr,r=qi,o=Lr,a=Ti,c=_s,h=n.DEFAULT_ANISOTROPY,l=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=xs(),this.name="",this.source=new vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Km)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Po:t.x=t.x-Math.floor(t.x);break;case kr:t.x=t.x<0?0:1;break;case Vu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Po:t.y=t.y-Math.floor(t.y);break;case kr:t.y=t.y<0?0:1;break;case Vu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Km;Bn.DEFAULT_ANISOTROPY=1;var We=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],l=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,_=(d+1)/2,C=(p+1)/2,T=(l+f)/4,E=(u+x)/4,I=(g+m)/4;return v>_&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=E/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=I/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=E/r,s=I/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(f-l)/w,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vf=class extends Ys{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new vl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ys=class extends vf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_l=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _f=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],h=i[s+1],l=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||h!==d||l!==g){let m=1-a,p=c*f+h*d+l*g+u*x,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),T=Math.atan2(C,p*w);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}let _=a*w;if(c=c*m+f*_,h=h*m+d*_,l=l*m+g*_,u=u*m+x*_,m===1-a){let C=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=C,h*=C,l*=C,u*=C}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],l=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+l*u+c*d-h*f,t[e+1]=c*g+l*f+h*u-a*d,t[e+2]=h*g+l*d+a*f-c*u,t[e+3]=l*g-a*u-c*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(i/2),l=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*l*u+h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u-f*d*g;break;case"YXZ":this._x=f*l*u+h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u+f*d*g;break;case"ZXY":this._x=f*l*u-h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u-f*d*g;break;case"ZYX":this._x=f*l*u-h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u+f*d*g;break;case"YZX":this._x=f*l*u+h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u-f*d*g;break;case"XZY":this._x=f*l*u-h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(l-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=i*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-i*h,this._z=r*l+o*h+i*c-s*a,this._w=o*l-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-e)*l)/h,f=Math.sin(e*l)/h;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($p.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($p.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*i),l=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*h+o*u-a*l,this.y=i+c*l+a*h-r*u,this.z=s+c*u+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tu.copy(this).projectOnVector(t),this.sub(tu)}reflect(t){return this.sub(tu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tu=new D,$p=new Zs,Ei=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lc.copy(i.boundingBox)),Lc.applyMatrix4(t.matrixWorld),this.union(Lc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),Dc.subVectors(this.max,Ma),ro.subVectors(t.a,Ma),oo.subVectors(t.b,Ma),ao.subVectors(t.c,Ma),Os.subVectors(oo,ro),Bs.subVectors(ao,oo),wr.subVectors(ro,ao);let e=[0,-Os.z,Os.y,0,-Bs.z,Bs.y,0,-wr.z,wr.y,Os.z,0,-Os.x,Bs.z,0,-Bs.x,wr.z,0,-wr.x,-Os.y,Os.x,0,-Bs.y,Bs.x,0,-wr.y,wr.x,0];return!eu(e,ro,oo,ao,Dc)||(e=[1,0,0,0,1,0,0,0,1],!eu(e,ro,oo,ao,Dc))?!1:(Uc.crossVectors(Os,Bs),e=[Uc.x,Uc.y,Uc.z],eu(e,ro,oo,ao,Dc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hs=[new D,new D,new D,new D,new D,new D,new D,new D],_i=new D,Lc=new Ei,ro=new D,oo=new D,ao=new D,Os=new D,Bs=new D,wr=new D,Ma=new D,Dc=new D,Uc=new D,Sr=new D;function eu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Sr.fromArray(n,r);let a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),c=t.dot(Sr),h=e.dot(Sr),l=i.dot(Sr);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var uv=new Ei,ba=new D,nu=new D,Ms=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):uv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(nu)),this.expandByPoint(ba.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},us=new D,iu=new D,Nc=new D,zs=new D,su=new D,Fc=new D,ru=new D,Do=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){iu.copy(t).add(e).multiplyScalar(.5),Nc.copy(e).sub(t).normalize(),zs.copy(this.origin).sub(iu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Nc),a=zs.dot(this.direction),c=-zs.dot(Nc),h=zs.lengthSq(),l=Math.abs(1-o*o),u,f,d,g;if(l>0)if(u=o*c-a,f=o*a-c,g=r*l,u>=0)if(f>=-g)if(f<=g){let x=1/l;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(iu).addScaledVector(Nc,f),d}intersectSphere(t,e){us.subVectors(t.center,this.origin);let i=us.dot(this.direction),s=us.dot(us)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),l>=0?(r=(t.min.y-f.y)*l,o=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,o=(t.min.y-f.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,i,s,r){su.subVectors(e,t),Fc.subVectors(i,t),ru.crossVectors(su,Fc);let o=this.direction.dot(ru),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zs.subVectors(this.origin,t);let c=a*this.direction.dot(Fc.crossVectors(zs,Fc));if(c<0)return null;let h=a*this.direction.dot(su.cross(zs));if(h<0||c+h>o)return null;let l=-a*zs.dot(ru);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class n{constructor(t,e,i,s,r,o,a,c,h,l,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h,l,u,f,d,g,x,m)}set(t,e,i,s,r,o,a,c,h,l,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=l,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/co.setFromMatrixColumn(t,0).length(),r=1/co.setFromMatrixColumn(t,1).length(),o=1/co.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*l,d=o*u,g=a*l,x=a*u;e[0]=c*l,e[4]=-c*u,e[8]=h,e[1]=d+g*h,e[5]=f-x*h,e[9]=-a*c,e[2]=x-f*h,e[6]=g+d*h,e[10]=o*c}else if(t.order==="YXZ"){let f=c*l,d=c*u,g=h*l,x=h*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*h,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*l,d=c*u,g=h*l,x=h*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*l,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*l,d=o*u,g=a*l,x=a*u;e[0]=c*l,e[4]=g*h-d,e[8]=f*h+x,e[1]=c*u,e[5]=x*h+f,e[9]=d*h-g,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*h,g=a*c,x=a*h;e[0]=c*l,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*h,g=a*c,x=a*h;e[0]=c*l,e[4]=-u,e[8]=h*l,e[1]=f*u+x,e[5]=o*l,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*l,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fv,t,dv)}lookAt(t,e,i){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Vs.crossVectors(i,Yn),Vs.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Vs.crossVectors(i,Yn)),Vs.normalize(),Oc.crossVectors(Yn,Vs),s[0]=Vs.x,s[4]=Oc.x,s[8]=Yn.x,s[1]=Vs.y,s[5]=Oc.y,s[9]=Yn.y,s[2]=Vs.z,s[6]=Oc.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],l=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],w=i[3],v=i[7],_=i[11],C=i[15],T=s[0],E=s[4],I=s[8],S=s[12],b=s[1],P=s[5],U=s[9],V=s[13],H=s[2],N=s[6],q=s[10],rt=s[14],K=s[3],ct=s[7],vt=s[11],Tt=s[15];return r[0]=o*T+a*b+c*H+h*K,r[4]=o*E+a*P+c*N+h*ct,r[8]=o*I+a*U+c*q+h*vt,r[12]=o*S+a*V+c*rt+h*Tt,r[1]=l*T+u*b+f*H+d*K,r[5]=l*E+u*P+f*N+d*ct,r[9]=l*I+u*U+f*q+d*vt,r[13]=l*S+u*V+f*rt+d*Tt,r[2]=g*T+x*b+m*H+p*K,r[6]=g*E+x*P+m*N+p*ct,r[10]=g*I+x*U+m*q+p*vt,r[14]=g*S+x*V+m*rt+p*Tt,r[3]=w*T+v*b+_*H+C*K,r[7]=w*E+v*P+_*N+C*ct,r[11]=w*I+v*U+_*q+C*vt,r[15]=w*S+v*V+_*rt+C*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*h*u-r*a*f+i*h*f+s*a*d-i*c*d)+x*(+e*c*d-e*h*f+r*o*f-s*o*d+s*h*l-r*c*l)+m*(+e*h*u-e*a*d-r*o*u+i*o*d+r*a*l-i*h*l)+p*(-s*a*l-e*c*u+e*a*f+s*o*u-i*o*f+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],w=u*m*h-x*f*h+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*h-l*m*h-g*c*d+o*m*d+l*c*p-o*f*p,_=l*x*h-g*u*h+g*a*d-o*x*d-l*a*p+o*u*p,C=g*u*c-l*x*c-g*a*f+o*x*f+l*a*m-o*u*m,T=e*w+i*v+s*_+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=w*E,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*E,t[2]=(a*m*r-x*c*r+x*s*h-i*m*h-a*s*p+i*c*p)*E,t[3]=(u*c*r-a*f*r-u*s*h+i*f*h+a*s*d-i*c*d)*E,t[4]=v*E,t[5]=(l*m*r-g*f*r+g*s*d-e*m*d-l*s*p+e*f*p)*E,t[6]=(g*c*r-o*m*r-g*s*h+e*m*h+o*s*p-e*c*p)*E,t[7]=(o*f*r-l*c*r+l*s*h-e*f*h-o*s*d+e*c*d)*E,t[8]=_*E,t[9]=(g*u*r-l*x*r-g*i*d+e*x*d+l*i*p-e*u*p)*E,t[10]=(o*x*r-g*a*r+g*i*h-e*x*h-o*i*p+e*a*p)*E,t[11]=(l*a*r-o*u*r-l*i*h+e*u*h+o*i*d-e*a*d)*E,t[12]=C*E,t[13]=(l*x*s-g*u*s+g*i*f-e*x*f-l*i*m+e*u*m)*E,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*m-e*a*m)*E,t[15]=(o*u*s-l*a*s+l*i*c-e*u*c-o*i*f+e*a*f)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+i,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,u=a+a,f=r*h,d=r*l,g=r*u,x=o*l,m=o*u,p=a*u,w=c*h,v=c*l,_=c*u,C=i.x,T=i.y,E=i.z;return s[0]=(1-(x+p))*C,s[1]=(d+_)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+v)*E,s[9]=(m-w)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=co.set(s[0],s[1],s[2]).length(),o=co.set(s[4],s[5],s[6]).length(),a=co.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yi.copy(this);let h=1/r,l=1/o,u=1/a;return yi.elements[0]*=h,yi.elements[1]*=h,yi.elements[2]*=h,yi.elements[4]*=l,yi.elements[5]*=l,yi.elements[6]*=l,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=gs){let c=this.elements,h=2*r/(e-t),l=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(a===gs)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===gl)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=gs){let c=this.elements,h=1/(e-t),l=1/(i-s),u=1/(o-r),f=(e+t)*h,d=(i+s)*l,g,x;if(a===gs)g=(o+r)*u,x=-2*u;else if(a===gl)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},co=new D,yi=new jt,fv=new D(0,0,0),dv=new D(1,1,1),Vs=new D,Oc=new D,Yn=new D,Kp=new jt,jp=new Zs,Ji=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jp.setFromEuler(this),this.setFromQuaternion(jp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pv=0,Qp=new D,lo=new Zs,fs=new jt,Bc=new D,wa=new D,mv=new D,gv=new Zs,tm=new D(1,0,0),em=new D(0,1,0),nm=new D(0,0,1),im={type:"added"},xv={type:"removed"},ho={type:"childadded",child:null},ou={type:"childremoved",child:null},Ye=class n extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Ji,i=new Zs,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Jt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(tm,t)}rotateY(t){return this.rotateOnAxis(em,t)}rotateZ(t){return this.rotateOnAxis(nm,t)}translateOnAxis(t,e){return Qp.copy(t).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tm,t)}translateY(t){return this.translateOnAxis(em,t)}translateZ(t){return this.translateOnAxis(nm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bc.copy(t):Bc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(wa,Bc,this.up):fs.lookAt(Bc,wa,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),lo.setFromRotationMatrix(fs),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(im),ho.child=t,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xv),ou.child=t,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(im),ho.child=t,this.dispatchEvent(ho),ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,mv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,gv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new D(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new D,ds=new D,au=new D,ps=new D,uo=new D,fo=new D,sm=new D,cu=new D,lu=new D,hu=new D,uu=new We,fu=new We,du=new We,Si=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mi.subVectors(s,e),ds.subVectors(i,e),au.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(ds),c=Mi.dot(au),h=ds.dot(ds),l=ds.dot(au),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*c-a*l)*f,g=(o*l-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ps.x),c.addScaledVector(o,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return uu.setScalar(0),fu.setScalar(0),du.setScalar(0),uu.fromBufferAttribute(t,e),fu.fromBufferAttribute(t,i),du.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(fu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),ds.subVectors(t,e),Mi.cross(ds).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Mi.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;uo.subVectors(s,i),fo.subVectors(r,i),cu.subVectors(t,i);let c=uo.dot(cu),h=fo.dot(cu);if(c<=0&&h<=0)return e.copy(i);lu.subVectors(t,s);let l=uo.dot(lu),u=fo.dot(lu);if(l>=0&&u<=l)return e.copy(s);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(i).addScaledVector(uo,o);hu.subVectors(t,r);let d=uo.dot(hu),g=fo.dot(hu);if(g>=0&&d<=g)return e.copy(r);let x=d*h-c*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(i).addScaledVector(fo,a);let m=l*g-d*u;if(m<=0&&u-l>=0&&d-g>=0)return sm.subVectors(r,s),a=(u-l)/(u-l+(d-g)),e.copy(s).addScaledVector(sm,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(uo,o).addScaledVector(fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hs={h:0,s:0,l:0},zc={h:0,s:0,l:0};function pu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=hd(t,1),e=dn(e,0,1),i=dn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=pu(o,r,t+1/3),this.g=pu(o,r,t),this.b=pu(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let i=u0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return he.fromWorkingColorSpace(yn.copy(this),t),Math.round(dn(yn.r*255,0,255))*65536+Math.round(dn(yn.g*255,0,255))*256+Math.round(dn(yn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(yn.copy(this),e);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=fn){he.fromWorkingColorSpace(yn.copy(this),t);let e=yn.r,i=yn.g,s=yn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hs),this.setHSL(Hs.h+t,Hs.s+e,Hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hs),t.getHSL(zc);let i=Da(Hs.h,zc.h,e),s=Da(Hs.s,zc.s,e),r=Da(Hs.l,zc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new ft;ft.NAMES=u0;var vv=0,$i=class extends Ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=xs(),this.name="",this.blending=So,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Pu,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==So&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Iu&&(i.blendSrc=this.blendSrc),this.blendDst!==Pu&&(i.blendDst=this.blendDst),this.blendEquation!==Ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Co&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==io&&(i.stencilFail=this.stencilFail),this.stencilZFail!==io&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==io&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ai=class extends $i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=$m,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new D,Vc=new Et,pn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gf,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vc.fromBufferAttribute(this,e),Vc.applyMatrix3(t),this.setXY(e,Vc.x,Vc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gf&&(t.usage=this.usage),t}};var yl=class extends pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ml=class extends pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},_v=0,oi=new jt,mu=new Ye,po=new D,Zn=new Ei,Sa=new Ei,ln=new D,ee=class n extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(h0(t)?Ml:yl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return mu.lookAt(t),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Zn.min,Sa.min),Zn.expandByPoint(ln),ln.addVectors(Zn.max,Sa.max),Zn.expandByPoint(ln)):(Zn.expandByPoint(Sa.min),Zn.expandByPoint(Sa.max))}Zn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)ln.fromBufferAttribute(a,h),c&&(po.fromBufferAttribute(t,h),ln.add(po)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new D,c[I]=new D;let h=new D,l=new D,u=new D,f=new Et,d=new Et,g=new Et,x=new D,m=new D;function p(I,S,b){h.fromBufferAttribute(i,I),l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),l.sub(h),u.sub(h),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(l).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(l,-g.x).multiplyScalar(P),a[I].add(x),a[S].add(x),a[b].add(x),c[I].add(m),c[S].add(m),c[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,S=w.length;I<S;++I){let b=w[I],P=b.start,U=b.count;for(let V=P,H=P+U;V<H;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new D,_=new D,C=new D,T=new D;function E(I){C.fromBufferAttribute(s,I),T.copy(C);let S=a[I];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(T,S);let P=_.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,S=w.length;I<S;++I){let b=w[I],P=b.start,U=b.count;for(let V=P,H=P+U;V<H;V+=3)E(t.getX(V+0)),E(t.getX(V+1)),E(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,h=new D,l=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(l),c.add(l),h.add(l),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,u=a.normalized,f=new h.constructor(c.length*l),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*l;for(let p=0;p<l;p++)f[g++]=h[d++]}return new pn(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,u=h.length;l<u;l++){let f=h[l],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];l.push(d.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],u=r[h];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rm=new jt,Tr=new Do,Hc=new Ms,om=new D,Gc=new D,Wc=new D,Xc=new D,gu=new D,qc=new D,am=new D,Yc=new D,Xe=class extends Ye{constructor(t=new ee,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],u=r[c];l!==0&&(gu.fromBufferAttribute(u,t),o?qc.addScaledVector(gu,l):qc.addScaledVector(gu.sub(e),l))}e.add(qc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(r),Tr.copy(t.ray).recast(t.near),!(Hc.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(Hc,om)===null||Tr.origin.distanceToSquared(om)>(t.far-t.near)**2))&&(rm.copy(r).invert(),Tr.copy(t.ray).applyMatrix4(rm),!(i.boundingBox!==null&&Tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=w,C=v;_<C;_+=3){let T=a.getX(_),E=a.getX(_+1),I=a.getX(_+2);s=Zc(this,p,t,i,h,l,u,T,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let w=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Zc(this,o,t,i,h,l,u,w,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=w,C=v;_<C;_+=3){let T=_,E=_+1,I=_+2;s=Zc(this,p,t,i,h,l,u,T,E,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let w=m,v=m+1,_=m+2;s=Zc(this,o,t,i,h,l,u,w,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function yv(n,t,e,i,s,r,o,a){let c;if(t.side===On?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Zi,a),c===null)return null;Yc.copy(a),Yc.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Yc);return h<e.near||h>e.far?null:{distance:h,point:Yc.clone(),object:n}}function Zc(n,t,e,i,s,r,o,a,c,h){n.getVertexPosition(a,Gc),n.getVertexPosition(c,Wc),n.getVertexPosition(h,Xc);let l=yv(n,t,e,i,Gc,Wc,Xc,am);if(l){let u=new D;Si.getBarycoord(am,Gc,Wc,Xc,u),s&&(l.uv=Si.getInterpolatedAttribute(s,a,c,h,u,new Et)),r&&(l.uv1=Si.getInterpolatedAttribute(r,a,c,h,u,new Et)),o&&(l.normal=Si.getInterpolatedAttribute(o,a,c,h,u,new D),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new D,materialIndex:0};Si.getNormal(Gc,Wc,Xc,f.normal),l.face=f,l.barycoord=u}return l}var Js=class n extends ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(u,2));function g(x,m,p,w,v,_,C,T,E,I,S){let b=_/E,P=C/I,U=_/2,V=C/2,H=T/2,N=E+1,q=I+1,rt=0,K=0,ct=new D;for(let vt=0;vt<q;vt++){let Tt=vt*P-V;for(let Wt=0;Wt<N;Wt++){let fe=Wt*b-U;ct[x]=fe*w,ct[m]=Tt*v,ct[p]=H,h.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[p]=T>0?1:-1,l.push(ct.x,ct.y,ct.z),u.push(Wt/E),u.push(1-vt/I),rt+=1}}for(let vt=0;vt<I;vt++)for(let Tt=0;Tt<E;Tt++){let Wt=f+Tt+N*vt,fe=f+Tt+N*(vt+1),Q=f+(Tt+1)+N*(vt+1),ot=f+(Tt+1)+N*vt;c.push(Wt,fe,ot),c.push(fe,Q,ot),K+=6}a.addGroup(d,K,S),d+=K,f+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Uo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Tn(n){let t={};for(let e=0;e<n.length;e++){let i=Uo(n[e]);for(let s in i)t[s]=i[s]}return t}function Mv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function f0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var bv={clone:Uo,merge:Tn},wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ki=class extends $i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wv,this.fragmentShader=Sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Uo(t.uniforms),this.uniformsGroups=Mv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},bl=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=gs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gs=new D,cm=new Et,lm=new Et,Jn=class extends bl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,cm,lm),e.subVectors(lm,cm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mo=-90,go=1,yf=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(mo,go,t,e);s.layers=this.layers,this.add(s);let r=new Jn(mo,go,t,e);r.layers=this.layers,this.add(r);let o=new Jn(mo,go,t,e);o.layers=this.layers,this.add(o);let a=new Jn(mo,go,t,e);a.layers=this.layers,this.add(a);let c=new Jn(mo,go,t,e);c.layers=this.layers,this.add(c);let h=new Jn(mo,go,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===gs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,l),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},wl=class extends Bn{constructor(t,e,i,s,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:Ro,super(t,e,i,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mf=class extends ys{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new Ki({name:"CubemapFromEquirect",uniforms:Uo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Xs});r.uniforms.tEquirect.value=e;let o=new Xe(s,r),a=e.minFilter;return e.minFilter===Lr&&(e.minFilter=qi),new yf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},xu=new D,Tv=new D,Ev=new Jt,bi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xu.subVectors(i,e).cross(Tv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(xu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ev.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Er=new Ms,Jc=new D,Va=class{constructor(t=new bi,e=new bi,i=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gs){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],l=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],w=s[13],v=s[14],_=s[15];if(i[0].setComponents(c-r,f-h,m-d,_-p).normalize(),i[1].setComponents(c+r,f+h,m+d,_+p).normalize(),i[2].setComponents(c+o,f+l,m+g,_+w).normalize(),i[3].setComponents(c-o,f-l,m-g,_-w).normalize(),i[4].setComponents(c-a,f-u,m-x,_-v).normalize(),e===gs)i[5].setComponents(c+a,f+u,m+x,_+v).normalize();else if(e===gl)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(t){return Er.center.set(0,0,0),Er.radius=.7071067811865476,Er.applyMatrix4(t.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Jc.x=s.normal.x>0?t.max.x:t.min.x,Jc.y=s.normal.y>0?t.max.y:t.min.y,Jc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function d0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Av(n){let t=new WeakMap;function e(a,c){let h=a.array,l=a.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,l),a.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,h){let l=c.array,u=c.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,l);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(h,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var $s=class n extends ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),h=a+1,l=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<l;p++){let w=p*f-o;for(let v=0;v<h;v++){let _=v*u-r;g.push(_,-w,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){let v=w+h*p,_=w+h*(p+1),C=w+1+h*(p+1),T=w+1+h*p;d.push(v,_,T),d.push(_,C,T)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rv=`#ifdef USE_ALPHAHASH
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
#endif`,Iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dv=`#ifdef USE_AOMAP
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
#endif`,Uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nv=`#ifdef USE_BATCHING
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
#endif`,Fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vv=`#ifdef USE_IRIDESCENCE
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
#endif`,Hv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kv=`#define PI 3.141592653589793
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
} // validated`,jv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qv=`vec3 transformedNormal = objectNormal;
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
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s_="gl_FragColor = linearToOutputTexel( gl_FragColor );",r_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m_=`#ifdef USE_GRADIENTMAP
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
}`,g_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,M_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T_=`PhysicalMaterial material;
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
#endif`,E_=`struct PhysicalMaterial {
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
}`,A_=`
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F_=`#if defined( USE_POINTS_UV )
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
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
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
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fy=`float getShadowMask() {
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
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#ifdef USE_TRANSMISSION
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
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
}`,Dy=`#if DEPTH_PACKING == 3200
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
}`,Uy=`#define DISTANCE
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
}`,Ny=`#define DISTANCE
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Gy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,Zy=`#define NORMAL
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
}`,Jy=`#define PHONG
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
}`,$y=`#define PHONG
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
}`,Ky=`#define STANDARD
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
}`,jy=`#define STANDARD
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
}`,Qy=`#define TOON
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
}`,tM=`#define TOON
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
}`,eM=`uniform float size;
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#include <common>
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
}`,sM=`uniform vec3 color;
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
}`,rM=`uniform float rotation;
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
}`,oM=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Cv,alphahash_pars_fragment:Rv,alphamap_fragment:Iv,alphamap_pars_fragment:Pv,alphatest_fragment:kv,alphatest_pars_fragment:Lv,aomap_fragment:Dv,aomap_pars_fragment:Uv,batching_pars_vertex:Nv,batching_vertex:Fv,begin_vertex:Ov,beginnormal_vertex:Bv,bsdfs:zv,iridescence_fragment:Vv,bumpmap_pars_fragment:Hv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:Xv,clipping_planes_vertex:qv,color_fragment:Yv,color_pars_fragment:Zv,color_pars_vertex:Jv,color_vertex:$v,common:Kv,cube_uv_reflection_fragment:jv,defaultnormal_vertex:Qv,displacementmap_pars_vertex:t_,displacementmap_vertex:e_,emissivemap_fragment:n_,emissivemap_pars_fragment:i_,colorspace_fragment:s_,colorspace_pars_fragment:r_,envmap_fragment:o_,envmap_common_pars_fragment:a_,envmap_pars_fragment:c_,envmap_pars_vertex:l_,envmap_physical_pars_fragment:y_,envmap_vertex:h_,fog_vertex:u_,fog_pars_vertex:f_,fog_fragment:d_,fog_pars_fragment:p_,gradientmap_pars_fragment:m_,lightmap_pars_fragment:g_,lights_lambert_fragment:x_,lights_lambert_pars_fragment:v_,lights_pars_begin:__,lights_toon_fragment:M_,lights_toon_pars_fragment:b_,lights_phong_fragment:w_,lights_phong_pars_fragment:S_,lights_physical_fragment:T_,lights_physical_pars_fragment:E_,lights_fragment_begin:A_,lights_fragment_maps:C_,lights_fragment_end:R_,logdepthbuf_fragment:I_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:k_,logdepthbuf_vertex:L_,map_fragment:D_,map_pars_fragment:U_,map_particle_fragment:N_,map_particle_pars_fragment:F_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:B_,morphinstance_vertex:z_,morphcolor_vertex:V_,morphnormal_vertex:H_,morphtarget_pars_vertex:G_,morphtarget_vertex:W_,normal_fragment_begin:X_,normal_fragment_maps:q_,normal_pars_fragment:Y_,normal_pars_vertex:Z_,normal_vertex:J_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:j_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:ty,opaque_fragment:ey,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:sy,dithering_fragment:ry,dithering_pars_fragment:oy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:hy,shadowmap_vertex:uy,shadowmask_pars_fragment:fy,skinbase_vertex:dy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:xy,specularmap_pars_fragment:vy,tonemapping_fragment:_y,tonemapping_pars_fragment:yy,transmission_fragment:My,transmission_pars_fragment:by,uv_pars_fragment:wy,uv_pars_vertex:Sy,uv_vertex:Ty,worldpos_vertex:Ey,background_vert:Ay,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:Iy,cube_vert:Py,cube_frag:ky,depth_vert:Ly,depth_frag:Dy,distanceRGBA_vert:Uy,distanceRGBA_frag:Ny,equirect_vert:Fy,equirect_frag:Oy,linedashed_vert:By,linedashed_frag:zy,meshbasic_vert:Vy,meshbasic_frag:Hy,meshlambert_vert:Gy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:qy,meshnormal_vert:Yy,meshnormal_frag:Zy,meshphong_vert:Jy,meshphong_frag:$y,meshphysical_vert:Ky,meshphysical_frag:jy,meshtoon_vert:Qy,meshtoon_frag:tM,points_vert:eM,points_frag:nM,shadow_vert:iM,shadow_frag:sM,sprite_vert:rM,sprite_frag:oM},xt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Xi={basic:{uniforms:Tn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Tn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Tn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Tn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Tn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Tn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Tn([xt.points,xt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Tn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Tn([xt.common,xt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Tn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Tn([xt.sprite,xt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Tn([xt.common,xt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Tn([xt.lights,xt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Xi.physical={uniforms:Tn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var $c={r:0,b:0,g:0},Ar=new Ji,aM=new jt;function cM(n,t,e,i,s,r,o){let a=new ft(0),c=r===!0?0:1,h,l,u=null,f=0,d=null;function g(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?e:t).get(v)),v}function x(w){let v=!1,_=g(w);_===null?p(a,c):_&&_.isColor&&(p(_,1),v=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Wl)?(l===void 0&&(l=new Xe(new Js(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:Uo(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Ar.copy(v.backgroundRotation),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(aM.makeRotationFromEuler(Ar)),l.material.toneMapped=he.getTransfer(_.colorSpace)!==we,(u!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Xe(new $s(2,2),new Ki({name:"BackgroundMaterial",uniforms:Uo(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=he.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function p(w,v){w.getRGB($c,f0(n)),i.buffers.color.setClear($c.r,$c.g,$c.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:x,addToRenderList:m}}function lM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,P,U,V,H){let N=!1,q=u(V,U,P);r!==q&&(r=q,h(r.object)),N=d(b,V,U,H),N&&g(b,V,U,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(b,P,U,V),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function h(b){return n.bindVertexArray(b)}function l(b){return n.deleteVertexArray(b)}function u(b,P,U){let V=U.wireframe===!0,H=i[b.id];H===void 0&&(H={},i[b.id]=H);let N=H[P.id];N===void 0&&(N={},H[P.id]=N);let q=N[V];return q===void 0&&(q=f(c()),N[V]=q),q}function f(b){let P=[],U=[],V=[];for(let H=0;H<e;H++)P[H]=0,U[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,P,U,V){let H=r.attributes,N=P.attributes,q=0,rt=U.getAttributes();for(let K in rt)if(rt[K].location>=0){let vt=H[K],Tt=N[K];if(Tt===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(Tt=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(Tt=b.instanceColor)),vt===void 0||vt.attribute!==Tt||Tt&&vt.data!==Tt.data)return!0;q++}return r.attributesNum!==q||r.index!==V}function g(b,P,U,V){let H={},N=P.attributes,q=0,rt=U.getAttributes();for(let K in rt)if(rt[K].location>=0){let vt=N[K];vt===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor));let Tt={};Tt.attribute=vt,vt&&vt.data&&(Tt.data=vt.data),H[K]=Tt,q++}r.attributes=H,r.attributesNum=q,r.index=V}function x(){let b=r.newAttributes;for(let P=0,U=b.length;P<U;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let U=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;U[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),H[b]!==P&&(n.vertexAttribDivisor(b,P),H[b]=P)}function w(){let b=r.newAttributes,P=r.enabledAttributes;for(let U=0,V=P.length;U<V;U++)P[U]!==b[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function v(b,P,U,V,H,N,q){q===!0?n.vertexAttribIPointer(b,P,U,H,N):n.vertexAttribPointer(b,P,U,V,H,N)}function _(b,P,U,V){x();let H=V.attributes,N=U.getAttributes(),q=P.defaultAttributeValues;for(let rt in N){let K=N[rt];if(K.location>=0){let ct=H[rt];if(ct===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),ct!==void 0){let vt=ct.normalized,Tt=ct.itemSize,Wt=t.get(ct);if(Wt===void 0)continue;let fe=Wt.buffer,Q=Wt.type,ot=Wt.bytesPerElement,Rt=Q===n.INT||Q===n.UNSIGNED_INT||ct.gpuType===id;if(ct.isInterleavedBufferAttribute){let mt=ct.data,zt=mt.stride,Ht=ct.offset;if(mt.isInstancedInterleavedBuffer){for(let qt=0;qt<K.locationSize;qt++)p(K.location+qt,mt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let qt=0;qt<K.locationSize;qt++)m(K.location+qt);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let qt=0;qt<K.locationSize;qt++)v(K.location+qt,Tt/K.locationSize,Q,vt,zt*ot,(Ht+Tt/K.locationSize*qt)*ot,Rt)}else{if(ct.isInstancedBufferAttribute){for(let mt=0;mt<K.locationSize;mt++)p(K.location+mt,ct.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let mt=0;mt<K.locationSize;mt++)m(K.location+mt);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let mt=0;mt<K.locationSize;mt++)v(K.location+mt,Tt/K.locationSize,Q,vt,Tt*ot,Tt/K.locationSize*mt*ot,Rt)}}else if(q!==void 0){let vt=q[rt];if(vt!==void 0)switch(vt.length){case 2:n.vertexAttrib2fv(K.location,vt);break;case 3:n.vertexAttrib3fv(K.location,vt);break;case 4:n.vertexAttrib4fv(K.location,vt);break;default:n.vertexAttrib1fv(K.location,vt)}}}}w()}function C(){I();for(let b in i){let P=i[b];for(let U in P){let V=P[U];for(let H in V)l(V[H].object),delete V[H];delete P[U]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let U in P){let V=P[U];for(let H in V)l(V[H].object),delete V[H];delete P[U]}delete i[b.id]}function E(b){for(let P in i){let U=i[P];if(U[b.id]===void 0)continue;let V=U[b.id];for(let H in V)l(V[H].object),delete V[H];delete U[b.id]}}function I(){S(),o=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function hM(n,t,e){let i;function s(h){i=h}function r(h,l){n.drawArrays(i,h,l),e.update(l,i,1)}function o(h,l,u){u!==0&&(n.drawArraysInstanced(i,h,l,u),e.update(l,i,u))}function a(h,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,u);let d=0;for(let g=0;g<u;g++)d+=l[g];e.update(d,i,1)}function c(h,l,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)o(h[g],l[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,l,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=l[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function uM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Ti&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===Ya&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==_s&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Yi&&!I)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:T}}function fM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new bi,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?l(null):h();else{let w=r?0:i,v=w*4,_=p.clippingState||null;c.value=_,_=l(g,f,v,d);for(let C=0;C!==v;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(w,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function dM(n){let t=new WeakMap;function e(o,a){return a===Bu?o.mapping=Ro:a===zu&&(o.mapping=Io),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bu||a===zu)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Mf(c.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var No=class extends bl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wo=4,hm=[.125,.215,.35,.446,.526,.582],Pr=20,vu=new No,um=new ft,_u=null,yu=0,Mu=0,bu=!1,Rr=(1+Math.sqrt(5))/2,xo=1/Rr,fm=[new D(-Rr,xo,0),new D(Rr,xo,0),new D(-xo,0,Rr),new D(xo,0,Rr),new D(0,Rr,-xo),new D(0,Rr,xo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Sl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){_u=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_u,yu,Mu),this._renderer.xr.enabled=bu,t.scissorTest=!1,Kc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ro||t.mapping===Io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_u=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:Ya,format:Ti,colorSpace:Vo,depthBuffer:!1},s=dm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pM(r)),this._blurMaterial=mM(r,t,e)}return s}_compileMaterial(t){let e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,vu)}_sceneToCubeUV(t,e,i,s){let a=new Jn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(um),l.toneMapping=qs,l.autoClear=!1;let d=new ai({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),g=new Xe(new Js,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(um),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):w===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let v=this._cubeSize;Kc(s,w*v,p>2?v:0,v,v),l.setRenderTarget(s),x&&l.render(g,a),l.render(t,a)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=f,l.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ro||t.mapping===Io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Kc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,vu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fm[(s-r-1)%fm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Xe(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pr-1),x=r/g,m=isFinite(r)?1+Math.floor(l*x):Pr;m>Pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pr}`);let p=[],w=0;for(let E=0;E<Pr;++E){let I=E/x,S=Math.exp(-I*I/2);p.push(S),E===0?w+=S:E<m&&(w+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[s],C=3*_*(s>v-wo?s-v+wo:0),T=4*(this._cubeSize-_);Kc(e,C,T,3*_,2*_),c.setRenderTarget(e),c.render(u,vu)}};function pM(n){let t=[],e=[],i=[],s=n,r=n-wo+1+hm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-wo?c=hm[o-n+wo-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,I=T>2?0:-1,S=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];w.set(S,x*g*T),v.set(f,m*g*T);let b=[T,T,T,T,T,T];_.set(b,p*g*T)}let C=new ee;C.setAttribute("position",new pn(w,x)),C.setAttribute("uv",new pn(v,m)),C.setAttribute("faceIndex",new pn(_,p)),t.push(C),s>wo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function dm(n,t,e){let i=new ys(n,t,e);return i.texture.mapping=Wl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function mM(n,t,e){let i=new Float32Array(Pr),s=new D(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ud(),fragmentShader:`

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
		`,blending:Xs,depthTest:!1,depthWrite:!1})}function pm(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ud(),fragmentShader:`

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
		`,blending:Xs,depthTest:!1,depthWrite:!1})}function mm(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xs,depthTest:!1,depthWrite:!1})}function ud(){return`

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
	`}function gM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===Bu||c===zu,l=c===Ro||c===Io;if(h||l){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Sl(n)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return h&&d&&d.height>0||l&&d&&s(d)?(e===null&&(e=new Sl(n)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function xM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Pa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vM(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let v=0,_=w.length;v<_;v+=3){let C=w[v+0],T=w[v+1],E=w[v+2];f.push(C,T,T,E,E,C)}}else if(g!==void 0){let w=g.array;x=g.version;for(let v=0,_=w.length/3-1;v<_;v+=3){let C=v+0,T=v+1,E=v+2;f.push(C,T,T,E,E,C)}}else return;let m=new(h0(f)?Ml:yl)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function l(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function _M(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function h(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function l(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)h(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*x[w];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function yM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function MM(n,t,e){let i=new WeakMap,s=new We;function r(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*C*4*u),E=new _l(T,_,C,u);E.type=Yi,E.needsUpdate=!0;let I=v*4;for(let b=0;b<u;b++){let P=m[b],U=p[b],V=w[b],H=_*C*4*b;for(let N=0;N<P.count;N++){let q=N*I;d===!0&&(s.fromBufferAttribute(P,N),T[H+q+0]=s.x,T[H+q+1]=s.y,T[H+q+2]=s.z,T[H+q+3]=0),g===!0&&(s.fromBufferAttribute(U,N),T[H+q+4]=s.x,T[H+q+5]=s.y,T[H+q+6]=s.z,T[H+q+7]=0),x===!0&&(s.fromBufferAttribute(V,N),T[H+q+8]=s.x,T[H+q+9]=s.y,T[H+q+10]=s.z,T[H+q+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Et(_,C)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function bM(n,t,e,i){let s=new WeakMap;function r(c){let h=i.render.frame,l=c.geometry,u=t.get(c,l);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Tl=class extends Bn{constructor(t,e,i,s,r,o,a,c,h,l=To){if(l!==To&&l!==Lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===To&&(i=Dr),i===void 0&&l===Lo&&(i=ko),super(null,s,r,o,a,c,l,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$n,this.minFilter=c!==void 0?c:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},p0=new Bn,gm=new Tl(1,1),m0=new _l,g0=new _f,x0=new wl,xm=[],vm=[],_m=new Float32Array(16),ym=new Float32Array(9),Mm=new Float32Array(4);function Ho(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xm[s];if(r===void 0&&(r=new Float32Array(s),xm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ql(n,t){let e=vm[t];e===void 0&&(e=new Int32Array(t),vm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function SM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function TM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function EM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function AM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;Mm.set(i),n.uniformMatrix2fv(this.addr,!1,Mm),rn(e,i)}}function CM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;ym.set(i),n.uniformMatrix3fv(this.addr,!1,ym),rn(e,i)}}function RM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;_m.set(i),n.uniformMatrix4fv(this.addr,!1,_m),rn(e,i)}}function IM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function PM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function kM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function LM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function DM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function UM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function OM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gm.compareFunction=c0,r=gm):r=p0,e.setTexture2D(t||r,s)}function BM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||g0,s)}function zM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||x0,s)}function VM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||m0,s)}function HM(n){switch(n){case 5126:return wM;case 35664:return SM;case 35665:return TM;case 35666:return EM;case 35674:return AM;case 35675:return CM;case 35676:return RM;case 5124:case 35670:return IM;case 35667:case 35671:return PM;case 35668:case 35672:return kM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return UM;case 36295:return NM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return OM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return VM}}function GM(n,t){n.uniform1fv(this.addr,t)}function WM(n,t){let e=Ho(t,this.size,2);n.uniform2fv(this.addr,e)}function XM(n,t){let e=Ho(t,this.size,3);n.uniform3fv(this.addr,e)}function qM(n,t){let e=Ho(t,this.size,4);n.uniform4fv(this.addr,e)}function YM(n,t){let e=Ho(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ZM(n,t){let e=Ho(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function JM(n,t){let e=Ho(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $M(n,t){n.uniform1iv(this.addr,t)}function KM(n,t){n.uniform2iv(this.addr,t)}function jM(n,t){n.uniform3iv(this.addr,t)}function QM(n,t){n.uniform4iv(this.addr,t)}function tb(n,t){n.uniform1uiv(this.addr,t)}function eb(n,t){n.uniform2uiv(this.addr,t)}function nb(n,t){n.uniform3uiv(this.addr,t)}function ib(n,t){n.uniform4uiv(this.addr,t)}function sb(n,t,e){let i=this.cache,s=t.length,r=ql(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||p0,r[o])}function rb(n,t,e){let i=this.cache,s=t.length,r=ql(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||g0,r[o])}function ob(n,t,e){let i=this.cache,s=t.length,r=ql(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||x0,r[o])}function ab(n,t,e){let i=this.cache,s=t.length,r=ql(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||m0,r[o])}function cb(n){switch(n){case 5126:return GM;case 35664:return WM;case 35665:return XM;case 35666:return qM;case 35674:return YM;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return $M;case 35667:case 35671:return KM;case 35668:case 35672:return jM;case 35669:case 35673:return QM;case 5125:return tb;case 36294:return eb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return ab}}var bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=HM(e.type)}},wf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cb(e.type)}},Sf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},wu=/(\w+)(\])?(\[|\.)?/g;function bm(n,t){n.seq.push(t),n.map[t.id]=t}function lb(n,t,e){let i=n.name,s=i.length;for(wu.lastIndex=0;;){let r=wu.exec(i),o=wu.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){bm(e,h===void 0?new bf(a,n,t):new wf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Sf(a),bm(e,u)),e=u}}}var Ao=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lb(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function wm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var hb=37297,ub=0;function fb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Sm=new Jt;function db(n){he._getMatrix(Sm,he.workingColorSpace,n);let t=`mat3( ${Sm.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Xl:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+fb(n.getShaderSource(t),o)}else return s}function pb(n,t){let e=db(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mb(n,t){let e;switch(t){case Tx:e="Linear";break;case Ex:e="Reinhard";break;case Ax:e="Cineon";break;case Cx:e="ACESFilmic";break;case Ix:e="AgX";break;case Px:e="Neutral";break;case Rx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new D;function gb(){he.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function vb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _b(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ka(n){return n!==""}function Em(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Am(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tf(n){return n.replace(yb,bb)}var Mb=new Map;function bb(n,t){let e=Kt[t];if(e===void 0){let i=Mb.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Tf(e)}var wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(n){return n.replace(wb,Sb)}function Sb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Tb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jm?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ms&&(t="SHADOWMAP_TYPE_VSM"),t}function Eb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ro:case Io:t="ENVMAP_TYPE_CUBE";break;case Wl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ab(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Io:t="ENVMAP_MODE_REFRACTION";break}return t}function Cb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $m:t="ENVMAP_BLENDING_MULTIPLY";break;case wx:t="ENVMAP_BLENDING_MIX";break;case Sx:t="ENVMAP_BLENDING_ADD";break}return t}function Rb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ib(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Tb(e),h=Eb(e),l=Ab(e),u=Cb(e),f=Rb(e),d=xb(e),g=vb(r),x=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ka).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(m=[Rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[Rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qs?"#define TONE_MAPPING":"",e.toneMapping!==qs?Kt.tonemapping_pars_fragment:"",e.toneMapping!==qs?mb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,pb("linearToOutputTexel",e.outputColorSpace),gb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),o=Tf(o),o=Em(o,e),o=Am(o,e),a=Tf(a),a=Em(a,e),a=Am(a,e),o=Cm(o),a=Cm(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+m+o,_=w+p+a,C=wm(s,s.VERTEX_SHADER,v),T=wm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,C),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(T).trim(),N=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,T);else{let rt=Tm(s,C,"vertex"),K=Tm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+rt+`
`+K)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(V===""||H==="")&&(q=!1);q&&(P.diagnostics={runnable:N,programLog:U,vertexShader:{log:V,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(C),s.deleteShader(T),I=new Ao(s,x),S=_b(s,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,hb)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ub++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var Pb=0,Ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Af(t),e.set(t,i)),i}},Af=class{constructor(t){this.id=Pb++,this.code=t,this.usedTimes=0}};function kb(n,t,e,i,s,r,o){let a=new za,c=new Ef,h=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,b,P,U,V){let H=U.fog,N=V.geometry,q=S.isMeshStandardMaterial?U.environment:null,rt=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),K=rt&&rt.mapping===Wl?rt.image.height:null,ct=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let vt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Tt=vt!==void 0?vt.length:0,Wt=0;N.morphAttributes.position!==void 0&&(Wt=1),N.morphAttributes.normal!==void 0&&(Wt=2),N.morphAttributes.color!==void 0&&(Wt=3);let fe,Q,ot,Rt;if(ct){let _e=Xi[ct];fe=_e.vertexShader,Q=_e.fragmentShader}else fe=S.vertexShader,Q=S.fragmentShader,c.update(S),ot=c.getVertexShaderID(S),Rt=c.getFragmentShaderID(S);let mt=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),Ht=V.isInstancedMesh===!0,qt=V.isBatchedMesh===!0,be=!!S.map,se=!!S.matcap,ze=!!rt,z=!!S.aoMap,xn=!!S.lightMap,re=!!S.bumpMap,ne=!!S.normalMap,Vt=!!S.displacementMap,Ee=!!S.emissiveMap,Y=!!S.metalnessMap,R=!!S.roughnessMap,M=S.anisotropy>0,L=S.clearcoat>0,G=S.dispersion>0,W=S.iridescence>0,X=S.sheen>0,ut=S.transmission>0,tt=M&&!!S.anisotropyMap,lt=L&&!!S.clearcoatMap,Ut=L&&!!S.clearcoatNormalMap,it=L&&!!S.clearcoatRoughnessMap,gt=W&&!!S.iridescenceMap,At=W&&!!S.iridescenceThicknessMap,Dt=X&&!!S.sheenColorMap,yt=X&&!!S.sheenRoughnessMap,te=!!S.specularMap,Gt=!!S.specularColorMap,pe=!!S.specularIntensityMap,F=ut&&!!S.transmissionMap,_t=ut&&!!S.thicknessMap,j=!!S.gradientMap,et=!!S.alphaMap,wt=S.alphaTest>0,Mt=!!S.alphaHash,Yt=!!S.extensions,He=qs;S.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(He=n.toneMapping);let vn={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:fe,fragmentShader:Q,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:Rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:qt,batchingColor:qt&&V._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&V.instanceColor!==null,instancingMorph:Ht&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Vo,alphaToCoverage:!!S.alphaToCoverage,map:be,matcap:se,envMap:ze,envMapMode:ze&&rt.mapping,envMapCubeUVHeight:K,aoMap:z,lightMap:xn,bumpMap:re,normalMap:ne,displacementMap:f&&Vt,emissiveMap:Ee,normalMapObjectSpace:ne&&S.normalMapType===Ux,normalMapTangentSpace:ne&&S.normalMapType===a0,metalnessMap:Y,roughnessMap:R,anisotropy:M,anisotropyMap:tt,clearcoat:L,clearcoatMap:lt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:it,dispersion:G,iridescence:W,iridescenceMap:gt,iridescenceThicknessMap:At,sheen:X,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:te,specularColorMap:Gt,specularIntensityMap:pe,transmission:ut,transmissionMap:F,thicknessMap:_t,gradientMap:j,opaque:S.transparent===!1&&S.blending===So&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:wt,alphaHash:Mt,combine:S.combine,mapUv:be&&x(S.map.channel),aoMapUv:z&&x(S.aoMap.channel),lightMapUv:xn&&x(S.lightMap.channel),bumpMapUv:re&&x(S.bumpMap.channel),normalMapUv:ne&&x(S.normalMap.channel),displacementMapUv:Vt&&x(S.displacementMap.channel),emissiveMapUv:Ee&&x(S.emissiveMap.channel),metalnessMapUv:Y&&x(S.metalnessMap.channel),roughnessMapUv:R&&x(S.roughnessMap.channel),anisotropyMapUv:tt&&x(S.anisotropyMap.channel),clearcoatMapUv:lt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:At&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(S.sheenRoughnessMap.channel),specularMapUv:te&&x(S.specularMap.channel),specularColorMapUv:Gt&&x(S.specularColorMap.channel),specularIntensityMapUv:pe&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:et&&x(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ne||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!N.attributes.uv&&(be||et),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:V.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Wt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:be&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===we,decodeVideoTextureEmissive:Ee&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===we,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ge,flipSided:S.side===On,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Yt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&S.extensions.multiDraw===!0||qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return vn.vertexUv1s=h.has(1),vn.vertexUv2s=h.has(2),vn.vertexUv3s=h.has(3),h.clear(),vn}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(b,S),v(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function w(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=g[S.type],P;if(b){let U=Xi[b];P=bv.clone(U.uniforms)}else P=S.uniforms;return P}function C(S,b){let P;for(let U=0,V=l.length;U<V;U++){let H=l[U];if(H.cacheKey===b){P=H,++P.usedTimes;break}}return P===void 0&&(P=new Ib(n,b,S,r),l.push(P)),P}function T(S){if(--S.usedTimes===0){let b=l.indexOf(S);l[b]=l[l.length-1],l.pop(),S.destroy()}}function E(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:T,releaseShaderCache:E,programs:l,dispose:I}}function Lb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Db(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Im(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,f){e.length>1&&e.sort(u||Db),i.length>1&&i.sort(f||Im),s.length>1&&s.sort(f||Im)}function l(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function Ub(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Pm,n.set(i,[o])):s>=r.length?(o=new Pm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Nb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ft};break;case"SpotLight":e={position:new D,direction:new D,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Fb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ob=0;function Bb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zb(n){let t=new Nb,e=Fb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let s=new D,r=new jt,o=new jt;function a(h){let l=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,w=0,v=0,_=0,C=0,T=0,E=0;h.sort(Bb);for(let S=0,b=h.length;S<b;S++){let P=h[S],U=P.color,V=P.intensity,H=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=U.r*V,u+=U.g*V,f+=U.b*V;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],V);E++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let rt=P.shadow,K=e.get(P);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=P.shadow.matrix,w++}i.directional[d]=q,d++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(U).multiplyScalar(V),q.distance=H,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[x]=q;let rt=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,rt.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=rt.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=N,_++}x++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(U).multiplyScalar(V),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=q,m++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let rt=P.shadow,K=e.get(P);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,K.shadowCameraNear=rt.camera.near,K.shadowCameraFar=rt.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(V),q.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==C||I.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=C,I.numLightProbes=E,i.version=Ob++)}function c(h,l){let u=0,f=0,d=0,g=0,x=0,m=l.matrixWorldInverse;for(let p=0,w=h.length;p<w;p++){let v=h[p];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function km(n){let t=new zb(n),e=[],i=[];function s(l){h.camera=l,e.length=0,i.length=0}function r(l){e.push(l)}function o(l){i.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Vb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new km(n),t.set(s,[a])):r>=o.length?(a=new km(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cf=class extends $i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rf=class extends $i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gb=`uniform sampler2D shadow_pass;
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
}`;function Wb(n,t,e){let i=new Va,s=new Et,r=new Et,o=new We,a=new Cf({depthPacking:Dx}),c=new Rf,h={},l=e.maxTextureSize,u={[Zi]:On,[On]:Zi,[Ge]:Ge},f=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Hb,fragmentShader:Gb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ee;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jm;let p=this.type;this.render=function(T,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Xs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=p!==ms&&this.type===ms,H=p===ms&&this.type!==ms;for(let N=0,q=T.length;N<q;N++){let rt=T[N],K=rt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ct=K.getFrameExtents();if(s.multiply(ct),r.copy(K.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/ct.x),s.x=r.x*ct.x,K.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/ct.y),s.y=r.y*ct.y,K.mapSize.y=r.y)),K.map===null||V===!0||H===!0){let Tt=this.type!==ms?{minFilter:$n,magFilter:$n}:{};K.map!==null&&K.map.dispose(),K.map=new ys(s.x,s.y,Tt),K.map.texture.name=rt.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let vt=K.getViewportCount();for(let Tt=0;Tt<vt;Tt++){let Wt=K.getViewport(Tt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),U.viewport(o),K.updateMatrices(rt,Tt),i=K.getFrustum(),_(E,I,K.camera,rt,this.type)}K.isPointLightShadow!==!0&&this.type===ms&&w(K,I),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,P)};function w(T,E){let I=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ys(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,I,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,I,d,x,null)}function v(T,E,I,S){let b=null,P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=b.uuid,V=E.uuid,H=h[U];H===void 0&&(H={},h[U]=H);let N=H[V];N===void 0&&(N=b.clone(),H[V]=N,E.addEventListener("dispose",C)),b=N}if(b.visible=E.visible,b.wireframe=E.wireframe,S===ms?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=n.properties.get(b);U.light=I}return b}function _(T,E,I,S,b){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ms)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let V=t.update(T),H=T.material;if(Array.isArray(H)){let N=V.groups;for(let q=0,rt=N.length;q<rt;q++){let K=N[q],ct=H[K.materialIndex];if(ct&&ct.visible){let vt=v(T,ct,S,b);T.onBeforeShadow(n,T,E,I,V,vt,K),n.renderBufferDirect(I,null,V,vt,T,K),T.onAfterShadow(n,T,E,I,V,vt,K)}}}else if(H.visible){let N=v(T,H,S,b);T.onBeforeShadow(n,T,E,I,V,N,null),n.renderBufferDirect(I,null,V,N,T,null),T.onAfterShadow(n,T,E,I,V,N,null)}}let U=T.children;for(let V=0,H=U.length;V<H;V++)_(U[V],E,I,S,b)}function C(T){T.target.removeEventListener("dispose",C);for(let I in h){let S=h[I],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Xb={[ku]:Lu,[Du]:Fu,[Uu]:Ou,[Co]:Nu,[Lu]:ku,[Fu]:Du,[Ou]:Uu,[Nu]:Co};function qb(n,t){function e(){let F=!1,_t=new We,j=null,et=new We(0,0,0,0);return{setMask:function(wt){j!==wt&&!F&&(n.colorMask(wt,wt,wt,wt),j=wt)},setLocked:function(wt){F=wt},setClear:function(wt,Mt,Yt,He,vn){vn===!0&&(wt*=He,Mt*=He,Yt*=He),_t.set(wt,Mt,Yt,He),et.equals(_t)===!1&&(n.clearColor(wt,Mt,Yt,He),et.copy(_t))},reset:function(){F=!1,j=null,et.set(-1,0,0,0)}}}function i(){let F=!1,_t=!1,j=null,et=null,wt=null;return{setReversed:function(Mt){if(_t!==Mt){let Yt=t.get("EXT_clip_control");_t?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let He=wt;wt=null,this.setClear(He)}_t=Mt},getReversed:function(){return _t},setTest:function(Mt){Mt?mt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(Mt){j!==Mt&&!F&&(n.depthMask(Mt),j=Mt)},setFunc:function(Mt){if(_t&&(Mt=Xb[Mt]),et!==Mt){switch(Mt){case ku:n.depthFunc(n.NEVER);break;case Lu:n.depthFunc(n.ALWAYS);break;case Du:n.depthFunc(n.LESS);break;case Co:n.depthFunc(n.LEQUAL);break;case Uu:n.depthFunc(n.EQUAL);break;case Nu:n.depthFunc(n.GEQUAL);break;case Fu:n.depthFunc(n.GREATER);break;case Ou:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=Mt}},setLocked:function(Mt){F=Mt},setClear:function(Mt){wt!==Mt&&(_t&&(Mt=1-Mt),n.clearDepth(Mt),wt=Mt)},reset:function(){F=!1,j=null,et=null,wt=null,_t=!1}}}function s(){let F=!1,_t=null,j=null,et=null,wt=null,Mt=null,Yt=null,He=null,vn=null;return{setTest:function(_e){F||(_e?mt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(_e){_t!==_e&&!F&&(n.stencilMask(_e),_t=_e)},setFunc:function(_e,xi,cs){(j!==_e||et!==xi||wt!==cs)&&(n.stencilFunc(_e,xi,cs),j=_e,et=xi,wt=cs)},setOp:function(_e,xi,cs){(Mt!==_e||Yt!==xi||He!==cs)&&(n.stencilOp(_e,xi,cs),Mt=_e,Yt=xi,He=cs)},setLocked:function(_e){F=_e},setClear:function(_e){vn!==_e&&(n.clearStencil(_e),vn=_e)},reset:function(){F=!1,_t=null,j=null,et=null,wt=null,Mt=null,Yt=null,He=null,vn=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,h=new WeakMap,l={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,w=null,v=null,_=null,C=null,T=null,E=new ft(0,0,0),I=0,S=!1,b=null,P=null,U=null,V=null,H=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,rt=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=rt>=1):K.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=rt>=2);let ct=null,vt={},Tt=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),fe=new We().fromArray(Tt),Q=new We().fromArray(Wt);function ot(F,_t,j,et){let wt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(F,Mt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<j;Yt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(_t+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Mt}let Rt={};Rt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(Co),re(!1),ne(Up),mt(n.CULL_FACE),z(Xs);function mt(F){l[F]!==!0&&(n.enable(F),l[F]=!0)}function zt(F){l[F]!==!1&&(n.disable(F),l[F]=!1)}function Ht(F,_t){return u[F]!==_t?(n.bindFramebuffer(F,_t),u[F]=_t,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function qt(F,_t){let j=d,et=!1;if(F){j=f.get(_t),j===void 0&&(j=[],f.set(_t,j));let wt=F.textures;if(j.length!==wt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Yt=wt.length;Mt<Yt;Mt++)j[Mt]=n.COLOR_ATTACHMENT0+Mt;j.length=wt.length,et=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,et=!0);et&&n.drawBuffers(j)}function be(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let se={[Ir]:n.FUNC_ADD,[ox]:n.FUNC_SUBTRACT,[ax]:n.FUNC_REVERSE_SUBTRACT};se[cx]=n.MIN,se[lx]=n.MAX;let ze={[hx]:n.ZERO,[ux]:n.ONE,[fx]:n.SRC_COLOR,[Iu]:n.SRC_ALPHA,[vx]:n.SRC_ALPHA_SATURATE,[gx]:n.DST_COLOR,[px]:n.DST_ALPHA,[dx]:n.ONE_MINUS_SRC_COLOR,[Pu]:n.ONE_MINUS_SRC_ALPHA,[xx]:n.ONE_MINUS_DST_COLOR,[mx]:n.ONE_MINUS_DST_ALPHA,[_x]:n.CONSTANT_COLOR,[yx]:n.ONE_MINUS_CONSTANT_COLOR,[Mx]:n.CONSTANT_ALPHA,[bx]:n.ONE_MINUS_CONSTANT_ALPHA};function z(F,_t,j,et,wt,Mt,Yt,He,vn,_e){if(F===Xs){x===!0&&(zt(n.BLEND),x=!1);return}if(x===!1&&(mt(n.BLEND),x=!0),F!==rx){if(F!==m||_e!==S){if((p!==Ir||_!==Ir)&&(n.blendEquation(n.FUNC_ADD),p=Ir,_=Ir),_e)switch(F){case So:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pl:n.blendFunc(n.ONE,n.ONE);break;case Np:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case So:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Np:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,v=null,C=null,T=null,E.set(0,0,0),I=0,m=F,S=_e}return}wt=wt||_t,Mt=Mt||j,Yt=Yt||et,(_t!==p||wt!==_)&&(n.blendEquationSeparate(se[_t],se[wt]),p=_t,_=wt),(j!==w||et!==v||Mt!==C||Yt!==T)&&(n.blendFuncSeparate(ze[j],ze[et],ze[Mt],ze[Yt]),w=j,v=et,C=Mt,T=Yt),(He.equals(E)===!1||vn!==I)&&(n.blendColor(He.r,He.g,He.b,vn),E.copy(He),I=vn),m=F,S=!1}function xn(F,_t){F.side===Ge?zt(n.CULL_FACE):mt(n.CULL_FACE);let j=F.side===On;_t&&(j=!j),re(j),F.blending===So&&F.transparent===!1?z(Xs):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function ne(F){F!==ix?(mt(n.CULL_FACE),F!==P&&(F===Up?n.cullFace(n.BACK):F===sx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),P=F}function Vt(F){F!==U&&(q&&n.lineWidth(F),U=F)}function Ee(F,_t,j){F?(mt(n.POLYGON_OFFSET_FILL),(V!==_t||H!==j)&&(n.polygonOffset(_t,j),V=_t,H=j)):zt(n.POLYGON_OFFSET_FILL)}function Y(F){F?mt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+N-1),ct!==F&&(n.activeTexture(F),ct=F)}function M(F,_t,j){j===void 0&&(ct===null?j=n.TEXTURE0+N-1:j=ct);let et=vt[j];et===void 0&&(et={type:void 0,texture:void 0},vt[j]=et),(et.type!==F||et.texture!==_t)&&(ct!==j&&(n.activeTexture(j),ct=j),n.bindTexture(F,_t||Rt[F]),et.type=F,et.texture=_t)}function L(){let F=vt[ct];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function G(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(F){fe.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),fe.copy(F))}function yt(F){Q.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function te(F,_t){let j=h.get(_t);j===void 0&&(j=new WeakMap,h.set(_t,j));let et=j.get(F);et===void 0&&(et=n.getUniformBlockIndex(_t,F.name),j.set(F,et))}function Gt(F,_t){let et=h.get(_t).get(F);c.get(_t)!==et&&(n.uniformBlockBinding(_t,et,F.__bindingPointIndex),c.set(_t,et))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},ct=null,vt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,w=null,v=null,_=null,C=null,T=null,E=new ft(0,0,0),I=0,S=!1,b=null,P=null,U=null,V=null,H=null,fe.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:zt,bindFramebuffer:Ht,drawBuffers:qt,useProgram:be,setBlending:z,setMaterial:xn,setFlipSided:re,setCullFace:ne,setLineWidth:Vt,setPolygonOffset:Ee,setScissorTest:Y,activeTexture:R,bindTexture:M,unbindTexture:L,compressedTexImage2D:G,compressedTexImage3D:W,texImage2D:gt,texImage3D:At,updateUBOMapping:te,uniformBlockBinding:Gt,texStorage2D:Ut,texStorage3D:it,texSubImage2D:X,texSubImage3D:ut,compressedTexSubImage2D:tt,compressedTexSubImage3D:lt,scissor:Dt,viewport:yt,reset:pe}}function Lm(n,t,e,i){let s=Yb(i);switch(e){case e0:return n*t;case i0:return n*t;case s0:return n*t*2;case od:return n*t/s.components*s.byteLength;case ad:return n*t/s.components*s.byteLength;case r0:return n*t*2/s.components*s.byteLength;case cd:return n*t*2/s.components*s.byteLength;case n0:return n*t*3/s.components*s.byteLength;case Ti:return n*t*4/s.components*s.byteLength;case ld:return n*t*4/s.components*s.byteLength;case ll:case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ul:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gu:case Xu:return Math.max(n,16)*Math.max(t,8)/4;case Hu:case Wu:return Math.max(n,8)*Math.max(t,8)/2;case qu:case Yu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ju:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $u:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ku:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ju:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Qu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case tf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ef:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case nf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case of:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case af:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case lf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dl:case hf:case uf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case o0:case ff:return Math.ceil(n/4)*Math.ceil(t/4)*8;case df:case pf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yb(n){switch(n){case _s:case jm:return{byteLength:1,components:1};case Oa:case Qm:case Ya:return{byteLength:2,components:1};case sd:case rd:return{byteLength:2,components:4};case Dr:case id:case Yi:return{byteLength:4,components:1};case t0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Zb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Et,l=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return d?new OffscreenCanvas(R,M):xl("canvas")}function x(R,M,L){let G=1,W=Y(R);if((W.width>L||W.height>L)&&(G=L/Math.max(W.width,W.height)),G<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let X=Math.floor(G*W.width),ut=Math.floor(G*W.height);u===void 0&&(u=g(X,ut));let tt=M?g(X,ut):u;return tt.width=X,tt.height=ut,tt.getContext("2d").drawImage(R,0,0,X,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+X+"x"+ut+")."),tt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,M,L,G,W=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=M;if(M===n.RED&&(L===n.FLOAT&&(X=n.R32F),L===n.HALF_FLOAT&&(X=n.R16F),L===n.UNSIGNED_BYTE&&(X=n.R8)),M===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.R8UI),L===n.UNSIGNED_SHORT&&(X=n.R16UI),L===n.UNSIGNED_INT&&(X=n.R32UI),L===n.BYTE&&(X=n.R8I),L===n.SHORT&&(X=n.R16I),L===n.INT&&(X=n.R32I)),M===n.RG&&(L===n.FLOAT&&(X=n.RG32F),L===n.HALF_FLOAT&&(X=n.RG16F),L===n.UNSIGNED_BYTE&&(X=n.RG8)),M===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RG8UI),L===n.UNSIGNED_SHORT&&(X=n.RG16UI),L===n.UNSIGNED_INT&&(X=n.RG32UI),L===n.BYTE&&(X=n.RG8I),L===n.SHORT&&(X=n.RG16I),L===n.INT&&(X=n.RG32I)),M===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RGB8UI),L===n.UNSIGNED_SHORT&&(X=n.RGB16UI),L===n.UNSIGNED_INT&&(X=n.RGB32UI),L===n.BYTE&&(X=n.RGB8I),L===n.SHORT&&(X=n.RGB16I),L===n.INT&&(X=n.RGB32I)),M===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),L===n.UNSIGNED_INT&&(X=n.RGBA32UI),L===n.BYTE&&(X=n.RGBA8I),L===n.SHORT&&(X=n.RGBA16I),L===n.INT&&(X=n.RGBA32I)),M===n.RGB&&L===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),M===n.RGBA){let ut=W?Xl:he.getTransfer(G);L===n.FLOAT&&(X=n.RGBA32F),L===n.HALF_FLOAT&&(X=n.RGBA16F),L===n.UNSIGNED_BYTE&&(X=ut===we?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(R,M){let L;return R?M===null||M===Dr||M===ko?L=n.DEPTH24_STENCIL8:M===Yi?L=n.DEPTH32F_STENCIL8:M===Oa&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Dr||M===ko?L=n.DEPTH_COMPONENT24:M===Yi?L=n.DEPTH_COMPONENT32F:M===Oa&&(L=n.DEPTH_COMPONENT16),L}function C(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==$n&&R.minFilter!==qi?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function T(R){let M=R.target;M.removeEventListener("dispose",T),I(M),M.isVideoTexture&&l.delete(M)}function E(R){let M=R.target;M.removeEventListener("dispose",E),b(M)}function I(R){let M=i.get(R);if(M.__webglInit===void 0)return;let L=R.source,G=f.get(L);if(G){let W=G[M.__cacheKey];W.usedTimes--,W.usedTimes===0&&S(R),Object.keys(G).length===0&&f.delete(L)}i.remove(R)}function S(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let L=R.source,G=f.get(L);delete G[M.__cacheKey],o.memory.textures--}function b(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let W=0;W<M.__webglFramebuffer[G].length;W++)n.deleteFramebuffer(M.__webglFramebuffer[G][W]);else n.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)n.deleteFramebuffer(M.__webglFramebuffer[G]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let L=R.textures;for(let G=0,W=L.length;G<W;G++){let X=i.get(L[G]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(L[G])}i.remove(R)}let P=0;function U(){P=0}function V(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function H(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function N(R,M){let L=i.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version){let G=R.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(L,R,M);return}}e.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+M)}function q(R,M){let L=i.get(R);if(R.version>0&&L.__version!==R.version){Q(L,R,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+M)}function rt(R,M){let L=i.get(R);if(R.version>0&&L.__version!==R.version){Q(L,R,M);return}e.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+M)}function K(R,M){let L=i.get(R);if(R.version>0&&L.__version!==R.version){ot(L,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+M)}let ct={[Po]:n.REPEAT,[kr]:n.CLAMP_TO_EDGE,[Vu]:n.MIRRORED_REPEAT},vt={[$n]:n.NEAREST,[kx]:n.NEAREST_MIPMAP_NEAREST,[kc]:n.NEAREST_MIPMAP_LINEAR,[qi]:n.LINEAR,[$h]:n.LINEAR_MIPMAP_NEAREST,[Lr]:n.LINEAR_MIPMAP_LINEAR},Tt={[Nx]:n.NEVER,[Hx]:n.ALWAYS,[Fx]:n.LESS,[c0]:n.LEQUAL,[Ox]:n.EQUAL,[Vx]:n.GEQUAL,[Bx]:n.GREATER,[zx]:n.NOTEQUAL};function Wt(R,M){if(M.type===Yi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===qi||M.magFilter===$h||M.magFilter===kc||M.magFilter===Lr||M.minFilter===qi||M.minFilter===$h||M.minFilter===kc||M.minFilter===Lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ct[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ct[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ct[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,vt[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,vt[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Tt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$n||M.minFilter!==kc&&M.minFilter!==Lr||M.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function fe(R,M){let L=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",T));let G=M.source,W=f.get(G);W===void 0&&(W={},f.set(G,W));let X=H(M);if(X!==R.__cacheKey){W[X]===void 0&&(W[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),W[X].usedTimes++;let ut=W[R.__cacheKey];ut!==void 0&&(W[R.__cacheKey].usedTimes--,ut.usedTimes===0&&S(M)),R.__cacheKey=X,R.__webglTexture=W[X].texture}return L}function Q(R,M,L){let G=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=n.TEXTURE_3D);let W=fe(R,M),X=M.source;e.bindTexture(G,R.__webglTexture,n.TEXTURE0+L);let ut=i.get(X);if(X.version!==ut.__version||W===!0){e.activeTexture(n.TEXTURE0+L);let tt=he.getPrimaries(he.workingColorSpace),lt=M.colorSpace===Ws?null:he.getPrimaries(M.colorSpace),Ut=M.colorSpace===Ws||tt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let it=x(M.image,!1,s.maxTextureSize);it=Ee(M,it);let gt=r.convert(M.format,M.colorSpace),At=r.convert(M.type),Dt=v(M.internalFormat,gt,At,M.colorSpace,M.isVideoTexture);Wt(G,M);let yt,te=M.mipmaps,Gt=M.isVideoTexture!==!0,pe=ut.__version===void 0||W===!0,F=X.dataReady,_t=C(M,it);if(M.isDepthTexture)Dt=_(M.format===Lo,M.type),pe&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Dt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Dt,it.width,it.height,0,gt,At,null));else if(M.isDataTexture)if(te.length>0){Gt&&pe&&e.texStorage2D(n.TEXTURE_2D,_t,Dt,te[0].width,te[0].height);for(let j=0,et=te.length;j<et;j++)yt=te[j],Gt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,yt.width,yt.height,gt,At,yt.data):e.texImage2D(n.TEXTURE_2D,j,Dt,yt.width,yt.height,0,gt,At,yt.data);M.generateMipmaps=!1}else Gt?(pe&&e.texStorage2D(n.TEXTURE_2D,_t,Dt,it.width,it.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,gt,At,it.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,it.width,it.height,0,gt,At,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Gt&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Dt,te[0].width,te[0].height,it.depth);for(let j=0,et=te.length;j<et;j++)if(yt=te[j],M.format!==Ti)if(gt!==null)if(Gt){if(F)if(M.layerUpdates.size>0){let wt=Lm(yt.width,yt.height,M.format,M.type);for(let Mt of M.layerUpdates){let Yt=yt.data.subarray(Mt*wt/yt.data.BYTES_PER_ELEMENT,(Mt+1)*wt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Mt,yt.width,yt.height,1,gt,Yt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,it.depth,gt,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Dt,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,it.depth,gt,At,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,Dt,yt.width,yt.height,it.depth,0,gt,At,yt.data)}else{Gt&&pe&&e.texStorage2D(n.TEXTURE_2D,_t,Dt,te[0].width,te[0].height);for(let j=0,et=te.length;j<et;j++)yt=te[j],M.format!==Ti?gt!==null?Gt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,yt.width,yt.height,gt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,Dt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,yt.width,yt.height,gt,At,yt.data):e.texImage2D(n.TEXTURE_2D,j,Dt,yt.width,yt.height,0,gt,At,yt.data)}else if(M.isDataArrayTexture)if(Gt){if(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Dt,it.width,it.height,it.depth),F)if(M.layerUpdates.size>0){let j=Lm(it.width,it.height,M.format,M.type);for(let et of M.layerUpdates){let wt=it.data.subarray(et*j/it.data.BYTES_PER_ELEMENT,(et+1)*j/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,it.width,it.height,1,gt,At,wt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,At,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,it.width,it.height,it.depth,0,gt,At,it.data);else if(M.isData3DTexture)Gt?(pe&&e.texStorage3D(n.TEXTURE_3D,_t,Dt,it.width,it.height,it.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,At,it.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,it.width,it.height,it.depth,0,gt,At,it.data);else if(M.isFramebufferTexture){if(pe)if(Gt)e.texStorage2D(n.TEXTURE_2D,_t,Dt,it.width,it.height);else{let j=it.width,et=it.height;for(let wt=0;wt<_t;wt++)e.texImage2D(n.TEXTURE_2D,wt,Dt,j,et,0,gt,At,null),j>>=1,et>>=1}}else if(te.length>0){if(Gt&&pe){let j=Y(te[0]);e.texStorage2D(n.TEXTURE_2D,_t,Dt,j.width,j.height)}for(let j=0,et=te.length;j<et;j++)yt=te[j],Gt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,gt,At,yt):e.texImage2D(n.TEXTURE_2D,j,Dt,gt,At,yt);M.generateMipmaps=!1}else if(Gt){if(pe){let j=Y(it);e.texStorage2D(n.TEXTURE_2D,_t,Dt,j.width,j.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,At,it)}else e.texImage2D(n.TEXTURE_2D,0,Dt,gt,At,it);m(M)&&p(G),ut.__version=X.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ot(R,M,L){if(M.image.length!==6)return;let G=fe(R,M),W=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+L);let X=i.get(W);if(W.version!==X.__version||G===!0){e.activeTexture(n.TEXTURE0+L);let ut=he.getPrimaries(he.workingColorSpace),tt=M.colorSpace===Ws?null:he.getPrimaries(M.colorSpace),lt=M.colorSpace===Ws||ut===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Ut=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,gt=[];for(let et=0;et<6;et++)!Ut&&!it?gt[et]=x(M.image[et],!0,s.maxCubemapSize):gt[et]=it?M.image[et].image:M.image[et],gt[et]=Ee(M,gt[et]);let At=gt[0],Dt=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),te=v(M.internalFormat,Dt,yt,M.colorSpace),Gt=M.isVideoTexture!==!0,pe=X.__version===void 0||G===!0,F=W.dataReady,_t=C(M,At);Wt(n.TEXTURE_CUBE_MAP,M);let j;if(Ut){Gt&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,te,At.width,At.height);for(let et=0;et<6;et++){j=gt[et].mipmaps;for(let wt=0;wt<j.length;wt++){let Mt=j[wt];M.format!==Ti?Dt!==null?Gt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,Mt.width,Mt.height,Dt,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,te,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,Mt.width,Mt.height,Dt,yt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,te,Mt.width,Mt.height,0,Dt,yt,Mt.data)}}}else{if(j=M.mipmaps,Gt&&pe){j.length>0&&_t++;let et=Y(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,te,et.width,et.height)}for(let et=0;et<6;et++)if(it){Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,gt[et].width,gt[et].height,Dt,yt,gt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,te,gt[et].width,gt[et].height,0,Dt,yt,gt[et].data);for(let wt=0;wt<j.length;wt++){let Yt=j[wt].image[et].image;Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,Yt.width,Yt.height,Dt,yt,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,te,Yt.width,Yt.height,0,Dt,yt,Yt.data)}}else{Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Dt,yt,gt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,te,Dt,yt,gt[et]);for(let wt=0;wt<j.length;wt++){let Mt=j[wt];Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,Dt,yt,Mt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,te,Dt,yt,Mt.image[et])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),X.__version=W.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Rt(R,M,L,G,W,X){let ut=r.convert(L.format,L.colorSpace),tt=r.convert(L.type),lt=v(L.internalFormat,ut,tt,L.colorSpace),Ut=i.get(M),it=i.get(L);if(it.__renderTarget=M,!Ut.__hasExternalTextures){let gt=Math.max(1,M.width>>X),At=Math.max(1,M.height>>X);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?e.texImage3D(W,X,lt,gt,At,M.depth,0,ut,tt,null):e.texImage2D(W,X,lt,gt,At,0,ut,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ne(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,W,it.__webglTexture,0,re(M)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,W,it.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(R,M,L){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let G=M.depthTexture,W=G&&G.isDepthTexture?G.type:null,X=_(M.stencilBuffer,W),ut=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=re(M);ne(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,X,M.width,M.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,X,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,X,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,R)}else{let G=M.textures;for(let W=0;W<G.length;W++){let X=G[W],ut=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),lt=v(X.internalFormat,ut,tt,X.colorSpace),Ut=re(M);L&&ne(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,lt,M.width,M.height):ne(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,lt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,lt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(M.depthTexture);G.__renderTarget=M,(!G.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),N(M.depthTexture,0);let W=G.__webglTexture,X=re(M);if(M.depthTexture.format===To)ne(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0);else if(M.depthTexture.format===Lo)ne(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Ht(R){let M=i.get(R),L=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let G=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){let W=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",W)};G.addEventListener("dispose",W),M.__depthDisposeCallback=W}M.__boundDepthTexture=G}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");zt(M.__webglFramebuffer,R)}else if(L){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=n.createRenderbuffer(),mt(M.__webglDepthbuffer[G],R,!1);else{let W=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,X)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),mt(M.__webglDepthbuffer,R,!1);else{let G=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,W)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(R,M,L){let G=i.get(R);M!==void 0&&Rt(G.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Ht(R)}function be(R){let M=R.texture,L=i.get(R),G=i.get(M);R.addEventListener("dispose",E);let W=R.textures,X=R.isWebGLCubeRenderTarget===!0,ut=W.length>1;if(ut||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=M.version,o.memory.textures++),X){L.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(M.mipmaps&&M.mipmaps.length>0){L.__webglFramebuffer[tt]=[];for(let lt=0;lt<M.mipmaps.length;lt++)L.__webglFramebuffer[tt][lt]=n.createFramebuffer()}else L.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){L.__webglFramebuffer=[];for(let tt=0;tt<M.mipmaps.length;tt++)L.__webglFramebuffer[tt]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(ut)for(let tt=0,lt=W.length;tt<lt;tt++){let Ut=i.get(W[tt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ne(R)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let tt=0;tt<W.length;tt++){let lt=W[tt];L.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[tt]);let Ut=r.convert(lt.format,lt.colorSpace),it=r.convert(lt.type),gt=v(lt.internalFormat,Ut,it,lt.colorSpace,R.isXRRenderTarget===!0),At=re(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,gt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,L.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(L.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,M);for(let tt=0;tt<6;tt++)if(M.mipmaps&&M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)Rt(L.__webglFramebuffer[tt][lt],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,lt);else Rt(L.__webglFramebuffer[tt],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let tt=0,lt=W.length;tt<lt;tt++){let Ut=W[tt],it=i.get(Ut);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Wt(n.TEXTURE_2D,Ut),Rt(L.__webglFramebuffer,R,Ut,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,0),m(Ut)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,G.__webglTexture),Wt(tt,M),M.mipmaps&&M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)Rt(L.__webglFramebuffer[lt],R,M,n.COLOR_ATTACHMENT0,tt,lt);else Rt(L.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,tt,0);m(M)&&p(tt),e.unbindTexture()}R.depthBuffer&&Ht(R)}function se(R){let M=R.textures;for(let L=0,G=M.length;L<G;L++){let W=M[L];if(m(W)){let X=w(R),ut=i.get(W).__webglTexture;e.bindTexture(X,ut),p(X),e.unbindTexture()}}}let ze=[],z=[];function xn(R){if(R.samples>0){if(ne(R)===!1){let M=R.textures,L=R.width,G=R.height,W=n.COLOR_BUFFER_BIT,X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(R),tt=M.length>1;if(tt)for(let lt=0;lt<M.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let Ut=i.get(M[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ut,0)}n.blitFramebuffer(0,0,L,G,0,0,L,G,W,n.NEAREST),c===!0&&(ze.length=0,z.length=0,ze.push(n.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ze.push(X),z.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let lt=0;lt<M.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let Ut=i.get(M[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function re(R){return Math.min(s.maxSamples,R.samples)}function ne(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Vt(R){let M=o.render.frame;l.get(R)!==M&&(l.set(R,M),R.update())}function Ee(R,M){let L=R.colorSpace,G=R.format,W=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||L!==Vo&&L!==Ws&&(he.getTransfer(L)===we?(G!==Ti||W!==_s)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),M}function Y(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=N,this.setTexture2DArray=q,this.setTexture3D=rt,this.setTextureCube=K,this.rebindTextures=qt,this.setupRenderTarget=be,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=xn,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ne}function Jb(n,t){function e(i,s=Ws){let r,o=he.getTransfer(s);if(i===_s)return n.UNSIGNED_BYTE;if(i===sd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===t0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jm)return n.BYTE;if(i===Qm)return n.SHORT;if(i===Oa)return n.UNSIGNED_SHORT;if(i===id)return n.INT;if(i===Dr)return n.UNSIGNED_INT;if(i===Yi)return n.FLOAT;if(i===Ya)return n.HALF_FLOAT;if(i===e0)return n.ALPHA;if(i===n0)return n.RGB;if(i===Ti)return n.RGBA;if(i===i0)return n.LUMINANCE;if(i===s0)return n.LUMINANCE_ALPHA;if(i===To)return n.DEPTH_COMPONENT;if(i===Lo)return n.DEPTH_STENCIL;if(i===od)return n.RED;if(i===ad)return n.RED_INTEGER;if(i===r0)return n.RG;if(i===cd)return n.RG_INTEGER;if(i===ld)return n.RGBA_INTEGER;if(i===ll||i===hl||i===ul||i===fl)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hu||i===Gu||i===Wu||i===Xu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qu||i===Yu||i===Zu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qu||i===Yu)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ju||i===$u||i===Ku||i===ju||i===Qu||i===tf||i===ef||i===nf||i===sf||i===rf||i===of||i===af||i===cf||i===lf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ju)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$u)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ku)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ju)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tf)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ef)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nf)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sf)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rf)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===of)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===af)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cf)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lf)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===hf||i===uf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===dl)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===o0||i===ff||i===df||i===pf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ff)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===df)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var If=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},$b={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($b)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jb=`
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

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ki({vertexShader:Kb,fragmentShader:jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new $s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kf=class extends Ys{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,f=null,d=null,g=null,x=new Pf,m=e.getContextAttributes(),p=null,w=null,v=[],_=[],C=new Et,T=null,E=new Jn;E.viewport=new We;let I=new Jn;I.viewport=new We;let S=[E,I],b=new If,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=v[Q];return ot===void 0&&(ot=new Ua,v[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=v[Q];return ot===void 0&&(ot=new Ua,v[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=v[Q];return ot===void 0&&(ot=new Ua,v[Q]=ot),ot.getHandSpace()};function V(Q){let ot=_.indexOf(Q.inputSource);if(ot===-1)return;let Rt=v[ot];Rt!==void 0&&(Rt.update(Q.inputSource,Q.frame,h||o),Rt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",N);for(let Q=0;Q<v.length;Q++){let ot=_[Q];ot!==null&&(_[Q]=null,v[Q].disconnect(ot))}P=null,U=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,w=null,fe.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ys(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:_s,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Rt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Lo:To,Rt=m.stencil?ko:Dr);let zt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new ys(f.textureWidth,f.textureHeight,{format:Ti,type:_s,depthTexture:new Tl(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(Q){for(let ot=0;ot<Q.removed.length;ot++){let Rt=Q.removed[ot],mt=_.indexOf(Rt);mt>=0&&(_[mt]=null,v[mt].disconnect(Rt))}for(let ot=0;ot<Q.added.length;ot++){let Rt=Q.added[ot],mt=_.indexOf(Rt);if(mt===-1){for(let Ht=0;Ht<v.length;Ht++)if(Ht>=_.length){_.push(Rt),mt=Ht;break}else if(_[Ht]===null){_[Ht]=Rt,mt=Ht;break}if(mt===-1)break}let zt=v[mt];zt&&zt.connect(Rt)}}let q=new D,rt=new D;function K(Q,ot,Rt){q.setFromMatrixPosition(ot.matrixWorld),rt.setFromMatrixPosition(Rt.matrixWorld);let mt=q.distanceTo(rt),zt=ot.projectionMatrix.elements,Ht=Rt.projectionMatrix.elements,qt=zt[14]/(zt[10]-1),be=zt[14]/(zt[10]+1),se=(zt[9]+1)/zt[5],ze=(zt[9]-1)/zt[5],z=(zt[8]-1)/zt[0],xn=(Ht[8]+1)/Ht[0],re=qt*z,ne=qt*xn,Vt=mt/(-z+xn),Ee=Vt*-z;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ee),Q.translateZ(Vt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),zt[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Y=qt+Vt,R=be+Vt,M=re-Ee,L=ne+(mt-Ee),G=se*be/R*Y,W=ze*be/R*Y;Q.projectionMatrix.makePerspective(M,L,G,W,Y,R),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ct(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ot=Q.near,Rt=Q.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),b.near=I.near=E.near=ot,b.far=I.far=E.far=Rt,(P!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,U=b.far),E.layers.mask=Q.layers.mask|2,I.layers.mask=Q.layers.mask|4,b.layers.mask=E.layers.mask|I.layers.mask;let mt=Q.parent,zt=b.cameras;ct(b,mt);for(let Ht=0;Ht<zt.length;Ht++)ct(zt[Ht],mt);zt.length===2?K(b,E,I):b.projectionMatrix.copy(E.projectionMatrix),vt(Q,b,mt)};function vt(Q,ot,Rt){Rt===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(Rt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ba*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Tt=null;function Wt(Q,ot){if(l=ot.getViewerPose(h||o),g=ot,l!==null){let Rt=l.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let mt=!1;Rt.length!==b.cameras.length&&(b.cameras.length=0,mt=!0);for(let Ht=0;Ht<Rt.length;Ht++){let qt=Rt[Ht],be=null;if(d!==null)be=d.getViewport(qt);else{let ze=u.getViewSubImage(f,qt);be=ze.viewport,Ht===0&&(t.setRenderTargetTextures(w,ze.colorTexture,f.ignoreDepthValues?void 0:ze.depthStencilTexture),t.setRenderTarget(w))}let se=S[Ht];se===void 0&&(se=new Jn,se.layers.enable(Ht),se.viewport=new We,S[Ht]=se),se.matrix.fromArray(qt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(qt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(be.x,be.y,be.width,be.height),Ht===0&&(b.matrix.copy(se.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),mt===!0&&b.cameras.push(se)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Ht=u.getDepthInformation(Rt[0]);Ht&&Ht.isValid&&Ht.texture&&x.init(t,Ht,s.renderState)}}for(let Rt=0;Rt<v.length;Rt++){let mt=_[Rt],zt=v[Rt];mt!==null&&zt!==void 0&&zt.update(mt,ot,h||o)}Tt&&Tt(Q,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}let fe=new d0;fe.setAnimationLoop(Wt),this.setAnimationLoop=function(Q){Tt=Q},this.dispose=function(){}}},Cr=new Ji,Qb=new jt;function t2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,f0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,v):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===On&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===On&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),v=w.envMap,_=w.envMapRotation;v&&(m.envMap.value=v,Cr.copy(_),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),m.envMapRotation.value.setFromMatrix4(Qb.makeRotationFromEuler(Cr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===On&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,v){let _=v.program;i.uniformBlockBinding(w,_)}function h(w,v){let _=s[w.id];_===void 0&&(g(w),_=l(w),s[w.id]=_,w.addEventListener("dispose",m));let C=v.program;i.updateUBOMapping(w,C);let T=t.render.frame;r[w.id]!==T&&(f(w),r[w.id]=T)}function l(w){let v=u();w.__bindingPointIndex=v;let _=n.createBuffer(),C=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let v=s[w.id],_=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,E=_.length;T<E;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,b=I.length;S<b;S++){let P=I[S];if(d(P,T,S,C)===!0){let U=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],H=0;for(let N=0;N<V.length;N++){let q=V[N],rt=x(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,U+H,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,H),H+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,v,_,C){let T=w.value,E=v+"_"+_;if(C[E]===void 0)return typeof T=="number"||typeof T=="boolean"?C[E]=T:C[E]=T.clone(),!0;{let I=C[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return C[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(w){let v=w.uniforms,_=0,C=16;for(let E=0,I=v.length;E<I;E++){let S=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,P=S.length;b<P;b++){let U=S[b],V=Array.isArray(U.value)?U.value:[U.value];for(let H=0,N=V.length;H<N;H++){let q=V[H],rt=x(q),K=_%C,ct=K%rt.boundary,vt=K+ct;_+=ct,vt!==0&&C-vt<rt.storage&&(_+=C-vt),U.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=rt.storage}}}let T=_%C;return T>0&&(_+=C-T),w.__size=_,w.__cache={},this}function x(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var El=class{constructor(t={}){let{canvas:e=rv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=qs,this.toneMappingExposure=1;let _=this,C=!1,T=0,E=0,I=null,S=-1,b=null,P=new We,U=new We,V=null,H=new ft(0),N=0,q=e.width,rt=e.height,K=1,ct=null,vt=null,Tt=new We(0,0,q,rt),Wt=new We(0,0,q,rt),fe=!1,Q=new Va,ot=!1,Rt=!1,mt=new jt,zt=new jt,Ht=new D,qt=new We,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ze(){return I===null?K:1}let z=i;function xn(A,O){return e.getContext(A,O)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){let O="webgl2";if(z=xn(O,A),z===null)throw xn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let re,ne,Vt,Ee,Y,R,M,L,G,W,X,ut,tt,lt,Ut,it,gt,At,Dt,yt,te,Gt,pe,F;function _t(){re=new xM(z),re.init(),Gt=new Jb(z,re),ne=new uM(z,re,t,Gt),Vt=new qb(z,re),ne.reverseDepthBuffer&&f&&Vt.buffers.depth.setReversed(!0),Ee=new yM(z),Y=new Lb,R=new Zb(z,re,Vt,Y,ne,Gt,Ee),M=new dM(_),L=new gM(_),G=new Av(z),pe=new lM(z,G),W=new vM(z,G,Ee,pe),X=new bM(z,W,G,Ee),Dt=new MM(z,ne,R),it=new fM(Y),ut=new kb(_,M,L,re,ne,pe,it),tt=new t2(_,Y),lt=new Ub,Ut=new Vb(re),At=new cM(_,M,L,Vt,X,d,c),gt=new Wb(_,X,ne),F=new e2(z,Ee,ne,Vt),yt=new hM(z,re,Ee),te=new _M(z,re,Ee),Ee.programs=ut.programs,_.capabilities=ne,_.extensions=re,_.properties=Y,_.renderLists=lt,_.shadowMap=gt,_.state=Vt,_.info=Ee}_t();let j=new kf(_,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(q,rt,!1))},this.getSize=function(A){return A.set(q,rt)},this.setSize=function(A,O,J=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,rt=O,e.width=Math.floor(A*K),e.height=Math.floor(O*K),J===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(q*K,rt*K).floor()},this.setDrawingBufferSize=function(A,O,J){q=A,rt=O,K=J,e.width=Math.floor(A*J),e.height=Math.floor(O*J),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(Tt)},this.setViewport=function(A,O,J,$){A.isVector4?Tt.set(A.x,A.y,A.z,A.w):Tt.set(A,O,J,$),Vt.viewport(P.copy(Tt).multiplyScalar(K).round())},this.getScissor=function(A){return A.copy(Wt)},this.setScissor=function(A,O,J,$){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,O,J,$),Vt.scissor(U.copy(Wt).multiplyScalar(K).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){Vt.setScissorTest(fe=A)},this.setOpaqueSort=function(A){ct=A},this.setTransparentSort=function(A){vt=A},this.getClearColor=function(A){return A.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(A=!0,O=!0,J=!0){let $=0;if(A){let B=!1;if(I!==null){let ht=I.texture.format;B=ht===ld||ht===cd||ht===ad}if(B){let ht=I.texture.type,bt=ht===_s||ht===Dr||ht===Oa||ht===ko||ht===sd||ht===rd,Pt=At.getClearColor(),kt=At.getClearAlpha(),Xt=Pt.r,Zt=Pt.g,Lt=Pt.b;bt?(g[0]=Xt,g[1]=Zt,g[2]=Lt,g[3]=kt,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=Xt,x[1]=Zt,x[2]=Lt,x[3]=kt,z.clearBufferiv(z.COLOR,0,x))}else $|=z.COLOR_BUFFER_BIT}O&&($|=z.DEPTH_BUFFER_BIT),J&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),lt.dispose(),Ut.dispose(),Y.dispose(),M.dispose(),L.dispose(),X.dispose(),pe.dispose(),F.dispose(),ut.dispose(),j.dispose(),j.removeEventListener("sessionstart",Sp),j.removeEventListener("sessionend",Tp),br.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=Ee.autoReset,O=gt.enabled,J=gt.autoUpdate,$=gt.needsUpdate,B=gt.type;_t(),Ee.autoReset=A,gt.enabled=O,gt.autoUpdate=J,gt.needsUpdate=$,gt.type=B}function Mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Yt(A){let O=A.target;O.removeEventListener("dispose",Yt),He(O)}function He(A){vn(A),Y.remove(A)}function vn(A){let O=Y.get(A).programs;O!==void 0&&(O.forEach(function(J){ut.releaseProgram(J)}),A.isShaderMaterial&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,J,$,B,ht){O===null&&(O=be);let bt=B.isMesh&&B.matrixWorld.determinant()<0,Pt=tx(A,O,J,$,B);Vt.setMaterial($,bt);let kt=J.index,Xt=1;if($.wireframe===!0){if(kt=W.getWireframeAttribute(J),kt===void 0)return;Xt=2}let Zt=J.drawRange,Lt=J.attributes.position,de=Zt.start*Xt,Re=(Zt.start+Zt.count)*Xt;ht!==null&&(de=Math.max(de,ht.start*Xt),Re=Math.min(Re,(ht.start+ht.count)*Xt)),kt!==null?(de=Math.max(de,0),Re=Math.min(Re,kt.count)):Lt!=null&&(de=Math.max(de,0),Re=Math.min(Re,Lt.count));let Pe=Re-de;if(Pe<0||Pe===1/0)return;pe.setup(B,$,Pt,J,kt);let Fn,me=yt;if(kt!==null&&(Fn=G.get(kt),me=te,me.setIndex(Fn)),B.isMesh)$.wireframe===!0?(Vt.setLineWidth($.wireframeLinewidth*ze()),me.setMode(z.LINES)):me.setMode(z.TRIANGLES);else if(B.isLine){let Nt=$.linewidth;Nt===void 0&&(Nt=1),Vt.setLineWidth(Nt*ze()),B.isLineSegments?me.setMode(z.LINES):B.isLineLoop?me.setMode(z.LINE_LOOP):me.setMode(z.LINE_STRIP)}else B.isPoints?me.setMode(z.POINTS):B.isSprite&&me.setMode(z.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)me.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))me.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Nt=B._multiDrawStarts,ls=B._multiDrawCounts,ge=B._multiDrawCount,vi=kt?G.get(kt).bytesPerElement:1,eo=Y.get($).currentProgram.getUniforms();for(let qn=0;qn<ge;qn++)eo.setValue(z,"_gl_DrawID",qn),me.render(Nt[qn]/vi,ls[qn])}else if(B.isInstancedMesh)me.renderInstances(de,Pe,B.count);else if(J.isInstancedBufferGeometry){let Nt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ls=Math.min(J.instanceCount,Nt);me.renderInstances(de,Pe,ls)}else me.render(de,Pe)};function _e(A,O,J){A.transparent===!0&&A.side===Ge&&A.forceSinglePass===!1?(A.side=On,A.needsUpdate=!0,Pc(A,O,J),A.side=Zi,A.needsUpdate=!0,Pc(A,O,J),A.side=Ge):Pc(A,O,J)}this.compile=function(A,O,J=null){J===null&&(J=A),p=Ut.get(J),p.init(O),v.push(p),J.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==J&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let $=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ht=B.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){let Pt=ht[bt];_e(Pt,J,B),$.add(Pt)}else _e(ht,J,B),$.add(ht)}),v.pop(),p=null,$},this.compileAsync=function(A,O,J=null){let $=this.compile(A,O,J);return new Promise(B=>{function ht(){if($.forEach(function(bt){Y.get(bt).currentProgram.isReady()&&$.delete(bt)}),$.size===0){B(A);return}setTimeout(ht,10)}re.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let xi=null;function cs(A){xi&&xi(A)}function Sp(){br.stop()}function Tp(){br.start()}let br=new d0;br.setAnimationLoop(cs),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(A){xi=A,j.setAnimationLoop(A),A===null?br.stop():br.start()},j.addEventListener("sessionstart",Sp),j.addEventListener("sessionend",Tp),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(O),O=j.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,O,I),p=Ut.get(A,v.length),p.init(O),v.push(p),zt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(zt),Rt=this.localClippingEnabled,ot=it.init(this.clippingPlanes,Rt),m=lt.get(A,w.length),m.init(),w.push(m),j.enabled===!0&&j.isPresenting===!0){let ht=_.xr.getDepthSensingMesh();ht!==null&&Zh(ht,O,-1/0,_.sortObjects)}Zh(A,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ct,vt),se=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,se&&At.addToRenderList(m,A),this.info.render.frame++,ot===!0&&it.beginShadows();let J=p.state.shadowsArray;gt.render(J,A,O),ot===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ht=O.cameras;if(B.length>0)for(let bt=0,Pt=ht.length;bt<Pt;bt++){let kt=ht[bt];Ap($,B,A,kt)}se&&At.render(A);for(let bt=0,Pt=ht.length;bt<Pt;bt++){let kt=ht[bt];Ep(m,A,kt,kt.viewport)}}else B.length>0&&Ap($,B,A,O),se&&At.render(A),Ep(m,A,O);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(_,A,O),pe.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],ot===!0&&it.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Zh(A,O,J,$){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Q.intersectsSprite(A)){$&&qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(zt);let bt=X.update(A),Pt=A.material;Pt.visible&&m.push(A,bt,Pt,J,qt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Q.intersectsObject(A))){let bt=X.update(A),Pt=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qt.copy(A.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),qt.copy(bt.boundingSphere.center)),qt.applyMatrix4(A.matrixWorld).applyMatrix4(zt)),Array.isArray(Pt)){let kt=bt.groups;for(let Xt=0,Zt=kt.length;Xt<Zt;Xt++){let Lt=kt[Xt],de=Pt[Lt.materialIndex];de&&de.visible&&m.push(A,bt,de,J,qt.z,Lt)}}else Pt.visible&&m.push(A,bt,Pt,J,qt.z,null)}}let ht=A.children;for(let bt=0,Pt=ht.length;bt<Pt;bt++)Zh(ht[bt],O,J,$)}function Ep(A,O,J,$){let B=A.opaque,ht=A.transmissive,bt=A.transparent;p.setupLightsView(J),ot===!0&&it.setGlobalState(_.clippingPlanes,J),$&&Vt.viewport(P.copy($)),B.length>0&&Ic(B,O,J),ht.length>0&&Ic(ht,O,J),bt.length>0&&Ic(bt,O,J),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function Ap(A,O,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ys(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ya:_s,minFilter:Lr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let ht=p.state.transmissionRenderTarget[$.id],bt=$.viewport||P;ht.setSize(bt.z,bt.w);let Pt=_.getRenderTarget();_.setRenderTarget(ht),_.getClearColor(H),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),se&&At.render(J);let kt=_.toneMapping;_.toneMapping=qs;let Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ot===!0&&it.setGlobalState(_.clippingPlanes,$),Ic(A,J,$),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht),re.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Lt=0,de=O.length;Lt<de;Lt++){let Re=O[Lt],Pe=Re.object,Fn=Re.geometry,me=Re.material,Nt=Re.group;if(me.side===Ge&&Pe.layers.test($.layers)){let ls=me.side;me.side=On,me.needsUpdate=!0,Cp(Pe,J,$,Fn,me,Nt),me.side=ls,me.needsUpdate=!0,Zt=!0}}Zt===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht))}_.setRenderTarget(Pt),_.setClearColor(H,N),Xt!==void 0&&($.viewport=Xt),_.toneMapping=kt}function Ic(A,O,J){let $=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ht=A.length;B<ht;B++){let bt=A[B],Pt=bt.object,kt=bt.geometry,Xt=$===null?bt.material:$,Zt=bt.group;Pt.layers.test(J.layers)&&Cp(Pt,O,J,kt,Xt,Zt)}}function Cp(A,O,J,$,B,ht){A.onBeforeRender(_,O,J,$,B,ht),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(_,O,J,$,A,ht),B.transparent===!0&&B.side===Ge&&B.forceSinglePass===!1?(B.side=On,B.needsUpdate=!0,_.renderBufferDirect(J,O,$,B,A,ht),B.side=Zi,B.needsUpdate=!0,_.renderBufferDirect(J,O,$,B,A,ht),B.side=Ge):_.renderBufferDirect(J,O,$,B,A,ht),A.onAfterRender(_,O,J,$,B,ht)}function Pc(A,O,J){O.isScene!==!0&&(O=be);let $=Y.get(A),B=p.state.lights,ht=p.state.shadowsArray,bt=B.state.version,Pt=ut.getParameters(A,B.state,ht,O,J),kt=ut.getProgramCacheKey(Pt),Xt=$.programs;$.environment=A.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(A.isMeshStandardMaterial?L:M).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Xt===void 0&&(A.addEventListener("dispose",Yt),Xt=new Map,$.programs=Xt);let Zt=Xt.get(kt);if(Zt!==void 0){if($.currentProgram===Zt&&$.lightsStateVersion===bt)return Ip(A,Pt),Zt}else Pt.uniforms=ut.getUniforms(A),A.onBeforeCompile(Pt,_),Zt=ut.acquireProgram(Pt,kt),Xt.set(kt,Zt),$.uniforms=Pt.uniforms;let Lt=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=it.uniform),Ip(A,Pt),$.needsLights=nx(A),$.lightsStateVersion=bt,$.needsLights&&(Lt.ambientLightColor.value=B.state.ambient,Lt.lightProbe.value=B.state.probe,Lt.directionalLights.value=B.state.directional,Lt.directionalLightShadows.value=B.state.directionalShadow,Lt.spotLights.value=B.state.spot,Lt.spotLightShadows.value=B.state.spotShadow,Lt.rectAreaLights.value=B.state.rectArea,Lt.ltc_1.value=B.state.rectAreaLTC1,Lt.ltc_2.value=B.state.rectAreaLTC2,Lt.pointLights.value=B.state.point,Lt.pointLightShadows.value=B.state.pointShadow,Lt.hemisphereLights.value=B.state.hemi,Lt.directionalShadowMap.value=B.state.directionalShadowMap,Lt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Lt.spotShadowMap.value=B.state.spotShadowMap,Lt.spotLightMatrix.value=B.state.spotLightMatrix,Lt.spotLightMap.value=B.state.spotLightMap,Lt.pointShadowMap.value=B.state.pointShadowMap,Lt.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=Zt,$.uniformsList=null,Zt}function Rp(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Ao.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Ip(A,O){let J=Y.get(A);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function tx(A,O,J,$,B){O.isScene!==!0&&(O=be),R.resetTextureUnits();let ht=O.fog,bt=$.isMeshStandardMaterial?O.environment:null,Pt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Vo,kt=($.isMeshStandardMaterial?L:M).get($.envMap||bt),Xt=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Zt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Lt=!!J.morphAttributes.position,de=!!J.morphAttributes.normal,Re=!!J.morphAttributes.color,Pe=qs;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Pe=_.toneMapping);let Fn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,me=Fn!==void 0?Fn.length:0,Nt=Y.get($),ls=p.state.lights;if(ot===!0&&(Rt===!0||A!==b)){let ri=A===b&&$.id===S;it.setState($,A,ri)}let ge=!1;$.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ls.state.version||Nt.outputColorSpace!==Pt||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==kt||$.fog===!0&&Nt.fog!==ht||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==it.numPlanes||Nt.numIntersection!==it.numIntersection)||Nt.vertexAlphas!==Xt||Nt.vertexTangents!==Zt||Nt.morphTargets!==Lt||Nt.morphNormals!==de||Nt.morphColors!==Re||Nt.toneMapping!==Pe||Nt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Nt.__version=$.version);let vi=Nt.currentProgram;ge===!0&&(vi=Pc($,O,B));let eo=!1,qn=!1,_a=!1,ke=vi.getUniforms(),Wi=Nt.uniforms;if(Vt.useProgram(vi.program)&&(eo=!0,qn=!0,_a=!0),$.id!==S&&(S=$.id,qn=!0),eo||b!==A){Vt.buffers.depth.getReversed()?(mt.copy(A.projectionMatrix),av(mt),cv(mt),ke.setValue(z,"projectionMatrix",mt)):ke.setValue(z,"projectionMatrix",A.projectionMatrix),ke.setValue(z,"viewMatrix",A.matrixWorldInverse);let Ns=ke.map.cameraPosition;Ns!==void 0&&Ns.setValue(z,Ht.setFromMatrixPosition(A.matrixWorld)),ne.logarithmicDepthBuffer&&ke.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ke.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,qn=!0,_a=!0)}if(B.isSkinnedMesh){ke.setOptional(z,B,"bindMatrix"),ke.setOptional(z,B,"bindMatrixInverse");let ri=B.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),ke.setValue(z,"boneTexture",ri.boneTexture,R))}B.isBatchedMesh&&(ke.setOptional(z,B,"batchingTexture"),ke.setValue(z,"batchingTexture",B._matricesTexture,R),ke.setOptional(z,B,"batchingIdTexture"),ke.setValue(z,"batchingIdTexture",B._indirectTexture,R),ke.setOptional(z,B,"batchingColorTexture"),B._colorsTexture!==null&&ke.setValue(z,"batchingColorTexture",B._colorsTexture,R));let ya=J.morphAttributes;if((ya.position!==void 0||ya.normal!==void 0||ya.color!==void 0)&&Dt.update(B,J,vi),(qn||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,ke.setValue(z,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Wi.envMap.value=kt,Wi.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Wi.envMapIntensity.value=O.environmentIntensity),qn&&(ke.setValue(z,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&ex(Wi,_a),ht&&$.fog===!0&&tt.refreshFogUniforms(Wi,ht),tt.refreshMaterialUniforms(Wi,$,K,rt,p.state.transmissionRenderTarget[A.id]),Ao.upload(z,Rp(Nt),Wi,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ao.upload(z,Rp(Nt),Wi,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ke.setValue(z,"center",B.center),ke.setValue(z,"modelViewMatrix",B.modelViewMatrix),ke.setValue(z,"normalMatrix",B.normalMatrix),ke.setValue(z,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let ri=$.uniformsGroups;for(let Ns=0,Fs=ri.length;Ns<Fs;Ns++){let Pp=ri[Ns];F.update(Pp,vi),F.bind(Pp,vi)}}return vi}function ex(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function nx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,O,J){Y.get(A.texture).__webglTexture=O,Y.get(A.depthTexture).__webglTexture=J;let $=Y.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){let J=Y.get(A);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,J=0){I=A,T=O,E=J;let $=!0,B=null,ht=!1,bt=!1;if(A){let kt=Y.get(A);if(kt.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(z.FRAMEBUFFER,null),$=!1;else if(kt.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(kt.__hasExternalTextures)R.rebindTextures(A,Y.get(A.texture).__webglTexture,Y.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Lt=A.depthTexture;if(kt.__boundDepthTexture!==Lt){if(Lt!==null&&Y.has(Lt)&&(A.width!==Lt.image.width||A.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);let Zt=Y.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?B=Zt[O][J]:B=Zt[O],ht=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?B=Y.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?B=Zt[J]:B=Zt,P.copy(A.viewport),U.copy(A.scissor),V=A.scissorTest}else P.copy(Tt).multiplyScalar(K).floor(),U.copy(Wt).multiplyScalar(K).floor(),V=fe;if(Vt.bindFramebuffer(z.FRAMEBUFFER,B)&&$&&Vt.drawBuffers(A,B),Vt.viewport(P),Vt.scissor(U),Vt.setScissorTest(V),ht){let kt=Y.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,kt.__webglTexture,J)}else if(bt){let kt=Y.get(A.texture),Xt=O||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.__webglTexture,J||0,Xt)}S=-1},this.readRenderTargetPixels=function(A,O,J,$,B,ht,bt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){Vt.bindFramebuffer(z.FRAMEBUFFER,Pt);try{let kt=A.texture,Xt=kt.format,Zt=kt.type;if(!ne.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-$&&J>=0&&J<=A.height-B&&z.readPixels(O,J,$,B,Gt.convert(Xt),Gt.convert(Zt),ht)}finally{let kt=I!==null?Y.get(I).__webglFramebuffer:null;Vt.bindFramebuffer(z.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,O,J,$,B,ht,bt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){let kt=A.texture,Xt=kt.format,Zt=kt.type;if(!ne.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-$&&J>=0&&J<=A.height-B){Vt.bindFramebuffer(z.FRAMEBUFFER,Pt);let Lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Lt),z.bufferData(z.PIXEL_PACK_BUFFER,ht.byteLength,z.STREAM_READ),z.readPixels(O,J,$,B,Gt.convert(Xt),Gt.convert(Zt),0);let de=I!==null?Y.get(I).__webglFramebuffer:null;Vt.bindFramebuffer(z.FRAMEBUFFER,de);let Re=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ov(z,Re,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ht),z.deleteBuffer(Lt),z.deleteSync(Re),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,J=0){A.isTexture!==!0&&(Pa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);let $=Math.pow(2,-J),B=Math.floor(A.image.width*$),ht=Math.floor(A.image.height*$),bt=O!==null?O.x:0,Pt=O!==null?O.y:0;R.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,bt,Pt,B,ht),Vt.unbindTexture()},this.copyTextureToTexture=function(A,O,J=null,$=null,B=0){A.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],O=arguments[2],B=arguments[3]||0,J=null);let ht,bt,Pt,kt,Xt,Zt,Lt,de,Re,Pe=A.isCompressedTexture?A.mipmaps[B]:A.image;J!==null?(ht=J.max.x-J.min.x,bt=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,kt=J.min.x,Xt=J.min.y,Zt=J.isBox3?J.min.z:0):(ht=Pe.width,bt=Pe.height,Pt=Pe.depth||1,kt=0,Xt=0,Zt=0),$!==null?(Lt=$.x,de=$.y,Re=$.z):(Lt=0,de=0,Re=0);let Fn=Gt.convert(O.format),me=Gt.convert(O.type),Nt;O.isData3DTexture?(R.setTexture3D(O,0),Nt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Nt=z.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Nt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let ls=z.getParameter(z.UNPACK_ROW_LENGTH),ge=z.getParameter(z.UNPACK_IMAGE_HEIGHT),vi=z.getParameter(z.UNPACK_SKIP_PIXELS),eo=z.getParameter(z.UNPACK_SKIP_ROWS),qn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Pe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,kt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Xt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Zt);let _a=A.isDataArrayTexture||A.isData3DTexture,ke=O.isDataArrayTexture||O.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Wi=Y.get(A),ya=Y.get(O),ri=Y.get(Wi.__renderTarget),Ns=Y.get(ya.__renderTarget);Vt.bindFramebuffer(z.READ_FRAMEBUFFER,ri.__webglFramebuffer),Vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let Fs=0;Fs<Pt;Fs++)_a&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Y.get(A).__webglTexture,B,Zt+Fs),A.isDepthTexture?(ke&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Y.get(O).__webglTexture,B,Re+Fs),z.blitFramebuffer(kt,Xt,ht,bt,Lt,de,ht,bt,z.DEPTH_BUFFER_BIT,z.NEAREST)):ke?z.copyTexSubImage3D(Nt,B,Lt,de,Re+Fs,kt,Xt,ht,bt):z.copyTexSubImage2D(Nt,B,Lt,de,Re+Fs,kt,Xt,ht,bt);Vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ke?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Nt,B,Lt,de,Re,ht,bt,Pt,Fn,me,Pe.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,B,Lt,de,Re,ht,bt,Pt,Fn,Pe.data):z.texSubImage3D(Nt,B,Lt,de,Re,ht,bt,Pt,Fn,me,Pe):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,B,Lt,de,ht,bt,Fn,me,Pe.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,B,Lt,de,Pe.width,Pe.height,Fn,Pe.data):z.texSubImage2D(z.TEXTURE_2D,B,Lt,de,ht,bt,Fn,me,Pe);z.pixelStorei(z.UNPACK_ROW_LENGTH,ls),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ge),z.pixelStorei(z.UNPACK_SKIP_PIXELS,vi),z.pixelStorei(z.UNPACK_SKIP_ROWS,eo),z.pixelStorei(z.UNPACK_SKIP_IMAGES,qn),B===0&&O.generateMipmaps&&z.generateMipmap(Nt),Vt.unbindTexture()},this.copyTextureToTexture3D=function(A,O,J=null,$=null,B=0){return A.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,$=arguments[1]||null,A=arguments[2],O=arguments[3],B=arguments[4]||0),Pa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,J,$,B)},this.initRenderTarget=function(A){Y.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),Vt.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,Vt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Al=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cl=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Lf=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gf,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new D,Rl=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fo=class extends $i{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vo,Ta=new D,_o=new D,yo=new D,Mo=new Et,Ea=new Et,v0=new jt,Qc=new D,Aa=new D,tl=new D,Dm=new Et,Su=new Et,Um=new Et,Ha=class extends Ye{constructor(t=new Fo){if(super(),this.isSprite=!0,this.type="Sprite",vo===void 0){vo=new ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lf(e,5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute("position",new Rl(i,3,0,!1)),vo.setAttribute("uv",new Rl(i,2,3,!1))}this.geometry=vo,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_o.setFromMatrixScale(this.matrixWorld),v0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_o.multiplyScalar(-yo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;el(Qc.set(-.5,-.5,0),yo,o,_o,s,r),el(Aa.set(.5,-.5,0),yo,o,_o,s,r),el(tl.set(.5,.5,0),yo,o,_o,s,r),Dm.set(0,0),Su.set(1,0),Um.set(1,1);let a=t.ray.intersectTriangle(Qc,Aa,tl,!1,Ta);if(a===null&&(el(Aa.set(-.5,.5,0),yo,o,_o,s,r),Su.set(0,1),a=t.ray.intersectTriangle(Qc,tl,Aa,!1,Ta),a===null))return;let c=t.ray.origin.distanceTo(Ta);c<t.near||c>t.far||e.push({distance:c,point:Ta.clone(),uv:Si.getInterpolation(Ta,Qc,Aa,tl,Dm,Su,Um,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function el(n,t,e,i,s,r){Mo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ea.x=r*Mo.x-s*Mo.y,Ea.y=s*Mo.x+r*Mo.y):Ea.copy(Mo),n.copy(t),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4(v0)}var Df=class extends Bn{constructor(t=null,e=1,i=1,s,r,o,a,c,h=$n,l=$n,u,f){super(null,o,a,c,h,l,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oo=class extends pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bo=new jt,Nm=new jt,nl=[],Fm=new Ei,n2=new jt,Ca=new Xe,Ra=new Ms,bs=class extends Xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bo),Fm.copy(t.boundingBox).applyMatrix4(bo),this.boundingBox.union(Fm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bo),Ra.copy(t.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(i),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bo),Nm.multiplyMatrices(i,bo),Ca.matrixWorld=Nm,Ca.raycast(t,nl);for(let o=0,a=nl.length;o<a;o++){let c=nl[o];c.instanceId=r,c.object=this,e.push(c)}nl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Df(new Float32Array(s*this.count),s,this.count,od,Yi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ji=class extends $i{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Il=new D,Pl=new D,Om=new jt,Ia=new Do,il=new Ms,Tu=new D,Bm=new D,ws=class extends Ye{constructor(t=new ee,e=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Il.fromBufferAttribute(e,s-1),Pl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Il.distanceTo(Pl);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;Om.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(Om);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=h){let p=l.getX(x),w=l.getX(x+1),v=sl(this,t,Ia,c,p,w);v&&e.push(v)}if(this.isLineLoop){let x=l.getX(g-1),m=l.getX(d),p=sl(this,t,Ia,c,x,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=h){let p=sl(this,t,Ia,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=sl(this,t,Ia,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sl(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Il.fromBufferAttribute(o,s),Pl.fromBufferAttribute(o,r),e.distanceSqToSegment(Il,Pl,Tu,Bm)>i)return;Tu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Tu);if(!(c<t.near||c>t.far))return{distance:c,point:Bm.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var zm=new D,Vm=new D,kl=class extends ws{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)zm.fromBufferAttribute(e,s),Vm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zm.distanceTo(Vm);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ga=class extends $i{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hm=new jt,Uf=new Do,rl=new Ms,ol=new D,Ll=class extends Ye{constructor(t=new ee,e=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;Hm.copy(s).invert(),Uf.copy(t.ray).applyMatrix4(Hm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=h.getX(g);ol.fromBufferAttribute(u,m),Gm(ol,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ol.fromBufferAttribute(u,g),Gm(ol,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gm(n,t,e,i,s,r,o){let a=Uf.distanceSqToPoint(n);if(a<e){let c=new D;Uf.closestPointToPoint(n,c),c.applyMatrix4(i);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ks=class extends Bn{constructor(t,e,i,s,r,o,a,c,h){super(t,e,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let l=i[s],f=i[s+1]-l,d=(o-l)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Et:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,c=new jt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=h&&(h=l,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),f<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(dn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dl=class extends Ai{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=h-this.aY;c=f*l-d*u+this.aX,h=f*u+d*l+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nf=class extends Dl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fd(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,u){let f=(o-r)/h-(a-r)/(h+l)+(a-o)/l,d=(a-o)/l-(c-o)/(l+u)+(c-a)/u;f*=l,d*=l,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var al=new D,Eu=new fd,Au=new fd,Cu=new fd,Wa=class extends Ai{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=s[(a-1)%r]:(al.subVectors(s[0],s[1]).add(s[0]),h=al);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(al.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=al),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(l),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Eu.initNonuniformCatmullRom(h.x,u.x,f.x,l.x,g,x,m),Au.initNonuniformCatmullRom(h.y,u.y,f.y,l.y,g,x,m),Cu.initNonuniformCatmullRom(h.z,u.z,f.z,l.z,g,x,m)}else this.curveType==="catmullrom"&&(Eu.initCatmullRom(h.x,u.x,f.x,l.x,this.tension),Au.initCatmullRom(h.y,u.y,f.y,l.y,this.tension),Cu.initCatmullRom(h.z,u.z,f.z,l.z,this.tension));return i.set(Eu.calc(c),Au.calc(c),Cu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function i2(n,t){let e=1-n;return e*e*t}function s2(n,t){return 2*(1-n)*n*t}function r2(n,t){return n*n*t}function Na(n,t,e,i){return i2(n,t)+s2(n,e)+r2(n,i)}function o2(n,t){let e=1-n;return e*e*e*t}function a2(n,t){let e=1-n;return 3*e*e*n*t}function c2(n,t){return 3*(1-n)*n*n*t}function l2(n,t){return n*n*n*t}function Fa(n,t,e,i,s){return o2(n,t)+a2(n,e)+c2(n,i)+l2(n,s)}var Ff=class extends Ai{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Of=class extends Ai{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y),Fa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bf=class extends Ai{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zf=class extends Ai{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vf=class extends Ai{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends Ai{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y),Na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hf=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Wm(a,c.x,h.x,l.x,u.x),Wm(a,c.y,h.y,l.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},h2=Object.freeze({__proto__:null,ArcCurve:Nf,CatmullRomCurve3:Wa,CubicBezierCurve:Ff,CubicBezierCurve3:Of,EllipseCurve:Dl,LineCurve:Bf,LineCurve3:zf,QuadraticBezierCurve:Vf,QuadraticBezierCurve3:Ul,SplineCurve:Hf});var Xa=class n extends ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new D,l=new Et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),l.x=(o[f]/t+1)/2,l.y=(o[f+1]/t+1)/2,c.push(l.x,l.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Kn=class n extends ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;w(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function w(){let _=new D,C=new D,T=0,E=(e-t)/i;for(let I=0;I<=r;I++){let S=[],b=I/r,P=b*(e-t)+t;for(let U=0;U<=s;U++){let V=U/s,H=V*c+a,N=Math.sin(H),q=Math.cos(H);C.x=P*N,C.y=-b*i+m,C.z=P*q,u.push(C.x,C.y,C.z),_.set(N,E,q).normalize(),f.push(_.x,_.y,_.z),d.push(V,1-b),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let b=x[S][I],P=x[S+1][I],U=x[S+1][I+1],V=x[S][I+1];(t>0||S!==0)&&(l.push(b,P,V),T+=3),(e>0||S!==r-1)&&(l.push(P,U,V),T+=3)}h.addGroup(p,T,0),p+=T}function v(_){let C=g,T=new Et,E=new D,I=0,S=_===!0?t:e,b=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let H=U/s*c+a,N=Math.cos(H),q=Math.sin(H);E.x=S*q,E.y=m*b,E.z=S*N,u.push(E.x,E.y,E.z),f.push(0,b,0),T.x=N*.5+.5,T.y=q*.5*b+.5,d.push(T.x,T.y),g++}for(let U=0;U<s;U++){let V=C+U,H=P+U;_===!0?l.push(H,H+1,V):l.push(H+1,H,V),I+=3}h.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bo=class n extends Kn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nl=class n extends ee{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),l(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let v=new D,_=new D,C=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],_),d(e[T+2],C),c(v,_,C,w)}function c(w,v,_,C){let T=C+1,E=[];for(let I=0;I<=T;I++){E[I]=[];let S=w.clone().lerp(_,I/T),b=v.clone().lerp(_,I/T),P=T-I;for(let U=0;U<=P;U++)U===0&&I===T?E[I][U]=S:E[I][U]=S.clone().lerp(b,U/P)}for(let I=0;I<T;I++)for(let S=0;S<2*(T-I)-1;S++){let b=Math.floor(S/2);S%2===0?(f(E[I][b+1]),f(E[I+1][b]),f(E[I][b])):(f(E[I][b+1]),f(E[I+1][b+1]),f(E[I+1][b]))}}function h(w){let v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(w),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function l(){let w=new D;for(let v=0;v<r.length;v+=3){w.x=r[v+0],w.y=r[v+1],w.z=r[v+2];let _=m(w)/2/Math.PI+.5,C=p(w)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let v=o[w+0],_=o[w+2],C=o[w+4],T=Math.max(v,_,C),E=Math.min(v,_,C);T>.9&&E<.1&&(v<.2&&(o[w+0]+=1),_<.2&&(o[w+2]+=1),C<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,v){let _=w*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let w=new D,v=new D,_=new D,C=new D,T=new Et,E=new Et,I=new Et;for(let S=0,b=0;S<r.length;S+=9,b+=6){w.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),C.copy(w).add(v).add(_).divideScalar(3);let P=m(C);x(T,b+0,w,P),x(E,b+2,v,P),x(I,b+4,_,P)}}function x(w,v,_,C){C<0&&w.x===1&&(o[v]=w.x-1),_.x===0&&_.z===0&&(o[v]=C/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Fl=class n extends Nl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var js=class n extends Nl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Qs=class n extends ee{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],h=[],l=[],u=t,f=(e-t)/s,d=new D,g=new Et;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),h.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,l.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let w=p+m,v=w,_=w+i+1,C=w+i+2,T=w+1;a.push(v,_,T),a.push(_,C,T)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qi=class n extends ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let w=[],v=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let T=C/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-v),w.push(h++)}l.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){let v=l[p][w+1],_=l[p][w],C=l[p+1][w],T=l[p+1][w+1];(p!==0||o>0)&&d.push(v,_,T),(p!==i-1||c<Math.PI)&&d.push(_,C,T)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ol=class n extends ee{constructor(t=new Ul(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,h=new Et,l=new D,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),w(),p()}function m(v){l=t.getPointAt(v/e,l);let _=o.normals[v],C=o.binormals[v];for(let T=0;T<=s;T++){let E=T/s*Math.PI*2,I=Math.sin(E),S=-Math.cos(E);c.x=S*_.x+I*C.x,c.y=S*_.y+I*C.y,c.z=S*_.z+I*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+i*c.x,a.y=l.y+i*c.y,a.z=l.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let C=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),E=(s+1)*v+_,I=(s+1)*(v-1)+_;g.push(C,T,I),g.push(T,E,I)}}function w(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)h.x=v/e,h.y=_/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new h2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var zn=class extends $i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=a0,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bl=class extends ji{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function cl(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function u2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zo=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gf=class extends zo{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Op,endingEnd:Op}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bp:r=t,a=2*e-i;break;case zp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Bp:o=t,c=2*i-e;break;case zp:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let h=(i-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-i),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,w=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let C=0;C!==a;++C)r[C]=p*o[l+C]+w*o[h+C]+v*o[c+C]+_*o[u+C];return r}},Wf=class extends zo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(i-e)/(s-e),u=1-l;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[c+f]*l;return r}},Xf=class extends zo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cl(e,this.TimeBufferType),this.values=cl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:cl(t.times,Array),values:cl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ml:e=this.InterpolantFactoryMethodDiscrete;break;case mf:e=this.InterpolantFactoryMethodLinear;break;case Kh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ml;case this.InterpolantFactoryMethodLinear:return mf;case this.InterpolantFactoryMethodSmooth:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&u2(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kh,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=mf;var Ur=class extends Ci{constructor(t,e,i){super(t,e,i)}};Ur.prototype.ValueTypeName="bool";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=ml;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var qf=class extends Ci{};qf.prototype.ValueTypeName="color";var Yf=class extends Ci{};Yf.prototype.ValueTypeName="number";var Zf=class extends zo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),h=t*a;for(let l=h+a;h!==l;h+=4)Zs.slerpFlat(r,0,o,h-a,o,h,c);return r}},zl=class extends Ci{InterpolantFactoryMethodLinear(t){return new Zf(this.times,this.values,this.getValueSize(),t)}};zl.prototype.ValueTypeName="quaternion";zl.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Ci{constructor(t,e,i){super(t,e,i)}};Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=ml;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jf=class extends Ci{};Jf.prototype.ValueTypeName="vector";var $f=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],g=h[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return g}return null}}},f2=new $f,Kf=class{constructor(t){this.manager=t!==void 0?t:f2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vl=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Hl=class extends Vl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ru=new jt,Xm=new D,qm=new D,jf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xm),qm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qm),e.updateMatrixWorld(),Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qf=class extends jf{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gl=class extends Vl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Qf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dd="\\[\\]\\.:\\/",d2=new RegExp("["+dd+"]","g"),pd="[^"+dd+"]",p2="[^"+dd.replace("\\.","")+"]",m2=/((?:WC+[\/:])*)/.source.replace("WC",pd),g2=/(WCOD+)?/.source.replace("WCOD",p2),x2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),v2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),_2=new RegExp("^"+m2+g2+x2+v2+"$"),y2=["material","materials","bones","map"],td=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d2,"")}static parseTrackName(t){let e=_2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);y2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=td;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rT=new Float32Array(1);var Ym=new jt,qa=class{constructor(t,e,i=0,s=1/0){this.ray=new Do(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ym.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ym),this}intersectObject(t,e=!0,i=[]){return ed(t,this,i,e),i.sort(Zm),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ed(t[s],this,i,e);return i.sort(Zm),i}};function Zm(n,t){return n.distance-t.distance}function ed(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ed(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function _0({scene:n,camera:t,seed:e,inside:i,ground:s,water:r,clearLand:o,small:a,lakes:c,origin:h}){let{sin:l,cos:u,PI:f,hypot:d}=Math,g=f*2,x=new Ke;x.name="\u91CE\u751F\u52D5\u7269",n.add(x);let m=[],p=new Ye,w=new Ye,v=new jt,_=new Map;function C(Y,R,M=!1){let L=new zn({flatShading:!0,roughness:.95,transparent:!0,depthWrite:!M,opacity:M?.64:1,side:M?Ge:Zi}),G=new Oo(new Float32Array(R),1);Y.setAttribute("wildAlpha",G),L.onBeforeCompile=X=>{X.vertexShader=`attribute float wildAlpha; varying float wildOpacity;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 wildOpacity=wildAlpha;`),X.fragmentShader=`varying float wildOpacity;
`+X.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=wildOpacity;`)};let W=new bs(Y,L,R);return W.count=0,W.frustumCulled=!1,W.renderOrder=M?2:1,W.instanceMatrix.setUsage(l0),x.add(W),m.push(W),W}let T=C(new Qi(1,8,5),512),E=C(new Bo(1,2,6),256),I=C(new Qs(.91,1,22).rotateX(-f/2),40,!0),S=1;function b(Y,R,M,L,G,W,X,ut,tt=0,lt=0,Ut=0,it=1){let gt=Y.count++;p.position.set(M,L,G),p.rotation.set(tt,lt,Ut,"YXZ"),p.scale.set(W,X,ut),p.updateMatrix(),Y.setMatrixAt(gt,v.multiplyMatrices(w.matrix,p.matrix)),_.has(R)||_.set(R,new ft(R)),Y.setColorAt(gt,_.get(R)),Y.geometry.attributes.wildAlpha.setX(gt,it*S)}let P=2104867,U=16774361,V=16756521;function H(Y,R,M,L){for(let G of[-1,1])b(T,P,Y*G,R,M,L,L,L)}function N(Y,R){let M=Y?7357226:2647448,L=Y?3483434:1257036,G=Y?.08+.32*l(R*5)*Math.max(0,u(R*.8)):.56*l(R*17);b(T,M,0,0,0,.31,.32,.73),b(T,Y?13077585:16239206,0,-.1,.18,.285,.26,.52),b(T,Y?14661227:M,0,.16,.57,.25,.25,.31),b(E,V,0,.14,.9,.105,.18,.11,f/2),H(.212,.22,.68,.054);for(let W of[-1,1]){let X=u(G),ut=l(G);b(T,M,W*(.18+.42*X),.1+.42*ut,0,.56,.092,.36,0,0,W*G);let tt=G*.68-.14;b(T,L,W*(.18+.85*X+.43*u(tt)),.1+.85*ut+.43*l(tt),-.13,.64,.063,.29,0,.3*W,W*tt),b(T,L,.112*W,.015,-.77,.13,.065,.46,.04,-W*.18)}}function q(Y,R,M){if(Y){let L=.05*l(R*3);b(T,12693920,0,.13,0,.43,.35,.79),b(T,9192743,0,.25,.37,.37,.34,.42),b(T,U,0,.52,.44,.256,.105,.245),b(T,1072716,0,.73+L,.5,.295,.306,.32),b(T,V,0,.655+L,.88,.179,.071,.246),H(.264,.778+L,.6,.046);for(let G of[-1,1])b(T,5524808,G*.3,.25,-.12,.155,.2,.55,-.1),b(T,3694747,G*.417,.205,-.18,.042,.085,.245);b(E,P,0,.33,-.69,.22,.37,.13,-1.13),b(I,13235950,0,.048,-.56,.66+.07*l(R*3),1,1.29,0,0,0,.55)}else{let L=.29*l(R*11),G=M>.55?16750662:8838347;b(T,G,0,0,0,.23,.31,.75),b(T,2649210,0,.16,-.04,.18,.18,.58),b(E,G,L*.58,0,-.81,.19,.31,.37,f/2,-L),b(E,2253417,0,.35,-.09,.06,.17,.23,-.5),H(.153,.12,.45,.054);for(let W of[-1,1])b(T,G,W*.216,.025,.025,.15,.054,.26,0,-W*.73)}}function rt(Y,R,M,L){let G=Y?12744765:12820871,W=5255975,X=Y?.94:.42;b(T,G,0,X,0,.33,Y?.4:.415,Y?.74:.57),b(T,U,0,X+.07,Y?-.69:-.52,.143,.165,.157);let ut=Y?1.31-L*1.65:.5,tt=Y?X+.64*l(ut):.79,lt=Y?.49+.64*u(ut):.43;Y&&b(T,G,0,(tt+X)/2,(lt+.49)/2,.21,.49,.24,f/2-ut),b(T,G,0,tt,lt,.256,.268,.323),b(T,U,0,tt-.1,lt+.238,.17,.132,.193),b(T,P,0,tt-.067,lt+.403,.078,.061,.055),H(.224,tt+.044,lt+.12,.046);for(let Ut of[-1,1]){let it=Ut*(.22+.085*l(R*2+Ut)),gt=Y?.19:.37;if(b(T,G,Ut*.17,tt+gt+.13,lt-.065,.088,gt,.085,-.18,0,-it),Y||b(T,15840930,Ut*.17,tt+gt+.14,lt-.005,.047,.27,.029,-.18,0,-it),Y){b(E,W,Ut*.17,tt+.39,lt-.12,.059,.29,.055,-.31,0,-Ut*.32),b(E,W,Ut*.235,tt+.45,lt-.055,.037,.16,.038,.54,0,-Ut*.54);for(let At=0;At<3;At++)b(T,U,Ut*.301,X+.116,-.3+.22*At,.033,.04,.055)}for(let At of[-1,1]){let Dt=Y?Ut*At*.46*M:At*.24*M,yt=Y?.38:.155,te=At*(Y?.42:.285);b(T,G,Ut*.173,yt+.095,te+yt*l(Dt),Y?.073:.13,yt+.086,.096,-Dt),b(T,Y?W:U,Ut*.173,.07+.11*Math.abs(Dt),te+2*yt*l(Dt)+.032,.082,.065,.132)}}}let K=.6,ct={bird:[4,17,.083],eagle:[2,85,.19],fish:[4,10,.097],duck:[2,15,.125],deer:[2,14,.167],rabbit:[2,10,.116]},vt=[],Tt=new Set,Wt=new D,fe=e,Q=()=>(fe=fe*16807%2147483647)/2147483647;function ot(Y,R,M,L,G=1,W=0){vt.push({kind:Y,x:R,z:M,r:L,ratio:G,heading:W,phase:Q(),angle:Q()*g,time:Q()*16+Math.random()*12,luck:Math.random(),alpha:0,size:ct[Y][2]*(.86+Q()*.23)})}for(let Y=0;Y<33;Y+=1.65)for(let R=-6;R<27;R+=1.65){let M=Y+Q()*1.5,L=R+Q()*1.5;if(!i(M,L))continue;let G=s(M,L);Q()<.53&&ot("bird",M,L,.48+Q()*.48,.64),G>1.38&&Q()<.29&&ot("eagle",M,L,1.16+Q()*.82,.8),Q()<.73&&ot(Q()<.52?"deer":"rabbit",M,L,.16+Q()*.17,.68),Q()<.75&&ot("duck",M,L,.36+Q()*.3,.76),ot("fish",M+.23,L-.28,.22+Q()*.27,.66)}for(let[Y,R,M,L]of c)for(let G=0;G<3;G++)ot("duck",Y+M*(G-1)*.25,R+.13*G,.28,.76),ot("fish",Y+.15*G,R-L*.32,.28,.58);for(let Y=0;Y<3;Y++)ot("bird",h[0]+.2*Y-.6,h[1]-1.4,.7,.56);let Rt=fe;function mt(Y,R){let M=u(R)*Y.r,L=l(R)*Y.r*Y.ratio,G=u(Y.heading),W=l(Y.heading);return[Y.x+M*G-L*W,Y.z+L*G+M*W]}let zt=0,Ht=0,qt=0,be=!1;function se(){zt++,Ht=0}function ze(Y){for(fe=Rt;vt.at(-1)?.stream;)Tt.delete(vt.pop());for(let R of Y){let M=.32;for(let L=1;L<R.length;L++){let[G,W]=R[L-1],X=R[L][0]-G,ut=R[L][1]-W,tt=d(X,ut);for(;M<tt;M+=1.08)ot("fish",G+X*M/tt,W+ut*M/tt,.2,.22,Math.atan2(ut,X)),vt.at(-1).stream=!0;M-=tt}}se()}function z(Y){if(Y.checked===zt)return Y.ok;Y.checked=zt,Y.ok=!1;let R=Y.kind==="bird"||Y.kind==="eagle",M=Y.kind==="fish"||Y.kind==="duck",L=-1/0,G=1/0;for(let W=0;W<20;W++){let[X,ut]=mt(Y,g*W/20);if(!i(X,ut))return!1;let tt=r(X,ut,Y.kind==="duck"?.105:Y.kind==="fish"?.036:0);if(M){if(tt==null)return!1}else if(!R&&(tt!=null||!o(X,ut)))return!1;let lt=M?tt:s(X,ut);L=Math.max(L,lt),G=Math.min(G,lt)}return!R&&!M&&L-G>Y.r*.86?!1:(Y.y=L+(R?Y.kind==="eagle"?1.32:.96:0),Y.ok=!0)}let xn=Y=>Math.max(0,Math.min(1,Y));function re(Y){let R={};for(let M of Tt)M.wanted=!1;for(let M of vt){let L=ct[M.kind][1];Y<.08||L<=ne||(Wt.set(M.x,M.y??s(M.x,M.z),M.z).project(t),!(Math.abs(Wt.x)>1.23||Math.abs(Wt.y)>1.35||!z(M))&&(Wt.set(M.x,M.y,M.z).project(t),!(Math.abs(Wt.x)>1.18||Math.abs(Wt.y)>1.18)&&(M.score=d(Wt.x,Wt.y)+M.luck*.42-(Tt.has(M)?.15:0),(R[M.kind]??=[]).push(M))))}for(let[M,L]of Object.entries(R)){let G=a()?Math.ceil(ct[M][0]/2):ct[M][0];L.sort((W,X)=>W.score-X.score);for(let W of L.slice(0,G))W.wanted=!0,Tt.add(W)}}let ne=0;function Vt(Y,R){let{kind:M,phase:L,size:G}=Y,W=Y.time+=R,X=M==="deer",ut=X||M==="rabbit",tt=M==="bird"||M==="eagle",lt=tt?M==="bird"?1.12:.49:ut?X?.63:1.14:M==="duck"?.42:1.18,Ut=ut?xn(.5+l(W*.83)*1.65):1,it=ut&&!X?Math.max(0,l(W*9.3))*Ut:0,gt=L>.5?1:-1;Y.angle+=gt*R*lt*(ut&&!X?it*2:Ut);let[At,Dt]=mt(Y,Y.angle),[yt,te]=mt(Y,Y.angle+.01*gt),Gt=s(At,Dt),pe=0,F=0;if(tt)Gt=Y.y+.072*l(W*2.14),F=-gt*(.24+.063*l(W*1.9));else if(ut){if(!o(At,Dt)||r(At,Dt,0)!=null){Y.ok=!1,Y.wanted=!1;return}Gt+=it*.09*K,pe=-it*.2}else{let j=r(At,Dt,.01);if(j==null){Y.ok=!1,Y.wanted=!1;return}if(Gt=j,M==="fish"){let et=W%(8+L*4)/.72;et<1?(Gt+=K*.15*4*et*(1-et),pe=(et-.5)*1.62):Gt-=.008*K}}let _t=G*K;w.position.set(At,Gt,Dt),w.rotation.set(pe,Math.atan2(yt-At,te-Dt),F,"YXZ"),w.scale.setScalar(_t),w.updateMatrix(),S=Y.alpha,tt?N(M==="eagle",W):ut?rt(X,W,X?Ut*l(W*6):it,(1-Ut)*(.9+.09*l(W*4))):q(M==="duck",W,L)}function Ee(Y,R,M,L,G){if(!L||M<.02){x.visible=!1;for(let lt of Tt)lt.alpha=0;Tt.clear(),Ht=0;let tt=be;return be=!1,tt}if(G||(qt+=Y,qt<1/(a()?15:24)))return!1;let W=Math.min(qt,.12);if(qt=0,ne=R,Ht-=W,Ht<=0&&(re(M),Ht=.42),!Tt.size&&!be)return!1;for(let tt of m)tt.count=0;let X={},ut=a();for(let tt of Tt){let lt=ct[tt.kind][1],Ut=tt.wanted&&tt.ok?xn((lt-R)/2)*xn(M*3):0;if(tt.alpha+=Math.sign(Ut-tt.alpha)*Math.min(W*2,Math.abs(Ut-tt.alpha)),tt.alpha<=0){Tt.delete(tt);continue}let it=ut?Math.ceil(ct[tt.kind][0]/2):ct[tt.kind][0];(X[tt.kind]??0)>=it||(X[tt.kind]=(X[tt.kind]||0)+1,Vt(tt,W))}for(let tt of m)tt.visible=tt.count>0,tt.visible&&(tt.instanceMatrix.needsUpdate=!0,tt.instanceColor.needsUpdate=!0,tt.geometry.attributes.wildAlpha.needsUpdate=!0);return x.visible=be=Tt.size>0,!0}return{update:Ee,streams:ze,invalidate:se}}var M2="national-park",b2="\u570B\u5BB6\u516C\u5712",w2="mountain.landscape.local",gd=18,y0=(n,t)=>Math.hypot(n-16,t-10)+gd-M0(Math.atan2(t-10,n-16)),jn=Se.smoothstep;function M0(n){let t=16.28+1.04*Math.sin(5*n+.72)+.77*Math.cos(8*n-1.1)+.51*Math.sin(13*n)+.31*Math.sin(23*n+.3)+.17*Math.cos(39*n),e=Math.exp(-(((n-1.52)/.41)**4));return Math.min(17.96,Math.max(t,17.46*Math.exp(-(((n-2.01)/.18)**4)),e*(17.82+.1*Math.sin(15*n))))}function Ri(n,t){let e=Math.floor(n),i=Math.floor(t),s=jn(n-e,0,1),r=jn(t-i,0,1);function o(a,c){let h=Math.imul(a,374761393)+Math.imul(c,668265263);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/2147483648-1}return(1-r)*((1-s)*o(e,i)+s*o(e+1,i))+r*((1-s)*o(e,i+1)+s*o(e+1,i+1))}var Go=[[15,16,2.36,1.41,.365],[10,9,1.38,.88,.82],[25.6,15.4,1.76,1.03,.54]];function b0(n){return 1+.105*Math.sin(3*n+.7)+.071*Math.cos(5*n)+.027*Math.sin(9*n)}function Wo(n,t,e){let i=(n-e[0])/e[2],s=(t-e[1])/e[3];return Math.hypot(i,s)/b0(Math.atan2(s,i))}function S2(n,t){return Math.min(...Go.map(e=>Wo(n,t,e)))}function Yl(n,t=!1){let e=n<16,i=e?(n-9)/7:(n-16)/9,s=e?10+5*i+Math.sin(i*Math.PI*2)*.88:15-6*i+1.24*Math.sin(i*Math.PI*3),r=e?.82-.455*i:.365-.267*i;for(let o of Go)Math.abs(n-o[1])>o[3]*1.75||(r=Se.lerp(o[4],r,jn(Wo(s,n,o),1.04,1.42)));return[s,r,t?.148+.045*Math.cos(n*2.4):.31+.038*Math.cos(n*2.4)+.024*Math.sin(n*1.3)]}function w0(n,[t,e],i){let s=n&&Array.from({length:Math.round((e-t)*30)+1},(o,a)=>{let c=t+a/30;return[n(c)[0],c]});function r(o,a,c=0){let h=i(o,a,c);if(h>0||!s||a<t-.4-c||a>e+.4+c)return h;if(Math.abs(o-n(a)[0])>2.4+c*4)return-1;let l=Math.max(1,Math.floor((a-t-.4-c)*30)),u=Math.min(s.length-1,Math.ceil((a-t+.4+c)*30)),f=1/0,d=a;for(let m=l;m<=u;m++){let p=s[m-1],w=s[m],v=w[0]-p[0],_=w[1]-p[1],C=Math.min(1,Math.max(0,((o-p[0])*v+(a-p[1])*_)/(v*v+_*_))),T=(o-p[0]-C*v)**2+(a-p[1]-C*_)**2;T<f&&(f=T,d=p[1]+C*_)}let[,g,x]=n(d);return f<(x+c)**2?g:-1}return{waterLevel:r,streamAxis:s}}var{waterLevel:T2,streamAxis:E2}=w0(Yl,[9,25],(n,t,e)=>{for(let i of Go)if(Wo(n,t,i)<1+e/i[3])return i[4];return-1});function S0(n,t,e){if(t>=9&&t<=25){let[i,s,r]=Yl(t,!0),o=Math.abs(n-i);e=Se.lerp(s-.065,e,jn(o,r*.81,r+1.02)),o<r+.25&&(e=Se.lerp(s-.058+.135*jn(o,r*.58,r+.19),e,jn(o,r+.03,r+.25)))}for(let i of Go){let s=Wo(n,t,i);if(s<1.68){let r=i[4]+.095;e=s<=1.18?i[4]+.095*Math.tanh((s-1)*9):Se.lerp(r,e,jn(s,1.18,1.68))}}if(t>9&&t<25){let[i,s,r]=Yl(t,!0),o=Math.abs(n-i);e=Se.lerp(s-.065,e,jn(o,r*.83,r+.32));for(let a of Go)Wo(n,t,a)<.96&&(e=Math.min(e,a[4]-.027))}return e}function T0(n,t){return Math.exp(-(((n-23)/4.4)**4+((t-11.1)/2.7)**4))}function A2(n,t){let e=n+.49*Ri(n*.58,t*.58)+.2*Ri(n*1.2,t*1.2),i=t+.7*Ri(n*.39+8,t*.39)+.17*Ri(n*1.8,t*1.8);function s(p,w,v,_,C=0,T=1){let E=e-p,I=i-w;return Math.exp(-(((E/v)**2+((I-E*C)/_)**2)**T))}let r=1-jn(t,9,20),o=Math.hypot((e-8.2)/4.6,(i-4)/3.8),c=2.2*Math.exp(-(((o-1)/.36)**2))*(1-.82*jn(i,4.6,8.4)*s(8,7.8,2.1,4))+.66*s(5.3,2,1.7,2.5)+.68*s(10,1,2.6,1.45,.34),h=2.16*s(16,3.8,5.4,2.2,.54)+1.14*s(15.2,3.1,1.35,1.3)+.97*s(18,5,1.1,1.3),l=2.1*s(24,2.5,4.8,2.2,-.43)+1.05*s(26,1.8,1.75,2.1)+1.85*s(28.2,6.5,2,2.3,-.15,1.65),u=2.05*s(6,11.8,2.6,1.4,.42)+1.63*s(3.2,10.7,1.28,1.12)+1.48*s(5.9,13.7,1.5,1.08,.25)+1.06*s(7.7,10.7,2.3,1.3,-.4)+1.9*s(14.7,9.4,3.2,1.35,-.35)+1.5*s(30,13,1.7,3),f=Math.hypot(c,h,l,u),d=.16+r*(.56+.18*Ri(n*.25,t*.3))+.42*s(16,-2,10,3)+f,g=T0(n,t);d=d*(1-g)+(1.55+.11*Math.sin(n*1.2+t*.53)+.12*Ri(n*.6,t*.6))*g,d+=.66*s(9.4,17.7,2.65,1.55,-.22)+.65*s(23.7,18.8,3.2,1.35,-.4),d*=1-.58*s(11.2,12,1.18,5,-.85);let x=.22*Ri(n*1.18,t*1.18)+.1*Ri(n*2.2,t*2.2)+.046*Ri(n*4.1,t*4.1);return d+=x*(.15+f*.38)+.06*Ri(n*.8,t*.8),d=Math.max(d,.15+.42*Math.exp(-(((t-15)/3.1)**2))),d=S0(n,t,d),d=Se.lerp(.17,d,jn(Math.max(Math.abs(n-15.95)/2.13,Math.abs(t-22.49)/.59),1,1.55)),.08+jn(gd-y0(n,t),.45,1.95)*(Math.max(.085,Math.min(4.25,d))-.08)}var C2=[["\u4E03\u661F\u5C71\u4E3B\u5CF0",15.2,3.1,11],["\u4E03\u661F\u5C71\u6771\u5CF0",18,5,9],["\u5927\u5C6F\u5C71\u4E3B\u5CF0",6,11.8,11],["\u5927\u5C6F\u5C71\u897F\u5CF0",3.2,10.7,9],["\u5927\u5C6F\u5C71\u5357\u5CF0",5.9,13.7,9],["\u5C0F\u89C0\u97F3\u5C71",8.3,.5,14],["\u64CE\u5929\u5D17",23,11,12],["\u5C0F\u6CB9\u5751",14.4,4.65,8],["\u7AF9\u5B50\u5C71",26,1.8,12],["\u6620\u5929\u6E56",15,16,10],["\u96F2\u8C37\u6C60",10,9,8],["\u6771\u5DBA\u6E56",25.6,15.4,10],["\u9752\u6EAA",12.4,20.5,10],["\u5E73\u539F\u767B\u5C71\u53E3",16,22,9]],R2=[{k:"center",pts:[[16,22.49]],r:.83,cost:0},{k:"parking",pts:[[14.6,22.49]],r:.94,cost:0},{k:"bus",pts:[[17.23,22.49]],r:.79,cost:0}],I2=[16,22],P2=[[16,22],[16.5,21.5],[16.4,21],[17,20.4],[17.2,19.9],[17.8,19.6],[18,19]],k2=[[14.72,22.5],[14.72,23.31],[17.3,23.31],[18.14,23.58],[18.8,24.25],[19.03,25.5],[19.22,27.19]],L2=[[[18,19],[18.7,18.1],[18.65,17],[18.1,16.2],[18.5,15.2],[17.7,14.65],[16.8,14.2],[15.2,14],[13.8,14.4],[13.4,13.3],[13.1,12]],[[13.1,12],[14.3,12.2],[15.1,11.1],[15.4,10.3],[14.7,9.4],[15.6,8.7],[16.7,8.5],[17.9,9.4],[19,11],[18.6,12.4],[17.7,14.65]],[[18.5,15.2],[19.8,15.4],[20.9,16.3],[22.7,16.1],[24.6,17],[26,17.3],[27.8,16.5],[28.3,15],[27.5,14],[25.6,13.65],[24,14],[22.7,13.5],[21.4,14],[20.9,16.3]],[[16.5,21.5],[17.6,21.5],[19.1,20.8],[20.7,21.5],[22.6,20.6],[23.7,18.8],[24.6,17]],[[23.7,18.8],[25.4,19.1],[26.8,18.6],[27.8,16.5]],[[23,11],[24,12.1],[24,14]],[[19,11],[20.5,10.1],[22,10.5],[23,11],[24.7,10.6],[26.4,11.3],[28.8,11.4],[29.3,12.7],[27.5,14]],[[28.8,11.4],[29.3,10.2],[28.7,8.8],[28.2,6.5],[27,6.3],[25.9,6.9],[24.2,6.7],[22.3,7.6],[22,10.5]],[[16.7,8.5],[17.8,7],[18,5],[19.1,5.5],[20.3,6.8],[22.3,7.6]],[[24.2,6.7],[25.6,5],[24.8,3.8],[25.5,3.1],[26,1.8],[24,1.1],[21.3,2.2],[20.6,3.8],[19.1,5.5]],[[18,5],[17.2,3.8],[15.2,3.1],[14.4,4.65],[13.8,6.4],[12.1,7.1],[11.7,8.8],[12.4,10.2],[13.1,12]],[[21.3,2.2],[20,1.1],[18.5,1.6],[16.6,.7],[14.3,.5],[13.1,-.8],[11.7,.1],[10,1],[8.3,.5],[7,2],[5.3,2],[4.9,4.1],[5.5,6.2],[6.9,7.9],[8.2,7.2],[10,7.4],[12.1,7.1]],[[15.2,3.1],[13.4,2.5],[11.2,3.4],[10,5.8],[10,7.4]],[[10,1],[8.4,2.5],[7.3,4.55],[5.5,6.2]],[[13.1,12],[12.1,12]],[[12.1,12],[11.1,10.6],[9.7,10.4],[8,9.3],[6.9,7.9]],[[5.5,6.2],[3.6,6.9],[2.8,8.7],[3.2,10.7],[4.5,11.5],[6,11.8],[7.7,10.7],[8,9.3]],[[6,11.8],[6.6,12.7],[5.9,13.7],[6.7,14.5],[8.6,15.2],[10.5,14.8],[12.1,12]],[[3.2,10.7],[2.7,12.1],[3.7,14.1],[4.9,16.1],[5.9,17.4],[7.1,17.9],[8.6,15.2]],[[7.1,17.9],[8.3,19.6],[9.9,21]],[[9.9,21],[11.3,21]],[[11.3,21],[12.3,21.2],[13.5,22],[14.1,21.3],[15.1,20.9]],[[8.6,15.2],[9.4,16.5],[10.8,17.2],[11.4,18.4],[9.9,21]],[[14.3,.5],[14.7,-1.5],[16.6,-3.2],[18.7,-2.9],[20.6,-1.9],[20,1.1]]],D2=[["hut",18.5,15.2],["shop",23,11],["lodge",22.7,16.1],["hut",26,17.3],["tap",24.7,10.6],["hut",12.4,10.2],["lodge",9.7,10.4],["tap",10,7.4],["shop",9.9,21],["hut",7.1,17.9],["tap",6.7,14.5],["lodge",16.6,.7],["hut",19.1,5.5],["hut",20.7,21.5],["tap",18.7,18.1],["hut",10.8,17.2],["hut",3.6,6.9],["lodge",25.9,6.9],["tap",13.8,6.4],["hut",28.8,11.4],["tap",17.8,7],["shop",19,11]],U2=[["hut",[17.7,20.3]],["tap",[16.6,20.2]],["shop",[14.6,20.6]],["lodge",[17.3,18.1]]],N2=[[16,22],[15.5,21.5],[15.1,20.9],[15.3,20.4],[15.1,19.9],[15.6,19.4],[16,18.7],[16.7,18.2]],Qn={id:M2,name:b2,saveKey:w2,radius:gd,distance:y0,smooth:jn,coast:M0,noise:Ri,lakes:Go,shore:b0,basin:Wo,lake:S2,stream:Yl,streamAxis:E2,waterSystem:w0,waterLevel:T2,channels:S0,field:T0,height:A2,spots:C2,campus:R2,origin:I2,demo:P2,entranceDrive:k2,showcaseRoutes:L2,bases:D2,sites:U2,easyPath:N2};var{smooth:Or,noise:li}=Qn,F2="coastal-range",O2="\u6D77\u5CB8\u5C71\u8108",B2="mountain.coastal-range.local",xd=18,C0=17.85,R0=14.9,I0=(n,t)=>xd*Math.hypot((n-16)/C0,(t-10)/R0),z2=n=>1/Math.hypot(Math.cos(n)/C0,Math.sin(n)/R0),P0=.197,V2=[[26,10,6.5,12,P0]],E0=[[18,-8],[19.4,-3.5],[21.5,-1.6],[20.5,-.4],[21.1,.7],[24.6,1.85],[24.8,2.3],[21.3,2.65],[19.65,3.65],[19.4,4.55],[20.4,5.55],[22.7,6.3],[22.3,6.95],[23.1,7.5],[26.1,8.55],[25.9,9.05],[22.2,9.25],[20.1,10.15],[19.5,11.35],[20,12.4],[22.3,13.3],[24.6,13.9],[23.7,14.55],[21.35,15.1],[20.55,16.25],[20.7,17.5],[22,18.55],[21.35,19.3],[20.95,20.5],[21.45,22.3],[20.4,25],[20,28]],Fr=([n,t])=>[n-.73*(1-Or(t,14,17)),t],H2=E0.map(Fr).slice(1).map(([n,t],e)=>{let[i,s]=Fr(E0[e]),r=n-i,o=t-s;return{x:i,z:s,dx:r,dz:o,v:t,len:r*r+o*o}});function Br(n,t){if(n<16)return 18-n;let e=1/0,i=!1;for(let s of H2){let r=n-s.x,o=t-s.z;if(o>=0&&t<s.v&&(i=r*s.dz<o*s.dx),o<0&&o*o>e||t>s.v&&(t-s.v)**2>e)continue;let a=Math.max(0,Math.min(1,(r*s.dx+o*s.dz)/s.len));e=Math.min(e,(r-a*s.dx)**2+(o-a*s.dz)**2)}return(i?1:-1)*Math.sqrt(e)+.17*li(n*2,t*2)+.056*li(n*5,t*5)}var G2=(n,t)=>1+Br(n,t),W2=(n,t,e=0)=>Br(n,t)<e?P0:-1;function X2(n,t){if(Br(...n)<=0)return n;if(!(Br(...n)>t+.25))for(let e=.035;e<=t+.075;e+=.035)for(let i=0;i<24;i++){let s=i*Math.PI/12,r=[n[0]+e*Math.cos(s),n[1]+e*Math.sin(s)];if(Br(...r)<0)return r}}var ci=n=>Math.exp(-n*n),q2=n=>10.1-.32*(n-9)+1.18*Math.sin(n*.54)+.57*Math.cos(n*1.02),k0=(n,t)=>Or(t,13.15,16.8)*(1-Or(Math.abs(n-16),3.45,5.7));function Y2(n,t){let e=Or(xd-I0(n,t),.4,1.95);if(!e)return .08;let i=Br(n,t);if(i<=0)return .08+.012*e;let s=n+.63*li(n*.56,t*.52)+.17*li(n*1.45,t*1.45),r=t+.55*li(n*.41+4,t*.43)+.18*li(n*1.26,t*1.4),o=s-q2(r),a=ci(o/2.65)*(1.32+1.14*ci((r-2)/2.25)+1.43*ci((r-9)/2.15)+1.15*ci((r-15.2)/2.1)+.24*Math.cos(r*2.1)),c=ci((o+5.8)/2.2)*(1.38+.51*Math.sin(r*1.24)+.3*Math.cos(r*.4)),h=ci((o-5.5)/2.15)*(1.18+.48*Math.cos(r*1.27)),l=(p,w,v)=>ci((r-p-(s-w)*.36)/v)*ci((s-w)/6.4),u=1.27*l(-.65,17,1.24)+1.26*l(5.5,17,1.45)+1.2*l(11.3,16,1.3)+.86*l(16,12,1.45),f=.17*li(n*1.4,t*.88)+.08*li(n*2.8,t*2.5)+.046*li(n*5,t*4),d=.28+Math.hypot(a,c,h,u)+.42*ci(o/7)+f+.15*li(n*.49,t*.44),x=(ci((t-2)/.95)+ci((t-8.6)/1.25)+ci((t-13.9)/.95))*(.48+.13*Math.cos((n*.35-t)*11)+.12*li(n*2,t*2)),m=.245+Or(i,.08,.7)*x+Or(i,.25,4.15)*d*(1-k0(n,t));return .08+e*(Math.min(3.86,m)-.08)}var Xo=([n,t])=>[n,Math.round((t-2.6)*100)/100],Z2=Xo(Qn.origin),J2=Qn.campus.map(n=>({...n,pts:n.pts.map(Xo)})),$2=Qn.entranceDrive.slice(0,-1).map(Xo).concat([[19.18,24.42]]),K2=Qn.demo.map(Xo),j2=Qn.easyPath.map(Xo),Q2=Qn.sites.map(([n,t])=>[n,n==="lodge"?[14.3,17]:Xo(t)]),tw=[["\u6D77\u7063\u5E73\u539F",16,21.7,10],["\u6F6E\u97F3\u7063",21.7,16.7,9],["\u9577\u9F3B\u5CAC",24.52,8.7,8],["\u9752\u810A\u4E3B\u5CF0",9.2,9,11],["\u96D9\u5CA9\u89D2",22.87,2.12,8],["\u5357\u7A1C\u5C71",9.4,15.2,10],["\u5317\u671B\u5CF0",13.1,2,10],["\u5C64\u5CA9\u5CAC",22.57,14,8],["\u78A7\u6D6A\u7063",20.3,4.25,8],["\u897F\u5DBA",4,9.7,9],["\u6D77\u98A8\u978D\u90E8",14.8,12.7,9],["\u85CD\u7063",20.7,11.3,8]],ew=[[18,16.4],[19.6,16.4],[20,15.3],[20.9,14.7],[22.9,14],[21.8,13.6],[19.4,12.7],[18.95,11.3],[19.6,9.8],[22,8.85],[24.5,8.72],[22.7,7.85],[21.65,7.1],[21.9,6.5],[19.9,5.95],[18.85,4.5],[19.25,3.25],[21.15,2.25],[23,2.06]],A0=[[16.7,15.6],[14.4,15],[12,15.7],[9.4,15.2],[9.1,13.3],[9.6,11.6],[9.2,9],[10.5,7.3],[11.6,5.6],[13.1,2],[15.8,1.5],[18.5,1.9],[21.15,2.25]],nw=[ew.map(Fr),A0.slice(0,-1).concat([Fr(A0.at(-1))]),[[18,16.4],[17.4,15.8],[16.7,15.6]],[[9.6,11.6],[12,11.7],[14.8,12.7],[16.9,12.1],Fr([18.95,11.3])],[[11.6,5.6],[14.4,5.3],[16.2,6.5],Fr([19.6,9.8])],[[9.4,15.2],[6.5,14],[4,9.7],[6,7.5],[10.5,7.3]]],iw=[["hut",19.6,16.4],["shop",20.9,14.7],["tap",18.95,11.3],["hut",22,8.85],["toilet",18.85,4.5],["lodge",14.4,15],["hut",9.6,11.6],["tap",11.6,5.6]].map(([n,t,e])=>[n,...t>18?Fr([t,e]):[t,e]]),L0={id:F2,name:O2,saveKey:B2,radius:xd,distance:I0,coast:z2,smooth:Or,noise:li,lakes:V2,lake:G2,bank:Br,waterLevel:W2,lakeJoin:X2,field:k0,height:Y2,spots:tw,campus:J2,origin:Z2,demo:K2,entranceDrive:$2,sites:Q2,easyPath:j2,showcaseRoutes:nw,bases:iw,sea:!0,showcaseView:[16,.4,10],gardens:[[14,18],[17,18.5],[19.5,16],[17.6,11.8],[16,5],[9,13]],intro:"\u5F9E\u5C71\u8173\u5E73\u539F\u51FA\u767C\uFF0C\u6CBF\u8457\u6D77\u7063\u8207\u5CAC\u89D2\u8D70\u4E0A\u5C71\u7A1C\u3002",summary:"\u4E32\u9023\u4E09\u5EA7\u5CA9\u5CAC\u3001\u6D77\u7063\u548C\u9752\u810A\u4E3B\u5CF0\u7684\u5C71\u6D77\u6B65\u9053"};var{smooth:Vn,noise:Ii}=Qn,sw="lake-view",rw="\u6E56\u5149\u5C71\u8272",ow="mountain.lake-view.local",_d=18,tr=.35,U0=(n,t)=>Math.max(Math.abs(n-16),Math.abs(t-10)),aw=n=>_d/Math.max(Math.abs(Math.cos(n)),Math.abs(Math.sin(n))),Yo=[[16,10,10.65,9.45,tr]],Pi=[[13.2,10.8,3.8,2.95],[21.3,8.65,1.6,1.32]];function N0(n){let t=n-Math.PI/2;return 1+(.07*Math.sin(3*t)+.045*Math.sin(5*t)+.025*Math.sin(9*t)+.012*Math.sin(14*t))*(.18+.82*Vn(1-Math.cos(t),.08,.4))}function F0(n,t){if(t===Yo[0])return N0(n);let e=t===Pi[0]?.7:2.1;return 1+.084*Math.sin(3*n+e)+.057*Math.sin(5*n-1)+.023*Math.cos(8*n)}function $a(n,t,e=0){let i=F0(t,n);return[n[0]+(n[2]*i+e)*Math.cos(t),n[1]+(n[3]*i+e)*Math.sin(t)]}function qo(n,t,e){let i=(n-e[0])/e[2],s=(t-e[1])/e[3];return(Math.hypot(i,s)-F0(Math.atan2(s,i),e))*Math.min(e[2],e[3])}function Ka(n,t){return Math.max(qo(n,t,Yo[0]),-qo(n,t,Pi[0]),-qo(n,t,Pi[1]))}var cw=(n,t)=>1+Ka(n,t)*.85,Za=[-5.6,2.2];function yd(n){let t=Vn(n,-5.6,.1);return[19.3+.64*Math.sin(1.18*n)+.28*Math.cos(2.1*n),tr+1.37*(1-t),.32+.04*Math.sin(n*2)+.025*Math.cos(n*3.2)]}var{waterLevel:lw,streamAxis:hw}=Qn.waterSystem(yd,Za,(n,t,e)=>Ka(n,t)<e?tr:-1);function uw(n,t){let e=Ka(...n);if(e>t+.075)return;if(e<=0)return n;let i;for(let s of[Yo[0],...Pi]){let r=Math.atan2((n[1]-s[1])/s[3],(n[0]-s[0])/s[2]),o=$a(s,r,s===Yo[0]?-.035:.035),a=Math.hypot(o[0]-n[0],o[1]-n[1]);(!i||a<i.gap)&&(i={q:o,gap:a})}return i.q}var O0=[[11.2,11.15,.98,.77,.85],[13.1,9.85,1.37,.84,.89],[15.05,11.3,1.09,.76,.78]],B0=[[2,3.1,2.7,2.6,4.1],[6,-2.3,3.45,3.2,2.4],[11.3,-3.8,2.95,2.65,2.35],[16.1,-3.3,3.82,3.45,2.35],[22,-2,3.05,2.7,2.55],[28.5,-2.8,3.66,3.1,2.9],[30,4.2,2.75,2.45,3.7],[30.4,10.5,3.4,2.22,3.32],[29.2,16.4,2.96,2.42,3.4],[26.9,21.7,2.32,2.7,2.7],[29.3,24.4,1.52,2.1,1.85],[23.5,24.6,1.37,1.9,2.6],[2.25,10.4,3.62,2.4,4.2],[2.8,16.5,2.72,2.9,2.8],[5.75,20.15,2.45,2.55,3.22],[2,24,1.71,2.1,2.4],[9,24.7,1.32,2,2.2]];function vd(n,t,[e,i,s,r,o]){return s*Math.exp(-(((n-e)/r)**2+((t-i)/o)**2))}var z0=(n,t)=>Vn(t,18.8,20)*(1-Vn(Math.abs(n-16),5.3,9));function fw(n,t){let e=Ka(n,t);if(e<0)return tr-.22*Math.tanh(-e*1.7);let i=.106*Math.tanh(e*4.1);if(qo(n,t,Pi[0])<=0){let x=0;for(let m of O0)x+=vd(n,t,m);return tr+i+Vn(e,.21,.83)*(.07+x*(1+.012*Ii(n*3,t*3)))}if(qo(n,t,Pi[1])<=0)return tr+i+Vn(e,.16,.9)*(.12+.22*Ii(n*.73,t*.68)+.25*vd(n,t,[21.4,8.6,1,.85,.74]));let s=n+.48*Ii(n*.59,t*.53)+.17*Ii(n*1.43,t*1.5),r=t+.54*Ii(n*.43+3,t*.52)+.14*Ii(n*1.76,t*1.23),o=0;for(let x of B0)o+=vd(s,r,x)**2;let a=Math.sqrt(o),c=.18*Ii(n*1.13,t*1.21)+.09*Ii(n*2.4,t*2.4)+.055*Ii(n*4.2,t*4.2),h=.22+.45*Vn(e,1,4)+a*(.97+c*.39)+c*.5+.18*Ii(n*.44,t*.46),l=z0(n,t),u=tr+i+Vn(e,.55,2.65)*Math.max(0,h)*(1-l),f=(1-Vn(Math.abs(n-16),5.1,6.1))*Vn(e,.12,.46),d=tr+.106,g=u+(d-u)*f*Vn(t,19.7,20);if(t>=Za[0]-1.4&&t<=Za[1]){let[x,m,p]=yd(Math.max(Za[0],t)),w=Math.hypot(n-x,Math.max(0,Za[0]-t));g=Math.min(g,m+.09+Vn(w,p,1.6)*4)}return .08+Vn(_d-U0(n,t),.45,1.95)*(Math.min(4.25,g)-.08)}var Md=[16,21.35],dw=[{k:"center",pts:[[16,21.84]],r:.83,cost:0},{k:"parking",pts:[[14.6,21.84]],r:.94,cost:0},{k:"bus",pts:[[17.23,21.84]],r:.79,cost:0}],pw=[[14.72,21.85],[14.72,22.66],[17.3,22.66],[18.14,22.93],[18.8,23.6],[19.03,24.82],[19.2,25.6],[19.22,27.19]],Ue=Array.from({length:96},(n,t)=>$a(Yo[0],Math.PI/2+t*Math.PI/48,.52)),mw=[Md,[16,20.73],Ue[0],...Ue.slice(1,8)],gw=[Md,[16.7,20.83],[17.55,20.25],...Ue.slice(86,93).reverse()],xw=[["hut",[15,20.6]],["tap",[16.4,20.1]],["shop",[18.4,20.4]],["lodge",[20.1,19.7]]],Ja=$a(Pi[0],Math.PI/2,-.36),D0=$a(Pi[0],0,-.36),Zl=$a(Pi[1],Math.PI,-.31),V0=[Ue.slice(7,87),[Ue[92],Ue[93],Ue[94],Ue[95],Ue[0]],[Ue[4],Ja],[Ja,[13.5,12.35],[13.1,9.85],[11.2,11.15],[12,12.4],Ja],[[13.1,9.85],[14.1,10.5],[15.05,11.3],D0],[D0,Zl],[Zl,[21.2,9.1],[22,8.6],[21.3,8.15],Zl]];for(let[n,t]of[[15,14],[24,12],[36,1],[48,3],[59,5],[72,7],[82,8]]){let[e,i]=Ue[n],[s,r]=B0[t];V0.push([Ue[n],[(e+s)/2+.4,n===24?8.8:(i+r)/2],[s,r]])}var vw=[["tap",...Ue[12]],["hut",...Ue[19]],["shop",...Ue[32]],["lodge",...Ue[47]],["tap",...Ue[60]],["hut",...Ue[70]],["toilet",...Ue[82]],["hut",...Ja]],_w=[["\u6E56\u7554\u5E73\u539F",16.2,23.95,11],["\u93E1\u6708\u6E56",17.65,14.9,27],["\u4E09\u5CF0\u5CF6",13.2,12.55,11],["\u7FE0\u87BA\u5CF6",21.3,9.59,6.8],["\u96F2\u8C37\u6EAA",18.8,-2.4,8],["\u5317\u5C4F\u5C71",16.1,-3.3,13],["\u96F2\u9580\u897F\u5DBA",2.25,10.4,11],["\u671B\u6E56\u6771\u5CF0",30.4,10.5,12],["\u843D\u971E\u5DBA",5.75,20.15,10],["\u6668\u5149\u5C71",26.9,21.7,10],["\u4E09\u5CF0\u897F\u4E18",11.2,11.15,7],["\u4E09\u5CF0\u4E3B\u4E18",13.1,9.85,7],["\u4E09\u5CF0\u6771\u4E18",15.05,11.3,7]],H0={id:sw,name:rw,saveKey:ow,radius:_d,distance:U0,smooth:Vn,coast:aw,noise:Ii,lakes:Yo,shore:N0,lake:cw,waterLevel:lw,bank:Ka,lakeJoin:uw,stream:yd,streamAxis:hw,field:z0,height:fw,spots:_w,campus:dw,origin:Md,demo:mw,entranceDrive:pw,showcaseRoutes:V0,bases:vw,sites:xw,easyPath:gw,islands:Pi,peaks:O0,grove:(n,t)=>qo(n,t,Pi[1])<-.33,showcaseView:[16,.4,11.8],gardens:[Ue[4],Ue[16],Ue[36],Ue[64],Ue[81],Ja,Zl,[15,20.5],[18,20]],summary:"\u74B0\u6E56\u6B65\u9053\u8207\u96D9\u6A4B\u4E32\u9023\u4E09\u5CF0\u5CF6\u3001\u7FE0\u87BA\u5CF6",intro:"\u5F9E\u6E56\u7554\u5E73\u539F\u51FA\u767C\uFF0C\u4E32\u9023\u96D9\u5CF6\u8207\u7FA4\u5CF0\u3002"};function yw(n){let[t,e]=n.campus.find(r=>r.k==="center").pts[0],i=n.height(t,e);function s(r,o){let a=Math.hypot(Math.max(0,Math.abs(r-t)-3.6),Math.max(0,Math.abs(o-e)-3.3));if(a>=1.2)return 0;let h=n.smooth(n.radius-n.distance(r,o),.45,1.95)*(1-n.smooth(a,0,1.2));if(n.waterLevel(r,o,.8)>0){if(n.waterLevel(r,o,.25)>0)return 0;let l=.25,u=.8;for(let f=0;f<6;f++){let d=(l+u)/2;n.waterLevel(r,o,d)>0?u=d:l=d}h*=n.smooth(l,.25,.8)}return h}return{...n,height(r,o){let a=s(r,o);return a===1?i:i*a+n.height(r,o)*(1-a)}}}var Jl=[Qn,H0,L0].map(yw);var k=n=>document.getElementById(n),nt=D,It=Jl.find(n=>n.id===new URLSearchParams(window.location.search).get("map"))||Jl[0],{radius:Bi,distance:ei,smooth:ue,coast:Mw,noise:hi,lakes:cr,shore:_T,basin:ag,lake:Eh,stream:cg,streamAxis:lr,waterLevel:Dn,channels:yT,field:lg,height:bw,spots:Nd,campus:Fd,origin:Fe,demo:ww,entranceDrive:Wr,showcaseRoutes:Sw,bases:Tw,sites:Ew,easyPath:Aw}=It,eh=k("parkMap");for(let n of Jl)eh.add(new Option(n.name,n.id));eh.value=It.id;eh.onchange=()=>{let n=new URL(window.location.href);n.searchParams.set("map",eh.value),window.location.assign(n)};k("mapName").textContent=It.name;It.intro&&(document.querySelector(".coverCopy p").textContent=It.intro,k("difficulty").querySelector('[value="showcase"]').textContent=It.sea?"\u5C55\u793A \xB7 \u5C71\u6D77\u7A1C\u7DDA":"\u5C55\u793A \xB7 \u74B0\u6E56\u96D9\u5CF6");var Ve=new Cl,Ze=new No(-20,20,15,-15,.1,200),ni=new El({antialias:!0,alpha:!0}),qe=ni.domElement;document.querySelector("main").append(qe);ni.setPixelRatio(Math.min(devicePixelRatio,1.6));var Kl=new Hl(16775660,10398655,1.52);Ve.add(Kl);var Gn=new Gl(16773589,2.36);Gn.position.set(-34,29,16);Ve.add(Gn);var at=10,tn=36*at,gc=36*at,Je=new $s(36,36,tn,gc).rotateX(-Math.PI/2).translate(16,0,10),Ct=Je.attributes.position,hg=[],G0=83,Ae=()=>(G0=G0*16807%2147483647)/2147483647;for(let n=0;n<Ct.count;n++)Ct.setY(n,bw(Ct.getX(n),Ct.getZ(n)));var Ah=n=>Math.hypot(Ct.getY(n+1)-Ct.getY(n-1),Ct.getY(n+tn+1)-Ct.getY(n-tn-1))*at*.5;for(let n=0;n<Ct.count;n++){let t=Ct.getX(n),e=Ct.getZ(n),i=Ct.getY(n),s=Ah(n)||0,r=hi(t*.7,e*.7)+.32*hi(t*2,e*2),o=lg(t,e),a=new ft(10667881).lerp(new ft(3769687),ue(i+r*.5,.25,1.2));a.lerp(new ft(13357419),Math.max(o,ue(i+r*.32,1.7,2.9))),a.lerp(new ft(14924902),ue(r,.21,.98)*.64),a.lerp(new ft(5602130),ue(s,.25,.65)*.63);let c=It.islands||It.sea?0:Math.exp(-(((t-14.5)/1.47)**2+((e-4.65)/1.23)**2));if(a.lerp(new ft(7698280),ue(s+r*.18,.64,1.36)),a.lerp(new ft(14797207),ue(c,.22,.8)),a.lerp(new ft(15718545),1-ue(Eh(t,e),.8,1.2)),It.sea){let h=It.bank(t,e);a.lerp(new ft(2319448),.63*ue(i,.5,1.95)),a.lerp(new ft(11649375),ue(i+.32*r,2.3,3.7)),a.lerp(new ft(9664866),ue(s,.45,1.15)*(1-ue(h,.7,2.8))),a.lerp(new ft(8750973),ue(s+.15*r,.76,1.35))}It.islands&&(a.lerp(new ft(2976338),.35*ue(i,.65,1.7)),a.lerp(new ft(7700618),ue(i+r*.23,2,3.2)),a.lerp(new ft(16053998),ue(i+r*.28,3.05,3.87))),a.multiplyScalar(.96+.09*r+.04*Ae()).toArray(hg,3*n)}var Ko=Array.from({length:Ct.count},(n,t)=>ei(Ct.getX(t),Ct.getZ(t))<=Bi),er=[];for(let n=0;n<Je.index.count;n+=3){let t=Je.index.getX(n),e=Je.index.getX(n+1),i=Je.index.getX(n+2);Ko[t]&&Ko[e]&&Ko[i]&&er.push(t,e,i)}Je.setIndex(er);Je.setAttribute("color",new $t(hg,3));var Mr=new Xe(Je,new zn({vertexColors:!0,flatShading:!0,roughness:1}));Ve.add(Mr);Mr.receiveShadow=!0;Gn.target.position.set(16,0,10);Ve.add(Gn.target);Gn.position.set(-13,34,27);Gn.castShadow=!0;Object.assign(Gn.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:85});Gn.shadow.camera.updateProjectionMatrix();Gn.shadow.mapSize.set(2048,2048);Gn.shadow.bias=-21e-5;Gn.shadow.normalBias=.023;ni.shadowMap.enabled=!0;ni.shadowMap.type=nd;ni.shadowMap.autoUpdate=!1;var kn=[];function Ts(n,t,e){let[i,s,r,o]=n.rect;return t*at>=i-1e-6&&t*at<=s+1e-6&&e*at>=r-1e-6&&e*at<=o+1e-6}function nn(n,t){return kn.find(e=>Ts(e,n,t))}function St(n,t,e=Ct){if(e===Ct&&kn.length){let i=nn(n,t);if(i)return i.level}return je(n,t,e)}function je(n,t,e=Ct){n+=2,t+=8;let i=Math.min(tn-1,Math.max(0,Math.floor(n*at))),s=Math.min(gc-1,Math.max(0,Math.floor(t*at))),r=n*at-i,o=t*at-s,a=s*(tn+1)+i,c=e.getY(a),h=e.getY(a+1),l=e.getY(a+tn+1),u=e.getY(a+tn+2);return r+o<1?c+(h-c)*r+(l-c)*o:u+(l-u)*(1-r)+(h-u)*(1-o)}var In=Je.clone();Mr.geometry=In;var ss=[],Ch=n=>Math.max(.092,n-.105),ac=new Float32Array(Ct.count).fill(10),Od=new Float32Array(Ct.count),Bd=new Float32Array(Ct.count);for(let n=0;n<Ct.count;n++){if(!Ko[n])continue;let t=Ct.getX(n),e=Ct.getZ(n);for(let i of cr){let s=It.bank?It.bank(t,e):(ag(t,e,i)-1)*Math.min(i[2],i[3]);s<ac[n]&&(ac[n]=s,Od[n]=i[4],Bd[n]=Math.max(0,-s))}}var ug=new Map;function fg(n,t,e,i,s,r=ug){let o=0,a=s&&s[0]<s.at(-1)?-1:1;for(let c=1;c<e.length;c++){let h=e[c-1],l=e[c],u=l[0]-h[0],f=l[1]-h[1],d=o,g=Math.hypot(u,f);if(!g)continue;let x=E=>1+.85*(1-ue(Eh(...E),.96,1.45)),m=x(h),p=x(l)-m;o+=g*(m+p*.5);let w=(i||.32)+.32,v=Math.max(0,Math.floor((Math.min(h[0],l[0])-w+2)*at)),_=Math.min(tn,Math.ceil((Math.max(h[0],l[0])+w+2)*at)),C=Math.max(0,Math.floor((Math.min(h[1],l[1])-w+8)*at)),T=Math.min(gc,Math.ceil((Math.max(h[1],l[1])+w+8)*at));for(let E=C;E<=T;E++)for(let I=v;I<=_;I++){let S=E*(tn+1)+I,b=Ct.getX(S)-h[0],P=Ct.getZ(S)-h[1],U=Se.clamp((b*u+P*f)/(u*u+f*f||1),0,1),V=i?null:cg(h[1]+U*f),H=Math.hypot(b-u*U,P-f*U)-(i||V[2]);if(H>=n[S]||H>.32)continue;let N=V?V[1]:s?Se.lerp(s[c-1],s[c],U):Ct.getY(S)+.042;t[S]=Se.lerp(t[S],N,ue(ac[S],-.04,.13)),n[S]=H,r.set(S,[a*(d+g*U*(m+p*.5*U)),(u*P-f*b)/g,1-ue(Bd[S],0,.25)])}}}lr&&fg(ac,Od,lr);var Xr,xc,dg;function Cw(){let n=ac.slice(),t=Od.slice(),e=new Map(ug);for(let v of y.works)v.k==="river"&&fg(n,t,v.pts,v.r*.45,v.heights,e);let i=In.attributes.position,s=In.attributes.color;i.array.set(Ct.array),s.array.set(Je.attributes.color.array);let r=new ft(7362372),o=new ft(13215091),a=new ft;for(let v=0;v<Ct.count;v++){let _=n[v];if(_>.31)continue;let C=Ct.getX(v),T=Ct.getZ(v),E=Ct.getY(v),I=t[v]=Ch(t[v]),S=_<0?Math.max(-.09,_*1.15):Math.min(.15,_*1.25),b=ue(_,.095,.29);i.setY(v,Se.lerp(Math.max(.081,I+S),E,b)),a.copy(r).lerp(o,ue(_,0,.11)).multiplyScalar(.93+.14*hi(C*5,T*5)),a.lerp(new ft().fromBufferAttribute(Je.attributes.color,v),ue(_,.09,.235)),s.setXYZ(v,a.r,a.g,a.b)}Xr={getY:v=>n[v]},xc={getY:v=>t[v]},Yh.streams([lr,...y.works.filter(v=>v.k==="river").map(v=>v.pts)].filter(Boolean)),i.needsUpdate=s.needsUpdate=!0,In.computeBoundingSphere(),In.computeBoundingBox();let c=[],h=[],l=[],u=[],f=new Map,d=new ft(It.sea?1067132:1067120),g=new ft(It.sea?1085358:1346977),x=new ft(It.sea?6151377:4308917),m=new ft(It.sea?14876657:3304804);function p(v,_=v){let C=v===_?v:Ct.count+Math.min(v,_)*Ct.count+Math.max(v,_);if(f.has(C))return f.get(C);let T=v===_?0:n[v]/(n[v]-n[_]),E=Se.lerp(Ct.getX(v),Ct.getX(_),T),I=Se.lerp(Ct.getZ(v),Ct.getZ(_),T),S=v===_?t[v]:Se.lerp(i.getY(v),i.getY(_),T),b=c.length,P=v===_?-n[v]:0;c.push(new nt(E,S,I));let U=e.get(v);return U?u.push(...U):u.push(0,0,0),a.copy(m).lerp(x,ue(P,0,.084)).lerp(g,ue(P,.06,.31)).lerp(d,1-Math.exp(-Bd[v]*(It.sea?.38:1.16))),a.multiplyScalar(1+.066*hi(E*2,I*11)+.024*hi(E*5,I*24)).toArray(l,b*3),f.set(C,b),b}for(let v=0;v<er.length;v+=3){if(n[er[v]]>=0&&n[er[v+1]]>=0&&n[er[v+2]]>=0)continue;let _=[];for(let C=0;C<3;C++){let T=er[v+C],E=er[v+(C+1)%3],I=n[T]<0;I&&_.push(p(T)),I!==n[E]<0&&_.push(p(T,E))}for(let C=2;C<_.length;C++)h.push(_[0],_[C-1],_[C])}let w=new ee().setFromPoints(c);if(w.setIndex(h),w.setAttribute("color",new $t(l,3)),w.setAttribute("channel",new $t(u,3)),ss.length)ss[0].geometry.dispose(),ss[0].geometry=w;else{let v=new Xe(w,QS());ss.push(v),Ve.add(v)}}var cc=720;function zd(n){let t=n*2*Math.PI/cc,e=Mw(t);return[16+e*Math.cos(t),10+e*Math.sin(t)]}function pg(n,t,e){let i=[new nt(16,n,10)],s=[];for(let a=0;a<=cc;a++){let[c,h]=zd(a);i.push(new nt(16+(c-16)*t,n,10+(h-10)*t)),a&&s.push(0,a+1,a)}let r=new ee().setFromPoints(i);r.setIndex(s);let o=new Xe(r,new ai({color:e,side:Ge}));return Ve.add(o),o}var Rh=pg(.0795,1,10335843);if(It.sea){let n=[],t=[],e=[];for(let s=0;s<=cc;s++){let[r,o]=zd(s),a=It.bank(r,o),c=new ft(1085358).lerp(new ft(1067132),1-Math.exp(Math.min(0,a)*.38));for(let l of[.981,1])n.push(new nt(16+(r-16)*l,.0802,10+(o-10)*l)),t.push(c.r,c.g,c.b);let h=s*2;s&&a<0&&e.push(h-2,h-1,h,h,h-1,h+1)}let i=new ee().setFromPoints(n);i.setIndex(e),i.setAttribute("color",new $t(t,3)),Ve.add(new Xe(i,new ai({vertexColors:!0,side:Ge})))}pg(-3.16,.979,4079427);{let s=function(o,a){let[c,h]=zd(o),l=o*2*Math.PI/cc,u=n[a][0],f=.17*Math.sin(5*l+.48*a)+.096*Math.cos(11*l+.31*a)+.041*hi(c*.64,h*.64),d=a===n.length-1,g=u+(d||a===0?0:f*Math.min(1,-u*1.6)),x=d?.979:a===0?1:1+.004*hi(c*1.2+a,h*1.2)+u*.003;return new nt(16+(c-16)*x,g,10+(h-10)*x)},n=[[.0795,7901252],[-.06,7490357],[-.38,12089163],[-.84,14856570],[-1.04,9986631],[-1.56,6903632],[-1.94,8943211],[-2.13,5328202],[-2.89,3620416],[-3.16,3422011]],t=[],e=[],i=[];for(let o=0;o<n.length-1;o++)for(let a=0;a<=cc;a++){let c=s(a,o),h=s(a,o+1),l=t.length;t.push(c,h);let u=new ft(n[o][1]).multiplyScalar(.92+.14*hi(c.x*1.2,c.z*1.2)+.09*hi(c.x*4,c.z*4));u.toArray(e,l*3),u.multiplyScalar(.82).toArray(e,(l+1)*3),a&&i.push(l-2,l,l-1,l,l+1,l-1)}let r=new ee().setFromPoints(t);r.setAttribute("color",new $t(e,3)),r.setIndex(i),Ve.add(new Xe(r,new zn({flatShading:!0,vertexColors:!0,side:Ge})))}function Vd(n){let t=new Ke;if(n==="cedar"||n==="fir"){let i=n==="cedar";for(let s=0;s<4;s++){let r=(i?.149:.126)*(1-s*.17),o=new Bo(r,i?.146:.184,8),a=o.attributes.position;for(let c=0;c<a.count;c++){let h=a.getX(c),l=a.getZ(c);h*h+l*l>1e-5&&a.setY(c,a.getY(c)+.018*Math.cos(Math.atan2(l,h)*4))}o.computeVertexNormals(),xe(t,o,[10665396,12113341,14281153,16774588][s],new nt(.011*Math.sin(s*2),.163+s*(i?.071:.089),0)).rotation.y=s*.65}}else({round:[[0,.225,0,.129,.118],[.074,.19,.041,.084,.084],[-.064,.173,-.049,.096,.073],[-.023,.287,.04,.078,.075]],wide:[[-.086,.202,0,.114,.077],[.08,.237,.02,.121,.082],[0,.256,-.075,.098,.072],[.006,.286,.04,.116,.07]],tall:[[0,.241,0,.098,.168],[.05,.185,.035,.071,.11],[-.033,.322,-.022,.065,.125]],wind:[[.047,.215,0,.106,.094],[.13,.26,.038,.097,.064],[-.051,.164,-.038,.08,.058],[.026,.27,-.038,.101,.072]],maple:[[0,.25,0,.093,.124],[.076,.2,.018,.092,.084],[-.074,.221,-.034,.083,.074],[-.027,.316,.002,.081,.082],[0,.214,.078,.083,.077]],cherry:[[-.088,.223,.008,.111,.088],[.081,.211,.055,.114,.082],[0,.272,-.056,.121,.101],[-.013,.269,.066,.11,.087],[.108,.268,-.056,.064,.068]]})[n].forEach(([s,r,o,a,c],h)=>{let l=new js(1,0),u=xe(t,l,[14870479,13951686,11584170,16774079,16179901][h],new nt(s,r,o));u.scale.set(a,c,a*.94),u.rotation.y=h*1.52});let e=As(t);return e.material.dispose(),e.geometry}var qr=new bs(new js(.14,0),new zn({flatShading:!0}),8300),jo=0;for(let n=0;n<46e3&&jo<8300;n++){let t=Ae()*36-2,e=Ae()*36-8,i=St(t,e);if(ei(t,e)>Bi-.52||Dn(t,e,.14)>0||i>2.68||lg(t,e)>.4||hi(t*.45,e*.45)+.45*hi(t*1.3,e*1.3)<.16+Math.max(0,.47-i)*.79+Math.max(0,i-1.8)*.65&&!(It.grove?.(t,e)&&Ae()<.34)||Ah(Math.round((e+8)*at)*(tn+1)+Math.round((t+2)*at))>.84)continue;let r=.5+Ae()*.84,o=r*(.74+Ae()*.86);qr.setMatrixAt(jo,new jt().makeScale(r,o,r*.88).setPosition(t,i+.075*o,e));let a=new ft(1531972).lerp(new ft(8827961),Ae()*.74);qr.setColorAt(jo++,a)}qr.count=jo;var mg=[];function Rw(n,t,e){let i=document.createElement("canvas");i.width=384,i.height=84;let s=i.getContext("2d");s.fillStyle="#103f39e8",s.beginPath(),s.roundRect(0,0,384,84,28),s.fill(),s.fillStyle="#fff7d9",s.textAlign="center",s.font="bold 42px Microsoft JhengHei",s.fillText(n,192,57);let r=new Ks(i);r.colorSpace=fn;let o=new Ha(new Fo({map:r,depthTest:!1,depthWrite:!1}));o.renderOrder=9,o.position.set(t,St(t,e)+.62,e),Ve.add(o),mg.push(o)}var jl=!0;for(let[n,[t,e,i]]of Nd.entries())Rw(t,e,i),k("areas").add(new Option(t,n));k("areas").onchange=()=>{if(k("areas").value==="")return;if(k("areas").value==="entrance"){k("areas").value="",N1();return}let[,n,t,e]=Nd[+k("areas").value];Un.set(n,St(n,t),t),ie=e,en=.69,Oe=0,si(),k("areas").value=""};k("labels").onclick=()=>{jl=!jl,k("labels").classList.toggle("active",jl),si()};function cn(n){let t=[];return n.forEach(([e,i],s)=>{let[r,o]=n[s-1]||[e,i],a=Math.max(1,Math.ceil(Math.hypot(e-r,i-o)*20));for(let c=1;c<=a;c++){let h=r+(e-r)*c/a,l=o+(i-o)*c/a;t.push(new nt(h,St(h,l),l))}}),t}var Ft={plant:["\u7A2E\u690D",0,"\u9EDE\u9078\u4F4D\u7F6E\uFF0C\u534A\u5F91\u70BA\u96F6\u6642\u55AE\u682A\u7A2E\u690D\u3002"],center:["\u904A\u5BA2\u4E2D\u5FC3",0,"\u5E73\u539F\u767B\u5C71\u53E3\u7684\u670D\u52D9\u8207\u5C0E\u89BD\u64DA\u9EDE\u3002"],parking:["\u505C\u8ECA\u4F4D",2400,"\u6CBF\u806F\u5916\u9053\u8DEF\u8A2D\u7F6E\uFF0C\u6BCF\u683C\u53EF\u63A5\u5F85 2 \u4EBA\u3002"],bus:["\u516C\u8ECA",4200,"\u6BCF\u65E5 4 \u73ED\uFF0C\u6BCF\u73ED\u6700\u591A 6 \u4EBA\u3002"],look:["\u67E5\u770B\u8CC7\u8A0A",0,"\u9EDE\u9078\u767B\u5C71\u5BA2\u67E5\u770B\u884C\u7A0B\uFF0C\u6216\u9078\u53D6\u5DF2\u5EFA\u5DE5\u7A0B\u3002"],cut:["\u6316\u5730",680,"\u65B9\u6846\u5167\u4F9D\u6307\u5B9A\u6DF1\u5EA6\u4E0B\u6316\uFF0C\u6309 R \u53EF\u65CB\u8F49\u6700\u5F8C\u4E00\u584A\u3002"],fill:["\u586B\u571F",750,"\u65B9\u6846\u5167\u4F9D\u6307\u5B9A\u9AD8\u5EA6\u586B\u571F\uFF0C\u6309 R \u53EF\u65CB\u8F49\u6700\u5F8C\u4E00\u584A\u3002"],flat:["\u6574\u5E73",820,"\u6BCF\u584A 400 \xD7 400 \u516C\u5C3A\uFF0C\u53EF\u65CB\u8F49\u6700\u5F8C\u9078\u53D6\u7684\u65B9\u6846\u3002\u6240\u6709\u9078\u5340\u7684\u9EC3\u8272\u683C\u7D71\u4E00\u6574\u5E73\u81F3\u53EF\u65BD\u5DE5\u7BC4\u570D\u7684\u6700\u4F4E\u9AD8\u5EA6\uFF0C\u7D05\u8272\u6B65\u9053\u6703\u62C6\u9664\u3002\u4FDD\u7559\u5EFA\u7BC9\u3001\u6C34\u57DF\u3001\u6A4B\u6881\u3001\u77F3\u968E\u3001\u6728\u68AF\u8207\u68E7\u9053\u3002"],slab:["\u6C34\u6CE5\u5E73\u53F0",1600,"\u6700\u5927\u5761\u5EA6 35%\uFF0C\u5728\u7DE9\u5761\u4E0A\u5EFA\u7ACB\u6C34\u5E73\u57FA\u5EA7\u3002\u5B8C\u5DE5\u5F8C\u9078\u670D\u52D9\u5EFA\u7BC9\u53EF\u76F4\u63A5\u9810\u89BD\u3002"],platform:["\u6728\u9020\u5E73\u53F0",2200,"\u53EF\u5728\u5761\u5730\u6216\u6C34\u5CB8\u67B6\u8A2D\u6728\u53F0\uFF0C\u53F0\u5FC3\u53EF\u5EF6\u4F38\u81F3\u96E2\u5CB8 500 \u516C\u5C3A\u5167\u3002\u5EFA\u7BC9\u9808\u5B8C\u6574\u653E\u5728\u53F0\u9762\u5167\u3002"],river:["\u6316\u6CB3\u9053",850,It.sea?"\u53EF\u9023\u63A5\u6D77\u5CB8\u6216\u65E2\u6709\u6CB3\u9053\uFF0C\u8ACB\u907F\u958B\u6A4B\u53F0\u3002":"\u53EF\u9023\u63A5\u6E56\u6CCA\u3001\u6EAA\u6D41\u6216\u65E2\u6709\u6CB3\u9053\uFF0C\u4E5F\u53EF\u5F9E\u6A4B\u4E0B\u7A7F\u904E\uFF0C\u8ACB\u907F\u958B\u5169\u7AEF\u6A4B\u53F0\u3002"],street:["\u99AC\u8DEF",950,"\u5F9E\u806F\u5916\u9053\u8DEF\u3001\u99AC\u8DEF\u6216\u6A4B\u9762\u9EDE\u9078\u8D77\u9EDE\uFF0C\u518D\u9023\u9EDE\u5EF6\u4F38\u3002\u6BCF\u516C\u91CC 950 \u5143\uFF0C\u53EF\u6CBF\u8DEF\u8A2D\u505C\u8ECA\u4F4D\u8207\u516C\u8ECA\u63A5\u99C1\u3002",.48,"#899ba5"],path:["\u6B65\u9053",420,"\u9EDE\u5730\u9762\u3001\u6B65\u9053\u6216\u5EFA\u7BC9\u8D77\u6B65\uFF0C\u79FB\u52D5\u9810\u89BD\uFF0C\u9023\u9EDE\u591A\u6BB5\u518D\u78BA\u8A8D\u3002",.48,"#ffac54"],stone:["\u77F3\u968E",780,"\u6CBF\u9661\u5761\u92EA\u8A2D\u968E\u68AF\u3002",1,"#d7d5c2"],ladder:["\u6728\u68AF",970,"\u5728\u9661\u5761\u8A2D\u7F6E\u96D9\u8ECC\u6728\u68AF\u3002",2.6,"#b87743"],tunnel:["\u96A7\u9053",2600,"\u9078\u5C71\u810A\u5169\u5074\u4E7E\u5730\u4F5C\u6D1E\u53E3\uFF0C\u76F4\u7DDA\u7A7F\u5C71\uFF0C\u6B65\u884C\u5761\u5EA6\u4E0A\u9650 30%\u3002",.3,"#c2ad91"],board:["\u6728\u68E7\u9053",1100,"\u9AD8\u67B6\u6728\u68E7\u9053\u53EF\u6CBF\u5C71\u58C1\u6216\u8FD1\u5CB8 500 \u516C\u5C3A\u5167\u92EA\u8A2D\uFF0C\u8D85\u904E 60% \u81EA\u52D5\u6539\u6210\u6728\u968E\uFF0C\u5761\u5EA6\u4E0A\u9650 100%\u3002",1,"#ffcf90"],bridge:["\u6A4B\u6881",1800,"\u9078\u53D6\u4E7E\u5730\u3001\u9053\u8DEF\u6216\u6A4B\u9762\u4F5C\u70BA\u5169\u7AEF\u63A5\u9EDE\u3002",.32,"#ef6946"],demolish:["\u62C6\u9664",0,"\u9EDE\u9078\u5EFA\u7BC9\u3001\u8DEF\u7DDA\u6216\u4EBA\u5DE5\u6CB3\u9053\u3002\u62C6\u9664\u4E0D\u9000\u8CBB\uFF0C\u4EBA\u5DE5\u6CB3\u9053\u6703\u6574\u6BB5\u56DE\u586B\u3002"],close:["\u5C01\u8DEF",0,"\u9EDE\u9078\u5DF2\u5EFA\u8DEF\u7DDA\uFF0C\u518D\u78BA\u8A8D\u5C01\u9589\u6216\u91CD\u958B\u3002"],hut:["\u6DBC\u4EAD",1400,"\u63A5\u901A\u9053\u8DEF\u5F8C\u63D0\u4F9B 4 \u500B\u4F11\u606F\u5EA7\u4F4D\u3002"],shop:["\u8CA9\u8CE3\u90E8",2100,"\u63A5\u901A\u9053\u8DEF\u5F8C\u6BCF\u65E5\u4F9B\u61C9 20 \u4EFD\u88DC\u7D66\u3002"],toilet:["\u5EC1\u6240",1200,"\u5169\u9593\u5EC1\u6240\uFF0C\u63A5\u901A\u9053\u8DEF\u5F8C\u958B\u653E\u4F7F\u7528\u3002"],cable:["\u7E9C\u8ECA",2400,"\u9EDE\u9078\u4E7E\u5730\u4E0A\u7684\u8D77\u7AD9\u8207\u7D42\u7AD9\uFF0C\u81EA\u52D5\u62C9\u7DDA\u3002\u6BCF\u516C\u91CC 2,400 \u5143\uFF0C\u5169\u7AD9\u5171 3,000 \u5143\u3002",1.5,"#df593c"],tap:["\u98F2\u6C34\u7AD9",720,"\u8A2D\u7F6E\u514D\u8CBB\u98F2\u6C34\u7AD9\uFF0C\u88DC\u5145\u767B\u5C71\u5BA2\u6C34\u5206\u3002"],dock:["\u78BC\u982D",3200,It.sea?"\u9EDE\u9078\u6D77\u5CB8\uFF0C\u68E7\u6A4B\u81EA\u52D5\u671D\u5411\u6D77\u9762\u3002\u63A5\u901A\u6B65\u9053\u5F8C\u53EF\u8F09 6 \u4EBA\u89C0\u6D77\uFF0C\u4E5F\u53EF\u63A5\u99C1\u5176\u4ED6\u78BC\u982D\u3002":"\u9EDE\u9078\u5929\u7136\u6E56\u5CB8\uFF0C\u68E7\u6A4B\u81EA\u52D5\u671D\u5411\u6E56\u9762\u3002\u63A5\u901A\u6B65\u9053\u5F8C\u53EF\u8F09 6 \u4EBA\u904A\u6E56\uFF0C\u540C\u6E56\u6709\u5176\u4ED6\u78BC\u982D\u6642\u81EA\u52D5\u63A5\u99C1\u3002"],lodge:["\u5C71\u838A",4200,"\u8A2D\u7F6E 6 \u5E8A\u5C71\u838A\uFF0C\u4F9B\u9577\u7A0B\u65C5\u5BA2\u904E\u591C\u3002"]},jr=n=>n==="bridge"||n==="cable"||n==="tunnel",bn=n=>n==="platform"||n==="slab",wn=n=>bn(n)||oe(n),dr=n=>["cut","fill","flat","river"].includes(n),hn=n=>n!=="street"&&!!Ft[n][3],Me=n=>hn(n)||n==="street",oe=n=>["center","parking","bus","hut","shop","tap","toilet","lodge","dock"].includes(n),le=n=>(n<0?"-":"")+"$"+Math.abs(Math.round(n)).toLocaleString("en-US"),st=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),Ie=(n,t,e)=>Math.max(t,Math.min(e,n));function Ot(n,t){let e={d:1/0};for(let i=0;i<t.length;i++){let s=t[i],r=t[i+1]||s,o=r[0]-s[0],a=r[1]-s[1],c=Ie(((n[0]-s[0])*o+(n[1]-s[1])*a)/(o*o+a*a||1),0,1),h=[s[0]+c*o,s[1]+c*a],l=st(h,n);l<e.d&&(e={d:l,q:h,i,t:c})}return e}var os=It.saveKey,Hd=()=>({mapId:It.id,phase:"build",season:-1,weather:-1,snow:0,preview:10,garden:[],cash:5e4,day:1,hour:6,income:0,spent:0,upkeep:0,last:"",done:0,back:0,wait:0,works:[{k:"path",pts:ww,cost:0},...Fd],people:[]}),y=Hd(),Z="look",pt=[],Qa,dt="",ii=!1,Es=1,on=-1,Li=-1,Un=new nt(16,0,10),Oe=0,en=.8,ie=40,ra=()=>innerWidth<=500||innerWidth<=760&&innerHeight>=innerWidth,ve=new Ke,Te=new Ke;Ve.add(ve,Te);var Gd=Ct.array.slice(),Iw=Je.attributes.color.array.slice(),Wd=Array.from({length:jo},(n,t)=>{let e=new jt;return qr.getMatrixAt(t,e),e});function Xd(n){let t=[],e=[];function i(r,o,a,c){t.push(...r,...o,...a);let h=new ft(c);for(let l=0;l<3;l++)e.push(h.r,h.g,h.b)}for(let r=0;r<8;r++){let o=r*2.4,a=Math.cos(o),c=Math.sin(o),h=.05+.04*(r%3);i([-.019*c,0,.019*a],[.019*c,0,-.019*a],[a*h,.08+.014*(r%4),c*h],r%2?9550916:5475632)}if(n&&n!==16773038)for(let r=0;r<3;r++){let o=r*2.09,a=.055*Math.sin(o),c=.055*Math.cos(o),h=.12+.024*r;i([-.006,0,0],[.006,0,0],[a,h,c],5731896);for(let l=0;l<6;l++){let u=l*Math.PI/3;i([a,h,c],[a+.043*Math.cos(u),h+.015,c+.043*Math.sin(u)],[a+.043*Math.cos(u+1.05),h+.015,c+.043*Math.sin(u+1.05)],n)}i([a-.014,h+.012,c-.012],[a+.014,h+.012,c-.012],[a,h+.012,c+.016],16760354)}if(n===16773038)for(let r=0;r<5;r++){let o=(r-2)*.025,a=.19+Math.cos(r)*.024;i([o-.004,0,0],[o+.004,0,0],[o+.022,a,0],12558929),i([o+.012,a-.024,0],[o+.037,a-.019,.008],[o+.057,a+.069,0],16773833)}let s=new ee;return s.setAttribute("position",new $t(t,3)),s.setAttribute("color",new $t(e,3)),s.computeVertexNormals(),s}var qd=[];function vc(n,t,e){let i=new bs(n,e,t);return i.count=0,i.receiveShadow=!0,Ve.add(i),qd.push(i),i}var oa=vc(Xd(0),18e3,new ai({vertexColors:!0,side:Ge})),Yd=[16749182,16772507,16050431,15314431].map(n=>vc(Xd(n),2200,oa.material)),Zd=vc(new Fl(.16,0),3400,new zn({flatShading:!0})),aa=vc(new Kn(.024,.036,.22,5),8300,new zn({color:7949872})),W0=["round","wide","tall","wind","maple"],lc=W0.map(n=>{let t=new bs(Vd(n),new zn({flatShading:!0,vertexColors:!0}),Math.ceil(jo/W0.length));return t.count=0,t.castShadow=t.receiveShadow=!0,Ve.add(t),t}),gg=Wd.map((n,t)=>{let e=lc[t%lc.length],i=e.count++,s=new ft;return qr.getColorAt(t,s),e.setColorAt(i,s.multiplyScalar(1.24)),{m:e,id:i}}),_c=vc(Vd("cedar"),3300,new zn({flatShading:!0,vertexColors:!0}));qr.castShadow=qr.receiveShadow=Zd.castShadow=_c.castShadow=!0;function nh(n,t,e,i,s,r,o=0,a){if(n.count>=n.instanceMatrix.count)return;let c=new jt().makeRotationY(Ae()*6.28).scale(new nt(i,s,r)).setPosition(t,St(t,e)+o,e);n.setMatrixAt(n.count,c),a&&n.setColorAt(n.count,new ft(a)),n.count++}for(let n of Wd){let t=n.elements[12],e=n.elements[14],i=n.elements[5];nh(aa,t,e,i,i,i,.074*i),Ae()<.28&&nh(_c,t+.07,e+.08,i*.94,i*1.25,i*.94,.012*i,Ae()<.5?2058581:3308114)}for(let n=0;n<8100;n++){let t=Ae()*36-2,e=Ae()*36-8;if(n<274&&(t=Ae()*6+14,e=Ae()*6+18),ei(t,e)>17.42||Dn(t,e,.07)>0)continue;let i=St(t,e),s=Ah(Math.round((e+8)*at)*(tn+1)+Math.round((t+2)*at));if(s>.73||Eh(t,e)<1.32||Ae()<.064){let o=.26+Ae()*(s>.72?1.6:.34);for(let a=0;a<3;a++)nh(Zd,t+Ae()*.21,e+Ae()*.22,o,o*(.54+Ae()),o*.8,0,[7633261,9605762,6708817,11839894][n%4]);continue}let r=i<2.8&&Ae()<.22?Yd[n%4]:oa;for(let o=0;o<4;o++){let a=.23+Ae()*.46;nh(r,t+Ae()*.35,e+Ae()*.28,a,a,a)}}for(let n of qd)n.userData.items=Array.from({length:n.count},(t,e)=>{let i=new jt;n.getMatrixAt(e,i);let[s,r,o]=i.elements.slice(12,15);return{mat:i,x:s,z:o,offset:r-St(s,o)}});var tc=new Map,xg=[aa,_c,oa,...Yd];for(let n of xg){let t=n===aa?"broad":n===_c?"fir":n===oa?"reed":"bloom";n.userData.items.forEach((e,i)=>{e.p=[e.x,e.z],e.kind=t,e.key=t+":"+e.x+","+e.z;let s=Math.floor(e.x)+","+Math.floor(e.z);if(tc.has(s)||tc.set(s,[]),tc.get(s).push(e),n===aa){let{m:r,id:o}=gg[i];(r.userData.plants??=[])[o]=e}}),n.userData.plants=n.userData.items}function Pw(n){let t=new Map;for(let e of n){let i=e.r||.16;for(let s=0;s<e.pts.length;s++){let r=e.pts[s],o=e.pts[s+1]||r,a={pts:[r,o],r:i};for(let c=Math.floor(Math.min(r[0],o[0])-i);c<=Math.floor(Math.max(r[0],o[0])+i);c++)for(let h=Math.floor(Math.min(r[1],o[1])-i);h<=Math.floor(Math.max(r[1],o[1])+i);h++){let l=c*100+h;t.has(l)||t.set(l,[]),t.get(l).push(a)}}}return(e,i)=>t.get(Math.floor(e)*100+Math.floor(i))?.some(s=>Ot([e,i],s.pts).d<s.r)}function kw(n,t,e){for(let i of qd)i.userData.items.forEach((s,r)=>{let{mat:o,x:a,z:c,offset:h}=s;i!==aa&&(s.hidden=e.has(s.key)||t.has(Math.round((c+8)*at)*(tn+1)+Math.round((a+2)*at))||n(a,c)),s.hidden?i.setMatrixAt(r,new jt().makeScale(0,0,0)):(o.elements[13]=St(a,c,In.attributes.position)+h,i.setMatrixAt(r,o))}),i.instanceMatrix.needsUpdate=!0,i.boundingSphere=null;ni.shadowMap.needsUpdate=!0}function Ih(n){for(let t of n.children)t.isInstancedMesh&&t.dispose(),t.geometry.dispose(),t.userData.sign&&t.material.map.dispose(),t.material.dispose();n.clear()}function xe(n,t,e,i,s=!1){let r={color:e,transparent:n===Te,opacity:n===Te?.8:1},o=new Xe(t,s?new ai(r):new zn(r));return o.position.copy(i),o.castShadow=o.receiveShadow=n===ve&&!s,n.add(o),o}var an=([n,t],e=0)=>new nt(n,St(n,t)+e,t);function Bt(n,t,e,i,s,r,o=0){let a=xe(n,new Js(e,i,s),r,t);return a.rotation.y=o,a}function En(n,t,e,i,s){let r=Bt(n,t.clone().lerp(e,.5),i,i,t.distanceTo(e)+.005,s);return r.lookAt(e),r}function Mn(n,t,e){let i=t[0],s=t[2];for(let r=1;r<n.length;r++){let o=n[r-1],a=n[r],c=0,h=1;for(let l=0;l<2;l++){let u=a[l]-o[l];if(Math.abs(u)<1e-10){if(o[l]<i[l]||o[l]>s[l]){c=2;break}}else{let f=(i[l]-o[l])/u,d=(s[l]-o[l])/u;c=Math.max(c,Math.min(f,d)),h=Math.min(h,Math.max(f,d))}}if(c<=h)return!0;for(let l of[o,a])if(Math.hypot(l[0]-Ie(l[0],i[0],s[0]),l[1]-Ie(l[1],i[1],s[1]))<e)return!0;if(t.some(l=>Ot(l,[o,a]).d<e))return!0}return!1}function Ps(n){return n.k==="river"?n.r*.52:{path:.0844,stone:.11,ladder:.085,board:.103,tunnel:.15,bridge:.114,cable:.17}[n.k]}var pr=n=>n==="flat"||n==="cut"||n==="fill",Ph=new WeakMap,Qo=.2;function vg(n,t){let e=t*Math.PI/4,i=Math.cos(e),s=Math.sin(e),r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,h])=>[n[0]+Qo*(c*i-h*s),n[1]+Qo*(c*s+h*i)]);function o([c,h]){return c-=n[0],h-=n[1],[c*i+h*s,h*i-c*s]}function a(c){let[h,l]=o(c);return Math.max(Math.abs(h),Math.abs(l))<=Qo+1e-9}return{p:n,corners:r,local:o,contains:a}}var _g=n=>n.map(t=>vg(t,Ph.get(t)??Ce));function Lw(n,t){let e=[],i=[],s=null,r;for(let o=1;o<n.pts.length;o++){let a=n.pts[o-1],c=n.pts[o],h=c[0]-a[0],l=c[1]-a[1];if(h*h+l*l<1e-12)continue;let f=g=>[a[0]+g*h,a[1]+g*l],d=[0,1];for(let g of t){let x=g.local(a),m=g.local(c);for(let p=0;p<2;p++){let w=m[p]-x[p];if(!(Math.abs(w)<1e-10))for(let v of[-Qo,Qo]){let _=(v-x[p])/w;_>0&&_<1&&g.contains(f(_))&&d.push(_)}}}d.sort((g,x)=>g-x);for(let g=1;g<d.length;g++){let x=d[g-1],m=d[g];if(m-x<1e-9)continue;let p=f((x+m)/2),w=t.some(v=>v.contains(p));s!==w&&(r=[f(x)],(w?i:e).push(r),s=w),r.push(f(m))}}return{keep:e,remove:i}}function Dw(n,t){let e=[],i=[];for(let s of y.works){if(s.k!=="path"){i.push(s);continue}let{keep:r,remove:o}=Lw(s,t);if(!o.length){i.push(s);continue}e.push(...o);let a=Ln(s).km;for(let c of r)i.push({...s,pts:c,deck:s.deck?c.map(h=>un(s,h)):void 0,cost:a?Math.round(s.cost*Ln({...s,pts:c}).km/a):0})}e.length&&(n.trim={removed:e,after:i,km:e.reduce((s,r)=>s+Ln({k:"path",pts:r}).km,0)})}function Uw(n){for(let t of n.trim?.removed||[]){let e=cn(t);for(let i=1;i<e.length;i++){let s=e[i-1],r=e[i],o=xe(Te,new Js(.17,.013,s.distanceTo(r)+.009),15941170,s.clone().lerp(r,.5).add(new nt(0,.066,0)),!0);o.rotation.y=Math.atan2(r.x-s.x,r.z-s.z),o.material.depthTest=!1,o.renderOrder=12}}}function yg(n){let t=new Set,e=new Set,i=1/0,s=_g(n.pts);for(let r of s){let o=r.p,a=Math.ceil(Qo*Math.SQRT2*at),c=Math.round((o[0]+2)*at),h=Math.round((o[1]+8)*at);for(let l=Math.max(0,Math.floor(h-a));l<=Math.min(gc,h+a);l++)for(let u=Math.max(0,Math.floor(c-a));u<=Math.min(tn,c+a);u++){let f=l*(tn+1)+u;if(!Ko[f]||t.has(f)||e.has(f))continue;let d=[u/at-2,l/at-8];if(!r.contains(d))continue;if(ei(...d)>Bi-.25||Dn(...d,.14)>0||na(d)<.4||y.works.some(x=>{if(x.k==="path"&&n.k==="flat")return!1;if(x.k==="cable")return Di(d,x)<.31;if(hn(x.k)||x.k==="river")return Ot(d,x.pts).d<Ps(x)+Math.SQRT2/at;if(!wn(x.k))return!1;let[m,p,w,v]=gi(x);return u-2*at>=m&&u-2*at<=p&&l-8*at>=w&&l-8*at<=v||st(d,x.pts[0])<(x.r||.32)+.09})){e.add(f);continue}t.add(f),i=Math.min(i,Ct.getY(f))}}return{cells:t,skipped:e.size,lowest:i,squares:s}}function Nw(n){let{cells:t,skipped:e,lowest:i,squares:s}=yg(n);Dw(n,s),n.level=t.size?i:null,n.cells=[];for(let r of t)Ct.getY(r)>i&&n.cells.push([r,1]);return n.cost=Math.ceil(n.cells.length*Ft.flat[1]/(at*at)),{skipped:e,selected:t.size}}function Fw(n){let{cells:t,skipped:e}=yg(n),i=n.k==="fill"?n.depth:-n.depth,s=i>0?y.works.filter(o=>o.k==="cable"):[],r=0;n.cells=[];for(let o of t){let a=Ct.getY(o),c=Math.fround(Ie(a+i,.083,4.6));if(a!==c){if(s.length){let h=[Ct.getX(o),Ct.getZ(o)];s.some(l=>Ot(h,l.pts).d<.16&&c>kh(l,h))&&(dt="\u586B\u571F\u5F8C\u7E9C\u8ECA\u6DE8\u7A7A\u4E0D\u8DB3")}r+=Math.abs(c-a),n.cells.push([o,c])}}return n.cost=Math.ceil(Ft[n.k][1]*r/(at*at*.08)),t.size?r?!dt&&n.cost>y.cash&&(dt="\u8CC7\u91D1\u4E0D\u8DB3"):dt=i>0?"\u5DF2\u9054\u6700\u9AD8\u9AD8\u5EA6":"\u5DF2\u9054\u6700\u4F4E\u9AD8\u5EA6":dt="\u9078\u5340\u5167\u6C92\u6709\u53EF\u65BD\u5DE5\u7684\u683C\u9EDE\uFF0C\u8ACB\u79FB\u81F3\u7A7A\u5730","\u5DE5\u4F5C\u5340 "+n.pts.length+" \u8655 \xB7 \u8ABF\u6574 "+n.cells.length+" \u500B\u683C\u9EDE<br>\u4F9D\u5BE6\u969B\u6316\u586B\u91CF\u8A08\u8CBB\uFF0C\u91CD\u758A\u4E0D\u91CD\u7B97"+(e?"<br>\u5DF2\u7565\u904E "+e+" \u500B\u53D7\u4FDD\u8B77\u5730\u5F62\u9EDE":"")}function Ow(n){Uw(n);for(let r of _g(n.pts)){let o=new ws(new ee().setFromPoints(mh(r)),new ji({depthTest:!1,color:dt?16733491:16768086}));o.renderOrder=33,Te.add(o)}let t=[],e=[];for(let[r]of n.cells){let o=Ct.getX(r),a=Ct.getZ(r),c=.24/at,h=t.length;for(let[l,u]of[[-c,-c],[c,-c],[c,c],[-c,c]])t.push(an([o+l,a+u],.025));e.push(h,h+2,h+1,h,h+3,h+2)}if(!t.length)return;let i=new ee().setFromPoints(t);i.setIndex(e);let s=xe(Te,i,dt?16733491:16768086,new nt,!0);s.material.opacity=.51,s.material.depthTest=!1,s.renderOrder=6}function Mg({k:n,pts:t,r:e}){let i=n==="river"?cn(t).map(r=>[r.x,r.z]):t,s=new Map;for(let[r,o]of i){let a=(r+2)*at,c=(o+8)*at;for(let h=Math.max(0,Math.floor(c-e*at));h<=Math.min(gc,c+e*at);h++)for(let l=Math.max(0,Math.floor(a-e*at));l<=Math.min(tn,a+e*at);l++){let u=h*(tn+1)+l,f=Math.hypot(l-a,h-c)/(e*at);if(f>=1||!Ko[u])continue;let d=1-Se.smoothstep(f,n==="flat"?.7:.37,1);d>0&&s.set(u,Math.max(s.get(u)||0,d))}}return s}function bg(n){let{pts:t,k:e,r:i,depth:s,level:r}=n;if(n.cells){for(let[a,c]of n.cells)Ct.setY(a,e==="flat"?Se.lerp(Ct.getY(a),r,c):c),Je.attributes.color.setXYZ(a,.48,.3,.135);return}if(n.pad){let[a,c,h,l]=n.pad;for(let u=a;u<=c;u++)for(let f=h;f<=l;f++){let d=(f+8*at)*(tn+1)+u+2*at;Ct.setY(d,r),Je.attributes.color.setXYZ(d,.46,.335,.196)}return}let o=Mg(n);for(let[a,c]of o){let h=Ct.getY(a),l=e==="flat"?h+(r-h)*c:h+(e==="fill"?1:-1)*s*c;if(e==="river"&&n.heights){let u=[Ct.getX(a),Ct.getZ(a)],f=Ot(u,t).d;if(f<i*.7){let d=Dh(n,u)-.042;l=Se.lerp(d,l,ue(f,i*.49,i*.7))}}Ct.setY(a,Ie(l,.083,4.6)),Je.attributes.color.setXYZ(a,.48,.3,.135)}return o.size}function Bw(){Ct.array.set(Gd),Je.attributes.color.array.set(Iw);for(let n of y.works)dr(n.k)&&bg(n);Ct.needsUpdate=Je.attributes.color.needsUpdate=!0,Je.computeBoundingSphere(),Je.computeBoundingBox(),Cw();for(let n of y.works)if(n.k==="bridge"&&!n.landings&&!n.deck){if(y.works.some(t=>t!==n&&t.deck&&t.pts.some((e,i)=>t.deck[i]!=null&&Ot(e,n.pts).d<.001)))continue;if(Ag(n),n.landings){let{path:t,grade:e}=Ln(n);(e>Ft.bridge[3]||t.some(i=>Lh(n,i)||i.y<Dn(i.x,i.z)+.02))&&delete n.landings}}for(let n of y.works)n.k==="board"&&!n.planks&&Pg(n);jw(),wg()}function wg(){let n=new Set(y.clearedPlants||[]),t=y.works.flatMap(o=>o.k==="cable"||o.k==="tunnel"?o.pts.map(a=>({k:o.k,pts:[a],r:.19})):[o]).filter(o=>!o.cells).filter(o=>hn(o.k)||o.k==="river"||oe(o.k)||o.k==="flat").concat(y.works.filter(o=>o.entry).map(o=>({pts:[o.entry,...zh(o,o.entry)],r:.15}))).concat([{pts:rs,r:.4}],y.works.filter(o=>o.k==="street").map(o=>({pts:o.pts,r:.4})));for(let o of y.works)Be(o.k)&&mn(o)&&t.push({pts:fp(o).line.slice(0,2),r:.24});lr&&t.push({pts:lr,r:.38});for(let o of uh.values())for(let a of o)t.push({pts:a,r:.13});let e=Pw(t),i=(o,a)=>nn(o,a)||e(o,a),s=y.works.filter(o=>o.k==="cable"),r=new Set;for(let o of y.works)if(o.cells)for(let[a]of o.cells)r.add(a);Wd.forEach((o,a)=>{let c=o.elements,h=c[12],l=c[14],u=[h,l],f=aa.userData.items[a],d=f.hidden=n.has(f.key)||r.has(Math.round((l+8)*at)*(tn+1)+Math.round((h+2)*at))||i(h,l)||s.some(p=>mp(p,u,"broad")),{m:g,id:x}=gg[a],m=new jt().makeRotationY(a*2.39996).scale(new nt(c[0],c[5],c[10])).setPosition(h,St(h,l,In.attributes.position),l);g.setMatrixAt(x,d?new jt().makeScale(0,0,0):m)});for(let o of lc)o.instanceMatrix.needsUpdate=!0,o.boundingSphere=null;kw(i,r,n),dg=i,Yh.invalidate()}var Di=(n,t)=>t.k==="cable"||t.k==="tunnel"?Math.min(...t.pts.map(e=>st(n,e))):Ot(n,t.pts).d,zw={dock:.4,slab:.08,platform:.08,tap:.35,hut:.58,shop:.5,lodge:.69,toilet:.4,parking:.46,bus:.5,center:.8};function kh(n,t){let[e,i]=n.pts;return Se.lerp(St(...e),St(...i),Ot(t,n.pts).t)+.68-.32}function Sg(n,t,e,i){return n.pts.some(r=>Mn([r,r],e,.19))?"\u57FA\u5730\u78B0\u5230\u7E9C\u8ECA\u7AD9\uFF0C\u8ACB\u907F\u958B\u7AD9\u9AD4":Mn(n.pts,e,.12)&&cn(n.pts).some(r=>{let o=[r.x,r.z];return Mn([o,o],e,.14)&&kh(n,o)<i+zw[t]})?"\u7E9C\u8ECA\u4E0B\u65B9\u6DE8\u7A7A\u4E0D\u8DB3\uFF0C\u8ACB\u79FB\u958B\u5EFA\u7BC9\u6216\u6539\u9078\u66F4\u9AD8\u7684\u7D22\u7DDA":""}function X0(n,t,e){let i=t.k==="street"?.255:Ps(t);return e.some(s=>{let r=[s.x,s.z];return Di(r,n)<i+.17?!t.pts.some(o=>Di(o,n)<.001&&st(o,r)<i+.18):Ot(r,n.pts).d<i+.12&&s.y+(t.k==="street"?.34:t.k==="bridge"?.27:.23)>kh(n,r)})}var Tg=n=>n.y<Math.max(St(n.x,n.z),Dn(n.x,n.z))+.32;function q0(n,t){let e=nn(...n);if(!e)return 0;let i=1;for(let s=0;s<2;s++){let r=t[s]-n[s];r&&(i=Math.min(i,(e.rect[2*s+ +(r>0)]/at-n[s])/r))}return Math.max(0,i)}function Jd(n,t,e,i,s){let r=q0(n,t),o=1-q0(t,n);return Se.lerp(i,s,Ie((e-r)/Math.max(1e-6,o-r),0,1))}function Eg(n,t){let e=n.accessEdge||n.pts[0],i=n.entry;if(!i||st(e,i)<1e-4)return St(...t);let s=y.works[xr.get(n)?.id],r=s?un(s,i):St(...i);if(!nn(...n.pts[0])&&Math.abs(r-St(...i))<.001)return St(...t);let o=Ot(t,[e,i]);return o.d>.001?St(...t):Math.max(St(...t),Jd(e,i,o.t,St(...e),r))}function yc(n,t){let e=Ot(t,n.pts).t,i=n.deck?.[0]??St(...n.pts[0])+.12,s=n.deck?.[1]??St(...n.pts[1])+.12,r=Jd(n.pts[0],n.pts[1],e,i,s);if(n.landings){for(let o=0;o<2;o++)if(n.landings[o]){let a=n.pts[o];r=Math.min(r,St(...a)+st(a,t)*.27)}}return r}function Ag(n){if(n.k!=="bridge"||n.pts.length!==2)return;let t=n.pts.map((e,i)=>n.deck?.[i]==null&&!Hi(e)&&y.works.some(s=>s.k==="path"&&!s.closed&&Ot(e,s.pts).d<1e-4&&Math.abs(un(s,e)-St(...e))<1e-4));t.some(Boolean)&&(n.landings=t)}function Cg(n){return n.deck?.some((t,e)=>t!=null&&Math.abs(yc(n,n.pts[e])-t)>1e-5)}function Lh(n,t){let e=[t.x,t.z],i=nn(...e)?0:.02;if(n.landings)for(let s=0;s<2;s++)n.landings[s]&&(i=Math.min(i,st(n.pts[s],e)*.05));return t.y+1e-7<St(...e)+i}function Rg(n,t){if(!n.landings)return 1;if(!n.deck||n.landings.every(Boolean))return 0;let e=Ot(t,n.pts).t;return n.landings[0]?e:1-e}function Mc(n){return y.works.find(t=>t.k==="bridge"&&!t.closed&&Ot(n,t.pts).d<1e-4)}var Ig=(n,t)=>Math.max(1,Math.ceil(st(n,t)*20));function Pg(n){let t=cn(n.pts),e=[0],i=new Map,s=[0],r=[],o=[];for(let a=1;a<n.pts.length;a++)e.push(e[a-1]+Ig(n.pts[a-1],n.pts[a]));for(let[a,c]of n.pts.entries()){let h=n.deck?.[a],l=y.works.some(u=>u!==n&&!u.closed&&Me(u.k)&&u.k!=="cable"&&(u.k==="tunnel"?Di(c,u):Ot(c,u.pts).d)<1e-4);(h!=null||l||st(c,Fe)<.001||na(c)<.001||y.works.some(u=>oe(u.k)&&st(c,Ac(gi(u),c))<.001))&&i.set(e[a],h??St(...c))}for(let a=0;a<t.length;a++){let c=t[a],h=t[Math.max(0,a-1)],l=t[Math.min(a+1,t.length-1)];a&&s.push(s[a-1]+Math.hypot(c.x-h.x,c.z-h.z));let u=new nt(l.z-h.z,0,h.x-l.x).normalize(),f=nn(c.x,c.z);if(f){i.set(a,f.level),r.push(f.level),o.push(f.level);continue}let d=c.y;for(let x of[-.1,0,.1]){let m=c.x+x*u.x,p=c.z+x*u.z;d=Math.max(d,je(m,p,In.attributes.position),je(m,p,Xr)<0?je(m,p,xc)+.11:0)}let g=Math.min(Math.hypot(c.x-t[0].x,c.z-t[0].z),Math.hypot(c.x-t.at(-1).x,c.z-t.at(-1).z));g<.26&&!Hi([c.x,c.z])&&(d=Se.lerp(c.y,d,ue(g,0,.26))),r.push(d),o.push(d+.115)}for(let a of[0,t.length-1])!Hi(n.pts[a?n.pts.length-1:0])&&!i.has(a)&&(o[a]=t[a].y);for(let[a,c]of i)o[a]=c;for(let a of[1,-1])for(let c=a>0?1:t.length-2;c>=0&&c<t.length;c+=a){let h=c-a,l=Math.abs(s[c]-s[h]);i.has(c)||(o[c]=Math.max(r[c],Math.min(o[c],o[h]+l*.45)))}for(let a of[1,-1])for(let c=a>0?1:t.length-2;c>=0&&c<t.length;c+=a){let h=c-a;i.has(c)||(o[c]=Math.max(o[c],o[h]-Math.abs(s[c]-s[h])*.94))}return n.deck=e.map(a=>o[a]),n.planks=e.slice(1).map((a,c)=>o.slice(e[c],a+1)),n}function kg(n){return n.some(t=>je(t.x,t.z,Xr)<-.5&&!nn(t.x,t.z))}function Lg(n,t){let[e,i]=n.pts;if(!i||st(e,i)<.65)return"\u96A7\u9053\u81F3\u5C11 650 \u516C\u5C3A\uFF0C\u8ACB\u5728\u5C71\u810A\u5169\u5074\u9078\u6D1E\u53E3";if(n.pts.some(r=>Hi(r)||nn(...r)||Mc(r)||Math.abs(St(...r)-un(n,r))>.001))return"\u6D1E\u53E3\u8ACB\u9078\u5C71\u5761\u4E0A\u7684\u4E7E\u5730";if(t.some(r=>Hi([r.x,r.z])))return"\u96A7\u9053\u8ACB\u907F\u958B\u6C34\u57DF";let s=0;for(let r of t){let o=[r.x,r.z],a=St(...o)-r.y,c=Math.min(st(e,o),st(i,o));if(a<Math.min(.12,c*.31)-.018)return"\u8986\u571F\u4E0D\u8DB3\uFF0C\u8ACB\u628A\u6D1E\u53E3\u5F80\u5C71\u5761\u5167\u79FB\uFF0C\u907F\u958B\u4E2D\u9014\u7684\u4F4E\u8C37";s=Math.max(s,a)}return s<.2?"\u5C71\u9AD4\u592A\u8584\uFF0C\u8ACB\u9078\u64C7\u8F03\u539A\u7684\u5C71\u810A":y.works.some(r=>r.k==="tunnel"&&t.some(o=>{let a=[o.x,o.z];return Di(a,r)>.26&&Ot(a,r.pts).d<.2&&Math.abs(o.y-un(r,a))<.2}))?"\u8207\u65E2\u6709\u96A7\u9053\u904E\u8FD1\uFF0C\u8ACB\u8ABF\u6574\u6D1E\u53E3":""}function Vw(n){return y.works.find(t=>t.k==="board"&&!t.closed&&Ot(n,t.pts).d<1e-4)}function Dg(n){return Z!=="board"&&sh(n)&&(Z==="cable"||!Mc(n)&&!(Z==="bridge"&&Vw(n)))}function $d(n){if(!Me(n.k)||n.k==="cable")return n;let t=n.pts.map(e=>{let i=Mc(e);if(i)return yc(i,e);let s=nn(...e);if(s)return s.level;let r=y.works.find(o=>!o.closed&&o.deck&&o.k!=="bridge"&&o.k!=="tunnel"&&Ot(e,o.pts).d<1e-4);return r&&!(n.k==="bridge"&&r.k==="path"&&Math.abs(un(r,e)-St(...e))<1e-4)?un(r,e):null});return t.some(e=>e!=null)&&(n.deck=t),n.k==="tunnel"&&(n.deck=n.pts.map((e,i)=>t[i]??St(...e))),n.k==="board"&&n.pts.length>1?Pg(n):(Ag(n),n)}function un(n,t){if(n.k==="bridge")return yc(n,t);if(n.pts.length===1)return n.deck?.[0]??St(...t);if(!n.deck)return St(...t);let{i:e,t:i}=Ot(t,n.pts);if(n.k==="tunnel")return Se.lerp(n.deck[0],n.deck[1],i);if(n.planks){let o=n.planks[e];if(!o)return n.deck.at(-1);let a=i*(o.length-1),c=Math.min(o.length-2,Math.floor(a));return Se.lerp(o[c],o[c+1],a-c)}if(n.deck[e]==null&&n.deck[e+1]==null)return St(...t);let s=n.deck[e]??St(...n.pts[e]),r=n.deck[e+1]??St(...n.pts[e+1]);return Math.max(St(...t),Jd(n.pts[e],n.pts[e+1],i,s,r))}function Qr(n){let t=cn(n.pts);if(n.k==="cable"&&t.length>1){let e=t[0].y,i=t.at(-1).y;t.forEach((s,r)=>s.y=e+(i-e)*r/(t.length-1)+.68)}else if(n.planks){let e=0;for(let i of n.planks)for(let s=0;s<i.length-1;s++)t[e++].y=i[s];t.at(-1).y=n.deck.at(-1)}else if(t.length>1&&(n.k==="bridge"||n.deck))for(let e of t)e.y=un(n,[e.x,e.z]);return t}function Ln(n){let t=Qr(n),e=0,i=0,s=0;for(let r=1;r<t.length;r++){let o=t[r-1],a=t[r],c=a.y-o.y;e+=o.distanceTo(a),i+=Math.max(0,c),s=Math.max(s,Math.abs(c)/(Math.hypot(a.x-o.x,a.z-o.z)||1))}return{path:t,km:e,rise:i,grade:s}}function ih(n,t){let e=[],i=(s,r,o,a,c,h)=>{r<=o+t&&e.push({q:s,d:r,name:a,y:c,source:h,gap:Math.max(0,r-o)})};if(lr){let s=Ot(n,lr),[,r,o]=cg(s.q[1]);Eh(...s.q)>=1&&i(s.q,s.d,o,"\u5929\u7136\u6EAA\u6D41",r+.006,lr)}if(It.lakeJoin){let s=It.lakeJoin(n,t);s&&i(s,st(n,s),.075,It.sea?"\u6D77\u5CB8":"\u6E56\u6CCA",cr[0][4],cr[0])}else for(let s of cr){let r=ag(...n,s);if(r>1+t/Math.min(s[2],s[3]))continue;let o=r<.96?n:n.map((a,c)=>s[c]+(a-s[c])*.96/r);i(o,st(n,o),.075,"\u6E56\u6CCA",s[4],s)}for(let s of y.works)if(s.k==="river"){let r=Ot(n,s.pts),o=s.heights?Dh(s,r.q):St(...r.q)+.024;i(r.q,r.d,s.r*.45,"\u65E2\u6709\u6CB3\u9053",o,s)}return e.sort((s,r)=>s.gap-r.gap||s.d-r.d)[0]}function Dh(n,t){let e=Ot(t,n.pts),i=e.i;return Se.lerp(n.heights[i],n.heights[i+1]??n.heights[i],e.t)}function Ug(n){let t=n.intersectObjects([Mr,Rh,...ss,...ve.children.filter(s=>s.userData.work?.k==="river")])[0];if(!t)return;let e=[t.point.x,t.point.z],i=ih(e,Ie(11*ie/innerWidth,.08,.25));return{p:i?.q||e,name:i?.name||"\u5730\u9762",y:i?Ch(i.y):t.point.y}}function Hw(n,t,e){let i=y.works.filter(r=>r.k==="bridge");if(!i.length)return"";let s=Mg(n);for(let r of i){for(let[o,a]of r.pts.entries()){if(r.deck?.[o]!=null)continue;if(Ot(a,e).d<n.r+Math.SQRT2*.036)return"\u958B\u6316\u7BC4\u570D\u78B0\u5230\u6A4B\u53F0\uFF0C\u8ACB\u5F80\u6A4B\u4E2D\u592E\u79FB\u52D5\u6216\u7E2E\u5C0F\u534A\u5F91";let c=(a[0]+2)*at,h=(a[1]+8)*at;for(let l=Math.floor(c);l<=Math.ceil(c);l++)for(let u=Math.floor(h);u<=Math.ceil(h);u++)if(s.has(u*(tn+1)+l))return"\u958B\u6316\u6703\u5F71\u97FF\u6A4B\u53F0\u5730\u57FA\uFF0C\u8ACB\u79FB\u958B\u6CB3\u9053\u6216\u7E2E\u5C0F\u534A\u5F91"}for(let o of t){let a=[o.x,o.z],c=Ot(a,r.pts);if(c.d<=n.r*.45+Ps(r)&&Dh(n,a)+.02>yc(r,c.q))return"\u6CB3\u9053\u6C34\u4F4D\u904E\u9AD8\uFF0C\u8ACB\u6539\u5F9E\u8F03\u9AD8\u7684\u6A4B\u6BB5\u4E0B\u65B9\u7A7F\u904E"}}return""}function Gw(n,t){let e=n.pts.map(r=>ih(r,0));n.heights=n.pts.map((r,o)=>e[o]?.y??Math.max(.107,St(...r)-n.depth+.024));let i=t.map(r=>[r.x,r.z]);for(let r of y.works)if(r.k==="river"&&i.every(o=>Ot(o,r.pts).d<r.r*.25))return"\u8ACB\u52FF\u6CBF\u65E2\u6709\u6CB3\u9053\u91CD\u8907\u958B\u6316";return!(e.some(r=>r?.name==="\u6E56\u6CCA")&&e.some(r=>r?.name==="\u5929\u7136\u6EAA\u6D41"))&&i.every(r=>Dn(...r)>0)&&!e.some(r=>r?.name==="\u65E2\u6709\u6CB3\u9053")?"\u8ACB\u9078\u64C7\u5CB8\u4E0A\u6216\u53E6\u4E00\u689D\u6CB3\u9053":Hw(n,t,i)}function sh(n){return Hi(n)&&!nn(...n)}function Hi(n){return Dn(...n)>0||y.works.some(t=>t.k==="river"&&Ot(n,t.pts).d<t.r*.52)}var bc={dirt:["\u6CE5\u571F",420],concrete:["\u6C34\u6CE5",790],gravel:["\u788E\u77F3",590]},rh="dirt",bd={};function Ww(n){if(bd[n])return bd[n];let t=document.createElement("canvas");t.width=256,t.height=512;let e=t.getContext("2d"),i=31,s=()=>(i=i*48271%2147483647)/2147483647;e.fillStyle={dirt:"#dea35f",concrete:"#c9c6bc",gravel:"#938a77"}[n],e.fillRect(0,0,256,512);for(let o=0;o<12500;o++)e.fillStyle=s()<.5?"#74442b28":"#fff5dc38",e.fillRect(s()*256,s()*512,s()*4+1,s()*2+1);if(n==="concrete"){for(let o=0;o<4;o++){let a=o*128;e.fillStyle="#736b62",e.fillRect(0,a,256,4),e.fillStyle="#f4ece0",e.fillRect(0,a+4,256,2)}for(let o of[12,241])e.fillStyle="#938c80",e.fillRect(o,0,3,512)}else for(let o=0;o<(n==="gravel"?1900:330);o++){let a=s()*256,c=s()*512,h=s()*3,l=n==="gravel"?2+s()*6:1+s()*3;for(let u of[2,0])e.fillStyle=u?"#57432f9a":["#b6a78b","#dbcfad","#837863","#e1c294","#a59e94"][o%5],e.beginPath(),e.ellipse(a,c+u,l,l*.68,h,0,Math.PI*2),e.fill()}let r=new Ks(t);return r.wrapT=Po,r.colorSpace=fn,r.anisotropy=4,bd[n]=r}function Zo(n,t,e,i){let s=document.createElement("canvas");s.width=512,s.height=112;let r=s.getContext("2d");r.fillStyle="#103e36",r.fillRect(0,0,512,112),r.strokeStyle="#fbe1a7",r.lineWidth=6,r.strokeRect(4,4,504,104),r.fillStyle="#fff3cf",r.textAlign="center",r.font="bold 76px Microsoft JhengHei",r.fillText(e,256,82);let o=xe(n,new $s(i,i*.219),16777215,t,!0);o.material.map=new Ks(s),o.material.map.colorSpace=fn,o.userData.sign=!0}function As(n,t=0){let e=n.children.slice(t).filter(h=>!h.userData.vehicle&&h.isMesh&&h.material.isMeshStandardMaterial&&!h.material.map);if(!e.length)return;let i=[],s=[],r=[],o=[];for(let h of e){h.updateMatrix();let l=h.geometry.applyMatrix4(h.matrix),u=i.length/3,{position:f,normal:d}=l.attributes;for(let g=0;g<f.count;g++)i.push(f.getX(g),f.getY(g),f.getZ(g)),s.push(d.getX(g),d.getY(g),d.getZ(g)),r.push(h.material.color.r,h.material.color.g,h.material.color.b);for(let g=0;g<(l.index?.count??f.count);g++)o.push(u+(l.index?l.index.getX(g):g));n.remove(h),l.dispose(),h.material.dispose()}let a=new ee;for(let[h,l]of[["position",i],["normal",s],["color",r]])a.setAttribute(h,new $t(l,3));a.setIndex(o);let c=xe(n,a,16777215,new nt);return c.material.vertexColors=!0,c.material.roughness=.83,c}function Ng(n,t,e){let i=new Ke;Bt(i,new nt(0,-.054,0),.015,.108,.015,3228498),Bt(i,new nt(0,-.108,0),.2,.026,.18,e),Bt(i,new nt(0,-.167,0),.178,.097,.158,10279660),Bt(i,new nt(0,-.239,0),.2,.065,.18,e);for(let r of[-.087,.087])for(let o of[-.078,.078])Bt(i,new nt(r,-.16,o),.013,.11,.013,2571592);let s=As(i);return s.position.copy(t),n.add(s),s}var Ce=0,mr=n=>(n.turn||0)*Math.PI/2;function An(n,[t,e],i=!1){let[s,r]=n.pts[0],o=mr(n)*(i?-1:1),a=Math.round(Math.cos(o)),c=Math.round(Math.sin(o));return[s+a*(t-s)+c*(e-r),r-c*(t-s)+a*(e-r)]}function Xw(n,t){let[e,i,s,r]=n.rect.map(m=>m/at),o=n.level,a=i-e,c=r-s,h=(e+i)/2,l=(s+r)/2,u=t===Te,f=u?16767592:12698556,d=o;for(let m=n.rect[0];m<=n.rect[1];m++)for(let p=n.rect[2];p<=n.rect[3];p++)d=Math.min(d,St(m/at,p/at,In.attributes.position));d-=.025,Bt(t,new nt(h,(d+o-.022)/2,l),a-.016,o-.022-d,c-.016,u?12883017:8620422),Bt(t,new nt(h,o-.018,l),a,.014,c,u?14396752:6450024);let g=Math.round(a/.2),x=Math.round(c/.2);for(let m=0;m<g;m++)for(let p=0;p<x;p++){let w=new nt(e+a*(m+.5)/g,o-.006,s+c*(p+.5)/x);Bt(t,w,a/g-.003,.012,c/x-.003,(m+p)%2||u?f:12106935)}}function qw(n,t){if(n.k==="slab")return Xw(n,t);let[e,i,s,r]=n.rect.map(w=>w/at),o=n.level,a=i-e,c=r-s,h=(e+i)/2,l=(s+r)/2,u=n.turn%2,f=t===Te?16761680:7749929,d=Math.round((u?a:c)/.085),g=(u?a:c)/d;for(let w=0;w<d;w++){let v=new nt(u?e+(w+.5)*g:h,o-.018,u?l:s+(w+.5)*g);Bt(t,v,u?g-.003:a,.036,u?c:g-.003,t===Te?16767592:[14064217,12683088,13209170,13802083][w%4])}let x=Math.ceil(a/.43),m=Math.ceil(c/.43),p=[];for(let w=0;w<=x;w++){let v=e+.055+w*(a-.11)/x;Bt(t,new nt(v,o-.062,l),.065,.055,c,f);for(let _=0;_<=m;_++){let C=s+.055+_*(c-.11)/m;w||Bt(t,new nt(h,o-.061,C),a,.052,.065,f);let T=St(v,C,In.attributes.position)-.045,E=new nt(v,o-.055,C),I=new nt(v,T,C);Bt(t,E.clone().lerp(I,.5),.065,E.y-T,.065,f),Bt(t,new nt(v,T+.04,C),.104,.09,.104,7367008);for(let S of[_&&p.at(-1),w&&p.at(-m-1)]){if(!S)continue;let b=Math.max(T,S.foot)+.1;E.y-b<.22||(En(t,new nt(v,b,C),S.top,.031,f),En(t,new nt(S.top.x,b,S.top.z),E,.031,f))}p.push({top:E,foot:T})}}}var Kd=n=>It.sea?Ch(cr[n][4]):cr[n][4];function Yw(n,t,e){let i=t===Te?dt||Z==="demolish"?16730421:16768086:null,[s,r]=n.pts[0],o=e??St(s,r),a=mr(n),c=(p,w,v,_,C,T,E)=>{let[I,S]=An(n,[s+p,r+v]);Bt(t,new nt(I,o+w,S),_,C,T,i||E,a)};c(0,.035,0,.4,.08,.4,9659199);for(let p of[-.156,.156])for(let w of[-.13,.13])c(p,.18,w,.028,.24,.028,7882281);if(c(0,.302,0,.42,.045,.36,1070944),c(0,.334,0,.36,.025,.28,2655617),c(0,.15,-.1,.28,.14,.07,15779461),c(0,.228,-.1,.31,.024,.1,7882281),!n.berth)return;let{q:h,lake:l}=n.berth,u=Kd(l),f=new nt(s,o+.065,r),d=new nt(h[0],u+.075,h[1]),g=f.clone().lerp(d,1-.17/f.distanceTo(d));g.y=d.y;let x=Math.ceil(f.distanceTo(g)/.065),m=Math.atan2(d.x-s,d.z-r);for(let p=1;p<=x;p++){let w=f.clone().lerp(g,p/x);if(Bt(t,w,.18,.036,f.distanceTo(g)/x+.003,i||(p%2?12552534:14066539),m),p%3===0||p===x)for(let v of[-1,1]){let _=w.clone().add(new nt(.091*v*Math.cos(m),-.067,-.091*v*Math.sin(m)));Bt(t,_,.026,.29,.026,i||6503985,m),_.y+=.15,Bt(t,_,.032,.02,.032,i||16767616,m)}}}function Zw(n){let t=ve.children.length,e=(s,r,o,a,c,h,l)=>Bt(ve,new nt(s,r,o),a,c,h,l);e(0,.022,0,.168,.065,.36,1263717),e(0,.061,0,.18,.026,.365,16760133),e(0,.093,-.012,.152,.048,.263,16774093),e(0,.146,-.012,.144,.066,.254,2380645);for(let s of[-.137,-.051,.035,.113])e(0,.147,s,.153,.074,.012,16774093);e(0,.188,-.012,.177,.025,.29,15291952),e(0,.223,-.08,.042,.05,.044,16774093),e(0,.251,-.08,.046,.012,.048,2309192);for(let s of[-1,1])for(let r of[-.1,.095])e(s*.085,.07,r,.015,.042,.05,15291952);let i=As(ve,t);i.userData.work=n,cp.set(n,i)}function Jw(){for(let n of di){let t=cp.get(n),{q:e,yaw:i}=e1(n);t.position.set(e[0],Kd(n.berth.lake)+.01,e[1]),t.rotation.y=i}}function Td(n,t,e){if(bn(n.k))return qw(n,t);if(!oe(n.k))return Ed(n,t);if(n.entry&&ks(n.k)&&st(n.entry,n.pts[0])>.001){let o=cn([n.entry,...zh(n,n.entry)]);for(let a of o)a.y=Eg(n,[a.x,a.z]);for(let a=1;a<o.length;a++){let c=o[a],h=o[a-1];if(!(st([c.x,c.z],[h.x,h.z])<1e-6)){if(nn(...n.pts[0])||Math.abs(c.y-h.y)>.018){Bt(t,c.clone().lerp(h,.5).add(new nt(0,.022,0)),.106,.038,c.distanceTo(h)+.004,13085304).lookAt(h.clone().add(new nt(0,.022,0)));continue}Bt(t,c.clone().add(new nt(0,.022,0)),.106,.038,.05,13085304,Math.atan2(c.x-h.x,c.z-h.z))}}}let i=t.children.length;if(n.k==="dock")return Yw(n,t,e);if(Ed(n,t,e),!n.turn)return;let s=an(n.pts[0]),r=new nt(0,1,0);for(let o of t.children.slice(i))o.userData.vehicle||(o.position.sub(s).applyAxisAngle(r,mr(n)).add(s),o.rotateOnWorldAxis(r,mr(n)))}function $w(n,t,e,i){let s=t.clone();s.y-=.036,Bt(n,s,.23,.034,.042,7422760,i);for(let r of[-1,1]){let o=s.clone().addScaledVector(e,.078*r),a=je(o.x,o.z,In.attributes.position)-.025,c=o.y-a;c<.018||(Bt(n,new nt(o.x,a+c/2,o.z),.033,c,.033,6635563,i),c>.13&&En(n,o.clone().add(new nt(0,-Math.min(.21,c*.8),0)),s.clone().addScaledVector(e,-r*.045),.021,11762500))}}function Kw(n,t,e){let i=Qr(n),s=[i[0],i.at(-1)];if(t===Te){let r=new ws(new ee().setFromPoints(s),new Bl({color:e,dashSize:.12,gapSize:.06,depthTest:!1,transparent:!0}));r.computeLineDistances(),r.renderOrder=35,t.add(r)}for(let[r,o]of s.entries()){let a=s[1-r].clone().sub(o);a.y=0,a.normalize();let c=new nt(a.z,0,-a.x),h=Math.atan2(a.x,a.z),l=(d,g,x)=>o.clone().addScaledVector(c,d).addScaledVector(a,x).add(new nt(0,g,0)),u=(d,g,x,m,p,w,v)=>Bt(t,l(d,g,x),m,p,w,e||v,h);u(0,.012,.02,.29,.034,.34,11440752),u(0,.084,-.041,.204,.12,.019,1515045);let f=xe(t,new Xa(.102,24),e||1515045,l(0,.135,-.05));f.rotation.y=h+Math.PI;for(let d of[-1,1])u(d*.125,.06,.068,.049,.17,.29,8682608),u(d*.126,.026,-.043,.069,.056,.093,12297601),u(d*.122,.132,-.084,.021,.036,.02,16762720);for(let d=0;d<12;d++){let g=d*Math.PI/12,x=(d+1)*Math.PI/12;u(.126*Math.cos((g+x)/2),.135+.126*Math.sin((g+x)/2),.07,.052,.034,.296,d%2?14205855:11379343).rotateZ((g+x)/2)}u(0,.252,-.075,.058,.047,.036,14863512),n.closed&&u(0,.089,-.093,.235,.036,.021,13192246)}}function Ed(n,t,e){let{k:i,pts:s}=n;if(!s.length)return;let r=t===Te?dt||Z==="demolish"?16730421:16768086:null;if(i==="street")return d1(s,t,r,n);if(i==="cable"){let l=r||(n.closed?7897983:14830633),u=s.map(f=>an(f,.68));for(let f of u){Bt(t,f.clone().add(new nt(0,-.65,0)),.34,.085,.34,8746343);for(let d of[-1,1])Bt(t,f.clone().add(new nt(.135*d,-.32,0)),.036,.64,.036,4282213);Bt(t,f.clone().add(new nt(0,.033,0)),.39,.067,.31,l)}for(let f of uh.get(n)||[]){let d=cn(f).map(g=>g.add(new nt(0,.032,0)));for(let g=1;g<d.length;g++)En(t,d[g-1],d[g],.09,13085304)}u.length===2&&(En(t,...u,.021,r||2504513),Ng(t,u[0].clone().lerp(u[1],t===Te?.5:0),l));return}if(oe(i)){let l=an(s[0]),u=8406316,f=16769195,d=1533785;e!=null&&(l.y=e);let g=(v,_,C)=>l.clone().add(new nt(v,_,C)),x=(v,_,C,T,E,I,S)=>Bt(t,g(v,_,C),T,E,I,r||S);if(i==="parking"||i==="bus"||i==="center"){let v=i==="parking",_=i==="center",C=pp(i,Ui(n));if(x(0,.01,0,C,.13,hh,9997173),x(0,.079,0,C,.026,hh,_?14137733:6449514),_){for(let T=-1;T<=1;T++){let E=T===0?.55:.38,I=T*.364;x(I,.1+E/2,0,.36,E,.56,15517579);for(let S of[-1,1]){x(I+S*.147,.1+E/2,.3,.034,E,.037,u),x(I+S*.066,.268,.294,.109,.245,.03,3695208),x(I+S*.066,.29,.314,.11,.014,.015,16372631);let b=x(I,.189+E,S*.171,.42,.045,.414,T===0?1401175:3176040);b.rotation.x=S*.47;for(let P=-2;P<=2;P++)En(t,g(I+.09*P,E+.31,0),g(I+.09*P,E+.113,S*.365),.016,r||4294005)}x(I,E+.303,0,.453,.032,.05,1592392)}x(0,.508,.317,.51,.135,.056,u),Zo(t,g(0,.508,.347),"\u904A\u5BA2\u4E2D\u5FC3",.5);for(let T=0;T<3;T++)x(0,.13-T*.017,.333+T*.067,.407,.031,.075,13153943);for(let T of[-.44,.44]){x(T,.137,.423,.255,.092,.082,u);for(let E=-2;E<=2;E++)xe(t,new js(.044,0),E%2?16030539:8498494,g(T+E*.044,.192,.42))}for(let T of[-1,0,1]){let E=T*.364,I=T===0?.55:.38;for(let S=0;S<6;S++){let b=.55-S*.099;x(E,I+.112+S*.027,0,.351,.027,b,S%2?9853749:11627838)}for(let S of[-1,1])x(E+S*.145,.295,-.286,.03,.39,.028,u),x(E+S*.072,.314,-.294,.121,.172,.019,3430245),x(E+S*.072,.32,-.31,.009,.188,.018,f),x(E+S*.072,.29,-.311,.125,.012,.019,f);if(x(E,.418,-.31,.317,.034,.065,u),T){x(E,.414,.31,.31,.03,.062,u);for(let S of[-1,1])x(E+S*.068,.276,.313,.012,.264,.015,f),x(E+T*.183,.31,S*.135,.02,.185,.172,4088683),x(E+T*.2,.309,S*.135,.019,.014,.192,f),x(E+T*.2,.309,S*.135,.018,.204,.014,f)}}x(0,.411,.385,.453,.024,.186,2319963).rotation.x=.11;for(let T of[-1,1])x(T*.186,.265,.45,.024,.28,.025,u),x(T*.186,.167,.45,.041,.07,.042,8549225),x(T*.133,.369,.41,.029,.055,.031,16764790),En(t,g(T*.186,.321,.453),g(T*.11,.39,.453),.017,u),x(T*.02,.259,.32,.009,.05,.017,16768392),x(T*.084,.599,.286,.115,.079,.013,3169635);for(let T of[-.298,-.233])x(T,.183,.453,.012,.18,.018,u);x(-.266,.258,.453,.109,.091,.019,16777167),x(-.266,.309,.453,.137,.015,.054,d);for(let T=-1;T<=1;T++)x(-.266+T*.025,.257,.467,.022,.043,.009,T?6725492:4955297)}else if(v){let T=Ui(n)/4;for(let E=-T;E<=T;E++)for(let I of[-1,1])x(E*.197,.097,I*.334,.011,.007,.298,16774606);for(let E=0;E<Ui(n);E++){let I=[15108662,15722970,3770530,12930106,6386802,15589017][E%6],S=E%2,[b,P]=up(n,E),U=-Math.sign(P),V=t.children.length,H=(N,q,rt,K,ct,vt,Tt)=>x(b+N,q,P+rt*U,K,ct,vt,Tt);H(0,.134,0,.131,.035,.246,2635844),H(0,.163,0,.138,.054,.248,I),H(0,.189,.08,.132,.012,.08,I),H(0,.202,-.012,.122,.049,S?.166:.134,2179928),H(0,.232,-.014,.123,.015,S?.159:.116,I),H(0,.213,S?.073:.057,.119,.05,.013,3696500).rotation.x=-U*.41,H(0,.154,.126,.064,.024,.007,1649203);for(let N of[-1,1]){H(N*.045,.172,.126,.035,.018,.009,16773044),H(N*.051,.17,-.126,.028,.02,.009,12333334),H(N*.072,.198,.045,.021,.013,.018,I),H(N*.061,.206,-.012,.007,.045,.009,I),S&&H(N*.045,.245,-.01,.008,.011,.139,3426133);for(let q of[-1,1])for(let[rt,K,ct]of[[.031,.063,1911345],[.016,.075,12764604]])xe(t,new Kn(rt,rt,rt>.02?.023:.005,10),ct,g(b+N*K,.123,P+q*.078)).rotation.z=Math.PI/2}t===ve&&K0(As(t,V),l,b,P,E,"parking",U<0?Math.PI:0)}for(let E=-T;E<T;E++)for(let I of[-1,1])x((E+.5)*.197,.105,I*.47,.12,.023,.027,14537129);x(.08-C/2,.251,.32,.024,.32,.023,u),Zo(t,g(.08-C/2,.41,.34),"P "+Ui(n)+" \u683C",.34)}else{x(0,.111,-.23,1.1,.044,.39,12761253);for(let E of[-.32,.32])x(E,.288,-.28,.032,.304,.035,u);x(0,.447,-.25,.814,.046,.33,d),x(0,.204,-.202,.53,.042,.087,u),Zo(t,g(0,.42,-.074),"\u516C\u8ECA\u7AD9",.37);let T=t.children.length;x(0,.222,.22,.726,.195,.205,15982229),x(0,.281,.22,.732,.085,.212,2377049),x(0,.343,.22,.733,.04,.218,16642245),x(0,.177,.22,.738,.04,.217,d);for(let E=-3;E<=3;E++)x(E*.103,.281,.327,.012,.093,.01,14539978);for(let E of[-1,1])for(let I of[-1,1])xe(t,new Kn(.06,.06,.036,12),2437691,g(E*.225,.147,.22+.099*I)).rotation.x=Math.PI/2;for(let E of[-1,1]){x(E*.374,.294,.341,.026,.039,.026,2177346);for(let I of[-1,1])xe(t,new Kn(.032,.032,.012,12),13683643,g(E*.225,.149,.22+I*.121)).rotation.x=Math.PI/2,x(E*.371,.22,.22+I*.068,.019,.026,.045,E>0?16774862:14108720)}x(0,.373,.22,.208,.041,.121,12174775);for(let E=-3;E<=3;E++)x(E*.024,.395,.22,.01,.008,.092,6518396);for(let E of[-1,1]){x(.306,.231,.22+E*.111,.085,.18,.012,1786184);for(let I of[-1,1])x(.306+.02*I,.24,.22+E*.119,.031,.136,.008,5342865);x(0,.208,.22+E*.111,.493,.013,.009,4557173),x(E*.371,.155,.22,.021,.033,.18,2507337)}if(x(.372,.313,.22,.01,.03,.109,15440702),t===ve){let E=As(t,T);K0(E,l,0,.22,0,"bus",Math.PI/2);let I=E.clone();I.userData.slot=1,t.add(I)}for(let E of[-1,1])x(E*.153,.293,-.302,.284,.215,.014,7576726),x(E*.21,.169,-.204,.023,.091,.06,u);x(0,.228,-.24,.533,.075,.017,u);for(let E=-5;E<=5;E++)x(.072*E,.474,-.25,.012,.012,.34,5217417);x(-.454,.291,-.096,.018,.337,.019,3296841),xe(t,new Kn(.059,.059,.018,12),15181891,g(-.454,.45,-.096)).rotation.x=Math.PI/2}return}let m=i==="lodge"?.61:i==="tap"?.24:.4;x(0,.022,0,m+.05,.115,m*.85,8680040);for(let v=0;v<3;v++)x(0,.021+v*.021,m*.47-v*.036,m*.51,.036,.075,12232585);if(i==="toilet"){x(0,.219,0,.39,.285,.31,f);for(let v of[-1,1])x(v*.095,.193,.158,.145,.229,.014,v<0?2517638:d),x(v*.048,.19,.169,.014,.014,.012,16765048),x(v*.095,.265,.168,.076,.026,.01,12445422);x(0,.373,0,.46,.036,.39,d),Zo(t,g(0,.346,.2),"\u5EC1\u6240 WC",.27);return}if(i==="tap"){x(0,.109,0,.23,.058,.16,13357494),x(0,.14,.014,.19,.012,.094,2603981),x(0,.195,-.064,.16,.18,.04,d),x(0,.228,-.02,.026,.028,.082,12242120),x(0,.183,.019,.009,.073,.009,6545919),x(0,.298,-.064,.22,.025,.085,u);for(let v of[-1,1])x(.103*v,.151,.012,.019,.032,.14,15589564),x(.08*v,.191,-.085,.018,.213,.02,u),x(v*.053,.232,-.032,.026,.015,.038,6006445);x(0,.15,.085,.197,.028,.015,15062968),x(0,.249,-.015,.047,.012,.015,11617328);for(let v of[-1,1])x(0,.326,-.064+.04*v,.273,.017,.101,d).rotation.x=v*.32;return}for(let v=0;v<8;v++)x(0,.086,(v-3.5)*m*.1,m,.017,m*.094,v%2?13470290:11893064);let p=i==="lodge"?.44:.36;for(let v of[-1,1])for(let _ of[-1,1])x(v*m*.43,p/2+.04,_*m*.32,.032,p-.065,.032,u),x(v*m*.43,.11,_*m*.32,.051,.06,.051,6843235);if(i==="hut"){for(let v of[-1,1]){for(let _ of[-1,1])En(t,g(v*.17,.261,_*.128),g(v*.086,.338,_*.128),.016,u),En(t,g(v*.17,.261,_*.128),g(v*.17,.338,_*.05),.016,u),En(t,g(v*.254,.371,_*.254),g(v*.039,.538,_*.039),.018,6728589);x(v*.172,.317,0,.02,.032,.329,u),x(0,.317,v*.132,.373,.031,.022,u),x(v*.144,.151,0,.069,.022,.222,u),x(v*.162,.128,0,.021,.08,.177,u),x(v*.17,.202,0,.024,.025,.25,u)}x(0,.2,0,.131,.024,.142,12546113),x(0,.14,0,.036,.116,.036,u);for(let v=0;v<5;v++){let _=.54-v*.083;xe(t,new Kn((_-.095)*.71,_*.71,.046,4),r||(v%2?d:2654575),g(0,p+v*.037,0)).rotation.y=Math.PI/4}xe(t,new Qi(.028,8,6),r||15052882,g(0,.55,0));return}x(0,(p+.08)/2,0,m*.86,p-.08,m*.63,f);for(let v of[-1,1])x(v*m*.247,p*.63,m*.33,m*.21,.123,.021,u),x(v*m*.247,p*.63,m*.35,m*.16,.086,.013,4285546),x(v*m*.247,p*.63,m*.365,.012,.091,.01,f);x(0,.19,m*.33,.089,.19,.023,u),x(.025,.18,m*.36,.012,.012,.017,15842898);let w=m*.22;for(let v of[-1,1]){for(let _=0;_<5;_++)x(v*m*.433,.132+_*.057,0,.009,.01,m*.63,13076554),x(0,.132+_*.057,-m*.32,m*.85,.011,.01,13076554);x(v*m*.211,.249,-m*.343,m*.24,.121,.021,u),x(v*m*.211,.249,-m*.362,m*.19,.09,.012,3232090),x(v*m*.211,.249,-m*.38,.011,.097,.012,f),x(v*m*.447,.243,0,.029,.137,m*.31,u),x(v*m*.477,.243,0,.014,.101,m*.25,3628645),x(v*m*.49,.243,0,.012,.111,.013,f),x(v*m*.49,.24,0,.012,.012,m*.25,f);for(let _=0;_<5;_++)x(v*m*.43,p+w*(_+.49)/5,0,.015,w/5,m*.71*(1-_/5),_%2?u:11299133)}if(i==="lodge"){x(0,.118,.237,.537,.034,.107,12155974);for(let v of[-1,1]){for(let _=0;_<5;_++)x(v*(.077+.044*_),.165,.282,.011,.077,.012,u);x(v*.165,.208,.282,.195,.021,.022,u);for(let _=0;_<3;_++){let C=xe(t,new Kn(.021,.021,.126,8),9985848,g(v*.276,.114+_*.038,-.091));C.rotation.x=Math.PI/2}}Zo(t,g(0,.342,.232),"\u5C71 \u838A",.174)}else{for(let v=0;v<4;v++){let _=-.113+.067*v;x(_,.226,.224,.053,.019,.04,12154680);for(let C=0;C<2;C++)xe(t,new js(.013,0),[16757799,15557163,8764473,16308826][v],g(_+(C-.5)*.027,.244,.229))}Zo(t,g(0,.155,.224),"\u767B\u5C71\u88DC\u7D66",.247)}for(let v of[-1,1]){let _=x(0,p+w*.5,v*m*.21,m*1.14,.035,m*.51,i==="shop"?12143405:3428452);_.rotation.x=v*.49;for(let C=-4;C<=4;C++)En(t,g(C*m*.128,p+w+.026,0),g(C*m*.128,p+.019,v*m*.43),.012,r||(i==="shop"?15174218:5863042))}if(x(0,p+w+.018,0,m*1.19,.04,.043,u),i==="shop"){for(let v=-3;v<=3;v++){let _=v%2?16770991:14832940;x(v*.05,.312,.188,.05,.021,.143,_).rotation.x=.22,x(v*.05,.28,.254,.05,.04,.012,_)}x(0,.146,.198,.35,.096,.046,u),x(0,.2,.19,.371,.018,.107,f);for(let v=0;v<5;v++)x(-.128+v*.05,.226,.2,.027,.035,.03,[11123013,15488813,16761912][v%3])}else{x(-.173,.545,-.087,.065,.242,.075,9982527),x(-.173,.667,-.087,.084,.032,.087,6307893),x(0,.34,.212,.174,.055,.034,u);for(let v of[-1,1])x(v*.064,.283,.234,.024,.043,.026,16764503)}return}if(dr(i)&&t===Te)for(let l of s){let u=xe(t,new Qs(n.r*.92,n.r,64),r,an(l,.12),!0);u.rotation.x=-Math.PI/2,u.material.depthTest=!1,u.renderOrder=6}if(dr(i)&&i!=="river")return;let o=Qr(n);if(o.length<2)return;let a=r||(n.closed?5455169:i==="river"?2276834:Ft[i][4]);if(i==="tunnel")return Kw(n,t,r);if(i==="path"&&t===ve){let l=[],u=[],f=[],d=[],g=0;for(let p=0;p<o.length;p++){p&&(g+=o[p].distanceTo(o[p-1]));let w=o[p],v=o[Math.min(p+1,o.length-1)].clone().sub(o[Math.max(0,p-1)]),_=new nt(v.z,0,-v.x).normalize();for(let C=0;C<4;C++){let T=w.clone().addScaledVector(_,[-.08,-.055,.055,.08][C]*(1+.055*Math.sin(p*.62)));T.y=(n.deck?Math.max(w.y,St(T.x,T.z)):St(T.x,T.z))+(C===0||C===3?.012:.028);let E=l.push(T)-1;d.push(C/3,g/.31),new ft(n.closed?5455169:C===0||C===3?9859921:16777215).multiplyScalar(.94+.06*Math.sin(p)).toArray(f,E*3),p&&C&&u.push(E-5,E-4,E,E-5,E,E-1)}if(p%5===2&&!n.deck){let C=w.clone().addScaledVector(_,p%2?.068:-.068);C.y=St(C.x,C.z)+.029,xe(t,new js(.016,0),12166535,C).scale.set(1.4,.64,1)}if(p%31===8&&!n.deck){let C=w.clone().addScaledVector(_,.121);C.y=St(C.x,C.z),Bt(t,C.clone().add(new nt(0,.086,0)),.02,.18,.02,7750187),Bt(t,C.clone().add(new nt(0,.155,0)),.127,.044,.024,10180136),Bt(t,C.clone().add(new nt(0,.155,.013)),.064,.009,.007,16769444)}}let x=new ee().setFromPoints(l);x.setIndex(u),x.setAttribute("color",new $t(f,3)),x.setAttribute("uv",new $t(d,2));let m=xe(t,x,16777215,new nt,!0);m.material.vertexColors=!0,m.material.side=Ge,m.material.map=Ww(n.paving||"dirt");return}if(i==="river"&&t===ve)return;if(i==="river"&&n.heights){let l=[],u=[],f=[];for(let x=0;x<o.length;x++){let m=o[x],p=[m.x,m.z],w=Ch(Dh(n,p)),v=o[Math.min(x+1,o.length-1)].clone().sub(o[Math.max(x-1,0)]),_=new nt(v.z,0,-v.x).normalize();for(let C=-1;C<=1;C++){let T=m.clone().addScaledVector(_,C*n.r*.45);T.y=w;let E=l.push(T)-1;new ft(r||(C===0?2268348:8643279)).toArray(f,E*3),x&&C>-1&&u.push(E-4,E-3,E,E-4,E,E-1)}}let d=new ee().setFromPoints(l);d.setIndex(u),d.setAttribute("color",new $t(f,3));let g=xe(t,d,16777215,new nt,!0);g.material.vertexColors=!0,g.material.side=Ge,g.material.depthTest=!1,g.renderOrder=5;return}let c=[];if(i==="board")for(let l=1;l<s.length-1;l++){let u=s[l-1],f=s[l],d=s[l+1];((f[0]-u[0])*(d[0]-f[0])+(f[1]-u[1])*(d[1]-f[1]))/(st(u,f)*st(f,d))>.95||(c.push(f),Bt(t,new nt(f[0],n.deck[l]+.006,f[1]),.2,.042,.2,r||11497533,Math.atan2(f[0]-u[0],f[1]-u[1])))}let h=o.map(l=>l.clone().add(new nt(0,i==="river"?.024:n.planks?.0075:n.landings?.0075+.0375*Rg(n,[l.x,l.z]):.045,0)));if(i==="path"||i==="river"||t===Te&&i!=="board"){let l=xe(t,new Ol(new Wa(h),h.length*2,i==="river"?n.r*.45:.055,6,!1),a,new nt,!0);if(i==="river"){let u=l.geometry.attributes.position,f=l.geometry.parameters.path;for(let d=0;d<u.count;d++){let g=f.getPointAt(Math.floor(d/7)/(h.length*2));u.setY(d,g.y+(u.getY(d)-g.y)*.07)}}return}for(let l=1;l<h.length;l++){let u=h[l-1],f=h[l],d=u.clone().lerp(f,.5),g=Math.atan2(f.x-u.x,f.z-u.z),x=new nt(Math.cos(g),0,-Math.sin(g));if(i==="stone")Bt(t,d,.17+Math.sin(l)*.008,Math.abs(f.y-u.y)+.05,.055,n.closed?a:[11775904,14077366,11053212][l%3],g),l%3===1&&Bt(t,d.clone().addScaledVector(x,.097),.025,.066,.049,8683623,g);else if(i==="ladder"){Bt(t,d,.17,.025,.027,n.closed?a:l%2?13668946:12547383,g);for(let m of[-.068,.068])En(t,u.clone().addScaledVector(x,m),f.clone().addScaledVector(x,m),.024,n.closed?a:7423014)}else{let m=Math.hypot(f.x-u.x,f.z-u.z),p=Math.abs(f.y-u.y),w=i==="board"&&p>m*.600001,v=Bt(t,d,.2,w?p+.036:.041,w?m+.003:n.landings||n.planks?u.distanceTo(f)+.001:.048,r||(n.closed?a:l%2?13932120:12155202),g);if(w?v.position.y-=p/2:(n.landings||n.planks)&&v.lookAt(f),i==="board"&&(l%5===1||l===h.length-1)&&$w(t,u,x,g),i==="board"&&c.some(_=>st(_,[d.x,d.z])<.113)||i==="board"&&y.works.some(_=>_!==n&&Me(_.k)&&_.k!=="cable"&&_.pts.some(C=>st(C,[d.x,d.z])<.135&&Ot(C,s).d<.001&&Math.abs(rr(n,C)-rr(_,C))<.001))||i==="bridge"&&(n.landings?.some((_,C)=>_&&st(s[C],[d.x,d.z])<.13)||y.works.some(_=>_!==n&&Me(_.k)&&_.k!=="cable"&&_.pts.some(C=>Ot(C,s).d<.001&&Math.abs(rr(n,C)-rr(_,C))<.001&&st(C,[d.x,d.z])<(_.k==="street"?.29:.13)))))continue;if(l%8===1&&i==="bridge")for(let _ of[-.093,.093]){let C=u.clone().addScaledVector(x,_);Bt(t,C.clone().add(new nt(0,.089,0)),.032,.193,.033,11223078,g),Bt(t,C.clone().add(new nt(0,.188,0)),.04,.025,.04,16764284,g)}for(let _ of[-.093,.093]){let C=x.clone().multiplyScalar(_).add(new nt(0,.107,0));En(t,u.clone().add(C),f.clone().add(C),.019,i==="bridge"?12206119:6766882),l%4===1&&Bt(t,u.clone().addScaledVector(C,.99).add(new nt(0,-.05,0)),.017,.12,.017,6766882)}if(i==="bridge"&&l%12===1){let _=u.y-St(u.x,u.z,In.attributes.position);_>0&&Bt(t,u.clone().add(new nt(0,-_/2,0)),.072,_,.072,7427397)}}}}var nr=[],pa=[],gr=0;function rr(n,t){if(!n||n.k==="cable"||n.k==="bridge"&&n.pts.some((i,s)=>st(t,i)<1e-4&&n.deck?.[s]==null)||n.k!=="bridge"&&!n.deck||n.deck&&y.works.some(i=>i.k==="bridge"&&!i.closed&&i.pts.some((s,r)=>i.deck?.[r]==null&&st(t,s)<1e-4)))return 0;let e=un(n,t)-St(...t);return Math.abs(e)<.001?0:e}function Fg(n){let t=(s,r,o)=>{if([s,r].some(c=>c.kind==="tunnel"&&st(o,c.a)>.001&&st(o,c.b)>.001))return!1;if(!s.bridge&&!r.bridge)return!0;let a=c=>c.work||y.works[c.id];return Math.abs(rr(a(s),o)-rr(a(r),o))<.001},e=(s,r)=>s[0]*r[1]-s[1]*r[0],i=(s,r)=>[s[0]-r[0],s[1]-r[1]];for(let s=0;s<n.length;s++){let r=n[s],o=i(r.b,r.a);for(let a of n.slice(s+1)){let c=i(a.b,a.a),h=e(o,c);if(Math.abs(h)<1e-8){for(let[d,g]of[[r,a],[a,r]])if(d.kind!=="cable")for(let x of[g.a,g.b]){let m=Ot(x,[d.a,d.b]);m.d<1e-4&&t(d,g,x)&&d.ts.push(m.t)}continue}let l=i(a.a,r.a),u=e(l,c)/h,f=e(l,o)/h;u<-1e-6||u>1.000001||f<-1e-6||f>1.000001||(r.bridge||a.bridge)&&u>1e-6&&u<1-1e-6&&f>1e-6&&f<1-1e-6||r.kind==="cable"&&u>1e-6&&u<1-1e-6||a.kind==="cable"&&f>1e-6&&f<1-1e-6||t(r,a,[r.a[0]+u*o[0],r.a[1]+u*o[1]])&&(r.ts.push(u),a.ts.push(f))}}}function jw(){Ql=null,nr=[];let n=(o,a)=>{let c=rr(a,o),h=nr.find(l=>st(l.p,o)<.001&&Math.abs(l.layer-c)<.001);return h||(h={p:o,layer:c,links:[],cost:1/0},nr.push(h)),h},t=n(Fe),e=[];uh.clear(),hr.clear(),gr=0;for(let[o,a]of y.works.entries())Me(a.k)&&!a.closed&&(hn(a.k)&&(gr+=Ln(a).km),a.pts.slice(1).forEach((c,h)=>e.push({id:o,a:a.pts[h],b:c,ts:[0,1],kind:a.k,bridge:jr(a.k)})));let i=y.works.findIndex(o=>o.k==="center");if(i>=0){let o=Ot(Fe,Wn).q;e.push({id:i,a:Fe,b:o,ts:[0,1]}),Wn.slice(1).forEach((a,c)=>e.push({id:i,a:Wn[c],b:a,ts:[0,1]}))}i>=0&&e.push({id:i,a:y.works[i].pts[0],b:Fe,ts:[0,1]});for(let o of y.works)if(o.k==="cable"&&!o.closed){let a=[];for(let c of o.pts){if(e.some(d=>d.kind!=="cable"&&Ot(c,[d.a,d.b]).d<.001))continue;let[h,l]=c,u=[h-.17,h+.17,l-.17,l+.17].map(d=>d*at),f=fh({pts:[c],rect:u},!0);!f||st(c,f.q)<.001||(e.push({id:f.id,a:c,b:f.q,ts:[0,1],kind:"path"}),a.push([c,f.q]))}uh.set(o,a)}Fg(e);function s(){nr=[t],t.links=[],t.cost=0;for(let{id:a,a:c,b:h,ts:l}of e){let u;for(let f of l.sort((d,g)=>d-g)){let d=n(c.map((g,x)=>g+(h[x]-g)*f),y.works[a]);if(u&&d!==u){let g=y.works[a].k==="cable"?st(d.p,u.p)*.28:st(d.p,u.p)+Math.abs(un(y.works[a],d.p)-un(y.works[a],u.p))*3;u.links.push({n:d,cost:g,id:a}),d.links.push({n:u,cost:g,id:a})}u=d}}t.cost=0;let o=[t];for(;o.length;){let a=o.shift();for(let{n:c,cost:h,id:l}of a.links)c.cost>a.cost+h&&(c.cost=a.cost+h,c.prev=a,c.id=l,o.push(c))}}s(),hr.clear();for(let o of nr)if(Number.isFinite(o.cost))for(let a of o.links)hr.add(y.works[a.id]);let r=!1;for(let o of y.works)if(ks(o.k)){let a=fh(o);if(x1(o,a),!a)continue;for(let c of e)if(c.id===a.id){let h=Ot(a.q,[c.a,c.b]);h.d<1e-4&&h.t>0&&h.t<1&&(c.ts.push(h.t),r=!0)}}r&&s(),pa=nr.filter(o=>o.prev).sort((o,a)=>o.cost-a.cost),lh.clear(),Jo.clear();for(let o of y.works)if(ks(o.k)&&mn(o)){lh.add(o);let{id:a}=xr.get(o);Jo.has(a)||Jo.set(a,[]),Jo.get(a).push(o)}}var ec=[];function Og(n){for(;ec.length<n;){let t=ec.length,e=new Ke,i=[15098665,2188921,13845843,4683593,15642677,4678822][t%6],s=[2317162,13198893,4536156,13322546][t%4],r=[15908744,15314553,13077086][t%3],o=2307657,a=(l,u,f,d,g,x,m)=>Bt(e,new nt(l,u,f),d,g,x,m),c=(l,u,f,d,g,x)=>xe(e,new Kn(d,d*.91,g,10),x,new nt(l,u,f));a(0,.079,0,.046,.058,.038,i),a(0,.06,0,.048,.009,.04,o),a(0,.084,-.028,.054,.063,.032,s),a(0,.08,-.047,.04,.029,.014,2506315),a(0,.111,-.033,.054,.009,.035,13410901),c(0,.112,0,.019,.012,15255927);for(let l of[-1,1])a(l*.016,.086,.021,.007,.043,.005,s),a(l*.027,.077,-.032,.009,.027,.016,7915461);xe(e,new Qi(.026,10,7),r,new nt(0,.135,.002)),a(0,.138,-.015,.042,.029,.019,4467491),a(0,.137,.025,.042,.009,.006,o);let h=t%3===1?15307298:16768927;c(0,.151,.002,t%2?.03:.037,.006,h),c(0,.16,0,.025,.017,h),c(0,.155,0,.026,.005,s),t%2&&a(0,.15,.023,.044,.005,.026,h),As(e),e.userData.limbs=[];for(let l of[-1,1]){let u=new Ke,f=new Ke;u.position.set(l*.013,.055,0),f.position.set(l*.029,.1,.001),Bt(u,new nt(0,-.023,0),.018,.046,.02,o),Bt(u,new nt(0,-.047,.005),.021,.016,.034,5519403),Bt(u,new nt(0,-.054,.005),.022,.005,.034,1778989),Bt(f,new nt(0,-.016,0),.016,.036,.022,i),En(f,new nt(0,-.03,0),new nt(0,-.045,.017),.012,r),l===1&&t%2&&(En(f,new nt(0,-.031,.022),new nt(.005,-.093,-.008),.004,14932663),Bt(f,new nt(0,-.04,.018),.008,.02,.009,o)),As(f),As(u),e.add(f,u),e.userData.limbs.push({arm:f,leg:u,side:l})}Ve.add(e),ec.push(e)}}var wc=()=>y.people.filter(n=>n.trip&&!n.finished&&(n.ticketed!==!1||y.phase==="closing")).length,Qw=["\u6625","\u590F","\u79CB","\u51AC"],tS=["\u6674\u6717","\u591A\u96F2","\u96E8\u5929","\u5C71\u9727","\u964D\u96EA"],eS=["\u2600","\u2601","\u2602","\u224B","\u2744"],Hr={cover:{value:0},season:{value:0},sunlight:{value:1}},Y0="",Cs=!0,Z0=-10;function Bg(){let n=y.season<0?Math.floor((y.day-1)/4)%4:y.season,t=y.phase==="build"?y.preview:y.hour,e=[[0,2,3,1],[0,1,2,0],[0,3,1,0],[4,4,3,4]][n][(y.day-1)%4];return{season:n,time:t,weather:y.weather<0?e:y.weather}}function ca(n,t){let e=n.material;e.userData.climate||(e.userData.climate=t,e.customProgramCacheKey=()=>t,e.onBeforeCompile=i=>{Object.assign(i.uniforms,Hr),i.vertexShader=`varying vec3 geoWorld;varying float upFace;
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
  `)},e.needsUpdate=!0)}ca(Mr,"terrain");lc.forEach(n=>ca(n,"leaves"));ca(_c,"pine");ca(Zd,"rock");function nS(){for(let n of $r.children)ca(n,n.userData.kind.startsWith("canopy")?"garden":"pine");for(let n of ve.children)n.material.isMeshStandardMaterial&&ca(n,"structure");Cs=!0}var oh=new Ke;Ve.add(oh);var ah=document.createElement("canvas");ah.width=ah.height=96;var jd=ah.getContext("2d"),Uh=jd.createRadialGradient(48,48,1,48,48,47);Uh.addColorStop(0,"#fffee8");Uh.addColorStop(.17,"#ffd484be");Uh.addColorStop(1,"#ffac4000");jd.fillStyle=Uh;jd.fillRect(0,0,96,96);var zg=new Ks(ah);zg.colorSpace=fn;function iS(){oh.clear();for(let n of y.works)if(oe(n.k)){let t=new Ha(new Fo({map:zg,transparent:!0,depthWrite:!1,blending:pl}));t.position.copy(an(n.pts[0],n.k==="center"?.31:.29)),t.material.opacity=.63,t.position.x+=Math.sin(mr(n))*.23,t.position.z+=Math.cos(mr(n))*(n.k==="center"?.39:.23),t.scale.setScalar(n.k==="center"?1.1:.64),oh.add(t)}}var Qd=new ee,Vg=new Float32Array(1500*3),tp=new ee,Ad=new Float32Array(1500*6),J0=Array.from({length:1500},()=>[Ae(),Ae(),Ae(),Ae()]);Qd.setAttribute("position",new pn(Vg,3));tp.setAttribute("position",new pn(Ad,3));var zr=new Ll(Qd,new Ga({color:16777215,size:3.25,sizeAttenuation:!1,transparent:!0,opacity:.85,depthWrite:!1})),nc=new kl(tp,new ji({color:12182271,transparent:!0,opacity:.53,depthWrite:!1}));zr.frustumCulled=nc.frustumCulled=!1;Ve.add(zr,nc);function sS(n,t){if(zr.visible=t===4,nc.visible=t===2,!nc.visible&&!zr.visible)return;let e=new nt(Math.cos(Oe),0,-Math.sin(Oe)),i=new nt(-Math.sin(Oe)*Math.sin(en),Math.cos(en),-Math.cos(Oe)*Math.sin(en)),s=n*.001;for(let r=0;r<J0.length;r++){let[o,a,c,h]=J0[r],l=(o-.5)*ie*1.3+(zr.visible?.006*ie*Math.sin(s+h*37):0),u=((a+s*(nc.visible?.82:.075)*(1+h))%1-.5)*ie*innerHeight/innerWidth*1.4,f=Un.clone().addScaledVector(e,l).addScaledVector(i,-u);f.y+=(c-.15)*Math.min(4,ie*.29),zr.visible?f.toArray(Vg,r*3):(f.toArray(Ad,r*6),f.addScaledVector(i,-ie*.012).addScaledVector(e,-ie*.002).toArray(Ad,r*6+3))}(zr.visible?Qd:tp).attributes.position.needsUpdate=!0,Pn=!0}function rS(n,t){let{season:e,time:i,weather:s}=Bg(),r=y.phase==="build"||!ii,o=s===4?.047:e===3?-.0025:s===2?-.089:-.046;r&&(y.snow=Ie(y.snow+t*o*(y.phase==="build"?1:ip()),0,1));let a=Math.round(y.snow*100)/100;Hr.cover.value!==a&&(Hr.cover.value=a,Pn=!0,Cs=!0);let c=[e,Math.floor(i*12),s].join(",");if(Y0!==c||Cs){Y0=c,Cs=!1,Pn=!0;let h=(i-6)*Math.PI/12,l=ue(Math.sin(h),-.17,.39),u=1-ue(Math.abs(Math.sin(h)),0,.46),f=s===0?1:s===1?.66:s===3?.28:.42;Hr.sunlight.value=l,Hr.season.value=e,Gn.position.set(16-38*Math.cos(h),Math.max(8,33*Math.sin(h)),28),Gn.color.set(16773852).lerp(new ft(16751444),u),Gn.intensity=(.17+l*2.35)*f,Kl.intensity=1.05+l*.62,Kl.color.set(8495057).lerp(new ft(16776170),l).lerp(new ft(16760728),u*.25),Kl.groundColor.set(4216189).lerp(new ft(10398655),l);let d=new ft(1321286).lerp(new ft(s===0?12838619:10862542),l).lerp(new ft(15772530),u*.6);document.body.style.background="radial-gradient(ellipse at 55% 45%,#"+d.getHexString()+",#"+d.clone().multiplyScalar(.57).getHexString()+")",Ve.fog=new Al(d,s===3?58:s===4?66:78,s===3?99:s===4?116:153),oh.visible=l<.62;for(let g of ve.children)g.material.isMeshBasicMaterial&&!g.userData.sign&&(g.userData.baseColor??=g.material.color.clone(),g.material.color.copy(g.userData.baseColor).multiplyScalar(.32+.68*l));oa.material.color.setScalar(.21+.79*l);for(let g of ss)g.material.color.setScalar(.23+.77*l);oa.visible=ie<32&&a<.35,Yd.forEach(g=>g.visible=ie<35&&a<.23&&e!==3),Math.abs(i-Z0)>.55&&(ni.shadowMap.needsUpdate=!0,Z0=i),k("climate").textContent=eS[s]+" "+Qw[e]+"\u5B63 "+tS[s]+(a?" \xB7 \u7A4D\u96EA "+Math.round(a*100)+"%":""),k("clockLabel").textContent="\u65E5\u7167 "+String(Math.floor(i)).padStart(2,"0")+":"+String(Math.floor(i%1*60)).padStart(2,"0"),k("clock").value=i}sS(n,s)}var ep=k("globe"),Nh=k("mapTools");function Sc(n){Nh.hidden=!n,ep.setAttribute("aria-expanded",String(n)),n&&Tc(!1)}ep.onclick=()=>Sc(Nh.hidden);document.addEventListener("pointerdown",n=>{!Nh.hidden&&!k("mapNav").contains(n.target)&&Sc(!1)});var Fh=k("mapHelpToggle");function Tc(n){n&&Sc(!1),k("mapTips").hidden=!n,Fh.setAttribute("aria-expanded",String(n))}Fh.onclick=()=>Tc(k("mapTips").hidden);document.addEventListener("pointerdown",n=>{!k("mapTips").hidden&&!k("mapHelp").contains(n.target)&&Tc(!1)});var Oh=k("parkBar"),np=[...Oh.querySelectorAll(":scope > button[aria-controls]")];function ma(n){for(let t of np){let e=k(t.getAttribute("aria-controls"));e.hidden=t.id!==n,t.setAttribute("aria-expanded",String(!e.hidden))}n==="report"&&Rn()}for(let n of np)n.onclick=()=>ma(n.getAttribute("aria-expanded")==="true"?null:n.id);Oh.addEventListener("click",n=>{n.target.closest("#gameMenu button")&&ma(null)},!0);document.addEventListener("pointerdown",n=>{!k("gameMenu").hidden&&!Oh.contains(n.target)&&ma(null)});k("season").onchange=()=>{y.season=+k("season").value,Cs=!0};k("weather").onchange=()=>{y.weather=+k("weather").value,Cs=!0};k("clock").oninput=()=>{y.phase==="build"&&(y.preview=+k("clock").value),Cs=!0};var Hg={1:8,3:16,8:24};function ta(){return y.phase==="open"&&(y.hour>=18||y.hour<6)}function ip(){return ta()?Hg[Es]:Es}function Bh(){let n=k("speed"),t=ip(),e=(ta()?"\u263E":"")+t+"\xD7";n.textContent!==e&&(n.textContent=e),n.title=ta()?"\u591C\u9593\u81EA\u52D5\u52A0\u901F\uFF0C06:00 \u6062\u5FA9 "+Es+"\xD7":"18:00 \u81EA\u52D5\u52A0\u901F\u81F3 "+Hg[Es]+"\xD7",n.setAttribute("aria-label","\u5207\u63DB\u901F\u5EA6\uFF0C\u76EE\u524D"+(ta()?"\u591C\u9593":"\u65E5\u9593")+t+"\u500D")}var Us=()=>y.phase==="build"||y.phase==="open";function sp(){sr=0,ia=!1,xa(!1),Pn=!0;let n=y.phase==="build",t=y.phase==="closing";y.preview??=10,y.snow??=0,y.weather??=-1,y.season??=-1,k("clock").disabled=!n,k("season").value=y.season,k("weather").value=y.weather,Cs=!0,k("phase").textContent=n?"\u958B\u653E\u71DF\u904B":t?"\u6E05\u5712\u4E2D":"\u505C\u6B62\u5165\u5712",k("phase").disabled=t,k("pause").hidden=k("speed").hidden=n||t,k("pause").textContent=ii?"\u7E7C\u7E8C":"\u66AB\u505C",vr=null,k("construct").disabled=t,k("report").textContent=n?"\u5DE5\u7A0B\u7E3D\u89BD":"\u71DF\u904B\u65E5\u5831",document.body.dataset.phase=y.phase,LS(),Ls("look",n),Rn()}function Gg(){y.hour>=6&&(y.income>0||y.daily?.entries||y.clearTime>0)&&o1(),y.hour=6,oS()}function oS(){for(let n of di)delete n.sail;Pn=!0,y.people=[],y.rides=[],y.clearTime=0,y.phase="build",Ec(),ii=!1,sp(),Qt("\u5DF2\u5168\u6578\u96E2\u5712\uFF0C\u5712\u5340\u5DF2\u9589\u5712\u3002")}k("phase").onclick=()=>{if(y.phase==="build"){if(pt.length||vr?.draft.length)return Ni&&k("construct").click(),xa(!1),Qt("\u8ACB\u5148\u78BA\u8A8D\u65BD\u5DE5\u6216\u6E05\u9664\u8349\u7A3F\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");if(!Zg(!1).length)return Qt("\u8ACB\u5F9E\u904A\u5BA2\u4E2D\u5FC3\u63A5\u901A\u53EF\u901A\u884C\u7684\u6B65\u9053\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");if(!zi().transit)return Qt("\u8ACB\u5728\u300C\u670D\u52D9\u300D\u9078\u64C7\u300C\u505C\u8ECA\u4F4D\u300D\u6216\u300C\u516C\u8ECA\u300D\u4E26\u5B8C\u6210\u65BD\u5DE5\uFF0C\u518D\u958B\u653E\u71DF\u904B\u3002");y.phase="open",ii=!1,rp()}else if(y.phase==="open"){if((pt.length||vr?.draft.length)&&!confirm("\u505C\u6B62\u5165\u5712\u6703\u6E05\u9664\u5C1A\u672A\u65BD\u5DE5\u7684\u8349\u7A3F\uFF0C\u8981\u7E7C\u7E8C\u55CE\uFF1F"))return;y.phase="closing",ii=!1;for(let n of y.people)if(n.trip&&!n.finished){if(n.visit?.stage==="pickup")continue;pS(n),n.forced=!n.returning&&!n.sleep,n.sleep=!1,n.rest=0,n.start=0,n.returning=!0,n.early=n.early||n.forced,n.reason="\u9589\u5712\u8FD4\u7A0B"}for(let n of y.rides||[])!n.pickup&&n.at>as()&&(n.cancelled=!0);if(!wc()&&!qg()){Gg();return}}sp()};function Yr(){return y.daily??={entries:0,sales:0,beds:0,rests:0,drinks:0,rated:0,points:0,thirst:0,tired:0,late:0,full:0}}var aS={dock:6,center:12,hut:4,tap:2,toilet:4,shop:8,lodge:6},ch=n=>n.k==="parking"?Ui(n):n.k==="bus"?12:aS[n.k],Ql;function zi(){if(Ql)return Ql;let n={},t=0;for(let i of y.works)!ch(i)||!mn(i)||(Be(i.k)&&(t+=dh(i)),n[i.k]=(n[i.k]||0)+ch(i));let e=Object.values(n).reduce((i,s)=>i+s,0);return Ql={counts:n,transit:t,facilityLimit:e,total:Math.min(t,e)}}function Wg(){return Math.round(zi().total*Ie(.8+((y.reputation??75)-75)*.01,.15,1.15))}function Xg(n){return Math.min(Wg(),Math.max(0,zi().total-n))}function cS(n){if(n.forced)return;let t=Yr(),e=n.completed??n.used.length,i=Math.min(20,Math.round((n.wait||0)*30)),s=(n.water<20?8:0)+(n.energy<20?8:0),r=Ie((n.early?48:82)+Math.min(15,e*5)-i-s,0,100);t.points+=r,t.rated++,n.rating=r,n.issue&&t[n.issue]++}function rp(){if(y.phase!=="open")return;Li=-1;let n=y.people.filter(t=>t.trip&&!t.finished);y.people=n.slice(),n.forEach((t,e)=>{t.id=e,t.start=6,t.sleep&&(t.wake=!0,t.sleep=!1,t.returning=!0,t.energy=100,t.water=100,t.reason="\u4F4F\u5BBF\u5F8C\u8FD4\u7A0B")}),y.clearTime=0,y.rides=(y.rides||[]).filter(t=>!t.cancelled&&(t.end>as()||t.key&&n.some(e=>e.ride===t.key))),Yg(Xg(n.length)),Og(y.people.length)}var as=()=>y.day*24+y.hour+(y.clearTime||0),Zr=n=>n.ride&&y.rides?.find(t=>t.key===n.ride),qg=()=>y.rides?.some(n=>!n.cancelled&&n.at<=as()&&(!n.end||n.end>as()));function Yg(n){let t=[];for(let[i,s]of y.works.entries()){if(!Be(s.k)||!mn(s))continue;let r=s.k==="bus",o=r?4:Ui(s);for(let a=0;a<o;a++)!r&&y.rides.some(c=>c.site===i&&c.slot===a&&!c.end)||t.push({site:i,slot:r?0:a,bus:r,time:6.62+(r?.24+a*1.62:a*5.4/o)})}t.sort((i,s)=>i.time-s.time);let e=Math.max(6.45,y.hour+.46);for(let i of t){if(n<=0||(i.time=Math.max(e+.14,i.time),e=i.time,e>=16.9))break;i.key=y.day+"-"+i.site+"-"+i.time,i.at=y.day*24+i.time,i.bus&&(i.leave=i.at+.18,i.end=i.leave+.57),y.rides.push(i);let s=Math.min(n,i.bus?6:2);for(let r=0;r<s;r++){let o=y.people.length;y.people.push({id:o,ride:i.key,seat:r,family:o%2===0,start:i.time+r*.019,energy:100,water:100,reason:i.bus?"\u642D\u4E58\u516C\u8ECA":"\u642D\u4E58\u6C7D\u8ECA",used:[]})}n-=s}}function Cd(n){y.cash+=n,y.income+=n}function Zg(n){return pa.filter(t=>t.cost<=(n?7:24)&&!y.works.some(e=>["center","parking","bus"].includes(e.k)&&st(e.pts[0],t.p)<.01)&&(t.links.some(e=>hn(y.works[e.id]?.k))||t.links.some(e=>Jo.get(e.id)?.some(i=>st(i.entry,t.p)<.001))))}var lh=new Set,Jo=new Map,Jg=(n,t)=>lh.has(n)&&(st(n.pts[0],t)<.39||n.entry&&st(n.entry,t)<.135),ea={dock:[6,.12,"\u6E21\u8F2A\u5019\u8239"],center:[3,.09,"\u8CFC\u7968"],parking:[4,.09,"\u505C\u8ECA\u4E0B\u8ECA"],bus:[6,.08,"\u63A5\u99C1\u4E0B\u8ECA"],hut:[4,.32,"\u6DBC\u4EAD\u4F11\u606F"],toilet:[2,.09,"\u4F7F\u7528\u5EC1\u6240"],tap:[1,.095,"\u88DC\u5145\u98F2\u6C34"],shop:[2,.17,"\u9078\u8CFC\u88DC\u7D66"],lodge:[6,.12,"\u8FA6\u7406\u5165\u4F4F"]};function $g(n){let t=y.people.filter(e=>!e.finished&&e.visit&&y.works[e.visit.id]===n);return{serving:t.filter(e=>["inside","stay","seat"].includes(e.visit.stage)),queue:t.filter(e=>e.visit.stage==="queue").sort((e,i)=>e.visit.order-i.visit.order)}}function Jr(n){return An(n,op(n))}function op(n){let[t,e]=n.pts[0];return[t,e+({shop:.29,tap:.15,toilet:.23,hut:.22,lodge:.32,center:.54,parking:0,bus:0}[n.k]||0)]}function lS(n,t){return An(n,hS(n,t))}function hS(n,t){let[e,i]=n.pts[0];return n.k==="hut"?[e+(t%2?.144:-.144),i+(t>1?.068:-.068)]:n.k==="shop"?[e+(t?.077:-.077),i+.225]:n.k==="toilet"?[e+(t?.092:-.092),i+.06]:n.k==="tap"?[e,i+.1]:n.k==="center"?[e+(t-1)*.078,i+.18]:[e,i+.06]}function zh(n,t){let e=n.accessEdge||t,[i,s]=An(n,e,!0),[r,o]=n.pts[0],a=op(n),c=pi(n).map(x=>An(n,x,!0)),h=Math.min(...c.map(x=>x[0])),l=Math.max(...c.map(x=>x[0])),u=Math.max(...c.map(x=>x[1])),f=Math.min(...c.map(x=>x[1])),d=i<r?h:l,g=[e];return s<a[1]-.001&&(s<=f+.001&&g.push(An(n,[d,f])),g.push(An(n,[d,u]))),g.push(An(n,[r,u]),Jr(n)),g.filter((x,m)=>st(x,m?g[m-1]:t)>1e-5)}function ap(n,t,e){let i=y.works[t],s=i.k,[r,o]=i.pts[0],a=Jr(i),c=n.visit={id:t,q:e.slice(),stage:"approach",route:[],walk:0,wait:0};s==="center"?(Zr(n)?c.route.push(...t1(Zr(n),n.seat)):Math.abs(e[0]-r)>.6&&c.route.push([e[0],o+.58]),c.route.push(a)):s==="bus"||s==="parking"?(c.stage="inside",c.left=ea[s][1],c.slot=n.id%ea[s][0]):c.route=zh(i,i.entry||e),c.back=[e.slice(),...c.route.map(h=>h.slice())].reverse(),n.reason=s==="parking"||s==="bus"?ea[s][2]:"\u524D\u5F80"+Ft[s][0]}function Kg(n,t){let e=y.works.findIndex(i=>i.k==="center");e>=0?ap(n,e,t):(delete n.visit,jg(n))}function jg(n){n.ticketed||(n.ticketed=!0,Yr().entries++,Cd(25))}function Qg(n,t){let e=y.works[n.site],[i,s]=e.pts[0];if(n.bus)return An(e,[i+.25-t*.085,s+.063]);let[r,o]=up(e,n.slot);return An(e,[i+r+(t?.037:-.037),s+Math.sign(o)*.135])}function uS(n){let t=Zr(n);if(t)return ap(n,t.site,Qg(t,n.seat));Kg(n,Jr(y.works.find(e=>e.k==="center")))}function fS(n){let t=Zr(n);if(!t){n.finished=!0;return}let e=Jr(y.works.find(i=>i.k==="center"));n.visit={id:t.site,q:Fe.slice(),stage:"pickup",walk:0,route:[e,...t1(t,n.seat).reverse(),Qg(t,n.seat)]},n.reason=t.bus?"\u6B65\u884C\u81F3\u516C\u8ECA\u5019\u8ECA\u8655":"\u6B65\u884C\u8FD4\u56DE\u505C\u8ECA\u4F4D"}function t1(n,t){let e=Jr(y.works.find(o=>o.k==="center")),{line:i,i:s}=fp(y.works[n.site]),r=Ot(e,Wr);for(let o=s;o>r.i;o--)i.push(Wr[o]);for(let o=s+1;o<=r.i;o++)i.push(Wr[o]);return i.push(r.q),i.some(o=>Mc(o))?i:i.map(([o,a])=>[o-.17,a-.19])}function dS(){let n=as();for(let t of y.rides||[])t.cancelled||t.at>n||t.bus||t.released||!y.people.filter(i=>i.ride===t.key).every(i=>i.finished)||(t.released=!0,t.leave=n+.06,t.end=t.leave+.57)}function or(n){let t=n.visit,e=y.works[t.id],i=e.k;t.stage="out",t.route=i==="center"?[[Fe[0],Fe[1]+.08],Fe]:t.back.map(s=>s.slice()),n.reason="\u96E2\u958B"+Ft[i][0]}function pS(n){let t=n.visit;if(!t||t.stage==="out"||t.stage==="inside"&&y.works[t.id].k==="dock")return;let e=y.works[t.id].k;if(!n.ticketed&&["parking","bus","center"].includes(e)){n.finished=!0,delete n.visit;return}e==="dock"&&t.stage==="seat"&&t.back.unshift(y.works[t.id].pts[0]),t.stage==="approach"&&(t.back=t.back.slice(t.route.length)),or(n)}var la=Lp(It),di=[],cp=new WeakMap;function lp(n){return di.filter(t=>t!==n&&t.berth.lake===n.berth.lake)}function hp(n){return n.entry&&pa.find(t=>st(t.p,n.entry)<.001&&t.links.some(e=>e.id===xr.get(n)?.id))}function e1(n){let t=n.sail;if(!t)return{q:n.berth.q,yaw:Math.atan2(n.berth.q[0]-n.pts[0][0],n.berth.q[1]-n.pts[0][1])};let e=t.km>t.length,i=Dp(t.path,e?2*t.length-t.km:t.km);return e&&(i.yaw+=Math.PI),i}function $0(n,t,e){let i=n.visit;if(n.completed=(n.completed||0)+1,n.energy=Math.min(100,n.energy+15),e){let r=hp(e);if(!r)return;for(n.trip=[];r.prev;)n.trip.unshift({a:r.prev.p,b:r.p,id:r.id}),r=r.prev;n.edge=n.trip.length-1,n.f=1,n.returning=!0,i.id=y.works.indexOf(e),n.used.push(i.id),i.back=[e.entry,...zh(e,e.entry)].reverse()}let s=e||t;or(n),i.q=s.berth.q,i.route.unshift(s.pts[0]),n.reason=e?"\u62B5\u9054\u5C0D\u5CB8\uFF0C\u6CBF\u6B65\u9053\u8FD4\u7A0B":It.sea?"\u89C0\u6D77\u7D50\u675F\uFF0C\u4E0B\u8239":"\u904A\u6E56\u7D50\u675F\uFF0C\u4E0B\u8239"}function mS(n){for(let t of di){let e=y.works.indexOf(t),i=y.people.filter(r=>!r.finished&&r.visit?.id===e&&r.visit.stage==="inside");if(!t.sail){if(!i.length||y.people.some(h=>!h.finished&&h.visit?.id===e&&h.visit.stage==="seat")||(i[0].visit.left-=n)>0&&i.length<ea.dock[0])continue;let r=lp(t),o=r.length?r[(t.trips||0)%r.length]:null,a=o&&la.route(t.berth,o.berth)||la.route(t.berth);if(!a){for(let h of i)or(h);continue}let c=a.slice(1).reduce((h,l,u)=>h+st(a[u],l),0);t.sail={path:a,length:c,km:0,to:o&&st(a.at(-1),o.berth.q)<.001?o.pts[0]:null},t.trips=(t.trips||0)+1,t.served=(t.served||0)+i.length;for(let h of i)h.cruised=!0,h.reason=t.sail.to?"\u642D\u6E21\u8F2A\u524D\u5F80\u5C0D\u5CB8":It.sea?"\u642D\u6E21\u8F2A\u89C0\u6D77":"\u642D\u6E21\u8F2A\u904A\u6E56"}let s=t.sail;if(s.pause>0){s.pause-=n;continue}if(s.km+=n*12,s.to&&!s.arrived&&s.km>=s.length){s.km=s.length,s.arrived=!0,s.pause=.1;let r=di.find(o=>st(o.pts[0],s.to)<.001);for(let o of i)r&&hp(r)&&y.phase==="open"?$0(o,t,r):o.reason="\u505C\u9760\u5C0D\u5CB8\uFF0C\u96A8\u8239\u8FD4\u56DE"}if(s.km>=s.length*(s.to?2:1)){for(let r of i)$0(r,t);delete t.sail}else{let{q:r}=e1(t);for(let o of i)o.visit.stage==="inside"&&(o.visit.q=r,s.arrived&&(o.reason="\u642D\u6E21\u8F2A\u8FD4\u822A"))}}}function gS(n,t){let e=n.visit,i=y.works[e.id],s=i.k,[r,o,a]=ea[s],c=()=>{if(!e.route.length)return!0;let l=e.q,u=e.route[0],f=st(l,u),d=Math.min(f,t*(n.family?2.2:3));return f>1e-5&&(e.yaw=Math.atan2(u[0]-l[0],u[1]-l[1]),e.walk+=d),d>=f?(e.q=e.route.shift(),!e.route.length):(e.q=l.map((g,x)=>g+(u[x]-g)*d/f),!1)};if(e.stage==="pickup"){if(!c())return;let l=Zr(n);if(l?.bus&&!n.boardAt){let u=as(),f=y.rides.find(d=>d.pickup&&d.site===l.site&&d.leave>u&&d.load<6);if(!f){let g=Math.max(u,...y.rides.filter(x=>x.pickup&&x.site===l.site).map(x=>x.end))+.57;for(let x of y.rides)!x.cancelled&&x.bus&&!x.pickup&&x.site===l.site&&Math.abs(x.at-g)<.59&&(g=x.at+.59);f={site:l.site,slot:1,bus:!0,pickup:!0,at:g,leave:g+.16,end:g+.73,load:0},y.rides.push(f)}n.boardAt=f.at,f.load++,n.reason="\u7B49\u5019\u56DE\u7A0B\u516C\u8ECA"}if(n.boardAt>as())return;n.finished=!0,n.reason="\u5DF2\u642D\u8ECA\u96E2\u5712",delete n.visit;return}if(e.stage==="out"){c()&&(delete n.visit,n.reason=n.returning?"\u8FD4\u7A0B":"\u4E0A\u5C71");return}if(e.stage==="approach"){if(!c())return;e.stage="queue",y.queueSerial=(y.queueSerial||0)+1,e.order=y.queueSerial}if(e.stage==="queue"){let{serving:l,queue:u}=$g(i),f=u.indexOf(n);if(s==="lodge"&&l.length>=r){n.returning=!0,n.early=!0,n.issue="full",or(n),n.reason="\u5C71\u838A\u6EFF\u5E8A\u6298\u8FD4";return}if(s==="shop"&&!i.stock){or(n),n.reason="\u88DC\u7D66\u552E\u7F44";return}if(i.sail||f>0||l.length>=r||s==="shop"&&l.length>=i.stock){e.wait+=t,n.wait=(n.wait||0)+t,y.wait+=t;let[d,g]=op(i);e.route=[An(i,[d+(f%4-.5)*.076,g+.06+.07*Math.floor(f/4)])],c(),n.reason="\u6392\u968A \xB7 "+Ft[s][0]+" \u7B2C "+(f+1)+" \u4F4D",e.wait>=.5&&s!=="center"&&(or(n),n.reason="\u7B49\u5019\u904E\u4E45\uFF0C\u7E7C\u7E8C\u884C\u7A0B");return}for(e.slot=0;l.some(d=>d.visit.slot===e.slot);)e.slot++;e.stage="seat",e.route=s==="dock"?[i.pts[0],i.berth.q]:[lS(i,e.slot)],n.reason=s==="dock"?"\u6CBF\u68E7\u6A4B\u767B\u8239":"\u9032\u5165"+Ft[s][0]}if(e.stage==="seat"){if(!c())return;e.stage="inside",e.left=o,n.reason=a}if(e.stage!=="inside"||s==="dock"||(e.left-=t,e.left>0))return;let h=Yr();if(i.served=(i.served||0)+1,s==="parking"||s==="bus"){Kg(n,e.q);return}if(ks(s)&&(n.completed=(n.completed||0)+1),s==="center"&&(jg(n),i.takings=(i.takings||0)+25),s==="hut"&&(h.rests++,n.energy=Math.min(100,n.energy+35)),s==="tap"&&(h.drinks++,n.water=100),s==="shop"&&i.stock>0&&(i.stock--,h.sales++,Cd(40),i.takings=(i.takings||0)+40,n.water=100,n.energy=Math.min(100,n.energy+20)),s==="lodge"){n.sleep=!0,n.bed=e.id,n.reason="\u5C71\u838A\u904E\u591C",e.stage="stay",h.beds++,Cd(180),i.takings=(i.takings||0)+180;return}or(n)}function xS(n,t,e){for(let i of Jo.get(t.id)||[]){let s=y.works.indexOf(i),r=i.k;if(!(!i.entry||st(e,i.entry)>.099||n.used.includes(s)||Ot(i.entry,[t.a,t.b]).d>.01)&&!(n.trek&&!n.returning&&(r==="dock"||r==="lodge"))&&!(r==="dock"&&(n.cruised||i.sail))&&!(r==="toilet"&&n.used.some(o=>y.works[o]?.k==="toilet"))&&!(r==="lodge"&&(n.family||n.returning||!(y.hour>=12||n.energy<50||n.edge===n.trip.length-1)))&&!(r==="hut"&&n.energy>=85||r==="tap"&&n.water>=90||r==="shop"&&(!i.stock||n.water>=90)))return n.completed??=0,n.used.push(s),ap(n,s,e),st(e,i.entry)>.001&&(n.visit.route.unshift(i.entry),n.visit.back.splice(-1,0,i.entry)),!0}return!1}var n1=5.6,i1=30;function vS(n){if(n.family||n.id%4!==1||y.hour>=11)return;let t=Math.min(i1,(14-y.hour-1.65)*n1),e=[];for(let[d,g]of y.works.entries()){if(g.k!=="tunnel"||g.closed||!hr.has(g))continue;let x=nr.filter(v=>v.links.some(_=>_.id===d)).sort((v,_)=>v.cost-_.cost)[0];if(!x)continue;let m=x.links.find(v=>v.id===d),p=x.cost+m.cost;if(p>t)continue;let w=y.people.filter(v=>v.trip?.some(_=>_.id===d)).length;e.push({id:d,start:x,exit:m.n,cost:p,count:w})}if(!e.length)return;let{id:i,start:s,exit:r,cost:o}=e.sort((d,g)=>d.count-g.count||d.cost-g.cost)[0],a=[{a:s.p,b:r.p,id:i}];for(let d=s;d.prev;d=d.prev)a.unshift({a:d.prev.p,b:d.p,id:d.id});let c=r,h=0,l=[r],u=new Set;for(;l.length;){let d=l.pop(),g=d.cost-r.cost;if(g+o>t||u.has(d))continue;u.add(d);let x=g+([...lh].some(m=>m.k==="hut"&&Jg(m,d.p))?10:0);x>h&&(c=d,h=x);for(let m of d.links)m.n.prev===d&&m.n!==s&&m.n.id===m.id&&l.push(m.n)}let f=[];for(let d=c;d!==r;d=d.prev)f.unshift({a:d.prev.p,b:d.p,id:d.id});return a.concat(f)}function _S(n){let t=y.works.indexOf(n),e=y.people.filter(a=>!a.finished&&a.trip?.some(c=>c.id===t)),i=e.filter(a=>!a.visit&&a.trip[a.edge]?.id===t&&a.f>0&&a.f<1).length,s=nr.filter(a=>a.links.some(c=>c.id===t)),r=Math.min(...s.map(a=>a.cost+a.links.find(c=>c.id===t).cost)),o=n.closed?"\u5DF2\u5C01\u9589":hr.has(n)?"\u5DF2\u9023\u63A5\u767B\u5C71\u53E3":"\u672A\u9023\u63A5\u767B\u5C71\u53E3";return'<div class="board">'+gn("\u6B65\u884C\u96A7\u9053 \xB7 "+Ln(n).km.toFixed(2)+" km")+ce("\u901A\u884C\u72C0\u614B",o)+ti([["\u6D1E\u5167\u904A\u5BA2",i+" \u4EBA"],["\u4ECA\u65E5\u901A\u904E",(n.crossings||0)+" \u4EBA\u6B21"]])+ce("\u884C\u7A0B\u542B\u6B64\u96A7\u9053",e.length+" \u4EBA")+Ds(hr.has(n)?r>i1?"\u8DEF\u7A0B\u8207\u722C\u5347\u8D85\u51FA\u9577\u7A0B\u884C\u7A0B\u7BC4\u570D\uFF0C\u53EF\u7E2E\u77ED\u9032\u5C71\u8DEF\u7DDA\u6216\u7528\u7E9C\u8ECA\u63A5\u99C1\u3002":"\u53BB\u7A0B\u8207\u8FD4\u7A0B\u5404\u8A08\u4E00\u6B21\u3002\u9032\u5165\u5C71\u9AD4\u5F8C\uFF0C\u904A\u5BA2\u6703\u5728\u53E6\u4E00\u7AEF\u6D1E\u53E3\u73FE\u8EAB\u3002":"\u8ACB\u78BA\u8A8D\u6D1E\u53E3\u662F\u5426\u63A5\u4E0A\u958B\u653E\u4E2D\u7684\u6B65\u9053\u3002")+'<button id="backLive">\u8FD4\u56DE</button></div>'}function yS(n){if(y.phase!=="open")return;let t=Zg(n.family);if(!t.length){n.reason="\u7121\u5408\u9069\u901A\u8DEF",n.finished=!0;return}let e=t[Math.floor((.55+.44*(n.id*7%13)/12)*t.length)];if(!n.family&&n.id%3===1){let s=t.filter(r=>y.works.some(o=>o.k==="lodge"&&Jg(o,r.p)));s.length&&(e=s.at(-1))}if(n.id%3===0){let s=di.map(hp).filter(r=>r&&r.cost<=(n.family?7:24));s.length&&(e=s[Math.floor(n.id/3)%s.length])}let i=vS(n);if(i)n.trip=i,n.trek=!0;else for(n.trip=[];e.prev;)n.trip.unshift({a:e.prev.p,b:e.p,id:e.id}),e=e.prev;n.edge=0,n.f=0,n.reason="\u524D\u5F80\u767B\u5C71\u53E3",n.ticketed=!1,uS(n)}function s1(n){if(n.visit)return n.visit.q;let t=n.trip[n.edge];return t.a.map((e,i)=>e+(t.b[i]-e)*n.f)}function r1(n){if(y.phase==="build")return;let t=y.phase==="closing";t?y.clearTime=(y.clearTime||0)+n:y.hour+=n,mS(n);for(let e of y.people){if(e.finished||e.sleep||!e.trip&&e.start>y.hour||!t&&e.wake&&y.hour<6||(e.wake&&e.visit?.stage==="stay"&&or(e),e.wake=!1,!t&&!e.trip&&y.hour>=6&&y.hour<17&&yS(e),!e.trip))continue;if(e.visit){gS(e,n);continue}if(e.rest>0){e.rest-=n;continue}let i=e.trip[e.edge],s=s1(e),r=e.trek?n1:e.family?2.3:3.6,o=y.works[i.id].k==="cable";if(o&&(r=12,e.reason="\u642D\u4E58\u7E9C\u8ECA"),!o&&!t&&xS(e,i,s))continue;let a=y.works[i.id].k==="tunnel",c=e.trek&&e.edge===e.trip.length-1&&st(s,i.b)<=.1;!o&&!c&&!(a&&e.f>0)&&!e.returning&&(y.hour>=14||e.energy<48||e.water<48)&&(e.returning=!0,e.early=!0,e.issue=y.hour>=14?"late":e.energy<48?"tired":"thirst",e.reason=y.hour>=14?"\u65E5\u7167\u4E0D\u8DB3\u6298\u8FD4":e.energy<48?"\u9AD4\u529B\u4E0D\u8DB3\u6298\u8FD4":"\u7F3A\u6C34\u6298\u8FD4"),!o&&!e.early&&(e.reason=y.works[i.id].k==="tunnel"?"\u7A7F\u8D8A\u96A7\u9053":e.returning?"\u8FD4\u7A0B":"\u4E0A\u5C71");let h=st(i.a,i.b),l=o?0:Math.abs(un(y.works[i.id],i.b)-un(y.works[i.id],i.a))/h,u=Math.min(r*n/(1+l*3),h*(e.returning?e.f:1-e.f));if(e.f=Ie(e.f+(e.returning?-1:1)*u/h,0,1),o||(e.energy=Math.max(0,e.energy-u*(e.trek?1.7:e.family?10:5)*(1+l*3))),o||(e.water=Math.max(0,e.water-u*(e.trek?1.7:e.family?8:5))),a&&u>0&&(e.returning?e.f<1e-5:e.f>.99999)){let f=y.works[i.id];f.crossings=(f.crossings||0)+1}!e.returning&&e.f>.99999?e.edge===e.trip.length-1?e.returning=!0:(e.edge++,e.f=0):e.returning&&e.f<1e-5&&(e.edge===0?(cS(e),e.reason="\u5DF2\u4E0B\u5C71",fS(e),e.early?y.back++:y.done++):(e.edge--,e.f=1))}if(dS(),t&&!wc()&&!qg()){Gg();return}y.hour>=24&&(o1(),rp())}function o1(){let n=Math.round(gr*8+y.works.filter(i=>oe(i.k)).length*35+y.works.reduce((i,s)=>i+(s.k==="shop"?(20-s.stock)*14:0),0)),t=Yr(),e=wc();t.rated&&(y.reputation=.55*(y.reputation??75)+.45*t.points/t.rated),y.cash-=n,y.lastReport={day:y.day,income:y.income,spent:y.spent,upkeep:n,net:y.income-y.spent-n,done:y.done,back:y.back,sleep:y.people.filter(i=>i.sleep).length,wait:Math.round(y.wait*60),demand:Wg(),limit:Xg(e),daily:{...t},reputation:Math.round(y.reputation??75)},y.last="",$S(y.lastReport),y.daily=null;for(let i of y.works)i.k==="tunnel"&&(i.crossings=0),i.k==="shop"&&(i.stock=20),oe(i.k)&&(i.served=0,i.takings=0);y.day++,y.hour=y.phase==="closing"?6:0,y.income=y.spent=y.done=y.back=y.wait=0}var a1=[];function up(n,t){return[(Math.floor(t/2)+.5-Ui(n)/4)*.197,t%2?.33:-.33]}function K0(n,t,e,i,s,r,o){n.geometry.translate(-t.x-e,-t.y,-t.z-i),n.geometry.rotateY(-o),n.userData={slot:s,vehicle:r},n.visible=!1}function MS(n,t){let e=n.pts[0],i=n.k==="bus",[s,r]=i?[0,.22]:up(n,t),o=An(n,[e[0]+s,e[1]+r]),a=fp(n),c=Wr.slice(a.i+1).reverse().concat(a.line.reverse());return i?c.push(An(n,[e[0]+s+.43,e[1]+r])):c.push(e,An(n,[e[0]+s,e[1]])),c.push(o),{route:cn(c).map(h=>(h.y=l1([h.x,h.z]),h)),stop:o,yaw:mr(n)+(i?-Math.PI/2:r<0?Math.PI:0)}}function bS(){let n=as();for(let t of a1){let{work:e,slot:i}=t.userData,s=y.phase!=="build"&&y.rides?.find(v=>!v.cancelled&&y.works[v.site]===e&&v.slot===i&&n>=v.at-.57&&(!v.end||n<v.end));if(t.visible=!!s,!s)continue;let{route:r,stop:o,yaw:a}=t.userData.path??=MS(e,i),c=n>=s.leave,h=Ie(c?(s.end-n)/.57:1-(s.at-n)/.57,0,1),l=h*(r.length-1),u=Math.min(r.length-2,Math.floor(l)),f=r[u].clone().lerp(r[u+1],l-u),d=r[Math.min(r.length-1,u+3)].clone().sub(r[Math.max(0,u-2)]),g=Math.atan2(d.x,d.z),x=(c?-1:1)*(f.y>St(f.x,f.z)+.045?0:.112)*(1-ue(h,.69,.9));f.x+=Math.cos(g)*x,f.z-=Math.sin(g)*x;let m=st([f.x,f.z],o);f.y=Math.max(f.y,St(f.x,f.z))-.067*ue(m,.17,.66),t.position.copy(f);let p=g+(c?Math.PI:0),w=Math.atan2(Math.sin(p-a),Math.cos(p-a));t.rotation.y=a+w*(1-ue(h,.87,1)),t.rotation.x=(c?1:-1)*Math.atan2(d.y,Math.hypot(d.x,d.z))*(1-ue(h,.88,1))}}function Ec(){Jw(),bS(),Og(y.people.length),ec.forEach((n,t)=>{let e=y.people[t];if(n.userData.car&&(n.userData.car.visible=!1),n.visible=y.phase!=="build"&&!!e?.trip&&!e.finished&&!e.sleep,!n.visible)return;let i=e.trip[e.edge],s=s1(e);if(e.visit?.stage==="inside"&&y.works[e.visit.id].k==="dock"){n.visible=!1,n.position.copy(cp.get(y.works[e.visit.id]).position);return}if(!e.visit&&y.works[i.id].k==="cable"){let d=n.userData.car??=Ng(Ve,new nt,16756008);d.position.copy(an(i.a,.68)).lerp(an(i.b,.68),e.f),d.visible=!0,n.visible=!1,n.position.copy(d.position);return}n.position.copy(an(s,.107)),(y.works[i.id].k==="bridge"||y.works[i.id].deck)&&(n.position.y=un(y.works[i.id],s)+(y.works[i.id].k==="bridge"?.033+.047*Rg(y.works[i.id],s):.05));let r=e.returning?-1:1;n.rotation.y=Math.atan2(i.b[0]-i.a[0],i.b[1]-i.a[1])+(r<0?Math.PI:0);let o=e.visit,a=o&&y.works[o.id],c=o&&["inside","queue","stay"].includes(o.stage),h=c&&a.k==="hut"&&o.stage==="inside";o&&(n.rotation.y=c?mr(a)+(h?(o.slot%2?-1:1)*Math.PI/2:Math.PI):o.yaw||0);let l=c||e.rest>0?0:Math.sin((o?o.walk:e.f*st(i.a,i.b))*65)*.48;for(let{arm:d,leg:g,side:x}of n.userData.limbs)g.rotation.x=h?-1.34:l*x,d.rotation.x=h?-.76:c&&a.k==="tap"?-1.2:-l*x-.13;let u=Ie(ie/10,.56,1.18)*(e.family?.94:1);n.scale.setScalar(u);let f=y.works[i.id].k;if(f==="tunnel"&&!o&&Math.min(st(s,i.a),st(s,i.b))>.08&&(n.visible=!1),f==="path"&&(n.position.y=un(y.works[i.id],s)+.033),o){let d=a.pts[0],g=St(...d),x=st(s,d);if(n.position.y=(a.k==="center"||o.stage==="pickup"?l1(s):Eg(a,s))+.047,["center","parking","bus"].includes(a.k)&&x<(a.r||.8)?n.position.y=g+.1:x<(a.k==="lodge"?.32:a.k==="tap"?.15:.24)&&(n.position.y=g+.097),a.k==="dock"&&(o.stage==="seat"||o.stage==="out")){let m=Ot(s,[d,a.berth.q]);m.d<.001&&(n.position.y=g+.09+(Kd(a.berth.lake)-g)*Math.min(1,m.t*1.25))}h&&(n.position.y=g+.166-.054*u),(o.stage==="stay"||o.stage==="inside"&&["center","lodge","toilet"].includes(a.k))&&(n.visible=!1)}n.position.y+=Math.abs(l)*.009*u})}function c1(n,t=!1){let e={d:1/0};return y.works.forEach((i,s)=>{if(!(t?Me(i.k):hn(i.k))||!t&&i.closed)return;let r=Ot(n,i.pts);i.k==="tunnel"&&Di(n,i)>.19||r.d<e.d&&(e={...r,id:s,o:i})}),e}var Wn=Wr.slice(1),rs=[],Vi=[];function j0(n,t,e,i,s=!0){let r=[e.x,e.z];if(n.some(o=>Ot(o,t).d<.001&&st(o,r)<i*2.5))return!0;if(!s)return!1;for(let o=1;o<n.length;o++){let a=n[o-1],c=n[o],h=c[0]-a[0],l=c[1]-a[1];for(let u=1;u<t.length;u++){let f=t[u-1],d=t[u],g=d[0]-f[0],x=d[1]-f[1],m=h*x-l*g;if(Math.abs(m)<1e-8)continue;let p=((f[0]-a[0])*x-(f[1]-a[1])*g)/m,w=((f[0]-a[0])*l-(f[1]-a[1])*h)/m;if(!(p<0||p>1||w<0||w>1)&&st(r,[a[0]+p*h,a[1]+p*l])<i*2.5)return!0}}return!1}function Rd(n,t,e=0){let i=[n.x,n.z];return nn(...i)||!Hi(i)&&!(e&&Dn(...i,e)>0)?!1:!t.deck||n.y<=Math.max(St(...i),Dn(...i))+.02||!t.pts.some((s,r)=>t.deck[r]!=null&&Mc(s)&&st(s,i)<=.15)}function na(n){let t=Ot(n,rs).d;for(let e of y.works)e.k==="street"&&(t=Math.min(t,Ot(n,e.pts).d));return t}function Vh(n=null,t=null){let e=y.works.filter(u=>u!==n&&!u.closed&&(u.k==="street"||u.k==="bridge"));t&&e.push(t);let i=[];for(let u of[{k:"street",pts:Wn},...e])u.pts.slice(1).forEach((f,d)=>i.push({work:u,i:d,a:u.pts[d],b:f,ts:[0,1],kind:u.k,bridge:u.k==="bridge"}));Fg(i);let s=[],r=new Map(e.map(u=>[u,[]])),o=(u,f)=>{let d=rr(f,u),g=s.find(x=>st(x.p,u)<1e-4&&Math.abs(x.layer-d)<.001);return g||(g={p:u,layer:d,cost:1/0,links:[]},s.push(g)),g},a=[];for(let{work:u,a:f,b:d,i:g,ts:x}of i){let m,p=r.get(u);for(let w of x.sort((v,_)=>v-_)){let v=o(f.map((_,C)=>_+(d[C]-_)*w),u);if(p?p.push({node:v,at:g+w}):a.at(-1)?.node!==v&&a.push({node:v,i:g+1}),p&&m&&m!==v){let _=st(m.p,v.p);m.links.push({n:v,d:_}),v.links.push({n:m,d:_})}m=v}}let c=0,h=[];for(let u=a.length-1;u>=0;u--){let{node:f,i:d}=a[u];u+1<a.length&&(c+=st(f.p,a[u+1].node.p)),c<f.cost&&(f.cost=c,f.exit=d,h.push(f))}for(let u=0;u<h.length;u++){let f=h[u];for(let{n:d,d:g}of f.links)f.cost+g<d.cost-1e-8&&(d.cost=f.cost+g,d.next=f,h.push(d))}let l=[];for(let[u,f]of r)f.some(d=>Number.isFinite(d.node.cost))&&l.push({work:u,pts:u.pts,list:f});return l}function l1(n){let t=_1(n,!0);return t.street&&t.d<.001?un(t.street.work,n)+(t.street.work.k==="bridge"?.05:0):St(...n)}function fp(n){let t=to(n)||_1(n.pts[0]),e=t.edge?[t.edge,t.q]:[t.q];if(!t.street)return{line:e,i:t.i};let i=1/0,s;for(let r of t.street.list){if(r.at<t.i-1e-7||r.at>t.i+1+1e-7)continue;let o=st(t.q,r.node.p)+r.node.cost;o<i&&(i=o,s=r.node)}for(;s;){if(st(e.at(-1),s.p)>1e-4&&e.push(s.p),!s.next)return{line:e,i:s.exit};s=s.next}return{line:e,i:Ot(t.q,Wn).i+1}}var dp=.255;function h1(n,t){let e=n[Math.min(t+1,n.length-1)].clone().sub(n[Math.max(t-1,0)]),i=new nt(e.z,0,-e.x).normalize().multiplyScalar(dp);return{d:e,left:n[t].clone().sub(i),right:n[t].clone().add(i)}}var wd=new WeakMap;function wS(n,t=!0){if(t&&wd.has(n))return wd.get(n);let e=cn(n),i=[],s,r;for(let o=0;o<e.length;o++){let{left:a,right:c}=h1(e,o);a.y=c.y=0,o&&i.push(new Si(s,r,a),new Si(a,r,c)),s=a,r=c}return t&&wd.set(n,i),i}var hh=1.02;function pp(n,t){return n==="parking"?v1(t):n==="bus"?1.14:1.24}function u1(n,t){if(!Be(n.k)&&n.k!=="center")return t||pi(n);let[e,i]=n.pts[0],s=pp(n.k,Ui(n)),[r,o]=n.turn%2?[hh/2,s/2]:[s/2,hh/2];return[[e-r,i-o],[e+r,i-o],[e+r,i+o],[e-r,i+o]]}function f1(n,t){let[[e,i],,[s,r]]=n,o=1e-7,a=new Ei(new nt(e+o,-1,i+o),new nt(s-o,1,r-o)),c=h=>wS(h,!t).some(l=>a.intersectsTriangle(l));return t?c(t):c(rs)||y.works.some(h=>h.k==="street"&&c(h.pts))}function d1(n=rs,t=ve,e=null,i=null){if(n.length<2)return;let s=i?Qr(i):cn(n),r=[],o=[];for(let l=0;l<s.length;l++){let u=s[l],{d:f,left:d,right:g}=h1(s,l);for(let m of[d,g])m.y=(i?.deck?Math.max(u.y,St(m.x,m.z)):St(m.x,m.z))+.017,r.push(m);let x=l*2;l&&o.push(x-2,x-1,x,x,x-1,x+1),l%5===1&&(n!==rs||l>10&&Math.abs(u.x-Fe[0])>.26)&&Bt(t,u.clone().add(new nt(0,.024,0)),.018,.007,.128,16767360,Math.atan2(f.x,f.z))}let a=new ee().setFromPoints(r);if(a.setIndex(o),xe(t,a,e||(i?.closed?8534829:6843500),new nt,!0).material.side=Ge,n!==rs)return;let[c,h]=Ot(Fe,rs).q;for(let l=-3;l<=3;l++)Bt(ve,an([c,h+l*.065],.03),.28,.01,.033,16775916);for(let l of[c-.3,c+.3])Bt(ve,an([l,h-.3],.154),.022,.299,.022,3623756),Bt(ve,an([l,h-.3],.31),.079,.066,.079,16766063)}var Rs={broad:["\u95CA\u8449\u6A39",38],fir:["\u91DD\u8449\u6A39",42],maple:["\u6953\u6A39",62],cherry:["\u6AFB\u82B1",75],bloom:["\u82B1\u53E2",15],reed:["\u8292\u8349",10],erase:["\u79FB\u9664\u690D\u88AB",5]},$r=new Ke;Ve.add($r);var p1="broad";function Cn(){return p1}k("spread").oninput=Qe;function Hh(n,t=Cn()){return nn(...n)||ei(...n)>17.7||Dn(...n,.1)>0||Hi(n)||na(n)<.38||Ah(Math.round((n[1]+8)*at)*(tn+1)+Math.round((n[0]+2)*at))>1?!1:!y.works.some(e=>(hn(e.k)||oe(e.k)||e.k==="river")&&(Di(n,e)<(e.r||.17)+.095||e.k==="cable"&&mp(e,n,t)))}function mp(n,t,e){let i=e==="bloom"||e==="reed";return Ot(t,n.pts).d<(i?.16:.28)&&St(...t)+(i?.12:.58)>kh(n,t)}function SS(n,t){let e=new Set;for(let s of n){let[r,o]=s,a=t||.17,c,h=1/0,l=u=>{if(u.hidden)return;let f=st(u.p,s);f>a+1e-7||(t?e.add(u):f<h&&(c=u,h=f))};y.garden.forEach(l);for(let u=Math.floor(r-a);u<=Math.floor(r+a);u++)for(let f=Math.floor(o-a);f<=Math.floor(o+a);f++)tc.get(u+","+f)?.forEach(l);c&&e.add(c)}let i=[...e];return{items:[],removed:i,cost:i.length*Rs.erase[1]}}function TS(n){let t=Cn(),e=+k("spread").value*.1,i=[],s=[];if(t==="erase")return SS(n,e);for(let[r,o]of n){let a=t==="bloom"||t==="reed",c=1+Math.round(e*e*(a?56:23));for(let h=0;h<c;h++){let l=h*2.39996,u=e*Math.sqrt(h/c),f=[r+u*Math.cos(l),o+u*Math.sin(l)];!Hh(f)||y.garden.some(d=>st(d.p,f)<.135)||i.some(d=>st(d.p,f)<(a?.112:.245))||i.push({p:f,kind:t})}}return{items:i,removed:s,cost:(i.length+s.length)*Rs[t][1]}}function Id(n,t,e=!1){let i=new Map,s;function r(o,a,c,h,l,u,f,d,g,x,m=!1){i.has(o)||i.set(o,{g:a(),vertex:m,list:[]}),i.get(o).list.push({source:s,p:h.clone().add(new nt(l,u,f)),w:d,h:g,d:x,c})}for(s of n){let{p:o,kind:a}=s,c=new nt(o[0],St(...o,In.attributes.position),o[1]),h=.94+hi(o[0]*7,o[1]*7)*.18;if(e){let f=a==="reed"||a==="bloom";r("remove",()=>new Qi(.08,8,6),16726318,c,0,f?.06:.28,0,f?.6:1,f?.6:1,f?.6:1);continue}if(a==="bloom"||a==="reed"){let f=a==="reed",d=f?.65:1,g=f?.78:.92;for(let x=0;x<5;x++)r(a,()=>Xd(f?16773038:16744615),16777215,c,Math.sin(x*2.4)*.07*d,0,Math.cos(x*2.4)*.085*d,h*d,g,h*d,!0);continue}let l=a==="broad"?["wide","wind","round","tall"][Math.abs(Math.floor(o[0]*34+o[1]*17))%4]:a,u=a==="cherry"?16758992:a==="maple"?13653034:a==="fir"?3376731:6595393;r("trunk",()=>new Kn(.016,.031,.235,7),7554602,c,0,.11*h,0,h,h,h),r((a==="fir"?"pine":"canopy")+l,()=>Vd(l),u,c,0,0,0,h*1.22,h*1.26,h*1.22,!0)}for(let[o,{g:a,list:c,vertex:h}]of i){let l=new bs(a,new zn({vertexColors:h,flatShading:!0,side:Ge,transparent:t===Te,opacity:t===Te?.7:1}),c.length);c.forEach(({p:u,w:f,h:d,d:g,c:x},m)=>{l.setMatrixAt(m,new jt().makeRotationY(u.x*13+u.z*8).scale(new nt(f,d,g)).setPosition(u)),l.setColorAt(m,new ft(x))}),e?(l.renderOrder=42,l.material.depthTest=!1,l.material.depthWrite=!1):t===$r&&(l.userData.plants=c.map(u=>u.source)),l.userData.kind=o,l.castShadow=l.receiveShadow=t===$r,t.add(l)}}function m1(){Yh.invalidate(),Ih($r),Id(y.garden,$r),nS(),ni.shadowMap.needsUpdate=!0}var ks=n=>["hut","shop","tap","toilet","lodge","dock"].includes(n);function Ac(n,t){let[e,i,s,r]=n.map(c=>c/at),o=Ie(t[0],e,i),a=Ie(t[1],s,r);return o===e||o===i||a===s||a===r?[o,a]:[[e,a],[i,a],[o,s],[o,r]].sort((c,h)=>st(t,c)-st(t,h))[0]}function g1(n,t,e,i=!1){let s=gi(n),r=n.pts[0],o=pi(n),a=[],c=new Set,h=e+Math.max(...o.map(l=>st(l,r)));for(let l of t){let u=l.pts;for(let f=1;f<u.length;f++){let d=u[f-1],g=u[f],x=[d,g];if(!(Ot(r,x).d>h))for(let m of[r,...o,d,g]){let{q:p,t:w}=Ot(m,x),v=Ac(s,p),_=st(v,p);if(_>e+1e-6)continue;let C=l.id+"/"+p.map(T=>T.toFixed(5)).join(",");c.has(C)||(c.add(C),a.push({...l,q:p,edge:v,d:_,i:f-1+(l.main?1:0),t:w,center:st(r,p)}))}}}a.sort((l,u)=>Number(u.live)-Number(l.live)||l.d-u.d||l.center-u.center);for(let l of a){let u=[l.edge,l.q];if(!y.works.some(f=>oe(f.k)&&f!==n&&st(f.pts[0],r)>.001&&Mn(u,pi(f),i?.15:.032))&&!kn.some(f=>!Ts(f,...r)&&Mn(u,pi(f),.01))&&!cn(u).some(f=>sh([f.x,f.z])))return l}}var hr=new Set,xr=new WeakMap,uh=new Map;function fh(n,t=!1){let e=[];for(let[i,s]of y.works.entries())if(!s.closed){if(s.k==="center")e.push({id:i,main:!0,pts:Wn,live:!t});else if(Me(s.k)&&s.k!=="cable"){if(t&&(s.k==="bridge"||s.k==="tunnel"))continue;if(s.k==="bridge"||s.k==="tunnel")for(let r of s.pts)e.push({id:i,pts:[r,r],live:hr.has(s)});else e.push({id:i,pts:s.pts,live:hr.has(s)})}}return g1(n,e,t?.42:.6)}function x1(n,t){t?(n.entry=t.q,n.accessEdge=t.edge,xr.set(n,t)):(delete n.entry,delete n.accessEdge,xr.delete(n))}function mn(n){return Be(n.k)?!!to(n):ks(n.k)?!!xr.get(n)?.live:!0}var ic=new WeakMap;function to(n,t=Vi){if(t===Vi&&ic.has(n))return ic.get(n);let e=[{main:!0,id:-1,pts:Wn,live:!0}];for(let[s,r]of t.entries())r.work.k==="street"&&e.push({id:s,street:r,pts:r.pts,live:!0});let i=g1(n,e,1.3,!0);return t===Vi&&ic.set(n,i),i}var Be=n=>n==="parking"||n==="bus",Ui=n=>n.spaces||12,v1=n=>n*.0985+.3,dh=n=>n.k==="parking"?Ui(n)*2:24;function Q0(n){let t=Ot(n,Wn);for(let e of y.works){if(e.closed||e.k!=="street"&&e.k!=="bridge")continue;let i=Ot(n,e.pts);i.d<t.d&&(t={...i,street:{work:e}})}return t}function _1(n,t=!1,e=Vi){let i=Ot(n,Wn);i.i++;for(let s of e){if(!t&&s.work.k==="bridge")continue;let r=Ot(n,s.pts);r.d<i.d&&(i={...r,street:s})}return i}function ga(n,t,e,i){bn(n)&&(n=k("deckSize").value);let s=Be(n)||n==="center"?pp(n,i):n==="lodge"?.61:n==="tap"?.24:.4,r=s/2+.025,o=Be(n)||n==="center"?.52:s*.425,a=Be(n)||n==="center"?.52:s*.47+.038,c={pts:[t],turn:e},[h,l]=t,u=[[h-r,l-o],[h+r,l+a]].map(d=>An(c,d)),f=d=>u.map(g=>g[d]*at);return[Math.floor(Math.min(...f(0))+1e-7),Math.ceil(Math.max(...f(0))-1e-7),Math.floor(Math.min(...f(1))+1e-7),Math.ceil(Math.max(...f(1))-1e-7)]}var gi=n=>n.rect||ga(n.k,n.pts[0],n.turn,Ui(n)),Pd=([n,t,e,i],[s,r,o,a])=>n<r&&t>s&&e<a&&i>o;function y1(n,t){let[e,i,s,r]=gi(n),[o,a,c,h]=ga(Z,[0,0],Ce,+k("lotSize").value),[l,u]=yr(n.pts[0]);return[[(e-a)/at,u],[(i-o)/at,u],[l,(s-h)/at],[l,(r-c)/at]][t]}var ki=null;function gp(n){if(bn(Z))return null;let[t,e,i,s]=ga(Z,n,Ce,+k("lotSize").value);for(let r of y.works)if(oe(r.k)){let[o,a,c,h]=gi(r),l=i<h&&s>c&&e===o?0:i<h&&s>c&&t===a?1:t<a&&e>o&&s===c?2:t<a&&e>o&&i===h?3:-1;if(l>=0)return{anchor:r,side:l}}return null}function xp(n){if(!(!wn(Z)||!Us())){if(pt.length&&!ki&&(ki=gp(pt[0])),Ce=n,yh="",pt.length&&!ki&&(pt=[ph(pt[0])]),pt.length&&ki){let{anchor:t,side:e}=ki,i=y1(t,e);i[e<2?1:0]=pt[0][e<2?1:0],pt=[i]}Qe(),ki&&pt.length&&Xn(Z,pt[0]).reason&&Qt("\u539F\u5074\u7121\u6CD5\u8CBC\u9F4A\u65BD\u5DE5\uFF0C\u8ACB\u6539\u8B8A\u65B9\u5411\u6216\u91CD\u65B0\u9078\u4F4D")}}function ph(n){if(!oe(Z))return n;let t=nn(...n);if(!t)return n;let[e,i,s,r]=t.rect,[o,a,c,h]=ga(Z,[0,0],Ce,+k("lotSize").value);return a-o>i-e||h-c>r-s?n:[Ie(Math.round(n[0]*at),e-o,i-a)/at,Ie(Math.round(n[1]*at),s-c,r-h)/at]}function M1(n){if(Z==="dock"&&nn(...n))return ph(n);if(Z==="dock"){let i=yr(la.snap(n));if(!la.berth(i)||!Xn(Z,i).reason)return i;for(let s=1;s<=4;s++)for(let[r,o]of[[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]]){let a=yr([i[0]+r*s/at,i[1]+o*s/at]);if(!Xn(Z,a).reason)return a}return i}if(bn(Z))return n;if(nn(...n))return ph(n);let t=y.works.find(i=>oe(i.k)&&Pd(gi(i),ga(Z,n,Ce,+k("lotSize").value)));return t&&[0,1,2,3].map(i=>y1(t,i)).sort((i,s)=>st(i,n)-st(s,n)).find(i=>!Xn(Z,i).reason)||n}var b1=.03;function w1(n,t,e){return{k:"flat",pts:[n],level:t.lowest,r:.12,pad:t.rect,cost:e}}var ES=.35;function AS(n,t){let e=0;for(let i=0;i<n.length-t;i++){if((i+1)%t===0)continue;let s=n[i],r=n[i+1],o=n[i+t],a=n[i+t+1];e=Math.max(e,Math.hypot(r-s,o-s),Math.hypot(a-o,a-r))}return e*at}function vp(n){return(n*100).toFixed(1)+"%"}function Xn(n,t){let[e,i,s,r]=ga(n,t,n===Z?Ce:0,+k("lotSize").value),o=[[e,s],[i,s],[i,r],[e,r]].map(([N,q])=>[N/at,q/at]),a=[];for(let N=e;N<=i;N++)for(let q=s;q<=r;q++)a.push([N/at,q/at]);let c=[e,i,s,r],h=bn(n),l=!h&&kn.find(N=>o.every(q=>Ts(N,...q))),u=!l&&kn.some(N=>Pd(c,N.rect)),f=n==="platform",d=f||l?.k==="platform",g=a.map(N=>{if(!h)return l?l.level:je(...N);let q=Math.max(je(...N),je(...N,In.attributes.position));return f&&je(...N,Xr)<=0?Math.max(q,je(...N,xc)+.045,Dn(...N)-.055):q}),x=y.works.filter(N=>oe(N.k)&&!nn(...N.pts[0])).map(gi).filter(([N,q,rt,K])=>N<=i&&q>=e&&rt<=r&&K>=s),m=a.filter(([N,q])=>x.some(([rt,K,ct,vt])=>N*at>=rt-1e-6&&N*at<=K+1e-6&&q*at>=ct-1e-6&&q*at<=vt+1e-6)).map(N=>je(...N)),p=n==="dock"?la.berth(t):null,w=n==="slab",v=w?AS(g,r-s+1):0,_=h?Math.max(...g)+(w?.032:.095):l?l.level:m.length?m[0]:Math.min(...g),C=Math.max(...g)-Math.min(...g),T=(i-e)*(r-s)/(at*at),E=Math.ceil(h?T*(Ft[n][1]+C*(w?1800:650)):820*T+C*1200),I={k:n,pts:[t],rect:c},S={get q(){return fh(I)?.q}},b=Be(n)?to(I):null,P=y.works.filter(N=>N.k==="cable").map(N=>Sg(N,n,o,_)).find(Boolean),U="";a.some(N=>ei(...N)>Bi-.24)?U="\u57FA\u5730\u8D85\u51FA\u5730\u5716\u908A\u754C":n==="dock"&&!p?U=It.sea?"\u8ACB\u9078\u6D77\u5CB8\u65C1\u7684\u7A7A\u5730":"\u8ACB\u9078\u5929\u7136\u6E56\u6CCA\u7684\u5CB8\u908A\u7A7A\u5730":di.some(N=>Mn([N.pts[0],N.berth.q],o,.09))?U="\u8ACB\u907F\u958B\u78BC\u982D\u68E7\u6A4B":p&&di.some(N=>st(N.berth.q,p.q)<.55)?U="\u8ACB\u8207\u5176\u4ED6\u6CCA\u4F4D\u4FDD\u6301\u8DDD\u96E2":p&&y.works.some(N=>oe(N.k)&&Mn([t,p.q],pi(N),.09))?U="\u68E7\u6A4B\u78B0\u5230\u5176\u4ED6\u5EFA\u7BC9":f&&je(...t,Xr)<-.5?U="\u8ACB\u5C07\u6728\u53F0\u4E2D\u5FC3\u79FB\u5230\u96E2\u5CB8 500 \u516C\u5C3A\u5167":f&&di.some(N=>N.sail&&Mn(N.sail.path,o,.2))?U="\u6E21\u8F2A\u6B63\u5728\u901A\u904E\uFF0C\u8ACB\u7B49\u5019\u8FD4\u822A\u6216\u79FB\u958B\u5E73\u53F0":p&&kn.some(N=>N!==l&&Mn([t,p.q],pi(N),.12))?U="\u78BC\u982D\u68E7\u6A4B\u78B0\u5230\u5176\u4ED6\u5E73\u53F0":!d&&a.some(N=>Dn(...N,.075)>0)?U="\u57FA\u5730\u78B0\u5230\u5929\u7136\u6C34\u57DF\uFF0C\u8ACB\u5F80\u5CB8\u4E0A\u79FB":f1(u1({k:n,pts:[t],turn:n===Z?Ce:0,spaces:+k("lotSize").value},o))?U="\u57FA\u5730\u8207\u8DEF\u9762\u91CD\u758A\uFF0C\u8ACB\u5F80\u8DEF\u65C1\u79FB":y.works.some(N=>oe(N.k)&&Pd([e,i,s,r],gi(N)))?U="\u5730\u57FA\u8207\u5176\u4ED6\u5EFA\u7BC9\u91CD\u758A":u?U=h?"\u5E73\u53F0\u7BC4\u570D\u91CD\u758A\uFF0C\u8ACB\u79FB\u81F3\u908A\u7DE3\u76F8\u63A5\u8655":"\u8ACB\u5C07\u6574\u500B\u57FA\u5730\u653E\u5728\u5E73\u53F0\u5167\uFF0C\u6216\u79FB\u81F3\u5E73\u53F0\u5916":h&&y.works.some(N=>N.entry&&Mn([N.entry,N.pts[0]],o,.06))?U="\u8ACB\u907F\u958B\u5EFA\u7BC9\u51FA\u5165\u53E3":!h&&!l&&m.some(N=>Math.abs(N-_)>1e-5)?U="\u76F8\u9130\u57FA\u5730\u9AD8\u5EA6\u4E0D\u540C\uFF0C\u8ACB\u6539\u9078\u53E6\u4E00\u5074":P?U=P:y.works.some(N=>hn(N.k)&&N.k!=="cable"&&(h||Be(n)?Mn(N.pts,o,Ps(N)):T1(N,I)))?U="\u57FA\u5730\u8207\u6B65\u9053\u91CD\u758A\uFF0C\u8ACB\u5F80\u8DEF\u65C1\u79FB":!d&&y.works.some(N=>N.k==="river"&&Mn(N.pts,o,Ps(N)))?U="\u57FA\u5730\u78B0\u5230\u4EBA\u5DE5\u6CB3\u9053\uFF0C\u8ACB\u5F80\u5CB8\u4E0A\u79FB":Be(n)&&!b?U="\u8ACB\u9760\u8FD1\u5DF2\u9023\u901A\u7684\u99AC\u8DEF\uFF0C\u4E26\u4FDD\u6301\u5730\u57FA\u5230\u8DEF\u9762\u7684\u8ECA\u9053\u66A2\u901A":w&&v>ES+1e-6?U="\u6700\u5927\u5761\u5EA6 "+vp(v)+"\uFF0C\u8D85\u904E 35%\uFF0C\u8ACB\u6539\u7528\u6728\u9020\u5E73\u53F0":!h&&C>.32&&(U="\u5761\u9762\u843D\u5DEE\u904E\u5927\uFF0C\u8ACB\u5148\u5206\u5340\u6574\u5730");let V=h||l||C<1e-5,H=!V&&!U&&C<=(n==="dock"?.2:b1)+1e-6;return{berth:p,x0:e,x1:i,z0:s,z1:r,corners:o,samples:a,lowest:_,adjacent:!!m.length,delta:C,reason:U,cost:E,center:S,rect:c,deck:h,grade:v,support:l,autoLevel:H,ready:!!V||H}}function mh(n){let t=[];for(let e=0;e<4;e++){let i=n.corners[e],s=n.corners[(e+1)%4];t.push(...cn([i,s]).map(r=>(n.deck||n.support||n.autoLevel?r.y=n.lowest:n.rect&&(r.y=je(r.x,r.z)),r.add(new nt(0,.052,0)))))}return t}k("rotateSite").onclick=()=>{if(Us())if(pr(Z)){Ce=(Ce+1)%8,pt.length&&Ph.set(pt.at(-1),Ce);let n=fr;Qe(),n&&(fr=n,U1(n))}else wn(Z)&&xp((Ce+1)%4)};window.addEventListener("keydown",n=>{Gi&&(wn(Z)||pr(Z))&&n.code==="KeyR"&&!n.repeat&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&!n.isComposing&&!n.target.matches?.("input,select,textarea")&&(n.preventDefault(),k("rotateSite").click())});k("levelSite").onclick=()=>{if(!Us()||!wn(Z)||!pt.length)return;let n=pt[0],t=Xn(Z,n);if(t.reason||t.ready||y.cash<t.cost)return;let e=t.cost+Qa.cost;e>y.cash&&!confirm("\u6574\u5730\u8207\u5EFA\u7BC9\u5408\u8A08 "+le(e)+"\uFF0C\u5C1A\u7F3A "+le(e-y.cash)+"\u3002\u8981\u5148\u652F\u4ED8 "+le(t.cost)+" \u53EA\u6574\u5E73\u57FA\u5730\u55CE\uFF1F")||(y.works.push(w1(n,t,t.cost)),y.spent+=t.cost,y.cash-=t.cost,xh(),Qe(),Rn(),Nn(),dt||Qt("\u57FA\u5730\u5DF2\u6574\u5E73\uFF0C\u8ACB\u78BA\u8A8D\u5EFA\u7BC9\u65BD\u5DE5\u3002"))};function CS(n){if(!Vi.some(e=>e.work===n))return"";let t=Vh(n);if(Vi.some(e=>e.work!==n&&!t.some(i=>i.work===e.work)))return"\u6B64\u64CD\u4F5C\u6703\u4F7F\u5176\u4ED6\u99AC\u8DEF\u6216\u6A4B\u6881\u5931\u806F\uFF0C\u8ACB\u5148\u63A5\u901A\u66FF\u4EE3\u8DEF\u7DDA";for(let e of y.works)if(Be(e.k)&&mn(e)&&!to(e,t))return"\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u7AD9\u6C92\u6709\u5176\u4ED6\u53EF\u7528\u8ECA\u9053\uFF0C\u8ACB\u5148\u63A5\u901A\u66FF\u4EE3\u8DEF\u7DDA";return""}function S1(n){if(y.phase!=="open")return"";let t=s=>n.has(y.works[s]);if(y.people.some(s=>!s.finished&&(s.visit&&t(s.visit.id)||s.trip?.some(r=>t(r.id)))))return"\u65C5\u5BA2\u6B63\u5728\u4F7F\u7528\u9019\u6BB5\u884C\u7A0B\u6216\u8A2D\u65BD\uFF0C\u8ACB\u7B49\u5019\u8FD4\u7A0B\u6216\u6539\u9078\u5176\u4ED6\u4F4D\u7F6E\u3002";let e=n.size===1?n.values().next().value:null;if(!e||!Be(e.k)&&e.k!=="street"&&e.k!=="bridge")return"";let i=Be(e.k)?null:Vh(e);for(let s of y.rides||[]){if(s.cancelled||s.end<=as()&&!y.people.some(o=>!o.finished&&o.ride===s.key))continue;let r=y.works[s.site];if(r===e||i&&r&&mn(r)&&!to(r,i))return"\u63A5\u99C1\u73ED\u6B21\u4ECD\u9700\u4F7F\u7528\u9019\u5EA7\u8A2D\u65BD\u6216\u8ECA\u9053\uFF0C\u8ACB\u7B49\u5019\u63A5\u99C1\u7D50\u675F\u6216\u5148\u63A5\u901A\u66FF\u4EE3\u9053\u8DEF\u3002"}return""}function tg(n){if(y.phase==="open"){let t=new Map(n.map((i,s)=>[i,s])),e=i=>t.get(y.works[i]);for(let i of y.people){if(i.finished)delete i.trip,delete i.visit;else{for(let s of i.trip||[])s.id=e(s.id);i.visit&&(i.visit.id=e(i.visit.id))}i.bed!=null&&(i.bed=e(i.bed)),i.used=(i.used||[]).map(e).filter(s=>s!=null)}y.rides=(y.rides||[]).filter(i=>e(i.site)!=null);for(let i of y.rides)i.site=e(i.site)}y.works=n}function eg(n,t){let e=n.filter(r=>y.works.includes(r)&&!mn(r)),i=[];t?.k==="street"&&!t.closed&&!Vi.some(r=>r.work===t)&&i.push("\u5C1A\u672A\u63A5\u901A\u806F\u5916\u9053\u8DEF\uFF0C\u7121\u6CD5\u63D0\u4F9B\u63A5\u99C1");let s=y.works.filter(r=>r.k==="street"&&!r.closed&&!Vi.some(o=>o.work===r));return!i.length&&s.length&&i.push("\u76EE\u524D\u6709 "+s.length+" \u689D\u99AC\u8DEF\u672A\u63A5\u901A\u806F\u5916\u9053\u8DEF"),e.length&&i.push(e.length+" \u5EA7\u8A2D\u65BD\u5931\u806F\uFF0C\u66AB\u505C\u670D\u52D9"),i.length?" \xB7 "+i.join(" \xB7 "):""}function RS(n){let t=kn.filter(r=>r.k==="platform"&&Mn(n.pts,pi(r),n.r+.15)),e=y.works.filter(r=>r.k==="bridge"&&cn(r.pts).some(o=>Ot([o.x,o.z],n.pts).d<n.r+.2));if(!e.length&&!t.length)return"";let i=Ct.array.slice(),s=Je.attributes.color.array.slice();try{Ct.array.set(Gd);for(let r of y.works)r!==n&&dr(r.k)&&bg(r);for(let r of t){let[o,a,c,h]=r.rect;for(let l=o;l<=a;l++)for(let u=c;u<=h;u++)if(je(l/at,u/at)>r.level-.09)return"\u56DE\u586B\u5F8C\u6703\u78B0\u5230\u6728\u9020\u5E73\u53F0\uFF0C\u8ACB\u5148\u79FB\u958B\u5E73\u53F0"}for(let r of e)if(Qr(r).some(o=>Lh(r,o)))return"\u56DE\u586B\u5F8C\u5C71\u5761\u6703\u78B0\u5230\u6A4B\u9762\uFF0C\u8ACB\u5148\u8ABF\u6574\u6A4B\u6881"}finally{Ct.array.set(i),Je.attributes.color.array.set(s)}return""}function IS(n){return n?.k==="dock"&&di.some(t=>t.sail&&(t===n||t.sail.to&&st(t.sail.to,n.pts[0])<.001))?"\u6E21\u8F2A\u6B63\u5728\u822A\u884C\uFF0C\u8ACB\u7B49\u5019\u8FD4\u822A":n?.k==="river"?RS(n):!n||!wn(n.k)&&!Me(n.k)?"\u8ACB\u9EDE\u9078\u5EFA\u7BC9\u3001\u8DEF\u7DDA\u6216\u4EBA\u5DE5\u6CB3\u9053":n.k==="center"?"\u904A\u5BA2\u4E2D\u5FC3\u662F\u767B\u5C71\u53E3\uFF0C\u7121\u6CD5\u62C6\u9664":bn(n.k)&&y.works.some(t=>oe(t.k)&&Ts(n,...t.pts[0])||Me(t.k)&&t.pts.some(e=>Ts(n,...e)))?"\u5E73\u53F0\u4E0A\u4ECD\u6709\u5EFA\u7BC9\u6216\u8DEF\u7DDA\uFF0C\u8ACB\u5148\u79FB\u9664\u4E0A\u65B9\u5DE5\u7A0B":S1(new Set([n]))}function PS(n){let t=[];for(let e of y.works)if(Me(e.k)&&e.k==="cable"==(n.k==="cable"))for(let i=1;i<e.pts.length;i++)t.push([e.pts[i-1],e.pts[i]]);if(n.k!=="cable")for(let e=1;e<Wn.length;e++)t.push([Wn[e-1],Wn[e]]);for(let e=1;e<n.pts.length;e++){let i=n.pts[e-1],s=n.pts[e],r=st(i,s);if(r<.001)return!0;let o=(s[0]-i[0])/r,a=(s[1]-i[1])/r,c=l=>Math.abs((l[0]-i[0])*a-(l[1]-i[1])*o),h=l=>(l[0]-i[0])*o+(l[1]-i[1])*a;for(let[l,u]of t){if(c(l)>.001||c(u)>.001)continue;let f=h(l),d=h(u);if(Math.min(r,Math.max(f,d))-Math.max(0,Math.min(f,d))>.001)return!0}t.push([i,s])}return!1}function pi(n){let[t,e,i,s]=gi(n);return[[t,i],[e,i],[e,s],[t,s]].map(r=>r.map(o=>o/at))}function T1(n,t){let e=pi(t),i=n.pts;for(let s=1;s<i.length;s++){let r=i[s-1],o=i[s];if(!Mn([r,o],e,Ps(n)))continue;let a=(c,h)=>{if(t.k==="center")return st(c,Fe)<.001&&h[1]<=Fe[1]+.001;if(Be(t.k))return!1;let l=Ac(gi(t),c);if(st(c,l)>.001)return!1;let[u,f]=c,[d,g]=h,[[x,m],,[p,w]]=e;return u<=x+.001&&d<x||u>=p-.001&&d>p||f<=m+.001&&g<m||f>=w-.001&&g>w};if(!(s===1&&a(r,o)||s===i.length-1&&a(o,r)))return!0}return!1}var E1=new WeakMap;function kd(n,t){let e=Ac(gi(n),t);if(Z==="street"){let i=t[0]-e[0],s=t[1]-e[1],r=Math.hypot(i,s);if(r>0){let o=dp*Math.min(Math.abs(i),Math.abs(s))/Math.max(Math.abs(i),Math.abs(s));e[0]+=i*o/r,e[1]+=s*o/r}}return E1.set(e,n),e}function A1(n,t){let e=E1.get(n);return e?kd(e,t):n}function _p(){let n=Z,t=pt,e=+k("size").value/10,i=+k("depth").value/1e3,s={k:n,pts:t,cost:Ft[n][1]},r=Ft[n][2];if(dt="",n==="demolish"){let l=t.length&&y.works[on];return dt=IS(l),l?.k==="river"?r="\u56DE\u586B\u4EBA\u5DE5\u6CB3\u9053 \xB7 "+Ln(l).km.toFixed(2)+" km<br>\u6574\u6BB5\u79FB\u9664\uFF0C\u4E0D\u9000\u8CBB\u3002\u4FDD\u7559\u5929\u7136\u6EAA\u6E56\u8207\u5176\u4ED6\u5DE5\u7A0B\u3002":l&&(r=Ft[l.k][0]+(Me(l.k)?" \xB7 \u6574\u689D "+Ln(l).km.toFixed(2)+" km":" \xB7 1 \u5EA7")+"<br>\u53EA\u62C6\u9664\u9078\u53D6\u7684\u5DE5\u7A0B\uFF0C\u4E0D\u9000\u8CBB\u3002\u4FDD\u7559\u5730\u5F62\u53CA\u5176\u4ED6\u5DE5\u7A0B\uFF0C\u65B7\u8DEF\u7684\u8A2D\u65BD\u5C07\u66AB\u505C\u670D\u52D9\u3002"),{o:s,message:r}}if(n==="parking"&&(s.spaces=+k("lotSize").value,s.cost=s.spaces*600),n==="path"&&(s.paving=rh),n==="plant"&&t.length){Object.assign(s,TS(t));let l=s.items.length+s.removed.length;if(r=Rs[Cn()][0]+"\u3000"+l+" \u682A",Cn()==="erase"&&l){let u=s.removed.filter(f=>f.key).length;r+="<br>\u539F\u751F "+u+" \u682A \xB7 \u81EA\u7A2E "+(l-u)+" \u682A\uFF0C\u78BA\u8A8D\u5F8C\u6C38\u4E45\u79FB\u9664"}return l?s.cost>y.cash&&(dt="\u8CC7\u91D1\u4E0D\u8DB3"):dt=Cn()==="erase"?"\u7BC4\u570D\u5167\u6C92\u6709\u53EF\u79FB\u9664\u7684\u690D\u88AB":"\u8ACB\u907F\u958B\u6C34\u57DF\u3001\u9661\u5761\u3001\u9053\u8DEF\u6216\u5DF2\u7A2E\u690D\u5340",{o:s,message:r}}if(!t.length)return dt="\u8ACB\u5148\u9EDE\u9078\u4F4D\u7F6E",n==="plant"&&(r=Rs[Cn()][0]+"\u3000"+le(Rs[Cn()][1])+"\uFF0F\u682A \xB7 \u9EDE\u9078\u5730\u9762"),Be(n)?r=le(s.cost)+" \xB7 \u6BCF\u65E5\u6700\u591A "+dh(s)+" \u4EBA<br>\u9EDE\u9078\u99AC\u8DEF\u6216\u806F\u5916\u9053\u8DEF\u65C1\u7A7A\u5730"+(n==="bus"?" \xB7 4 \u73ED \xD7 6 \u4EBA":" \xB7 \u6BCF\u683C 2 \u4EBA"):n==="dock"?r=Ft.dock[2]:oe(n)&&(r="\u6BCF\u683C 100 m \xB7 \u5730\u57FA\u81EA\u52D5\u63A5\u9130\u8FD1\u9053\u8DEF<br>\u7DA0\u9EDE\u53EF\u84CB\uFF0C\u843D\u5DEE "+b1*1e3+" m \u5167\u514D\u8CBB\u6574\u5E73\u3002\u9EC3\u9EDE\u5148\u6574\u5E73\uFF0C\u7D05\u9EDE\u4E0D\u53EF\u7528\u3002"),{o:s,message:r};$d(s);let{path:o,km:a,rise:c,grade:h}=Ln(s);if(dr(n)){if(Object.assign(s,{r:e,depth:i,level:St(...t[0])}),n==="flat"){delete s.r,delete s.depth;let{skipped:u,selected:f}=Nw(s);if(r=f?"\u8ABF\u6574 "+s.cells.length+" \u500B\u683C\u9EDE\u3000\u6700\u4F4E\u9AD8\u5EA6 "+Math.round(s.level*1e3)+" m":"\u9078\u5340\u5167\u6C92\u6709\u53EF\u65BD\u5DE5\u7684\u683C\u9EDE",u&&(r+="<br>\u5DF2\u7565\u904E "+u+" \u500B\u53D7\u4FDD\u8B77\u5730\u5F62\u9EDE"),s.trim&&(r+='<br><b class="cutWarning">\u7D05\u8272\u6B65\u9053\u5C07\u79FB\u9664 '+Math.round(s.trim.km*1e3)+" m\uFF0C\u53EF\u80FD\u4E2D\u65B7\u901A\u884C</b>"),s.trim&&y.phase==="open"){let d=new Set(s.trim.after);dt=S1(new Set(y.works.filter(g=>!d.has(g))))}return!s.cells.length&&!s.trim?dt=f?"\u6B64\u8655\u5DF2\u5E73\u6574":"\u6C92\u6709\u53EF\u6574\u5E73\u7684\u5340\u57DF\uFF0C\u8ACB\u79FB\u81F3\u7A7A\u5730":s.cost>y.cash&&(dt="\u8CC7\u91D1\u4E0D\u8DB3"),{o:s,message:r}}if(n==="cut"||n==="fill")return delete s.r,delete s.level,{o:s,message:Fw(s)};if(n==="river"&&t.length<2)return dt="\u8ACB\u9078\u6CB3\u9053\u7D42\u9EDE",{o:s,message:"\u8D77\u9EDE \xB7 "+(ih(t[0],0)?.name||"\u5730\u9762")};let l=o.map(u=>[u.x,u.z]);l.some(u=>na(u)<e+.26)?dt="\u8ACB\u907F\u958B\u99AC\u8DEF\u8207\u806F\u5916\u9053\u8DEF":l.some(u=>ei(...u)>Bi-e-.25)?dt="\u5DE5\u7A0B\u8D85\u51FA\u5730\u57FA\u7BC4\u570D":l.some(u=>y.works.some(f=>f.k!=="bridge"&&(hn(f.k)||oe(f.k))&&Di(u,f)<e+(f.r||.13)))&&(dt="\u8ACB\u907F\u958B\u6B65\u9053\u3001\u7E9C\u8ECA\u7AD9\u8207\u5EFA\u7BC9"),!dt&&kn.some(u=>Mn(t,pi(u),e))&&(dt="\u8ACB\u907F\u958B\u5E73\u53F0"),dt||(dt=Gw(s,o)),s.cost=Math.round(Ft[n][1]*Math.max(.1,a)*2*e*i/.08),r="\u6CB3\u9053 "+a.toFixed(2)+" km<br>"+t.map(u=>ih(u,0)?.name||"\u5730\u9762").join(" \u2192 ")}else if(n==="street")s.r=.35,s.cost=Math.ceil(a*Ft.street[1]),r=t.length===1?"\u5DF2\u63A5\u4E0A\u9053\u8DEF\uFF0C\u8ACB\u9EDE\u9078\u4E0B\u4E00\u9EDE\u3002":"\u99AC\u8DEF "+a.toFixed(2)+" km \xB7 \u6700\u5927\u5761\u5EA6 "+Math.round(h*100)+"%<br>\u53EF\u7E7C\u7E8C\u9078\u9EDE\uFF0C\u6216\u78BA\u8A8D\u65BD\u5DE5\u5F8C\u5728\u8DEF\u65C1\u8208\u5EFA\u4EA4\u901A\u8A2D\u65BD\u3002",Q0(t[0]).d>.001&&!t.slice(1).some(l=>Q0(l).d<.001)&&!y.works.some(l=>hn(l.k)&&l.k!=="cable"&&!l.closed&&Ot(t[0],l.pts).d<.001)?dt="\u8ACB\u5F9E\u65E2\u6709\u9053\u8DEF\u6216\u6A4B\u6881\u958B\u59CB":t.length<2?dt="\u8ACB\u9EDE\u4E0B\u4E00\u9EDE":h>Ft.street[3]?dt="\u99AC\u8DEF\u5761\u5EA6\u8D85\u904E 48%\uFF0C\u8ACB\u7E5E\u5761":o.some(l=>ei(l.x,l.z)>Bi-.3)?dt="\u99AC\u8DEF\u8D85\u51FA\u5730\u5716\u908A\u754C":o.some(l=>Rd(l,s,.25))?dt="\u8DE8\u6C34\u8ACB\u6539\u7528\u6A4B\u6881\uFF0C\u99AC\u8DEF\u53EA\u80FD\u5728\u6A4B\u982D\u77ED\u8DDD\u96E2\u63A5\u5761":t.slice(1).some((l,u)=>cn([t[u],l]).every(f=>na([f.x,f.z])<.08))?dt="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5":y.works.some(l=>oe(l.k)&&f1(u1(l),t))?dt="\u99AC\u8DEF\u8ACB\u7E5E\u958B\u5EFA\u7BC9\u8207\u505C\u8ECA\u5834":y.works.some(l=>hn(l.k)&&o.some(u=>Di([u.x,u.z],l)<.25+Ps(l)&&!j0(t,l.pts,u,.25+Ps(l),!jr(l.k))))&&(dt="\u99AC\u8DEF\u8ACB\u907F\u958B\u6B65\u9053\u8207\u7E9C\u8ECA\u7AD9");else if(hn(n)){if(t.length<2)dt=n==="cable"?"\u8ACB\u9EDE\u9078\u7E9C\u8ECA\u7D42\u7AD9":"\u8ACB\u9EDE\u4E0B\u4E00\u9EDE";else if(n==="cable"){if(t.length!==2||st(...t)<.36?dt="\u8ACB\u9078\u64C7\u76F8\u8DDD\u81F3\u5C11 360 m \u7684\u5169\u7AD9":t.some(Hi)?dt="\u7E9C\u8ECA\u7AD9\u9808\u4F4D\u65BC\u4E7E\u5730":o.some(Tg)?dt="\u8ECA\u5EC2\u6DE8\u7A7A\u4E0D\u8DB3\uFF0C\u8ACB\u6539\u9078\u8D77\u8A16\u9EDE":t.some(l=>y.works.some(u=>oe(u.k)&&st(l,u.pts[0])<(u.r||.32)+.17&&!(u.k==="center"&&st(l,Fe)<.01)))&&(dt="\u7E9C\u8ECA\u7AD9\u8ACB\u907F\u958B\u5EFA\u7BC9\u7269"),!dt)for(let l of y.works){if(wn(l.k)){if(l.k==="center"&&t.some(u=>st(u,Fe)<.001))continue;dt=Sg(s,l.k,pi(l),St(...l.pts[0]))}else Me(l.k)&&l.k!=="cable"&&X0(s,l,Qr(l))&&(dt="\u7E9C\u8ECA\u8207\u65E2\u6709\u8DEF\u7DDA\u6DE8\u7A7A\u4E0D\u8DB3");if(dt)break}}else n==="board"?kg(o)&&(dt="\u6728\u68E7\u9053\u8ACB\u6CBF\u5CB8 500 \u516C\u5C3A\u5167\u92EA\u8A2D\uFF0C\u9060\u8DDD\u8DE8\u6C34\u8ACB\u7528\u6A4B\u6881"):n==="tunnel"?dt=Lg(s,o):n==="bridge"?t.some((l,u)=>Hi(l)&&s.deck?.[u]==null)?dt="\u8ACB\u9078\u64C7\u4E7E\u5730\u6216\u65E2\u6709\u6A4B\u9762":Cg(s)?dt="\u6A4B\u9762\u9AD8\u4F4E\u5DEE\u904E\u5927\uFF0C\u8ACB\u62C9\u9577\u63A5\u5761\u8DDD\u96E2":o.some(l=>Lh(s,l))?dt="\u6A4B\u9762\u78B0\u5230\u5C71\u5761\uFF0C\u8ACB\u6539\u9078\u6A4B\u53F0":o.some(l=>l.y<Dn(l.x,l.z)+.02)&&(dt="\u6A4B\u9762\u4F4E\u65BC\u6C34\u9762"):o.some(l=>Rd(l,s))&&(dt="\u8DE8\u6C34\u8ACB\u6539\u7528\u6A4B\u6881");if(!dt&&h>Ft[n][3]&&(dt="\u904E\u9661\uFF0C\u4E0A\u9650 "+Math.round(Ft[n][3]*100)+"%\uFF0C\u8ACB\u7E5E\u5761\u6216\u63DB\u5DE5\u6CD5"),s.cost=Math.ceil(a*(n==="path"?bc[rh][1]:Ft[n][1])+c*550),r=t.length+" \u9EDE \xB7 "+a.toFixed(2)+" km\u3000\u722C\u5347 "+Math.round(c*1e3)+" m<br>\u6700\u5927\u5761\u5EA6 "+Math.round(h*100)+"%",n==="board"&&(r+="<br>\u9AD8\u67B6\u6728\u68E7\u9053"+(h>.600001?" \xB7 \u9661\u5761\u6BB5\u81EA\u52D5\u92EA\u8A2D\u6728\u968E":" \xB7 \u6728\u677F\u8207\u8B77\u6B04")),n==="tunnel"&&(r+="<br>"+(t.length<2?"\u8ACB\u9EDE\u9078\u53E6\u4E00\u5074\u6D1E\u53E3":"\u6B65\u884C\u96A7\u9053 \xB7 \u50C5\u5169\u7AEF\u53EF\u901A\u884C")),s.landings&&(r+="<br>"+s.landings.map((l,u)=>l?u?"\u7D42\u9EDE":"\u8D77\u9EDE":"").filter(Boolean).join("\u3001")+"\u5DF2\u81EA\u52D5\u929C\u63A5\u6B65\u9053"),n==="cable"&&(s.cost=t.length===2?3e3+Math.ceil(a*Ft[n][1]):0,r=t.length===1?"\u8D77\u7AD9\u5DF2\u9078\u5B9A\uFF0C\u8ACB\u9EDE\u9078\u7D42\u7AD9\u3002":"\u8D77\u7AD9 \u2192 \u7D42\u7AD9 \xB7 "+a.toFixed(2)+" km<br>\u5169\u7AD9\u53EF\u929C\u63A5\u6B65\u9053\uFF0C\u6CBF\u7DDA\u4E0D\u505C\u9760\u3002"),o.length>1){let l=Math.min(...o.map(f=>f.y)),u=Math.max(...o.map(f=>f.y));r+='<svg viewBox="0 0 220 46"><polyline fill="none" stroke="#fada8d" stroke-width="2" points="'+o.map((f,d)=>[d*220/(o.length-1),43-40*(f.y-l)/Math.max(.03,u-l)].join(",")).join(" ")+'"/></svg>'}}else if(bn(n)){let l=Xn(n,t[0]);Object.assign(s,{rect:l.rect,level:l.lowest,cost:l.cost,turn:Ce}),dt=l.reason,r=l.x1-l.x0+" \xD7 "+(l.z1-l.z0)+" \u683C \xB7 \u9AD8\u4F4E\u5DEE "+Math.round(l.delta*1e3)+" m<br>"+(n==="slab"?"\u6700\u5927\u5761\u5EA6 "+vp(l.grade)+"\uFF08\u4E0A\u9650 35%\uFF09":"\u67B6\u9AD8\u4FDD\u7559\u539F\u5761\u9762")+" \xB7 \u53F0\u4E0A\u5EFA\u7BC9\u514D\u6574\u5730"}else if(oe(n)){s.turn=Ce;let l=Xn(n,t[0]);if(r=(l.adjacent?"\u7DCA\u9130\u64F4\u5EFA \xB7 ":"")+(l.x1-l.x0)+" \xD7 "+(l.z1-l.z0)+" \u683C \xB7 \u9AD8\u4F4E\u5DEE "+(l.delta*1e3).toFixed(1)+" m\u3000"+(l.autoLevel?"\u65BD\u5DE5\u6642\u514D\u8CBB\u6574\u5E73":l.ready?"\u5DF2\u5E73\u6574":"\u672A\u6574\u5E73"),l.support&&(r+="<br>"+Ft[l.support.k][0]+" \xB7 \u514D\u6574\u5730"),dt=l.reason||(l.ready?"":"\u8ACB\u5148\u6574\u5E73\u57FA\u5730\uFF0C\u518D\u78BA\u8A8D\u5EFA\u7BC9\u65BD\u5DE5\u3002"),s.r=n==="lodge"?.45:n==="tap"?.23:.34,Be(n))s.r=Math.hypot(n==="parking"?v1(s.spaces)/2:.57,.52),r+="<br>\u6BCF\u65E5\u6700\u591A\u63A5\u9001 "+dh(s)+" \u4EBA",l.reason||(r+="<br>\u5730\u57FA\u81EA\u52D5\u929C\u63A5\u99AC\u8DEF");else{let u=fh(s);x1(s,u),u?r+="<br>\u5730\u57FA\u81EA\u52D5\u929C\u63A5"+(u.main?"\u806F\u5916\u9053\u8DEF":Ft[y.works[u.id].k][0])+(u.live?"":" \xB7 \u5F85\u63A5\u901A\u767B\u5C71\u53E3"):r+="<br>\u53EF\u5148\u84CB\uFF0C\u9130\u8FD1\u9053\u8DEF\u63A5\u901A\u5F8C\u958B\u59CB\u670D\u52D9"}if(!l.reason&&!l.ready){let u=l.cost+s.cost;r+="<br>\u6574\u5730 "+le(l.cost)+" \uFF0B \u5EFA\u7BC9 "+le(s.cost)+" \uFF1D "+le(u),u>y.cash&&(r+='<br><b class="cutWarning">\u5C1A\u7F3A '+le(u-y.cash)+"\uFF0C\u6574\u5730\u5F8C\u7121\u6CD5\u7ACB\u5373\u5EFA\u9020</b>")}n==="dock"&&l.berth&&(s.berth=l.berth,r+="<br>"+(lp(s).length?It.sea?"\u6CBF\u5CB8\u63A5\u99C1":"\u540C\u6E56\u78BC\u982D\u63A5\u99C1":It.sea?"\u89C0\u6D77\u904A\u8239":"\u74B0\u6E56\u904A\u8239")+" \xB7 \u6BCF\u8239 6 \u4EBA"),n==="shop"&&(s.stock=20)}else if(n==="close"){let l=y.works[on];!l||!Me(l.k)?dt="\u8ACB\u9078\u64C7\u8DEF\u7DDA":(r=(l.closed?"\u91CD\u65B0\u958B\u653E":"\u5C01\u9589")+Ft[l.k][0],!l.closed&&(l.k==="bridge"||l.k==="street")&&(dt=CS(l)),!l.closed&&y.people.some(u=>!u.finished&&u.trip?.some(f=>f.id===on))&&(dt="\u4ECD\u6709\u65C5\u5BA2\u4F7F\u7528\u6B64\u884C\u7A0B\uFF0C\u8ACB\u5F85\u5176\u8FD4\u7A0B"))}if((hn(n)||n==="river")&&o.some(l=>ei(l.x,l.z)>Bi-.15)&&(dt="\u9078\u7DDA\u8D85\u51FA\u5730\u57FA\u908A\u754C"),Me(n)&&n!=="cable"&&kn.some(l=>t.slice(1).some((u,f)=>!Ts(l,...u)&&!Ts(l,...t[f])&&Mn([t[f],u],pi(l),.001)))&&(dt="\u8DEF\u7DDA\u7D93\u904E\u5E73\u53F0\uFF0C\u8ACB\u5728\u53F0\u9762\u52A0\u8A2D\u63A5\u9EDE"),!dt&&Me(n)&&n!=="cable"&&y.works.some(l=>l.k==="cable"&&X0(l,s,o))&&(dt="\u8ACB\u907F\u958B\u7E9C\u8ECA\u7AD9\u6216\u4FDD\u7559\u8ECA\u5EC2\u4E0B\u65B9\u6DE8\u7A7A"),Me(n)&&t.length>1&&PS(s)&&(dt="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5\u6216\u539F\u8DEF\u6298\u8FD4"),hn(n)&&n!=="cable"&&y.works.some(l=>oe(l.k)&&T1(s,l))&&(dt="\u8ACB\u7E5E\u958B\u5EFA\u7BC9\uFF0C\u8D77\u9EDE\u6216\u7D42\u9EDE\u53EF\u63A5\u5730\u57FA\u5916\u7DE3"),hn(n)){let l=[Wn,...y.works.filter(u=>u.k==="street"&&!u.closed).map(u=>u.pts)];(n==="cable"?[o[0],o.at(-1)]:o).some(u=>na([u.x,u.z])<.28&&(n==="cable"||!l.some(f=>j0(t,f,u,.28,n!=="bridge"))))&&(dt="\u8ACB\u907F\u958B\u99AC\u8DEF\u8207\u806F\u5916\u9053\u8DEF")}if(!dt&&(Me(n)||wn(n)||n==="river")){let l=y.garden.filter(u=>bn(n)?Ts(s,...u.p):Di(u.p,s)<(s.r||.17)+.095||n==="cable"&&mp(s,u.p,u.kind));l.length&&(r+="<br>\u65BD\u5DE5\u6703\u79FB\u9664 "+l.length+" \u682A\u690D\u7269")}return n==="street"&&!dt&&!Vh(null,s).some(l=>l.work===s)&&(r+="<br>\u5F85\u63A5\u901A\u806F\u5916\u9053\u8DEF\uFF0C\u624D\u80FD\u8A2D\u7F6E\u505C\u8ECA\u4F4D\u8207\u516C\u8ECA\u63A5\u99C1\u3002"),n==="street"&&t.length>1&&y.works.some(l=>hn(l.k)&&o.every(u=>Di([u.x,u.z],l)<.01))&&(dt="\u8ACB\u907F\u958B\u91CD\u8907\u8DEF\u6BB5"),!dt&&s.cost>y.cash&&s.cost>0&&(dt="\u8CC7\u91D1\u4E0D\u8DB3"),{o:s,message:r}}function Qt(n){n&&k("drawer").hidden&&xa(!1),k("notice").textContent=n}function Qe(){k("levelSite").hidden=!0,Kr.hidden=!0;let n=pr(Z),t=n?45:90;k("rotateSite").hidden=!wn(Z)&&!n;let e=bn(Z)?"\u65CB\u8F49\u5E73\u53F0":n?"\u65CB\u8F49\u9078\u5340":"\u65CB\u8F49\u5EFA\u7BC9";if(k("rotationHint").hidden=k("rotateSite").hidden,k("rotationAction").textContent=e+" "+t+"\xB0",k("rotateSite").textContent="\u21BB "+e+" "+t+"\xB0 \xB7 \u76EE\u524D "+Ce*t+"\xB0",Fi(),Ih(Te),k("gardenPanel").hidden=Z!=="plant",k("radiusText").textContent=+k("spread").value?"\u534A\u5F91 "+ +k("spread").value*100+" m":Cn()==="erase"?"\u55AE\u682A\u79FB\u9664":"\u55AE\u682A\u7A2E\u690D",k("spread").setAttribute("aria-label",Cn()==="erase"?"\u79FB\u9664\u534A\u5F91":"\u7A2E\u690D\u534A\u5F91"),Wh.hidden=!bn(Z),Gh.hidden=Z!=="parking",k("surfaceType").hidden=Z!=="path",k("brush").hidden=!dr(Z),k("edit").hidden=Z==="look",k("size").hidden=n,k("sizeText").textContent=n?Ft[Z][0]+"\u3000400 \xD7 400 m":"\u534A\u5F91 "+ +k("size").value*100+" m",k("depthText").textContent=(Z==="fill"?"\u586B\u9AD8 ":"\u4E0B\u6316 ")+k("depth").value+" m",k("depthText").hidden=k("depth").hidden=Z==="flat",Z==="look"){if(!Ni){k("details").textContent="\u9078\u64C7\u5DE5\u5177\u5F8C\u9EDE\u9078\u5730\u5716\uFF0C\u78BA\u8A8D\u65BD\u5DE5\u624D\u6263\u6B3E\u3002";return}k("details").innerHTML=y.phase==="build"?"<b>"+It.name+(It.sea?"\u3000\u6A62\u5713\u5C71\u57DF 35.7 \xD7 29.8 km":It.islands?"\u3000\u65B9\u5F62\u5C71\u57DF 36 \xD7 36 km":"\u3000\u5C71\u57DF\u5BEC\u7D04 35 km")+"</b><br>\u9589\u5712\u65BD\u5DE5\u4E2D\uFF0C\u6642\u9593\u66AB\u505C\u3002":y.phase==="closing"?y.hour<6?"\u6E05\u6668\u9001\u56DE\u7559\u5BBF\u65C5\u5BA2\uFF0C\u5B8C\u6210\u5F8C\u65BC\u4ECA\u65E5 06:00 \u958B\u653E\u6574\u4FEE\u3002":"\u5DF2\u505C\u6B62\u5165\u5712\uFF0C\u6B63\u5728\u52A0\u901F\u8FD4\u7A0B\u3002\u5168\u54E1\u96E2\u5712\u5F8C\u958B\u653E\u6574\u4FEE\u3002":"\u9EDE\u9078\u767B\u5C71\u5BA2\u67E5\u770B\u884C\u7A0B\uFF0C\u6216\u9078\u64C7\u5DE5\u5177\u76F4\u63A5\u65BD\u5DE5\u3002";return}let{o:i,message:s}=_p();if(Qa=i,k("details").innerHTML="<b>"+Ft[Z][0]+"\u3000"+(pt.length?le(i.cost):"")+"</b><br>"+s,k("build").disabled=!!dt,k("build").lastChild.textContent=Z==="close"&&pt.length?y.works[on]?.closed?"\u78BA\u8A8D\u91CD\u958B":"\u78BA\u8A8D\u5C01\u9589":Z==="demolish"?y.works[on]?.k==="river"?"\u78BA\u8A8D\u56DE\u586B":"\u78BA\u8A8D\u62C6\u9664":i.trim?"\u62C6\u8DEF\u6574\u5E73":"\u78BA\u8A8D\u65BD\u5DE5",Qt(pt.length?dt||(Z==="close"?"\u8ACB\u78BA\u8A8D\u8DEF\u7DDA\u6216\u91CD\u65B0\u9078\u53D6\u3002":Z==="demolish"?"\u5DF2\u6A19\u793A\u62C6\u9664\u7BC4\u570D\uFF0C\u8ACB\u78BA\u8A8D\u6216\u6E05\u9664\u3002":Z==="cable"?"\u8D77\u8A16\u9EDE\u5DF2\u9078\u5B9A\uFF0C\u8ACB\u78BA\u8A8D\u65BD\u5DE5\u6216\u9000\u4E00\u6B65\u3002":matchMedia("(pointer:coarse)").matches?"\u53EF\u7E7C\u7E8C\u8F15\u9EDE\u9078\u4F4D\uFF0C\u6216\u9EDE\u300C\u78BA\u8A8D\u65BD\u5DE5\u300D\u3002":"\u53EF\u7E7C\u7E8C\u9078\u9EDE\uFF0C\u6216\u6309 Enter \u78BA\u8A8D\u65BD\u5DE5\u3002"):""),!!pt.length){if(Z==="demolish"){let r=y.works[on];if(r?.k==="river"){Ed(r,Te);return}if(r)for(let o of ve.children){if(o.userData.work!==r||o.userData.vehicle)continue;let a=new Xe(o.geometry.clone(),new ai({color:16730421,depthTest:!1,transparent:!0,opacity:.55,side:Ge}));a.position.copy(o.position),a.quaternion.copy(o.quaternion),a.scale.copy(o.scale),a.renderOrder=20,Te.add(a)}return}if(pr(Z)){Ow(i);return}if(Z==="plant"){Id(i.items,Te),Id(i.removed,Te,!0);return}if(wn(Z)){let r=Xn(Z,pt[0]);if(r.reason&&L1()&&(Kr.hidden=!1),!r.ready&&!r.reason&&(k("levelSite").hidden=!1,k("levelSite").textContent=(r.adjacent?"\u6574\u5E73\u81F3\u9130\u68DF\u9AD8\u5EA6\u3000":"\u6574\u5E73\u57FA\u5730\u3000")+le(r.cost),k("levelSite").disabled=r.cost>y.cash,r.cost>y.cash?Qt("\u6574\u5E73\u8CBB\u7528\u8D85\u904E\u9918\u984D"):r.cost+i.cost>y.cash&&Qt("\u9810\u7B97\u4E0D\u8DB3\uFF0C\u50C5\u6574\u5730\u9700\u53E6\u884C\u78BA\u8A8D\u3002")),!r.reason){Td(i,Te,r.autoLevel?r.lowest:void 0);let a=Be(i.k)?to(i):xr.get(i);if(a){let c=cn([a.edge,a.q]),h=new ws(new ee().setFromPoints(c.map(l=>l.add(new nt(0,.065,0)))),new ji({color:a.live?4521936:16758085,depthTest:!1}));h.renderOrder=38,Te.add(h);for(let l of[a.edge,a.q])xe(Te,new Qi(.047,10,7),a.live?4521936:16758085,an(l,.069),!0)}}let o=new ws(new ee().setFromPoints(mh(r)),new ji({depthTest:!1,color:r.reason?16733491:r.ready?2686873:16761413}));o.renderOrder=33,Te.add(o);return}Z!=="close"&&Td(i,Te);for(let r of pt)xe(Te,new Qi(Ie(ie*.003,.04,.16),8,6),dt?16010048:16766292,an(r,i.planks?un(i,r)-St(...r)+.107:.107),!0)}}for(let[n,[t,e]]of Object.entries(bc)){let i=document.createElement("button");i.id=n,i.textContent=t,i.title=e+" \u5143\uFF0F\u516C\u91CC",i.classList.toggle("active",rh===n),i.onclick=()=>{rh=n;for(let s of k("surfaceType").children)s.classList.toggle("active",s===i);Qe()},k("surfaceType").append(i)}var ir=null,Ni=!1,vr=null;function Ls(n,t=n!=="look"){if(!(!Us()&&n!=="look")){ki=null,n!==Z&&(Ce=0),ur=-1,Z=n,pt=[],on=Li=-1,Qt(""),ns=!1,Ni=!t,k("tools").hidden=Ni,gh(Ni);for(let e of["look","construct"]){let i=e==="look"===Ni;k(e).classList.toggle("active",i),k(e).setAttribute("aria-pressed",String(i))}if(ir&&ks(n)&&kn.includes(ir)){Ce=ir.turn;let e=ph(ir.pts[0]);Xn(n,e).support&&(pt=[e])}ir=null;for(let e of k("tools").children){let i="";for(let s of e.querySelectorAll(".toolGrid button")){let r=s.dataset.kind?n==="plant"&&s.dataset.kind===Cn():s.id===n;s.classList.toggle("active",r),s.setAttribute("aria-pressed",String(r)),r&&(i=n==="plant"?Rs[Cn()][0]:Ft[n][0])}e.classList.toggle("selected",!!i),e.querySelector("small").textContent=i}Qe()}}for(let[n,t,e,i]of[["terrain","\u5730\u5F62",["cut","fill","flat","river","platform","slab"],"brush"],["trails","\u92EA\u8A2D",["path","stone","ladder","board","bridge","tunnel","street","close","demolish"],"surfaceType"],["service","\u670D\u52D9",["hut","shop","tap","toilet","lodge","cable","parking","bus","dock"]],["plants","\u7A2E\u690D",Object.keys(Rs),"gardenPanel"]]){let s=document.createElement("details"),r=document.createElement("summary");s.className="toolCard",s.open=n==="trails",s.id=n+"Card",r.id=(n==="plants"?"plant":e[0])+"Heading";let o=document.createElement("img");o.src="./images/card-"+n+".png",o.alt="";let a=document.createElement("span");a.textContent=t,r.append(o,a,document.createElement("small"));let c=document.createElement("div");c.className="toolGrid",s.append(r,c),k("tools").append(s),i&&s.append(k(i));for(let h of e){let l=document.createElement("button");if(n==="plants"){l.id=h==="broad"?"plant":h,l.dataset.kind=h;let[u,f]=Rs[h];l.title=u+"\u3000"+le(f)+"\uFF0F\u682A",l.setAttribute("aria-label",l.title);let d=document.createElement("span"),g=document.createElement("small");d.textContent=u,g.textContent=le(f)+"/\u682A",l.append(d,g),l.onclick=()=>{Z==="plant"&&Cn()===h&&pt.length||(p1=h,Ls("plant"))}}else l.id=h,l.textContent=h==="tunnel"?"\u6316\u96A7\u9053":Ft[h][0],l.title=Ft[h][2],Me(h)&&l.style.setProperty("--mark",Ft[h][4]),l.onclick=()=>{Z!==h||!pt.length?Ls(h):Qt(dt||"\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF0C\u53EF\u7E7C\u7E8C\u9078\u9EDE\u6216\u78BA\u8A8D\u65BD\u5DE5\u3002")};c.append(l)}}var Gh=document.createElement("label");Gh.id="parkingOptions";Gh.innerHTML='\u505C\u8ECA\u898F\u6A21 <select id="lotSize" aria-label="\u505C\u8ECA\u4F4D\u6578\u91CF"><option value="4">4 \u683C \xB7 8 \u4EBA</option><option value="8">8 \u683C \xB7 16 \u4EBA</option><option value="12">12 \u683C \xB7 24 \u4EBA</option></select>';k("serviceCard").append(Gh);k("lotSize").onchange=()=>xp(Ce);function gh(n){let t=k("inspection"),e=k("details");t.hidden=!n,n?(t.append(e),k("inspectTip").textContent=y.phase==="build"?"\u9EDE\u5EFA\u7BC9\u770B\u8A2D\u65BD\u8CC7\u6599\uFF0C\u9EDE\u9053\u8DEF\u6216\u6A4B\u6881\u770B\u9023\u901A\u72C0\u614B\u3002":"\u9EDE\u65C5\u5BA2\u770B\u884C\u7A0B\u3001\u9EDE\u8A2D\u65BD\u770B\u6392\u968A\uFF0C\u6216\u9EDE\u8DEF\u7DDA\u770B\u9023\u901A\u72C0\u614B\u3002",k("panel").scrollTop=0):t.contains(e)&&k("drawer").insertBefore(e,k("levelSite"))}k("look").onclick=()=>{!Ni&&Z!=="look"&&(vr={mode:Z,draft:pt,chosen:on,facing:Ce,siteAnchor:ki}),Ls("look"),Rn()};k("construct").onclick=()=>{if(!Us()||!Ni)return;let n=vr;vr=null,Ls(n?.mode||"look",!0),n&&(pt=n.draft,on=n.chosen,Ce=n.facing,ki=n.siteAnchor,Qe()),k("panel").scrollTop=0};var Wh=document.createElement("label");Wh.id="platformOptions";Wh.innerHTML='\u5E73\u53F0\u5C3A\u5BF8 <select id="deckSize"><option value="hut">\u6A19\u6E96 \xB7 6 \xD7 5 \u683C</option><option value="lodge">\u52A0\u5927 \xB7 8 \xD7 7 \u683C</option></select>';k("terrainCard").append(Wh);k("deckSize").onchange=()=>xp(Ce);var kS={slab:"M2 11l5-6h14l-4 6H2v7h15l4-6V5M17 11v7M7 11l5-6M12 11l5-6M4 15h2M9 15h2M14 15h1",platform:"M2 5h20v4H2zM5 9v12M19 9v12M5 19l14-10M19 19L5 9M9 5v4M15 5v4",cut:"M19 3l2 2-3 3-2-2zM17 7l-7 7M4 12l8 8q-10 3-8-8zM6 14l3-3 5 5-3 3",fill:"M2 19l6-9 5 6 3-3 6 6zM17 3v7m-3-3 3-4 3 4",flat:"M2 18h20M4 13h16M8 3v7L5 7m3 3 3-3M16 3v7l-3-3m3 3 3-3",river:"M6 2q12 4 2 10T6 22M14 2q12 4 2 10t-2 10M4 5h2M18 19h3",path:"M7 3h7q9 2 0 7T16 21H4q-3-6 5-10t-2-8z",stone:"M2 20v-4h5v-4h5V8h5V4h5v16zM8 16h13m-8-4h8m-3-4h3",ladder:"M5 21 10 3m4 18 5-18M9 6h9M8 10h9M7 14h9M6 18h9",tunnel:"M2 21V11a10 10 0 0 1 20 0v10h-5V11a5 5 0 0 0-10 0v10H2zM12 2v4M4 5l4 3m12-3-4 3M2 12h5m10 0h5",board:"M2 20 8 5h8l6 15zM4 16h16M6 12h12M7 8h10M3 10v7m18-7v7",street:"M3 21 8 3h8l5 18M12 4v3m0 4v3m0 4v3",demolish:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",bridge:"M2 16h20M5 20V4m14 16V4M2 12l3-6q7 11 14 0l3 6M9 10v6m6-6v6",close:"M2 7h20v8H2zM5 15v5m14-5v5M3 14l5-7m1 8 6-8m0 8 6-8",parking:"M3 3h18v18H3zM9 17V7h4a3 3 0 0 1 0 6H9",bus:"M5 17h14V5Q12 1 5 5zM5 11h14M8 14h1m6 0h1M7 17v3m10-3v3",hut:"M2 10q7-2 10-7 3 5 10 7H2zM5 11v9m14-9v9M2 20h20M8 15h8m-4 0v5",shop:"M3 10l2-6h14l2 6q-2 4-5 0-4 4-8 0-3 4-5 0zM5 13v7h14v-7M9 20v-5h4v5M9 4l-1 6m7-6 1 6",toilet:"M12 2v20M5 4h1m-4 7 3-4h1l3 4M5 8v8l-1 5m2-6 1 6M18 4h1m-1 3-4 9h8l-3-9m-2 10v4m3-4v4",cable:"M2 8 22 2M12 5v5M5 10h14l2 5v5H3v-5zM4 16h16m-8-6v6",tap:"M2 10h6V7h7v3q7 0 6 6h-5v-2H2zM11 3v4M7 3h8M19 19v2",dock:"M3 13 12 10l9 3-3 5H6zM6 12V6h12v6M12 6V2M2 21q3-2 5 0 3-2 5 0 3-2 5 0 3-2 5 0",lodge:"M2 11 12 3l10 8M5 10v11h14V10M9 21v-7h6v7M16 6V3h3v6",plant:"M12 22v-8M8 15a5 5 0 0 1-2-9 6 6 0 0 1 12 0 5 5 0 0 1-2 9H8M9 10l3 4 4-5",fir:"M12 2 6 9h3l-5 6h4l-5 4h18l-5-4h4l-5-6h3zM12 19v3",maple:"M12 22v-7m0 3-7 1 1-3-4-5 4 1 1-4 3 3-1-6 3-3 3 3-1 6 3-3 1 4 4-1-4 5 1 3z",cherry:"M12 8C6 0 3 8 7 10c-8 1-4 9 2 5-2 8 8 8 6 0 6 4 10-4 2-5 4-2 1-10-5-2zM10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0",bloom:"M12 22V12M9 7a3 3 0 1 1 6 0c6-1 5 6 0 4-1 5-5 5-6 0-5 2-6-5 0-4M12 20q-7 0-8-5 5 0 8 5 3-5 8-5-1 5-8 5",reed:"M7 22 5 10m7 12V8m5 14 2-11M5 11Q1 8 4 4q4 3 1 7M12 9q-3-4 0-7 3 3 0 7m7 3q-2-5 2-7 2 5-2 7M11 22l-3-7m5 7 3-6",erase:"M3 20h18M8 20l-5-5L15 3l6 6-11 11M8 10l6 6",look:"M2 12Q12-3 22 12 12 27 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",dirt:"M2 17q5-5 10-2t10-1M4 11l5-4m7 4 3-3M3 20h18",gravel:"M3 7l3-3 4 3-2 4H4zM13 8l5-3 3 6-5 2zM4 17l6-3 3 5-7 1zM16 18l3-2 2 3-4 2z",concrete:"M3 5h18v14H3zM3 12h18M9 5v7m6 0v7",construct:"m3 17 10-10 4 4L7 21H3zM11 5l3-3 8 8-3 3z",undo:"M9 5l-6 6 6 6M3 11h11q7 0 7 8",clear:"M4 4l16 16M20 4 4 20",build:"M3 12l6 6L21 5",fold:"M15 5l-7 7 7 7"};for(let[n,t]of Object.entries(kS)){let e=k(n),i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true"),i.classList.add("glyph");let s=document.createElementNS(i.namespaceURI,"path");s.setAttribute("d",t),i.append(s),e.prepend(i)}function xa(n){k("drawer").hidden=n,k("construct").hidden=n,k("look").hidden=n,k("fold").setAttribute("aria-expanded",String(!n)),k("fold").title=n?"\u5C55\u958B\u5DE5\u5177":"\u6536\u8D77\u5DE5\u5177",k("fold").setAttribute("aria-label",k("fold").title),k("panel").classList.toggle("folded",n),k("panel").scrollTop=0,Fi()}k("fold").onclick=()=>xa(!k("drawer").hidden);function xh(){ic=new WeakMap,kn=y.works.filter(n=>bn(n.k)),Vi=Vh(),Ih(ve),Bw(),rs.length&&d1();for(let n of y.works){let t=ve.children.length;if(Td(n,ve),Be(n.k)&&mn(n)){let{edge:e,q:i}=to(n),s=nn(...e)?Qr($d({k:"street",pts:[e,i]})):cn([e,i]);for(let r=1;r<s.length;r++){let o=s[r],a=s[r-1];if(nn(...e)){Bt(ve,o.clone().lerp(a,.5).add(new nt(0,.014,0)),.32,.012,o.distanceTo(a)+.004,6843500).lookAt(a.clone().add(new nt(0,.014,0)));continue}Bt(ve,o.clone().add(new nt(0,.014,0)),.32,.012,.066,6843500,Math.atan2(o.x-a.x,o.z-a.z))}}(wn(n.k)||Me(n.k))&&As(ve,t);for(let e=t;e<ve.children.length;e++)ve.children[e].userData.work=n}di=y.works.filter(n=>n.k==="dock"),la.setObstacles(kn.filter(n=>n.k==="platform").map(n=>n.rect.map(t=>t/at)));for(let n of di)Zw(n);a1=ve.children.filter(n=>n.userData.vehicle),y.garden=y.garden.filter(n=>Hh(n.p,n.kind)),m1(),iS(),Ec(),si()}k("build").onclick=()=>{if(!Us())return;let{o:n}=_p();if(dt){Qe();return}if(Z==="demolish"){let i=y.works[on],s=y.works.filter(r=>oe(r.k)&&mn(r));tg(y.works.filter((r,o)=>o!==on)),xh(),Ls(Z),Qt((i.k==="river"?"\u5DF2\u56DE\u586B\u4EBA\u5DE5\u6CB3\u9053":"\u5DF2\u62C6\u9664"+Ft[i.k][0])+eg(s)),Rn(),Nn();return}let t=Z==="close"?y.works.filter(i=>oe(i.k)&&mn(i)):[];if(Z==="plant"){let i=new Set(n.removed);y.garden=y.garden.filter(r=>!i.has(r)).concat(n.items);let s=n.removed.filter(r=>r.key).map(r=>r.key);s.length&&(y.clearedPlants=[...new Set([...y.clearedPlants||[],...s])],wg())}else if(n.trim)tg(n.trim.after),delete n.trim,n.cells.length&&y.works.push(n);else if(Z==="close")y.works[on].closed=!y.works[on].closed;else{if(oe(n.k)){let i=Xn(n.k,n.pts[0]);i.autoLevel&&y.works.push(w1(n.pts[0],i,0))}y.works.push(n)}y.cash-=n.cost,y.spent+=n.cost,Z==="plant"?m1():xh();let e=Z==="close"?(y.works[on].closed?"\u5DF2\u5C01\u9589":"\u5DF2\u91CD\u65B0\u958B\u653E")+Ft[y.works[on].k][0]+eg(t,y.works[on]):"\u5DF2\u5B8C\u6210\u5DE5\u7A0B\u3000"+le(n.cost);Ls(Z),n.k==="slab"&&(ir=n,k("serviceCard").open=!0,k("serviceCard").scrollIntoView({block:"nearest"})),Qt(e+(ir?" \xB7 \u9078\u670D\u52D9\u5EFA\u7BC9\u53EF\u76F4\u63A5\u9810\u89BD":"")+(ks(n.k)&&!mn(n)?" \xB7 \u5F85\u63A5\u901A\uFF0C\u8ACB\u92EA\u6B65\u9053\u9023\u81F3\u767B\u5C71\u53E3":"")),Rn(),Nn()};k("undo").onclick=()=>{pt.pop(),pr(Z)&&pt.length&&(Ce=Ph.get(pt.at(-1))??Ce),Qe()};k("clear").onclick=()=>Ls(Z);k("size").oninput=k("depth").oninput=Qe;k("pause").onclick=()=>{ii=!ii,k("pause").textContent=ii?"\u7E7C\u7E8C":"\u66AB\u505C"};k("speed").onclick=()=>{Es=Es===1?3:Es===3?8:1,Bh()};var Cc={easy:["\u7C21\u55AE",8e4,"\u5169\u689D\u5B8C\u6574\u6B65\u9053\u3001\u904A\u5BA2\u4E2D\u5FC3\u3001\u505C\u8ECA\u5834\u3001\u516C\u8ECA\u7AD9\u3001\u6DBC\u4EAD\u3001\u98F2\u6C34\u7AD9\u3001\u8CA9\u8CE3\u90E8\u3001\u5C71\u838A"],normal:["\u666E\u901A",5e4,"\u4E00\u689D\u6CE5\u571F\u6B65\u9053\u3001\u904A\u5BA2\u4E2D\u5FC3\u3001\u505C\u8ECA\u5834\u3001\u516C\u8ECA\u7AD9\u3001\u6DBC\u4EAD\u3001\u98F2\u6C34\u7AD9"],showcase:["\u5C55\u793A",12e4,It.summary||"\u7D04 70% \u5340\u57DF\u53EF\u5230\u9054\u6B65\u9053 \xB7 \u4E09\u6E56\u3001\u5C71\u7A1C\u8207\u5169\u5EA7\u6A4B\u6881\u3002\u7368\u7ACB\u958B\u5712\u9AD4\u9A57\u3002"],hard:["\u56F0\u96E3",25e3,"\u50C5\u6709\u904A\u5BA2\u4E2D\u5FC3\uFF0C\u9808\u92EA\u6B65\u9053\u4E26\u8A2D\u7F6E\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u63A5\u99C1"]},hc=os+".resume",Ld=os+".previous",C1=()=>y.difficulty==="showcase"?os+".showManual":os+".manual",vh=!1,sc=!1,ui="",ng,Is=!1;function ha(){return JSON.stringify({...y,mapId:It.id,revision:2,paused:ii,speed:Es,camera:{focus:Un.toArray(),angle:Oe,pitch:en,span:ie}})}function Xh(n){let t=Number.isFinite,e=Number.isSafeInteger,i=a=>Array.isArray(a)&&a.length===2&&a.every(c=>t(c)&&Math.abs(c)<100),s=(a,c)=>Array.isArray(a)&&a.every(c),r=a=>e(a)&&a>=0&&a<n.works.length,o=a=>s(a,c=>e(c)&&Math.abs(c)<500)&&a.length===4&&a[0]<=a[1]&&a[2]<=a[3];if(!n||(n.mapId||"national-park")!==It.id||typeof n.difficulty!="string"||!Object.hasOwn(Cc,n.difficulty)||!["build","open","closing"].includes(n.phase)||!e(n.day)||n.day<1||!t(n.hour)||n.hour<0||n.hour>=24||![n.cash,n.income,n.spent,n.done,n.back,n.wait].every(t))return!1;for(let[a,c]of[[n.weather,4],[n.season,3]])if(a!=null&&(!e(a)||a<-1||a>c))return!1;if(n.preview!=null&&(!t(n.preview)||n.preview<0||n.preview>=24)||n.snow!=null&&!t(n.snow)||n.reputation!=null&&!t(n.reputation)||n.daily!=null&&(!t(n.daily.entries)||!t(n.daily.points)||!t(n.daily.rated))||n.lastReport!=null&&(!t(n.lastReport.day)||!t(n.lastReport.net)))return!1;if(n.camera){let{focus:a,angle:c,pitch:h,span:l}=n.camera;if(!s(a,t)||a.length!==3||![c,h,l].every(t)||l<=0||h<=0||h>=Math.PI/2)return!1}return!s(n.works,a=>!(!a||typeof a.k!="string"||!Object.hasOwn(Ft,a.k)||!(wn(a.k)||Me(a.k)||dr(a.k))||!s(a.pts,i)||!a.pts.length||(Me(a.k)||a.k==="river")&&a.pts.length<2||jr(a.k)&&a.pts.length!==2||bn(a.k)&&(!o(a.rect)||!t(a.level))||a.k==="dock"&&(!i(a.berth?.q)||!e(a.berth.lake)||!cr[a.berth.lake])||a.sail&&(a.k!=="dock"||!s(a.sail.path,i)||a.sail.path.length<2||!t(a.sail.km)||!t(a.sail.length)||a.sail.to&&!i(a.sail.to))||a.entry&&!i(a.entry)||a.accessEdge&&!i(a.accessEdge)||a.landings&&(!Array.isArray(a.landings)||a.landings.length!==2)||a.k==="parking"&&a.spaces!=null&&(!e(a.spaces)||a.spaces<1||a.spaces>200)||a.pad&&!o(a.pad)||a.k==="flat"&&!t(a.level)||a.cells&&!s(a.cells,c=>Array.isArray(c)&&e(c[0])&&c[0]>=0&&c[0]<Ct.count&&t(c[1]))||dr(a.k)&&!a.cells&&!a.pad&&(!(a.r>0&&a.r<=10)||a.k!=="flat"&&!t(a.depth))||a.k==="path"&&a.paving&&!Object.hasOwn(bc,a.paving)||a.k==="shop"&&a.stock!=null&&!t(a.stock)||a.crossings!=null&&(!e(a.crossings)||a.crossings<0)||a.k==="tunnel"&&(!a.deck||!s(a.deck,t))||a.planks&&(a.k!=="board"||!a.deck||!s(a.deck,t)||!s(a.planks,c=>s(c,t))||a.planks.length!==a.pts.length-1||a.planks.some((c,h)=>c.length!==1+Ig(a.pts[h],a.pts[h+1])))||a.deck&&(!s(a.deck,c=>c==null||t(c))||a.deck.length!==a.pts.length)||a.heights&&(!s(a.heights,t)||a.heights.length!==a.pts.length)))||!n.works.some(a=>a.k==="center")||!s(n.garden,a=>a&&i(a.p)&&Object.hasOwn(Rs,a.kind))||n.clearedPlants!=null&&!s(n.clearedPlants,a=>typeof a=="string")||n.rides!=null&&!s(n.rides,a=>a&&r(a.site)&&Be(n.works[a.site].k)&&t(a.at))?!1:s(n.people,a=>{if(!a||!e(a.id)||a.id<0||a.id>=n.people.length)return!1;if(a.finished)return!0;if(a.trip&&!Array.isArray(a.used)||a.used&&!s(a.used,r)||a.bed!=null&&!r(a.bed)||a.trip&&(!s(a.trip,h=>h&&r(h.id)&&i(h.a)&&i(h.b))||!e(a.edge)||!a.trip[a.edge]||!t(a.f)))return!1;let c=a.visit;return!c||!!a.trip&&r(c.id)&&oe(n.works[c.id].k)&&i(c.q)&&s(c.route,i)&&(c.stage==="pickup"||s(c.back,i))})}function _r(n){if(!Xh(n))throw Error("Invalid local game");if(kn=n.works.filter(t=>bn(t.k)),vh=!1,y=n,rs=Wr,Es=[1,3,8].includes(n.speed)?n.speed:1,ii=y.phase==="open"&&!!n.paused,Bh(),y.phase==="build"&&(y.people=[]),n.camera?.focus?.length===3?(Un.fromArray(n.camera.focus),Oe=n.camera.angle,en=n.camera.pitch,ie=n.camera.span):N1(),xh(),!y.rides&&(y.rides=[],y.phase==="open")){let t=y.people.filter(e=>!e.trip&&!e.finished).length;y.people=y.people.filter(e=>e.trip||e.finished),y.people.forEach((e,i)=>e.id=i),Yg(Math.min(t,Math.max(0,zi().total-y.people.length)))}if(y.phase==="open"&&!(n.revision>=2)&&y.people.length>zi().total){let t=y.people.filter(i=>i.trip),e=y.people.filter(i=>!i.trip).slice(0,Math.max(0,zi().total-t.length));y.people=t.concat(e),y.people.forEach((i,s)=>i.id=s),Ec()}sp(),vh=!0}function Nn(){if(!vh||Is&&y.difficulty!=="showcase")return!1;if(y.difficulty==="showcase")try{return localStorage.setItem(yp,ha()),!0}catch{return Qt("\u5C55\u793A\u9032\u5EA6\u5132\u5B58\u5931\u6557"),!1}if(!Gi&&vh&&ui||sc)return!1;try{let n=ha();return n===ui?!0:localStorage.getItem(hc)!==(ui||null)?(sc=!0,Qt("\u5176\u4ED6\u8996\u7A97\u5DF2\u66F4\u65B0\u9032\u5EA6\u3002\u81EA\u52D5\u5B58\u6A94\u66AB\u505C\uFF0C\u8ACB\u91CD\u65B0\u958B\u555F\u6216\u624B\u52D5\u5B58\u6A94\u3002"),!1):(localStorage.setItem(hc,n),ui=n,!0)}catch{return sc=!0,Qt("\u7121\u6CD5\u81EA\u52D5\u5B58\u6A94\uFF0C\u8ACB\u78BA\u8A8D\u672C\u6A5F\u700F\u89BD\u5668\u5132\u5B58\u7A7A\u9593\u3002"),!1}}function LS(){clearTimeout(ng),ng=setTimeout(Nn,450)}function DS(){for(let[n,t]of Sw.entries()){if(t.length===2){y.works.push({k:"bridge",pts:t,cost:0});continue}let e;for(let i=1;i<t.length;i++){let s=t.slice(i-1,i+1),r=Ln({k:"path",pts:s}).grade;if(cn(s).some(c=>Dn(c.x,c.z)>0)){e?.k==="bridge"?e.pts[1]=t[i]:(e={k:"bridge",pts:s,cost:0},y.works.push(e));continue}let o=r>1?"ladder":r>.6?"stone":r>.48||n===2&&i<=5?"board":"path",a=n%5===3?"concrete":n%3===1?"gravel":"dirt";e?.k===o?e.pts.push(t[i]):(e={k:o,pts:s,paving:a,cost:0},y.works.push(e))}}for(let[n,t,e]of Tw){let i;for(let o=0;o<55;o++){let a=o*2.39996,c=.42+o*.017,h=yr([t+c*Math.sin(a),e+c*Math.cos(a)]),l=Xn(n,h);if(!(l.reason||!l.center.q)&&((!i||i.d.delta>l.delta)&&(i={p:h,d:l}),l.delta<.045))break}if(!i)continue;let{p:s,d:r}=i;y.works.push({k:"flat",pts:[s],level:St(...s),r:.12,pad:[r.x0,r.x1,r.z0,r.z1],cost:0}),y.works.push({k:n,pts:[s],r:n==="lodge"?.45:n==="tap"?.23:.34,entry:r.center.q,cost:0,stock:n==="shop"?20:0})}for(let[n,t]of It.gardens||[[14.3,21],[16.7,21],[18.8,19],[9.9,21],[23,11],[26,17.3],[19,11],[22.6,20.6],[6.9,7.9]])for(let e=0;e<16;e++){let i=[n+Math.cos(e*2.4)*(.4+e*.051),t+Math.sin(e*2.4)*(.4+e*.051)];Hh(i)&&y.garden.push({p:i,kind:["cherry","maple","bloom","fir","reed"][e%5]})}y.weather=0,y.season=0,y.phase="open",y.reputation=90}var yp=os+".showcase",th=null;function US(n=!1){if(y.difficulty==="showcase")return;Nn(),th=JSON.parse(ha());let t;if(n)try{t=JSON.parse(localStorage.getItem(yp))}catch{}if(t?.difficulty==="showcase"&&Xh(t))_r(t);else{_h("showcase"),rp();for(let e=0;e<125;e++)r1(.025);It.sea?F1():(Un.set(...It.showcaseView||[15.8,.54,17.9]),Oe=It.islands?0:-.31,en=It.islands?.85:.64,ie=It.islands?Math.max(32,22*innerWidth/innerHeight):16,si()),Ec()}Oi=null,wh(),Rn(),Nn(),Qt("\u5C55\u793A\u5712\u5340 \xB7 \u53F3\u4E0B\u89D2\u300C\u5168\u5340\u300D\u53EF\u67E5\u770B\u5B8C\u6574\u8DEF\u7DB2\u3002\u9032\u5EA6\u7368\u7ACB\u5132\u5B58\u3002")}function _h(n){ic=new WeakMap,kn=[],rs=Wr,Vi=[],y=Hd(),y.works=y.works.map(t=>({...t})),y.difficulty=n,y.cash=Cc[n][1],Ct.array.set(Gd),n==="hard"&&(y.works=[{...Fd[0]}]),(n==="easy"||n==="showcase")&&(y.works[0].paving="gravel",y.works.splice(1,0,{k:"path",pts:Aw,paving:"dirt",cost:0}));for(let[t,e]of Ew.slice(0,n==="easy"||n==="showcase"?4:n==="normal"?2:0)){let i=Xn(t,e);if(i.reason)throw Error(Ft[t][0]+i.reason);y.works.push({k:"flat",pts:[e],level:St(...e),r:.12,pad:[i.x0,i.x1,i.z0,i.z1],cost:0}),y.works.push({k:t,pts:[e],r:t==="lodge"?.45:t==="tap"?.23:.34,entry:i.center.q,cost:0,stock:t==="shop"?20:0})}n==="showcase"&&DS(),_r(y)}function NS(n){try{let t=JSON.parse(localStorage.getItem(n));if(!Xh(t))return Qt("\u5C1A\u7121\u53EF\u8B80\u53D6\u7684\u5B58\u6A94\u3002");if(!confirm(y.difficulty==="showcase"?"\u8B80\u53D6\u624B\u52D5\u5132\u5B58\u7684\u5C55\u793A\u9032\u5EA6\uFF1F":"\u8981\u8B80\u53D6\u9019\u4EFD\u9032\u5EA6\u55CE\uFF1F\u9019\u5C07\u53D6\u4EE3\u76EE\u524D\u7684\u81EA\u52D5\u9032\u5EA6\u3002"))return;if(y.difficulty!=="showcase"){if(localStorage.getItem(hc)!==(ui||null))return Qt("\u5176\u4ED6\u8996\u7A97\u5DF2\u66F4\u65B0\u9032\u5EA6\uFF0C\u8ACB\u91CD\u65B0\u8F09\u5165\u3002");Y1(t.difficulty)}_r(t),wh(),Nn(),Qt("\u5DF2\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\u3002")}catch{Qt("\u7121\u6CD5\u8B80\u53D6\u672C\u6A5F\u9032\u5EA6\uFF0C\u539F\u8CC7\u6599\u4ECD\u4FDD\u7559\u3002")}}k("save").onclick=()=>{try{localStorage.setItem(C1(),ha()),Qt("\u5DF2\u624B\u52D5\u5B58\u6A94\uFF0C\u4E0D\u542B\u5C1A\u672A\u65BD\u5DE5\u7684\u8349\u7A3F\u3002"),Nn()}catch{Qt("\u672C\u6A5F\u5B58\u6A94\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u5132\u5B58\u6B0A\u9650\u8207\u7A7A\u9593\u3002")}};k("load").onclick=()=>NS(C1());k("newGame").onclick=()=>{let n=y.difficulty==="showcase";$1(),n||(Ss.value="new",wp())};function FS(){try{if(ui=localStorage.getItem(hc)||"",ui){_r(JSON.parse(ui));return}let n=It.id==="national-park"&&JSON.parse(localStorage.getItem("mountain.v2.local"));if(n?.works?.length&&Array.isArray(n.people)&&confirm("\u627E\u5230\u820A\u7248\u5B58\u6A94\u3002\u5730\u5F62\u5DF2\u66F4\u65B0\uFF0C\u90E8\u5206\u8DEF\u6BB5\u53EF\u80FD\u4E0D\u9069\u7528\u3002\u8981\u532F\u5165\u5DE5\u7A0B\u526F\u672C\u55CE\uFF1F")){let t={...Hd(),...n,difficulty:"normal",phase:"build",people:[],garden:[]};t.works.push(...Fd),_r(t),Nn();return}}catch{Is=!!ui,sc=!Is,_h("normal"),Qt("\u539F\u9032\u5EA6\u7121\u6CD5\u8B80\u53D6\uFF0C\u8ACB\u9078\u624B\u52D5\u5B58\u6A94\u6216\u65B0\u5712\u5340\u3002");return}_h("normal"),Nn()}window.addEventListener("pagehide",Nn);document.addEventListener("visibilitychange",()=>{document.hidden&&Nn()});setInterval(Nn,5e3);var sr=0,ia=!1,R1=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),Dd=(n,t=100)=>Math.round(Ie(t?n/t:0,0,1)*100),ti=(n,t=2)=>'<div class="tiles" style="--cols:'+t+'">'+n.map(([e,i])=>"<div><span>"+e+"</span><strong>"+i+"</strong></div>").join("")+"</div>",ce=(n,t)=>'<div class="metric"><span>'+n+"</span><b>"+t+"</b></div>",uc=(n,t=100,e="mint")=>'<div class="track '+e+'"><div style="width:'+Dd(n,t)+'%"></div></div>',mi=(n,t,e,i=t,s="mint")=>'<div class="barRow"><span>'+n+"</span>"+uc(t,e,s)+"<b>"+i+"</b></div>",Ds=n=>'<div class="dashNote">'+n+"</div>",gn=n=>'<div class="dashTitle">'+n+"</div>";function I1(){let{counts:n,facilityLimit:t,transit:e}=zi();return ce("\u8A2D\u65BD\u914D\u984D",t+" \u4EBA")+ce("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",e+" \u4EBA")+Object.entries(n).map(([i,s])=>mi(Ft[i][0],s,t,s+" \u4EBA")).join("")}function OS(n){return'<div class="scores">'+ce("\u6EFF\u610F\u5EA6",n.rated?Math.round(n.points/n.rated)+" \u5206 \xB7 "+n.rated+" \u8A55":"\u5F85\u56DE\u7A0B\u8A55\u5206")+uc(n.rated?n.points/n.rated:0)+ce("\u5712\u5340\u53E3\u7891",Math.round(y.reputation??75)+" \u5206")+uc(y.reputation??75,100,"gold")+"</div>"}var ur=-1,ns=!1;function BS(n){if(Be(n.k)){if(!mn(n))return'<div class="board">'+gn(Ft[n.k][0])+Ds("\u5F85\u63A5\u901A \xB7 \u8ACB\u63A5\u56DE\u806F\u5916\u9053\u8DEF\u4E26\u4FDD\u6301\u51FA\u5165\u53E3\u66A2\u901A\u3002")+'<button id="backLive">\u8FD4\u56DE</button></div>';let c=as(),h=n.k==="bus",l=(y.rides||[]).filter(f=>!f.cancelled&&y.works[f.site]===n&&!f.pickup),u=l.filter(f=>f.at<=c&&(!f.leave||c<f.leave)).length;return'<div class="board">'+gn(Ft[n.k][0])+ce(h?"\u4ECA\u65E5\u5230\u7AD9":"\u5DF2\u505C\u8ECA\u4F4D",h?l.filter(f=>f.at<=c&&f.at>=y.day*24).length+" / 4 \u73ED":u+" / "+Ui(n)+" \u683C")+ce("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",dh(n)+" \u4EBA")+ce("\u4ECA\u65E5\u4E0B\u8ECA",(n.served||0)+" \u4EBA")+ce("\u63A5\u5F85\u914D\u984D","+"+ch(n)+" \u4EBA")+'<button id="backLive">\u8FD4\u56DE</button></div>'}let[t,,e]=ea[n.k],{serving:i,queue:s}=$g(n),r=s.length,o=i.length,a=mn(n);return'<div class="board">'+ce(Ft[n.k][0],a?y.phase==="build"?"\u9589\u5712":o>=t?"\u5DF2\u6EFF":e:"\u5F85\u63A5\u901A")+ce(n.k==="lodge"?"\u5165\u4F4F\u5E8A\u4F4D":"\u4F7F\u7528\u4EBA\u6578",o+" / "+t)+uc(o,t,o===t?"gold":"mint")+ti([["\u6392\u968A",r+" \u4EBA"],["\u4ECA\u65E5\u670D\u52D9",(n.served||0)+" \u4EBA\u6B21"]])+(n.k==="dock"?ce("\u6E21\u8F2A",n.sail?n.sail.to?n.sail.arrived?"\u8FD4\u822A\u4E2D":"\u524D\u5F80\u5C0D\u5CB8":It.sea?"\u89C0\u6D77\u4E2D":"\u904A\u6E56\u4E2D":lp(n).length?It.sea?"\u6CBF\u5CB8\u63A5\u99C1":"\u540C\u6E56\u63A5\u99C1":It.sea?"\u89C0\u6D77\u904A\u8239":"\u74B0\u6E56\u904A\u8239"):"")+(n.k==="shop"?ce("\u5269\u9918\u88DC\u7D66",n.stock+" \u4EFD"):"")+ce("\u4ECA\u65E5\u71DF\u6536",le(n.takings||0))+Ds(Ft[n.k][2])+'<button id="backLive">\u8FD4\u56DE'+(y.phase==="build"?"\u67E5\u770B\u8CC7\u8A0A":"\u5712\u5340\u52D5\u614B")+"</button></div>"}function zS(){let{total:n}=zi(),t=y.people.length,e=Yr(),i=Math.max(0,n-t);return'<div class="board"><div class="quotaTop"><div class="quotaRing" style="--arc:'+Dd(t,n)+'%"><strong>'+Dd(t,n)+"%</strong></div><div>"+gn("\u6BCF\u65E5\u914D\u984D \xB7 "+n+" \u4EBA")+ce("\u5DF2\u5206\u914D",t)+ce("\u5269\u9918\u540D\u984D",i)+'</div></div><button id="quotaToggle" aria-expanded="'+ia+'">\u8A2D\u65BD\u914D\u984D\u660E\u7D30 <span>'+(ia?"\u2212":"\uFF0B")+"</span></button>"+(ia?I1():"")+ti([["\u76EE\u524D\u5728\u5712",wc()+" \u4EBA"],["\u4ECA\u65E5\u5165\u5712",e.entries+" \u4EBA"]])+'<div class="moneyStrip">'+ce("\u4ECA\u65E5\u6536\u5165",le(y.income))+"</div>"+OS(e)+Ds("\u9EDE\u9078\u8A2D\u65BD\u770B\u4F7F\u7528\u7387\uFF0C\u9EDE\u9078\u65C5\u5BA2\u770B\u884C\u7A0B")+"</div>"}function VS(n){return'<div class="board">'+ce((n.trek?"\u9577\u7A0B\u5065\u8173\u5BA2":n.family?"\u89AA\u5B50\u5BA2":"\u5065\u8173\u5BA2")+" #"+(Li+1),R1(n.reason))+(Zr(n)?ce("\u4F86\u5712\u4EA4\u901A",Zr(n).bus?"\u516C\u8ECA":"\u6C7D\u8ECA"):"")+mi("\u9AD4\u529B",n.energy,100,Math.round(n.energy))+mi("\u6C34\u5206",n.water,100,Math.round(n.water),"blue")+(n.rating!=null?ce("\u6EFF\u610F\u5EA6",n.rating+" \u5206"):"")+'<button id="backLive">\u8FD4\u56DE\u5712\u5340\u52D5\u614B</button></div>'}function HS(n){let t=[["\u7F3A\u6C34",n.thirst],["\u75B2\u52DE",n.tired],["\u5929\u8272\u665A",n.late],["\u6EFF\u5E8A",n.full]];return ti([["\u5728\u5C71",y.people.filter(e=>e.trip&&e.ticketed!==!1&&!e.finished&&!e.sleep).length],["\u4F4F\u5BBF",y.people.filter(e=>e.sleep).length],["\u5DF2\u5165\u5712",n.entries]],3)+gn("\u65C5\u7A0B\u9032\u5EA6")+mi("\u5B8C\u7A0B",y.done,y.done+y.back,y.done+" \u4EBA")+mi("\u6298\u8FD4",y.back,y.done+y.back,y.back+" \u4EBA","peach")+gn("\u6298\u8FD4\u539F\u56E0")+ti(t,4)+gn("\u6CBF\u7DDA\u670D\u52D9")+ti([["\u6DBC\u4EAD\u4F11\u606F",n.rests+" \u6B21"],["\u98F2\u6C34",n.drinks+" \u6B21"],["\u6392\u968A\u4EBA\u5206",Math.round(y.wait*60)]],3)}function GS(n){return gn("\u4ECA\u65E5\u6536\u5165 \xB7 \u672A\u6263\u990A\u8B77")+'<div class="balance">'+le(y.income)+"</div>"+mi("\u9580\u7968",n.entries*25,y.income,le(n.entries*25),"gold")+mi("\u8CA9\u8CE3\u90E8",n.sales*40,y.income,le(n.sales*40))+mi("\u5C71\u838A",n.beds*180,y.income,le(n.beds*180),"blue")+'<div class="rule"></div>'+ce("\u4ECA\u65E5\u65BD\u5DE5\u8CBB",le(y.spent))+ce("\u6536\u652F\u5DEE\u984D \xB7 \u672A\u6263\u990A\u8B77",le(y.income-y.spent))+ti([["\u958B\u653E\u6B65\u9053",gr.toFixed(1)+" km"],["\u53EF\u9054\u7BC0\u9EDE",pa.length+1]])+Ds("\u6BCF\u65E5\u5348\u591C\u7D50\u7B97\u990A\u8B77\u53CA\u904B\u88DC\u8CBB\u7528")}function WS(n){if(typeof n!="string"||!n.includes("\u53EF\u63A5\u65B0\u5BA2"))return;let t=n.split("<br>").map(S=>(S.replaceAll(",","").match(/-?\d+/g)||[]).map(Number));if(t.length!==12||[1,2,1,1,3,1,2,2,2,4,null,2].some((S,b)=>S!==null&&t[b].length!==S)||![1,3].includes(t[10].length))return;let[[e],[i,s],[r],[o],[a,c,h],[l],[u,f],[d,g],[x,m],[p,w,v,_],C,[T,E]]=t;if(f!==u*25||d%40||g%180||i!==f+d+g||i-s-r!==o)return;let I=C.length===3?C[1]:0;return{day:e,income:i,spent:s,upkeep:r,net:o,done:a,back:c,sleep:h,wait:l,demand:T,limit:E,reputation:C.at(-1),daily:{entries:u,sales:d/40,beds:g/180,rests:x,drinks:m,thirst:p,tired:w,late:v,full:_,rated:I,points:I*C[0]}}}function XS(){let n=y.lastReport||WS(y.last);if(!n)return y.last?String(y.last).split("<br>").map(e=>Ds(R1(e))).join(""):Ds("\u5C1A\u7121\u7D50\u7B97\u7D00\u9304\uFF0C\u71DF\u904B\u7D50\u675F\u5F8C\u986F\u793A\u3002");let t=n.daily;return gn("\u7B2C "+Number(n.day)+" \u65E5 \xB7 \u7D50\u7B97\u6DE8\u984D")+'<div class="balance">'+le(n.net)+"</div>"+ce("\u7E3D\u6536\u5165",le(n.income))+ce("\u65BD\u5DE5\u8CBB",le(n.spent))+ce("\u990A\u8B77\u53CA\u904B\u88DC",le(n.upkeep))+ti([["\u5B8C\u7A0B",n.done],["\u6298\u8FD4",n.back],["\u4F4F\u5BBF",n.sleep]],3)+ti([["\u9694\u65E5\u9700\u6C42",n.demand+" \u4EBA"],["\u53EF\u63A5\u65B0\u5BA2",n.limit+" \u4EBA"]])+gn("\u65C5\u5BA2\u8A55\u50F9")+ce("\u6EFF\u610F\u5EA6",t.rated?Math.round(t.points/t.rated)+" \u5206 \xB7 "+t.rated+" \u8A55":"\u5F85\u56DE\u7A0B\u8A55\u5206")+ce("\u5712\u5340\u53E3\u7891",n.reputation+" \u5206")+'<details class="history"><summary>\u7576\u65E5\u71DF\u904B\u660E\u7D30</summary>'+ti([["\u5165\u5712",t.entries],["\u6392\u968A\u4EBA\u5206",n.wait],["\u4F11\u606F",t.rests],["\u98F2\u6C34",t.drinks]])+mi("\u9580\u7968",t.entries*25,n.income,le(t.entries*25),"gold")+mi("\u8CA9\u8CE3\u90E8",t.sales*40,n.income,le(t.sales*40))+mi("\u4F4F\u5BBF",t.beds*180,n.income,le(t.beds*180),"blue")+ti([["\u7F3A\u6C34",t.thirst],["\u75B2\u52DE",t.tired],["\u5929\u8272\u665A",t.late],["\u6EFF\u5E8A",t.full]],4)+"</details>"}function qS(){let n={},t=y.works.filter(r=>oe(r.k)),e=t.filter(mn).length;for(let r of y.works){if(!hn(r.k)||r.closed)continue;let o=r.k==="path"?r.paving||"dirt":r.k;n[o]=(n[o]||0)+Ln(r).km}let s=Object.entries(n).sort((r,o)=>o[1]-r[1]).map(([r,o],a)=>mi((bc[r]||Ft[r])[0],o,gr,o.toFixed(2)+" km",["gold","mint","blue","peach"][a%4])).join("");return'<div class="engTop"><div>'+gn("\u958B\u653E\u8DEF\u7DDA\u7E3D\u9577")+'<div class="balance">'+gr.toFixed(2)+" km</div></div><div>"+gn("\u672C\u6B21\u65BD\u5DE5")+'<div class="balance">'+le(y.spent)+"</div></div></div>"+(s||Ds("\u5C1A\u672A\u92EA\u8A2D\u6B65\u9053\uFF0C\u5F9E\u904A\u5BA2\u4E2D\u5FC3\u958B\u59CB\u9078\u7DDA\u3002"))+'<div class="rule"></div>'+ce("\u8A2D\u65BD\u63A5\u901A\u9032\u5EA6",e+" / "+t.length+" \u5EA7")+uc(e,t.length)+ti([["\u53EF\u9054\u7BC0\u9EDE",pa.length+1],["\u5DF2\u7A2E\u690D\u7269",y.garden.length+" \u682A"],["\u5F85\u63A5\u901A",t.length-e+" \u5EA7"]],3)+ce("\u81EA\u5EFA\u99AC\u8DEF",y.works.filter(r=>r.k==="street").reduce((r,o)=>r+Ln({k:"street",pts:o.pts}).km,0).toFixed(2)+" km")+ce("\u6BCF\u65E5\u4EA4\u901A\u4E0A\u9650",zi().transit+" \u4EBA")+ce("\u6BCF\u65E5\u63A5\u5F85\u914D\u984D",zi().total+" \u4EBA")+(e<t.length?'<button class="jumpList" data-page="1">\u67E5\u770B\u5F85\u63A5\u901A\u8A2D\u65BD\u3000\u2192</button>':"")}function YS(){let n=y.works.map((i,s)=>({o:i,id:s})).filter(({o:i})=>oe(i.k)),t=n.filter(({o:i})=>!mn(i)),e=({o:i,id:s})=>'<button class="siteRow" data-site="'+s+'"><span>'+Ft[i.k][0]+"</span><span>"+(mn(i)?"\u914D\u984D +"+ch(i):"\u5F85\u63A5\u901A")+"</span><span>\u5B9A\u4F4D \u2197</span></button>";return(t.length?gn("\u5F85\u63A5\u901A \xB7 "+t.length+" \u5EA7")+t.map(e).join(""):Ds("\u6240\u6709\u8A2D\u65BD\u5DF2\u63A5\u901A"))+gn("\u5DF2\u63A5\u901A \xB7 "+(n.length-t.length)+" \u5EA7")+n.filter(({o:i})=>mn(i)).map(e).join("")}k("reportBody").onclick=n=>{let t=n.target.closest("[data-page]"),e=n.target.closest("[data-site]");if(t){sr=1,Mp();return}if(!e||y.phase!=="build")return;let i=y.works[Number(e.dataset.site)];if(!i||!oe(i.k))return;let[s,r]=i.pts[0];Un.set(s,St(s,r)+.16,r),ie=4.8,si(),ma(null)};function Mp(){let n=y.phase==="build",e=(n?["\u5DE5\u7A0B","\u8A2D\u65BD","\u914D\u984D","\u4E0A\u6B21\u7D50\u7B97"]:["\u6536\u652F","\u65C5\u5BA2","\u4E0A\u6B21\u7D50\u7B97"]).map((s,r)=>'<button data-page="'+r+'" aria-pressed="'+(r===sr)+'">'+s+"</button>").join("");k("reportNav").dataset.key!==e&&(k("reportNav").innerHTML=e,k("reportNav").dataset.key=e,k("reportBody").scrollTop=0);let i=sr===(n?3:2)?XS():n?sr===1?YS():sr===2?gn("\u6BCF\u65E5\u914D\u984D \xB7 "+zi().total+" \u4EBA")+I1():qS():sr?HS(Yr()):GS(Yr());k("reportBody").lastMarkup!==i&&(k("reportBody").innerHTML=i,k("reportBody").lastMarkup=i)}k("reportNav").onclick=n=>{let t=n.target.closest("button[data-page]");t&&(sr=Number(t.dataset.page),Mp())};k("details").onclick=n=>{if(n.target.closest("#quotaToggle"))ia=!ia;else if(n.target.closest("#backLive"))Li=ur=-1,ns=!1,gh(!0),Qe();else return;Rn()};function Rn(){if(Bh(),y.phase==="open"&&pt.length&&Z!=="look"&&Qa){let n=dt;(Z==="demolish"||Z==="close"||Qa.trim||dt==="\u8CC7\u91D1\u4E0D\u8DB3"||Qa.cost>y.cash)&&(_p(),n!==dt&&Qe())}if(k("cash").textContent=le(y.cash),k("newGame").textContent=y.difficulty==="showcase"?"\u5C55\u793A \xB7 \u56DE\u9996\u9801":Cc[y.difficulty][0]+" \xB7 \u91CD\u73A9",k("time").textContent=y.phase==="build"?"\u9589\u5712 \xB7 \u65BD\u5DE5\u4E2D":wc()+" \u4EBA\u5728\u5712\u3000\u7B2C "+y.day+" \u65E5\u3000"+Math.floor(y.hour)+":"+String(Math.floor(y.hour%1*60)).padStart(2,"0"),k("stats").hidden||Mp(),Ni&&ns?.k==="tunnel"&&Z==="look"){let n=_S(ns),t=k("details");(t.lastMarkup!==n||!t.querySelector(".board"))&&(t.innerHTML=n,t.lastMarkup=n)}if(Ni&&!ns&&(y.phase==="open"||ur>=0||Li>=0)&&Z==="look"){let n=ur>=0?BS(y.works[ur]):Li>=0&&y.people[Li]?VS(y.people[Li]):zS(),t=k("details");(t.lastMarkup!==n||!t.querySelector(".board"))&&(t.innerHTML=n,t.lastMarkup=n)}}var is=new Ke,Ne=document.createElement("div");Ve.add(is);Ne.id="guide";Ne.hidden=!0;document.body.append(Ne);var Hn=xe(is,new Qs(.65,1,32),16769672,new nt,!0);Hn.rotation.x=-Math.PI/2;var Le=new ws(new ee,new ji);is.add(Le);is.visible=!1;for(let n of[Hn,Le])n.material.depthTest=!1,n.material.depthWrite=!1,n.renderOrder=30;var fr=null,Pn=!0,Vr=n=>wn(n)||pr(n),yr=n=>n.map(t=>Math.round(t*at)/at),$o=new Ke;Ve.add($o);var yh="";function P1(n){let t=[];for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){let s=yr([n[0]+e/at,n[1]+i/at]),r=Xn(Z,s);t.push({q:s,d:r,step:e*e+i*i})}return t}function k1(n){return n.reason?16734535:n.ready?2420127:16761667}function ZS(n){let t=[n[0],n[1],Z,Ce].join("/");if($o.visible=!0,t!==yh){yh=t,Ih($o);for(let{q:e,d:i,step:s}of P1(n)){let r=xe($o,new Xa(s?.032:.042,14),k1(i),an(e,.027),!0);r.rotation.x=-Math.PI/2,r.material.depthTest=!1,r.material.depthWrite=!1,r.renderOrder=37;let o=xe($o,new Qs(s?.032:.042,s?.039:.05,14),s?1324333:16777215,an(e,.027),!0);o.rotation.x=-Math.PI/2,o.material.depthTest=!1,o.material.depthWrite=!1,o.renderOrder=38}}}var Kr=document.createElement("button");Kr.id="nearbySite";Kr.textContent="\u79FB\u81F3\u9130\u8FD1\u53EF\u7528\u683C";Kr.hidden=!0;k("levelSite").before(Kr);function L1(){if(!(!wn(Z)||!pt.length))return P1(pt[0]).filter(n=>n.step&&!n.d.reason).sort((n,t)=>n.step-t.step||Number(t.d.ready)-Number(n.d.ready)||n.d.cost-t.d.cost)[0]}Kr.onclick=()=>{let n=L1();!n||!Us()||(pt=[n.q],ki=gp(n.q),Qe())};function ig(n,t){Ne.hidden=!1,Ne.textContent=t,Ne.style.left=Math.max(0,Math.min(innerWidth-Ne.offsetWidth-8,n.clientX+17))+"px",Ne.style.top=Math.max(4,n.clientY-48)+"px"}function Fi(){Le.material.depthTest=!0,Le.renderOrder=0,$o.visible=!1,yh="",Pn=!0,fr=null,is.visible=!1,Ne.hidden=!0}function rc(n){let t=new qa;return t.setFromCamera(new Et(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Ze),t}function Mh(n){let t=n.intersectObjects([Mr,Rh,...ss])[0];if(!oe(Z)&&!Me(Z))return t;for(let e of kn){let i=n.ray.intersectPlane(new bi(new nt(0,1,0),-e.level),new nt);if(!i||!Ts(e,i.x,i.z))continue;let s=i.distanceTo(n.ray.origin);(!t||s<t.distance)&&(t={point:i,distance:s,deck:e})}return t}function Sd(n,t){let e,i=Ie(12*ie/innerWidth,.1,.22);function s(r,o,a){let c=Ot(n,r),h=o==="street"?dp:Ps(a);if(!t&&c.d>h+i)return;let l=c.q,u=[r[c.i],r[c.i+1]].filter(Boolean).sort((d,g)=>st(d,n)-st(g,n))[0];if(st(u,l)<i&&st(u,n)<h+i&&(l=u),!t&&pt.length&&st(l,pt.at(-1))<.06||o==="tunnel"&&st(l,r[0])>.001&&st(l,r.at(-1))>.001||!t&&o!=="bridge"&&o!=="board"&&(sh(l)||c.d>h&&cn([n,l]).some(d=>sh([d.x,d.z]))))return;let f=c.d-(o==="bridge"?.015:0);(!e||f<e.score)&&(e={p:l,score:f,name:(a?Ft[o][0]:"\u806F\u5916\u9053\u8DEF")+"\u63A5\u9EDE",h:a?un(a,l)-St(...l)+.06:.045})}if(t)s(t.pts,t.k,t);else{s(Wn,"street");for(let r of y.works)Me(r.k)&&!r.closed&&r.k!=="cable"&&s(r.pts,r.k,r)}return e}function D1(n){let t=rc(n),e=Mh(t);if(!e)return;t.far=e.distance+.01;let i=t.intersectObjects(ve.children,!1)[0],s=i?.object.userData.work;if(e.deck&&(!s||bn(s.k)))return{p:[e.point.x,e.point.z],name:Ft[e.deck.k][0]+"\u63A5\u9EDE",h:.06};if(Z!=="cable"&&!s?.closed){let l=[e.point.x,e.point.z],u=i?[i.point.x,i.point.z]:l;if(s&&Me(s.k)&&s.k!=="cable"){let f=Sd(u,s);if(f)return f}if(s&&(ks(s.k)||Z==="street"&&Be(s.k))){let f=xr.get(s);return f&&st(u,f.q)<.09?Sd(f.q,f.main?void 0:y.works[f.id]):{p:kd(s,pt.at(-1)||u),name:Ft[s.k][0]+"\u5730\u57FA\u63A5\u9EDE",h:.055}}if(!s){let f=Sd(l);if(f)return f;if(Z!=="street"){let d=y.works.filter(g=>ks(g.k)).map(g=>({site:g,d:st(l,Ac(gi(g),l))})).filter(g=>g.d<.14).sort((g,x)=>g.d-x.d)[0];if(d)return{p:kd(d.site,pt.at(-1)||l),name:Ft[d.site.k][0]+"\u5730\u57FA\u63A5\u9EDE",h:.055}}}}if(Z==="street"&&!s){let l=[e.point.x,e.point.z];return pt.length?{p:l,name:"\u99AC\u8DEF\u5EF6\u4F38\u9EDE"}:{p:l,name:"\u8ACB\u5148\u9EDE\u9078\u806F\u5916\u9053\u8DEF\u3001\u99AC\u8DEF\u3001\u6B65\u9053\u6216\u6A4B\u6881",bad:!0}}if(s?.closed)return{p:[e.point.x,e.point.z],name:"\u8ACB\u5148\u91CD\u65B0\u958B\u653E\u8DEF\u7DDA",bad:!0};if(s?.k==="center")return{p:Fe,name:"\u904A\u5BA2\u4E2D\u5FC3\u767B\u5C71\u53E3",h:.16};if(s&&Be(s.k))return{p:s.pts[0],name:"\u8ACB\u63A5\u5230\u99AC\u8DEF\uFF0C\u907F\u958B\u8ECA\u7AD9\u6216\u505C\u8ECA\u5834",bad:!0};if(s&&oe(s.k))return{p:Jr(s),name:Ft[s.k][0]+"\u5165\u53E3",h:.12};let r=[e.point.x,e.point.z];if(ei(...r)>Bi-.15)return;let o=Ie(ie*9/innerWidth,.055,.27),a=y.works.find(l=>oe(l.k)&&st(l.pts[0],r)<o);if(a&&!Be(a.k))return{p:a.k==="center"?Fe:Jr(a),name:Ft[a.k][0]+"\u5165\u53E3",h:.16};let c=s&&hn(s.k)&&!s.closed;c&&(r=[i.point.x,i.point.z]);let h=c?{o:s,...Ot(r,s.pts)}:c1(r);if(h.d<o||c){let l=h.o.pts.filter(u=>st(u,r)<o).sort((u,f)=>st(u,r)-st(f,r))[0];if(c&&s.k==="cable"){let u=s.pts.find(f=>st(f,r)<Math.max(.21,o));if(u)return{p:u,name:"\u7E9C\u8ECA\u7AD9",h:.68}}if(h.o.k==="bridge"&&Z!=="cable"){let u=l||h.q;return{p:u,name:"\u6A4B\u9762\u63A5\u9EDE",h:yc(h.o,u)-St(...u)+.08}}if(l||!jr(h.o.k))return{p:l||h.q,name:Ft[h.o.k][0]+"\u63A5\u9EDE",h:.09};if(c)return{p:r,name:"\u8ACB\u9078"+Ft[h.o.k][0]+"\u5169\u7AEF",bad:!0}}return Z==="board"&&Hi(r)?{p:r,name:"\u6C34\u4E0A\u68E7\u9053",h:je(...r,xc)-St(...r)+.25}:{p:r,name:"\u5730\u9762"}}function U1(n){if(Hn.visible=!0,Z==="river"){let l=Ug(rc(n));if(!l){Fi();return}let{p:u,name:f,y:d}=l;is.visible=!0,Le.visible=!!pt.length,Hn.position.set(u[0],d+.05,u[1]),Hn.scale.setScalar(Math.max(.09,ie*.008)),Hn.material.color.setHex(f==="\u5730\u9762"?16768086:2359251),Le.visible&&(Le.geometry.dispose(),Le.geometry=new ee().setFromPoints(cn([pt.at(-1),u]).map(g=>g.add(new nt(0,.08,0)))),Le.material.color.setHex(1636066)),Ne.hidden=!1,Ne.textContent=(pt.length?"\u9023\u81F3":"\u8D77\u9EDE \xB7 ")+f,Ne.style.left=Math.max(0,Math.min(innerWidth-Ne.offsetWidth-8,n.clientX+16))+"px",Ne.style.top=Math.max(4,n.clientY-45)+"px";return}if(wn(Z)){let l=Mh(rc(n));if(!l){Fi();return}let u=M1(yr([l.point.x,l.point.z]));ZS(u);let f=Xn(Z,u);Hn.visible=!1,is.visible=Le.visible=!0,Le.geometry.dispose(),Le.geometry=new ee().setFromPoints(mh(f)),Le.material.color.setHex(k1(f)),Ne.hidden=!1,Ne.textContent=f.reason||(f.deck?(Z==="slab"?"\u6700\u5927\u5761\u5EA6 "+vp(f.grade):"\u67B6\u8A2D\u6728\u53F0")+" \xB7 "+le(f.cost):f.support?Ft[f.support.k][0]+" \xB7 \u514D\u6574\u5730":f.autoLevel?"\u53EF\u76F4\u63A5\u5EFA\u9020 \xB7 \u514D\u8CBB\u6574\u5E73":f.ready?"\u5730\u9762\u5E73\u6574\uFF0C\u53EF\u5EFA\u9020":"\u5148\u6574\u5E73 \xB7 "+le(f.cost)+" \xB7 \u843D\u5DEE "+(f.delta*1e3).toFixed(1)+" m"),Ne.style.left=Math.max(0,Math.min(innerWidth-Ne.offsetWidth-8,n.clientX+16))+"px",Ne.style.top=Math.max(4,n.clientY-45)+"px";return}if(Z==="plant"||Vr(Z)){let l=rc(n).intersectObjects([Mr,Rh,...ss])[0];if(!l){Fi();return}let u=[l.point.x,l.point.z],f=Vr(Z)?yr(u):u,d=+(Vr(Z)?k("size"):k("spread")).value*.1;if(Vr(Z)){if(pr(Z)){Hn.visible=!1,is.visible=Le.visible=!0,Le.geometry.dispose(),Le.geometry=new ee().setFromPoints(mh(vg(f,Ce))),Le.material.color.setHex(16768086),ig(n,Ft[Z][0]+" \xB7 400 \xD7 400 m \xB7 "+Ce*45+"\xB0");return}ig(n,Ft[Z][0]+" \xB7 \u534A\u5F91 "+Math.round(d*1e3)+" m")}let g=Cn()==="erase"||Hh(f);Le.visible=!1,is.visible=!0,Hn.position.copy(an(f,.055)),Hn.scale.setScalar(d||.13),Hn.material.color.setHex(Vr(Z)?16768086:Cn()==="erase"?16750401:g?5046178:16732215);return}let t=D1(n);if(!t){Fi();return}Le.material.depthTest=Z!=="tunnel",Le.renderOrder=Z==="tunnel"?36:0;let{p:e,name:i,h:s}=t,r=pt.length===1?A1(pt[0],e):pt.at(-1),o=s,a=t.bad||Dg(e)||Z==="board"&&!nn(...e)&&je(...e,Xr)<-.5,c=i;if(Le.visible=!1,r){let l=$d({k:Z,pts:Z==="board"&&pt.length>1?[...pt,e]:[r,e]}),{path:u,grade:f,km:d}=Ln(l);Z==="board"&&(o=u.at(-1).y-St(...e)+.09),a=a||u.some(g=>ei(g.x,g.z)>Bi-.15)||d<.06||f>Ft[Z][3]||(Z==="cable"?st(r,e)<.36||u.some(Tg):Z==="bridge"?Cg(l)||u.some(g=>Lh(l,g)||g.y<Dn(g.x,g.z)+.02):Z==="board"?kg(u):Z==="tunnel"?!!Lg(l,u):u.some(g=>Rd(g,l))),Le.geometry.dispose(),Le.geometry=new ee().setFromPoints(u.map(g=>g.clone().add(new nt(0,.09,0)))),Le.visible=!0,c+=" \xB7 "+d.toFixed(2)+" km \xB7 "+Math.round(f*100)+"%"+(Z==="board"&&f>.600001?" \xB7 \u6728\u968E":"")}let h=a?16733248:i==="\u5730\u9762"?851857:16766284;Hn.material.color.setHex(h),Le.material.color.setHex(h),Hn.position.copy(an(e,o||.045)),Hn.scale.setScalar(11*ie/innerWidth),is.visible=!0,Ne.hidden=!1,Ne.textContent=(r?"\u7B2C "+(pt.length+1)+" \u9EDE \xB7 ":"\u8D77\u9EDE \xB7 ")+c,Ne.style.left=Math.max(0,Math.min(innerWidth-Ne.offsetWidth-8,n.clientX+17))+"px",Ne.style.top=Math.max(4,n.clientY-43)+"px"}qe.addEventListener("pointermove",n=>{!k("drawer").hidden&&(Me(Z)||Z==="river"||Z==="plant"||Vr(Z))&&!ae&&!n.buttons&&!(jr(Z)&&pt.length>=2)&&(fr=n)});qe.addEventListener("pointerleave",Fi);qe.addEventListener("pointerdown",Fi);function bh(n){if(Z==="look"&&!Ni){k("drawer").hidden||Qt("\u8ACB\u5148\u9078\u64C7\u65BD\u5DE5\u5DE5\u5177\uFF0C\u6216\u5207\u63DB\u81F3\u300C\u67E5\u770B\u8CC7\u8A0A\u300D\u3002");return}if(k("drawer").hidden){if(Z==="look"&&n.pointerType!=="touch")return;xa(!1)}if(Z==="river"){let o=Ug(rc(n));if(!o)return Qt("\u8ACB\u9EDE\u9078\u5730\u5716\u4E0A\u7684\u6CB3\u5CB8\u6216\u5730\u9762");if(pt.length&&st(pt.at(-1),o.p)<.025)return Qt("\u8ACB\u9078\u64C7\u4E0D\u540C\u7684\u6CB3\u9053\u63A5\u9EDE");pt.push(o.p),Qe(),document.querySelector("aside").scrollTop=9999;return}if(Me(Z)){if(jr(Z)&&pt.length===2)return Qt(Ft[Z][0]+"\u5DF2\u9078\u5169\u7AEF\uFF0C\u8ACB\u78BA\u8A8D\u6216\u9000\u4E00\u6B65\u3002");let o=D1(n);if(!o||o.bad)return Qt(o?.name||"\u8ACB\u9078\u64C7\u5730\u57FA\u5167\u7684\u4F4D\u7F6E");let{p:a,name:c}=o,h=pt.length===1?A1(pt[0],a):pt.at(-1);if(h&&st(a,h)<.06)return Qt("\u5169\u9EDE\u8DDD\u96E2\u904E\u8FD1");if(Dg(a))return Qt(Z==="street"?"\u99AC\u8DEF\u8ACB\u907F\u958B\u6C34\u57DF":"\u8ACB\u9078\u64C7\u4E7E\u5730\uFF0C\u8DE8\u6C34\u8ACB\u7528\u6A4B\u6881");pt.length===1&&(pt[0]=h),pt.push(a),Qe(),pt.length===1&&Qt("\u8D77\u9EDE\u5DF2\u9078\u5B9A \xB7 "+c+(Z==="cable"?"\uFF0C\u8ACB\u9EDE\u9078\u7D42\u7AD9":"\uFF0C\u8ACB\u9EDE\u4E0B\u4E00\u9EDE")),document.querySelector("aside").scrollTop=9999;return}let t=new qa,e=new Et(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2);if(t.setFromCamera(e,Ze),Z==="demolish"){let o=t.intersectObjects([Mr,Rh,...ss])[0];o&&(t.far=o.distance+.08);let a=t.intersectObjects(ve.children,!1).find(c=>c.object.visible&&c.object.userData.work)?.object.userData.work;if(!a&&o){let c=t.intersectObjects(ss)[0]||o,h=[c.point.x,c.point.z],l=1/0;for(let u of y.works)if(u.k==="river"){let f=Ot(h,u.pts).d;f<=u.r*.52+.025&&f<l&&(l=f,a=u)}}on=y.works.indexOf(a),pt=a?[a.pts[0]]:[],Qe(),a||Qt("\u8ACB\u9EDE\u9078\u8981\u62C6\u9664\u7684\u5EFA\u7BC9\u3001\u8DEF\u7DDA\u6216\u4EBA\u5DE5\u6CB3\u9053"),document.querySelector("aside").scrollTop=9999;return}if(Z==="look"){let o=n.pointerType==="touch"?22:12;Li=ur=-1,ns=!1,gh(!0);let a=t.intersectObjects(ve.children,!1)[0]?.object.userData.work;if(bn(a?.k)){ns=!0,k("details").innerHTML="<b>"+Ft[a.k][0]+"</b><br>\u53F0\u9762\u9AD8\u5EA6 "+Math.round(a.level*1e3)+" m \xB7 \u53EF\u76F4\u63A5\u5B89\u7F6E\u5EFA\u7BC9";return}if(a?.k==="street"){ns=!0,k("details").innerHTML="<b>\u99AC\u8DEF</b>\u3000"+Ln(a).km.toFixed(2)+" km<br>"+(a.closed?"\u5DF2\u5C01\u9589":Vi.some(c=>c.work===a)?"\u5DF2\u9023\u63A5\u806F\u5916\u9053\u8DEF\uFF0C\u53EF\u5728\u8DEF\u65C1\u8A2D\u7F6E\u505C\u8ECA\u4F4D\u6216\u516C\u8ECA\u3002":"\u5F85\u63A5\u901A\u806F\u5916\u9053\u8DEF");return}if(a&&oe(a.k)){ur=y.works.indexOf(a),Rn();return}if(ec.forEach((c,h)=>{if(!c.visible&&!c.userData.car?.visible)return;let l=c.position.clone().project(Ze),u=Math.hypot((l.x-e.x)*innerWidth/2,(l.y-e.y)*innerHeight/2);u<o&&(Li=h,o=u)}),Li>=0){Rn();return}}if(Z==="plant"&&Cn()==="erase"&&!+k("spread").value){let o=Mh(t);o&&(t.far=o.distance+.001);let a=t.intersectObjects([...lc,...xg,...$r.children],!1).find(c=>{let h=c.object.userData.plants?.[c.instanceId];return h&&!h.hidden});if(a){pt.push(a.object.userData.plants[a.instanceId].p.slice()),Qe(),k("panel").scrollTop=9999;return}}let i=Mh(t);if(!i)return Qt("\u8ACB\u5728\u5730\u5716\u7BC4\u570D\u5167\u9078\u9EDE");let s=[i.point.x,i.point.z];if(Vr(Z)&&(s=yr(s)),ei(...s)>Bi-.15)return Qt("\u8ACB\u5728\u5730\u57FA\u5167\u5074\u65BD\u5DE5");let r=c1(s,!0);if(Z==="look"||Z==="close"){let o=t.intersectObjects(ve.children,!1)[0],a=o?.object.userData.work;if(a&&Me(a.k)){let c=o.point;r={id:y.works.indexOf(a),o:a,d:0,q:Ot([c.x,c.z],a.pts).q}}}if(Z==="look"){let o=y.works.find(a=>oe(a.k)&&st(a.pts[0],s)<.32);if(r.d<.25&&r.o.k==="tunnel"){ns=r.o,Rn();return}o?(ur=y.works.indexOf(o),Rn()):r.d<.25?(ns=!0,k("details").innerHTML="<b>"+Ft[r.o.k][0]+(r.o.k==="path"?" \xB7 "+bc[r.o.paving||"dirt"][0]:"")+"</b>\u3000"+Ln(r.o).km.toFixed(2)+" km<br>"+(r.o.closed?"\u5DF2\u5C01\u9589":pa.some(a=>a.links.some(c=>c.id===r.id))?"\u5DF2\u9023\u63A5\u767B\u5C71\u53E3":"\u5C1A\u672A\u9023\u901A")):(gh(!0),Qe(),Rn());return}if(Z==="close"){if(r.d>.3)return on=-1,pt=[],Qe(),Qt("\u8ACB\u9EDE\u9078\u99AC\u8DEF\u3001\u6B65\u9053\u3001\u6A4B\u6881\u6216\u7E9C\u8ECA");on=r.id,pt=[r.q]}else if(wn(Z))ir=null,pt=[M1(s)],ki=gp(pt[0]);else{if(pt.length&&st(s,pt.at(-1))<.06)return Qt(dt||"\u5DF2\u9078\u53D6\u6B64\u4F4D\u7F6E\uFF0C\u8ACB\u78BA\u8A8D\u65BD\u5DE5\u6216\u53E6\u9078\u4F4D\u7F6E\u3002");pr(Z)&&Ph.set(s,Ce),pt.push(s)}Qe(),document.querySelector("aside").scrollTop=9999}window.addEventListener("keydown",n=>{if(!Gi||n.key!=="Escape"||document.querySelector("dialog[open]"))return;if(!Nh.hidden){Sc(!1),ep.focus();return}if(!k("mapTips").hidden){Tc(!1),Fh.focus();return}let t=np.find(e=>e.getAttribute("aria-expanded")==="true");if(t){ma(null),t.focus();return}vr=null,Ls("look"),Rn()});function si(){Cs=!0,Fi();let n=ie,t=n*innerHeight/innerWidth,e=ra()?0:n*115/innerWidth,i=ra()?t*.135:0;Ze.left=-n/2-e,Ze.right=n/2-e,Ze.top=t/2-i,Ze.bottom=-t/2-i,Ze.position.copy(Un).add(new nt(75*Math.cos(en)*Math.sin(Oe),75*Math.sin(en),75*Math.cos(en)*Math.cos(Oe))),Ze.lookAt(Un),Ze.updateProjectionMatrix(),Ze.updateMatrixWorld();let s=[];mg.forEach((r,o)=>{let[,a,c]=Nd[o];r.position.set(a,St(a,c)+.49,c),r.scale.set(95*n/innerWidth,21*n/innerWidth,1);let h=r.position.clone().project(Ze);r.visible=jl&&ie>6&&!(It.islands?o>=9&&ie>13:ie>28&&[1,3,4,7,10,12].includes(o))&&!s.some(l=>Math.abs(l.x-h.x)*innerWidth<200&&Math.abs(l.y-h.y)*innerHeight<50),r.visible&&s.push(h)})}function N1(){if(Un.set(Fe[0]+.05,It.islands?St(...Fe):.27,Fe[1]-.5),Oe=0,en=.69,It.sea){Un.set(Fe[0]+1.65,St(...Fe),Fe[1]-1.2),en=.75,ie=ra()?Ie(9*innerWidth/innerHeight,11,15):Ie(10*innerWidth/innerHeight,14.5,18),si();return}ie=It.islands?Ie(6.5*innerWidth/innerHeight,8,12):Math.min(8,4.45*innerWidth/innerHeight),si()}function F1(){Un.set(16,0,It.islands?11.6:10),en=It.islands?.79:.72,Oe=0,ie=Math.max(ra()?40:39*innerWidth/Math.max(390,innerWidth-278),(It.islands?36.5:31)*innerWidth/innerHeight),si()}function bp(n){ie=Math.min(110,Math.max(1.8,ie*n)),si()}k("reset").onclick=F1;k("plus").onclick=()=>bp(.75);k("minus").onclick=()=>bp(1.33);k("turn").onclick=()=>{Oe+=Math.PI/4,si()};qe.onwheel=n=>{n.preventDefault(),bp(Math.exp(n.deltaY*.001))};var ae,ua=!1;qe.tabIndex=0;qe.addEventListener("keydown",n=>{if(!(n.key!=="Enter"||n.repeat||n.isComposing||!Us()||Z==="look")){if(n.preventDefault(),k("drawer").hidden&&xa(!1),!pt.length)return Qt("\u8ACB\u5148\u5728\u5730\u5716\u4E0A\u9078\u9EDE");if(k("build").disabled)return Qt(dt||"\u8ACB\u6AA2\u67E5\u65BD\u5DE5\u689D\u4EF6");k("build").click()}});window.addEventListener("keydown",n=>{Gi&&n.code==="Space"&&!n.repeat&&!Oh.contains(n.target)&&n.target!==Fh&&!k("mapNav").contains(n.target)&&!document.querySelector("dialog[open]")&&(n.preventDefault(),ua=!0,qe.style.cursor="grab")});window.addEventListener("keyup",n=>{n.code==="Space"&&(ua=!1,ae||(qe.style.cursor=""))});var fi=new Map,es=null;function O1(){let[n,t]=fi.values();return t?{x:(n.x+t.x)/2,y:(n.y+t.y)/2,d:Math.max(8,Math.hypot(t.x-n.x,t.y-n.y)),r:Math.atan2(t.y-n.y,t.x-n.x)}:{x:n.x,y:n.y}}function B1(n){let t=ie/innerWidth,e=ie/(Ze.right-Ze.left),i=(n.x-innerWidth/2)*t+(Ze.left+Ze.right)*e/2,s=((n.y-innerHeight/2)*t-(Ze.top+Ze.bottom)*e/2)/Math.sin(en);return new nt(i*Math.cos(Oe)+s*Math.sin(Oe),0,-i*Math.sin(Oe)+s*Math.cos(Oe))}function z1(n){if(!fi.size){es=null;return}let t=O1();es={p:t,tap:n,anchor:B1(t).add(Un),angle:Oe,pitch:en,span:ie,mode:Z,phase:y.phase}}function V1(n){if(!fi.has(n.pointerId)||(fi.set(n.pointerId,{x:n.clientX,y:n.clientY}),fi.size>2))return;let t=es,e=O1(),i=t.p;t.tap&&Math.hypot(e.x-i.x,e.y-i.y)<9||(t.tap=!1,fi.size===2&&(ie=Se.clamp(t.span*i.d/e.d,1.8,110),Oe=t.angle+Math.atan2(Math.sin(e.r-i.r),Math.cos(e.r-i.r)),en=Se.clamp(t.pitch+(e.y-i.y)*.005,.24,1.49)),Un.copy(t.anchor).sub(B1(e)),si())}function H1(n,t){if(!fi.has(n.pointerId))return;!t&&es.tap&&Math.hypot(n.clientX-es.p.x,n.clientY-es.p.y)>=9&&V1(n);let e=!t&&es.tap&&es.mode===Z&&es.phase===y.phase;fi.delete(n.pointerId),z1(!1),e&&Gi&&document.elementFromPoint(n.clientX,n.clientY)===qe&&(qe.focus({preventScroll:!0}),bh(n))}function qh(){fi.clear(),es=null,ua=!1,fc(),Fi()}window.addEventListener("blur",qh);document.addEventListener("visibilitychange",()=>{document.hidden&&qh()});qe.oncontextmenu=n=>n.preventDefault();qe.onpointerdown=n=>{if(n.pointerType==="touch"){if(n.preventDefault(),ae||!Gi)return;fi.set(n.pointerId,{x:n.clientX,y:n.clientY}),qe.setPointerCapture(n.pointerId),z1(fi.size===1);return}if(!fi.size&&(ae&&ae.id===n.pointerId&&fc(),!(ae||n.button>2||n.isPrimary===!1))){if(n.preventDefault(),ae={id:n.pointerId,x:n.clientX,y:n.clientY,pan:n.button===1||ua,draw:n.button===0&&!ua,moved:!1},qe.setPointerCapture&&qe.setPointerCapture(n.pointerId),ae.draw&&Z!=="look"&&Us()){qe.focus({preventScroll:!0}),ae.buildMode=Z;let t=pt.length,e=t&&(Me(Z)||Z==="river")?an(pt.at(-1)).project(Ze):null,i=e&&Math.hypot((e.x+1)*innerWidth/2-n.clientX,(1-e.y)*innerHeight/2-n.clientY)<28;bh(n),ae.line=(Me(Z)||Z==="river")&&pt.length>0&&(!t||pt.length===t&&i)&&!(jr(Z)&&pt.length>=2)}qe.style.cursor=ae.pan?"grabbing":"move"}};function G1(n){if(n.pointerType==="touch")return V1(n);if(!ae||ae.id!==n.pointerId)return;if(ae.buildMode){ae.line&&Z===ae.buildMode&&(fr=n);return}let t=n.clientX-ae.x,e=n.clientY-ae.y,i=ie/innerWidth;!ae.moved&&Math.hypot(t,e)<(ae.draw?5:1)||(ae.moved=!0,ae.x=n.clientX,ae.y=n.clientY,ae.pan?(Un.x-=i*(t*Math.cos(Oe)+e*Math.sin(Oe)/Math.sin(en)),Un.z-=i*(-t*Math.sin(Oe)+e*Math.cos(Oe)/Math.sin(en))):(Oe-=t*.008,en=Se.clamp(en+e*.006,.24,1.49)),si())}window.addEventListener("pointermove",G1);function fc(){ae=null,qe.style.cursor=ua?"grab":""}qe.onpointercancel=qe.onlostpointercapture=n=>{n.pointerType==="touch"?H1(n,!0):ae?.id===n.pointerId&&fc()};window.addEventListener("pointerup",n=>{if(n.pointerType==="touch")return H1(n,!1);if(!ae||ae.id!==n.pointerId)return;if(ae.buildMode){let e=ae.line&&Z===ae.buildMode&&Math.hypot(n.clientX-ae.x,n.clientY-ae.y)>=16;fc(),Fi(),e&&n.target===qe&&bh(n);return}G1(n);let t=ae.draw&&!ae.moved;fc(),t&&bh(n)});window.onresize=()=>{qh(),ni.setSize(innerWidth,innerHeight),si()};var Oi=null,Gi=!1,W1=k("landing"),Rc=k("difficulty"),Ss=k("progressMode"),dc,oc,sa,X1=n=>os+".level."+n;function q1(n){let t=fa(Ld);if(t?.difficulty===n)return t;let e=fa(X1(n));return e?.difficulty===n?e:null}var JS=n=>os+".undo."+n;function Y1(n){n===y.difficulty&&localStorage.setItem(JS(y.difficulty),ha());let t=fa(Ld);t&&t.difficulty!==y.difficulty&&t.difficulty!=="showcase"&&localStorage.setItem(X1(t.difficulty),JSON.stringify(t)),localStorage.setItem(Ld,ha())}function fa(n){try{let t=JSON.parse(localStorage.getItem(n));return t&&Xh(t)?t:null}catch{return null}}function Z1(){oc=fa(yp),Rc.value=y.difficulty,J1(),k("enterPark").disabled=!1}function J1(){let n=Rc.value;Ss.replaceChildren(),dc=n===y.difficulty&&!Is||n==="showcase"?null:q1(n);let t=n==="showcase"?oc:n===y.difficulty&&!Is?y:dc;t&&Ss.add(new Option("\u7B2C "+t.day+" \u65E5",n==="showcase"?"demo":t===y?"current":"previous")),sa=Is?fa(os+".manual"):null,sa?.difficulty===n&&Ss.add(new Option("\u624B\u52D5\u5B58\u6A94 \xB7 \u7B2C "+sa.day+" \u65E5","manual")),Ss.add(new Option(n==="showcase"?"\u5168\u65B0\u5C55\u793A":"\u65B0\u5712\u5340","new")),wp()}function wp(){let n=Rc.value,t=Ss.value,e={current:y,previous:dc,demo:oc,manual:sa}[t];k("enterPark").textContent=(n==="showcase"?e?"\u7E7C\u7E8C\u5C55\u793A":oc?"\u91CD\u8A2D\u5C55\u793A":"\u9032\u5165\u5C55\u793A":t==="new"?"\u5EFA\u7ACB\u65B0\u5712\u5340":"\u7E7C\u7E8C\u7D93\u71DF")+"\u3000\u25B6",k("slotHint").textContent=(t==="new"?n==="showcase"?oc?"\u5C07\u53D6\u4EE3\u5C55\u793A\u5B58\u6A94\u3002":"\u5C55\u793A\u9032\u5EA6\u7368\u7ACB\u5132\u5B58\u3002":"\u5F9E\u7B2C 1 \u65E5\u91CD\u65B0\u958B\u59CB\u3002":"")+((pt.length||vr?.draft.length)&&t!=="current"?" \u672A\u65BD\u5DE5\u8349\u7A3F\u5C07\u6E05\u9664\u3002":""),Is?k("slotHint").textContent="\u539F\u9032\u5EA6\u7570\u5E38\uFF0C\u5C07\u5148\u5099\u4EFD\u518D\u958B\u59CB\u3002\u53EF\u5207\u63DB\u96E3\u5EA6\u5C0B\u627E\u624B\u52D5\u5B58\u6A94\u3002":n===y.difficulty&&t==="new"&&(k("slotHint").textContent+="\u5C07\u53D6\u4EE3\u76EE\u524D\u7B2C "+y.day+" \u65E5\u7684\u9032\u5EA6\u3002")}Rc.onchange=J1;Ss.onchange=wp;k("enterPark").onclick=()=>{let n=Rc.value,t=Ss.value;if(n==="showcase")return US(t==="demo");if(t==="current")return wh();if(Ss.value){try{if(sc||localStorage.getItem(hc)!==(ui||null)||t==="previous"&&JSON.stringify(q1(n))!==JSON.stringify(dc)||t==="manual"&&JSON.stringify(fa(os+".manual"))!==JSON.stringify(sa))throw Error();Is?(ui&&localStorage.setItem(os+".damaged."+Date.now(),ui),Is=!1):Y1(n)}catch{k("slotHint").textContent="\u7121\u6CD5\u5099\u4EFD\u76EE\u524D\u9032\u5EA6\uFF0C\u8ACB\u78BA\u8A8D\u5132\u5B58\u6B0A\u9650\u6216\u91CD\u65B0\u8F09\u5165\u3002";return}t==="manual"?_r(sa):t==="previous"?_r(dc):_h(n),wh(),Nn()}};function wh(){if(Gi)return;Gi=!0,W1.hidden=!0,document.body.classList.remove("onCover");let n=window.parkAccount;Oi=n?.beginSession()||null,y.difficulty!=="showcase"&&n?.recordPlay(Oi),Pn=!0,ja=performance.now()}function $1(){Sc(!1),Tc(!1),Gi&&(Nn(),y.difficulty==="showcase"&&th&&(_r(th),th=null,Qt("\u5DF2\u8FD4\u56DE\u539F\u672C\u5712\u5340\u3002")),Oi=null,Gi=!1,qh(),ma(null),document.body.classList.add("onCover"),W1.hidden=!1,Z1())}function $S(n){if(y.difficulty==="showcase"||!Oi||Oi.u.uid!==window.parkAccount?.memberId())return;let t={ended:Date.now(),mode:Cc[y.difficulty][0],day:n.day,entries:n.daily.entries,meters:Math.round(gr*1e3),income:n.income,net:n.net,done:n.done,back:n.back,beds:n.daily.beds,reputation:n.reputation};window.parkAccount.finishSession(Oi,t).catch(()=>{}),Oi=window.parkAccount.beginSession()}var Gr=k("movieBox"),da=k("parkMovie");k("tryDemo").onclick=()=>{Gr.showModal(),ar.pause(),da.currentTime=0,da.play().catch(()=>{})};Gr.addEventListener("close",()=>{da.pause(),va()});Gr.addEventListener("click",n=>{if(n.target===Gr){let e=Gr.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&Gr.close()}let t=n.target.closest("[data-seconds]");t&&(da.currentTime=Number(t.dataset.seconds),da.play().catch(()=>{}))});da.addEventListener("error",()=>{k("movieError").hidden=!1});k("goHome").onclick=$1;k("preferences").onclick=()=>k("settings").showModal();k("quality").onchange=()=>{ni.setPixelRatio(Math.min(devicePixelRatio,Number(k("quality").value))),window.onresize()};var ar=k("parkMusic"),pc=k("musicOn"),mc=k("musicVolume"),K1="mountain.music.v1",Sh=!1;try{let n=JSON.parse(localStorage.getItem(K1));typeof n?.on=="boolean"&&(pc.checked=n.on),Number.isFinite(n?.volume)&&(mc.value=n.volume)}catch{}function va(){let n=Number(mc.value);if(ar.volume=n/100,k("volumeValue").textContent=n+"%",mc.disabled=!pc.checked,!(Sh&&pc.checked&&n>0&&!document.hidden&&!Gr.open)){ar.pause();return}ar.paused&&ar.play().catch(e=>{e.name==="NotAllowedError"?Sh=!1:e.name!=="AbortError"&&(k("musicError").hidden=!1)})}function KS(){try{localStorage.setItem(K1,JSON.stringify({on:pc.checked,volume:Number(mc.value)}))}catch{}va()}pc.onchange=mc.oninput=KS;ar.addEventListener("playing",()=>{k("musicError").hidden=!0});function j1(n){!n.isTrusted||Sh&&!ar.paused||(Sh=!0,va())}document.addEventListener("click",j1);document.addEventListener("keydown",j1);document.addEventListener("visibilitychange",va);window.addEventListener("pagehide",()=>ar.pause());window.addEventListener("pageshow",va);va();var sg;document.addEventListener("click",n=>{if(!k("soundFx").checked||!n.target.closest("button,input")||!window.AudioContext)return;sg??=new AudioContext;let t=sg,e=t.createOscillator(),i=t.createGain(),s=t.currentTime;e.frequency.value=650,i.gain.value=.038,i.gain.exponentialRampToValueAtTime(1e-4,s+.065),e.connect(i).connect(t.destination),e.start(),e.stop(s+.07)});function jS(){let{availWidth:n,availHeight:t,availLeft:e=0,availTop:i=0}=window.screen,s=Math.min(1024,n-16),r=Math.min(820,t-80),o=Math.round(Ie(window.screenX+(window.outerWidth-s)/2,e,e+n-s)),a=Math.round(Ie(window.screenY+(window.outerHeight-r)/2,i,i+t-r-70)),c=window.open("./guide.html","mountainGuide","popup=yes,resizable=yes,scrollbars=yes,width="+s+",height="+r+",left="+o+",top="+a);c?c.focus():alert("\u8ACB\u5141\u8A31\u958B\u555F\u5F48\u51FA\u5F0F\u8996\u7A97\uFF0C\u518D\u9EDE\u4E00\u6B21\u73A9\u6CD5\u8AAA\u660E\u3002")}k("playGuide").onclick=k("parkGuide").onclick=jS;for(let n of document.querySelectorAll("[data-dismiss]"))n.onclick=()=>n.closest("dialog").close();k("showStats").onclick=async()=>{k("playStats").showModal(),k("parkTotals").innerHTML=gn("\u76EE\u524D\u5712\u5340 \xB7 "+Cc[y.difficulty][0])+ti([["\u7D93\u71DF\u65E5\u6578",y.day],["\u6B65\u9053\u7E3D\u9577",gr.toFixed(2)+" km"],["\u8A2D\u65BD",y.works.filter(n=>oe(n.k)).length+" \u5EA7"],["\u53E3\u7891",Math.round(y.reputation??75)+" \u5206"]])+ce("\u53EF\u7528\u8CC7\u91D1",le(y.cash))+(y.lastReport?ce("\u4E0A\u6B21\u7D50\u7B97\u6DE8\u984D",le(y.lastReport.net)):""),k("totals").textContent="\u8B80\u53D6\u904A\u73A9\u6B21\u6578\u2026";try{let[n,t,e,i]=await window.parkAccount.playTotals();k("totals").innerHTML=gn(n+" \xB7 \u6BCF\u6B21\u9032\u5165\u7D93\u71DF\u8A08\u4E00\u6B21\uFF0C\u5C55\u793A\u9664\u5916")+[["\u6703\u54E1\u904A\u73A9",t],["\u8A2A\u5BA2\u904A\u73A9",e],["\u5408\u8A08\u904A\u73A9",i]].map(([s,r])=>ce(s,r.toLocaleString("zh-TW")+" \u6B21")).join("")}catch{k("totals").textContent="\u904A\u73A9\u6B21\u6578\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\u3002"}};k("account").onclick=()=>{window.parkAccount||alert("\u6703\u54E1\u670D\u52D9\u5C1A\u672A\u8F09\u5165\uFF0C\u53EF\u76F4\u63A5\u4EE5\u8A2A\u5BA2\u958B\u59CB\u7D93\u71DF\u3002")};window.addEventListener("identitychange",()=>{Oi&&Oi.u.uid!==window.parkAccount?.memberId()&&(Oi=null)});var ts={flowTime:{value:0},waveTime:{value:0},windPower:{value:0},rainPower:{value:0},showFlow:{value:!1},showWaves:{value:!1},detailFade:{value:1}};function QS(){let n=new ai({vertexColors:!0,side:Ge});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,ts),t.vertexShader=`attribute vec3 channel; varying vec3 route; varying vec2 waterXZ;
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
  `)},n}function tT(){let n=document.createElement("canvas");n.width=n.height=512;let t=n.getContext("2d"),e=149,i=()=>(e=e*16807%2147483647)/2147483647;for(let o=0;o<20;o++){let a=i()*512,c=i()*512;for(let h=0;h<9;h++){let l=a+i()*72-36,u=c+i()*26-13,f=12+i()*29;for(let d of[l-512,l,l+512])for(let g of[u-512,u,u+512]){if(d+f<0||g+f<0||d-f>512||g-f>512)continue;let x=t.createRadialGradient(d,g,0,d,g,f);x.addColorStop(0,"rgba(255,255,255,.62)"),x.addColorStop(.55,"rgba(255,255,255,.38)"),x.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=x,t.fillRect(d-f,g-f,2*f,2*f)}}}let s=new Ks(n);s.wrapS=s.wrapT=Po,s.repeat.set(12,12);let r=new Xe(new $s(288,288),new ai({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.rotation.x=-Math.PI/2,r.position.set(16,7,10),r.renderOrder=4,Ve.add(r),r}var Ud=tT(),eT=["flowOn","cloudOn","wavesOn"];function Q1(){ts.showFlow.value=k("flowOn").checked,ts.showWaves.value=k("wavesOn").checked,Ud.visible=k("cloudOn").checked,Pn=!0}for(let n of eT){let t=k(n);try{t.checked=localStorage.getItem("mountain."+n)!=="off"}catch{}t.onchange=()=>{try{localStorage.setItem("mountain."+n,t.checked?"on":"off")}catch{}Q1()}}Q1();k("weatherSettings").onclick=()=>k("settings").showModal();var $l=0,rg=0;function nT(n,t){let e=ts.showFlow.value,i=ts.showWaves.value,s=Ud.visible;if(!e&&!i&&!s||document.hidden)return;$l+=n;let r=ra()||k("quality").value==="0.8";if($l<1/(r?15:24)&&!Pn)return;let o=ii?0:Math.min(.18,$l);$l=0,rg+=o;let a=[.18,.48,.9,.12,.56][t]*(1+.21*Math.sin(rg*.58));if(ts.windPower.value=a,ts.rainPower.value=t===2?1:0,ts.detailFade.value=1-ue(ie,r?9:16,r?21:36),e&&(ts.flowTime.value+=o),i&&(ts.waveTime.value+=o*(.68+a*.62)),s){let c=Ud.material;c.map.offset.x=(c.map.offset.x-o*(.003+.009*a))%1,c.map.offset.y=(c.map.offset.y+o*.002)%1,c.opacity=[.18,.35,.42,.28,.39][t]*(.27+.73*ue(ie,3,25)),c.color.set([16775657,15332095,8492200,14083557,14937599][t]).multiplyScalar(.13+.87*Hr.sunlight.value)}o&&(Pn=!0)}var Th=k("wildlifeOn");try{Th.checked=localStorage.getItem("mountain.wildlife")!=="off"}catch{}var Yh=_0({scene:Ve,camera:Ze,lakes:cr,origin:Fe,seed:It.islands?173:83,small:()=>ra()||matchMedia("(pointer:coarse)").matches||k("quality").value==="0.8",inside:(n,t)=>ei(n,t)<Bi-.32,ground:(n,t)=>je(n,t,In.attributes.position),water:(n,t,e)=>je(n,t,Xr)<-e?je(n,t,xc):null,clearLand:(n,t)=>{if(dg(n,t)||y.garden.some(e=>st(e.p,[n,t])<.18))return!1;for(let e=Math.floor(n-.13);e<=Math.floor(n+.13);e++)for(let i=Math.floor(t-.13);i<=Math.floor(t+.13);i++)if(tc.get(e+","+i)?.some(s=>!s.hidden&&(s.kind==="broad"||s.kind==="fir")&&(s.x-n)**2+(s.z-t)**2<.017))return!1;return!0}});Th.onchange=()=>{try{localStorage.setItem("mountain.wildlife",Th.checked?"on":"off")}catch{}Pn=!0};window.onresize();FS();Z1();function iT(n){let t=ta();for(;!ii&&y.phase!=="build"&&n>1e-9;){let e=y.phase==="closing",i=e?12:ip(),s=y.hour<6?6:y.hour<18?18:24,r=Math.min(.025,n*i/9,e?1/0:s-y.hour);r1(r),n-=r*9/i}t!==ta()&&Bh()}var ja=performance.now(),og=0;ni.setAnimationLoop(n=>{if(!Gi){ja=n;return}let t=Math.min(.35,Math.max(0,(n-ja)/1e3));if(rS(n,Math.min(.5,Math.max(0,(n-ja)/1e3))),ja=n,iT(t),nT(t,Bg().weather),Yh.update(t,ie,Hr.sunlight.value,Th.checked,ii||document.hidden)&&(Pn=!0),y.phase!=="build"&&Ec(),y.phase!=="build"&&n-og>300&&(Rn(),og=n),fr){Pn=!0;let e=fr;fr=null,U1(e)}(Pn||y.phase!=="build"||ni.shadowMap.needsUpdate)&&(ni.render(Ve,Ze),Pn=!1)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
