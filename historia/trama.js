/* Portada IMAX. Usa three.js (MIT), GSAP (gsap.com/standard-license) y Motion (MIT). Se genera con tools/build-historia.mjs */
var dx=0,Zd=1,px=2;var Gu=0,Zr=1,mx=2,Go=3,Li=0,Bn=1,ai=2,Rs=0,Ho=1,$d=2,Kd=3,Jd=4,gx=5;var Ps=100,xx=101,_x=102,vx=103,yx=104,Mx=200,Sx=201,bx=202,wx=203,Qd=204,ep=205,Tx=206,Ax=207,Ex=208,Cx=209,Rx=210,Px=211,Ix=212,Dx=213,Lx=214,nu=0,iu=1,ru=2,Po=3,su=4,ou=5,au=6,cu=7,tp=0,Nx=1,Fx=2,Zi=0,np=1,ip=2,rp=3,sp=4,op=5,ap=6,cp=7;var lp=300,Mr=301,$r=302,hc=303,fc=304,lu=1e3,Hi=1001,uu=1002,Pt=1003,Hu=1004;var up=1005;var on=1006,Ox=1007;var $i=1008;var qn=1009,hp=1010,fp=1011,Wo=1012,Wu=1013,zn=1014,kn=1015,Si=1016,Xu=1017,qu=1018,Is=1020,dp=35902,pp=35899,mp=1021,gp=1022,ci=1023,Xi=1026,Ki=1027,ju=1028,Yu=1029,Sr=1030,Zu=1031;var $u=1033,dc=33776,pc=33777,mc=33778,gc=33779,Ku=35840,Ju=35841,Qu=35842,eh=35843,th=36196,nh=37492,ih=37496,rh=37488,sh=37489,xc=37490,oh=37491,ah=37808,ch=37809,lh=37810,uh=37811,hh=37812,fh=37813,dh=37814,ph=37815,mh=37816,gh=37817,xh=37818,_h=37819,vh=37820,yh=37821,Mh=36492,Sh=36494,bh=36495,wh=36283,Th=36284,_c=36285,Ah=36286;var Va=2300,hu=2301,eu=2302,Bd=2303,zd=2400,kd=2401,Vd=2402;var Ux=3200;var xp=0,Bx=1,Ni="",Fn="srgb",Ga="srgb-linear",Ha="linear",bt="srgb";var tu=7680;var zx=519,kx=512,Vx=513,Gx=514,vc=515,Hx=516,Wx=517,_p=518,vp=519,Xx=35044;var yp="300 es",Mi=2e3,Io=2001;function JM(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var QM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(QM.Float16Array=Float16Array);function eS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qx(){let n=Wa("canvas");return n.style.display="block",n}var Pg={},Do=null;function Mp(...n){let e="THREE."+n.shift();Do?Do("log",e,...n):console.log(e,...n)}function jx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=jx(n);let e="THREE."+n.shift();if(Do)Do("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=jx(n);let e="THREE."+n.shift();if(Do)Do("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wi(...n){let e=n.join(" ");e in Pg||(Pg[e]=!0,Qe(...n))}function Yx(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Zx={[nu]:nu,[ru]:au,[su]:su,[Po]:ou,[iu]:iu,[au]:ru,[cu]:cu,[ou]:Po},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hd=Math.PI/180,fu=180/Math.PI;function Xo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function tS(n,e){return(n%e+e)%e}function fd(n,e,t){return(1-t)*n+t*e}function Eh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nS(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Sp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function iS(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Sp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Cp=class Cp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cp.prototype.isVector2=!0;var we=Cp,ji=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],p=s[o+2],g=s[o+3];if(h!==g||c!==f||l!==d||u!==p){let m=c*f+l*d+u*p+h*g;m<0&&(f=-f,d=-d,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);_=Math.sin(_*y)/M,a=Math.sin(a*y)/M,c=c*_+f*a,l=l*_+d*a,u=u*_+p*a,h=h*_+g*a}else{c=c*_+f*a,l=l*_+d*a,u=u*_+p*a,h=h*_+g*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),f=c(i/2),d=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rp=class Rp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ig.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ig.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rp.prototype.isVector3=!0;var q=Rp,dd=new q,Ig=new ji,Pp=class Pp{constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],g=r[0],m=r[3],_=r[6],y=r[1],M=r[4],S=r[7],w=r[2],T=r[5],x=r[8];return s[0]=o*g+a*y+c*w,s[3]=o*m+a*M+c*T,s[6]=o*_+a*S+c*x,s[1]=l*g+u*y+h*w,s[4]=l*m+u*M+h*T,s[7]=l*_+u*S+h*x,s[2]=f*g+d*y+p*w,s[5]=f*m+d*M+p*T,s[8]=f*_+d*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,p=t*h+i*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(r*l-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=f*g,e[4]=(u*t-r*c)*g,e[5]=(r*s-a*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pd.makeScale(e,t)),this}rotate(e){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pd.makeRotation(-e)),this}translate(e,t){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pp.prototype.isMatrix3=!0;var nt=Pp,pd=new nt,Dg=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lg=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rS(){let n={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=mr(r.r),r.g=mr(r.g),r.b=mr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=Ro(r.r),r.g=Ro(r.g),r.b=Ro(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ni?Ha:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ga]:{primaries:e,whitePoint:i,transfer:Ha,toXYZ:Dg,fromXYZ:Lg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Dg,fromXYZ:Lg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}var dt=rS();function mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mo,du=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mo===void 0&&(mo=Wa("canvas")),mo.width=e.width,mo.height=e.height;let r=mo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=mo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=mr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sS=0,Lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sS++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(md(r[o].image)):s.push(md(r[o]))}else s=md(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function md(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?du.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var oS=0,gd=new q,Un=class n extends qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Hi,r=Hi,s=on,o=$i,a=ci,c=qn,l=n.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oS++}),this.uuid=Xo(),this.name="",this.source=new Lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lu:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case uu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lu:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case uu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=lp;Un.DEFAULT_ANISOTROPY=1;var Ip=class Ip{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],g=c[2],m=c[6],_=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,S=(d+1)/2,w=(_+1)/2,T=(u+f)/4,x=(h+g)/4,v=(p+m)/4;return M>S&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=x/i):S>w?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=v/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=x/s,r=v/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-g)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ip.prototype.isVector4=!0;var Ze=Ip,pu=class extends qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Un({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Lo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends pu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xa=class extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mu=class extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vu=class Vu{constructor(e,t,i,r,s,o,a,c,l,u,h,f,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,f,d,p,g,m)}set(e,t,i,r,s,o,a,c,l,u,h,f,d,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=r,_[1]=s,_[5]=o,_[9]=a,_[13]=c,_[2]=l,_[6]=u,_[10]=h,_[14]=f,_[3]=d,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/go.setFromMatrixColumn(e,0).length(),s=1/go.setFromMatrixColumn(e,1).length(),o=1/go.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,g=l*h;t[0]=f+g*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,g=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aS,e,cS)}lookAt(e,t,i){let r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ur.crossVectors(i,ni),Ur.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ur.crossVectors(i,ni)),Ur.normalize(),wl.crossVectors(ni,Ur),r[0]=Ur.x,r[4]=wl.x,r[8]=ni.x,r[1]=Ur.y,r[5]=wl.y,r[9]=ni.y,r[2]=Ur.z,r[6]=wl.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],g=i[6],m=i[10],_=i[14],y=i[3],M=i[7],S=i[11],w=i[15],T=r[0],x=r[4],v=r[8],b=r[12],E=r[1],N=r[5],L=r[9],D=r[13],I=r[2],k=r[6],Z=r[10],O=r[14],Y=r[3],j=r[7],ae=r[11],pe=r[15];return s[0]=o*T+a*E+c*I+l*Y,s[4]=o*x+a*N+c*k+l*j,s[8]=o*v+a*L+c*Z+l*ae,s[12]=o*b+a*D+c*O+l*pe,s[1]=u*T+h*E+f*I+d*Y,s[5]=u*x+h*N+f*k+d*j,s[9]=u*v+h*L+f*Z+d*ae,s[13]=u*b+h*D+f*O+d*pe,s[2]=p*T+g*E+m*I+_*Y,s[6]=p*x+g*N+m*k+_*j,s[10]=p*v+g*L+m*Z+_*ae,s[14]=p*b+g*D+m*O+_*pe,s[3]=y*T+M*E+S*I+w*Y,s[7]=y*x+M*N+S*k+w*j,s[11]=y*v+M*L+S*Z+w*ae,s[15]=y*b+M*D+S*O+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],g=e[7],m=e[11],_=e[15],y=c*d-l*f,M=a*d-l*h,S=a*f-c*h,w=o*d-l*u,T=o*f-c*u,x=o*h-a*u;return t*(g*y-m*M+_*S)-i*(p*y-m*w+_*T)+r*(p*M-g*w+_*x)-s*(p*S-g*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],g=e[13],m=e[14],_=e[15],y=t*a-i*o,M=t*c-r*o,S=t*l-s*o,w=i*c-r*a,T=i*l-s*a,x=r*l-s*c,v=u*g-h*p,b=u*m-f*p,E=u*_-d*p,N=h*m-f*g,L=h*_-d*g,D=f*_-d*m,I=y*D-M*L+S*N+w*E-T*b+x*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return e[0]=(a*D-c*L+l*N)*k,e[1]=(r*L-i*D-s*N)*k,e[2]=(g*x-m*T+_*w)*k,e[3]=(f*T-h*x-d*w)*k,e[4]=(c*E-o*D-l*b)*k,e[5]=(t*D-r*E+s*b)*k,e[6]=(m*S-p*x-_*M)*k,e[7]=(u*x-f*S+d*M)*k,e[8]=(o*L-a*E+l*v)*k,e[9]=(i*E-t*L-s*v)*k,e[10]=(p*T-g*S+_*y)*k,e[11]=(h*S-u*T-d*y)*k,e[12]=(a*b-o*N-c*v)*k,e[13]=(t*N-i*b+r*v)*k,e[14]=(g*M-p*w-m*y)*k,e[15]=(u*w-h*M+f*y)*k,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,p=s*h,g=o*u,m=o*h,_=a*h,y=c*l,M=c*u,S=c*h,w=i.x,T=i.y,x=i.z;return r[0]=(1-(g+_))*w,r[1]=(d+S)*w,r[2]=(p-M)*w,r[3]=0,r[4]=(d-S)*T,r[5]=(1-(f+_))*T,r[6]=(m+y)*T,r[7]=0,r[8]=(p+M)*x,r[9]=(m-y)*x,r[10]=(1-(f+g))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=go.set(r[0],r[1],r[2]).length(),a=go.set(r[4],r[5],r[6]).length(),c=go.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ci.copy(this);let l=1/o,u=1/a,h=1/c;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=h,Ci.elements[9]*=h,Ci.elements[10]*=h,t.setFromRotationMatrix(Ci),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Mi,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r),p,g;if(c)p=s/(o-s),g=o*s/(o-s);else if(a===Mi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Io)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Mi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r),p,g;if(c)p=1/(o-s),g=o/(o-s);else if(a===Mi)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===Io)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Vu.prototype.isMatrix4=!0;var wt=Vu,go=new q,Ci=new wt,aS=new q(0,0,0),cS=new q(1,1,1),Ur=new q,wl=new q,ni=new q,Ng=new wt,Fg=new ji,Vr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ng.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ng,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fg.setFromEuler(this),this.setFromQuaternion(Fg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vr.DEFAULT_ORDER="XYZ";var qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lS=0,Og=new q,xo=new ji,ur=new wt,Tl=new q,Da=new q,uS=new q,hS=new ji,Ug=new q(1,0,0),Bg=new q(0,1,0),zg=new q(0,0,1),kg={type:"added"},fS={type:"removed"},_o={type:"childadded",child:null},xd={type:"childremoved",child:null},_d=!0,vd=!0,xn=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Vr,i=new ji,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new nt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=_d,this.matrixWorldAutoUpdate=vd,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.multiply(xo),this}rotateOnWorldAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.premultiply(xo),this}rotateX(e){return this.rotateOnAxis(Ug,e)}rotateY(e){return this.rotateOnAxis(Bg,e)}rotateZ(e){return this.rotateOnAxis(zg,e)}translateOnAxis(e,t){return Og.copy(e).applyQuaternion(this.quaternion),this.position.add(Og.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ug,e)}translateY(e){return this.translateOnAxis(Bg,e)}translateZ(e){return this.translateOnAxis(zg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Tl.copy(e):Tl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(Da,Tl,this.up):ur.lookAt(Tl,Da,this.up),this.quaternion.setFromRotationMatrix(ur),r&&(ur.extractRotation(r.matrixWorld),xo.setFromRotationMatrix(ur),this.quaternion.premultiply(xo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kg),_o.child=e,this.dispatchEvent(_o),_o.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fS),xd.child=e,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kg),_o.child=e,this.dispatchEvent(_o),_o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,uS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,hS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_d}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_d=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vd=e}};xn.DEFAULT_UP=new q(0,1,0);var sn=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dS={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),_=this._getHandJoint(l,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dS)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$x={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function yd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ht=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=tS(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=yd(o,s,e+1/3),this.g=yd(o,s,e),this.b=yd(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Fn){function i(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let i=$x[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=Ro(e.r),this.g=Ro(e.g),this.b=Ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return dt.workingToColorSpace(Cn.copy(this),e),Math.round(ut(Cn.r*255,0,255))*65536+Math.round(ut(Cn.g*255,0,255))*256+Math.round(ut(Cn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Cn.copy(this),t);let i=Cn.r,r=Cn.g,s=Cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Fn){dt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,i=Cn.g,r=Cn.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Ms),Ri.s===0&&(Ri.h=Ms.h),Ms.s===0&&(Ms.h=Ri.h);let i=fd(Ri.h,Ms.h,t),r=fd(Ri.s,Ms.s,t),s=fd(Ri.l,Ms.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new ht;ht.NAMES=$x;var Gr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vr,this.environmentIntensity=1,this.environmentRotation=new Vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new q,hr=new q,Md=new q,fr=new q,vo=new q,yo=new q,Vg=new q,Sd=new q,bd=new q,wd=new q,Td=new Ze,Ad=new Ze,Ed=new Ze,ja=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pi.subVectors(e,t),r.cross(Pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pi.subVectors(r,t),hr.subVectors(i,t),Md.subVectors(e,t);let o=Pi.dot(Pi),a=Pi.dot(hr),c=Pi.dot(Md),l=hr.dot(hr),u=hr.dot(Md),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,fr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,fr.x),c.addScaledVector(o,fr.y),c.addScaledVector(a,fr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Td.setScalar(0),Ad.setScalar(0),Ed.setScalar(0),Td.fromBufferAttribute(e,t),Ad.fromBufferAttribute(e,i),Ed.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Td,s.x),o.addScaledVector(Ad,s.y),o.addScaledVector(Ed,s.z),o}static isFrontFacing(e,t,i,r){return Pi.subVectors(i,t),hr.subVectors(e,t),Pi.cross(hr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),Pi.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;vo.subVectors(r,i),yo.subVectors(s,i),Sd.subVectors(e,i);let c=vo.dot(Sd),l=yo.dot(Sd);if(c<=0&&l<=0)return t.copy(i);bd.subVectors(e,r);let u=vo.dot(bd),h=yo.dot(bd);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(vo,o);wd.subVectors(e,s);let d=vo.dot(wd),p=yo.dot(wd);if(p>=0&&d<=p)return t.copy(s);let g=d*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(yo,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Vg.subVectors(s,r),a=(h-u)/(h-u+(d-p)),t.copy(r).addScaledVector(Vg,a);let _=1/(m+g+f);return o=g*_,a=f*_,t.copy(i).addScaledVector(vo,o).addScaledVector(yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yi=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ii):Ii.fromBufferAttribute(s,o),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Al.copy(i.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(La),El.subVectors(this.max,La),Mo.subVectors(e.a,La),So.subVectors(e.b,La),bo.subVectors(e.c,La),!Cd(pS,Mo,So,bo,El)))return!1;Br.subVectors(So,Mo),zr.subVectors(bo,So),Ss.subVectors(Mo,bo);let t=[0,-Br.z,Br.y,0,-zr.z,zr.y,0,-Ss.z,Ss.y,Br.z,0,-Br.x,zr.z,0,-zr.x,Ss.z,0,-Ss.x,-Br.y,Br.x,0,-zr.y,zr.x,0,-Ss.y,Ss.x,0];return Cd(t,Mo,So,bo,El)?(Cl.crossVectors(Br,zr),t=[Cl.x,Cl.y,Cl.z],Cd(t,Mo,So,bo,El)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dr=[new q,new q,new q,new q,new q,new q,new q,new q],Ii=new q,Al=new Yi,Mo=new q,So=new q,bo=new q,Br=new q,zr=new q,Ss=new q,La=new q,El=new q,Cl=new q,bs=new q,pS=[1,0,0,0,1,0,0,0,1];function Cd(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){bs.fromArray(n,s);let a=r.x*Math.abs(bs.x)+r.y*Math.abs(bs.y)+r.z*Math.abs(bs.z),c=e.dot(bs),l=t.dot(bs),u=i.dot(bs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var rn=new q,Rl=new we,mS=0,Rt=class extends qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xx,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Sp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rl.fromBufferAttribute(this,t),Rl.applyMatrix3(e),this.setXY(t,Rl.x,Rl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nS(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):iS(e,this.array)}};var Ya=class extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Za=class extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var On=class extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},gS=new Yi,Na=new q,Rd=new q,xr=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Na,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(Rd)),this.expandByPoint(Na.copy(e.center).sub(Rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xS=0,yi=new wt,Pd=new xn,wo=new q,ii=new Yi,Fa=new Yi,Vi=new q,Pl=new q,Il=new q,Rn=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xS++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(JM(e)?Za:Ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return Pd.lookAt(e),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new On(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(Pl.addVectors(this.boundingBox.min,ii.min),Il.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Pl),this.boundingBox.expandByPoint(Il)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Fa.setFromBufferAttribute(a),this.morphTargetsRelative?(Pl.addVectors(ii.min,Fa.min),Il.addVectors(ii.max,Fa.max),ii.expandByPoint(Pl),ii.expandByPoint(Il)):(ii.expandByPoint(Fa.min),ii.expandByPoint(Fa.max))}ii.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Vi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Vi.fromBufferAttribute(a,l),c&&(wo.fromBufferAttribute(e,l),Vi.add(wo)),r=Math.max(r,i.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Rt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new q,c[b]=new q;let u=new q,h=new q,f=new q,d=new we,p=new we,g=new we,m=new q,_=new q;function y(b,E,N){l[b]=l[E]=l[N]=1,u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,N),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,N),h.sub(u),f.sub(u),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),_.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[b].add(m),a[E].add(m),a[N].add(m),c[b].add(_),c[E].add(_),c[N].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let b=0,E=M.length;b<E;++b){let N=M[b],L=N.start,D=N.count;for(let I=L,k=Math.min(e.count,L+D);I<k;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new q,w=new q,T=new q,x=new q;function v(b){T.fromBufferAttribute(r,b),x.copy(T);let E=a[b];S.copy(E),S.sub(T.multiplyScalar(T.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),w.crossVectors(x,E);let L=w.dot(c[b])<0?-1:1;o.setXYZW(b,S.x,S.y,S.z,L)}for(let b=0,E=i.count;b<E;++b)l[b]&&v(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new q,s=new q,o=new q,a=new q,c=new q,l=new q,u=new q,h=new q;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vi.fromBufferAttribute(e,t),Vi.normalize(),e.setXYZ(t,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let _=0;_<u;_++)f[p++]=l[d++]}return new Rt(f,u,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Id=new q,_S=new q,vS=new nt,Di=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Id.subVectors(i,t).cross(_S.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Id),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vS.getNormalMatrix(e),r=this.coplanarPoint(Id).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yS=0,Hr=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=Ho,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=ep,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tu,this.stencilZFail=tu,this.stencilZPass=tu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pr=new q,Dd=new q,Dl=new q,Ll=new q,$a=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Dd.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Ll.copy(this.origin).sub(Dd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Dl),a=Ll.dot(this.direction),c=-Ll.dot(Dl),l=Ll.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=s*u,h>=0)if(f>=-p)if(f<=p){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Dd).addScaledVector(Dl,f),d}intersectSphere(e,t){if(e.radius<0)return null;pr.subVectors(e.center,this.origin);let i=pr.dot(this.direction),r=pr.dot(pr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,_=i.x-o.x,y=i.y-o.y,M=i.z-o.z,S=Math.abs(c),w=Math.abs(l),T=Math.abs(u),x,v,b,E,N,L,D,I,k,Z,O,Y;if(S>=w&&S>=T?(b=c,L=h,k=p,Y=_,c>=0?(x=l,v=u,E=f,N=d,D=g,I=m,Z=y,O=M):(x=u,v=l,E=d,N=f,D=m,I=g,Z=M,O=y)):w>=T?(b=l,L=f,k=g,Y=y,l>=0?(x=u,v=c,E=d,N=h,D=m,I=p,Z=M,O=_):(x=c,v=u,E=h,N=d,D=p,I=m,Z=_,O=M)):(b=u,L=d,k=m,Y=M,u>=0?(x=c,v=l,E=h,N=f,D=p,I=g,Z=_,O=y):(x=l,v=c,E=f,N=h,D=g,I=p,Z=y,O=_)),b===0)return null;let j=x/b,ae=v/b,pe=1/b,Me=E-j*L,De=N-ae*L,J=D-j*k,ce=I-ae*k,ne=Z-j*Y,ue=O-ae*Y,ee=ne*ce-ue*J,he=Me*ue-De*ne,Ge=J*De-ce*Me;if(r){if(ee<0||he<0||Ge<0)return null}else if((ee<0||he<0||Ge<0)&&(ee>0||he>0||Ge>0))return null;let fe=ee+he+Ge;if(fe===0)return null;let Be=pe*(ee*L+he*k+Ge*Y);return(fe>0?Be<0:Be>0)?null:this.at(Be/fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gu=class extends Hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.combine=tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gg=new wt,ws=new $a,Nl=new xr,Hg=new q,Fl=new q,Ol=new q,Ul=new q,Wg=new q,Xg=new q,qg=new q,Bl=new we,zl=new we,kl=new we,Ld=new Ze,Vl=new Ze,jg=new q,Gl=new q,Nt=class extends xn{constructor(e=new Rn,t=new gu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Vl.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(Ld.fromBufferAttribute(o[l],t),a?Vl.addScaledVector(Ld,h):Vl.addScaledVector(Ld.sub(i),h))}i.add(Vl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),ws.copy(e.ray).recast(e.near),!(Nl.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Nl,Hg)===null||ws.origin.distanceToSquared(Hg)>(e.far-e.near)**2))&&(Gg.copy(s).invert(),ws.copy(e.ray).applyMatrix4(Gg),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=M;S<w;S+=3){let T=a.getX(S),x=a.getX(S+1),v=a.getX(S+2);r=Hl(this,_,e,i,l,u,h,T,x,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let y=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);r=Hl(this,o,e,i,l,u,h,y,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=M;S<w;S+=3){let T=S,x=S+1,v=S+2;r=Hl(this,_,e,i,l,u,h,T,x,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let y=m,M=m+1,S=m+2;r=Hl(this,o,e,i,l,u,h,y,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function MS(n,e,t,i,r,s,o,a){let c;if(e.side===Bn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Li,a),c===null)return null;Gl.copy(a),Gl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Gl);return l<t.near||l>t.far?null:{distance:l,point:Gl.clone(),object:n}}function Hl(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,Fl),n.getVertexAttribute("position",c,Ol),n.getVertexAttribute("position",l,Ul);let u=MS(n,e,t,i,Fl,Ol,Ul,jg);if(u){let h=new q;ja.getBarycoord(jg,Fl,Ol,Ul,h),r&&(n.getVertexAttribute("uv",a,Bl),n.getVertexAttribute("uv",c,zl),n.getVertexAttribute("uv",l,kl),u.uv=new we().addScaledVector(Bl,h.x).addScaledVector(zl,h.y).addScaledVector(kl,h.z)),s&&(n.getVertexAttribute("uv1",a,Bl),n.getVertexAttribute("uv1",c,zl),n.getVertexAttribute("uv1",l,kl),u.uv1=new we().addScaledVector(Bl,h.x).addScaledVector(zl,h.y).addScaledVector(kl,h.z)),o&&(n.getVertexAttribute("normal",a,Wg),n.getVertexAttribute("normal",c,Xg),n.getVertexAttribute("normal",l,qg),u.normal=new q().addScaledVector(Wg,h.x).addScaledVector(Xg,h.y).addScaledVector(qg,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};ja.getNormal(Fl,Ol,Ul,f.normal),u.face=f,u.barycoord=h}return u}var _r=class extends Un{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Pt,u=Pt,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Rt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},To=new wt,Yg=new wt,Wl=[],Zg=new Yi,SS=new wt,Oa=new Nt,Ua=new xr,Wr=class extends Nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,SS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,To),Zg.copy(e.boundingBox).applyMatrix4(To),this.boundingBox.union(Zg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,To),Ua.copy(e.boundingSphere).applyMatrix4(To),this.boundingSphere.union(Ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),e.ray.intersectsSphere(Ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,To),Yg.multiplyMatrices(i,To),Oa.matrixWorld=Yg,Oa.raycast(e,Wl);for(let o=0,a=Wl.length;o<a;o++){let c=Wl[o];c.instanceId=s,c.object=this,t.push(c)}Wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(r*this.count),r,this.count,ju,kn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new xr,bS=new we(.5,.5),Xl=new q,Xr=class{constructor(e=new Di,t=new Di,i=new Di,r=new Di,s=new Di,o=new Di){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],d=s[7],p=s[8],g=s[9],m=s[10],_=s[11],y=s[12],M=s[13],S=s[14],w=s[15];if(r[0].setComponents(l-o,d-u,_-p,w-y).normalize(),r[1].setComponents(l+o,d+u,_+p,w+y).normalize(),r[2].setComponents(l+a,d+h,_+g,w+M).normalize(),r[3].setComponents(l-a,d-h,_-g,w-M).normalize(),i)r[4].setComponents(c,f,m,S).normalize(),r[5].setComponents(l-c,d-f,_-m,w-S).normalize();else if(r[4].setComponents(l-c,d-f,_-m,w-S).normalize(),t===Mi)r[5].setComponents(l+c,d+f,_+m,w+S).normalize();else if(t===Io)r[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=bS.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Xl.x=r.normal.x>0?e.max.x:e.min.x,Xl.y=r.normal.y>0?e.max.y:e.min.y,Xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$g=new wt,xu=class n{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];$g.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Xr),i[r].setFromProjectionMatrix($g,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Xr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var _u=class extends Hr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kg=new wt,Gd=new $a,ql=new xr,jl=new q,Ka=class extends xn{constructor(e=new Rn,t=new _u){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(r),ql.radius+=s,e.ray.intersectsSphere(ql)===!1)return;Kg.copy(r).invert(),Gd.copy(e.ray).applyMatrix4(Kg);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,g=d;p<g;p++){let m=l.getX(p);jl.fromBufferAttribute(h,m),Jg(jl,m,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,g=d;p<g;p++)jl.fromBufferAttribute(h,p),Jg(jl,p,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Jg(n,e,t,i,r,s,o){let a=Gd.distanceSqToPoint(n);if(a<t){let c=new q;Gd.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ja=class extends Un{constructor(e=[],t=Mr,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fo=class extends Un{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends Un{constructor(e,t,i=zn,r,s,o,a=Pt,c=Pt,l,u=Xi,h=1){if(u!==Xi&&u!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qa=class extends ri{constructor(e,t=zn,i=Mr,r,s,o=Pt,a=Pt,c,l=Xi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ec=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oo=class n extends Rn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new On(l,3)),this.setAttribute("normal",new On(u,3)),this.setAttribute("uv",new On(h,2));function p(g,m,_,y,M,S,w,T,x,v,b){let E=S/x,N=w/v,L=S/2,D=w/2,I=T/2,k=x+1,Z=v+1,O=0,Y=0,j=new q;for(let ae=0;ae<Z;ae++){let pe=ae*N-D;for(let Me=0;Me<k;Me++){let De=Me*E-L;j[g]=De*y,j[m]=pe*M,j[_]=I,l.push(j.x,j.y,j.z),j[g]=0,j[m]=0,j[_]=T>0?1:-1,u.push(j.x,j.y,j.z),h.push(Me/x),h.push(1-ae/v),O+=1}}for(let ae=0;ae<v;ae++)for(let pe=0;pe<x;pe++){let Me=f+pe+k*ae,De=f+pe+k*(ae+1),J=f+(pe+1)+k*(ae+1),ce=f+(pe+1)+k*ae;c.push(Me,De,ce),c.push(De,J,ce),Y+=6}a.addGroup(d,Y,b),d+=Y,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new we:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,r=[],s=[],o=[],a=new q,c=new wt;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new q)}s[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ut(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ut(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Uo=class extends si{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new we){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vu=class extends Uo{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bp(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Qg=new q,ex=new q,Nd=new bp,Fd=new bp,Od=new bp,yu=class extends si{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new q){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(ex.subVectors(r[0],r[1]).add(r[0]),l=ex);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Qg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Qg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Nd.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,g,m),Fd.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,g,m),Od.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(Nd.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Fd.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Od.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Nd.calc(c),Fd.calc(c),Od.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tx(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function wS(n,e){let t=1-n;return t*t*e}function TS(n,e){return 2*(1-n)*n*e}function AS(n,e){return n*n*e}function za(n,e,t,i){return wS(n,e)+TS(n,t)+AS(n,i)}function ES(n,e){let t=1-n;return t*t*t*e}function CS(n,e){let t=1-n;return 3*t*t*n*e}function RS(n,e){return 3*(1-n)*n*n*e}function PS(n,e){return n*n*n*e}function ka(n,e,t,i,r){return ES(n,e)+CS(n,t)+RS(n,i)+PS(n,r)}var tc=class extends si{constructor(e=new we,t=new we,i=new we,r=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new we){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ka(e,r.x,s.x,o.x,a.x),ka(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mu=class extends si{constructor(e=new q,t=new q,i=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ka(e,r.x,s.x,o.x,a.x),ka(e,r.y,s.y,o.y,a.y),ka(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends si{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends si{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends si{constructor(e=new we,t=new we,i=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new we){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(za(e,r.x,s.x,o.x),za(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends si{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(za(e,r.x,s.x,o.x),za(e,r.y,s.y,o.y),za(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(tx(a,c.x,l.x,u.x,h.x),tx(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new we().fromArray(r))}return this}},nx=Object.freeze({__proto__:null,ArcCurve:vu,CatmullRomCurve3:yu,CubicBezierCurve:tc,CubicBezierCurve3:Mu,EllipseCurve:Uo,LineCurve:nc,LineCurve3:Su,QuadraticBezierCurve:ic,QuadraticBezierCurve3:bu,SplineCurve:rc}),wu=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nx[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new nx[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},As=class extends wu{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new nc(this.currentPoint.clone(),new we(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new ic(this.currentPoint.clone(),new we(e,t),new we(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new tc(this.currentPoint.clone(),new we(e,t),new we(i,r),new we(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new rc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Uo(e,t,i,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bo=class extends As{constructor(e){super(e),this.uuid=Xo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new As().fromJSON(r))}return this}};function IS(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Kx(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=OS(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,h=c;for(let f=t;f<r;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return sc(s,o,t,a,c,l,0),o}function Kx(n,e,t,i,r){let s;if(r===jS(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=ix(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=ix(o/i|0,n[o],n[o+1],s);return s&&zo(s,s.next)&&(ac(s),s=s.next),s}function Es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zo(t,t.next)||Xt(t.prev,t,t.next)===0)){if(ac(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sc(n,e,t,i,r,s,o){if(!n)return;!o&&s&&VS(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?LS(n,i,r,s):DS(n)){e.push(c.i,n.i,l.i),ac(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=NS(Es(n),e),sc(n,e,t,i,r,s,2)):o===2&&FS(n,e,t,i,r,s):sc(Es(n),e,t,i,r,s,1);break}}}function DS(n){let e=n.prev,t=n,i=n.next;if(Xt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Ba(r,a,s,c,o,l,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function LS(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Xt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),g=Math.max(a,c,l),m=Math.max(u,h,f),_=Hd(d,p,e,t,i),y=Hd(g,m,e,t,i),M=n.prevZ,S=n.nextZ;for(;M&&M.z>=_&&S&&S.z<=y;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&Ba(a,u,c,h,l,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=g&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&Ba(a,u,c,h,l,f,S.x,S.y)&&Xt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=_;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&Ba(a,u,c,h,l,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=g&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&Ba(a,u,c,h,l,f,S.x,S.y)&&Xt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function NS(n,e){let t=n;do{let i=t.prev,r=t.next.next;!zo(i,r)&&Qx(i,t,t.next,r)&&oc(i,r)&&oc(r,i)&&(e.push(i.i,t.i,r.i),ac(t),ac(t.next),t=n=r),t=t.next}while(t!==n);return Es(t)}function FS(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&WS(o,a)){let c=e_(o,a);o=Es(o,o.next),c=Es(c,c.next),sc(o,e,t,i,r,s,0),sc(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function OS(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Kx(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(HS(l))}r.sort(US);for(let s=0;s<r.length;s++)t=BS(r[s],t);return t}function US(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function BS(n,e){let t=zS(n,e);if(!t)return e;let i=e_(t,n);return Es(i,i.next),Es(t,t.next)}function zS(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(zo(n,t))return t;do{if(zo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Jx(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);oc(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&kS(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function kS(n,e){return Xt(n.prev,n,e.prev)<0&&Xt(e.next,n,n.next)<0}function VS(n,e,t,i){let r=n;do r.z===0&&(r.z=Hd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,GS(r)}function GS(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Hd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function HS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Jx(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ba(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Jx(n,e,t,i,r,s,o,a)}function WS(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!XS(n,e)&&(oc(n,e)&&oc(e,n)&&qS(n,e)&&(Xt(n.prev,n,e.prev)||Xt(n,e.prev,e))||zo(n,e)&&Xt(n.prev,n,n.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function zo(n,e){return n.x===e.x&&n.y===e.y}function Qx(n,e,t,i){let r=Zl(Xt(n,e,t)),s=Zl(Xt(n,e,i)),o=Zl(Xt(t,i,n)),a=Zl(Xt(t,i,e));return!!(r!==s&&o!==a||r===0&&Yl(n,t,e)||s===0&&Yl(n,i,e)||o===0&&Yl(t,n,i)||a===0&&Yl(t,e,i))}function Yl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Zl(n){return n>0?1:n<0?-1:0}function XS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function oc(n,e){return Xt(n.prev,n,n.next)<0?Xt(n,e,n.next)>=0&&Xt(n,n.prev,e)>=0:Xt(n,e,n.prev)<0||Xt(n,n.next,e)<0}function qS(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function e_(n,e){let t=Wd(n.i,n.x,n.y),i=Wd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function ix(n,e,t,i){let r=Wd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ac(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jS(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Xd=class{static triangulate(e,t,i=2){return IS(e,t,i)}},gr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];rx(e),sx(i,e);let o=e.length;t.forEach(rx);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,sx(i,t[c]);let a=Xd.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function rx(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function sx(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var yr=class n extends Rn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],g=[],m=[];for(let _=0;_<u;_++){let y=_*f-o;for(let M=0;M<l;M++){let S=M*h-s;p.push(S,-y,0),g.push(0,0,1),m.push(M/a),m.push(1-_/c)}}for(let _=0;_<c;_++)for(let y=0;y<a;y++){let M=y+l*_,S=y+l*(_+1),w=y+1+l*(_+1),T=y+1+l*_;d.push(M,S,T),d.push(S,w,T)}this.setIndex(d),this.setAttribute("position",new On(p,3)),this.setAttribute("normal",new On(g,3)),this.setAttribute("uv",new On(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var cc=class n extends Rn{constructor(e=new Bo([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new On(r,3)),this.setAttribute("normal",new On(s,3)),this.setAttribute("uv",new On(o,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;gr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,_=p.length;m<_;m++){let y=p[m];gr.isClockWise(y)===!0&&(p[m]=y.reverse())}let g=gr.triangulateShape(d,p);for(let m=0,_=p.length;m<_;m++){let y=p[m];d=d.concat(y)}for(let m=0,_=d.length;m<_;m++){let y=d[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,_=g.length;m<_;m++){let y=g[m],M=y[0]+h,S=y[1]+h,w=y[2]+h;i.push(M,S,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return YS(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function YS(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}function Ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(ox(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(ox(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Pn(n){let e={};for(let t=0;t<n.length;t++){let i=Ds(n[t]);for(let r in i)e[r]=i[r]}return e}function ox(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ZS(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Ch={clone:Ds,merge:Pn},$S=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,KS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$S,this.fragmentShader=KS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=ZS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ht().setHex(r.value);break;case"v2":this.uniforms[i].value=new we().fromArray(r.value);break;case"v3":this.uniforms[i].value=new q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tu=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Au=class extends Hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eu=class extends Hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ao(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $l(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var qr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cu=class extends qr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zd,endingEnd:zd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case kd:s=e,a=2*t-i;break;case Vd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case kd:o=e,c=2*i-t;break;case Vd:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),g=p*p,m=g*p,_=-f*m+2*f*g-f*p,y=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*g+.5*p,S=d*m-d*g;for(let w=0;w!==a;++w)s[w]=_*o[u+w]+y*o[l+w]+M*o[c+w]+S*o[h+w];return s}},Ru=class extends qr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Pu=class extends qr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Iu=class extends qr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(r-t),g=1-p;for(let m=0;m!==a;++m)s[m]=o[l+m]*g+o[c+m]*p;return s}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let g=o[l+p],m=o[c+p],_=d*f+p*2,y=h[_],M=h[_+1],S=e*f+p*2,w=u[S],T=u[S+1],x=QS(i,t,y,w,r);s[p]=t_(x,g,M,T,m)}return s}};function t_(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function JS(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function QS(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=t_(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=JS(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var oi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),$l(e.settings)&&(i.settings={inTangents:Ao(e.settings.inTangents,Array),outTangents:Ao(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Iu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case hu:t=this.InterpolantFactoryMethodLinear;break;case eu:t=this.InterpolantFactoryMethodSmooth;break;case Bd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return hu;case this.InterpolantFactoryMethodSmooth:return eu;case this.InterpolantFactoryMethodBezier:return Bd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;$l(this.settings)&&(ax(this.settings.inTangents,e),ax(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;$l(this.settings)&&(cx(this.settings.inTangents,e),cx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&eS(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===eu,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let g=t[h+p];if(g!==t[f+p]||g!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,$l(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ax(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function cx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=hu;var jr=class extends oi{constructor(e,t,i){super(e,t,i)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Va;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Du=class extends oi{constructor(e,t,i,r){super(e,t,i,r)}};Du.prototype.ValueTypeName="color";var Lu=class extends oi{constructor(e,t,i,r){super(e,t,i,r)}};Lu.prototype.ValueTypeName="number";var Nu=class extends qr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)ji.slerpFlat(s,0,o,l-a,o,l,c);return s}},lc=class extends oi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Nu(this.times,this.values,this.getValueSize(),e)}};lc.prototype.ValueTypeName="quaternion";lc.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends oi{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Va;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends oi{constructor(e,t,i,r){super(e,t,i,r)}};Fu.prototype.ValueTypeName="vector";var Ou=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},n_=new Ou,Uu=class{constructor(e){this.manager=e!==void 0?e:n_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Uu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bu=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ud=new wt,lx=new q,ux=new q,zu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lx.setFromMatrixPosition(e.matrixWorld),t.position.copy(lx),ux.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ux),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ud.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ud,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Io||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kl=new q,Jl=new ji,Gi=new q,uc=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,Jl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Jl,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Kl,Jl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Jl,Gi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},kr=new q,hx=new we,fx=new we,vn=class extends uc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fu*2*Math.atan(Math.tan(hd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,hx,fx),t.subVectors(fx,hx)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hd*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cs=class extends uc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qd=class extends zu{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends Bu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new qd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Eo=-90,Co=1,Vo=class extends xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(Eo,Co,e,t);r.layers=this.layers,this.add(r);let s=new vn(Eo,Co,e,t);s.layers=this.layers,this.add(s);let o=new vn(Eo,Co,e,t);o.layers=this.layers,this.add(o);let a=new vn(Eo,Co,e,t);a.layers=this.layers,this.add(a);let c=new vn(Eo,Co,e,t);c.layers=this.layers,this.add(c);let l=new vn(Eo,Co,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ku=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tp="\\[\\]\\.:\\/",eb=new RegExp("["+Tp+"]","g"),Ap="[^"+Tp+"]",tb="[^"+Tp.replace("\\.","")+"]",nb=/((?:WC+[\/:])*)/.source.replace("WC",Ap),ib=/(WCOD+)?/.source.replace("WCOD",tb),rb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ap),sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ap),ob=new RegExp("^"+nb+ib+rb+sb+"$"),ab=["material","materials","bones","map"],Ql=["__proto__","constructor","prototype"],jd=class{constructor(e,t,i){let r=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eb,"")}static parseTrackName(e){let t=ob.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ab.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ql.includes(i)||Ql.includes(t.objectIndex)||Ql.includes(r)||Ql.includes(s)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=jd;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PP=new Float32Array(1);var Dp=class Dp{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Dp.prototype.isMatrix2=!0;var Yd=Dp;function Ep(n,e,t,i){let r=cb(i);switch(t){case mp:return n*e;case ju:return n*e/r.components*r.byteLength;case Yu:return n*e/r.components*r.byteLength;case Sr:return n*e*2/r.components*r.byteLength;case Zu:return n*e*2/r.components*r.byteLength;case gp:return n*e*3/r.components*r.byteLength;case ci:return n*e*4/r.components*r.byteLength;case $u:return n*e*4/r.components*r.byteLength;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ju:case eh:return Math.max(n,16)*Math.max(e,8)/4;case Ku:case Qu:return Math.max(n,8)*Math.max(e,8)/2;case th:case nh:case rh:case sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ih:case xc:case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mh:case Sh:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wh:case Th:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _c:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cb(n){switch(n){case qn:case hp:return{byteLength:1,components:1};case Wo:case fp:case Si:return{byteLength:2,components:1};case Xu:case qu:return{byteLength:2,components:4};case zn:case Wu:case kn:return{byteLength:4,components:1};case dp:case pp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function w_(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ub(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(r);let d=0;for(let p=1;p<f.length;p++){let g=f[d],m=f[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let m=f[p];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var hb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fb=`#ifdef USE_ALPHAHASH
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
#endif`,db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,_b=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vb=`#ifdef USE_BATCHING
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
#endif`,yb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wb=`#ifdef USE_IRIDESCENCE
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
#endif`,Tb=`#ifdef USE_BUMPMAP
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Fb=`vec3 transformedNormal = objectNormal;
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
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ub=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$b=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ew=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,nw=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,iw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ow=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,cw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lw=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,uw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_w=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yw=`#if defined( USE_POINTS_UV )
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
#endif`,Mw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ww=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Aw=`#ifdef USE_MORPHTARGETS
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
#endif`,Ew=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lw=`#ifdef USE_NORMALMAP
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
#endif`,Nw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ow=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ww=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Yw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Zw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,$w=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kw=`#ifdef USE_SKINNING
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
#endif`,Jw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qw=`#ifdef USE_SKINNING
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
#endif`,eT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rT=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sT=`#ifdef USE_TRANSMISSION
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
#endif`,oT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,aT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,cT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,lT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hT=`uniform sampler2D t2D;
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
}`,fT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gT=`#include <common>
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
}`,xT=`#if DEPTH_PACKING == 3200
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
}`,_T=`#define DISTANCE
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
}`,vT=`#define DISTANCE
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
void main() {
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
}`,yT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ST=`uniform float scale;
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
}`,bT=`uniform vec3 diffuse;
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
}`,wT=`#include <common>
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
}`,TT=`uniform vec3 diffuse;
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
}`,AT=`#define LAMBERT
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
}`,ET=`#define LAMBERT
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
}`,CT=`#define MATCAP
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
}`,RT=`#define MATCAP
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
}`,PT=`#define NORMAL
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
}`,IT=`#define NORMAL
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
}`,DT=`#define PHONG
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
}`,LT=`#define PHONG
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
}`,NT=`#define STANDARD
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
}`,FT=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,OT=`#define TOON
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
}`,UT=`#define TOON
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
}`,BT=`uniform float size;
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
}`,zT=`uniform vec3 diffuse;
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
}`,kT=`#include <common>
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
}`,VT=`uniform vec3 color;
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
}`,GT=`uniform float rotation;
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
}`,HT=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:hb,alphahash_pars_fragment:fb,alphamap_fragment:db,alphamap_pars_fragment:pb,alphatest_fragment:mb,alphatest_pars_fragment:gb,aomap_fragment:xb,aomap_pars_fragment:_b,batching_pars_vertex:vb,batching_vertex:yb,begin_vertex:Mb,beginnormal_vertex:Sb,bsdfs:bb,iridescence_fragment:wb,bumpmap_pars_fragment:Tb,clipping_planes_fragment:Ab,clipping_planes_pars_fragment:Eb,clipping_planes_pars_vertex:Cb,clipping_planes_vertex:Rb,color_fragment:Pb,color_pars_fragment:Ib,color_pars_vertex:Db,color_vertex:Lb,common:Nb,defaultnormal_vertex:Fb,displacementmap_pars_vertex:Ob,displacementmap_vertex:Ub,emissivemap_fragment:Bb,emissivemap_pars_fragment:zb,colorspace_fragment:kb,colorspace_pars_fragment:Vb,envmap_fragment:Gb,envmap_common_pars_fragment:Hb,envmap_pars_fragment:Wb,envmap_pars_vertex:Xb,envmap_physical_pars_fragment:nw,envmap_vertex:qb,fog_vertex:jb,fog_pars_vertex:Yb,fog_fragment:Zb,fog_pars_fragment:$b,gradientmap_pars_fragment:Kb,lightmap_pars_fragment:Jb,lights_lambert_fragment:Qb,lights_lambert_pars_fragment:ew,lights_pars_begin:tw,lights_toon_fragment:iw,lights_toon_pars_fragment:rw,lights_phong_fragment:sw,lights_phong_pars_fragment:ow,lights_physical_fragment:aw,lights_physical_pars_fragment:cw,lights_fragment_begin:lw,lights_fragment_maps:uw,lights_fragment_end:hw,lightprobes_pars_fragment:fw,logdepthbuf_fragment:dw,logdepthbuf_pars_fragment:pw,logdepthbuf_pars_vertex:mw,logdepthbuf_vertex:gw,map_fragment:xw,map_pars_fragment:_w,map_particle_fragment:vw,map_particle_pars_fragment:yw,metalnessmap_fragment:Mw,metalnessmap_pars_fragment:Sw,morphinstance_vertex:bw,morphcolor_vertex:ww,morphnormal_vertex:Tw,morphtarget_pars_vertex:Aw,morphtarget_vertex:Ew,normal_fragment_begin:Cw,normal_fragment_maps:Rw,normal_pars_fragment:Pw,normal_pars_vertex:Iw,normal_vertex:Dw,normalmap_pars_fragment:Lw,clearcoat_normal_fragment_begin:Nw,clearcoat_normal_fragment_maps:Fw,clearcoat_pars_fragment:Ow,iridescence_pars_fragment:Uw,opaque_fragment:Bw,packing:zw,premultiplied_alpha_fragment:kw,project_vertex:Vw,dithering_fragment:Gw,dithering_pars_fragment:Hw,roughnessmap_fragment:Ww,roughnessmap_pars_fragment:Xw,shadowmap_pars_fragment:qw,shadowmap_pars_vertex:jw,shadowmap_vertex:Yw,shadowmask_pars_fragment:Zw,skinbase_vertex:$w,skinning_pars_vertex:Kw,skinning_vertex:Jw,skinnormal_vertex:Qw,specularmap_fragment:eT,specularmap_pars_fragment:tT,tonemapping_fragment:nT,tonemapping_pars_fragment:iT,transmission_fragment:rT,transmission_pars_fragment:sT,uv_pars_fragment:oT,uv_pars_vertex:aT,uv_vertex:cT,worldpos_vertex:lT,background_vert:uT,background_frag:hT,backgroundCube_vert:fT,backgroundCube_frag:dT,cube_vert:pT,cube_frag:mT,depth_vert:gT,depth_frag:xT,distance_vert:_T,distance_frag:vT,equirect_vert:yT,equirect_frag:MT,linedashed_vert:ST,linedashed_frag:bT,meshbasic_vert:wT,meshbasic_frag:TT,meshlambert_vert:AT,meshlambert_frag:ET,meshmatcap_vert:CT,meshmatcap_frag:RT,meshnormal_vert:PT,meshnormal_frag:IT,meshphong_vert:DT,meshphong_frag:LT,meshphysical_vert:NT,meshphysical_frag:FT,meshtoon_vert:OT,meshtoon_frag:UT,points_vert:BT,points_frag:zT,shadow_vert:kT,shadow_frag:VT,sprite_vert:GT,sprite_frag:HT},Sc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ja(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oo(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Rs});s.uniforms.tEquirect.value=t;let o=new Nt(r,s),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=on),new Vo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ih=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new Nt(new Oo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Mr||e.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i_(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dh(n,e,t){return new Sc(n,{minFilter:$i,generateMipmaps:e,type:Si,colorSpace:Ga,depthBuffer:t})}function jo(n,e,t){return new Kt({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Bn,blending:Rs,depthTest:!1,depthWrite:!1})}function i_(n){return jo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function r_(n){return jo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var WT=256,s_=256,XT=512,Fp=class{constructor(e){this._cubeMapGenerator=new Ih(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Eh(6/s),16),WT),a=Math.min(2*o,s_),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Dh(o,!1,!1),i.texture.minFilter=on);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qT());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Mr||e.mapping===$r?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Eh(r),s_),XT);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function qT(){return jo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Re={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Qi={basic:{uniforms:Pn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Pn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Pn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Pn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Pn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ht(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Pn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Pn([Re.points,Re.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Pn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Pn([Re.common,Re.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Pn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Pn([Re.sprite,Re.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Pn([Re.common,Re.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Pn([Re.lights,Re.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Qi.physical={uniforms:Pn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Rh={r:0,b:0,g:0},jT=new wt,T_=new nt;T_.set(-1,0,0,0,1,0,0,0,1);function YT(n,e,t,i,r,s){let o=new ht(0),a=r===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,p=null;function g(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Mr||x===$r||x===hc||x===fc)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(w):T=e.get(T)}return T}function m(w){let T=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let v=w.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==v){let b=T.image;if(!(b&&(T.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;p===null&&(p=new Fp(n)),x.renderTarget=p.fromTexture(T,v,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function _(w){let T=!1,x=g(w);x===null?M(o,a):x&&x.isColor&&(M(x,1),T=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,T){let x=g(T);x&&x.isCubeTexture?(l===void 0&&(l=new Nt(new Oo(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Ds(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jT.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(T_),l.material.toneMapped=dt.getTransfer(x.colorSpace)!==bt,(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Nt(new yr(2,2),new Kt({name:"BackgroundMaterial",uniforms:Ds(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=dt.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function M(w,T){w.getRGB(Rh,wp(n)),t.buffers.color.setClear(Rh.r,Rh.g,Rh.b,T,s)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,T=1){o.set(w),a=T,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:_,addToRenderList:y,dispose:S}}function ZT(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(N,L,D,I,k){let Z=!1,O=h(N,I,D,L);s!==O&&(s=O,l(s.object)),Z=d(N,I,D,k),Z&&p(N,I,D,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(N,L,D,I),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,L,D,I){let k=I.wireframe===!0,Z=i[L.id];Z===void 0&&(Z={},i[L.id]=Z);let O=N.isInstancedMesh===!0?N.id:0,Y=Z[O];Y===void 0&&(Y={},Z[O]=Y);let j=Y[D.id];j===void 0&&(j={},Y[D.id]=j);let ae=j[k];return ae===void 0&&(ae=f(c()),j[k]=ae),ae}function f(N){let L=[],D=[],I=[];for(let k=0;k<t;k++)L[k]=0,D[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:I,object:N,attributes:{},index:null}}function d(N,L,D,I){let k=s.attributes,Z=L.attributes,O=0,Y=D.getAttributes();for(let j in Y)if(Y[j].location>=0){let pe=k[j],Me=Z[j];if(Me===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Me=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Me=N.instanceColor)),pe===void 0||pe.attribute!==Me||Me&&pe.data!==Me.data)return!0;O++}return s.attributesNum!==O||s.index!==I}function p(N,L,D,I){let k={},Z=L.attributes,O=0,Y=D.getAttributes();for(let j in Y)if(Y[j].location>=0){let pe=Z[j];pe===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor));let Me={};Me.attribute=pe,pe&&pe.data&&(Me.data=pe.data),k[j]=Me,O++}s.attributes=k,s.attributesNum=O,s.index=I}function g(){let N=s.newAttributes;for(let L=0,D=N.length;L<D;L++)N[L]=0}function m(N){_(N,0)}function _(N,L){let D=s.newAttributes,I=s.enabledAttributes,k=s.attributeDivisors;D[N]=1,I[N]===0&&(n.enableVertexAttribArray(N),I[N]=1),k[N]!==L&&(n.vertexAttribDivisor(N,L),k[N]=L)}function y(){let N=s.newAttributes,L=s.enabledAttributes;for(let D=0,I=L.length;D<I;D++)L[D]!==N[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function M(N,L,D,I,k,Z,O){O===!0?n.vertexAttribIPointer(N,L,D,k,Z):n.vertexAttribPointer(N,L,D,I,k,Z)}function S(N,L,D,I){g();let k=I.attributes,Z=D.getAttributes(),O=L.defaultAttributeValues;for(let Y in Z){let j=Z[Y];if(j.location>=0){let ae=k[Y];if(ae===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),ae!==void 0){let pe=ae.normalized,Me=ae.itemSize,De=e.get(ae);if(De===void 0)continue;let J=De.buffer,ce=De.type,ne=De.bytesPerElement,ue=ce===n.INT||ce===n.UNSIGNED_INT||ae.gpuType===Wu;if(ae.isInterleavedBufferAttribute){let ee=ae.data,he=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Ge=ae.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let fe=0;fe<j.locationSize;fe++)_(j.location+fe,ee.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let fe=0;fe<j.locationSize;fe++)m(j.location+fe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let fe=0;fe<j.locationSize;fe++)M(j.location+fe,Me/j.locationSize,ce,pe,he*ne,(Ge+Me/j.locationSize*fe)*ne,ue)}else{if(ae.isInstancedBufferAttribute){for(let ee=0;ee<j.locationSize;ee++)_(j.location+ee,ae.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ee=0;ee<j.locationSize;ee++)m(j.location+ee);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ee=0;ee<j.locationSize;ee++)M(j.location+ee,Me/j.locationSize,ce,pe,Me*ne,Me/j.locationSize*ee*ne,ue)}}else if(O!==void 0){let pe=O[Y];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(j.location,pe);break;case 3:n.vertexAttrib3fv(j.location,pe);break;case 4:n.vertexAttrib4fv(j.location,pe);break;default:n.vertexAttrib1fv(j.location,pe)}}}}y()}function w(){b();for(let N in i){let L=i[N];for(let D in L){let I=L[D];for(let k in I){let Z=I[k];for(let O in Z)u(Z[O].object),delete Z[O];delete I[k]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;let L=i[N.id];for(let D in L){let I=L[D];for(let k in I){let Z=I[k];for(let O in Z)u(Z[O].object),delete Z[O];delete I[k]}}delete i[N.id]}function x(N){for(let L in i){let D=i[L];for(let I in D){let k=D[I];if(k[N.id]===void 0)continue;let Z=k[N.id];for(let O in Z)u(Z[O].object),delete Z[O];delete k[N.id]}}}function v(N){for(let L in i){let D=i[L],I=N.isInstancedMesh===!0?N.id:0,k=D[I];if(k!==void 0){for(let Z in k){let O=k[Z];for(let Y in O)u(O[Y].object),delete O[Y];delete k[Z]}delete D[I],Object.keys(D).length===0&&delete i[L]}}}function b(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function $T(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function KT(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==ci&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==qn&&x!==kn&&!v&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:w,samples:T}}function JT(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Di,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,_=n.get(h);if(!r||p===null||p.length===0||s&&!m)s?u(null):l();else{let y=s?0:i,M=y*4,S=_.clippingState||null;c.value=S,S=u(p,f,M,d);for(let w=0;w!==M;++w)S[w]=t[w];_.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let _=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let M=0,S=d;M!==g;++M,S+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var o_=256,QT=3,eA=20,A_=256,E_=16,tA=3,nA=new q,iA=new ht,Lh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ih(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=nA}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,g=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(e.background=c.getClearColor(iA));let m=new Vo(i,r,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(o_,Eh(e))}_fromTexture(e,t){e.mapping===Mr||e.mapping===$r?this._setSize(e.image.length===0?o_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Dh(e,!1,!1),i=Math.log2(e)-QT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rA(),this._integrationMaterial=sA());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/E_);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-tA)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(A_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oA());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function rA(){return jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${A_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sA(){return jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function oA(){return jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function aA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===hc||d===fc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new Sc(p.height);return g.fromEquirectangularTexture(n,f),e.set(f,g),f.addEventListener("dispose",l),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===hc||d===fc,g=d===Mr||d===$r;if(p||g){let m=t.get(f),_=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new Lh(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||g&&y&&c(y)?(i===null&&(i=new Lh(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===hc?f.mapping=Mr:d===fc&&(f.mapping=$r),f}function c(f){let d=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function cA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Wi("WebGLRenderer: "+i+" extension not supported."),r}}}function lA(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let g=s.get(p);g&&(e.remove(g),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,g){return r[g.id]!==void 0||(g.addEventListener("dispose",a),r[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],n.ARRAY_BUFFER)}function h(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,M=m.count>=65535?Za:Ya,S=new M(Math.ceil(y/3)*6,1),w=S.array;if(g!==null){let x=g.array;_=g.version;for(let v=0,b=0;v<y;v+=3){let E=x[v+0],N=x[v+1],L=x[v+2];w[b++]=E,w[b++]=N,w[b++]=N,w[b++]=L,w[b++]=L,w[b++]=E}}else{_=m.version;for(let x=0,v=0;x<y;x+=3){let b=x+0,E=x+1,N=x+2;w[v++]=b,w[v++]=E,w[v++]=E,w[v++]=N,w[v++]=N,w[v++]=b}}S.version=_;let T=s.get(p);T&&e.remove(T),s.set(p,S)}function f(p){let g=s.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&h(p)}else h(p);return s.get(p)}function d(){for(let p in r){let g=r[p].deref();g!==void 0&&c(g)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function uA(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m];t.update(g,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function hA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fA(n,e,t){let i=new WeakMap,r=new Ze;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let b=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let S=a.attributes.position.count*M,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*w*4*h),x=new Xa(T,S,w,h);x.type=kn,x.needsUpdate=!0;let v=M*4;for(let E=0;E<h;E++){let N=m[E],L=_[E],D=y[E],I=S*w*4*E;for(let k=0;k<N.count;k++){let Z=k*v;d===!0&&(r.fromBufferAttribute(N,k),T[I+Z+0]=r.x,T[I+Z+1]=r.y,T[I+Z+2]=r.z,T[I+Z+3]=0),p===!0&&(r.fromBufferAttribute(L,k),T[I+Z+4]=r.x,T[I+Z+5]=r.y,T[I+Z+6]=r.z,T[I+Z+7]=0),g===!0&&(r.fromBufferAttribute(D,k),T[I+Z+8]=r.x,T[I+Z+9]=r.y,T[I+Z+10]=r.z,T[I+Z+11]=D.itemSize===4?r.w:1)}}f={count:h,texture:x,size:new we(S,w)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function dA(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var pA={[np]:"LINEAR_TONE_MAPPING",[ip]:"REINHARD_TONE_MAPPING",[rp]:"CINEON_TONE_MAPPING",[sp]:"ACES_FILMIC_TONE_MAPPING",[ap]:"AGX_TONE_MAPPING",[cp]:"NEUTRAL_TONE_MAPPING",[op]:"CUSTOM_TONE_MAPPING"};function mA(n,e,t,i,r,s){let o=new gn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Rn;u.setAttribute("position",new On([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new On([0,2,0,0,2,0],2));let h=new Tu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Nt(u,h),d=new Cs(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,y=null,M=[],S=!1,w=performance.now();this.setSize=function(T,x){o.setSize(T,x),a!==null&&a.setSize(T,x),c!==null&&c.setSize(T,x);for(let v=0;v<M.length;v++){let b=M[v];b.setSize&&b.setSize(T,x)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;let x=o.width,v=o.height;M.length>0&&a===null&&(a=new gn(x,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new gn(x,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&M.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new ri(x,v),s===!0&&(l.format=Ki,l.type=Is)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<M.length;E++){let N=M[E];N.setSize&&N.setSize(x,v),b&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(T,x){if(m||T.toneMapping===Zi&&M.length===0)return!1;if(y=x,x!==null){let v=x.width,b=x.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return S===!1&&T.setRenderTarget(o),_=T.toneMapping,T.toneMapping=Zi,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=_,m=!0;let x=performance.now(),v=(x-w)/1e3;w=x;let b=o,E=a;for(let N=0;N<M.length;N++){let L=M[N];L.enabled!==!1&&(L.render(T,E,b,v),L.needsSwap!==!1&&(b=E,E=E===a?c:a))}if(p!==T.outputColorSpace||g!==T.toneMapping){p=T.outputColorSpace,g=T.toneMapping,h.defines={},dt.getTransfer(p)===bt&&(h.defines.SRGB_TRANSFER="");let N=pA[g];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(y),T.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var C_=new Un,R_=new ri(1,1),P_=new Qa(1),I_=new Xa,D_=new mu,L_=new Ja,a_=[],c_=[],l_=new Float32Array(16),u_=new Float32Array(9),h_=new Float32Array(4);function Yo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=a_[r];if(s===void 0&&(s=new Float32Array(r),a_[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nh(n,e){let t=c_[e];t===void 0&&(t=new Int32Array(e),c_[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function _A(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function vA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function yA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;h_.set(i),n.uniformMatrix2fv(this.addr,!1,h_),hn(t,i)}}function MA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;u_.set(i),n.uniformMatrix3fv(this.addr,!1,u_),hn(t,i)}}function SA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,i))return;l_.set(i),n.uniformMatrix4fv(this.addr,!1,l_),hn(t,i)}}function bA(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function TA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function AA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function EA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function CA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function RA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function PA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Fh(n){return n.version===0&&(n.compareFunction=vp,n.needsUpdate=!0),n}function IA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Fh(R_):s=C_,t.setTexture2D(e||s,r)}function DA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||D_,r)}function LA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Fh(P_):s=L_,t.setTextureCube(e||s,r)}function NA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||I_,r)}function FA(n){switch(n){case 5126:return gA;case 35664:return xA;case 35665:return _A;case 35666:return vA;case 35674:return yA;case 35675:return MA;case 35676:return SA;case 5124:case 35670:return bA;case 35667:case 35671:return wA;case 35668:case 35672:return TA;case 35669:case 35673:return AA;case 5125:return EA;case 36294:return CA;case 36295:return RA;case 36296:return PA;case 35678:case 36198:case 36298:case 36306:case 35682:return IA;case 35679:case 36299:case 36307:return DA;case 35680:case 36300:case 36308:case 36293:return LA;case 36289:case 36303:case 36311:case 36292:return NA}}function OA(n,e){n.uniform1fv(this.addr,e)}function UA(n,e){let t=Yo(e,this.size,2);n.uniform2fv(this.addr,t)}function BA(n,e){let t=Yo(e,this.size,3);n.uniform3fv(this.addr,t)}function zA(n,e){let t=Yo(e,this.size,4);n.uniform4fv(this.addr,t)}function kA(n,e){let t=Yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function VA(n,e){let t=Yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function GA(n,e){let t=Yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function HA(n,e){n.uniform1iv(this.addr,e)}function WA(n,e){n.uniform2iv(this.addr,e)}function XA(n,e){n.uniform3iv(this.addr,e)}function qA(n,e){n.uniform4iv(this.addr,e)}function jA(n,e){n.uniform1uiv(this.addr,e)}function YA(n,e){n.uniform2uiv(this.addr,e)}function ZA(n,e){n.uniform3uiv(this.addr,e)}function $A(n,e){n.uniform4uiv(this.addr,e)}function KA(n,e,t){let i=this.cache,r=e.length,s=Nh(t,r);un(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Fh(R_):o=C_;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function JA(n,e,t){let i=this.cache,r=e.length,s=Nh(t,r);un(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||D_,s[o])}function QA(n,e,t){let i=this.cache,r=e.length,s=Nh(t,r);un(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Fh(P_):o=L_;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function e2(n,e,t){let i=this.cache,r=e.length,s=Nh(t,r);un(i,s)||(n.uniform1iv(this.addr,s),hn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||I_,s[o])}function t2(n){switch(n){case 5126:return OA;case 35664:return UA;case 35665:return BA;case 35666:return zA;case 35674:return kA;case 35675:return VA;case 35676:return GA;case 5124:case 35670:return HA;case 35667:case 35671:return WA;case 35668:case 35672:return XA;case 35669:case 35673:return qA;case 5125:return jA;case 36294:return YA;case 36295:return ZA;case 36296:return $A;case 35678:case 36198:case 36298:case 36306:case 35682:return KA;case 35679:case 36299:case 36307:return JA;case 35680:case 36300:case 36308:case 36293:return QA;case 36289:case 36303:case 36311:case 36292:return e2}}var Op=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=FA(t.type)}},Up=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t2(t.type)}},Bp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Lp=/(\w+)(\])?(\[|\.)?/g;function f_(n,e){n.seq.push(e),n.map[e.id]=e}function n2(n,e,t){let i=n.name,r=i.length;for(Lp.lastIndex=0;;){let s=Lp.exec(i),o=Lp.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){f_(t,l===void 0?new Op(a,n,e):new Up(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Bp(a),f_(t,h)),t=h}}}var qo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);n2(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function d_(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var i2=37297,r2=0;function s2(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var p_=new nt;function o2(n){dt._getMatrix(p_,dt.workingColorSpace,n);let e=`mat3( ${p_.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ha:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function m_(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+s2(n.getShaderSource(e),a)}else return s}function a2(n,e){let t=o2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c2={[np]:"Linear",[ip]:"Reinhard",[rp]:"Cineon",[sp]:"ACESFilmic",[ap]:"AgX",[cp]:"Neutral",[op]:"Custom"};function l2(n,e){let t=c2[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ph=new q;function u2(){dt.getLuminanceCoefficients(Ph);let n=Ph.x.toFixed(4),e=Ph.y.toFixed(4),t=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function f2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Mc(n){return n!==""}function g_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function x_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zp(n){return n.replace(p2,m2)}function m2(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zp(t)}var g2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function __(n){return n.replace(g2,x2)}function x2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function v_(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var _2={[Zr]:"SHADOWMAP_TYPE_PCF",[Go]:"SHADOWMAP_TYPE_VSM"};function v2(n){return _2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y2={[$r]:"ENVMAP_MODE_REFRACTION"};function M2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S2={[tp]:"ENVMAP_BLENDING_MULTIPLY",[Nx]:"ENVMAP_BLENDING_MIX",[Fx]:"ENVMAP_BLENDING_ADD"};function b2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S2[n.combine]||"ENVMAP_BLENDING_NONE"}function w2(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=v2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=M2(t),h=b2(t),f=h2(t),d=f2(s),p=r.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mc).join(`
`),m.length>0&&(m+=`
`)):(g=[v_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),m=[v_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?it.tonemapping_pars_fragment:"",t.toneMapping!==Zi?l2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,a2("linearToOutputTexel",t.outputColorSpace),u2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mc).join(`
`)),o=zp(o),o=g_(o,t),o=x_(o,t),a=zp(a),a=g_(a,t),a=x_(a,t),o=__(o),a=__(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===yp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,M=_+m+a,S=d_(r,r.VERTEX_SHADER,y),w=d_(r,r.FRAGMENT_SHADER,M);r.attachShader(p,S),r.attachShader(p,w),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function T(E){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(p)||"",L=r.getShaderInfoLog(S)||"",D=r.getShaderInfoLog(w)||"",I=N.trim(),k=L.trim(),Z=D.trim(),O=!0,Y=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,w);else{let j=m_(r,S,"vertex"),ae=m_(r,w,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+j+`
`+ae)}else I!==""?Qe("WebGLProgram: Program Info Log:",I):(k===""||Z==="")&&(Y=!1);Y&&(E.diagnostics={runnable:O,programLog:I,vertexShader:{log:k,prefix:g},fragmentShader:{log:Z,prefix:m}})}r.deleteShader(S),r.deleteShader(w),x=new qo(r,p),v=d2(r,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(p,i2)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}var T2=0,kp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vp(e),t.set(e,i)),i}},Vp=class{constructor(e){this.id=T2++,this.code=e,this.usedTimes=0}};function A2(n){return n===Sr||n===xc||n===_c}function E2(n,e,t,i,r,s){let o=new qa,a=new kp,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,v,b,E,N,L){let D=E.fog,I=N.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||k,Z),Y=f[x.type],j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&Qe("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let ae=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,pe=ae!==void 0?ae.length:0,Me=0;I.morphAttributes.position!==void 0&&(Me=1),I.morphAttributes.normal!==void 0&&(Me=2),I.morphAttributes.color!==void 0&&(Me=3);let De,J,ce,ne;if(Y){let H=Qi[Y];De=H.vertexShader,J=H.fragmentShader}else{De=x.vertexShader,J=x.fragmentShader;let H=a.getVertexShaderStage(x),de=a.getFragmentShaderStage(x);a.update(x,H,de),ce=H.id,ne=de.id}let ue=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),he=N.isInstancedMesh===!0,Ge=N.isBatchedMesh===!0,fe=!!x.map,Be=!!x.matcap,We=!!O,Pe=We&&O.isPMREMTexture===!0,Fe=!!x.aoMap,Ne=!!x.lightMap,tt=!!x.bumpMap&&x.wireframe===!1,Xe=!!x.normalMap,je=!!x.displacementMap,qe=!!x.emissiveMap,$e=!!x.metalnessMap,st=!!x.roughnessMap,rt=x.anisotropy>0,U=x.clearcoat>0,at=x.diffuseRoughness>0,ct=x.dispersion>0,mt=x.retroreflectivity>0,ye=x.iridescence>0,Et=x.sheen>0,ke=x.transmission>0,ve=rt&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,A=U&&!!x.clearcoatNormalMap,G=U&&!!x.clearcoatRoughnessMap,le=at&&!!x.diffuseRoughnessMap,re=ye&&!!x.iridescenceMap,_e=ye&&!!x.iridescenceThicknessMap,xe=Et&&!!x.sheenColorMap,ie=Et&&!!x.sheenRoughnessMap,oe=!!x.specularMap,me=!!x.specularColorMap,B=!!x.specularIntensityMap,F=ke&&!!x.transmissionMap,se=ke&&!!x.thicknessMap,ge=!!x.gradientMap,Se=!!x.alphaMap,Te=x.alphaTest>0,Ce=!!x.alphaHash,Ye=!!x.extensions,P=Zi;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(P=n.toneMapping);let W=Pe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,$={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:J,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:Ge,batchingColor:Ge&&N._colorsTexture!==null,instancing:he,instancingColor:he&&N.instanceColor!==null,instancingMorph:he&&N.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:fe,matcap:Be,envMap:We,envMapMode:We&&O.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?W.length-1:null,envMapSize:Pe?W[0].width:null,aoMap:Fe,lightMap:Ne,bumpMap:tt,normalMap:Xe,displacementMap:je,emissiveMap:qe,normalMapObjectSpace:Xe&&x.normalMapType===Bx,normalMapTangentSpace:Xe&&x.normalMapType===xp,packedNormalMap:Xe&&x.normalMapType===xp&&A2(x.normalMap.format),metalnessMap:$e,roughnessMap:st,anisotropy:rt,anisotropyMap:ve,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:at,diffuseRoughnessMap:le,dispersion:ct,retroreflection:mt,iridescence:ye,iridescenceMap:re,iridescenceThicknessMap:_e,sheen:Et,sheenColorMap:xe,sheenRoughnessMap:ie,specularMap:oe,specularColorMap:me,specularIntensityMap:B,transmission:ke,transmissionMap:F,thicknessMap:se,gradientMap:ge,opaque:x.transparent===!1&&x.blending===Ho&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Te,alphaHash:Ce,combine:x.combine,mapUv:fe&&d(x.map.channel),aoMapUv:Fe&&d(x.aoMap.channel),lightMapUv:Ne&&d(x.lightMap.channel),bumpMapUv:tt&&d(x.bumpMap.channel),normalMapUv:Xe&&d(x.normalMap.channel),displacementMapUv:je&&d(x.displacementMap.channel),emissiveMapUv:qe&&d(x.emissiveMap.channel),metalnessMapUv:$e&&d(x.metalnessMap.channel),roughnessMapUv:st&&d(x.roughnessMap.channel),anisotropyMapUv:ve&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(x.sheenRoughnessMap.channel),specularMapUv:oe&&d(x.specularMap.channel),specularColorMapUv:me&&d(x.specularColorMap.channel),specularIntensityMapUv:B&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:se&&d(x.thicknessMap.channel),alphaMapUv:Se&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Xe||rt),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(fe||Se),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Me,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(H=>H.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:P,decodeVideoTexture:fe&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:qe&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $.vertexUv1s=c.has(1),$.vertexUv2s=c.has(2),$.vertexUv3s=c.has(3),c.clear(),$}function g(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let b in x.defines)v.push(b),v.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(m(v,x),_(v,x)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function _(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let v=f[x.type],b;if(v){let E=Qi[v];b=Ch.clone(E.uniforms)}else b=x.uniforms;return b}function M(x,v){let b=u.get(v);return b!==void 0?++b.usedTimes:(b=new w2(n,v,x,r),l.push(b),u.set(v,b)),b}function S(x){if(--x.usedTimes===0){let v=l.indexOf(x);l[v]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:l,dispose:T}}function C2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function R2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function y_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function M_(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,g,m,_){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:_},n[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=m,y.group=_),e++,y}function c(f,d,p,g,m,_,y){y.reversedDepth===!0&&(m=-m);let M=a(f,d,p,g,m,_);p.transmission>0?i.push(M):p.transparent===!0?r.push(M):t.push(M)}function l(f,d,p,g,m,_){let y=a(f,d,p,g,m,_);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||R2),i.length>1&&i.sort(d||y_),r.length>1&&r.sort(d||y_)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function P2(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new M_,n.set(i,[o])):r>=s.length?(o=new M_,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function I2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new ht};break;case"SpotLight":t={position:new q,direction:new q,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function D2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var L2=0;function N2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function F2(n){let e=new I2,t=D2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new q,s=new wt,o=new wt;function a(l){let u=0,h=0,f=0,d=0,p=0,g=0,m=0,_=0,y=0,M=0,S=0,w=0,T=0,x=0,v=0,b=0;l.sort(N2);for(let N=0,L=l.length;N<L;N++){let D=l[N],I=D.color,k=D.intensity,Z=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Sr?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=I.r*k,h+=I.g*k,f+=I.b*k;else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ae=t.get(D);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[p]=ae,i.sunShadowMap[p]=O;let pe=j.getViewportCount();for(let Me=0;Me<pe;Me++)i.sunShadowMatrix[g+Me]=j.getMatrix(Me),i.sunShadowCascade[g+Me]=j._cascadeData[Me];g+=pe,p++}i.sun[d]=Y,d++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,ae=t.get(D);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,i.directionalShadow[m]=ae,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=Y,m++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(I).multiplyScalar(k),Y.distance=Z,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[y]=Y;let j=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,j.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[y]=j.matrix,D.castShadow){let ae=t.get(D);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,i.spotShadow[y]=ae,i.spotShadowMap[y]=O,x++}y++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(I).multiplyScalar(k),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=Y,M++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let j=D.shadow,ae=t.get(D);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,ae.shadowCameraNear=j.camera.near,ae.shadowCameraFar=j.camera.far,i.pointShadow[_]=ae,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=D.shadow.matrix,T++}i.point[_]=Y,_++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(k),Y.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[S]=Y,S++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let E=i.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==_||E.spotLength!==y||E.rectAreaLength!==M||E.hemiLength!==S||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==T||E.numSpotShadows!==x||E.numSpotMaps!==v)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=_,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+v-b,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=b,E.sunLength=d,E.directionalLength=m,E.pointLength=_,E.spotLength=y,E.rectAreaLength=M,E.hemiLength=S,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=T,E.numSpotShadows=x,E.numSpotMaps=v,i.version=L2++)}function c(l,u){let h=0,f=0,d=0,p=0,g=0,m=0,_=u.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let S=l[y];if(S.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(_),h++}else if(S.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(_),f++}else if(S.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(_),p++}else if(S.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),o.identity(),s.copy(S.matrixWorld),s.premultiply(_),o.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),d++}else if(S.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:a,setupView:c,state:i}}function S_(n){let e=new F2(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function O2(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new S_(n),e.set(r,[a])):s>=o.length?(a=new S_(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var U2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,z2=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],k2=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],b_=new wt,yc=new q,Np=new q;function V2(n,e,t){let i=new Xr,r=new we,s=new we,o=new Ze,a=new Au,c=new Eu,l={},u=t.maxTextureSize,h={[Li]:Bn,[Bn]:Li,[ai]:ai},f=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:U2,fragmentShader:B2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Rn;p.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Nt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let _=this.type;this.render=function(T,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===mx&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let b=n.getRenderTarget(),E=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Rs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=_!==this.type;D&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=T.length;I<k;I++){let Z=T[I],O=Z.shadow;if(O===void 0){Qe("WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Y=O.getFrameExtents();r.multiply(Y),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,O.mapSize.y=s.y));let j=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=j,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Go){if(Z.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new gn(r.x,r.y,{format:Sr,type:Si,minFilter:on,magFilter:on,generateMipmaps:!1}),O.map.texture.name=Z.name+".shadowMap",O.map.depthTexture=new ri(r.x,r.y,kn),O.map.depthTexture.name=Z.name+".shadowMapDepth",O.map.depthTexture.format=Xi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt}else Z.isPointLight?(O.map=new Sc(r.x),O.map.depthTexture=new Qa(r.x,zn)):(O.map=new gn(r.x,r.y),O.map.depthTexture=new ri(r.x,r.y,zn)),O.map.depthTexture.name=Z.name+".shadowMap",O.map.depthTexture.format=Xi,this.type===Zr?(O.map.depthTexture.compareFunction=j?_p:vc,O.map.depthTexture.minFilter=on,O.map.depthTexture.magFilter=on):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let ae=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Z.isPointLight!==!0&&O.updateMatrices(Z,v);let pe=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let Me=0;Me<ae;Me++){let De=O.getCamera(Me);if(Z.isPointLight){let J=O.camera,ce=O.matrix,ne=Z.distance||J.far;ne!==J.far&&(J.far=ne,J.updateProjectionMatrix()),yc.setFromMatrixPosition(Z.matrixWorld),J.position.copy(yc),Np.copy(J.position),Np.add(z2[Me]),J.up.copy(k2[Me]),J.lookAt(Np),J.updateMatrixWorld(),ce.makeTranslation(-yc.x,-yc.y,-yc.z),b_.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(b_,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(O.map),n.clear());let J=O.getViewport(Me);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),L.viewport(o)}i=O.getFrustum(Me),S(x,v,De,Z,pe,this.type)}O.isPointLightShadow!==!0&&this.type===Go&&y(O,v),O.needsUpdate=!1}_=this.type,m.needsUpdate=!1,n.setRenderTarget(b,E,N)};function y(T,x){let v=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new gn(r.x,r.y,{format:Sr,type:Si}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,v,f,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,v,d,g,null)}function M(T,x,v,b){let E=null,N=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)E=N;else if(E=v.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=E.uuid,D=x.uuid,I=l[L];I===void 0&&(I={},l[L]=I);let k=I[D];k===void 0&&(k=E.clone(),I[D]=k,x.addEventListener("dispose",w)),E=k}if(E.visible=x.visible,E.wireframe=x.wireframe,b===Go?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:h[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=n.properties.get(E);L.light=v}return E}function S(T,x,v,b,E,N){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Go)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let I=e.update(T),k=T.material;if(Array.isArray(k)){let Z=I.groups;for(let O=0,Y=Z.length;O<Y;O++){let j=Z[O],ae=k[j.materialIndex];if(ae&&ae.visible){let pe=M(T,ae,b,N);T.onBeforeShadow(n,T,x,v,I,pe,j),n.renderBufferDirect(v,null,I,pe,T,j),T.onAfterShadow(n,T,x,v,I,pe,j)}}}else if(k.visible){let Z=M(T,k,b,N);T.onBeforeShadow(n,T,x,v,I,Z,null),n.renderBufferDirect(v,null,I,Z,T,null),T.onAfterShadow(n,T,x,v,I,Z,null)}}let D=T.children;for(let I=0,k=D.length;I<k;I++)S(D[I],x,v,b,E,N)}function w(T){T.target.removeEventListener("dispose",w);for(let v in l){let b=l[v],E=T.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function G2(n,e){function t(){let F=!1,se=new Ze,ge=null,Se=new Ze(0,0,0,0);return{setMask:function(Te){ge!==Te&&!F&&(n.colorMask(Te,Te,Te,Te),ge=Te)},setLocked:function(Te){F=Te},setClear:function(Te,Ce,Ye,P,W){W===!0&&(Te*=P,Ce*=P,Ye*=P),se.set(Te,Ce,Ye,P),Se.equals(se)===!1&&(n.clearColor(Te,Ce,Ye,P),Se.copy(se))},reset:function(){F=!1,ge=null,Se.set(-1,0,0,0)}}}function i(){let F=!1,se=!1,ge=null,Se=null,Te=null;return{setReversed:function(Ce){if(se!==Ce){let Ye=e.get("EXT_clip_control");Ce?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),se=Ce;let P=Te;Te=null,this.setClear(P)}},getReversed:function(){return se},setTest:function(Ce){Ce?ee(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Ce){ge!==Ce&&!F&&(n.depthMask(Ce),ge=Ce)},setFunc:function(Ce){if(se&&(Ce=Zx[Ce]),Se!==Ce){switch(Ce){case nu:n.depthFunc(n.NEVER);break;case iu:n.depthFunc(n.ALWAYS);break;case ru:n.depthFunc(n.LESS);break;case Po:n.depthFunc(n.LEQUAL);break;case su:n.depthFunc(n.EQUAL);break;case ou:n.depthFunc(n.GEQUAL);break;case au:n.depthFunc(n.GREATER);break;case cu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=Ce}},setLocked:function(Ce){F=Ce},setClear:function(Ce){Te!==Ce&&(Te=Ce,se&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){F=!1,ge=null,Se=null,Te=null,se=!1}}}function r(){let F=!1,se=null,ge=null,Se=null,Te=null,Ce=null,Ye=null,P=null,W=null;return{setTest:function($){F||($?ee(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function($){se!==$&&!F&&(n.stencilMask($),se=$)},setFunc:function($,H,de){(ge!==$||Se!==H||Te!==de)&&(n.stencilFunc($,H,de),ge=$,Se=H,Te=de)},setOp:function($,H,de){(Ce!==$||Ye!==H||P!==de)&&(n.stencilOp($,H,de),Ce=$,Ye=H,P=de)},setLocked:function($){F=$},setClear:function($){W!==$&&(n.clearStencil($),W=$)},reset:function(){F=!1,se=null,ge=null,Se=null,Te=null,Ce=null,Ye=null,P=null,W=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],g=null,m=!1,_=null,y=null,M=null,S=null,w=null,T=null,x=null,v=new ht(0,0,0),b=0,E=!1,N=null,L=null,D=null,I=null,k=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(j)[1]),O=Y>=1):j.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),O=Y>=2);let ae=null,pe={},Me=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),J=new Ze().fromArray(Me),ce=new Ze().fromArray(De);function ne(F,se,ge,Se){let Te=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(F,Ce),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<ge;Ye++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(se+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Ce}let ue={};ue[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Po),Xe(!1),je(Zd),ee(n.CULL_FACE),Ne(Rs);function ee(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function he(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ge(F,se){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===se&&f[n.READ_FRAMEBUFFER]===se?!1:(n.bindFramebuffer(n.FRAMEBUFFER,se),f[n.DRAW_FRAMEBUFFER]=se,f[n.READ_FRAMEBUFFER]=se,!0):f[F]===se?!1:(n.bindFramebuffer(F,se),f[F]=se,!0)}function fe(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function Be(F,se){let ge=p,Se=!1;if(F){ge=d.get(se),ge===void 0&&(ge=[],d.set(se,ge));let Te=F.textures;if(ge.length!==Te.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,Ye=Te.length;Ce<Ye;Ce++)ge[Ce]=n.COLOR_ATTACHMENT0+Ce;ge.length=Te.length,Se=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ge)}function We(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let Pe={[Ps]:n.FUNC_ADD,[xx]:n.FUNC_SUBTRACT,[_x]:n.FUNC_REVERSE_SUBTRACT};Pe[vx]=n.MIN,Pe[yx]=n.MAX;let Fe={[Mx]:n.ZERO,[Sx]:n.ONE,[bx]:n.SRC_COLOR,[Qd]:n.SRC_ALPHA,[Rx]:n.SRC_ALPHA_SATURATE,[Ex]:n.DST_COLOR,[Tx]:n.DST_ALPHA,[wx]:n.ONE_MINUS_SRC_COLOR,[ep]:n.ONE_MINUS_SRC_ALPHA,[Cx]:n.ONE_MINUS_DST_COLOR,[Ax]:n.ONE_MINUS_DST_ALPHA,[Px]:n.CONSTANT_COLOR,[Ix]:n.ONE_MINUS_CONSTANT_COLOR,[Dx]:n.CONSTANT_ALPHA,[Lx]:n.ONE_MINUS_CONSTANT_ALPHA};function Ne(F,se,ge,Se,Te,Ce,Ye,P,W,$){if(F===Rs){m===!0&&(he(n.BLEND),m=!1);return}if(m===!1&&(ee(n.BLEND),m=!0),F!==gx){if(F!==_||$!==E){if((y!==Ps||w!==Ps)&&(n.blendEquation(n.FUNC_ADD),y=Ps,w=Ps),$)switch(F){case Ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $d:n.blendFunc(n.ONE,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",F);break}else switch(F){case Ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $d:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kd:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jd:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",F);break}M=null,S=null,T=null,x=null,v.set(0,0,0),b=0,_=F,E=$}return}Te=Te||se,Ce=Ce||ge,Ye=Ye||Se,(se!==y||Te!==w)&&(n.blendEquationSeparate(Pe[se],Pe[Te]),y=se,w=Te),(ge!==M||Se!==S||Ce!==T||Ye!==x)&&(n.blendFuncSeparate(Fe[ge],Fe[Se],Fe[Ce],Fe[Ye]),M=ge,S=Se,T=Ce,x=Ye),(P.equals(v)===!1||W!==b)&&(n.blendColor(P.r,P.g,P.b,W),v.copy(P),b=W),_=F,E=!1}function tt(F,se){F.side===ai?he(n.CULL_FACE):ee(n.CULL_FACE);let ge=F.side===Bn;se&&(ge=!ge),Xe(ge),F.blending===Ho&&F.transparent===!1?Ne(Rs):Ne(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let Se=F.stencilWrite;a.setTest(Se),Se&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$e(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function je(F){F!==dx?(ee(n.CULL_FACE),F!==L&&(F===Zd?n.cullFace(n.BACK):F===px?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),L=F}function qe(F){F!==D&&(O&&n.lineWidth(F),D=F)}function $e(F,se,ge){F?(ee(n.POLYGON_OFFSET_FILL),(I!==se||k!==ge)&&(I=se,k=ge,o.getReversed()&&(se=-se,ge=-ge),n.polygonOffset(se,ge))):he(n.POLYGON_OFFSET_FILL)}function st(F){F?ee(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function rt(F){F===void 0&&(F=n.TEXTURE0+Z-1),ae!==F&&(n.activeTexture(F),ae=F)}function U(F,se,ge){ge===void 0&&(ae===null?ge=n.TEXTURE0+Z-1:ge=ae);let Se=pe[ge];Se===void 0&&(Se={type:void 0,texture:void 0},pe[ge]=Se),(Se.type!==F||Se.texture!==se)&&(ae!==ge&&(n.activeTexture(ge),ae=ge),n.bindTexture(F,se||ue[F]),Se.type=F,Se.texture=se)}function at(){let F=pe[ae];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ct(){try{n.compressedTexImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function mt(){try{n.compressedTexImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function ye(){try{n.texSubImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function Et(){try{n.texSubImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function ve(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function R(){try{n.texStorage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function A(){try{n.texStorage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function G(){try{n.texImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function le(){try{n.texImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function re(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function _e(F,se){h[F]!==se&&(n.pixelStorei(F,se),h[F]=se)}function xe(F){J.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function ie(F){ce.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ce.copy(F))}function oe(F,se){let ge=l.get(se);ge===void 0&&(ge=new WeakMap,l.set(se,ge));let Se=ge.get(F);Se===void 0&&(Se=n.getUniformBlockIndex(se,F.name),n.uniformBlockBinding(se,Se,Se),ge.set(F,Se))}function me(F,se,ge){let Te=l.get(se).get(F);c[Te]!==ge&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ge),c[Te]=ge)}function B(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ae=null,pe={},f={},c={},d=new WeakMap,p=[],g=null,m=!1,_=null,y=null,M=null,S=null,w=null,T=null,x=null,v=new ht(0,0,0),b=0,E=!1,N=null,L=null,D=null,I=null,k=null,J.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:he,bindFramebuffer:Ge,getBoundFramebuffer:fe,drawBuffers:Be,useProgram:We,setBlending:Ne,setMaterial:tt,setFlipSided:Xe,setCullFace:je,setLineWidth:qe,setPolygonOffset:$e,setScissorTest:st,activeTexture:rt,bindTexture:U,unbindTexture:at,compressedTexImage2D:ct,compressedTexImage3D:mt,texImage2D:G,texImage3D:le,pixelStorei:_e,getParameter:re,updateUBOMapping:oe,uniformBlockBinding:me,texStorage2D:R,texStorage3D:A,texSubImage2D:ye,texSubImage3D:Et,compressedTexSubImage2D:ke,compressedTexSubImage3D:ve,scissor:xe,viewport:ie,reset:B}}function H2(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,A){return m?new OffscreenCanvas(R,A):Wa("canvas")}function y(R,A,G){let le=1,re=ve(R);if((re.width>G||re.height>G)&&(le=G/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _e=Math.floor(le*re.width),xe=Math.floor(le*re.height);f===void 0&&(f=_(_e,xe));let ie=A?_(_e,xe):f;return ie.width=_e,ie.height=xe,ie.getContext("2d").drawImage(R,0,0,_e,xe),Qe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+_e+"x"+xe+")."),ie}else return"data"in R&&Qe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function M(R){return R.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,A,G,le,re,_e=!1){if(R!==null){if(n[R]!==void 0)return n[R];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;le&&(xe=e.get("EXT_texture_norm16"),xe||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=A;if(A===n.RED&&(G===n.FLOAT&&(ie=n.R32F),G===n.HALF_FLOAT&&(ie=n.R16F),G===n.UNSIGNED_BYTE&&(ie=n.R8),G===n.UNSIGNED_SHORT&&xe&&(ie=xe.R16_EXT),G===n.SHORT&&xe&&(ie=xe.R16_SNORM_EXT)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.R8UI),G===n.UNSIGNED_SHORT&&(ie=n.R16UI),G===n.UNSIGNED_INT&&(ie=n.R32UI),G===n.BYTE&&(ie=n.R8I),G===n.SHORT&&(ie=n.R16I),G===n.INT&&(ie=n.R32I)),A===n.RG&&(G===n.FLOAT&&(ie=n.RG32F),G===n.HALF_FLOAT&&(ie=n.RG16F),G===n.UNSIGNED_BYTE&&(ie=n.RG8),G===n.UNSIGNED_SHORT&&xe&&(ie=xe.RG16_EXT),G===n.SHORT&&xe&&(ie=xe.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.RG8UI),G===n.UNSIGNED_SHORT&&(ie=n.RG16UI),G===n.UNSIGNED_INT&&(ie=n.RG32UI),G===n.BYTE&&(ie=n.RG8I),G===n.SHORT&&(ie=n.RG16I),G===n.INT&&(ie=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),G===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),G===n.UNSIGNED_INT&&(ie=n.RGB32UI),G===n.BYTE&&(ie=n.RGB8I),G===n.SHORT&&(ie=n.RGB16I),G===n.INT&&(ie=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),G===n.UNSIGNED_INT&&(ie=n.RGBA32UI),G===n.BYTE&&(ie=n.RGBA8I),G===n.SHORT&&(ie=n.RGBA16I),G===n.INT&&(ie=n.RGBA32I)),A===n.RGB&&(G===n.UNSIGNED_SHORT&&xe&&(ie=xe.RGB16_EXT),G===n.SHORT&&xe&&(ie=xe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),A===n.RGBA){let oe=_e?Ha:dt.getTransfer(re);G===n.FLOAT&&(ie=n.RGBA32F),G===n.HALF_FLOAT&&(ie=n.RGBA16F),G===n.UNSIGNED_BYTE&&(ie=oe===bt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&xe&&(ie=xe.RGBA16_EXT),G===n.SHORT&&xe&&(ie=xe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(R,A){let G;return R?A===null||A===zn||A===Is?G=n.DEPTH24_STENCIL8:A===kn?G=n.DEPTH32F_STENCIL8:A===Wo&&(G=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zn||A===Is?G=n.DEPTH_COMPONENT24:A===kn?G=n.DEPTH_COMPONENT32F:A===Wo&&(G=n.DEPTH_COMPONENT16),G}function v(R,A){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==on?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function b(R){let A=new WeakRef(R);i.get(R).__ref=A,p.add(A),g.register(R,A,A)}function E(R){let A=i.get(R).__ref;A!==void 0&&(p.delete(A),g.unregister(A))}function N(R){D(R.target)}function L(R){I(R.target)}function D(R){R.removeEventListener("dispose",N),E(R),Z(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function I(R){R.removeEventListener("dispose",L),E(R),Y(R)}function k(){for(let R of p){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):D(A))}p.clear(),h.clear()}function Z(R){let A=i.get(R);if(A.__webglInit===void 0)return;let G=R.source,le=d.get(G);if(le){let re=le[A.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(R),Object.keys(le).length===0&&d.delete(G)}i.remove(R)}function O(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let G=R.source,le=d.get(G);delete le[A.__cacheKey],o.memory.textures--}function Y(R){let A=i.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&D(G),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(A.__webglFramebuffer[re]))for(let _e=0;_e<A.__webglFramebuffer[re].length;_e++)n.deleteFramebuffer(A.__webglFramebuffer[re][_e]);else n.deleteFramebuffer(A.__webglFramebuffer[re]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[re])}else{if(Array.isArray(A.__webglFramebuffer))for(let re=0;re<A.__webglFramebuffer.length;re++)n.deleteFramebuffer(A.__webglFramebuffer[re]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let re=0;re<A.__webglColorRenderbuffer.length;re++)A.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[re]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let le=R.textures;for(let re=0,_e=le.length;re<_e;re++){let xe=i.get(le[re]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(le[re])}i.remove(R)}let j=0;function ae(){j=0}function pe(){return j}function Me(R){j=R}function De(){let R=j;return R>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),j+=1,R}function J(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function ce(R,A){let G=i.get(R);if(R.isVideoTexture&&Et(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let le=R.image;if(le===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(G,R,A);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function ne(R,A){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Ne(G,R,A);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function ue(R,A){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Ne(G,R,A);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function ee(R,A){let G=i.get(R);if(R.version>0&&G.__version!==R.version){tt(G,R,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let he={[lu]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[uu]:n.MIRRORED_REPEAT},Ge={[Pt]:n.NEAREST,[Hu]:n.NEAREST_MIPMAP_NEAREST,[up]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Ox]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},fe={[kx]:n.NEVER,[vp]:n.ALWAYS,[Vx]:n.LESS,[vc]:n.LEQUAL,[Gx]:n.EQUAL,[_p]:n.GEQUAL,[Hx]:n.GREATER,[Wx]:n.NOTEQUAL};function Be(R,A){let G=A.magFilter,le=A.minFilter;if(A.type===kn&&A.format!==Xi&&A.format!==Ki&&e.has("OES_texture_float_linear")===!1&&((G!==Pt||le!==Pt&&le!==Hu)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Pt,le=le!==Pt&&le!==on&&A.mipmaps.length>0?Hu:Pt),n.texParameteri(R,n.TEXTURE_WRAP_S,he[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,he[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,he[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ge[G]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ge[le]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pt||A.minFilter!==up&&A.minFilter!==$i||A.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function We(R,A){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",N),b(A));let le=A.source,re=d.get(le);re===void 0&&(re={},d.set(le,re));let _e=J(A);if(_e!==R.__cacheKey){re[_e]===void 0&&(re[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),re[_e].usedTimes++;let xe=re[R.__cacheKey];xe!==void 0&&(re[R.__cacheKey].usedTimes--,xe.usedTimes===0&&O(A)),R.__cacheKey=_e,R.__webglTexture=re[_e].texture}return G}function Pe(R,A,G){return Math.floor(Math.floor(R/G)/A)}function Fe(R,A,G,le){let _e=R.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,G,le,A.data);else{_e.sort((B,F)=>B.start-F.start);let xe=0;for(let B=1;B<_e.length;B++){let F=_e[xe],se=_e[B],ge=F.start+F.count,Se=Pe(se.start,A.width,4),Te=Pe(F.start,A.width,4);se.start<=ge+1&&Se===Te&&Pe(se.start+se.count-1,A.width,4)===Se?F.count=Math.max(F.count,se.start+se.count-F.start):(++xe,_e[xe]=se)}_e.length=xe+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let B=0,F=_e.length;B<F;B++){let se=_e[B],ge=Math.floor(se.start/4),Se=Math.ceil(se.count/4),Te=ge%A.width,Ce=Math.floor(ge/A.width),Ye=Se,P=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,Te,Ce,Ye,P,G,le,A.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ne(R,A,G){let le=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(le=n.TEXTURE_3D);let re=We(R,A),_e=A.source;t.bindTexture(le,R.__webglTexture,n.TEXTURE0+G);let xe=i.get(_e);if(_e.version!==xe.__version||re===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let P=dt.getPrimaries(dt.workingColorSpace),W=A.colorSpace===Ni?null:dt.getPrimaries(A.colorSpace),$=A.colorSpace===Ni||P===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=y(A.image,!1,r.maxTextureSize);oe=ke(A,oe);let me=s.convert(A.format,A.colorSpace),B=s.convert(A.type),F=T(A.internalFormat,me,B,A.normalized,A.colorSpace,A.isVideoTexture);Be(le,A);let se,ge=A.mipmaps,Se=A.isVideoTexture!==!0,Te=xe.__version===void 0||re===!0,Ce=_e.dataReady,Ye=v(A,oe);if(A.isDepthTexture)F=x(A.format===Ki,A.type),Te&&(Se?t.texStorage2D(n.TEXTURE_2D,1,F,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,F,oe.width,oe.height,0,me,B,null));else if(A.isDataTexture)if(ge.length>0){Se&&Te&&t.texStorage2D(n.TEXTURE_2D,Ye,F,ge[0].width,ge[0].height);for(let P=0,W=ge.length;P<W;P++)se=ge[P],Se?Ce&&t.texSubImage2D(n.TEXTURE_2D,P,0,0,se.width,se.height,me,B,se.data):t.texImage2D(n.TEXTURE_2D,P,F,se.width,se.height,0,me,B,se.data);A.generateMipmaps=!1}else Se?(Te&&t.texStorage2D(n.TEXTURE_2D,Ye,F,oe.width,oe.height),Ce&&Fe(A,oe,me,B)):t.texImage2D(n.TEXTURE_2D,0,F,oe.width,oe.height,0,me,B,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Se&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,F,ge[0].width,ge[0].height,oe.depth);for(let P=0,W=ge.length;P<W;P++)if(se=ge[P],A.format!==ci)if(me!==null)if(Se){if(Ce)if(A.layerUpdates.size>0){let $=Ep(se.width,se.height,A.format,A.type);for(let H of A.layerUpdates){let de=se.data.subarray(H*$/se.data.BYTES_PER_ELEMENT,(H+1)*$/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,H,se.width,se.height,1,me,de)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,0,se.width,se.height,oe.depth,me,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,P,F,se.width,se.height,oe.depth,0,se.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,0,se.width,se.height,oe.depth,me,B,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,P,F,se.width,se.height,oe.depth,0,me,B,se.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Se&&Te&&t.texStorage2D(n.TEXTURE_2D,Ye,F,ge[0].width,ge[0].height);for(let P=0,W=ge.length;P<W;P++)se=ge[P],A.format!==ci?me!==null?Se?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,P,0,0,se.width,se.height,me,se.data):t.compressedTexImage2D(n.TEXTURE_2D,P,F,se.width,se.height,0,se.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ce&&t.texSubImage2D(n.TEXTURE_2D,P,0,0,se.width,se.height,me,B,se.data):t.texImage2D(n.TEXTURE_2D,P,F,se.width,se.height,0,me,B,se.data)}else if(A.isDataArrayTexture)if(Se){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,F,oe.width,oe.height,oe.depth),Ce)if(A.layerUpdates.size>0){let P=Ep(oe.width,oe.height,A.format,A.type);for(let W of A.layerUpdates){let $=oe.data.subarray(W*P/oe.data.BYTES_PER_ELEMENT,(W+1)*P/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,W,oe.width,oe.height,1,me,B,$)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,me,B,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,oe.width,oe.height,oe.depth,0,me,B,oe.data);else if(A.isData3DTexture)Se?(Te&&t.texStorage3D(n.TEXTURE_3D,Ye,F,oe.width,oe.height,oe.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,me,B,oe.data)):t.texImage3D(n.TEXTURE_3D,0,F,oe.width,oe.height,oe.depth,0,me,B,oe.data);else if(A.isFramebufferTexture){if(Te)if(Se)t.texStorage2D(n.TEXTURE_2D,Ye,F,oe.width,oe.height);else{let P=oe.width,W=oe.height;for(let $=0;$<Ye;$++)t.texImage2D(n.TEXTURE_2D,$,F,P,W,0,me,B,null),P>>=1,W>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let P=n.canvas;if(P.getAttribute("content")!=="drawable"&&P.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==P){P.appendChild(oe),h.add(A),P.onpaint=de=>{let be=de.changedElements;for(let Ke of h)be.includes(Ke.image)&&(Ke.needsUpdate=!0)},P.requestPaint();return}let W;try{W=P.getElementImageDefaultSize(oe)}catch(de){if(de.name!=="InvalidStateError")throw de;P.requestPaint();return}let $=Math.ceil(W.width),H=Math.ceil(W.height);if($===0||H===0)return;(Te||R.__width!==$||R.__height!==H)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,$,H,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=$,R.__height=H),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,oe,{width:$,height:H}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Se&&Te){let P=ve(ge[0]);t.texStorage2D(n.TEXTURE_2D,Ye,F,P.width,P.height)}for(let P=0,W=ge.length;P<W;P++)se=ge[P],Se?Ce&&t.texSubImage2D(n.TEXTURE_2D,P,0,0,me,B,se):t.texImage2D(n.TEXTURE_2D,P,F,me,B,se);A.generateMipmaps=!1}else if(Se){if(Te){let P=ve(oe);t.texStorage2D(n.TEXTURE_2D,Ye,F,P.width,P.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,B,oe)}else t.texImage2D(n.TEXTURE_2D,0,F,me,B,oe);M(A)&&A.mipmapsAutoUpdate===!0&&S(le),xe.__version=_e.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function tt(R,A,G){if(A.image.length!==6)return;let le=We(R,A),re=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let _e=i.get(re);if(re.version!==_e.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let xe=dt.getPrimaries(dt.workingColorSpace),ie=A.colorSpace===Ni?null:dt.getPrimaries(A.colorSpace),oe=A.colorSpace===Ni||xe===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,F=[];for(let H=0;H<6;H++)!me&&!B?F[H]=y(A.image[H],!0,r.maxCubemapSize):F[H]=B?A.image[H].image:A.image[H],F[H]=ke(A,F[H]);let se=F[0],ge=s.convert(A.format,A.colorSpace),Se=s.convert(A.type),Te=T(A.internalFormat,ge,Se,A.normalized,A.colorSpace),Ce=A.isVideoTexture!==!0,Ye=_e.__version===void 0||le===!0,P=re.dataReady,W=v(A,se);Be(n.TEXTURE_CUBE_MAP,A);let $;if(A.isDepthTexture){if(Te=x(A.format===Ki,A.type),Ye)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,se.width,se.height);else for(let H=0;H<6;H++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Te,se.width,se.height,0,ge,Se,null)}else if(me){Ce&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,W,Te,se.width,se.height);for(let H=0;H<6;H++){$=F[H].mipmaps;for(let de=0;de<$.length;de++){let be=$[de];A.format!==ci?ge!==null?Ce?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,de,0,0,be.width,be.height,ge,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,de,Te,be.width,be.height,0,be.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,de,0,0,be.width,be.height,ge,Se,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,de,Te,be.width,be.height,0,ge,Se,be.data)}}}else{if($=A.mipmaps,Ce&&Ye){$.length>0&&W++;let H=ve(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,W,Te,H.width,H.height)}for(let H=0;H<6;H++)if(B){Ce?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,F[H].width,F[H].height,ge,Se,F[H].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Te,F[H].width,F[H].height,0,ge,Se,F[H].data);for(let de=0;de<$.length;de++){let Ke=$[de].image[H].image;Ce?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,de+1,0,0,Ke.width,Ke.height,ge,Se,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,de+1,Te,Ke.width,Ke.height,0,ge,Se,Ke.data)}}else{Ce?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,ge,Se,F[H]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Te,ge,Se,F[H]);for(let de=0;de<$.length;de++){let be=$[de];Ce?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,de+1,0,0,ge,Se,be.image[H]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+H,de+1,Te,ge,Se,be.image[H])}}}M(A)&&A.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),_e.__version=re.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Xe(R,A,G,le,re,_e){let xe=s.convert(G.format,G.colorSpace),ie=s.convert(G.type),oe=T(G.internalFormat,xe,ie,G.normalized,G.colorSpace),me=i.get(A),B=i.get(G);if(B.__renderTarget=A,!me.__hasExternalTextures){let F=Math.max(1,A.width>>_e),se=Math.max(1,A.height>>_e);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,_e,oe,F,se,A.depth,0,xe,ie,null):t.texImage2D(re,_e,oe,F,se,0,xe,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,re,B.__webglTexture,0,mt(A)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,re,B.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(R,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let le=A.depthTexture,re=le&&le.isDepthTexture?le.type:null,_e=x(A.stencilBuffer,re),xe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(A),_e,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(A),_e,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,_e,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,R)}else{let le=A.textures;for(let re=0;re<le.length;re++){let _e=le[re],xe=s.convert(_e.format,_e.colorSpace),ie=s.convert(_e.type),oe=T(_e.internalFormat,xe,ie,_e.normalized,_e.colorSpace);ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(A),oe,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(A),oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,oe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(R,A,G){let le=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(A.depthTexture);re.__renderTarget=A;let _e=le?A.depthTexture.image[0]:A.depthTexture.image;(!re.__webglTexture||_e.width!==A.width||_e.height!==A.height)&&(_e.width=A.width,_e.height=A.height,A.depthTexture.needsUpdate=!0),le?ee(A.depthTexture,0):ce(A.depthTexture,0);let xe=re.__webglTexture,ie=mt(A),oe=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,me=A.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Xi)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,oe,xe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,me,oe,xe,0);else if(A.depthTexture.format===Ki)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,oe,xe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,me,oe,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(R){let A=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let le=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),le){let re=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),A.__depthDisposeCallback=re}A.__boundDepthTexture=le}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let le=0;le<6;le++)qe(A.__webglFramebuffer[le],R,le);else R.texture.mipmaps.length>0?qe(A.__webglFramebuffer[0],R,0):qe(A.__webglFramebuffer,R,0);else if(G){A.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[le]),A.__webglDepthbuffer[le]===void 0)A.__webglDepthbuffer[le]=n.createRenderbuffer(),je(A.__webglDepthbuffer[le],R,!1);else{let re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,_e)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),je(A.__webglDepthbuffer,R,!1);else{let re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(R,A,G){let le=i.get(R);A!==void 0&&Xe(le.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&$e(R)}function rt(R){let A=R.texture,G=i.get(R),le=i.get(A);R.addEventListener("dispose",L),b(R);let re=R.textures,_e=R.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(xe||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=A.version,o.memory.textures++),_e){G.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0){G.__webglFramebuffer[ie]=[];for(let oe=0;oe<A.mipmaps.length;oe++)G.__webglFramebuffer[ie][oe]=n.createFramebuffer()}else G.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let ie=0;ie<A.mipmaps.length;ie++)G.__webglFramebuffer[ie]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ie=0,oe=re.length;ie<oe;ie++){let me=i.get(re[ie]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ye(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ie=0;ie<re.length;ie++){let oe=re[ie];G.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);let me=s.convert(oe.format,oe.colorSpace),B=s.convert(oe.type),F=T(oe.internalFormat,me,B,oe.normalized,oe.colorSpace,R.isXRRenderTarget===!0),se=mt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,F,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,G.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),je(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Be(n.TEXTURE_CUBE_MAP,A);for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Xe(G.__webglFramebuffer[ie][oe],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,oe);else Xe(G.__webglFramebuffer[ie],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(A)?S(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ie=0,oe=re.length;ie<oe;ie++){let me=re[ie],B=i.get(me),F=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,B.__webglTexture),Be(F,me),Xe(G.__webglFramebuffer,R,me,n.COLOR_ATTACHMENT0+ie,F,0),M(me)&&S(F)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,le.__webglTexture),Be(ie,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Xe(G.__webglFramebuffer[oe],R,A,n.COLOR_ATTACHMENT0,ie,oe);else Xe(G.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,ie,0);M(A)?S(ie):A.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&$e(R)}function U(R){let A=R.textures;for(let G=0,le=A.length;G<le;G++){let re=A[G];if(M(re)&&re.mipmapsAutoUpdate===!0){let _e=w(R),xe=i.get(re).__webglTexture;t.bindTexture(_e,xe),S(_e),t.unbindTexture()}}}let at=[];function ct(R){if(R.samples>0){if(ye(R)===!1){let A=R.textures,G=R.width,le=R.height,re=n.COLOR_BUFFER_BIT,_e=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(R),ie=A.length>1;if(ie)for(let me=0;me<A.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<A.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let B=i.get(A[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,G,le,0,0,G,le,re,n.NEAREST),c===!0&&(at.length=0,at.push(n.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&at.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let me=0;me<A.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let B=i.get(A[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function mt(R){return Math.min(r.maxSamples,R.samples)}function ye(R){let A=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Et(R){let A=o.render.frame;u.get(R)!==A&&(u.set(R,A),R.update())}function ke(R,A){let G=R.colorSpace,le=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ga&&G!==Ni&&(dt.getTransfer(G)===bt?(le!==ci||re!==qn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",G)),A}function ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=ae,this.getTextureUnits=pe,this.setTextureUnits=Me,this.setTexture2D=ce,this.setTexture2DArray=ne,this.setTexture3D=ue,this.setTextureCube=ee,this.rebindTextures=st,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=ye,this.dispose=k}function W2(n,e){function t(i,r=Ni){let s,o=dt.getTransfer(r);if(i===qn)return n.UNSIGNED_BYTE;if(i===Xu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hp)return n.BYTE;if(i===fp)return n.SHORT;if(i===Wo)return n.UNSIGNED_SHORT;if(i===Wu)return n.INT;if(i===zn)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===mp)return n.ALPHA;if(i===gp)return n.RGB;if(i===ci)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===ju)return n.RED;if(i===Yu)return n.RED_INTEGER;if(i===Sr)return n.RG;if(i===Zu)return n.RG_INTEGER;if(i===$u)return n.RGBA_INTEGER;if(i===dc||i===pc||i===mc||i===gc)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===dc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===dc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ku||i===Ju||i===Qu||i===eh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ku)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ju)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===th||i===nh||i===ih||i===rh||i===sh||i===xc||i===oh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===th||i===nh)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ih)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===rh)return s.COMPRESSED_R11_EAC;if(i===sh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xc)return s.COMPRESSED_RG11_EAC;if(i===oh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ah||i===ch||i===lh||i===uh||i===hh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===vh||i===yh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ah)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ch)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ph)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_h)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mh||i===Sh||i===bh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Mh)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wh||i===Th||i===_c||i===Ah)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ah)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q2=`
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

}`,Gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ec(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:X2,fragmentShader:q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new yr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hp=class extends qi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new Gp,_={},y=t.getContextAttributes(),M=null,S=null,w=[],T=[],x=new we,v=null,b=null,E=new vn;E.viewport=new Ze;let N=new vn;N.viewport=new Ze;let L=[E,N],D=new ku,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=w[J];return ce===void 0&&(ce=new No,w[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=w[J];return ce===void 0&&(ce=new No,w[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=w[J];return ce===void 0&&(ce=new No,w[J]=ce),ce.getHandSpace()};function Z(J){let ce=T.indexOf(J.inputSource);if(ce===-1)return;let ne=w[ce];ne!==void 0&&(ne.update(J.inputSource,J.frame,l||o),ne.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Y);for(let J=0;J<w.length;J++){let ce=T[J];ce!==null&&(T[J]=null,w[J].disconnect(ce))}I=null,k=null,m.reset();for(let J in _)delete _[J];if(e.setRenderTarget(M),d=null,f=null,h=null,r=null,S=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),b!==null){let J=b.camera;J.fov=b.fov,J.zoom=b.zoom,J.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ue=null,ee=null;y.depth&&(ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Ki:Xi,ue=y.stencil?Is:zn);let he={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(he),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new gn(f.textureWidth,f.textureHeight,{format:ci,type:qn,depthTexture:new ri(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new gn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let ce=0;ce<J.removed.length;ce++){let ne=J.removed[ce],ue=T.indexOf(ne);ue>=0&&(T[ue]=null,w[ue].disconnect(ne))}for(let ce=0;ce<J.added.length;ce++){let ne=J.added[ce],ue=T.indexOf(ne);if(ue===-1){for(let he=0;he<w.length;he++)if(he>=T.length){T.push(ne),ue=he;break}else if(T[he]===null){T[he]=ne,ue=he;break}if(ue===-1)break}let ee=w[ue];ee&&ee.connect(ne)}}function j(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ce=J.near,ne=J.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),D.near=N.near=E.near=ce,D.far=N.far=E.far=ne,(I!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,k=D.far),D.layers.mask=J.layers.mask|6,E.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let ue=J.parent,ee=D.cameras;j(D,ue);for(let he=0;he<ee.length;he++)j(ee[he],ue);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),b===null&&J.isPerspectiveCamera&&(b={camera:J,fov:J.fov,zoom:J.zoom}),ae(J,D,ue)};function ae(J,ce,ne){ne===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(ne.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=fu*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return _[J]};let pe=null;function Me(J,ce){if(u=ce.getViewerPose(l||o),p=ce,u!==null){let ne=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ue=!1;ne.length!==D.cameras.length&&(D.cameras.length=0,ue=!0);for(let fe=0;fe<ne.length;fe++){let Be=ne[fe],We=null;if(d!==null)We=d.getViewport(Be);else{let Fe=h.getViewSubImage(f,Be);We=Fe.viewport,fe===0&&(e.setRenderTargetTextures(S,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(S))}let Pe=L[fe];Pe===void 0&&(Pe=new vn,Pe.layers.enable(fe),Pe.viewport=new Ze,L[fe]=Pe),Pe.matrix.fromArray(Be.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Be.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(We.x,We.y,We.width,We.height),fe===0&&(D.matrix.copy(Pe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ue===!0&&D.cameras.push(Pe)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let fe=h.getDepthInformation(ne[0]);fe&&fe.isValid&&fe.texture&&m.init(fe,r.renderState)}if(ee&&ee.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<ne.length;fe++){let Be=ne[fe].camera;if(Be){let We=_[Be];We||(We=new ec,_[Be]=We);let Pe=h.getCameraImage(Be);We.sourceTexture=Pe}}}}for(let ne=0;ne<w.length;ne++){let ue=T[ne],ee=w[ne];ue!==null&&ee!==void 0&&ee.update(ue,ce,l||o)}pe&&pe(J,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),p=null}let De=new w_;De.setAnimationLoop(Me),this.setAnimationLoop=function(J){pe=J},this.dispose=function(){}}},j2=new wt,N_=new nt;N_.set(-1,0,0,0,1,0,0,0,1);function Y2(n,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,wp(n)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function r(m,_,y,M,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),h(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),f(m,_),_.isMeshPhysicalMaterial&&d(m,_,S)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),g(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?c(m,_,y,M):_.isSpriteMaterial?l(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Bn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Bn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=e.get(_),M=y.envMap,S=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(j2.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(N_),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function c(m,_,y,M){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=M*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function l(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function h(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function d(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Bn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let y=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Z2(n,e,t,i){let r={},s={};function o(y,M){let S=M.program;i.uniformBlockBinding(y,S,r[y.id])}function a(y,M){let S=r[y.id];S===void 0&&(p(y),S=c(y),r[y.id]=S,y.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(y,w);let T=e.render.frame;s[y.id]!==T&&(l(y),s[y.id]=T)}function c(y){let M=n.createBuffer(),S=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(y){let M=r[y.id],S=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,x=S.length;T<x;T++){let v=S[T];if(Array.isArray(v))for(let b=0,E=v.length;b<E;b++)u(v[b],T,b,w);else u(v,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,M,S,w){if(f(y,M,S,w)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let v=0;for(let b=0;b<x.length;b++){let E=x[b],N=g(E,!0);h(E,y.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function h(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function f(y,M,S,w){let T=y.value,x=M+"_"+S;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let v=w[x],b=!1;for(let E=0;E<T.length;E++)d(T[E],v,E)===!0&&(b=!0);return b}return d(T,w,x)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let w=M[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let M=y.uniforms,S=0,w=16;for(let x=0,v=M.length;x<v;x++){let b=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,N=b.length;E<N;E++){let L=b[E],D=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(M[x])||Array.isArray(L.value),k=S;for(let O=0,Y=D.length;O<Y;O++){let j=D[O],ae=g(j,I),pe=S%w,Me=pe%ae.boundary,De=pe+Me;S+=Me,De!==0&&w-De<ae.storage&&(S+=w-De),O===0&&(k=S),S+=ae.storage}let Z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Z((S-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let T=S%w;return T>0&&(S+=w-T),y.__size=S,y.__cache={},this}function g(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let M=y.target;M.removeEventListener("dispose",m),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function _(){for(let y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:_}}var $2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function K2(){return Ji===null&&(Ji=new _r($2,16,16,Sr,Si),Ji.name="DFG_LUT",Ji.minFilter=on,Ji.magFilter=on,Ji.wrapS=Hi,Ji.wrapT=Hi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var bc=class{constructor(e={}){let{canvas:t=qx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=d,m=new Set([$u,Zu,Yu]),_=new Set([qn,zn,Wo,Is,Xu,qu]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,x=[],v=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,L=null,D=null,I=null,k=null;this._outputColorSpace=Fn;let Z=0,O=0,Y=null,j=-1,ae=null,pe=new Ze,Me=new Ze,De=null,J=new ht(0),ce=0,ne=t.width,ue=t.height,ee=1,he=null,Ge=null,fe=new Ze(0,0,ne,ue),Be=new Ze(0,0,ne,ue),We=!1,Pe=new Xr,Fe=new xu,Ne=!1,tt=!1,Xe=new wt,je=new q,qe=new Ze,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function rt(){return Y===null?ee:1}let U=i;function at(C,z){return t.getContext(C,z)}let ct,mt,ye,Et,ke,ve,R,A,G,le,re,_e,xe,ie,oe,me,B,F,se,ge,Se,Te,Ce;try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",H,!1),U===null){let z="webgl2";if(U=at(z,C),U===null)throw at(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(C){throw t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",H,!1),Je("WebGLRenderer: "+C.message),C}function Ye(){ct=new cA(U),ct.init(),Se=new W2(U,ct),mt=new KT(U,ct,e,Se),ye=new G2(U,ct),mt.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),D=U.createFramebuffer(),I=U.createFramebuffer(),k=U.createFramebuffer(),Et=new hA(U),ke=new C2,ve=new H2(U,ct,ye,ke,mt,Se,Et),R=new aA(E),A=new ub(U),Te=new ZT(U,A),G=new lA(U,A,Et,Te),le=new dA(U,G,A,Te,Et),F=new fA(U,mt,ve),oe=new JT(ke),re=new E2(E,R,ct,mt,Te,oe),_e=new Y2(E,ke),xe=new P2,ie=new O2(ct),B=new YT(E,R,ye,le,p,c),me=new V2(E,le,mt),Ce=new Z2(U,Et,mt,ye),se=new $T(U,ct,Et),ge=new uA(U,ct,Et),Et.programs=re.programs,E.capabilities=mt,E.extensions=ct,E.properties=ke,E.renderLists=xe,E.shadowMap=me,E.state=ye,E.info=Et}g!==qn&&(b=new mA(g,t.width,t.height,a,r,s));let P=new Hp(E,U);this.xr=P,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(C){C===void 0||C===ee||(ee=C,this.setSize(ne,ue,!1))},this.getSize=function(C){return C.set(ne,ue)},this.setSize=function(C,z,te=!0){if(P.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=C,ue=z,t.width=Math.floor(C*ee),t.height=Math.floor(z*ee),te===!0&&(t.style.width=C+"px",t.style.height=z+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(ne*ee,ue*ee).floor()},this.setDrawingBufferSize=function(C,z,te){ne=C,ue=z,ee=te,t.width=Math.floor(C*te),t.height=Math.floor(z*te),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(g===qn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(pe)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,z,te,K){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,z,te,K),ye.viewport(pe.copy(fe).multiplyScalar(rt()).round())},this.getScissor=function(C){return C.copy(Be)},this.setScissor=function(C,z,te,K){C.isVector4?Be.set(C.x,C.y,C.z,C.w):Be.set(C,z,te,K),ye.scissor(Me.copy(Be).multiplyScalar(rt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(C){ye.setScissorTest(We=C)},this.setOpaqueSort=function(C){he=C},this.setTransparentSort=function(C){Ge=C},this.getClearColor=function(C){return C.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,te=!0){let K=0;if(C){let Q=!1;if(Y!==null){let Ae=Y.texture.format;Q=m.has(Ae)}if(Q){let Ae=Y.texture.type,Oe=_.has(Ae),Ee=B.getClearColor(),Ie=B.getClearAlpha(),He=Ee.r,et=Ee.g,ft=Ee.b;Oe?(y[0]=He,y[1]=et,y[2]=ft,y[3]=Ie,U.clearBufferuiv(U.COLOR,0,y)):(M[0]=He,M[1]=et,M[2]=ft,M[3]=Ie,U.clearBufferiv(U.COLOR,0,M))}else K|=U.COLOR_BUFFER_BIT}z&&(K|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",H,!1),b!==null&&b.dispose(),B.dispose(),xe.dispose(),ie.dispose(),ve.dispose(),ke.dispose(),R.dispose(),le.dispose(),G.dispose(),Te.dispose(),Ce.dispose(),re.dispose(),P.dispose(),P.removeEventListener("sessionstart",Wt),P.removeEventListener("sessionend",At),en.stop()};function W(C){C.preventDefault(),Mp("WebGLRenderer: Context Lost."),N=!0}function $(){Mp("WebGLRenderer: Context Restored."),N=!1;let C=Et.autoReset,z=me.enabled,te=me.autoUpdate,K=me.needsUpdate,Q=me.type;Ye(),Et.autoReset=C,me.enabled=z,me.autoUpdate=te,me.needsUpdate=K,me.type=Q}function H(C){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function de(C){let z=C.target;z.removeEventListener("dispose",de),be(z)}function be(C){Ke(C),ke.remove(C)}function Ke(C){let z=ke.get(C).programs;z!==void 0&&(z.forEach(function(te){re.releaseProgram(te)}),(C.isShaderMaterial||C.isNodeMaterial)&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,te,K,Q,Ae){z===null&&(z=$e);let Oe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ee=Sl(C,z,te,K,Q);ye.setMaterial(K,Oe);let Ie=te.index,He=1;if(K.wireframe===!0){if(Ie=G.getWireframeAttribute(te),Ie===void 0)return;He=2}let et=te.drawRange,ft=te.attributes.position,ze=et.start*He,lt=(et.start+et.count)*He;Ae!==null&&(ze=Math.max(ze,Ae.start*He),lt=Math.min(lt,(Ae.start+Ae.count)*He)),Ie!==null?(ze=Math.max(ze,0),lt=Math.min(lt,Ie.count)):ft!=null&&(ze=Math.max(ze,0),lt=Math.min(lt,ft.count));let $t=lt-ze;if($t<0||$t===1/0)return;Te.setup(Q,K,Ee,te,Ie);let Bt,Lt=se;if(Ie!==null&&(Bt=A.get(Ie),Lt=ge,Lt.setIndex(Bt)),Q.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*rt()),Lt.setMode(U.LINES)):Lt.setMode(U.TRIANGLES);else if(Q.isLine){let Tn=K.linewidth;Tn===void 0&&(Tn=1),ye.setLineWidth(Tn*rt()),Q.isLineSegments?Lt.setMode(U.LINES):Q.isLineLoop?Lt.setMode(U.LINE_LOOP):Lt.setMode(U.LINE_STRIP)}else Q.isPoints?Lt.setMode(U.POINTS):Q.isSprite&&Lt.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Tn=Q._multiDrawStarts,Ue=Q._multiDrawCounts,Nn=Q._multiDrawCount,St=Ie?A.get(Ie).bytesPerElement:1,vs=ke.get(K).currentProgram.getUniforms();for(let An=0;An<Nn;An++)vs.setValue(U,"_gl_DrawID",An),Lt.render(Tn[An]/St,Ue[An])}else if(Q.isInstancedMesh)Lt.renderInstances(ze,$t,Q.count);else if(te.isInstancedBufferGeometry){let Tn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ue=Math.min(te.instanceCount,Tn);Lt.renderInstances(ze,$t,Ue)}else Lt.render(ze,$t)};function Ct(C,z,te,K){L!==null&&C.isNodeMaterial&&L.setObject(K,C),Ne===!0&&oe.setState(C,te,!1),C.transparent===!0&&C.side===ai&&C.forceSinglePass===!1?(C.side=Bn,C.needsUpdate=!0,wn(C,z,K),C.side=Li,C.needsUpdate=!0,wn(C,z,K),C.side=ai):wn(C,z,K)}this.compile=function(C,z,te=null){te===null&&(te=C),L!==null&&L.renderStart(C,z,te),T=ie.get(te),T.init(z),v.push(T),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),C!==te&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),tt=this.localClippingEnabled,Ne=oe.init(this.clippingPlanes,tt),Ne===!0&&oe.setGlobalState(this.clippingPlanes,z),L!==null&&me.render(T.state.shadowsArray,te,z);let K=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ae=Q.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){let Ee=Ae[Oe];Ct(Ee,te,z,Q),K.add(Ee)}else Ct(Ae,te,z,Q),K.add(Ae)}),T=v.pop(),L!==null&&L.renderEnd(),K},this.compileAsync=function(C,z,te=null){let K=this.compile(C,z,te);return new Promise(Q=>{function Ae(){if(K.forEach(function(Oe){let Ie=ke.get(Oe).currentProgram;(Ie===void 0||Ie.isReady())&&K.delete(Oe)}),K.size===0){Q(C);return}setTimeout(Ae,10)}ct.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let xt=null;function gt(C){xt&&xt(C)}function Wt(){en.stop()}function At(){en.start()}let en=new w_;en.setAnimationLoop(gt),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(C){xt=C,P.setAnimationLoop(C),C===null?en.stop():en.start()},P.addEventListener("sessionstart",Wt),P.addEventListener("sessionend",At),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(C,z);let te=P.enabled===!0&&P.isPresenting===!0,K=b!==null&&(Y===null||te)&&b.begin(E,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(P.cameraAutoUpdate===!0&&P.updateCamera(z),z=P.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,z,Y),T=ie.get(C,v.length),T.init(z),T.state.textureUnits=ve.getTextureUnits(),v.push(T),Xe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Fe.setFromArrayCamera(z):Pe.setFromProjectionMatrix(Xe,Mi,z.reversedDepth),tt=this.localClippingEnabled,Ne=oe.init(this.clippingPlanes,tt),w=xe.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,P.enabled===!0&&P.isPresenting===!0){let Oe=E.xr.getDepthSensingMesh();Oe!==null&&Ut(Oe,z,-1/0,E.sortObjects)}Ut(C,z,0,E.sortObjects),w.finish(),L!==null&&L.updateLights(T.state.lightsArray),E.sortObjects===!0&&w.sort(he,Ge),st=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,st&&B.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&oe.beginShadows();let Q=T.state.shadowsArray;if(me.render(Q,C,z),Ne===!0&&oe.endShadows(),(K&&b.hasRenderPass())===!1){let Oe=w.opaque,Ee=w.transmissive;if(T.setupLights(),z.isArrayCamera){let Ie=z.cameras;if(Ee.length>0)for(let He=0,et=Ie.length;He<et;He++){let ft=Ie[He];Ve(Oe,Ee,C,ft)}st&&B.render(C);for(let He=0,et=Ie.length;He<et;He++){let ft=Ie[He];X(w,C,ft,ft.viewport)}}else Ee.length>0&&Ve(Oe,Ee,C,z),st&&B.render(C),X(w,C,z)}Y!==null&&O===0&&(ve.updateMultisampleRenderTarget(Y),ve.updateRenderTargetMipmap(Y)),K&&b.end(E),C.isScene===!0&&C.onAfterRender(E,C,z),Te.resetDefaultState(),j=-1,ae=null,v.pop(),v.length>0?(T=v[v.length-1],ve.setTextureUnits(T.state.textureUnits),Ne===!0&&oe.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,L!==null&&L.renderEnd()};function Ut(C,z,te,K){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let Oe=z.isArrayCamera?Fe:Pe;if(!C.frustumCulled||C.intersectsFrustum(Oe)){K&&qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Xe);let Ee=le.update(C),Ie=C.material;Ie.visible&&w.push(C,Ee,Ie,te,qe.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let Oe=z.isArrayCamera?Fe:Pe;if(!C.frustumCulled||C.intersectsFrustum(Oe)){let Ee=le.update(C),Ie=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),qe.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),qe.copy(Ee.boundingSphere.center)),qe.applyMatrix4(C.matrixWorld).applyMatrix4(Xe)),Array.isArray(Ie)){let He=Ee.groups;for(let et=0,ft=He.length;et<ft;et++){let ze=He[et],lt=Ie[ze.materialIndex];lt&&lt.visible&&w.push(C,Ee,lt,te,qe.z,ze,z)}}else Ie.visible&&w.push(C,Ee,Ie,te,qe.z,null,z)}}}let Ae=C.children;for(let Oe=0,Ee=Ae.length;Oe<Ee;Oe++)Ut(Ae[Oe],z,te,K)}function X(C,z,te,K){let{opaque:Q,transmissive:Ae,transparent:Oe}=C;T.setupLightsView(te),Ne===!0&&oe.setGlobalState(E.clippingPlanes,te),K&&ye.viewport(pe.copy(K)),Q.length>0&&ot(Q,z,te),Ae.length>0&&ot(Ae,z,te),Oe.length>0&&ot(Oe,z,te),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Ve(C,z,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){let ze=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new gn(1,1,{generateMipmaps:!0,type:ze?Si:qn,minFilter:$i,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Ae=T.state.transmissionRenderTarget[K.id],Oe=K.viewport||pe;Ae.setSize(Oe.z*E.transmissionResolutionScale,Oe.w*E.transmissionResolutionScale);let Ee=E.getRenderTarget(),Ie=E.getActiveCubeFace(),He=E.getActiveMipmapLevel();E.setRenderTarget(Ae),E.getClearColor(J),ce=E.getClearAlpha(),ce<1&&E.setClearColor(16777215,.5),E.clear(),st&&B.render(te);let et=E.toneMapping;E.toneMapping=Zi;let ft=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),Ne===!0&&oe.setGlobalState(E.clippingPlanes,K),ot(C,te,K),ve.updateMultisampleRenderTarget(Ae),ve.updateRenderTargetMipmap(Ae),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let lt=0,$t=z.length;lt<$t;lt++){let Bt=z[lt],{object:Lt,geometry:Tn,material:Ue,group:Nn}=Bt;if(Ue.side===ai&&Lt.layers.test(K.layers)){let St=Ue.side;Ue.side=Bn,Ue.needsUpdate=!0,zt(Lt,te,K,Tn,Ue,Nn),Ue.side=St,Ue.needsUpdate=!0,ze=!0}}ze===!0&&(ve.updateMultisampleRenderTarget(Ae),ve.updateRenderTargetMipmap(Ae))}E.setRenderTarget(Ee,Ie,He),E.setClearColor(J,ce),ft!==void 0&&(K.viewport=ft),E.toneMapping=et}function ot(C,z,te){let K=z.isScene===!0?z.overrideMaterial:null;for(let Q=0,Ae=C.length;Q<Ae;Q++){let Oe=C[Q],{object:Ee,geometry:Ie,group:He}=Oe,et=Oe.material;et.allowOverride===!0&&K!==null&&(et=K),Ee.layers.test(te.layers)&&zt(Ee,z,te,Ie,et,He)}}function zt(C,z,te,K,Q,Ae){L!==null&&Q.isNodeMaterial&&L.setObject(C,Q),C.onBeforeRender(E,z,te,K,Q,Ae),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(E,z,te,K,C,Ae),Q.transparent===!0&&Q.side===ai&&Q.forceSinglePass===!1?(Q.side=Bn,Q.needsUpdate=!0,E.renderBufferDirect(te,z,K,Q,C,Ae),Q.side=Li,Q.needsUpdate=!0,E.renderBufferDirect(te,z,K,Q,C,Ae),Q.side=ai):E.renderBufferDirect(te,z,K,Q,C,Ae),C.onAfterRender(E,z,te,K,Q,Ae)}function Dt(C){let z=0;for(let te of C)te.texture!==null&&z++;return z}function wn(C,z,te){z.isScene!==!0&&(z=$e);let K=ke.get(C),Q=T.state.lights,Ae=T.state.shadowsArray,Oe=Q.state.version,Ee=re.getParameters(C,Q.state,Ae,z,te,T.state.lightProbeGridArray),Ie=re.getProgramCacheKey(Ee),He=K.programs;K.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,K.fog=z.fog;let et=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;K.envMap=R.get(C.envMap||K.environment,et),K.envMapRotation=K.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",de),He=new Map,K.programs=He,K.programVariants=new Map);let ft=He.get(Ie);if(ft!==void 0){if(K.currentProgram===ft&&K.lightsStateVersion===Oe)return vi(C,Ee),ft}else Ee.uniforms=re.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,te,Ee),C.onBeforeCompile(Ee,E),ft=re.acquireProgram(Ee,Ie),He.set(Ie,ft),K.uniforms=Ee.uniforms;let ze=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=oe.uniform),vi(C,Ee),K.needsLights=KM(C),K.lightsStateVersion=Oe,K.needsLights&&(ze.ambientLightColor.value=Q.state.ambient,ze.sunLights.value=Q.state.sun,ze.sunLightShadows.value=Q.state.sunShadow,ze.directionalLights.value=Q.state.directional,ze.directionalLightShadows.value=Q.state.directionalShadow,ze.spotLights.value=Q.state.spot,ze.spotLightShadows.value=Q.state.spotShadow,ze.rectAreaLights.value=Q.state.rectArea,ze.ltc_1.value=Q.state.rectAreaLTC1,ze.ltc_2.value=Q.state.rectAreaLTC2,ze.pointLights.value=Q.state.point,ze.pointLightShadows.value=Q.state.pointShadow,ze.hemisphereLights.value=Q.state.hemi,ze.sunShadowMatrix.value=Q.state.sunShadowMatrix,ze.sunShadowCascade.value=Q.state.sunShadowCascade,ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ze.spotLightMatrix.value=Q.state.spotLightMatrix,ze.spotLightMap.value=Q.state.spotLightMap,ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=Dt(T.state.lightProbeGridArray),K.currentProgram=ft,K.uniformsList=null,ft}function ti(C,z,te,K,Q){let Ae=ke.get(C),Oe=Ae.currentProgram.id+","+K+","+Q,Ee=Ae.programVariants.get(Oe);return Ee===void 0?(Ee=wn(C,z,te),Ae.programVariants.set(Oe,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=K,Ae.toneMapping=Q),Ee}function lr(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=qo.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function vi(C,z){let te=ke.get(C);te.outputColorSpace=z.outputColorSpace,te.batching=z.batching,te.batchingColor=z.batchingColor,te.instancing=z.instancing,te.instancingColor=z.instancingColor,te.instancingMorph=z.instancingMorph,te.skinning=z.skinning,te.morphTargets=z.morphTargets,te.morphNormals=z.morphNormals,te.morphColors=z.morphColors,te.morphTargetsCount=z.morphTargetsCount,te.numClippingPlanes=z.numClippingPlanes,te.numIntersection=z.numClipIntersection,te.vertexAlphas=z.vertexAlphas,te.vertexTangents=z.vertexTangents,te.toneMapping=z.toneMapping}function Sl(C,z,te,K,Q){z.isScene!==!0&&(z=$e),ve.resetTextureUnits();let Ae=z.fog,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?z.environment:null,Ee=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:dt.workingColorSpace,Ie=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,He=R.get(K.envMap||Oe,Ie),et=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ft=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!te.morphAttributes.position,lt=!!te.morphAttributes.normal,$t=!!te.morphAttributes.color,Bt=Zi;K.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Bt=E.toneMapping);let Lt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Tn=Lt!==void 0?Lt.length:0,Ue=ke.get(K),Nn=T.state.lights;if(Ne===!0&&(tt===!0||C!==ae)){let kt=C===ae&&K.id===j;oe.setState(K,C,kt)}let St=!1,vs=!1;K.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Nn.state.version||Q.isBatchedMesh&&Ue.batching===!1||!Q.isBatchedMesh&&Ue.batching===!0||Q.isBatchedMesh&&Ue.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ue.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ue.instancing===!1||!Q.isInstancedMesh&&Ue.instancing===!0||Q.isSkinnedMesh&&Ue.skinning===!1||!Q.isSkinnedMesh&&Ue.skinning===!0||Q.isInstancedMesh&&Ue.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ue.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ue.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ue.instancingMorph===!1&&Q.morphTexture!==null||Ue.envMap!==He||K.fog===!0&&Ue.fog!==Ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==oe.numPlanes||Ue.numIntersection!==oe.numIntersection)||Ue.vertexAlphas!==et||Ue.vertexTangents!==ft||Ue.morphTargets!==ze||Ue.morphNormals!==lt||Ue.morphColors!==$t||Ue.morphTargetsCount!==Tn||Ue.numLightProbeGrids!==Dt(T.state.lightProbeGridArray)?St=!0:(Ue.outputColorSpace!==Ee||Ue.toneMapping!==Bt)&&(vs=!0):(St=!0,Ue.__version=K.version);let An=Ue.currentProgram;(St===!0||vs===!0)&&(An=vs===!0?ti(K,z,Q,Ee,Bt):wn(K,z,Q),L&&K.isNodeMaterial&&L.onUpdateProgram(K,An,Ue));let bl=!1,Or=!1,ys=!1,_t=An.getUniforms(),mn=Ue.uniforms;if(ye.useProgram(An.program)&&(bl=!0,Or=!0,ys=!0),K.id!==j&&(j=K.id,Or=!0),bl||ae!==C){ye.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(U,"projectionMatrix",C.projectionMatrix),_t.setValue(U,"viewMatrix",C.matrixWorldInverse);let ln=_t.map.cameraPosition;ln!==void 0&&ln.setValue(U,je.setFromMatrixPosition(C.matrixWorld)),mt.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&_t.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),ae!==C&&(ae=C,Or=!0,ys=!0)}if(Ue.needsLights&&(Nn.state.sunShadowMap.length>0&&_t.setValue(U,"sunShadowMap",Nn.state.sunShadowMap,ve),Nn.state.directionalShadowMap.length>0&&_t.setValue(U,"directionalShadowMap",Nn.state.directionalShadowMap,ve),Nn.state.spotShadowMap.length>0&&_t.setValue(U,"spotShadowMap",Nn.state.spotShadowMap,ve),Nn.state.pointShadowMap.length>0&&_t.setValue(U,"pointShadowMap",Nn.state.pointShadowMap,ve)),Q.isSkinnedMesh){_t.setOptional(U,Q,"bindMatrix"),_t.setOptional(U,Q,"bindMatrixInverse");let kt=Q.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),_t.setValue(U,"boneTexture",kt.boneTexture,ve))}Q.isBatchedMesh&&(_t.setOptional(U,Q,"batchingTexture"),_t.setValue(U,"batchingTexture",Q._matricesTexture,ve),_t.setOptional(U,Q,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",Q._indirectTexture,ve),_t.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",Q._colorsTexture,ve));let Ei=te.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&F.update(Q,te,An),(Or||Ue.receiveShadow!==Q.receiveShadow)&&(Ue.receiveShadow=Q.receiveShadow,_t.setValue(U,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&z.environment!==null&&(mn.envMapIntensity.value=z.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=K2()),Or){if(_t.setValue(U,"toneMappingExposure",E.toneMappingExposure),Ue.needsLights&&$M(mn,ys),Ae&&K.fog===!0&&_e.refreshFogUniforms(mn,Ae),_e.refreshMaterialUniforms(mn,K,ee,ue,T.state.transmissionRenderTarget[C.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let kt=S,ln=0;for(let ki of T.state.lightProbeGridArray)ki.texture!==null&&(kt.textures[ln]=ki.texture,kt.min[ln]=ki.boundingBox.min,kt.max[ln]=ki.boundingBox.max,kt.resolution[ln]=ki.resolution,kt.intensity[ln]=ki.intensity,ln++);for(let ki in kt)kt[ki].length=ln;mn.probesSH.value=kt.textures,mn.probesMin.value=kt.min,mn.probesMax.value=kt.max,mn.probesResolution.value=kt.resolution,mn.probesIntensity.value=kt.intensity}qo.upload(U,lr(Ue),mn,ve)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(qo.upload(U,lr(Ue),mn,ve),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&_t.setValue(U,"center",Q.center),_t.setValue(U,"modelViewMatrix",Q.modelViewMatrix),_t.setValue(U,"normalMatrix",Q.normalMatrix),_t.setValue(U,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let kt=K.uniformsGroups;for(let ln=0,ki=kt.length;ln<ki;ln++){let Rg=kt[ln];Ce.update(Rg,An),Ce.bind(Rg,An)}}return An}function $M(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function KM(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,z,te){let K=ke.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ke.get(C.texture).__webglTexture=z,ke.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let te=ke.get(C);te.__webglFramebuffer=z,te.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,te=0){Y=C,Z=z,O=te;let K=null,Q=!1,Ae=!1;if(C){let Ee=ke.get(C);if(Ee.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(U.FRAMEBUFFER,Ee.__webglFramebuffer),pe.copy(C.viewport),Me.copy(C.scissor),De=C.scissorTest,ye.viewport(pe),ye.scissor(Me),ye.setScissorTest(De),j=-1;return}else if(Ee.__webglFramebuffer===void 0)ve.setupRenderTarget(C);else if(Ee.__hasExternalTextures)ve.rebindTextures(C,ke.get(C.texture).__webglTexture,ke.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let et=C.depthTexture;if(Ee.__boundDepthTexture!==et){if(et!==null&&ke.has(et)&&(C.width!==et.image.width||C.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(C)}}let Ie=C.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);let He=ke.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(He[z])?K=He[z][te]:K=He[z],Q=!0):C.samples>0&&ve.useMultisampledRTT(C)===!1?K=ke.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?K=He[te]:K=He,pe.copy(C.viewport),Me.copy(C.scissor),De=C.scissorTest}else pe.copy(fe).multiplyScalar(ee).round(),Me.copy(Be).multiplyScalar(ee).round(),De=We;if(te!==0&&(K=D),ye.bindFramebuffer(U.FRAMEBUFFER,K)&&ye.drawBuffers(C,K),ye.viewport(pe),ye.scissor(Me),ye.setScissorTest(De),Q){let Ee=ke.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ee.__webglTexture,te)}else if(Ae){let Ee=z;for(let Ie=0;Ie<C.textures.length;Ie++){let He=ke.get(C.textures[Ie]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ie,He.__webglTexture,te,Ee)}}else if(C!==null&&te!==0){let Ee=ke.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,te)}j=-1};function Cg(C){let z=ke.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=mt.textureFormatReadable(C.format),z.__typeReadable=mt.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,te,K,Q,Ae,Oe,Ee=0){if(!(C&&C.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ke.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ie=Ie[Oe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let He=ye.getBoundFramebuffer(U.READ_FRAMEBUFFER);ye.bindFramebuffer(U.READ_FRAMEBUFFER,Ie);try{let et=C.textures[Ee],ft=et.format,ze=et.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee);let lt=Cg(et);if(lt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-K&&te>=0&&te<=C.height-Q&&U.readPixels(z,te,K,Q,Se.convert(ft),Se.convert(ze),Ae)}finally{ye.bindFramebuffer(U.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,z,te,K,Q,Ae,Oe,Ee=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ke.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ie=Ie[Oe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(z>=0&&z<=C.width-K&&te>=0&&te<=C.height-Q){let He=ye.getBoundFramebuffer(U.READ_FRAMEBUFFER);ye.bindFramebuffer(U.READ_FRAMEBUFFER,Ie);let et=C.textures[Ee],ft=et.format,ze=et.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee);let lt=Cg(et);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.bufferData(U.PIXEL_PACK_BUFFER,Ae.byteLength,U.STREAM_READ),U.readPixels(z,te,K,Q,Se.convert(ft),Se.convert(ze),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(U.READ_FRAMEBUFFER,He);let Bt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Yx(U,Bt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ae),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($t),U.deleteSync(Bt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,te=0){let K=Math.pow(2,-te),Q=Math.floor(C.image.width*K),Ae=Math.floor(C.image.height*K),Oe=z!==null?z.x:0,Ee=z!==null?z.y:0;ve.setTexture2D(C,0),ye.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,te,0,0,Oe,Ee,Q,Ae),ye.unbindTexture()},this.copyTextureToTexture=function(C,z,te=null,K=null,Q=0,Ae=0){let Oe,Ee,Ie,He,et,ft,ze,lt,$t,Bt=C.isCompressedTexture?C.mipmaps[Ae]:C.image;if(te!==null)Oe=te.max.x-te.min.x,Ee=te.max.y-te.min.y,Ie=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,et=te.min.y,ft=te.isBox3?te.min.z:0;else{let _t=Math.pow(2,-Q);Oe=Math.floor(C.width*_t),Ee=Math.floor(C.height*_t),C.isDataArrayTexture?Ie=Bt.depth:C.isData3DTexture?Ie=Math.floor(Bt.depth*_t):Ie=1,He=0,et=0,ft=0}K!==null?(ze=K.x,lt=K.y,$t=K.z):(ze=0,lt=0,$t=0);let Lt=Se.convert(z.format),Tn=Se.convert(z.type),Ue;z.isData3DTexture?(ve.setTexture3D(z,0),Ue=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ve.setTexture2DArray(z,0),Ue=U.TEXTURE_2D_ARRAY):(ve.setTexture2D(z,0),Ue=U.TEXTURE_2D),ye.activeTexture(U.TEXTURE0),ye.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),ye.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ye.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Nn=ye.getParameter(U.UNPACK_ROW_LENGTH),St=ye.getParameter(U.UNPACK_IMAGE_HEIGHT),vs=ye.getParameter(U.UNPACK_SKIP_PIXELS),An=ye.getParameter(U.UNPACK_SKIP_ROWS),bl=ye.getParameter(U.UNPACK_SKIP_IMAGES);ye.pixelStorei(U.UNPACK_ROW_LENGTH,Bt.width),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Bt.height),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,He),ye.pixelStorei(U.UNPACK_SKIP_ROWS,et),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,ft);let Or=C.isDataArrayTexture||C.isData3DTexture,ys=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let _t=ke.get(C),mn=ke.get(z),Ei=ke.get(_t.__renderTarget),kt=ke.get(mn.__renderTarget);ye.bindFramebuffer(U.READ_FRAMEBUFFER,Ei.__webglFramebuffer),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let ln=0;ln<Ie;ln++)Or&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.get(C).__webglTexture,Q,ft+ln),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.get(z).__webglTexture,Ae,$t+ln)),U.blitFramebuffer(He,et,He+Oe,et+Ee,ze,lt,ze+Oe,lt+Ee,U.DEPTH_BUFFER_BIT,U.NEAREST);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||ke.has(C)){let _t=ke.get(C),mn=ke.get(z);ye.bindFramebuffer(U.READ_FRAMEBUFFER,I),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Ei=0;Ei<Ie;Ei++)Or?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_t.__webglTexture,Q,ft+Ei):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,Q),ys?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,Ae,$t+Ei):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,Ae),Q!==0?U.blitFramebuffer(He,et,He+Oe,et+Ee,ze,lt,ze+Oe,lt+Ee,U.COLOR_BUFFER_BIT,U.NEAREST):ys?U.copyTexSubImage3D(Ue,Ae,ze,lt,$t+Ei,He,et,Oe,Ee):U.copyTexSubImage2D(Ue,Ae,ze,lt,He,et,Oe,Ee);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ys?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ue,Ae,ze,lt,$t,Oe,Ee,Ie,Lt,Tn,Bt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,Ae,ze,lt,$t,Bt.width,Bt.height,Ie,Lt,Bt.data):U.texSubImage3D(Ue,Ae,ze,lt,$t,Oe,Ee,Ie,Lt,Tn,Bt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ae,ze,lt,Oe,Ee,Lt,Tn,Bt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ae,ze,lt,Bt.width,Bt.height,Lt,Bt.data):U.texSubImage2D(U.TEXTURE_2D,Ae,ze,lt,Oe,Ee,Lt,Tn,Bt);ye.pixelStorei(U.UNPACK_ROW_LENGTH,Nn),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,vs),ye.pixelStorei(U.UNPACK_SKIP_ROWS,An),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,bl),Ae===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(Ue),ye.unbindTexture()},this.initRenderTarget=function(C){ke.get(C).__webglFramebuffer===void 0&&ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ve.setTextureCube(C,0):C.isData3DTexture?ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ve.setTexture2DArray(C,0):ve.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){Z=0,O=0,Y=null,ye.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var an=!0,Oh=!0;it.shadowmap_pars_fragment=`
float sombraAMano(sampler2D m, vec2 t, vec2 uv, float z){
  vec2 p = uv * t, b = floor(p), f = p - b; ivec2 tope = ivec2(t) - 1; float s = 0.0;
  vec3 wx = vec3(0.5 * (1.0 - f.x) * (1.0 - f.x), 0.75 - (f.x - 0.5) * (f.x - 0.5), 0.5 * f.x * f.x), wy = vec3(0.5 * (1.0 - f.y) * (1.0 - f.y), 0.75 - (f.y - 0.5) * (f.y - 0.5), 0.5 * f.y * f.y);
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++) s += wx[i] * wy[j] * step(z, texelFetch(m, clamp(ivec2(b) + ivec2(i, j) - 1, ivec2(0), tope), 0).r);
  return s;
}
`+it.shadowmap_pars_fragment.replace(/float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/,"shadow = sombraAMano( shadowMap, shadowMapSize, shadowCoord.xy, shadowCoord.z );");an&&(it.shadowmap_pars_fragment=it.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap[\s\S]*?\) \* 0\.2;/,"shadow = 0.0; for (int i = 0; i < 12; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 12, phi) * radius, shadowCoord.z)); shadow /= 12.0;"));var J2=n=>{let e=new ht(n);return new q(e.r,e.g,e.b)},Zo=new _r(new Uint8Array([255,255,255,255]),1,1);Zo.needsUpdate=!0;var vt={uTiempo:{value:0},uBlanco:{value:J2("#ffffff")},uBruma:{value:new Ze(60,190,0,0)},uFoco:{value:new Ze(0,0,40,40)},uFocoF:{value:new we(0,30)},uSol:{value:new q(-.52,.74,.43).normalize()},uSolC:{value:new q(.6,.565,.51)},uAmbA:{value:new q(.64,.695,.765)},uAmbB:{value:new q(.56,.61,.69)},uAtlas:{value:Zo},uMascara:{value:Zo},uRes:{value:new we(1,1)},uReflejo:{value:Zo},uReflejoF:{value:0},uPuntero:{value:new Ze(0,0,0,0)},uAuto:{value:[new Ze(0,999,1,0),new Ze(0,999,1,0),new Ze(0,999,1,0),new Ze(0,999,1,0),new Ze(0,999,1,0),new Ze(0,999,1,0)]},uOnda:{value:new Ze(0,0,0,0)},uPlano:{value:Zo},uPlanoR:{value:new Ze(-120,-420,240,520)},uLote:{value:new Ze(0,9999,1,1)},uAltura:{value:0},uLoteF:{value:0},uRed:{value:new Ze(0,0,0,0)},uMar:{value:.34},uReticula:{value:new Ze(0,0,24,1)},uPix:{value:1},uEspejo:{value:0},uOndas:{value:Zo},uOndasR:{value:new Ze(0,0,1,1)},uPaso:{value:1.2},uLoteG:{value:0},uSombraP:{value:new we(55,95)},uOndasF:{value:0}};Oh&&Object.assign(vt,{uPto:{value:.4},uTin:{value:new q(.086,.224,.478)},uAma:{value:new q(1,.761,.055)},uBa:{value:new q(-999,6,0)},uCg:{value:[0,1,2,3].map(()=>new Ze(0,0,0,0))},uCw:{value:[0,1,2,3].map(()=>new we(4,0))},uLr:{value:[0,1,2].map(()=>new Ze(-9999,-9999,1,1))},uIsla:{value:new Ze(0,0,40,40)},uLejos:{value:new we(20,90)},uDedo:{value:new Ze(0,0,0,14)}});var er=(n,e=!0)=>{let t=e?Ch.clone(Re.lights):{};return Object.assign(t,vt,n),t},Q2=`
// Estudio: cielo blanco, piso claro, una caja de luz grande del lado del sol y una tira de contraluz
vec3 entorno(vec3 r){
  vec3 c = mix(vec3(0.40, 0.47, 0.58), vec3(0.84, 0.885, 0.95), smoothstep(-0.10, 0.07, r.y));
  c = mix(c, vec3(1.0), smoothstep(0.08, 0.70, r.y));
  return c * (1.0 - 0.30 * exp(-pow((r.y - 0.02) * 8.0, 2.0)));
}
float cajaLuz(vec3 r, vec3 d, vec2 t, float s){
  float k = dot(r, d); if (k <= 0.02) return 0.0;
  vec3 x = normalize(cross(vec3(0.0, 1.0, 0.0), d)), y = cross(d, x); vec2 q = abs(vec2(dot(r, x), dot(r, y)) / k) - t;
  return (1.0 - smoothstep(-s, s, q.x)) * (1.0 - smoothstep(-s, s, q.y));
}
const vec3 CONTRA = vec3(0.7071, 0.35, 0.6146);
vec3 iluminar(vec3 alb, vec3 N, vec3 V, float ao, float sh, float g){
  float nl = max(dot(N, uSol), 0.0) * sh;
  vec3 amb = mix(uAmbB, uAmbA, N.y * 0.5 + 0.5) * (0.90 + 0.10 * N.z);
  vec3 c = alb * (amb * ao + uSolC * nl);
  float nv = max(dot(N, V), 0.0), F = 0.04 + 0.96 * pow(1.0 - nv, 5.0), oc = mix(0.12, 1.0, ao * ao);
  vec3 R = reflect(-V, N); float s = mix(0.60, 0.13, g);
  float es = smoothstep(0.62, 1.0, g); vec3 e = entorno(R) * F + cajaLuz(R, uSol, mix(vec2(0.60, 0.40), vec2(0.40, 0.30), es), s) * vec3(1.0, 0.975, 0.93) * (mix(0.07, 0.40, es) + 0.75 * F) * mix(0.22, 1.0, sh);
  e += cajaLuz(R, normalize(CONTRA), vec2(0.16, 0.85), s) * vec3(0.80, 0.90, 1.0) * (mix(0.022, 0.075, es) + 0.55 * F);
  return c + e * oc * smoothstep(0.0, 0.5, g) * mix(0.55, 1.0, g);
}
`,jn=`
uniform float uTiempo;
uniform vec3 uBlanco, uSol, uSolC, uAmbA, uAmbB;
uniform vec4 uBruma, uFoco; uniform vec2 uFocoF;
float hash1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// Cu\xE1nto se desvanece a blanco un punto del mundo
float bruma(vec3 w){
  float d = distance(w, cameraPosition);
  float f = smoothstep(uBruma.x, uBruma.y, d); f = f * f * (3.0 - 2.0 * f) * 0.4 + f * 0.6;
  vec2 q = abs(w.xz - uFoco.xy) - uFoco.zw;
  float r = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float g = smoothstep(0.0, uFocoF.y, r) * uFocoF.x;
  return 1.0 - (1.0 - f) * (1.0 - g);
}
${an?Q2:`
// Entorno inventado: cielo blanco, horizonte claro y piso gris azulado
vec3 entorno(vec3 r){
  vec3 c = mix(vec3(0.50, 0.57, 0.66), vec3(0.93, 0.955, 0.985), smoothstep(-0.12, 0.10, r.y));
  return mix(c, vec3(1.0), smoothstep(0.05, 0.55, r.y));
}
vec3 iluminar(vec3 alb, vec3 N, vec3 V, float ao, float sh, float g){
  float nl = max(dot(N, uSol), 0.0) * sh;
  vec3 amb = mix(uAmbB, uAmbA, N.y * 0.5 + 0.5) * (0.90 + 0.10 * N.z);
  vec3 c = alb * (amb * ao + uSolC * nl);
  float nv = max(dot(N, V), 0.0);
  float F = 0.035 + 0.965 * pow(1.0 - nv, 5.0);
  c += entorno(reflect(-V, N)) * F * g * mix(0.25, 1.0, ao);
  vec3 H = normalize(uSol + V);
  c += uSolC * pow(max(dot(N, H), 0.0), mix(18.0, 160.0, g)) * g * 0.55 * sh * step(0.0001, nl);
  return c;
}
`}
`,wc=`
uniform vec4 uReticula; uniform float uPix, uEspejo;
vec3 fondo(vec3 w){
  vec3 dir = normalize(w - cameraPosition);
  vec2 p = (gl_FragCoord.xy - uReticula.xy) / uReticula.z, k = floor(p + 0.5), f = (p - k) * uReticula.z;
  float gr = step(mod(k.x, 6.0) + mod(k.y, 6.0), 0.5), r = mix(1.0, 1.9, gr) * uPix;
  float a = (1.0 - smoothstep(r - 0.6, r + 0.6, length(f))) * mix(0.30, 0.60, gr) * smoothstep(0.0, 0.10, dir.y) * uReticula.w;
  return mix(uBlanco, vec3(0.05, 0.12, 0.24), a);
}
`;var yt={LISO:0,LAMINA:1,PANEL:2,PUNTOS:3,CORTINA:4,CUBIERTA:5,RIESGO:6,VENTANA:7,TRAILER:8,RACK:9,CARTON:10,CALCA:11,ASFALTO:12},V={tinta:"#12243b",tinta2:"#1d3654",noche:"#0b1726",acero:"#8294a8",aceroClaro:"#b9c4d0",blanco:"#f5f8fb",hueso:"#e6ebf1",concreto:"#cdd6e0",amarillo:"#ffc20e",ambar:"#ffb000",luz:"#fff1cf",vidrio:"#9fb6cc",goma:"#16202c",azul:"#1f6fd6",madera:"#d9b27c",naranja:"#ff8a1f"},eE=n=>{let e=parseInt(n.slice(1),16);return[e>>16&255,e>>8&255,e&255]},F_={},$o=n=>F_[n]||(F_[n]=eE(n));function O_(n,e){if(an||!e||n<1.6)return[0,n];let t=[0,.3,.9].filter(a=>a<n/2),i=t[t.length-1],r=n-i,s=Math.max(1,Math.round((r-i)/e)),o=[...t];for(let a=1;a<s;a++)o.push(i+(r-i)*a/s);for(let a=t.length-1;a>=0;a--)o.push(n-t[a]);return o}var Ft=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.k=[],this.i=[],this.nv=0,this.w=[],this.cara=[0,0,0,0],this.parte=0,this.pivotes=[],this.T=[1,0,0,0,0,1,0,0,0,0,1,0],this.pila=[],this.voltea=!1}dentro({x:e=0,y:t=0,z:i=0,ry:r=0,rx:s=0,rz:o=0,sx:a=1,sy:c=1,sz:l=1},u){this.pila.push([this.T,this.voltea]);let h=this.T,f=Math.cos(r),d=Math.sin(r),p=Math.cos(s),g=Math.sin(s),m=Math.cos(o),_=Math.sin(o),y=[f*m+d*g*_,-f*_+d*g*m,d*p,p*_,p*m,-g,-d*m+f*g*_,d*_+f*g*m,f*p],M=[y[0]*a,y[1]*c,y[2]*l,e,y[3]*a,y[4]*c,y[5]*l,t,y[6]*a,y[7]*c,y[8]*l,i],S=new Array(12);for(let w=0;w<3;w++)for(let T=0;T<4;T++)S[w*4+T]=h[w*4]*M[T]+h[w*4+1]*M[4+T]+h[w*4+2]*M[8+T]+(T===3?h[w*4+3]:0);return this.T=S,a*c*l<0&&(this.voltea=!this.voltea),u(this),[this.T,this.voltea]=this.pila.pop(),this}pieza(e,t){if(this.parte=e,t){let i=this.T,[r,s,o]=t;this.pivotes[e]=[i[0]*r+i[1]*s+i[2]*o+i[3],i[4]*r+i[5]*s+i[6]*o+i[7],i[8]*r+i[9]*s+i[10]*o+i[11]]}return this}v(e,t,i,r,s,o,a,c,l){let u=this.T,h=l._c;this.p.push(u[0]*e+u[1]*t+u[2]*i+u[3],u[4]*e+u[5]*t+u[6]*i+u[7],u[8]*e+u[9]*t+u[10]*i+u[11]);let f=u[0]*r+u[1]*s+u[2]*o,d=u[4]*r+u[5]*s+u[6]*o,p=u[8]*r+u[9]*s+u[10]*o,g=Math.hypot(f,d,p)||1;return this.n.push(f/g,d/g,p/g),this.u.push(a,c),this.c.push(h[0],h[1],h[2]),this.m.push(l.p||0,Math.round((l.e||0)*255),Math.round((l.g===void 0?.25:l.g)*255),l.q||0),this.k.push(this.parte),Oh&&this.w.push(...this.cara),this.nv++}tri(e,t,i){this.voltea?this.i.push(e,i,t):this.i.push(e,t,i)}cuad(e,t,i,r,s={}){s._c=$o(s.c||V.blanco);let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]],l=Math.hypot(...c)||1;c=c.map(y=>y/l);let u=Math.hypot(...o),h=Math.hypot(...a),f=s.cu||O_(u,s.seg),d=s.cv||O_(h,s.seg),p=s.u0||0,g=s.v0||0,m=this.nv,_=f.length;this.cara=[u,h,p,g];for(let y of d){let M=y/h;for(let S of f){let w=S/u,T=(1-M)*((1-w)*e[0]+w*t[0])+M*((1-w)*r[0]+w*i[0]),x=(1-M)*((1-w)*e[1]+w*t[1])+M*((1-w)*r[1]+w*i[1]),v=(1-M)*((1-w)*e[2]+w*t[2])+M*((1-w)*r[2]+w*i[2]);this.v(T,x,v,c[0],c[1],c[2],p+(s.ui||this.voltea&&s.p===yt.PUNTOS?u-S:S),g+y,s)}}for(let y=0;y<d.length-1;y++)for(let M=0;M<_-1;M++){let S=m+y*_+M,w=S+1,T=S+_,x=T+1;M+y&1?(this.tri(S,w,T),this.tri(w,x,T)):(this.tri(S,w,x),this.tri(S,x,T))}return this}calca(e,t,i,r,s,o={}){this.cara=[-1,0,0,0],o={g:.2,...o,p:yt.CALCA},o._c=$o(o.c||V.blanco);let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],l=[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],[u,h]=this.voltea?[s[2],s[0]]:[s[0],s[2]],f=this.nv;return this.v(...e,...l,u,s[1],o),this.v(...t,...l,h,s[1],o),this.v(...i,...l,h,s[3],o),this.v(...r,...l,u,s[3],o),this.tri(f,f+1,f+2),this.tri(f,f+2,f+3),this}caja(e,t,i,r,s,o,a={}){r<e&&([e,r]=[r,e]),s<t&&([t,s]=[s,t]),o<i&&([i,o]=[o,i]);let c=a.caras||"xXyYzZ",l=u=>({...a,...a[u]||{}});return c.includes("Z")&&this.cuad([e,t,o],[r,t,o],[r,s,o],[e,s,o],l("Z")),c.includes("z")&&this.cuad([r,t,i],[e,t,i],[e,s,i],[r,s,i],l("z")),c.includes("X")&&this.cuad([r,t,o],[r,t,i],[r,s,i],[r,s,o],l("X")),c.includes("x")&&this.cuad([e,t,i],[e,t,o],[e,s,o],[e,s,i],l("x")),c.includes("Y")&&this.cuad([e,s,o],[r,s,o],[r,s,i],[e,s,i],l("Y")),c.includes("y")&&this.cuad([e,t,i],[r,t,i],[r,t,o],[e,t,o],l("y")),this}viga(e,t,i,r,s={}){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(...o),c=o.map(g=>g/a),l=Math.abs(c[1])>.95?[0,0,1]:[0,1,0],u=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],h=Math.hypot(...u);u=u.map(g=>g/h),l=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]];let f=(g,m,_)=>[g[0]+u[0]*m*i/2+l[0]*_*r/2,g[1]+u[1]*m*i/2+l[1]*_*r/2,g[2]+u[2]*m*i/2+l[2]*_*r/2],d=[f(e,-1,-1),f(e,1,-1),f(e,1,1),f(e,-1,1)],p=[f(t,-1,-1),f(t,1,-1),f(t,1,1),f(t,-1,1)];return this.cuad(p[1],d[1],d[2],p[2],s),this.cuad(d[0],p[0],p[3],d[3],s),this.cuad(d[3],p[3],p[2],d[2],s),this.cuad(d[1],p[1],p[0],d[0],s),s.abierta||(this.cuad(p[0],p[1],p[2],p[3],s),this.cuad(d[1],d[0],d[3],d[2],s)),this}cil(e,t,i,r,s,o="y",a=12,c={},l=r){c._c=$o(c.c||V.blanco);let u=(g,m,_)=>o==="y"?[e+m,t+g,i+_]:o==="x"?[e+g,t+_,i+m]:[e+_,t+m,i+g],h=(g,m)=>o==="y"?[g,0,m]:o==="x"?[0,m,g]:[m,g,0],f=c.cv||[0,s],d=this.nv,p=a+1;this.cara=[2*Math.PI*r,s,0,0];for(let g of f)for(let m=0;m<p;m++){let _=m/a*Math.PI*2,y=r+(l-r)*g/s,M=Math.cos(_),S=Math.sin(_);this.v(...u(g,M*y,S*y),...h(M,S),m/a*2*Math.PI*r,g,c)}for(let g=0;g<f.length-1;g++)for(let m=0;m<a;m++){let _=d+g*p+m,y=_+1,M=_+p,S=M+1;this.tri(_,M,y),this.tri(y,M,S)}if(c.tapas!==!1)for(let[g,m,_]of[[0,r,-1],[s,l,1]]){if(m<1e-4)continue;let y={...c,...c.tapa||{}};y._c=$o(y.c||V.blanco);let M=o==="y"?[0,_,0]:o==="x"?[_,0,0]:[0,0,_];this.cara=[0,0,0,0];let S=this.v(...u(g,0,0),...M,0,0,y),w=this.nv;for(let T=0;T<p;T++){let x=T/a*Math.PI*2;this.v(...u(g,Math.cos(x)*m,Math.sin(x)*m),...M,Math.cos(x)*m,Math.sin(x)*m,y)}for(let T=0;T<a;T++)_>0?this.tri(S,w+T+1,w+T):this.tri(S,w+T,w+T+1)}return this}perfil(e,t,i,r,s={},o=null){let c=gr.area(e.map(h=>new we(h[0],h[1])))<0,l=(h,f)=>{let[d,p]=e[h],g=o?f*o[h]:f<0?i:r;return t==="zy"?[g,p,d]:[d,p,g]},u=gr.triangulateShape(e.map(h=>new we(h[0],h[1])),[]);for(let h of[-1,1]){let f={...s,...s.lado||{}};if(f._c=$o(f.c||V.blanco),f.oculto)continue;this.cara=[0,0,0,0];let d=t==="zy"?[h,0,0]:[0,0,h],p=this.nv;e.forEach((g,m)=>this.v(...l(m,h),...d,g[0],g[1],f));for(let[g,m,_]of u)(t==="zy"?h<0:h>0)?this.tri(p+g,p+m,p+_):this.tri(p+g,p+_,p+m)}if(s.canto!==!1){let h=e.length,f=[...Array(h).keys()];c&&f.reverse();for(let d=0;d<h;d++){let p=f[d],g=f[(d+1)%h],m={...s,...s.cantos&&s.cantos[c?g:p]||{}};m.oculto||(t==="zy"?this.cuad(l(p,-1),l(p,1),l(g,1),l(g,-1),{...m,seg:s.seg}):this.cuad(l(p,-1),l(g,-1),l(g,1),l(p,1),{...m,seg:s.seg}))}}return this}esfera(e,t,i,r,s={},o=12,a=8,c=0,l=1){s._c=$o(s.c||V.blanco);let u=this.nv;this.cara=[-1,0,0,0];for(let h=0;h<=a;h++)for(let f=0;f<=o;f++){let d=(c+(l-c)*h/a)*Math.PI,p=f/o*Math.PI*2,g=Math.sin(d)*Math.cos(p),m=Math.cos(d),_=Math.sin(d)*Math.sin(p);this.v(e+g*r,t+m*r,i+_*r,g,m,_,f,h,s)}for(let h=0;h<a;h++)for(let f=0;f<o;f++){let d=u+h*(o+1)+f,p=d+1,g=d+o+1,m=g+1;this.tri(d,p,g),this.tri(p,m,g)}return this}geometria(e=!1,t=null){let i=new Rn,r=this.nv;i.setAttribute("position",new Rt(new Float32Array(this.p),3));let s=new Int8Array(r*4);for(let a=0;a<r;a++)for(let c=0;c<3;c++)s[a*4+c]=Math.round(this.n[a*3+c]*127);i.setAttribute("normal",new Rt(s,4,!0)),i.setAttribute("aUv",new Rt(new Float32Array(this.u),2));let o=new Uint8Array(r*4);for(let a=0;a<r;a++)o[a*4]=this.c[a*3],o[a*4+1]=this.c[a*3+1],o[a*4+2]=this.c[a*3+2],o[a*4+3]=t?t[a]:255;return i.setAttribute("aCol",new Rt(o,4,!0)),i.setAttribute("aMat",new Rt(new Uint8Array(this.m),4,!1)),Oh&&i.setAttribute("aCara",new Rt(new Float32Array(this.w),4)),e&&i.setAttribute("aPieza",new Rt(new Float32Array(this.k),1)),i.setIndex(new Rt(r>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),i.computeBoundingSphere(),i}};var Yn=48,Zn=56,tE=13,Tc=1.25,_n=14,cn=[12.2,46.6],Ls=[15,19.7,24.4,29.1,33.8,38.5,43.2],Gt={};function nE(n,e,t,{hoja:i=!0,hueco:r=!1}={}){let s={c:V.goma,g:.08,seg:0};n.caja(e-1.95,0,0,e-1.47,3.95,.62,s),n.caja(e+1.47,0,0,e+1.95,3.95,.62,s),n.caja(e-1.95,3.35,0,e+1.95,4.05,.74,s),n.caja(e-1.98,0,.3,e-1.9,3.95,.66,{c:V.amarillo,g:.2}),n.caja(e+1.9,0,.3,e+1.98,3.95,.66,{c:V.amarillo,g:.2}),i&&n.cuad([e-1.47,0,.07],[e+1.47,0,.07],[e+1.47,3.36,.07],[e-1.47,3.36,.07],{c:V.hueso,p:yt.CORTINA,g:.35}),n.caja(e-1.35,-.55,0,e-.95,-.02,.22,{c:V.amarillo}),n.caja(e+.95,-.55,0,e+1.35,-.02,.22,{c:V.amarillo}),r||n.caja(e-.9,-.1,0,e+.9,-.02,.34,{c:V.acero}),n.caja(e-.42,4.72,0,e+.42,4.86,.5,{c:V.tinta}),n.caja(e-.36,4.66,.08,e+.36,4.72,.46,{c:V.luz,e:1}),Gt.num&&(n.caja(e-.46,5.35,0,e+.46,6.27,.05,{c:V.amarillo}),n.calca([e-.46,5.35,.06],[e+.46,5.35,.06],[e+.46,6.27,.06],[e-.46,6.27,.06],Gt.num[t],{c:V.amarillo}))}function iE(n,e=cn[0],t=cn[1],i=null){let r=_n,s=Tc,o={c:"#e9edf2",p:yt.ASFALTO,g:.1,seg:2.4};n.cuad([e,-s,0],[e,0,r],[t,0,r],[t,-s,0],o),i&&i("fosa",0,[0,0,0]),n.cuad([e,-s,0],[t,-s,0],[t,0,0],[e,0,0],{c:V.concreto,seg:2.4}),n.cuad([e,-s,r],[e,-s,0],[e,0,0],[e,0,r],{c:V.concreto,seg:2.4}),n.cuad([t,-s,0],[t,-s,r],[t,0,r],[t,0,0],{c:V.concreto,seg:2.4}),i&&i("baranda",0,[(e+t)/2,0,r/2]);for(let a of[e-.18,t+.18]){n.caja(a-.18,0,0,a+.18,.42,r+.3,{c:V.amarillo,p:yt.RIESGO,q:12,seg:0,g:.2});for(let c=.6;c<r;c+=2.2)n.caja(a-.04,.42,c-.04,a+.04,1.32,c+.04,{c:V.amarillo});n.caja(a-.04,1.26,.4,a+.04,1.34,r-.4,{c:V.amarillo}),n.caja(a-.03,.84,.4,a+.03,.9,r-.4,{c:V.amarillo})}}function fn(n,e,t,i,r=0,{casco:s=!0,chaleco:o=!0,sentada:a=!1}={}){n.dentro({x:e,y:t,z:i,ry:r},()=>{let c=a?.45:.86;a||(n.cil(-.1,0,0,.085,.86,"y",6,{c:V.tinta}),n.cil(.1,0,.04,.085,.86,"y",6,{c:V.tinta})),n.cil(0,c,0,.19,.6,"y",8,{c:o?V.amarillo:V.acero},.235),n.cil(-.27,c+.08,0,.06,.5,"y",6,{c:o?V.tinta2:V.acero}),n.cil(.27,c+.08,0,.06,.5,"y",6,{c:o?V.tinta2:V.acero}),n.esfera(0,c+.76,0,.125,{c:"#c99a78"},8,6),s&&(n.esfera(0,c+.79,0,.155,{c:V.blanco,g:.5},8,4,0,.5),n.cil(0,c+.78,.03,.19,.03,"y",8,{c:V.blanco}))})}function rE(n,e,t=null){let i=t||(()=>{}),r=-1.9,s=11,o=1.9,a=-13.6,c=9.8,l=4.7,u={c:V.blanco,g:.3,seg:2.6};i("oficina",.95,[4.5,c,-6]),n.caja(r-.7,c-.62,a-.3,s+.3,c,o+.7,u),n.caja(r-.7,c,a-.3,r-.45,c+.35,o+.7,u),n.caja(r-.45,c,o+.45,s+.3,c+.35,o+.7,u),n.caja(r-.7,c-.74,a-.3,r-.58,c-.62,o+.7,{c:V.amarillo}),n.caja(r-.7,c-.74,o+.58,s+.3,c-.62,o+.7,{c:V.amarillo}),i("oficina",.4,[4.5,l,-6]),n.caja(r-.16,l-.42,a,s,l,o+.16,u),i("oficina",0,[4.5,0,-6]),n.caja(r-.3,0,a,s,.22,o+.3,{c:V.concreto,seg:2.6}),i("oficina",.2,[4.5,0,-6]);let h={c:"#eef2f6",seg:2.6,e:.28},f=c-.62;n.cuad([5.2,.22,a+.1],[5.2,.22,-4.4],[5.2,f,-4.4],[5.2,f,a+.1],{...h,ui:1}),n.cuad([5.2,.22,-4.4],[s-.1,.22,-4.4],[s-.1,f,-4.4],[5.2,f,-4.4],h),n.cuad([r,.22,a+.1],[5.2,.22,a+.1],[5.2,f,a+.1],[r,f,a+.1],h),n.cuad([s-.1,.22,-4.4],[s-.1,.22,o],[s-.1,f,o],[s-.1,f,-4.4],{...h,ui:1});for(let m of[l-.44,f-.02])for(let _=a+1.6;_<o-.6;_+=2.4)n.caja(r+.9,m-.05,_,4.6,m,_+.28,{c:V.luz,e:1,caras:"yxXzZ"});for(let m of[l-.44,f-.02])for(let _=6.4;_<s-.8;_+=2.2)n.caja(_,m-.05,-3.4,_+.28,m,o-.7,{c:V.luz,e:1,caras:"yxXzZ"});i("oficina",.7,[4.5,.2,-6]);let d=(m,_,y,M)=>n.dentro({x:m,y:_,z:y,ry:M},()=>{n.caja(-.8,.7,-.38,.8,.76,.38,{c:V.madera,e:.15}),n.caja(-.74,0,-.34,-.68,.7,.34,{c:V.tinta}),n.caja(.68,0,-.34,.74,.7,.34,{c:V.tinta}),n.caja(-.34,.86,-.2,.34,1.28,-.16,{c:V.tinta}),n.caja(-.3,.9,-.16,.3,1.24,-.15,{c:"#bfe0ff",e:1}),n.caja(-.26,.42,.5,.26,.5,1,{c:V.tinta2}),n.caja(-.26,.5,.94,.26,1.06,1,{c:V.tinta2})});for(let[m,_]of[[l,0],[.22,1]]){for(let y=0;y<4;y++)d(.2+y%2*2.6,m,-11+Math.floor(y/2)*4.2+_,y%2?0:Math.PI);for(let y=0;y<2;y++)d(6.8+y*2.4,m,-1.4,Math.PI/2)}fn(n,3.6,l,-4.6,1.9,{casco:!1,chaleco:!1}),fn(n,1.2,l,.7,2.6,{casco:!0}),fn(n,8.6,l,.5,.3,{casco:!1,chaleco:!1}),fn(n,4.4,.22,-8.4,-1.2,{casco:!1,chaleco:!1}),i("oficina",.55,[4.5,0,-6]);let p={c:V.noche,g:.4};for(let m=a;m<=o+.01;m+=(o-a)/9)n.caja(r-.07,.22,m-.05,r+.07,f,m+.05,p);for(let m=0;m<=7;m++){let _=r+(s-r)*m/7;n.caja(_-.05,.22,o-.07,_+.05,f,o+.07,p)}for(let m of[2.9,l+2.7])n.caja(r-.05,m,a,r+.05,m+.08,o,p),n.caja(r,m,o-.05,s,m+.08,o+.05,p);n.caja(r-1.9,0,-8.6,r,.12,-3.6,{c:V.concreto});let g=(m,_,y,M)=>{n.caja(r-.75,m,_,r-.05,y,M,{c:V.blanco,g:.3}),n.caja(r-.78,m,_,r-.75,y,M,{c:V.amarillo})};g(.12,-8,3.4,-7.8),g(.12,-4.4,3.4,-4.2),g(3.4,-8,3.62,-4.2),i("oficina",.8,[4.5,0,-6]),e&&(e.cuad([r,.22,a],[r,.22,o],[r,f,o],[r,f,a],{}),e.cuad([r,.22,o],[s,.22,o],[s,f,o],[r,f,o],{}))}var Wp=[12,14];function sE(n,e=12.25,t=null,i=[[12.6,-9.2],[35,-20.8],[23.8,-40.2],[35,-48]]){i.forEach(([r,s],o)=>{t&&t("equipo",o/3,[r,e,s]),n.caja(r-1.6,e+.3,s-1.1,r+1.6,e+1.9,s+1.1,{c:V.aceroClaro,p:yt.PANEL,q:11,g:.3}),n.cil(r-.7,e+1.9,s,.52,.16,"y",14,{c:V.tinta}),n.cil(r+.7,e+1.9,s,.52,.16,"y",14,{c:V.tinta}),n.caja(r-1.4,e,s-.9,r+1.4,e+.3,s+.9,{c:V.tinta})})}var Kr=Array.from({length:8},(n,e)=>-.6-e*7.8286),Jr=[.6,16.2,31.8,47.4];function U_(n,e,{reg:t=null,numero:i=0}={}){let r=Yn,s=Zn,o=!!t,a=t||(()=>{}),c=3,l={c:V.tinta2,g:.5,seg:c},u={c:"#eef2f6",g:.15,p:yt.LAMINA,q:10,seg:c},h={c:V.concreto};o&&oE(n,a);for(let x=0;x<6;x++){let v=-14-x*7,b=v-7;a("bulevar",x/5,[0,0,(v+b)/2]),n.caja(-.14,0,b,0,1.2,v,{c:V.concreto,p:yt.PANEL,q:70,seg:c,caras:"xYz"}),n.cuad([0,1.2,b],[0,1.2,v],[0,10.2,v],[0,10.2,b],{...l,p:yt.PUNTOS,u0:b+s}),n.cuad([.12,10.2,b],[.12,10.2,v],[.12,11.45,v],[.12,11.45,b],{c:V.tinta,p:yt.VENTANA,q:16,g:.8,u0:b+s}),o&&(n.cuad([.3,0,v],[.3,0,b],[.3,11.45,b],[.3,11.45,v],{...u,u0:-v}),n.cuad([0,0,v],[.3,0,v],[.3,11.45,v],[0,11.45,v],h),n.cuad([.3,0,b],[0,0,b],[0,11.45,b],[.3,11.45,b],h))}a("bulevar",.05,[0,9.2,-7]),n.cuad([0,9.2,-14],[0,9.2,0],[0,10.2,0],[0,10.2,-14],l),n.cuad([.12,10.2,-14],[.12,10.2,0],[.12,11.45,0],[.12,11.45,-14],{c:V.tinta,p:yt.VENTANA,q:16,g:.8,u0:s-14});let f={c:V.hueso,p:yt.PANEL,q:47,seg:0};[[11,12.65,0],...Ls.map((x,v)=>[x-2.35,x+2.35,v+1]),[45.55,r,0]].forEach(([x,v,b],E)=>{a("frente",E/8,[(x+v)/2,0,0]);let N={...f,u0:x-12.65};if(!b)n.cuad([x,0,0],[v,0,0],[v,5,0],[x,5,0],N),o&&n.cuad([v,0,-.25],[x,0,-.25],[x,5,-.25],[v,5,-.25],u);else{let L=Ls[b-1],D=3.36,I=1.47;n.cuad([x,0,0],[L-I,0,0],[L-I,5,0],[x,5,0],N),n.cuad([L+I,0,0],[v,0,0],[v,5,0],[L+I,5,0],{...N,u0:N.u0+2.35+I}),n.cuad([L-I,D,0],[L+I,D,0],[L+I,5,0],[L-I,5,0],{...N,u0:N.u0+2.35-I,v0:D}),o&&(n.cuad([L-I,0,-.25],[x,0,-.25],[x,5,-.25],[L-I,5,-.25],u),n.cuad([v,0,-.25],[L+I,0,-.25],[L+I,5,-.25],[v,5,-.25],u),n.cuad([L+I,D,-.25],[L-I,D,-.25],[L-I,5,-.25],[L+I,5,-.25],u),n.cuad([L-I,0,0],[L-I,0,-.25],[L-I,D,-.25],[L-I,D,0],{c:V.amarillo}),n.cuad([L+I,0,-.25],[L+I,0,0],[L+I,D,0],[L+I,D,-.25],{c:V.amarillo}),n.cuad([L-I,D,-.25],[L+I,D,-.25],[L+I,D,0],[L-I,D,0],{c:V.tinta}))}});for(let x=0;x<5;x++){let v=11+x*7.4,b=v+7.4;if(a("alto",x/4,[(v+b)/2,5,0]),n.cuad([v,5,0],[b,5,0],[b,10.2,0],[v,10.2,0],{...l,p:yt.LAMINA,u0:x*7.4}),n.cuad([v,10.2,-.12],[b,10.2,-.12],[b,11.45,-.12],[v,11.45,-.12],{c:V.tinta,p:yt.VENTANA,q:16,g:.8,u0:v}),n.caja(v,4.88,0,b,5.02,.16,{c:V.amarillo}),o&&(n.cuad([b,5,-.25],[v,5,-.25],[v,11.45,-.25],[b,11.45,-.25],u),n.cuad([b,5,0],[b,5,-.25],[b,11.45,-.25],[b,11.45,0],h),n.cuad([v,5,-.25],[v,5,0],[v,11.45,0],[v,11.45,-.25],h)),!o&&x===1&&Gt.logoB&&n.calca([19.6,6,.03],[31,6,.03],[31,9.65,.03],[19.6,9.65,.03],Gt.logoB,{c:V.tinta2,g:.4,q:1}),o&&(x===1||x===2)){let E=x===1?0:1;if(Gt.logoB){let N=19.6+E*0,L=Gt.logoB,D=L[0]+(L[2]-L[0])*((25.8-19.6)/11.4);E?n.calca([25.8,6,.03],[31,6,.03],[31,9.65,.03],[25.8,9.65,.03],[D,L[1],L[2],L[3]],{c:V.tinta2,g:.4,q:1}):n.calca([19.6,6,.03],[25.8,6,.03],[25.8,9.65,.03],[19.6,9.65,.03],[L[0],L[1],D,L[3]],{c:V.tinta2,g:.4,q:1})}}}a("alto",0,[5.5,9.2,0]),n.cuad([0,9.2,0],[11,9.2,0],[11,10.2,0],[0,10.2,0],{...l,p:yt.LAMINA}),n.cuad([0,10.2,-.12],[11,10.2,-.12],[11,11.45,-.12],[0,11.45,-.12],{c:V.tinta,p:yt.VENTANA,q:16,g:.8});for(let x=0;x<7;x++){let v=-x*8,b=v-8;a("costado",x/6,[r,0,(v+b)/2]),n.cuad([r,0,v],[r,0,b],[r,11.45,b],[r,11.45,v],{...l,p:yt.LAMINA,u0:-v}),o&&(n.cuad([r-.3,0,b],[r-.3,0,v],[r-.3,11.45,v],[r-.3,11.45,b],u),n.cuad([r-.3,0,v],[r,0,v],[r,11.45,v],[r-.3,11.45,v],h),n.cuad([r,0,b],[r-.3,0,b],[r-.3,11.45,b],[r,11.45,b],h))}for(let x=0;x<6;x++){let v=r-x*8,b=v-8;a("fondo",x/5,[(v+b)/2,0,-s]),n.cuad([v,0,-s],[b,0,-s],[b,11.45,-s],[v,11.45,-s],{...l,p:yt.LAMINA,u0:r-v}),o&&(n.cuad([b,0,-s+.3],[v,0,-s+.3],[v,11.45,-s+.3],[b,11.45,-s+.3],u),n.cuad([v,0,-s+.3],[v,0,-s],[v,11.45,-s],[v,11.45,-s+.3],h),n.cuad([b,0,-s],[b,0,-s+.3],[b,11.45,-s+.3],[b,11.45,-s],h))}let p={c:V.blanco,g:.3,seg:c},g=.42,m=11.45,_=tE;for(let x=0;x<4;x++){let v=g-x*(s+2*g)/4,b=v-(s+2*g)/4;a("remate",x/7,[0,m,(v+b)/2]),n.caja(-g,m,b,.35,_,v,p),n.caja(-g-.05,m+.12,b,-g,m+.3,x?v:v+.05,{c:V.amarillo})}for(let x=0;x<4;x++){let v=.35+x*(r-.7)/4,b=v+(r-.7)/4;a("remate",(x+4)/7,[(v+b)/2,m,0]),n.caja(v,m,-.35,b,_,g,p),n.caja(x?v:-g,m+.12,g,x<3?b:r+g,m+.3,g+.05,{c:V.amarillo})}for(let x=0;x<4;x++){let v=g-x*(s+2*g)/4,b=v-(s+2*g)/4;a("remate",x/7,[r,m,(v+b)/2]),n.caja(r-.35,m,b,r+g,_,v,p)}a("remate",.8,[r/2,m,-s]),n.caja(.35,m,-s-g,r-.35,_,-s+.35,p);let y=an&&o,[M,S]=y?Wp:[6,7],w=47.3/M,T=55.3/S;for(let x=0;x<S;x++)for(let v=0;v<M;v++){let b=.35+v*w,E=-.35-x*T,N=12.25;if(a("cubierta",(v/(M-1)+x/(S-1))/2,[b+w/2,N,E-T/2],{i:v,j:x}),n.cuad([b,N,E],[b+w,N,E],[b+w,N,E-T],[b,N,E-T],{c:"#e9eef3",p:yt.CUBIERTA,seg:3.4,g:.2,u0:v*w,v0:x*T}),o&&(n.cuad([b,N-.14,E-T],[b+w,N-.14,E-T],[b+w,N-.14,E],[b,N-.14,E],y?{c:V.amarillo,e:.35}:{c:"#f3f6f9",e:.25}),n.caja(b,N-.14,E-T,b+w,N,E,{c:V.concreto,caras:"xXzZ"})),y){if(v%(M-1)===0&&x%3===2||x%(S-1)===0&&v%3===2){let L=b+w/2,D=E-T/2;n.caja(L-.85,N,D-1.35,L+.85,N+.34,D+1.35,{c:"#f7fbff",Y:{c:"#cfe3fb",e:.5,g:.8}})}}else if((v===1||v===3||v===5||v===0)&&x%2===0||x%2&&(v===2||v===4)){let L=b+w/2,D=E-T/2;n.caja(L-.8,N,D-2.9,L+.8,N+.3,D+2.9,{c:"#f7fbff",Y:{c:"#dcecff",e:.55,g:.6}})}}sE(n,12.25,t?a:null,y?[[5.6,-5.2],[42.6,-5.2],[5.6,-50.8],[42.6,-50.8]]:void 0),a("oficina",0,[4.5,0,-6]),rE(n,e,t?a:null),a("marquesina",0,[29.5,5,0]),n.caja(12.6,4.98,0,46.4,5.16,2.38,{c:V.blanco,g:.3,seg:c,caras:"xXyYz"}),n.caja(12.6,4.84,2.38,46.4,5.2,2.5,{c:V.tinta});for(let x=12.65;x<47;x+=4.7)n.viga([x,7.2,0],[x,5.16,2.4],.07,.07,{c:V.tinta});Ls.forEach((x,v)=>{a("anden",v/6,[x,0,0]),nE(n,x,v+1,{hoja:!o}),o&&(a("hoja",v/6,[x,3.36,-.1],{n:v+1}),n.caja(x-1.46,0,-.14,x+1.46,3.4,-.08,{c:V.hueso,p:yt.CORTINA,g:.35}))}),a("rampa",0,[0,0,_n]),iE(n,cn[0],cn[1],t?a:null),Gt.nave&&i&&(a("letrero",0,[40.3,7.9,0]),n.calca([36,6.4,.03],[44.6,6.4,.03],[44.6,9.4,.03],[36,9.4,.03],Gt.nave[i],{c:V.tinta2,g:.4,q:1}))}function oE(n,e){let t=Yn,i=Zn,r={c:V.hueso,g:.4},s={c:V.amarillo,g:.4};for(let o=0;o<4;o++)for(let a=0;a<4;a++){let c=a*t/4,l=-o*i/4;e("losa",(a+o)/6,[c+t/8,0,l-i/8]),n.caja(c+.03,-.3,l-i/4+.03,c+t/4-.03,.02,l-.03,{c:"#f1f4f7",g:.95,seg:3,caras:"xXYzZ"})}Kr.forEach((o,a)=>{Jr.forEach((c,l)=>{e("columna",(a+l*.35)/8.05,[c,0,o]),n.caja(c-.24,.02,o-.24,c+.24,10.3,o+.24,{...r,seg:3}),n.caja(c-.42,.02,o-.42,c+.42,.12,o+.42,{c:V.acero}),n.caja(c-.26,.12,o-.26,c+.26,1.3,o+.26,{c:V.amarillo,p:yt.RIESGO,q:6})});for(let c=0;c<3;c++){let l=Jr[c],u=Jr[c+1],h=10.35,f=11.85,d=6,p={...r,abierta:!0};e("armadura",(a+c*.4)/7.8,[(l+u)/2,h,o]),n.viga([l,f,o],[u,f,o],.2,.16,r),n.viga([l,h,o],[u,h,o],.2,.16,r);for(let g=0;g<d;g++){let m=l+(u-l)*g/d,_=l+(u-l)*(g+1)/d,y=(m+_)/2;n.viga([m,h,o],[y,f,o],.1,.1,p),n.viga([y,f,o],[_,h,o],.1,.1,p)}}});for(let o=0;o<7;o++)for(let a=0;a<3;a++){let c=Kr[o],l=Kr[o+1];e("larguero",(o+a*.3)/6.6,[Jr[a]+7.8,11.98,(c+l)/2],{paso:a===1&&o===4});for(let u=0;u<6;u++){let h=Jr[a]+.2+u*2.6;n.viga([h,12.02,c],[h,12.02,l],.1,.2,{c:V.aceroClaro,abierta:!0})}}for(let o=0;o<7;o++){let a=(Kr[o]+Kr[o+1])/2;e("lampara",o/6,[24,10.2,a]);for(let c of[11.1,17.1,23.1,29.1,35.1,41.1])n.caja(c-.12,9.9,a-1.7,c+.12,9.98,a+1.7,{c:V.luz,e:1}),n.caja(c-.16,9.98,a-1.75,c+.16,10.06,a+1.75,{c:V.hueso})}}var Fs=2048,Ac=(n,e,t,i)=>[n/Fs,1-(e+i)/Fs,(n+t)/Fs,1-e/Fs],Ns={logo:[0,0,1e3,320],logoB:[1024,0,1e3,320],acceso:[720,1850,600,100],andenes:[0,1850,700,100],bienvenido:[1330,1850,700,100]};for(let n in Ns)Gt[n]=Ac(...Ns[n]);Gt.num=[null];Gt.nave=[null];Gt.naveT=[null];Gt.techo=[];for(let n=1;n<=7;n++)Gt.num[n]=Ac((n-1)*200,340,190,190);var k_=n=>[(n-1)%4*512,560+Math.floor((n-1)/4)*180,500,174];for(let n=1;n<=8;n++){let[e,t,i,r]=k_(n);Gt.nave[n]=Ac(e,t,i,r),Gt.naveT[n]=Ac(e,t+380,i,r)}for(let n=0;n<4;n++)Gt.techo[n]=Ac(n*512,1320,500,500);var B_=(n,e)=>`${n} ${e}px Archivo, system-ui, sans-serif`,z_=n=>new Promise(e=>{let t=new Image;t.crossOrigin="anonymous",t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n});async function V_(n){let e=document.fonts?Promise.race([Promise.all([document.fonts.load("900 100px Archivo","IMAX0123"),document.fonts.load("700 40px Archivo","Nave")]),new Promise(f=>setTimeout(f,1800))]):null,[t,i]=await Promise.all([z_(n+"img/logo.webp"),z_(n+"img/logo-blanco.webp"),e]),r=document.createElement("canvas");r.width=r.height=Fs;let s=r.getContext("2d");s.clearRect(0,0,Fs,Fs),"fontStretch"in s&&(s.fontStretch="expanded"),s.imageSmoothingQuality="high";let o=(f,d,p,g,m,_,y,M)=>{s.fillStyle=M,s.font=B_(_,y),s.textAlign="center",s.textBaseline="middle",s.fillText(f,d+g/2,p+m/2+y*.04,g*.96)},a=(f,[d,p,g,m],_)=>{if(f){let y=Math.min(g/f.width,m/f.height)*.94,M=f.width*y,S=f.height*y;s.drawImage(f,d+(g-M)/2,p+(m-S)/2,M,S)}else o("i-MAX",d,p,g,m,900,m*.6,_)};a(t,Ns.logo,"#1457b8"),a(i,Ns.logoB,"#ffffff");for(let f=1;f<=7;f++)o(String(f),(f-1)*200,340,190,190,900,150,"#0b1726");for(let f=1;f<=8;f++){let[d,p,g,m]=k_(f),_="N"+String(f).padStart(2,"0");o(_,d,p,g,m,900,170,"#ffffff"),o(_,d,p+380,g,m,900,170,"#12243b")}"IMAX".split("").forEach((f,d)=>o(f,d*512,1320,500,500,900,600,"#12243b")),o("ANDENES",...Ns.andenes,800,84,"#12243b"),o("ACCESO",...Ns.acceso,800,84,"#12243b"),o("BIENVENIDO",...Ns.bienvenido,800,84,"#ffffff");let c=new Fo(r);c.colorSpace=Fn,c.anisotropy=8,c.minFilter=$i,c.magFilter=on,c.generateMipmaps=!0;let l=document.createElement("canvas");l.width=1050,l.height=225;let u=l.getContext("2d");"fontStretch"in u&&(u.fontStretch="ultra-expanded"),u.fillStyle="#000",u.fillRect(0,0,1050,225),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="alphabetic",u.font=B_(900,236),u.fillText("IMAX",525,196,900);let h=new Fo(l);return h.colorSpace=Ni,h.minFilter=on,h.generateMipmaps=!1,an&&(h.minFilter=$i,h.generateMipmaps=!0,h.anisotropy=8),{atlas:c,mascara:h}}var aE=1.2,G_=`
uniform vec4 uAuto[6]; uniform vec4 uPuntero, uOnda, uPlanoR; uniform vec4 uLote, uRed; uniform float uMar, uLoteF, uAltura; uniform sampler2D uPlano;
${an?`uniform float uPaso, uLoteG;
#define PASO uPaso`:`const float PASO = ${aE.toFixed(3)};`}
${an?"uniform sampler2D uOndas; uniform vec4 uOndasR; uniform float uOndasF;":""}
// devuelve: altura del centro, radio, tinte amarillo
vec3 puntoPiso(vec2 c){
  vec4 pl = texture2D(uPlano, (c - uPlanoR.xy) / uPlanoR.zw);
  vec2 k = floor(c / PASO + 0.5);
  float gr = step(0.5, 1.0 - min(1.0, mod(k.x, 6.0) + mod(k.y, 6.0)));
  float r = mix(0.135 * (1.0 - smoothstep(0.25, 0.8, uAltura)), 0.215 + 0.40 * uAltura, gr) * smoothstep(0.35, 0.65, pl.r)${an?" * PASO / 1.2":""};
  // el lote se despeja del centro hacia afuera cuando empieza la obra
  vec2 ql = abs(${an?"mat2(cos(uLoteG), sin(uLoteG), -sin(uLoteG), cos(uLoteG)) * (c - uLote.xy)":"c - uLote.xy"}) - uLote.zw; float dl = max(ql.x, ql.y), lt = 0.0;
  if (dl < 1.2) { float fr = clamp(uLoteF * 1.35 - length((c - uLote.xy) / uLote.zw) * 0.25, 0.0, 1.0); r *= 1.0 - fr * step(dl, 0.6); lt = sin(fr * 3.1416) * step(dl, 0.6); }
  float t = uTiempo;
  float o = sin(c.x * 0.21 + t * 0.75) + sin(c.y * 0.155 - t * 0.6 + c.x * 0.06) + 0.6 * sin((c.x - c.y) * 0.11 + t * 0.9);
  float y = r + uMar * max(0.0, 1.0 + o * 0.62) + lt * 1.6, am = lt;
  // red de calles: pulsos amarillos que recorren el bulevar y entran a cada patio
  if (uRed.x > 0.0) {
    float zp = mod(c.y - 50.0 + 48.0, 96.0) - 48.0, eje = min(abs(abs(c.x) - 4.2), abs(abs(zp) - 1.8) + max(0.0, abs(c.x) - 66.0));
    float en = (1.0 - smoothstep(0.55, 1.0, eje)) * smoothstep(0.35, 0.65, pl.r), al = abs(c.x) < 5.4 ? c.y : abs(c.x) + c.y;
    float av = step(distance(c, uOnda.xy), uRed.y) * uRed.x, pu = pow(0.5 + 0.5 * sin(al * 0.13 - uTiempo * 2.4), 3.0);
    am = max(am, en * av * (0.6 + 0.4 * pu)); r = mix(r, 0.34 + 0.30 * pu, en * av); y += en * av * (0.3 + pu * 0.9);
  }
  // los tr\xE1ilers hunden los puntos a su paso
  for (int i = 0; i < 6; i++) {
    vec4 a = uAuto[i]; vec2 d = c - a.xy; d = vec2(d.x * a.z + d.y * a.w, -d.x * a.w + d.y * a.z);   // x a lo largo
    vec2 q = abs(d) - vec2(11.5, 1.5); float s = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    float h = smoothstep(1.5, -0.1, s); y = mix(y, -r * 1.5, h); y += 0.42 * exp(-pow((s - 1.9) * 1.25, 2.0));
  }
  float dp = distance(c, uPuntero.xy), lp = exp(-dp * dp / (uPuntero.w * uPuntero.w + 0.001)) * uPuntero.z; y += lp * 1.25; am = max(am, smoothstep(0.12, 0.7, lp));
  float ro = distance(c, uOnda.xy) - uOnda.z, on = exp(-ro * ro / 22.0) * uOnda.w; y += on * 3.2; am = max(am, smoothstep(0.25, 0.85, on));
${an?`  vec2 uo = (c - uOndasR.xy) / uOndasR.zw;
  if (uo.x > 0.0 && uo.x < 1.0 && uo.y > 0.0 && uo.y < 1.0) { float w = textureLod(uOndas, uo, 0.0).r; y = max(y + w * uOndasF, -r * 1.5); am = max(am, smoothstep(0.22, 0.85, w)); }
`:""}${an?`  float cre = 1.0 + (PASO / 1.2 - 1.0) * 0.95 * smoothstep(0.25, 0.6, am); y += r * (cre - 1.0); r *= cre;
`:""}  return vec3(y, r, am);
}
`,uN=`
#include <common>
${jn}
${wc}
varying vec2 vQ; varying vec3 vCol, vC; varying float vS, vR, vSuave;
void main(){
  float d = length(vQ), a = fwidth(d);
  #ifdef SUAVE
    float al = (1.0 - smoothstep(1.0 - vSuave, 1.0, d)) * (1.0 - 0.45 * vSuave);
  #else
    float al = 1.0 - smoothstep(1.0 - a * 1.2, 1.0, d);
  #endif
  if (al < 0.02) discard;
  float z = sqrt(max(0.0, 1.0 - min(d * d, 0.98)));
  vec3 X = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Y = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 V = normalize(cameraPosition - vC), N = normalize(X * vQ.x + Y * vQ.y + V * z);
  vec3 c = iluminar(vCol, N, V, 0.62 + 0.38 * smoothstep(-1.0, 0.6, N.y), vS, 0.55);
  c = mix(c, fondo(vC), bruma(vC));
  gl_FragColor = vec4(c, al);
  #include <colorspace_fragment>
}`,hN=`
#include <common>
#include <shadowmap_pars_vertex>
${jn}
${G_}
varying vec2 vQ; varying vec3 vCol, vC; varying float vS, vR, vSuave;
#ifdef USE_SHADOWMAP
  #ifdef SHADOWMAP_TYPE_PCF
    uniform sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
  #else
    uniform sampler2D directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
  #endif
#endif
float sombraEn(vec3 w){
  #ifdef USE_SHADOWMAP
    vec4 s = directionalShadowMatrix[0] * vec4(w + uSol * 0.35, 1.0); s.xyz /= s.w;
    if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
    #ifdef SHADOWMAP_TYPE_PCF
      return textureLod(directionalShadowMap[0], vec3(s.xy, s.z), 0.0);
    #else
      return step(s.z, textureLod(directionalShadowMap[0], s.xy, 0.0).r);
    #endif
  #else
    return 1.0;
  #endif
}
void poner(vec3 c, float r){
  vec4 mv = viewMatrix * vec4(c, 1.0); vSuave = 0.0;
  #ifdef SUAVE
    // cerca del lente se ven grandes y desenfocadas
    float cerca = 1.0 - smoothstep(2.5, 11.0, -mv.z); vSuave = cerca * 0.85; r *= 1.0 + cerca * 0.55;
    if (cerca <= 0.0) r = 0.0;
  #else
    if (-mv.z < 2.6) r = 0.0;
  #endif
  mv.xy += position.xy * r; vQ = position.xy; vC = c; vR = r;
  gl_Position = projectionMatrix * mv;
  if (r <= 0.0005) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`;var H_={value:0};var Mt=(n,e=0,t=1)=>n<e?e:n>t?t:n,Vn=(n,e,t)=>{let i=Mt((t-n)/(e-n));return i*i*(3-2*i)};var dn=(n,e,t)=>n+(e-n)*t,W_=(n,e=3)=>1-Math.pow(1-Mt(n),e);var Xp=n=>(n=Mt(n),n*n*n*(n*(n*6-15)+10)),Os=n=>(n=Mt(n),n<=0?0:1+2.1*Math.pow(n-1,3)+1.1*Math.pow(n-1,2)),X_=n=>{if(n=Mt(n),n<.7){let t=n/.7;return 1-t*t}let e=(n-.7)/.3;return .3*e*(1-e)};var Ec={...vt,LOTE_S:H_},cE=Object.fromEntries(Object.entries(Ec).map(([n,e])=>[n,e.value])),q_=n=>Array.isArray(n)?n.map(q_):n&&n.clone&&!n.isTexture?n.clone():n,j_=()=>Object.fromEntries(Object.entries(cE).map(([n,e])=>[n,q_(e)]));function li(n,e){for(let t in Ec)Ec[t].value=n[t];try{return e()}finally{for(let t in Ec)n[t]=Ec[t].value}}var Y_=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};function Z_(n,e){if(e)return!1;let t=new ri(4,4,zn);t.compareFunction=vc,t.minFilter=t.magFilter=on;let i=new gn(4,4,{depthTexture:t}),r=new gn(1,1),s=new Uint8Array(4),o=n.getContext(),a=new Gr,c=new Nt(new yr(2,2),new Kt({uniforms:{s:{value:t}},depthTest:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2DShadow s; void main(){ gl_FragColor = vec4(texture(s, vec3(0.5, 0.5, 0.3)), texture(s, vec3(0.5, 0.5, 0.8)), textureLod(s, vec3(0.5, 0.5, 0.3), 0.0), 1.0); }"}));return c.frustumCulled=!1,a.add(c),n.setRenderTarget(i),o.clearDepth(.5),n.clear(),o.clearDepth(1),n.setRenderTarget(r),n.render(a,new vn),n.readRenderTargetPixels(r,0,0,1,1,s),n.setRenderTarget(null),i.dispose(),r.dispose(),t.dispose(),c.geometry.dispose(),c.material.dispose(),s[0]>200&&s[1]<60&&s[2]>200}var $_=new Rn;$_.setAttribute("position",new Rt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var lE=new Cs(-1,1,1,-1,0,1);function qp(n,e,t={}){let i=new Kt({vertexShader:"varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:n,uniforms:e,defines:t,depthTest:!1,depthWrite:!1}),r=new Nt($_,i),s=new Gr;return r.frustumCulled=!1,s.add(r),{m:i,u:e,ir(o,a){o.setRenderTarget(a),o.render(s,lE)}}}var jp=`
uniform sampler2D tProf; uniform vec4 uProy; uniform vec2 uCN;
float zDe(float d){ return uCN.x * uCN.y / (uCN.y - d * (uCN.y - uCN.x)); }
vec3 posDe(vec2 uv, float z){ return vec3((uv * 2.0 - 1.0 + uProy.zw) * z / uProy.xy, -z); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,MN=`
varying vec2 vUv; uniform vec2 uTam; uniform vec3 uRadio;
${jp}
void main(){
  float d0 = textureLod(tProf, vUv, 0.0).r; if (d0 >= 0.99999) { gl_FragColor = vec4(1.0, 1000.0, 0.0, 1.0); return; }
  float z = zDe(d0); vec3 p = posDe(vUv, z); vec2 px = 1.0 / vec2(textureSize(tProf, 0));
  #define PT(o) posDe(vUv + (o), zDe(textureLod(tProf, vUv + (o), 0.0).r))
  vec3 r = PT(vec2(px.x, 0.0)) - p, l = p - PT(vec2(-px.x, 0.0)), u = PT(vec2(0.0, px.y)) - p, b = p - PT(vec2(0.0, -px.y));
  vec3 N = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(b.z) ? u : b)), V = normalize(-p);
  float R = uRadio.x, rp = min(R * uProy.y * 0.5 * uTam.y / z, uRadio.y); if (rp < 1.2) { gl_FragColor = vec4(1.0, z, 0.0, 1.0); return; }
  float fi = ign(gl_FragCoord.xy), fr = ign(gl_FragCoord.yx + 37.3), luz = 0.0; vec2 pt = 1.0 / uTam;
  for (int s = 0; s < CORTES; s++) {
    float a = (float(s) + fi) / float(CORTES) * 3.14159265; vec2 om = vec2(cos(a), sin(a)); vec3 D = vec3(om, 0.0), O = D - V * dot(D, V), eje = normalize(cross(O, V)), pn = N - eje * dot(N, eje);
    float ln = length(pn), cn = clamp(dot(pn, V) / ln, 0.0, 1.0), n = sign(dot(O, pn)) * acos(cn), lo0 = cos(n + 1.5707963), lo1 = cos(n - 1.5707963), h0 = lo0, h1 = lo1;
    for (int k = 0; k < PASOS; k++) {
      float t = (float(k) + fr) / float(PASOS); t = t * t + 1.3 / rp; vec2 o = om * t * rp * pt;
      vec3 q0 = PT(o) - p, q1 = PT(-o) - p; float l0 = length(q0), l1 = length(q1);
      h0 = max(h0, mix(lo0, dot(q0 / l0, V), clamp((R - l0) / (R * 0.62), 0.0, 1.0))); h1 = max(h1, mix(lo1, dot(q1 / l1, V), clamp((R - l1) / (R * 0.62), 0.0, 1.0)));
    }
    float a0 = -acos(clamp(h1, -1.0, 1.0)), a1 = acos(clamp(h0, -1.0, 1.0));
    luz += ln * ((cn + 2.0 * a0 * sin(n) - cos(2.0 * a0 - n)) + (cn + 2.0 * a1 * sin(n) - cos(2.0 * a1 - n))) * 0.25;
  }
  gl_FragColor = vec4(clamp(luz / float(CORTES), 0.0, 1.0), z, 0.0, 1.0);
}`;var K_=`
uniform sampler2D tColor, tAO; uniform mat4 uMundo; uniform vec4 uNiebla, uCampo, uFocoZ; uniform vec2 uCampoF, uFuerza;
float nieblaDe(vec3 pv){
  float d = length(pv), f = smoothstep(uNiebla.x, uNiebla.y, d); f = f * f * (3.0 - 2.0 * f) * 0.4 + f * 0.6; vec3 w = (uMundo * vec4(pv, 1.0)).xyz;
  vec2 q = abs(w.xz - uCampo.xy) - uCampo.zw; float r = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  return 1.0 - (1.0 - f) * (1.0 - smoothstep(0.0, uCampoF.y, r) * uCampoF.x);
}
float cocDe(float z, float d){ return d >= 0.99999 ? 1.0 : z < uFocoZ.y ? -(1.0 - smoothstep(uFocoZ.x, uFocoZ.y, z)) : smoothstep(uFocoZ.z, uFocoZ.w, z); }
vec3 conSombra(vec3 c, float ao, float n){
  ao = mix(1.0, pow(ao, uFuerza.x), 1.0 - n);
  vec3 a = 2.0404 * c - 0.3324, b = -4.7951 * c + 0.6417, k = 2.7552 * c + 0.6903, r = max(vec3(ao), ((ao * a + b) * ao + k) * ao);   // en lo claro la luz rebota y la sombra pesa menos
  return c * mix(vec3(0.36, 0.46, 0.62), vec3(1.0), clamp(mix(vec3(ao), r, 0.35), 0.0, 1.0));
}
`,SN=`
varying vec2 vUv; ${jp} ${K_}
void main(){
  // cada pixel chico junta cuatro grandes; pesan m\xE1s los desenfocados para que la orilla de lo n\xEDtido no deje halo
  ivec2 p = ivec2(gl_FragCoord.xy) * 2, t = textureSize(tColor, 0) - 1; vec3 c = vec3(0.0); float w = 0.0, k = 0.0, zz = 0.0, dd = 0.0;
  for (int i = 0; i < 4; i++) { ivec2 q = min(p + ivec2(i & 1, i >> 1), t); float d = texelFetch(tProf, q, 0).r, z = zDe(d), f = cocDe(z, d), m = 0.03 + abs(f); c += texelFetch(tColor, q, 0).rgb * m; w += m; k += f * m; zz += z * m; dd += (d >= 0.99999 ? 1.0 : 0.0) * m; }
  c /= w; gl_FragColor = vec4(conSombra(c, textureLod(tAO, vUv, 0.0).r, dd / w > 0.5 ? 1.0 : nieblaDe(posDe(vUv, zz / w))), k / w);
}`;var bN=`
varying vec2 vUv; uniform sampler2D tLente; uniform vec4 uReticula; uniform float uPix, uReticulaF, uReticulaT; ${jp} ${K_}
void main(){
  float d = textureLod(tProf, vUv, 0.0).r, z = zDe(d); vec3 c = textureLod(tColor, vUv, 0.0).rgb;
  #ifdef CON_AO
    // la sombra viene a media resoluci\xF3n: se toman los vecinos que est\xE1n a la misma distancia
    vec2 ta = vec2(textureSize(tAO, 0)), pa = vUv * ta - 0.5, ba = floor(pa), fa = pa - ba; float s = 0.0, w = 0.0;
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) { vec4 q = texelFetch(tAO, clamp(ivec2(ba) + ivec2(i, j), ivec2(0), ivec2(ta) - 1), 0); float k = (i == 0 ? 1.0 - fa.x : fa.x) * (j == 0 ? 1.0 - fa.y : fa.y) * exp(-abs(q.g - z) / (0.01 * z + 0.02)) + 1e-4; s += q.r * k; w += k; }
    c = conSombra(c, s / w, d >= 0.99999 ? 1.0 : nieblaDe(posDe(vUv, z)));
  #endif
  #ifdef CON_LENTE
    vec4 b = textureLod(tLente, vUv, 0.0); c = mix(c, b.rgb, max(smoothstep(0.03, 0.22, abs(cocDe(z, d))), smoothstep(0.0, 0.5, b.a)));
  #endif
  // ret\xEDcula de puntos del fondo: solo donde la niebla ya borr\xF3 la escena
  vec3 pv = posDe(vUv, z), dir = normalize(mat3(uMundo) * pv); vec2 pr = (gl_FragCoord.xy - uReticula.xy) / uReticula.z, kr = floor(pr + 0.5), fr = (pr - kr) * uReticula.z;
  float gr = step(mod(kr.x, 6.0) + mod(kr.y, 6.0), 0.5), rr = mix(1.0, 1.9, gr) * uPix, n = d >= 0.99999 ? 1.0 : nieblaDe(pv);
  c = mix(c, vec3(0.05, 0.12, 0.24), (1.0 - smoothstep(rr - 0.6, rr + 0.6, length(fr))) * mix(0.30, 0.60, gr) * max(smoothstep(0.0, 0.10, dir.y), uReticulaT) * uReticulaF * n * n);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (ign(gl_FragCoord.xy) - 0.5) / 255.0;
}`;function Yp(n){let e={x:0,y:0,sx:0,sy:0,dentro:0,f:0,rayo:new q(0,0,-1),ojo:n.position};return e.mover=t=>{let i=1-Math.exp(-t*4.2);e.sx+=(e.x*e.dentro-e.sx)*i,e.sy+=(e.y*e.dentro-e.sy)*i,e.f=dn(e.dentro,e.f,Math.exp(-t*9))},e.lanzar=()=>e.rayo.set(e.x,e.y,.5).unproject(n).sub(n.position).normalize(),e.toca=(t,i)=>{let r=t===1?e.rayo.y:e.rayo.z,s=t===1?n.position.y:n.position.z,o=(i-s)/r;return o>0&&isFinite(o)?[n.position.x+e.rayo.x*o,n.position.y+e.rayo.y*o,n.position.z+e.rayo.z*o,o]:null},e}var Uh=`
#ifdef PIEZAS
  attribute float aPieza;
  uniform sampler2D uPiezas;
  // Cada pieza trae su matriz (3 renglones) y su estado: asentada, brillo
  void moverPieza(inout vec3 p, inout vec3 n, out vec2 est){
    int k = int(aPieza + 0.5);
    vec4 a = texelFetch(uPiezas, ivec2(0, k), 0), b = texelFetch(uPiezas, ivec2(1, k), 0), c = texelFetch(uPiezas, ivec2(2, k), 0), e = texelFetch(uPiezas, ivec2(3, k), 0);
    vec4 q = vec4(p, 1.0);
    p = vec3(dot(a, q), dot(b, q), dot(c, q));
    n = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n));
    est = e.xy;
  }
#endif
`,Bh=`
#ifdef USE_INSTANCING
  attribute vec4 aInst; uniform vec2 uCrece;
  float crecer(mat4 M){ float t = clamp((M[3].z - uCrece.x) / uCrece.y - aInst.w * 0.9, 0.0, 1.0); float q = t - 1.0; return t <= 0.0 ? 0.0 : 1.0 + 2.4 * q * q * q + 1.4 * q * q; }
#endif
`,CN=`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec2 aUv; attribute vec4 aCol, aMat;
varying vec2 vU; varying vec4 vC; flat varying vec4 vM; varying vec3 vN, vW; varying float vBrillo;
#ifdef USE_INSTANCING
  flat varying vec4 vInst;
#endif
${Uh}
${Bh}
void main(){
  vec3 transformed = position; vec3 nn = normal; vec2 est = vec2(1.0, 0.0);
  #ifdef PIEZAS
    moverPieza(transformed, nn, est);
  #endif
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
    M = modelMatrix * instanceMatrix; vInst = aInst; transformed *= crecer(M); if (crecer(M) <= 0.0) transformed = vec3(0.0);
  #endif
  vec4 worldPosition = M * vec4(transformed, 1.0);
  vN = normalize(mat3(M) * nn);
  vec3 transformedNormal = normalize(mat3(viewMatrix) * vN);
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  vU = aUv; vC = vec4(pow(aCol.rgb, vec3(2.2)), mix(1.0, aCol.a, est.x)); vM = aMat; vW = worldPosition.xyz; vBrillo = est.y;
  #include <shadowmap_vertex>
}`,RN=`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${jn}
${wc}
uniform sampler2D uAtlas, uMascara;
uniform float uLuces, uOpaco; uniform vec4 uLetra; uniform vec3 uLetraC;
#ifdef USE_INSTANCING
  flat varying vec4 vInst;
#endif
varying vec2 vU; varying vec4 vC; flat varying vec4 vM; varying vec3 vN, vW; varying float vBrillo;

// L\xEDnea suave de ancho w (m) en x = 0 mod p; se apaga cuando ya no cabe en la pantalla
float linea(float x, float p, float w){
  float a = fwidth(x), d = abs(fract(x / p + 0.5) - 0.5) * p;
  return (1.0 - smoothstep(w * 0.5 - a * 0.5, w * 0.5 + a, d)) * clamp(w * 2.2 / a, 0.0, 1.0) * (1.0 - smoothstep(0.35, 0.9, a / p));
}
void main(){
  if (uEspejo > 0.5 && vW.y < 0.02) discard;
  vec3 N = normalize(gl_FrontFacing ? vN : -vN), V = normalize(cameraPosition - vW);
  vec3 alb = vC.rgb;
  #ifdef USE_INSTANCING
    alb *= vInst.rgb;
  #endif
  float ao = vC.a, g = vM.z / 255.0, em = vM.y / 255.0; int p = int(vM.x + 0.5); float q = vM.w;
  // eje horizontal de la cara, para inclinar la normal en las costillas de la l\xE1mina
  vec3 T = normalize(abs(N.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : cross(vec3(0.0, 1.0, 0.0), N));
  float fu = fwidth(vU.x), fv = fwidth(vU.y);
  if (p == 1) {                                                          // l\xE1mina acanalada
    float per = q > 0.0 ? q * 0.1 : 0.5, x = vU.x / per, ve = 1.0 - smoothstep(0.18, 0.5, fu / per);
    float t = fract(x) - 0.5, s = smoothstep(0.16, 0.22, abs(t)) - smoothstep(0.38, 0.44, abs(t));
    N = normalize(N + T * sign(t) * s * 0.75 * ve);
    alb *= 1.0 - 0.22 * ve * smoothstep(0.40, 0.5, abs(t));
    alb *= 1.0 - 0.25 * linea(vU.y, 6.1, 0.05);
  } else if (p == 2) {                                                   // panel de concreto o aislado
    float pu = q > 0.0 ? q * 0.1 : 8.0;
    alb *= 1.0 - 0.42 * max(linea(vU.x, pu, 0.07), linea(vU.y, 3.4, 0.05));
    alb *= 0.965 + 0.05 * hash1(floor(vec2(vU.x / pu, vU.y / 3.4)));
  } else if (p == 3) {                                                   // muro con ret\xEDcula de puntos; el texto se lee por el tama\xF1o del punto
    float s = 0.40; vec2 c = floor(vU / s), f = (fract(vU / s) - 0.5) * s; vec2 m = (c + 0.5) * s / vec2(42.0, 9.0);
    float t = texture2D(uMascara, m).r, r = mix(0.045, 0.172, t), a = max(fu, fv);
    float d = 1.0 - smoothstep(r - a * 0.6, r + a * 0.6, length(f));
    float lejos = smoothstep(0.16, 0.42, a / s), cob = 3.1416 * r * r / (s * s);
    d = mix(d, cob, lejos);
${an?`    t = mix(t, texture2D(uMascara, vU / vec2(42.0, 9.0)).r, lejos); d = mix(d, mix(0.12, 0.94, t), lejos);   // desde el aire los puntos ya no se distinguen: letra lisa y sin escalones
`:""}    alb = mix(alb, mix(vec3(0.30, 0.42, 0.56), vec3(0.92, 0.95, 1.0), t), d * mix(0.55, 1.0, t));
    alb *= 1.0 - 0.45 * linea(vU.x, 8.0, 0.06);
  } else if (p == 4) {                                                   // cortina seccional
    float h = 0.56, y = vU.y / h, ve = 1.0 - smoothstep(0.2, 0.6, fv / h);
    alb *= 1.0 - 0.38 * linea(vU.y, h, 0.035);
    N = normalize(N + vec3(0.0, 1.0, 0.0) * (smoothstep(0.80, 0.98, fract(y)) - smoothstep(0.20, 0.02, fract(y))) * 0.5 * ve);
    vec2 w = abs(vec2(vU.x - 1.45, vU.y - 1.96)); float vid = step(w.x, 0.34) * step(w.y, 0.13);
    alb = mix(alb, vec3(0.03, 0.07, 0.13), vid);
  } else if (p == 5) {                                                   // cubierta engargolada
    float x = vU.x / 0.6, ve = 1.0 - smoothstep(0.15, 0.5, fu / 0.6);
    float t = fract(x) - 0.5;
    if (uLetra.w > 0.0) {                                                // letra gigante en medio tono: uLetra = u0, v0, lado (uv; negativo en espejo), avance
      float pz = 1.35; vec2 c = floor(vU / pz), f2 = (fract(vU / pz) - 0.5) * pz, cc = (c + 0.5) * pz; vec2 lc = vec2(cc.x / 47.3, cc.y / 55.3); if (uLetra.z < 0.0) lc.x = 1.0 - lc.x;
      float cob = texture2D(uAtlas, uLetra.xy + lc * abs(uLetra.z)).a; float rr = 0.70 * cob * clamp(uLetra.w * 2.2 - length(lc - 0.5) * 1.6, 0.0, 1.0);
      float aa = max(fu, fv), dd = 1.0 - smoothstep(rr - aa * 0.7, rr + aa * 0.7, length(f2)); dd = mix(dd, min(1.0, 3.1416 * rr * rr / (pz * pz)), smoothstep(0.3, 0.7, aa / pz));
      alb = mix(alb, uLetraC, dd * step(0.01, rr));
    }
    alb *= 1.0 - 0.30 * linea(vU.x, 0.6, 0.06); N = normalize(N + vec3(sign(t) * smoothstep(0.40, 0.5, abs(t)) * 0.6 * ve, 0.0, 0.0));
  } else if (p == 6) {                                                   // franja de seguridad
    float x = vU.x + vU.y, per = q > 0.0 ? q * 0.1 : 0.9, a = fwidth(x), d = abs(fract(x / per) - 0.5) * per;
    alb = mix(vec3(0.010, 0.020, 0.038), alb, smoothstep(per * 0.25 - a * 0.6, per * 0.25 + a * 0.6, d));
  } else if (p == 7) {                                                   // ventana con gente trabajando adentro
    float cu = max(q, 10.0) * 0.1; vec2 c = floor(vec2(vU.x / cu, vU.y / 3.6)); float h = hash1(c + floor(vW.xz / 40.0));
    float m = max(linea(vU.x, cu, 0.10), linea(vU.y, 1.8, 0.07));
    vec3 dentro = mix(vec3(0.34, 0.47, 0.62), vec3(1.0, 0.90, 0.70), step(0.55, h)) * mix(0.55, 1.05, hash1(c + 7.3));
    dentro *= 0.75 + 0.45 * fract(vU.y / 3.6);
    alb = mix(dentro, vec3(0.012, 0.03, 0.06), m); em = (1.0 - m) * mix(0.35, 0.8, uLuces);
  } else if (p == 8) {                                                   // caja de tr\xE1iler
    alb *= 1.0 - 0.16 * linea(vU.x, 1.22, 0.03);
    N = normalize(N + T * sin(vU.x * 6.2832 / 0.305) * 0.05 * (1.0 - smoothstep(0.1, 0.4, fu / 0.305)));
  } else if (p == 9) {                                                   // montante de rack: perforaciones
    vec2 f = fract(vU / vec2(0.12, 0.16)) - 0.5; alb *= 1.0 - 0.5 * (1.0 - smoothstep(0.16, 0.24, length(f))) * (1.0 - smoothstep(0.1, 0.4, fv / 0.16));
  } else if (p == 10) {                                                  // caja de cart\xF3n con cinta
    float w = abs(vU.x - q * 0.05); alb = mix(alb, alb * 1.28 + 0.05, step(w, 0.07));
    alb *= 1.0 - 0.25 * linea(vU.y, 0.9, 0.02);
  } else if (p == 11) {                                                  // calca del atlas
    vec4 t = texture2D(uAtlas, vU); if (q > 0.5 && t.a < 0.02) discard; alb = mix(alb, t.rgb, t.a);
  }
  float sh = getShadowMask();
  vec3 c = iluminar(alb, N, V, ao, sh, g);
  c = mix(c, alb * 1.06, em);
  c = mix(c, vec3(1.0, 0.54, 0.004) * (0.62 + 0.45 * max(dot(N, uSol), 0.0)), vBrillo);
  c = mix(c, fondo(vW), bruma(vW));
  gl_FragColor = vec4(c, uOpaco);
  #include <colorspace_fragment>
}`,uE=`
#include <common>
${Uh}
${Bh}
void main(){
  vec3 p = position; vec3 n = normal; vec2 e;
  #ifdef PIEZAS
    moverPieza(p, n, e);
  #endif
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
    M = modelMatrix * instanceMatrix; p *= crecer(M);
  #endif
  gl_Position = projectionMatrix * viewMatrix * M * vec4(p, 1.0);
}`,hE="void main(){ gl_FragColor = vec4(1.0); }",Zp=new we(-9999,1);function zh(n=null,e=Zp){let t={};return n&&(t.PIEZAS=1),new Kt({vertexShader:uE,fragmentShader:hE,defines:t,uniforms:{uPiezas:{value:n},uCrece:{value:e}}})}var Cc=class{constructor(e){this.n=e,this.d=new Float32Array(e*16),this.tex=new _r(this.d,4,e,ci,kn),this.tex.minFilter=this.tex.magFilter=Pt,this.tex.needsUpdate=!0;for(let t=0;t<e;t++)this.pon(t,null)}pon(e,t,i=0,r=0,s=0,o=0,a=0,c=0,l=1,u=1,h=0,f=l){let d=e*16,p=this.d,g=Math.cos(a),m=Math.sin(a),_=Math.cos(o),y=Math.sin(o),M=Math.cos(c),S=Math.sin(c),w=(g*M+m*y*S)*l,T=(-g*S+m*y*M)*f,x=m*_*l,v=_*S*l,b=_*M*f,E=-y*l,N=(-m*M+g*y*S)*l,L=(m*S+g*y*M)*f,D=g*_*l,I=t?t[0]:0,k=t?t[1]:0,Z=t?t[2]:0;p[d]=w,p[d+1]=T,p[d+2]=x,p[d+3]=I+i-(w*I+T*k+x*Z),p[d+4]=v,p[d+5]=b,p[d+6]=E,p[d+7]=k+r-(v*I+b*k+E*Z),p[d+8]=N,p[d+9]=L,p[d+10]=D,p[d+11]=Z+s-(N*I+L*k+D*Z),p[d+12]=u,p[d+13]=h}lista(){this.tex.needsUpdate=!0}};function $p(){let n=[],e=new Ft,t=new Ft,i=(r,s,o,a)=>{let c=n.length;return n.push({g:r,u:Mt(s),id:c,...a}),e.pieza(c,o),t.pieza(c,o),c};fE(e,i),U_(e,t,{reg:i});for(let r of n)r.piv=e.pivotes[r.id];return{geo:e.geometria(!0),vid:t.geometria(!0),lista:n,malla:e}}function fE(n,e){let t={c:V.amarillo,e:.85},i=.03,r=.06,s=.16,o=Yn,a=Zn,c=(u,h,f,d,p=s)=>{e("trazo",d,[u,0,f]),n.caja(u,i,f-p/2,h,r,f+p/2,t)},l=(u,h,f,d,p=s)=>{e("trazo",d,[u,0,h]),n.caja(u-p/2,i,h,u+p/2,r,f,t)};c(0,o,0,0,.3),l(o,0,-a,.12,.3),c(o,0,-a,.24,.3),l(0,-a,0,.36,.3),Kr.forEach((u,h)=>c(0,o,u,.42+h*.05)),Jr.forEach((u,h)=>l(u,0,-a,.5+h*.07)),l(cn[0],0,_n,.3,.24),l(cn[1],0,_n,.34,.24),c(cn[0],cn[1],_n,.44,.24),c(-1.9,11,1.9,.5,.24),l(-1.9,1.9,-13.6,.56,.24);for(let u of Kr)for(let h of Jr)e("cruz",(-u/56+h/90)/1.55,[h,0,u]),n.caja(h-.75,i,u-.75,h+.75,.3,u+.75,{c:V.concreto,seg:0}),n.caja(h-.42,.3,u-.42,h+.42,.42,u+.42,{c:V.amarillo,p:yt.RIESGO,q:5})}var dE={trazo:[0,.15,.07],cruz:[.07,.17,.05],losa:[.13,.26,.07],rampa:[.14,.24,.1],fosa:[.13,.2,.05],baranda:[.22,.27,.05],columna:[.21,.4,.085],armadura:[.34,.52,.09],larguero:[.44,.58,.07],lampara:[.52,.6,.04],fondo:[.5,.61,.075],costado:[.52,.65,.075],bulevar:[.56,.7,.085],frente:[.6,.72,.06],alto:[.65,.76,.07],cubierta:[.6,.81,.09],oficina:[.68,.86,.075],remate:[.76,.88,.06],hoja:[.8,.88,.04],anden:[.8,.9,.045],marquesina:[.86,.91,.05],equipo:[.87,.95,.05],letrero:[.92,.97,.05]};function Kp(n,e,t){for(let i of n.lista){let[r,s,o]=dE[i.g],a=Mt((t-(r+i.u*(s-r-o)))/o),c=i.piv,l=i.id;if(a<=0){e.pon(l,c,0,0,0,0,0,0,0,0,0);continue}let u=W_(a,3),h=1-u,f=X_(a),d=a<1?Vn(.55,.72,a)*(1-Vn(.72,1,a)):0,p=Math.min(1,a*5),g=Vn(.55,1,a);switch(i.g){case"trazo":{let m=1-Vn(.8,.9,t);e.pon(l,c,0,0,0,0,0,0,u*(m>0?1:0),1,0,m);break}case"cruz":e.pon(l,c,0,-.34*Vn(.2,.3,t),0,0,.8*h,0,Os(a),1,0);break;case"losa":e.pon(l,c,0,-.25*h,0,0,0,0,Os(a),g,0);break;case"rampa":e.pon(l,c,0,.01*h,0,Math.atan(Tc/_n)*(1-Xp(a)));break;case"fosa":e.pon(l,c);break;case"baranda":e.pon(l,c,0,-.6*h,0,0,0,0,1,1,d,u);break;case"columna":e.pon(l,c,0,26*f,0,.35*h*(i.id%2?1:-1),1.2*h,.5*h,p,g,d);break;case"armadura":e.pon(l,c,0,22*f,0,0,(i.id%2?.9:-.9)*h,.25*h,p,g,d);break;case"larguero":e.pon(l,c,0,9*h*h,-26*h,0,0,0,p,g,d*.7);break;case"lampara":e.pon(l,c,0,3*h,0,0,0,0,Os(a),1,0);break;case"fondo":e.pon(l,c,0,0,-1.5*h,-Math.PI/2*(1-kh(a)),0,0,p,g,d*.8);break;case"costado":e.pon(l,c,1.5*h,0,0,0,0,-Math.PI/2*(1-kh(a)),p,g,d*.8);break;case"bulevar":e.pon(l,c,-1.5*h,0,0,0,0,Math.PI/2*(1-kh(a)),p,g,d*.8);break;case"frente":e.pon(l,c,0,0,1*h,Math.PI/2*(1-kh(a)),0,0,p,g,d*.8);break;case"alto":e.pon(l,c,0,15*f,5*h,.6*h,0,0,p,g,d);break;case"cubierta":e.pon(l,c,0,16*f,0,-1.5*h,.3*h,.8*h,p,g,d*.9);break;case"oficina":e.pon(l,c,0,9*f*(i.u>.3?1:0),0,0,0,0,Os(a),g,d*.6);break;case"remate":e.pon(l,c,0,12*f,0,0,.5*h,.3*h,p,g,d);break;case"anden":case"marquesina":e.pon(l,c,0,0,5*h,0,0,0,Os(a),g,d);break;case"equipo":e.pon(l,c,0,14*f,0,0,1.6*h,0,p,g,d);break;default:e.pon(l,c,0,0,0,0,0,0,Os(a),g,d)}}e.lista()}var kh=n=>{let e=Xp(Mt(n/.8));return n>.8?1-.018*Math.sin((n-.8)/.2*Math.PI):e};var pE=[-4.6,-60.5,51.5,17.5];function Jp(n){let[e,t,i,r]=pE,s=.03,[o,a]=cn,c=_n,l={c:"#f7f9fb",seg:0,g:.2},u=(f,d,p,g)=>n.cuad([f,s,g],[p,s,g],[p,s,d],[f,s,d],l);u(e,t,i,-Zn),u(e,-Zn,0,0),u(Yn,-Zn,i,0),u(e,0,o,c),u(a,0,i,c),u(e,c,i,r);let h=[[.03,-.45,V.hueso],[-.45,-.72,V.amarillo],[-.72,-1.9,"#c9d4e0"],[-1.9,-3.6,V.tinta2]];for(let[f,d,p]of h)n.caja(e,d,t,i,f,r,{c:p,caras:"xXzZ",seg:0,g:.3});n.caja(e,-3.6,t,i,-3.5,r,{c:V.tinta,caras:"y"});for(let f=0;f<9;f++)n.cil(e-.02,-1.3,t+6+f*8,.34,.12,"x",12,{c:V.tinta});for(let f=0;f<7;f++)n.cil(e+4+f*8,-1.3,r-.1,.34,.14,"z",12,{c:V.tinta});n.caja(e+.3,.03,t+.3,-.9,.14,-15,{c:V.concreto,seg:0}),n.caja(Yn+.9,.03,t+.3,i-.3,.14,0,{c:V.concreto,seg:0})}var J_=14.2,Qr=1.22,Us=J_-1.1;function Ko(n,e,t,i,r=.51,s=.56,o=1){n.cil(e-s/2,t,i,r,s,"x",20,{c:V.goma,g:.06});let a=o>0?e+s/2:e-s/2;n.cil(o>0?a:a-.03,t,i,r*.58,.03,"x",16,{c:V.aceroClaro,g:.6}),n.cil(o>0?a:a-.08,t,i,r*.24,.08,"x",10,{c:V.acero,g:.6})}function Qp(n,{puertas:e=!0}={}){let t=J_,i=1.3,r=1.08,s=4.12,o={c:V.blanco,g:.45,seg:2.2};n.cuad([-i,r,0],[-i,r,t],[-i,s,t],[-i,s,0],{...o,p:yt.TRAILER}),n.cuad([i,r,t],[i,r,0],[i,s,0],[i,s,t],{...o,p:yt.TRAILER}),n.cuad([-i,s,0],[-i,s,t],[i,s,t],[i,s,0],{...o,p:yt.TRAILER}),n.cuad([-i,r,t],[i,r,t],[i,s,t],[-i,s,t],o);for(let a of[-1,1])n.caja(a*i,r-.1,0,a*(i+.02),r+.16,t,{c:V.tinta}),n.caja(a*i,s-.12,0,a*(i+.02),s,t,{c:V.aceroClaro}),n.caja(a*i,r+.16,0,a*(i+.015),r+.27,t,{c:V.amarillo}),n.caja(a*(i-.04),r,-.02,a*(i+.03),s,.1,{c:V.aceroClaro}),n.caja(a*(i-.04),r,t-.1,a*(i+.03),s,t+.03,{c:V.aceroClaro}),n.caja(a*(i-.05),.42,4.4,a*i,r-.08,10.6,{c:V.hueso,g:.4,seg:0});if(Gt.logo&&(n.calca([i+.022,1.7,9.6],[i+.022,1.7,4.6],[i+.022,3.3,4.6],[i+.022,3.3,9.6],Gt.logo,{c:V.blanco,g:.4}),n.calca([-i-.022,1.7,4.6],[-i-.022,1.7,9.6],[-i-.022,3.3,9.6],[-i-.022,3.3,4.6],Gt.logo,{c:V.blanco,g:.4})),n.caja(-i,r-.12,0,i,r,t,{c:V.tinta,seg:2.2}),n.cuad([-i+.05,Qr,0],[i-.05,Qr,0],[i-.05,Qr,t-.1],[-i+.05,Qr,t-.1],{c:V.madera,e:.1}),n.caja(-i,r-.1,-.06,i,Qr,.06,{c:V.aceroClaro}),n.caja(-i,s-.14,-.05,i,s,.06,{c:V.aceroClaro}),e)for(let a of[-1,1]){n.cuad([a>0?i-.05:-.01,Qr,-.02],[a>0?.01:-i+.05,Qr,-.02],[a>0?.01:-i+.05,s-.14,-.02],[a>0?i-.05:-.01,s-.14,-.02],{c:V.blanco,p:yt.TRAILER,g:.4});for(let c of[.32,.88])n.cil(a*c,Qr,-.07,.022,2.7,"y",6,{c:V.acero})}for(let a of[-1,1])n.caja(a*1.18,r-.34,-.06,a*.92,r-.2,0,{c:"#ff3b2e",e:.7}),n.caja(a*1.25,.45,.05,a*1.12,r-.1,.18,{c:V.acero});n.caja(-1.2,.42,0,1.2,.56,.14,{c:V.amarillo,p:yt.RIESGO,q:6});for(let a of[1.6,2.95])for(let c of[-1,1])Ko(n,c*1,.51,a,.51,.58,c);n.caja(-.5,.62,1,.5,r-.1,3.7,{c:V.goma});for(let a of[-1,1])n.caja(a*.86,.12,t-3.5,a*.72,r-.1,t-3.34,{c:V.acero}),n.caja(a*.98,.03,t-3.6,a*.6,.12,t-3.24,{c:V.acero})}function Rc(n,{color:e=V.tinta2}={}){let t={c:e,g:.75},i=5.3;n.caja(-.45,.62,-1.35,.45,.95,4.9,{c:V.goma}),n.cil(0,.95,0,.55,.12,"y",16,{c:V.goma});let r=[[1.25,.95],[1.25,3.55],[1.55,3.92],[2.3,3.98],[2.95,3.62],[3.42,2.38],[3.5,2.28],[3.5,.95]];n.perfil(r,"zy",0,0,{...t,cantos:{4:{c:V.noche,g:1}}},[1.22,1.22,1.02,.96,1.02,1.12,1.16,1.2]);let s=[[3.45,.95],[3.45,2.26],[4.3,2.14],[4.98,1.88],[5.2,1.55],[5.24,.8],[3.6,.8]];n.perfil(s,"zy",0,0,t,[1,.98,.9,.8,.78,.82,1]),n.perfil([[1.25,3.5],[1.25,4.06],[1.5,4.06],[2.65,3.86],[2.9,3.6]],"zy",-.98,.98,t);for(let o of[-1,1])n.caja(o*1.24,1,.72,o*1.2,3.9,1.3,t),n.perfil([[2.28,2.3],[2.28,3.22],[2.86,3.22],[3.2,2.38],[3.2,2.3]],"zy",o*1.1,o*1.215,{c:V.noche,g:1,canto:!1}),n.caja(o*1.215,1.2,2.2,o*1.222,3.4,2.23,{c:V.noche}),n.caja(o*1.215,2,2.4,o*1.235,2.05,2.62,{c:V.aceroClaro}),n.caja(o*1.22,1.02,1.3,o*1.235,1.12,3.4,{c:V.amarillo}),n.perfil([[3.38,.82],[3.46,1.2],[3.74,1.5],[4.24,1.55],[4.64,1.36],[4.92,.82],[4.72,.82],[4.56,1.12],[4.2,1.28],[3.82,1.24],[3.62,.82]],"zy",o*.74,o*1.24,t),n.caja(o*1.2,.36,1.1,o*1.12,.98,3.4,t),n.cil(o*.86,.66,1.15,.3,1.5,"z",14,{c:V.aceroClaro,g:.8}),n.caja(o*.86,1.02,4.98,o*.52,1.24,5.27,{c:"#fff7e2",e:1}),n.caja(o*.86,.94,4.96,o*.5,1,5.26,{c:V.naranja,e:.8}),n.caja(o*1.52,2.35,3.12,o*1.34,3.05,3.24,{c:V.noche,g:.8}),n.caja(o*1.4,2.95,3.15,o*1.12,2.99,3.2,{c:V.noche}),n.cil(o*1.08,1,.98,.09,3.2,"y",10,{c:V.aceroClaro,g:.9}),Ko(n,o*1.02,.51,4.14,.51,.34,o),Ko(n,o*.98,.51,.62,.51,.58,o),Ko(n,o*.98,.51,-.72,.51,.58,o),n.perfil([[-1.3,.62],[-1.22,1.1],[.62,1.12],[1.18,1.1],[1.24,.62],[1.16,.98],[-1.14,.98]],"zy",o*.7,o*1.27,{c:V.goma});n.caja(-.5,.92,5.2,.5,1.72,5.27,{c:V.noche});for(let o=1;o<1.7;o+=.13)n.caja(-.47,o,5.27,.47,o+.035,5.29,{c:V.aceroClaro});n.perfil([[4.95,.36],[4.95,.86],[5.3,.86],[5.4,.62],[5.33,.36]],"zy",-1.18,1.18,{c:V.aceroClaro,g:.8}),n.caja(-1.14,.25,4.95,1.14,.36,5.29,{c:V.noche}),n.caja(-.52,.45,5.3,.52,.67,5.408,{c:V.noche});for(let o of[-1,1])n.caja(o*1.02,.5,5.3,o*.74,.64,5.405,{c:"#fff7e2",e:.9});n.caja(-1,3.47,2.98,1,3.6,3.24,t),n.viga([0,3.5,3],[0,2.4,3.42],.05,.05,{c:V.tinta});for(let o of[-1,1])n.viga([o*.12,2.42,3.44],[o*.66,2.86,3.27],.03,.03,{c:V.goma});for(let o of[-.6,-.3,0,.3,.6])n.caja(o-.05,4.05,1.52,o+.05,4.11,1.62,{c:V.naranja,e:1})}function Q_(n){n.perfil([[-1.15,.35],[-1.2,1.05],[-.7,1.12],[-.3,.72],[.3,.72],[.55,1.15],[.75,1.15],[.8,.3]],"zy",-.55,.55,{c:V.amarillo,g:.5}),n.caja(-.5,.2,-1.05,.5,.45,.85,{c:V.tinta});for(let e of[-1,1])n.viga([e*.5,1.1,-.72],[e*.46,2.1,-.5],.07,.07,{c:V.tinta}),n.viga([e*.5,1.1,.68],[e*.46,2.1,.32],.07,.07,{c:V.tinta}),Ko(n,e*.52,.28,.55,.28,.2,e),Ko(n,e*.5,.23,-.72,.23,.18,e),n.caja(e*.36,.1,.84,e*.26,2.5,.98,{c:V.tinta});n.caja(-.5,2.08,-.55,.5,2.14,.4,{c:V.tinta}),n.caja(-.22,.72,-.3,.22,.82,.12,{c:V.tinta}),n.caja(-.22,.82,-.36,.22,1.35,-.26,{c:V.tinta})}function ev(n,e=!0){n.caja(-.45,.1,.98,.45,.6,1.04,{c:V.acero});for(let t of[-1,1])n.caja(t*.3,.06,1,t*.18,.11,2.1,{c:V.acero});e&&Vh(n,0,.11,1.62)}function Vh(n,e,t,i,{alto:r=1.15,c:s=V.madera}={}){for(let o of[-.5,0,.5])n.caja(e+o-.05,t,i-.5,e+o+.05,t+.1,i+.5,{c:"#b98f5b"});n.caja(e-.6,t+.1,i-.5,e+.6,t+.15,i+.5,{c:"#b98f5b"}),n.caja(e-.55,t+.15,i-.46,e+.55,t+.15+r,i+.46,{c:s,p:yt.CARTON,q:11,g:.1})}var mE=[14.1,20.1,26.1,32.1,38.1,44.1],Pc=2.8,em=12,tm=-17.5,tv=[.02,2.05,3.9,5.75,7.6];function nm(n,e){let t=new sn,i=new xn,r=11,s=()=>(r=r*16807%2147483647)/2147483647,o=new Ft,a={c:V.tinta2,p:yt.RACK,g:.4},c={c:V.naranja,g:.4};for(let N of[-1.15,-.12,.12,1.15])o.caja(N-.05,0,-.05,N+.05,8.9,.05,a);for(let[N,L]of[[-1.15,-.12],[.12,1.15]])for(let D=.4;D<8.4;D+=1.6)o.viga([N,D,0],[L,D+.8,0],.035,.035,{c:V.tinta2,abierta:!0}),o.viga([L,D+.8,0],[N,D+1.6,0],.035,.035,{c:V.tinta2,abierta:!0});for(let N of tv.slice(1)){for(let L of[-1.15,-.12,.12,1.15])o.caja(L-.03,N-.13,-Pc+.05,L+.03,N-.01,-.05,c);for(let[L,D]of[[-1.13,-.14],[.14,1.13]])o.caja(L,N-.03,-Pc+.05,D,N-.01,-.05,{c:V.aceroClaro})}o.caja(-1.32,0,-.12,-1.2,.5,.12,{c:V.amarillo}),o.caja(1.2,0,-.12,1.32,.5,.12,{c:V.amarillo});let l=(N,L)=>{let D=new Wr(N,n,L.length),I=new Float32Array(L.length*4);return L.forEach((k,Z)=>{i.position.set(k.x,k.y,k.z),i.rotation.y=k.r||0,i.scale.set(k.a||1,k.h||1,k.f||1),i.updateMatrix(),D.setMatrixAt(Z,i.matrix),I.set([...k.t||[1,1,1],s()],Z*4)}),N.setAttribute("aInst",new vr(I,4)),D.castShadow=D.receiveShadow=!0,D.customDepthMaterial=e,D.frustumCulled=!1,t.add(D),D},u=[],h=[],f=[[1,1,1],[1,1,1],[1.15,1.15,1.2],[.86,.8,.75],[1.05,.98,.9]],d=[1.12,1.35,1.75],p=[.1,.28,.75];for(let N of mE)for(let L=0;L<=em;L++)if(u.push({x:N,y:.02,z:tm-L*Pc,h:1}),L<em)for(let D of[-.64,.64])for(let I of tv)for(let k of[.74,2.06]){if(s()<.07)continue;let O=s();h.push({x:N+D,y:I,z:tm-L*Pc-k,h:.78+s()*.32,a:.86,t:O<.13?d:O<.19?p:f[Math.floor(s()*5)],r:s()<.5?0:Math.PI})}let g=l(o.geometria(),u.filter(N=>N.z>tm-em*Pc+.1)),m=new Ft;Vh(m,0,0,0,{alto:1.28});let _=l(m.geometria(),h),y=new Ft,M={c:V.amarillo,e:.4};for(let N=0;N<7;N++){let L=15+N*4.7;for(let D of[-1.75,1.75])y.caja(L+D-.05,.022,-10.5,L+D+.05,.03,-1,M)}y.caja(9,.022,-14.9,47,.03,-14.75,M),y.caja(9,.022,-11.4,47,.03,-11.25,M),[[15,-4],[15,-5.4],[15,-6.8],[19.1,-4.2],[20.3,-4.2],[19.1,-5.6],[20.3,-5.6],[33.2,-4],[34.4,-4],[33.2,-5.4],[34.4,-5.4],[33.8,-6.8],[38.5,-5],[38.5,-6.4],[43.2,-4.4],[43.2,-5.8],[27.6,-9.2]].forEach(([N,L],D)=>Vh(y,N,.02,L,{alto:1+D%3*.28,c:D%5===0?V.hueso:D%5===3?"#9fc0ea":V.madera})),fn(y,30.9,.02,-7.2,-2.2),fn(y,22.1,.02,-3.1,.6),fn(y,36.6,.02,-8.4,2.4),fn(y,41,.02,-7.6,-.6),fn(y,17.2,.02,-8.6,1);let w=new Nt(y.geometria(),n);w.castShadow=w.receiveShadow=!0,w.customDepthMaterial=e,t.add(w);let T=new Ft;Q_(T),T.dentro({y:.34,z:-.18},()=>fn(T,0,0,0,0,{sentada:!0}));let x=new Ft;ev(x);let v=T.geometria(),b=x.geometria(),E=[];for(let N=0;N<3;N++){let L=new sn,D=new Nt(v,n),I=new Nt(b,n);for(let k of[D,I])k.castShadow=k.receiveShadow=!0,k.customDepthMaterial=e;L.add(D,I),L.userData.horquilla=I,t.add(L),E.push(L)}return{grupo:t,rack:g,tar:_,montacargas:E}}function im(n,e){let[t,i,r]=n.montacargas,s=e*.085%1,o=s<.5?s*2:2-s*2,a=o*o*(3-2*o);t.position.set(35.1,.02,-12.5-28*a),t.rotation.y=(s<.5,Math.PI),t.userData.horquilla.position.y=.05+.5*Math.sin(o*Math.PI);let c=(e*.07+.35)%1,l=c<.5?c*2:2-c*2,u=l*l*(3-2*l);i.position.set(13+29*u,.02,-13.1),i.rotation.y=c<.5?Math.PI/2:-Math.PI/2,i.userData.horquilla.position.y=.1,r.position.set(23.1,.02,-49.5),r.rotation.y=Math.PI/2,r.userData.horquilla.position.y=3.6+2*Math.sin(e*.5)}function rm(n,e){let t=new sn,i=34,r=.85,s={c:V.amarillo,g:.4,abierta:!0},o=new Ft;o.caja(-2,0,-2,2,.7,2,{c:V.concreto});for(let _ of[-r,r])for(let y of[-r,r])o.caja(_-.09,.7,y-.09,_+.09,i,y+.09,{c:V.amarillo,g:.4});for(let _=.7;_<i-1;_+=2.2)for(let y of[-1,1]){let M=_+2.2;o.viga([-r,_,y*r],[r,M,y*r],.09,.09,s),o.viga([y*r,_,r],[y*r,M,-r],.09,.09,s),o.viga([-r,M,y*r],[r,M,y*r],.08,.08,s),o.viga([y*r,M,-r],[y*r,M,r],.08,.08,s)}let a=new Ft;a.caja(-1.1,0,-1.1,1.1,.5,1.1,{c:V.tinta}),a.caja(.4,.5,1,2.2,2.5,2.4,{c:V.blanco}),a.caja(.5,1.1,2.4,2.1,2.3,2.44,{c:V.noche,g:1}),a.caja(2.2,1.1,1.1,2.24,2.3,2.3,{c:V.noche,g:1}),a.viga([0,.5,0],[0,6.6,0],.3,.3,{c:V.amarillo});let c=46;for(let _ of[-.6,.6])a.viga([-13,.8,_],[c,.8,_],.16,.16,{c:V.amarillo});a.viga([-1,2.2,0],[c-1,2.2,0],.16,.16,{c:V.amarillo});for(let _=0;_<c-2;_+=2)for(let y of[-.6,.6])a.viga([_,.8,y],[_+1,2.2,0],.07,.07,s),a.viga([_+1,2.2,0],[_+2,.8,y],.07,.07,s);a.viga([0,6.5,0],[c*.66,2.2,0],.05,.05,{c:V.tinta}),a.viga([0,6.5,0],[-12,.9,0],.05,.05,{c:V.tinta}),a.caja(-13,-1.4,-.9,-10.4,.9,.9,{c:V.tinta2});let l=new Ft;l.caja(-.7,.35,-.75,.7,.75,.75,{c:V.tinta});let u=new Ft;u.caja(-.03,-1,-.03,.03,0,.03,{c:V.tinta});let h=new Ft;h.caja(-.3,0,-.2,.3,.8,.2,{c:V.amarillo}),h.caja(-.1,-.5,-.06,.1,0,.06,{c:V.tinta});let f=(_,y)=>{let M=new Nt(_.geometria(),n);return M.castShadow=M.receiveShadow=!0,M.customDepthMaterial=e,y.add(M),M};f(o,t);let d=new sn;d.position.y=i,t.add(d),f(a,d);let p=new sn;d.add(p),f(l,p);let g=f(u,p),m=f(h,p);return{grupo:t,H:i,poner(_,y,M){d.rotation.y=_,p.position.x=y,g.position.y=.35,g.scale.y=M,m.position.y=.35-M-.8}}}var nv=2.28,Hh=Us-nv,Gh=.1;function Ic(n,e,t,i,r,s){let o=[n[0]+Math.sin(e)*r,n[1]+Math.cos(e)*r],a=[t[0]-Math.sin(i)*s,t[1]-Math.cos(i)*s],c=[];for(let l=0;l<=400;l++){let u=l/400,h=1-u;c.push([0,1].map(f=>h*h*h*n[f]+3*h*h*u*o[f]+3*h*u*u*a[f]+u*u*u*t[f]))}return c}function Dc(n,e){let t=[],i=0,[r,s]=n[0],o=null;for(let a=1;a<n.length;a++){let[c,l]=n[a],u=c-r,h=l-s,f=Math.hypot(u,h);if(f<1e-6)continue;let d=Math.atan2(u,h);if(o!==null)for(;d-o>Math.PI;)d-=2*Math.PI;if(o!==null)for(;d-o<-Math.PI;)d+=2*Math.PI;o=d;for(let p=Gh-i;p<=f;p+=Gh)t.push({x:r+u*p/f,z:s+h*p/f,h:o,c:e}),e+=Gh*Math.sin(o-e)/Hh;i=(i+f)%Gh,r=c,s=l}return t}function sm(n){return(e,t)=>{for(let i of n)if(e>i.x0&&e<i.x1&&t>=i.z-.5&&t<i.z+_n)return-Tc*(1-Math.max(0,t-i.z)/_n);return 0}}function Wh(n,e,t){let i=Math.sin(e.h),r=Math.cos(e.h),s=t(e.x,e.z),o=t(e.x+i*4.14,e.z+r*4.14);n.tractor.rotation.order=n.caja.rotation.order="YXZ",n.tractor.position.set(e.x,s,e.z),n.tractor.rotation.set(-Math.atan2(o-s,4.14),e.h,0);let a=Math.sin(e.c),c=Math.cos(e.c),l=e.x-a*Hh,u=e.z-c*Hh,h=t(l,u),f=Math.atan2(s-h,Hh);return n.caja.position.set(e.x-a*Us,h-Math.tan(f)*nv,e.z-c*Us),n.caja.rotation.set(-f,e.c,0),[e.x-a*5.6,e.z-c*5.6,a,c]}var[IF,DF]=Wp;var Xh=class{constructor(e,t){this.t=t,this.h=e.lista.filter(r=>r.g==="cubierta");let i=this.n=this.h.length;this.q=new Float32Array(i*2),this.v=new Float32Array(i*2),this.vivo=!1,this.az=this.h.map((r,s)=>{let o=Math.sin(s*91.7)*43758.5;return o-Math.floor(o)}),this.e=e.lista.filter(r=>r.g==="equipo").map(r=>{let s=0,o=1e9;return this.h.forEach((a,c)=>{let l=Math.hypot(a.piv[0]-r.piv[0],a.piv[2]-r.piv[2]);l<o&&(o=l,s=c)}),[r.id,s]})}mover(e,t,i,r,s){let{q:o,v:a,h:c,n:l,az:u}=this,h=t.r,f=0,d=Math.max(1,Math.ceil(e/.012)),p=e/d;for(let g=0;g<l;g++){let m=c[g].piv,_=g*2,y=m[0]-t.x,M=m[2]-t.z,S=Math.hypot(y,M),w=0,T=0;if(h>.4&&S<h+5){if(S<1.2){let Z=u[g]*6.283;y=y*.5+Math.cos(Z),M=M*.5+Math.sin(Z)}let D=Math.hypot(y,M),I=1-Vn(h-1.5,h+5,S),k=I*Math.max(1.5,h+1.2-S+u[g]*1.6);w=y/D*k,T=M/D*k}for(let D of i){let I=r+m[0]-D.x,k=s+m[2]-D.z,Z=Math.hypot(I,k)||1,O=(Z-D.r)/D.a,Y=O*O<5?Math.exp(-O*O)*D.f:0;Y>.03&&(w+=I/Z*Y,T+=k/Z*Y)}let x=62+u[g]*46,v=11+u[g]*4,b=o[_],E=o[_+1],N=a[_],L=a[_+1];for(let D=0;D<d;D++)N+=((w-b)*x-N*v)*p,L+=((T-E)*x-L*v)*p,b+=N*p,E+=L*p;o[_]=b,o[_+1]=E,a[_]=N,a[_+1]=L,f=Math.max(f,Math.abs(b),Math.abs(E),Math.abs(N)*.1)}if(f<.004&&!this.vivo)return!1;this.vivo=f>=.004;for(let g=0;g<l;g++)this.poner(c[g].id,g);for(let[g,m]of this.e)this.poner(g,m);return this.t.lista(),!0}poner(e,t){let i=this.h[t].piv,r=this.q[t*2],s=this.q[t*2+1],o=Math.hypot(r,s),a=e*16,c=this.t.d,l=1,u=0;o>1e-4&&(l=r/o,u=s/o);let h=Math.min(1,o/3.4),f=1.42*h*h*(3-2*h)+Math.max(0,o-3.4)*.012,d=Math.cos(f),p=Math.sin(f),g=1-d,m=u,_=-l,y=1.95,M=r+l*y*(1-d),S=s+u*y*(1-d),w=y*p+h*.12,T=d+m*m*g,x=-_*p,v=m*_*g,b=_*p,E=-m*p,N=m*p,L=d+_*_*g;c[a]=T,c[a+1]=x,c[a+2]=v,c[a+3]=i[0]+M-(T*i[0]+x*i[1]+v*i[2]),c[a+4]=b,c[a+5]=d,c[a+6]=E,c[a+7]=i[1]+w-(b*i[0]+d*i[1]+E*i[2]),c[a+8]=v,c[a+9]=N,c[a+10]=L,c[a+11]=i[2]+S-(v*i[0]+N*i[1]+L*i[2]),c[a+12]=1,c[a+13]=0}};var gE=`
varying vec2 vUv; uniform sampler2D tColor, tProf; uniform vec2 uCN; uniform vec3 uTin; uniform float uF, uPaso;
float inv(vec2 o){ float d = textureLod(tProf, vUv + o, 0.0).r; return (uCN.y - d * (uCN.y - uCN.x)) / (uCN.x * uCN.y); }   // 1/z: en un plano cambia parejo, as\xED que solo las orillas saltan
void main(){
  vec2 px = uPaso / vec2(textureSize(tProf, 0)); vec4 c = textureLod(tColor, vUv, 0.0); float w = inv(vec2(0.0)), a = inv(vec2(px.x, 0.0)), b = inv(vec2(-px.x, 0.0)), e = inv(vec2(0.0, px.y)), f = inv(vec2(0.0, -px.y));
  float k = uF / (w * uPaso), lx = (2.0 * w - a - b) * k, ly = (2.0 * w - e - f) * k, cx = max(lx, ly), cc = max(-lx, -ly);
  float l = max(smoothstep(0.5, 1.1, cx) * 0.55 + smoothstep(6.0, 26.0, cx) * 0.45, smoothstep(0.6, 1.3, cc) * 0.40 * (1.0 - smoothstep(4.0, 9.0, cc)));
  gl_FragColor = vec4(mix(c.rgb, uTin, l * c.a), 1.0);
}`,qh=[2,1.7,1.4,1.15,1,.8];function iv({lienzo:n,chico:e,sombraAMano:t=!1,nivel:i=0}){let r=e?2048:4096,s=new bc({canvas:n,antialias:!1,alpha:!0,powerPreference:"high-performance",stencil:!1});s.setClearColor(16777215,1),s.shadowMap.enabled=!0;let o=Z_(s,t);s.shadowMap.type=o?Zr:Gu,s.info.autoReset=!1;let a=new Gr,c=new vn(18,1,.5,900),l=new ko(16777215,1);l.castShadow=!0,l.shadow.mapSize.set(r,r),l.shadow.bias=-6e-4,l.shadow.normalBias=.06,l.shadow.radius=1.4,a.add(l,l.target);let u=new ri(8,8,zn);u.minFilter=u.magFilter=Pt;let h=new gn(8,8,{samples:4,depthTexture:u}),f=qp(gE,{tColor:{value:h.texture},tProf:{value:u},uCN:{value:new we},uTin:vt.uTin,uF:{value:1},uPaso:{value:1}}),d=new Ze,p={r:s,escena:a,cam:c,sol:l,W:0,H:0,dpr:1,vertical:0,nivel:i,porEquipo:o,medir(){let g=p.W=n.clientWidth||1,m=p.H=n.clientHeight||1,_=p.dpr=Math.min(Math.max(devicePixelRatio||1,1.5),qh[p.nivel],Math.sqrt((e?24e5:6e6)/(g*m)));s.setPixelRatio(_),s.setSize(g,m,!1),h.setSize(n.width,n.height),vt.uRes.value.set(n.width,n.height),vt.uPix.value=_,c.aspect=g/m;let y=Mt((c.aspect-.72)/.58);p.vertical=1-y*y*(3-2*y)},apuntar(g){c.position.set(g.px,g.py,g.pz),c.lookAt(g.tx,g.ty,g.tz),c.fov=g.fov,c.near=g.near,c.far=g.far,c.setViewOffset(p.W,p.H,-g.sx*p.W,-g.sy*p.H,p.W,p.H),c.updateProjectionMatrix(),c.updateMatrixWorld()},asolear(g,m,_){let y=2*_/r,M=l.shadow.camera;l.target.position.set(Math.round(g/y)*y,0,Math.round(m/y)*y),l.position.copy(l.target.position).addScaledVector(vt.uSol.value,_*2.1),M.right!==_&&(M.left=M.bottom=-_,M.right=M.top=_,M.near=5,M.far=_*4.2,M.updateProjectionMatrix())},pintar(){s.info.reset(),s.setRenderTarget(h),s.render(a,c),f.u.uCN.value.set(c.near,c.far),f.u.uF.value=c.projectionMatrix.elements[5]*h.height/2,f.u.uPaso.value=Math.max(1,Math.round(p.dpr*.55)),f.ir(s,null)},bajar(){if(p.nivel>=qh.length-1)return!1;let g=p.dpr;do p.nivel++;while(p.nivel<qh.length-1&&qh[p.nivel]>=g);return p.medir(),!0},subir(){return p.nivel<=0?!1:(p.nivel--,p.medir(),!0)},esperar(){let g=s.getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4))},ver(g,m={}){return d.set(g[0],g[1],g[2],1).applyMatrix4(c.matrixWorldInverse).applyMatrix4(c.projectionMatrix),m.x=(d.x/d.w*.5+.5)*p.W,m.y=(.5-d.y/d.w*.5)*p.H,m}};return p}var Jo=`
uniform vec2 uRes; uniform float uPto, uPix; uniform vec3 uTin, uAma, uBa; uniform vec4 uCg[4]; uniform vec2 uCw[4]; uniform vec4 uLr[3];
// distancia (px) al cuadro de texto m\xE1s cercano
float alTexto(){ vec2 s = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y); float d = 1e5; for (int i = 0; i < 3; i++) { vec2 q = abs(s - uLr[i].xy) - uLr[i].zw; d = min(d, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0)); } return d / uPix; }
uniform vec4 uIsla; uniform vec2 uLejos;
float lejos(vec3 w){ vec2 q = abs(w.xz - uIsla.xy) - uIsla.zw; return 1.0 - smoothstep(uLejos.x, uLejos.y, length(max(q, 0.0))); }
float tonoDe(vec3 c){ float l = pow(clamp(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0), 0.4545); return clamp((0.965 - l) * 1.16, 0.0, 0.94); }
// cada cara se reparte en un n\xFAmero entero de puntos, as\xED ninguno sale cortado
float parte(float L, float p){ return L / max(1.0, floor(L / p + 0.5)); }
vec2 celda(vec2 S, float p){ if (S.x <= 0.0) return vec2(p); vec2 c = vec2(parte(S.x, p), parte(S.y, p)); if (S.x < p * 0.75) c.y = parte(S.y, max(S.x * 1.3, p * 0.8)); if (S.y < p * 0.75) c.x = parte(S.x, max(S.y * 1.3, p * 0.8)); return c; }
float punto(vec2 uv, vec2 ce, float a){
  vec2 gx = dFdx(uv), gy = dFdy(uv), z = (fract(uv / ce) - 0.5) * ce; float m = min(ce.x, ce.y), r = min(sqrt(a * ce.x * ce.y / 3.1416), m * 0.60), d = length(z);
  vec2 q = z / max(d, 1e-6); float f = max(length(vec2(dot(q, gx), dot(q, gy))), 1e-6), R = max(r, f * 0.5), k = clamp((R - d) / f + 0.5, 0.0, 1.0) * min(1.0, r * r / (R * R));
  float px = sqrt(ce.x / max(length(vec2(gx.x, gy.x)), 1e-6) * ce.y / max(length(vec2(gx.y, gy.y)), 1e-6)); return mix(k, a * 0.92, smoothstep(3.4, 2.1, px));
}
// donde pasa una se\xF1al los puntos se agrupan y escriben cifras y signos
const int GL[14] = int[14](31599, 11415, 29671, 29647, 23497, 31183, 31215, 29257, 31727, 31695, 5265, 17492, 1488, 10922);
float senal(vec3 p){ float r = uBa.z * max(0.0, 1.0 - abs(p.x - uBa.x) / uBa.y); for (int i = 0; i < 4; i++) if (uCw[i].y > 0.003) r = max(r, uCw[i].y * max(0.0, 1.0 - abs(distance(p, uCg[i].xyz) - uCg[i].w) / uCw[i].x)); return r; }
float azar2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float codigo(float m, vec2 uv, float a, float k){
  if (k < 0.02) return m; vec2 ce = uPto * vec2(2.7, 3.9), id = floor(uv / ce), f = fract(uv / ce) * vec2(4.0, 6.0) - 0.5; float h = azar2(id); if (k * 1.5 < h) return m;
  int g = GL[int(azar2(id + floor(uTiempo * 5.0 + h * 9.0) * 0.37) * 13.99)]; float b = 0.0, w = max(length(fwidth(uv / ce * vec2(4.0, 6.0))) * 0.6, 0.05);
  if (f.x > 0.0 && f.x < 3.0 && f.y > 0.0 && f.y < 5.0) { int c = int(f.x), l = 4 - int(f.y); b = float((g >> (14 - (l * 3 + c))) & 1) * clamp((0.56 - length(fract(f) - 0.5)) / w + 0.5, 0.0, 1.0); }
  return a > 0.5 ? 1.0 - b : b * 0.98;
}
`,xE=`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec2 aUv; attribute vec4 aCol, aMat, aCara;
varying vec2 vU; varying vec3 vC, vN, vW; flat varying vec4 vM, vL;
${Uh}
${Bh}
void main(){
  vec3 transformed = position, nn = normal; vec2 est = vec2(1.0, 0.0);
  #ifdef PIEZAS
    moverPieza(transformed, nn, est);
  #endif
  mat4 M = modelMatrix; vC = pow(aCol.rgb, vec3(2.2));
  #ifdef USE_INSTANCING
    M = modelMatrix * instanceMatrix; vC *= aInst.rgb; transformed *= crecer(M);
  #endif
  vec4 worldPosition = M * vec4(transformed, 1.0); vN = normalize(mat3(M) * nn); vec3 transformedNormal = normalize(mat3(viewMatrix) * vN);
  vec4 mvPosition = viewMatrix * worldPosition; gl_Position = projectionMatrix * mvPosition; vU = aUv; vM = aMat; vL = aCara; vW = worldPosition.xyz;
  #include <shadowmap_vertex>
}`,_E=`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${jn}
${Jo}
uniform sampler2D uAtlas, uMascara; uniform vec4 uLetra; uniform float uActiva, uAcento, uLlena;
varying vec2 vU; varying vec3 vC, vN, vW; flat varying vec4 vM, vL;
float linea(float x, float p, float w){ float a = fwidth(x), d = abs(fract(x / p + 0.5) - 0.5) * p; w = max(w, a * 0.9); return (1.0 - smoothstep(w * 0.5 - a * 0.5, w * 0.5 + a * 0.5, d)) * (1.0 - smoothstep(0.12, 0.30, a / p)); }
void main(){
  float velo = smoothstep(4.0, 34.0, alTexto()) * lejos(vW);
  if (uLlena > 0.5) { gl_FragColor = vec4(mix(vec3(1.0), uTin, velo), 0.0); return; }
  vec3 N = normalize(gl_FrontFacing ? vN : -vN), V = normalize(cameraPosition - vW), alb = vC; float em = vM.y / 255.0, q = vM.w, li = 0.0, tinta = 0.0, blanco = 0.0; int p = int(vM.x + 0.5);
  float ama = step(0.45, vC.r) * step(vC.b, 0.05) * uAcento;                          // piezas amarillas: van en amarillo solo donde hay acento
  if (ama < 0.5 && vC.b < 0.05 && vC.r > 0.45) alb = vec3(0.32);
  if (p == 1) li = linea(vU.y, 6.1, 0.05) * 0.5;
  else if (p == 2) li = max(linea(vU.x, q > 0.0 ? q * 0.1 : 8.0, 0.06), linea(vU.y, 3.4, 0.04)) * 0.7;
  else if (p == 3) { blanco = smoothstep(0.42, 0.58, texture2D(uMascara, vU / vec2(42.0, 9.0)).r); }
  else if (p == 4) li = linea(vU.y, 0.56, 0.04) * 0.6;
  else if (p == 5 && uLetra.w > 0.0) {
    vec2 f = vec2(vU.x / 47.3, vU.y / 55.3); float c;
    if (uLetra.z > 0.0) c = texture2D(uAtlas, uLetra.xy + f * uLetra.z).a; else { vec2 m = (f - vec2(0.5, 0.5)) / vec2(0.90, 0.50) + 0.5; c = max(abs(m.x - 0.5), abs(m.y - 0.5)) < 0.5 ? texture2D(uMascara, m).r : 0.0; }
    tinta = smoothstep(0.40, 0.60, c) * step(length(f - 0.5) * 1.42, uLetra.w * 1.05);
  } else if (p == 6) { float x = vU.x + vU.y, per = q > 0.0 ? q * 0.1 : 0.9; alb *= mix(0.25, 1.0, step(per * 0.25, abs(fract(x / per) - 0.5) * per)); }
  else if (p == 7) { float cu = max(q, 10.0) * 0.1; li = max(linea(vU.x, cu, 0.10), linea(vU.y, 1.8, 0.07)); alb = vec3(0.10 + 0.30 * hash1(floor(vec2(vU.x / cu, vU.y / 3.6)))); }
  else if (p == 10) li = linea(vU.y, 0.9, 0.02) * 0.4;
  else if (p == 11) { vec4 t = texture2D(uAtlas, vU); if (q > 0.5 && t.a < 0.4) discard; if (q > 0.5) blanco = 1.0; else tinta = smoothstep(0.35, 0.65, t.a); }
  vec3 c = mix(iluminar(alb, N, V, 1.0, getShadowMask(), 0.0), alb * 1.06, em); float a = tonoDe(c); if (ama > 0.5) a = clamp((0.62 - pow(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.4545)) * 1.7, 0.0, 0.8);
  float k; if (vL.x < 0.0) k = a; else { vec2 uv = vU - vL.zw; vec2 ce = celda(vL.xy, uPto); k = punto(uv, ce, a); k = codigo(k, vU, a, senal(vW)); }
  k = max(k, li); k *= 1.0 - blanco;
  vec3 base = mix(vec3(1.0), uAma, ama), o = mix(base, uTin, k); o = mix(o, mix(uTin, uAma, uActiva), tinta);
  gl_FragColor = vec4(mix(vec3(1.0), o, velo), velo);
}`;function Qo({piezas:n=null,acento:e=0,llena:t=0,dos:i=!1}={}){return new Kt({vertexShader:xE,fragmentShader:_E,defines:n?{PIEZAS:1}:{},lights:!0,side:i?ai:Li,uniforms:er({uPiezas:{value:n},uCrece:{value:Zp},uLetra:{value:new Ze(0,0,0,0)},uActiva:{value:0},uAcento:{value:e},uLlena:{value:t}})})}function rv(n,e,t){let r=new Bo([[-900,-900],[900,-900],[900,900],[-900,900]].map(([a,c])=>new we(a,c)));for(let[a,c,l,u]of n){let h=new As;h.moveTo(a,-c),h.lineTo(l,-c),h.lineTo(l,-u),h.lineTo(a,-u),h.closePath(),r.holes.push(h)}let s=new cc(r);s.rotateX(-Math.PI/2);let o=new Nt(s,new Kt({lights:!0,uniforms:er({uReja:{value:new we(e,t)},uCalle:{value:[new we(9999,0),new we(9999,0)]},uSombraF:{value:1}}),vertexShader:`
#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vW;
void main(){ vec3 transformed = position; vec4 worldPosition = modelMatrix * vec4(position, 1.0); vec3 transformedNormal = mat3(viewMatrix) * vec3(0.0, 1.0, 0.0); vec4 mvPosition = viewMatrix * worldPosition; gl_Position = projectionMatrix * mvPosition; vW = worldPosition.xyz;
#include <shadowmap_vertex>
}`,fragmentShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${jn}
${Jo}
uniform vec4 uDedo; uniform vec2 uReja, uCalle[2]; uniform float uSombraF; varying vec3 vW;
void main(){
  float t = alTexto(), velo = smoothstep(14.0, 210.0, t); vec2 q = abs(vW.xz - uIsla.xy) - uIsla.zw; float fuera = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  vec2 id = floor(vW.xz / uReja.x + 0.5), c = id * uReja.x, z = vW.xz - c; vec2 qc = abs(c - uIsla.xy) - uIsla.zw; float dc = max(qc.x, qc.y), ca = min(abs(c.y - uCalle[0].x) - uCalle[0].y, abs(c.y - uCalle[1].x) - uCalle[1].y);
  float ola = 0.5 + 0.5 * sin(c.x * 0.055 + c.y * 0.075 - uTiempo * 1.1), de = distance(c, uDedo.xy), cu = uDedo.z * exp(-de * de / (uDedo.w * uDedo.w)), se = senal(vec3(c.x, 0.0, c.y));
  float r = uReja.y * (0.72 + 0.42 * ola + 1.1 * cu + 1.0 * se) * sqrt(velo) * step(1.4, dc) * step(0.6, ca);
  vec2 jx = dFdx(vW.xz), jy = dFdy(vW.xz); float de2 = jx.x * jy.y - jx.y * jy.x, rp = r / sqrt(length(jx) * length(jy)) * 0.92, R = max(rp, 0.55 * uPix); vec2 pz = vec2(jy.y * z.x - jy.x * z.y, jx.x * z.y - jx.y * z.x) / de2;   // redondos en la pantalla
  float k = rp > 0.12 ? clamp(R - length(pz) + 0.5, 0.0, 1.0) * min(1.0, rp * rp / (R * R)) : 0.0;
  float so = (1.0 - getShadowMask()) * uSombraF; k = max(k, codigo(punto(vW.xz, vec2(uPto), so * 0.30), vW.xz, so * 0.3, se * step(fuera, 0.0)) * smoothstep(4.0, 60.0, t));
  gl_FragColor = vec4(mix(vec3(1.0), uTin, k), 0.0);
}`}));return o.receiveShadow=!0,o.frustumCulled=!1,o}function sv(n,e,t){let i=5,r=()=>(i=i*16807%2147483647)/2147483647,s=[],o=[],a=[],c=new Ft,l=new Ft;for(let d of n){c.cil(d.x,0,d.z,.17,d.h*.62,"y",6,{c:"#12243b"},.09);let p=[[0,d.h,0,d.r*.72]],g=6,m=r()*6.28;for(let y=0;y<g;y++){let M=m+y/g*6.283+r()*.5,S=d.r*(.62+r()*.2);p.push([Math.cos(M)*S,d.h-d.r*(.12+r()*.32),Math.sin(M)*S,d.r*(.42+r()*.16)]),c.viga([d.x,d.h*.5,d.z],[d.x+Math.cos(M)*S*.8,d.h-d.r*.3,d.z+Math.sin(M)*S*.8],.12,.12,{c:"#12243b",abierta:!0})}let _=p.reduce((y,M)=>y+M[3]*M[3],0);for(let[y,M,S,w]of p){l.esfera(d.x+y,M,d.z+S,w*.86,{c:"#ffffff"},10,7);let T=Math.round(e*w*w/_);for(let x=0;x<T;x++){let v=1-2*(x+.5)/T,b=x*2.399963+r(),E=Math.sqrt(1-v*v),N=E*Math.cos(b),L=E*Math.sin(b);if(p.some(I=>I[3]!==w&&Math.hypot(y+N*w-I[0],M+v*w-I[1],S+L*w-I[2])<I[3]*.82))continue;let D=w*(.95+r()*.12);s.push(d.x+y+N*D,M+v*D,d.z+S+L*D),o.push(N,v,L),a.push(d.x,d.z,r(),(M+v*w-d.h+d.r)/(2*d.r))}}}let u=new Rn;u.setAttribute("position",new Rt(new Float32Array(s),3)),u.setAttribute("normal",new Rt(new Float32Array(o),3)),u.setAttribute("aB",new Rt(new Float32Array(a),4));let h={uTam:{value:t},uCrecen:{value:1}},f=new Ka(u,new Kt({uniforms:er(h,!1),vertexShader:`
${jn}
uniform float uTam, uCrecen, uPix; uniform vec2 uRes; uniform vec4 uDedo; attribute vec4 aB; varying float vR; varying vec3 vP;
void main(){
  vec3 p = position; float v = p.y * 0.05; p.x += sin(uTiempo * 1.3 + aB.x * 0.3 + p.y) * v * 0.35; p.z += cos(uTiempo * 1.1 + aB.y * 0.2) * v * 0.2;
  float e = uDedo.z * exp(-dot(aB.xy - uDedo.xy, aB.xy - uDedo.xy) / (uDedo.w * uDedo.w * 0.5)); p += normal * e * (0.5 + 1.9 * aB.z) + vec3(0.0, e * 1.6 * aB.z, 0.0);
  float g = clamp(uCrecen * 1.5 - aB.z * 0.5, 0.0, 1.0); p = mix(vec3(aB.x, 0.0, aB.y), p, g);
  float l = max(dot(normal, uSol), 0.0) * 0.75 + 0.25 * normal.y + 0.25 * aB.w, s = mix(1.30, 0.42, clamp(l, 0.0, 1.0)); vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; vP = p;
  vR = max(uTam * s * g * projectionMatrix[1][1] * uRes.y * 0.5 / -mv.z, 0.45 * uPix); gl_PointSize = vR * 2.0 + 1.5; if (g < 0.02) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,fragmentShader:`
${jn}
${Jo}
varying float vR; varying vec3 vP;
void main(){ float d = length(gl_PointCoord - 0.5) * (vR * 2.0 + 1.5), a = clamp(vR - d + 0.5, 0.0, 1.0) * smoothstep(4.0, 34.0, alTexto()); if (a < 0.35) discard; gl_FragColor = vec4(mix(vec3(1.0), uTin, a), 0.0); }`}));return f.frustumCulled=!1,{hojas:f,u:h,tronco:c.geometria(),relleno:l.geometria()}}var ui=Math.PI,Yh=39,jh=3.6,om=12.25,vE={a:{sitios:[[0,0]],isla:[-24,-70,62,30.4],calles:[Yh],pto:.4,reja:[2.6,.17],hojas:1500,hoja:.135,dedo:15,onda:80,quien:{rentar:0,comprar:0,construir:0},cam:{a:.6,p:.52,m:[.6,.6],ancho:160,anchoM:101,tx:15,tz:-14,sx:.218,sy:.022,sxM:-.02,syM:.235}},b:{sitios:[[0,-54],[66,-54],[0,50],[66,50]],isla:[-25,-124,125,99.4],calles:[-54+Yh,50+Yh],pto:.84,reja:[5.2,.36],hojas:420,hoja:.25,dedo:30,onda:170,quien:{rentar:2,comprar:3,construir:1},cam:{a:.66,p:.6,m:[.7,.74],ancho:338,anchoM:214,tx:50,tz:-10,sx:.212,sy:0,sxM:0,syM:.2}}},ov=[[0,"Terreno"],[.1,"Cimentaci\xF3n"],[.27,"Estructura"],[.52,"Muros"],[.68,"Cubierta"],[.86,"Detalles"],[.995,"Nave terminada"]],yE=[[0,"Terreno"],[.12,"Primeras naves"],[.55,"Parque en obra"],[.995,"Parque terminado"]];function ME(n){let e={c:V.blanco};n.caja(-.92,.28,-2.2,.92,.84,2.2,e),n.perfil([[-1.75,.84],[-1.15,1.42],[.45,1.42],[1.15,.84]],"zy",-.8,.8,{c:V.noche}),n.caja(-.74,1.4,-1.12,.74,1.47,.42,e);for(let t of[-.9,.9])for(let i of[-1.35,1.35])n.cil(t-.12,.33,i,.33,.24,"x",8,{c:V.goma})}function av({lienzo:n,chico:e,alto:t,sombraAMano:i,nivel:r=0,op:s="a"}){let o=vE[s],a=iv({lienzo:n,chico:e,sombraAMano:i,nivel:r}),{escena:c,cam:l}=a,[u,h,f,d]=o.isla,p=s==="b",g=p?330:190;a.medir(),vt.uPto.value=o.pto*(t?2.1:1),vt.uSol.value.set(-.62,.72,-.1).normalize(),vt.uIsla.value.set((u+f)/2,(h+d)/2,(f-u)/2,(d-h)/2),vt.uDedo.value.w=o.dedo,vt.uLejos.value.set(...p?[22,120]:[26,84]),vt.uBa.value.y=p?26:9;let m=Qo(),_=Qo({acento:1}),y=Qo({llena:1}),M=zh(),S=new xn,w=7,T=()=>(w=w*16807%2147483647)/2147483647,x=(P,W=c,$=m,H=M)=>{let de=new Nt(P,$);return de.receiveShadow=!0,H&&(de.castShadow=!0,de.customDepthMaterial=H),W.add(de),de},v=(P,W,$=c)=>{let H=new Wr(P.clone(),m,W.length),de=new Float32Array(W.length*4);return W.forEach(([be,Ke,Ct,xt=0,gt=0,Wt=[1,1,1]],At)=>{S.position.set(be,Ke,Ct),S.rotation.set(gt,xt,0,"YXZ"),S.updateMatrix(),H.setMatrixAt(At,S.matrix),de.set([...Wt,0],At*4)}),H.geometry.setAttribute("aInst",new vr(de,4)),H.castShadow=H.receiveShadow=!0,H.customDepthMaterial=M,H.frustumCulled=!1,$.add(H),H},b=P=>{let W=new Ft;return P(W),W.geometria()},E=$p(),N=E.lista.filter(P=>P.g==="hoja"),L=b(Jp),D=b(Qp),I=b(P=>Rc(P,{color:V.hueso})),k=b(P=>Rc(P,{color:V.amarillo})),Z=b(P=>Rc(P,{color:V.tinta2})),O=o.sitios.map(([P,W],$)=>{let H=new sn,de=new sn;H.position.set(P+23.5,0,W-21.5),de.position.set(-23.5,0,21.5),H.add(de),c.add(H);let be=new Cc(E.lista.length),Ke=Qo({piezas:be.tex}),Ct=x(E.geo,de,Ke,zh(be.tex));if(Ct.frustumCulled=!1,p){let At=Gt.techo[$];Ke.uniforms.uLetra.value.set(At[0],At[1],At[2]-At[0],1)}else Ke.uniforms.uLetra.value.set(0,0,-1,1);let xt=x(L,de);xt.visible=!1;let gt=p?[[4],[3],[3,4],[2]][$]:[3,5],Wt=v(D,Ls.map((At,en)=>[At,en]).filter(([,At])=>!gt.includes(At)&&(p?T()<.6:[1,4,6].includes(At))).map(([At])=>[At,-1.25,.1,0,.0745]),de);return{i:$,X:P,Z:W,eje:H,g:de,tabla:be,m:Ke,o:Ct,placa:xt,parados:Wt,techo:new Xh(E,be),foco:{x:24,z:-28,r:0},p:0,puesta:-1,listo:!1,abre:0,cx:24,cz:-28,cortina:new Float32Array(8),hoja:new Float32Array(8),alza:0,va:0,giro:0,color:0,libres:gt}}),Y=O[o.quien.comprar],j=O[o.quien.construir],ae=O[p&&t?0:o.quien.rentar],pe=p&&t,Me=rv(O.map(({X:P,Z:W})=>[P+cn[0],W,P+cn[1],W+_n]),...o.reja),De=Me.material.uniforms.uCalle.value;o.calles.forEach((P,W)=>De[W].set(P,9.4)),c.add(Me);let J=new yr(cn[1]-cn[0]+.3,_n+.3);J.rotateX(-ui/2),J.translate((cn[0]+cn[1])/2,.012,_n/2);for(let P of O)P.tapa=new Nt(J,Me.material),P.tapa.position.set(P.X,0,P.Z),P.tapa.receiveShadow=!0,c.add(P.tapa);let ce=new Ft,ne=new Ft,ue={c:"#c9d3df",caras:"YzZxX"},ee={c:V.blanco},he={c:V.tinta},Ge=P=>p&&o.calles.some(W=>Math.abs(W-P)<9.2),fe=(P,W,$,H)=>ce.caja(P,0,W,$,.14,H,ue),Be=(P,W,$,H)=>ce.caja(Math.min(P,$)-.3,0,Math.min(W,H)-.3,Math.max(P,$)+.3,.35,Math.max(W,H)+.3,ee),We=(P,W,$,H)=>{let de=Math.hypot($-P,H-W),be=Math.max(1,Math.round(de/(p?7:4.2))),Ke=p?.16:.07,Ct=2.5;for(let xt=0;xt<=be;xt++){let gt=dn(P,$,xt/be),Wt=dn(W,H,xt/be);ne.caja(gt-Ke,.3,Wt-Ke,gt+Ke,Ct+.2,Wt+Ke,he)}for(let xt of p?[Ct]:[.6,1.5,Ct])ne.viga([P,xt,W],[$,xt,H],Ke*1.1,Ke*1.1,he)},Pe=P=>{let W=h,$=p?o.calles:[];for(let H of[...$,null]){let de=H===null?d:H-9.2;de-W>2&&(Be(P,W,P,de),We(P,W,P,de)),W=H===null?W:H+9.2}};Pe(u),Pe(f),Be(u,h,f,h),We(u,h,f,h),p?(Be(u,d,f,d),We(u,d,f,d)):(Be(u,d-.3,5,d-.3),We(u,d-.6,5,d-.6));for(let P of o.calles){for(let W of[-1,1])ce.caja(-700,0,P+W*7.4,700,.18,P+W*8.4,{...ee,caras:"YzZ"});for(let W=-g;W<g;W+=p?9:6)ce.caja(W,.005,P-.12,W+(p?4:2.6),.03,P+.12,{...he,caras:"Y"})}for(let{X:P,Z:W}of O)for(let $=0;$<=7;$++){let H=P+12.65+$*4.7;ce.caja(H-.07,.005,W+_n+1,H+.07,.03,W+_n+10,{c:V.acero,caras:"Y"})}let Fe=[],Ne=[],tt=new Ft,Xe=[[1,1,1],[1,1,1],[.12,.2,.3],[.5,.55,.6]],je=(P,W,$)=>Fe.push({x:P,z:W,h:5.4+$%3*.6,r:2.7+$*7%4*.25});for(let{X:P,Z:W,i:$}of O){fe(P-19,W-Zn-9,P-10.5,W+(p?-4:24)),p||(fe(P-6.5,9,P+3,24),je(P-1.6,13,1),je(P-2,20.5,2));for(let H=0;H<(p?5:8);H++)je(P-14.8,W-Zn-4+H*11.2,H+$);for(let H=0;H<7;H++)T()<.8&&Ne.push([P-5.4,0,W-19-H*3,-ui/2+(T()<.3?ui:0),0,Xe[Math.floor(T()*4)]]);for(let H=0;H<=8;H++)ce.caja(P-8.2,.005,W-17.5-H*3,P-2.8,.03,W-17.4-H*3,{c:V.acero,caras:"Y"});for(let H=0;H<4;H++)je(P+4+H*13.4,W-Zn-7.4,H+$*2);for(let H=0;H<3;H++)fn(tt,P+9+H*13+T()*6,0,W+17+T()*8,T()*6.28);fn(tt,P-4.4,0,W-5.2,-1.4),fn(tt,P-5.4,0,W-6.2,1.2),p||(fn(tt,7,0,25,2),fn(tt,54,0,8,1),fn(tt,55.2,0,8.6,4))}if(p)for(let P of o.calles)for(let W=-8;W<122;W+=14.5)P<50&&je(W,P+12.6,Math.round(W));let qe=sv(Fe,e?Math.round(o.hojas*.6):o.hojas,o.hoja*(e?1.2:1));c.add(qe.hojas);let $e=x(qe.tronco,c,m,null),st=x(qe.relleno,c,y,M);st.material=Qo({llena:1}),st.material.uniforms.uTin={value:vt.uTin.value.clone().set(1,1,1)};let rt=[];if(p||!p){let P=o.calles[o.calles.length-1],W=p?u+6:-9999;if(p){for(let[H,de]of[[-3,-9],[3,-9],[-3,9],[3,9]])ce.caja(W+H-.3,0,P+de-.3,W+H+.3,6,P+de+.3,he);ce.caja(W-5,6,P-10.5,W+5,6.9,P+10.5,ee),ce.caja(W-3.4,0,P-1.1,W+3.4,3,P+1.1,{c:V.tinta2}),ce.caja(W-3.7,3,P-1.4,W+3.7,3.4,P+1.4,ee);let $=b(H=>{H.caja(-.2,0,-.4,.2,1.2,.4,he),H.caja(-.14,.95,0,.14,1.25,6.2,{c:V.tinta})});for(let H of[-1,1]){let de=new sn,be=x($,de);be.rotation.order="YXZ",de.position.set(W+H*5.6,0,P+H*1.2),de.rotation.y=H>0?0:ui,c.add(de),rt.push({q:be,s:H,x:W+H*5.6,z:P+H*jh,a:0})}}}x(ce.geometria());let U=x(ne.geometria(),c,m,M),at=x(tt.geometria(),c,y),ct=b(ME),mt=v(ct,Ne),ye=p?null:(()=>{let P=new Ft,W=.42,$=.55,H=[[u,d-.3],[f,d-.3],[f,h],[u,h],[u,d-.3]],de=[],be=0;for(let gt=0;gt<4;gt++){let[Wt,At]=H[gt],[en,Ut]=H[gt+1],X=Math.hypot(en-Wt,Ut-At),Ve=P.nv;P.caja(Math.min(Wt,en)-$,0,Math.min(At,Ut)-$,Math.max(Wt,en)+$,W,Math.max(At,Ut)+$,{});for(let ot=Ve;ot<P.nv;ot++){let zt=((P.p[ot*3]-Wt)*(en-Wt)+(P.p[ot*3+2]-At)*(Ut-At))/X;de.push(be+zt)}be+=X}let Ke=P.geometria();Ke.setAttribute("aS",new Rt(new Float32Array(de.map(gt=>gt/be)),1));let Ct={uAv:{value:0}},xt=new Nt(Ke,new Kt({uniforms:er(Ct,!1),vertexShader:"attribute float aS; varying float vS; void main(){ vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`${jn}
${Jo}
uniform float uAv; varying float vS; void main(){ if (vS > uAv) discard; gl_FragColor = vec4(mix(vec3(1.0), uAma, smoothstep(4.0, 34.0, alTexto())), 1.0); }`}));return c.add(xt),{u:Ct,o:xt}})(),Et=nm(m,M),ke=[Et];Et.grupo.traverse(P=>{P.frustumCulled=!1});for(let P=1;P<(p?e?2:3:1);P++){let W=new sn,$=[];for(let H of Et.grupo.children){let de;if(H.isInstancedMesh)de=new Wr(H.geometry,H.material,H.count),de.instanceMatrix=H.instanceMatrix,de.castShadow=de.receiveShadow=!0,de.customDepthMaterial=H.customDepthMaterial,de.frustumCulled=!1;else if(H.isGroup){de=new sn;for(let be of H.children){let Ke=be.clone();Ke.customDepthMaterial=be.customDepthMaterial,de.add(Ke)}de.userData.horquilla=de.children[1],$.push(de)}else de=H.clone(),de.customDepthMaterial=H.customDepthMaterial;W.add(de)}ke.push({grupo:W,montacargas:$})}for(let P of ke)P.grupo.visible=!1,P.nave=-1,c.add(P.grupo);let ve=rm(m,M);ve.grupo.position.set(j.X+Yn+6,0,j.Z-24),c.add(ve.grupo);let R=sm(O.map(({X:P,Z:W})=>({x0:P+cn[0],x1:P+cn[1],z:W}))),A=(P,W)=>{let $={tractor:x(P,c,W?_:m),caja:x(D,c,W?_:m)};return $.ver=H=>{$.tractor.visible=$.caja.visible=H},$},G=[];o.calles.forEach((P,W)=>{let $=p?3:2;for(let H=0;H<$;H++){let de=H%2?-1:1,be=(H+W)%2===1;G.push({...A(be?k:H%3?Z:I,be),d:de,z:P+de*jh,x:-g+(H+.5+T()*.4)*(g*2/$),v0:10+T()*2.4,v:10})}});let le=v(ct,Array.from({length:p?9:5},(P,W)=>[0,0,0,0,0,Xe[W%4]])),re=Array.from({length:le.count},(P,W)=>{let $=W%2?1:-1;return{d:$,z:o.calles[W%o.calles.length]+$*jh,x:-g+T()*g*2,v0:13+T()*4,v:13}}),_e=(P,W)=>{let $=P.X+Ls[W],H=P.Z,de=H+Yh+jh,be=[$,H+Us+.12],Ke=[$+13.5,H+25],Ct=1.16,xt=Dc(Ic(be,0,Ke,Ct,10,9),0).reverse(),gt=Dc([[$-95,de],...Ic([$-44,de],ui/2,Ke,Ct,30,13)],ui/2),Wt=xt[0].c-gt[gt.length-1].c;gt.forEach((Ut,X)=>{let Ve=Mt((X/gt.length-.6)/.4);Ut.c+=Wt*Ve*Ve});let At=Dc([...Ic(be,0,[$+34,de],ui/2,20,20),[$+190,de]],0),en=(Ut,X)=>{let Ve=Mt(X)*(Ut.length-1),ot=Math.min(Ut.length-2,Math.floor(Ve)),zt=Ve-ot,Dt=Ut[ot],wn=Ut[ot+1];return{x:dn(Dt.x,wn.x,zt),z:dn(Dt.z,wn.z,zt),h:dn(Dt.h,wn.h,zt),c:dn(Dt.c,wn.c,zt)}};return{n:P,k:W,zc:de,ent:Ut=>en(gt,Ut),rev:Ut=>en(xt,Ut),sal:Ut=>en(At,Ut)}},xe=[0,1].map(P=>{let W=A(P?I:k,!P);return W.ver(!1),{...W,fase:"fuera",t:0,ruta:null,rapido:1}}),ie=(P,W,$,H=1)=>{P.fase==="fuera"&&(P.ruta=_e(W,$),P.fase="entra",P.t=0,P.rapido=H,P.ver(!0))};function oe(P,W){if(P.fase==="fuera")return;P.t+=W*P.rapido;let $=P.ruta,H=$.n,de;if(P.fase==="entra"){let be=Mt(P.t/5.2);de=$.ent(1-Math.pow(1-be,1.7)),be>=1&&(P.fase="reversa",P.t=0)}else if(P.fase==="reversa"){let be=Mt(P.t/4.4);de=$.rev(be*be*(3-2*be)),H.cortina[$.k+1]=Math.max(H.cortina[$.k+1],Vn(.6,.95,be)),be>=1&&(P.fase="carga",P.t=0,se([de.x,2,de.z-8],o.onda*.5,.9))}else if(P.fase==="carga")de=$.rev(1),H.cortina[$.k+1]=1,P.t>7&&!(B.verbo==="rentar"&&P.fijo)&&(P.fase="sale",P.t=0);else{let be=Mt(P.t/11);if(de=$.sal(be*be*(1.6-.6*be)),H.cortina[$.k+1]=1-Vn(0,.12,be),be>=1){P.fase="fuera",P.ver(!1);return}}Wh(P,de,R),P.x=de.x,P.z=de.z,P.zc=$.zc,P.q=de}let me=Yp(l),B={t:0,verbo:null,tv:0,nace:-1,pres:0,giro:0,vg:0,arr:0,fan:0,obra:0,meta:null,prox:6,ten:0,frentes:[],ondas:[],ba:-999,lim:0},F={},se=(P,W,$=1)=>{B.ondas.push({p:P,t:0,r:W,f:$}),B.ondas.length>4&&B.ondas.shift()},ge=()=>{B.ba=u-vt.uBa.value.y},Se=P=>P&&O.find(W=>P[0]>W.X&&P[0]<W.X+Yn&&P[2]<W.Z&&P[2]>W.Z-Zn);function Te(P){let W=t?1:a.vertical,$=o.cam,H=l.aspect,de=H>1.9?H/1.9:1,be=dn($.a,$.m[0],W)+Math.sin(P*.13)*.014+me.sx*.045+B.giro,Ke=dn($.p,$.m[1],W)-me.sy*.022,Ct=18,xt=2*Math.tan(Ct*ui/360),gt=Math.max(dn($.ancho*de,$.anchoM,W)/H,t?$.anchoM*2.02:0)/xt;return F.fov=Ct,F.tx=$.tx,F.ty=3,F.tz=$.tz,F.px=$.tx-Math.sin(be)*Math.cos(Ke)*gt,F.py=3+Math.sin(Ke)*gt,F.pz=$.tz+Math.cos(be)*Math.cos(Ke)*gt,F.near=Math.max(20,gt*.45),F.far=gt*3.2,F.sx=dn($.sx,$.sxM,W),F.sy=dn($.sy,$.syM,W),F}let Ce=P=>p?Mt((B.obra-.1-[.3,.44,0,.16][P.i])/.44):B.obra,Ye={M:a,P:me,E:B,naves:O,mani:xe,etapas:p?yE:ov,verbo(P){if(B.verbo=P,B.tv=0,P&&B.obra<1&&!(P==="construir"&&!p)&&(B.meta={a:1,seg:1.2}),P==="rentar"){let W=xe[0];W.fijo=!0,W.fase!=="fuera"&&W.fase!=="sale"||(W.fase="fuera",ie(W,ae,3,1.4))}P==="comprar"&&se([Y.X+24,0,Y.Z-28],o.onda,1),P==="construir"&&(B.fase="abre"),P!=="construir"&&B.fase&&(B.fase="cierra")},llevar(P){B.mano=1,B.meta=null,B.quiere=P,B.fase=null},soltar(){B.mano=0},valor:()=>p||B.fase||!B.mano?B.obra:B.quiere,nacer(){B.nace=0,B.meta={a:1,seg:p?3.8:3.6},ge()},toque(){me.lanzar();let P=me.toca(1,om),W=Se(P);W&&W.listo&&(W.abre=W.abre>.5?0:5.5,W.cx=P[0]-W.X,W.cz=P[2]-W.Z);let $=W?P:me.toca(1,0);$&&(se([$[0],W?om:0,$[2]],o.onda,1),W||B.frentes.push({x:$[0],z:$[2],r:0,v:74,a:7,f:4.5,f0:4.5,fin:150}))},presiona(P){P?(B.pres=1,B.x0=me.x,B.g0=B.giro,B.arr=0):(B.pres=0,B.suelto=1.1)},descanso(){ge()},quieta(P){B.nace=99,B.meta=null,B.obra=P==="construir"&&!p?.5:1,B.verbo=P,B.tv=60,B.quieta=1;for(let W=0;W<260;W++)B.fan=0,Ye.cuadro(1/60,40+W/60,W<259)},avisos(){let P=[],W=B.verbo,$=xe[0],H=(be,Ke=0,Ct=-Zn,xt=13)=>[[be.X,xt,be.Z+Ke],[be.X+Yn,xt,be.Z+Ke],[be.X+Yn,xt,be.Z+Ct],[be.X,xt,be.Z+Ct]].map(([gt,Wt,At])=>[gt,Wt+Math.max(0,be.alza)*7.5,At]);if(B.nace<(p?3.6:3.7)&&!B.quieta)return P;let de=$.q&&$.fase!=="fuera"?[$.q.x-Math.sin($.q.c)*6,4.2,$.q.z-Math.cos($.q.c)*6]:null;if(W==="rentar")B.tv>.9&&P.push({id:"r1",ic:"nave",t:"Renta",s:"Nave lista para operar",lleno:1,l:0,arriba:!p,p:p?[ae.X+2,13,ae.Z-30]:[1,13,-50]}),de&&!pe&&["reversa","carga"].includes($.fase)&&P.push({id:"r2"+$.fase,ic:"camion",t:"And\xE9n 4",s:$.fase==="carga"?"Tr\xE1iler en posici\xF3n":"Tr\xE1iler entrando",l:1,p:de});else if(W==="comprar")B.tv>.7&&P.push({id:"c1",ic:"lote",t:"Compra",s:p?"Nave con su lote":"Nave con su terreno",lleno:1,l:0,p:p?[Y.X+1,13+Y.alza*7.5,Y.Z-30]:[u,.4,-12],m:p?H(Y):null}),!p&&B.tv>2.4&&P.push({id:"c2",ic:"nave",t:"Tu nave",s:"Patio, andenes y oficinas",l:1,p:[Yn,11,-20]});else if(W==="construir"){let be=j.p,Ke=[...ov].reverse().find(([Ct])=>be>=Ct)[1];B.tv>.9&&P.push({id:"o1",ic:"obra",t:"Construcci\xF3n",s:pe?Ke:"A la medida de tu operaci\xF3n",lleno:1,l:0,arriba:!p,p:[j.X+1,p?10:8,j.Z-(p?30:50)]}),B.tv>1.5&&!pe&&P.push({id:"o2"+Ke,ic:"capas",t:Ke,s:be>=.995?"Lista para operar":"En obra",l:1,p:[j.X+Yn,10,j.Z-18]})}else if(B.obra>.99&&!B.mano){let be=B.tv;p?(be>.3&&!pe&&P.push({id:"i1",ic:"acceso",t:"Acceso controlado",s:"Con caseta de entrada",l:0,p:[u+2,7,o.calles[1]-4]}),be>1.5&&!pe&&P.push({id:"i2",ic:"camion",t:"Patios de maniobras",s:"Con andenes en cada nave",l:1,p:[104,.3,-30]})):(be>.3&&P.push({id:"i1",ic:"oficina",t:"Oficinas",s:"Integradas a la nave",l:0,p:[-2,8,-4]}),be>1.5&&P.push({id:"i2",ic:"camion",t:"Andenes",s:"Con rampa a nivel",l:1,p:[43,5,2]}))}return P},cuadro(P,W,$=!1){B.t=W,B.tv+=P,vt.uTiempo.value=W,me.mover(P),B.nace>=0&&(B.nace+=P);for(let X of B.frentes)X.r+=X.v*P,X.f=X.f0*(1-X.r/X.fin);B.frentes=B.frentes.filter(X=>X.r<X.fin);for(let X of B.ondas)X.t+=P/1.7;B.ondas=B.ondas.filter(X=>X.t<1);for(let X=0;X<4;X++){let Ve=B.ondas[X];if(Ve){let ot=1-(1-Ve.t)**2;vt.uCg.value[X].set(...Ve.p,Ve.r*ot),vt.uCw.value[X].set(Ve.r*.11,Ve.f*(1-Ve.t)*Math.min(1,Ve.t*12))}else vt.uCw.value[X].y=0}B.ba<f+40?(B.ba+=P*(p?74:34),vt.uBa.value.x=B.ba,vt.uBa.value.z=.75):vt.uBa.value.z=0;let H=a.vertical;if(B.pres){let X=me.x-B.x0;if(Math.abs(X)>.02&&(B.arr=1),B.arr){let Ve=Mt(B.g0-X*dn(1,.8,H),-.55,.65);B.vg=(Ve-B.giro)/Math.max(P,.004)*.5,B.giro+=(Ve-B.giro)*(1-Math.exp(-P*16))}}else B.suelto=Math.max(0,(B.suelto||0)-P),B.suelto>0?(B.giro=Mt(B.giro+B.vg*P*.6,-.6,.7),B.vg*=Math.exp(-P*3.2)):(B.vg+=(-B.giro*7-B.vg*5.2)*P,B.giro+=B.vg*P);B.ten=Mt(B.ten+(B.pres&&!B.arr?P/1.3:-P*2.6));let de=Te(W);if(a.apuntar(de),me.lanzar(),B.mano?(B.obra+=(B.quiere-B.obra)*(1-Math.exp(-P*14)),Math.abs(B.obra-B.quiere)<.002&&(B.obra=B.quiere)):B.meta&&!B.fase&&(B.obra=Math.min(B.meta.a,B.obra+P/B.meta.seg),B.obra>=B.meta.a&&(B.meta=null)),B.fase){let X=p?j.ob??1:B.obra;B.fase==="abre"?(X-=P/1.2,X<=.03&&(X=.03,B.fase="obra",se([j.X+24,0,j.Z-28],o.onda*.7,1))):(X+=P/(B.fase==="obra"?8.4:1.4),X>=1&&(X=1,B.fase=null)),p?j.ob=X:B.obra=X}let be=me.f>.05&&!(B.pres&&B.arr),Ke=be?me.toca(1,om):null,Ct=Se(Ke),xt=me.toca(1,0);B.fan=me.dentro||B.verbo||B.mano?0:B.fan+P;let gt=B.verbo?{rentar:ae,comprar:Y,construir:j}[B.verbo].i:-1;for(let X of O){X.p=p&&X===j&&X.ob!==void 0&&X.ob<1?X.ob:Ce(X),X.p<1&&(X.listo=!1),X.abre>0&&(X.abre-=P);let Ve=0,ot=24,zt=-28,Dt=X.foco;if(X===Ct&&(Ve=(9+14*B.ten)*me.f,ot=Ke[0]-X.X,zt=Ke[2]-X.Z),X.abre>0&&(Ve=25,ot=dn(X.cx,24,Math.min(1,(5.5-X.abre)*.8)),zt=dn(X.cz,-28,Math.min(1,(5.5-X.abre)*.8))),X.i===gt&&B.verbo==="rentar"&&B.tv>1.6&&(Ve=25,ot=24,zt=-28),!Ve&&B.fan>4&&X.listo){let ti=(B.fan-4)/5.6%(O.length+(p?0:.6)),lr=Math.floor(ti),vi=ti-lr;lr===(p?[1,2,0,3][X.i]:0)&&(Ve=9.5*Math.sin(Math.min(1,vi*1.15)*ui),ot=10+28*vi,zt=-28-13*Math.sin(vi*6.283))}if((X.alza>.02||!X.listo)&&(Ve=0),Dt.r<.5)Dt.x=ot,Dt.z=zt;else{let ti=1-Math.exp(-P*13);Dt.x+=(ot-Dt.x)*ti,Dt.z+=(zt-Dt.z)*ti}if(Dt.r+=(Ve-Dt.r)*(1-Math.exp(-P*(Ve>Dt.r?6.5:5))),!X.listo)X.p!==X.puesta&&(Kp(E,X.tabla,X.p),X.puesta=X.p),X.m.uniforms.uLetra.value.w=Vn(.7,.98,X.p),X.p>=1&&(X.listo=!0,X.techo.vivo=!1,X.techo.q.fill(0),X.techo.v.fill(0),X.hoja.fill(0));else{X.puesta=-1;let ti=!1;for(let lr of N){let vi=lr.n,Sl=X.abre>.6||X.i===gt&&B.verbo==="rentar"&&B.tv>1.6?1:X.cortina[vi];Math.abs(X.hoja[vi]-Sl)>.002&&(X.hoja[vi]+=(Sl-X.hoja[vi])*(1-Math.exp(-P*4.5)),X.tabla.pon(lr.id,lr.piv,0,3.3*X.hoja[vi]),ti=!0)}!X.techo.mover(P,X.foco,B.frentes,X.X,X.Z)&&ti&&X.tabla.lista()}X.parados.visible=X.p>.985,X.tapa.visible=X.p<.135||X.alza>.004;let wn=X.i===gt&&X.listo?1:0;X.color+=(wn-X.color)*(1-Math.exp(-P*7)),X.m.uniforms.uActiva.value=X.color}let Wt=B.verbo==="comprar"&&Y.listo?1:0;if(p){let X=Y;X.va+=((Wt-X.alza)*26-X.va*7.4)*P,X.alza+=X.va*P;let Ve=Math.max(0,X.alza);X.eje.position.y=Ve*7.5,X.giro+=((Wt?-.1+.1*Math.sin(B.tv*.7):0)-X.giro)*(1-Math.exp(-P*3)),X.eje.rotation.y=X.giro,X.placa.visible=Ve>.004}else{let X=ye.u.uAv;X.value=Wt?Math.min(1.01,X.value+P/1.9):Math.max(0,X.value-P/.7),ye.o.visible=X.value>.001}{let X=j.p<.93&&j.p>.01?1:0;B.gr=Mt((B.gr||0)+(X?P/.7:-P/.7));let Ve=Vn(0,1,B.gr);ve.grupo.visible=Ve>.01,ve.grupo.scale.set(Ve,Ve,Ve);let ot=j.p*24;ve.poner(ui*.98+Math.sin(ot*.85)*.55,25+Math.sin(ot*1.1+1)*11,13+Math.sin(ot*2.1)*7)}qe.u.uCrecen.value=p?Vn(0,.5,B.obra):Vn(.55,.98,B.obra);let At=qe.u.uCrecen.value>.7;$e.visible=st.visible=At,mt.visible=at.visible=B.obra>.9;for(let X of O){let Ve=X.listo&&(X.foco.r>.6||X.techo.vivo),ot=ke.find(zt=>zt.nave===X.i);if(Ve&&!ot){let zt=ke.find(Dt=>Dt.nave<0);zt&&(zt.nave=X.i,zt.grupo.visible=!0,zt.grupo.position.set(X.X,0,X.Z))}else!Ve&&ot&&(ot.nave=-1,ot.grupo.visible=!1)}for(let X of ke)X.nave>=0&&im(X,W+X.nave*7);let en=[...G,...re,...xe.filter(X=>X.fase!=="fuera"&&X.x!==void 0&&Math.abs(X.z-X.zc)<5).map(X=>({x:X.x,z:X.zc,d:1,v:6,largo:18}))];for(let X of[...G,...re]){let Ve=1e9,ot=0;for(let Dt of en)if(Dt!==X&&Math.abs(Dt.z-X.z)<1.5){let wn=(Dt.x-X.x)*X.d;wn<0&&(wn+=g*2);let ti=wn-(Dt.tractor||Dt.largo?18:5);ti<Ve&&(Ve=ti,ot=Dt.v)}let zt=Ve<16?Math.min(X.v0,Math.max(0,ot*.9+(Ve-5)*1.2)):X.v0;X.v+=Mt(zt-X.v,-16*P,5*P),X.x+=X.v*X.d*P,X.x*X.d>g&&(X.x-=X.d*g*2)}for(let X of G)Wh(X,{x:X.x,z:X.z,h:X.d*ui/2,c:X.d*ui/2},()=>0);re.forEach((X,Ve)=>{S.position.set(X.x,.03,X.z),S.rotation.set(0,X.d*ui/2,0),S.updateMatrix(),le.setMatrixAt(Ve,S.matrix)}),le.instanceMatrix.needsUpdate=!0;for(let X of rt){let Ve=en.some(ot=>Math.abs(ot.z-X.z)<1.5&&Math.abs(ot.x-X.x)<(ot.tractor||ot.largo?26:13));X.a+=((Ve?1:0)-X.a)*(1-Math.exp(-P*4)),X.q.rotation.x=-1.35*X.a}for(let X of xe)oe(X,P);if(B.nace>5&&!B.verbo&&!B.mano&&(B.prox-=P,B.prox<0)){B.prox=10+T()*4;let X=xe.find(ot=>ot.fase==="fuera"),Ve=O[Math.floor(T()*O.length)];X&&Ve.listo&&(X.fijo=!1,ie(X,Ve,Ve.libres[xe.indexOf(X)%Ve.libres.length],1))}let Ut=vt.uDedo.value;xt&&me.f>.005?(Ut.x=xt[0],Ut.y=xt[2],Ut.z=(Ct?0:1)*me.f*(1+.6*B.ten)):Ut.z*=Math.exp(-P*6),vt.uBruma.value.set(1e5,2e5,0,0),a.asolear((u+f)/2,(h+d)/2+(p?0:8),p?150:78),$||a.pintar()}};return Ye}function br(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function gv(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}var Qn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Bc={duration:.5,overwrite:!1,delay:0},Sm,yn,Ht,wi=1e8,It=1/wi,pm=Math.PI*2,SE=pm/4,bE=0,xv=Math.sqrt,wE=Math.cos,TE=Math.sin,pn=function(e){return typeof e=="string"},Jt=function(e){return typeof e=="function"},Tr=function(e){return typeof e=="number"},af=function(e){return typeof e>"u"},ir=function(e){return typeof e=="object"},Jn=function(e){return e!==!1},bm=function(){return typeof window<"u"},Zh=function(e){return Jt(e)||pn(e)},_v=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Dn=Array.isArray,AE=/random\([^)]+\)/g,EE=/,\s*/g,cv=/(?:-?\.?\d|\.)+/gi,wm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Vs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,am=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Tm=/[+-]=-?[.\d]+/,CE=/[^,'"\[\]\s]+/gi,RE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,jt,tr,mm,Am,fi={},Qh={},vv,yv=function(e){return(Qh=ta(e,fi))&&Ln},cf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},zc=function(e,t){return!t&&console.warn(e)},Mv=function(e,t){return e&&(fi[e]=t)&&Qh&&(Qh[e]=t)||fi},kc=function(){return 0},PE={suppressEvents:!0,isStart:!0,kill:!1},$h={suppressEvents:!0,kill:!1},IE={suppressEvents:!0},Em={},ts=[],gm={},Sv,$n={},cm={},lv=30,Kh=[],Cm="",Rm=function(e){var t=e[0],i,r;if(ir(t)||Jt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=Kh.length;r--&&!Kh[r].targetTest(t););i=Kh[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Lm(e[r],i)))||e.splice(r,1);return e},ns=function(e){return e._gsap||Rm(Ti(e))[0]._gsap},Pm=function(e,t,i){return(i=e[t])&&Jt(i)?e[t]():af(i)&&e.getAttribute&&e.getAttribute(t)||i},Gn=function(e,t){return(e=e.split(",")).forEach(t)||e},Qt=function(e){return Math.round(e*1e5)/1e5||0},qt=function(e){return Math.round(e*1e7)/1e7||0},Gs=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},DE=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},ef=function(){var e=ts.length,t=ts.slice(0),i,r;for(gm={},ts.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Im=function(e){return!!(e._initted||e._startAt||e.add)},bv=function(e,t,i,r){ts.length&&!yn&&ef(),e.render(t,i,r||!!(yn&&t<0&&Im(e))),ts.length&&!yn&&ef()},wv=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(CE).length<2?t:pn(e)?e.trim():e},Tv=function(e){return e},di=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},LE=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},ta=function(e,t){for(var i in t)e[i]=t[i];return e},uv=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=ir(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},tf=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Fc=function(e){var t=e.parent||jt,i=e.keyframes?LE(Dn(e.keyframes)):di;if(Jn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},NE=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},Av=function(e,t,i,r,s){i===void 0&&(i="_first"),r===void 0&&(r="_last");var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},lf=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},is=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Bs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},FE=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},xm=function(e,t,i,r){return e._startAt&&(yn?e._startAt.revert($h):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},OE=function n(e){return!e||e._ts&&n(e.parent)},hv=function(e){return e._repeat?na(e._tTime,e=e.duration()+e._rDelay)*e:0},na=function(e,t){var i=Math.floor(e=qt(e/t));return e&&i===e?i-1:i},nf=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},uf=function(e){return e._end=qt(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},hf=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=qt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),uf(e),i._dirty||Bs(i,e)),e},Ev=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=nf(e.rawTime(),t),(!t._dur||Wc(0,t.totalDuration(),i)-t._tTime>It)&&t.render(i,!0)),Bs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-It}},nr=function(e,t,i,r){return t.parent&&is(t),t._start=qt((Tr(i)?i:!i&&rf(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==jt?bi(e,i,t):e._time)+t._delay),t._end=qt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Av(e,t,"_first","_last",e._sort?"_start":0),rf(t)||(e._recent=t),r||Ev(e,t),e._ts<0&&hf(e,e._tTime),e},Cv=function(e,t){return(fi.ScrollTrigger||cf("scrollTrigger",t))&&fi.ScrollTrigger.create(t,e)},Rv=function(e,t,i,r,s){if(Om(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!yn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Sv!==Kn.frame)return ts.push(e),e._lazy=[s,r],1},UE=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},rf=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},BE=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&UE(e)&&!(!e._initted&&rf(e))||(e._ts<0||e._dp._ts<0)&&!rf(e))?0:1,a=e._rDelay,c=0,l,u,h;if(a&&e._repeat&&(c=Wc(0,e._tDur,t),u=na(c,a),e._yoyo&&u&1&&(o=1-o),u!==na(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||yn||r||e._zTime===It||!t&&e._zTime){if(!e._initted&&Rv(e,t,r,i,c))return;for(h=e._zTime,e._zTime=t||(i?It:0),i||(i=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=c,l=e._pt;l;)l.r(o,l.d),l=l._next;t<0&&xm(e,t,i,!0),e._onUpdate&&!i&&hi(e,"onUpdate"),c&&e._repeat&&!i&&e.parent&&hi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&is(e,1),!i&&!yn&&(hi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},zE=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},ia=function(e,t,i,r){var s=e._repeat,o=qt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:qt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&hf(e,e._tTime=e._tDur*a),e.parent&&uf(e),i||Bs(e.parent,e),e},fv=function(e){return e instanceof In?Bs(e):ia(e,e._dur)},kE={_start:0,endTime:kc,totalDuration:kc},bi=function n(e,t,i){var r=e.labels,s=e._recent||kE,o=e.duration()>=wi?s.endTime(!1):e._dur,a,c,l;return pn(t)&&(isNaN(t)||t in r)?(c=t.charAt(0),l=t.substr(-1)==="%",a=t.indexOf("="),c==="<"||c===">"?(a>=0&&(t=t.replace(/=/,"")),(c==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(c=parseFloat(t.charAt(a-1)+t.substr(a+1)),l&&i&&(c=c/100*(Dn(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+c:o+c)):t==null?o:+t},Oc=function(e,t,i){var r=Tr(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,c;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,c=i;c&&!("immediateRender"in a);)a=c.vars.defaults||{},c=Jn(c.vars.inherit)&&c.parent;o.immediateRender=Jn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new tn(t[0],o,t[s+1])},rs=function(e,t){return e||e===0?t(e):t},Wc=function(e,t,i){return i<e?e:i>t?t:i},Mn=function(e,t){return!pn(e)||!(t=RE.exec(e))?"":t[1]},VE=function(e,t,i){return rs(i,function(r){return Wc(e,t,r)})},_m=[].slice,Pv=function(e,t){return e&&ir(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ir(e[0]))&&!e.nodeType&&e!==tr},GE=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return pn(r)&&!t||Pv(r,1)?(s=i).push.apply(s,Ti(r)):i.push(r)})||i},Ti=function(e,t,i){return Ht&&!t&&Ht.selector?Ht.selector(e):pn(e)&&!i&&(mm||!ra())?_m.call((t||Am).querySelectorAll(e),0):Dn(e)?GE(e,i):Pv(e)?_m.call(e,0):e?[e]:[]},vm=function(e){return e=Ti(e)[0]||zc("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Ti(t,i.querySelectorAll?i:i===e?zc("Invalid scope")||Am.createElement("div"):e)}},Iv=function(e){return e.sort(function(){return .5-Math.random()})},Dv=function(e){if(Jt(e))return e;var t=ir(e)?e:{each:e},i=zs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,c=isNaN(r)||a,l=t.axis,u=r,h=r;return pn(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!a&&c&&(u=r[0],h=r[1]),function(f,d,p){var g=(p||t).length,m=o[g],_,y,M,S,w,T,x,v,b;if(!m){if(b=t.grid==="auto"?0:(t.grid||[1,wi])[1],!b){for(x=-wi;x<(x=p[b++].getBoundingClientRect().left)&&b<g;);b<g&&b--}for(m=o[g]=[],_=c?Math.min(b,g)*u-.5:r%b,y=b===wi?0:c?g*h/b-.5:r/b|0,x=0,v=wi,T=0;T<g;T++)M=T%b-_,S=y-(T/b|0),m[T]=w=l?Math.abs(l==="y"?S:M):xv(M*M+S*S),w>x&&(x=w),w<v&&(v=w);r==="random"&&Iv(m),m.max=x-v,m.min=v,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(b>g?g-1:l?l==="y"?g/b:b:Math.max(b,g/b))||0)*(r==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Mn(t.amount||t.each)||0,i=i&&g<0?t3(i):i}return g=(m[f]-m.min)/m.max||0,qt(m.b+(i?i(g):g)*m.v)+m.u}},ym=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=qt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Tr(i)?0:Mn(i))}},Lv=function(e,t){var i=Dn(e),r,s;return!i&&ir(e)&&(r=i=e.radius||wi,e.values?(e=Ti(e.values),(s=!Tr(e[0]))&&(r*=r)):e=ym(e.increment)),rs(t,i?Jt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),c=parseFloat(s?o.y:0),l=wi,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-c,f=f*f+d*d):f=Math.abs(e[h]-a),f<l&&(l=f,u=h);return u=!r||l<=r?e[u]:o,s||u===o||Tr(o)?u:u+Mn(o)}:ym(e))},Nv=function(e,t,i,r){return rs(Dn(e)?!t:i===!0?!!(i=0):!r,function(){return Dn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},HE=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},WE=function(e,t){return function(i){return e(parseFloat(i))+(t||Mn(i))}},XE=function(e,t,i){return Ov(e,t,0,1,i)},Fv=function(e,t,i){return rs(i,function(r){return e[~~t(r)]})},qE=function n(e,t,i){var r=t-e;return Dn(e)?Fv(e,n(0,e.length),t):rs(i,function(s){return(r+(s-e)%r)%r+e})},jE=function n(e,t,i){var r=t-e,s=r*2;return Dn(e)?Fv(e,n(0,e.length-1),t):rs(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},sa=function(e){return e.replace(AE,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(EE);return Nv(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},Ov=function(e,t,i,r,s){var o=t-e,a=r-i;return rs(s,function(c){return i+((c-e)/o*a||0)})},YE=function n(e,t,i,r){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=pn(e),a={},c,l,u,h,f;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(Dn(e)&&!Dn(t)){for(u=[],h=e.length,f=h-2,l=1;l<h;l++)u.push(n(e[l-1],e[l]));h--,s=function(p){p*=h;var g=Math.min(f,~~p);return u[g](p-g)},i=t}else r||(e=ta(Dn(e)?[]:{},e));if(!u){for(c in t)Nm.call(a,e,c,"get",t[c]);s=function(p){return zm(p,a)||(o?e.p:e)}}}return rs(i,s)},dv=function(e,t,i){var r=e.labels,s=wi,o,a,c;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(c=o,s=a);return c},hi=function(e,t,i){var r=e.vars,s=r[t],o=Ht,a=e._ctx,c,l,u;if(s)return c=r[t+"Params"],l=r.callbackScope||e,i&&ts.length&&ef(),a&&(Ht=a),u=c?s.apply(l,c):s.call(l),Ht=o,u},Lc=function(e){return is(e),e.scrollTrigger&&e.scrollTrigger.kill(!!yn),e.progress()<1&&hi(e,"onInterrupt"),e},ea,Uv=[],Bv=function(e){if(e)if(e=!e.name&&e.default||e,bm()||e.headless){var t=e.name,i=Jt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:kc,render:zm,add:Nm,kill:h3,modifier:u3,rawVars:0},o={targetTest:0,get:0,getSetter:ff,aliases:{},register:0};if(ra(),e!==r){if($n[t])return;di(r,di(tf(e,s),o)),ta(r.prototype,ta(s,tf(e,o))),$n[r.prop=t]=r,e.targetTest&&(Kh.push(r),Em[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Mv(t,r),e.register&&e.register(Ln,r,Hn)}else Uv.push(e)},Ot=255,Nc={aqua:[0,Ot,Ot],lime:[0,Ot,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ot],navy:[0,0,128],white:[Ot,Ot,Ot],olive:[128,128,0],yellow:[Ot,Ot,0],orange:[Ot,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ot,0,0],pink:[Ot,192,203],cyan:[0,Ot,Ot],transparent:[Ot,Ot,Ot,0]},lm=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ot+.5|0},zv=function(e,t,i){var r=e?Tr(e)?[e>>16,e>>8&Ot,e&Ot]:0:Nc.black,s,o,a,c,l,u,h,f,d,p;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Nc[e])r=Nc[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Ot,r&Ot,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Ot,e&Ot]}else if(e.substr(0,3)==="hsl"){if(r=p=e.match(cv),!t)c=+r[0]%360/360,l=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(l+1):u+l-u*l,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=lm(c+1/3,s,o),r[1]=lm(c,s,o),r[2]=lm(c-1/3,s,o);else if(~e.indexOf("="))return r=e.match(wm),i&&r.length<4&&(r[3]=1),r}else r=e.match(cv)||Nc.transparent;r=r.map(Number)}return t&&!p&&(s=r[0]/Ot,o=r[1]/Ot,a=r[2]/Ot,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?c=l=0:(d=h-f,l=u>.5?d/(2-h-f):d/(h+f),c=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,c*=60),r[0]=~~(c+.5),r[1]=~~(l*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},kv=function(e){var t=[],i=[],r=-1;return e.split(wr).forEach(function(s){var o=s.match(Vs)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},pv=function(e,t,i){var r="",s=(e+r).match(wr),o=t?"hsla(":"rgba(",a=0,c,l,u,h;if(!s)return e;if(s=s.map(function(f){return(f=zv(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(u=kv(e),c=i.c,c.join(r)!==u.c.join(r)))for(l=e.replace(wr,"1").split(Vs),h=l.length-1;a<h;a++)r+=l[a]+(~c.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!l)for(l=e.split(wr),h=l.length-1;a<h;a++)r+=l[a]+s[a];return r+l[h]},wr=(function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Nc)n+="|"+e+"\\b";return new RegExp(n+")","gi")})(),ZE=/hsl[a]?\(/,Dm=function(e){var t=e.join(" "),i;if(wr.lastIndex=0,wr.test(t))return i=ZE.test(t),e[1]=pv(e[1],i),e[0]=pv(e[0],i,kv(e[1])),!0},Vc,Kn=(function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],c,l,u,h,f,d,p=function g(m){var _=n()-r,y=m===!0,M,S,w,T;if((_>e||_<0)&&(i+=_-t),r+=_,w=r-i,M=w-o,(M>0||y)&&(T=++h.frame,f=w-h.time*1e3,h.time=w=w/1e3,o+=M+(M>=s?0:s-M),S=1),y||(c=l(g)),S)for(d=0;d<a.length;d++)a[d](w,f,T,m)};return h={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){vv&&(!mm&&bm()&&(tr=mm=window,Am=tr.document||{},fi.gsap=Ln,(tr.gsapVersions||(tr.gsapVersions=[])).push(Ln.version),yv(Qh||tr.GreenSockGlobals||!tr.gsap&&tr||{}),Uv.forEach(Bv)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,c&&h.sleep(),l=u||function(m){return setTimeout(m,o-h.time*1e3+1|0)},Vc=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Vc=0,l=kc},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){s=1e3/(m||240),o=h.time*1e3+s},add:function(m,_,y){var M=_?function(S,w,T,x){m(S,w,T,x),h.remove(M)}:m;return h.remove(m),a[y?"unshift":"push"](M),ra(),M},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&d>=_&&d--},_listeners:a},h})(),ra=function(){return!Vc&&Kn.wake()},pt={},$E=/^[\d.\-M][\d.\-,\s]/,KE=/["']/g,JE=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,c,l;s<o;s++)c=i[s],a=s!==o-1?c.lastIndexOf(","):c.length,l=c.substr(0,a),t[r]=isNaN(l)?l.replace(KE,"").trim():+l,r=c.substr(a+1).trim();return t},QE=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},e3=function(e){var t=(e+"").split("("),i=pt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[JE(t[1])]:QE(e).split(",").map(wv)):pt._CE&&$E.test(e)?pt._CE("",e):i},t3=function(e){return function(t){return 1-e(1-t)}},zs=function(e,t){return e&&(Jt(e)?e:pt[e]||e3(e))||t},Hs=function(e,t,i,r){i===void 0&&(i=function(c){return 1-t(1-c)}),r===void 0&&(r=function(c){return c<.5?t(c*2)/2:1-t((1-c)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return Gn(e,function(a){pt[a]=fi[a]=s,pt[o=a.toLowerCase()]=i;for(var c in s)pt[o+(c==="easeIn"?".in":c==="easeOut"?".out":".inOut")]=pt[a+"."+c]=s[c]}),s},Vv=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},um=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/pm*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*TE((u-o)*s)+1},c=e==="out"?a:e==="in"?function(l){return 1-a(1-l)}:Vv(a);return s=pm/s,c.config=function(l,u){return n(e,l,u)},c},hm=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:Vv(i);return r.config=function(s){return n(e,s)},r};Gn("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;Hs(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});pt.Linear.easeNone=pt.none=pt.Linear.easeIn;Hs("Elastic",um("in"),um("out"),um());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};Hs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Hs("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});Hs("Circ",function(n){return-(xv(1-n*n)-1)});Hs("Sine",function(n){return n===1?1:-wE(n*SE)+1});Hs("Back",hm("in"),hm("out"),hm());pt.SteppedEase=pt.steps=fi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-It;return function(a){return((r*Wc(0,o,a)|0)+s)*i}}};Bc.ease=pt["quad.out"];Gn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Cm+=n+","+n+"Params,"});var Lm=function(e,t){this.id=bE++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Pm,this.set=t?t.getSetter:ff},Gc=(function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ia(this,+t.duration,1,1),this.data=t.data,Ht&&(this._ctx=Ht,Ht.data.push(this)),Vc||Kn.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,ia(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(ra(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(hf(this,i),!s._dp||s.parent||Ev(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&nr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),bv(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+hv(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+hv(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?na(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?nf(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-It?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Wc(-Math.abs(this._delay),a,s),r!==!1),uf(this),FE(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ra(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==It,o;if(s)for(this._tTime-=It,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+It){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=qt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&nr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Jn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?nf(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=IE);var r=yn;return yn=i,Im(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),yn=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,fv(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,fv(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(bi(this,i),Jn(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Jn(r)),this._dur||(this._zTime=-It),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-It)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(o){var a=Jt(i)?i:Tv,c=function(){var u=r.then;r.then=null,s&&s(),Jt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?c():r._prom=c})},e.kill=function(){Lc(this)},n})();di(Gc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});var In=(function(n){gv(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Jn(i.sortChildren),jt&&nr(i.parent||jt,br(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&Cv(br(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Oc(0,arguments,this),this},t.from=function(r,s,o){return Oc(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Oc(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Fc(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new tn(r,s,bi(this,o),1),this},t.call=function(r,s,o){return nr(this,tn.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,c,l,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=u,o.parent=this,new tn(r,o,bi(this,c)),this},t.staggerFrom=function(r,s,o,a,c,l,u){return o.runBackwards=1,Fc(o).immediateRender=Jn(o.immediateRender),this.staggerTo(r,s,o,a,c,l,u)},t.staggerFromTo=function(r,s,o,a,c,l,u,h){return a.startAt=o,Fc(a).immediateRender=Jn(a.immediateRender),this.staggerTo(r,s,a,c,l,u,h)},t.render=function(r,s,o){var a=this._time,c=this._dirty?this.totalDuration():this._tDur,l=this._dur,u=r<=0?0:qt(r),h=this._zTime<0!=r<0&&(this._initted||!l),f,d,p,g,m,_,y,M,S,w,T,x;if(this!==jt&&u>c&&r>=0&&(u=c),u!==this._tTime||o||h){if(a!==this._time&&l&&(u+=this._time-a,r+=this._time-a),f=u,S=this._start,M=this._ts,_=!M,h&&(l||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(T=this._yoyo,m=l+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(f=qt(u%m),u===c?(g=this._repeat,f=l):(w=qt(u/m),g=~~w,g&&g===w&&(f=l,g--),f>l&&(f=l)),w=na(this._tTime,m),!a&&this._tTime&&w!==g&&this._tTime-w*m-this._dur<=0&&(w=g),T&&g&1&&(f=l-f,x=1),g!==w&&!this._lock){var v=T&&w&1,b=v===(T&&g&1);if(g<w&&(v=!v),a=v?0:u%l?l:u,this._lock=1,this.render(a||(x?0:qt(g*m)),s,!l)._lock=0,this._tTime=u,!s&&this.parent&&hi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,w=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,c=this._tDur,b&&(this._lock=2,a=v?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=zE(this,qt(a),qt(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&l&&!s&&!w&&(hi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&r>=0)for(d=this._first;d;){if(p=d._next,(d._act||f>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!_){y=0,p&&(u+=this._zTime=-It);break}}d=p}else{d=this._last;for(var E=r<0?r:f;d;){if(p=d._prev,(d._act||E<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(E-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(E-d._start)*d._ts,s,o||yn&&Im(d)),f!==this._time||!this._ts&&!_){y=0,p&&(u+=this._zTime=E?-It:It);break}}d=p}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-It)._zTime=f>=a?1:-1,this._ts))return this._start=S,uf(this),this.render(r,s,o);this._onUpdate&&!s&&hi(this,"onUpdate",!0),(u===c&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((r||!l)&&(u===c&&this._ts>0||!u&&this._ts<0)&&is(this,1),!s&&!(r<0&&!a)&&(u||a||!c)&&(hi(this,u===c&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<c&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Tr(s)||(s=bi(this,s,r)),!(r instanceof Gc)){if(Dn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(pn(r))return this.addLabel(r,s);if(Jt(r))r=tn.delayedCall(0,r);else return this}return this!==r?nr(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-wi);for(var c=[],l=this._first;l;)l._start>=a&&(l instanceof tn?s&&c.push(l):(o&&c.push(l),r&&c.push.apply(c,l.getChildren(!0,s,o)))),l=l._next;return c},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return pn(r)?this.removeLabel(r):Jt(r)?this.killTweensOf(r):(r.parent===this&&lf(this,r),r===this._recent&&(this._recent=this._last),Bs(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qt(Kn.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=bi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=tn.delayedCall(0,s||kc,o);return a.data="isPause",this._hasPause=1,nr(this,a,bi(this,r))},t.removePause=function(r){var s=this._first;for(r=bi(this,r);s;)s._start===r&&s.data==="isPause"&&is(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),c=a.length;c--;)es!==a[c]&&a[c].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Ti(r),c=this._first,l=Tr(s),u;c;)c instanceof tn?DE(c._targets,a)&&(l?(!es||c._initted&&c._ts)&&c.globalTime(0)<=s&&c.globalTime(c.totalDuration())>s:!s||c.isActive())&&o.push(c):(u=c.getTweensOf(a,s)).length&&o.push.apply(o,u),c=c._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=bi(o,r),c=s,l=c.startAt,u=c.onStart,h=c.onStartParams,f=c.immediateRender,d,p=tn.to(o,di({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||It,onStart:function(){if(o.pause(),!d){var m=s.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());p._dur!==m&&ia(p,m,0,1).render(p._time,!0,!0),d=1}u&&u.apply(p,h||[])}},s));return f?p.render(0):p},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,di({startAt:{time:bi(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),dv(this,bi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),dv(this,bi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,c=this.labels,l;for(r=qt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(l in c)c[l]>=o&&(c[l]+=r);return Bs(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Bs(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,c=wi,l,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>c&&o._sort&&a._ts&&!o._lock?(o._lock=1,nr(o,a,u-a._delay,1)._lock=0):c=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=qt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),c=0),a._end>s&&a._ts&&(s=a._end),a=l;ia(o,o===jt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(jt._ts&&(bv(jt,nf(r,jt)),Sv=Kn.frame),Kn.frame>=lv){lv+=Qn.autoSleep||120;var s=jt._first;if((!s||!s._ts)&&Qn.autoSleep&&Kn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Kn.sleep()}}},e})(Gc);di(In.prototype,{_lock:0,_hasPause:0,_forcing:0});var n3=function(e,t,i,r,s,o,a){var c=new Hn(this._pt,e,t,0,1,Bm,null,s),l=0,u=0,h,f,d,p,g,m,_,y;for(c.b=i,c.e=r,i+="",r+="",(_=~r.indexOf("random("))&&(r=sa(r)),o&&(y=[i,r],o(y,e,t),i=y[0],r=y[1]),f=i.match(am)||[];h=am.exec(r);)p=h[0],g=r.substring(l,h.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),p!==f[u++]&&(m=parseFloat(f[u-1])||0,c._pt={_next:c._pt,p:g||u===1?g:",",s:m,c:p.charAt(1)==="="?Gs(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},l=am.lastIndex);return c.c=l<r.length?r.substring(l,r.length):"",c.fp=a,(Tm.test(r)||_)&&(c.e=0),this._pt=c,c},Nm=function(e,t,i,r,s,o,a,c,l,u){Jt(r)&&(r=r(s||0,e,o));var h=e[t],f=i!=="get"?i:Jt(h)?l?e[t.indexOf("set")||!Jt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():h,d=Jt(h)?l?a3:Hv:Um,p;if(pn(r)&&(~r.indexOf("random(")&&(r=sa(r)),r.charAt(1)==="="&&(p=Gs(f,r)+(Mn(f)||0),(p||p===0)&&(r=p))),!u||f!==r||Mm)return!isNaN(f*r)&&r!==""?(p=new Hn(this._pt,e,t,+f||0,r-(f||0),typeof h=="boolean"?l3:Wv,0,d),l&&(p.fp=l),a&&p.modifier(a,this,e),this._pt=p):(!h&&!(t in e)&&cf(t,r),n3.call(this,e,t,f,r,d,c||Qn.stringFilter,l))},i3=function(e,t,i,r,s){if(Jt(e)&&(e=Uc(e,s,t,i,r)),!ir(e)||e.style&&e.nodeType||Dn(e)||_v(e))return pn(e)?Uc(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=Uc(e[a],s,t,i,r);return o},Fm=function(e,t,i,r,s,o){var a,c,l,u;if($n[e]&&(a=new $n[e]).init(s,a.rawVars?t[e]:i3(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=c=new Hn(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==ea))for(l=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)l[a._props[u]]=c;return a},es,Mm,Om=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,c=r.lazy,l=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,f=r.keyframes,d=r.autoRevert,p=e._dur,g=e._startAt,m=e._targets,_=e.parent,y=_&&_.data==="nested"?_.vars.targets:m,M=e._overwrite==="auto"&&!Sm,S=e.timeline,w=r.easeReverse||h,T,x,v,b,E,N,L,D,I,k,Z,O,Y;if(S&&(!f||!s)&&(s="none"),e._ease=zs(s,Bc.ease),e._rEase=w&&(zs(w)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||f&&!r.stagger){if(D=m[0]?ns(m[0]).harness:0,O=D&&r[D.prop],T=tf(r,Em),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!d?g.render(-1,!0):g.revert(u&&p?$h:PE),g._lazy=0),o){if(is(e._startAt=tn.set(m,di({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&Jn(c),startAt:null,delay:0,onUpdate:l&&function(){return hi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yn||!a&&!d)&&e._startAt.revert($h),a&&p&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&p&&!g){if(t&&(a=!1),v=di({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Jn(c),immediateRender:a,stagger:0,parent:_},T),O&&(v[D.prop]=O),is(e._startAt=tn.set(m,v)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yn?e._startAt.revert($h):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,c=p&&Jn(c)||c&&!p,x=0;x<m.length;x++){if(E=m[x],L=E._gsap||Rm(m)[x]._gsap,e._ptLookup[x]=k={},gm[L.id]&&ts.length&&ef(),Z=y===m?x:y.indexOf(E),D&&(I=new D).init(E,O||T,e,Z,y)!==!1&&(e._pt=b=new Hn(e._pt,E,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(j){k[j]=b}),I.priority&&(N=1)),!D||O)for(v in T)$n[v]&&(I=Fm(v,T,e,Z,E,y))?I.priority&&(N=1):k[v]=b=Nm.call(e,E,v,"get",T[v],Z,y,0,r.stringFilter);e._op&&e._op[x]&&e.kill(E,e._op[x]),M&&e._pt&&(es=e,jt.killTweensOf(E,k,e.globalTime(t)),Y=!e.parent,es=0),e._pt&&c&&(gm[L.id]=1)}N&&km(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!Y,f&&t<=0&&S.render(wi,!0,!0)},r3=function(e,t,i,r,s,o,a,c){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!l)for(l=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Mm=1,e.vars[t]="+=0",Om(e,a),Mm=0,c?zc(t+" not eligible for reset. Try splitting into individual properties"):1;l.push(u)}for(d=l.length;d--;)h=l[d],u=h._pt||h,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=i-u.s,h.e&&(h.e=Qt(i)+Mn(h.e)),h.b&&(h.b=u.s+Mn(h.b))},s3=function(e,t){var i=e[0]?ns(e[0]).harness:0,r=i&&i.aliases,s,o,a,c;if(!r)return t;s=ta({},t);for(o in r)if(o in s)for(c=r[o].split(","),a=c.length;a--;)s[c[a]]=s[o];return s},o3=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(Dn(t))a=i[e]||(i[e]=[]),t.forEach(function(c,l){return a.push({t:l/(t.length-1)*100,v:c,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Uc=function(e,t,i,r,s){return Jt(e)?e.call(t,i,r,s):pn(e)&&~e.indexOf("random(")?sa(e):e},sf=Cm+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Gv={};Gn(sf+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return Gv[n]=1});sf=sf.split(",");var tn=(function(n){gv(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:Fc(r))||this;var c=a.vars,l=c.duration,u=c.delay,h=c.immediateRender,f=c.stagger,d=c.overwrite,p=c.keyframes,g=c.defaults,m=c.scrollTrigger,_=r.parent||jt,y=(Dn(i)||_v(i)?Tr(i[0]):"length"in r)?[i]:Ti(i),M,S,w,T,x,v,b,E;if(a._targets=y.length?Rm(y):zc("GSAP target "+i+" not found. https://gsap.com",!Qn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,p||f||Zh(l)||Zh(u)){r=a.vars;var N=r.easeReverse||r.yoyoEase;if(M=a.timeline=new In({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:y}),M.kill(),M.parent=M._dp=br(a),M._start=0,f||Zh(l)||Zh(u)){if(T=y.length,b=f&&Dv(f),ir(f))for(x in f)~sf.indexOf(x)&&(E||(E={}),E[x]=f[x]);for(S=0;S<T;S++)w=tf(r,Gv),w.stagger=0,N&&(w.easeReverse=N),E&&ta(w,E),v=y[S],w.duration=+Uc(l,br(a),S,v,y),w.delay=(+Uc(u,br(a),S,v,y)||0)-a._delay,!f&&T===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),M.to(v,w,b?b(S,v,y):0),M._ease=pt.none;M.duration()?l=u=0:a.timeline=0}else if(p){Fc(di(M.vars.defaults,{ease:"none"})),M._ease=zs(p.ease||r.ease||"none");var L=0,D,I,k;if(Dn(p))p.forEach(function(Z){return M.to(y,Z,">")}),M.duration();else{w={};for(x in p)x==="ease"||x==="easeEach"||o3(x,p[x],w,p.easeEach);for(x in w)for(D=w[x].sort(function(Z,O){return Z.t-O.t}),L=0,S=0;S<D.length;S++)I=D[S],k={ease:I.e,duration:(I.t-(S?D[S-1].t:0))/100*l},k[x]=I.v,M.to(y,k,L),L+=k.duration;M.duration()<l&&M.to({},{duration:l-M.duration()})}}l||a.duration(l=M.duration())}else a.timeline=0;return d===!0&&!Sm&&(es=br(a),jt.killTweensOf(y),es=0),nr(_,br(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!l&&!p&&a._start===qt(_._time)&&Jn(h)&&OE(br(a))&&_.data!=="nested")&&(a._tTime=-It,a.render(Math.max(0,-u)||0)),m&&Cv(br(a),m),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,c=this._tDur,l=this._dur,u=r<0,h=r>c-It&&!u?c:r<It?0:r,f,d,p,g,m,_,y,M;if(!l)BE(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,M=this.timeline,this._repeat){if(g=l+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,o);if(f=qt(h%g),h===c?(p=this._repeat,f=l):(m=qt(h/g),p=~~m,p&&p===m?(f=l,p--):f>l&&(f=l)),_=this._yoyo&&p&1,_&&(f=l-f),m=na(this._tTime,g),f===a&&!o&&this._initted&&p===m)return this._tTime=h,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(qt(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(Rv(this,u?r:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(l!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=f<a;if(S!==this._inv){var w=S?a:l-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(S?-1:1)/w:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/l);if(this._from&&(this.ratio=y=1-y),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!m&&(hi(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;M&&M.render(r<0?r:M._dur*M._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&xm(this,r,s,o),hi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&hi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&xm(this,r,!0,!0),(r||!l)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&is(this,1),!s&&!(u&&!a)&&(h||a||_)&&(hi(this,h===c?"onComplete":"onReverseComplete",!0),this._prom&&!(h<c&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,c){Vc||Kn.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Om(this,l),u=this._ease(l/this._dur),r3(this,r,s,o,a,u,l,c)?this.resetTo(r,s,o,a,1):(hf(this,0),this.parent||Av(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Lc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!yn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,es&&es.vars.overwrite!==!0)._first||Lc(this),this.parent&&o!==this.timeline.totalDuration()&&ia(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,c=r?Ti(r):a,l=this._ptLookup,u=this._pt,h,f,d,p,g,m,_;if((!s||s==="all")&&NE(a,c))return s==="all"&&(this._pt=0),Lc(this);for(h=this._op=this._op||[],s!=="all"&&(pn(s)&&(g={},Gn(s,function(y){return g[y]=1}),s=g),s=s3(a,s)),_=a.length;_--;)if(~c.indexOf(a[_])){f=l[_],s==="all"?(h[_]=s,p=f,d={}):(d=h[_]=h[_]||{},p=s);for(g in p)m=f&&f[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&lf(this,m,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&u&&Lc(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Oc(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Oc(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return jt.killTweensOf(r,s,o)},e})(Gc);di(tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Gn("staggerTo,staggerFrom,staggerFromTo",function(n){tn[n]=function(){var e=new In,t=_m.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Um=function(e,t,i){return e[t]=i},Hv=function(e,t,i){return e[t](i)},a3=function(e,t,i,r){return e[t](r.fp,i)},c3=function(e,t,i){return e.setAttribute(t,i)},ff=function(e,t){return Jt(e[t])?Hv:af(e[t])&&e.setAttribute?c3:Um},Wv=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},l3=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Bm=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},zm=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},u3=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},h3=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?lf(this,t,"_pt"):t.dep||(i=1),t=r;return!i},f3=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},km=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},Hn=(function(){function n(t,i,r,s,o,a,c,l,u){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||Wv,this.d=c||this,this.set=l||Um,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=f3,this.m=i,this.mt=s,this.tween=r},n})();Gn(Cm+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return Em[n]=1});fi.TweenMax=fi.TweenLite=tn;fi.TimelineLite=fi.TimelineMax=In;jt=new In({sortChildren:!1,defaults:Bc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Qn.stringFilter=Dm;var ks=[],Jh={},d3=[],mv=0,p3=0,fm=function(e){return(Jh[e]||d3).map(function(t){return t()})},Hc=function(){var e=Date.now(),t=[];e-mv>2&&(fm("matchMediaInit"),ks.forEach(function(i){var r=i.queries,s=i.conditions,o,a,c,l;for(a in r)o=tr.matchMedia(r[a]).matches,o&&(c=1),o!==s[a]&&(s[a]=o,l=1);l&&(i.revert(),c&&t.push(i))}),fm("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),mv=e,fm("matchMedia"))},Xv=(function(){function n(t,i){this.selector=i&&vm(i),this.data=[],this._r=[],this.isReverted=!1,this.id=p3++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){Jt(i)&&(s=r,r=i,i=Jt);var o=this,a=function(){var l=Ht,u=o.selector,h;return l&&l!==o&&l.data.push(o),s&&(o.selector=vm(s)),Ht=o,h=r.apply(o,arguments),Jt(h)&&o._r.push(h),Ht=l,o.selector=u,o.isReverted=!1,h};return o.last=a,i===Jt?a(o,function(c){return o.add(null,c)}):i?o[i]=a:a},e.ignore=function(i){var r=Ht;Ht=null,i(this),Ht=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof tn&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?(function(){for(var a=s.getTweens(),c=s.data.length,l;c--;)l=s.data[c],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),c=s.data.length;c--;)l=s.data[c],l instanceof In?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof tn)&&l.revert&&l.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=ks.length;o--;)ks[o].id===this.id&&ks.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Hc):a.removeEventListener("change",Hc)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n})(),m3=(function(){function n(t){this.contexts=[],this.scope=t,Ht&&Ht.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){ir(i)||(i={matches:i});var o=new Xv(0,s||this.scope),a=o.conditions={},c,l,u;Ht&&!o.selector&&(o.selector=Ht.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(l in i)l==="all"?u=1:(c=tr.matchMedia(i[l]),c&&(ks.indexOf(o)<0&&ks.push(o),(a[l]=c.matches)&&(u=1),c.addListener?c.addListener(Hc):c.addEventListener("change",Hc),(o._mqs||(o._mqs=[])).push(c)));return u&&r(o,function(h){return o.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n})(),of={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return Bv(r)})},timeline:function(e){return new In(e)},getTweensOf:function(e,t){return jt.getTweensOf(e,t)},getProperty:function(e,t,i,r){pn(e)&&(e=Ti(e)[0]);var s=ns(e||{}).get,o=i?Tv:wv;return i==="native"&&(i=""),e&&(t?o(($n[t]&&$n[t].get||s)(e,t,i,r)):function(a,c,l){return o(($n[a]&&$n[a].get||s)(e,a,c,l))})},quickSetter:function(e,t,i){if(e=Ti(e),e.length>1){var r=e.map(function(u){return Ln.quickSetter(u,t,i)}),s=r.length;return function(u){for(var h=s;h--;)r[h](u)}}e=e[0]||{};var o=$n[t],a=ns(e),c=a.harness&&(a.harness.aliases||{})[t]||t,l=o?function(u){var h=new o;ea._pt=0,h.init(e,i?u+i:u,ea,0,[e]),h.render(1,h),ea._pt&&zm(1,ea)}:a.set(e,c);return o?l:function(u){return l(e,c,i?u+i:u,a,1)}},quickTo:function(e,t,i){var r,s=Ln.to(e,di((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(c,l,u){return s.resetTo(t,c,l,u)};return o.tween=s,o},isTweening:function(e){return jt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=zs(e.ease,Bc.ease)),uv(Bc,e||{})},config:function(e){return uv(Qn,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!$n[a]&&!fi[a]&&zc(t+" effect requires "+a+" plugin.")}),cm[t]=function(a,c,l){return i(Ti(a),di(c||{},s),l)},o&&(In.prototype[t]=function(a,c,l){return this.add(cm[t](a,ir(c)?c:(l=c)&&{},this),l)})},registerEase:function(e,t){pt[e]=zs(t)},parseEase:function(e,t){return arguments.length?zs(e,t):pt},getById:function(e){return jt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new In(e),r,s;for(i.smoothChildTiming=Jn(e.smoothChildTiming),jt.remove(i),i._dp=0,i._time=i._tTime=jt._time,r=jt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof tn&&r.vars.onComplete===r._targets[0]))&&nr(i,r,r._start-r._delay),r=s;return nr(jt,i,0),i},context:function(e,t){return e?new Xv(e,t):Ht},matchMedia:function(e){return new m3(e)},matchMediaRefresh:function(){return ks.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Hc()},addEventListener:function(e,t){var i=Jh[e]||(Jh[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Jh[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:qE,wrapYoyo:jE,distribute:Dv,random:Nv,snap:Lv,normalize:XE,getUnit:Mn,clamp:VE,splitColor:zv,toArray:Ti,selector:vm,mapRange:Ov,pipe:HE,unitize:WE,interpolate:YE,shuffle:Iv},install:yv,effects:cm,ticker:Kn,updateRoot:In.updateRoot,plugins:$n,globalTimeline:jt,core:{PropTween:Hn,globals:Mv,Tween:tn,Timeline:In,Animation:Gc,getCache:ns,_removeLinkedListItem:lf,reverting:function(){return yn},context:function(e){return e&&Ht&&(Ht.data.push(e),e._ctx=Ht),Ht},suppressOverwrites:function(e){return Sm=e}}};Gn("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return of[n]=tn[n]});Kn.add(In.updateRoot);ea=of.to({},{duration:0});var g3=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},x3=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=g3(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},dm=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var c,l;if(pn(s)&&(c={},Gn(s,function(u){return c[u]=1}),s=c),t){c={};for(l in s)c[l]=t(s[l]);s=c}x3(a,s)}}}},Ln=of.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,c;this.tween=i;for(o in t)c=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(c||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=c,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)yn?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},dm("roundProps",ym),dm("modifiers"),dm("snap",Lv))||of;tn.version=In.version=Ln.version="3.15.1";vv=1;bm()&&ra();var _3=pt.Power0,v3=pt.Power1,y3=pt.Power2,M3=pt.Power3,S3=pt.Power4,b3=pt.Linear,w3=pt.Quad,T3=pt.Cubic,A3=pt.Quart,E3=pt.Quint,C3=pt.Strong,R3=pt.Elastic,P3=pt.Back,I3=pt.SteppedEase,D3=pt.Bounce,L3=pt.Sine,N3=pt.Expo,F3=pt.Circ;var qv,ss,aa,qm,js,O3,jv,jm,U3=function(){return typeof window<"u"},Er={},qs=180/Math.PI,ca=Math.PI/180,oa=Math.atan2,Yv=1e8,Ym=/([A-Z])/g,B3=/(left|right|width|margin|padding|x)/i,z3=/[\s,\(]\S/,rr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Gm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},k3=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},V3=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},G3=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},H3=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},ny=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},iy=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},W3=function(e,t,i){return e.style[t]=i},X3=function(e,t,i){return e.style.setProperty(t,i)},q3=function(e,t,i){return e._gsap[t]=i},j3=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},Y3=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},Z3=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Yt="transform",ei=Yt+"Origin",$3=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in Er&&s){if(this.tfm=this.tfm||{},e!=="transform")e=rr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Ar(r,a)}):this.tfm[e]=o.x?o[e]:Ar(r,e),e===ei&&(this.tfm.zOrigin=o.zOrigin);else return rr.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(Yt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(ei,t,"")),e=Yt}(s||t)&&this.props.push(e,t,s[e])},ry=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},K3=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Ym,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=jm(),(!s||!s.isStart)&&!i[Yt]&&(ry(i),r.zOrigin&&i[ei]&&(i[ei]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},sy=function(e,t){var i={target:e,props:[],revert:K3,save:$3};return e._gsap||Ln.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},oy,Hm=function(e,t){var i=ss.createElementNS?ss.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ss.createElement(e);return i&&i.style?i:ss.createElement(e)},pi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Ym,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,la(t)||t,1)||""},Zv="O,Moz,ms,Ms,Webkit".split(","),la=function(e,t,i){var r=t||js,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Zv[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Zv[o]:"")+e},Wm=function(){U3()&&window.document&&(qv=window,ss=qv.document,aa=ss.documentElement,js=Hm("div")||{style:{}},O3=Hm("div"),Yt=la(Yt),ei=Yt+"Origin",js.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",oy=!!la("perspective"),jm=Ln.core.reverting,qm=1)},$v=function(e){var t=e.ownerSVGElement,i=Hm("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),aa.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),aa.removeChild(i),s},Kv=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},ay=function(e){var t,i;try{t=e.getBBox()}catch{t=$v(e),i=1}return t&&(t.width||t.height)||i||(t=$v(e)),t&&!t.width&&!t.x&&!t.y?{x:+Kv(e,["x","cx","x1"])||0,y:+Kv(e,["y","cy","y1"])||0,width:0,height:0}:t},cy=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&ay(e))},as=function(e,t){if(t){var i=e.style,r;t in Er&&t!==ei&&(t=Yt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(Ym,"-$1").toLowerCase())):i.removeAttribute(t)}},os=function(e,t,i,r,s,o){var a=new Hn(e._pt,t,i,0,1,o?iy:ny);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},Jv={deg:1,rad:1,turn:1},J3={grid:1,flex:1},cs=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=js.style,c=B3.test(t),l=e.tagName.toLowerCase()==="svg",u=(l?"client":"offset")+(c?"Width":"Height"),h=100,f=r==="px",d=r==="%",p,g,m,_;if(r===o||!s||Jv[r]||Jv[o])return s;if(o!=="px"&&!f&&(s=n(e,t,i,"px")),_=e.getCTM&&cy(e),(d||o==="%")&&(Er[t]||~t.indexOf("adius")))return p=_?e.getBBox()[c?"width":"height"]:e[u],Qt(d?s/p*h:s/100*p);if(a[c?"width":"height"]=h+(f?o:r),g=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!l?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===ss||!g.appendChild)&&(g=ss.body),m=g._gsap,m&&d&&m.width&&c&&m.time===Kn.time&&!m.uncache)return Qt(s/m.width*h);if(d&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=h+r,p=e[u],y?e.style[t]=y:as(e,t)}else(d||o==="%")&&!J3[pi(g,"display")]&&(a.position=pi(e,"position")),g===e&&(a.position="static"),g.appendChild(js),p=js[u],g.removeChild(js),a.position="absolute";return c&&d&&(m=ns(g),m.time=Kn.time,m.width=g[u]),Qt(f?p*s/h:p&&s?h/p*s:0)},Ar=function(e,t,i,r){var s;return qm||Wm(),t in rr&&t!=="transform"&&(t=rr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Er[t]&&t!=="transform"?(s=jc(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:pf(pi(e,ei))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=df[t]&&df[t](e,t,i)||pi(e,t)||Pm(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?cs(e,t,s,i)+i:s},Q3=function(e,t,i,r){if(!i||i==="none"){var s=la(t,e,1),o=s&&pi(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=pi(e,"borderTopColor"))}var a=new Hn(this._pt,e.style,t,0,1,Bm),c=0,l=0,u,h,f,d,p,g,m,_,y,M,S,w;if(a.b=i,a.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=pi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(g=e.style[t],e.style[t]=r,r=pi(e,t)||r,g?e.style[t]=g:as(e,t)),u=[i,r],Dm(u),i=u[0],r=u[1],f=i.match(Vs)||[],w=r.match(Vs)||[],w.length){for(;h=Vs.exec(r);)m=h[0],y=r.substring(c,h.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(g=f[l++]||"")&&(d=parseFloat(g)||0,S=g.substr((d+"").length),m.charAt(1)==="="&&(m=Gs(d,m)+S),_=parseFloat(m),M=m.substr((_+"").length),c=Vs.lastIndex-M.length,M||(M=M||Qn.units[t]||S,c===r.length&&(r+=M,a.e+=M)),S!==M&&(d=cs(e,t,g,M)||0),a._pt={_next:a._pt,p:y||l===1?y:",",s:d,c:_-d,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=c<r.length?r.substring(c,r.length):""}else a.r=t==="display"&&r==="none"?iy:ny;return Tm.test(r)&&(a.e=0),this._pt=a,a},Qv={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},eC=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=Qv[i]||i,t[1]=Qv[r]||r,t.join(" ")},tC=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,c,l;if(s==="all"||s===!0)r.cssText="",c=1;else for(s=s.split(","),l=s.length;--l>-1;)a=s[l],Er[a]&&(c=1,a=a==="transformOrigin"?ei:Yt),as(i,a);c&&(as(i,Yt),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",jc(i,1),o.uncache=1,ry(r)))}},df={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new Hn(e._pt,t,i,0,0,tC);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},qc=[1,0,0,1,0,0],ly={},uy=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},ey=function(e){var t=pi(e,Yt);return uy(t)?qc:t.substr(7).match(wm).map(Qt)},Zm=function(e,t){var i=e._gsap||ns(e),r=e.style,s=ey(e),o,a,c,l;return i.svg&&e.getAttribute("transform")?(c=e.transform.baseVal.consolidate().matrix,s=[c.a,c.b,c.c,c.d,c.e,c.f],s.join(",")==="1,0,0,1,0,0"?qc:s):(s===qc&&!e.offsetParent&&e!==aa&&!i.svg&&(c=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,a=e.nextElementSibling,aa.appendChild(e)),s=ey(e),c?r.display=c:as(e,"display"),l&&(a?o.insertBefore(e,a):o?o.appendChild(e):aa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Xm=function(e,t,i,r,s,o){var a=e._gsap,c=s||Zm(e,!0),l=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=c[0],p=c[1],g=c[2],m=c[3],_=c[4],y=c[5],M=t.split(" "),S=parseFloat(M[0])||0,w=parseFloat(M[1])||0,T,x,v,b;i?c!==qc&&(x=d*m-p*g)&&(v=S*(m/x)+w*(-g/x)+(g*y-m*_)/x,b=S*(-p/x)+w*(d/x)-(d*y-p*_)/x,S=v,w=b):(T=ay(e),S=T.x+(~M[0].indexOf("%")?S/100*T.width:S),w=T.y+(~(M[1]||M[0]).indexOf("%")?w/100*T.height:w)),r||r!==!1&&a.smooth?(_=S-l,y=w-u,a.xOffset=h+(_*d+y*g)-_,a.yOffset=f+(_*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=w,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[ei]="0px 0px",o&&(os(o,a,"xOrigin",l,S),os(o,a,"yOrigin",u,w),os(o,a,"xOffset",h,a.xOffset),os(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+w)},jc=function(e,t){var i=e._gsap||new Lm(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",c=getComputedStyle(e),l=pi(e,ei)||"0",u,h,f,d,p,g,m,_,y,M,S,w,T,x,v,b,E,N,L,D,I,k,Z,O,Y,j,ae,pe,Me,De,J,ce;return u=h=f=g=m=_=y=M=S=0,d=p=1,i.svg=!!(e.getCTM&&cy(e)),c.translate&&((c.translate!=="none"||c.scale!=="none"||c.rotate!=="none")&&(r[Yt]=(c.translate!=="none"?"translate3d("+(c.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(c.rotate!=="none"?"rotate("+c.rotate+") ":"")+(c.scale!=="none"?"scale("+c.scale.split(" ").join(",")+") ":"")+(c[Yt]!=="none"?c[Yt]:"")),r.scale=r.rotate=r.translate="none"),x=Zm(e,i.svg),i.svg&&(i.uncache?(Y=e.getBBox(),l=i.xOrigin-Y.x+"px "+(i.yOrigin-Y.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),Xm(e,O||l,!!O||i.originIsAbsolute,i.smooth!==!1,x)),w=i.xOrigin||0,T=i.yOrigin||0,x!==qc&&(N=x[0],L=x[1],D=x[2],I=x[3],u=k=x[4],h=Z=x[5],x.length===6?(d=Math.sqrt(N*N+L*L),p=Math.sqrt(I*I+D*D),g=N||L?oa(L,N)*qs:0,y=D||I?oa(D,I)*qs+g:0,y&&(p*=Math.abs(Math.cos(y*ca))),i.svg&&(u-=w-(w*N+T*D),h-=T-(w*L+T*I))):(ce=x[6],De=x[7],ae=x[8],pe=x[9],Me=x[10],J=x[11],u=x[12],h=x[13],f=x[14],v=oa(ce,Me),m=v*qs,v&&(b=Math.cos(-v),E=Math.sin(-v),O=k*b+ae*E,Y=Z*b+pe*E,j=ce*b+Me*E,ae=k*-E+ae*b,pe=Z*-E+pe*b,Me=ce*-E+Me*b,J=De*-E+J*b,k=O,Z=Y,ce=j),v=oa(-D,Me),_=v*qs,v&&(b=Math.cos(-v),E=Math.sin(-v),O=N*b-ae*E,Y=L*b-pe*E,j=D*b-Me*E,J=I*E+J*b,N=O,L=Y,D=j),v=oa(L,N),g=v*qs,v&&(b=Math.cos(v),E=Math.sin(v),O=N*b+L*E,Y=k*b+Z*E,L=L*b-N*E,Z=Z*b-k*E,N=O,k=Y),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),d=Qt(Math.sqrt(N*N+L*L+D*D)),p=Qt(Math.sqrt(Z*Z+ce*ce)),v=oa(k,Z),y=Math.abs(v)>2e-4?v*qs:0,S=J?1/(J<0?-J:J):0),i.svg&&(O=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!uy(pi(e,Yt)),O&&e.setAttribute("transform",O))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(d*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=Qt(d),i.scaleY=Qt(p),i.rotation=Qt(g)+a,i.rotationX=Qt(m)+a,i.rotationY=Qt(_)+a,i.skewX=y+a,i.skewY=M+a,i.transformPerspective=S+o,(i.zOrigin=parseFloat(l.split(" ")[2])||!t&&i.zOrigin||0)&&(r[ei]=pf(l)),i.xOffset=i.yOffset=0,i.force3D=Qn.force3D,i.renderTransform=i.svg?iC:oy?hy:nC,i.uncache=0,i},pf=function(e){return(e=e.split(" "))[0]+" "+e[1]},Vm=function(e,t,i){var r=Mn(t);return Qt(parseFloat(t)+parseFloat(cs(e,"x",i+"px",r)))+r},nC=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,hy(e,t)},Ws="0deg",Xc="0px",Xs=") ",hy=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,c=i.z,l=i.rotation,u=i.rotationY,h=i.rotationX,f=i.skewX,d=i.skewY,p=i.scaleX,g=i.scaleY,m=i.transformPerspective,_=i.force3D,y=i.target,M=i.zOrigin,S="",w=_==="auto"&&e&&e!==1||_===!0;if(M&&(h!==Ws||u!==Ws)){var T=parseFloat(u)*ca,x=Math.sin(T),v=Math.cos(T),b;T=parseFloat(h)*ca,b=Math.cos(T),o=Vm(y,o,x*b*-M),a=Vm(y,a,-Math.sin(T)*-M),c=Vm(y,c,v*b*-M+M)}m!==Xc&&(S+="perspective("+m+Xs),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(w||o!==Xc||a!==Xc||c!==Xc)&&(S+=c!==Xc||w?"translate3d("+o+", "+a+", "+c+") ":"translate("+o+", "+a+Xs),l!==Ws&&(S+="rotate("+l+Xs),u!==Ws&&(S+="rotateY("+u+Xs),h!==Ws&&(S+="rotateX("+h+Xs),(f!==Ws||d!==Ws)&&(S+="skew("+f+", "+d+Xs),(p!==1||g!==1)&&(S+="scale("+p+", "+g+Xs),y.style[Yt]=S||"translate(0, 0)"},iC=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,c=i.rotation,l=i.skewX,u=i.skewY,h=i.scaleX,f=i.scaleY,d=i.target,p=i.xOrigin,g=i.yOrigin,m=i.xOffset,_=i.yOffset,y=i.forceCSS,M=parseFloat(o),S=parseFloat(a),w,T,x,v,b;c=parseFloat(c),l=parseFloat(l),u=parseFloat(u),u&&(u=parseFloat(u),l+=u,c+=u),c||l?(c*=ca,l*=ca,w=Math.cos(c)*h,T=Math.sin(c)*h,x=Math.sin(c-l)*-f,v=Math.cos(c-l)*f,l&&(u*=ca,b=Math.tan(l-u),b=Math.sqrt(1+b*b),x*=b,v*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),w*=b,T*=b)),w=Qt(w),T=Qt(T),x=Qt(x),v=Qt(v)):(w=h,v=f,T=x=0),(M&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(M=cs(d,"x",o,"px"),S=cs(d,"y",a,"px")),(p||g||m||_)&&(M=Qt(M+p-(p*w+g*x)+m),S=Qt(S+g-(p*T+g*v)+_)),(r||s)&&(b=d.getBBox(),M=Qt(M+r/100*b.width),S=Qt(S+s/100*b.height)),b="matrix("+w+","+T+","+x+","+v+","+M+","+S+")",d.setAttribute("transform",b),y&&(d.style[Yt]=b)},rC=function(e,t,i,r,s){var o=360,a=pn(s),c=parseFloat(s)*(a&&~s.indexOf("rad")?qs:1),l=c-r,u=r+l+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),h==="cw"&&l<0?l=(l+o*Yv)%o-~~(l/o)*o:h==="ccw"&&l>0&&(l=(l-o*Yv)%o-~~(l/o)*o)),e._pt=f=new Hn(e._pt,t,i,r,l,k3),f.e=u,f.u="deg",e._props.push(i),f},ty=function(e,t){for(var i in t)e[i]=t[i];return e},sC=function(e,t,i){var r=ty({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,c,l,u,h,f,d,p;r.svg?(l=i.getAttribute("transform"),i.setAttribute("transform",""),o[Yt]=t,a=jc(i,1),as(i,Yt),i.setAttribute("transform",l)):(l=getComputedStyle(i)[Yt],o[Yt]=t,a=jc(i,1),o[Yt]=l);for(c in Er)l=r[c],u=a[c],l!==u&&s.indexOf(c)<0&&(d=Mn(l),p=Mn(u),h=d!==p?cs(i,c,l,p):parseFloat(l),f=parseFloat(u),e._pt=new Hn(e._pt,a,c,h,f-h,Gm),e._pt.u=p||0,e._props.push(c));ty(a,r)};Gn("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});df[e>1?"border"+n:n]=function(a,c,l,u,h){var f,d;if(arguments.length<4)return f=o.map(function(p){return Ar(a,p,l)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(p,g){return d[p]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(c,d,h)}});var $m={name:"css",register:Wm,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,c=i.vars.startAt,l,u,h,f,d,p,g,m,_,y,M,S,w,T,x,v,b;qm||Wm(),this.styles=this.styles||sy(e),v=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!($n[g]&&Fm(g,t,i,r,e,s)))){if(d=typeof u,p=df[g],d==="function"&&(u=u.call(i,r,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=sa(u)),p)p(this,e,g,u,i)&&(x=1);else if(g.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",wr.lastIndex=0,wr.test(l)||(m=Mn(l),_=Mn(u),_?m!==_&&(l=cs(e,g,l,_)+_):m&&(u+=m)),this.add(a,"setProperty",l,u,r,s,0,0,g),o.push(g),v.push(g,0,a[g]);else if(d!=="undefined"){if(c&&g in c?(l=typeof c[g]=="function"?c[g].call(i,r,e,s):c[g],pn(l)&&~l.indexOf("random(")&&(l=sa(l)),Mn(l+"")||l==="auto"||(l+=Qn.units[g]||Mn(Ar(e,g))||""),(l+"").charAt(1)==="="&&(l=Ar(e,g))):l=Ar(e,g),f=parseFloat(l),y=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),g in rr&&(g==="autoAlpha"&&(f===1&&Ar(e,"visibility")==="hidden"&&h&&(f=0),v.push("visibility",0,a.visibility),os(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=rr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),M=g in Er,M){if(this.styles.save(g),b=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=pi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var E=e.style.perspective;e.style.perspective=u,u=pi(e,"perspective"),E?e.style.perspective=E:as(e,"perspective")}h=parseFloat(u)}if(S||(w=e._gsap,w.renderTransform&&!t.parseTransform||jc(e,t.parseTransform),T=t.smoothOrigin!==!1&&w.smooth,S=this._pt=new Hn(this._pt,a,Yt,0,1,w.renderTransform,w,0,-1),S.dep=1),g==="scale")this._pt=new Hn(this._pt,w,"scaleY",w.scaleY,(y?Gs(w.scaleY,y+h):h)-w.scaleY||0,Gm),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){v.push(ei,0,a[ei]),u=eC(u),w.svg?Xm(e,u,0,T,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==w.zOrigin&&os(this,w,"zOrigin",w.zOrigin,_),os(this,a,g,pf(l),pf(u)));continue}else if(g==="svgOrigin"){Xm(e,u,1,T,0,this);continue}else if(g in ly){rC(this,w,g,f,y?Gs(f,y+u):u);continue}else if(g==="smoothOrigin"){os(this,w,"smooth",w.smooth,u);continue}else if(g==="force3D"){w[g]=u;continue}else if(g==="transform"){sC(this,u,e);continue}}else g in a||(g=la(g)||g);if(M||(h||h===0)&&(f||f===0)&&!z3.test(u)&&g in a)m=(l+"").substr((f+"").length),h||(h=0),_=Mn(u)||(g in Qn.units?Qn.units[g]:m),m!==_&&(f=cs(e,g,l,_)),this._pt=new Hn(this._pt,M?w:a,g,f,(y?Gs(f,y+h):h)-f,!M&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?H3:Gm),this._pt.u=_||0,M&&b!==u?(this._pt.b=l,this._pt.e=b,this._pt.r=G3):m!==_&&_!=="%"&&(this._pt.b=l,this._pt.r=V3);else if(g in a)Q3.call(this,e,g,l,y?y+u:u);else if(g in e)this.add(e,g,l||e[g],y?y+u:u,r,s);else if(g!=="parseTransform"){cf(g,u);continue}M||(g in a?v.push(g,0,a[g]):typeof e[g]=="function"?v.push(g,2,e[g]()):v.push(g,1,l||e[g])),o.push(g)}}x&&km(this)},render:function(e,t){if(t.tween._time||!jm())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Ar,aliases:rr,getSetter:function(e,t,i){var r=rr[t];return r&&r.indexOf(",")<0&&(t=r),t in Er&&t!==ei&&(e._gsap.x||Ar(e,"x"))?i&&jv===i?t==="scale"?j3:q3:(jv=i||{})&&(t==="scale"?Y3:Z3):e.style&&!af(e.style[t])?W3:~t.indexOf("-")?X3:ff(e,t)},core:{_removeProperty:as,_getMatrix:Zm}};Ln.utils.checkPrefix=la;Ln.core.getStyleSaver=sy;(function(n,e,t,i){var r=Gn(n+","+e+","+t,function(s){Er[s]=1});Gn(e,function(s){Qn.units[s]="deg",ly[s]=1}),rr[r[13]]=n+","+e,Gn(i,function(s){var o=s.split(":");rr[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Gn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Qn.units[n]="px"});Ln.registerPlugin($m);var Km=Ln.registerPlugin($m)||Ln,SO=Km.core.Tween;var mf=class{constructor(e){this.stop=()=>{for(let i of this.animations)i.stop()};let t=new Set;for(let i of e)i&&t.add(i.grouped||i);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(i=>i.attachTimeline(e));return()=>{t.forEach((i,r)=>{i&&i(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return fy(this.animations,"duration")}get iterationDuration(){return fy(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function fy(n,e){let t=0;for(let i=0;i<n.length;i++){let r=n[i][e];r!==null&&r>t&&(t=r)}return t}var ua=class extends mf{then(e,t){return this.finished.finally(e).then(()=>{})}};function Jm(n,e){n.indexOf(e)===-1&&n.push(e)}function Cr(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var mi=(n,e,t)=>t>e?e:t<n?n:t;var Sn={};var Yc=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(n);var Ys=n=>typeof n=="object"&&n!==null;var Zc=n=>/^0[^.\s]+$/u.test(n);function Qm(n){let e;return()=>(e===void 0&&(e=n()),e)}var Rr=n=>n;var $c=(...n)=>n.reduce((e,t)=>i=>t(e(i)));var Zs=(n,e,t)=>{let i=e-n;return i?(t-n)/i:1};var ha=class{constructor(){this.subscriptions=[]}add(e){return Jm(this.subscriptions,e),()=>this.remove(e)}remove(e){Cr(this.subscriptions,e)}notify(e,t,i){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,t,i);else for(let s=0;s<r;s++){let o=this.subscriptions[s];o&&o(e,t,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var nn=n=>n*1e3,gi=n=>n/1e3;var e0=(n,e)=>e?n*(1e3/e):0;var dy=(n,e,t)=>{let i=e-n;return((t-n)%i+i)%i+n};var t0=(n,e,t)=>n*(3*(1-n)*((1-n)*e+n*t)+n*n);function ls(n,e,t,i){return n===e&&t===i?Rr:r=>{let s=0,o=1,a=r;for(let c=0;;c++){a>=s&&a<=o||(a=(s+o)/2);let l=t0(a,n,t)-r;if(l*l<1e-28||c===40)break;l>0?o=a:s=a,a-=l*1e-7/(t0(a+1e-7,n,t)-r-l)}return t0(a,e,i)}}var gf=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2;var $s=n=>e=>1-n(1-e);var n0=ls(.33,1.53,.69,.99),Kc=$s(n0),py=gf(Kc);var my=n=>n>=1?1:(n*=2)<1?.5*Kc(n):.5*(2-Math.pow(2,-10*(n-1)));var xf=n=>1-Math.sin(Math.acos(n)),gy=$s(xf),xy=gf(xf);var i0=ls(.42,0,1,1),r0=ls(0,0,.58,1),fa=ls(.42,0,.58,1);var Pr=n=>Array.isArray(n)&&typeof n[0]!="number";function Jc(n,e){return Pr(n)?n[dy(0,n.length,e)]:n}var Ks=n=>Array.isArray(n)&&typeof n[0]=="number";var oC={linear:Rr,easeIn:i0,easeInOut:fa,easeOut:r0,circIn:xf,circInOut:xy,circOut:gy,backIn:Kc,backInOut:py,backOut:n0,anticipate:my},aC=n=>typeof n=="string",Ir=n=>{if(Ks(n)){typeof process<"u";let[e,t,i,r]=n;return ls(e,t,i,r)}else if(aC(n))return typeof process<"u",oC[n];return n};var bn={delta:0,timestamp:0,isProcessing:!1};var _f;function cC(){_f=void 0}var Tt={now:()=>(_f===void 0&&Tt.set(bn.isProcessing||Sn.useManualTiming?bn.timestamp:performance.now()),_f),set:n=>{_f=n,queueMicrotask(cC)}};var Js=n=>n.startsWith("--");function Qs(n,e,t){Js(e)?n.style.setProperty(e,t):n.style[e]=t}var _y=(n,e,t)=>n.animate(e,t),vy=(n,e,t)=>new Animation(new KeyframeEffect(n,e,t));function da(n,{repeat:e,repeatType:t="loop"},i,r=1){let s,o,a=0;for(let u=0;u<n.length;u++){let h=n[u];h!==null&&(a++||(s=h),o=h)}let l=r<0||e&&t!=="loop"&&e%2===1?0:a-1;return!l||i===void 0?l?o:s:i}var eo=(n,e,t=10)=>{let i="",r=Math.max(Math.round(e/t),2);for(let s=0;s<r;s++)i+=Math.round(n(s/(r-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function pa(n,e=50,t=2e4,i){let r=0,s=n.next(r);for(i?.push(s.value);!s.done&&r<t;)r+=e,s=n.next(r),i?.push(s.value);return r>=t?1/0:r}function to(n,e=100,t){let{keyframes:i,velocity:r}=n,s=i&&i[i.length-1]-i[0],o=t({...n,velocity:r&&s?r*e/s:r,keyframes:[0,e]}),a=Math.min(pa(o),2e4);return{type:"keyframes",ease:c=>o.next(a*c).value/e,duration:gi(a)}}var yy=100,My=10,lC=1,uC=800,wy=.3,hC=.3,fC=.01,dC=2,pC=.005,mC=.5,gC=.01,xC=10,Sy=.05,Ty=n=>n<0?1/Math.max(1+n,Sy):Math.max(1-n,Sy);function Ay(n,e){if(!(n>1))return 1;let t=Math.sqrt(n*n-1),i=n-t,r=n+t,s=2*t*Math.exp(-e)*(1+e);return Ey(o=>r*Math.exp(-i*o)-i*Math.exp(-r*o)-s,o=>Math.exp(-r*o)-Math.exp(-i*o),e)/e}function c0(n,e){return n*Math.sqrt(1-e*e)}var _C=12;function Ey(n,e,t){let i=t;for(let r=1;r<_C;r++)i=i-n(i)/e(i);return i}var o0=.001;function vC({duration:n=uC,bounce:e=wy}){let t,i,r=Ty(e);n=mi(gC,xC,gi(n)),r<1?(t=l=>{let u=l*r,h=u*n,f=c0(l,r),d=Math.exp(-h);return o0-u/f*d},i=l=>{let h=l*r*n,f=r*r*l*l*n,d=Math.exp(-h),p=c0(l*l,r);return(-t(l)+o0>0?-1:1)*-f*d/p}):(t=l=>{let u=Math.exp(-l*n),h=l*n+1;return-o0+u*h},i=l=>{let u=Math.exp(-l*n),h=-l*(n*n);return u*h});let s=5/n,o=Ey(t,i,s),a=o*Ay(r,o*n),c=a*a;return{stiffness:c,damping:r*2*Math.sqrt(c),duration:nn(n)}}var l0=(n,e)=>(e?n>=0:n>0)&&n<1/0;function a0(n,e){if(l0(n,e))return n}function Cy(n){let e=a0(n.stiffness),t=a0(n.damping,!0),i=a0(n.mass),r={...n,stiffness:e??yy,damping:t??My,mass:i??lC,isResolvedFromDuration:!1,isTimeDefined:(e??t??i)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(r.isTimeDefined){if(n.visualDuration){let s=Ty(n.bounce||0),o=2*Math.PI/(n.visualDuration*1.2)*Ay(s,2*Math.PI/1.2);r.stiffness=o*o,r.damping=2*s*Math.sqrt(r.stiffness)}else Object.assign(r,vC(r)),r.isResolvedFromDuration=!0;(!l0(r.stiffness)||!l0(r.damping,!0))&&(r.stiffness=yy,r.damping=My)}return r}function by(n=hC,e=wy){let t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n,i=t.keyframes[0],r=t.keyframes[t.keyframes.length-1],s={done:!1,value:i},{stiffness:o,damping:a,mass:c,duration:l,isResolvedFromDuration:u,isTimeDefined:h}=Cy(t),f=x=>u?0:-gi(x),d=a/(2*Math.sqrt(o*c)),p=gi(Math.sqrt(o/c)),g=d*p,m={target:r,delta:r-i,velocity:f(t.velocity)||0,restSpeed:0,restDelta:0},_=()=>{let x=Math.abs(m.delta)<5;m.restSpeed=t.restSpeed||(x?fC:dC),m.restDelta=t.restDelta||(x?pC:mC)};_();let y,M,S;if(d<1){let x=c0(p,d),v={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};S=()=>{v.A=(m.velocity+g*m.delta)/x,v.sinC=g*v.A+m.delta*x,v.cosC=g*m.delta-v.A*x};let b=E=>{E!==v.t&&(v.t=E,v.env=Math.exp(-g*E),v.sin=Math.sin(x*E),v.cos=Math.cos(x*E))};y=E=>(b(E),m.target-v.env*(v.A*v.sin+m.delta*v.cos)),M=E=>(b(E),v.env*(v.sinC*v.sin+v.cosC*v.cos))}else if(d===1){let x={C:0};S=()=>{x.C=m.velocity+p*m.delta},y=v=>m.target-Math.exp(-p*v)*(m.delta+x.C*v),M=v=>Math.exp(-p*v)*(p*x.C*v-m.velocity)}else{let x=p*Math.sqrt(d*d-1),v=g-x,b=g+x,E=x<1||h?1/0:300/x,N=(D,I)=>Math.exp(I>E?(g-D)*E-g*I:-D*I),L={S:0,F:0};S=()=>{let D=(m.velocity+g*m.delta)/x;L.S=(m.delta+D)/2,L.F=(m.delta-D)/2},y=D=>m.target-L.S*N(v,D)-L.F*N(b,D),M=D=>v*L.S*N(v,D)+b*L.F*N(b,D)}S();let w=u&&l||null,T={calculatedDuration:w,retarget:(x,v)=>{m.target=x[x.length-1],m.delta=m.target-x[0],m.velocity=f(v),t.restSpeed&&t.restDelta||_(),T.calculatedDuration=w,s.done=!1,S()},velocity:x=>nn(M(x)),next:x=>{let v=y(x);if(u)s.done=x>=l;else{let b=nn(M(x));s.done=Math.abs(b)<=m.restSpeed&&Math.abs(m.target-v)<=m.restDelta}return s.value=s.done?m.target:v,s},toString:()=>{let x=Math.min(pa(T),2e4),v=eo(b=>T.next(x*b).value,x,30);return x+"ms "+v}};return T}var sr=Object.assign(by,{applyToOptions:n=>{let e=to(n,100,by);return n.ease=e.ease,n.duration=nn(e.duration),n.type="keyframes",n}});function no({keyframes:n,velocity:e=0,power:t=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:c,restDelta:l=.5,restSpeed:u}){let h=n[0],f={done:!1,value:h},d=x=>x<a||x>c,p=x=>a===void 0?c:c===void 0||Math.abs(a-x)<Math.abs(c-x)?a:c,g=t*e,m=h+g,_=o?o(m):m;_!==m&&(g=_-h);let y=x=>-g*Math.exp(-x/i),M=x=>{let v=y(x);f.done=Math.abs(v)<=l,f.value=f.done?_:x?_+v:h},S,w,T=x=>{d(f.value)&&(S=x,w=sr({keyframes:[f.value,p(f.value)],velocity:-y(x)/i*1e3,damping:r,stiffness:s,restDelta:l,restSpeed:u}))};return T(0),{calculatedDuration:null,next:x=>{let v=!1;return!w&&S===void 0&&(v=!0,M(x),T(x)),S!==void 0&&x>=S?w.next(x-S):(!v&&M(x),f)}}}var vf=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Ry(n){let e=new Set,t=new Set,i=!1,r=!1,s,o=new Set,a;function c(u){o.has(u)&&(t.add(u),n());try{(s=u)(a)}catch(h){queueMicrotask(()=>{throw h})}}let l={schedule:(u,h=!1,f=!1)=>{let d=f&&i,p=d?e:t;return h&&o.add(u),d&&u!==s&&p.delete(u),p.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,i){r=!0;return}i=!0;let h=e;e=t,t=h,e.forEach(c),e.clear(),s=void 0,i=!1,r&&(r=!1,l.process(u))}};return l}var yC=40;function Py(n,e,t={delta:0,timestamp:0,isProcessing:!1}){let i=!1,r=!0,s=()=>i=!0,o={},a={};for(let M of vf){let S=o[M]=Ry(s);a[M]=(w,T=!1,x=!1)=>(i||_(),S.schedule(w,T,x))}let{setup:c,read:l,resolveKeyframes:u,preUpdate:h,update:f,preRender:d,render:p,postRender:g}=o,m=()=>{let M=Sn.useManualTiming,S=M?t.timestamp:performance.now();i=!1,M||(t.delta=r?1e3/60:Math.max(Math.min(S-t.timestamp,yC),1)),t.timestamp=S,t.isProcessing=!0,c.process(t),l.process(t),u.process(t),h.process(t),f.process(t),d.process(t),p.process(t),g.process(t),t.isProcessing=!1,i&&e&&(r=!1,n(m))},_=()=>{i=!0,r=!0,t.isProcessing||n(m)};return{schedule:a,cancel:M=>{for(let S=0;S<vf.length;S++)o[vf[S]].cancel(M)},state:t,steps:o}}var Iy=Py(typeof requestAnimationFrame<"u"?requestAnimationFrame:Rr,!0,bn),Zt=Iy.schedule,us=Iy.cancel;var Dy=n=>{let e=({timestamp:t})=>n(t);return{start:(t=!0)=>Zt.update(e,t),stop:()=>us(e),now:()=>bn.isProcessing?bn.timestamp:Tt.now()}};var or=n=>Math.round(n*1e5)/1e5;var MC=n=>e=>typeof e=="string"&&e.startsWith(n);var SC=MC("var(--"),ma=n=>SC(n)?bC.test(n.split("/*")[0].trim()):!1,bC=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function yf(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var u0=n=>typeof n=="number",Mf={test:u0,parse:parseFloat,transform:n=>n},Dr={test:u0,parse:parseFloat,transform:n=>mi(0,1,n)},Qc={test:u0,parse:parseFloat,transform:n=>n,default:1};var Sf=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var Ly=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var ga=(n,e)=>t=>!!(typeof t=="string"&&Ly.test(t)&&t.startsWith(n)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),bf=(n,e,t)=>i=>{if(typeof i!="string")return i;let[r,s,o,a]=i.match(Sf);return{[n]:parseFloat(r),[e]:parseFloat(s),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var h0={test:n=>typeof n=="number",parse:parseFloat,transform:n=>Math.round(mi(0,255,n))},f0=({red:n,green:e,blue:t,alpha:i=1})=>"rgba("+h0.transform(n)+", "+h0.transform(e)+", "+h0.transform(t)+", "+or(Dr.transform(i))+")",hs={test:ga("rgb","red"),parse:bf("red","green","blue"),transform:f0};var wf=(n,e,t)=>{let i=n.substring(1+e*t,1+(e+1)*t);return t>1?i:i+i};function wC(n){let e=n.length>5?2:1,t=wf(n,3,e);return{red:parseInt(wf(n,0,e),16),green:parseInt(wf(n,1,e),16),blue:parseInt(wf(n,2,e),16),alpha:t?parseInt(t,16)/255:1}}var el={test:ga("#"),parse:wC,transform:f0};var tl=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Fi=tl("deg"),fs=tl("%"),Le=tl("px"),Ny=tl("vh"),Fy=tl("vw"),d0={...fs,parse:n=>fs.parse(n)/100,transform:n=>fs.transform(n*100)};var ds={test:ga("hsl","hue"),parse:bf("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:i=1})=>"hsla("+Math.round(n)+", "+fs.transform(or(e))+", "+fs.transform(or(t))+", "+or(Dr.transform(i))+")"};var Oi={test:n=>hs.test(n)||el.test(n)||ds.test(n),parse:n=>hs.test(n)?hs.parse(n):ds.test(n)?ds.parse(n):el.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?hs.transform(n):ds.transform(n),getAnimatableNone:n=>{let e=Oi.parse(n);return e.alpha=0,Oi.transform(e)}};var TC=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,AC=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function EC(n){return isNaN(n)&&typeof n=="string"&&p0(n)}var Uy="number",By="color",CC="var",RC="var(",Oy="${}",PC=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function p0(n){let e=n.toString();return TC.test(e)||AC.test(e)}function xa(n){let e=n.toString(),t=[],i={color:[],number:[],var:[]},r=[],s=0,a=e.replace(PC,c=>(Oi.test(c)?(i.color.push(s),r.push(By),t.push(Oi.parse(c))):c.startsWith(RC)?(i.var.push(s),r.push(CC),t.push(c)):(i.number.push(s),r.push(Uy),t.push(parseFloat(c))),++s,Oy)).split(Oy);return{values:t,split:a,indexes:i,types:r}}function IC(n){return xa(n).values}function Tf({split:n,types:e}){let t=n.length;return i=>{let r="";for(let s=0;s<t;s++)if(r+=n[s],i[s]!==void 0){let o=e[s];o===Uy?r+=or(i[s]):o===By?r+=Oi.transform(i[s]):r+=i[s]}return r}}function DC(n){return Tf(xa(n))}var LC=(n,e)=>typeof n=="number"?e?.trim().endsWith("/")?n:0:Oi.test(n)?Oi.getAnimatableNone(n):n;function NC(n){let e=xa(n);return Tf(e)(e.values.map((i,r)=>LC(i,e.split[r])))}var xi={test:EC,parse:IC,createTransformer:DC,getAnimatableNone:NC};function m0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function zy({hue:n,saturation:e,lightness:t,alpha:i}){n/=360,e/=100,t/=100;let r=0,s=0,o=0;if(!e)r=s=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,c=2*t-a;r=m0(c,a,n+1/3),s=m0(c,a,n),o=m0(c,a,n-1/3)}return{red:Math.round(r*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:i}}function _a(n,e){return t=>t>0?e:n}var Ui=(n,e,t)=>n+(e-n)*t,g0=(n,e)=>t=>Ui(n,e,t);var x0=(n,e,t)=>{let i=n*n,r=t*(e*e-i)+i;return r<0?0:Math.sqrt(r)},FC=[el,hs,ds],OC=n=>FC.find(e=>e.test(n));function ky(n){let e=OC(n);if(!e)return!1;let t=e.parse(n);return e===ds&&(t=zy(t)),t}var _0=(n,e)=>{let t=ky(n),i=ky(e);if(!t||!i)return _a(n,e);let r={...t};return s=>(r.red=x0(t.red,i.red,s),r.green=x0(t.green,i.green,s),r.blue=x0(t.blue,i.blue,s),r.alpha=Ui(t.alpha,i.alpha,s),hs.transform(r))};var Af=new Set(["none","hidden"]);function Vy(n,e){return Af.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function Ef(n){return typeof n=="number"?g0:typeof n=="string"?ma(n)?_a:Oi.test(n)?_0:zC:Array.isArray(n)?Gy:typeof n=="object"?Oi.test(n)?_0:UC:_a}function Gy(n,e){let t=[...n],i=t.length,r=n.map((s,o)=>Ef(s)(s,e[o]));return s=>{for(let o=0;o<i;o++)t[o]=r[o](s);return t}}function UC(n,e){let t={...n,...e},i={};for(let r in t)n[r]!==void 0&&e[r]!==void 0&&(i[r]=Ef(n[r])(n[r],e[r]));return r=>{for(let s in i)t[s]=i[s](r);return t}}function BC(n,e){let t=[],i={color:0,var:0,number:0};for(let r=0;r<e.values.length;r++){let s=e.types[r],o=n.indexes[s][i[s]],a=n.values[o]??0;t[r]=a,i[s]++}return t}var zC=(n,e)=>{let t=xa(n),i=xa(e);return t.indexes.var.length===i.indexes.var.length&&t.indexes.color.length===i.indexes.color.length&&t.indexes.number.length>=i.indexes.number.length?Af.has(n)&&!i.values.length||Af.has(e)&&!t.values.length?Vy(n,e):$c(Gy(BC(t,i),i.values),Tf(i)):_a(n,e)};var Hy=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function kC(n,e){let t=Hy.exec(n);if(!t)return;let i=Hy.exec(e);if(!i||t[2]!==i[2])return;let r=t[2],s=parseFloat(t[1]),o=parseFloat(i[1]);return a=>or(Ui(s,o,a))+r}function va(n,e,t){if(typeof n=="number"&&typeof e=="number"&&typeof t=="number")return Ui(n,e,t);if(typeof n=="string"&&typeof e=="string"){let r=kC(n,e);if(r)return r}return Ef(n)(n,e)}function VC(n,e,t){let i=[],r=Sn.mix||va,s=n.length-1;for(let o=0;o<s;o++){let a=t?.(n[o],n[o+1])||r(n[o],n[o+1]);if(e){let c=Array.isArray(e)?e[o]||Rr:e;a=$c(c,a)}i.push(a)}return i}function Wy(n,e,{clamp:t=!0,ease:i,mixer:r}={}){let s=n.length;if(s===1)return()=>e[0];if(s===2&&e[0]===e[1])return()=>e[1];let o=n[0]===n[1];n[0]>n[s-1]&&(n=[...n].reverse(),e=[...e].reverse());let a=VC(e,i,r),c=a.length,l=u=>{if(o&&u<n[0])return e[0];let h=0;if(c>1)for(;h<n.length-2&&!(u<n[h+1]);h++);let f=Zs(n[h],n[h+1],u);return a[h](f)};return t?u=>l(mi(n[0],n[s-1],u)):l}function io(n){let e=[0],t=n.length-1;for(let i=1;i<=t;i++)e.push(i/t);return e}function Xy(n,e){return n.map(t=>t*e)}function GC(n,e){return n.map(()=>e||fa).splice(0,n.length-1)}function Ai(n){return HC(n,va,Wy)}function HC({duration:n=300,keyframes:e,times:t,ease:i="easeInOut",mixer:r},s,o){let a=typeof e[0]=="number"?void 0:r,c=Pr(i)?i.map(Ir):Ir(i)||fa,l={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let p=1;p<e.length;p++)if(e[p]!==e[p-1]){if(u>=0){u=-2;break}u=p-1}}let h=t&&t.length===e.length?t:io(e);if(u>=0||!o){let p=h[u]*n,g=h[u+1]*n,m=e[u],_=e[u+1],y=Array.isArray(c)?c[u]:c,M=(Sn.mix||s)(m,_),S=e.length-2;return{calculatedDuration:n,next:w=>(l.value=u&&w<p?M(0):u<S&&(w>=g||!n)?typeof _=="number"?_:M(1):M(y(w>=g||!n?1:w<=p?0:(w-p)/(g-p))),l.done=w>=n,l)}}let f=Xy(h,n),d=o(f,e,{ease:Array.isArray(c)?c:GC(e,c),mixer:a});return{calculatedDuration:n,next:p=>(l.value=d(p),l.done=p>=n,l)}}var WC={decay:no,inertia:no,spring:sr};function Cf(n,e){let{type:t}=n;typeof t=="string"&&(n.type=t==="tween"||t==="keyframes"?e:WC[t])}function ro(n,e){let{options:t}=n;Cf(t,Ai);let{type:i,repeat:r=0,repeatDelay:s=0,repeatType:o,velocity:a=0}=t,{keyframes:c}=t,l=i||Ai;if(e&&l===Ai&&o!=="mirror"){qy(n,t.duration??300,r,s),n.generator=void 0,n.mixKeyframes=void 0;return}if(n.mixKeyframes=void 0,l!==Ai&&typeof c[0]!="number"){let h=t.mixer?.(c[0],c[1])||va(c[0],c[1]);n.mixKeyframes=f=>h(f/100),c=[0,100]}let u=l(c===t.keyframes?t:{...t,keyframes:c});o==="mirror"&&(n.mirroredGenerator=l({...t,keyframes:[...c].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=pa(u)),qy(n,u.calculatedDuration,r,s),n.generator=u}function qy(n,e,t,i){n.calculatedDuration=e,n.resolvedDuration=e+i,n.totalDuration=n.resolvedDuration*(t+1)-i}function v0(n,e,t){let{generator:i,totalDuration:r,mixKeyframes:s,mirroredGenerator:o,resolvedDuration:a}=n,{keyframes:c,repeat:l,repeatType:u,repeatDelay:h}=n.options;if(t){let g=n.delayState||(n.delayState={done:!1,value:void 0});return g.value=c[0],g}let f=e,d=i;if(l){let g=Math.min(e,r)/a,m=Math.floor(g),_=g%1;!_&&g>=1&&(_=1),_===1&&m--,m=Math.min(m,l+1),m%2&&(u==="reverse"?(_=1-_,h&&(_-=h/a)):u==="mirror"&&(d=o)),f=mi(0,1,_)*a}let p=d.next(f);return s&&(p.value=s(p.value)),p}var XC=40,jy=(n,e)=>e-n>XC&&!Sn.useManualTiming?e:n;function qC(n,e){return{kind:n,animation:e,timestamp:Tt.now(),frameTimestamp:bn.timestamp,frameIsProcessing:bn.isProcessing}}function Yy(n,e,t){let i=globalThis.__MOTION_INSPECT__;if(i)try{i({...qC("animation-start",n),options:t?{...e,...t}:e})}catch{}}var nl=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}};var ya=new WeakMap,Rf={};var il=new Set,jC=0,cl=(n,e)=>{e?il.add(n):il.delete(n),jC=il.size},YC=6,rl=new Map,Lr=new Map,Zy=n=>n.size>=YC,Jy=()=>Zy(Lr)||Zy(rl);var If=new Set,oo=1e3/60,sl=oo,Df=0,Lf=0,so=0,ol=0,Pf=0,M0=0,al=0,y0,ZC=()=>ol=performance.now(),S0=4,Qy=()=>{let n=performance.now();if(!so||n-ol>500)return al=0;M0+=Math.max(n-al-S0-1,0),al=n,setTimeout(Qy,S0)},Nf={computer:2e3,touch:100,max:500},$y,e1=()=>typeof matchMedia<"u"&&($y||($y=matchMedia("(pointer:coarse)"))).matches,b0=n=>Math.max(Lr.size,rl.size)>n,t1=()=>b0(e1()?Nf.touch:Nf.computer),Ky=n=>sl>oo*n&&Df>(b0(Nf.max)&&e1()?b0(Nf.max*2)?1/0:oo:Math.max(oo,Lf)/4),Of=!1,Ff=0,w0=0,T0=30,$C=n=>n.schedule(!0),A0=n=>{Of=n,Ff=12,w0=0,n?(If.forEach($C),If.clear()):il.forEach(n1)},KC=()=>{let{timestamp:n}=bn;if(so&&n-so<500&&(sl+=(Math.min(n-so,100)-sl)*.1,Df+=(Math.max(M0-Pf,0)-Df)*.1,Lf+=(Pf-Lf)*.1,oo=Math.max(4,Math.min(oo,sl))),so=n,M0=0,Pf=(ol=performance.now())-n,!y0&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;y0=e.port2,e.port1.onmessage=()=>{Pf+=performance.now()-ol,requestAnimationFrame(ZC)}}al||(al=ol,setTimeout(Qy,S0)),y0?.postMessage(0),!(Ff&&--Ff)&&(Of?Ky(1.1)?w0=0:++w0>=T0&&(T0*=2,A0(!1)):Ky(1.25)?A0(!0):il.forEach(n1))},ll=n=>!!(Rf.mark=E0)&&Jy()&&!Of&&t1()&&!!If.add(n),n1=n=>n.isScrolling||ll(n)&&n.demote(!0),Ma=n=>If.delete(n),i1=()=>{rl=Lr,Lr=new Map,rl.forEach((n,e)=>n?.animation?.state==="running"&&Lr.set(e,n)),Jy()&&t1()?KC():(A0(!0),Of=!1,Ff=so=Df=Lf=0,sl=oo=1e3/60,T0=30),rl.size?Zt.postRender(i1):so=0},E0=(n,e)=>{if(Lr.has(n)){e&&Lr.set(n,e);return}Lr.size||Zt.postRender(i1),Lr.set(n,e)};var ul=class extends nl{constructor(e,t,i,r,s){super(),this.parent=e,this.options=t,this.value=i,this.plan=r,this.onDone=s,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>JC(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),ro(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&s1(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??u1(this.parent,this,QC(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,i){this.generator||ro(this);let{options:r,totalDuration:s}=this;return e-=r.delay||0,!i&&e>=s&&r.type!==no?da(r.keyframes,r,t?void 0:r.finalKeyframe):v0(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(f1(e,this),this.generator||ro(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let i=a1(this,...t);i.playbackRate=e.playbackSpeed,hl(e,i)}catch{}}sync(){c1(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(Tt.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===no?this.sampleAt(Tt.now()):R0(this)),C0(this))}};function s1(n){P0(n.parent,Tt.now());let e=n.group=n.composition.join(n);e.isJS||e.schedule(!1)}function C0(n){let{parent:e,group:t}=n;n.isDone||e.numDone++,n.isDone=!0,n.notifyFinished(),n.onDone(),n.pooled&&Ma(n),n.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(n),(n.native||t)&&d1(e)}function R0(n){let{options:e}=n;return da(e.keyframes,e,e.finalKeyframe,n.parent.playbackSpeed)}function JC(n){n.isStopped||(n.parent.state==="idle"||n.options.onStop?.(),n.isStopped=!0,n.resolver?.cancel(),p1(n),tR(n.parent,n))}var Bf={},Sa=class extends nl{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,i,r){let s=new ul(this,e,t,i,r);return this.tracks.push(s),this.numPending++,s}onTrackReady(e,t=e){Yy(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:i,totalDuration:r,options:s}=e;i>this.calculatedDuration&&(this.calculatedDuration=i);let o=r+(s.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){I0(this),this.options.autoplay===!1?D0(this):wa(this,!1,!0),ps(this,e=>hl(this,e))}pool(e,t,i){if(e.name==="transform"&&!i[0].pseudoElement&&(e.pooled=[t,i],ll(e)))return e.init();e.resolver=void 0;let r=eR(e,i),s;r&&Bi?.[0]===this&&Bi[1]===t&&Bi[2]===r?(Bi[4][e.name]=e.options.keyframes,s=Bi[3],Uf.set(s,(Uf.get(s)||1)+1),s.effect.setKeyframes(Bi[4]),ar(e.native=s,e)):(s=a1(e,t,i),r&&s.effect.setKeyframes&&(Bi||queueMicrotask(()=>Bi=void 0),Bi=[this,t,r,s,o1]));let{duration:o,iterations:a}=i[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),hl(this,s)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;P0(this,e);let{playbackSpeed:t,holdTime:i,totalDuration:r,tracks:s}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-r/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,c=i===null,l=this.state==="finished"&&c,u=this.state==="running"&&c,h=h1(this),f=this.numPending,d=0,p=!1;for(let g=0;g<s.length;g++){let m=s[g];if(m.isDone||m.isStopped||!m.isReady)continue;let{options:_}=m,y=_.delay||0,M=m.totalDuration,S=u1(this,m,o,h)-(a?y:-y),w=a?S<0:S>M,T=l?M:Math.max(S,0);if(p||(p=!0,this.currentTime=T),m.native||!l&&!this.isCancelling&&m.isAccelerated()){f++,d++;continue}if(w&&!l&&m.value.get?.()===_.keyframes[0]&&!m.plan.transition.onUpdate&&!m.value.passiveEffect){f++;continue}m.generator||ro(m);let x=v0(m,T,w),{value:v}=x,b=!w&&(a?m.calculatedDuration<1/0?T>=M:x.done:T<=0),E=l||u&&b;E&&_.type!==no&&(v=R0(m)),m.update(v),E?C0(m):f++}this.numOut&&(this.tracks=s.filter(g=>!g.isStopped),this.numOut=0),this.isOffloaded=f>0&&f===d,!f&&(u||l)&&this.finish()}finish(){ba(this,"finished"),d1(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||m1(this,e);this.isStopped=!0,L0(this),this.state!=="idle"&&(ba(this),zf(this,"onStop")),N0(this)}};function QC(n,e){return n.holdTime??Math.round((e-n.startTime)*n.playbackSpeed*1e4)/1e4}function zf(n,e){for(let t of n.tracks)t.isStopped||t.options[e]?.()}var Bi,o1,eR=({name:n,plan:e,options:{delay:t,times:i,keyframes:r}},[s,o])=>n!=="transform"&&n!=="opacity"||s.pseudoElement||o||i?"":[s.duration,s.easing,s.iterations,s.direction,t,r.length,e.base.allowFlatten]+"",Uf=new WeakMap;function a1(n,e,[t,i]){let{name:r,keyframes:s,times:o,delay:a}=n.options,c=o1={[r]:s};o&&(c.offset=o),i&&(c.easing=i);let l=_y(e,c,{...t,delay:a});return ar(n.native=l,n),l}function hl(n,e){if(n.isCancelled)return e.cancel();n.startTime!==null&&(n.state==="paused"?(e.pause(),e.currentTime=n.holdTime??0):(e.startTime=P0(n,Tt.now()),n.holdTime===null||(e.currentTime=n.holdTime)))}function P0(n,e){return n.startTime===n.pendingStartTime&&(n.startTime=jy(n.startTime,e)),n.pendingStartTime=void 0,n.startTime}function ps(n,e,t){for(let i of n.tracks){let{native:r}=i;r&&!i.isStopped&&(t||!i.isScrolling)&&e(r,i)}}function c1(n,e){let t=Tt.now(),{state:i,playbackSpeed:r}=n.parent,s=e(t);return n.value.setWithVelocity(i==="running"&&r?e(t-10):s,s,10),s}var l1=(n,e)=>n.sampleTime(n.at(e),!1,!0);function u1(n,{calculatedDuration:e,options:t},i,r=h1(n)){return r?i*(e+(t.delay||0))/r:i}function h1(n){return n.unfollow&&nn(n.iterationDuration)}function f1(n,e){let t=e.native,i=e.options.pseudoElement;e.native=void 0,ar(t,e,!1),Bi?.[3]===t&&(Bi=void 0);let r=(Uf.get(t)||1)-1,s=r>0;if(s&&Uf.set(t,r),s&&t.effect.setKeyframes(t.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&n.startTime!==null){let o=c1(e,a=>l1(e,a));i||g1(e,o)}i||s||t.cancel()}function d1(n){n.numDone<n.tracks.length-n.numOut||(n.startTime!==null&&(n.currentTime=n.playbackSpeed<0?0:n.totalDuration,ba(n,"finished")),n.isInterrupted||n.notifyFinished())}function I0(n){let{driver:e=Dy,startTime:t}=n.options;n.driver||(n.driver=e(r=>{n.tick(r),n.isOffloaded&&n.driver?.stop()})),zf(n,"onPlay");let i=n.driver.now();n.state==="finished"?(n.updateFinished(),n.startTime=i+(n.playbackSpeed<0?n.calculatedDuration:0)):n.holdTime!==null?n.startTime=i-n.holdTime/(n.playbackSpeed||1):n.startTime||(n.startTime=t??(n.pendingStartTime=i)),n.holdTime=null,n.state="running",n.driver.start()}function D0(n){n.state="paused",n.updateTime(Tt.now()),n.holdTime=n.currentTime}function wa(n,e,t){for(let i of n.tracks){let{group:r}=i;!i.composition||!i.isReady||i.isStopped||i.isDone||i.scrollTimeline||(t?s1(i):r&&!r.isJS&&r.schedule(!1,e))}}function p1(n){let{value:e}=n;e.animation===n&&(e.animation=void 0)}function L0(n){n.tracks.forEach(p1)}function N0(n){for(let e of n.tracks)e.group?.release(e)}function ba(n,e="idle"){n.state=e,n.driver?.stop(),n.driver=void 0,n.startTime=n.holdTime=null}function m1(n,e){if(e.pooled&&Ma(e),e.native)f1(n,e);else if(e.isAccelerated())e.sync();else{let t=Tt.now();e.isReady&&!e.isDone&&n.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(l1(e,t)))}}function tR(n,e){m1(n,e),e.group?.release(e),e.isReady||n.numPending--,e.isDone&&(e.isDone=!1,n.numDone--),n.isInterrupted=!0,n.numOut++,n.numOut===n.tracks.length&&ba(n)}function nR(){let n=this.tracks;if(ar(this),!n[0].options.pseudoElement){for(let e of n){let t=R0(e);e.update(t),g1(e,t)}this.cancel()}n.forEach(e=>e.isStopped||C0(e))}var g1=(n,e)=>{let t=n.value.owner.current;t&&Qs(t,n.name,e)};function ar(n,e,t=!0){let i=n.tracks||[];for(let r of e?[e]:i)r.pooled&&cl(r,!!e&&t);i=e?i.filter(r=>r!==e).concat(t?e:[]):[],n.tracks=i.length?i:void 0,n.onfinish=i.length?nR:null}var x1={};function kf(n,e){let t=Qm(n);return()=>x1[e]??t()}var _1=kf(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var ao=n=>n*180/Math.PI,F0=n=>{let e=ao(Math.atan2(n[1],n[0]));return O0(e)},iR={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:F0,rotateZ:F0,skewX:n=>ao(Math.atan(n[1])),skewY:n=>ao(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},O0=n=>(n=n%360,n<0&&(n+=360),n),v1=F0,y1=n=>Math.hypot(n[0],n[1]),M1=n=>Math.hypot(n[4],n[5]),rR={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:y1,scaleY:M1,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(y1(n)+M1(n))/2,rotateX:n=>O0(ao(Math.atan2(n[6],n[5]))),rotateY:n=>O0(ao(Math.atan2(-n[2],n[0]))),rotateZ:v1,rotate:v1,skewX:n=>ao(Math.atan(n[4])),skewY:n=>ao(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function Vf(n){return n.includes("scale")?1:0}function Gf(n,e){if(!n||n==="none")return Vf(e);let t=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return Vf(e);let i=(t[1]?rR:iR)[e],r=t[2].split(",").map(s=>parseFloat(s));return typeof i=="function"?i(r):r[i]}var U0=!1,B0,z0;function S1(n){U0=!0;try{n()}finally{U0=!1,B0=z0=void 0}}var b1=(n,e)=>((!U0||n!==B0)&&(B0=n,z0=getComputedStyle(n).transform||"none"),Gf(z0,e));var sR=new Set(["brightness","contrast","saturate","opacity"]);function oR(n){let[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;let[i]=t.match(Sf)||[];if(!i)return n;let r=t.replace(i,""),s=sR.has(e)?1:0;return i!==t&&(s*=100),e+"("+s+r+")"}var aR=/\b([a-z-]*)\(.*?\)/gu,w1=Object.assign({},xi,{getAnimatableNone:n=>{let e=n.match(aR);return e?e.map(oR).join(" "):n}});var T1=Object.assign({},xi,{getAnimatableNone:n=>{let e=xi.parse(n);return xi.createTransformer(n)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}});var A1,E1,k0;function Hf(n,e){return n===A1&&e===E1||(k0=(n==="filter"||n==="WebkitFilter"?w1:n==="mask"||n==="WebkitMask"?T1:xi).getAnimatableNone(e),A1=n,E1=e),k0}function Wf(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}var _i=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Wn=new Set([..._i,"pathRotation"]);var V0=n=>n===Mf||n===Le,cR=new Set(["x","y","z"]),lR=_i.filter(n=>!cR.has(n));function I1(n){let e=[];return lR.forEach(t=>{let i=n.getValue(t);if(i!==void 0){let r=i.get(),s=Vf(t);if(r===s)return;e.push([t,r]),i.set(s)}}),e}var D1=new Set(["bottom","right"]);function C1(n,e,t,i,r,s){let o=parseFloat(n);if(!isNaN(o))return o;let{min:a,max:c}=e()[t],l=c-a;return s==="border-box"?l:l-parseFloat(i)-parseFloat(r)}var R1=({transform:n})=>Gf(n,"x"),P1=({transform:n})=>Gf(n,"y"),Xf={width:({width:n,paddingLeft:e="0",paddingRight:t="0",boxSizing:i},r)=>C1(n,r,"x",e,t,i),height:({height:n,paddingTop:e="0",paddingBottom:t="0",boxSizing:i},r)=>C1(n,r,"y",e,t,i),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},e)=>{let{y:t}=e();return parseFloat(n)+(t.max-t.min)},right:({left:n},e)=>{let{x:t}=e();return parseFloat(n)+(t.max-t.min)},x:R1,y:P1,translateX:R1,translateY:P1};var co=new Set,G0=!1,H0=!1,W0=!1;function L1(){if(H0){let n=[],e=new Set,t=new Set;co.forEach(r=>{r.needsMeasurement&&(n.push(r),e.add(r.element),D1.has(r.name)&&t.add(r.element))});let i=new Map;t.forEach(r=>{let s=I1(r);s.length&&(i.set(r,s),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();let s=i.get(r);s&&s.forEach(([o,a])=>{r.getValue(o)?.set(a)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}H0=!1,G0=!1,co.forEach(n=>n.complete(W0)),co.clear()}function N1(){S1(()=>co.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(H0=!0)}))}function Aa(){W0=!0,N1(),L1(),W0=!1}function uR(n,e,t){if(typeof n=="string"){if(Yc(n)||Zc(n))return parseFloat(n);if(!xi.test(n)&&xi.test(t))return Hf(e,t)}return n??void 0}function hR(n,e,t,i){n.setCurrent(e),i&&t?.latestValues&&(t.latestValues[i]=e)}var Ta=class{constructor(e,t,i,r,s,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=i,this.motionValue=r,this.element=s,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(co.add(this),G0||(G0=!0,Zt.read(N1),Zt.resolveKeyframes(L1))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:i,motionValue:r}=this;if(e[0]===null){let s=r?.get(),o=e[e.length-1];if(s!==void 0)e[0]=s;else if(i&&t){let a=uR(i.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),r&&s===void 0){let a=e[0];e.some(c=>c!==null&&c!==a)?hR(r,a,i,t):r.set(a)}}Wf(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),co.delete(this)}cancel(){this.state==="scheduled"&&(co.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function fR(n,e){n.numPending&&Aa();let t=e.timeline&&_1(),i=!1;for(let r of n.tracks){let{options:s}=r;if(r.isStopped)continue;t&&r.schedule();let{native:o}=r;r.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(s.type="keyframes",s.ease="linear",s.duration=r.plan.base.duration,r.isReady&&ro(r))),o&&t&&(ar(o),r.isScrolling=!0,o.timeline=e.timeline,e.onAttach?.(o)),r.composition&&(t&&r.canAccelerate?r.scrollTimeline=e:r.observe(),r.group?.schedule(!0)),!r.isScrolling&&!r.scrollTimeline&&(i=!0)}return i&&n.follow(e),()=>n.unfollow?.()}var X0=()=>{Bf.attach=fR};var ms=(n,e)=>e&&typeof n=="number"?e.transform(n):n;var q0={test:n=>typeof n=="number",parse:parseFloat,transform:Math.round};var qf={rotate:Fi,pathRotation:Fi,rotateX:Fi,rotateY:Fi,rotateZ:Fi,scale:Qc,scaleX:Qc,scaleY:Qc,scaleZ:Qc,skew:Fi,skewX:Fi,skewY:Fi,distance:Le,translateX:Le,translateY:Le,translateZ:Le,x:Le,y:Le,z:Le,perspective:Le,transformPerspective:Le,opacity:Dr,originX:d0,originY:d0,originZ:Le};var cr=Object.assign({borderWidth:Le,borderTopWidth:Le,borderRightWidth:Le,borderBottomWidth:Le,borderLeftWidth:Le,borderRadius:Le,borderTopLeftRadius:Le,borderTopRightRadius:Le,borderBottomRightRadius:Le,borderBottomLeftRadius:Le,width:Le,maxWidth:Le,height:Le,maxHeight:Le,top:Le,right:Le,bottom:Le,left:Le,inset:Le,insetBlock:Le,insetBlockStart:Le,insetBlockEnd:Le,insetInline:Le,insetInlineStart:Le,insetInlineEnd:Le,padding:Le,paddingTop:Le,paddingRight:Le,paddingBottom:Le,paddingLeft:Le,paddingBlock:Le,paddingBlockStart:Le,paddingBlockEnd:Le,paddingInline:Le,paddingInlineStart:Le,paddingInlineEnd:Le,margin:Le,marginTop:Le,marginRight:Le,marginBottom:Le,marginLeft:Le,marginBlock:Le,marginBlockStart:Le,marginBlockEnd:Le,marginInline:Le,marginInlineStart:Le,marginInlineEnd:Le,fontSize:Le,backgroundPositionX:Le,backgroundPositionY:Le},qf,{zIndex:q0,fillOpacity:Dr,strokeOpacity:Dr,numOctaves:q0});var dR={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},F1={},jf=(n,e,t=ms(e,qf[n]))=>(F1[n]||(F1[n]=(dR[n]||n)+"("))+t+")",j0=(n,e)=>(typeof e=="number"?e:parseFloat(e))===(n.startsWith("scale")?1:0);function Yf(n,e,t,i=_i){let r="";for(let o=0;o<i.length;o++){let a=i[o],c=n[a];if(c===void 0)continue;let l=t&&(e[a]=ms(c,cr[a]));j0(a,c)||(r+=(r&&" ")+jf(a,c,l||void 0))}let s=n.pathRotation;return s&&(r+=(r&&" ")+jf("rotate",s)),t?t(e,r):r||"none"}var Nr=([n,e,t,i])=>`cubic-bezier(${n}, ${e}, ${t}, ${i})`;var fl={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Nr([0,.65,.55,1]),circOut:Nr([.55,0,1,.45]),backIn:Nr([.31,.01,.66,-.59]),backOut:Nr([.33,1.53,.69,.99])};var gs=new Set(["opacity","clipPath","filter","transform"]);var pR=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,O1=n=>n.some(e=>typeof e=="string"&&pR.test(e));var U1=({mixer:n,keyframes:e})=>n&&typeof e[0]!="number"&&e.some((t,i)=>i&&n(e[i-1],t));var mR=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Y0=()=>!Sn.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function Z0(n,e){let{onUpdate:t,transformTemplate:i}=n.motionValue.owner.getProps();return!t&&!n.hasOnUpdate&&(!e||!i)&&n.type!=="inertia"&&!U1(n)}function B1(n){let{motionValue:e,name:t,repeatDelay:i,repeatType:r,damping:s,keyframes:o}=n,a=!!(t&&gs.has(t));if(!a&&!(t&&mR.has(t)))return!1;let c=e?.owner?.current;return!(c instanceof HTMLElement)&&!(c instanceof SVGElement)?!1:Y0()&&(a||O1(o))&&!i&&r!=="mirror"&&s!==0&&Z0(n,t==="transform")}var Ea=kf(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var ng={},tg=50,$0=new Map,gR=(n,e,t)=>{n=Math.ceil(n);let i=$0.get(n);if(!i){let r=i=new Set;$0.set(n,i),setTimeout(()=>{$0.delete(n),r.forEach(s=>s())},n-e)}return i.add(t),()=>i.delete(t)},z1=16,xR=100,k1=new WeakMap,_R=(n,e)=>{let t=k1.get(n);return t?.[0]!==e&&k1.set(n,t=[e,eo(n,e+1,1)]),t[1]},vR=(n,e)=>{if(Ks(n))return Nr(n);let t=typeof n=="string"&&fl[n];return t&&t[0]!=="c"?t:_R(Ir(n),e)},V1=(n,e)=>n-e,G1=n=>n.motionValue.owner,H1=n=>ya.get(n),K0=({state:n})=>n==="idle"||n==="finished",zi=n=>!n.scrollTimeline&&(n.parent.holdTime!==null||!n.speed),J0=n=>n.startTime+((n.options.delay||0)+n.totalDuration)/n.speed,lo=(n,e)=>{let t=n.getValue(e);return t?t.get():n.latestValues?.[e]},Q0=n=>{let e="";for(let t in n)e+=jf(t,n[t])+" ";return e||"none"},yR={canAccelerate:MR,join:TR},W1=(n,e,t)=>(n!=="pathRotation"&&Wn.has(n)||t&&n!=="transform"&&gs.has(n))&&e.owner?.current instanceof HTMLElement&&Y0()&&Ea()?yR:void 0;function MR(n){let e=G1(n);return(lo(e,"transform")||"none")==="none"&&!lo(e,"pathRotation")&&!e.projection?.isProjecting()&&Z0(n,!0)}function SR(n,e){let{startTime:t,calculatedDuration:i,resolvedDuration:r,totalDuration:s,options:o}=n,{speed:a}=n,{keyframes:c,repeat:l,repeatType:u,repeatDelay:h,type:f,delay:d}=o,p=mi(2,tg,Math.ceil(i/10)),{ease:g,times:m}=o,_=m||io(c),y;if(!(r<1/0)||!a||u==="mirror"||e&&l||_.length!==c.length||_[0]||_[_.length-1]!==1||_.some((b,E)=>E&&b<=_[E-1]))return;if(f===Ai)g??(g="easeInOut"),y=_.slice(1).map((b,E)=>vR(Pr(g)?g[E]||"linear":g,p));else{let b=parseFloat(c[0]),E=parseFloat(c[1])-b;if(!(Math.abs(E)>0))return;_=[0,1],y=[eo(N=>(parseFloat(n.sampleTime(d+N*i,!0))-b)/E,p+1,1)]}let M=c,S=t+d/a,w=l?r:s,T=l+1,x=u==="reverse",v=()=>{_.unshift(0),M=[M[0],...M],y.unshift("linear")};if(e){if(d){let b=s/(d+s);_=_.map(E=>1-b+E*b),v()}S=w=0,T=a=1}else if(l&&h){let b=i/r,E=x?(1-b)/2:0;_=[..._.map(N=>E+N*b),1],M=[...M,M[M.length-1]],y.push("linear"),x&&(v(),S-=E*r/a),T-=1-b-E}return[S,w,T,l&&x?"alternate":"normal",a,_,M,y]}var Ca,bR=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),dl,eg=100,wR=n=>{dl||queueMicrotask(()=>{let e=dl;dl=void 0,e.forEach(t=>t())}),(dl||(dl=[])).push(n)};function TR(n){let e=G1(n.options),t=H1(e.current)||AR(e);return t.tracks.add(n),t}function AR(n){let e=n.current,t=new Set,i={},r=[],s=[],o=new Set,a=new Map,c,l=()=>De(!0),u=ne=>{clearTimeout(c),ne===void 0||(c=setTimeout(l,ne))},h,f,d,p=0,g=0,m=!1,_=!1,y,M=!1,S=!1,w=!1,T=!1,x=!1,v=-1/0,b=ne=>{for(let ue of t)if(ue.name===ne)return!0},E=()=>{let ne={},ue;for(let ee of _i){let he=lo(n,ee);he!==void 0&&(ue=ne[ee]=he)}o.forEach(ee=>{let he=lo(n,ee);he!==void 0&&Qs(e,ee,he)}),ue!==void 0&&Qs(e,"transform",Yf(ne,{}))},N=(ne=!0)=>{ne&&E(),clearTimeout(c),y?.(),h=void 0,f&&(f.onfinish=f.oncancel=null,f.cancel(),f=d=void 0,ce.isScrolling=!1,cl(ce,!1))},L=ne=>{let ue={};i={},s=[];for(let ee of t){let{name:he}=ee;ue[he]=ee,Wn.has(he)||(s.push(he),o.add(he),zi(ee)&&(i[he]=ee.sampleAt(ne)))}return r=_i.filter(ee=>{let he=ue[ee];if(he&&!zi(he))return!0;let Ge=i[ee]=he?he.sampleAt(ne):lo(n,ee);return Ge!==void 0&&!j0(ee,Ge)}),ue},D=()=>{let ne=r.length?{transform:[]}:{};for(let ue of s)ne[ue]=[];return ne},I=(ne,ue)=>{let ee=vy(e,ne,ue);return ee.oncancel=()=>f===ee&&J(),f||cl(ce,!0),f=ee},k=(ne,ue)=>{let ee={},he,Ge=!1,fe=[],Be=r.concat(s),We={};for(let ve of Be){let R=ne[ve];if(!R||zi(R))continue;let A=SR(R,ue);if(!A)return;ee[ve]=A;let{curve:G}=R.options;G&&!(We[G]?.[1]>=A[1])&&(We[G]=A)}for(let ve in ee){let R=ee[ve],A=We[ne[ve].options.curve];if(A&&(R[1]=A[1],R[7]=A[7]),he){if(R[2]!==he[2]||R[3]!==he[3]||R[4]!==he[4])return;Ge||(Ge=Math.abs(R[0]-he[0])>1||Math.abs(R[1]-he[1])>1)}he||(he=R)}if(!he)return null;let{0:Pe,1:Fe,2:Ne,3:tt,4:Xe}=he,je=Object.values(ee);if(Ge){if(Ne!==1||!(Xe>0))return;Pe=Math.min(...je.map(R=>R[0])),Fe=Math.max(...je.map(([R,A])=>(R-Pe)*Xe+A));let ve=Pe;for(let[R,A]of[...je].sort((G,le)=>G[0]-le[0])){if(R>ve+1)return;ve=Math.max(ve,R+A/Xe)}for(let R of je){let A=(R[0]-Pe)*Xe;R[5]=R[5].map(G=>(A+G*R[1])/Fe)}}for(let ve of je)for(let R of ve[5])fe.includes(R)||fe.push(R);if(fe.sort(V1),je.every(ve=>ve[5].length===fe.length)){let ve=[],R=D(),A=!0;for(let G=0;G<fe.length;G++){let le={},re;for(let _e of Be){let xe=ee[_e],ie=xe?xe[6][G]:i[_e];xe&&ie!==xe[6][G+1]&&(re&&re!==xe[7][G]&&(A=!1),re=xe[7][G]),R[_e]?R[_e].push(ie):le[_e]=ie}R.transform?.push(Q0(le)),G<fe.length-1&&ve.push(re||"linear")}if(A)return[Pe,Fe,Ne,tt,Xe,fe,R,ve]}let qe=Ne===1&&!ue,$e=ve=>Pe+ve*Fe/Xe,st=(ve,R)=>{let A=ve.length-1,G=ve.indexOf(R);return G>=0||R>ve[A]?G>=0?G:A:ve.findIndex(le=>le>R)-1},rt=(ve,R)=>R>=0&&R<ve.length-1&&ve[R]!==ve[R+1],U=fe.slice(1).map((ve,R)=>{let A="linear",G,le=!0;for(let re in ee){let{5:_e,6:xe,7:ie}=ee[re],oe=st(_e,fe[R]);if(!rt(xe,oe))continue;let me=ie[oe];((_e[oe]!==fe[R]||_e[oe+1]!==ve)&&(ue||me!=="linear")||G&&G!==me)&&(le=!1),A=G=me}if(le)return A}),at=0;if(U.forEach((ve,R)=>ve===void 0&&(at+=fe[R+1]-fe[R])),at&&!qe)return;let ct=Math.max(2*z1*Xe/Fe,2*at/tg),mt=[],ye=[],Et=D(),ke=(ve,R,A)=>{let G={};for(let le of Be){let re=i[le];if(ee[le]){let{5:_e,6:xe}=ee[le],ie=st(_e,fe[R]);if(re=xe[Math.max(ie,0)],rt(xe,ie)&&(A||_e[ie]!==ve)){let oe=re;if(re=ne[le].sampleAt($e(ve)),typeof re!=typeof oe)return!0}}Et[le]?Et[le].push(re):G[le]=re}Et.transform?.push(Q0(G)),mt.push(ve)};for(let ve=0;ve<fe.length;ve++){if(ke(fe[ve],ve))return;if(ve<U.length){let R=U[ve];if(R===void 0){for(let A=fe[ve]+ct;A<fe[ve+1]-ct/2;A+=ct)if(ye.push("linear"),ke(A,ve,!0))return}ye.push(R||"linear")}}return M=Ge,[Pe,Fe,Ne,tt,Xe,mt,Et,ye]},Z=(ne,ue)=>{let ee=[ue,r+"",s+""];for(let fe of r.concat(s)){let Be=ne[fe];if(Be&&!zi(Be)){let{delay:We,velocity:Pe,times:Fe,keyframes:Ne}=Be.options;ee.push(Be.plan,Be.startTime,Be.speed,We,Pe,Fe+"",Ne.length,...Ne)}else ee.push(i[fe])}let he;if(Ca&&bR(Ca[0],ee))[,he,M]=Ca;else{if(he=k(ne),!he)return he;Ca||Zt.postRender(()=>Ca=void 0),Ca=[ee,he,M]}let Ge=[...he];return Ge[6]={...he[6]},Ge},O=(ne,ue)=>{let ee=1/0,he=[],Ge=[];for(let Fe of t){if(Fe.speed<0)return;zi(Fe)||(Ge.push(Fe),ee=Math.min(ee,J0(Fe)))}if(!(ee<1/0))return;let fe=ee-ue,Be=Math.max(z1,fe/tg);for(let Fe=ue;Fe<ee;Fe+=Be)he.push(Fe);he.push(ee);for(let Fe of Ge){let{startTime:Ne,speed:tt,resolvedDuration:Xe,options:je}=Fe,{delay:qe,repeat:$e,repeatType:st}=je;if(!$e||st!=="loop")continue;let rt=Ne+qe/tt,U=Xe/tt;for(let at=rt+U*Math.ceil((ue-rt)/U);at<ee;at+=U)at>ue&&he.push(at,at+.01)}he.sort(V1);let We=(Fe,Ne)=>{let tt=ne[Fe];return tt&&!zi(tt)?tt.sampleAt(Ne):i[Fe]},Pe=D();for(let Fe of he){let Ne={};for(let tt of r)Ne[tt]=We(tt,Fe);Pe.transform?.push(Q0(Ne));for(let tt of s)Pe[tt].push(We(tt,Fe))}return[ue,fe,1,"normal",1,he.map(Fe=>(Fe-ue)/fe),Pe]},Y=ne=>{w=!1,a.clear();for(let $e of t)a.set($e,[$e.at(ne),$e.speed,zi($e)]);let ue=L(ne);M=!1;let ee=Z(ue,ne);if(ee===void 0&&(ee=O(ue,ne)),N(!1),ee===null)return E(),!0;if(!ee)return;let[he,Ge,fe,Be,We,Pe,Fe,Ne]=ee,tt=0;if(fe===1&&We>0){let $e=Object.values(Fe),st=at=>$e.map(ct=>ct[at])+"",rt=0,U=Pe.length-1;for(;rt<U&&st(rt+1)===st(rt);)rt++;for(;U>rt&&st(U-1)===st(U);)U--;if(rt<U){let at=Pe[rt],ct=Pe[U]-at;he+=at*Ge/We,tt=(1-Pe[U])*Ge,Ge*=ct,Pe=Pe.slice(rt,U+1).map(ye=>(ye-at)/ct);for(let ye in Fe)Fe[ye]=Fe[ye].slice(rt,U+1);Ne&&(Ne=Ne.slice(rt,U));let mt=Math.floor((he-eg)/eg)*eg-ne;if(mt>0)return t.forEach(ye=>ye.sync()),u(h=mt),!0}}let Xe=null,je=!1;for(let $e in Fe){let st=Fe[$e];st.some(rt=>rt!==st[0])?(Xe||(Xe={}))[$e]=st:je=!0}je&&E(),Xe&&Pe.length>2&&(Xe.offset=Pe,Ne?.some($e=>$e!=="linear")&&(Xe.easing=Ne)),p=he-ne,g=Ge*fe+tt;let qe=I(Xe,{duration:Ge,iterations:fe,direction:Be,endDelay:tt,easing:Pe.length>2?"linear":Ne?.[0]||"linear",fill:"both"});return We!==1&&(qe.playbackRate=We),qe.startTime=Tt.now()+p,fe<1/0&&(qe.onfinish=l),!0},j=ne=>{a.clear();let ue=k(L(Tt.now()),!0);if(N(!1),!ue)return ue===null?E():J(!0);let ee=ue[6];ee.offset=ue[5],ee.easing=ue[7];let he=I(ee,{duration:1e3,fill:"both"});he.timeline=ne.timeline,ne.onAttach?ne.onAttach(he):he.play(),d=he,ce.isScrolling=!0,Ma(ce)},ae=()=>t.size?!1:(T=!0,Ma(ce),H1(e)===ce&&ya.delete(e),ce.isJS||N(),!0),pe=()=>{let ne=Tt.now();if(ce.isJS||(ce.isFinishing=!0,t.forEach(fe=>{if(fe.state!=="running"||fe.scrollTimeline)return;let{speed:Be}=fe;(Be>0?J0(fe)<=ne+1:Be<0&&fe.at(ne)<=1)&&(fe.complete(),i[fe.name]=lo(n,fe.name),a.has(fe)||(m=!0))}),ce.isFinishing=!1),_=!1,T||(t.forEach(fe=>K0(fe)&&t.delete(fe)),ae()))return;let ue=!1;for(let fe of t){let{scrollTimeline:Be}=fe;if(!fe.canAccelerate||ue!==!1&&Be!==ue)return J(!0);ue=Be}if(!ue&&ll(ce))return J(!0);ce.isJS&&(ce.isJS=!1,m=!0);let ee=m,he=x,Ge=S&&f;if(m=x=S=!1,ue)return j(ue);if(w||(w=!!Ge),!Ge&&(ee||w||!ng.retime?.(t,a,f,h,p,g,u,ne,he))){if(he){if(ne-v<xR)return J();v=ne}if(!Y(ne))return J(!0)}else if(h!==void 0&&!he)return;Me(ne),t.forEach(fe=>zi(fe)&&fe.sync())},Me=ne=>{if(y?.(),!f||!M)return;let ue=1/0,ee=0;for(let he of t){if(zi(he)||he.speed<=0)continue;let Ge=J0(he);Ge>ne+1&&(ue=Math.min(ue,Ge)),ee=Math.max(ee,Ge)}ue<ee-1&&(y=gR(ue,ne,()=>{let he=_;De(!1),S=!he}))},De=(ne,ue)=>{T||(S=!1,m||(m=ne),x||(x=!!ue),_||(_=!0,bn.isProcessing?Zt.render(pe,!1,!0):wR(pe)))},J=ne=>{if(!(ce.isJS||T))return t.forEach(ue=>{ue.isAccelerated()&&ue.sync(),ne||(ue.canAccelerate=!1)}),ce.isJS=!0,a.clear(),N(),t.forEach(ue=>K0(ue)||ue.parent.js?.start()),t.forEach(ue=>ue.scrollTimeline&&ue.observe()),!0},ce={tracks:t,isJS:!1,isFinishing:!1,schedule:De,demote:J,scrollTime(ne){let ue=!ce.isJS&&d?.effect?.getComputedTiming().progress;return typeof ue=="number"?ue*ne.iterationDuration*1e3:void 0},release(ne){K0(ne)&&t.delete(ne),ae()||De(!0)},check(){if(!ce.isJS){for(let ne in i)if(lo(n,ne)!==i[ne]&&!b(ne))return De(!0,!0)}}};return ya.set(e,ce),ce}var X1=(n,e,t,i,r,s,o,a,c)=>{let l,u=0,h;for(let d of n){h=d;let p=e.get(d);if(!p)return!1;let[g,m,_]=p,y=d.at(a),M=zi(d);if(_){if(M&&(y===g||!t))continue;return!1}let S=(y-g)/m,w=M?0:d.speed/m;if(l===void 0)l=S,u=w;else if(Math.abs(S-l)>1||w!==u)return!1}if(i!==void 0){if(l===void 0||c&&u)return!1;if(o(),u<0)o(h.at(a)/-h.speed+16);else if(u){let d=(i-l)/u;if(d<1)return!1;o(d)}return!0}if(l===void 0||!t)return!0;let f=l-r;return f<0&&(c||r<=0)||f>=s?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-f)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-f/u):(t.startTime=null,t.currentTime=f),!0)};function Z1(n){for(let e of n.tracks)e.isDone&&(e.isDone=!1,n.numDone--,e.updateFinished())}function q1(n,e,t){Z1(n),n.state==="finished"&&n.updateFinished(),n.currentTime=e;let{driver:i,playbackSpeed:r}=n;i?(n.startTime===null||n.holdTime!==null||!r?n.holdTime=e:n.startTime=i.now()-e/r,i.start(!1)):(n.startTime=0,n.state="paused",n.holdTime=e,n.tick(e)),ps(n,(s,o)=>{ar(s,o),s.currentTime=e,n.holdTime===null&&s.play()}),t&&wa(n,!0)}var ER={get duration(){return this.numPending&&Aa(),gi(this.calculatedDuration)},get iterationDuration(){this.numPending&&Aa();let n=0;for(let{calculatedDuration:e,options:t}of this.tracks)n=Math.max(n,e+(t.delay||0));return gi(n)},play(){this.isStopped||(this.state==="finished"&&Z1(this),this.isCancelled=!1,I0(this),ps(this,(n,e)=>{ar(n,e),n.play()}),wa(this,!1,!0))},pause(){D0(this),ps(this,n=>hl(this,n)),wa(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),ps(this,n=>n.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),ba(this),zf(this,"onCancel"),L0(this),this.isCancelling=!1,ps(this,n=>{ar(n),n.cancel()},!0),N0(this)},get time(){return this.isOffloaded&&this.tick(Tt.now()),gi(this.currentTime)},set time(n){q1(this,nn(n),!0)},get speed(){return this.playbackSpeed},set speed(n){let e=this.playbackSpeed!==n&&this.driver;e&&this.updateTime(Tt.now()),this.playbackSpeed=n,e&&q1(this,this.currentTime),ps(this,t=>t.playbackRate=n),wa(this)},attachTimeline(n){return Bf.attach(this,n)},follow(n){this.unfollow||(this.unfollow=(this.driver?.stop(),n.observe(this)))}},CR={observe(){let n=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,n&&this.parent.follow(n)},get duration(){return this.isReady||Aa(),gi(this.calculatedDuration)},get iterationDuration(){return this.duration+gi(this.options.delay||0)},get time(){return this.parent.time},set time(n){this.parent.time=n},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(n){return this.parent.attachTimeline(n)}},j1=(n,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let i in t)t[i].enumerable=!1;Object.defineProperties(n,t)},Y1,uo=()=>{Y1||(Y1=!0,j1(Sa.prototype,ER),j1(ul.prototype,CR),ng.retime=X1)};function ig(n,e){if(n)return typeof n=="function"?Ea()?eo(n,e):"ease-out":Ks(n)?Nr(n):Array.isArray(n)?n.map(t=>ig(t,e)||fl.easeOut):fl[n]}function ho(n){return typeof n=="function"&&"applyToOptions"in n}var $1=30,K1=n=>!isNaN(parseFloat(n)),J1={current:void 0},Zf=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Tt.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=K1(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var i;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((i=this.events||(this.events={}))[e]||(i[e]=new ha)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let r=(t=this.events||(this.events={})).change||(t.change=new ha);this.changeSubscriber&&(r.add(this.changeSubscriber),this.changeSubscriber=void 0),r.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){Zt.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,i){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,t=!0){t&&(this.updatedAt=Tt.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=Tt.now(),i=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=K1(e)),e!==i&&(this.dirty(),this.dependents))for(let r of this.dependents)r.dirty()}get(){J1.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=Tt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>$1)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,$1),{current:i,prevFrameValue:r}=this;return e0(typeof i=="number"&&typeof r=="number"?i-r:parseFloat(i)-parseFloat(r),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let i=!1,r;r=e(()=>{i=!0,this.events?.animationComplete?.notify(),this.animation===r&&(this.animation=void 0),t?.()}),i||(this.animation=r),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Fr(n,e){return new Zf(n,e)}var rg=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(xi.test(n)||n==="0")&&!n.startsWith("url("));function RR(n){let e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function Q1(n,e,t,i){let r=n[0];if(r===null)return!1;if(e==="display"||e==="visibility")return!0;let s=n[n.length-1],o=rg(r,e),a=rg(s,e);return!o||!a?!1:RR(n)||(t==="spring"||ho(t))&&i}var PR={type:"spring",stiffness:500,damping:25,restSpeed:10},IR=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),DR={type:"keyframes",duration:.8},LR={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},eM=(n,{keyframes:e})=>e.length>2?DR:Wn.has(n)?n.startsWith("scale")?IR(e[1]):PR:LR;function tM(n,e){if(n?.inherit&&e){let{inherit:t,...i}=n;return{...e,...i}}return n}function nM(n,e){let t=n?.[e]??n?.default??n;return t!==n?tM(t,n):t}var NR=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function iM(n){for(let e in n)if(!NR.has(e))return!0;return!1}function sg(n){n.duration=0,n.type="keyframes"}function rM(n){n.autoplay??(n.autoplay=!0),n.delay??(n.delay=0),n.type??(n.type="keyframes"),n.repeat??(n.repeat=0),n.repeatDelay??(n.repeatDelay=0),n.repeatType??(n.repeatType="loop")}function FR(n,e){if(n===e)return!0;let t=0;for(let i in n){if(i!=="delay"&&i!=="times"&&!OR(n[i],e[i]))return!1;t++}for(let i in e)t--;return t===0}var OR=(n,e)=>n===e||Array.isArray(n)&&Array.isArray(e)&&n.length===e.length&&n.every((t,i)=>t===e[i]);function UR(n,e,t,i){let r={ease:"easeOut",...e,name:n,element:i,hasOnUpdate:!!e.onUpdate};r.onUpdate=r.onComplete=r.velocity=void 0,iM(e)||Object.assign(r,eM(n,{keyframes:t})),r.duration&&(r.duration=nn(r.duration)),r.repeatDelay&&(r.repeatDelay=nn(r.repeatDelay));let s=r.type===!1||r.duration===0&&!r.repeatDelay,o=!!(Sn.instantAnimations||Sn.skipAnimations||i?.shouldSkipAnimations||e.skipAnimations);return(s||o)&&sg(r),r.allowFlatten=!e.type&&!e.ease,rM(r),{transition:e,base:r,isInstant:s,isSkipped:o,isLong:t.length>2,target:t[1]}}function BR(n){if(!("ease"in n)){let{ease:e}=n.base;n.ease=Pr(e)?e:Ir(e)}return n.ease}function zR(n,e,t,i,r){let s=n.plans||(n.plans={}),o=s[e];return(!o||!FR(o.transition,t)||o.isLong!==i.length>2||o.target!==i[1]&&(o.target===0||i[1]===0)||o.base.element?.shouldSkipAnimations!==r?.shouldSkipAnimations)&&(o=s[e]=UR(e,t,i,r)),o}function sM(n,e){let{type:t,repeat:i=0,repeatType:r,pseudoElement:s}=n,{duration:o=300}=n;if(ho(t))Ea()&&({duration:o,ease:e}=t.applyToOptions({...n}));else if(t!==Ai)return!1;let a=ig(e==="anticipate"||e==="backInOut"||e==="circInOut"?Ir(e):e,o),c=Array.isArray(a);return[{duration:o,easing:c?"linear":a,fill:"both",iterations:i+1,direction:r==="reverse"?"alternate":"normal",pseudoElement:s},c?a:void 0]}function kR(n,e){let t=[...n];if(t[0]===null){let i=e.get();t[0]=i??t[t.length-1],i===void 0&&e.set(t[0])}return Wf(t),t}function VR(n,e){let{keyframes:t}=n,i=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,r=[n.stiffness,n.damping,n.mass,n.duration,n.bounce,n.visualDuration,n.restDelta,n.restSpeed]+"",s=r+i;if(!e[s]){let o=to(n,i,sr);e[s]={ease:o.ease,duration:nn(o.duration),type:Ai,curve:r}}Object.assign(n,e[s])}function GR(n,e,t,i,r){let{options:s}=n,o=(c,l)=>{let{name:u,type:h,velocity:f,delay:d}=s,p=Q1(c,u,h,f);if(p||((Sn.instantAnimations||!d)&&n.update(da(c,s,l)),c[0]=c[c.length-1],sg(s),s.repeat=0),s.finalKeyframe=l,s.keyframes=c,r&&p&&VR(s,r),p&&!n.composition&&B1(s)){Cf(s,Ai);let{plan:g}=n,m=s.type===Ai?g.waapi??(g.waapi=sM(s,g.base.ease)):sM(s,g.base.ease);if(n.isStopped||e.isStopped)return;if(m)try{return e.pool(n,t.owner.current,m)}catch{}}n.init()},a=i&&(i.KeyframeResolver||Ta);if(a){let c=new a(s.keyframes,o,s.name,t,i);n.resolver=c,c.scheduleResolve()}else o(kR(s.keyframes,t))}var $f=(n,e,t,i,r={},s,o,a,c)=>l=>{let u=n||{},h=nM(r,e)||{},f=Array.isArray(i)?i:[null,i],d=zR(u,e,h,f,o),{base:p}=d,g=d.isSkipped?0:-((r.elapsed||0)-nn(h.delay||r.delay||0));if(p.from!==void 0&&(f[0]=p.from),(d.isSkipped||d.isInstant&&!g)&&!c&&t.get()!==void 0){let b=da(f,h);if(b!==void 0){Zt.update(()=>{t.set(b),h.onUpdate?.(b),l(),h.onComplete?.()});return}}let m="velocity"in h?h.velocity:t.getVelocity(),_=s?.(e,t,a),y=u.animation||(u.animation=new Sa(p.driver)),M=y.options;p.autoplay===!1&&(M.autoplay=!1),M.startTime??(M.startTime=p.startTime);let S=c||p.isSync?void 0:o,w={...p,element:S,ease:_?p.ease:BR(d),keyframes:f,times:h.times,delay:g,velocity:m,motionValue:t},{type:T}=w,x=_&&(T==="spring"||T===sr)&&!m&&(u.springs||(u.springs={})),v=y.add(w,t,d,l);return v.composition=_,GR(v,y,t,S,x),n||y.start(),v};var HR=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function WR(n){let e=HR.exec(n);if(!e)return[,];let[,t,i,r]=e;return[`--${t??i}`,r]}function og(n,e,t=1){let[i,r]=WR(n);if(!i)return;let s=window.getComputedStyle(e).getPropertyValue(i);if(s){let o=s.trim();return Yc(o)?parseFloat(o):o}return ma(r)?og(r,e,t+1):r}var Kf=new Set(["width","height","top","left","right","bottom",..._i]);var fo=n=>!!(n&&n.getVelocity);var oM={test:n=>n==="auto",parse:n=>n};var aM=n=>e=>e.test(n);var XR=[Mf,Le,fs,Fi,Fy,Ny,oM],ag=n=>XR.find(aM(n));function cM(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||Zc(n):!0}var qR=new Set(["auto","none","0"]);function lM(n,e,t){let i=0,r;for(;i<n.length&&!r;){let s=n[i];typeof s=="string"&&!qR.has(s)&&p0(s)&&(r=n[i]),i++}if(r&&t)for(let s of e)n[s]!==r&&(n[s]=Hf(t,r))}var Jf=class extends Ta{constructor(e,t,i,r,s){super(e,t,i,r,s,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:i}=this,r=e[0]??i?.get();if(!t?.current||r===void 0)return!1;for(let s=0;s<e.length;s++)if(yf(s?e[s]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:i}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let h=e[u];if(typeof h=="string"&&(h=h.trim(),ma(h))){let f=og(h,t.current);f!==void 0&&(e[u]=f),u===e.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!Kf.has(i)||e.length!==2)return;let[r,s]=e;if(typeof r=="number"&&typeof s=="number")return;let o=ag(r),a=ag(s),c=yf(r),l=yf(s);if(c!==l&&Xf[i]){this.needsMeasurement=!0;return}if(o!==a)if(V0(o)&&V0(a))for(let u=0;u<e.length;u++){let h=e[u];typeof h=="string"&&(e[u]=parseFloat(h))}else Xf[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,i=[];for(let r=0;r<e.length;r++)(e[r]===null||cM(e[r]))&&i.push(r);i.length&&lM(e,i,t)}measure(){let{element:e,name:t}=this;return Xf[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:i}=this;if(!e?.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&this.motionValue?.jump(r,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let i=t.length-1,r=t[i];t[i]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}};function cg(n,e){let t=n[n.length-1];for(let i=1;i<=e;i++){let r=Zs(0,e,i);n.push(Ui(t,1,r))}}var lg=[];function ug(n){Qf(n),lg.unshift(n)}function Qf(n){Cr(lg,n)}function hg(n){return lg.find(e=>e.test(n))}function ed(n,e,t={},i,r){uo();let s=[],{velocity:o,path:a}=t,c=r||{},l=t.reduceMotion??i?.shouldReduceMotion;a?.animateValues&&i&&(e={...e},a.animateValues(n,e,t,0,s));let u=!1,h=i?.current instanceof HTMLElement;if(h)for(let d in e)u||(u=Wn.has(d));for(let d in e){if(d==="transition"||d==="transitionEnd")continue;let p=e[d];if(p===void 0)continue;let g=n(d),m=g.get();if(m!==void 0&&!g.isAnimating()&&!Array.isArray(p)&&p===m&&!o){Zt.update(()=>g.set(p));continue}g.run($f(c,d,g,p,l&&Kf.has(d)?{type:!1}:t,W1,i,u)),g.animation&&s.push(g.animation),h&&!(Wn.has(d)||gs.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&E0(i.current,g)}r||c.animation?.start();let{transitionEnd:f}=e;if(f){let d=()=>Zt.update(()=>{for(let p in f)n(p).set(f[p])});s.length?Promise.all(s).then(d):d()}return s}function uM(n,e,t,i,r){return ed(s=>{let o=n.getValue(s);if(!o){let a=e[s],c=jR(a)??n.readValue(s,a);o=n.getValue(s,c)}return o},e,t,i,r)}var fg=(n,e,t,i,r,s)=>uM(n.node(e),t,i,r,s);function jR(n){let e=Array.isArray(n)?n[0]:void 0;return e===null?void 0:e}var Ra=new WeakMap;function td(n){return Ys(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function pl(n){return Ys(n)&&"ownerSVGElement"in n}var Xn={};function dg(n){return Xn.current?.add(n),n}var pg=n=>Xn.current?Xn.current.bind(n):n;function ml(n,e,t){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=e?e.current:Xn.current?.root||document,r=t?.[n]??i.querySelectorAll(n);return r?Array.from(r):[]}return Array.from(n).filter(i=>i!=null)}var hM=()=>({min:0,max:0}),fM=()=>({x:hM(),y:hM()});var YR={},dM=new Map;function ZR(n){let e=dM.get(n);if(!e){let t={nodes:[],flush:()=>{let{nodes:i}=t;t.nodes=[];for(let r=0;r<i.length;r++)i[r].flush();t.nodes.length&&n(t.flush)}};dM.set(n,e=t)}return e}var nd=class{constructor(e=Zt.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=ZR(e)}set(e,t,i){this.unbind(e);let{latestValues:r,isSync:s,onChange:o}=this,a={render:i,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let c=t.get();c!==void 0&&(r[e]=c,i&&!this.isSilent&&this.schedule(i)),t.addChangeSubscriber(a.onChange=l=>{s&&bn.isProcessing?i?.(l):(r[e]=l,o?.call(this,e),i&&this.schedule(i))})}else i&&this.schedule(i);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:i}=t;if(this.stop(t),i)if(i.shared)this.schedule(i);else{let{pending:r}=this;for(let s=0;s<this.numPending;s++)r[s]===i&&(r[s]=r[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:i}){t&&e.removeChangeSubscriber(t),i?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let i=t.get();i!==void 0&&(this.latestValues[e]=i)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let i=this.values.get(e);return!i&&t!==void 0&&(i=Fr(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,i)),i}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:i}=this;for(let r=0;r<i;r++)if(t[r]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let i=0;i<t;i++)e[i]()}queueAll(e){let{bindings:t,latestValues:i}=this;for(let r in t){let s=t[r]?.render;s&&i[r]!==void 0&&(!e||e(r))&&this.queue(s)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return fM()}getProps(){return YR}};function Pa(n,{step:e,sync:t,nodes:i,...r}={}){let s=new WeakMap,o=l=>{let u=i?.get(l);return u?.bind===n?u:s.get(l)},a=l=>{let u=o(l);return u||(u=new nd(e,t),u.current=l,u.bind=n,u.read=r.read,(i&&!i.has(l)?i:s).set(l,u)),u};return Object.assign((l,u)=>{let h=a(l),f=[];for(let d in u)f.push(n(l,h,d,u[d]));return()=>{for(let d of f)d()}},r,{get:(l,u)=>o(l)?.getValue(u),flush:l=>o(l)?.flush(),state:o,node:a})}var rd=(n,e,t)=>{let i=n.shared||(n.shared={});return i[e]||(i[e]=Object.assign(t(),{shared:!0}))},$R=/^(c[xy]|r[xy]?)$/,id=(n,e)=>ms(n.latestValues[e],cr[e]||($R.test(e)?Le:void 0)),KR={},JR=(n,e,t)=>{let i=rd(e,"transform",()=>{let o=[],a=f=>e.values?.get(f)?.isAnimating(),c=e.scheduleRender?void 0:o,{style:l}=n,u=n.ownerSVGElement!==void 0&&n.tagName!=="svg",h=()=>{ya.get(n)?.check();let{latestValues:f}=e;if(f.transform)return;let{transformTemplate:d}=e.getProps(),p=Yf(f,d?{}:KR,d,c),g=p==="none"&&l.transform&&l.transform!=="none"&&o.some(a);l.transform=g?"translateX(0px)":p,g&&e.schedule?.(h),u&&(l.transformOrigin||(l.transformOrigin="50% 50%"),l.transformBox||(l.transformBox=f.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(h,{keys:o})}),{keys:r}=i,s=t?_i.indexOf(t):-1;if(s>=0&&!r.includes(t)){let o=r.length;for(;o&&_i.indexOf(r[o-1])>s;)o--;r.splice(o,0,t)}return i},mg=(n,e,t)=>Wn.has(t)?JR(n,e,t):t.startsWith("origin")?rd(e,"origin",()=>()=>{n.style.transformOrigin=`${id(e,"originX")??"50%"} ${id(e,"originY")??"50%"} ${id(e,"originZ")??0}`}):QR(n,e,t),QR=(n,e,t)=>{let i=gs.has(t);return()=>{if(!i){let r=e.values?.get(t);r?.isAnimating()&&Rf.mark?.(n,r)}Qs(n,t,id(e,t))}},eP=(n,e,t,i)=>e.set(t,i,mg(n,e,t)),pM=n=>td(n)||pl(n),sd=(n,e)=>{if(Wn.has(e))return b1(n,e);let t=getComputedStyle(n),i=Js(e)?t.getPropertyValue(e):t[e];return typeof i=="string"&&i.trim()||0},gg=Pa(eP,{nodes:Ra});function gl(n){return n.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var mM=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function tP(n,e){if(!(e in n))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),e)||Object.getOwnPropertyDescriptor(n,e);return t&&typeof t.set=="function"}var xg=(n,{latestValues:e},t,i=t)=>{let r=tP(n,i);!r&&(i.startsWith("data")||i.startsWith("aria"))&&(i=gl(i));let s=cr[t]||cr[i];return r?()=>{n[i]=ms(e[t],cr[t])}:()=>{let o=ms(e[t],s);o==null?n.removeAttribute(i):n.setAttribute(i,String(o))}};var nP=n=>Wn.has(n)||n.startsWith("origin")||Js(n),iP=(n,e,t)=>{let{latestValues:i}=e;return t.startsWith("path")&&!Wn.has(t)?t==="pathOffset"?()=>{n.setAttribute("pathLength","1"),n.setAttribute("stroke-dashoffset",`${-i.pathOffset}`)}:rd(e,"dash",()=>()=>{let{pathLength:r=1,pathSpacing:s}=i;n.setAttribute("pathLength","1"),n.setAttribute("stroke-dasharray",`${r} ${s??1-Number(r)}`)}):t.startsWith("attr")?xg(n,e,t,xM(t)):t==="d"?()=>{let r=i.d?.replace(/path\(|["')]/g,"");r===void 0?n.removeAttribute(t):n.setAttribute(t,r)}:(nP(t)||t in n.style&&!(t==="offset"&&n.tagName==="stop")?mg:xg)(n,e,t)},rP=(n,e,t,i)=>e.set(t,i,iP(n,e,t)),gM=(n,e)=>Wn.has(e)?cr[e]?.default||0:Js(e)||mM.includes(e)?sd(n,e)||n.getAttribute(gl(e))||0:(e=xM(e),n.getAttribute(gl(e))??n.getAttribute(e)??void 0),_g=Pa(rP,{nodes:Ra});function xM(n){return n.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function _M({top:n,left:e,right:t,bottom:i}){return{x:{min:e,max:t},y:{min:n,max:i}}}function vM(n,e){if(!e)return n;let t=e({x:n.left,y:n.top}),i=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:i.y,right:i.x}}function yM(n,e){return _M(vM(n.getBoundingClientRect(),e))}var sP=()=>(Object.assign(gg,{test:pM,read:sd}),Object.assign(_g,{test:pl,read:gM}),[gg,_g]),oP=sP();function aP(){return yM(this.current)}function MM(n){let e=oP[pl(n)?1:0],t=Ra.get(n)||e.node(n);return t.KeyframeResolver||(t.KeyframeResolver=Jf,t.measureViewportBox=aP,t.read||(t.read=e.read)),t}function vg(n,e,t,i=MM(n),r){return Xn.current?.track(n),ed(s=>i.getValue(s,null),e,t,i,r)}var yg=Pa((n,e,t,i)=>e.set(t,i,(r=i.get())=>{n[t]=r}),{test:n=>Ys(n),read:(n,e)=>{let t=n[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0});var od=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1;var SM={x:!1,y:!1};function ad(){return SM.x||SM.y}function bM(n,e){let t=ml(n),i=new AbortController,r={passive:!0,...e,signal:i.signal},s=dg(()=>i.abort());return[t,r,s]}var Mg=(n,e)=>e?n===e?!0:Mg(n,e.parentElement):!1;var cP=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function wM(n){return cP.has(n.tagName)||n.isContentEditable===!0}var xl=new WeakSet;function TM(n){return e=>{e.key==="Enter"&&n(e)}}function Sg(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}var AM=(n,e)=>{let t=!1,i=TM(()=>{t||xl.has(n)||(t=!0,Sg(n,"down"))}),r=TM(()=>{t&&(t=!1,Sg(n,"up"))});n.addEventListener("keydown",i,e),n.addEventListener("keyup",r,e),n.addEventListener("blur",()=>{n.removeEventListener("keydown",i),n.removeEventListener("keyup",r),t&&Sg(n,"cancel")},{...e,once:!0})};function lP(n){return od(n)&&!ad()}var EM=new WeakSet,uP=100,hP=8,CM=(n,e,t)=>Math.hypot(n.clientX-e.clientX,n.clientY-e.clientY)>t,RM=n=>n.preventDefault();function bg(n,e,t={}){e=pg(e);let[i,r,s]=bM(n,t),o=new WeakMap,a=c=>{let l=c.currentTarget;if(!lP(c)||EM.has(c))return;t.stopPropagation&&EM.add(c);let{count:u=1,countTimeout:h=.3,hold:f=0,repeat:d}=t,p=Tt.now(),g=nn(f),m=nn(h),_=o.get(l);_?.expire(CM(_.event,c,uP))?_=void 0:_&&(us(_.expire),o.delete(l));let y=_?_.count+1:1,M=y>=u,S=M&&(f||d),w=!f,T=0,x;if(xl.add(l),_)x=_.handlers;else{let Y=e(l,c);x=typeof Y=="function"?{onComplete:Y}:Y||{}}M&&w&&x.onActive?.();let v=nn(d),b=g||v,E=p+b,N=!0,L=()=>{if(r.signal.aborted)return us(L);let Y=Math.min(1-(E-Tt.now())/b,1);N&&Y<1&&(Y=0),N=!1,x.onHold?.(Y),!(Y<1)&&(w?x.onRepeat?.(++T):(w=!0,x.onActive?.()),d?(N=!0,E+=b=v):us(L))},D={...r,capture:!0},I=(Y,j)=>{if(od(Y))if(window.removeEventListener("pointerup",k,D),window.removeEventListener("pointercancel",Z,D),window.removeEventListener("pointermove",O,D),l.removeEventListener("contextmenu",RM),us(L),xl.delete(l),ad()&&(j=!1),j&&!M){let ae=Tt.now(),pe=Me=>{let De=r.signal.aborted;if(De||Me===!0||Tt.now()-ae>m)return us(pe),o.delete(l),De||x.onComplete?.(Y,{success:!1}),!0};o.set(l,{count:y,event:c,handlers:x,expire:pe}),Zt.update(pe,!0)}else x.onComplete?.(Y,{success:j&&w})},k=Y=>{I(Y,l===window||l===document||t.useGlobalTarget||Mg(l,Y.target))},Z=Y=>{I(Y,!1)},O=Y=>{od(Y)&&((d||!w)&&CM(c,Y,hP)||u>1&&ad())&&Z(Y)};window.addEventListener("pointerup",k,D),window.addEventListener("pointercancel",Z,D),(S||u>1)&&window.addEventListener("pointermove",O,D),S&&(Zt.update(L,!0),l.addEventListener("contextmenu",RM,{...r,passive:!1}))};return i.forEach(c=>{(t.useGlobalTarget?window:c).addEventListener("pointerdown",a,r),td(c)&&(c.addEventListener("focus",()=>AM(c,r),r),!wM(c)&&!c.hasAttribute("tabindex")&&(c.tabIndex=0))}),s}function _l(n,e,t){uo();let i=fo(n)?n:Fr(n);return i.run($f(void 0,"",i,e,t)),i.animation}function vl(n){return typeof n=="object"&&!Array.isArray(n)}function cd(n,e,t,i){return n==null?[]:typeof n=="string"&&vl(e)?ml(n,t,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(r=>r!=null):[n]}function PM(n,e,t){return n*(e+1)+t*e}function wg(n,e){if(e.has(n))return e.get(n);let[,t,i]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(i)):void 0}function IM(n,e,t,i){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,n+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):wg(e,i)??n}function fP(n,e,t){for(let i=0;i<n.length;i++){let r=n[i];r.at>e&&r.at<t&&(Cr(n,r),i--)}}function LM(n,e,t,i,r,s){let o=DM.get(n);if(o===void 0){o=-1/0;for(let{at:a}of n)a>o&&(o=a)}o>r&&fP(n,r,s);for(let a=0;a<e.length;a++){let c=Ui(r,s,i[a]);c>o&&(o=c),n.push({value:e[a],at:c,easing:Jc(t,a)})}DM.set(n,o)}var DM=new WeakMap;function NM(n,e,t=0){let i=e+1+e*t;for(let r=0;r<n.length;r++)n[r]=n[r]/i}function FM(n,e){return n.at===e.at?n.value===null?1:e.value===null?-1:0:n.at-e.at}var dP="easeInOut",pP=20;function BM(n,{defaultTransition:e={},...t}={},i,r,s){let o=e.duration||.3,a=new Map,c=new Map,l={},u=new Map,h=0,f=0,d=0,p=(_,y)=>{let M=y,S=w=>typeof w=="number"?y+w:IM(f,w,h,u);for(let w=0;w<_.length;w++){let T=_[w];if(typeof T=="string"){u.set(T,f);continue}else if(!Array.isArray(T)){let L=T.at===void 0?f:S(T.at);"sequence"in T?(h=f=L,f=p(T.sequence,L),h=L,M=Math.max(M,f)):u.set(T.name,L);continue}let[x,v,b={}]=T;b.at!==void 0&&(f=S(b.at));let E=0,N=(L,D,I,k=0,Z=0)=>{let O=mP(L),{delay:Y=0,times:j=io(O),type:ae=e.type||"keyframes",repeat:pe,repeatType:Me,repeatDelay:De=0,...J}=D,{ease:ce=e.ease||"easeOut",duration:ne}=D;I.mixer||(I.mixer=D.mixer);let ue=typeof Y=="function"?Y(k,Z):Y,ee=O.length,he=ho(ae)?ae:r?.[ae||"keyframes"];if(ee<=2&&he){let We=100;if(ee===2&&_P(O)){let Ne=O[1]-O[0];We=Math.abs(Ne)}let Pe={...e,...J};ne!==void 0&&(Pe.duration=nn(ne));let Fe=to(Pe,We,he);ce=Fe.ease,ne=Fe.duration}ne??(ne=o);let Ge=f+ue;j.length===1&&j[0]===0&&(j[1]=1);let fe=j.length-O.length;if(fe>0&&cg(j,fe),O.length===1&&O.unshift(null),pe&&typeof process<"u",pe&&pe<pP){let We=ne>0?De/ne:0;ne=PM(ne,pe,De);let Pe=[...O],Fe=[...j];ce=Array.isArray(ce)?[...ce]:[ce];let Ne=[...ce],tt=Me==="reverse"||Me==="mirror",Xe=Pe,je=Ne;tt&&(Xe=[...Pe].reverse(),Me==="reverse"&&(je=[...Ne].reverse().map(qe=>typeof qe=="function"?$s(qe):qe)));for(let qe=0;qe<pe;qe++){let $e=tt&&qe%2===0,st=$e?Xe:Pe,rt=$e?je:Ne,U=(qe+1)*(1+We);We>0&&(O.push(O[O.length-1]),j.push(U),ce.push("linear")),O.push(...st);for(let at=0;at<st.length;at++)j.push(Fe[at]+U),ce.push(at===0?"linear":Jc(rt,at-1))}NM(j,pe,We)}let Be=Ge+ne;LM(I,O,ce,j,Ge,Be),E=Math.max(ue+ne,E),d=Math.max(Be,d)};if(fo(x)){let L=OM(x,c);N(v,b,UM("default",L))}else{let L=cd(x,v,i,l),D=L.length;for(let I=0;I<D;I++){v=v,b=b;let k=L[I],Z=OM(k,c);for(let O in v)N(v[O],gP(b,O),UM(O,Z),I,D)}}h=f,f+=E,M=Math.max(M,f)}return M};p(n,0),s&&(s.duration=d,s.labels=u);let{type:g,...m}=e;return c.forEach((_,y)=>{for(let M in _){let S=_[M];S.sort(FM);let w=[],T=[],x=[];for(let b=0;b<S.length;b++){let{at:E,value:N,easing:L}=S[b];w.push(N),T.push(Zs(0,d,E)),x.push(L||"easeOut")}T[0]!==0&&(T.unshift(0),w.unshift(w[0]),x.unshift(dP)),T[T.length-1]!==1&&(T.push(1),w.push(null)),a.has(y)||a.set(y,{keyframes:{},transition:{}});let v=a.get(y);v.keyframes[M]=w,v.transition[M]={...m,duration:d,ease:x,times:T,mixer:S.mixer||e.mixer,...t}}}),a}function OM(n,e){return!e.has(n)&&e.set(n,{}),e.get(n)}function UM(n,e){return e[n]||(e[n]=[]),e[n]}function mP(n){return Array.isArray(n)?n:[n]}function gP(n,e){return n&&n[e]?{...n,...n[e]}:{...n}}var xP=n=>typeof n=="number",_P=n=>n.every(xP);function vP(n,e){return fo(n)||typeof n=="number"||typeof n=="string"&&!vl(e)}function ld(n,e,t,i,r){let s=[];if(vP(n,e))s.push(_l(n,vl(e)&&e.default||e,t&&(t.default||t)));else{if(n==null)return s;let o=cd(n,e,i),a=o.length,c=r||{};for(let l=0;l<a;l++){let u=o[l],h=typeof t?.delay=="function"?{...t,delay:t.delay(l,a)}:t;u instanceof Element?s.push(...vg(u,e,h,void 0,c)):s.push(...fg(hg(u)??yg,u,e,h,void 0,c))}r||c.animation?.start()}return s}function zM(n,e,t,i){let r=[],s=n.map(l=>{if(Array.isArray(l)&&typeof l[0]=="function"){let u=l[0],h=Fr(0);return h.on("change",u),l.length===1?[h,[0,1]]:l.length===2?[h,[0,1],l[1]]:[h,l[1],l[2]]}return l}),o=BM(s,e,t,{spring:sr},i),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,c={};return o.forEach(({keyframes:l,transition:u},h)=>{r.push(...ld(h,l,{...u,reduceMotion:a},void 0,c))}),c.animation?.start(),r}var kM=0;function Ia({repeat:n=0,repeatDelay:e=0,repeatType:t="loop",delay:i=0},r,s,o){let a=r+e,c=o===void 0;if(c){let l=Math.max(0,s-i);o=a&&l>0?Math.min(n,Math.ceil(l/a-1e-9)-1):0,s=Math.min(l-o*a,r)}return t!=="loop"&&o%2&&(s=r-s),[o,c?s:i+o*a+s]}function yP(n,e){let t=[...n],i=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[i]={...t[i],at:e},t}var VM=(n,e)=>e===void 0?n:{name:n,at:e};function GM(n){n.pause(),n.time=0,n.stop()}var yl=class n{constructor(e=[],t={},i){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Xn.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},uo(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(r=>this.add(r)),i?(this.isDirty=!1,this.isWrapped=!0,this.group=new ua(i),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof n&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+kM++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+kM++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(i=>{i.item===e&&(i.at=t)}),this.invalidate()}remove(e){return e instanceof n&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),i=this.iterationDuration,r=this.time,[s]=Ia(this.options,i,r),o=Ia(this.options,i,t,s)[1],a=Math.abs(this.speed);return this.speed=o<r?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return X0(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(GM(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,i=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(i=t.animations.length?t.time:0,GM(t)),this.isRebuilding=!1);let{defaultTransition:r,onComplete:s,onUpdate:o,onRepeat:a,onReverseComplete:c,autoplay:l,scope:u,...h}=this.options,f={};u?.reduceMotion!==void 0&&(f.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(f.skipAnimations=u.skipAnimations),Object.assign(f,h);let d=new Map,p={},g=Xn.current;Xn.current=this.motionScope;let m;try{m=zM(this.toSequence(d),{defaultTransition:r,...f},u,p)}finally{Xn.current=g}let _=p.labels,y=f.duration??p.duration,M=p.duration?y/p.duration:1;if(_.forEach((E,N)=>_.set(N,E*M)),this.markers=[],d.forEach((E,N)=>{E.time=_.get(N),_.delete(N),y=Math.max(y,E.time),this.markers.push(E)}),this.markers.sort((E,N)=>E.time-N.time),this.labels=_,this.totalDuration=y,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let E=this.clock=Fr(0);E.on("change",N=>E===this.clock&&this.onClock(N)),m.unshift(this.clockAnimation=_l(E,[0,y],{...f,duration:y,ease:"linear"}))}let S=this.group=new ua(m),{delay:w=0,repeat:T=0,repeatDelay:x=0}=this.options,[v,b]=Ia(this.options,e,i);i>w&&(i=Ia(this.options,y,Math.min(b,y),v)[1]),this.isDone&&i<w+(T+1)*(y+x)-x&&this.newFinished(),this.scrollTimeline?this.detachScroll=S.attachTimeline(this.scrollTimeline):(S.speed=this.playbackSpeed,this.isPaused&&S.pause(),i&&(S.time=i)),this.repeatIndex=this.currentRepeat(),this.prevTime=i||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:i,marker:r})=>r?(e.set(r.name,r),VM(r.name,i)):t instanceof n?{sequence:t.toSequence(e),at:i}:typeof t=="string"?VM(t,i):i===void 0?t:Array.isArray(t)?yP(t,i):{...t,at:i})}resolve(e){return this.flush(),typeof e=="number"?e:wg(e,this.labels)??this.time}currentRepeat(){return Ia(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:i,onRepeat:r,repeatType:s="loop"}=this.options;i?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let c=this.speed>0==(s==="loop"||!(this.repeatIndex%2)),l=c?this.totalDuration:0;if(this.cross(t,l))return;this.repeatIndex+=a,r?.(),t=s==="loop"?c?-1:1/0:l}this.cross(t,e)}cross(e,t){if(e===t)return;let i=t>e,r=o=>i?o>e&&o<=t:o<e&&o>=t;this.stopAt!==void 0&&r(this.stopAt)&&(t=this.stopAt);let s=i?this.markers:[...this.markers].reverse();for(let o of s)if(r(o.time)&&(o.callback?.(i?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=Ia(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:i}=this.options,r=this.speed<0&&i||t,s=this.resolveFinished;r?.(),s()})}newFinished(){this.isDone=!1,this.finished=new Promise(i=>{this.resolveFinished=i});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&Cr(e.animations,this)})}};function MP(n){return Array.isArray(n)&&n.some(e=>Array.isArray(e)||e?.sequence)}function HM(n={}){let{scope:e,reduceMotion:t,skipAnimations:i}=n;function r(s,o,a){let c=Xn.current?.transition,l={};t!==void 0&&(l.reduceMotion=t),i!==void 0&&(l.skipAnimations=i);let u;if(MP(s)){let h={...l,...o,scope:e};c&&(h.defaultTransition={...c,...h.defaultTransition}),h.reduceMotion=o?.reduceMotion??h.defaultTransition?.reduceMotion??t,u=new yl(s,h)}else{let{onComplete:h,...f}=a||{},d={...l,...c,...f},{onUpdate:p}=f,g=typeof s=="number"||typeof s=="string"&&(typeof o=="string"||Array.isArray(o))?[p||(()=>{}),Array.isArray(o)?o:[s,o],{...d,onUpdate:void 0}]:[s,o,d];u=new yl([g],{...l,onComplete:h,scope:e},ld(s,o,d,e))}return u}return r}var ud=Object.assign(HM(),{addEffect:ug,removeEffect:Qf});var Tg=["rentar","comprar","construir",null],SP={rentar:11,comprar:7.5,construir:11.5,null:9},bP="http://www.w3.org/2000/svg",wP={nave:["....#....","..#####..","#########","#.......#","#.##.##.#","#.##.##.#","#.##.##.#"],camion:[".........","######...","######.##","######.##","#########",".##...##.",".##...##."],lote:["###...###","#.......#",".........","....#....",".........","#.......#","###...###"],obra:["#########",".#..#....",".#..#....",".#.###...",".#.......",".#.......","###......"],capas:["#########",".........","#########",".........","#########",".........","#########"],acceso:["......###","...###...","####.....","###......","#.#......","###......","###......"],oficina:["#########","#.#.#.#.#","#########","#.#.#.#.#","#########","#.#...#.#","###...###"]},TP=n=>wP[n].map((e,t)=>[...e].map((i,r)=>i==="#"?`<circle cx="${r*2.4+1.2}" cy="${t*2.4+1.2}" r="1"/>`:"").join("")).join(""),Ml=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t?.append(i),i},xs=(n,e,t={})=>{let i=document.createElementNS(bP,n);for(let r in t)i.setAttribute(r,t[r]);return e.append(i),i};function WM(n,e,{poco:t=!1,fijo:i=!1}={}){let r=n.querySelector(".trama__texto"),s=r.querySelector("h1, h2"),o=r.querySelector("p"),a=[...n.querySelectorAll("[data-verbo]")],c=n.querySelector(".trama__obra"),l=c.querySelector("input"),u=c.querySelector("output"),h={verbo:null,i:-1,resta:9,listo:!1,sobre:null,mano:0};!t&&!i&&performance.now()<2500?Km.fromTo([s,o],{"--r":.05},{"--r":1.5,duration:1,stagger:.16,ease:"power1.inOut",onComplete:()=>{s.classList.add("llena"),o.classList.add("llena")}}):(s.classList.add("llena"),o.classList.add("llena"));function f(v){if(v!==h.verbo){h.verbo=v;for(let b of a){let E=b.dataset.verbo===v;b.classList.toggle("activo",E),b.setAttribute("aria-pressed",E)}e.con(b=>t?b.quieta(v):b.verbo(v)),t&&M(0)}}let d=(v,b)=>{h.i=Tg.indexOf(v),h.resta=b,h.mano&&(h.mano=0,e.con(E=>E.soltar())),f(v)};for(let v of a)v.addEventListener("click",()=>d(v.dataset.verbo,13)),v.addEventListener("pointerenter",b=>{b.pointerType==="mouse"&&(h.sobre=v,clearTimeout(v._t),v._t=setTimeout(()=>h.sobre===v&&d(v.dataset.verbo,11),110))}),v.addEventListener("pointerleave",()=>{h.sobre===v&&(h.sobre=null)}),t||bg(v,()=>(ud(v,{scale:.97},{type:"spring",stiffness:700,damping:30}),()=>ud(v,{scale:1},{type:"spring",stiffness:420,damping:18})));let p=v=>{let b=e.esc?.etapas;if(!b)return"";let E=b[0][1];for(let[N,L]of b)v>=N&&(E=L);return E},g=v=>{c.style.setProperty("--h",v);let b=p(v);u.textContent!==b&&(u.textContent=b,l.setAttribute("aria-valuetext",b))};l.addEventListener("input",()=>{let v=+l.value;if(t){e.con(b=>{b.E.obra=v,b.cuadro(.016,44)}),g(v);return}h.verbo&&(h.i=-1,f(null)),h.mano=1,h.resta=7,e.con(b=>b.llevar(v))}),l.addEventListener("pointerdown",()=>{h.agarre=1}),addEventListener("pointerup",()=>{h.agarre=0});let m=xs("svg",n,{class:"trama__lineas","aria-hidden":"true"}),_=[0,1].map(v=>{let b=Ml("div","trama__aviso",n);b.setAttribute("aria-hidden","true");let E=xs("svg",b,{viewBox:"0 0 21.6 16.8"}),N=Ml("p","",b),L=xs("g",m);return{l:v,f:b,i:E,b:Ml("b","",N),t:Ml("span","",N),g:L,halo:xs("path",L,{class:"halo"}),esq:xs("path",L,{class:"esq"}),hilo:xs("path",L,{class:"hilo"}),fin:xs("circle",L,{r:4}),dato:xs("circle",L,{r:3.2,class:"dato"}),id:null,v:0,tt:0,w:0,h:0}}),y={};function M(v){let b=e.esc.avisos(),E=e.esc.M,N=E.W,L=E.H,D=N<861&&L>N;for(let I of _){let k=b.find(je=>je.l===I.l&&!(D&&je.l===1&&b.length>1&&L<700)),Z=k&&k.id===I.id;I.v=t?k?1:0:Mt(I.v+(Z?v/.4:-v/.18)),!Z&&(I.v<=0||t)&&(I.id=k?k.id:null,k&&(I.a=k,I.tt=0,I.i.innerHTML=TP(k.ic),I.f.classList.toggle("lleno",!!k.lleno),I.b.textContent=k.t,I.t.textContent=k.s,I.w=I.f.offsetWidth,I.h=I.f.offsetHeight,I.f.style.width=I.w+"px",I.f.style.width="")),Z&&(I.a=k);let O=I.v>0&&I.a&&I.id;if(I.f.style.opacity=O?I.v:0,I.g.style.opacity=O?I.v:0,!O)continue;I.tt+=v;let Y=r.getBoundingClientRect(),j=n.getBoundingClientRect(),ae=E.ver(I.a.p,y),pe=ae.x,Me=ae.y,De,J;if(D)De=I.l?N-I.w-14:14,J=I.l?L-I.h-118:Math.max(Y.bottom-j.top+16,L*.475);else if(I.l)De=Math.min(N-I.w-N*.028,pe+N*.05),J=Mt(Me-L*.1,96,L-150);else{De=Math.max(N*.415-I.w*.3,pe-I.w-N*(I.a.arriba?.03:.075)),J=Mt(Me-L*(I.a.arriba?.15:.05),96,L-150);let je=Y.right-j.left+18;J<Y.bottom-j.top+8&&J+I.h>Y.top-j.top&&(De=Math.max(De,je))}if(I.x===void 0||I.tt<v*1.5)I.x=De,I.y=J;else{let je=1-Math.exp(-v*5);I.x+=(De-I.x)*je,I.y+=(J-I.y)*je}De=I.x,J=I.y,I.f.style.transform=`translate3d(${De.toFixed(1)}px,${(J+(1-I.v)*8).toFixed(1)}px,0)`;let ce=De+I.w/2,ne=J+I.h/2,ue=pe<De-12||pe>De+I.w+12,ee=ue?pe>ce?De+I.w:De:Mt(pe,De+14,De+I.w-14),he=ue?ne:Me>ne?J+I.h:J,Ge=(ee+pe)/2,fe=ue?[[ee,he],[Ge,he],[Ge,Me],[pe,Me]]:[[ee,he],[ee,Me],[pe,Me]],Be="M"+fe.map(je=>je.map(qe=>qe.toFixed(1)).join(" ")).join("L");I.halo.setAttribute("d",Be),I.hilo.setAttribute("d",Be),I.fin.setAttribute("cx",pe),I.fin.setAttribute("cy",Me);let We=0,Pe=fe.slice(1).map((je,qe)=>{let $e=Math.hypot(je[0]-fe[qe][0],je[1]-fe[qe][1]);return We+=$e,$e}),Fe=I.tt*.55%1*We,Ne=0;for(;Ne<Pe.length-1&&Fe>Pe[Ne];)Fe-=Pe[Ne++];let tt=Pe[Ne]?Fe/Pe[Ne]:0;if(I.dato.setAttribute("cx",fe[Ne][0]+(fe[Ne+1][0]-fe[Ne][0])*tt),I.dato.setAttribute("cy",fe[Ne][1]+(fe[Ne+1][1]-fe[Ne][1])*tt),I.a.m){let je=I.a.m.map($e=>{let st=E.ver($e);return[st.x,st.y]}),qe=.16;I.esq.setAttribute("d",je.map(($e,st)=>{let rt=je[(st+1)%4],U=je[(st+3)%4],at=ct=>[$e[0]+(ct[0]-$e[0])*qe,$e[1]+(ct[1]-$e[1])*qe].map(mt=>mt.toFixed(1)).join(" ");return`M${at(U)}L${$e[0].toFixed(1)} ${$e[1].toFixed(1)}L${at(rt)}`}).join(""))}else I.esq.setAttribute("d","");let Xe=t?99:Math.floor(I.tt*34);if(I.n!==Xe||I.tt<.05){I.n=Xe;let je=(qe,$e,st)=>{let rt=$e.slice(0,Math.max(0,st));if(qe.firstChild?.data!==rt){qe.innerHTML="",qe.append(rt);let U=Ml("i","",qe);U.textContent=$e.slice(rt.length)}};je(I.b,I.a.t,Xe),je(I.t,I.a.s,Xe-5)}}}let S=v=>v.target.closest?.("a, button, .trama__obra"),w=null,T=v=>{let b=n.getBoundingClientRect();return[Mt((v.clientX-b.left)/b.width)*2-1,1-Mt((v.clientY-b.top)/b.height)*2]},x=(v,b=1)=>{let[E,N]=T(v);if(e.esc){let L=e.esc.P;L.x=E,L.y=N,L.dentro=b}};if(!t){n.addEventListener("pointermove",b=>{(b.pointerType==="mouse"||w)&&x(b,S(b)?0:1)},{passive:!0}),n.addEventListener("pointerdown",b=>{S(b)||b.pointerType==="mouse"&&b.button||(w={t:performance.now(),x:b.clientX,y:b.clientY},x(b),e.con(E=>E.presiona(!0)))});let v=(b,E)=>{if(!w)return;let N=performance.now()-w.t<260&&Math.hypot(b.clientX-w.x,b.clientY-w.y)<14;w=null,E||x(b),e.con(L=>{L.presiona(!1),N&&!E&&L.toque()}),b.pointerType!=="mouse"&&e.esc&&setTimeout(()=>{w||(e.esc.P.dentro=0)},60)};addEventListener("pointerup",b=>v(b,!1)),addEventListener("pointercancel",b=>v(b,!0)),n.addEventListener("pointerleave",()=>{e.esc&&!w&&(e.esc.P.dentro=0)}),n.addEventListener("contextmenu",b=>{w&&!S(b)&&b.preventDefault()})}return{est:h,poner:f,mandar:d,pinta:v=>{M(v);let b=e.esc.valor();!h.agarre&&!(t&&h.mano)&&(l.value=b),g(b)},limite(){let v=n.getBoundingClientRect(),b=(L,D=0)=>{let I=L.getBoundingClientRect();return[(I.left+I.right)/2-v.left,(I.top+I.bottom)/2-v.top,I.width/2+D,I.height/2+D]},E=document.createRange();E.selectNodeContents(s);let N=[b(E),b(o),b(c)];return e.con(L=>L.textos?.(N)),N},lista(){h.listo=!0,h.resta=10},reloj(v){if(!h.listo||i||h.sobre||w||h.agarre||(h.resta-=v,h.resta>0))return;if(h.mano){h.mano=0,e.con(E=>{E.soltar(),E.E.obra<1&&(E.E.meta={a:1,seg:3})}),h.resta=6;return}h.i=(h.i+1)%Tg.length;let b=Tg[h.i];h.resta=SP[b],f(b),b===null&&e.con(E=>E.descanso())}}}var _s=new URLSearchParams(location.search),AP=matchMedia("(max-width: 860px), (pointer: coarse)").matches,XM=matchMedia("(prefers-reduced-motion: reduce)").matches&&!_s.has("fijo"),EP=()=>new Promise(n=>window.requestIdleCallback?requestIdleCallback(()=>n(),{timeout:400}):setTimeout(n,60)),CP=n=>n.raiz.classList.add("trama--fija"),Ag=n=>(n.lienzo.clientWidth||innerWidth)<(n.lienzo.clientHeight||innerHeight)*1.01,Eg=null,po=[],qM=Y_();async function jM(n){if(n.estado)return;n.estado="armando";let e=n.lienzo;try{let t=document.querySelector('link[rel="stylesheet"][href*="trama.css"]');t&&!t.sheet&&await new Promise(c=>{t.addEventListener("load",c),t.addEventListener("error",c),setTimeout(c,4e3)}),n.alto=Ag(n);let i=n.raiz.dataset.base||"",r=n.raiz.dataset.opcion;Eg||(Eg=V_(i));let s=await Eg;if(await EP(),n.U=j_(),n.U.uAtlas=s.atlas,n.U.uMascara=s.mascara,n.lienzo!==e)return;let o={lienzo:e,chico:AP,alto:n.alto,sombraAMano:_s.get("sombra")==="mano",nivel:+(_s.get("nivel")||0),op:r},a=performance.now();if(n.esc=li(n.U,()=>{let c=av(o);return c.textos=l=>l.forEach((u,h)=>{let f=c.M.dpr;vt.uLr.value[h].set(u[0]*f,u[1]*f,u[2]*f,u[3]*f)}),c}),n.tArmar=Math.round(performance.now()-a),n.ro=new ResizeObserver(()=>{if(!n.esc||n.lienzo!==e)return;Ag(n)!==n.alto&&(clearTimeout(n.gira),n.gira=setTimeout(()=>n.esc&&Ag(n)!==n.alto&&RP(n),260));let c=n.esc.M;(n.lienzo.clientWidth!==c.W||n.lienzo.clientHeight!==c.H)&&(li(n.U,()=>c.medir()),n.ui?.limite(),n.fijo&&li(n.U,()=>{n.esc.cuadro(0,n.t),n.ui.pinta(0)}))}),n.ro.observe(e),li(n.U,()=>{n.esc.cuadro(.016,.5),n.esc.M.esperar()}),!_s.has("nivel")&&!_s.has("fijo")&&li(n.U,()=>{for(let c=0;c<5;c++){let l=performance.now();for(let h=0;h<2;h++)n.esc.cuadro(.016,.52+h*.016);if(n.esc.M.esperar(),(performance.now()-l)/2<13||!n.esc.M.bajar())break}}),n.t=0,n.estado="lista",n.ui?.lista(),n.ui?.limite(),document.fonts?.ready.then(()=>n.ui?.limite()),n.raiz.classList.add("trama--lista"),XM){n.ui.limite(),li(n.U,()=>{n.esc.quieta(null),n.ui.pinta(0)}),n.fijo=!0;return}_s.has("fijo")&&(n.fijo=!0,CP(n)),li(n.U,()=>n.esc.nacer())}catch(t){console.error(t),window.__error=String(t.stack||t),n.estado="falla",n.raiz.classList.add("trama--sin3d")}}function RP(n){let e=n.esc.M.r,t=n.lienzo.cloneNode(!1);n.ui?.poner(null),n.ro.disconnect(),n.raiz.classList.remove("trama--lista"),n.esc=null,n.estado=null,n.fijo=!1,n.ant=0,n.media=14,n.cuenta=-40,n.lienzo.replaceWith(t),n.lienzo=t,YM(n),e.dispose(),e.forceContextLoss(),n.visto&&jM(n)}function YM(n){let e=n.lienzo;e.addEventListener("webglcontextlost",t=>{e===n.lienzo&&(t.preventDefault(),n.raiz.classList.remove("trama--lista"))}),e.addEventListener("webglcontextrestored",()=>e===n.lienzo&&n.raiz.classList.add("trama--lista"))}for(let n of document.querySelectorAll(".trama")){let e={raiz:n,lienzo:n.querySelector(".trama__lienzo"),visto:0,estado:null,t:0,ant:0,media:14,cuenta:-40};if(po.push(e),e.con=t=>e.esc?li(e.U,()=>t(e.esc)):null,e.ui=WM(n,e,{poco:XM,fijo:_s.has("fijo")}),!qM){n.classList.add("trama--sin3d");continue}new IntersectionObserver(t=>{for(let i of t)e.visto=i.isIntersecting?i.intersectionRatio*i.boundingClientRect.height+.01:0;e.visto&&jM(e)},{threshold:[0,.1,.25,.5,.75,1],rootMargin:"60px"}).observe(n),YM(e)}function ZM(n){requestAnimationFrame(ZM);let e=null;for(let r of po)r.estado==="lista"&&!r.fijo&&r.visto&&(!e||r.visto>e.visto)&&(e=r);for(let r of po)r!==e&&(r.ant=0);if(!e)return;let t=e.ant?n-e.ant:16;e.ant=n;let i=Math.min(.05,t/1e3);e.t+=i,e.ui.reloj(i),li(e.U,()=>{e.esc.cuadro(i,e.t),e.ui.pinta(i)}),t<120&&++e.cuenta>0&&!_s.has("nivel")&&(e.media+=(t-e.media)*.05,e.cuenta>50&&e.media>21.5?(e.cuenta=-30,e.media=15,li(e.U,()=>{e.esc.M.bajar(),e.ui.limite()}),e.bajas=(e.bajas||0)+1):e.bajas&&e.cuenta>420&&e.media<17.4&&(e.subidas||0)<2&&(e.subidas=(e.subidas||0)+1,e.bajas--,e.cuenta=-30,li(e.U,()=>{e.esc.M.subir(),e.ui.limite()})))}qM&&requestAnimationFrame(ZM);window.__viva=window.__trama={secciones:po,U:vt,VIVA:an,fijar(n,e=0){let t=po[n];t.fijo=!0,t.raiz.classList.add("trama--fija"),e&&window.__trama.avanzar(n,e)},avanzar(n,e,t=1/60){let i=po[n];li(i.U,()=>{let r=Math.round(e/t),s=i.esc.M,o=s.pintar;for(let a=0;a<r;a++)s.pintar=a===r-1?o:()=>{},i.t+=t,i.esc.cuadro(t,i.t),i.ui.pinta(t);s.pintar=o})},info:n=>{let e=po[n],t=e.esc.M;return{estado:e.estado,armar:e.tArmar,nivel:t.nivel,dpr:t.dpr,W:t.W,H:t.H,tri:t.r.info.render.triangles,llamadas:t.r.info.render.calls,ms:+e.media.toFixed(1),sombra:t.porEquipo?"equipo":"mano"}}};
