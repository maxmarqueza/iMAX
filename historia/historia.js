/* Portada IMAX. Usa three.js (MIT), GSAP (gsap.com/standard-license) y Motion (MIT). Se genera con tools/build-historia.mjs */
var kv=0,t0=1,Vv=2;var n0=0,Ro=1,Gv=2,Ka=3,Gr=0,si=1,er=2,Po=0,$a=1,i0=2,r0=3,s0=4,Hv=5;var Io=100,Wv=101,Xv=102,qv=103,Yv=104,jv=200,Zv=201,Kv=202,$v=203,o0=204,a0=205,Jv=206,Qv=207,ey=208,ty=209,ny=210,iy=211,ry=212,sy=213,oy=214,Gh=0,Hh=1,Wh=2,Ba=3,Xh=4,qh=5,Yh=6,jh=7,l0=0,ay=1,ly=2,Hr=0,c0=1,u0=2,h0=3,f0=4,d0=5,p0=6,m0=7;var g0=300,ds=301,Ws=302,Oc=303,Fc=304,Zh=1e3,Ji=1001,Kh=1002,kt=1003,Rf=1004;var _0=1005;var nn=1006,cy=1007;var ps=1008;var Wn=1009,x0=1010,v0=1011,Ja=1012,Pf=1013,Li=1014,oi=1015,Ni=1016,If=1017,Df=1018,Do=1020,y0=35902,S0=35899,M0=1021,b0=1022,ai=1023,Br=1026,Wr=1027,Lf=1028,Nf=1029,Xs=1030,Of=1031;var Ff=1033,Uc=33776,Bc=33777,zc=33778,kc=33779,Uf=35840,Bf=35841,zf=35842,kf=35843,Vf=36196,Gf=37492,Hf=37496,Wf=37488,Xf=37489,Vc=37490,qf=37491,Yf=37808,jf=37809,Zf=37810,Kf=37811,$f=37812,Jf=37813,Qf=37814,ed=37815,td=37816,nd=37817,id=37818,rd=37819,sd=37820,od=37821,ad=36492,ld=36494,cd=36495,ud=36283,hd=36284,Gc=36285,fd=36286;var uc=2300,$h=2301,kh=2302,Xm=2303,qm=2400,Ym=2401,jm=2402;var uy=3200;var w0=0,hy=1,_r="",ni="srgb",hc="srgb-linear",fc="linear",At="srgb";var Vh=7680;var fy=519,dy=512,py=513,my=514,Hc=515,gy=516,_y=517,T0=518,A0=519,xy=35044;var E0="300 es",Qi=2e3,za=2001;function PT(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var IT={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(IT.Float16Array=Float16Array);function DT(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vy(){let i=dc("canvas");return i.style.display="block",i}var sv={},ka=null;function C0(...i){let e="THREE."+i.shift();ka?ka("log",e,...i):console.log(e,...i)}function yy(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=yy(i);let e="THREE."+i.shift();if(ka)ka("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=yy(i);let e="THREE."+i.shift();if(ka)ka("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ur(...i){let e=i.join(" ");e in sv||(sv[e]=!0,et(...i))}function Sy(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var My={[Gh]:Gh,[Wh]:Yh,[Xh]:Xh,[Ba]:qh,[Hh]:Hh,[Yh]:Wh,[jh]:jh,[qh]:Ba},zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xm=Math.PI/180,Jh=180/Math.PI;function Qa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function LT(i,e){return(i%e+e)%e}function vm(i,e,t){return(1-t)*i+t*e}function dd(i){return Math.pow(2,Math.floor(Math.log2(i)))}function R0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function NT(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=R0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function OT(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=R0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var O0=class O0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};O0.prototype.isVector2=!0;var Ne=O0,kr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],d=s[o+1],p=s[o+2],g=s[o+3];if(f!==g||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*g;m<0&&(h=-h,d=-d,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);_=Math.sin(_*v)/y,a=Math.sin(a*v)/y,l=l*_+h*a,c=c*_+d*a,u=u*_+p*a,f=f*_+g*a}else{l=l*_+h*a,c=c*_+d*a,u=u*_+p*a,f=f*_+g*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),h=l(n/2),d=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F0=class F0{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ov.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ov.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ym.copy(this).projectOnVector(e),this.sub(ym)}reflect(e){return this.sub(ym.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};F0.prototype.isVector3=!0;var Y=F0,ym=new Y,ov=new kr,U0=class U0{constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],g=r[0],m=r[3],_=r[6],v=r[1],y=r[4],S=r[7],b=r[2],w=r[5],x=r[8];return s[0]=o*g+a*v+l*b,s[3]=o*m+a*y+l*w,s[6]=o*_+a*S+l*x,s[1]=c*g+u*v+f*b,s[4]=c*m+u*y+f*w,s[7]=c*_+u*S+f*x,s[2]=h*g+d*v+p*b,s[5]=h*m+d*y+p*w,s[8]=h*_+d*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,p=t*f+n*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(r*c-u*n)*g,e[2]=(a*n-r*o)*g,e[3]=h*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sm.makeScale(e,t)),this}rotate(e){return Ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sm.makeRotation(-e)),this}translate(e,t){return Ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};U0.prototype.isMatrix3=!0;var st=U0,Sm=new st,av=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lv=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function FT(){let i={enabled:!0,workingColorSpace:hc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=us(r.r),r.g=us(r.g),r.b=us(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=Ua(r.r),r.g=Ua(r.g),r.b=Ua(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_r?fc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hc]:{primaries:e,whitePoint:n,transfer:fc,toXYZ:av,fromXYZ:lv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:n,transfer:At,toXYZ:av,fromXYZ:lv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),i}var xt=FT();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ba,Qh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ba===void 0&&(ba=dc("canvas")),ba.width=e.width,ba.height=e.height;let r=ba.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ba}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=us(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},UT=0,Va=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:UT++}),this.uuid=Qa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Mm(r[o].image)):s.push(Mm(r[o]))}else s=Mm(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Mm(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var BT=0,bm=new Y,ri=class i extends zr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ji,r=Ji,s=nn,o=ps,a=ai,l=Wn,c=i.DEFAULT_ANISOTROPY,u=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:BT++}),this.uuid=Qa(),this.name="",this.source=new Va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bm).x}get height(){return this.source.getSize(bm).y}get depth(){return this.source.getSize(bm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==g0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zh:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Kh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zh:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Kh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=g0;ri.DEFAULT_ANISOTROPY=1;var B0=class B0{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(d+1)/2,b=(_+1)/2,w=(u+h)/4,x=(f+g)/4,M=(p+m)/4;return y>S&&y>b?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=w/n,s=x/n):S>b?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=M/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=x/s,r=M/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-g)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};B0.prototype.isVector4=!0;var nt=B0,ef=class extends zr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new ri({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Va(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends ef{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pc=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tf=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Cf=class Cf{constructor(e,t,n,r,s,o,a,l,c,u,f,h,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,h,d,p,g,m)}set(e,t,n,r,s,o,a,l,c,u,f,h,d,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=r,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=h,_[3]=d,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cf().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/wa.setFromMatrixColumn(e,0).length(),s=1/wa.setFromMatrixColumn(e,1).length(),o=1/wa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,g=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-g*c,t[9]=-a*l,t[2]=g-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,g=c*f;t[0]=h+g*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=g+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,g=c*f;t[0]=h-g*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=g-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,g=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+g,t[1]=l*f,t[5]=g*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=g-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-g*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+g,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=g*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zT,e,kT)}lookAt(e,t,n){let r=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Ns.crossVectors(n,Ri),Ns.lengthSq()===0&&(Math.abs(n.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Ns.crossVectors(n,Ri)),Ns.normalize(),fh.crossVectors(Ri,Ns),r[0]=Ns.x,r[4]=fh.x,r[8]=Ri.x,r[1]=Ns.y,r[5]=fh.y,r[9]=Ri.y,r[2]=Ns.z,r[6]=fh.z,r[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],g=n[6],m=n[10],_=n[14],v=n[3],y=n[7],S=n[11],b=n[15],w=r[0],x=r[4],M=r[8],E=r[12],A=r[1],I=r[5],L=r[9],D=r[13],U=r[2],B=r[6],q=r[10],k=r[14],G=r[3],N=r[7],P=r[11],re=r[15];return s[0]=o*w+a*A+l*U+c*G,s[4]=o*x+a*I+l*B+c*N,s[8]=o*M+a*L+l*q+c*P,s[12]=o*E+a*D+l*k+c*re,s[1]=u*w+f*A+h*U+d*G,s[5]=u*x+f*I+h*B+d*N,s[9]=u*M+f*L+h*q+d*P,s[13]=u*E+f*D+h*k+d*re,s[2]=p*w+g*A+m*U+_*G,s[6]=p*x+g*I+m*B+_*N,s[10]=p*M+g*L+m*q+_*P,s[14]=p*E+g*D+m*k+_*re,s[3]=v*w+y*A+S*U+b*G,s[7]=v*x+y*I+S*B+b*N,s[11]=v*M+y*L+S*q+b*P,s[15]=v*E+y*D+S*k+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],g=e[7],m=e[11],_=e[15],v=l*d-c*h,y=a*d-c*f,S=a*h-l*f,b=o*d-c*u,w=o*h-l*u,x=o*f-a*u;return t*(g*v-m*y+_*S)-n*(p*v-m*b+_*w)+r*(p*y-g*b+_*x)-s*(p*S-g*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],g=e[13],m=e[14],_=e[15],v=t*a-n*o,y=t*l-r*o,S=t*c-s*o,b=n*l-r*a,w=n*c-s*a,x=r*c-s*l,M=u*g-f*p,E=u*m-h*p,A=u*_-d*p,I=f*m-h*g,L=f*_-d*g,D=h*_-d*m,U=v*D-y*L+S*I+b*A-w*E+x*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(a*D-l*L+c*I)*B,e[1]=(r*L-n*D-s*I)*B,e[2]=(g*x-m*w+_*b)*B,e[3]=(h*w-f*x-d*b)*B,e[4]=(l*A-o*D-c*E)*B,e[5]=(t*D-r*A+s*E)*B,e[6]=(m*S-p*x-_*y)*B,e[7]=(u*x-h*S+d*y)*B,e[8]=(o*L-a*A+c*M)*B,e[9]=(n*A-t*L-s*M)*B,e[10]=(p*w-g*S+_*v)*B,e[11]=(f*S-u*w-d*v)*B,e[12]=(a*E-o*I-l*M)*B,e[13]=(t*I-n*E+r*M)*B,e[14]=(g*y-p*b-m*v)*B,e[15]=(u*b-f*y+h*v)*B,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,p=s*f,g=o*u,m=o*f,_=a*f,v=l*c,y=l*u,S=l*f,b=n.x,w=n.y,x=n.z;return r[0]=(1-(g+_))*b,r[1]=(d+S)*b,r[2]=(p-y)*b,r[3]=0,r[4]=(d-S)*w,r[5]=(1-(h+_))*w,r[6]=(m+v)*w,r[7]=0,r[8]=(p+y)*x,r[9]=(m-v)*x,r[10]=(1-(h+g))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=wa.set(r[0],r[1],r[2]).length(),a=wa.set(r[4],r[5],r[6]).length(),l=wa.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ur.copy(this);let c=1/o,u=1/a,f=1/l;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=u,ur.elements[5]*=u,ur.elements[6]*=u,ur.elements[8]*=f,ur.elements[9]*=f,ur.elements[10]*=f,t.setFromRotationMatrix(ur),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=Qi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===Qi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===za)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Qi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===Qi)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===za)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Cf.prototype.isMatrix4=!0;var Et=Cf,wa=new Y,ur=new Et,zT=new Y(0,0,0),kT=new Y(1,1,1),Ns=new Y,fh=new Y,Ri=new Y,cv=new Et,uv=new kr,Bs=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cv,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uv.setFromEuler(this),this.setFromQuaternion(uv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bs.DEFAULT_ORDER="XYZ";var mc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},VT=0,hv=new Y,Ta=new kr,ss=new Et,dh=new Y,tc=new Y,GT=new Y,HT=new kr,fv=new Y(1,0,0),dv=new Y(0,1,0),pv=new Y(0,0,1),mv={type:"added"},WT={type:"removed"},Aa={type:"childadded",child:null},wm={type:"childremoved",child:null},Tm=!0,Am=!0,In=class i extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VT++}),this.uuid=Qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new Bs,n=new kr,r=new Y(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new st}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Tm,this.matrixWorldAutoUpdate=Am,this.matrixWorldNeedsUpdate=!1,this.layers=new mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(fv,e)}rotateY(e){return this.rotateOnAxis(dv,e)}rotateZ(e){return this.rotateOnAxis(pv,e)}translateOnAxis(e,t){return hv.copy(e).applyQuaternion(this.quaternion),this.position.add(hv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fv,e)}translateY(e){return this.translateOnAxis(dv,e)}translateZ(e){return this.translateOnAxis(pv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dh.copy(e):dh.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),tc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(tc,dh,this.up):ss.lookAt(dh,tc,this.up),this.quaternion.setFromRotationMatrix(ss),r&&(ss.extractRotation(r.matrixWorld),Ta.setFromRotationMatrix(ss),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mv),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(WT),wm.child=e,this.dispatchEvent(wm),wm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mv),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tc,e,GT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tc,HT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Am}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Am=e}};In.DEFAULT_UP=new Y(0,1,0);var En=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},XT={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(XT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},by={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Em(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xt.workingColorSpace){if(e=LT(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Em(o,s,e+1/3),this.g=Em(o,s,e),this.b=Em(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function n(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let n=by[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return xt.workingToColorSpace(Vn.copy(this),e),Math.round(gt(Vn.r*255,0,255))*65536+Math.round(gt(Vn.g*255,0,255))*256+Math.round(gt(Vn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,r=Vn.g,s=Vn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=ni){xt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,r=Vn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+t,hr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hr),e.getHSL(yo),hr.s===0&&(hr.h=yo.h),yo.s===0&&(yo.h=hr.h);let n=vm(hr.h,yo.h,t),r=vm(hr.s,yo.s,t),s=vm(hr.l,yo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new vt;vt.NAMES=by;var Ha=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bs,this.environmentIntensity=1,this.environmentRotation=new Bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fr=new Y,os=new Y,Cm=new Y,as=new Y,Ea=new Y,Ca=new Y,gv=new Y,Rm=new Y,Pm=new Y,Im=new Y,Dm=new nt,Lm=new nt,Nm=new nt,gc=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fr.subVectors(e,t),r.cross(fr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){fr.subVectors(r,t),os.subVectors(n,t),Cm.subVectors(e,t);let o=fr.dot(fr),a=fr.dot(os),l=fr.dot(Cm),c=os.dot(os),u=os.dot(Cm),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Dm.setScalar(0),Lm.setScalar(0),Nm.setScalar(0),Dm.fromBufferAttribute(e,t),Lm.fromBufferAttribute(e,n),Nm.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Dm,s.x),o.addScaledVector(Lm,s.y),o.addScaledVector(Nm,s.z),o}static isFrontFacing(e,t,n,r){return fr.subVectors(n,t),os.subVectors(e,t),fr.cross(os).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fr.subVectors(this.c,this.b),os.subVectors(this.a,this.b),fr.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ea.subVectors(r,n),Ca.subVectors(s,n),Rm.subVectors(e,n);let l=Ea.dot(Rm),c=Ca.dot(Rm);if(l<=0&&c<=0)return t.copy(n);Pm.subVectors(e,r);let u=Ea.dot(Pm),f=Ca.dot(Pm);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ea,o);Im.subVectors(e,s);let d=Ea.dot(Im),p=Ca.dot(Im);if(p>=0&&d<=p)return t.copy(s);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ca,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return gv.subVectors(s,r),a=(f-u)/(f-u+(d-p)),t.copy(r).addScaledVector(gv,a);let _=1/(m+g+h);return o=g*_,a=h*_,t.copy(n).addScaledVector(Ea,o).addScaledVector(Ca,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vr=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dr):dr.fromBufferAttribute(s,o),dr.applyMatrix4(e.matrixWorld),this.expandByPoint(dr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ph.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ph.copy(n.boundingBox)),ph.applyMatrix4(e.matrixWorld),this.union(ph)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,dr),dr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(nc),mh.subVectors(this.max,nc),Ra.subVectors(e.a,nc),Pa.subVectors(e.b,nc),Ia.subVectors(e.c,nc),!Om(qT,Ra,Pa,Ia,mh)))return!1;Os.subVectors(Pa,Ra),Fs.subVectors(Ia,Pa),So.subVectors(Ra,Ia);let t=[0,-Os.z,Os.y,0,-Fs.z,Fs.y,0,-So.z,So.y,Os.z,0,-Os.x,Fs.z,0,-Fs.x,So.z,0,-So.x,-Os.y,Os.x,0,-Fs.y,Fs.x,0,-So.y,So.x,0];return Om(t,Ra,Pa,Ia,mh)?(gh.crossVectors(Os,Fs),t=[gh.x,gh.y,gh.z],Om(t,Ra,Pa,Ia,mh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],dr=new Y,ph=new Vr,Ra=new Y,Pa=new Y,Ia=new Y,Os=new Y,Fs=new Y,So=new Y,nc=new Y,mh=new Y,gh=new Y,Mo=new Y,qT=[1,0,0,0,1,0,0,0,1];function Om(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Mo.fromArray(i,s);let a=r.x*Math.abs(Mo.x)+r.y*Math.abs(Mo.y)+r.z*Math.abs(Mo.z),l=e.dot(Mo),c=t.dot(Mo),u=n.dot(Mo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mn=new Y,_h=new Ne,YT=0,jt=class extends zr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:YT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xy,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?R0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_h.fromBufferAttribute(this,t),_h.applyMatrix3(e),this.setXY(t,_h.x,_h.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):NT(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):OT(e,this.array)}};var _c=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xc=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ii=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},jT=new Vr,ic=new Y,Fm=new Y,zs=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jT.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ic.subVectors(e,this.center);let t=ic.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ic,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ic.copy(e.center).add(Fm)),this.expandByPoint(ic.copy(e.center).sub(Fm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ZT=0,$i=new Et,Um=new In,Da=new Y,Pi=new Vr,rc=new Vr,Or=new Y,xh=new Y,vh=new Y,xi=class i extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZT++}),this.uuid=Qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(PT(e)?xc:_c)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,n){return $i.makeTranslation(e,t,n),this.applyMatrix4($i),this}scale(e,t,n){return $i.makeScale(e,t,n),this.applyMatrix4($i),this}lookAt(e){return Um.lookAt(e),Um.updateMatrix(),this.applyMatrix4(Um.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Da).negate(),this.translate(Da.x,Da.y,Da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ii(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Pi.setFromBufferAttribute(s),this.morphTargetsRelative?(xh.addVectors(this.boundingBox.min,Pi.min),vh.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(xh),this.boundingBox.expandByPoint(vh)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];rc.setFromBufferAttribute(a),this.morphTargetsRelative?(xh.addVectors(Pi.min,rc.min),vh.addVectors(Pi.max,rc.max),Pi.expandByPoint(xh),Pi.expandByPoint(vh)):(Pi.expandByPoint(rc.min),Pi.expandByPoint(rc.max))}Pi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Or.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Or));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Or.fromBufferAttribute(a,c),l&&(Da.fromBufferAttribute(e,c),Or.add(Da)),r=Math.max(r,n.distanceToSquared(Or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new Y,l[E]=new Y;let u=new Y,f=new Y,h=new Y,d=new Ne,p=new Ne,g=new Ne,m=new Y,_=new Y;function v(E,A,I){c[E]=c[A]=c[I]=1,u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,I),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,I),f.sub(u),h.sub(u),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(L),_.copy(h).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(L),a[E].add(m),a[A].add(m),a[I].add(m),l[E].add(_),l[A].add(_),l[I].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,A=y.length;E<A;++E){let I=y[E],L=I.start,D=I.count;for(let U=L,B=Math.min(e.count,L+D);U<B;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new Y,b=new Y,w=new Y,x=new Y;function M(E){w.fromBufferAttribute(r,E),x.copy(w);let A=a[E];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),b.crossVectors(x,A);let L=b.dot(l[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,L)}for(let E=0,A=n.count;E<A;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,f=new Y;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Or.fromBufferAttribute(e,t),Or.normalize(),e.setXYZ(t,Or.x,Or.y,Or.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let _=0;_<u;_++)h[p++]=c[d++]}return new jt(h,u,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bm=new Y,KT=new Y,$T=new st,pr=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Bm.subVectors(n,t).cross(KT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Bm),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$T.getNormalMatrix(e),r=this.coplanarPoint(Bm).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},JT=0,To=class extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JT++}),this.uuid=Qa(),this.name="",this.type="Material",this.blending=$a,this.side=Gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=o0,this.blendDst=a0,this.blendEquation=Io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vh,this.stencilZFail=Vh,this.stencilZPass=Vh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cs=new Y,zm=new Y,yh=new Y,Sh=new Y,nf=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zm.copy(e).add(t).multiplyScalar(.5),yh.copy(t).sub(e).normalize(),Sh.copy(this.origin).sub(zm);let s=e.distanceTo(t)*.5,o=-this.direction.dot(yh),a=Sh.dot(this.direction),l=-Sh.dot(yh),c=Sh.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let g=1/u;f*=g,h*=g,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(zm).addScaledVector(yh,h),d}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),r=cs.dot(cs)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,_=n.x-o.x,v=n.y-o.y,y=n.z-o.z,S=Math.abs(l),b=Math.abs(c),w=Math.abs(u),x,M,E,A,I,L,D,U,B,q,k,G;if(S>=b&&S>=w?(E=l,L=f,B=p,G=_,l>=0?(x=c,M=u,A=h,I=d,D=g,U=m,q=v,k=y):(x=u,M=c,A=d,I=h,D=m,U=g,q=y,k=v)):b>=w?(E=c,L=h,B=g,G=v,c>=0?(x=u,M=l,A=d,I=f,D=m,U=p,q=y,k=_):(x=l,M=u,A=f,I=d,D=p,U=m,q=_,k=y)):(E=u,L=d,B=m,G=y,u>=0?(x=l,M=c,A=f,I=h,D=p,U=g,q=_,k=v):(x=c,M=l,A=h,I=f,D=g,U=p,q=v,k=_)),E===0)return null;let N=x/E,P=M/E,re=1/E,ge=A-N*L,Te=I-P*L,j=D-N*B,ue=U-P*B,J=q-N*G,ie=k-P*G,Q=J*ue-ie*j,ae=ge*ie-Te*J,He=j*Te-ue*ge;if(r){if(Q<0||ae<0||He<0)return null}else if((Q<0||ae<0||He<0)&&(Q>0||ae>0||He>0))return null;let fe=Q+ae+He;if(fe===0)return null;let De=re*(Q*L+ae*B+He*G);return(fe>0?De<0:De>0)?null:this.at(De/fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rf=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bs,this.combine=l0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_v=new Et,bo=new nf,Mh=new zs,xv=new Y,bh=new Y,wh=new Y,Th=new Y,vv=new Y,yv=new Y,Sv=new Y,Ah=new Ne,Eh=new Ne,Ch=new Ne,km=new nt,Rh=new nt,Mv=new Y,Ph=new Y,Rt=class extends In{constructor(e=new xi,t=new rf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Rh.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(km.fromBufferAttribute(o[c],t),a?Rh.addScaledVector(km,f):Rh.addScaledVector(km.sub(n),f))}n.add(Rh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mh.copy(n.boundingSphere),Mh.applyMatrix4(s),bo.copy(e.ray).recast(e.near),!(Mh.containsPoint(bo.origin)===!1&&(bo.intersectSphere(Mh,xv)===null||bo.origin.distanceToSquared(xv)>(e.far-e.near)**2))&&(_v.copy(s).invert(),bo.copy(e.ray).applyMatrix4(_v),!(n.boundingBox!==null&&bo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bo)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,b=y;S<b;S+=3){let w=a.getX(S),x=a.getX(S+1),M=a.getX(S+2);r=Ih(this,_,e,n,c,u,f,w,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let v=a.getX(m),y=a.getX(m+1),S=a.getX(m+2);r=Ih(this,o,e,n,c,u,f,v,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,b=y;S<b;S+=3){let w=S,x=S+1,M=S+2;r=Ih(this,_,e,n,c,u,f,w,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let v=m,y=m+1,S=m+2;r=Ih(this,o,e,n,c,u,f,v,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function QT(i,e,t,n,r,s,o,a){let l;if(e.side===si?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Gr,a),l===null)return null;Ph.copy(a),Ph.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ph);return c<t.near||c>t.far?null:{distance:c,point:Ph.clone(),object:i}}function Ih(i,e,t,n,r,s,o,a,l,c){i.getVertexAttribute("position",a,bh),i.getVertexAttribute("position",l,wh),i.getVertexAttribute("position",c,Th);let u=QT(i,e,t,n,bh,wh,Th,Mv);if(u){let f=new Y;gc.getBarycoord(Mv,bh,wh,Th,f),r&&(i.getVertexAttribute("uv",a,Ah),i.getVertexAttribute("uv",l,Eh),i.getVertexAttribute("uv",c,Ch),u.uv=new Ne().addScaledVector(Ah,f.x).addScaledVector(Eh,f.y).addScaledVector(Ch,f.z)),s&&(i.getVertexAttribute("uv1",a,Ah),i.getVertexAttribute("uv1",l,Eh),i.getVertexAttribute("uv1",c,Ch),u.uv1=new Ne().addScaledVector(Ah,f.x).addScaledVector(Eh,f.y).addScaledVector(Ch,f.z)),o&&(i.getVertexAttribute("normal",a,vv),i.getVertexAttribute("normal",l,yv),i.getVertexAttribute("normal",c,Sv),u.normal=new Y().addScaledVector(vv,f.x).addScaledVector(yv,f.y).addScaledVector(Sv,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Y,materialIndex:0};gc.getNormal(bh,wh,Th,h.normal),u.face=h,u.barycoord=f}return u}var mr=class extends ri{constructor(e=null,t=1,n=1,r,s,o,a,l,c=kt,u=kt,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class extends jt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},La=new Et,bv=new Et,Dh=[],wv=new Vr,eA=new Et,sc=new Rt,oc=new zs,Ao=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,eA)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,La),wv.copy(e.boundingBox).applyMatrix4(La),this.boundingBox.union(wv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,La),oc.copy(e.boundingSphere).applyMatrix4(La),this.boundingSphere.union(oc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sc.geometry=this.geometry,sc.material=this.material,sc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(n),e.ray.intersectsSphere(oc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,La),bv.multiplyMatrices(n,La),sc.matrixWorld=bv,sc.raycast(e,Dh);for(let o=0,a=Dh.length;o<a;o++){let l=Dh[o];l.instanceId=s,l.object=this,t.push(l)}Dh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(r*this.count),r,this.count,Lf,oi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wo=new zs,tA=new Ne(.5,.5),Lh=new Y,ks=class{constructor(e=new pr,t=new pr,n=new pr,r=new pr,s=new pr,o=new pr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],g=s[9],m=s[10],_=s[11],v=s[12],y=s[13],S=s[14],b=s[15];if(r[0].setComponents(c-o,d-u,_-p,b-v).normalize(),r[1].setComponents(c+o,d+u,_+p,b+v).normalize(),r[2].setComponents(c+a,d+f,_+g,b+y).normalize(),r[3].setComponents(c-a,d-f,_-g,b-y).normalize(),n)r[4].setComponents(l,h,m,S).normalize(),r[5].setComponents(c-l,d-h,_-m,b-S).normalize();else if(r[4].setComponents(c-l,d-h,_-m,b-S).normalize(),t===Qi)r[5].setComponents(c+l,d+h,_+m,b+S).normalize();else if(t===za)r[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wo)}intersectsSprite(e){wo.center.set(0,0,0);let t=tA.distanceTo(e.center);return wo.radius=.7071067811865476+t,wo.applyMatrix4(e.matrixWorld),this.intersectsSphere(wo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Lh.x=r.normal.x>0?e.max.x:e.min.x,Lh.y=r.normal.y>0?e.max.y:e.min.y,Lh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Lh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tv=new Et,sf=class i{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Tv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ks),n[r].setFromProjectionMatrix(Tv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ks),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vc=class extends ri{constructor(e=[],t=ds,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends ri{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gr=class extends ri{constructor(e,t,n=Li,r,s,o,a=kt,l=kt,c,u=Br,f=1){if(u!==Br&&u!==Wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yc=class extends gr{constructor(e,t=Li,n=ds,r,s,o=kt,a=kt,l,c=Br){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sc=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xa=class i extends xi{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ii(c,3)),this.setAttribute("normal",new ii(u,3)),this.setAttribute("uv",new ii(f,2));function p(g,m,_,v,y,S,b,w,x,M,E){let A=S/x,I=b/M,L=S/2,D=b/2,U=w/2,B=x+1,q=M+1,k=0,G=0,N=new Y;for(let P=0;P<q;P++){let re=P*I-D;for(let ge=0;ge<B;ge++){let Te=ge*A-L;N[g]=Te*v,N[m]=re*y,N[_]=U,c.push(N.x,N.y,N.z),N[g]=0,N[m]=0,N[_]=w>0?1:-1,u.push(N.x,N.y,N.z),f.push(ge/x),f.push(1-P/M),k+=1}}for(let P=0;P<M;P++)for(let re=0;re<x;re++){let ge=h+re+B*P,Te=h+re+B*(P+1),j=h+(re+1)+B*(P+1),ue=h+(re+1)+B*P;l.push(ge,Te,ue),l.push(Te,j,ue),G+=6}a.addGroup(d,G,E),d+=G,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ne:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,r=[],s=[],o=[],a=new Y,l=new Et;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new Y)}s[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(gt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qa=class extends Ii{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},of=class extends qa{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function P0(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Av=new Y,Ev=new Y,Vm=new P0,Gm=new P0,Hm=new P0,af=class extends Ii{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Ev.subVectors(r[0],r[1]).add(r[0]),c=Ev);let f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Av.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Av),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Vm.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,g,m),Gm.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,g,m),Hm.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(Vm.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Gm.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Hm.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Vm.calc(l),Gm.calc(l),Hm.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Y().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cv(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function nA(i,e){let t=1-i;return t*t*e}function iA(i,e){return 2*(1-i)*i*e}function rA(i,e){return i*i*e}function lc(i,e,t,n){return nA(i,e)+iA(i,t)+rA(i,n)}function sA(i,e){let t=1-i;return t*t*t*e}function oA(i,e){let t=1-i;return 3*t*t*i*e}function aA(i,e){return 3*(1-i)*i*i*e}function lA(i,e){return i*i*i*e}function cc(i,e,t,n,r){return sA(i,e)+oA(i,t)+aA(i,n)+lA(i,r)}var Mc=class extends Ii{constructor(e=new Ne,t=new Ne,n=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(cc(e,r.x,s.x,o.x,a.x),cc(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lf=class extends Ii{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(cc(e,r.x,s.x,o.x,a.x),cc(e,r.y,s.y,o.y,a.y),cc(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends Ii{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cf=class extends Ii{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Ii{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(lc(e,r.x,s.x,o.x),lc(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uf=class extends Ii{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(lc(e,r.x,s.x,o.x),lc(e,r.y,s.y,o.y),lc(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Cv(a,l.x,c.x,u.x,f.x),Cv(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}},Rv=Object.freeze({__proto__:null,ArcCurve:of,CatmullRomCurve3:af,CubicBezierCurve:Mc,CubicBezierCurve3:lf,EllipseCurve:qa,LineCurve:bc,LineCurve3:cf,QuadraticBezierCurve:wc,QuadraticBezierCurve3:uf,SplineCurve:Tc}),hf=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rv[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Rv[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Eo=class extends hf{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bc(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new wc(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Mc(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r),new Ne(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Tc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new qa(e,t,n,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ya=class extends Eo{constructor(e){super(e),this.uuid=Qa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Eo().fromJSON(r))}return this}};function cA(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=wy(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=pA(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let h=t;h<r;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Ac(s,o,t,a,l,c,0),o}function wy(i,e,t,n,r){let s;if(r===TA(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Pv(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Pv(o/n|0,i[o],i[o+1],s);return s&&ja(s,s.next)&&(Cc(s),s=s.next),s}function Co(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ja(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Cc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ac(i,e,t,n,r,s,o){if(!i)return;!o&&s&&vA(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?hA(i,n,r,s):uA(i)){e.push(l.i,i.i,c.i),Cc(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fA(Co(i),e),Ac(i,e,t,n,r,s,2)):o===2&&dA(i,e,t,n,r,s):Ac(Co(i),e,t,n,r,s,1);break}}}function uA(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&ac(r,a,s,l,o,c,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hA(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Yt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),g=Math.max(a,l,c),m=Math.max(u,f,h),_=Zm(d,p,e,t,n),v=Zm(g,m,e,t,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=_&&S&&S.z<=v;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==r&&y!==o&&ac(a,u,l,f,c,h,y.x,y.y)&&Yt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=d&&S.x<=g&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&ac(a,u,l,f,c,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=_;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==r&&y!==o&&ac(a,u,l,f,c,h,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=g&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&ac(a,u,l,f,c,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function fA(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ja(n,r)&&Ay(n,t,t.next,r)&&Ec(n,r)&&Ec(r,n)&&(e.push(n.i,t.i,r.i),Cc(t),Cc(t.next),t=i=r),t=t.next}while(t!==i);return Co(t)}function dA(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&MA(o,a)){let l=Ey(o,a);o=Co(o,o.next),l=Co(l,l.next),Ac(o,e,t,n,r,s,0),Ac(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function pA(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=wy(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(SA(c))}r.sort(mA);for(let s=0;s<r.length;s++)t=gA(r[s],t);return t}function mA(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function gA(i,e){let t=_A(i,e);if(!t)return e;let n=Ey(t,i);return Co(n,n.next),Co(t,t.next)}function _A(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(ja(i,t))return t;do{if(ja(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ty(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Ec(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&xA(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function xA(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function vA(i,e,t,n){let r=i;do r.z===0&&(r.z=Zm(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,yA(r)}function yA(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Zm(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function SA(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ty(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ac(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Ty(i,e,t,n,r,s,o,a)}function MA(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bA(i,e)&&(Ec(i,e)&&Ec(e,i)&&wA(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||ja(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ja(i,e){return i.x===e.x&&i.y===e.y}function Ay(i,e,t,n){let r=Oh(Yt(i,e,t)),s=Oh(Yt(i,e,n)),o=Oh(Yt(t,n,i)),a=Oh(Yt(t,n,e));return!!(r!==s&&o!==a||r===0&&Nh(i,t,e)||s===0&&Nh(i,n,e)||o===0&&Nh(t,i,n)||a===0&&Nh(t,e,n))}function Nh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oh(i){return i>0?1:i<0?-1:0}function bA(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ay(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ec(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function wA(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ey(i,e){let t=Km(i.i,i.x,i.y),n=Km(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Pv(i,e,t,n){let r=Km(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Cc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Km(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function TA(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var $m=class{static triangulate(e,t,n=2){return cA(e,t,n)}},hs=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Iv(e),Dv(n,e);let o=e.length;t.forEach(Iv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Dv(n,t[l]);let a=$m.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Iv(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dv(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fs=class i extends xi{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],g=[],m=[];for(let _=0;_<u;_++){let v=_*h-o;for(let y=0;y<c;y++){let S=y*f-s;p.push(S,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let y=v+c*_,S=v+c*(_+1),b=v+1+c*(_+1),w=v+1+c*_;d.push(y,S,w),d.push(S,b,w)}this.setIndex(d),this.setAttribute("position",new ii(p,3)),this.setAttribute("normal",new ii(g,3)),this.setAttribute("uv",new ii(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rc=class i extends xi{constructor(e=new Ya([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ii(r,3)),this.setAttribute("normal",new ii(s,3)),this.setAttribute("uv",new ii(o,2));function c(u){let f=r.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;hs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,_=p.length;m<_;m++){let v=p[m];hs.isClockWise(v)===!0&&(p[m]=v.reverse())}let g=hs.triangulateShape(d,p);for(let m=0,_=p.length;m<_;m++){let v=p[m];d=d.concat(v)}for(let m=0,_=d.length;m<_;m++){let v=d[m];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let m=0,_=g.length;m<_;m++){let v=g[m],y=v[0]+f,S=v[1]+f,b=v[2]+f;n.push(y,S,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return AA(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function AA(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}function Lo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Lv(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Lv(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=Lo(i[t]);for(let r in n)e[r]=n[r]}return e}function Lv(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function EA(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function I0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var pd={clone:Lo,merge:Xn},CA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CA,this.fragmentShader=RA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=EA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[n].value=new nt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new st().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ff=class extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var df=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pf=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Na(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fh(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mf=class extends Vs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qm,endingEnd:qm}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ym:s=e,a=2*t-n;break;case jm:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ym:o=e,l=2*n-t;break;case jm:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),g=p*p,m=g*p,_=-h*m+2*h*g-h*p,v=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,y=(-1-d)*m+(1.5+d)*g+.5*p,S=d*m-d*g;for(let b=0;b!==a;++b)s[b]=_*o[u+b]+v*o[c+b]+y*o[l+b]+S*o[f+b];return s}},gf=class extends Vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},_f=class extends Vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xf=class extends Vs{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(r-t),g=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*p;return s}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=d*h+p*2,v=f[_],y=f[_+1],S=e*h+p*2,b=u[S],w=u[S+1],x=IA(n,t,v,b,r);s[p]=Cy(x,g,y,w,m)}return s}};function Cy(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function PA(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function IA(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=Cy(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=PA(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Di=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Fh(e.settings)&&(n.settings={inTangents:Na(e.settings.inTangents,Array),outTangents:Na(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case uc:t=this.InterpolantFactoryMethodDiscrete;break;case $h:t=this.InterpolantFactoryMethodLinear;break;case kh:t=this.InterpolantFactoryMethodSmooth;break;case Xm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uc;case this.InterpolantFactoryMethodLinear:return $h;case this.InterpolantFactoryMethodSmooth:return kh;case this.InterpolantFactoryMethodBezier:return Xm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Fh(this.settings)&&(Nv(this.settings.inTangents,e),Nv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Fh(this.settings)&&(Ov(this.settings.inTangents,e),Ov(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&DT(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===kh,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[h+p]||g!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Fh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Nv(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ov(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=$h;var Gs=class extends Di{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=uc;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends Di{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName="color";var yf=class extends Di{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName="number";var Sf=class extends Vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)kr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Pc=class extends Di{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sf(this.times,this.values,this.getValueSize(),e)}};Pc.prototype.ValueTypeName="quaternion";Pc.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Di{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=uc;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mf=class extends Di{constructor(e,t,n,r){super(e,t,n,r)}};Mf.prototype.ValueTypeName="vector";var bf=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ry=new bf,wf=class{constructor(e){this.manager=e!==void 0?e:Ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tf=class extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Wm=new Et,Fv=new Y,Uv=new Y,Af=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fv),Uv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Wm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wm,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===za||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uh=new Y,Bh=new kr,Fr=new Y,Ic=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uh,Bh,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uh,Bh,Fr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Uh,Bh,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uh,Bh,Fr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Us=new Y,Bv=new Ne,zv=new Ne,Gn=class extends Ic{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jh*2*Math.atan(Math.tan(xm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Bv,zv),t.subVectors(zv,Bv)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xm*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Dc=class extends Ic{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jm=class extends Af{constructor(){super(new Dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lc=class extends Tf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Jm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Nc=class extends xi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Oa=-90,Fa=1,Za=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(Oa,Fa,e,t);r.layers=this.layers,this.add(r);let s=new Gn(Oa,Fa,e,t);s.layers=this.layers,this.add(s);let o=new Gn(Oa,Fa,e,t);o.layers=this.layers,this.add(o);let a=new Gn(Oa,Fa,e,t);a.layers=this.layers,this.add(a);let l=new Gn(Oa,Fa,e,t);l.layers=this.layers,this.add(l);let c=new Gn(Oa,Fa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ef=class extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var D0="\\[\\]\\.:\\/",DA=new RegExp("["+D0+"]","g"),L0="[^"+D0+"]",LA="[^"+D0.replace("\\.","")+"]",NA=/((?:WC+[\/:])*)/.source.replace("WC",L0),OA=/(WCOD+)?/.source.replace("WCOD",LA),FA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",L0),UA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",L0),BA=new RegExp("^"+NA+OA+FA+UA+"$"),zA=["material","materials","bones","map"],zh=["__proto__","constructor","prototype"],Qm=class{constructor(e,t,n){let r=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(DA,"")}static parseTrackName(e){let t=BA.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);zA.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(zh.includes(n)||zh.includes(t.objectIndex)||zh.includes(r)||zh.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Qm;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MN=new Float32Array(1);var z0=class z0{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};z0.prototype.isMatrix2=!0;var e0=z0;function N0(i,e,t,n){let r=kA(n);switch(t){case M0:return i*e;case Lf:return i*e/r.components*r.byteLength;case Nf:return i*e/r.components*r.byteLength;case Xs:return i*e*2/r.components*r.byteLength;case Of:return i*e*2/r.components*r.byteLength;case b0:return i*e*3/r.components*r.byteLength;case ai:return i*e*4/r.components*r.byteLength;case Ff:return i*e*4/r.components*r.byteLength;case Uc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bf:case kf:return Math.max(i,16)*Math.max(e,8)/4;case Uf:case zf:return Math.max(i,8)*Math.max(e,8)/2;case Vf:case Gf:case Wf:case Xf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hf:case Vc:case qf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $f:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ed:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case td:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case id:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case od:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ad:case ld:case cd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ud:case hd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gc:case fd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kA(i){switch(i){case Wn:case x0:return{byteLength:1,components:1};case Ja:case v0:case Ni:return{byteLength:2,components:1};case If:case Df:return{byteLength:2,components:4};case Li:case Pf:case oi:return{byteLength:4,components:1};case y0:case S0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $y(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function GA(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let g=h[d],m=h[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var HA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WA=`#ifdef USE_ALPHAHASH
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
#endif`,XA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ZA=`#ifdef USE_AOMAP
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
#endif`,KA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$A=`#ifdef USE_BATCHING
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
#endif`,JA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,QA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nE=`#ifdef USE_IRIDESCENCE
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
#endif`,iE=`#ifdef USE_BUMPMAP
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
#endif`,rE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fE=`#define PI 3.141592653589793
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
} // validated`,dE=`vec3 transformedNormal = objectNormal;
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
#endif`,pE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_E=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xE="gl_FragColor = linearToOutputTexel( gl_FragColor );",vE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yE=`#ifdef USE_ENVMAP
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
#endif`,SE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ME=`#ifdef USE_ENVMAP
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
#endif`,bE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wE=`#ifdef USE_ENVMAP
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
#endif`,TE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,AE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,EE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,CE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,RE=`#ifdef USE_GRADIENTMAP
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
}`,PE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,NE=`#ifdef USE_ANISOTROPY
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
#endif`,OE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,FE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,UE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,BE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zE=`PhysicalMaterial material;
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
#endif`,kE=`uniform sampler2D dfgLUT;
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
}`,VE=`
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
#endif`,GE=`#if defined( RE_IndirectDiffuse )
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
#endif`,HE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,XE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ZE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,KE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$E=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,JE=`#if defined( USE_POINTS_UV )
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
#endif`,QE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n2=`#if defined( USE_MORPHCOLORS )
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
#endif`,i2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r2=`#ifdef USE_MORPHTARGETS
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
#endif`,s2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h2=`#ifdef USE_NORMALMAP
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
#endif`,f2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E2=`float getShadowMask() {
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
}`,C2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R2=`#ifdef USE_SKINNING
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
#endif`,P2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I2=`#ifdef USE_SKINNING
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
#endif`,D2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F2=`#ifdef USE_TRANSMISSION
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
#endif`,U2=`#ifdef USE_TRANSMISSION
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
#endif`,B2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H2=`uniform sampler2D t2D;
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
}`,W2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X2=`uniform float backgroundBlurriness;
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
}`,q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j2=`#include <common>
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
}`,Z2=`#if DEPTH_PACKING == 3200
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
}`,K2=`#define DISTANCE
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
}`,$2=`#define DISTANCE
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
}`,J2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eC=`uniform float scale;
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
}`,tC=`uniform vec3 diffuse;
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
}`,nC=`#include <common>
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
}`,iC=`uniform vec3 diffuse;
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
}`,rC=`#define LAMBERT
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
}`,sC=`#define LAMBERT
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
}`,oC=`#define MATCAP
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
}`,aC=`#define MATCAP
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
}`,lC=`#define NORMAL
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
}`,cC=`#define NORMAL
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
}`,uC=`#define PHONG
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
}`,hC=`#define PHONG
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
}`,fC=`#define STANDARD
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
}`,dC=`#define STANDARD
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
}`,pC=`#define TOON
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
}`,mC=`#define TOON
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
}`,gC=`uniform float size;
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
}`,_C=`uniform vec3 diffuse;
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
}`,xC=`#include <common>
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
}`,vC=`uniform vec3 color;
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
}`,yC=`uniform float rotation;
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
}`,SC=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:HA,alphahash_pars_fragment:WA,alphamap_fragment:XA,alphamap_pars_fragment:qA,alphatest_fragment:YA,alphatest_pars_fragment:jA,aomap_fragment:ZA,aomap_pars_fragment:KA,batching_pars_vertex:$A,batching_vertex:JA,begin_vertex:QA,beginnormal_vertex:eE,bsdfs:tE,iridescence_fragment:nE,bumpmap_pars_fragment:iE,clipping_planes_fragment:rE,clipping_planes_pars_fragment:sE,clipping_planes_pars_vertex:oE,clipping_planes_vertex:aE,color_fragment:lE,color_pars_fragment:cE,color_pars_vertex:uE,color_vertex:hE,common:fE,defaultnormal_vertex:dE,displacementmap_pars_vertex:pE,displacementmap_vertex:mE,emissivemap_fragment:gE,emissivemap_pars_fragment:_E,colorspace_fragment:xE,colorspace_pars_fragment:vE,envmap_fragment:yE,envmap_common_pars_fragment:SE,envmap_pars_fragment:ME,envmap_pars_vertex:bE,envmap_physical_pars_fragment:NE,envmap_vertex:wE,fog_vertex:TE,fog_pars_vertex:AE,fog_fragment:EE,fog_pars_fragment:CE,gradientmap_pars_fragment:RE,lightmap_pars_fragment:PE,lights_lambert_fragment:IE,lights_lambert_pars_fragment:DE,lights_pars_begin:LE,lights_toon_fragment:OE,lights_toon_pars_fragment:FE,lights_phong_fragment:UE,lights_phong_pars_fragment:BE,lights_physical_fragment:zE,lights_physical_pars_fragment:kE,lights_fragment_begin:VE,lights_fragment_maps:GE,lights_fragment_end:HE,lightprobes_pars_fragment:WE,logdepthbuf_fragment:XE,logdepthbuf_pars_fragment:qE,logdepthbuf_pars_vertex:YE,logdepthbuf_vertex:jE,map_fragment:ZE,map_pars_fragment:KE,map_particle_fragment:$E,map_particle_pars_fragment:JE,metalnessmap_fragment:QE,metalnessmap_pars_fragment:e2,morphinstance_vertex:t2,morphcolor_vertex:n2,morphnormal_vertex:i2,morphtarget_pars_vertex:r2,morphtarget_vertex:s2,normal_fragment_begin:o2,normal_fragment_maps:a2,normal_pars_fragment:l2,normal_pars_vertex:c2,normal_vertex:u2,normalmap_pars_fragment:h2,clearcoat_normal_fragment_begin:f2,clearcoat_normal_fragment_maps:d2,clearcoat_pars_fragment:p2,iridescence_pars_fragment:m2,opaque_fragment:g2,packing:_2,premultiplied_alpha_fragment:x2,project_vertex:v2,dithering_fragment:y2,dithering_pars_fragment:S2,roughnessmap_fragment:M2,roughnessmap_pars_fragment:b2,shadowmap_pars_fragment:w2,shadowmap_pars_vertex:T2,shadowmap_vertex:A2,shadowmask_pars_fragment:E2,skinbase_vertex:C2,skinning_pars_vertex:R2,skinning_vertex:P2,skinnormal_vertex:I2,specularmap_fragment:D2,specularmap_pars_fragment:L2,tonemapping_fragment:N2,tonemapping_pars_fragment:O2,transmission_fragment:F2,transmission_pars_fragment:U2,uv_pars_fragment:B2,uv_pars_vertex:z2,uv_vertex:k2,worldpos_vertex:V2,background_vert:G2,background_frag:H2,backgroundCube_vert:W2,backgroundCube_frag:X2,cube_vert:q2,cube_frag:Y2,depth_vert:j2,depth_frag:Z2,distance_vert:K2,distance_frag:$2,equirect_vert:J2,equirect_frag:Q2,linedashed_vert:eC,linedashed_frag:tC,meshbasic_vert:nC,meshbasic_frag:iC,meshlambert_vert:rC,meshlambert_frag:sC,meshmatcap_vert:oC,meshmatcap_frag:aC,meshnormal_vert:lC,meshnormal_frag:cC,meshphong_vert:uC,meshphong_frag:hC,meshphysical_vert:fC,meshphysical_frag:dC,meshtoon_vert:pC,meshtoon_frag:mC,points_vert:gC,points_frag:_C,shadow_vert:xC,shadow_frag:vC,sprite_vert:yC,sprite_frag:SC},qc=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xa(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:Lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:si,blending:Po});s.uniforms.tEquirect.value=t;let o=new Rt(r,s),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=nn),new Za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},_d=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Za(1,10,null),this._boxMesh=new Rt(new Xa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ds||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iy(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Py(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Py(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xd(i,e,t){return new qc(i,{minFilter:ps,generateMipmaps:e,type:Ni,colorSpace:hc,depthBuffer:t})}function tl(i,e,t){return new Wt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:si,blending:Po,depthTest:!1,depthWrite:!1})}function Py(i){return tl(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Iy(i){return tl(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var MC=256,Dy=256,bC=512,G0=class{constructor(e){this._cubeMapGenerator=new _d(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(dd(6/s),16),MC),a=Math.min(2*o,Dy),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=xd(o,!1,!1),n.texture.minFilter=nn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wC());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ds||e.mapping===Ws?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(dd(r),Dy),bC);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xd(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function wC(){return tl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},qr={basic:{uniforms:Xn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Xn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Xn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Xn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Xn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new vt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Xn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Xn([Oe.points,Oe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Xn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Xn([Oe.common,Oe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Xn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Xn([Oe.sprite,Oe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Xn([Oe.common,Oe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Xn([Oe.lights,Oe.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};qr.physical={uniforms:Xn([qr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var md={r:0,b:0,g:0},TC=new Et,Jy=new st;Jy.set(-1,0,0,0,1,0,0,0,1);function AC(i,e,t,n,r,s){let o=new vt(0),a=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function g(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let x=w.mapping;(x===ds||x===Ws||x===Oc||x===Fc)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=e.get(w)}return w}function m(b){let w=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let M=b.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==M){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new G0(i)),x.renderTarget=p.fromTexture(w,M,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function _(b){let w=!1,x=g(b);x===null?y(o,a):x&&x.isColor&&(y(x,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,w){let x=g(w);x&&x.isCubeTexture?(c===void 0&&(c=new Rt(new Xa(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Lo(qr.backgroundCube.uniforms),vertexShader:qr.backgroundCube.vertexShader,fragmentShader:qr.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(TC.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jy),c.material.toneMapped=xt.getTransfer(x.colorSpace)!==At,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Rt(new fs(2,2),new Wt({name:"BackgroundMaterial",uniforms:Lo(qr.background.uniforms),vertexShader:qr.background.vertexShader,fragmentShader:qr.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=xt.getTransfer(x.colorSpace)!==At,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,w){b.getRGB(md,I0(i)),t.buffers.color.setClear(md.r,md.g,md.b,w,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,y(o,a)},render:_,addToRenderList:v,dispose:S}}function EC(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(I,L,D,U,B){let q=!1,k=f(I,U,D,L);s!==k&&(s=k,c(s.object)),q=d(I,U,D,B),q&&p(I,U,D,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(I,L,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,L,D,U){let B=U.wireframe===!0,q=n[L.id];q===void 0&&(q={},n[L.id]=q);let k=I.isInstancedMesh===!0?I.id:0,G=q[k];G===void 0&&(G={},q[k]=G);let N=G[D.id];N===void 0&&(N={},G[D.id]=N);let P=N[B];return P===void 0&&(P=h(l()),N[B]=P),P}function h(I){let L=[],D=[],U=[];for(let B=0;B<t;B++)L[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:U,object:I,attributes:{},index:null}}function d(I,L,D,U){let B=s.attributes,q=L.attributes,k=0,G=D.getAttributes();for(let N in G)if(G[N].location>=0){let re=B[N],ge=q[N];if(ge===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),re===void 0||re.attribute!==ge||ge&&re.data!==ge.data)return!0;k++}return s.attributesNum!==k||s.index!==U}function p(I,L,D,U){let B={},q=L.attributes,k=0,G=D.getAttributes();for(let N in G)if(G[N].location>=0){let re=q[N];re===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));let ge={};ge.attribute=re,re&&re.data&&(ge.data=re.data),B[N]=ge,k++}s.attributes=B,s.attributesNum=k,s.index=U}function g(){let I=s.newAttributes;for(let L=0,D=I.length;L<D;L++)I[L]=0}function m(I){_(I,0)}function _(I,L){let D=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;D[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),B[I]!==L&&(i.vertexAttribDivisor(I,L),B[I]=L)}function v(){let I=s.newAttributes,L=s.enabledAttributes;for(let D=0,U=L.length;D<U;D++)L[D]!==I[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function y(I,L,D,U,B,q,k){k===!0?i.vertexAttribIPointer(I,L,D,B,q):i.vertexAttribPointer(I,L,D,U,B,q)}function S(I,L,D,U){g();let B=U.attributes,q=D.getAttributes(),k=L.defaultAttributeValues;for(let G in q){let N=q[G];if(N.location>=0){let P=B[G];if(P===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(P=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(P=I.instanceColor)),P!==void 0){let re=P.normalized,ge=P.itemSize,Te=e.get(P);if(Te===void 0)continue;let j=Te.buffer,ue=Te.type,J=Te.bytesPerElement,ie=ue===i.INT||ue===i.UNSIGNED_INT||P.gpuType===Pf;if(P.isInterleavedBufferAttribute){let Q=P.data,ae=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,He=P.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let fe=0;fe<N.locationSize;fe++)_(N.location+fe,Q.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<N.locationSize;fe++)m(N.location+fe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let fe=0;fe<N.locationSize;fe++)y(N.location+fe,ge/N.locationSize,ue,re,ae*J,(He+ge/N.locationSize*fe)*J,ie)}else{if(P.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)_(N.location+Q,P.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Q=0;Q<N.locationSize;Q++)m(N.location+Q);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Q=0;Q<N.locationSize;Q++)y(N.location+Q,ge/N.locationSize,ue,re,ge*J,ge/N.locationSize*Q*J,ie)}}else if(k!==void 0){let re=k[G];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(N.location,re);break;case 3:i.vertexAttrib3fv(N.location,re);break;case 4:i.vertexAttrib4fv(N.location,re);break;default:i.vertexAttrib1fv(N.location,re)}}}}v()}function b(){E();for(let I in n){let L=n[I];for(let D in L){let U=L[D];for(let B in U){let q=U[B];for(let k in q)u(q[k].object),delete q[k];delete U[B]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let D in L){let U=L[D];for(let B in U){let q=U[B];for(let k in q)u(q[k].object),delete q[k];delete U[B]}}delete n[I.id]}function x(I){for(let L in n){let D=n[L];for(let U in D){let B=D[U];if(B[I.id]===void 0)continue;let q=B[I.id];for(let k in q)u(q[k].object),delete q[k];delete B[I.id]}}}function M(I){for(let L in n){let D=n[L],U=I.isInstancedMesh===!0?I.id:0,B=D[U];if(B!==void 0){for(let q in B){let k=B[q];for(let G in k)u(k[G].object),delete k[G];delete B[q]}delete D[U],Object.keys(D).length===0&&delete n[L]}}}function E(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function CC(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function RC(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==ai&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Wn&&x!==oi&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:b,samples:w}}function PC(i){let e=this,t=null,n=0,r=!1,s=!1,o=new pr,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,_=i.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,y=v*4,S=_.clippingState||null;l.value=S,S=u(p,h,y,d);for(let b=0;b!==y;++b)S[b]=t[b];_.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=d+g*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let y=0,S=d;y!==g;++y,S+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Ly=256,IC=3,DC=20,Qy=256,e1=16,LC=3,NC=new Y,OC=new vt,vd=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _d(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=NC}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(OC));let m=new Za(n,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ly,dd(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Ws?this._setSize(e.image.length===0?Ly:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xd(e,!1,!1),n=Math.log2(e)-IC;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=FC(),this._integrationMaterial=UC());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/e1);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-LC)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=BC());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function FC(){return tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qy}u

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
	`)}function UC(){return tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e1}},`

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
	`)}function BC(){return tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DC}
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
	`)}function zC(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Oc||d===Fc)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let g=new qc(p.height);return g.fromEquirectangularTexture(i,h),e.set(h,g),h.addEventListener("dispose",c),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Oc||d===Fc,g=d===ds||d===Ws;if(p||g){let m=t.get(h),_=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new vd(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new vd(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Oc?h.mapping=ds:d===Fc&&(h.mapping=Ws),h}function l(h){let d=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function kC(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ur("WebGLRenderer: "+n+" extension not supported."),r}}}function VC(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let g=s.get(p);g&&(e.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return r[g.id]!==void 0||(g.addEventListener("dispose",a),r[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],i.ARRAY_BUFFER)}function f(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=g!==null?g.count:m.count-1,y=m.count>=65535?xc:_c,S=new y(Math.ceil(v/3)*6,1),b=S.array;if(g!==null){let x=g.array;_=g.version;for(let M=0,E=0;M<v;M+=3){let A=x[M+0],I=x[M+1],L=x[M+2];b[E++]=A,b[E++]=I,b[E++]=I,b[E++]=L,b[E++]=L,b[E++]=A}}else{_=m.version;for(let x=0,M=0;x<v;x+=3){let E=x+0,A=x+1,I=x+2;b[M++]=E,b[M++]=A,b[M++]=A,b[M++]=I,b[M++]=I,b[M++]=E}}S.version=_;let w=s.get(p);w&&e.remove(w),s.set(p,S)}function h(p){let g=s.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let g=r[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function GC(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let g=0;for(let m=0;m<d;m++)g+=h[m];t.update(g,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function HC(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function WC(i,e,t){let n=new WeakMap,r=new nt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let E=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let S=a.attributes.position.count*y,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*b*4*f),x=new pc(w,S,b,f);x.type=oi,x.needsUpdate=!0;let M=y*4;for(let A=0;A<f;A++){let I=m[A],L=_[A],D=v[A],U=S*b*4*A;for(let B=0;B<I.count;B++){let q=B*M;d===!0&&(r.fromBufferAttribute(I,B),w[U+q+0]=r.x,w[U+q+1]=r.y,w[U+q+2]=r.z,w[U+q+3]=0),p===!0&&(r.fromBufferAttribute(L,B),w[U+q+4]=r.x,w[U+q+5]=r.y,w[U+q+6]=r.z,w[U+q+7]=0),g===!0&&(r.fromBufferAttribute(D,B),w[U+q+8]=r.x,w[U+q+9]=r.y,w[U+q+10]=r.z,w[U+q+11]=D.itemSize===4?r.w:1)}}h={count:f,texture:x,size:new Ne(S,b)},n.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function XC(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var qC={[c0]:"LINEAR_TONE_MAPPING",[u0]:"REINHARD_TONE_MAPPING",[h0]:"CINEON_TONE_MAPPING",[f0]:"ACES_FILMIC_TONE_MAPPING",[p0]:"AGX_TONE_MAPPING",[m0]:"NEUTRAL_TONE_MAPPING",[d0]:"CUSTOM_TONE_MAPPING"};function YC(i,e,t,n,r,s){let o=new Pn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new xi;u.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ii([0,2,0,0,2,0],2));let f=new ff({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Rt(u,f),d=new Dc(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,v=null,y=[],S=!1,b=performance.now();this.setSize=function(w,x){o.setSize(w,x),a!==null&&a.setSize(w,x),l!==null&&l.setSize(w,x);for(let M=0;M<y.length;M++){let E=y[M];E.setSize&&E.setSize(w,x)}},this.setEffects=function(w){y=w,S=y.length>0&&y[0].isRenderPass===!0;let x=o.width,M=o.height;y.length>0&&a===null&&(a=new Pn(x,M,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(x,M,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&y.some(A=>A.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new gr(x,M),s===!0&&(c.format=Wr,c.type=Do)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let A=0;A<y.length;A++){let I=y[A];I.setSize&&I.setSize(x,M),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Hr&&y.length===0)return!1;if(v=x,x!==null){let M=x.width,E=x.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return S===!1&&w.setRenderTarget(o),_=w.toneMapping,w.toneMapping=Hr,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=_,m=!0;let x=performance.now(),M=(x-b)/1e3;b=x;let E=o,A=a;for(let I=0;I<y.length;I++){let L=y[I];L.enabled!==!1&&(L.render(w,A,E,M),L.needsSwap!==!1&&(E=A,A=A===a?l:a))}if(p!==w.outputColorSpace||g!==w.toneMapping){p=w.outputColorSpace,g=w.toneMapping,f.defines={},xt.getTransfer(p)===At&&(f.defines.SRGB_TRANSFER="");let I=qC[g];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(v),w.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var t1=new ri,n1=new gr(1,1),i1=new yc(1),r1=new pc,s1=new tf,o1=new vc,Ny=[],Oy=[],Fy=new Float32Array(16),Uy=new Float32Array(9),By=new Float32Array(4);function nl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ny[r];if(s===void 0&&(s=new Float32Array(r),Ny[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sd(i,e){let t=Oy[e];t===void 0&&(t=new Int32Array(e),Oy[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jC(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ZC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function KC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function $C(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function JC(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,n))return;By.set(n),i.uniformMatrix2fv(this.addr,!1,By),bn(t,n)}}function QC(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,n))return;Uy.set(n),i.uniformMatrix3fv(this.addr,!1,Uy),bn(t,n)}}function eR(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,n))return;Fy.set(n),i.uniformMatrix4fv(this.addr,!1,Fy),bn(t,n)}}function tR(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function iR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function rR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function sR(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function oR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function aR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function lR(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function Md(i){return i.version===0&&(i.compareFunction=A0,i.needsUpdate=!0),i}function cR(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Md(n1):s=t1,t.setTexture2D(e||s,r)}function uR(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||s1,r)}function hR(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Md(i1):s=o1,t.setTextureCube(e||s,r)}function fR(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||r1,r)}function dR(i){switch(i){case 5126:return jC;case 35664:return ZC;case 35665:return KC;case 35666:return $C;case 35674:return JC;case 35675:return QC;case 35676:return eR;case 5124:case 35670:return tR;case 35667:case 35671:return nR;case 35668:case 35672:return iR;case 35669:case 35673:return rR;case 5125:return sR;case 36294:return oR;case 36295:return aR;case 36296:return lR;case 35678:case 36198:case 36298:case 36306:case 35682:return cR;case 35679:case 36299:case 36307:return uR;case 35680:case 36300:case 36308:case 36293:return hR;case 36289:case 36303:case 36311:case 36292:return fR}}function pR(i,e){i.uniform1fv(this.addr,e)}function mR(i,e){let t=nl(e,this.size,2);i.uniform2fv(this.addr,t)}function gR(i,e){let t=nl(e,this.size,3);i.uniform3fv(this.addr,t)}function _R(i,e){let t=nl(e,this.size,4);i.uniform4fv(this.addr,t)}function xR(i,e){let t=nl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vR(i,e){let t=nl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yR(i,e){let t=nl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function SR(i,e){i.uniform1iv(this.addr,e)}function MR(i,e){i.uniform2iv(this.addr,e)}function bR(i,e){i.uniform3iv(this.addr,e)}function wR(i,e){i.uniform4iv(this.addr,e)}function TR(i,e){i.uniform1uiv(this.addr,e)}function AR(i,e){i.uniform2uiv(this.addr,e)}function ER(i,e){i.uniform3uiv(this.addr,e)}function CR(i,e){i.uniform4uiv(this.addr,e)}function RR(i,e,t){let n=this.cache,r=e.length,s=Sd(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Md(n1):o=t1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function PR(i,e,t){let n=this.cache,r=e.length,s=Sd(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||s1,s[o])}function IR(i,e,t){let n=this.cache,r=e.length,s=Sd(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Md(i1):o=o1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function DR(i,e,t){let n=this.cache,r=e.length,s=Sd(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||r1,s[o])}function LR(i){switch(i){case 5126:return pR;case 35664:return mR;case 35665:return gR;case 35666:return _R;case 35674:return xR;case 35675:return vR;case 35676:return yR;case 5124:case 35670:return SR;case 35667:case 35671:return MR;case 35668:case 35672:return bR;case 35669:case 35673:return wR;case 5125:return TR;case 36294:return AR;case 36295:return ER;case 36296:return CR;case 35678:case 36198:case 36298:case 36306:case 35682:return RR;case 35679:case 36299:case 36307:return PR;case 35680:case 36300:case 36308:case 36293:return IR;case 36289:case 36303:case 36311:case 36292:return DR}}var H0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dR(t.type)}},W0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LR(t.type)}},X0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},k0=/(\w+)(\])?(\[|\.)?/g;function zy(i,e){i.seq.push(e),i.map[e.id]=e}function NR(i,e,t){let n=i.name,r=n.length;for(k0.lastIndex=0;;){let s=k0.exec(n),o=k0.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){zy(t,c===void 0?new H0(a,i,e):new W0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new X0(a),zy(t,f)),t=f}}}var el=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);NR(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function ky(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var OR=37297,FR=0;function UR(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vy=new st;function BR(i){xt._getMatrix(Vy,xt.workingColorSpace,i);let e=`mat3( ${Vy.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case fc:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gy(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+UR(i.getShaderSource(e),a)}else return s}function zR(i,e){let t=BR(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kR={[c0]:"Linear",[u0]:"Reinhard",[h0]:"Cineon",[f0]:"ACESFilmic",[p0]:"AgX",[m0]:"Neutral",[d0]:"Custom"};function VR(i,e){let t=kR[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gd=new Y;function GR(){xt.getLuminanceCoefficients(gd);let i=gd.x.toFixed(4),e=gd.y.toFixed(4),t=gd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HR(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xc).join(`
`)}function WR(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function XR(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xc(i){return i!==""}function Hy(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wy(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qR=/^[ \t]*#include +<([\w\d./]+)>/gm;function q0(i){return i.replace(qR,YR)}function YR(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return q0(t)}var jR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xy(i){return i.replace(jR,ZR)}function ZR(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qy(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var KR={[Ro]:"SHADOWMAP_TYPE_PCF",[Ka]:"SHADOWMAP_TYPE_VSM"};function $R(i){return KR[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JR={[Ws]:"ENVMAP_MODE_REFRACTION"};function QR(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":JR[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e3={[l0]:"ENVMAP_BLENDING_MULTIPLY",[ay]:"ENVMAP_BLENDING_MIX",[ly]:"ENVMAP_BLENDING_ADD"};function t3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":e3[i.combine]||"ENVMAP_BLENDING_NONE"}function n3(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$R(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=QR(t),f=t3(t),h=HR(t),d=WR(s),p=r.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xc).join(`
`),m.length>0&&(m+=`
`)):(g=[qy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xc).join(`
`),m=[qy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hr?"#define TONE_MAPPING":"",t.toneMapping!==Hr?ot.tonemapping_pars_fragment:"",t.toneMapping!==Hr?VR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,zR("linearToOutputTexel",t.outputColorSpace),GR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xc).join(`
`)),o=q0(o),o=Hy(o,t),o=Wy(o,t),a=q0(a),a=Hy(a,t),a=Wy(a,t),o=Xy(o),a=Xy(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===E0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===E0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,y=_+m+a,S=ky(r,r.VERTEX_SHADER,v),b=ky(r,r.FRAGMENT_SHADER,y);r.attachShader(p,S),r.attachShader(p,b),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(p)||"",L=r.getShaderInfoLog(S)||"",D=r.getShaderInfoLog(b)||"",U=I.trim(),B=L.trim(),q=D.trim(),k=!0,G=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,S,b);else{let N=Gy(r,S,"vertex"),P=Gy(r,b,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+N+`
`+P)}else U!==""?et("WebGLProgram: Program Info Log:",U):(B===""||q==="")&&(G=!1);G&&(A.diagnostics={runnable:k,programLog:U,vertexShader:{log:B,prefix:g},fragmentShader:{log:q,prefix:m}})}r.deleteShader(S),r.deleteShader(b),x=new el(r,p),M=XR(r,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(p,OR)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=FR++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=b,this}var i3=0,Y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new j0(e),t.set(e,n)),n}},j0=class{constructor(e){this.id=i3++,this.code=e,this.usedTimes=0}};function r3(i){return i===Xs||i===Vc||i===Gc}function s3(i,e,t,n,r,s){let o=new mc,a=new Y0,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,E,A,I,L){let D=A.fog,U=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||B,q),G=h[x.type],N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&et("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let P=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,re=P!==void 0?P.length:0,ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let Te,j,ue,J;if(G){let he=qr[G];Te=he.vertexShader,j=he.fragmentShader}else{Te=x.vertexShader,j=x.fragmentShader;let he=a.getVertexShaderStage(x),Ee=a.getFragmentShaderStage(x);a.update(x,he,Ee),ue=he.id,J=Ee.id}let ie=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ae=I.isInstancedMesh===!0,He=I.isBatchedMesh===!0,fe=!!x.map,De=!!x.matcap,Ce=!!k,le=Ce&&k.isPMREMTexture===!0,we=!!x.aoMap,Le=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,Be=!!x.normalMap,Ye=!!x.displacementMap,ke=!!x.emissiveMap,Ve=!!x.metalnessMap,it=!!x.roughnessMap,Ze=x.anisotropy>0,z=x.clearcoat>0,Ue=x.diffuseRoughness>0,$e=x.dispersion>0,Je=x.retroreflectivity>0,xe=x.iridescence>0,ct=x.sheen>0,We=x.transmission>0,Se=Ze&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,O=z&&!!x.clearcoatRoughnessMap,$=Ue&&!!x.diffuseRoughnessMap,W=xe&&!!x.iridescenceMap,oe=xe&&!!x.iridescenceThicknessMap,de=ct&&!!x.sheenColorMap,X=ct&&!!x.sheenRoughnessMap,ee=!!x.specularMap,ve=!!x.specularColorMap,Re=!!x.specularIntensityMap,F=We&&!!x.transmissionMap,se=We&&!!x.thicknessMap,_e=!!x.gradientMap,Me=!!x.alphaMap,Ae=x.alphaTest>0,pe=!!x.alphaHash,be=!!x.extensions,ce=Hr;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ce=i.toneMapping);let me=le?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ye={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:j,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:He,batchingColor:He&&I._colorsTexture!==null,instancing:ae,instancingColor:ae&&I.instanceColor!==null,instancingMorph:ae&&I.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:fe,matcap:De,envMap:Ce,envMapMode:Ce&&k.mapping,envMapPMREM:le,envMapMaxLod:le?me.length-1:null,envMapSize:le?me[0].width:null,aoMap:we,lightMap:Le,bumpMap:Z,normalMap:Be,displacementMap:Ye,emissiveMap:ke,normalMapObjectSpace:Be&&x.normalMapType===hy,normalMapTangentSpace:Be&&x.normalMapType===w0,packedNormalMap:Be&&x.normalMapType===w0&&r3(x.normalMap.format),metalnessMap:Ve,roughnessMap:it,anisotropy:Ze,anisotropyMap:Se,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:O,diffuseRoughness:Ue,diffuseRoughnessMap:$,dispersion:$e,retroreflection:Je,iridescence:xe,iridescenceMap:W,iridescenceThicknessMap:oe,sheen:ct,sheenColorMap:de,sheenRoughnessMap:X,specularMap:ee,specularColorMap:ve,specularIntensityMap:Re,transmission:We,transmissionMap:F,thicknessMap:se,gradientMap:_e,opaque:x.transparent===!1&&x.blending===$a&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ae,alphaHash:pe,combine:x.combine,mapUv:fe&&d(x.map.channel),aoMapUv:we&&d(x.aoMap.channel),lightMapUv:Le&&d(x.lightMap.channel),bumpMapUv:Z&&d(x.bumpMap.channel),normalMapUv:Be&&d(x.normalMap.channel),displacementMapUv:Ye&&d(x.displacementMap.channel),emissiveMapUv:ke&&d(x.emissiveMap.channel),metalnessMapUv:Ve&&d(x.metalnessMap.channel),roughnessMapUv:it&&d(x.roughnessMap.channel),anisotropyMapUv:Se&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:W&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:de&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(x.sheenRoughnessMap.channel),specularMapUv:ee&&d(x.specularMap.channel),specularColorMapUv:ve&&d(x.specularColorMap.channel),specularIntensityMapUv:Re&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:se&&d(x.thicknessMap.channel),alphaMapUv:Me&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Be||Ze),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(fe||Me),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(he=>he.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:fe&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===er,flipSided:x.side===si,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function g(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)M.push(E),M.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(M,x),_(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=h[x.type],E;if(M){let A=qr[M];E=pd.clone(A.uniforms)}else E=x.uniforms;return E}function y(x,M){let E=u.get(M);return E!==void 0?++E.usedTimes:(E=new n3(i,M,x,r),c.push(E),u.set(M,E)),E}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:w}}function o3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function a3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jy(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,g,m,_){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:_},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=m,v.group=_),e++,v}function l(h,d,p,g,m,_,v){v.reversedDepth===!0&&(m=-m);let y=a(h,d,p,g,m,_);p.transmission>0?n.push(y):p.transparent===!0?r.push(y):t.push(y)}function c(h,d,p,g,m,_){let v=a(h,d,p,g,m,_);p.transmission>0?n.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||a3),n.length>1&&n.sort(d||Yy),r.length>1&&r.sort(d||Yy)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function l3(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new jy,i.set(n,[o])):r>=s.length?(o=new jy,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function c3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new vt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function u3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var h3=0;function f3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function d3(i){let e=new c3,t=u3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new Y,s=new Et,o=new Et;function a(c){let u=0,f=0,h=0,d=0,p=0,g=0,m=0,_=0,v=0,y=0,S=0,b=0,w=0,x=0,M=0,E=0;c.sort(f3);for(let I=0,L=c.length;I<L;I++){let D=c[I],U=D.color,B=D.intensity,q=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xs?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*B,f+=U.g*B,h+=U.b*B;else if(D.isSunLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,P=t.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[p]=P,n.sunShadowMap[p]=k;let re=N.getViewportCount();for(let ge=0;ge<re;ge++)n.sunShadowMatrix[g+ge]=N.getMatrix(ge),n.sunShadowCascade[g+ge]=N._cascadeData[ge];g+=re,p++}n.sun[d]=G,d++}else if(D.isDirectionalLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,P=t.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize=N.mapSize,n.directionalShadow[m]=P,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=D.shadow.matrix,b++}n.directional[m]=G,m++}else if(D.isSpotLight){let G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(U).multiplyScalar(B),G.distance=q,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[v]=G;let N=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,N.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[v]=N.matrix,D.castShadow){let P=t.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize=N.mapSize,n.spotShadow[v]=P,n.spotShadowMap[v]=k,x++}v++}else if(D.isRectAreaLight){let G=e.get(D);G.color.copy(U).multiplyScalar(B),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=G,y++}else if(D.isPointLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let N=D.shadow,P=t.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize=N.mapSize,P.shadowCameraNear=N.camera.near,P.shadowCameraFar=N.camera.far,n.pointShadow[_]=P,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=D.shadow.matrix,w++}n.point[_]=G,_++}else if(D.isHemisphereLight){let G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(B),G.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[S]=G,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==_||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==b||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=_,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,A.sunLength=d,A.directionalLength=m,A.pointLength=_,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=b,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=M,n.version=h3++)}function l(c,u){let f=0,h=0,d=0,p=0,g=0,m=0,_=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let S=c[v];if(S.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(_),f++}else if(S.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),h++}else if(S.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),p++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(_),o.identity(),s.copy(S.matrixWorld),s.premultiply(_),o.extractRotation(s),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(_),d++}else if(S.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function Zy(i){let e=new d3(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function p3(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Zy(i),e.set(r,[a])):s>=o.length?(a=new Zy(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var m3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g3=`uniform sampler2D shadow_pass;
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
}`,_3=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],x3=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Ky=new Et,Wc=new Y,V0=new Y;function v3(i,e,t){let n=new ks,r=new Ne,s=new Ne,o=new nt,a=new df,l=new pf,c={},u=t.maxTextureSize,f={[Gr]:si,[si]:Gr,[er]:er},h=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:m3,fragmentShader:g3}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new xi;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Rt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let _=this.type;this.render=function(w,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Gv&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let E=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Po),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=_!==this.type;D&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=w.length;U<B;U++){let q=w[U],k=q.shadow;if(k===void 0){et("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let G=k.getFrameExtents();r.multiply(G),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,k.mapSize.y=s.y));let N=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=N,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ka){if(q.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Pn(r.x,r.y,{format:Xs,type:Ni,minFilter:nn,magFilter:nn,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new gr(r.x,r.y,oi),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=Br,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt}else q.isPointLight?(k.map=new qc(r.x),k.map.depthTexture=new yc(r.x,Li)):(k.map=new Pn(r.x,r.y),k.map.depthTexture=new gr(r.x,r.y,Li)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=Br,this.type===Ro?(k.map.depthTexture.compareFunction=N?T0:Hc,k.map.depthTexture.minFilter=nn,k.map.depthTexture.magFilter=nn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let P=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,M);let re=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let ge=0;ge<P;ge++){let Te=k.getCamera(ge);if(q.isPointLight){let j=k.camera,ue=k.matrix,J=q.distance||j.far;J!==j.far&&(j.far=J,j.updateProjectionMatrix()),Wc.setFromMatrixPosition(q.matrixWorld),j.position.copy(Wc),V0.copy(j.position),V0.add(_3[ge]),j.up.copy(x3[ge]),j.lookAt(V0),j.updateMatrixWorld(),ue.makeTranslation(-Wc.x,-Wc.y,-Wc.z),Ky.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ky,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(ge);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),L.viewport(o)}n=k.getFrustum(ge),S(x,M,Te,q,re,this.type)}k.isPointLightShadow!==!0&&this.type===Ka&&v(k,M),k.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(E,A,I)};function v(w,x){let M=e.update(g);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pn(r.x,r.y,{format:Xs,type:Ni}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,h,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,d,g,null)}function y(w,x,M,E){let A=null,I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,D=x.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let B=U[D];B===void 0&&(B=A.clone(),U[D]=B,x.addEventListener("dispose",b)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,E===Ka?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=M}return A}function S(w,x,M,E,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Ka)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let U=e.update(w),B=w.material;if(Array.isArray(B)){let q=U.groups;for(let k=0,G=q.length;k<G;k++){let N=q[k],P=B[N.materialIndex];if(P&&P.visible){let re=y(w,P,E,I);w.onBeforeShadow(i,w,x,M,U,re,N),i.renderBufferDirect(M,null,U,re,w,N),w.onAfterShadow(i,w,x,M,U,re,N)}}}else if(B.visible){let q=y(w,B,E,I);w.onBeforeShadow(i,w,x,M,U,q,null),i.renderBufferDirect(M,null,U,q,w,null),w.onAfterShadow(i,w,x,M,U,q,null)}}let D=w.children;for(let U=0,B=D.length;U<B;U++)S(D[U],x,M,E,A,I)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let E=c[M],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function y3(i,e){function t(){let F=!1,se=new nt,_e=null,Me=new nt(0,0,0,0);return{setMask:function(Ae){_e!==Ae&&!F&&(i.colorMask(Ae,Ae,Ae,Ae),_e=Ae)},setLocked:function(Ae){F=Ae},setClear:function(Ae,pe,be,ce,me){me===!0&&(Ae*=ce,pe*=ce,be*=ce),se.set(Ae,pe,be,ce),Me.equals(se)===!1&&(i.clearColor(Ae,pe,be,ce),Me.copy(se))},reset:function(){F=!1,_e=null,Me.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,_e=null,Me=null,Ae=null;return{setReversed:function(pe){if(se!==pe){let be=e.get("EXT_clip_control");pe?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),se=pe;let ce=Ae;Ae=null,this.setClear(ce)}},getReversed:function(){return se},setTest:function(pe){pe?Q(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(pe){_e!==pe&&!F&&(i.depthMask(pe),_e=pe)},setFunc:function(pe){if(se&&(pe=My[pe]),Me!==pe){switch(pe){case Gh:i.depthFunc(i.NEVER);break;case Hh:i.depthFunc(i.ALWAYS);break;case Wh:i.depthFunc(i.LESS);break;case Ba:i.depthFunc(i.LEQUAL);break;case Xh:i.depthFunc(i.EQUAL);break;case qh:i.depthFunc(i.GEQUAL);break;case Yh:i.depthFunc(i.GREATER);break;case jh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=pe}},setLocked:function(pe){F=pe},setClear:function(pe){Ae!==pe&&(Ae=pe,se&&(pe=1-pe),i.clearDepth(pe))},reset:function(){F=!1,_e=null,Me=null,Ae=null,se=!1}}}function r(){let F=!1,se=null,_e=null,Me=null,Ae=null,pe=null,be=null,ce=null,me=null;return{setTest:function(ye){F||(ye?Q(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(ye){se!==ye&&!F&&(i.stencilMask(ye),se=ye)},setFunc:function(ye,he,Ee){(_e!==ye||Me!==he||Ae!==Ee)&&(i.stencilFunc(ye,he,Ee),_e=ye,Me=he,Ae=Ee)},setOp:function(ye,he,Ee){(pe!==ye||be!==he||ce!==Ee)&&(i.stencilOp(ye,he,Ee),pe=ye,be=he,ce=Ee)},setLocked:function(ye){F=ye},setClear:function(ye){me!==ye&&(i.clearStencil(ye),me=ye)},reset:function(){F=!1,se=null,_e=null,Me=null,Ae=null,pe=null,be=null,ce=null,me=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],g=null,m=!1,_=null,v=null,y=null,S=null,b=null,w=null,x=null,M=new vt(0,0,0),E=0,A=!1,I=null,L=null,D=null,U=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,G=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=G>=2);let P=null,re={},ge=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),j=new nt().fromArray(ge),ue=new nt().fromArray(Te);function J(F,se,_e,Me){let Ae=new Uint8Array(4),pe=i.createTexture();i.bindTexture(F,pe),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<_e;be++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(se+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return pe}let ie={};ie[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Ba),Be(!1),Ye(t0),Q(i.CULL_FACE),Le(Po);function Q(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ae(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function He(F,se){return F===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===se&&h[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),h[i.DRAW_FRAMEBUFFER]=se,h[i.READ_FRAMEBUFFER]=se,!0):h[F]===se?!1:(i.bindFramebuffer(F,se),h[F]=se,!0)}function fe(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),h[F]||null}function De(F,se){let _e=p,Me=!1;if(F){_e=d.get(se),_e===void 0&&(_e=[],d.set(se,_e));let Ae=F.textures;if(_e.length!==Ae.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,be=Ae.length;pe<be;pe++)_e[pe]=i.COLOR_ATTACHMENT0+pe;_e.length=Ae.length,Me=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Me=!0);Me&&i.drawBuffers(_e)}function Ce(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let le={[Io]:i.FUNC_ADD,[Wv]:i.FUNC_SUBTRACT,[Xv]:i.FUNC_REVERSE_SUBTRACT};le[qv]=i.MIN,le[Yv]=i.MAX;let we={[jv]:i.ZERO,[Zv]:i.ONE,[Kv]:i.SRC_COLOR,[o0]:i.SRC_ALPHA,[ny]:i.SRC_ALPHA_SATURATE,[ey]:i.DST_COLOR,[Jv]:i.DST_ALPHA,[$v]:i.ONE_MINUS_SRC_COLOR,[a0]:i.ONE_MINUS_SRC_ALPHA,[ty]:i.ONE_MINUS_DST_COLOR,[Qv]:i.ONE_MINUS_DST_ALPHA,[iy]:i.CONSTANT_COLOR,[ry]:i.ONE_MINUS_CONSTANT_COLOR,[sy]:i.CONSTANT_ALPHA,[oy]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(F,se,_e,Me,Ae,pe,be,ce,me,ye){if(F===Po){m===!0&&(ae(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),F!==Hv){if(F!==_||ye!==A){if((v!==Io||b!==Io)&&(i.blendEquation(i.FUNC_ADD),v=Io,b=Io),ye)switch(F){case $a:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case i0:i.blendFunc(i.ONE,i.ONE);break;case r0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case s0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",F);break}else switch(F){case $a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case i0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case r0:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case s0:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",F);break}y=null,S=null,w=null,x=null,M.set(0,0,0),E=0,_=F,A=ye}return}Ae=Ae||se,pe=pe||_e,be=be||Me,(se!==v||Ae!==b)&&(i.blendEquationSeparate(le[se],le[Ae]),v=se,b=Ae),(_e!==y||Me!==S||pe!==w||be!==x)&&(i.blendFuncSeparate(we[_e],we[Me],we[pe],we[be]),y=_e,S=Me,w=pe,x=be),(ce.equals(M)===!1||me!==E)&&(i.blendColor(ce.r,ce.g,ce.b,me),M.copy(ce),E=me),_=F,A=!1}function Z(F,se){F.side===er?ae(i.CULL_FACE):Q(i.CULL_FACE);let _e=F.side===si;se&&(_e=!_e),Be(_e),F.blending===$a&&F.transparent===!1?Le(Po):Le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let Me=F.stencilWrite;a.setTest(Me),Me&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ve(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Ye(F){F!==kv?(Q(i.CULL_FACE),F!==L&&(F===t0?i.cullFace(i.BACK):F===Vv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),L=F}function ke(F){F!==D&&(k&&i.lineWidth(F),D=F)}function Ve(F,se,_e){F?(Q(i.POLYGON_OFFSET_FILL),(U!==se||B!==_e)&&(U=se,B=_e,o.getReversed()&&(se=-se,_e=-_e),i.polygonOffset(se,_e))):ae(i.POLYGON_OFFSET_FILL)}function it(F){F?Q(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Ze(F){F===void 0&&(F=i.TEXTURE0+q-1),P!==F&&(i.activeTexture(F),P=F)}function z(F,se,_e){_e===void 0&&(P===null?_e=i.TEXTURE0+q-1:_e=P);let Me=re[_e];Me===void 0&&(Me={type:void 0,texture:void 0},re[_e]=Me),(Me.type!==F||Me.texture!==se)&&(P!==_e&&(i.activeTexture(_e),P=_e),i.bindTexture(F,se||ie[F]),Me.type=F,Me.texture=se)}function Ue(){let F=re[P];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Je(){try{i.compressedTexImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function xe(){try{i.texSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ct(){try{i.texSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function R(){try{i.texStorage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function T(){try{i.texStorage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function O(){try{i.texImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function $(){try{i.texImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function W(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function oe(F,se){f[F]!==se&&(i.pixelStorei(F,se),f[F]=se)}function de(F){j.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function X(F){ue.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ue.copy(F))}function ee(F,se){let _e=c.get(se);_e===void 0&&(_e=new WeakMap,c.set(se,_e));let Me=_e.get(F);Me===void 0&&(Me=i.getUniformBlockIndex(se,F.name),i.uniformBlockBinding(se,Me,Me),_e.set(F,Me))}function ve(F,se,_e){let Ae=c.get(se).get(F);l[Ae]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,_e),l[Ae]=_e)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},P=null,re={},h={},l={},d=new WeakMap,p=[],g=null,m=!1,_=null,v=null,y=null,S=null,b=null,w=null,x=null,M=new vt(0,0,0),E=0,A=!1,I=null,L=null,D=null,U=null,B=null,j.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:ae,bindFramebuffer:He,getBoundFramebuffer:fe,drawBuffers:De,useProgram:Ce,setBlending:Le,setMaterial:Z,setFlipSided:Be,setCullFace:Ye,setLineWidth:ke,setPolygonOffset:Ve,setScissorTest:it,activeTexture:Ze,bindTexture:z,unbindTexture:Ue,compressedTexImage2D:$e,compressedTexImage3D:Je,texImage2D:O,texImage3D:$,pixelStorei:oe,getParameter:W,updateUBOMapping:ee,uniformBlockBinding:ve,texStorage2D:R,texStorage3D:T,texSubImage2D:xe,texSubImage3D:ct,compressedTexSubImage2D:We,compressedTexSubImage3D:Se,scissor:de,viewport:X,reset:Re}}function S3(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,T){return m?new OffscreenCanvas(R,T):dc("canvas")}function v(R,T,O){let $=1,W=Se(R);if((W.width>O||W.height>O)&&($=O/Math.max(W.width,W.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let oe=Math.floor($*W.width),de=Math.floor($*W.height);h===void 0&&(h=_(oe,de));let X=T?_(oe,de):h;return X.width=oe,X.height=de,X.getContext("2d").drawImage(R,0,0,oe,de),et("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+oe+"x"+de+")."),X}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),R;return R}function y(R){return R.type===oi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,T,O,$,W,oe=!1){if(R!==null){if(i[R]!==void 0)return i[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;$&&(de=e.get("EXT_texture_norm16"),de||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8),O===i.UNSIGNED_SHORT&&de&&(X=de.R16_EXT),O===i.SHORT&&de&&(X=de.R16_SNORM_EXT)),T===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),T===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8),O===i.UNSIGNED_SHORT&&de&&(X=de.RG16_EXT),O===i.SHORT&&de&&(X=de.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(O===i.UNSIGNED_SHORT&&de&&(X=de.RGB16_EXT),O===i.SHORT&&de&&(X=de.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let ee=oe?fc:xt.getTransfer(W);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=ee===At?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&de&&(X=de.RGBA16_EXT),O===i.SHORT&&de&&(X=de.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(R,T){let O;return R?T===null||T===Li||T===Do?O=i.DEPTH24_STENCIL8:T===oi?O=i.DEPTH32F_STENCIL8:T===Ja&&(O=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Li||T===Do?O=i.DEPTH_COMPONENT24:T===oi?O=i.DEPTH_COMPONENT32F:T===Ja&&(O=i.DEPTH_COMPONENT16),O}function M(R,T){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==kt&&R.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function E(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),g.register(R,T,T)}function A(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function I(R){D(R.target)}function L(R){U(R.target)}function D(R){R.removeEventListener("dispose",I),A(R),q(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function U(R){R.removeEventListener("dispose",L),A(R),G(R)}function B(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):D(T))}p.clear(),f.clear()}function q(R){let T=n.get(R);if(T.__webglInit===void 0)return;let O=R.source,$=d.get(O);if($){let W=$[T.__cacheKey];W.usedTimes--,W.usedTimes===0&&k(R),Object.keys($).length===0&&d.delete(O)}n.remove(R)}function k(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let O=R.source,$=d.get(O);delete $[T.__cacheKey],o.memory.textures--}function G(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let O=R.depthTexture;if(O&&O.renderTarget===R&&D(O),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(T.__webglFramebuffer[W]))for(let oe=0;oe<T.__webglFramebuffer[W].length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[W][oe]);else i.deleteFramebuffer(T.__webglFramebuffer[W]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[W])}else{if(Array.isArray(T.__webglFramebuffer))for(let W=0;W<T.__webglFramebuffer.length;W++)i.deleteFramebuffer(T.__webglFramebuffer[W]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let W=0;W<T.__webglColorRenderbuffer.length;W++)T.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[W]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let $=R.textures;for(let W=0,oe=$.length;W<oe;W++){let de=n.get($[W]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove($[W])}n.remove(R)}let N=0;function P(){N=0}function re(){return N}function ge(R){N=R}function Te(){let R=N;return R>=r.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,R}function j(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ue(R,T){let O=n.get(R);if(R.isVideoTexture&&ct(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let $=R.image;if($===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(O,R,T);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+T)}function J(R,T){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Le(O,R,T);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+T)}function ie(R,T){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Le(O,R,T);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+T)}function Q(R,T){let O=n.get(R);if(R.version>0&&O.__version!==R.version){Z(O,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+T)}let ae={[Zh]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[Kh]:i.MIRRORED_REPEAT},He={[kt]:i.NEAREST,[Rf]:i.NEAREST_MIPMAP_NEAREST,[_0]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[cy]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},fe={[dy]:i.NEVER,[A0]:i.ALWAYS,[py]:i.LESS,[Hc]:i.LEQUAL,[my]:i.EQUAL,[T0]:i.GEQUAL,[gy]:i.GREATER,[_y]:i.NOTEQUAL};function De(R,T){let O=T.magFilter,$=T.minFilter;if(T.type===oi&&T.format!==Br&&T.format!==Wr&&e.has("OES_texture_float_linear")===!1&&((O!==kt||$!==kt&&$!==Rf)&&Ur("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=kt,$=$!==kt&&$!==nn&&T.mipmaps.length>0?Rf:kt),i.texParameteri(R,i.TEXTURE_WRAP_S,ae[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ae[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ae[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,He[O]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,He[$]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===kt||T.minFilter!==_0&&T.minFilter!==ps||T.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(R,T){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",I),E(T));let $=T.source,W=d.get($);W===void 0&&(W={},d.set($,W));let oe=j(T);if(oe!==R.__cacheKey){W[oe]===void 0&&(W[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),W[oe].usedTimes++;let de=W[R.__cacheKey];de!==void 0&&(W[R.__cacheKey].usedTimes--,de.usedTimes===0&&k(T)),R.__cacheKey=oe,R.__webglTexture=W[oe].texture}return O}function le(R,T,O){return Math.floor(Math.floor(R/O)/T)}function we(R,T,O,$){let oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,O,$,T.data);else{oe.sort((Re,F)=>Re.start-F.start);let de=0;for(let Re=1;Re<oe.length;Re++){let F=oe[de],se=oe[Re],_e=F.start+F.count,Me=le(se.start,T.width,4),Ae=le(F.start,T.width,4);se.start<=_e+1&&Me===Ae&&le(se.start+se.count-1,T.width,4)===Me?F.count=Math.max(F.count,se.start+se.count-F.start):(++de,oe[de]=se)}oe.length=de+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Re=0,F=oe.length;Re<F;Re++){let se=oe[Re],_e=Math.floor(se.start/4),Me=Math.ceil(se.count/4),Ae=_e%T.width,pe=Math.floor(_e/T.width),be=Me,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(i.TEXTURE_2D,0,Ae,pe,be,ce,O,$,T.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function Le(R,T,O){let $=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=i.TEXTURE_3D);let W=Ce(R,T),oe=T.source;t.bindTexture($,R.__webglTexture,i.TEXTURE0+O);let de=n.get(oe);if(oe.version!==de.__version||W===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ce=xt.getPrimaries(xt.workingColorSpace),me=T.colorSpace===_r?null:xt.getPrimaries(T.colorSpace),ye=T.colorSpace===_r||ce===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=v(T.image,!1,r.maxTextureSize);ee=We(T,ee);let ve=s.convert(T.format,T.colorSpace),Re=s.convert(T.type),F=w(T.internalFormat,ve,Re,T.normalized,T.colorSpace,T.isVideoTexture);De($,T);let se,_e=T.mipmaps,Me=T.isVideoTexture!==!0,Ae=de.__version===void 0||W===!0,pe=oe.dataReady,be=M(T,ee);if(T.isDepthTexture)F=x(T.format===Wr,T.type),Ae&&(Me?t.texStorage2D(i.TEXTURE_2D,1,F,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,ve,Re,null));else if(T.isDataTexture)if(_e.length>0){Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,be,F,_e[0].width,_e[0].height);for(let ce=0,me=_e.length;ce<me;ce++)se=_e[ce],Me?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,se.width,se.height,ve,Re,se.data):t.texImage2D(i.TEXTURE_2D,ce,F,se.width,se.height,0,ve,Re,se.data);T.generateMipmaps=!1}else Me?(Ae&&t.texStorage2D(i.TEXTURE_2D,be,F,ee.width,ee.height),pe&&we(T,ee,ve,Re)):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,ve,Re,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,F,_e[0].width,_e[0].height,ee.depth);for(let ce=0,me=_e.length;ce<me;ce++)if(se=_e[ce],T.format!==ai)if(ve!==null)if(Me){if(pe)if(T.layerUpdates.size>0){let ye=N0(se.width,se.height,T.format,T.type);for(let he of T.layerUpdates){let Ee=se.data.subarray(he*ye/se.data.BYTES_PER_ELEMENT,(he+1)*ye/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,he,se.width,se.height,1,ve,Ee)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,se.width,se.height,ee.depth,ve,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,F,se.width,se.height,ee.depth,0,se.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,se.width,se.height,ee.depth,ve,Re,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,F,se.width,se.height,ee.depth,0,ve,Re,se.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,be,F,_e[0].width,_e[0].height);for(let ce=0,me=_e.length;ce<me;ce++)se=_e[ce],T.format!==ai?ve!==null?Me?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,se.width,se.height,ve,se.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,F,se.width,se.height,0,se.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,se.width,se.height,ve,Re,se.data):t.texImage2D(i.TEXTURE_2D,ce,F,se.width,se.height,0,ve,Re,se.data)}else if(T.isDataArrayTexture)if(Me){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,F,ee.width,ee.height,ee.depth),pe)if(T.layerUpdates.size>0){let ce=N0(ee.width,ee.height,T.format,T.type);for(let me of T.layerUpdates){let ye=ee.data.subarray(me*ce/ee.data.BYTES_PER_ELEMENT,(me+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,ee.width,ee.height,1,ve,Re,ye)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,Re,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ee.width,ee.height,ee.depth,0,ve,Re,ee.data);else if(T.isData3DTexture)Me?(Ae&&t.texStorage3D(i.TEXTURE_3D,be,F,ee.width,ee.height,ee.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,Re,ee.data)):t.texImage3D(i.TEXTURE_3D,0,F,ee.width,ee.height,ee.depth,0,ve,Re,ee.data);else if(T.isFramebufferTexture){if(Ae)if(Me)t.texStorage2D(i.TEXTURE_2D,be,F,ee.width,ee.height);else{let ce=ee.width,me=ee.height;for(let ye=0;ye<be;ye++)t.texImage2D(i.TEXTURE_2D,ye,F,ce,me,0,ve,Re,null),ce>>=1,me>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ce){ce.appendChild(ee),f.add(T),ce.onpaint=Ee=>{let ht=Ee.changedElements;for(let rt of f)ht.includes(rt.image)&&(rt.needsUpdate=!0)},ce.requestPaint();return}let me;try{me=ce.getElementImageDefaultSize(ee)}catch(Ee){if(Ee.name!=="InvalidStateError")throw Ee;ce.requestPaint();return}let ye=Math.ceil(me.width),he=Math.ceil(me.height);if(ye===0||he===0)return;(Ae||R.__width!==ye||R.__height!==he)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ye,he,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=ye,R.__height=he),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:ye,height:he}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Me&&Ae){let ce=Se(_e[0]);t.texStorage2D(i.TEXTURE_2D,be,F,ce.width,ce.height)}for(let ce=0,me=_e.length;ce<me;ce++)se=_e[ce],Me?pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ve,Re,se):t.texImage2D(i.TEXTURE_2D,ce,F,ve,Re,se);T.generateMipmaps=!1}else if(Me){if(Ae){let ce=Se(ee);t.texStorage2D(i.TEXTURE_2D,be,F,ce.width,ce.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Re,ee)}else t.texImage2D(i.TEXTURE_2D,0,F,ve,Re,ee);y(T)&&T.mipmapsAutoUpdate===!0&&S($),de.__version=oe.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Z(R,T,O){if(T.image.length!==6)return;let $=Ce(R,T),W=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);let oe=n.get(W);if(W.version!==oe.__version||$===!0){t.activeTexture(i.TEXTURE0+O);let de=xt.getPrimaries(xt.workingColorSpace),X=T.colorSpace===_r?null:xt.getPrimaries(T.colorSpace),ee=T.colorSpace===_r||de===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ve=T.isCompressedTexture||T.image[0].isCompressedTexture,Re=T.image[0]&&T.image[0].isDataTexture,F=[];for(let he=0;he<6;he++)!ve&&!Re?F[he]=v(T.image[he],!0,r.maxCubemapSize):F[he]=Re?T.image[he].image:T.image[he],F[he]=We(T,F[he]);let se=F[0],_e=s.convert(T.format,T.colorSpace),Me=s.convert(T.type),Ae=w(T.internalFormat,_e,Me,T.normalized,T.colorSpace),pe=T.isVideoTexture!==!0,be=oe.__version===void 0||$===!0,ce=W.dataReady,me=M(T,se);De(i.TEXTURE_CUBE_MAP,T);let ye;if(T.isDepthTexture){if(Ae=x(T.format===Wr,T.type),be)if(pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,se.width,se.height);else for(let he=0;he<6;he++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ae,se.width,se.height,0,_e,Me,null)}else if(ve){pe&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ae,se.width,se.height);for(let he=0;he<6;he++){ye=F[he].mipmaps;for(let Ee=0;Ee<ye.length;Ee++){let ht=ye[Ee];T.format!==ai?_e!==null?pe?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,0,0,ht.width,ht.height,_e,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,Ae,ht.width,ht.height,0,ht.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,0,0,ht.width,ht.height,_e,Me,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,Ae,ht.width,ht.height,0,_e,Me,ht.data)}}}else{if(ye=T.mipmaps,pe&&be){ye.length>0&&me++;let he=Se(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ae,he.width,he.height)}for(let he=0;he<6;he++)if(Re){pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,F[he].width,F[he].height,_e,Me,F[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ae,F[he].width,F[he].height,0,_e,Me,F[he].data);for(let Ee=0;Ee<ye.length;Ee++){let rt=ye[Ee].image[he].image;pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,0,0,rt.width,rt.height,_e,Me,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,Ae,rt.width,rt.height,0,_e,Me,rt.data)}}else{pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,_e,Me,F[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ae,_e,Me,F[he]);for(let Ee=0;Ee<ye.length;Ee++){let ht=ye[Ee];pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,0,0,_e,Me,ht.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,Ae,_e,Me,ht.image[he])}}}y(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),oe.__version=W.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Be(R,T,O,$,W,oe){let de=s.convert(O.format,O.colorSpace),X=s.convert(O.type),ee=w(O.internalFormat,de,X,O.normalized,O.colorSpace),ve=n.get(T),Re=n.get(O);if(Re.__renderTarget=T,!ve.__hasExternalTextures){let F=Math.max(1,T.width>>oe),se=Math.max(1,T.height>>oe);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?t.texImage3D(W,oe,ee,F,se,T.depth,0,de,X,null):t.texImage2D(W,oe,ee,F,se,0,de,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,W,Re.__webglTexture,0,Je(T)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,W,Re.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(R,T,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let $=T.depthTexture,W=$&&$.isDepthTexture?$.type:null,oe=x(T.stencilBuffer,W),de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(T),oe,T.width,T.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(T),oe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,oe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,R)}else{let $=T.textures;for(let W=0;W<$.length;W++){let oe=$[W],de=s.convert(oe.format,oe.colorSpace),X=s.convert(oe.type),ee=w(oe.internalFormat,de,X,oe.normalized,oe.colorSpace);xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(T),ee,T.width,T.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(T),ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ee,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(R,T,O){let $=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(T.depthTexture);W.__renderTarget=T;let oe=$?T.depthTexture.image[0]:T.depthTexture.image;(!W.__webglTexture||oe.width!==T.width||oe.height!==T.height)&&(oe.width=T.width,oe.height=T.height,T.depthTexture.needsUpdate=!0),$?Q(T.depthTexture,0):ue(T.depthTexture,0);let de=W.__webglTexture,X=Je(T),ee=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ve=T.depthTexture.format===Wr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Br)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ee,de,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ee,de,0);else if(T.depthTexture.format===Wr)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ee,de,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ee,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(R){let T=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){let W=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",W)};$.addEventListener("dispose",W),T.__depthDisposeCallback=W}T.__boundDepthTexture=$}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(O)for(let $=0;$<6;$++)ke(T.__webglFramebuffer[$],R,$);else R.texture.mipmaps.length>0?ke(T.__webglFramebuffer[0],R,0):ke(T.__webglFramebuffer,R,0);else if(O){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=i.createRenderbuffer(),Ye(T.__webglDepthbuffer[$],R,!1);else{let W=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ye(T.__webglDepthbuffer,R,!1);else{let W=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(R,T,O){let $=n.get(R);T!==void 0&&Be($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ve(R)}function Ze(R){let T=R.texture,O=n.get(R),$=n.get(T);R.addEventListener("dispose",L),E(R);let W=R.textures,oe=R.isWebGLCubeRenderTarget===!0,de=W.length>1;if(de||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=T.version,o.memory.textures++),oe){O.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){O.__webglFramebuffer[X]=[];for(let ee=0;ee<T.mipmaps.length;ee++)O.__webglFramebuffer[X][ee]=i.createFramebuffer()}else O.__webglFramebuffer[X]=i.createFramebuffer()}else{if(T.mipmaps.length>0){O.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)O.__webglFramebuffer[X]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(de)for(let X=0,ee=W.length;X<ee;X++){let ve=n.get(W[X]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&xe(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let X=0;X<W.length;X++){let ee=W[X];O.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[X]);let ve=s.convert(ee.format,ee.colorSpace),Re=s.convert(ee.type),F=w(ee.internalFormat,ve,Re,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),se=Je(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,F,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,O.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),De(i.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Be(O.__webglFramebuffer[X][ee],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee);else Be(O.__webglFramebuffer[X],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);y(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(de){for(let X=0,ee=W.length;X<ee;X++){let ve=W[X],Re=n.get(ve),F=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Re.__webglTexture),De(F,ve),Be(O.__webglFramebuffer,R,ve,i.COLOR_ATTACHMENT0+X,F,0),y(ve)&&S(F)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(X=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,$.__webglTexture),De(X,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Be(O.__webglFramebuffer[ee],R,T,i.COLOR_ATTACHMENT0,X,ee);else Be(O.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,X,0);y(T)?S(X):T.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ve(R)}function z(R){let T=R.textures;for(let O=0,$=T.length;O<$;O++){let W=T[O];if(y(W)&&W.mipmapsAutoUpdate===!0){let oe=b(R),de=n.get(W).__webglTexture;t.bindTexture(oe,de),S(oe),t.unbindTexture()}}}let Ue=[];function $e(R){if(R.samples>0){if(xe(R)===!1){let T=R.textures,O=R.width,$=R.height,W=i.COLOR_BUFFER_BIT,oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(R),X=T.length>1;if(X)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ve]);let Re=n.get(T[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,O,$,0,0,O,$,W,i.NEAREST),l===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ue.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,de.__webglColorRenderbuffer[ve]);let Re=n.get(T[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Je(R){return Math.min(r.maxSamples,R.samples)}function xe(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function We(R,T){let O=R.colorSpace,$=R.format,W=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==hc&&O!==_r&&(xt.getTransfer(O)===At?($!==ai||W!==Wn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",O)),T}function Se(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=P,this.getTextureUnits=re,this.setTextureUnits=ge,this.setTexture2D=ue,this.setTexture2DArray=J,this.setTexture3D=ie,this.setTextureCube=Q,this.rebindTextures=it,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=xe,this.dispose=B}function M3(i,e){function t(n,r=_r){let s,o=xt.getTransfer(r);if(n===Wn)return i.UNSIGNED_BYTE;if(n===If)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Df)return i.UNSIGNED_SHORT_5_5_5_1;if(n===y0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===S0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===x0)return i.BYTE;if(n===v0)return i.SHORT;if(n===Ja)return i.UNSIGNED_SHORT;if(n===Pf)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===M0)return i.ALPHA;if(n===b0)return i.RGB;if(n===ai)return i.RGBA;if(n===Br)return i.DEPTH_COMPONENT;if(n===Wr)return i.DEPTH_STENCIL;if(n===Lf)return i.RED;if(n===Nf)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Of)return i.RG_INTEGER;if(n===Ff)return i.RGBA_INTEGER;if(n===Uc||n===Bc||n===zc||n===kc)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Uc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Uc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uf||n===Bf||n===zf||n===kf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Uf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vf||n===Gf||n===Hf||n===Wf||n===Xf||n===Vc||n===qf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vf||n===Gf)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wf)return s.COMPRESSED_R11_EAC;if(n===Xf)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Vc)return s.COMPRESSED_RG11_EAC;if(n===qf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yf||n===jf||n===Zf||n===Kf||n===$f||n===Jf||n===Qf||n===ed||n===td||n===nd||n===id||n===rd||n===sd||n===od)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$f)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ed)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===td)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===id)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===od)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ad||n===ld||n===cd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ad)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ld)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ud||n===hd||n===Gc||n===fd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ud)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Do?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var b3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w3=`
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

}`,Z0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:b3,fragmentShader:w3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},K0=class extends zr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new Z0,_={},v=t.getContextAttributes(),y=null,S=null,b=[],w=[],x=new Ne,M=null,E=null,A=new Gn;A.viewport=new nt;let I=new Gn;I.viewport=new nt;let L=[A,I],D=new Ef,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ue=b[j];return ue===void 0&&(ue=new Ga,b[j]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(j){let ue=b[j];return ue===void 0&&(ue=new Ga,b[j]=ue),ue.getGripSpace()},this.getHand=function(j){let ue=b[j];return ue===void 0&&(ue=new Ga,b[j]=ue),ue.getHandSpace()};function q(j){let ue=w.indexOf(j.inputSource);if(ue===-1)return;let J=b[ue];J!==void 0&&(J.update(j.inputSource,j.frame,c||o),J.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",G);for(let j=0;j<b.length;j++){let ue=w[j];ue!==null&&(w[j]=null,b[j].disconnect(ue))}U=null,B=null,m.reset();for(let j in _)delete _[j];if(e.setRenderTarget(y),d=null,h=null,f=null,r=null,S=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),E!==null){let j=E.camera;j.fov=E.fov,j.zoom=E.zoom,j.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",k),r.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ie=null,Q=null;v.depth&&(Q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?Wr:Br,ie=v.stencil?Do:Li);let ae={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ae),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Pn(h.textureWidth,h.textureHeight,{format:ai,type:Wn,depthTexture:new gr(h.textureWidth,h.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Pn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Te.setContext(r),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(j){for(let ue=0;ue<j.removed.length;ue++){let J=j.removed[ue],ie=w.indexOf(J);ie>=0&&(w[ie]=null,b[ie].disconnect(J))}for(let ue=0;ue<j.added.length;ue++){let J=j.added[ue],ie=w.indexOf(J);if(ie===-1){for(let ae=0;ae<b.length;ae++)if(ae>=w.length){w.push(J),ie=ae;break}else if(w[ae]===null){w[ae]=J,ie=ae;break}if(ie===-1)break}let Q=b[ie];Q&&Q.connect(J)}}function N(j,ue){ue===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ue.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ue=j.near,J=j.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(J=m.depthFar)),D.near=I.near=A.near=ue,D.far=I.far=A.far=J,(U!==D.near||B!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,B=D.far),D.layers.mask=j.layers.mask|6,A.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let ie=j.parent,Q=D.cameras;N(D,ie);for(let ae=0;ae<Q.length;ae++)N(Q[ae],ie);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&j.isPerspectiveCamera&&(E={camera:j,fov:j.fov,zoom:j.zoom}),P(j,D,ie)};function P(j,ue,J){J===null?j.matrix.copy(ue.matrixWorld):(j.matrix.copy(J.matrixWorld),j.matrix.invert(),j.matrix.multiply(ue.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Jh*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return _[j]};let re=null;function ge(j,ue){if(u=ue.getViewerPose(c||o),p=ue,u!==null){let J=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ie=!1;J.length!==D.cameras.length&&(D.cameras.length=0,ie=!0);for(let fe=0;fe<J.length;fe++){let De=J[fe],Ce=null;if(d!==null)Ce=d.getViewport(De);else{let we=f.getViewSubImage(h,De);Ce=we.viewport,fe===0&&(e.setRenderTargetTextures(S,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(S))}let le=L[fe];le===void 0&&(le=new Gn,le.layers.enable(fe),le.viewport=new nt,L[fe]=le),le.matrix.fromArray(De.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(De.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),fe===0&&(D.matrix.copy(le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ie===!0&&D.cameras.push(le)}let Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let fe=f.getDepthInformation(J[0]);fe&&fe.isValid&&fe.texture&&m.init(fe,r.renderState)}if(Q&&Q.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let fe=0;fe<J.length;fe++){let De=J[fe].camera;if(De){let Ce=_[De];Ce||(Ce=new Sc,_[De]=Ce);let le=f.getCameraImage(De);Ce.sourceTexture=le}}}}for(let J=0;J<b.length;J++){let ie=w[J],Q=b[J];ie!==null&&Q!==void 0&&Q.update(ie,ue,c||o)}re&&re(j,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Te=new $y;Te.setAnimationLoop(ge),this.setAnimationLoop=function(j){re=j},this.dispose=function(){}}},T3=new Et,a1=new st;a1.set(-1,0,0,0,1,0,0,0,1);function A3(i,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,I0(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function r(m,_,v,y,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),f(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),h(m,_),_.isMeshPhysicalMaterial&&d(m,_,S)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),g(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,y):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===si&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===si&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=e.get(_),y=v.envMap,S=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(T3.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(a1),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,y){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=y*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function d(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===si&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let v=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function E3(i,e,t,n){let r={},s={};function o(v,y){let S=y.program;n.uniformBlockBinding(v,S,r[v.id])}function a(v,y){let S=r[v.id];S===void 0&&(p(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(v,b);let w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){let y=i.createBuffer(),S=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=r[v.id],S=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,x=S.length;w<x;w++){let M=S[w];if(Array.isArray(M))for(let E=0,A=M.length;E<A;E++)u(M[E],w,E,b);else u(M,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,y,S,b){if(h(v,y,S,b)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let E=0;E<x.length;E++){let A=x[E],I=g(A,!0);f(A,v.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function f(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function h(v,y,S,b){let w=v.value,x=y+"_"+S;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let M=b[x],E=!1;for(let A=0;A<w.length;A++)d(w[A],M,A)===!0&&(E=!0);return E}return d(w,b,x)}function d(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{let b=y[S];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let y=v.uniforms,S=0,b=16;for(let x=0,M=y.length;x<M;x++){let E=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,I=E.length;A<I;A++){let L=E[A],D=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(y[x])||Array.isArray(L.value),B=S;for(let k=0,G=D.length;k<G;k++){let N=D[k],P=g(N,U),re=S%b,ge=re%P.boundary,Te=re+ge;S+=ge,Te!==0&&b-Te<P.storage&&(S+=b-Te),k===0&&(B=S),S+=P.storage}let q=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new q((S-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let w=S%b;return w>0&&(S+=b-w),v.__size=S,v.__cache={},this}function g(v,y){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function _(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:_}}var C3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xr=null;function R3(){return Xr===null&&(Xr=new mr(C3,16,16,Xs,Ni),Xr.name="DFG_LUT",Xr.minFilter=nn,Xr.magFilter=nn,Xr.wrapS=Ji,Xr.wrapT=Ji,Xr.generateMipmaps=!1,Xr.needsUpdate=!0),Xr}var yd=class{constructor(e={}){let{canvas:t=vy(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Wn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=d,m=new Set([Ff,Of,Nf]),_=new Set([Wn,Li,Ja,Do,If,Df]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,x=[],M=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,L=null,D=null,U=null,B=null;this._outputColorSpace=ni;let q=0,k=0,G=null,N=-1,P=null,re=new nt,ge=new nt,Te=null,j=new vt(0),ue=0,J=t.width,ie=t.height,Q=1,ae=null,He=null,fe=new nt(0,0,J,ie),De=new nt(0,0,J,ie),Ce=!1,le=new ks,we=new sf,Le=!1,Z=!1,Be=new Et,Ye=new Y,ke=new nt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function Ze(){return G===null?Q:1}let z=n;function Ue(C,H){return t.getContext(C,H)}let $e,Je,xe,ct,We,Se,R,T,O,$,W,oe,de,X,ee,ve,Re,F,se,_e,Me,Ae,pe;try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",he,!1),z===null){let H="webgl2";if(z=Ue(H,C),z===null)throw Ue(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(C){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Qe("WebGLRenderer: "+C.message),C}function be(){$e=new kC(z),$e.init(),Me=new M3(z,$e),Je=new RC(z,$e,e,Me),xe=new y3(z,$e),Je.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),D=z.createFramebuffer(),U=z.createFramebuffer(),B=z.createFramebuffer(),ct=new HC(z),We=new o3,Se=new S3(z,$e,xe,We,Je,Me,ct),R=new zC(A),T=new GA(z),Ae=new EC(z,T),O=new VC(z,T,ct,Ae),$=new XC(z,O,T,Ae,ct),F=new WC(z,Je,Se),ee=new PC(We),W=new s3(A,R,$e,Je,Ae,ee),oe=new A3(A,We),de=new l3,X=new p3($e),Re=new AC(A,R,xe,$,p,l),ve=new v3(A,$,Je),pe=new E3(z,ct,Je,xe),se=new CC(z,$e,ct),_e=new GC(z,$e,ct),ct.programs=W.programs,A.capabilities=Je,A.extensions=$e,A.properties=We,A.renderLists=de,A.shadowMap=ve,A.state=xe,A.info=ct}g!==Wn&&(E=new YC(g,t.width,t.height,a,r,s));let ce=new K0(A,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=$e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C===void 0||C===Q||(Q=C,this.setSize(J,ie,!1))},this.getSize=function(C){return C.set(J,ie)},this.setSize=function(C,H,ne=!0){if(ce.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}J=C,ie=H,t.width=Math.floor(C*Q),t.height=Math.floor(H*Q),ne===!0&&(t.style.width=C+"px",t.style.height=H+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(J*Q,ie*Q).floor()},this.setDrawingBufferSize=function(C,H,ne){J=C,ie=H,Q=ne,t.width=Math.floor(C*ne),t.height=Math.floor(H*ne),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(g===Wn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(re)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,H,ne,K){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,H,ne,K),xe.viewport(re.copy(fe).multiplyScalar(Ze()).round())},this.getScissor=function(C){return C.copy(De)},this.setScissor=function(C,H,ne,K){C.isVector4?De.set(C.x,C.y,C.z,C.w):De.set(C,H,ne,K),xe.scissor(ge.copy(De).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){xe.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){ae=C},this.setTransparentSort=function(C){He=C},this.getClearColor=function(C){return C.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,ne=!0){let K=0;if(C){let te=!1;if(G!==null){let Pe=G.texture.format;te=m.has(Pe)}if(te){let Pe=G.texture.type,Xe=_.has(Pe),Ie=Re.getClearColor(),Fe=Re.getClearAlpha(),Ke=Ie.r,tt=Ie.g,_t=Ie.b;Xe?(v[0]=Ke,v[1]=tt,v[2]=_t,v[3]=Fe,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=Ke,y[1]=tt,y[2]=_t,y[3]=Fe,z.clearBufferiv(z.COLOR,0,y))}else K|=z.COLOR_BUFFER_BIT}H&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",he,!1),E!==null&&E.dispose(),Re.dispose(),de.dispose(),X.dispose(),Se.dispose(),We.dispose(),R.dispose(),$.dispose(),O.dispose(),Ae.dispose(),pe.dispose(),W.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Dt),ce.removeEventListener("sessionend",Tt),xn.stop()};function me(C){C.preventDefault(),C0("WebGLRenderer: Context Lost."),I=!0}function ye(){C0("WebGLRenderer: Context Restored."),I=!1;let C=ct.autoReset,H=ve.enabled,ne=ve.autoUpdate,K=ve.needsUpdate,te=ve.type;be(),ct.autoReset=C,ve.enabled=H,ve.autoUpdate=ne,ve.needsUpdate=K,ve.type=te}function he(C){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ee(C){let H=C.target;H.removeEventListener("dispose",Ee),ht(H)}function ht(C){rt(C),We.remove(C)}function rt(C){let H=We.get(C).programs;H!==void 0&&(H.forEach(function(ne){W.releaseProgram(ne)}),(C.isShaderMaterial||C.isNodeMaterial)&&W.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,ne,K,te,Pe){H===null&&(H=Ve);let Xe=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ie=Ki(C,H,ne,K,te);xe.setMaterial(K,Xe);let Fe=ne.index,Ke=1;if(K.wireframe===!0){if(Fe=O.getWireframeAttribute(ne),Fe===void 0)return;Ke=2}let tt=ne.drawRange,_t=ne.attributes.position,je=tt.start*Ke,mt=(tt.start+tt.count)*Ke;Pe!==null&&(je=Math.max(je,Pe.start*Ke),mt=Math.min(mt,(Pe.start+Pe.count)*Ke)),Fe!==null?(je=Math.max(je,0),mt=Math.min(mt,Fe.count)):_t!=null&&(je=Math.max(je,0),mt=Math.min(mt,_t.count));let tn=mt-je;if(tn<0||tn===1/0)return;Ae.setup(te,K,Ie,ne,Fe);let Ft,Nt=se;if(Fe!==null&&(Ft=T.get(Fe),Nt=_e,Nt.setIndex(Ft)),te.isMesh)K.wireframe===!0?(xe.setLineWidth(K.wireframeLinewidth*Ze()),Nt.setMode(z.LINES)):Nt.setMode(z.TRIANGLES);else if(te.isLine){let Bn=K.linewidth;Bn===void 0&&(Bn=1),xe.setLineWidth(Bn*Ze()),te.isLineSegments?Nt.setMode(z.LINES):te.isLineLoop?Nt.setMode(z.LINE_LOOP):Nt.setMode(z.LINE_STRIP)}else te.isPoints?Nt.setMode(z.POINTS):te.isSprite&&Nt.setMode(z.TRIANGLES);if(te.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Nt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Bn=te._multiDrawStarts,qe=te._multiDrawCounts,ti=te._multiDrawCount,wt=Fe?T.get(Fe).bytesPerElement:1,xo=We.get(K).currentProgram.getUniforms();for(let zn=0;zn<ti;zn++)xo.setValue(z,"_gl_DrawID",zn),Nt.render(Bn[zn]/wt,qe[zn])}else if(te.isInstancedMesh)Nt.renderInstances(je,tn,te.count);else if(ne.isInstancedBufferGeometry){let Bn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,qe=Math.min(ne.instanceCount,Bn);Nt.renderInstances(je,tn,qe)}else Nt.render(je,tn)};function Gt(C,H,ne,K){L!==null&&C.isNodeMaterial&&L.setObject(K,C),Le===!0&&ee.setState(C,ne,!1),C.transparent===!0&&C.side===er&&C.forceSinglePass===!1?(C.side=si,C.needsUpdate=!0,Ci(C,H,K),C.side=Gr,C.needsUpdate=!0,Ci(C,H,K),C.side=er):Ci(C,H,K)}this.compile=function(C,H,ne=null){ne===null&&(ne=C),L!==null&&L.renderStart(C,H,ne),w=X.get(ne),w.init(H),M.push(w),ne.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),C!==ne&&C.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Z=this.localClippingEnabled,Le=ee.init(this.clippingPlanes,Z),Le===!0&&ee.setGlobalState(this.clippingPlanes,H),L!==null&&ve.render(w.state.shadowsArray,ne,H);let K=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Pe=te.material;if(Pe)if(Array.isArray(Pe))for(let Xe=0;Xe<Pe.length;Xe++){let Ie=Pe[Xe];Gt(Ie,ne,H,te),K.add(Ie)}else Gt(Pe,ne,H,te),K.add(Pe)}),w=M.pop(),L!==null&&L.renderEnd(),K},this.compileAsync=function(C,H,ne=null){let K=this.compile(C,H,ne);return new Promise(te=>{function Pe(){if(K.forEach(function(Xe){let Fe=We.get(Xe).currentProgram;(Fe===void 0||Fe.isReady())&&K.delete(Xe)}),K.size===0){te(C);return}setTimeout(Pe,10)}$e.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let dn=null;function Ht(C){dn&&dn(C)}function Dt(){xn.stop()}function Tt(){xn.start()}let xn=new $y;xn.setAnimationLoop(Ht),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(C){dn=C,ce.setAnimationLoop(C),C===null?xn.stop():xn.start()},ce.addEventListener("sessionstart",Dt),ce.addEventListener("sessionend",Tt),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(C,H);let ne=ce.enabled===!0&&ce.isPresenting===!0,K=E!==null&&(G===null||ne)&&E.begin(A,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,H,G),w=X.get(C,M.length),w.init(H),w.state.textureUnits=Se.getTextureUnits(),M.push(w),Be.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?we.setFromArrayCamera(H):le.setFromProjectionMatrix(Be,Qi,H.reversedDepth),Z=this.localClippingEnabled,Le=ee.init(this.clippingPlanes,Z),b=de.get(C,x.length),b.init(),x.push(b),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Xe=A.xr.getDepthSensingMesh();Xe!==null&&Lt(Xe,H,-1/0,A.sortObjects)}Lt(C,H,0,A.sortObjects),b.finish(),L!==null&&L.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(ae,He),it=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,it&&Re.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),Le===!0&&ee.beginShadows();let te=w.state.shadowsArray;if(ve.render(te,C,H),Le===!0&&ee.endShadows(),(K&&E.hasRenderPass())===!1){let Xe=b.opaque,Ie=b.transmissive;if(w.setupLights(),H.isArrayCamera){let Fe=H.cameras;if(Ie.length>0)for(let Ke=0,tt=Fe.length;Ke<tt;Ke++){let _t=Fe[Ke];Ei(Xe,Ie,C,_t)}it&&Re.render(C);for(let Ke=0,tt=Fe.length;Ke<tt;Ke++){let _t=Fe[Ke];Un(b,C,_t,_t.viewport)}}else Ie.length>0&&Ei(Xe,Ie,C,H),it&&Re.render(C),Un(b,C,H)}G!==null&&k===0&&(Se.updateMultisampleRenderTarget(G),Se.updateRenderTargetMipmap(G)),K&&E.end(A),C.isScene===!0&&C.onAfterRender(A,C,H),Ae.resetDefaultState(),N=-1,P=null,M.pop(),M.length>0?(w=M[M.length-1],Se.setTextureUnits(w.state.textureUnits),Le===!0&&ee.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,L!==null&&L.renderEnd()};function Lt(C,H,ne,K){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Xe=H.isArrayCamera?we:le;if(!C.frustumCulled||C.intersectsFrustum(Xe)){K&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Be);let Ie=$.update(C),Fe=C.material;Fe.visible&&b.push(C,Ie,Fe,ne,ke.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Xe=H.isArrayCamera?we:le;if(!C.frustumCulled||C.intersectsFrustum(Xe)){let Ie=$.update(C),Fe=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ke.copy(Ie.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(Be)),Array.isArray(Fe)){let Ke=Ie.groups;for(let tt=0,_t=Ke.length;tt<_t;tt++){let je=Ke[tt],mt=Fe[je.materialIndex];mt&&mt.visible&&b.push(C,Ie,mt,ne,ke.z,je,H)}}else Fe.visible&&b.push(C,Ie,Fe,ne,ke.z,null,H)}}}let Pe=C.children;for(let Xe=0,Ie=Pe.length;Xe<Ie;Xe++)Lt(Pe[Xe],H,ne,K)}function Un(C,H,ne,K){let{opaque:te,transmissive:Pe,transparent:Xe}=C;w.setupLightsView(ne),Le===!0&&ee.setGlobalState(A.clippingPlanes,ne),K&&xe.viewport(re.copy(K)),te.length>0&&Qt(te,H,ne),Pe.length>0&&Qt(Pe,H,ne),Xe.length>0&&Qt(Xe,H,ne),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ei(C,H,ne,K){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){let je=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Pn(1,1,{generateMipmaps:!0,type:je?Ni:Wn,minFilter:ps,samples:Math.max(4,Je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Pe=w.state.transmissionRenderTarget[K.id],Xe=K.viewport||re;Pe.setSize(Xe.z*A.transmissionResolutionScale,Xe.w*A.transmissionResolutionScale);let Ie=A.getRenderTarget(),Fe=A.getActiveCubeFace(),Ke=A.getActiveMipmapLevel();A.setRenderTarget(Pe),A.getClearColor(j),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),it&&Re.render(ne);let tt=A.toneMapping;A.toneMapping=Hr;let _t=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),Le===!0&&ee.setGlobalState(A.clippingPlanes,K),Qt(C,ne,K),Se.updateMultisampleRenderTarget(Pe),Se.updateRenderTargetMipmap(Pe),$e.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let mt=0,tn=H.length;mt<tn;mt++){let Ft=H[mt],{object:Nt,geometry:Bn,material:qe,group:ti}=Ft;if(qe.side===er&&Nt.layers.test(K.layers)){let wt=qe.side;qe.side=si,qe.needsUpdate=!0,pn(Nt,ne,K,Bn,qe,ti),qe.side=wt,qe.needsUpdate=!0,je=!0}}je===!0&&(Se.updateMultisampleRenderTarget(Pe),Se.updateRenderTargetMipmap(Pe))}A.setRenderTarget(Ie,Fe,Ke),A.setClearColor(j,ue),_t!==void 0&&(K.viewport=_t),A.toneMapping=tt}function Qt(C,H,ne){let K=H.isScene===!0?H.overrideMaterial:null;for(let te=0,Pe=C.length;te<Pe;te++){let Xe=C[te],{object:Ie,geometry:Fe,group:Ke}=Xe,tt=Xe.material;tt.allowOverride===!0&&K!==null&&(tt=K),Ie.layers.test(ne.layers)&&pn(Ie,H,ne,Fe,tt,Ke)}}function pn(C,H,ne,K,te,Pe){L!==null&&te.isNodeMaterial&&L.setObject(C,te),C.onBeforeRender(A,H,ne,K,te,Pe),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(A,H,ne,K,C,Pe),te.transparent===!0&&te.side===er&&te.forceSinglePass===!1?(te.side=si,te.needsUpdate=!0,A.renderBufferDirect(ne,H,K,te,C,Pe),te.side=Gr,te.needsUpdate=!0,A.renderBufferDirect(ne,H,K,te,C,Pe),te.side=er):A.renderBufferDirect(ne,H,K,te,C,Pe),C.onAfterRender(A,H,ne,K,te,Pe)}function vn(C){let H=0;for(let ne of C)ne.texture!==null&&H++;return H}function Ci(C,H,ne){H.isScene!==!0&&(H=Ve);let K=We.get(C),te=w.state.lights,Pe=w.state.shadowsArray,Xe=te.state.version,Ie=W.getParameters(C,te.state,Pe,H,ne,w.state.lightProbeGridArray),Fe=W.getProgramCacheKey(Ie),Ke=K.programs;K.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let tt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;K.envMap=R.get(C.envMap||K.environment,tt),K.envMapRotation=K.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",Ee),Ke=new Map,K.programs=Ke,K.programVariants=new Map);let _t=Ke.get(Fe);if(_t!==void 0){if(K.currentProgram===_t&&K.lightsStateVersion===Xe)return en(C,Ie),_t}else Ie.uniforms=W.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,ne,Ie),C.onBeforeCompile(Ie,A),_t=W.acquireProgram(Ie,Fe),Ke.set(Fe,_t),K.uniforms=Ie.uniforms;let je=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(je.clippingPlanes=ee.uniform),en(C,Ie),K.needsLights=uh(C),K.lightsStateVersion=Xe,K.needsLights&&(je.ambientLightColor.value=te.state.ambient,je.sunLights.value=te.state.sun,je.sunLightShadows.value=te.state.sunShadow,je.directionalLights.value=te.state.directional,je.directionalLightShadows.value=te.state.directionalShadow,je.spotLights.value=te.state.spot,je.spotLightShadows.value=te.state.spotShadow,je.rectAreaLights.value=te.state.rectArea,je.ltc_1.value=te.state.rectAreaLTC1,je.ltc_2.value=te.state.rectAreaLTC2,je.pointLights.value=te.state.point,je.pointLightShadows.value=te.state.pointShadow,je.hemisphereLights.value=te.state.hemi,je.sunShadowMatrix.value=te.state.sunShadowMatrix,je.sunShadowCascade.value=te.state.sunShadowCascade,je.directionalShadowMatrix.value=te.state.directionalShadowMatrix,je.spotLightMatrix.value=te.state.spotLightMatrix,je.spotLightMap.value=te.state.spotLightMap,je.pointShadowMatrix.value=te.state.pointShadowMatrix),K.numLightProbeGrids=vn(w.state.lightProbeGridArray),K.currentProgram=_t,K.uniformsList=null,_t}function Ma(C,H,ne,K,te){let Pe=We.get(C),Xe=Pe.currentProgram.id+","+K+","+te,Ie=Pe.programVariants.get(Xe);return Ie===void 0?(Ie=Ci(C,H,ne),Pe.programVariants.set(Xe,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=K,Pe.toneMapping=te),Ie}function yn(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=el.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function en(C,H){let ne=We.get(C);ne.outputColorSpace=H.outputColorSpace,ne.batching=H.batching,ne.batchingColor=H.batchingColor,ne.instancing=H.instancing,ne.instancingColor=H.instancingColor,ne.instancingMorph=H.instancingMorph,ne.skinning=H.skinning,ne.morphTargets=H.morphTargets,ne.morphNormals=H.morphNormals,ne.morphColors=H.morphColors,ne.morphTargetsCount=H.morphTargetsCount,ne.numClippingPlanes=H.numClippingPlanes,ne.numIntersection=H.numClipIntersection,ne.vertexAlphas=H.vertexAlphas,ne.vertexTangents=H.vertexTangents,ne.toneMapping=H.toneMapping}function Ki(C,H,ne,K,te){H.isScene!==!0&&(H=Ve),Se.resetTextureUnits();let Pe=H.fog,Xe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Ie=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xt.workingColorSpace,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ke=R.get(K.envMap||Xe,Fe),tt=K.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,_t=!!ne.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),je=!!ne.morphAttributes.position,mt=!!ne.morphAttributes.normal,tn=!!ne.morphAttributes.color,Ft=Hr;K.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ft=A.toneMapping);let Nt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Bn=Nt!==void 0?Nt.length:0,qe=We.get(K),ti=w.state.lights;if(Le===!0&&(Z===!0||C!==P)){let Bt=C===P&&K.id===N;ee.setState(K,C,Bt)}let wt=!1,xo=!1;K.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==ti.state.version||te.isBatchedMesh&&qe.batching===!1||!te.isBatchedMesh&&qe.batching===!0||te.isBatchedMesh&&qe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&qe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&qe.instancing===!1||!te.isInstancedMesh&&qe.instancing===!0||te.isSkinnedMesh&&qe.skinning===!1||!te.isSkinnedMesh&&qe.skinning===!0||te.isInstancedMesh&&qe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&qe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&qe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&qe.instancingMorph===!1&&te.morphTexture!==null||qe.envMap!==Ke||K.fog===!0&&qe.fog!==Pe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ee.numPlanes||qe.numIntersection!==ee.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==_t||qe.morphTargets!==je||qe.morphNormals!==mt||qe.morphColors!==tn||qe.morphTargetsCount!==Bn||qe.numLightProbeGrids!==vn(w.state.lightProbeGridArray)?wt=!0:(qe.outputColorSpace!==Ie||qe.toneMapping!==Ft)&&(xo=!0):(wt=!0,qe.__version=K.version);let zn=qe.currentProgram;(wt===!0||xo===!0)&&(zn=xo===!0?Ma(K,H,te,Ie,Ft):Ci(K,H,te),L&&K.isNodeMaterial&&L.onUpdateProgram(K,zn,qe));let hh=!1,Ls=!1,vo=!1,St=zn.getUniforms(),An=qe.uniforms;if(xe.useProgram(zn.program)&&(hh=!0,Ls=!0,vo=!0),K.id!==N&&(N=K.id,Ls=!0),hh||P!==C){xe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),St.setValue(z,"projectionMatrix",C.projectionMatrix),St.setValue(z,"viewMatrix",C.matrixWorldInverse);let Sn=St.map.cameraPosition;Sn!==void 0&&Sn.setValue(z,Ye.setFromMatrixPosition(C.matrixWorld)),Je.logarithmicDepthBuffer&&St.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&St.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),P!==C&&(P=C,Ls=!0,vo=!0)}if(qe.needsLights&&(ti.state.sunShadowMap.length>0&&St.setValue(z,"sunShadowMap",ti.state.sunShadowMap,Se),ti.state.directionalShadowMap.length>0&&St.setValue(z,"directionalShadowMap",ti.state.directionalShadowMap,Se),ti.state.spotShadowMap.length>0&&St.setValue(z,"spotShadowMap",ti.state.spotShadowMap,Se),ti.state.pointShadowMap.length>0&&St.setValue(z,"pointShadowMap",ti.state.pointShadowMap,Se)),te.isSkinnedMesh){St.setOptional(z,te,"bindMatrix"),St.setOptional(z,te,"bindMatrixInverse");let Bt=te.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),St.setValue(z,"boneTexture",Bt.boneTexture,Se))}te.isBatchedMesh&&(St.setOptional(z,te,"batchingTexture"),St.setValue(z,"batchingTexture",te._matricesTexture,Se),St.setOptional(z,te,"batchingIdTexture"),St.setValue(z,"batchingIdTexture",te._indirectTexture,Se),St.setOptional(z,te,"batchingColorTexture"),te._colorsTexture!==null&&St.setValue(z,"batchingColorTexture",te._colorsTexture,Se));let cr=ne.morphAttributes;if((cr.position!==void 0||cr.normal!==void 0||cr.color!==void 0)&&F.update(te,ne,zn),(Ls||qe.receiveShadow!==te.receiveShadow)&&(qe.receiveShadow=te.receiveShadow,St.setValue(z,"receiveShadow",te.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(An.envMapIntensity.value=H.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=R3()),Ls){if(St.setValue(z,"toneMappingExposure",A.toneMappingExposure),qe.needsLights&&ec(An,vo),Pe&&K.fog===!0&&oe.refreshFogUniforms(An,Pe),oe.refreshMaterialUniforms(An,K,Q,ie,w.state.transmissionRenderTarget[C.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Bt=S,Sn=0;for(let Nr of w.state.lightProbeGridArray)Nr.texture!==null&&(Bt.textures[Sn]=Nr.texture,Bt.min[Sn]=Nr.boundingBox.min,Bt.max[Sn]=Nr.boundingBox.max,Bt.resolution[Sn]=Nr.resolution,Bt.intensity[Sn]=Nr.intensity,Sn++);for(let Nr in Bt)Bt[Nr].length=Sn;An.probesSH.value=Bt.textures,An.probesMin.value=Bt.min,An.probesMax.value=Bt.max,An.probesResolution.value=Bt.resolution,An.probesIntensity.value=Bt.intensity}el.upload(z,yn(qe),An,Se)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(el.upload(z,yn(qe),An,Se),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&St.setValue(z,"center",te.center),St.setValue(z,"modelViewMatrix",te.modelViewMatrix),St.setValue(z,"normalMatrix",te.normalMatrix),St.setValue(z,"modelMatrix",te.matrixWorld),K.uniformsGroups!==void 0){let Bt=K.uniformsGroups;for(let Sn=0,Nr=Bt.length;Sn<Nr;Sn++){let rv=Bt[Sn];pe.update(rv,zn),pe.bind(rv,zn)}}return zn}function ec(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function uh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,H,ne){let K=We.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),We.get(C.texture).__webglTexture=H,We.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ne,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let ne=We.get(C);ne.__webglFramebuffer=H,ne.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,ne=0){G=C,q=H,k=ne;let K=null,te=!1,Pe=!1;if(C){let Ie=We.get(C);if(Ie.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(z.FRAMEBUFFER,Ie.__webglFramebuffer),re.copy(C.viewport),ge.copy(C.scissor),Te=C.scissorTest,xe.viewport(re),xe.scissor(ge),xe.setScissorTest(Te),N=-1;return}else if(Ie.__webglFramebuffer===void 0)Se.setupRenderTarget(C);else if(Ie.__hasExternalTextures)Se.rebindTextures(C,We.get(C.texture).__webglTexture,We.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let tt=C.depthTexture;if(Ie.__boundDepthTexture!==tt){if(tt!==null&&We.has(tt)&&(C.width!==tt.image.width||C.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(C)}}let Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Pe=!0);let Ke=We.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[H])?K=Ke[H][ne]:K=Ke[H],te=!0):C.samples>0&&Se.useMultisampledRTT(C)===!1?K=We.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?K=Ke[ne]:K=Ke,re.copy(C.viewport),ge.copy(C.scissor),Te=C.scissorTest}else re.copy(fe).multiplyScalar(Q).round(),ge.copy(De).multiplyScalar(Q).round(),Te=Ce;if(ne!==0&&(K=D),xe.bindFramebuffer(z.FRAMEBUFFER,K)&&xe.drawBuffers(C,K),xe.viewport(re),xe.scissor(ge),xe.setScissorTest(Te),te){let Ie=We.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,ne)}else if(Pe){let Ie=H;for(let Fe=0;Fe<C.textures.length;Fe++){let Ke=We.get(C.textures[Fe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Fe,Ke.__webglTexture,ne,Ie)}}else if(C!==null&&ne!==0){let Ie=We.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ie.__webglTexture,ne)}N=-1};function Ds(C){let H=We.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=Je.textureFormatReadable(C.format),H.__typeReadable=Je.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,ne,K,te,Pe,Xe,Ie=0){if(!(C&&C.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Fe=Fe[Xe]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Ke=xe.getBoundFramebuffer(z.READ_FRAMEBUFFER);xe.bindFramebuffer(z.READ_FRAMEBUFFER,Fe);try{let tt=C.textures[Ie],_t=tt.format,je=tt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ie);let mt=Ds(tt);if(mt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-K&&ne>=0&&ne<=C.height-te&&z.readPixels(H,ne,K,te,Me.convert(_t),Me.convert(je),Pe)}finally{xe.bindFramebuffer(z.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,H,ne,K,te,Pe,Xe,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Fe=Fe[Xe]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(H>=0&&H<=C.width-K&&ne>=0&&ne<=C.height-te){let Ke=xe.getBoundFramebuffer(z.READ_FRAMEBUFFER);xe.bindFramebuffer(z.READ_FRAMEBUFFER,Fe);let tt=C.textures[Ie],_t=tt.format,je=tt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ie);let mt=Ds(tt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,tn),z.bufferData(z.PIXEL_PACK_BUFFER,Pe.byteLength,z.STREAM_READ),z.readPixels(H,ne,K,te,Me.convert(_t),Me.convert(je),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(z.READ_FRAMEBUFFER,Ke);let Ft=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sy(z,Ft,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,tn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Pe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(tn),z.deleteSync(Ft),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,ne=0){let K=Math.pow(2,-ne),te=Math.floor(C.image.width*K),Pe=Math.floor(C.image.height*K),Xe=H!==null?H.x:0,Ie=H!==null?H.y:0;Se.setTexture2D(C,0),xe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ne,0,0,Xe,Ie,te,Pe),xe.unbindTexture()},this.copyTextureToTexture=function(C,H,ne=null,K=null,te=0,Pe=0){let Xe,Ie,Fe,Ke,tt,_t,je,mt,tn,Ft=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if(ne!==null)Xe=ne.max.x-ne.min.x,Ie=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,Ke=ne.min.x,tt=ne.min.y,_t=ne.isBox3?ne.min.z:0;else{let St=Math.pow(2,-te);Xe=Math.floor(C.width*St),Ie=Math.floor(C.height*St),C.isDataArrayTexture?Fe=Ft.depth:C.isData3DTexture?Fe=Math.floor(Ft.depth*St):Fe=1,Ke=0,tt=0,_t=0}K!==null?(je=K.x,mt=K.y,tn=K.z):(je=0,mt=0,tn=0);let Nt=Me.convert(H.format),Bn=Me.convert(H.type),qe;H.isData3DTexture?(Se.setTexture3D(H,0),qe=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Se.setTexture2DArray(H,0),qe=z.TEXTURE_2D_ARRAY):(Se.setTexture2D(H,0),qe=z.TEXTURE_2D),xe.activeTexture(z.TEXTURE0),xe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),xe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xe.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);let ti=xe.getParameter(z.UNPACK_ROW_LENGTH),wt=xe.getParameter(z.UNPACK_IMAGE_HEIGHT),xo=xe.getParameter(z.UNPACK_SKIP_PIXELS),zn=xe.getParameter(z.UNPACK_SKIP_ROWS),hh=xe.getParameter(z.UNPACK_SKIP_IMAGES);xe.pixelStorei(z.UNPACK_ROW_LENGTH,Ft.width),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ft.height),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ke),xe.pixelStorei(z.UNPACK_SKIP_ROWS,tt),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,_t);let Ls=C.isDataArrayTexture||C.isData3DTexture,vo=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let St=We.get(C),An=We.get(H),cr=We.get(St.__renderTarget),Bt=We.get(An.__renderTarget);xe.bindFramebuffer(z.READ_FRAMEBUFFER,cr.__webglFramebuffer),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Sn=0;Sn<Fe;Sn++)Ls&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(C).__webglTexture,te,_t+Sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(H).__webglTexture,Pe,tn+Sn)),z.blitFramebuffer(Ke,tt,Ke+Xe,tt+Ie,je,mt,je+Xe,mt+Ie,z.DEPTH_BUFFER_BIT,z.NEAREST);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||We.has(C)){let St=We.get(C),An=We.get(H);xe.bindFramebuffer(z.READ_FRAMEBUFFER,U),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let cr=0;cr<Fe;cr++)Ls?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,te,_t+cr):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,te),vo?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,An.__webglTexture,Pe,tn+cr):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,An.__webglTexture,Pe),te!==0?z.blitFramebuffer(Ke,tt,Ke+Xe,tt+Ie,je,mt,je+Xe,mt+Ie,z.COLOR_BUFFER_BIT,z.NEAREST):vo?z.copyTexSubImage3D(qe,Pe,je,mt,tn+cr,Ke,tt,Xe,Ie):z.copyTexSubImage2D(qe,Pe,je,mt,Ke,tt,Xe,Ie);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else vo?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(qe,Pe,je,mt,tn,Xe,Ie,Fe,Nt,Bn,Ft.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(qe,Pe,je,mt,tn,Ft.width,Ft.height,Fe,Nt,Ft.data):z.texSubImage3D(qe,Pe,je,mt,tn,Xe,Ie,Fe,Nt,Bn,Ft):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Pe,je,mt,Xe,Ie,Nt,Bn,Ft.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Pe,je,mt,Ft.width,Ft.height,Nt,Ft.data):z.texSubImage2D(z.TEXTURE_2D,Pe,je,mt,Xe,Ie,Nt,Bn,Ft);xe.pixelStorei(z.UNPACK_ROW_LENGTH,ti),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,xo),xe.pixelStorei(z.UNPACK_SKIP_ROWS,zn),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,hh),Pe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&z.generateMipmap(qe),xe.unbindTexture()},this.initRenderTarget=function(C){We.get(C).__webglFramebuffer===void 0&&Se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Se.setTextureCube(C,0):C.isData3DTexture?Se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Se.setTexture2DArray(C,0):Se.setTexture2D(C,0),xe.unbindTexture()},this.resetState=function(){q=0,k=0,G=null,xe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};ot.shadowmap_pars_fragment=`
float sombraAMano(sampler2D m, vec2 t, vec2 uv, float z){
  vec2 p = uv * t, b = floor(p), f = p - b; ivec2 tope = ivec2(t) - 1; float s = 0.0;
  vec3 wx = vec3(0.5 * (1.0 - f.x) * (1.0 - f.x), 0.75 - (f.x - 0.5) * (f.x - 0.5), 0.5 * f.x * f.x), wy = vec3(0.5 * (1.0 - f.y) * (1.0 - f.y), 0.75 - (f.y - 0.5) * (f.y - 0.5), 0.5 * f.y * f.y);
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++) s += wx[i] * wy[j] * step(z, texelFetch(m, clamp(ivec2(b) + ivec2(i, j) - 1, ivec2(0), tope), 0).r);
  return s;
}
`+ot.shadowmap_pars_fragment.replace(/float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/,"shadow = sombraAMano( shadowMap, shadowMapSize, shadowCoord.xy, shadowCoord.z );");var P3=i=>{let e=new vt(i);return new Y(e.r,e.g,e.b)},Yc=new mr(new Uint8Array([255,255,255,255]),1,1);Yc.needsUpdate=!0;var lt={uTiempo:{value:0},uBlanco:{value:P3("#ffffff")},uBruma:{value:new nt(60,190,0,0)},uFoco:{value:new nt(0,0,40,40)},uFocoF:{value:new Ne(0,30)},uSol:{value:new Y(-.52,.74,.43).normalize()},uSolC:{value:new Y(.6,.565,.51)},uAmbA:{value:new Y(.64,.695,.765)},uAmbB:{value:new Y(.56,.61,.69)},uAtlas:{value:Yc},uMascara:{value:Yc},uRes:{value:new Ne(1,1)},uReflejo:{value:Yc},uReflejoF:{value:0},uPuntero:{value:new nt(0,0,0,0)},uAuto:{value:[new nt(0,999,1,0),new nt(0,999,1,0),new nt(0,999,1,0),new nt(0,999,1,0),new nt(0,999,1,0),new nt(0,999,1,0)]},uOnda:{value:new nt(0,0,0,0)},uPlano:{value:Yc},uPlanoR:{value:new nt(-120,-420,240,520)},uLote:{value:new nt(0,9999,1,1)},uAltura:{value:0},uLoteF:{value:0},uRed:{value:new nt(0,0,0,0)},uMar:{value:.34},uReticula:{value:new nt(0,0,24,1)},uPix:{value:1},uEspejo:{value:0}},xr=(i,e=!0)=>{let t=e?pd.clone(Oe.lights):{};return Object.assign(t,lt,i),t},vr=`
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
`,qs=`
uniform vec4 uReticula; uniform float uPix, uEspejo;
vec3 fondo(vec3 w){
  vec3 dir = normalize(w - cameraPosition);
  vec2 p = (gl_FragCoord.xy - uReticula.xy) / uReticula.z, k = floor(p + 0.5), f = (p - k) * uReticula.z;
  float gr = step(mod(k.x, 6.0) + mod(k.y, 6.0), 0.5), r = mix(1.0, 1.9, gr) * uPix;
  float a = (1.0 - smoothstep(r - 0.6, r + 0.6, length(f))) * mix(0.30, 0.60, gr) * smoothstep(0.0, 0.10, dir.y) * uReticula.w;
  return mix(uBlanco, vec3(0.05, 0.12, 0.24), a);
}
`;var at={LISO:0,LAMINA:1,PANEL:2,PUNTOS:3,CORTINA:4,CUBIERTA:5,RIESGO:6,VENTANA:7,TRAILER:8,RACK:9,CARTON:10,CALCA:11,ASFALTO:12},V={tinta:"#12243b",tinta2:"#1d3654",noche:"#0b1726",acero:"#8294a8",aceroClaro:"#b9c4d0",blanco:"#f5f8fb",hueso:"#e6ebf1",concreto:"#cdd6e0",amarillo:"#ffc20e",ambar:"#ffb000",luz:"#fff1cf",vidrio:"#9fb6cc",goma:"#16202c",azul:"#1f6fd6",madera:"#d9b27c",naranja:"#ff8a1f"},I3=i=>{let e=parseInt(i.slice(1),16);return[e>>16&255,e>>8&255,e&255]},l1={},il=i=>l1[i]||(l1[i]=I3(i));function c1(i,e){if(!e||i<1.6)return[0,i];let t=[0,.3,.9].filter(a=>a<i/2),n=t[t.length-1],r=i-n,s=Math.max(1,Math.round((r-n)/e)),o=[...t];for(let a=1;a<s;a++)o.push(n+(r-n)*a/s);for(let a=t.length-1;a>=0;a--)o.push(i-t[a]);return o}var rn=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.k=[],this.i=[],this.nv=0,this.parte=0,this.pivotes=[],this.T=[1,0,0,0,0,1,0,0,0,0,1,0],this.pila=[],this.voltea=!1}dentro({x:e=0,y:t=0,z:n=0,ry:r=0,rx:s=0,rz:o=0,sx:a=1,sy:l=1,sz:c=1},u){this.pila.push([this.T,this.voltea]);let f=this.T,h=Math.cos(r),d=Math.sin(r),p=Math.cos(s),g=Math.sin(s),m=Math.cos(o),_=Math.sin(o),v=[h*m+d*g*_,-h*_+d*g*m,d*p,p*_,p*m,-g,-d*m+h*g*_,d*_+h*g*m,h*p],y=[v[0]*a,v[1]*l,v[2]*c,e,v[3]*a,v[4]*l,v[5]*c,t,v[6]*a,v[7]*l,v[8]*c,n],S=new Array(12);for(let b=0;b<3;b++)for(let w=0;w<4;w++)S[b*4+w]=f[b*4]*y[w]+f[b*4+1]*y[4+w]+f[b*4+2]*y[8+w]+(w===3?f[b*4+3]:0);return this.T=S,a*l*c<0&&(this.voltea=!this.voltea),u(this),[this.T,this.voltea]=this.pila.pop(),this}pieza(e,t){if(this.parte=e,t){let n=this.T,[r,s,o]=t;this.pivotes[e]=[n[0]*r+n[1]*s+n[2]*o+n[3],n[4]*r+n[5]*s+n[6]*o+n[7],n[8]*r+n[9]*s+n[10]*o+n[11]]}return this}v(e,t,n,r,s,o,a,l,c){let u=this.T,f=c._c;this.p.push(u[0]*e+u[1]*t+u[2]*n+u[3],u[4]*e+u[5]*t+u[6]*n+u[7],u[8]*e+u[9]*t+u[10]*n+u[11]);let h=u[0]*r+u[1]*s+u[2]*o,d=u[4]*r+u[5]*s+u[6]*o,p=u[8]*r+u[9]*s+u[10]*o,g=Math.hypot(h,d,p)||1;return this.n.push(h/g,d/g,p/g),this.u.push(a,l),this.c.push(f[0],f[1],f[2]),this.m.push(c.p||0,Math.round((c.e||0)*255),Math.round((c.g===void 0?.25:c.g)*255),c.q||0),this.k.push(this.parte),this.nv++}tri(e,t,n){this.voltea?this.i.push(e,n,t):this.i.push(e,t,n)}cuad(e,t,n,r,s={}){s._c=il(s.c||V.blanco);let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],l=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]],c=Math.hypot(...l)||1;l=l.map(v=>v/c);let u=Math.hypot(...o),f=Math.hypot(...a),h=s.cu||c1(u,s.seg),d=s.cv||c1(f,s.seg),p=s.u0||0,g=s.v0||0,m=this.nv,_=h.length;for(let v of d){let y=v/f;for(let S of h){let b=S/u,w=(1-y)*((1-b)*e[0]+b*t[0])+y*((1-b)*r[0]+b*n[0]),x=(1-y)*((1-b)*e[1]+b*t[1])+y*((1-b)*r[1]+b*n[1]),M=(1-y)*((1-b)*e[2]+b*t[2])+y*((1-b)*r[2]+b*n[2]);this.v(w,x,M,l[0],l[1],l[2],p+(s.ui||this.voltea&&s.p===at.PUNTOS?u-S:S),g+v,s)}}for(let v=0;v<d.length-1;v++)for(let y=0;y<_-1;y++){let S=m+v*_+y,b=S+1,w=S+_,x=w+1;y+v&1?(this.tri(S,b,w),this.tri(b,x,w)):(this.tri(S,b,x),this.tri(S,x,w))}return this}calca(e,t,n,r,s,o={}){o={g:.2,...o,p:at.CALCA},o._c=il(o.c||V.blanco);let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],[u,f]=this.voltea?[s[2],s[0]]:[s[0],s[2]],h=this.nv;return this.v(...e,...c,u,s[1],o),this.v(...t,...c,f,s[1],o),this.v(...n,...c,f,s[3],o),this.v(...r,...c,u,s[3],o),this.tri(h,h+1,h+2),this.tri(h,h+2,h+3),this}caja(e,t,n,r,s,o,a={}){r<e&&([e,r]=[r,e]),s<t&&([t,s]=[s,t]),o<n&&([n,o]=[o,n]);let l=a.caras||"xXyYzZ",c=u=>({...a,...a[u]||{}});return l.includes("Z")&&this.cuad([e,t,o],[r,t,o],[r,s,o],[e,s,o],c("Z")),l.includes("z")&&this.cuad([r,t,n],[e,t,n],[e,s,n],[r,s,n],c("z")),l.includes("X")&&this.cuad([r,t,o],[r,t,n],[r,s,n],[r,s,o],c("X")),l.includes("x")&&this.cuad([e,t,n],[e,t,o],[e,s,o],[e,s,n],c("x")),l.includes("Y")&&this.cuad([e,s,o],[r,s,o],[r,s,n],[e,s,n],c("Y")),l.includes("y")&&this.cuad([e,t,n],[r,t,n],[r,t,o],[e,t,o],c("y")),this}viga(e,t,n,r,s={}){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(...o),l=o.map(g=>g/a),c=Math.abs(l[1])>.95?[0,0,1]:[0,1,0],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],f=Math.hypot(...u);u=u.map(g=>g/f),c=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]];let h=(g,m,_)=>[g[0]+u[0]*m*n/2+c[0]*_*r/2,g[1]+u[1]*m*n/2+c[1]*_*r/2,g[2]+u[2]*m*n/2+c[2]*_*r/2],d=[h(e,-1,-1),h(e,1,-1),h(e,1,1),h(e,-1,1)],p=[h(t,-1,-1),h(t,1,-1),h(t,1,1),h(t,-1,1)];return this.cuad(p[1],d[1],d[2],p[2],s),this.cuad(d[0],p[0],p[3],d[3],s),this.cuad(d[3],p[3],p[2],d[2],s),this.cuad(d[1],p[1],p[0],d[0],s),s.abierta||(this.cuad(p[0],p[1],p[2],p[3],s),this.cuad(d[1],d[0],d[3],d[2],s)),this}cil(e,t,n,r,s,o="y",a=12,l={},c=r){l._c=il(l.c||V.blanco);let u=(g,m,_)=>o==="y"?[e+m,t+g,n+_]:o==="x"?[e+g,t+_,n+m]:[e+_,t+m,n+g],f=(g,m)=>o==="y"?[g,0,m]:o==="x"?[0,m,g]:[m,g,0],h=l.cv||[0,s],d=this.nv,p=a+1;for(let g of h)for(let m=0;m<p;m++){let _=m/a*Math.PI*2,v=r+(c-r)*g/s,y=Math.cos(_),S=Math.sin(_);this.v(...u(g,y*v,S*v),...f(y,S),m/a*2*Math.PI*r,g,l)}for(let g=0;g<h.length-1;g++)for(let m=0;m<a;m++){let _=d+g*p+m,v=_+1,y=_+p,S=y+1;this.tri(_,y,v),this.tri(v,y,S)}if(l.tapas!==!1)for(let[g,m,_]of[[0,r,-1],[s,c,1]]){if(m<1e-4)continue;let v={...l,...l.tapa||{}};v._c=il(v.c||V.blanco);let y=o==="y"?[0,_,0]:o==="x"?[_,0,0]:[0,0,_],S=this.v(...u(g,0,0),...y,0,0,v),b=this.nv;for(let w=0;w<p;w++){let x=w/a*Math.PI*2;this.v(...u(g,Math.cos(x)*m,Math.sin(x)*m),...y,Math.cos(x)*m,Math.sin(x)*m,v)}for(let w=0;w<a;w++)_>0?this.tri(S,b+w+1,b+w):this.tri(S,b+w,b+w+1)}return this}perfil(e,t,n,r,s={},o=null){let l=hs.area(e.map(f=>new Ne(f[0],f[1])))<0,c=(f,h)=>{let[d,p]=e[f],g=o?h*o[f]:h<0?n:r;return t==="zy"?[g,p,d]:[d,p,g]},u=hs.triangulateShape(e.map(f=>new Ne(f[0],f[1])),[]);for(let f of[-1,1]){let h={...s,...s.lado||{}};if(h._c=il(h.c||V.blanco),h.oculto)continue;let d=t==="zy"?[f,0,0]:[0,0,f],p=this.nv;e.forEach((g,m)=>this.v(...c(m,f),...d,g[0],g[1],h));for(let[g,m,_]of u)(t==="zy"?f<0:f>0)?this.tri(p+g,p+m,p+_):this.tri(p+g,p+_,p+m)}if(s.canto!==!1){let f=e.length,h=[...Array(f).keys()];l&&h.reverse();for(let d=0;d<f;d++){let p=h[d],g=h[(d+1)%f],m={...s,...s.cantos&&s.cantos[l?g:p]||{}};m.oculto||(t==="zy"?this.cuad(c(p,-1),c(p,1),c(g,1),c(g,-1),{...m,seg:s.seg}):this.cuad(c(p,-1),c(g,-1),c(g,1),c(p,1),{...m,seg:s.seg}))}}return this}esfera(e,t,n,r,s={},o=12,a=8,l=0,c=1){s._c=il(s.c||V.blanco);let u=this.nv;for(let f=0;f<=a;f++)for(let h=0;h<=o;h++){let d=(l+(c-l)*f/a)*Math.PI,p=h/o*Math.PI*2,g=Math.sin(d)*Math.cos(p),m=Math.cos(d),_=Math.sin(d)*Math.sin(p);this.v(e+g*r,t+m*r,n+_*r,g,m,_,h,f,s)}for(let f=0;f<a;f++)for(let h=0;h<o;h++){let d=u+f*(o+1)+h,p=d+1,g=d+o+1,m=g+1;this.tri(d,p,g),this.tri(p,m,g)}return this}geometria(e=!1,t=null){let n=new xi,r=this.nv;n.setAttribute("position",new jt(new Float32Array(this.p),3));let s=new Int8Array(r*4);for(let a=0;a<r;a++)for(let l=0;l<3;l++)s[a*4+l]=Math.round(this.n[a*3+l]*127);n.setAttribute("normal",new jt(s,4,!0)),n.setAttribute("aUv",new jt(new Float32Array(this.u),2));let o=new Uint8Array(r*4);for(let a=0;a<r;a++)o[a*4]=this.c[a*3],o[a*4+1]=this.c[a*3+1],o[a*4+2]=this.c[a*3+2],o[a*4+3]=t?t[a]:255;return n.setAttribute("aCol",new jt(o,4,!0)),n.setAttribute("aMat",new jt(new Uint8Array(this.m),4,!1)),e&&n.setAttribute("aPieza",new jt(new Float32Array(this.k),1)),n.setIndex(new jt(r>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),n.computeBoundingSphere(),n}};var Fi=48,Ui=56,$0=13,jc=1.25,qn=14,cn=[12.2,46.6],yr=[15,19.7,24.4,29.1,33.8,38.5,43.2],Mt={};function u1(i,e,t,{hoja:n=!0,hueco:r=!1}={}){let s={c:V.goma,g:.08,seg:0};i.caja(e-1.95,0,0,e-1.47,3.95,.62,s),i.caja(e+1.47,0,0,e+1.95,3.95,.62,s),i.caja(e-1.95,3.35,0,e+1.95,4.05,.74,s),i.caja(e-1.98,0,.3,e-1.9,3.95,.66,{c:V.amarillo,g:.2}),i.caja(e+1.9,0,.3,e+1.98,3.95,.66,{c:V.amarillo,g:.2}),n&&i.cuad([e-1.47,0,.07],[e+1.47,0,.07],[e+1.47,3.36,.07],[e-1.47,3.36,.07],{c:V.hueso,p:at.CORTINA,g:.35}),i.caja(e-1.35,-.55,0,e-.95,-.02,.22,{c:V.amarillo}),i.caja(e+.95,-.55,0,e+1.35,-.02,.22,{c:V.amarillo}),r||i.caja(e-.9,-.1,0,e+.9,-.02,.34,{c:V.acero}),i.caja(e-.42,4.72,0,e+.42,4.86,.5,{c:V.tinta}),i.caja(e-.36,4.66,.08,e+.36,4.72,.46,{c:V.luz,e:1}),Mt.num&&(i.caja(e-.46,5.35,0,e+.46,6.27,.05,{c:V.amarillo}),i.calca([e-.46,5.35,.06],[e+.46,5.35,.06],[e+.46,6.27,.06],[e-.46,6.27,.06],Mt.num[t],{c:V.amarillo}))}function h1(i,e=cn[0],t=cn[1],n=null){let r=qn,s=jc,o={c:"#e9edf2",p:at.ASFALTO,g:.1,seg:2.4};i.cuad([e,-s,0],[e,0,r],[t,0,r],[t,-s,0],o),n&&n("fosa",0,[0,0,0]),i.cuad([e,-s,0],[t,-s,0],[t,0,0],[e,0,0],{c:V.concreto,seg:2.4}),i.cuad([e,-s,r],[e,-s,0],[e,0,0],[e,0,r],{c:V.concreto,seg:2.4}),i.cuad([t,-s,0],[t,-s,r],[t,0,r],[t,0,0],{c:V.concreto,seg:2.4}),n&&n("baranda",0,[(e+t)/2,0,r/2]);for(let a of[e-.18,t+.18]){i.caja(a-.18,0,0,a+.18,.42,r+.3,{c:V.amarillo,p:at.RIESGO,q:12,seg:0,g:.2});for(let l=.6;l<r;l+=2.2)i.caja(a-.04,.42,l-.04,a+.04,1.32,l+.04,{c:V.amarillo});i.caja(a-.04,1.26,.4,a+.04,1.34,r-.4,{c:V.amarillo}),i.caja(a-.03,.84,.4,a+.03,.9,r-.4,{c:V.amarillo})}}function Oi(i,e,t,n,r=0,{casco:s=!0,chaleco:o=!0,sentada:a=!1}={}){i.dentro({x:e,y:t,z:n,ry:r},()=>{let l=a?.45:.86;a||(i.cil(-.1,0,0,.085,.86,"y",6,{c:V.tinta}),i.cil(.1,0,.04,.085,.86,"y",6,{c:V.tinta})),i.cil(0,l,0,.19,.6,"y",8,{c:o?V.amarillo:V.acero},.235),i.cil(-.27,l+.08,0,.06,.5,"y",6,{c:o?V.tinta2:V.acero}),i.cil(.27,l+.08,0,.06,.5,"y",6,{c:o?V.tinta2:V.acero}),i.esfera(0,l+.76,0,.125,{c:"#c99a78"},8,6),s&&(i.esfera(0,l+.79,0,.155,{c:V.blanco,g:.5},8,4,0,.5),i.cil(0,l+.78,.03,.19,.03,"y",8,{c:V.blanco}))})}function f1(i,e,t=null){let n=t||(()=>{}),r=-1.9,s=11,o=1.9,a=-13.6,l=9.8,c=4.7,u={c:V.blanco,g:.3,seg:2.6};n("oficina",.95,[4.5,l,-6]),i.caja(r-.7,l-.62,a-.3,s+.3,l,o+.7,u),i.caja(r-.7,l,a-.3,r-.45,l+.35,o+.7,u),i.caja(r-.45,l,o+.45,s+.3,l+.35,o+.7,u),i.caja(r-.7,l-.74,a-.3,r-.58,l-.62,o+.7,{c:V.amarillo}),i.caja(r-.7,l-.74,o+.58,s+.3,l-.62,o+.7,{c:V.amarillo}),n("oficina",.4,[4.5,c,-6]),i.caja(r-.16,c-.42,a,s,c,o+.16,u),n("oficina",0,[4.5,0,-6]),i.caja(r-.3,0,a,s,.22,o+.3,{c:V.concreto,seg:2.6}),n("oficina",.2,[4.5,0,-6]);let f={c:"#eef2f6",seg:2.6,e:.28},h=l-.62;i.cuad([5.2,.22,a+.1],[5.2,.22,-4.4],[5.2,h,-4.4],[5.2,h,a+.1],{...f,ui:1}),i.cuad([5.2,.22,-4.4],[s-.1,.22,-4.4],[s-.1,h,-4.4],[5.2,h,-4.4],f),i.cuad([r,.22,a+.1],[5.2,.22,a+.1],[5.2,h,a+.1],[r,h,a+.1],f),i.cuad([s-.1,.22,-4.4],[s-.1,.22,o],[s-.1,h,o],[s-.1,h,-4.4],{...f,ui:1});for(let m of[c-.44,h-.02])for(let _=a+1.6;_<o-.6;_+=2.4)i.caja(r+.9,m-.05,_,4.6,m,_+.28,{c:V.luz,e:1,caras:"yxXzZ"});for(let m of[c-.44,h-.02])for(let _=6.4;_<s-.8;_+=2.2)i.caja(_,m-.05,-3.4,_+.28,m,o-.7,{c:V.luz,e:1,caras:"yxXzZ"});n("oficina",.7,[4.5,.2,-6]);let d=(m,_,v,y)=>i.dentro({x:m,y:_,z:v,ry:y},()=>{i.caja(-.8,.7,-.38,.8,.76,.38,{c:V.madera,e:.15}),i.caja(-.74,0,-.34,-.68,.7,.34,{c:V.tinta}),i.caja(.68,0,-.34,.74,.7,.34,{c:V.tinta}),i.caja(-.34,.86,-.2,.34,1.28,-.16,{c:V.tinta}),i.caja(-.3,.9,-.16,.3,1.24,-.15,{c:"#bfe0ff",e:1}),i.caja(-.26,.42,.5,.26,.5,1,{c:V.tinta2}),i.caja(-.26,.5,.94,.26,1.06,1,{c:V.tinta2})});for(let[m,_]of[[c,0],[.22,1]]){for(let v=0;v<4;v++)d(.2+v%2*2.6,m,-11+Math.floor(v/2)*4.2+_,v%2?0:Math.PI);for(let v=0;v<2;v++)d(6.8+v*2.4,m,-1.4,Math.PI/2)}Oi(i,3.6,c,-4.6,1.9,{casco:!1,chaleco:!1}),Oi(i,1.2,c,.7,2.6,{casco:!0}),Oi(i,8.6,c,.5,.3,{casco:!1,chaleco:!1}),Oi(i,4.4,.22,-8.4,-1.2,{casco:!1,chaleco:!1}),n("oficina",.55,[4.5,0,-6]);let p={c:V.noche,g:.4};for(let m=a;m<=o+.01;m+=(o-a)/9)i.caja(r-.07,.22,m-.05,r+.07,h,m+.05,p);for(let m=0;m<=7;m++){let _=r+(s-r)*m/7;i.caja(_-.05,.22,o-.07,_+.05,h,o+.07,p)}for(let m of[2.9,c+2.7])i.caja(r-.05,m,a,r+.05,m+.08,o,p),i.caja(r,m,o-.05,s,m+.08,o+.05,p);i.caja(r-1.9,0,-8.6,r,.12,-3.6,{c:V.concreto});let g=(m,_,v,y)=>{i.caja(r-.75,m,_,r-.05,v,y,{c:V.blanco,g:.3}),i.caja(r-.78,m,_,r-.75,v,y,{c:V.amarillo})};g(.12,-8,3.4,-7.8),g(.12,-4.4,3.4,-4.2),g(3.4,-8,3.62,-4.2),n("oficina",.8,[4.5,0,-6]),e&&(e.cuad([r,.22,a],[r,.22,o],[r,h,o],[r,h,a],{}),e.cuad([r,.22,o],[s,.22,o],[s,h,o],[r,h,o],{}))}function D3(i,e=12.25,t=null){[[12.6,-9.2],[35,-20.8],[23.8,-40.2],[35,-48]].forEach(([n,r],s)=>{t&&t("equipo",s/3,[n,e,r]),i.caja(n-1.6,e+.3,r-1.1,n+1.6,e+1.9,r+1.1,{c:V.aceroClaro,p:at.PANEL,q:11,g:.3}),i.cil(n-.7,e+1.9,r,.52,.16,"y",14,{c:V.tinta}),i.cil(n+.7,e+1.9,r,.52,.16,"y",14,{c:V.tinta}),i.caja(n-1.4,e,r-.9,n+1.4,e+.3,r+.9,{c:V.tinta})})}var Ys=Array.from({length:8},(i,e)=>-.6-e*7.8286),js=[.6,16.2,31.8,47.4];function bd(i,e,{reg:t=null,numero:n=0}={}){let r=Fi,s=Ui,o=!!t,a=t||(()=>{}),l=3,c={c:V.tinta2,g:.5,seg:l},u={c:"#eef2f6",g:.15,p:at.LAMINA,q:10,seg:l},f={c:V.concreto};o&&L3(i,a);for(let v=0;v<6;v++){let y=-14-v*7,S=y-7;a("bulevar",v/5,[0,0,(y+S)/2]),i.caja(-.14,0,S,0,1.2,y,{c:V.concreto,p:at.PANEL,q:70,seg:l,caras:"xYz"}),i.cuad([0,1.2,S],[0,1.2,y],[0,10.2,y],[0,10.2,S],{...c,p:at.PUNTOS,u0:S+s}),i.cuad([.12,10.2,S],[.12,10.2,y],[.12,11.45,y],[.12,11.45,S],{c:V.tinta,p:at.VENTANA,q:16,g:.8,u0:S+s}),o&&(i.cuad([.3,0,y],[.3,0,S],[.3,11.45,S],[.3,11.45,y],{...u,u0:-y}),i.cuad([0,0,y],[.3,0,y],[.3,11.45,y],[0,11.45,y],f),i.cuad([.3,0,S],[0,0,S],[0,11.45,S],[.3,11.45,S],f))}a("bulevar",.05,[0,9.2,-7]),i.cuad([0,9.2,-14],[0,9.2,0],[0,10.2,0],[0,10.2,-14],c),i.cuad([.12,10.2,-14],[.12,10.2,0],[.12,11.45,0],[.12,11.45,-14],{c:V.tinta,p:at.VENTANA,q:16,g:.8,u0:s-14});let h={c:V.hueso,p:at.PANEL,q:47,seg:0};[[11,12.65,0],...yr.map((v,y)=>[v-2.35,v+2.35,y+1]),[45.55,r,0]].forEach(([v,y,S],b)=>{a("frente",b/8,[(v+y)/2,0,0]);let w={...h,u0:v-12.65};if(!S)i.cuad([v,0,0],[y,0,0],[y,5,0],[v,5,0],w),o&&i.cuad([y,0,-.25],[v,0,-.25],[v,5,-.25],[y,5,-.25],u);else{let x=yr[S-1],M=3.36,E=1.47;i.cuad([v,0,0],[x-E,0,0],[x-E,5,0],[v,5,0],w),i.cuad([x+E,0,0],[y,0,0],[y,5,0],[x+E,5,0],{...w,u0:w.u0+2.35+E}),i.cuad([x-E,M,0],[x+E,M,0],[x+E,5,0],[x-E,5,0],{...w,u0:w.u0+2.35-E,v0:M}),o&&(i.cuad([x-E,0,-.25],[v,0,-.25],[v,5,-.25],[x-E,5,-.25],u),i.cuad([y,0,-.25],[x+E,0,-.25],[x+E,5,-.25],[y,5,-.25],u),i.cuad([x+E,M,-.25],[x-E,M,-.25],[x-E,5,-.25],[x+E,5,-.25],u),i.cuad([x-E,0,0],[x-E,0,-.25],[x-E,M,-.25],[x-E,M,0],{c:V.amarillo}),i.cuad([x+E,0,-.25],[x+E,0,0],[x+E,M,0],[x+E,M,-.25],{c:V.amarillo}),i.cuad([x-E,M,-.25],[x+E,M,-.25],[x+E,M,0],[x-E,M,0],{c:V.tinta}))}});for(let v=0;v<5;v++){let y=11+v*7.4,S=y+7.4;if(a("alto",v/4,[(y+S)/2,5,0]),i.cuad([y,5,0],[S,5,0],[S,10.2,0],[y,10.2,0],{...c,p:at.LAMINA,u0:v*7.4}),i.cuad([y,10.2,-.12],[S,10.2,-.12],[S,11.45,-.12],[y,11.45,-.12],{c:V.tinta,p:at.VENTANA,q:16,g:.8,u0:y}),i.caja(y,4.88,0,S,5.02,.16,{c:V.amarillo}),o&&(i.cuad([S,5,-.25],[y,5,-.25],[y,11.45,-.25],[S,11.45,-.25],u),i.cuad([S,5,0],[S,5,-.25],[S,11.45,-.25],[S,11.45,0],f),i.cuad([y,5,-.25],[y,5,0],[y,11.45,0],[y,11.45,-.25],f)),!o&&v===1&&Mt.logoB&&i.calca([19.6,6,.03],[31,6,.03],[31,9.65,.03],[19.6,9.65,.03],Mt.logoB,{c:V.tinta2,g:.4,q:1}),o&&(v===1||v===2)){let b=v===1?0:1;if(Mt.logoB){let w=19.6+b*0,x=Mt.logoB,M=x[0]+(x[2]-x[0])*((25.8-19.6)/11.4);b?i.calca([25.8,6,.03],[31,6,.03],[31,9.65,.03],[25.8,9.65,.03],[M,x[1],x[2],x[3]],{c:V.tinta2,g:.4,q:1}):i.calca([19.6,6,.03],[25.8,6,.03],[25.8,9.65,.03],[19.6,9.65,.03],[x[0],x[1],M,x[3]],{c:V.tinta2,g:.4,q:1})}}}a("alto",0,[5.5,9.2,0]),i.cuad([0,9.2,0],[11,9.2,0],[11,10.2,0],[0,10.2,0],{...c,p:at.LAMINA}),i.cuad([0,10.2,-.12],[11,10.2,-.12],[11,11.45,-.12],[0,11.45,-.12],{c:V.tinta,p:at.VENTANA,q:16,g:.8});for(let v=0;v<7;v++){let y=-v*8,S=y-8;a("costado",v/6,[r,0,(y+S)/2]),i.cuad([r,0,y],[r,0,S],[r,11.45,S],[r,11.45,y],{...c,p:at.LAMINA,u0:-y}),o&&(i.cuad([r-.3,0,S],[r-.3,0,y],[r-.3,11.45,y],[r-.3,11.45,S],u),i.cuad([r-.3,0,y],[r,0,y],[r,11.45,y],[r-.3,11.45,y],f),i.cuad([r,0,S],[r-.3,0,S],[r-.3,11.45,S],[r,11.45,S],f))}for(let v=0;v<6;v++){let y=r-v*8,S=y-8;a("fondo",v/5,[(y+S)/2,0,-s]),i.cuad([y,0,-s],[S,0,-s],[S,11.45,-s],[y,11.45,-s],{...c,p:at.LAMINA,u0:r-y}),o&&(i.cuad([S,0,-s+.3],[y,0,-s+.3],[y,11.45,-s+.3],[S,11.45,-s+.3],u),i.cuad([y,0,-s+.3],[y,0,-s],[y,11.45,-s],[y,11.45,-s+.3],f),i.cuad([S,0,-s],[S,0,-s+.3],[S,11.45,-s+.3],[S,11.45,-s],f))}let p={c:V.blanco,g:.3,seg:l},g=.42,m=11.45,_=$0;for(let v=0;v<4;v++){let y=g-v*(s+2*g)/4,S=y-(s+2*g)/4;a("remate",v/7,[0,m,(y+S)/2]),i.caja(-g,m,S,.35,_,y,p),i.caja(-g-.05,m+.12,S,-g,m+.3,v?y:y+.05,{c:V.amarillo})}for(let v=0;v<4;v++){let y=.35+v*(r-.7)/4,S=y+(r-.7)/4;a("remate",(v+4)/7,[(y+S)/2,m,0]),i.caja(y,m,-.35,S,_,g,p),i.caja(v?y:-g,m+.12,g,v<3?S:r+g,m+.3,g+.05,{c:V.amarillo})}for(let v=0;v<4;v++){let y=g-v*(s+2*g)/4,S=y-(s+2*g)/4;a("remate",v/7,[r,m,(y+S)/2]),i.caja(r-.35,m,S,r+g,_,y,p)}a("remate",.8,[r/2,m,-s]),i.caja(.35,m,-s-g,r-.35,_,-s+.35,p);for(let v=0;v<7;v++)for(let y=0;y<6;y++){let S=.35+y*7.883,b=-.35-v*7.9,w=7.883,x=7.9,M=12.25;if(a("cubierta",(y/5+v/6)/2,[S+w/2,M,b-x/2],{i:y,j:v}),i.cuad([S,M,b],[S+w,M,b],[S+w,M,b-x],[S,M,b-x],{c:"#e9eef3",p:at.CUBIERTA,seg:3.4,g:.2,u0:y*w,v0:v*x}),o&&(i.cuad([S,M-.14,b-x],[S+w,M-.14,b-x],[S+w,M-.14,b],[S,M-.14,b],{c:"#f3f6f9",e:.25}),i.caja(S,M-.14,b-x,S+w,M,b,{c:V.concreto,caras:"xXzZ"})),(y===1||y===3||y===5||y===0)&&v%2===0||v%2&&(y===2||y===4)){let E=S+w/2,A=b-x/2;i.caja(E-.8,M,A-2.9,E+.8,M+.3,A+2.9,{c:"#f7fbff",Y:{c:"#dcecff",e:.55,g:.6}})}}D3(i,12.25,t?a:null),a("oficina",0,[4.5,0,-6]),f1(i,e,t?a:null),a("marquesina",0,[29.5,5,0]),i.caja(12.6,4.98,0,46.4,5.16,2.38,{c:V.blanco,g:.3,seg:l,caras:"xXyYz"}),i.caja(12.6,4.84,2.38,46.4,5.2,2.5,{c:V.tinta});for(let v=12.65;v<47;v+=4.7)i.viga([v,7.2,0],[v,5.16,2.4],.07,.07,{c:V.tinta});yr.forEach((v,y)=>{a("anden",y/6,[v,0,0]),u1(i,v,y+1,{hoja:!o}),o&&(a("hoja",y/6,[v,3.36,-.1],{n:y+1}),i.caja(v-1.46,0,-.14,v+1.46,3.4,-.08,{c:V.hueso,p:at.CORTINA,g:.35}))}),a("rampa",0,[0,0,qn]),h1(i,cn[0],cn[1],t?a:null),Mt.nave&&n&&(a("letrero",0,[40.3,7.9,0]),i.calca([36,6.4,.03],[44.6,6.4,.03],[44.6,9.4,.03],[36,9.4,.03],Mt.nave[n],{c:V.tinta2,g:.4,q:1}))}function L3(i,e){let t=Fi,n=Ui,r={c:V.hueso,g:.4},s={c:V.amarillo,g:.4};for(let o=0;o<4;o++)for(let a=0;a<4;a++){let l=a*t/4,c=-o*n/4;e("losa",(a+o)/6,[l+t/8,0,c-n/8]),i.caja(l+.03,-.3,c-n/4+.03,l+t/4-.03,.02,c-.03,{c:"#f1f4f7",g:.95,seg:3,caras:"xXYzZ"})}Ys.forEach((o,a)=>{js.forEach((l,c)=>{e("columna",(a+c*.35)/8.05,[l,0,o]),i.caja(l-.24,.02,o-.24,l+.24,10.3,o+.24,{...r,seg:3}),i.caja(l-.42,.02,o-.42,l+.42,.12,o+.42,{c:V.acero}),i.caja(l-.26,.12,o-.26,l+.26,1.3,o+.26,{c:V.amarillo,p:at.RIESGO,q:6})});for(let l=0;l<3;l++){let c=js[l],u=js[l+1],f=10.35,h=11.85,d=6,p={...r,abierta:!0};e("armadura",(a+l*.4)/7.8,[(c+u)/2,f,o]),i.viga([c,h,o],[u,h,o],.2,.16,r),i.viga([c,f,o],[u,f,o],.2,.16,r);for(let g=0;g<d;g++){let m=c+(u-c)*g/d,_=c+(u-c)*(g+1)/d,v=(m+_)/2;i.viga([m,f,o],[v,h,o],.1,.1,p),i.viga([v,h,o],[_,f,o],.1,.1,p)}}});for(let o=0;o<7;o++)for(let a=0;a<3;a++){let l=Ys[o],c=Ys[o+1];e("larguero",(o+a*.3)/6.6,[js[a]+7.8,11.98,(l+c)/2],{paso:a===1&&o===4});for(let u=0;u<6;u++){let f=js[a]+.2+u*2.6;i.viga([f,12.02,l],[f,12.02,c],.1,.2,{c:V.aceroClaro,abierta:!0})}}for(let o=0;o<7;o++){let a=(Ys[o]+Ys[o+1])/2;e("lampara",o/6,[24,10.2,a]);for(let l of[11.1,17.1,23.1,29.1,35.1,41.1])i.caja(l-.12,9.9,a-1.7,l+.12,9.98,a+1.7,{c:V.luz,e:1}),i.caja(l-.16,9.98,a-1.75,l+.16,10.06,a+1.75,{c:V.hueso})}}function d1(i,e,{numero:t=2}={}){let n=Fi,r=Ui,s=3,o=4,a=r/o,l=9.6,c=13.6,u={c:V.blanco,p:at.LAMINA,g:.35,seg:s},f=[];for(let h=0;h<o;h++)f.push([-h*a,l],[-h*a,c],[-(h+1)*a,l]);i.caja(-.14,0,-r,0,1.2,-13.6,{c:V.concreto,p:at.PANEL,seg:s,caras:"xYz"}),i.cuad([0,0,-r],[0,0,-13.6],[0,l,-13.6],[0,l,-r],u),i.cuad([0,9.2,-13.6],[0,9.2,0],[0,l,0],[0,l,-13.6],u),i.cuad([n,0,0],[n,0,-r],[n,l,-r],[n,l,0],u);for(let h=0;h<o;h++){let d=-h*a,p=-(h+1)*a,g=[[p,l],[d,l],[d,c]];i.perfil(g,"zy",0,n,{...u,canto:!1}),i.cuad([.4,l,d],[n-.4,l,d],[n-.4,c-.35,d],[.4,c-.35,d],{c:V.tinta,p:at.VENTANA,q:16,g:.9}),i.caja(-.3,c-.35,d-.3,n+.3,c+.1,d+.35,{c:V.tinta2,g:.4}),i.caja(-.3,c-.35,d+.35,n+.3,c-.2,d+.4,{c:V.amarillo}),i.cuad([-.3,c+.02,d],[n+.3,c+.02,d],[n+.3,l+.02,p],[-.3,l+.02,p],{c:"#e9eef3",p:at.CUBIERTA,seg:s,g:.2}),i.caja(-.35,l-.1,p,.05,l+.25,p+.3,{c:V.tinta2})}for(let h=-14;h>=-r;h-=7)i.caja(-.42,0,h-.28,0,l,h+.28,{c:V.hueso,seg:0});for(let h=-14;h>-r+1;h-=7)i.caja(-.08,5.6,h-5.9,0,7.8,h-1.1,{c:V.tinta,p:at.VENTANA,q:16,g:.8,caras:"xyYzZ"}),i.caja(-.2,7.8,h-6.1,0,7.95,h-.9,{c:V.tinta});i.cuad([11,0,0],[n,0,0],[n,5,0],[11,5,0],{c:V.concreto,p:at.PANEL,q:47,seg:s}),i.cuad([11,5,0],[n,5,0],[n,l,0],[11,l,0],u),i.cuad([0,9.2,0],[11,9.2,0],[11,l,0],[0,l,0],u),i.cuad([n,0,-r],[0,0,-r],[0,l,-r],[n,l,-r],u),i.caja(11.2,4.88,0,n,5.02,.16,{c:V.amarillo}),f1(i,e),i.caja(12.6,4.98,0,46.4,5.16,2.5,{c:V.tinta2,g:.3,seg:s});for(let h=12.65;h<47;h+=4.7)i.viga([h,7.2,0],[h,5.16,2.4],.07,.07,{c:V.tinta});yr.forEach((h,d)=>u1(i,h,d+1)),h1(i),Mt.logo&&i.calca([20,5.95,.03],[30.2,5.95,.03],[30.2,9.2,.03],[20,9.2,.03],Mt.logo,{c:V.blanco,g:.3,q:1}),Mt.naveT&&i.calca([36,5.95,.03],[44.6,5.95,.03],[44.6,8.95,.03],[36,8.95,.03],Mt.naveT[t],{c:V.blanco,g:.3,q:1})}var Oo=2048,Zc=(i,e,t,n)=>[i/Oo,1-(e+n)/Oo,(i+t)/Oo,1-e/Oo],No={logo:[0,0,1e3,320],logoB:[1024,0,1e3,320],acceso:[720,1850,600,100],andenes:[0,1850,700,100],bienvenido:[1330,1850,700,100]};for(let i in No)Mt[i]=Zc(...No[i]);Mt.num=[null];Mt.nave=[null];Mt.naveT=[null];Mt.techo=[];for(let i=1;i<=7;i++)Mt.num[i]=Zc((i-1)*200,340,190,190);var m1=i=>[(i-1)%4*512,560+Math.floor((i-1)/4)*180,500,174];for(let i=1;i<=8;i++){let[e,t,n,r]=m1(i);Mt.nave[i]=Zc(e,t,n,r),Mt.naveT[i]=Zc(e,t+380,n,r)}for(let i=0;i<4;i++)Mt.techo[i]=Zc(i*512,1320,500,500);var J0=(i,e)=>`${i} ${e}px Archivo, system-ui, sans-serif`,p1=i=>new Promise(e=>{let t=new Image;t.crossOrigin="anonymous",t.onload=()=>e(t),t.onerror=()=>e(null),t.src=i});async function g1(i){let e=document.fonts?Promise.race([Promise.all([document.fonts.load("900 100px Archivo","IMAX0123"),document.fonts.load("700 40px Archivo","Nave")]),new Promise(h=>setTimeout(h,1800))]):null,[t,n]=await Promise.all([p1(i+"img/logo.webp"),p1(i+"img/logo-blanco.webp"),e]),r=document.createElement("canvas");r.width=r.height=Oo;let s=r.getContext("2d");s.clearRect(0,0,Oo,Oo),"fontStretch"in s&&(s.fontStretch="expanded"),s.imageSmoothingQuality="high";let o=(h,d,p,g,m,_,v,y)=>{s.fillStyle=y,s.font=J0(_,v),s.textAlign="center",s.textBaseline="middle",s.fillText(h,d+g/2,p+m/2+v*.04,g*.96)},a=(h,[d,p,g,m],_)=>{if(h){let v=Math.min(g/h.width,m/h.height)*.94,y=h.width*v,S=h.height*v;s.drawImage(h,d+(g-y)/2,p+(m-S)/2,y,S)}else o("i-MAX",d,p,g,m,900,m*.6,_)};a(t,No.logo,"#1457b8"),a(n,No.logoB,"#ffffff");for(let h=1;h<=7;h++)o(String(h),(h-1)*200,340,190,190,900,150,"#0b1726");for(let h=1;h<=8;h++){let[d,p,g,m]=m1(h),_="N"+String(h).padStart(2,"0");o(_,d,p,g,m,900,170,"#ffffff"),o(_,d,p+380,g,m,900,170,"#12243b")}"IMAX".split("").forEach((h,d)=>o(h,d*512,1320,500,500,900,600,"#12243b")),o("ANDENES",...No.andenes,800,84,"#12243b"),o("ACCESO",...No.acceso,800,84,"#12243b"),o("BIENVENIDO",...No.bienvenido,800,84,"#ffffff");let l=new Wa(r);l.colorSpace=ni,l.anisotropy=8,l.minFilter=ps,l.magFilter=nn,l.generateMipmaps=!0;let c=document.createElement("canvas");c.width=1050,c.height=225;let u=c.getContext("2d");"fontStretch"in u&&(u.fontStretch="ultra-expanded"),u.fillStyle="#000",u.fillRect(0,0,1050,225),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="alphabetic",u.font=J0(900,236),u.fillText("IMAX",525,196,900);let f=new Wa(c);return f.colorSpace=_r,f.minFilter=nn,f.generateMipmaps=!1,{atlas:l,mascara:f}}function Q0(i,e,{ancho:t=1,espacio:n=.04,peso:r=900,umbral:s=.35,corrido:o=!0}={}){let l=e*12,c=document.createElement("canvas"),u=c.getContext("2d",{willReadFrequently:!0}),f=()=>{"fontStretch"in u&&(u.fontStretch="ultra-expanded"),u.font=J0(r,l*1.43),"letterSpacing"in u&&(u.letterSpacing=`${l*n}px`),u.textBaseline="alphabetic"};f();let h=Math.ceil(u.measureText(i).width*t);c.width=h+24,c.height=l,f(),u.fillStyle="#000",u.fillRect(0,0,c.width,l),u.fillStyle="#fff",u.save(),u.translate(12,0),u.scale(t,1),u.fillText(i,0,l*.985),u.restore();let d=u.getImageData(0,0,c.width,l).data,p=[],g=Math.floor(c.width/12);for(let m=0;m<e;m++)for(let _=0;_<g;_++){let v=0;for(let y=0;y<12;y+=2)for(let S=0;S<12;S+=2)v+=d[((m*12+y)*c.width+_*12+S)*4];v/=255*(12/2)*(12/2),v>s&&p.push([(_+.5-g/2)/e,1-(m+.5)/e,v])}return p}var _1=`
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
`,x1=`
#ifdef USE_INSTANCING
  attribute vec4 aInst; uniform vec2 uCrece;
  float crecer(mat4 M){ float t = clamp((M[3].z - uCrece.x) / uCrece.y - aInst.w * 0.9, 0.0, 1.0); float q = t - 1.0; return t <= 0.0 ? 0.0 : 1.0 + 2.4 * q * q * q + 1.4 * q * q; }
#endif
`,v1=`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec2 aUv; attribute vec4 aCol, aMat;
varying vec2 vU; varying vec4 vC; flat varying vec4 vM; varying vec3 vN, vW; varying float vBrillo;
#ifdef USE_INSTANCING
  flat varying vec4 vInst;
#endif
${_1}
${x1}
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
}`,N3=`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${vr}
${qs}
uniform sampler2D uAtlas, uMascara;
uniform float uLuces, uOpaco; uniform vec4 uLetra;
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
    alb = mix(alb, mix(vec3(0.30, 0.42, 0.56), vec3(0.92, 0.95, 1.0), t), d * mix(0.55, 1.0, t));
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
      alb = mix(alb, vec3(0.0085, 0.030, 0.078), dd * step(0.01, rr));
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
}`,O3=`
#include <common>
${_1}
${x1}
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
}`,F3="void main(){ gl_FragColor = vec4(1.0); }",y1=new Ne(-9999,1);function Td({piezas:i=null,dos:e=!1,crece:t=y1}={}){let n={};return i&&(n.PIEZAS=1),new Wt({vertexShader:v1,fragmentShader:N3,defines:n,lights:!0,side:e?er:Gr,uniforms:xr({uPiezas:{value:i},uLuces:{value:1},uOpaco:{value:1},uCrece:{value:t},uLetra:{value:new nt(0,0,0,0)}})})}function Ad(i=null,e=y1){let t={};return i&&(t.PIEZAS=1),new Wt({vertexShader:O3,fragmentShader:F3,defines:t,uniforms:{uPiezas:{value:i},uCrece:{value:e}}})}function eg(i=null){let e={};return i&&(e.PIEZAS=1),new Wt({vertexShader:v1,defines:e,lights:!0,transparent:!0,depthWrite:!1,uniforms:xr({uPiezas:{value:i}}),fragmentShader:`
#include <common>
${vr}
${qs}
varying vec2 vU; varying vec4 vC; flat varying vec4 vM; varying vec3 vN, vW; varying float vBrillo;
void main(){
  vec3 N = normalize(gl_FrontFacing ? vN : -vN), V = normalize(cameraPosition - vW);
  float F = 0.05 + 0.95 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
  vec3 R = reflect(-V, N);
  vec3 c = entorno(R) * mix(0.75, 1.0, smoothstep(-0.2, 0.5, R.y));
  float a = clamp(0.10 + F * 0.85, 0.0, 0.92);
  c = mix(vec3(0.05, 0.12, 0.22), c, clamp(F * 1.6 + 0.12, 0.0, 1.0));
  c = mix(c, vec3(1.0, 0.54, 0.004), vBrillo);
  float b = bruma(vW);
  gl_FragColor = vec4(c, mix(a, 0.0, b));
  #include <colorspace_fragment>
}`})}var wd=class{constructor(e){this.n=e,this.d=new Float32Array(e*16),this.tex=new mr(this.d,4,e,ai,oi),this.tex.minFilter=this.tex.magFilter=kt,this.tex.needsUpdate=!0;for(let t=0;t<e;t++)this.pon(t,null)}pon(e,t,n=0,r=0,s=0,o=0,a=0,l=0,c=1,u=1,f=0,h=c){let d=e*16,p=this.d,g=Math.cos(a),m=Math.sin(a),_=Math.cos(o),v=Math.sin(o),y=Math.cos(l),S=Math.sin(l),b=(g*y+m*v*S)*c,w=(-g*S+m*v*y)*h,x=m*_*c,M=_*S*c,E=_*y*h,A=-v*c,I=(-m*y+g*v*S)*c,L=(m*S+g*v*y)*h,D=g*_*c,U=t?t[0]:0,B=t?t[1]:0,q=t?t[2]:0;p[d]=b,p[d+1]=w,p[d+2]=x,p[d+3]=U+n-(b*U+w*B+x*q),p[d+4]=M,p[d+5]=E,p[d+6]=A,p[d+7]=B+r-(M*U+E*B+A*q),p[d+8]=I,p[d+9]=L,p[d+10]=D,p[d+11]=q+s-(I*U+L*B+D*q),p[d+12]=u,p[d+13]=f}lista(){this.tex.needsUpdate=!0}};var Xt=(i,e=0,t=1)=>i<e?e:i>t?t:i,un=(i,e,t)=>{let n=Xt((t-i)/(e-i));return n*n*(3-2*n)},Ut=(i,e,t)=>Xt((t-i)/(e-i)),Sr=(i,e,t)=>i+(e-i)*t,S1=(i,e=3)=>1-Math.pow(1-Xt(i),e);var Yn=i=>(i=Xt(i),i*i*i*(i*(i*6-15)+10)),Fo=i=>(i=Xt(i),i<=0?0:1+2.1*Math.pow(i-1,3)+1.1*Math.pow(i-1,2)),M1=i=>{if(i=Xt(i),i<.7){let t=i/.7;return 1-t*t}let e=(i-.7)/.3;return .3*e*(1-e)};function Kc(i){let e={};for(let[n,r]of i)for(let s in r)(e[s]=e[s]||[]).push([n,r[s]]);let t={};for(let n in e){let r=e[n],s=r.length,o=[],a=new Array(s).fill(0);for(let l=0;l<s-1;l++)o[l]=(r[l+1][1]-r[l][1])/(r[l+1][0]-r[l][0]);for(let l=1;l<s-1;l++)if(o[l-1]*o[l]<=0)a[l]=0;else{let c=r[l][0]-r[l-1][0],u=r[l+1][0]-r[l][0],f=2*u+c,h=u+2*c;a[l]=(f+h)/(f/o[l-1]+h/o[l])}t[n]=l=>{if(l<=r[0][0])return r[0][1];if(l>=r[s-1][0])return r[s-1][1];let c=0;for(;l>r[c+1][0];)c++;let u=r[c+1][0]-r[c][0],f=(l-r[c][0])/u,h=f*f,d=h*f;return(2*d-3*h+1)*r[c][1]+(d-2*h+f)*u*a[c]+(-2*d+3*h)*r[c+1][1]+(d-h)*u*a[c+1]}}return(n,r={})=>{for(let s in t)r[s]=t[s](n);return r}}function b1(){let i=[],e=new rn,t=new rn,n=(r,s,o,a)=>{let l=i.length;return i.push({g:r,u:Xt(s),id:l,...a}),e.pieza(l,o),t.pieza(l,o),l};U3(e,n),bd(e,t,{reg:n});for(let r of i)r.piv=e.pivotes[r.id];return{geo:e.geometria(!0),vid:t.geometria(!0),lista:i,malla:e}}function U3(i,e){let t={c:V.amarillo,e:.85},n=.03,r=.06,s=.16,o=Fi,a=Ui,l=(u,f,h,d,p=s)=>{e("trazo",d,[u,0,h]),i.caja(u,n,h-p/2,f,r,h+p/2,t)},c=(u,f,h,d,p=s)=>{e("trazo",d,[u,0,f]),i.caja(u-p/2,n,f,u+p/2,r,h,t)};l(0,o,0,0,.3),c(o,0,-a,.12,.3),l(o,0,-a,.24,.3),c(0,-a,0,.36,.3),Ys.forEach((u,f)=>l(0,o,u,.42+f*.05)),js.forEach((u,f)=>c(u,0,-a,.5+f*.07)),c(cn[0],0,qn,.3,.24),c(cn[1],0,qn,.34,.24),l(cn[0],cn[1],qn,.44,.24),l(-1.9,11,1.9,.5,.24),c(-1.9,1.9,-13.6,.56,.24);for(let u of Ys)for(let f of js)e("cruz",(-u/56+f/90)/1.55,[f,0,u]),i.caja(f-.75,n,u-.75,f+.75,.3,u+.75,{c:V.concreto,seg:0}),i.caja(f-.42,.3,u-.42,f+.42,.42,u+.42,{c:V.amarillo,p:at.RIESGO,q:5})}var w1={trazo:[0,.15,.07],cruz:[.07,.17,.05],losa:[.13,.26,.07],rampa:[.14,.24,.1],fosa:[.13,.2,.05],baranda:[.22,.27,.05],columna:[.21,.4,.085],armadura:[.34,.52,.09],larguero:[.44,.58,.07],lampara:[.52,.6,.04],fondo:[.5,.61,.075],costado:[.52,.65,.075],bulevar:[.56,.7,.085],frente:[.6,.72,.06],alto:[.65,.76,.07],cubierta:[.6,.81,.09],oficina:[.68,.86,.075],remate:[.76,.88,.06],hoja:[.8,.88,.04],anden:[.8,.9,.045],marquesina:[.86,.91,.05],equipo:[.87,.95,.05],letrero:[.92,.97,.05]},T1=w1;function A1(i,e,t){for(let n of i.lista){let[r,s,o]=w1[n.g],a=Xt((t-(r+n.u*(s-r-o)))/o),l=n.piv,c=n.id;if(a<=0){e.pon(c,l,0,0,0,0,0,0,0,0,0);continue}let u=S1(a,3),f=1-u,h=M1(a),d=a<1?un(.55,.72,a)*(1-un(.72,1,a)):0,p=Math.min(1,a*5),g=un(.55,1,a);switch(n.g){case"trazo":{let m=1-un(.8,.9,t);e.pon(c,l,0,0,0,0,0,0,u*(m>0?1:0),1,0,m);break}case"cruz":e.pon(c,l,0,-.34*un(.2,.3,t),0,0,.8*f,0,Fo(a),1,0);break;case"losa":e.pon(c,l,0,-.25*f,0,0,0,0,Fo(a),g,0);break;case"rampa":e.pon(c,l,0,.01*f,0,Math.atan(jc/qn)*(1-Yn(a)));break;case"fosa":e.pon(c,l);break;case"baranda":e.pon(c,l,0,-.6*f,0,0,0,0,1,1,d,u);break;case"columna":e.pon(c,l,0,26*h,0,.35*f*(n.id%2?1:-1),1.2*f,.5*f,p,g,d);break;case"armadura":e.pon(c,l,0,22*h,0,0,(n.id%2?.9:-.9)*f,.25*f,p,g,d);break;case"larguero":e.pon(c,l,0,9*f*f,-26*f,0,0,0,p,g,d*.7);break;case"lampara":e.pon(c,l,0,3*f,0,0,0,0,Fo(a),1,0);break;case"fondo":e.pon(c,l,0,0,-1.5*f,-Math.PI/2*(1-Ed(a)),0,0,p,g,d*.8);break;case"costado":e.pon(c,l,1.5*f,0,0,0,0,-Math.PI/2*(1-Ed(a)),p,g,d*.8);break;case"bulevar":e.pon(c,l,-1.5*f,0,0,0,0,Math.PI/2*(1-Ed(a)),p,g,d*.8);break;case"frente":e.pon(c,l,0,0,1*f,Math.PI/2*(1-Ed(a)),0,0,p,g,d*.8);break;case"alto":e.pon(c,l,0,15*h,5*f,.6*f,0,0,p,g,d);break;case"cubierta":e.pon(c,l,0,16*h,0,-1.5*f,.3*f,.8*f,p,g,d*.9);break;case"oficina":e.pon(c,l,0,9*h*(n.u>.3?1:0),0,0,0,0,Fo(a),g,d*.6);break;case"remate":e.pon(c,l,0,12*h,0,0,.5*f,.3*f,p,g,d);break;case"anden":case"marquesina":e.pon(c,l,0,0,5*f,0,0,0,Fo(a),g,d);break;case"equipo":e.pon(c,l,0,14*h,0,0,1.6*f,0,p,g,d);break;default:e.pon(c,l,0,0,0,0,0,0,Fo(a),g,d)}}e.lista()}var Ed=i=>{let e=Yn(Xt(i/.8));return i>.8?1-.018*Math.sin((i-.8)/.2*Math.PI):e};function E1(i,e,t,n){for(let r of i.lista){let s=r.piv;if(r.g==="trazo"||r.g==="cruz")e.pon(r.id,s,0,0,0,0,0,0,0);else if(r.g==="hoja")e.pon(r.id,s,0,3.34*(t[r.n]||0));else if(r.g==="cubierta"||r.g==="equipo"||r.paso&&n){let o=n?n(r):0;if(o>=1)e.pon(r.id,s,0,0,0,0,0,0,0);else{let a=o*o*(3-2*o),l=un(0,.12,o)*(1-un(.2,.5,o));e.pon(r.id,s,0,15*a,0,2.6*a,.5*a,-1.1*a,1-un(.45,1,o),1-a,l*.7)}}else e.pon(r.id,s)}e.lista()}var Yr=[-4.6,-60.5,51.5,17.5];function C1(i){let[e,t,n,r]=Yr,s=.03,[o,a]=cn,l=qn,c={c:"#f7f9fb",seg:0,g:.2},u=(h,d,p,g)=>i.cuad([h,s,g],[p,s,g],[p,s,d],[h,s,d],c);u(e,t,n,-Ui),u(e,-Ui,0,0),u(Fi,-Ui,n,0),u(e,0,o,l),u(a,0,n,l),u(e,l,n,r);let f=[[.03,-.45,V.hueso],[-.45,-.72,V.amarillo],[-.72,-1.9,"#c9d4e0"],[-1.9,-3.6,V.tinta2]];for(let[h,d,p]of f)i.caja(e,d,t,n,h,r,{c:p,caras:"xXzZ",seg:0,g:.3});i.caja(e,-3.6,t,n,-3.5,r,{c:V.tinta,caras:"y"});for(let h=0;h<9;h++)i.cil(e-.02,-1.3,t+6+h*8,.34,.12,"x",12,{c:V.tinta});for(let h=0;h<7;h++)i.cil(e+4+h*8,-1.3,r-.1,.34,.14,"z",12,{c:V.tinta});i.caja(e+.3,.03,t+.3,-.9,.14,-15,{c:V.concreto,seg:0}),i.caja(Fi+.9,.03,t+.3,n-.3,.14,0,{c:V.concreto,seg:0})}var R1=14.2,Zs=1.22,$c=R1-1.1;function rl(i,e,t,n,r=.51,s=.56,o=1){i.cil(e-s/2,t,n,r,s,"x",20,{c:V.goma,g:.06});let a=o>0?e+s/2:e-s/2;i.cil(o>0?a:a-.03,t,n,r*.58,.03,"x",16,{c:V.aceroClaro,g:.6}),i.cil(o>0?a:a-.08,t,n,r*.24,.08,"x",10,{c:V.acero,g:.6})}function P1(i,{puertas:e=!0}={}){let t=R1,n=1.3,r=1.08,s=4.12,o={c:V.blanco,g:.45,seg:2.2};i.cuad([-n,r,0],[-n,r,t],[-n,s,t],[-n,s,0],{...o,p:at.TRAILER}),i.cuad([n,r,t],[n,r,0],[n,s,0],[n,s,t],{...o,p:at.TRAILER}),i.cuad([-n,s,0],[-n,s,t],[n,s,t],[n,s,0],{...o,p:at.TRAILER}),i.cuad([-n,r,t],[n,r,t],[n,s,t],[-n,s,t],o);for(let a of[-1,1])i.caja(a*n,r-.1,0,a*(n+.02),r+.16,t,{c:V.tinta}),i.caja(a*n,s-.12,0,a*(n+.02),s,t,{c:V.aceroClaro}),i.caja(a*n,r+.16,0,a*(n+.015),r+.27,t,{c:V.amarillo}),i.caja(a*(n-.04),r,-.02,a*(n+.03),s,.1,{c:V.aceroClaro}),i.caja(a*(n-.04),r,t-.1,a*(n+.03),s,t+.03,{c:V.aceroClaro}),i.caja(a*(n-.05),.42,4.4,a*n,r-.08,10.6,{c:V.hueso,g:.4,seg:0});if(Mt.logo&&(i.calca([n+.022,1.7,9.6],[n+.022,1.7,4.6],[n+.022,3.3,4.6],[n+.022,3.3,9.6],Mt.logo,{c:V.blanco,g:.4}),i.calca([-n-.022,1.7,4.6],[-n-.022,1.7,9.6],[-n-.022,3.3,9.6],[-n-.022,3.3,4.6],Mt.logo,{c:V.blanco,g:.4})),i.caja(-n,r-.12,0,n,r,t,{c:V.tinta,seg:2.2}),i.cuad([-n+.05,Zs,0],[n-.05,Zs,0],[n-.05,Zs,t-.1],[-n+.05,Zs,t-.1],{c:V.madera,e:.1}),i.caja(-n,r-.1,-.06,n,Zs,.06,{c:V.aceroClaro}),i.caja(-n,s-.14,-.05,n,s,.06,{c:V.aceroClaro}),e)for(let a of[-1,1]){i.cuad([a>0?n-.05:-.01,Zs,-.02],[a>0?.01:-n+.05,Zs,-.02],[a>0?.01:-n+.05,s-.14,-.02],[a>0?n-.05:-.01,s-.14,-.02],{c:V.blanco,p:at.TRAILER,g:.4});for(let l of[.32,.88])i.cil(a*l,Zs,-.07,.022,2.7,"y",6,{c:V.acero})}for(let a of[-1,1])i.caja(a*1.18,r-.34,-.06,a*.92,r-.2,0,{c:"#ff3b2e",e:.7}),i.caja(a*1.25,.45,.05,a*1.12,r-.1,.18,{c:V.acero});i.caja(-1.2,.42,0,1.2,.56,.14,{c:V.amarillo,p:at.RIESGO,q:6});for(let a of[1.6,2.95])for(let l of[-1,1])rl(i,l*1,.51,a,.51,.58,l);i.caja(-.5,.62,1,.5,r-.1,3.7,{c:V.goma});for(let a of[-1,1])i.caja(a*.86,.12,t-3.5,a*.72,r-.1,t-3.34,{c:V.acero}),i.caja(a*.98,.03,t-3.6,a*.6,.12,t-3.24,{c:V.acero})}function tg(i,{color:e=V.tinta2}={}){let t={c:e,g:.75},n=5.3;i.caja(-.45,.62,-1.35,.45,.95,4.9,{c:V.goma}),i.cil(0,.95,0,.55,.12,"y",16,{c:V.goma});let r=[[1.25,.95],[1.25,3.55],[1.55,3.92],[2.3,3.98],[2.95,3.62],[3.42,2.38],[3.5,2.28],[3.5,.95]];i.perfil(r,"zy",0,0,{...t,cantos:{4:{c:V.noche,g:1}}},[1.22,1.22,1.02,.96,1.02,1.12,1.16,1.2]);let s=[[3.45,.95],[3.45,2.26],[4.3,2.14],[4.98,1.88],[5.2,1.55],[5.24,.8],[3.6,.8]];i.perfil(s,"zy",0,0,t,[1,.98,.9,.8,.78,.82,1]),i.perfil([[1.25,3.5],[1.25,4.06],[1.5,4.06],[2.65,3.86],[2.9,3.6]],"zy",-.98,.98,t);for(let o of[-1,1])i.caja(o*1.24,1,.72,o*1.2,3.9,1.3,t),i.perfil([[2.28,2.3],[2.28,3.22],[2.86,3.22],[3.2,2.38],[3.2,2.3]],"zy",o*1.1,o*1.215,{c:V.noche,g:1,canto:!1}),i.caja(o*1.215,1.2,2.2,o*1.222,3.4,2.23,{c:V.noche}),i.caja(o*1.215,2,2.4,o*1.235,2.05,2.62,{c:V.aceroClaro}),i.caja(o*1.22,1.02,1.3,o*1.235,1.12,3.4,{c:V.amarillo}),i.perfil([[3.38,.82],[3.46,1.2],[3.74,1.5],[4.24,1.55],[4.64,1.36],[4.92,.82],[4.72,.82],[4.56,1.12],[4.2,1.28],[3.82,1.24],[3.62,.82]],"zy",o*.74,o*1.24,t),i.caja(o*1.2,.36,1.1,o*1.12,.98,3.4,t),i.cil(o*.86,.66,1.15,.3,1.5,"z",14,{c:V.aceroClaro,g:.8}),i.caja(o*.86,1.02,4.98,o*.52,1.24,5.27,{c:"#fff7e2",e:1}),i.caja(o*.86,.94,4.96,o*.5,1,5.26,{c:V.naranja,e:.8}),i.caja(o*1.52,2.35,3.12,o*1.34,3.05,3.24,{c:V.noche,g:.8}),i.caja(o*1.4,2.95,3.15,o*1.12,2.99,3.2,{c:V.noche}),i.cil(o*1.08,1,.98,.09,3.2,"y",10,{c:V.aceroClaro,g:.9}),rl(i,o*1.02,.51,4.14,.51,.34,o),rl(i,o*.98,.51,.62,.51,.58,o),rl(i,o*.98,.51,-.72,.51,.58,o),i.perfil([[-1.3,.62],[-1.22,1.1],[.62,1.12],[1.18,1.1],[1.24,.62],[1.16,.98],[-1.14,.98]],"zy",o*.7,o*1.27,{c:V.goma});i.caja(-.5,.92,5.2,.5,1.72,5.27,{c:V.noche});for(let o=1;o<1.7;o+=.13)i.caja(-.47,o,5.27,.47,o+.035,5.29,{c:V.aceroClaro});i.perfil([[4.95,.36],[4.95,.86],[5.3,.86],[5.4,.62],[5.33,.36]],"zy",-1.18,1.18,{c:V.aceroClaro,g:.8}),i.caja(-1.14,.25,4.95,1.14,.36,5.29,{c:V.noche}),i.caja(-.52,.45,5.3,.52,.67,5.408,{c:V.noche});for(let o of[-1,1])i.caja(o*1.02,.5,5.3,o*.74,.64,5.405,{c:"#fff7e2",e:.9});i.caja(-1,3.47,2.98,1,3.6,3.24,t),i.viga([0,3.5,3],[0,2.4,3.42],.05,.05,{c:V.tinta});for(let o of[-1,1])i.viga([o*.12,2.42,3.44],[o*.66,2.86,3.27],.03,.03,{c:V.goma});for(let o of[-.6,-.3,0,.3,.6])i.caja(o-.05,4.05,1.52,o+.05,4.11,1.62,{c:V.naranja,e:1})}function I1(i){i.perfil([[-1.15,.35],[-1.2,1.05],[-.7,1.12],[-.3,.72],[.3,.72],[.55,1.15],[.75,1.15],[.8,.3]],"zy",-.55,.55,{c:V.amarillo,g:.5}),i.caja(-.5,.2,-1.05,.5,.45,.85,{c:V.tinta});for(let e of[-1,1])i.viga([e*.5,1.1,-.72],[e*.46,2.1,-.5],.07,.07,{c:V.tinta}),i.viga([e*.5,1.1,.68],[e*.46,2.1,.32],.07,.07,{c:V.tinta}),rl(i,e*.52,.28,.55,.28,.2,e),rl(i,e*.5,.23,-.72,.23,.18,e),i.caja(e*.36,.1,.84,e*.26,2.5,.98,{c:V.tinta});i.caja(-.5,2.08,-.55,.5,2.14,.4,{c:V.tinta}),i.caja(-.22,.72,-.3,.22,.82,.12,{c:V.tinta}),i.caja(-.22,.82,-.36,.22,1.35,-.26,{c:V.tinta})}function D1(i,e=!0){i.caja(-.45,.1,.98,.45,.6,1.04,{c:V.acero});for(let t of[-1,1])i.caja(t*.3,.06,1,t*.18,.11,2.1,{c:V.acero});e&&Cd(i,0,.11,1.62)}function Cd(i,e,t,n,{alto:r=1.15,c:s=V.madera}={}){for(let o of[-.5,0,.5])i.caja(e+o-.05,t,n-.5,e+o+.05,t+.1,n+.5,{c:"#b98f5b"});i.caja(e-.6,t+.1,n-.5,e+.6,t+.15,n+.5,{c:"#b98f5b"}),i.caja(e-.55,t+.15,n-.46,e+.55,t+.15+r,n+.46,{c:s,p:at.CARTON,q:11,g:.1})}var B3=[14.1,20.1,26.1,32.1,38.1,44.1],Jc=2.8,ng=12,ig=-17.5,L1=[.02,2.05,3.9,5.75,7.6];function N1(i,e){let t=new En,n=new In,r=11,s=()=>(r=r*16807%2147483647)/2147483647,o=new rn,a={c:V.tinta2,p:at.RACK,g:.4},l={c:V.naranja,g:.4};for(let I of[-1.15,-.12,.12,1.15])o.caja(I-.05,0,-.05,I+.05,8.9,.05,a);for(let[I,L]of[[-1.15,-.12],[.12,1.15]])for(let D=.4;D<8.4;D+=1.6)o.viga([I,D,0],[L,D+.8,0],.035,.035,{c:V.tinta2,abierta:!0}),o.viga([L,D+.8,0],[I,D+1.6,0],.035,.035,{c:V.tinta2,abierta:!0});for(let I of L1.slice(1)){for(let L of[-1.15,-.12,.12,1.15])o.caja(L-.03,I-.13,-Jc+.05,L+.03,I-.01,-.05,l);for(let[L,D]of[[-1.13,-.14],[.14,1.13]])o.caja(L,I-.03,-Jc+.05,D,I-.01,-.05,{c:V.aceroClaro})}o.caja(-1.32,0,-.12,-1.2,.5,.12,{c:V.amarillo}),o.caja(1.2,0,-.12,1.32,.5,.12,{c:V.amarillo});let c=(I,L)=>{let D=new Ao(I,i,L.length),U=new Float32Array(L.length*4);return L.forEach((B,q)=>{n.position.set(B.x,B.y,B.z),n.rotation.y=B.r||0,n.scale.set(B.a||1,B.h||1,B.f||1),n.updateMatrix(),D.setMatrixAt(q,n.matrix),U.set([...B.t||[1,1,1],s()],q*4)}),I.setAttribute("aInst",new Hn(U,4)),D.castShadow=D.receiveShadow=!0,D.customDepthMaterial=e,D.frustumCulled=!1,t.add(D),D},u=[],f=[],h=[[1,1,1],[1,1,1],[1.15,1.15,1.2],[.86,.8,.75],[1.05,.98,.9]],d=[1.12,1.35,1.75],p=[.1,.28,.75];for(let I of B3)for(let L=0;L<=ng;L++)if(u.push({x:I,y:.02,z:ig-L*Jc,h:1}),L<ng)for(let D of[-.64,.64])for(let U of L1)for(let B of[.74,2.06]){if(s()<.07)continue;let k=s();f.push({x:I+D,y:U,z:ig-L*Jc-B,h:.78+s()*.32,a:.86,t:k<.13?d:k<.19?p:h[Math.floor(s()*5)],r:s()<.5?0:Math.PI})}let g=c(o.geometria(),u.filter(I=>I.z>ig-ng*Jc+.1)),m=new rn;Cd(m,0,0,0,{alto:1.28});let _=c(m.geometria(),f),v=new rn,y={c:V.amarillo,e:.4};for(let I=0;I<7;I++){let L=15+I*4.7;for(let D of[-1.75,1.75])v.caja(L+D-.05,.022,-10.5,L+D+.05,.03,-1,y)}v.caja(9,.022,-14.9,47,.03,-14.75,y),v.caja(9,.022,-11.4,47,.03,-11.25,y),[[15,-4],[15,-5.4],[15,-6.8],[19.1,-4.2],[20.3,-4.2],[19.1,-5.6],[20.3,-5.6],[33.2,-4],[34.4,-4],[33.2,-5.4],[34.4,-5.4],[33.8,-6.8],[38.5,-5],[38.5,-6.4],[43.2,-4.4],[43.2,-5.8],[27.6,-9.2]].forEach(([I,L],D)=>Cd(v,I,.02,L,{alto:1+D%3*.28,c:D%5===0?V.hueso:D%5===3?"#9fc0ea":V.madera})),Oi(v,30.9,.02,-7.2,-2.2),Oi(v,22.1,.02,-3.1,.6),Oi(v,36.6,.02,-8.4,2.4),Oi(v,41,.02,-7.6,-.6),Oi(v,17.2,.02,-8.6,1);let b=new Rt(v.geometria(),i);b.castShadow=b.receiveShadow=!0,b.customDepthMaterial=e,t.add(b);let w=new rn;I1(w),w.dentro({y:.34,z:-.18},()=>Oi(w,0,0,0,0,{sentada:!0}));let x=new rn;D1(x);let M=w.geometria(),E=x.geometria(),A=[];for(let I=0;I<3;I++){let L=new En,D=new Rt(M,i),U=new Rt(E,i);for(let B of[D,U])B.castShadow=B.receiveShadow=!0,B.customDepthMaterial=e;L.add(D,U),L.userData.horquilla=U,t.add(L),A.push(L)}return{grupo:t,rack:g,tar:_,montacargas:A}}function O1(i,e){let[t,n,r]=i.montacargas,s=e*.085%1,o=s<.5?s*2:2-s*2,a=o*o*(3-2*o);t.position.set(35.1,.02,-12.5-28*a),t.rotation.y=(s<.5,Math.PI),t.userData.horquilla.position.y=.05+.5*Math.sin(o*Math.PI);let l=(e*.07+.35)%1,c=l<.5?l*2:2-l*2,u=c*c*(3-2*c);n.position.set(13+29*u,.02,-13.1),n.rotation.y=l<.5?Math.PI/2:-Math.PI/2,n.userData.horquilla.position.y=.1,r.position.set(23.1,.02,-49.5),r.rotation.y=Math.PI/2,r.userData.horquilla.position.y=3.6+2*Math.sin(e*.5)}function F1(i,e){let t=new En,n=34,r=.85,s={c:V.amarillo,g:.4,abierta:!0},o=new rn;o.caja(-2,0,-2,2,.7,2,{c:V.concreto});for(let _ of[-r,r])for(let v of[-r,r])o.caja(_-.09,.7,v-.09,_+.09,n,v+.09,{c:V.amarillo,g:.4});for(let _=.7;_<n-1;_+=2.2)for(let v of[-1,1]){let y=_+2.2;o.viga([-r,_,v*r],[r,y,v*r],.09,.09,s),o.viga([v*r,_,r],[v*r,y,-r],.09,.09,s),o.viga([-r,y,v*r],[r,y,v*r],.08,.08,s),o.viga([v*r,y,-r],[v*r,y,r],.08,.08,s)}let a=new rn;a.caja(-1.1,0,-1.1,1.1,.5,1.1,{c:V.tinta}),a.caja(.4,.5,1,2.2,2.5,2.4,{c:V.blanco}),a.caja(.5,1.1,2.4,2.1,2.3,2.44,{c:V.noche,g:1}),a.caja(2.2,1.1,1.1,2.24,2.3,2.3,{c:V.noche,g:1}),a.viga([0,.5,0],[0,6.6,0],.3,.3,{c:V.amarillo});let l=46;for(let _ of[-.6,.6])a.viga([-13,.8,_],[l,.8,_],.16,.16,{c:V.amarillo});a.viga([-1,2.2,0],[l-1,2.2,0],.16,.16,{c:V.amarillo});for(let _=0;_<l-2;_+=2)for(let v of[-.6,.6])a.viga([_,.8,v],[_+1,2.2,0],.07,.07,s),a.viga([_+1,2.2,0],[_+2,.8,v],.07,.07,s);a.viga([0,6.5,0],[l*.66,2.2,0],.05,.05,{c:V.tinta}),a.viga([0,6.5,0],[-12,.9,0],.05,.05,{c:V.tinta}),a.caja(-13,-1.4,-.9,-10.4,.9,.9,{c:V.tinta2});let c=new rn;c.caja(-.7,.35,-.75,.7,.75,.75,{c:V.tinta});let u=new rn;u.caja(-.03,-1,-.03,.03,0,.03,{c:V.tinta});let f=new rn;f.caja(-.3,0,-.2,.3,.8,.2,{c:V.amarillo}),f.caja(-.1,-.5,-.06,.1,0,.06,{c:V.tinta});let h=(_,v)=>{let y=new Rt(_.geometria(),i);return y.castShadow=y.receiveShadow=!0,y.customDepthMaterial=e,v.add(y),y};h(o,t);let d=new En;d.position.y=n,t.add(d),h(a,d);let p=new En;d.add(p),h(c,p);let g=h(u,p),m=h(f,p);return{grupo:t,H:n,poner(_,v,y){d.rotation.y=_,p.position.x=v,g.position.y=.35,g.scale.y=y,m.position.y=.35-y-.8}}}var rg=[[-1.75,1.08,.9,-1],[1.75,1.08,.9,1]];function U1(i,e){let r={c:V.tinta2,g:.55,seg:2.4};for(let s of[-1,1])i.caja(s*19.5,0,-1.7,s*(19.5-1.5),8.2,1.7,{...r,p:at.PANEL,q:60}),i.caja(s*(19.5+.05),0,1.7,s*(19.5-1.55),8.2,1.78,{c:V.amarillo});i.caja(-19.5,8.2,-2.6,19.5,8.2+1.9,2.6,{c:V.blanco,g:.35,seg:2.4}),i.caja(-19.5-.02,8.2+.18,-2.62,19.5+.02,8.2+.36,2.64,{c:V.amarillo}),i.caja(-19.5+.4,8.2-.08,-2.2,19.5-.4,8.2,2.2,{c:V.tinta});for(let s=-16.5;s<=16.6;s+=3)i.caja(s-1,8.2-.12,-.14,s+1,8.2-.07,.14,{c:V.luz,e:1});Mt.logo&&i.calca([-3.1,8.2+.42,2.63],[3.1,8.2+.42,2.63],[3.1,8.2+1.88,2.63],[-3.1,8.2+1.88,2.63],Mt.logo,{c:V.blanco}),i.caja(-7.5,8.2-2.25,1.75,7.5,8.2-.2,2.15,{c:V.noche,g:.7}),i.caja(-7.6,8.2-2.35,1.7,7.6,8.2-2.25,2.22,{c:V.amarillo});for(let s of[-5,5])i.caja(s-.1,8.2-.2,1.85,s+.1,8.2,2.05,{c:V.tinta});i.caja(-1.6,0,-5.4,1.6,.18,4.2,{c:V.concreto,seg:0}),i.caja(-1.62,0,4.2,1.62,.7,4.6,{c:V.amarillo,p:at.RIESGO,q:7}),i.caja(-1.15,.18,-2.4,1.15,1.12,1,{c:V.tinta2,g:.5}),i.caja(-1.45,3,-2.8,1.45,3.24,1.5,{c:V.blanco}),i.caja(-1.46,2.94,-2.82,1.46,3,1.52,{c:V.amarillo});for(let s of[-1.12,1.12])for(let o of[-2.36,-.7,.96])i.caja(s-.04,1.12,o-.04,s+.04,3,o+.04,{c:V.noche});i.caja(-.9,2.9,-2,.9,2.94,.6,{c:V.luz,e:1}),i.caja(-.5,1.12,.5,.5,1.18,.9,{c:V.madera}),i.caja(-.25,1.2,.72,.25,1.52,.76,{c:V.noche}),Oi(i,.1,.35,-.2,0,{casco:!1,sentada:!1}),e&&e.caja(-1.13,1.12,-2.38,1.13,3,.98,{caras:"xXzZ"});for(let[s,,o]of rg)i.caja(s-.24,0,o-.24,s+.24,1.2,o+.24,{c:V.amarillo,g:.4}),i.caja(s-.26,1.2,o-.26,s+.26,1.28,o+.26,{c:V.tinta});for(let s of[-1,1])i.caja(s*9.1,0,.75,s*9.3,1,1.05,{c:V.tinta}),i.caja(s*9,1,.72,s*9.4,1.08,1.08,{c:V.amarillo});for(let s of[-1,1])i.caja(s*9.1,8.2-.5,1.9,s*9.4,8.2-.12,2,{c:V.noche}),i.caja(s*9.05,8.2-.62,1.9,s*9.45,8.2-.42,2.7,{c:V.hueso})}function B1(i,e){i.caja(0,-.07,-.05,e*7,.07,.05,{c:V.amarillo,p:at.RIESGO,q:14,g:.3}),i.caja(-e*.1,-.13,-.09,e*.55,.13,.09,{c:V.tinta}),i.caja(e*3.55,-.2,.05,e*4.05,.2,.08,{c:"#ff3b2e",e:.25})}var sl=1.2,sg=`
uniform vec4 uAuto[6]; uniform vec4 uPuntero, uOnda, uPlanoR; uniform vec4 uLote, uRed; uniform float uMar, uLoteF, uAltura; uniform sampler2D uPlano;
const float PASO = ${sl.toFixed(3)};
// devuelve: altura del centro, radio, tinte amarillo
vec3 puntoPiso(vec2 c){
  vec4 pl = texture2D(uPlano, (c - uPlanoR.xy) / uPlanoR.zw);
  vec2 k = floor(c / PASO + 0.5);
  float gr = step(0.5, 1.0 - min(1.0, mod(k.x, 6.0) + mod(k.y, 6.0)));
  float r = mix(0.135 * (1.0 - smoothstep(0.25, 0.8, uAltura)), 0.215 + 0.40 * uAltura, gr) * smoothstep(0.35, 0.65, pl.r);
  // el lote se despeja del centro hacia afuera cuando empieza la obra
  vec2 ql = abs(c - uLote.xy) - uLote.zw; float dl = max(ql.x, ql.y), lt = 0.0;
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
  return vec3(y, r, am);
}
`,z1=`
#include <common>
${vr}
${qs}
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
}`,k1=`
#include <common>
#include <shadowmap_pars_vertex>
${vr}
${sg}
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
`,og=()=>{let i=new Nc;return i.setAttribute("position",new jt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i};function ag(i,e,t,n={}){let r=new Rt(i,new Wt({vertexShader:k1+e,fragmentShader:z1,uniforms:xr(t),lights:!0,defines:n,alphaToCoverage:!0}));return r.frustumCulled=!1,r.receiveShadow=!0,r}function lg(i,e,{salto:t=1,hueco:n=[0,0],centro:r=new Ne}={}){let s=og(),o=i*e,a=new Float32Array(o*2);for(let u=0,f=0;u<e;u++)for(let h=0;h<i;h++)a[f++]=(h-(i>>1))*t,a[f++]=(u-(e>>1))*t;s.setAttribute("aIJ",new Hn(a,2)),s.instanceCount=o;let l={uCentro:{value:r},uHueco:{value:new Ne(...n)}},c=ag(s,`
attribute vec2 aIJ; uniform vec2 uCentro, uHueco;
void main(){
  vec2 k = floor(uCentro / PASO), c = (floor(k / ${t.toFixed(1)}) * ${t.toFixed(1)} + aIJ) * PASO;
  vec3 p = puntoPiso(c); vec3 w = vec3(c.x, p.x, c.y);
  vCol = mix(vec3(0.0085, 0.030, 0.078), vec3(1.0, 0.54, 0.006), p.z);
  float f = bruma(w); vS = f > 0.97 ? 1.0 : sombraEn(w);
  if (uHueco.x > 0.0) { vec2 q = abs(c - k * PASO); p.y *= q.x < uHueco.x && q.y < uHueco.y ? 0.0 : smoothstep(0.55, 0.95, uAltura); }
  poner(w, f > 0.985 || p.x < -p.y ? 0.0 : p.y);
}`,l);return c.userData.centro=r,c}function Rd(i,{semilla:e=1,reg:t=7,piso:n=null}={}){let r=i.length,s=new Float32Array(r*4),o=new Float32Array(r*4),a=new Float32Array(r*4),l=e,c=()=>(l=l*16807%2147483647)/2147483647;i.forEach((m,_)=>{s.set([m.x,m.y,m.z,m.r],_*4);let[v,y]=n?n(c):[m.x+(c()-.5)*2*t,m.z+3+(c()-.35)*3.2*t],S=Math.round(v/sl)*sl,b=Math.round(y/sl)*sl;o.set([S,b,c(),c()],_*4),a.set([c()-.5,c()-.5,c(),m.tono||0],_*4)});let u=m=>{let _=og();return _.setAttribute("aCasa",new Hn(s,4)),_.setAttribute("aPiso",new Hn(o,4)),_.setAttribute("aAzar",new Hn(a,4)),_.instanceCount=r,_},f={uForma:{value:0},uEstalla:{value:0},uTinte:{value:0},uRaton:{value:new nt(0,0,0,0)},uMueve:{value:new nt(0,0,0,0)},uSale:{value:new nt(0,.65,16,26)}},h=`
attribute vec4 aCasa, aPiso, aAzar; uniform float uForma, uEstalla, uTinte; uniform vec4 uRaton, uMueve, uSale;
vec3 lugar(out float r, out float am){
  float t = clamp(uForma * 1.9 - aPiso.z * 0.62 - (aCasa.y) * 0.022, 0.0, 1.0); float e = 1.0 - pow(1.0 - t, 3.2);
  vec3 a = vec3(aPiso.x, aCasa.w, aPiso.y), b = aCasa.xyz;
  // la figura puede girar sobre su eje y subir (uMueve: centro x, z, giro, altura)
  vec2 g0 = b.xz - uMueve.xy; float cg = cos(uMueve.z), sg = sin(uMueve.z); b.xz = uMueve.xy + vec2(g0.x * cg + g0.y * sg, -g0.x * sg + g0.y * cg); b.y += uMueve.w;
  vec3 p = mix(a, b, e);
  p.y += sin(e * 3.14159) * (3.0 + 5.0 * aPiso.w) * (1.0 - e * 0.4);
  p.xz += (aAzar.xy * 9.0) * sin(e * 3.14159) * (1.0 - e);
  // respiraci\xF3n leve ya formadas
  p += vec3(0.0, sin(uTiempo * 1.1 + aCasa.x * 0.35) * 0.05, sin(uTiempo * 0.8 + aCasa.x * 0.25 + aCasa.y * 0.4) * 0.10) * e * uSale.x;
  // un tr\xE1iler que cruza las letras las abre como cortina
  for (int i = 0; i < 4; i++) {
    vec4 u = uAuto[i]; vec2 d = p.xz - u.xy; float l = d.x * u.z + d.y * u.w, s = -d.x * u.w + d.y * u.z, as = abs(s);
    float k = smoothstep(16.0, 10.5, abs(l - 2.0)) * smoothstep(6.6, 4.4, p.y) * smoothstep(4.2, 1.6, as) * e * uSale.x;
    float ns = sign(s) * (2.0 + as * 0.52 + aAzar.z * 0.5), ds = (ns - s) * k; p.x += -u.w * ds; p.z += u.z * ds; p.y += k * (0.5 + 0.9 * aPiso.w); p.z += (aAzar.x) * k * 1.6;
  }
  // el puntero las aparta
  vec2 dr = p.xy - uRaton.xy; float q = exp(-dot(dr, dr) / 5.0) * uRaton.z * e; p.xy += normalize(dr + 0.001) * q * 1.5; p.z += q * 3.2;
  am = max(aAzar.w, smoothstep(0.25, 0.8, q));
  // estallido: salen hacia la c\xE1mara y vuelven a caer en la ret\xEDcula
  float x = clamp(uEstalla * 1.35 - aAzar.z * 0.35, 0.0, 1.0);
  if (x > 0.0) {
    vec3 dir = normalize(vec3((b.x - uMueve.x) * 0.10 + aAzar.x * 1.6, 0.55 + aAzar.z * 0.9 + (aCasa.y - 6.0) * 0.06, uSale.y + aAzar.y * 1.4));
    float v = uSale.z + uSale.w * aPiso.w; vec3 f = p + dir * v * (1.0 - pow(1.0 - x, 2.2)); f.y -= 13.0 * x * x * (1.0 + aAzar.z);
    vec2 g = floor(f.xz / PASO + 0.5) * PASO; float ca = smoothstep(0.72, 1.0, x);
    f.xz = mix(f.xz, g, ca); f.y = max(mix(f.y, aCasa.w, ca), aCasa.w); p = f;
  }
  r = aCasa.w * mix(1.0, 0.75, smoothstep(0.7, 1.0, x)) * smoothstep(0.0, 0.05, uForma) * (1.0 - smoothstep(0.985, 1.0, uEstalla));
  return p;
}
`,d=h+`
void main(){
  float r, am; vec3 w = lugar(r, am);
  vCol = mix(mix(vec3(0.0085, 0.030, 0.078), vec3(0.016, 0.075, 0.23), aAzar.z * 0.7), vec3(1.0, 0.54, 0.006), clamp(am + uTinte, 0.0, 1.0));
  vS = sombraEn(w); poner(w, r);
}`,p=ag(u(),d,f),g=new Rt(u(),new Wt({vertexShader:k1+d,fragmentShader:z1,uniforms:xr(f),lights:!0,defines:{SUAVE:1},transparent:!0,depthWrite:!1}));return g.frustumCulled=!1,g.renderOrder=20,g.receiveShadow=!0,p.castShadow=!0,p.customDepthMaterial=new Wt({uniforms:xr(f,!1),side:2,vertexShader:`#include <common>
${vr}
uniform vec4 uAuto[6];
const float PASO = ${sl.toFixed(3)};
varying vec2 vQ;
${h}
void main(){ float r, am; vec3 w = lugar(r, am); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r; vQ = position.xy; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }"}),{malla:p,suave:g,u:f,n:r}}function V1(i,e=150){let t=i.length*e,n=new Float32Array(t*4),r=new Float32Array(t*4),s=77,o=()=>(s=s*16807%2147483647)/2147483647,a=0;i.forEach((h,d)=>{for(let p=0;p<e;p++,a++){let g=1-(p+.5)/e*2,m=p*2.399963,_=Math.sqrt(1-g*g),v=h.r*(.62+.42*Math.pow(o(),.45)),y=g<0?g*.62:g*.95;n.set([h.x+Math.cos(m)*_*v,h.h+y*v,h.z+Math.sin(m)*_*v,(.1+.11*o())*(h.r/2.1)],a*4),r.set([o(),o(),d,(g+1)/2],a*4)}});let l=og();l.setAttribute("aCasa",new Hn(n,4)),l.setAttribute("aAzar",new Hn(r,4)),l.instanceCount=t;let c={uFlor:{value:0},uFlorC:{value:new nt(0,0,0,0)}},u=`
attribute vec4 aCasa, aAzar; uniform float uFlor; uniform vec4 uFlorC;
vec3 lugar(out float r, out float fl){
  vec3 p = aCasa.xyz; float t = uTiempo * 0.9 + aCasa.x * 0.13 + aCasa.z * 0.09;
  p += vec3(sin(t + aAzar.x * 6.0) * 0.09, sin(t * 0.8 + aAzar.y * 6.0) * 0.06, cos(t * 0.7) * 0.07);
  float d = distance(aCasa.xz, uFlorC.xy); fl = smoothstep(0.0, 1.0, (uFlorC.z - d) / 14.0 - aAzar.x * 0.7) * uFlor;
  r = aCasa.w * (1.0 + fl * 0.38 + 0.35 * sin(fl * 3.1416));
  return p;
}
`,f=ag(l,u+`
void main(){
  float r, fl; vec3 w = lugar(r, fl); float f = bruma(w);
  vec3 tinta = mix(vec3(0.010, 0.040, 0.10), vec3(0.055, 0.15, 0.30), aAzar.w * 0.75);
  vCol = mix(tinta, mix(vec3(1.0, 0.44, 0.002), vec3(1.0, 0.66, 0.05), aAzar.y), fl);
  vS = f > 0.97 ? 1.0 : mix(0.35, 1.0, aAzar.w) ; poner(w, f > 0.985 ? 0.0 : r);
}`,c);return f.castShadow=!0,f.customDepthMaterial=new Wt({uniforms:xr(c,!1),side:2,vertexShader:`#include <common>
${vr}
varying vec2 vQ;
${u}
void main(){ float r, fl; vec3 w = lugar(r, fl); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r * 1.25; vQ = position.xy; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }"}),{malla:f,u:c}}var cg={value:0};function G1(i){let t=new Ya([[-700,-700],[700,-700],[700,700],[-700,700]].map(([s,o])=>({x:s,y:o})));for(let[s,o,a,l]of i){let c=new Eo;c.moveTo(s,-o),c.lineTo(a,-o),c.lineTo(a,-l),c.lineTo(s,-l),c.closePath(),t.holes.push(c)}let n=new Rc(t);n.rotateX(-Math.PI/2);let r=new Rt(n,new Wt({lights:!0,uniforms:xr({uLoteS:cg}),vertexShader:`
#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vW;
void main(){
  vec3 transformed = position; vec4 worldPosition = modelMatrix * vec4(position, 1.0); vec3 transformedNormal = mat3(viewMatrix) * vec3(0.0, 1.0, 0.0);
  vec4 mvPosition = viewMatrix * worldPosition; gl_Position = projectionMatrix * mvPosition; vW = worldPosition.xyz;
  #include <shadowmap_vertex>
}`,fragmentShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${vr}
${qs}
${sg}
uniform sampler2D uReflejo; uniform vec2 uRes; uniform float uReflejoF, uLoteS;
varying vec3 vW;
void main(){
  float b = bruma(vW), d = distance(vW, cameraPosition);
  vec3 V = normalize(cameraPosition - vW);
  vec4 pl = texture2D(uPlano, (vW.xz - uPlanoR.xy) / uPlanoR.zw);
  float sh = getShadowMask(), ao = pl.g * mix(1.0, pl.b, uLoteS);
  // sombra y contacto de los puntos vecinos
  if (b < 0.97 && d < 95.0) {
    vec2 g = vW.xz / PASO, k0 = floor(g); float oc = 0.0, so = 0.0, a = fwidth(vW.x) + fwidth(vW.z);
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
      vec2 c = (k0 + vec2(float(i), float(j))) * PASO; vec3 p = puntoPiso(c); if (p.y < 0.01 || p.x < 0.0) continue;
      float dd = dot(vW.xz - c, vW.xz - c) + p.x * p.x; oc += p.y * p.y * p.x / (dd * sqrt(dd));
      vec2 s = c - uSol.xz / uSol.y * p.x - vW.xz; vec2 e = normalize(uSol.xz); vec2 q = vec2(dot(s, e) * uSol.y, dot(s, vec2(-e.y, e.x)));
      so = max(so, 1.0 - smoothstep(p.y * 0.72 - a * 0.5, p.y * (1.15 + p.x * 0.5) + a * 0.5, length(q)));
    }
    float cerca = 1.0 - smoothstep(55.0, 95.0, d);
    ao *= 1.0 - min(0.6, oc * 0.85) * cerca; sh = min(sh, 1.0 - so * 0.85 * cerca);
  }
  vec3 c = vec3(1.0) * mix(vec3(0.735, 0.800, 0.885), vec3(1.0), sh) * mix(vec3(0.50, 0.60, 0.74), vec3(1.0), ao);
  // reflejo
  float F = 0.10 + 0.75 * pow(1.0 - max(V.y, 0.0), 3.2);
  vec3 r = texture2D(uReflejo, gl_FragCoord.xy / uRes).rgb; c *= mix(vec3(1.0), r, F * uReflejoF);
  c = mix(c, fondo(vW), b);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`}));return r.receiveShadow=!0,r.frustumCulled=!1,r}function H1(i,e,t=[],n=.6){let[r,s,o,a]=lt.uPlanoR.value.toArray(),l=Math.round(o/n),c=Math.round(a/n),u=l*c,f=new Float32Array(u).fill(1),h=new Float32Array(u).fill(1),d=new Float32Array(u).fill(1),p=(v,y,S)=>{let b=Math.max(0,Math.floor((v[0]-y-r)/n)),w=Math.min(l-1,Math.ceil((v[2]+y-r)/n)),x=Math.max(0,Math.floor((v[1]-y-s)/n)),M=Math.min(c-1,Math.ceil((v[3]+y-s)/n));for(let E=x;E<=M;E++){let A=s+(E+.5)*n,I=Math.max(v[1]-A,A-v[3]);for(let L=b;L<=w;L++){let D=r+(L+.5)*n,U=Math.max(v[0]-D,D-v[2]);S(E*l+L,U>0&&I>0?Math.sqrt(U*U+I*I):Math.max(U,I))}}},g=(v,y)=>1-(v<=0?y:y*(.62*Math.exp(-v/.9)+.38*Math.exp(-v/4.6)));for(let v of i)p(v,14,(y,S)=>{f[y]*=g(S,v[4])});for(let v of t)p(v,14,(y,S)=>{d[y]*=g(S,v[4])});for(let v of e)p(v,1.2,(y,S)=>{h[y]=Math.min(h[y],Math.min(1,Math.max(0,S/1.1+.5)))});let m=new Uint8Array(u*4);for(let v=0;v<u;v++)m[v*4]=h[v]*255,m[v*4+1]=f[v]*255,m[v*4+2]=d[v]*255,m[v*4+3]=255;let _=new mr(m,l,c,ai,Wn);return _.minFilter=_.magFilter=nn,_.wrapS=_.wrapT=Ji,_.needsUpdate=!0,_}function W1(){let i=new xi;i.setAttribute("position",new jt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new Rt(i,new Wt({depthTest:!1,depthWrite:!1,uniforms:xr({},!1),vertexShader:"varying vec3 vD; void main(){ vec4 a = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (a.xyz / a.w); gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`#include <common>
${vr}
${qs}
varying vec3 vD; void main(){ gl_FragColor = vec4(fondo(cameraPosition + vD), 1.0);
#include <colorspace_fragment>
}`}));return e.frustumCulled=!1,e.renderOrder=-100,e}var q1=2.28,Pd=$c-q1,Qc=.1;function ug(i,e,t,n,r,s){let o=[i[0]+Math.sin(e)*r,i[1]+Math.cos(e)*r],a=[t[0]-Math.sin(n)*s,t[1]-Math.cos(n)*s],l=[];for(let c=0;c<=400;c++){let u=c/400,f=1-u;l.push([0,1].map(h=>f*f*f*i[h]+3*f*f*u*o[h]+3*f*u*u*a[h]+u*u*u*t[h]))}return l}function X1(i,e){let t=[],n=0,[r,s]=i[0],o=null;for(let a=1;a<i.length;a++){let[l,c]=i[a],u=l-r,f=c-s,h=Math.hypot(u,f);if(h<1e-6)continue;let d=Math.atan2(u,f);if(o!==null)for(;d-o>Math.PI;)d-=2*Math.PI;if(o!==null)for(;d-o<-Math.PI;)d+=2*Math.PI;o=d;for(let p=Qc-n;p<=h;p+=Qc)t.push({x:r+u*p/h,z:s+f*p/h,h:o,c:e}),e+=Qc*Math.sin(o-e)/Pd;n=(n+h)%Qc,r=l,s=c}return t}function Y1({xd:i,zd:e,x0:t=5.2,z0:n=6}){let r=Math.PI,s=[i,e+$c+.12],o=[i+13.5,e+26.5],a=1.12,c=X1([...ug(s,0,o,a,10,9)],0).reverse(),u=X1([[t,n],...ug([t,e+38],r,[i-26,e+20.5],r/2,9,11),...ug([i-26,e+20.5],r/2,o,a,14,9)],r),f=c[0].c-u[u.length-1].c;u.forEach((d,p)=>{let g=Xt((p/u.length-.6)/.4);d.c+=f*g*g});let h=(d,p)=>{let g=Xt(p)*(d.length-1),m=Math.min(d.length-2,Math.floor(g)),_=g-m,v=d[m],y=d[m+1];return{x:Sr(v.x,y.x,_),z:Sr(v.z,y.z,_),h:Sr(v.h,y.h,_),c:Sr(v.c,y.c,_)}};return{entrada:d=>h(u,d),reversa:d=>h(c,d),largo:u.length*Qc}}function j1(i){return(e,t)=>{for(let n of i)if(e>n.x0&&e<n.x1&&t>=n.z-.5&&t<n.z+qn)return-jc*(1-Math.max(0,t-n.z)/qn);return 0}}function hg(i,e,t){let n=Math.sin(e.h),r=Math.cos(e.h),s=t(e.x,e.z),o=t(e.x+n*4.14,e.z+r*4.14);i.tractor.rotation.order=i.caja.rotation.order="YXZ",i.tractor.position.set(e.x,s,e.z),i.tractor.rotation.set(-Math.atan2(o-s,4.14),e.h,0);let a=Math.sin(e.c),l=Math.cos(e.c),c=e.x-a*Pd,u=e.z-l*Pd,f=t(c,u),h=Math.atan2(s-f,Pd);return i.caja.position.set(e.x-a*$c,f-Math.tan(h)*q1,e.z-l*$c),i.caja.rotation.set(-h,e.c,0),[e.x-a*5.6,e.z-l*5.6,a,l]}var Zt=20,z3=96,Bi=i=>30-z3*i,sn=-20,dg=50,fg=5,ol=1,jr=2,k3={D:["A","K","K","B","A"],I:["A","A","B","A","B"]};function Z1(i,{fino:e=!0}={}){let t=Td(),n=eg(),r=Ad(),s=(T,O=t,$=i,W=r)=>{let oe=new Rt(T,O);return oe.receiveShadow=!0,W&&(oe.castShadow=!0,oe.customDepthMaterial=W),$.add(oe),oe},o=(T,O,$)=>{let W=s(T,O,$,null);return W.renderOrder=5,W},a=T=>{let O=new rn,$=new rn;return T(O,$),[O.geometria(),$.nv?$.geometria():null]},l=b1(),c={},u={},f={},h=(T,O)=>u[T+O]||(u[T+O]=a(($,W)=>{let oe=T==="B"?d1:bd,de=O==="I"?-1:1;$.dentro({sx:de},()=>W.dentro({sx:de},()=>oe($,W)))})),d={I1:0,D1:1,I0:2,D0:3};for(let T of["D","I"])k3[T].forEach((O,$)=>{let W=new En;W.position.set(T==="D"?Zt:-Zt,0,Bi($)),i.add(W);let oe;if(O==="K"){let X=new wd(l.lista.length),ee=Td({piezas:X.tex});oe=s(l.geo,ee,W,Ad(X.tex)),o(l.vid,eg(X.tex),W),c[$]=X,oe.frustumCulled=!1}else{let[X,ee]=h(O,T);oe=s(X,t,W),ee&&o(ee,n,W)}let de=d[T+$];if(de!==void 0&&Mt.techo){let X=Mt.techo[de];W.userData.letra=[X[0],X[1],(X[2]-X[0])*(T==="I"?-1:1),0]}oe.onBeforeRender=()=>{let X=W.userData.letra,ee=oe.material.uniforms.uLetra.value;X?ee.fromArray(X):ee.set(0,0,0,0),oe.material.uniformsNeedUpdate=!0},f[T+$]=W});let p=Bi(jr),g=new En,m=[Zt+23.5,p-21.5];g.position.set(m[0],0,m[1]),i.add(g),f["D"+jr].position.set(Zt-m[0],0,p-m[1]),g.add(f["D"+jr]);let _=new rn;C1(_);let v=s(_.geometria(),t,f["D"+jr]);i.add(W1());let y=[],S=[],b=[],w=[],x=[];for(let T of["D","I"])for(let O=0;O<fg;O++){let $=T==="D",W=Bi(O),oe=(X,ee,ve,Re)=>$?[Zt+X,ee,Zt+ve,Re]:[-Zt-ve,ee,-Zt-X,Re],de=$&&O===jr;y.push(oe(cn[0],W,cn[1],W+qn)),$&&x.push({x0:Zt+cn[0],x1:Zt+cn[1],z:W}),(de?b:S).push([...oe(0,W-Ui,Fi,W),.55],[...oe(-1.9,W-13.6,11,W+1.9),.6]),de||w.push(oe(-.6,W-Ui-.6,Fi+.6,W+.6),oe(-3,W-14,11.6,W+2.6),oe(cn[0]-1,W,cn[1]+1,W+qn+.6))}S.push([-1.6,sn-5.4,1.6,sn+4.6,.5],[-19.5,sn-1.7,-18,sn+1.7,.55],[18,sn-1.7,19.5,sn+1.7,.55]),w.push([-2,sn-5.8,2,sn+5],[-20,sn-2.2,-17.6,sn+2.2],[17.6,sn-2.2,20,sn+2.2]),lt.uPlano.value=H1(S,w,b),lt.uLote.value.set(Zt+(Yr[0]+Yr[2])/2,p+(Yr[1]+Yr[3])/2,(Yr[2]-Yr[0])/2+.6,(Yr[3]-Yr[1])/2+.6);let M=G1(y);i.add(M);let E=new fs(cn[1]-cn[0]+.2,qn+.2);E.rotateX(-Math.PI/2),E.translate(Zt+(cn[0]+cn[1])/2,.006,p+qn/2);let A=new Rt(E,M.material);A.receiveShadow=!0,i.add(A);let I=e?150:96,L=e?170:116,D=lg(I,L),U=lg(84,84,{salto:6,hueco:[(I/2-1)*1.2,(L/2-1)*1.2],centro:D.userData.centro});i.add(D,U);let B=22,q=5.9,k=4,G=q/B,N=[];for(let[T,O,$]of Q0("IMAX",B,{espacio:.045,ancho:.94}))for(let W=0;W<k;W++)N.push({x:T*q,y:O*q+.55,z:dg-W*G,r:G*.53*(.55+.45*Math.min(1,$)),tono:0});let P=Rd(N);P.u.uSale.value.x=1,i.add(P.malla,P.suave);let re=Q0("BIENVENIDO",9,{espacio:.16,umbral:.42,peso:800}).map(([T,O,$])=>({x:T*1.28,y:O*1.28+6.32,z:sn+2.23,r:.078*(.7+.3*$),tono:1})),ge=Rd(re,{semilla:5});i.add(ge.malla,ge.suave);let Te=[],j=6.4,ue=e?1900:1e3,J=Zt+24,ie=p-26,Q=15.5;for(let T=0;T<ue;T++){let O=(T+.5)/ue,$=T*2.399963,W=1-2*O,oe=W*j,de=Math.sqrt(1-W*W)*j,X=Math.cos($),ee=Math.sin($);if(W<-.42){let Re=(W+1)/.58,F=-.42*j,se=Math.sqrt(1-.42*.42)*j;oe=-2.25*j+(F+2.25*j)*Math.pow(Re,.72),de=se*(oe+2.25*j)/(F+2.25*j)}let ve=Math.abs(ee*de)/j>.55&&Math.hypot(X*de,oe)<j*.46;Te.push({x:J+X*de,y:Q+2.25*j+oe,z:ie+ee*de,r:.52,tono:ve?0:1})}let ae=Rd(Te,{semilla:9,piso:T=>{let O=T()<.6?0:1,$=T();return O?[J-34-T()*14,ie-34+$*84]:[J-40+$*70,ie+48+T()*16]}});ae.u.uMueve.value.set(J,ie,0,0),ae.u.uSale.value.set(0,.1,5,9),i.add(ae.malla,ae.suave);let[He,fe]=a((T,O)=>U1(T,O)),De=new En;De.position.z=sn,i.add(De),s(He,t,De),o(fe,n,De);let Ce=rg.map(([T,O,$,W])=>{let[oe]=a(X=>B1(X,W)),de=s(oe,t,De);return de.position.set(T,O,$),de.userData.s=W,de}),le=[],we=new rn;for(let T of[-1,1])for(let O=0;O<fg;O++)for(let $=0;$<5;$++){let W=Bi(O)-19-$*8.4,oe=T*14.4;Math.abs(W-sn)<7||le.push({x:oe,z:W,h:4.7+$%3*.35,r:2.05+($*7+O*3)%4*.16})}for(let T of le)we.cil(T.x,0,T.z,.13,T.h-.6,"y",7,{c:V.tinta},.07),we.viga([T.x,T.h-1.9,T.z],[T.x+.8,T.h-.3,T.z+.4],.07,.07,{c:V.tinta}),we.viga([T.x,T.h-1.6,T.z],[T.x-.7,T.h-.1,T.z-.5],.07,.07,{c:V.tinta});s(we.geometria());let Le=V1(le,e?170:90);i.add(Le.malla);let[Z]=a(T=>tg(T)),[Be]=a(T=>P1(T)),[Ye]=a(T=>tg(T,{color:V.amarillo})),ke=j1(x),Ve=[],it=(T=!1)=>{let O={tractor:s(T?Ye:Z),caja:s(Be),i:Ve.length};return Ve.push(O),O.ver=$=>{O.tractor.visible=O.caja.visible=$,$||lt.uAuto.value[O.i]?.set(0,9999,1,0)},O},Ze=[],z=new In,Ue=5,$e=()=>(Ue=Ue*16807%2147483647)/2147483647;for(let T of["D","I"])for(let O=0;O<fg;O++)yr.forEach(($,W)=>{T==="D"&&(O===jr||O===ol&&(W===2||W===3))||$e()<.45&&Ze.push([(T==="D"?1:-1)*(Zt+$),Bi(O)+.1])});let xe=((T,O,$)=>{let W=new Ao(T.clone(),t,O.length),oe=new Float32Array(O.length*4).fill(1);return O.forEach(([de,X],ee)=>{z.position.set(de,0,X),z.rotation.set(.0745,0,0),z.position.y=-1.25,z.updateMatrix(),W.setMatrixAt(ee,z.matrix),oe[ee*4+3]=0}),W.geometry.setAttribute("aInst",new Hn(oe,4)),W.castShadow=W.receiveShadow=!0,W.customDepthMaterial=r,W.frustumCulled=!1,i.add(W),W})(Be,Ze),ct=new Ne(0,9),We=Td({crece:ct}),Se=N1(We,Ad(null,ct));Se.grupo.position.set(Zt,0,Bi(ol)),i.add(Se.grupo),Se.crece=ct;let R=F1(t,r);return R.grupo.position.set(Zt+Fi+9,0,p-26),i.add(R.grupo),{mat:t,kit:l,tablas:c,naves:f,hero:g,placa:v,tapa:A,suelo:M,puntos:D,lejanos:U,letras:P,aviso:ge,senal:ae,caseta:De,plumas:Ce,verde:Le,camion:it,camiones:Ve,parados:xe,arb:le,interior:Se,grua:R,alto:ke}}var Uo=100,V3=Zt+yr[1],K1=Zt+yr[2],al=Zt+23.1,Mr=Bi(ol),c4=Bi(jr),$1=[[0,{px:0,py:3.9,pz:92,tx:0,ty:7.4,tz:40,fov:36,sx:0,sy:.03}],[6,{px:0,py:3.6,pz:82,tx:0,ty:6.4,tz:30,fov:36,sx:0,sy:.03}],[10,{px:0,py:4,pz:62,tx:0,ty:5.8,tz:10,fov:38,sx:0,sy:0}],[13.5,{px:0,py:4.6,pz:30,tx:0,ty:5.4,tz:-20,fov:40,sx:0,sy:0}],[17,{px:1.6,py:4.9,pz:8,tx:2,ty:4.6,tz:-30,fov:40,sx:0,sy:0}],[21,{px:4.6,py:4.3,pz:-20,tx:15,ty:3.6,tz:-56,fov:44,sx:0,sy:0}],[25,{px:13,py:9.4,pz:-27,tx:45,ty:1.6,tz:-57,fov:47,sx:.17,sy:0}],[28.5,{px:23,py:7.4,pz:-29,tx:43,ty:2.2,tz:-64,fov:46,sx:.18,sy:0}],[31.2,{px:41,py:3.8,pz:-40,tx:44,ty:2.2,tz:-68,fov:46,sx:.03,sy:0}],[33.5,{px:K1,py:1.75,pz:Mr+2,tx:K1-.2,ty:2.4,tz:Mr-24,fov:52,sx:0,sy:0}],[36.5,{px:al+.3,py:2.2,pz:Mr-13,tx:al,ty:3.6,tz:Mr-40,fov:54,sx:0,sy:0}],[39.5,{px:al,py:5.4,pz:Mr-29,tx:al,ty:5.2,tz:Mr-60,fov:52,sx:0,sy:0}],[42.3,{px:al,py:22,pz:Mr-38,tx:al,ty:0,tz:Mr-82,fov:46,sx:0,sy:0}],[46,{px:22,py:34,pz:-112,tx:40,ty:0,tz:-178,fov:42,sx:.08,sy:0}],[51,{px:-16,py:27,pz:-112,tx:42,ty:3,tz:-184,fov:40,sx:.15,sy:0}],[58,{px:-40,py:19,pz:-122,tx:42,ty:5,tz:-186,fov:40,sx:.15,sy:0}],[64,{px:-48,py:12,pz:-134,tx:42,ty:5,tz:-186,fov:40,sx:.15,sy:0}],[69,{px:-58,py:20,pz:-122,tx:44,ty:13,tz:-184,fov:40,sx:-.13,sy:0}],[77,{px:-66,py:26,pz:-108,tx:44,ty:13,tz:-184,fov:40,sx:-.13,sy:0}],[81,{px:-56,py:48,pz:-78,tx:30,ty:0,tz:-168,fov:40,sx:-.04,sy:0}],[90,{px:0,py:140,pz:166,tx:0,ty:0,tz:-44,fov:38,sx:0,sy:.15}],[100,{px:0,py:151,pz:177,tx:0,ty:0,tz:-40,fov:38,sx:0,sy:.15}]],G3=[[0,{b0:56,b1:128,fx:44,fz:-100,fw:400,fl:400,ff:0,fs:30,ox:0,oz:26,os:78}],[8,{b0:56,b1:132,ox:0,oz:10,os:72,ff:0}],[13,{b0:60,b1:160,ox:0,oz:-26,os:66,ff:0}],[23,{b0:60,b1:150,ox:34,oz:-52,os:58,ff:0}],[33,{b0:60,b1:150,ox:44,oz:-92,os:50,ff:0}],[42,{b0:60,b1:150,fx:44,fz:-140,fw:40,fl:70,ff:0,fs:40,ox:44,oz:-110,os:74}],[47,{b0:110,b1:250,fx:44,fz:-184,fw:34,fl:44,ff:.86,fs:34,ox:44,oz:-178,os:66}],[66,{b0:120,b1:260,fx:44,fz:-184,fw:34,fl:44,ff:.86,fs:34,ox:44,oz:-178,os:66}],[70,{b0:125,b1:270,fx:44,fz:-184,fw:40,fl:46,ff:1,fs:30,ox:44,oz:-178,os:70}],[79,{b0:130,b1:300,fx:44,fz:-184,fw:40,fl:46,ff:1,fs:30,ox:40,oz:-176,os:78}],[89,{b0:262,b1:405,fx:0,fz:-70,fw:100,fl:180,ff:1,fs:110,ox:0,oz:-60,os:160}],[100,{b0:276,b1:422,fx:0,fz:-70,fw:100,fl:180,ff:1,fs:110,ox:0,oz:-60,os:160}]],H3={0:{py:4.6,pz:120,ty:9.6,tz:40,fov:41,sy:.11},6:{py:4.2,pz:108,ty:8.4,tz:30,fov:42,sy:.09},10:{pz:80,ty:6.6,fov:45,sy:.03},13.5:{px:.8,pz:48,tx:.8,ty:5.6,fov:48},17:{px:2,pz:25,tx:2,ty:5.2,fov:50},21:{px:4.4,py:5.2,pz:-21,tx:17,tz:-58,fov:62},25:{px:-13,py:22,pz:-29,tx:46,ty:2,tz:-62,fov:60,sy:.19},28.5:{px:3,py:15,pz:-30,tx:48,ty:2,tz:-62,fov:60,sy:.19},31.2:{fov:58,sy:.05},33.5:{fov:64},36.5:{fov:66},39.5:{fov:64},42.3:{fov:58},46:{px:-14,py:74,pz:-84,tx:42,tz:-182,fov:54,sy:.18},51:{px:-58,py:66,pz:-76,tx:43,tz:-184,fov:54,sy:.18},58:{px:-86,py:50,pz:-82,tx:43,tz:-184,fov:54,sy:.18},64:{px:-98,py:38,pz:-92,tx:43,tz:-184,fov:54,sy:.18},69:{px:-108,py:44,pz:-72,tx:44,ty:15,tz:-184,fov:54,sy:.2},77:{px:-114,py:50,pz:-58,tx:44,ty:15,tz:-184,fov:54,sy:.2},81:{px:-80,py:100,pz:-10,tz:-160,fov:54,sy:.14},90:{py:266,pz:176,tz:-46,fov:52,sy:.15},100:{py:280,pz:186,tz:-44,fov:52,sy:.15}},W3=Kc($1),X3=Kc($1.map(([i,e])=>[i,{...e,sx:0,...H3[i]}])),q3=Kc(G3);function J1(i){let e=Y1({xd:V3,zd:Mr,z0:14}),t=i.camion(),n=[i.camion(!0),i.camion(),i.camion(!0)],r=Kc([[11.5,{s:0}],[15.2,{s:26.4}],[17,{s:26.4}],[24.2,{s:e.largo}]]),s={},o={},a={},l={},c=-1,u="",f=null,h=lt.uAuto.value;function d(p,g,m=0){W3(p,s);let _=1;if(m>0){X3(p,o);let G=N=>Math.hypot(N.px-N.tx,N.py-N.ty,N.pz-N.tz);_=G(s);for(let N in o)s[N]=Sr(s[N],o[N],m);_=Sr(1.25,Xt(G(s)/_,1,2.2),un(5,11,p))}q3(p,a),r(p,l),lt.uTiempo.value=g,a.b0*=_,a.b1*=_,lt.uBruma.value.set(a.b0,a.b1,0,0),lt.uFoco.value.set(a.fx,a.fz,a.fw,a.fl),lt.uFocoF.value.set(a.ff,a.fs),i.letras.u.uEstalla.value=Ut(6.4,13.4,p),i.letras.malla.visible=i.letras.suave.visible=p<13.6,i.letras.malla.castShadow=p<13.6,i.aviso.u.uForma.value=Ut(10.5,14.6,p),i.aviso.u.uEstalla.value=Ut(18.8+.8*m,22.4+.5*m,p),i.aviso.malla.visible=i.aviso.suave.visible=p>10.4&&p<23;let v=Yn(Ut(15.4,17,p))*1.3;i.plumas.forEach(G=>{G.rotation.z=v*G.userData.s});let y=p<24.6?e.entrada(l.s/e.largo):e.reversa(Yn(Ut(24.8,30,p)));t.ver(p>9&&p<50),p>9&&p<50&&h[t.i].set(...hg(t,y,i.alto));let S=Xt(g-(f??g),0,.1);f=g;let b=p>79.5,w=0;n.forEach((G,N)=>{b!==G.fin&&(G.fin=b,G.z=b?[70,-60,-230][N]:null,G.sig=g+[3.2,13,23][N]);let P=b&&N===1?-1:1,re=P>0?-5.2:5.2,ge=P>0?-300:95;if(G.z===null)if(p<7.5&&g>G.sig&&N<2)G.z=-72;else{G.ver(!1);return}if(G.z+=P*(b?13:10.5)*S,(P>0?G.z>125:G.z<-300)&&(G.z=b?ge:null,G.sig=g+9,G.z===null)){G.ver(!1);return}if(!b&&p>24){G.z=null,G.ver(!1);return}G.ver(!0),h[G.i].set(...hg(G,{x:re,z:G.z,h:P<0?Math.PI:0,c:P<0?Math.PI:0},i.alto)),P>0&&(w=Math.max(w,un(sn-26,sn-9,G.z)*(1-un(sn+17,sn+24,G.z))))}),i.plumas[0].rotation.z=-Math.max(v,w*1.3);let x={2:Yn(Ut(29.6,31.2,p)),3:Yn(Ut(27.6,30.6,p))},M=p<47.5?p:0,E=[x[2],x[3],p>36&&p<47.5?p:0].map(G=>G.toFixed(4)).join();E!==u&&(u=E,E1(i.kit,i.tablas[ol],x,M>36?G=>{let N=Math.abs(G.piv[0]-23)/30,P=Math.abs(G.piv[2]+38)/40;return Xt((M-36.6-(N*.8+P*1.5))/2.6)}:null)),i.interior.grupo.visible=p>27&&p<50,i.interior.crece.set(Sr(Mr-4,Mr-84,Ut(31,38.6,p)),9),i.interior.grupo.visible&&O1(i.interior,g);let A=Ut(44,64,p);lt.uLoteF.value=Ut(41.6,45.6,p),cg.value=un(.5,.75,A)*(1-un(66.5,68.5,p)*(1-un(78.6,80.2,p))),Math.abs(A-c)>1e-5&&(c=A,A1(i.kit,i.tablas[jr],A)),i.placa.visible=p>45.6,i.naves["D"+jr].visible=p>43.9;let I=i.grua,L=Yn(Ut(43,47,p))*(1-Yn(Ut(63.5,66,p)));I.grupo.visible=L>.001,I.grupo.scale.set(1,Math.max(.001,L),1),I.poner(Math.PI-.55+1.15*Math.sin((p-46.5)*.62),22+12*Math.sin(p*.9),13+7*Math.sin(p*1.7));let D=Yn(Ut(66,69.5,p))*(1-Math.pow(Ut(77.6,80,p),2.2)),U=Yn(Ut(67,78.4,p));i.hero.position.y=D*13,i.hero.rotation.y=.62*Yn(Ut(66.5,71,p))-1.12*Yn(Ut(70.6,75.4,p))+.5*Yn(Ut(75,78.6,p)),i.tapa.visible=A<=T1.rampa[0]||D>.001;let B=i.senal;B.u.uForma.value=Ut(68.4,72.6,p),B.u.uEstalla.value=Ut(76.8,80.4,p),B.malla.visible=B.suave.visible=p>68.3&&p<80.6,B.u.uMueve.value.z=Math.atan2(s.px-44,s.pz+184)+.32*Math.sin(g*.9)+(1-Yn(Ut(68.4,73.4,p)))*5,B.u.uMueve.value.w=D*13+Math.sin(g*1.4)*.5;for(let G of["I1","I2","I3"])i.naves[G].visible=p<45||p>79.6;i.naves["D"+ol].visible=p<50.5||p>79.6;let q=Ut(79.9,91,p);lt.uOnda.value.set(44,-184,q*260,q>0&&q<1?Math.pow(1-q,.8):0),lt.uRed.value.set(un(82,86,p),30+Ut(82,92,p)*280,0,0),i.verde.u.uFlor.value=p>79?1:0,i.verde.u.uFlorC.value.set(44,-184,Ut(80.5,92,p)*300,0);let k=Ut(85,94,p);for(let G in i.naves){let N=i.naves[G].userData.letra;N&&(N[3]=Xt(k*1.6-(+G[1]?0:.3)-(G[0]==="D"?.15:0)))}return lt.uAltura.value=un(24,80,s.py),lt.uReflejoF.value=1-un(9,34,s.py),{c:s,a}}return{aplicar:d,viaje:e}}function ms(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function aS(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}var Mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},su={duration:.5,overwrite:!1,delay:0},Rg,Dn,qt,nr=1e8,It=1/nr,Sg=Math.PI*2,Y3=Sg/4,j3=0,lS=Math.sqrt,Z3=Math.cos,K3=Math.sin,wn=function(e){return typeof e=="string"},on=function(e){return typeof e=="function"},_s=function(e){return typeof e=="number"},Gd=function(e){return typeof e>"u"},$r=function(e){return typeof e=="object"},Si=function(e){return e!==!1},Pg=function(){return typeof window<"u"},Id=function(e){return on(e)||wn(e)},cS=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Zn=Array.isArray,$3=/random\([^)]+\)/g,J3=/,\s*/g,Q1=/(?:-?\.?\d|\.)+/gi,Ig=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Vo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,pg=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Dg=/[+-]=-?[.\d]+/,Q3=/[^,'"\[\]\s]+/gi,eP=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,$t,Zr,Mg,Lg,ki={},Od={},uS,hS=function(e){return(Od=cl(e,ki))&&Kn},Hd=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ou=function(e,t){return!t&&console.warn(e)},fS=function(e,t){return e&&(ki[e]=t)&&Od&&(Od[e]=t)||ki},au=function(){return 0},tP={suppressEvents:!0,isStart:!0,kill:!1},Dd={suppressEvents:!0,kill:!1},nP={suppressEvents:!0},Ng={},$s=[],bg={},dS,vi={},mg={},eS=30,Ld=[],Og="",Fg=function(e){var t=e[0],n,r;if($r(t)||on(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Ld.length;r--&&!Ld[r].targetTest(t););n=Ld[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new kg(e[r],n)))||e.splice(r,1);return e},Js=function(e){return e._gsap||Fg(ir(e))[0]._gsap},Ug=function(e,t,n){return(n=e[t])&&on(n)?e[t]():Gd(n)&&e.getAttribute&&e.getAttribute(t)||n},li=function(e,t){return(e=e.split(",")).forEach(t)||e},an=function(e){return Math.round(e*1e5)/1e5||0},Kt=function(e){return Math.round(e*1e7)/1e7||0},Go=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},iP=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Fd=function(){var e=$s.length,t=$s.slice(0),n,r;for(bg={},$s.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Bg=function(e){return!!(e._initted||e._startAt||e.add)},pS=function(e,t,n,r){$s.length&&!Dn&&Fd(),e.render(t,n,r||!!(Dn&&t<0&&Bg(e))),$s.length&&!Dn&&Fd()},mS=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Q3).length<2?t:wn(e)?e.trim():e},gS=function(e){return e},Vi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},rP=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},cl=function(e,t){for(var n in t)e[n]=t[n];return e},tS=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=$r(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},Ud=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},nu=function(e){var t=e.parent||$t,n=e.keyframes?rP(Zn(e.keyframes)):Vi;if(Si(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},sP=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},_S=function(e,t,n,r,s){n===void 0&&(n="_first"),r===void 0&&(r="_last");var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Wd=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Qs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Bo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},oP=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},wg=function(e,t,n,r){return e._startAt&&(Dn?e._startAt.revert(Dd):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},aP=function i(e){return!e||e._ts&&i(e.parent)},nS=function(e){return e._repeat?ul(e._tTime,e=e.duration()+e._rDelay)*e:0},ul=function(e,t){var n=Math.floor(e=Kt(e/t));return e&&n===e?n-1:n},Bd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Xd=function(e){return e._end=Kt(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},qd=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Kt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Xd(e),n._dirty||Bo(n,e)),e},xS=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Bd(e.rawTime(),t),(!t._dur||hu(0,t.totalDuration(),n)-t._tTime>It)&&t.render(n,!0)),Bo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-It}},Kr=function(e,t,n,r){return t.parent&&Qs(t),t._start=Kt((_s(n)?n:!n&&zd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==$t?tr(e,n,t):e._time)+t._delay),t._end=Kt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),_S(e,t,"_first","_last",e._sort?"_start":0),zd(t)||(e._recent=t),r||xS(e,t),e._ts<0&&qd(e,e._tTime),e},vS=function(e,t){return(ki.ScrollTrigger||Hd("scrollTrigger",t))&&ki.ScrollTrigger.create(t,e)},yS=function(e,t,n,r,s){if(Hg(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Dn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&dS!==yi.frame)return $s.push(e),e._lazy=[s,r],1},lP=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},zd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},cP=function(e,t,n,r){var s=e.ratio,o=t<0||!t&&(!e._start&&lP(e)&&!(!e._initted&&zd(e))||(e._ts<0||e._dp._ts<0)&&!zd(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=hu(0,e._tDur,t),u=ul(l,a),e._yoyo&&u&1&&(o=1-o),u!==ul(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Dn||r||e._zTime===It||!t&&e._zTime){if(!e._initted&&yS(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?It:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&wg(e,t,n,!0),e._onUpdate&&!n&&zi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&zi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Qs(e,1),!n&&!Dn&&(zi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},uP=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},hl=function(e,t,n,r){var s=e._repeat,o=Kt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Kt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&qd(e,e._tTime=e._tDur*a),e.parent&&Xd(e),n||Bo(e.parent,e),e},iS=function(e){return e instanceof jn?Bo(e):hl(e,e._dur)},hP={_start:0,endTime:au,totalDuration:au},tr=function i(e,t,n){var r=e.labels,s=e._recent||hP,o=e.duration()>=nr?s.endTime(!1):e._dur,a,l,c;return wn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Zn(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},iu=function(e,t,n){var r=_s(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Si(l.vars.inherit)&&l.parent;o.immediateRender=Si(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new hn(t[0],o,t[s+1])},eo=function(e,t){return e||e===0?t(e):t},hu=function(e,t,n){return n<e?e:n>t?t:n},Ln=function(e,t){return!wn(e)||!(t=eP.exec(e))?"":t[1]},fP=function(e,t,n){return eo(n,function(r){return hu(e,t,r)})},Tg=[].slice,SS=function(e,t){return e&&$r(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&$r(e[0]))&&!e.nodeType&&e!==Zr},dP=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return wn(r)&&!t||SS(r,1)?(s=n).push.apply(s,ir(r)):n.push(r)})||n},ir=function(e,t,n){return qt&&!t&&qt.selector?qt.selector(e):wn(e)&&!n&&(Mg||!fl())?Tg.call((t||Lg).querySelectorAll(e),0):Zn(e)?dP(e,n):SS(e)?Tg.call(e,0):e?[e]:[]},Ag=function(e){return e=ir(e)[0]||ou("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return ir(t,n.querySelectorAll?n:n===e?ou("Invalid scope")||Lg.createElement("div"):e)}},MS=function(e){return e.sort(function(){return .5-Math.random()})},bS=function(e){if(on(e))return e;var t=$r(e)?e:{each:e},n=zo(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return wn(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(h,d,p){var g=(p||t).length,m=o[g],_,v,y,S,b,w,x,M,E;if(!m){if(E=t.grid==="auto"?0:(t.grid||[1,nr])[1],!E){for(x=-nr;x<(x=p[E++].getBoundingClientRect().left)&&E<g;);E<g&&E--}for(m=o[g]=[],_=l?Math.min(E,g)*u-.5:r%E,v=E===nr?0:l?g*f/E-.5:r/E|0,x=0,M=nr,w=0;w<g;w++)y=w%E-_,S=v-(w/E|0),m[w]=b=c?Math.abs(c==="y"?S:y):lS(y*y+S*S),b>x&&(x=b),b<M&&(M=b);r==="random"&&MS(m),m.max=x-M,m.min=M,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(E>g?g-1:c?c==="y"?g/E:E:Math.max(E,g/E))||0)*(r==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Ln(t.amount||t.each)||0,n=n&&g<0?AP(n):n}return g=(m[h]-m.min)/m.max||0,Kt(m.b+(n?n(g):g)*m.v)+m.u}},Eg=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Kt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(_s(n)?0:Ln(n))}},wS=function(e,t){var n=Zn(e),r,s;return!n&&$r(e)&&(r=n=e.radius||nr,e.values?(e=ir(e.values),(s=!_s(e[0]))&&(r*=r)):e=Eg(e.increment)),eo(t,n?on(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=nr,u=0,f=e.length,h,d;f--;)s?(h=e[f].x-a,d=e[f].y-l,h=h*h+d*d):h=Math.abs(e[f]-a),h<c&&(c=h,u=f);return u=!r||c<=r?e[u]:o,s||u===o||_s(o)?u:u+Ln(o)}:Eg(e))},TS=function(e,t,n,r){return eo(Zn(e)?!t:n===!0?!!(n=0):!r,function(){return Zn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},pP=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,o){return o(s)},r)}},mP=function(e,t){return function(n){return e(parseFloat(n))+(t||Ln(n))}},gP=function(e,t,n){return ES(e,t,0,1,n)},AS=function(e,t,n){return eo(n,function(r){return e[~~t(r)]})},_P=function i(e,t,n){var r=t-e;return Zn(e)?AS(e,i(0,e.length),t):eo(n,function(s){return(r+(s-e)%r)%r+e})},xP=function i(e,t,n){var r=t-e,s=r*2;return Zn(e)?AS(e,i(0,e.length-1),t):eo(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},dl=function(e){return e.replace($3,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(J3);return TS(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},ES=function(e,t,n,r,s){var o=t-e,a=r-n;return eo(s,function(l){return n+((l-e)/o*a||0)})},vP=function i(e,t,n,r){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=wn(e),a={},l,c,u,f,h;if(n===!0&&(r=1)&&(n=null),o)e={p:e},t={p:t};else if(Zn(e)&&!Zn(t)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(i(e[c-1],e[c]));f--,s=function(p){p*=f;var g=Math.min(h,~~p);return u[g](p-g)},n=t}else r||(e=cl(Zn(e)?[]:{},e));if(!u){for(l in t)Vg.call(a,e,l,"get",t[l]);s=function(p){return qg(p,a)||(o?e.p:e)}}}return eo(n,s)},rS=function(e,t,n){var r=e.labels,s=nr,o,a,l;for(o in r)a=r[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},zi=function(e,t,n){var r=e.vars,s=r[t],o=qt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&$s.length&&Fd(),a&&(qt=a),u=l?s.apply(c,l):s.call(c),qt=o,u},eu=function(e){return Qs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Dn),e.progress()<1&&zi(e,"onInterrupt"),e},ll,CS=[],RS=function(e){if(e)if(e=!e.name&&e.default||e,Pg()||e.headless){var t=e.name,n=on(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:au,render:qg,add:Vg,kill:FP,modifier:OP,rawVars:0},o={targetTest:0,get:0,getSetter:Yd,aliases:{},register:0};if(fl(),e!==r){if(vi[t])return;Vi(r,Vi(Ud(e,s),o)),cl(r.prototype,cl(s,Ud(e,o))),vi[r.prop=t]=r,e.targetTest&&(Ld.push(r),Ng[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}fS(t,r),e.register&&e.register(Kn,r,ci)}else CS.push(e)},Ot=255,tu={aqua:[0,Ot,Ot],lime:[0,Ot,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ot],navy:[0,0,128],white:[Ot,Ot,Ot],olive:[128,128,0],yellow:[Ot,Ot,0],orange:[Ot,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ot,0,0],pink:[Ot,192,203],cyan:[0,Ot,Ot],transparent:[Ot,Ot,Ot,0]},gg=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ot+.5|0},PS=function(e,t,n){var r=e?_s(e)?[e>>16,e>>8&Ot,e&Ot]:0:tu.black,s,o,a,l,c,u,f,h,d,p;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),tu[e])r=tu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Ot,r&Ot,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Ot,e&Ot]}else if(e.substr(0,3)==="hsl"){if(r=p=e.match(Q1),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=gg(l+1/3,s,o),r[1]=gg(l,s,o),r[2]=gg(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(Ig),n&&r.length<4&&(r[3]=1),r}else r=e.match(Q1)||tu.transparent;r=r.map(Number)}return t&&!p&&(s=r[0]/Ot,o=r[1]/Ot,a=r[2]/Ot,f=Math.max(s,o,a),h=Math.min(s,o,a),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===s?(o-a)/d+(o<a?6:0):f===o?(a-s)/d+2:(s-o)/d+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},IS=function(e){var t=[],n=[],r=-1;return e.split(gs).forEach(function(s){var o=s.match(Vo)||[];t.push.apply(t,o),n.push(r+=o.length+1)}),t.c=n,t},sS=function(e,t,n){var r="",s=(e+r).match(gs),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(h){return(h=PS(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=IS(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(gs,"1").split(Vo),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(gs),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},gs=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in tu)i+="|"+e+"\\b";return new RegExp(i+")","gi")})(),yP=/hsl[a]?\(/,zg=function(e){var t=e.join(" "),n;if(gs.lastIndex=0,gs.test(t))return n=yP.test(t),e[1]=sS(e[1],n),e[0]=sS(e[0],n,IS(e[1])),!0},lu,yi=(function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,f,h,d,p=function g(m){var _=i()-r,v=m===!0,y,S,b,w;if((_>e||_<0)&&(n+=_-t),r+=_,b=r-n,y=b-o,(y>0||v)&&(w=++f.frame,h=b-f.time*1e3,f.time=b=b/1e3,o+=y+(y>=s?0:s-y),S=1),v||(l=c(g)),S)for(d=0;d<a.length;d++)a[d](b,h,w,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){uS&&(!Mg&&Pg()&&(Zr=Mg=window,Lg=Zr.document||{},ki.gsap=Kn,(Zr.gsapVersions||(Zr.gsapVersions=[])).push(Kn.version),hS(Od||Zr.GreenSockGlobals||!Zr.gsap&&Zr||{}),CS.forEach(RS)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},lu=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),lu=0,c=au},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){s=1e3/(m||240),o=f.time*1e3+s},add:function(m,_,v){var y=_?function(S,b,w,x){m(S,b,w,x),f.remove(y)}:m;return f.remove(m),a[v?"unshift":"push"](y),fl(),y},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&d>=_&&d--},_listeners:a},f})(),fl=function(){return!lu&&yi.wake()},yt={},SP=/^[\d.\-M][\d.\-,\s]/,MP=/["']/g,bP=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(MP,"").trim():+c,r=l.substr(a+1).trim();return t},wP=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},TP=function(e){var t=(e+"").split("("),n=yt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[bP(t[1])]:wP(e).split(",").map(mS)):yt._CE&&SP.test(e)?yt._CE("",e):n},AP=function(e){return function(t){return 1-e(1-t)}},zo=function(e,t){return e&&(on(e)?e:yt[e]||TP(e))||t},Ho=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},o;return li(e,function(a){yt[a]=ki[a]=s,yt[o=a.toLowerCase()]=n;for(var l in s)yt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=yt[a+"."+l]=s[l]}),s},DS=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},_g=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Sg*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*K3((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:DS(a);return s=Sg/s,l.config=function(c,u){return i(e,c,u)},l},xg=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:DS(n);return r.config=function(s){return i(e,s)},r};li("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Ho(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});yt.Linear.easeNone=yt.none=yt.Linear.easeIn;Ho("Elastic",_g("in"),_g("out"),_g());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<r?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};Ho("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ho("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Ho("Circ",function(i){return-(lS(1-i*i)-1)});Ho("Sine",function(i){return i===1?1:-Z3(i*Y3)+1});Ho("Back",xg("in"),xg("out"),xg());yt.SteppedEase=yt.steps=ki.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,o=1-It;return function(a){return((r*hu(0,o,a)|0)+s)*n}}};su.ease=yt["quad.out"];li("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Og+=i+","+i+"Params,"});var kg=function(e,t){this.id=j3++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ug,this.set=t?t.getSetter:Yd},cu=(function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,hl(this,+t.duration,1,1),this.data=t.data,qt&&(this._ctx=qt,qt.data.push(this)),lu||yi.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,hl(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(fl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(qd(this,n),!s._dp||s.parent||xS(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Kr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),pS(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+nS(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+nS(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?ul(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Bd(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-It?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(hu(-Math.abs(this._delay),a,s),r!==!1),Xd(this),oP(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{fl(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==It,o;if(s)for(this._tTime-=It,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+It){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Kt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Kr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Bd(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=nP);var r=Dn;return Dn=n,Bg(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Dn=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,iS(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,iS(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(tr(this,n),Si(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Si(r)),this._dur||(this._zTime=-It),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-It)},e.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=on(n)?n:gS,l=function(){var u=r.then;r.then=null,s&&s(),on(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){eu(this)},i})();Vi(cu.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});var jn=(function(i){aS(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Si(n.sortChildren),$t&&Kr(n.parent||$t,ms(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&vS(ms(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return iu(0,arguments,this),this},t.from=function(r,s,o){return iu(1,arguments,this),this},t.fromTo=function(r,s,o,a){return iu(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,nu(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new hn(r,s,tr(this,o),1),this},t.call=function(r,s,o){return Kr(this,hn.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new hn(r,o,tr(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,nu(o).immediateRender=Si(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,nu(a).immediateRender=Si(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Kt(r),f=this._zTime<0!=r<0&&(this._initted||!c),h,d,p,g,m,_,v,y,S,b,w,x;if(this!==$t&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),h=u,S=this._start,y=this._ts,_=!y,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(h=Kt(u%m),u===l?(g=this._repeat,h=c):(b=Kt(u/m),g=~~b,g&&g===b&&(h=c,g--),h>c&&(h=c)),b=ul(this._tTime,m),!a&&this._tTime&&b!==g&&this._tTime-b*m-this._dur<=0&&(b=g),w&&g&1&&(h=c-h,x=1),g!==b&&!this._lock){var M=w&&b&1,E=M===(w&&g&1);if(g<b&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(x?0:Kt(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&zi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,E&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=uP(this,Kt(a),Kt(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!b&&(zi(this,"onStart"),this._tTime!==u))return this;if(h>=a&&r>=0)for(d=this._first;d;){if(p=d._next,(d._act||h>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,s,o),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=-It);break}}d=p}else{d=this._last;for(var A=r<0?r:h;d;){if(p=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,s,o||Dn&&Bg(d)),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=A?-It:It);break}}d=p}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-It)._zTime=h>=a?1:-1,this._ts))return this._start=S,Xd(this),this.render(r,s,o);this._onUpdate&&!s&&zi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Qs(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(zi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(_s(s)||(s=tr(this,s,r)),!(r instanceof cu)){if(Zn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(wn(r))return this.addLabel(r,s);if(on(r))r=hn.delayedCall(0,r);else return this}return this!==r?Kr(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-nr);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof hn?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return wn(r)?this.removeLabel(r):on(r)?this.killTweensOf(r):(r.parent===this&&Wd(this,r),r===this._recent&&(this._recent=this._last),Bo(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Kt(yi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=tr(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=hn.delayedCall(0,s||au,o);return a.data="isPause",this._hasPause=1,Kr(this,a,tr(this,r))},t.removePause=function(r){var s=this._first;for(r=tr(this,r);s;)s._start===r&&s.data==="isPause"&&Qs(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Ks!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=ir(r),l=this._first,c=_s(s),u;l;)l instanceof hn?iP(l._targets,a)&&(c?(!Ks||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=tr(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,p=hn.to(o,Vi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||It,onStart:function(){if(o.pause(),!d){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&hl(p,m,0,1).render(p._time,!0,!0),d=1}u&&u.apply(p,f||[])}},s));return h?p.render(0):p},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,Vi({startAt:{time:tr(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),rS(this,tr(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),rS(this,tr(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Kt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return Bo(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Bo(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=nr,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Kr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Kt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;hl(o,o===$t&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if($t._ts&&(pS($t,Bd(r,$t)),dS=yi.frame),yi.frame>=eS){eS+=Mi.autoSleep||120;var s=$t._first;if((!s||!s._ts)&&Mi.autoSleep&&yi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||yi.sleep()}}},e})(cu);Vi(jn.prototype,{_lock:0,_hasPause:0,_forcing:0});var EP=function(e,t,n,r,s,o,a){var l=new ci(this._pt,e,t,0,1,Xg,null,s),c=0,u=0,f,h,d,p,g,m,_,v;for(l.b=n,l.e=r,n+="",r+="",(_=~r.indexOf("random("))&&(r=dl(r)),o&&(v=[n,r],o(v,e,t),n=v[0],r=v[1]),h=n.match(pg)||[];f=pg.exec(r);)p=f[0],g=r.substring(c,f.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:p.charAt(1)==="="?Go(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},c=pg.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(Dg.test(r)||_)&&(l.e=0),this._pt=l,l},Vg=function(e,t,n,r,s,o,a,l,c,u){on(r)&&(r=r(s||0,e,o));var f=e[t],h=n!=="get"?n:on(f)?c?e[t.indexOf("set")||!on(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,d=on(f)?c?DP:NS:Wg,p;if(wn(r)&&(~r.indexOf("random(")&&(r=dl(r)),r.charAt(1)==="="&&(p=Go(h,r)+(Ln(h)||0),(p||p===0)&&(r=p))),!u||h!==r||Cg)return!isNaN(h*r)&&r!==""?(p=new ci(this._pt,e,t,+h||0,r-(h||0),typeof f=="boolean"?NP:OS,0,d),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!f&&!(t in e)&&Hd(t,r),EP.call(this,e,t,h,r,d,l||Mi.stringFilter,c))},CP=function(e,t,n,r,s){if(on(e)&&(e=ru(e,s,t,n,r)),!$r(e)||e.style&&e.nodeType||Zn(e)||cS(e))return wn(e)?ru(e,s,t,n,r):e;var o={},a;for(a in e)o[a]=ru(e[a],s,t,n,r);return o},Gg=function(e,t,n,r,s,o){var a,l,c,u;if(vi[e]&&(a=new vi[e]).init(s,a.rawVars?t[e]:CP(t[e],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new ci(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==ll))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Ks,Cg,Hg=function i(e,t,n){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,h=r.keyframes,d=r.autoRevert,p=e._dur,g=e._startAt,m=e._targets,_=e.parent,v=_&&_.data==="nested"?_.vars.targets:m,y=e._overwrite==="auto"&&!Rg,S=e.timeline,b=r.easeReverse||f,w,x,M,E,A,I,L,D,U,B,q,k,G;if(S&&(!h||!s)&&(s="none"),e._ease=zo(s,su.ease),e._rEase=b&&(zo(b)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||h&&!r.stagger){if(D=m[0]?Js(m[0]).harness:0,k=D&&r[D.prop],w=Ud(r,Ng),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!d?g.render(-1,!0):g.revert(u&&p?Dd:tP),g._lazy=0),o){if(Qs(e._startAt=hn.set(m,Vi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&Si(l),startAt:null,delay:0,onUpdate:c&&function(){return zi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Dn||!a&&!d)&&e._startAt.revert(Dd),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!g){if(t&&(a=!1),M=Vi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Si(l),immediateRender:a,stagger:0,parent:_},w),k&&(M[D.prop]=k),Qs(e._startAt=hn.set(m,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Dn?e._startAt.revert(Dd):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&Si(l)||l&&!p,x=0;x<m.length;x++){if(A=m[x],L=A._gsap||Fg(m)[x]._gsap,e._ptLookup[x]=B={},bg[L.id]&&$s.length&&Fd(),q=v===m?x:v.indexOf(A),D&&(U=new D).init(A,k||w,e,q,v)!==!1&&(e._pt=E=new ci(e._pt,A,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(N){B[N]=E}),U.priority&&(I=1)),!D||k)for(M in w)vi[M]&&(U=Gg(M,w,e,q,A,v))?U.priority&&(I=1):B[M]=E=Vg.call(e,A,M,"get",w[M],q,v,0,r.stringFilter);e._op&&e._op[x]&&e.kill(A,e._op[x]),y&&e._pt&&(Ks=e,$t.killTweensOf(A,B,e.globalTime(t)),G=!e.parent,Ks=0),e._pt&&l&&(bg[L.id]=1)}I&&Yg(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!G,h&&t<=0&&S.render(nr,!0,!0)},RP=function(e,t,n,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,h,d;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,d=e._targets.length;d--;){if(u=h[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Cg=1,e.vars[t]="+=0",Hg(e,a),Cg=0,l?ou(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=an(n)+Ln(f.e)),f.b&&(f.b=u.s+Ln(f.b))},PP=function(e,t){var n=e[0]?Js(e[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return t;s=cl({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},IP=function(e,t,n,r){var s=t.ease||r||"power1.inOut",o,a;if(Zn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ru=function(e,t,n,r,s){return on(e)?e.call(t,n,r,s):wn(e)&&~e.indexOf("random(")?dl(e):e},kd=Og+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",LS={};li(kd+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return LS[i]=1});kd=kd.split(",");var hn=(function(i){aS(e,i);function e(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:nu(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=r.parent||$t,v=(Zn(n)||cS(n)?_s(n[0]):"length"in r)?[n]:ir(n),y,S,b,w,x,M,E,A;if(a._targets=v.length?Fg(v):ou("GSAP target "+n+" not found. https://gsap.com",!Mi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,p||h||Id(c)||Id(u)){r=a.vars;var I=r.easeReverse||r.yoyoEase;if(y=a.timeline=new jn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),y.kill(),y.parent=y._dp=ms(a),y._start=0,h||Id(c)||Id(u)){if(w=v.length,E=h&&bS(h),$r(h))for(x in h)~kd.indexOf(x)&&(A||(A={}),A[x]=h[x]);for(S=0;S<w;S++)b=Ud(r,LS),b.stagger=0,I&&(b.easeReverse=I),A&&cl(b,A),M=v[S],b.duration=+ru(c,ms(a),S,M,v),b.delay=(+ru(u,ms(a),S,M,v)||0)-a._delay,!h&&w===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),y.to(M,b,E?E(S,M,v):0),y._ease=yt.none;y.duration()?c=u=0:a.timeline=0}else if(p){nu(Vi(y.vars.defaults,{ease:"none"})),y._ease=zo(p.ease||r.ease||"none");var L=0,D,U,B;if(Zn(p))p.forEach(function(q){return y.to(v,q,">")}),y.duration();else{b={};for(x in p)x==="ease"||x==="easeEach"||IP(x,p[x],b,p.easeEach);for(x in b)for(D=b[x].sort(function(q,k){return q.t-k.t}),L=0,S=0;S<D.length;S++)U=D[S],B={ease:U.e,duration:(U.t-(S?D[S-1].t:0))/100*c},B[x]=U.v,y.to(v,B,L),L+=B.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return d===!0&&!Rg&&(Ks=ms(a),$t.killTweensOf(v),Ks=0),Kr(_,ms(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!p&&a._start===Kt(_._time)&&Si(f)&&aP(ms(a))&&_.data!=="nested")&&(a._tTime=-It,a.render(Math.max(0,-u)||0)),m&&vS(ms(a),m),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-It&&!u?l:r<It?0:r,h,d,p,g,m,_,v,y;if(!c)cP(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,o);if(h=Kt(f%g),f===l?(p=this._repeat,h=c):(m=Kt(f/g),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),_=this._yoyo&&p&1,_&&(h=c-h),m=ul(this._tTime,g),h===a&&!o&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&h!==g&&this._initted&&(this._lock=o=1,this.render(Kt(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(yS(this,u?r:h,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=h<a;if(S!==this._inv){var b=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(S?-1:1)/b:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!m&&(zi(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;y&&y.render(r<0?r:y._dur*y._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&wg(this,r,s,o),zi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&zi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&wg(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Qs(this,1),!s&&!(u&&!a)&&(f||a||_)&&(zi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){lu||yi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Hg(this,c),u=this._ease(c/this._dur),RP(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(qd(this,0),this.parent||_S(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?eu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Dn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Ks&&Ks.vars.overwrite!==!0)._first||eu(this),this.parent&&o!==this.timeline.totalDuration()&&hl(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?ir(r):a,c=this._ptLookup,u=this._pt,f,h,d,p,g,m,_;if((!s||s==="all")&&sP(a,l))return s==="all"&&(this._pt=0),eu(this);for(f=this._op=this._op||[],s!=="all"&&(wn(s)&&(g={},li(s,function(v){return g[v]=1}),s=g),s=PP(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){h=c[_],s==="all"?(f[_]=s,p=h,d={}):(d=f[_]=f[_]||{},p=s);for(g in p)m=h&&h[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Wd(this,m,"_pt"),delete h[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&u&&eu(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return iu(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return iu(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return $t.killTweensOf(r,s,o)},e})(cu);Vi(hn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});li("staggerTo,staggerFrom,staggerFromTo",function(i){hn[i]=function(){var e=new jn,t=Tg.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var Wg=function(e,t,n){return e[t]=n},NS=function(e,t,n){return e[t](n)},DP=function(e,t,n,r){return e[t](r.fp,n)},LP=function(e,t,n){return e.setAttribute(t,n)},Yd=function(e,t){return on(e[t])?NS:Gd(e[t])&&e.setAttribute?LP:Wg},OS=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},NP=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Xg=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},qg=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},OP=function(e,t,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,n),s=o},FP=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Wd(this,t,"_pt"):t.dep||(n=1),t=r;return!n},UP=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Yg=function(e){for(var t=e._pt,n,r,s,o;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=n}e._pt=s},ci=(function(){function i(t,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||OS,this.d=l||this,this.set=c||Wg,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=UP,this.m=n,this.mt=s,this.tween=r},i})();li(Og+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return Ng[i]=1});ki.TweenMax=ki.TweenLite=hn;ki.TimelineLite=ki.TimelineMax=jn;$t=new jn({sortChildren:!1,defaults:su,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Mi.stringFilter=zg;var ko=[],Nd={},BP=[],oS=0,zP=0,vg=function(e){return(Nd[e]||BP).map(function(t){return t()})},uu=function(){var e=Date.now(),t=[];e-oS>2&&(vg("matchMediaInit"),ko.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=Zr.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),vg("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),oS=e,vg("matchMedia"))},FS=(function(){function i(t,n){this.selector=n&&Ag(n),this.data=[],this._r=[],this.isReverted=!1,this.id=zP++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){on(n)&&(s=r,r=n,n=on);var o=this,a=function(){var c=qt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Ag(s)),qt=o,f=r.apply(o,arguments),on(f)&&o._r.push(f),qt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===on?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var r=qt;qt=null,n(this),qt=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof hn&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof jn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof hn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=ko.length;o--;)ko[o].id===this.id&&ko.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(uu):a.removeEventListener("change",uu)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i})(),kP=(function(){function i(t){this.contexts=[],this.scope=t,qt&&qt.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){$r(n)||(n={matches:n});var o=new FS(0,s||this.scope),a=o.conditions={},l,c,u;qt&&!o.selector&&(o.selector=qt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=Zr.matchMedia(n[c]),l&&(ko.indexOf(o)<0&&ko.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(uu):l.addEventListener("change",uu),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i})(),Vd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return RS(r)})},timeline:function(e){return new jn(e)},getTweensOf:function(e,t){return $t.getTweensOf(e,t)},getProperty:function(e,t,n,r){wn(e)&&(e=ir(e)[0]);var s=Js(e||{}).get,o=n?gS:mS;return n==="native"&&(n=""),e&&(t?o((vi[t]&&vi[t].get||s)(e,t,n,r)):function(a,l,c){return o((vi[a]&&vi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=ir(e),e.length>1){var r=e.map(function(u){return Kn.quickSetter(u,t,n)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=vi[t],a=Js(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;ll._pt=0,f.init(e,n?u+n:u,ll,0,[e]),f.render(1,f),ll._pt&&qg(1,ll)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var r,s=Kn.to(e,Vi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return $t.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=zo(e.ease,su.ease)),tS(su,e||{})},config:function(e){return tS(Mi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!vi[a]&&!ki[a]&&ou(t+" effect requires "+a+" plugin.")}),mg[t]=function(a,l,c){return n(ir(a),Vi(l||{},s),c)},o&&(jn.prototype[t]=function(a,l,c){return this.add(mg[t](a,$r(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){yt[e]=zo(t)},parseEase:function(e,t){return arguments.length?zo(e,t):yt},getById:function(e){return $t.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new jn(e),r,s;for(n.smoothChildTiming=Si(e.smoothChildTiming),$t.remove(n),n._dp=0,n._time=n._tTime=$t._time,r=$t._first;r;)s=r._next,(t||!(!r._dur&&r instanceof hn&&r.vars.onComplete===r._targets[0]))&&Kr(n,r,r._start-r._delay),r=s;return Kr($t,n,0),n},context:function(e,t){return e?new FS(e,t):qt},matchMedia:function(e){return new kP(e)},matchMediaRefresh:function(){return ko.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||uu()},addEventListener:function(e,t){var n=Nd[e]||(Nd[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Nd[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:_P,wrapYoyo:xP,distribute:bS,random:TS,snap:wS,normalize:gP,getUnit:Ln,clamp:fP,splitColor:PS,toArray:ir,selector:Ag,mapRange:ES,pipe:pP,unitize:mP,interpolate:vP,shuffle:MS},install:hS,effects:mg,ticker:yi,updateRoot:jn.updateRoot,plugins:vi,globalTimeline:$t,core:{PropTween:ci,globals:fS,Tween:hn,Timeline:jn,Animation:cu,getCache:Js,_removeLinkedListItem:Wd,reverting:function(){return Dn},context:function(e){return e&&qt&&(qt.data.push(e),e._ctx=qt),qt},suppressOverwrites:function(e){return Rg=e}}};li("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Vd[i]=hn[i]});yi.add(jn.updateRoot);ll=Vd.to({},{duration:0});var VP=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},GP=function(e,t){var n=e._targets,r,s,o;for(r in t)for(s=n.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=VP(o,r)),o&&o.modifier&&o.modifier(t[r],e,n[s],r))},yg=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(wn(s)&&(l={},li(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}GP(a,s)}}}},Kn=Vd.registerPlugin({name:"attr",init:function(e,t,n,r,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Dn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},yg("roundProps",Eg),yg("modifiers"),yg("snap",wS))||Vd;hn.version=jn.version=Kn.version="3.15.1";uS=1;Pg()&&fl();var HP=yt.Power0,WP=yt.Power1,XP=yt.Power2,qP=yt.Power3,YP=yt.Power4,jP=yt.Linear,ZP=yt.Quad,KP=yt.Cubic,$P=yt.Quart,JP=yt.Quint,QP=yt.Strong,eI=yt.Elastic,tI=yt.Back,nI=yt.SteppedEase,iI=yt.Bounce,rI=yt.Sine,sI=yt.Expo,oI=yt.Circ;var US,to,ml,Qg,Yo,aI,BS,e_,lI=function(){return typeof window<"u"},vs={},qo=180/Math.PI,gl=Math.PI/180,pl=Math.atan2,zS=1e8,t_=/([A-Z])/g,cI=/(left|right|width|margin|padding|x)/i,uI=/[\s,\(]\S/,Jr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Zg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},hI=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},fI=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},dI=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},pI=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},YS=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},jS=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},mI=function(e,t,n){return e.style[t]=n},gI=function(e,t,n){return e.style.setProperty(t,n)},_I=function(e,t,n){return e._gsap[t]=n},xI=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},vI=function(e,t,n,r,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},yI=function(e,t,n,r,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Jt="transform",bi=Jt+"Origin",SI=function i(e,t){var n=this,r=this.target,s=r.style,o=r._gsap;if(e in vs&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Jr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=xs(r,a)}):this.tfm[e]=o.x?o[e]:xs(r,e),e===bi&&(this.tfm.zOrigin=o.zOrigin);else return Jr.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(Jt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(bi,t,"")),e=Jt}(s||t)&&this.props.push(e,t,s[e])},ZS=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},MI=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(t_,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=e_(),(!s||!s.isStart)&&!n[Jt]&&(ZS(n),r.zOrigin&&n[bi]&&(n[bi]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},KS=function(e,t){var n={target:e,props:[],revert:MI,save:SI};return e._gsap||Kn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},$S,Kg=function(e,t){var n=to.createElementNS?to.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):to.createElement(e);return n&&n.style?n:to.createElement(e)},Gi=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(t_,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,_l(t)||t,1)||""},kS="O,Moz,ms,Ms,Webkit".split(","),_l=function(e,t,n){var r=t||Yo,s=r.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(kS[o]+e in s););return o<0?null:(o===3?"ms":o>=0?kS[o]:"")+e},$g=function(){lI()&&window.document&&(US=window,to=US.document,ml=to.documentElement,Yo=Kg("div")||{style:{}},aI=Kg("div"),Jt=_l(Jt),bi=Jt+"Origin",Yo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",$S=!!_l("perspective"),e_=Kn.core.reverting,Qg=1)},VS=function(e){var t=e.ownerSVGElement,n=Kg("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),ml.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),ml.removeChild(n),s},GS=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},JS=function(e){var t,n;try{t=e.getBBox()}catch{t=VS(e),n=1}return t&&(t.width||t.height)||n||(t=VS(e)),t&&!t.width&&!t.x&&!t.y?{x:+GS(e,["x","cx","x1"])||0,y:+GS(e,["y","cy","y1"])||0,width:0,height:0}:t},QS=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&JS(e))},io=function(e,t){if(t){var n=e.style,r;t in vs&&t!==bi&&(t=Jt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(t_,"-$1").toLowerCase())):n.removeAttribute(t)}},no=function(e,t,n,r,s,o){var a=new ci(e._pt,t,n,0,1,o?jS:YS);return e._pt=a,a.b=r,a.e=s,e._props.push(n),a},HS={deg:1,rad:1,turn:1},bI={grid:1,flex:1},ro=function i(e,t,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Yo.style,l=cI.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=r==="px",d=r==="%",p,g,m,_;if(r===o||!s||HS[r]||HS[o])return s;if(o!=="px"&&!h&&(s=i(e,t,n,"px")),_=e.getCTM&&QS(e),(d||o==="%")&&(vs[t]||~t.indexOf("adius")))return p=_?e.getBBox()[l?"width":"height"]:e[u],an(d?s/p*f:s/100*p);if(a[l?"width":"height"]=f+(h?o:r),g=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===to||!g.appendChild)&&(g=to.body),m=g._gsap,m&&d&&m.width&&l&&m.time===yi.time&&!m.uncache)return an(s/m.width*f);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+r,p=e[u],v?e.style[t]=v:io(e,t)}else(d||o==="%")&&!bI[Gi(g,"display")]&&(a.position=Gi(e,"position")),g===e&&(a.position="static"),g.appendChild(Yo),p=Yo[u],g.removeChild(Yo),a.position="absolute";return l&&d&&(m=Js(g),m.time=yi.time,m.width=g[u]),an(h?p*s/f:p&&s?f/p*s:0)},xs=function(e,t,n,r){var s;return Qg||$g(),t in Jr&&t!=="transform"&&(t=Jr[t],~t.indexOf(",")&&(t=t.split(",")[0])),vs[t]&&t!=="transform"?(s=pu(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Zd(Gi(e,bi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=jd[t]&&jd[t](e,t,n)||Gi(e,t)||Ug(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ro(e,t,s,n)+n:s},wI=function(e,t,n,r){if(!n||n==="none"){var s=_l(t,e,1),o=s&&Gi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Gi(e,"borderTopColor"))}var a=new ci(this._pt,e.style,t,0,1,Xg),l=0,c=0,u,f,h,d,p,g,m,_,v,y,S,b;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Gi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(g=e.style[t],e.style[t]=r,r=Gi(e,t)||r,g?e.style[t]=g:io(e,t)),u=[n,r],zg(u),n=u[0],r=u[1],h=n.match(Vo)||[],b=r.match(Vo)||[],b.length){for(;f=Vo.exec(r);)m=f[0],v=r.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(g=h[c++]||"")&&(d=parseFloat(g)||0,S=g.substr((d+"").length),m.charAt(1)==="="&&(m=Go(d,m)+S),_=parseFloat(m),y=m.substr((_+"").length),l=Vo.lastIndex-y.length,y||(y=y||Mi.units[t]||S,l===r.length&&(r+=y,a.e+=y)),S!==y&&(d=ro(e,t,g,y)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:_-d,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?jS:YS;return Dg.test(r)&&(a.e=0),this._pt=a,a},WS={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},TI=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=WS[n]||n,t[1]=WS[r]||r,t.join(" ")},AI=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],vs[a]&&(l=1,a=a==="transformOrigin"?bi:Jt),io(n,a);l&&(io(n,Jt),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",pu(n,1),o.uncache=1,ZS(r)))}},jd={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var o=e._pt=new ci(e._pt,t,n,0,0,AI);return o.u=r,o.pr=-10,o.tween=s,e._props.push(n),1}}},du=[1,0,0,1,0,0],eM={},tM=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},XS=function(e){var t=Gi(e,Jt);return tM(t)?du:t.substr(7).match(Ig).map(an)},n_=function(e,t){var n=e._gsap||Js(e),r=e.style,s=XS(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?du:s):(s===du&&!e.offsetParent&&e!==ml&&!n.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,ml.appendChild(e)),s=XS(e),l?r.display=l:io(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ml.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Jg=function(e,t,n,r,s,o){var a=e._gsap,l=s||n_(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,h=a.yOffset||0,d=l[0],p=l[1],g=l[2],m=l[3],_=l[4],v=l[5],y=t.split(" "),S=parseFloat(y[0])||0,b=parseFloat(y[1])||0,w,x,M,E;n?l!==du&&(x=d*m-p*g)&&(M=S*(m/x)+b*(-g/x)+(g*v-m*_)/x,E=S*(-p/x)+b*(d/x)-(d*v-p*_)/x,S=M,b=E):(w=JS(e),S=w.x+(~y[0].indexOf("%")?S/100*w.width:S),b=w.y+(~(y[1]||y[0]).indexOf("%")?b/100*w.height:b)),r||r!==!1&&a.smooth?(_=S-c,v=b-u,a.xOffset=f+(_*d+v*g)-_,a.yOffset=h+(_*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=b,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!n,e.style[bi]="0px 0px",o&&(no(o,a,"xOrigin",c,S),no(o,a,"yOrigin",u,b),no(o,a,"xOffset",f,a.xOffset),no(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+b)},pu=function(e,t){var n=e._gsap||new kg(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Gi(e,bi)||"0",u,f,h,d,p,g,m,_,v,y,S,b,w,x,M,E,A,I,L,D,U,B,q,k,G,N,P,re,ge,Te,j,ue;return u=f=h=g=m=_=v=y=S=0,d=p=1,n.svg=!!(e.getCTM&&QS(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Jt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Jt]!=="none"?l[Jt]:"")),r.scale=r.rotate=r.translate="none"),x=n_(e,n.svg),n.svg&&(n.uncache?(G=e.getBBox(),c=n.xOrigin-G.x+"px "+(n.yOrigin-G.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),Jg(e,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,x)),b=n.xOrigin||0,w=n.yOrigin||0,x!==du&&(I=x[0],L=x[1],D=x[2],U=x[3],u=B=x[4],f=q=x[5],x.length===6?(d=Math.sqrt(I*I+L*L),p=Math.sqrt(U*U+D*D),g=I||L?pl(L,I)*qo:0,v=D||U?pl(D,U)*qo+g:0,v&&(p*=Math.abs(Math.cos(v*gl))),n.svg&&(u-=b-(b*I+w*D),f-=w-(b*L+w*U))):(ue=x[6],Te=x[7],P=x[8],re=x[9],ge=x[10],j=x[11],u=x[12],f=x[13],h=x[14],M=pl(ue,ge),m=M*qo,M&&(E=Math.cos(-M),A=Math.sin(-M),k=B*E+P*A,G=q*E+re*A,N=ue*E+ge*A,P=B*-A+P*E,re=q*-A+re*E,ge=ue*-A+ge*E,j=Te*-A+j*E,B=k,q=G,ue=N),M=pl(-D,ge),_=M*qo,M&&(E=Math.cos(-M),A=Math.sin(-M),k=I*E-P*A,G=L*E-re*A,N=D*E-ge*A,j=U*A+j*E,I=k,L=G,D=N),M=pl(L,I),g=M*qo,M&&(E=Math.cos(M),A=Math.sin(M),k=I*E+L*A,G=B*E+q*A,L=L*E-I*A,q=q*E-B*A,I=k,B=G),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),d=an(Math.sqrt(I*I+L*L+D*D)),p=an(Math.sqrt(q*q+ue*ue)),M=pl(B,q),v=Math.abs(M)>2e-4?M*qo:0,S=j?1/(j<0?-j:j):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!tM(Gi(e,Jt)),k&&e.setAttribute("transform",k))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=an(d),n.scaleY=an(p),n.rotation=an(g)+a,n.rotationX=an(m)+a,n.rotationY=an(_)+a,n.skewX=v+a,n.skewY=y+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[bi]=Zd(c)),n.xOffset=n.yOffset=0,n.force3D=Mi.force3D,n.renderTransform=n.svg?CI:$S?nM:EI,n.uncache=0,n},Zd=function(e){return(e=e.split(" "))[0]+" "+e[1]},jg=function(e,t,n){var r=Ln(t);return an(parseFloat(t)+parseFloat(ro(e,"x",n+"px",r)))+r},EI=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,nM(e,t)},Wo="0deg",fu="0px",Xo=") ",nM=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,h=n.skewX,d=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,v=n.target,y=n.zOrigin,S="",b=_==="auto"&&e&&e!==1||_===!0;if(y&&(f!==Wo||u!==Wo)){var w=parseFloat(u)*gl,x=Math.sin(w),M=Math.cos(w),E;w=parseFloat(f)*gl,E=Math.cos(w),o=jg(v,o,x*E*-y),a=jg(v,a,-Math.sin(w)*-y),l=jg(v,l,M*E*-y+y)}m!==fu&&(S+="perspective("+m+Xo),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(b||o!==fu||a!==fu||l!==fu)&&(S+=l!==fu||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Xo),c!==Wo&&(S+="rotate("+c+Xo),u!==Wo&&(S+="rotateY("+u+Xo),f!==Wo&&(S+="rotateX("+f+Xo),(h!==Wo||d!==Wo)&&(S+="skew("+h+", "+d+Xo),(p!==1||g!==1)&&(S+="scale("+p+", "+g+Xo),v.style[Jt]=S||"translate(0, 0)"},CI=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,h=n.scaleY,d=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,v=n.forceCSS,y=parseFloat(o),S=parseFloat(a),b,w,x,M,E;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=gl,c*=gl,b=Math.cos(l)*f,w=Math.sin(l)*f,x=Math.sin(l-c)*-h,M=Math.cos(l-c)*h,c&&(u*=gl,E=Math.tan(c-u),E=Math.sqrt(1+E*E),x*=E,M*=E,u&&(E=Math.tan(u),E=Math.sqrt(1+E*E),b*=E,w*=E)),b=an(b),w=an(w),x=an(x),M=an(M)):(b=f,M=h,w=x=0),(y&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(y=ro(d,"x",o,"px"),S=ro(d,"y",a,"px")),(p||g||m||_)&&(y=an(y+p-(p*b+g*x)+m),S=an(S+g-(p*w+g*M)+_)),(r||s)&&(E=d.getBBox(),y=an(y+r/100*E.width),S=an(S+s/100*E.height)),E="matrix("+b+","+w+","+x+","+M+","+y+","+S+")",d.setAttribute("transform",E),v&&(d.style[Jt]=E)},RI=function(e,t,n,r,s){var o=360,a=wn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?qo:1),c=l-r,u=r+c+"deg",f,h;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*zS)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*zS)%o-~~(c/o)*o)),e._pt=h=new ci(e._pt,t,n,r,c,hI),h.e=u,h.u="deg",e._props.push(n),h},qS=function(e,t){for(var n in t)e[n]=t[n];return e},PI=function(e,t,n){var r=qS({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,h,d,p;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Jt]=t,a=pu(n,1),io(n,Jt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Jt],o[Jt]=t,a=pu(n,1),o[Jt]=c);for(l in vs)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=Ln(c),p=Ln(u),f=d!==p?ro(n,l,c,p):parseFloat(c),h=parseFloat(u),e._pt=new ci(e._pt,a,l,f,h-f,Zg),e._pt.u=p||0,e._props.push(l));qS(a,r)};li("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",o=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(a){return e<2?i+a:"border"+a+i});jd[e>1?"border"+i:i]=function(a,l,c,u,f){var h,d;if(arguments.length<4)return h=o.map(function(p){return xs(a,p,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},o.forEach(function(p,g){return d[p]=h[g]=h[g]||h[(g-1)/2|0]}),a.init(l,d,f)}});var i_={name:"css",register:$g,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,h,d,p,g,m,_,v,y,S,b,w,x,M,E;Qg||$g(),this.styles=this.styles||KS(e),M=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(vi[g]&&Gg(g,t,n,r,e,s)))){if(d=typeof u,p=jd[g],d==="function"&&(u=u.call(n,r,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=dl(u)),p)p(this,e,g,u,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",gs.lastIndex=0,gs.test(c)||(m=Ln(c),_=Ln(u),_?m!==_&&(c=ro(e,g,c,_)+_):m&&(u+=m)),this.add(a,"setProperty",c,u,r,s,0,0,g),o.push(g),M.push(g,0,a[g]);else if(d!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,r,e,s):l[g],wn(c)&&~c.indexOf("random(")&&(c=dl(c)),Ln(c+"")||c==="auto"||(c+=Mi.units[g]||Ln(xs(e,g))||""),(c+"").charAt(1)==="="&&(c=xs(e,g))):c=xs(e,g),h=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),g in Jr&&(g==="autoAlpha"&&(h===1&&xs(e,"visibility")==="hidden"&&f&&(h=0),M.push("visibility",0,a.visibility),no(this,a,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=Jr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in vs,y){if(this.styles.save(g),E=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Gi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=Gi(e,"perspective"),A?e.style.perspective=A:io(e,"perspective")}f=parseFloat(u)}if(S||(b=e._gsap,b.renderTransform&&!t.parseTransform||pu(e,t.parseTransform),w=t.smoothOrigin!==!1&&b.smooth,S=this._pt=new ci(this._pt,a,Jt,0,1,b.renderTransform,b,0,-1),S.dep=1),g==="scale")this._pt=new ci(this._pt,b,"scaleY",b.scaleY,(v?Go(b.scaleY,v+f):f)-b.scaleY||0,Zg),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(bi,0,a[bi]),u=TI(u),b.svg?Jg(e,u,0,w,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==b.zOrigin&&no(this,b,"zOrigin",b.zOrigin,_),no(this,a,g,Zd(c),Zd(u)));continue}else if(g==="svgOrigin"){Jg(e,u,1,w,0,this);continue}else if(g in eM){RI(this,b,g,h,v?Go(h,v+u):u);continue}else if(g==="smoothOrigin"){no(this,b,"smooth",b.smooth,u);continue}else if(g==="force3D"){b[g]=u;continue}else if(g==="transform"){PI(this,u,e);continue}}else g in a||(g=_l(g)||g);if(y||(f||f===0)&&(h||h===0)&&!uI.test(u)&&g in a)m=(c+"").substr((h+"").length),f||(f=0),_=Ln(u)||(g in Mi.units?Mi.units[g]:m),m!==_&&(h=ro(e,g,c,_)),this._pt=new ci(this._pt,y?b:a,g,h,(v?Go(h,v+f):f)-h,!y&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?pI:Zg),this._pt.u=_||0,y&&E!==u?(this._pt.b=c,this._pt.e=E,this._pt.r=dI):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=fI);else if(g in a)wI.call(this,e,g,c,v?v+u:u);else if(g in e)this.add(e,g,c||e[g],v?v+u:u,r,s);else if(g!=="parseTransform"){Hd(g,u);continue}y||(g in a?M.push(g,0,a[g]):typeof e[g]=="function"?M.push(g,2,e[g]()):M.push(g,1,c||e[g])),o.push(g)}}x&&Yg(this)},render:function(e,t){if(t.tween._time||!e_())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:xs,aliases:Jr,getSetter:function(e,t,n){var r=Jr[t];return r&&r.indexOf(",")<0&&(t=r),t in vs&&t!==bi&&(e._gsap.x||xs(e,"x"))?n&&BS===n?t==="scale"?xI:_I:(BS=n||{})&&(t==="scale"?vI:yI):e.style&&!Gd(e.style[t])?mI:~t.indexOf("-")?gI:Yd(e,t)},core:{_removeProperty:io,_getMatrix:n_}};Kn.utils.checkPrefix=_l;Kn.core.getStyleSaver=KS;(function(i,e,t,n){var r=li(i+","+e+","+t,function(s){vs[s]=1});li(e,function(s){Mi.units[s]="deg",eM[s]=1}),Jr[r[13]]=i+","+e,li(n,function(s){var o=s.split(":");Jr[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");li("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Mi.units[i]="px"});Kn.registerPlugin(i_);var br=Kn.registerPlugin(i_)||Kn,x4=br.core.Tween;function iM(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function II(i,e,t){return e&&iM(i.prototype,e),t&&iM(i,t),i}var Nn,Jd,DI,wi,so,oo,vl,sM,jo,yl,oM,ys,wr,aM,lM=function(){return Nn||typeof window<"u"&&(Nn=window.gsap)&&Nn.registerPlugin&&Nn},cM=1,xl=[],ut=[],Tr=[],gu=Date.now,r_=function(e,t){return t},LI=function(){var e=yl.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,ut),r.push.apply(r,Tr),ut=n,Tr=r,r_=function(o,a){return t[o](a)}},Ms=function(e,t){return~Tr.indexOf(e)&&Tr[Tr.indexOf(e)+1][t]},_u=function(e){return!!~oM.indexOf(e)},hi=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},ui=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Kd="scrollLeft",$d="scrollTop",s_=function(){return ys&&ys.isPressed||ut.cache++},Qd=function(e,t){var n=function r(s){if(s||s===0){cM&&wi.history.scrollRestoration!=="manual"&&(wi.history.scrollRestoration="manual");var o=ys&&ys.isPressed;s=r.v=Math.round(s)||(ys&&ys.iOS?1:0),e(s),r.cacheID=ut.cache,o&&r_("ss",s)}else(t||ut.cache!==r.cacheID||r_("ref"))&&(r.cacheID=ut.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},$n={s:Kd,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Qd(function(i){return arguments.length?wi.scrollTo(i,gn.sc()):wi.pageXOffset||so[Kd]||oo[Kd]||vl[Kd]||0})},gn={s:$d,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:$n,sc:Qd(function(i){return arguments.length?wi.scrollTo($n.sc(),i):wi.pageYOffset||so[$d]||oo[$d]||vl[$d]||0})},fi=function(e,t){return(t&&t._ctx&&t._ctx.selector||Nn.utils.toArray)(e)[0]||(typeof e=="string"&&Nn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},NI=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Ss=function(e,t){var n=t.s,r=t.sc;_u(e)&&(e=so.scrollingElement||oo);var s=ut.indexOf(e),o=r===gn.sc?1:2;!~s&&(s=ut.push(e)-1),ut[s+o]||hi(e,"scroll",s_);var a=ut[s+o],l=a||(ut[s+o]=Qd(Ms(e,n),!0)||(_u(e)?r:Qd(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Nn.getProperty(e,"scrollBehavior")==="smooth"),l},ep=function(e,t,n){var r=e,s=e,o=gu(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,g){var m=gu();g||m-o>l?(s=r,r=p,a=o,o=m):n?r+=p:r=s+(p-s)/(m-a)*(o-a)},f=function(){s=r=n?0:r,a=o=0},h=function(p){var g=a,m=s,_=gu();return(p||p===0)&&p!==r&&u(p),o===a||_-a>c?0:(r+(n?m:-m))/((n?_:o)-g)*1e3};return{update:u,reset:f,getVelocity:h}},mu=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},rM=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},uM=function(){yl=Nn.core.globals().ScrollTrigger,yl&&yl.core&&LI()},hM=function(e){return Nn=e||lM(),!Jd&&Nn&&typeof document<"u"&&document.body&&(wi=window,so=document,oo=so.documentElement,vl=so.body,oM=[wi,so,oo,vl],DI=Nn.utils.clamp,aM=Nn.core.context||function(){},jo="onpointerenter"in vl?"pointer":"mouse",sM=ln.isTouch=wi.matchMedia&&wi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in wi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,wr=ln.eventTypes=("ontouchstart"in oo?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in oo?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return cM=0},500),Jd=1),yl||uM(),Jd};$n.op=gn;ut.cache=0;var ln=(function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){Jd||hM(Nn)||console.warn("Please gsap.registerPlugin(Observer)"),yl||uM();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,h=n.onStopDelay,d=n.ignore,p=n.wheelSpeed,g=n.event,m=n.onDragStart,_=n.onDragEnd,v=n.onDrag,y=n.onPress,S=n.onRelease,b=n.onRight,w=n.onLeft,x=n.onUp,M=n.onDown,E=n.onChangeX,A=n.onChangeY,I=n.onChange,L=n.onToggleX,D=n.onToggleY,U=n.onHover,B=n.onHoverEnd,q=n.onMove,k=n.ignoreCheck,G=n.isNormalizer,N=n.onGestureStart,P=n.onGestureEnd,re=n.onWheel,ge=n.onEnable,Te=n.onDisable,j=n.onClick,ue=n.scrollSpeed,J=n.capture,ie=n.allowClicks,Q=n.lockAxis,ae=n.onLockAxis;this.target=a=fi(a)||oo,this.vars=n,d&&(d=Nn.utils.toArray(d)),r=r||1e-9,s=s||0,p=p||1,ue=ue||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(wi.getComputedStyle(vl).lineHeight)||22);var He,fe,De,Ce,le,we,Le,Z=this,Be=0,Ye=0,ke=n.passive||!u&&n.passive!==!1,Ve=Ss(a,$n),it=Ss(a,gn),Ze=Ve(),z=it(),Ue=~o.indexOf("touch")&&!~o.indexOf("pointer")&&wr[0]==="pointerdown",$e=_u(a),Je=a.ownerDocument||so,xe=[0,0,0],ct=[0,0,0],We=0,Se=function(){return We=gu()},R=function(be,ce){return(Z.event=be)&&d&&NI(be.target,d)||ce&&Ue&&be.pointerType!=="touch"||k&&k(be,ce)},T=function(){Z._vx.reset(),Z._vy.reset(),fe.pause(),f&&f(Z)},O=function(){var be=Z.deltaX=rM(xe),ce=Z.deltaY=rM(ct),me=Math.abs(be)>=r,ye=Math.abs(ce)>=r;I&&(me||ye)&&I(Z,be,ce,xe,ct),me&&(b&&Z.deltaX>0&&b(Z),w&&Z.deltaX<0&&w(Z),E&&E(Z),L&&Z.deltaX<0!=Be<0&&L(Z),Be=Z.deltaX,xe[0]=xe[1]=xe[2]=0),ye&&(M&&Z.deltaY>0&&M(Z),x&&Z.deltaY<0&&x(Z),A&&A(Z),D&&Z.deltaY<0!=Ye<0&&D(Z),Ye=Z.deltaY,ct[0]=ct[1]=ct[2]=0),(Ce||De)&&(q&&q(Z),De&&(m&&De===1&&m(Z),v&&v(Z),De=0),Ce=!1),we&&!(we=!1)&&ae&&ae(Z),le&&(re(Z),le=!1),He=0},$=function(be,ce,me){xe[me]+=be,ct[me]+=ce,Z._vx.update(be),Z._vy.update(ce),c?He||(He=requestAnimationFrame(O)):O()},W=function(be,ce){Q&&!Le&&(Z.axis=Le=Math.abs(be)>Math.abs(ce)?"x":"y",we=!0),Le!=="y"&&(xe[2]+=be,Z._vx.update(be,!0)),Le!=="x"&&(ct[2]+=ce,Z._vy.update(ce,!0)),c?He||(He=requestAnimationFrame(O)):O()},oe=function(be){if(!R(be,1)){be=mu(be,u);var ce=be.clientX,me=be.clientY,ye=ce-Z.x,he=me-Z.y,Ee=Z.isDragging;Z.x=ce,Z.y=me,(Ee||(ye||he)&&(Math.abs(Z.startX-ce)>=s||Math.abs(Z.startY-me)>=s))&&(De||(De=Ee?2:1),Ee||(Z.isDragging=!0),W(ye,he))}},de=Z.onPress=function(pe){R(pe,1)||pe&&pe.button||(Z.axis=Le=null,fe.pause(),Z.isPressed=!0,pe=mu(pe),Be=Ye=0,Z.startX=Z.x=pe.clientX,Z.startY=Z.y=pe.clientY,Z._vx.reset(),Z._vy.reset(),hi(G?a:Je,wr[1],oe,ke,!0),Z.deltaX=Z.deltaY=0,y&&y(Z))},X=Z.onRelease=function(pe){if(!R(pe,1)){ui(G?a:Je,wr[1],oe,!0);var be=!isNaN(Z.y-Z.startY),ce=Z.isDragging,me=ce&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),ye=mu(pe);!me&&be&&(Z._vx.reset(),Z._vy.reset(),u&&ie&&Nn.delayedCall(.08,function(){if(gu()-We>300&&!pe.defaultPrevented){if(pe.target.click)pe.target.click();else if(Je.createEvent){var he=Je.createEvent("MouseEvents");he.initMouseEvent("click",!0,!0,wi,1,ye.screenX,ye.screenY,ye.clientX,ye.clientY,!1,!1,!1,!1,0,null),pe.target.dispatchEvent(he)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,f&&ce&&!G&&fe.restart(!0),De&&O(),_&&ce&&_(Z),S&&S(Z,me)}},ee=function(be){return be.touches&&be.touches.length>1&&(Z.isGesturing=!0)&&N(be,Z.isDragging)},ve=function(){return(Z.isGesturing=!1)||P(Z)},Re=function(be){if(!R(be)){var ce=Ve(),me=it();$((ce-Ze)*ue,(me-z)*ue,1),Ze=ce,z=me,f&&fe.restart(!0)}},F=function(be){if(!R(be)){be=mu(be,u),re&&(le=!0);var ce=(be.deltaMode===1?l:be.deltaMode===2?wi.innerHeight:1)*p;$(be.deltaX*ce,be.deltaY*ce,0),f&&!G&&fe.restart(!0)}},se=function(be){if(!R(be)){var ce=be.clientX,me=be.clientY,ye=ce-Z.x,he=me-Z.y;Z.x=ce,Z.y=me,Ce=!0,f&&fe.restart(!0),(ye||he)&&W(ye,he)}},_e=function(be){Z.event=be,U(Z)},Me=function(be){Z.event=be,B(Z)},Ae=function(be){return R(be)||mu(be,u)&&j(Z)};fe=Z._dc=Nn.delayedCall(h||.25,T).pause(),Z.deltaX=Z.deltaY=0,Z._vx=ep(0,50,!0),Z._vy=ep(0,50,!0),Z.scrollX=Ve,Z.scrollY=it,Z.isDragging=Z.isGesturing=Z.isPressed=!1,aM(this),Z.enable=function(pe){return Z.isEnabled||(hi($e?Je:a,"scroll",s_),o.indexOf("scroll")>=0&&hi($e?Je:a,"scroll",Re,ke,J),o.indexOf("wheel")>=0&&hi(a,"wheel",F,ke,J),(o.indexOf("touch")>=0&&sM||o.indexOf("pointer")>=0)&&(hi(a,wr[0],de,ke,J),hi(Je,wr[2],X),hi(Je,wr[3],X),ie&&hi(a,"click",Se,!0,!0),j&&hi(a,"click",Ae),N&&hi(Je,"gesturestart",ee),P&&hi(Je,"gestureend",ve),U&&hi(a,jo+"enter",_e),B&&hi(a,jo+"leave",Me),q&&hi(a,jo+"move",se)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=Ce=De=!1,Z._vx.reset(),Z._vy.reset(),Ze=Ve(),z=it(),pe&&pe.type&&de(pe),ge&&ge(Z)),Z},Z.disable=function(){Z.isEnabled&&(xl.filter(function(pe){return pe!==Z&&_u(pe.target)}).length||ui($e?Je:a,"scroll",s_),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),ui(G?a:Je,wr[1],oe,!0)),ui($e?Je:a,"scroll",Re,J),ui(a,"wheel",F,J),ui(a,wr[0],de,J),ui(Je,wr[2],X),ui(Je,wr[3],X),ui(a,"click",Se,!0),ui(a,"click",Ae),ui(Je,"gesturestart",ee),ui(Je,"gestureend",ve),ui(a,jo+"enter",_e),ui(a,jo+"leave",Me),ui(a,jo+"move",se),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Te&&Te(Z))},Z.kill=Z.revert=function(){Z.disable();var pe=xl.indexOf(Z);pe>=0&&xl.splice(pe,1),ys===Z&&(ys=0)},xl.push(Z),G&&_u(a)&&(ys=Z),Z.enable(g)},II(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i})();ln.version="3.15.1";ln.create=function(i){return new ln(i)};ln.register=hM;ln.getAll=function(){return xl.slice()};ln.getById=function(i){return xl.filter(function(e){return e.vars.id===i})[0]};lM()&&Nn.registerPlugin(ln);var Ge,wl,dt,Pt,Xi,Ct,v_,gp,Pu,wu,vu,tp,Jn,vp,f_,pi,fM,dM,Tl,RM,o_,PM,di,d_,IM,DM,ao,p_,y_,Al,S_,lo,m_,a_,np=1,Qn=Date.now,l_=Qn(),or=0,yu=0,pM=function(e,t,n){var r=Wi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},mM=function(e,t){return t&&(!Wi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},OI=function i(){return yu&&requestAnimationFrame(i)},gM=function(){return vp=1},_M=function(){return vp=0},Qr=function(e){return e},Su=function(e){return Math.round(e*1e5)/1e5||0},LM=function(){return typeof window<"u"},NM=function(){return Ge||LM()&&(Ge=window.gsap)&&Ge.registerPlugin&&Ge},ea=function(e){return!!~v_.indexOf(e)},OM=function(e){return(e==="Height"?S_:dt["inner"+e])||Xi["client"+e]||Ct["client"+e]},FM=function(e){return Ms(e,"getBoundingClientRect")||(ea(e)?function(){return mp.width=dt.innerWidth,mp.height=S_,mp}:function(){return bs(e)})},FI=function(e,t,n){var r=n.d,s=n.d2,o=n.a;return(o=Ms(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?OM(s):e["client"+s])||0}},UI=function(e,t){return!t||~Tr.indexOf(e)?FM(e):function(){return mp}},es=function(e,t){var n=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+r)&&(o=Ms(e,n))?o()-FM(e)()[s]:ea(e)?(Xi[n]||Ct[n])-OM(r):e[n]-e["offset"+r])},ip=function(e,t){for(var n=0;n<Tl.length;n+=3)(!t||~t.indexOf(Tl[n+1]))&&e(Tl[n],Tl[n+1],Tl[n+2])},Wi=function(e){return typeof e=="string"},ei=function(e){return typeof e=="function"},Mu=function(e){return typeof e=="number"},Zo=function(e){return typeof e=="object"},xu=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Sl=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},Ml=Math.abs,UM="left",BM="top",M_="right",b_="bottom",$o="width",Jo="height",Tu="Right",Au="Left",Eu="Top",Cu="Bottom",_n="padding",rr="margin",Cl="Width",w_="Height",Tn="px",sr=function(e){return dt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},BI=function(e){var t=sr(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},xM=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},bs=function(e,t){var n=t&&sr(e)[f_]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ge.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},_p=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},zM=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},zI=function(e){return function(t){return Ge.utils.snap(zM(e),t)}},T_=function(e){var t=Ge.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},kI=function(e){return function(t,n){return T_(zM(e))(t,n.direction)}},rp=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},Rn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},Cn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},sp=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},vM={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},op={toggleActions:"play",anticipatePin:0},xp={top:0,left:0,center:.5,bottom:1,right:1},hp=function(e,t){if(Wi(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in xp?xp[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},ap=function(e,t,n,r,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,h=s.indent,d=s.fontWeight,p=Pt.createElement("div"),g=ea(n)||Ms(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=g?Ct:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,y=v?c:u,S="border-color:"+y+";font-size:"+f+";color:"+y+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(S+=(r===gn?M_:b_)+":"+(o+parseFloat(h))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=S,p.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+r.op.d2],fp(p,0,r,v),p},fp=function(e,t,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+Cl]=1,s["border"+a+Cl]=0,s[n.p]=t+"px",Ge.set(e,s)},ft=[],g_={},Iu,yM=function(){return Qn()-or>34&&(Iu||(Iu=requestAnimationFrame(ws)))},bl=function(){(!di||!di.isPressed||di.startX>Ct.clientWidth)&&(ut.cache++,di?Iu||(Iu=requestAnimationFrame(ws)):ws(),or||na("scrollStart"),or=Qn())},c_=function(){DM=dt.innerWidth,IM=dt.innerHeight},bu=function(e){ut.cache++,(e===!0||!Jn&&!PM&&!Pt.fullscreenElement&&!Pt.webkitFullscreenElement&&(!d_||DM!==dt.innerWidth||Math.abs(dt.innerHeight-IM)>dt.innerHeight*.25))&&gp.restart(!0)},ta={},VI=[],kM=function i(){return Cn(pt,"scrollEnd",i)||Ko(!0)},na=function(e){return ta[e]&&ta[e].map(function(t){return t()})||VI},Hi=[],VM=function(e){for(var t=0;t<Hi.length;t+=5)(!e||Hi[t+4]&&Hi[t+4].query===e)&&(Hi[t].style.cssText=Hi[t+1],Hi[t].getBBox&&Hi[t].setAttribute("transform",Hi[t+2]||""),Hi[t+3].uncache=1)},GM=function(){ut.cache++,ut.forEach(function(e){return ei(e)&&(e.rec=e())})},A_=function(e,t){var n;for(pi=0;pi<ft.length;pi++)n=ft[pi],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));lo=!0,t&&VM(t),t||na("revert")},HM=function(e,t){ut.cache++,(t||!mi)&&ut.forEach(function(n){return ei(n)&&n.cacheID++&&(n.rec=0)}),Wi(e)&&(y_=e,dt.history.scrollRestoration!==e&&(dt.history.scrollRestoration=e))},mi,Qo=0,SM,GI=function(){if(SM!==Qo){var e=SM=Qo;requestAnimationFrame(function(){return e===Qo&&Ko(!0)})}},WM=function(){Ct.appendChild(Al),S_=!di&&Al.offsetHeight||dt.innerHeight,Ct.removeChild(Al)},MM=function(e){return Pu(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ko=function(e,t){if(Xi=Pt.documentElement,Ct=Pt.body,v_=[dt,Pt,Xi,Ct],or&&!e&&!lo){Rn(pt,"scrollEnd",kM);return}WM(),mi=pt.isRefreshing=!0,lo||GM();var n=na("refreshInit");RM&&pt.sort(),t||A_(),ut.forEach(function(r){ei(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),ft.slice(0).forEach(function(r){return r.refresh()}),lo=!1,ft.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),m_=1,MM(!0),ft.forEach(function(r){var s=es(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),MM(!1),m_=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),ut.forEach(function(r){ei(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),HM(y_,1),gp.pause(),Qo++,mi=2,ws(2),ft.forEach(function(r){return ei(r.vars.onRefresh)&&r.vars.onRefresh(r)}),mi=pt.isRefreshing=!1,na("refresh")},__=0,dp=1,Ru,ws=function(e){if(e===2||!mi&&!lo){pt.isUpdating=!0,Ru&&Ru.update(0);var t=ft.length,n=Qn(),r=n-l_>=50,s=t&&ft[0].scroll();if(dp=__>s?-1:1,mi||(__=s),r&&(or&&!vp&&n-or>200&&(or=0,na("scrollEnd")),vu=l_,l_=n),dp<0){for(pi=t;pi-- >0;)ft[pi]&&ft[pi].update(0,r);dp=1}else for(pi=0;pi<t;pi++)ft[pi]&&ft[pi].update(0,r);pt.isUpdating=!1}Iu=0},x_=[UM,BM,b_,M_,rr+Cu,rr+Tu,rr+Eu,rr+Au,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],pp=x_.concat([$o,Jo,"boxSizing","max"+Cl,"max"+w_,"position",rr,_n,_n+Eu,_n+Tu,_n+Cu,_n+Au]),HI=function(e,t,n){El(n);var r=e._gsap;if(r.spacerIsNative)El(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},u_=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=x_.length,o=t.style,a=e.style,l;s--;)l=x_[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[b_]=a[M_]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[$o]=_p(e,$n)+Tn,o[Jo]=_p(e,gn)+Tn,o[_n]=a[rr]=a[BM]=a[UM]="0",El(r),a[$o]=a["max"+Cl]=n[$o],a[Jo]=a["max"+w_]=n[Jo],a[_n]=n[_n],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},WI=/([A-Z])/g,El=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,o;for((e.t._gsap||Ge.core.getCache(e.t)).uncache=1;r<n;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(WI,"-$1").toLowerCase())}},lp=function(e){for(var t=pp.length,n=e.style,r=[],s=0;s<t;s++)r.push(pp[s],n[pp[s]]);return r.t=e,r},XI=function(e,t,n){for(var r=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},mp={left:0,top:0},bM=function(e,t,n,r,s,o,a,l,c,u,f,h,d,p){ei(e)&&(e=e(l)),Wi(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?hp("0"+e.substr(3),n):0));var g=d?d.time():0,m,_,v;if(d&&d.seek(0),isNaN(e)||(e=+e),Mu(e))d&&(e=Ge.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,h,e)),a&&fp(a,n,r,!0);else{ei(t)&&(t=t(l));var y=(e||"0").split(" "),S,b,w,x;v=fi(t,l)||Ct,S=bs(v)||{},(!S||!S.left&&!S.top)&&sr(v).display==="none"&&(x=v.style.display,v.style.display="block",S=bs(v),x?v.style.display=x:v.style.removeProperty("display")),b=hp(y[0],S[r.d]),w=hp(y[1]||"0",n),e=S[r.p]-c[r.p]-u+b+s-w,a&&fp(a,w,r,n-w<20||a._isStart&&w>20),n-=n-w}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var M=e+n,E=o._isStart;m="scroll"+r.d2,fp(o,M,r,E&&M>20||!E&&(f?Math.max(Ct[m],Xi[m]):o.parentNode[m])<=M+1),f&&(c=bs(a),f&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+Tn))}return d&&v&&(m=bs(v),d.seek(h),_=bs(v),d._caScrollDist=m[r.p]-_[r.p],e=e/d._caScrollDist*h),d&&d.seek(g),d?e:Math.round(e)},qI=/(webkit|moz|length|cssText|inset)/i,wM=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===Ct){e._stOrig=s.cssText,a=sr(e);for(o in a)!+o&&!qI.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=e._stOrig;Ge.core.getCache(e).uncache=1,t.appendChild(e)}},XM=function(e,t,n){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},cp=function(e,t,n){var r={};r[t.p]="+="+n,Ge.set(e,r)},TM=function(e,t){var n=Ss(e,t),r="_scroll"+t.p2,s=function o(a,l,c,u,f){var h=o.tween,d=l.onComplete,p={};c=c||n();var g=XM(n,c,function(){h.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,h&&h.kill(),l[r]=a,l.inherit=!1,l.modifiers=p,p[r]=function(){return g(c+u*h.ratio+f*h.ratio*h.ratio)},l.onUpdate=function(){ut.cache++,o.tween&&ws()},l.onComplete=function(){o.tween=0,d&&d.call(h)},h=o.tween=Ge.to(e,l),h};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Rn(e,"wheel",n.wheelHandler),pt.isTouch&&Rn(e,"touchmove",n.wheelHandler),s},pt=(function(){function i(t,n){wl||i.register(Ge)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),p_(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!yu){this.update=this.refresh=this.kill=Qr;return}n=xM(Wi(n)||Mu(n)||n.nodeType?{trigger:n}:n,op);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,h=s.trigger,d=s.pin,p=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,y=s.once,S=s.snap,b=s.pinReparent,w=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,E=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?$n:gn,I=!f&&f!==0,L=fi(n.scroller||dt),D=Ge.core.getCache(L),U=ea(L),B=("pinType"in n?n.pinType:Ms(L,"pinType")||U&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],k=I&&n.toggleActions.split(" "),G="markers"in n?n.markers:op.markers,N=U?0:parseFloat(sr(L)["border"+A.p2+Cl])||0,P=this,re=n.onRefreshInit&&function(){return n.onRefreshInit(P)},ge=FI(L,U,A),Te=UI(L,U),j=0,ue=0,J=0,ie=Ss(L,A),Q,ae,He,fe,De,Ce,le,we,Le,Z,Be,Ye,ke,Ve,it,Ze,z,Ue,$e,Je,xe,ct,We,Se,R,T,O,$,W,oe,de,X,ee,ve,Re,F,se,_e,Me;if(P._startClamp=P._endClamp=!1,P._dir=A,m*=45,P.scroller=L,P.scroll=x?x.time.bind(x):ie,fe=ie(),lo&&ie.rec==null&&(ie.rec=fe),P.vars=n,r=r||n.animation,"refreshPriority"in n&&(RM=1,n.refreshPriority===-9999&&(Ru=P)),D.tweenScroll=D.tweenScroll||{top:TM(L,gn),left:TM(L,$n)},P.tweenTo=Q=D.tweenScroll[A.p],P.scrubDuration=function(me){ee=Mu(me)&&me,ee?X?X.duration(me):X=Ge.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ee,paused:!0,onComplete:function(){return _&&_(P)}}):(X&&X.progress(1).kill(),X=0)},r&&(r.vars.lazy=!1,r._initted&&!P.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),P.animation=r.pause(),r.scrollTrigger=P,P.scrubDuration(f),oe=0,l||(l=r.vars.id)),S&&((!Zo(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in Ct.style&&Ge.set(U?[Ct,Xi]:L,{scrollBehavior:"auto"}),ut.forEach(function(me){return ei(me)&&me.target===(U?Pt.scrollingElement||Xi:L)&&(me.smooth=!1)}),He=ei(S.snapTo)?S.snapTo:S.snapTo==="labels"?zI(r):S.snapTo==="labelsDirectional"?kI(r):S.directional!==!1?function(me,ye){return T_(S.snapTo)(me,Qn()-ue<500?0:ye.direction)}:Ge.utils.snap(S.snapTo),ve=S.duration||{min:.1,max:2},ve=Zo(ve)?wu(ve.min,ve.max):wu(ve,ve),Re=Ge.delayedCall(S.delay||ee/2||.1,function(){var me=ie(),ye=Qn()-ue<500,he=Q.tween;if((ye||Math.abs(P.getVelocity())<10)&&!he&&!vp&&j!==me){var Ee=(me-Ce)/Ve,ht=r&&!I?r.totalProgress():Ee,rt=ye?0:(ht-de)/(Qn()-vu)*1e3||0,Gt=Ge.utils.clamp(-Ee,1-Ee,Ml(rt/2)*rt/.185),dn=Ee+(S.inertia===!1?0:Gt),Ht,Dt,Tt=S,xn=Tt.onStart,Lt=Tt.onInterrupt,Un=Tt.onComplete;if(Ht=He(dn,P),Mu(Ht)||(Ht=dn),Dt=Math.max(0,Math.round(Ce+Ht*Ve)),me<=le&&me>=Ce&&Dt!==me){if(he&&!he._initted&&he.data<=Ml(Dt-me))return;S.inertia===!1&&(Gt=Ht-Ee),Q(Dt,{duration:ve(Ml(Math.max(Ml(dn-ht),Ml(Ht-ht))*.185/rt/.05||0)),ease:S.ease||"power3",data:Ml(Dt-me),onInterrupt:function(){return Re.restart(!0)&&Lt&&Sl(P,Lt)},onComplete:function(){P.update(),j=ie(),r&&!I&&(X?X.resetTo("totalProgress",Ht,r._tTime/r._tDur):r.progress(Ht)),oe=de=r&&!I?r.totalProgress():P.progress,v&&v(P),Un&&Sl(P,Un)}},me,Gt*Ve,Dt-me-Gt*Ve),xn&&Sl(P,xn,Q.tween)}}else P.isActive&&j!==me&&Re.restart(!0)}).pause()),l&&(g_[l]=P),h=P.trigger=fi(h||d!==!0&&d),Me=h&&h._gsap&&h._gsap.stRevert,Me&&(Me=Me(P)),d=d===!0?h:fi(d),Wi(a)&&(a={targets:h,className:a}),d&&(p===!1||p===rr||(p=!p&&d.parentNode&&d.parentNode.style&&sr(d.parentNode).display==="flex"?!1:_n),P.pin=d,ae=Ge.core.getCache(d),ae.spacer?it=ae.pinState:(w&&(w=fi(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),ae.spacerIsNative=!!w,w&&(ae.spacerState=lp(w))),ae.spacer=Ue=w||Pt.createElement("div"),Ue.classList.add("pin-spacer"),l&&Ue.classList.add("pin-spacer-"+l),ae.pinState=it=lp(d)),n.force3D!==!1&&Ge.set(d,{force3D:!0}),P.spacer=Ue=ae.spacer,W=sr(d),Se=W[p+A.os2],Je=Ge.getProperty(d),xe=Ge.quickSetter(d,A.a,Tn),u_(d,Ue,W),z=lp(d)),G){Ye=Zo(G)?xM(G,vM):vM,Z=ap("scroller-start",l,L,A,Ye,0),Be=ap("scroller-end",l,L,A,Ye,0,Z),$e=Z["offset"+A.op.d2];var Ae=fi(Ms(L,"content")||L);we=this.markerStart=ap("start",l,Ae,A,Ye,$e,0,x),Le=this.markerEnd=ap("end",l,Ae,A,Ye,$e,0,x),x&&(_e=Ge.quickSetter([we,Le],A.a,Tn)),!B&&!(Tr.length&&Ms(L,"fixedMarkers")===!0)&&(BI(U?Ct:L),Ge.set([Z,Be],{force3D:!0}),T=Ge.quickSetter(Z,A.a,Tn),$=Ge.quickSetter(Be,A.a,Tn))}if(x){var pe=x.vars.onUpdate,be=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){P.update(0,0,1),pe&&pe.apply(x,be||[])})}if(P.previous=function(){return ft[ft.indexOf(P)-1]},P.next=function(){return ft[ft.indexOf(P)+1]},P.revert=function(me,ye){if(!ye)return P.kill(!0);var he=me!==!1||!P.enabled,Ee=Jn;he!==P.isReverted&&(he&&(F=Math.max(ie(),P.scroll.rec||0),J=P.progress,se=r&&r.progress()),we&&[we,Le,Z,Be].forEach(function(ht){return ht.style.display=he?"none":"block"}),he&&(Jn=P,P.update(he)),d&&(!b||!P.isActive)&&(he?HI(d,Ue,it):u_(d,Ue,sr(d),R)),he||P.update(he),Jn=Ee,P.isReverted=he)},P.refresh=function(me,ye,he,Ee){if(!((Jn||!P.enabled)&&!ye)){if(d&&me&&or){Rn(i,"scrollEnd",kM);return}!mi&&re&&re(P),Jn=P,Q.tween&&!he&&(Q.tween.kill(),Q.tween=0),X&&X.pause(),g&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(K){return K.vars.immediateRender&&K.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var ht=ge(),rt=Te(),Gt=x?x.duration():es(L,A),dn=Ve<=.01||!Ve,Ht=0,Dt=Ee||0,Tt=Zo(he)?he.end:n.end,xn=n.endTrigger||h,Lt=Zo(he)?he.start:n.start||(n.start===0||!h?0:d?"0 0":"0 100%"),Un=P.pinnedContainer=n.pinnedContainer&&fi(n.pinnedContainer,P),Ei=h&&Math.max(0,ft.indexOf(P))||0,Qt=Ei,pn,vn,Ci,Ma,yn,en,Ki,ec,uh,Ds,C,H,ne;for(G&&Zo(he)&&(H=Ge.getProperty(Z,A.p),ne=Ge.getProperty(Be,A.p));Qt-- >0;)en=ft[Qt],en.end||en.refresh(0,1)||(Jn=P),Ki=en.pin,Ki&&(Ki===h||Ki===d||Ki===Un)&&!en.isReverted&&(Ds||(Ds=[]),Ds.unshift(en),en.revert(!0,!0)),en!==ft[Qt]&&(Ei--,Qt--);for(ei(Lt)&&(Lt=Lt(P)),Lt=pM(Lt,"start",P),Ce=bM(Lt,h,ht,A,ie(),we,Z,P,rt,N,B,Gt,x,P._startClamp&&"_startClamp")||(d?-.001:0),ei(Tt)&&(Tt=Tt(P)),Wi(Tt)&&!Tt.indexOf("+=")&&(~Tt.indexOf(" ")?Tt=(Wi(Lt)?Lt.split(" ")[0]:"")+Tt:(Ht=hp(Tt.substr(2),ht),Tt=Wi(Lt)?Lt:(x?Ge.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ce):Ce)+Ht,xn=h)),Tt=pM(Tt,"end",P),le=Math.max(Ce,bM(Tt||(xn?"100% 0":Gt),xn,ht,A,ie()+Ht,Le,Be,P,rt,N,B,Gt,x,P._endClamp&&"_endClamp"))||-.001,Ht=0,Qt=Ei;Qt--;)en=ft[Qt]||{},Ki=en.pin,Ki&&en.start-en._pinPush<=Ce&&!x&&en.end>0&&(pn=en.end-(P._startClamp?Math.max(0,en.start):en.start),(Ki===h&&en.start-en._pinPush<Ce||Ki===Un)&&isNaN(Lt)&&(Ht+=pn*(1-en.progress)),Ki===d&&(Dt+=pn));if(Ce+=Ht,le+=Ht,P._startClamp&&(P._startClamp+=Ht),P._endClamp&&!mi&&(P._endClamp=le||-.001,le=Math.min(le,es(L,A))),Ve=le-Ce||(Ce-=.01)&&.001,dn&&(J=Ge.utils.clamp(0,1,Ge.utils.normalize(Ce,le,F))),P._pinPush=Dt,we&&Ht&&(pn={},pn[A.a]="+="+Ht,Un&&(pn[A.p]="-="+ie()),Ge.set([we,Le],pn)),d&&!(m_&&P.end>=es(L,A)))pn=sr(d),Ma=A===gn,Ci=ie(),ct=parseFloat(Je(A.a))+Dt,!Gt&&le>1&&(C=(U?Pt.scrollingElement||Xi:L).style,C={style:C,value:C["overflow"+A.a.toUpperCase()]},U&&sr(Ct)["overflow"+A.a.toUpperCase()]!=="scroll"&&(C.style["overflow"+A.a.toUpperCase()]="scroll")),u_(d,Ue,pn),z=lp(d),vn=bs(d,!0),ec=B&&Ss(L,Ma?$n:gn)(),p?(R=[p+A.os2,Ve+Dt+Tn],R.t=Ue,Qt=p===_n?_p(d,A)+Ve+Dt:0,Qt&&(R.push(A.d,Qt+Tn),Ue.style.flexBasis!=="auto"&&(Ue.style.flexBasis=Qt+Tn)),El(R),Un&&ft.forEach(function(K){K.pin===Un&&K.vars.pinSpacing!==!1&&(K._subPinOffset=!0)}),B&&ie(F)):(Qt=_p(d,A),Qt&&Ue.style.flexBasis!=="auto"&&(Ue.style.flexBasis=Qt+Tn)),B&&(yn={top:vn.top+(Ma?Ci-Ce:ec)+Tn,left:vn.left+(Ma?ec:Ci-Ce)+Tn,boxSizing:"border-box",position:"fixed"},yn[$o]=yn["max"+Cl]=Math.ceil(vn.width)+Tn,yn[Jo]=yn["max"+w_]=Math.ceil(vn.height)+Tn,yn[rr]=yn[rr+Eu]=yn[rr+Tu]=yn[rr+Cu]=yn[rr+Au]="0",yn[_n]=pn[_n],yn[_n+Eu]=pn[_n+Eu],yn[_n+Tu]=pn[_n+Tu],yn[_n+Cu]=pn[_n+Cu],yn[_n+Au]=pn[_n+Au],Ze=XI(it,yn,b),mi&&ie(0)),r?(uh=r._initted,o_(1),r.render(r.duration(),!0,!0),We=Je(A.a)-ct+Ve+Dt,O=Math.abs(Ve-We)>1,B&&O&&Ze.splice(Ze.length-2,2),r.render(0,!0,!0),uh||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),o_(0)):We=Ve,C&&(C.value?C.style["overflow"+A.a.toUpperCase()]=C.value:C.style.removeProperty("overflow-"+A.a));else if(h&&ie()&&!x)for(vn=h.parentNode;vn&&vn!==Ct;)vn._pinOffset&&(Ce-=vn._pinOffset,le-=vn._pinOffset),vn=vn.parentNode;Ds&&Ds.forEach(function(K){return K.revert(!1,!0)}),P.start=Ce,P.end=le,fe=De=mi?F:ie(),!x&&!mi&&!lo&&(fe<F&&ie(F),P.scroll.rec=0),P.revert(!1,!0),ue=Qn(),Re&&(j=-1,Re.restart(!0)),Jn=0,r&&I&&(r._initted||se)&&r.progress()!==se&&r.progress(se||0,!0).render(r.time(),!0,!0),(dn||J!==P.progress||x||g||r&&!r._initted)&&(r&&!I&&(r._initted||J||r.vars.immediateRender!==!1)&&r.totalProgress(x&&Ce<-.001&&!J?Ge.utils.normalize(Ce,le,0):J,!0),P.progress=dn||(fe-Ce)/Ve===J?0:J),d&&p&&(Ue._pinOffset=Math.round(P.progress*We)),X&&X.invalidate(),isNaN(H)||(H-=Ge.getProperty(Z,A.p),ne-=Ge.getProperty(Be,A.p),cp(Z,A,H),cp(we,A,H-(Ee||0)),cp(Be,A,ne),cp(Le,A,ne-(Ee||0))),dn&&!mi&&P.update(),u&&!mi&&!ke&&(ke=!0,u(P),ke=!1)}},P.getVelocity=function(){return(ie()-De)/(Qn()-vu)*1e3||0},P.endAnimation=function(){xu(P.callbackAnimation),r&&(X?X.progress(1):r.paused()?I||xu(r,P.direction<0,1):xu(r,r.reversed()))},P.labelToScroll=function(me){return r&&r.labels&&(Ce||P.refresh()||Ce)+r.labels[me]/r.duration()*Ve||0},P.getTrailing=function(me){var ye=ft.indexOf(P),he=P.direction>0?ft.slice(0,ye).reverse():ft.slice(ye+1);return(Wi(me)?he.filter(function(Ee){return Ee.vars.preventOverlaps===me}):he).filter(function(Ee){return P.direction>0?Ee.end<=Ce:Ee.start>=le})},P.update=function(me,ye,he){if(!(x&&!he&&!me)){var Ee=mi===!0?F:P.scroll(),ht=me?0:(Ee-Ce)/Ve,rt=ht<0?0:ht>1?1:ht||0,Gt=P.progress,dn,Ht,Dt,Tt,xn,Lt,Un,Ei;if(ye&&(De=fe,fe=x?ie():Ee,S&&(de=oe,oe=r&&!I?r.totalProgress():rt)),m&&d&&!Jn&&!np&&or&&(!rt&&Ce<Ee+(Ee-De)/(Qn()-vu)*m?rt=1e-4:rt===1&&le>Ee+(Ee-De)/(Qn()-vu)*m&&(rt=.9999)),rt!==Gt&&P.enabled){if(dn=P.isActive=!!rt&&rt<1,Ht=!!Gt&&Gt<1,Lt=dn!==Ht,xn=Lt||!!rt!=!!Gt,P.direction=rt>Gt?1:-1,P.progress=rt,xn&&!Jn&&(Dt=rt&&!Gt?0:rt===1?1:Gt===1?2:3,I&&(Tt=!Lt&&k[Dt+1]!=="none"&&k[Dt+1]||k[Dt],Ei=r&&(Tt==="complete"||Tt==="reset"||Tt in r))),E&&(Lt||Ei)&&(Ei||f||!r)&&(ei(E)?E(P):P.getTrailing(E).forEach(function(Ci){return Ci.endAnimation()})),I||(X&&!Jn&&!np?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",rt,r._tTime/r._tDur):(X.vars.totalProgress=rt,X.invalidate().restart())):r&&r.totalProgress(rt,!!(Jn&&(ue||me)))),d){if(me&&p&&(Ue.style[p+A.os2]=Se),!B)xe(Su(ct+We*rt));else if(xn){if(Un=!me&&rt>Gt&&le+1>Ee&&Ee+1>=es(L,A),b)if(!me&&(dn||Un)){var Qt=bs(d,!0),pn=Ee-Ce;wM(d,Ct,Qt.top+(A===gn?pn:0)+Tn,Qt.left+(A===gn?0:pn)+Tn)}else wM(d,Ue);El(dn||Un?Ze:z),O&&rt<1&&dn||xe(ct+(rt===1&&!Un?We:0))}}S&&!Q.tween&&!Jn&&!np&&Re.restart(!0),a&&(Lt||y&&rt&&(rt<1||!a_))&&Pu(a.targets).forEach(function(Ci){return Ci.classList[dn||y?"add":"remove"](a.className)}),o&&!I&&!me&&o(P),xn&&!Jn?(I&&(Ei&&(Tt==="complete"?r.pause().totalProgress(1):Tt==="reset"?r.restart(!0).pause():Tt==="restart"?r.restart(!0):r[Tt]()),o&&o(P)),(Lt||!a_)&&(c&&Lt&&Sl(P,c),q[Dt]&&Sl(P,q[Dt]),y&&(rt===1?P.kill(!1,1):q[Dt]=0),Lt||(Dt=rt===1?1:3,q[Dt]&&Sl(P,q[Dt]))),M&&!dn&&Math.abs(P.getVelocity())>(Mu(M)?M:2500)&&(xu(P.callbackAnimation),X?X.progress(1):xu(r,Tt==="reverse"?1:!rt,1))):I&&o&&!Jn&&o(P)}if($){var vn=x?Ee/x.duration()*(x._caScrollDist||0):Ee;T(vn+(Z._isFlipped?1:0)),$(vn)}_e&&_e(-Ee/x.duration()*(x._caScrollDist||0))}},P.enable=function(me,ye){P.enabled||(P.enabled=!0,Rn(L,"resize",bu),U||Rn(L,"scroll",bl),re&&Rn(i,"refreshInit",re),me!==!1&&(P.progress=J=0,fe=De=j=ie()),ye!==!1&&P.refresh())},P.getTween=function(me){return me&&Q?Q.tween:X},P.setPositions=function(me,ye,he,Ee){if(x){var ht=x.scrollTrigger,rt=x.duration(),Gt=ht.end-ht.start;me=ht.start+Gt*me/rt,ye=ht.start+Gt*ye/rt}P.refresh(!1,!1,{start:mM(me,he&&!!P._startClamp),end:mM(ye,he&&!!P._endClamp)},Ee),P.update()},P.adjustPinSpacing=function(me){if(R&&me){var ye=R.indexOf(A.d)+1;R[ye]=parseFloat(R[ye])+me+Tn,R[1]=parseFloat(R[1])+me+Tn,El(R)}},P.disable=function(me,ye){if(me!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,ye||X&&X.pause(),F=0,ae&&(ae.uncache=1),re&&Cn(i,"refreshInit",re),Re&&(Re.pause(),Q.tween&&Q.tween.kill()&&(Q.tween=0)),!U)){for(var he=ft.length;he--;)if(ft[he].scroller===L&&ft[he]!==P)return;Cn(L,"resize",bu),U||Cn(L,"scroll",bl)}},P.kill=function(me,ye){P.disable(me,ye),X&&!ye&&X.kill(),l&&delete g_[l];var he=ft.indexOf(P);he>=0&&ft.splice(he,1),he===pi&&dp>0&&pi--,he=0,ft.forEach(function(Ee){return Ee.scroller===P.scroller&&(he=1)}),he||mi||lo||(P.scroll.rec=0),r&&(r.scrollTrigger=null,me&&r.revert({kill:!1}),ye||r.kill()),we&&[we,Le,Z,Be].forEach(function(Ee){return Ee.parentNode&&Ee.parentNode.removeChild(Ee)}),Ru===P&&(Ru=0),d&&(ae&&(ae.uncache=1),he=0,ft.forEach(function(Ee){return Ee.pin===d&&he++}),he||(ae.spacer=0)),n.onKill&&n.onKill(P)},ft.push(P),P.enable(!1,!1),Me&&Me(P),r&&r.add&&!Ve){var ce=P.update;P.update=function(){P.update=ce,ut.cache++,Ce||le||P.refresh()},Ge.delayedCall(.01,P.update),Ve=.01,Ce=le=0}else P.refresh();d&&GI()},i.register=function(n){return wl||(Ge=n||NM(),LM()&&window.document&&i.enable(),wl=yu),wl},i.defaults=function(n){if(n)for(var r in n)op[r]=n[r];return op},i.disable=function(n,r){yu=0,ft.forEach(function(o){return o[r?"kill":"disable"](n)}),Cn(dt,"wheel",bl),Cn(Pt,"scroll",bl),clearInterval(tp),Cn(Pt,"touchcancel",Qr),Cn(Ct,"touchstart",Qr),rp(Cn,Pt,"pointerdown,touchstart,mousedown",gM),rp(Cn,Pt,"pointerup,touchend,mouseup",_M),gp.kill(),ip(Cn);for(var s=0;s<ut.length;s+=3)sp(Cn,ut[s],ut[s+1]),sp(Cn,ut[s],ut[s+2])},i.enable=function(){if(dt=window,Pt=document,Xi=Pt.documentElement,Ct=Pt.body,Ge){if(Pu=Ge.utils.toArray,wu=Ge.utils.clamp,p_=Ge.core.context||Qr,o_=Ge.core.suppressOverwrites||Qr,y_=dt.history.scrollRestoration||"auto",__=dt.pageYOffset||0,Ge.core.globals("ScrollTrigger",i),Ct){yu=1,Al=document.createElement("div"),Al.style.height="100vh",Al.style.position="absolute",WM(),OI(),ln.register(Ge),i.isTouch=ln.isTouch,ao=ln.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),d_=ln.isTouch===1,Rn(dt,"wheel",bl),v_=[dt,Pt,Xi,Ct],Ge.matchMedia?(i.matchMedia=function(u){var f=Ge.matchMedia(),h;for(h in u)f.add(h,u[h]);return f},Ge.addEventListener("matchMediaInit",function(){GM(),A_()}),Ge.addEventListener("matchMediaRevert",function(){return VM()}),Ge.addEventListener("matchMedia",function(){Ko(0,1),na("matchMedia")}),Ge.matchMedia().add("(orientation: portrait)",function(){return c_(),c_})):console.warn("Requires GSAP 3.11.0 or later"),c_(),Rn(Pt,"scroll",bl);var n=Ct.hasAttribute("style"),r=Ct.style,s=r.borderTopStyle,o=Ge.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=bs(Ct),gn.m=Math.round(a.top+gn.sc())||0,$n.m=Math.round(a.left+$n.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(Ct.setAttribute("style",""),Ct.removeAttribute("style")),tp=setInterval(yM,250),Ge.delayedCall(.5,function(){return np=0}),Rn(Pt,"touchcancel",Qr),Rn(Ct,"touchstart",Qr),rp(Rn,Pt,"pointerdown,touchstart,mousedown",gM),rp(Rn,Pt,"pointerup,touchend,mouseup",_M),f_=Ge.utils.checkPrefix("transform"),pp.push(f_),wl=Qn(),gp=Ge.delayedCall(.2,Ko).pause(),Tl=[Pt,"visibilitychange",function(){var u=dt.innerWidth,f=dt.innerHeight;Pt.hidden?(fM=u,dM=f):(fM!==u||dM!==f)&&bu()},Pt,"DOMContentLoaded",Ko,dt,"load",Ko,dt,"resize",bu],ip(Rn),ft.forEach(function(u){return u.enable(0,1)}),l=0;l<ut.length;l+=3)sp(Cn,ut[l],ut[l+1]),sp(Cn,ut[l],ut[l+2])}else if(Pt){var c=function u(){i.enable(),Pt.removeEventListener("DOMContentLoaded",u)};Pt.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(a_=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(tp)||(tp=r)&&setInterval(yM,r),"ignoreMobileResize"in n&&(d_=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ip(Cn)||ip(Rn,n.autoRefreshEvents||"none"),PM=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=fi(n),o=ut.indexOf(s),a=ea(s);~o&&ut.splice(o,a?6:2),r&&(a?Tr.unshift(dt,r,Ct,r,Xi,r):Tr.unshift(s,r))},i.clearMatchMedia=function(n){ft.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(Wi(n)?fi(n):n).getBoundingClientRect(),a=o[s?$o:Jo]*r||0;return s?o.right-a>0&&o.left+a<dt.innerWidth:o.bottom-a>0&&o.top+a<dt.innerHeight},i.positionInViewport=function(n,r,s){Wi(n)&&(n=fi(n));var o=n.getBoundingClientRect(),a=o[s?$o:Jo],l=r==null?a/2:r in xp?xp[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/dt.innerWidth:(o.top+l)/dt.innerHeight},i.killAll=function(n){if(ft.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=ta.killAll||[];ta={},r.forEach(function(s){return s()})}},i})();pt.version="3.15.1";pt.saveStyles=function(i){return i?Pu(i).forEach(function(e){if(e&&e.style){var t=Hi.indexOf(e);t>=0&&Hi.splice(t,5),Hi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ge.core.getCache(e),p_())}}):Hi};pt.revert=function(i,e){return A_(!i,e)};pt.create=function(i,e){return new pt(i,e)};pt.refresh=function(i){return i?bu(!0):(wl||pt.register())&&Ko(!0)};pt.update=function(i){return++ut.cache&&ws(i===!0?2:0)};pt.clearScrollMemory=HM;pt.maxScroll=function(i,e){return es(i,e?$n:gn)};pt.getScrollFunc=function(i,e){return Ss(fi(i),e?$n:gn)};pt.getById=function(i){return g_[i]};pt.getAll=function(){return ft.filter(function(i){return i.vars.id!=="ScrollSmoother"})};pt.isScrolling=function(){return!!or};pt.snapDirectional=T_;pt.addEventListener=function(i,e){var t=ta[i]||(ta[i]=[]);~t.indexOf(e)||t.push(e)};pt.removeEventListener=function(i,e){var t=ta[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};pt.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],h=[],d=Ge.delayedCall(r,function(){u(f,h),f=[],h=[]}).pause();return function(p){f.length||d.restart(!0),f.push(p.trigger),h.push(p),s<=f.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&ei(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return ei(s)&&(s=s(),Rn(pt,"refresh",function(){return s=e.batchMax()})),Pu(i).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(pt.create(c))}),t};var AM=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},h_=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(ln.isTouch?" pinch-zoom":""):"none",e===Xi&&i(Ct,t)},up={auto:1,scroll:1},YI=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ge.core.getCache(s),a=Qn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ct&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(up[(l=sr(s)).overflowY]||up[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!ea(s)&&(up[(l=sr(s)).overflowY]||up[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},qM=function(e,t,n,r){return ln.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&YI,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Rn(Pt,ln.eventTypes[0],CM,!1,!0)},onDisable:function(){return Cn(Pt,ln.eventTypes[0],CM,!0)}})},jI=/(input|label|select|textarea)/i,EM,CM=function(e){var t=jI.test(e.target.tagName);(t||EM)&&(e._gsapAllow=!0,EM=t)},ZI=function(e){Zo(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=fi(e.target)||Xi,u=Ge.core.globals().ScrollSmoother,f=u&&u.get(),h=ao&&(e.content&&fi(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),d=Ss(c,gn),p=Ss(c,$n),g=1,m=(ln.isTouch&&dt.visualViewport?dt.visualViewport.scale*dt.visualViewport.width:dt.outerWidth)/dt.innerWidth,_=0,v=ei(r)?function(){return r(a)}:function(){return r||2.8},y,S,b=qM(c,e.type,!0,s),w=function(){return S=!1},x=Qr,M=Qr,E=function(){l=es(c,gn),M=wu(ao?1:0,l),n&&(x=wu(0,es(c,$n))),y=Qo},A=function(){h._gsap.y=Su(parseFloat(h._gsap.y)+d.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},I=function(){if(S){requestAnimationFrame(w);var G=Su(a.deltaY/2),N=M(d.v-G);if(h&&N!==d.v+d.offset){d.offset=N-d.v;var P=Su((parseFloat(h&&h._gsap.y)||0)-d.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",h._gsap.y=P+"px",d.cacheID=ut.cache,ws()}return!0}d.offset&&A(),S=!0},L,D,U,B,q=function(){E(),L.isActive()&&L.vars.scrollY>l&&(d()>l?L.progress(1)&&d(l):L.resetTo("scrollY",l))};return h&&Ge.set(h,{y:"+=0"}),e.ignoreCheck=function(k){return ao&&k.type==="touchmove"&&I(k)||g>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},e.onPress=function(){S=!1;var k=g;g=Su((dt.visualViewport&&dt.visualViewport.scale||1)/m),L.pause(),k!==g&&h_(c,g>1.01?!0:n?!1:"x"),D=p(),U=d(),E(),y=Qo},e.onRelease=e.onGestureStart=function(k,G){if(d.offset&&A(),!G)B.restart(!0);else{ut.cache++;var N=v(),P,re;n&&(P=p(),re=P+N*.05*-k.velocityX/.227,N*=AM(p,P,re,es(c,$n)),L.vars.scrollX=x(re)),P=d(),re=P+N*.05*-k.velocityY/.227,N*=AM(d,P,re,es(c,gn)),L.vars.scrollY=M(re),L.invalidate().duration(N).play(.01),(ao&&L.vars.scrollY>=l||P>=l-1)&&Ge.to({},{onUpdate:q,duration:N})}o&&o(k)},e.onWheel=function(){L._ts&&L.pause(),Qn()-_>1e3&&(y=0,_=Qn())},e.onChange=function(k,G,N,P,re){if(Qo!==y&&E(),G&&n&&p(x(P[2]===G?D+(k.startX-k.x):p()+G-P[1])),N){d.offset&&A();var ge=re[2]===N,Te=ge?U+k.startY-k.y:d()+N-re[1],j=M(Te);ge&&Te!==j&&(U+=j-Te),d(j)}(N||G)&&ws()},e.onEnable=function(){h_(c,n?!1:"x"),pt.addEventListener("refresh",q),Rn(dt,"resize",q),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=p.smooth=!1),b.enable()},e.onDisable=function(){h_(c,!0),Cn(dt,"resize",q),pt.removeEventListener("refresh",q),b.kill()},e.lockAxis=e.lockAxis!==!1,a=new ln(e),a.iOS=ao,ao&&!d()&&d(1),ao&&Ge.ticker.add(Qr),B=a._dc,L=Ge.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:XM(d,d(),function(){return L.pause()})},onUpdate:ws,onComplete:B.vars.onComplete}),a};pt.sort=function(i){if(ei(i))return ft.sort(i);var e=dt.pageYOffset||0;return pt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+dt.innerHeight}),ft.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};pt.observe=function(i){return new ln(i)};pt.normalizeScroll=function(i){if(typeof i>"u")return di;if(i===!0&&di)return di.enable();if(i===!1){di&&di.kill(),di=i;return}var e=i instanceof ln?i:ZI(i);return di&&di.target===e.target&&di.kill(),ea(e.target)&&(di=e),e};pt.core={_getVelocityProp:ep,_inputObserver:qM,_scrollers:ut,_proxies:Tr,bridge:{ss:function(){or||na("scrollStart"),or=Qn()},ref:function(){return Jn}}};NM()&&Ge.registerPlugin(pt);var yp=class{constructor(e){this.stop=()=>{for(let n of this.animations)n.stop()};let t=new Set;for(let n of e)n&&t.add(n.grouped||n);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(n=>n.attachTimeline(e));return()=>{t.forEach((n,r)=>{n&&n(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return YM(this.animations,"duration")}get iterationDuration(){return YM(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function YM(i,e){let t=0;for(let n=0;n<i.length;n++){let r=i[n][e];r!==null&&r>t&&(t=r)}return t}var Rl=class extends yp{then(e,t){return this.finished.finally(e).then(()=>{})}};function E_(i,e){i.indexOf(e)===-1&&i.push(e)}function Ts(i,e){let t=i.indexOf(e);t>-1&&i.splice(t,1)}var qi=(i,e,t)=>t>e?e:t<i?i:t;var On={};var Du=i=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(i);var ia=i=>typeof i=="object"&&i!==null;var Lu=i=>/^0[^.\s]+$/u.test(i);function C_(i){let e;return()=>(e===void 0&&(e=i()),e)}var As=i=>i;var Nu=(...i)=>i.reduce((e,t)=>n=>t(e(n)));var ra=(i,e,t)=>{let n=e-i;return n?(t-i)/n:1};var Pl=class{constructor(){this.subscriptions=[]}add(e){return E_(this.subscriptions,e),()=>this.remove(e)}remove(e){Ts(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,t,n);else for(let s=0;s<r;s++){let o=this.subscriptions[s];o&&o(e,t,n)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var fn=i=>i*1e3,Yi=i=>i/1e3;var Ou=(i,e)=>e?i*(1e3/e):0;var jM=(i,e,t)=>{let n=e-i;return((t-i)%n+n)%n+i};var R_=(i,e,t)=>i*(3*(1-i)*((1-i)*e+i*t)+i*i);function co(i,e,t,n){return i===e&&t===n?As:r=>{let s=0,o=1,a=r;for(let l=0;;l++){a>=s&&a<=o||(a=(s+o)/2);let c=R_(a,i,t)-r;if(c*c<1e-28||l===40)break;c>0?o=a:s=a,a-=c*1e-7/(R_(a+1e-7,i,t)-r-c)}return R_(a,e,n)}}var Sp=i=>e=>e<=.5?i(2*e)/2:(2-i(2*(1-e)))/2;var sa=i=>e=>1-i(1-e);var P_=co(.33,1.53,.69,.99),Fu=sa(P_),ZM=Sp(Fu);var KM=i=>i>=1?1:(i*=2)<1?.5*Fu(i):.5*(2-Math.pow(2,-10*(i-1)));var Mp=i=>1-Math.sin(Math.acos(i)),$M=sa(Mp),JM=Sp(Mp);var I_=co(.42,0,1,1),D_=co(0,0,.58,1),Il=co(.42,0,.58,1);var Es=i=>Array.isArray(i)&&typeof i[0]!="number";function Uu(i,e){return Es(i)?i[jM(0,i.length,e)]:i}var oa=i=>Array.isArray(i)&&typeof i[0]=="number";var KI={linear:As,easeIn:I_,easeInOut:Il,easeOut:D_,circIn:Mp,circInOut:JM,circOut:$M,backIn:Fu,backInOut:ZM,backOut:P_,anticipate:KM},$I=i=>typeof i=="string",Cs=i=>{if(oa(i)){typeof process<"u";let[e,t,n,r]=i;return co(e,t,n,r)}else if($I(i))return typeof process<"u",KI[i];return i};var Fn={delta:0,timestamp:0,isProcessing:!1};var bp;function JI(){bp=void 0}var bt={now:()=>(bp===void 0&&bt.set(Fn.isProcessing||On.useManualTiming?Fn.timestamp:performance.now()),bp),set:i=>{bp=i,queueMicrotask(JI)}};var QI=5;function eD(i,e,t){let n=Math.max(e-QI,0);return Ou(t-i(n),e-n)}function QM(i,e,t=0){return e<=0?t:i.velocity?i.velocity(e):eD(n=>i.next(n).value,e,i.next(e).value)}var aa=i=>i.startsWith("--");function la(i,e,t){aa(e)?i.style.setProperty(e,t):i.style[e]=t}var eb=(i,e,t)=>i.animate(e,t),tb=(i,e,t)=>new Animation(new KeyframeEffect(i,e,t));function Dl(i,{repeat:e,repeatType:t="loop"},n,r=1){let s,o,a=0;for(let u=0;u<i.length;u++){let f=i[u];f!==null&&(a++||(s=f),o=f)}let c=r<0||e&&t!=="loop"&&e%2===1?0:a-1;return!c||n===void 0?c?o:s:n}var ca=(i,e,t=10)=>{let n="",r=Math.max(Math.round(e/t),2);for(let s=0;s<r;s++)n+=Math.round(i(s/(r-1))*1e4)/1e4+", ";return`linear(${n.substring(0,n.length-2)})`};function Ll(i,e=50,t=2e4,n){let r=0,s=i.next(r);for(n?.push(s.value);!s.done&&r<t;)r+=e,s=i.next(r),n?.push(s.value);return r>=t?1/0:r}function ua(i,e=100,t){let{keyframes:n,velocity:r}=i,s=n&&n[n.length-1]-n[0],o=t({...i,velocity:r&&s?r*e/s:r,keyframes:[0,e]}),a=Math.min(Ll(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:Yi(a)}}var nb=100,ib=10,tD=1,nD=800,ob=.3,iD=.3,rD=.01,sD=2,oD=.005,aD=.5,lD=.01,cD=10,rb=.05,ab=i=>i<0?1/Math.max(1+i,rb):Math.max(1-i,rb);function lb(i,e){if(!(i>1))return 1;let t=Math.sqrt(i*i-1),n=i-t,r=i+t,s=2*t*Math.exp(-e)*(1+e);return cb(o=>r*Math.exp(-n*o)-n*Math.exp(-r*o)-s,o=>Math.exp(-r*o)-Math.exp(-n*o),e)/e}function F_(i,e){return i*Math.sqrt(1-e*e)}var uD=12;function cb(i,e,t){let n=t;for(let r=1;r<uD;r++)n=n-i(n)/e(n);return n}var N_=.001;function hD({duration:i=nD,bounce:e=ob}){let t,n,r=ab(e);i=qi(lD,cD,Yi(i)),r<1?(t=c=>{let u=c*r,f=u*i,h=F_(c,r),d=Math.exp(-f);return N_-u/h*d},n=c=>{let f=c*r*i,h=r*r*c*c*i,d=Math.exp(-f),p=F_(c*c,r);return(-t(c)+N_>0?-1:1)*-h*d/p}):(t=c=>{let u=Math.exp(-c*i),f=c*i+1;return-N_+u*f},n=c=>{let u=Math.exp(-c*i),f=-c*(i*i);return u*f});let s=5/i,o=cb(t,n,s),a=o*lb(r,o*i),l=a*a;return{stiffness:l,damping:r*2*Math.sqrt(l),duration:fn(i)}}var U_=(i,e)=>(e?i>=0:i>0)&&i<1/0;function O_(i,e){if(U_(i,e))return i}function ub(i){let e=O_(i.stiffness),t=O_(i.damping,!0),n=O_(i.mass),r={...i,stiffness:e??nb,damping:t??ib,mass:n??tD,isResolvedFromDuration:!1,isTimeDefined:(e??t??n)===void 0&&(i.duration!==void 0||i.bounce!==void 0)};if(r.isTimeDefined){if(i.visualDuration){let s=ab(i.bounce||0),o=2*Math.PI/(i.visualDuration*1.2)*lb(s,2*Math.PI/1.2);r.stiffness=o*o,r.damping=2*s*Math.sqrt(r.stiffness)}else Object.assign(r,hD(r)),r.isResolvedFromDuration=!0;(!U_(r.stiffness)||!U_(r.damping,!0))&&(r.stiffness=nb,r.damping=ib)}return r}function sb(i=iD,e=ob){let t=typeof i!="object"?{visualDuration:i,keyframes:[0,1],bounce:e}:i,n=t.keyframes[0],r=t.keyframes[t.keyframes.length-1],s={done:!1,value:n},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:u,isTimeDefined:f}=ub(t),h=x=>u?0:-Yi(x),d=a/(2*Math.sqrt(o*l)),p=Yi(Math.sqrt(o/l)),g=d*p,m={target:r,delta:r-n,velocity:h(t.velocity)||0,restSpeed:0,restDelta:0},_=()=>{let x=Math.abs(m.delta)<5;m.restSpeed=t.restSpeed||(x?rD:sD),m.restDelta=t.restDelta||(x?oD:aD)};_();let v,y,S;if(d<1){let x=F_(p,d),M={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};S=()=>{M.A=(m.velocity+g*m.delta)/x,M.sinC=g*M.A+m.delta*x,M.cosC=g*m.delta-M.A*x};let E=A=>{A!==M.t&&(M.t=A,M.env=Math.exp(-g*A),M.sin=Math.sin(x*A),M.cos=Math.cos(x*A))};v=A=>(E(A),m.target-M.env*(M.A*M.sin+m.delta*M.cos)),y=A=>(E(A),M.env*(M.sinC*M.sin+M.cosC*M.cos))}else if(d===1){let x={C:0};S=()=>{x.C=m.velocity+p*m.delta},v=M=>m.target-Math.exp(-p*M)*(m.delta+x.C*M),y=M=>Math.exp(-p*M)*(p*x.C*M-m.velocity)}else{let x=p*Math.sqrt(d*d-1),M=g-x,E=g+x,A=x<1||f?1/0:300/x,I=(D,U)=>Math.exp(U>A?(g-D)*A-g*U:-D*U),L={S:0,F:0};S=()=>{let D=(m.velocity+g*m.delta)/x;L.S=(m.delta+D)/2,L.F=(m.delta-D)/2},v=D=>m.target-L.S*I(M,D)-L.F*I(E,D),y=D=>M*L.S*I(M,D)+E*L.F*I(E,D)}S();let b=u&&c||null,w={calculatedDuration:b,retarget:(x,M)=>{m.target=x[x.length-1],m.delta=m.target-x[0],m.velocity=h(M),t.restSpeed&&t.restDelta||_(),w.calculatedDuration=b,s.done=!1,S()},velocity:x=>fn(y(x)),next:x=>{let M=v(x);if(u)s.done=x>=c;else{let E=fn(y(x));s.done=Math.abs(E)<=m.restSpeed&&Math.abs(m.target-M)<=m.restDelta}return s.value=s.done?m.target:M,s},toString:()=>{let x=Math.min(Ll(w),2e4),M=ca(E=>w.next(x*E).value,x,30);return x+"ms "+M}};return w}var ar=Object.assign(sb,{applyToOptions:i=>{let e=ua(i,100,sb);return i.ease=e.ease,i.duration=fn(e.duration),i.type="keyframes",i}});function ha({keyframes:i,velocity:e=0,power:t=.8,timeConstant:n=325,bounceDamping:r=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:u}){let f=i[0],h={done:!1,value:f},d=x=>x<a||x>l,p=x=>a===void 0?l:l===void 0||Math.abs(a-x)<Math.abs(l-x)?a:l,g=t*e,m=f+g,_=o?o(m):m;_!==m&&(g=_-f);let v=x=>-g*Math.exp(-x/n),y=x=>{let M=v(x);h.done=Math.abs(M)<=c,h.value=h.done?_:x?_+M:f},S,b,w=x=>{d(h.value)&&(S=x,b=ar({keyframes:[h.value,p(h.value)],velocity:-v(x)/n*1e3,damping:r,stiffness:s,restDelta:c,restSpeed:u}))};return w(0),{calculatedDuration:null,next:x=>{let M=!1;return!b&&S===void 0&&(M=!0,y(x),w(x)),S!==void 0&&x>=S?b.next(x-S):(!M&&y(x),h)}}}var wp=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function hb(i){let e=new Set,t=new Set,n=!1,r=!1,s,o=new Set,a;function l(u){o.has(u)&&(t.add(u),i());try{(s=u)(a)}catch(f){queueMicrotask(()=>{throw f})}}let c={schedule:(u,f=!1,h=!1)=>{let d=h&&n,p=d?e:t;return f&&o.add(u),d&&u!==s&&p.delete(u),p.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,n){r=!0;return}n=!0;let f=e;e=t,t=f,e.forEach(l),e.clear(),s=void 0,n=!1,r&&(r=!1,c.process(u))}};return c}var fD=40;function fb(i,e,t={delta:0,timestamp:0,isProcessing:!1}){let n=!1,r=!0,s=()=>n=!0,o={},a={};for(let y of wp){let S=o[y]=hb(s);a[y]=(b,w=!1,x=!1)=>(n||_(),S.schedule(b,w,x))}let{setup:l,read:c,resolveKeyframes:u,preUpdate:f,update:h,preRender:d,render:p,postRender:g}=o,m=()=>{let y=On.useManualTiming,S=y?t.timestamp:performance.now();n=!1,y||(t.delta=r?1e3/60:Math.max(Math.min(S-t.timestamp,fD),1)),t.timestamp=S,t.isProcessing=!0,l.process(t),c.process(t),u.process(t),f.process(t),h.process(t),d.process(t),p.process(t),g.process(t),t.isProcessing=!1,n&&e&&(r=!1,i(m))},_=()=>{n=!0,r=!0,t.isProcessing||i(m)};return{schedule:a,cancel:y=>{for(let S=0;S<wp.length;S++)o[wp[S]].cancel(y)},state:t,steps:o}}var db=fb(typeof requestAnimationFrame<"u"?requestAnimationFrame:As,!0,Fn),Vt=db.schedule,ts=db.cancel;var pb=i=>{let e=({timestamp:t})=>i(t);return{start:(t=!0)=>Vt.update(e,t),stop:()=>ts(e),now:()=>Fn.isProcessing?Fn.timestamp:bt.now()}};var ns=i=>Math.round(i*1e5)/1e5;var dD=i=>e=>typeof e=="string"&&e.startsWith(i);var pD=dD("var(--"),Nl=i=>pD(i)?mD.test(i.split("/*")[0].trim()):!1,mD=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Tp(i){return typeof i!="string"?!1:i.split("/*")[0].includes("var(--")}var B_=i=>typeof i=="number",Ap={test:B_,parse:parseFloat,transform:i=>i},Rs={test:B_,parse:parseFloat,transform:i=>qi(0,1,i)},Bu={test:B_,parse:parseFloat,transform:i=>i,default:1};var Ep=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var mb=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var Ol=(i,e)=>t=>!!(typeof t=="string"&&mb.test(t)&&t.startsWith(i)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),Cp=(i,e,t)=>n=>{if(typeof n!="string")return n;let[r,s,o,a]=n.match(Ep);return{[i]:parseFloat(r),[e]:parseFloat(s),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var z_={test:i=>typeof i=="number",parse:parseFloat,transform:i=>Math.round(qi(0,255,i))},k_=({red:i,green:e,blue:t,alpha:n=1})=>"rgba("+z_.transform(i)+", "+z_.transform(e)+", "+z_.transform(t)+", "+ns(Rs.transform(n))+")",uo={test:Ol("rgb","red"),parse:Cp("red","green","blue"),transform:k_};var Rp=(i,e,t)=>{let n=i.substring(1+e*t,1+(e+1)*t);return t>1?n:n+n};function gD(i){let e=i.length>5?2:1,t=Rp(i,3,e);return{red:parseInt(Rp(i,0,e),16),green:parseInt(Rp(i,1,e),16),blue:parseInt(Rp(i,2,e),16),alpha:t?parseInt(t,16)/255:1}}var zu={test:Ol("#"),parse:gD,transform:k_};var ku=i=>({test:e=>typeof e=="string"&&e.endsWith(i)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${i}`}),Ar=ku("deg"),ho=ku("%"),ze=ku("px"),gb=ku("vh"),_b=ku("vw"),V_={...ho,parse:i=>ho.parse(i)/100,transform:i=>ho.transform(i*100)};var fo={test:Ol("hsl","hue"),parse:Cp("hue","saturation","lightness"),transform:({hue:i,saturation:e,lightness:t,alpha:n=1})=>"hsla("+Math.round(i)+", "+ho.transform(ns(e))+", "+ho.transform(ns(t))+", "+ns(Rs.transform(n))+")"};var Er={test:i=>uo.test(i)||zu.test(i)||fo.test(i),parse:i=>uo.test(i)?uo.parse(i):fo.test(i)?fo.parse(i):zu.parse(i),transform:i=>typeof i=="string"?i:i.hasOwnProperty("red")?uo.transform(i):fo.transform(i),getAnimatableNone:i=>{let e=Er.parse(i);return e.alpha=0,Er.transform(e)}};var _D=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,xD=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function vD(i){return isNaN(i)&&typeof i=="string"&&G_(i)}var vb="number",yb="color",yD="var",SD="var(",xb="${}",MD=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function G_(i){let e=i.toString();return _D.test(e)||xD.test(e)}function Fl(i){let e=i.toString(),t=[],n={color:[],number:[],var:[]},r=[],s=0,a=e.replace(MD,l=>(Er.test(l)?(n.color.push(s),r.push(yb),t.push(Er.parse(l))):l.startsWith(SD)?(n.var.push(s),r.push(yD),t.push(l)):(n.number.push(s),r.push(vb),t.push(parseFloat(l))),++s,xb)).split(xb);return{values:t,split:a,indexes:n,types:r}}function bD(i){return Fl(i).values}function Pp({split:i,types:e}){let t=i.length;return n=>{let r="";for(let s=0;s<t;s++)if(r+=i[s],n[s]!==void 0){let o=e[s];o===vb?r+=ns(n[s]):o===yb?r+=Er.transform(n[s]):r+=n[s]}return r}}function wD(i){return Pp(Fl(i))}var TD=(i,e)=>typeof i=="number"?e?.trim().endsWith("/")?i:0:Er.test(i)?Er.getAnimatableNone(i):i;function AD(i){let e=Fl(i);return Pp(e)(e.values.map((n,r)=>TD(n,e.split[r])))}var ji={test:vD,parse:bD,createTransformer:wD,getAnimatableNone:AD};function H_(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*(2/3-t)*6:i}function Sb({hue:i,saturation:e,lightness:t,alpha:n}){i/=360,e/=100,t/=100;let r=0,s=0,o=0;if(!e)r=s=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,l=2*t-a;r=H_(l,a,i+1/3),s=H_(l,a,i),o=H_(l,a,i-1/3)}return{red:Math.round(r*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:n}}function Ul(i,e){return t=>t>0?e:i}var Cr=(i,e,t)=>i+(e-i)*t,W_=(i,e)=>t=>Cr(i,e,t);var X_=(i,e,t)=>{let n=i*i,r=t*(e*e-n)+n;return r<0?0:Math.sqrt(r)},ED=[zu,uo,fo],CD=i=>ED.find(e=>e.test(i));function Mb(i){let e=CD(i);if(!e)return!1;let t=e.parse(i);return e===fo&&(t=Sb(t)),t}var q_=(i,e)=>{let t=Mb(i),n=Mb(e);if(!t||!n)return Ul(i,e);let r={...t};return s=>(r.red=X_(t.red,n.red,s),r.green=X_(t.green,n.green,s),r.blue=X_(t.blue,n.blue,s),r.alpha=Cr(t.alpha,n.alpha,s),uo.transform(r))};var Ip=new Set(["none","hidden"]);function bb(i,e){return Ip.has(i)?t=>t<=0?i:e:t=>t>=1?e:i}function Dp(i){return typeof i=="number"?W_:typeof i=="string"?Nl(i)?Ul:Er.test(i)?q_:ID:Array.isArray(i)?wb:typeof i=="object"?Er.test(i)?q_:RD:Ul}function wb(i,e){let t=[...i],n=t.length,r=i.map((s,o)=>Dp(s)(s,e[o]));return s=>{for(let o=0;o<n;o++)t[o]=r[o](s);return t}}function RD(i,e){let t={...i,...e},n={};for(let r in t)i[r]!==void 0&&e[r]!==void 0&&(n[r]=Dp(i[r])(i[r],e[r]));return r=>{for(let s in n)t[s]=n[s](r);return t}}function PD(i,e){let t=[],n={color:0,var:0,number:0};for(let r=0;r<e.values.length;r++){let s=e.types[r],o=i.indexes[s][n[s]],a=i.values[o]??0;t[r]=a,n[s]++}return t}var ID=(i,e)=>{let t=Fl(i),n=Fl(e);return t.indexes.var.length===n.indexes.var.length&&t.indexes.color.length===n.indexes.color.length&&t.indexes.number.length>=n.indexes.number.length?Ip.has(i)&&!n.values.length||Ip.has(e)&&!t.values.length?bb(i,e):Nu(wb(PD(t,n),n.values),Pp(n)):Ul(i,e)};var Tb=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function DD(i,e){let t=Tb.exec(i);if(!t)return;let n=Tb.exec(e);if(!n||t[2]!==n[2])return;let r=t[2],s=parseFloat(t[1]),o=parseFloat(n[1]);return a=>ns(Cr(s,o,a))+r}function Bl(i,e,t){if(typeof i=="number"&&typeof e=="number"&&typeof t=="number")return Cr(i,e,t);if(typeof i=="string"&&typeof e=="string"){let r=DD(i,e);if(r)return r}return Dp(i)(i,e)}function LD(i,e,t){let n=[],r=On.mix||Bl,s=i.length-1;for(let o=0;o<s;o++){let a=t?.(i[o],i[o+1])||r(i[o],i[o+1]);if(e){let l=Array.isArray(e)?e[o]||As:e;a=Nu(l,a)}n.push(a)}return n}function Ab(i,e,{clamp:t=!0,ease:n,mixer:r}={}){let s=i.length;if(s===1)return()=>e[0];if(s===2&&e[0]===e[1])return()=>e[1];let o=i[0]===i[1];i[0]>i[s-1]&&(i=[...i].reverse(),e=[...e].reverse());let a=LD(e,n,r),l=a.length,c=u=>{if(o&&u<i[0])return e[0];let f=0;if(l>1)for(;f<i.length-2&&!(u<i[f+1]);f++);let h=ra(i[f],i[f+1],u);return a[f](h)};return t?u=>c(qi(i[0],i[s-1],u)):c}function fa(i){let e=[0],t=i.length-1;for(let n=1;n<=t;n++)e.push(n/t);return e}function Eb(i,e){return i.map(t=>t*e)}function ND(i,e){return i.map(()=>e||Il).splice(0,i.length-1)}function lr(i){return OD(i,Bl,Ab)}function OD({duration:i=300,keyframes:e,times:t,ease:n="easeInOut",mixer:r},s,o){let a=typeof e[0]=="number"?void 0:r,l=Es(n)?n.map(Cs):Cs(n)||Il,c={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let p=1;p<e.length;p++)if(e[p]!==e[p-1]){if(u>=0){u=-2;break}u=p-1}}let f=t&&t.length===e.length?t:fa(e);if(u>=0||!o){let p=f[u]*i,g=f[u+1]*i,m=e[u],_=e[u+1],v=Array.isArray(l)?l[u]:l,y=(On.mix||s)(m,_),S=e.length-2;return{calculatedDuration:i,next:b=>(c.value=u&&b<p?y(0):u<S&&(b>=g||!i)?typeof _=="number"?_:y(1):y(v(b>=g||!i?1:b<=p?0:(b-p)/(g-p))),c.done=b>=i,c)}}let h=Eb(f,i),d=o(h,e,{ease:Array.isArray(l)?l:ND(e,l),mixer:a});return{calculatedDuration:i,next:p=>(c.value=d(p),c.done=p>=i,c)}}var FD={decay:ha,inertia:ha,spring:ar};function Lp(i,e){let{type:t}=i;typeof t=="string"&&(i.type=t==="tween"||t==="keyframes"?e:FD[t])}function da(i,e){let{options:t}=i;Lp(t,lr);let{type:n,repeat:r=0,repeatDelay:s=0,repeatType:o,velocity:a=0}=t,{keyframes:l}=t,c=n||lr;if(e&&c===lr&&o!=="mirror"){Cb(i,t.duration??300,r,s),i.generator=void 0,i.mixKeyframes=void 0;return}if(i.mixKeyframes=void 0,c!==lr&&typeof l[0]!="number"){let f=t.mixer?.(l[0],l[1])||Bl(l[0],l[1]);i.mixKeyframes=h=>f(h/100),l=[0,100]}let u=c(l===t.keyframes?t:{...t,keyframes:l});o==="mirror"&&(i.mirroredGenerator=c({...t,keyframes:[...l].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=Ll(u)),Cb(i,u.calculatedDuration,r,s),i.generator=u}function Cb(i,e,t,n){i.calculatedDuration=e,i.resolvedDuration=e+n,i.totalDuration=i.resolvedDuration*(t+1)-n}function Y_(i,e,t){let{generator:n,totalDuration:r,mixKeyframes:s,mirroredGenerator:o,resolvedDuration:a}=i,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f}=i.options;if(t){let g=i.delayState||(i.delayState={done:!1,value:void 0});return g.value=l[0],g}let h=e,d=n;if(c){let g=Math.min(e,r)/a,m=Math.floor(g),_=g%1;!_&&g>=1&&(_=1),_===1&&m--,m=Math.min(m,c+1),m%2&&(u==="reverse"?(_=1-_,f&&(_-=f/a)):u==="mirror"&&(d=o)),h=qi(0,1,_)*a}let p=d.next(h);return s&&(p.value=s(p.value)),p}var UD=40,Np=(i,e)=>e-i>UD&&!On.useManualTiming?e:i;function BD(i,e){return{kind:i,animation:e,timestamp:bt.now(),frameTimestamp:Fn.timestamp,frameIsProcessing:Fn.isProcessing}}function Rb(i,e,t){let n=globalThis.__MOTION_INSPECT__;if(n)try{n({...BD("animation-start",i),options:t?{...e,...t}:e})}catch{}}var pa=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}};var zl=new WeakMap,Op={};var Vu=new Set,zD=0,qu=(i,e)=>{e?Vu.add(i):Vu.delete(i),zD=Vu.size},kD=6,Gu=new Map,Ps=new Map,Pb=i=>i.size>=kD,Lb=()=>Pb(Ps)||Pb(Gu);var Up=new Set,ga=1e3/60,Hu=ga,Bp=0,zp=0,ma=0,Wu=0,Fp=0,Z_=0,Xu=0,j_,VD=()=>Wu=performance.now(),K_=4,Nb=()=>{let i=performance.now();if(!ma||i-Wu>500)return Xu=0;Z_+=Math.max(i-Xu-K_-1,0),Xu=i,setTimeout(Nb,K_)},kp={computer:2e3,touch:100,max:500},Ib,Ob=()=>typeof matchMedia<"u"&&(Ib||(Ib=matchMedia("(pointer:coarse)"))).matches,$_=i=>Math.max(Ps.size,Gu.size)>i,Fb=()=>$_(Ob()?kp.touch:kp.computer),Db=i=>Hu>ga*i&&Bp>($_(kp.max)&&Ob()?$_(kp.max*2)?1/0:ga:Math.max(ga,zp)/4),Gp=!1,Vp=0,J_=0,Q_=30,GD=i=>i.schedule(!0),ex=i=>{Gp=i,Vp=12,J_=0,i?(Up.forEach(GD),Up.clear()):Vu.forEach(Ub)},HD=()=>{let{timestamp:i}=Fn;if(ma&&i-ma<500&&(Hu+=(Math.min(i-ma,100)-Hu)*.1,Bp+=(Math.max(Z_-Fp,0)-Bp)*.1,zp+=(Fp-zp)*.1,ga=Math.max(4,Math.min(ga,Hu))),ma=i,Z_=0,Fp=(Wu=performance.now())-i,!j_&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;j_=e.port2,e.port1.onmessage=()=>{Fp+=performance.now()-Wu,requestAnimationFrame(VD)}}Xu||(Xu=Wu,setTimeout(Nb,K_)),j_?.postMessage(0),!(Vp&&--Vp)&&(Gp?Db(1.1)?J_=0:++J_>=Q_&&(Q_*=2,ex(!1)):Db(1.25)?ex(!0):Vu.forEach(Ub))},Yu=i=>!!(Op.mark=tx)&&Lb()&&!Gp&&Fb()&&!!Up.add(i),Ub=i=>i.isScrolling||Yu(i)&&i.demote(!0),kl=i=>Up.delete(i),Bb=()=>{Gu=Ps,Ps=new Map,Gu.forEach((i,e)=>i?.animation?.state==="running"&&Ps.set(e,i)),Lb()&&Fb()?HD():(ex(!0),Gp=!1,Vp=ma=Bp=zp=0,Hu=ga=1e3/60,Q_=30),Gu.size?Vt.postRender(Bb):ma=0},tx=(i,e)=>{if(Ps.has(i)){e&&Ps.set(i,e);return}Ps.size||Vt.postRender(Bb),Ps.set(i,e)};var ju=class extends pa{constructor(e,t,n,r,s){super(),this.parent=e,this.options=t,this.value=n,this.plan=r,this.onDone=s,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>WD(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),da(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&kb(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??Xb(this.parent,this,XD(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,n){this.generator||da(this);let{options:r,totalDuration:s}=this;return e-=r.delay||0,!n&&e>=s&&r.type!==ha?Dl(r.keyframes,r,t?void 0:r.finalKeyframe):Y_(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(Yb(e,this),this.generator||da(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let n=Gb(this,...t);n.playbackRate=e.playbackSpeed,Zu(e,n)}catch{}}sync(){Hb(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(bt.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===ha?this.sampleAt(bt.now()):ix(this)),nx(this))}};function kb(i){rx(i.parent,bt.now());let e=i.group=i.composition.join(i);e.isJS||e.schedule(!1)}function nx(i){let{parent:e,group:t}=i;i.isDone||e.numDone++,i.isDone=!0,i.notifyFinished(),i.onDone(),i.pooled&&kl(i),i.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(i),(i.native||t)&&jb(e)}function ix(i){let{options:e}=i;return Dl(e.keyframes,e,e.finalKeyframe,i.parent.playbackSpeed)}function WD(i){i.isStopped||(i.parent.state==="idle"||i.options.onStop?.(),i.isStopped=!0,i.resolver?.cancel(),Zb(i),YD(i.parent,i))}var Wp={},Vl=class extends pa{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,n,r){let s=new ju(this,e,t,n,r);return this.tracks.push(s),this.numPending++,s}onTrackReady(e,t=e){Rb(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:n,totalDuration:r,options:s}=e;n>this.calculatedDuration&&(this.calculatedDuration=n);let o=r+(s.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){sx(this),this.options.autoplay===!1?ox(this):Hl(this,!1,!0),po(this,e=>Zu(this,e))}pool(e,t,n){if(e.name==="transform"&&!n[0].pseudoElement&&(e.pooled=[t,n],Yu(e)))return e.init();e.resolver=void 0;let r=qD(e,n),s;r&&Rr?.[0]===this&&Rr[1]===t&&Rr[2]===r?(Rr[4][e.name]=e.options.keyframes,s=Rr[3],Hp.set(s,(Hp.get(s)||1)+1),s.effect.setKeyframes(Rr[4]),is(e.native=s,e)):(s=Gb(e,t,n),r&&s.effect.setKeyframes&&(Rr||queueMicrotask(()=>Rr=void 0),Rr=[this,t,r,s,Vb]));let{duration:o,iterations:a}=n[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),Zu(this,s)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;rx(this,e);let{playbackSpeed:t,holdTime:n,totalDuration:r,tracks:s}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-r/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,l=n===null,c=this.state==="finished"&&l,u=this.state==="running"&&l,f=qb(this),h=this.numPending,d=0,p=!1;for(let g=0;g<s.length;g++){let m=s[g];if(m.isDone||m.isStopped||!m.isReady)continue;let{options:_}=m,v=_.delay||0,y=m.totalDuration,S=Xb(this,m,o,f)-(a?v:-v),b=a?S<0:S>y,w=c?y:Math.max(S,0);if(p||(p=!0,this.currentTime=w),m.native||!c&&!this.isCancelling&&m.isAccelerated()){h++,d++;continue}if(b&&!c&&m.value.get?.()===_.keyframes[0]&&!m.plan.transition.onUpdate&&!m.value.passiveEffect){h++;continue}m.generator||da(m);let x=Y_(m,w,b),{value:M}=x,E=!b&&(a?m.calculatedDuration<1/0?w>=y:x.done:w<=0),A=c||u&&E;A&&_.type!==ha&&(M=ix(m)),m.update(M),A?nx(m):h++}this.numOut&&(this.tracks=s.filter(g=>!g.isStopped),this.numOut=0),this.isOffloaded=h>0&&h===d,!h&&(u||c)&&this.finish()}finish(){Gl(this,"finished"),jb(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||Kb(this,e);this.isStopped=!0,ax(this),this.state!=="idle"&&(Gl(this),Xp(this,"onStop")),lx(this)}};function XD(i,e){return i.holdTime??Math.round((e-i.startTime)*i.playbackSpeed*1e4)/1e4}function Xp(i,e){for(let t of i.tracks)t.isStopped||t.options[e]?.()}var Rr,Vb,qD=({name:i,plan:e,options:{delay:t,times:n,keyframes:r}},[s,o])=>i!=="transform"&&i!=="opacity"||s.pseudoElement||o||n?"":[s.duration,s.easing,s.iterations,s.direction,t,r.length,e.base.allowFlatten]+"",Hp=new WeakMap;function Gb(i,e,[t,n]){let{name:r,keyframes:s,times:o,delay:a}=i.options,l=Vb={[r]:s};o&&(l.offset=o),n&&(l.easing=n);let c=eb(e,l,{...t,delay:a});return is(i.native=c,i),c}function Zu(i,e){if(i.isCancelled)return e.cancel();i.startTime!==null&&(i.state==="paused"?(e.pause(),e.currentTime=i.holdTime??0):(e.startTime=rx(i,bt.now()),i.holdTime===null||(e.currentTime=i.holdTime)))}function rx(i,e){return i.startTime===i.pendingStartTime&&(i.startTime=Np(i.startTime,e)),i.pendingStartTime=void 0,i.startTime}function po(i,e,t){for(let n of i.tracks){let{native:r}=n;r&&!n.isStopped&&(t||!n.isScrolling)&&e(r,n)}}function Hb(i,e){let t=bt.now(),{state:n,playbackSpeed:r}=i.parent,s=e(t);return i.value.setWithVelocity(n==="running"&&r?e(t-10):s,s,10),s}var Wb=(i,e)=>i.sampleTime(i.at(e),!1,!0);function Xb(i,{calculatedDuration:e,options:t},n,r=qb(i)){return r?n*(e+(t.delay||0))/r:n}function qb(i){return i.unfollow&&fn(i.iterationDuration)}function Yb(i,e){let t=e.native,n=e.options.pseudoElement;e.native=void 0,is(t,e,!1),Rr?.[3]===t&&(Rr=void 0);let r=(Hp.get(t)||1)-1,s=r>0;if(s&&Hp.set(t,r),s&&t.effect.setKeyframes(t.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&i.startTime!==null){let o=Hb(e,a=>Wb(e,a));n||$b(e,o)}n||s||t.cancel()}function jb(i){i.numDone<i.tracks.length-i.numOut||(i.startTime!==null&&(i.currentTime=i.playbackSpeed<0?0:i.totalDuration,Gl(i,"finished")),i.isInterrupted||i.notifyFinished())}function sx(i){let{driver:e=pb,startTime:t}=i.options;i.driver||(i.driver=e(r=>{i.tick(r),i.isOffloaded&&i.driver?.stop()})),Xp(i,"onPlay");let n=i.driver.now();i.state==="finished"?(i.updateFinished(),i.startTime=n+(i.playbackSpeed<0?i.calculatedDuration:0)):i.holdTime!==null?i.startTime=n-i.holdTime/(i.playbackSpeed||1):i.startTime||(i.startTime=t??(i.pendingStartTime=n)),i.holdTime=null,i.state="running",i.driver.start()}function ox(i){i.state="paused",i.updateTime(bt.now()),i.holdTime=i.currentTime}function Hl(i,e,t){for(let n of i.tracks){let{group:r}=n;!n.composition||!n.isReady||n.isStopped||n.isDone||n.scrollTimeline||(t?kb(n):r&&!r.isJS&&r.schedule(!1,e))}}function Zb(i){let{value:e}=i;e.animation===i&&(e.animation=void 0)}function ax(i){i.tracks.forEach(Zb)}function lx(i){for(let e of i.tracks)e.group?.release(e)}function Gl(i,e="idle"){i.state=e,i.driver?.stop(),i.driver=void 0,i.startTime=i.holdTime=null}function Kb(i,e){if(e.pooled&&kl(e),e.native)Yb(i,e);else if(e.isAccelerated())e.sync();else{let t=bt.now();e.isReady&&!e.isDone&&i.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(Wb(e,t)))}}function YD(i,e){Kb(i,e),e.group?.release(e),e.isReady||i.numPending--,e.isDone&&(e.isDone=!1,i.numDone--),i.isInterrupted=!0,i.numOut++,i.numOut===i.tracks.length&&Gl(i)}function jD(){let i=this.tracks;if(is(this),!i[0].options.pseudoElement){for(let e of i){let t=ix(e);e.update(t),$b(e,t)}this.cancel()}i.forEach(e=>e.isStopped||nx(e))}var $b=(i,e)=>{let t=i.value.owner.current;t&&la(t,i.name,e)};function is(i,e,t=!0){let n=i.tracks||[];for(let r of e?[e]:n)r.pooled&&qu(r,!!e&&t);n=e?n.filter(r=>r!==e).concat(t?e:[]):[],i.tracks=n.length?n:void 0,i.onfinish=n.length?jD:null}var Jb={};function qp(i,e){let t=C_(i);return()=>Jb[e]??t()}var Qb=qp(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var _a=i=>i*180/Math.PI,cx=i=>{let e=_a(Math.atan2(i[1],i[0]));return ux(e)},ZD={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:i=>(Math.abs(i[0])+Math.abs(i[3]))/2,rotate:cx,rotateZ:cx,skewX:i=>_a(Math.atan(i[1])),skewY:i=>_a(Math.atan(i[2])),skew:i=>(Math.abs(i[1])+Math.abs(i[2]))/2},ux=i=>(i=i%360,i<0&&(i+=360),i),ew=cx,tw=i=>Math.hypot(i[0],i[1]),nw=i=>Math.hypot(i[4],i[5]),KD={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:tw,scaleY:nw,scaleZ:i=>Math.hypot(i[8],i[9],i[10]),scale:i=>(tw(i)+nw(i))/2,rotateX:i=>ux(_a(Math.atan2(i[6],i[5]))),rotateY:i=>ux(_a(Math.atan2(-i[2],i[0]))),rotateZ:ew,rotate:ew,skewX:i=>_a(Math.atan(i[4])),skewY:i=>_a(Math.atan(i[1])),skew:i=>(Math.abs(i[1])+Math.abs(i[4]))/2};function Yp(i){return i.includes("scale")?1:0}function jp(i,e){if(!i||i==="none")return Yp(e);let t=i.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return Yp(e);let n=(t[1]?KD:ZD)[e],r=t[2].split(",").map(s=>parseFloat(s));return typeof n=="function"?n(r):r[n]}var hx=!1,fx,dx;function iw(i){hx=!0;try{i()}finally{hx=!1,fx=dx=void 0}}var rw=(i,e)=>((!hx||i!==fx)&&(fx=i,dx=getComputedStyle(i).transform||"none"),jp(dx,e));var $D=new Set(["brightness","contrast","saturate","opacity"]);function JD(i){let[e,t]=i.slice(0,-1).split("(");if(e==="drop-shadow")return i;let[n]=t.match(Ep)||[];if(!n)return i;let r=t.replace(n,""),s=$D.has(e)?1:0;return n!==t&&(s*=100),e+"("+s+r+")"}var QD=/\b([a-z-]*)\(.*?\)/gu,sw=Object.assign({},ji,{getAnimatableNone:i=>{let e=i.match(QD);return e?e.map(JD).join(" "):i}});var ow=Object.assign({},ji,{getAnimatableNone:i=>{let e=ji.parse(i);return ji.createTransformer(i)(e.map(n=>typeof n=="number"?0:typeof n=="object"?{...n,alpha:1}:n))}});var aw,lw,px;function Zp(i,e){return i===aw&&e===lw||(px=(i==="filter"||i==="WebkitFilter"?sw:i==="mask"||i==="WebkitMask"?ow:ji).getAnimatableNone(e),aw=i,lw=e),px}function Kp(i){for(let e=1;e<i.length;e++)i[e]??(i[e]=i[e-1])}var Zi=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],gi=new Set([...Zi,"pathRotation"]);var mx=i=>i===Ap||i===ze,eL=new Set(["x","y","z"]),tL=Zi.filter(i=>!eL.has(i));function fw(i){let e=[];return tL.forEach(t=>{let n=i.getValue(t);if(n!==void 0){let r=n.get(),s=Yp(t);if(r===s)return;e.push([t,r]),n.set(s)}}),e}var dw=new Set(["bottom","right"]);function cw(i,e,t,n,r,s){let o=parseFloat(i);if(!isNaN(o))return o;let{min:a,max:l}=e()[t],c=l-a;return s==="border-box"?c:c-parseFloat(n)-parseFloat(r)}var uw=({transform:i})=>jp(i,"x"),hw=({transform:i})=>jp(i,"y"),$p={width:({width:i,paddingLeft:e="0",paddingRight:t="0",boxSizing:n},r)=>cw(i,r,"x",e,t,n),height:({height:i,paddingTop:e="0",paddingBottom:t="0",boxSizing:n},r)=>cw(i,r,"y",e,t,n),top:({top:i})=>parseFloat(i),left:({left:i})=>parseFloat(i),bottom:({top:i},e)=>{let{y:t}=e();return parseFloat(i)+(t.max-t.min)},right:({left:i},e)=>{let{x:t}=e();return parseFloat(i)+(t.max-t.min)},x:uw,y:hw,translateX:uw,translateY:hw};var xa=new Set,gx=!1,_x=!1,xx=!1;function pw(){if(_x){let i=[],e=new Set,t=new Set;xa.forEach(r=>{r.needsMeasurement&&(i.push(r),e.add(r.element),dw.has(r.name)&&t.add(r.element))});let n=new Map;t.forEach(r=>{let s=fw(r);s.length&&(n.set(r,s),r.render())}),i.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();let s=n.get(r);s&&s.forEach(([o,a])=>{r.getValue(o)?.set(a)})}),i.forEach(r=>r.measureEndState()),i.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}_x=!1,gx=!1,xa.forEach(i=>i.complete(xx)),xa.clear()}function mw(){iw(()=>xa.forEach(i=>{i.readKeyframes(),i.needsMeasurement&&(_x=!0)}))}function Xl(){xx=!0,mw(),pw(),xx=!1}function nL(i,e,t){if(typeof i=="string"){if(Du(i)||Lu(i))return parseFloat(i);if(!ji.test(i)&&ji.test(t))return Zp(e,t)}return i??void 0}function iL(i,e,t,n){i.setCurrent(e),n&&t?.latestValues&&(t.latestValues[n]=e)}var Wl=class{constructor(e,t,n,r,s,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=s,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(xa.add(this),gx||(gx=!0,Vt.read(mw),Vt.resolveKeyframes(pw))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let s=r?.get(),o=e[e.length-1];if(s!==void 0)e[0]=s;else if(n&&t){let a=nL(n.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),r&&s===void 0){let a=e[0];e.some(l=>l!==null&&l!==a)?iL(r,a,n,t):r.set(a)}}Kp(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),xa.delete(this)}cancel(){this.state==="scheduled"&&(xa.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function rL(i,e){i.numPending&&Xl();let t=e.timeline&&Qb(),n=!1;for(let r of i.tracks){let{options:s}=r;if(r.isStopped)continue;t&&r.schedule();let{native:o}=r;r.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(s.type="keyframes",s.ease="linear",s.duration=r.plan.base.duration,r.isReady&&da(r))),o&&t&&(is(o),r.isScrolling=!0,o.timeline=e.timeline,e.onAttach?.(o)),r.composition&&(t&&r.canAccelerate?r.scrollTimeline=e:r.observe(),r.group?.schedule(!0)),!r.isScrolling&&!r.scrollTimeline&&(n=!0)}return n&&i.follow(e),()=>i.unfollow?.()}var vx=()=>{Wp.attach=rL};var mo=(i,e)=>e&&typeof i=="number"?e.transform(i):i;var yx={test:i=>typeof i=="number",parse:parseFloat,transform:Math.round};var Jp={rotate:Ar,pathRotation:Ar,rotateX:Ar,rotateY:Ar,rotateZ:Ar,scale:Bu,scaleX:Bu,scaleY:Bu,scaleZ:Bu,skew:Ar,skewX:Ar,skewY:Ar,distance:ze,translateX:ze,translateY:ze,translateZ:ze,x:ze,y:ze,z:ze,perspective:ze,transformPerspective:ze,opacity:Rs,originX:V_,originY:V_,originZ:ze};var rs=Object.assign({borderWidth:ze,borderTopWidth:ze,borderRightWidth:ze,borderBottomWidth:ze,borderLeftWidth:ze,borderRadius:ze,borderTopLeftRadius:ze,borderTopRightRadius:ze,borderBottomRightRadius:ze,borderBottomLeftRadius:ze,width:ze,maxWidth:ze,height:ze,maxHeight:ze,top:ze,right:ze,bottom:ze,left:ze,inset:ze,insetBlock:ze,insetBlockStart:ze,insetBlockEnd:ze,insetInline:ze,insetInlineStart:ze,insetInlineEnd:ze,padding:ze,paddingTop:ze,paddingRight:ze,paddingBottom:ze,paddingLeft:ze,paddingBlock:ze,paddingBlockStart:ze,paddingBlockEnd:ze,paddingInline:ze,paddingInlineStart:ze,paddingInlineEnd:ze,margin:ze,marginTop:ze,marginRight:ze,marginBottom:ze,marginLeft:ze,marginBlock:ze,marginBlockStart:ze,marginBlockEnd:ze,marginInline:ze,marginInlineStart:ze,marginInlineEnd:ze,fontSize:ze,backgroundPositionX:ze,backgroundPositionY:ze},Jp,{zIndex:yx,fillOpacity:Rs,strokeOpacity:Rs,numOctaves:yx});var sL={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},gw={},Qp=(i,e,t=mo(e,Jp[i]))=>(gw[i]||(gw[i]=(sL[i]||i)+"("))+t+")",Sx=(i,e)=>(typeof e=="number"?e:parseFloat(e))===(i.startsWith("scale")?1:0);function em(i,e,t,n=Zi){let r="";for(let o=0;o<n.length;o++){let a=n[o],l=i[a];if(l===void 0)continue;let c=t&&(e[a]=mo(l,rs[a]));Sx(a,l)||(r+=(r&&" ")+Qp(a,l,c||void 0))}let s=i.pathRotation;return s&&(r+=(r&&" ")+Qp("rotate",s)),t?t(e,r):r||"none"}var Is=([i,e,t,n])=>`cubic-bezier(${i}, ${e}, ${t}, ${n})`;var Ku={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Is([0,.65,.55,1]),circOut:Is([.55,0,1,.45]),backIn:Is([.31,.01,.66,-.59]),backOut:Is([.33,1.53,.69,.99])};var go=new Set(["opacity","clipPath","filter","transform"]);var oL=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,_w=i=>i.some(e=>typeof e=="string"&&oL.test(e));var xw=({mixer:i,keyframes:e})=>i&&typeof e[0]!="number"&&e.some((t,n)=>n&&i(e[n-1],t));var aL=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Mx=()=>!On.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function bx(i,e){let{onUpdate:t,transformTemplate:n}=i.motionValue.owner.getProps();return!t&&!i.hasOnUpdate&&(!e||!n)&&i.type!=="inertia"&&!xw(i)}function vw(i){let{motionValue:e,name:t,repeatDelay:n,repeatType:r,damping:s,keyframes:o}=i,a=!!(t&&go.has(t));if(!a&&!(t&&aL.has(t)))return!1;let l=e?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:Mx()&&(a||_w(o))&&!n&&r!=="mirror"&&s!==0&&bx(i,t==="transform")}var ql=qp(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Px={},Rx=50,wx=new Map,lL=(i,e,t)=>{i=Math.ceil(i);let n=wx.get(i);if(!n){let r=n=new Set;wx.set(i,n),setTimeout(()=>{wx.delete(i),r.forEach(s=>s())},i-e)}return n.add(t),()=>n.delete(t)},yw=16,cL=100,Sw=new WeakMap,uL=(i,e)=>{let t=Sw.get(i);return t?.[0]!==e&&Sw.set(i,t=[e,ca(i,e+1,1)]),t[1]},hL=(i,e)=>{if(oa(i))return Is(i);let t=typeof i=="string"&&Ku[i];return t&&t[0]!=="c"?t:uL(Cs(i),e)},Mw=(i,e)=>i-e,bw=i=>i.motionValue.owner,ww=i=>zl.get(i),Tx=({state:i})=>i==="idle"||i==="finished",Pr=i=>!i.scrollTimeline&&(i.parent.holdTime!==null||!i.speed),Ax=i=>i.startTime+((i.options.delay||0)+i.totalDuration)/i.speed,va=(i,e)=>{let t=i.getValue(e);return t?t.get():i.latestValues?.[e]},Ex=i=>{let e="";for(let t in i)e+=Qp(t,i[t])+" ";return e||"none"},fL={canAccelerate:dL,join:_L},Tw=(i,e,t)=>(i!=="pathRotation"&&gi.has(i)||t&&i!=="transform"&&go.has(i))&&e.owner?.current instanceof HTMLElement&&Mx()&&ql()?fL:void 0;function dL(i){let e=bw(i);return(va(e,"transform")||"none")==="none"&&!va(e,"pathRotation")&&!e.projection?.isProjecting()&&bx(i,!0)}function pL(i,e){let{startTime:t,calculatedDuration:n,resolvedDuration:r,totalDuration:s,options:o}=i,{speed:a}=i,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f,type:h,delay:d}=o,p=qi(2,Rx,Math.ceil(n/10)),{ease:g,times:m}=o,_=m||fa(l),v;if(!(r<1/0)||!a||u==="mirror"||e&&c||_.length!==l.length||_[0]||_[_.length-1]!==1||_.some((E,A)=>A&&E<=_[A-1]))return;if(h===lr)g??(g="easeInOut"),v=_.slice(1).map((E,A)=>hL(Es(g)?g[A]||"linear":g,p));else{let E=parseFloat(l[0]),A=parseFloat(l[1])-E;if(!(Math.abs(A)>0))return;_=[0,1],v=[ca(I=>(parseFloat(i.sampleTime(d+I*n,!0))-E)/A,p+1,1)]}let y=l,S=t+d/a,b=c?r:s,w=c+1,x=u==="reverse",M=()=>{_.unshift(0),y=[y[0],...y],v.unshift("linear")};if(e){if(d){let E=s/(d+s);_=_.map(A=>1-E+A*E),M()}S=b=0,w=a=1}else if(c&&f){let E=n/r,A=x?(1-E)/2:0;_=[..._.map(I=>A+I*E),1],y=[...y,y[y.length-1]],v.push("linear"),x&&(M(),S-=A*r/a),w-=1-E-A}return[S,b,w,c&&x?"alternate":"normal",a,_,y,v]}var Yl,mL=(i,e)=>i.length===e.length&&i.every((t,n)=>t===e[n]),$u,Cx=100,gL=i=>{$u||queueMicrotask(()=>{let e=$u;$u=void 0,e.forEach(t=>t())}),($u||($u=[])).push(i)};function _L(i){let e=bw(i.options),t=ww(e.current)||xL(e);return t.tracks.add(i),t}function xL(i){let e=i.current,t=new Set,n={},r=[],s=[],o=new Set,a=new Map,l,c=()=>Te(!0),u=J=>{clearTimeout(l),J===void 0||(l=setTimeout(c,J))},f,h,d,p=0,g=0,m=!1,_=!1,v,y=!1,S=!1,b=!1,w=!1,x=!1,M=-1/0,E=J=>{for(let ie of t)if(ie.name===J)return!0},A=()=>{let J={},ie;for(let Q of Zi){let ae=va(i,Q);ae!==void 0&&(ie=J[Q]=ae)}o.forEach(Q=>{let ae=va(i,Q);ae!==void 0&&la(e,Q,ae)}),ie!==void 0&&la(e,"transform",em(J,{}))},I=(J=!0)=>{J&&A(),clearTimeout(l),v?.(),f=void 0,h&&(h.onfinish=h.oncancel=null,h.cancel(),h=d=void 0,ue.isScrolling=!1,qu(ue,!1))},L=J=>{let ie={};n={},s=[];for(let Q of t){let{name:ae}=Q;ie[ae]=Q,gi.has(ae)||(s.push(ae),o.add(ae),Pr(Q)&&(n[ae]=Q.sampleAt(J)))}return r=Zi.filter(Q=>{let ae=ie[Q];if(ae&&!Pr(ae))return!0;let He=n[Q]=ae?ae.sampleAt(J):va(i,Q);return He!==void 0&&!Sx(Q,He)}),ie},D=()=>{let J=r.length?{transform:[]}:{};for(let ie of s)J[ie]=[];return J},U=(J,ie)=>{let Q=tb(e,J,ie);return Q.oncancel=()=>h===Q&&j(),h||qu(ue,!0),h=Q},B=(J,ie)=>{let Q={},ae,He=!1,fe=[],De=r.concat(s),Ce={};for(let Se of De){let R=J[Se];if(!R||Pr(R))continue;let T=pL(R,ie);if(!T)return;Q[Se]=T;let{curve:O}=R.options;O&&!(Ce[O]?.[1]>=T[1])&&(Ce[O]=T)}for(let Se in Q){let R=Q[Se],T=Ce[J[Se].options.curve];if(T&&(R[1]=T[1],R[7]=T[7]),ae){if(R[2]!==ae[2]||R[3]!==ae[3]||R[4]!==ae[4])return;He||(He=Math.abs(R[0]-ae[0])>1||Math.abs(R[1]-ae[1])>1)}ae||(ae=R)}if(!ae)return null;let{0:le,1:we,2:Le,3:Z,4:Be}=ae,Ye=Object.values(Q);if(He){if(Le!==1||!(Be>0))return;le=Math.min(...Ye.map(R=>R[0])),we=Math.max(...Ye.map(([R,T])=>(R-le)*Be+T));let Se=le;for(let[R,T]of[...Ye].sort((O,$)=>O[0]-$[0])){if(R>Se+1)return;Se=Math.max(Se,R+T/Be)}for(let R of Ye){let T=(R[0]-le)*Be;R[5]=R[5].map(O=>(T+O*R[1])/we)}}for(let Se of Ye)for(let R of Se[5])fe.includes(R)||fe.push(R);if(fe.sort(Mw),Ye.every(Se=>Se[5].length===fe.length)){let Se=[],R=D(),T=!0;for(let O=0;O<fe.length;O++){let $={},W;for(let oe of De){let de=Q[oe],X=de?de[6][O]:n[oe];de&&X!==de[6][O+1]&&(W&&W!==de[7][O]&&(T=!1),W=de[7][O]),R[oe]?R[oe].push(X):$[oe]=X}R.transform?.push(Ex($)),O<fe.length-1&&Se.push(W||"linear")}if(T)return[le,we,Le,Z,Be,fe,R,Se]}let ke=Le===1&&!ie,Ve=Se=>le+Se*we/Be,it=(Se,R)=>{let T=Se.length-1,O=Se.indexOf(R);return O>=0||R>Se[T]?O>=0?O:T:Se.findIndex($=>$>R)-1},Ze=(Se,R)=>R>=0&&R<Se.length-1&&Se[R]!==Se[R+1],z=fe.slice(1).map((Se,R)=>{let T="linear",O,$=!0;for(let W in Q){let{5:oe,6:de,7:X}=Q[W],ee=it(oe,fe[R]);if(!Ze(de,ee))continue;let ve=X[ee];((oe[ee]!==fe[R]||oe[ee+1]!==Se)&&(ie||ve!=="linear")||O&&O!==ve)&&($=!1),T=O=ve}if($)return T}),Ue=0;if(z.forEach((Se,R)=>Se===void 0&&(Ue+=fe[R+1]-fe[R])),Ue&&!ke)return;let $e=Math.max(2*yw*Be/we,2*Ue/Rx),Je=[],xe=[],ct=D(),We=(Se,R,T)=>{let O={};for(let $ of De){let W=n[$];if(Q[$]){let{5:oe,6:de}=Q[$],X=it(oe,fe[R]);if(W=de[Math.max(X,0)],Ze(de,X)&&(T||oe[X]!==Se)){let ee=W;if(W=J[$].sampleAt(Ve(Se)),typeof W!=typeof ee)return!0}}ct[$]?ct[$].push(W):O[$]=W}ct.transform?.push(Ex(O)),Je.push(Se)};for(let Se=0;Se<fe.length;Se++){if(We(fe[Se],Se))return;if(Se<z.length){let R=z[Se];if(R===void 0){for(let T=fe[Se]+$e;T<fe[Se+1]-$e/2;T+=$e)if(xe.push("linear"),We(T,Se,!0))return}xe.push(R||"linear")}}return y=He,[le,we,Le,Z,Be,Je,ct,xe]},q=(J,ie)=>{let Q=[ie,r+"",s+""];for(let fe of r.concat(s)){let De=J[fe];if(De&&!Pr(De)){let{delay:Ce,velocity:le,times:we,keyframes:Le}=De.options;Q.push(De.plan,De.startTime,De.speed,Ce,le,we+"",Le.length,...Le)}else Q.push(n[fe])}let ae;if(Yl&&mL(Yl[0],Q))[,ae,y]=Yl;else{if(ae=B(J),!ae)return ae;Yl||Vt.postRender(()=>Yl=void 0),Yl=[Q,ae,y]}let He=[...ae];return He[6]={...ae[6]},He},k=(J,ie)=>{let Q=1/0,ae=[],He=[];for(let we of t){if(we.speed<0)return;Pr(we)||(He.push(we),Q=Math.min(Q,Ax(we)))}if(!(Q<1/0))return;let fe=Q-ie,De=Math.max(yw,fe/Rx);for(let we=ie;we<Q;we+=De)ae.push(we);ae.push(Q);for(let we of He){let{startTime:Le,speed:Z,resolvedDuration:Be,options:Ye}=we,{delay:ke,repeat:Ve,repeatType:it}=Ye;if(!Ve||it!=="loop")continue;let Ze=Le+ke/Z,z=Be/Z;for(let Ue=Ze+z*Math.ceil((ie-Ze)/z);Ue<Q;Ue+=z)Ue>ie&&ae.push(Ue,Ue+.01)}ae.sort(Mw);let Ce=(we,Le)=>{let Z=J[we];return Z&&!Pr(Z)?Z.sampleAt(Le):n[we]},le=D();for(let we of ae){let Le={};for(let Z of r)Le[Z]=Ce(Z,we);le.transform?.push(Ex(Le));for(let Z of s)le[Z].push(Ce(Z,we))}return[ie,fe,1,"normal",1,ae.map(we=>(we-ie)/fe),le]},G=J=>{b=!1,a.clear();for(let Ve of t)a.set(Ve,[Ve.at(J),Ve.speed,Pr(Ve)]);let ie=L(J);y=!1;let Q=q(ie,J);if(Q===void 0&&(Q=k(ie,J)),I(!1),Q===null)return A(),!0;if(!Q)return;let[ae,He,fe,De,Ce,le,we,Le]=Q,Z=0;if(fe===1&&Ce>0){let Ve=Object.values(we),it=Ue=>Ve.map($e=>$e[Ue])+"",Ze=0,z=le.length-1;for(;Ze<z&&it(Ze+1)===it(Ze);)Ze++;for(;z>Ze&&it(z-1)===it(z);)z--;if(Ze<z){let Ue=le[Ze],$e=le[z]-Ue;ae+=Ue*He/Ce,Z=(1-le[z])*He,He*=$e,le=le.slice(Ze,z+1).map(xe=>(xe-Ue)/$e);for(let xe in we)we[xe]=we[xe].slice(Ze,z+1);Le&&(Le=Le.slice(Ze,z));let Je=Math.floor((ae-Cx)/Cx)*Cx-J;if(Je>0)return t.forEach(xe=>xe.sync()),u(f=Je),!0}}let Be=null,Ye=!1;for(let Ve in we){let it=we[Ve];it.some(Ze=>Ze!==it[0])?(Be||(Be={}))[Ve]=it:Ye=!0}Ye&&A(),Be&&le.length>2&&(Be.offset=le,Le?.some(Ve=>Ve!=="linear")&&(Be.easing=Le)),p=ae-J,g=He*fe+Z;let ke=U(Be,{duration:He,iterations:fe,direction:De,endDelay:Z,easing:le.length>2?"linear":Le?.[0]||"linear",fill:"both"});return Ce!==1&&(ke.playbackRate=Ce),ke.startTime=bt.now()+p,fe<1/0&&(ke.onfinish=c),!0},N=J=>{a.clear();let ie=B(L(bt.now()),!0);if(I(!1),!ie)return ie===null?A():j(!0);let Q=ie[6];Q.offset=ie[5],Q.easing=ie[7];let ae=U(Q,{duration:1e3,fill:"both"});ae.timeline=J.timeline,J.onAttach?J.onAttach(ae):ae.play(),d=ae,ue.isScrolling=!0,kl(ue)},P=()=>t.size?!1:(w=!0,kl(ue),ww(e)===ue&&zl.delete(e),ue.isJS||I(),!0),re=()=>{let J=bt.now();if(ue.isJS||(ue.isFinishing=!0,t.forEach(fe=>{if(fe.state!=="running"||fe.scrollTimeline)return;let{speed:De}=fe;(De>0?Ax(fe)<=J+1:De<0&&fe.at(J)<=1)&&(fe.complete(),n[fe.name]=va(i,fe.name),a.has(fe)||(m=!0))}),ue.isFinishing=!1),_=!1,w||(t.forEach(fe=>Tx(fe)&&t.delete(fe)),P()))return;let ie=!1;for(let fe of t){let{scrollTimeline:De}=fe;if(!fe.canAccelerate||ie!==!1&&De!==ie)return j(!0);ie=De}if(!ie&&Yu(ue))return j(!0);ue.isJS&&(ue.isJS=!1,m=!0);let Q=m,ae=x,He=S&&h;if(m=x=S=!1,ie)return N(ie);if(b||(b=!!He),!He&&(Q||b||!Px.retime?.(t,a,h,f,p,g,u,J,ae))){if(ae){if(J-M<cL)return j();M=J}if(!G(J))return j(!0)}else if(f!==void 0&&!ae)return;ge(J),t.forEach(fe=>Pr(fe)&&fe.sync())},ge=J=>{if(v?.(),!h||!y)return;let ie=1/0,Q=0;for(let ae of t){if(Pr(ae)||ae.speed<=0)continue;let He=Ax(ae);He>J+1&&(ie=Math.min(ie,He)),Q=Math.max(Q,He)}ie<Q-1&&(v=lL(ie,J,()=>{let ae=_;Te(!1),S=!ae}))},Te=(J,ie)=>{w||(S=!1,m||(m=J),x||(x=!!ie),_||(_=!0,Fn.isProcessing?Vt.render(re,!1,!0):gL(re)))},j=J=>{if(!(ue.isJS||w))return t.forEach(ie=>{ie.isAccelerated()&&ie.sync(),J||(ie.canAccelerate=!1)}),ue.isJS=!0,a.clear(),I(),t.forEach(ie=>Tx(ie)||ie.parent.js?.start()),t.forEach(ie=>ie.scrollTimeline&&ie.observe()),!0},ue={tracks:t,isJS:!1,isFinishing:!1,schedule:Te,demote:j,scrollTime(J){let ie=!ue.isJS&&d?.effect?.getComputedTiming().progress;return typeof ie=="number"?ie*J.iterationDuration*1e3:void 0},release(J){Tx(J)&&t.delete(J),P()||Te(!0)},check(){if(!ue.isJS){for(let J in n)if(va(i,J)!==n[J]&&!E(J))return Te(!0,!0)}}};return zl.set(e,ue),ue}var Aw=(i,e,t,n,r,s,o,a,l)=>{let c,u=0,f;for(let d of i){f=d;let p=e.get(d);if(!p)return!1;let[g,m,_]=p,v=d.at(a),y=Pr(d);if(_){if(y&&(v===g||!t))continue;return!1}let S=(v-g)/m,b=y?0:d.speed/m;if(c===void 0)c=S,u=b;else if(Math.abs(S-c)>1||b!==u)return!1}if(n!==void 0){if(c===void 0||l&&u)return!1;if(o(),u<0)o(f.at(a)/-f.speed+16);else if(u){let d=(n-c)/u;if(d<1)return!1;o(d)}return!0}if(c===void 0||!t)return!0;let h=c-r;return h<0&&(l||r<=0)||h>=s?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-h)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-h/u):(t.startTime=null,t.currentTime=h),!0)};function Pw(i){for(let e of i.tracks)e.isDone&&(e.isDone=!1,i.numDone--,e.updateFinished())}function Ew(i,e,t){Pw(i),i.state==="finished"&&i.updateFinished(),i.currentTime=e;let{driver:n,playbackSpeed:r}=i;n?(i.startTime===null||i.holdTime!==null||!r?i.holdTime=e:i.startTime=n.now()-e/r,n.start(!1)):(i.startTime=0,i.state="paused",i.holdTime=e,i.tick(e)),po(i,(s,o)=>{is(s,o),s.currentTime=e,i.holdTime===null&&s.play()}),t&&Hl(i,!0)}var vL={get duration(){return this.numPending&&Xl(),Yi(this.calculatedDuration)},get iterationDuration(){this.numPending&&Xl();let i=0;for(let{calculatedDuration:e,options:t}of this.tracks)i=Math.max(i,e+(t.delay||0));return Yi(i)},play(){this.isStopped||(this.state==="finished"&&Pw(this),this.isCancelled=!1,sx(this),po(this,(i,e)=>{is(i,e),i.play()}),Hl(this,!1,!0))},pause(){ox(this),po(this,i=>Zu(this,i)),Hl(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),po(this,i=>i.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),Gl(this),Xp(this,"onCancel"),ax(this),this.isCancelling=!1,po(this,i=>{is(i),i.cancel()},!0),lx(this)},get time(){return this.isOffloaded&&this.tick(bt.now()),Yi(this.currentTime)},set time(i){Ew(this,fn(i),!0)},get speed(){return this.playbackSpeed},set speed(i){let e=this.playbackSpeed!==i&&this.driver;e&&this.updateTime(bt.now()),this.playbackSpeed=i,e&&Ew(this,this.currentTime),po(this,t=>t.playbackRate=i),Hl(this)},attachTimeline(i){return Wp.attach(this,i)},follow(i){this.unfollow||(this.unfollow=(this.driver?.stop(),i.observe(this)))}},yL={observe(){let i=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,i&&this.parent.follow(i)},get duration(){return this.isReady||Xl(),Yi(this.calculatedDuration)},get iterationDuration(){return this.duration+Yi(this.options.delay||0)},get time(){return this.parent.time},set time(i){this.parent.time=i},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(i){return this.parent.attachTimeline(i)}},Cw=(i,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let n in t)t[n].enumerable=!1;Object.defineProperties(i,t)},Rw,ya=()=>{Rw||(Rw=!0,Cw(Vl.prototype,vL),Cw(ju.prototype,yL),Px.retime=Aw)};function Ix(i,e){if(i)return typeof i=="function"?ql()?ca(i,e):"ease-out":oa(i)?Is(i):Array.isArray(i)?i.map(t=>Ix(t,e)||Ku.easeOut):Ku[i]}function Sa(i){return typeof i=="function"&&"applyToOptions"in i}var Iw=30,Dw=i=>!isNaN(parseFloat(i)),Lw={current:void 0},tm=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=bt.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Dw(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var n;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((n=this.events||(this.events={}))[e]||(n[e]=new Pl)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let r=(t=this.events||(this.events={})).change||(t.change=new Pl);this.changeSubscriber&&(r.add(this.changeSubscriber),this.changeSubscriber=void 0),r.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){Vt.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){t&&(this.updatedAt=bt.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=bt.now(),n=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Dw(e)),e!==n&&(this.dirty(),this.dependents))for(let r of this.dependents)r.dirty()}get(){Lw.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=bt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Iw)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Iw),{current:n,prevFrameValue:r}=this;return Ou(typeof n=="number"&&typeof r=="number"?n-r:parseFloat(n)-parseFloat(r),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let n=!1,r;r=e(()=>{n=!0,this.events?.animationComplete?.notify(),this.animation===r&&(this.animation=void 0),t?.()}),n||(this.animation=r),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Ti(i,e){return new tm(i,e)}var Dx=(i,e)=>e==="zIndex"?!1:!!(typeof i=="number"||Array.isArray(i)||typeof i=="string"&&(ji.test(i)||i==="0")&&!i.startsWith("url("));function SL(i){let e=i[0];if(i.length===1)return!0;for(let t=0;t<i.length;t++)if(i[t]!==e)return!0}function Nw(i,e,t,n){let r=i[0];if(r===null)return!1;if(e==="display"||e==="visibility")return!0;let s=i[i.length-1],o=Dx(r,e),a=Dx(s,e);return!o||!a?!1:SL(i)||(t==="spring"||Sa(t))&&n}var ML={type:"spring",stiffness:500,damping:25,restSpeed:10},bL=i=>({type:"spring",stiffness:550,damping:i===0?2*Math.sqrt(550):30,restSpeed:10}),wL={type:"keyframes",duration:.8},TL={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Ow=(i,{keyframes:e})=>e.length>2?wL:gi.has(i)?i.startsWith("scale")?bL(e[1]):ML:TL;function Fw(i,e){if(i?.inherit&&e){let{inherit:t,...n}=i;return{...e,...n}}return i}function Uw(i,e){let t=i?.[e]??i?.default??i;return t!==i?Fw(t,i):t}var AL=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function Bw(i){for(let e in i)if(!AL.has(e))return!0;return!1}function Lx(i){i.duration=0,i.type="keyframes"}function zw(i){i.autoplay??(i.autoplay=!0),i.delay??(i.delay=0),i.type??(i.type="keyframes"),i.repeat??(i.repeat=0),i.repeatDelay??(i.repeatDelay=0),i.repeatType??(i.repeatType="loop")}function EL(i,e){if(i===e)return!0;let t=0;for(let n in i){if(n!=="delay"&&n!=="times"&&!CL(i[n],e[n]))return!1;t++}for(let n in e)t--;return t===0}var CL=(i,e)=>i===e||Array.isArray(i)&&Array.isArray(e)&&i.length===e.length&&i.every((t,n)=>t===e[n]);function RL(i,e,t,n){let r={ease:"easeOut",...e,name:i,element:n,hasOnUpdate:!!e.onUpdate};r.onUpdate=r.onComplete=r.velocity=void 0,Bw(e)||Object.assign(r,Ow(i,{keyframes:t})),r.duration&&(r.duration=fn(r.duration)),r.repeatDelay&&(r.repeatDelay=fn(r.repeatDelay));let s=r.type===!1||r.duration===0&&!r.repeatDelay,o=!!(On.instantAnimations||On.skipAnimations||n?.shouldSkipAnimations||e.skipAnimations);return(s||o)&&Lx(r),r.allowFlatten=!e.type&&!e.ease,zw(r),{transition:e,base:r,isInstant:s,isSkipped:o,isLong:t.length>2,target:t[1]}}function PL(i){if(!("ease"in i)){let{ease:e}=i.base;i.ease=Es(e)?e:Cs(e)}return i.ease}function IL(i,e,t,n,r){let s=i.plans||(i.plans={}),o=s[e];return(!o||!EL(o.transition,t)||o.isLong!==n.length>2||o.target!==n[1]&&(o.target===0||n[1]===0)||o.base.element?.shouldSkipAnimations!==r?.shouldSkipAnimations)&&(o=s[e]=RL(e,t,n,r)),o}function kw(i,e){let{type:t,repeat:n=0,repeatType:r,pseudoElement:s}=i,{duration:o=300}=i;if(Sa(t))ql()&&({duration:o,ease:e}=t.applyToOptions({...i}));else if(t!==lr)return!1;let a=Ix(e==="anticipate"||e==="backInOut"||e==="circInOut"?Cs(e):e,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:n+1,direction:r==="reverse"?"alternate":"normal",pseudoElement:s},l?a:void 0]}function DL(i,e){let t=[...i];if(t[0]===null){let n=e.get();t[0]=n??t[t.length-1],n===void 0&&e.set(t[0])}return Kp(t),t}function LL(i,e){let{keyframes:t}=i,n=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,r=[i.stiffness,i.damping,i.mass,i.duration,i.bounce,i.visualDuration,i.restDelta,i.restSpeed]+"",s=r+n;if(!e[s]){let o=ua(i,n,ar);e[s]={ease:o.ease,duration:fn(o.duration),type:lr,curve:r}}Object.assign(i,e[s])}function NL(i,e,t,n,r){let{options:s}=i,o=(l,c)=>{let{name:u,type:f,velocity:h,delay:d}=s,p=Nw(l,u,f,h);if(p||((On.instantAnimations||!d)&&i.update(Dl(l,s,c)),l[0]=l[l.length-1],Lx(s),s.repeat=0),s.finalKeyframe=c,s.keyframes=l,r&&p&&LL(s,r),p&&!i.composition&&vw(s)){Lp(s,lr);let{plan:g}=i,m=s.type===lr?g.waapi??(g.waapi=kw(s,g.base.ease)):kw(s,g.base.ease);if(i.isStopped||e.isStopped)return;if(m)try{return e.pool(i,t.owner.current,m)}catch{}}i.init()},a=n&&(n.KeyframeResolver||Wl);if(a){let l=new a(s.keyframes,o,s.name,t,n);i.resolver=l,l.scheduleResolve()}else o(DL(s.keyframes,t))}var nm=(i,e,t,n,r={},s,o,a,l)=>c=>{let u=i||{},f=Uw(r,e)||{},h=Array.isArray(n)?n:[null,n],d=IL(u,e,f,h,o),{base:p}=d,g=d.isSkipped?0:-((r.elapsed||0)-fn(f.delay||r.delay||0));if(p.from!==void 0&&(h[0]=p.from),(d.isSkipped||d.isInstant&&!g)&&!l&&t.get()!==void 0){let E=Dl(h,f);if(E!==void 0){Vt.update(()=>{t.set(E),f.onUpdate?.(E),c(),f.onComplete?.()});return}}let m="velocity"in f?f.velocity:t.getVelocity(),_=s?.(e,t,a),v=u.animation||(u.animation=new Vl(p.driver)),y=v.options;p.autoplay===!1&&(y.autoplay=!1),y.startTime??(y.startTime=p.startTime);let S=l||p.isSync?void 0:o,b={...p,element:S,ease:_?p.ease:PL(d),keyframes:h,times:f.times,delay:g,velocity:m,motionValue:t},{type:w}=b,x=_&&(w==="spring"||w===ar)&&!m&&(u.springs||(u.springs={})),M=v.add(b,t,d,c);return M.composition=_,NL(M,v,t,S,x),i||v.start(),M};var OL=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function FL(i){let e=OL.exec(i);if(!e)return[,];let[,t,n,r]=e;return[`--${t??n}`,r]}function Nx(i,e,t=1){let[n,r]=FL(i);if(!n)return;let s=window.getComputedStyle(e).getPropertyValue(n);if(s){let o=s.trim();return Du(o)?parseFloat(o):o}return Nl(r)?Nx(r,e,t+1):r}var im=new Set(["width","height","top","left","right","bottom",...Zi]);var Ir=i=>!!(i&&i.getVelocity);var Vw={test:i=>i==="auto",parse:i=>i};var Gw=i=>e=>e.test(i);var UL=[Ap,ze,ho,Ar,_b,gb,Vw],Ox=i=>UL.find(Gw(i));function Hw(i){return typeof i=="number"?i===0:i!==null?i==="none"||i==="0"||Lu(i):!0}var BL=new Set(["auto","none","0"]);function Ww(i,e,t){let n=0,r;for(;n<i.length&&!r;){let s=i[n];typeof s=="string"&&!BL.has(s)&&G_(s)&&(r=i[n]),n++}if(r&&t)for(let s of e)i[s]!==r&&(i[s]=Zp(t,r))}var rm=class extends Wl{constructor(e,t,n,r,s){super(e,t,n,r,s,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:n}=this,r=e[0]??n?.get();if(!t?.current||r===void 0)return!1;for(let s=0;s<e.length;s++)if(Tp(s?e[s]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let f=e[u];if(typeof f=="string"&&(f=f.trim(),Nl(f))){let h=Nx(f,t.current);h!==void 0&&(e[u]=h),u===e.length-1&&(this.finalKeyframe=f)}}if(this.resolveNoneKeyframes(),!im.has(n)||e.length!==2)return;let[r,s]=e;if(typeof r=="number"&&typeof s=="number")return;let o=Ox(r),a=Ox(s),l=Tp(r),c=Tp(s);if(l!==c&&$p[n]){this.needsMeasurement=!0;return}if(o!==a)if(mx(o)&&mx(a))for(let u=0;u<e.length;u++){let f=e[u];typeof f=="string"&&(e[u]=parseFloat(f))}else $p[n]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let r=0;r<e.length;r++)(e[r]===null||Hw(e[r]))&&n.push(r);n.length&&Ww(e,n,t)}measure(){let{element:e,name:t}=this;return $p[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e?.current)return;n==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&this.motionValue?.jump(r,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let n=t.length-1,r=t[n];t[n]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}};function Fx(i,e){let t=i[i.length-1];for(let n=1;n<=e;n++){let r=ra(0,e,n);i.push(Cr(t,1,r))}}var Ux=[];function Bx(i){sm(i),Ux.unshift(i)}function sm(i){Ts(Ux,i)}function zx(i){return Ux.find(e=>e.test(i))}function om(i,e,t={},n,r){ya();let s=[],{velocity:o,path:a}=t,l=r||{},c=t.reduceMotion??n?.shouldReduceMotion;a?.animateValues&&n&&(e={...e},a.animateValues(i,e,t,0,s));let u=!1,f=n?.current instanceof HTMLElement;if(f)for(let d in e)u||(u=gi.has(d));for(let d in e){if(d==="transition"||d==="transitionEnd")continue;let p=e[d];if(p===void 0)continue;let g=i(d),m=g.get();if(m!==void 0&&!g.isAnimating()&&!Array.isArray(p)&&p===m&&!o){Vt.update(()=>g.set(p));continue}g.run(nm(l,d,g,p,c&&im.has(d)?{type:!1}:t,Tw,n,u)),g.animation&&s.push(g.animation),f&&!(gi.has(d)||go.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&tx(n.current,g)}r||l.animation?.start();let{transitionEnd:h}=e;if(h){let d=()=>Vt.update(()=>{for(let p in h)i(p).set(h[p])});s.length?Promise.all(s).then(d):d()}return s}function Xw(i,e,t,n,r){return om(s=>{let o=i.getValue(s);if(!o){let a=e[s],l=zL(a)??i.readValue(s,a);o=i.getValue(s,l)}return o},e,t,n,r)}var kx=(i,e,t,n,r,s)=>Xw(i.node(e),t,n,r,s);function zL(i){let e=Array.isArray(i)?i[0]:void 0;return e===null?void 0:e}var jl=new WeakMap;function am(i){return ia(i)&&"offsetHeight"in i&&!("ownerSVGElement"in i)}function Ju(i){return ia(i)&&"ownerSVGElement"in i}var _i={};function Vx(i){return _i.current?.add(i),i}var Qu=i=>_i.current?_i.current.bind(i):i;function eh(i,e,t){if(i==null)return[];if(i instanceof EventTarget)return[i];if(typeof i=="string"){let n=e?e.current:_i.current?.root||document,r=t?.[i]??n.querySelectorAll(i);return r?Array.from(r):[]}return Array.from(i).filter(n=>n!=null)}var qw=()=>({min:0,max:0}),Yw=()=>({x:qw(),y:qw()});var kL={},jw=new Map;function VL(i){let e=jw.get(i);if(!e){let t={nodes:[],flush:()=>{let{nodes:n}=t;t.nodes=[];for(let r=0;r<n.length;r++)n[r].flush();t.nodes.length&&i(t.flush)}};jw.set(i,e=t)}return e}var lm=class{constructor(e=Vt.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=VL(e)}set(e,t,n){this.unbind(e);let{latestValues:r,isSync:s,onChange:o}=this,a={render:n,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let l=t.get();l!==void 0&&(r[e]=l,n&&!this.isSilent&&this.schedule(n)),t.addChangeSubscriber(a.onChange=c=>{s&&Fn.isProcessing?n?.(c):(r[e]=c,o?.call(this,e),n&&this.schedule(n))})}else n&&this.schedule(n);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:n}=t;if(this.stop(t),n)if(n.shared)this.schedule(n);else{let{pending:r}=this;for(let s=0;s<this.numPending;s++)r[s]===n&&(r[s]=r[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:n}){t&&e.removeChangeSubscriber(t),n?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let n=t.get();n!==void 0&&(this.latestValues[e]=n)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let n=this.values.get(e);return!n&&t!==void 0&&(n=Ti(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,n)),n}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:n}=this;for(let r=0;r<n;r++)if(t[r]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let n=0;n<t;n++)e[n]()}queueAll(e){let{bindings:t,latestValues:n}=this;for(let r in t){let s=t[r]?.render;s&&n[r]!==void 0&&(!e||e(r))&&this.queue(s)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return Yw()}getProps(){return kL}};function Zl(i,{step:e,sync:t,nodes:n,...r}={}){let s=new WeakMap,o=c=>{let u=n?.get(c);return u?.bind===i?u:s.get(c)},a=c=>{let u=o(c);return u||(u=new lm(e,t),u.current=c,u.bind=i,u.read=r.read,(n&&!n.has(c)?n:s).set(c,u)),u};return Object.assign((c,u)=>{let f=a(c),h=[];for(let d in u)h.push(i(c,f,d,u[d]));return()=>{for(let d of h)d()}},r,{get:(c,u)=>o(c)?.getValue(u),flush:c=>o(c)?.flush(),state:o,node:a})}var um=(i,e,t)=>{let n=i.shared||(i.shared={});return n[e]||(n[e]=Object.assign(t(),{shared:!0}))},GL=/^(c[xy]|r[xy]?)$/,cm=(i,e)=>mo(i.latestValues[e],rs[e]||(GL.test(e)?ze:void 0)),HL={},WL=(i,e,t)=>{let n=um(e,"transform",()=>{let o=[],a=h=>e.values?.get(h)?.isAnimating(),l=e.scheduleRender?void 0:o,{style:c}=i,u=i.ownerSVGElement!==void 0&&i.tagName!=="svg",f=()=>{zl.get(i)?.check();let{latestValues:h}=e;if(h.transform)return;let{transformTemplate:d}=e.getProps(),p=em(h,d?{}:HL,d,l),g=p==="none"&&c.transform&&c.transform!=="none"&&o.some(a);c.transform=g?"translateX(0px)":p,g&&e.schedule?.(f),u&&(c.transformOrigin||(c.transformOrigin="50% 50%"),c.transformBox||(c.transformBox=h.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(f,{keys:o})}),{keys:r}=n,s=t?Zi.indexOf(t):-1;if(s>=0&&!r.includes(t)){let o=r.length;for(;o&&Zi.indexOf(r[o-1])>s;)o--;r.splice(o,0,t)}return n},Gx=(i,e,t)=>gi.has(t)?WL(i,e,t):t.startsWith("origin")?um(e,"origin",()=>()=>{i.style.transformOrigin=`${cm(e,"originX")??"50%"} ${cm(e,"originY")??"50%"} ${cm(e,"originZ")??0}`}):XL(i,e,t),XL=(i,e,t)=>{let n=go.has(t);return()=>{if(!n){let r=e.values?.get(t);r?.isAnimating()&&Op.mark?.(i,r)}la(i,t,cm(e,t))}},qL=(i,e,t,n)=>e.set(t,n,Gx(i,e,t)),Zw=i=>am(i)||Ju(i),hm=(i,e)=>{if(gi.has(e))return rw(i,e);let t=getComputedStyle(i),n=aa(e)?t.getPropertyValue(e):t[e];return typeof n=="string"&&n.trim()||0},Hx=Zl(qL,{nodes:jl});function th(i){return i.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var Kw=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function YL(i,e){if(!(e in i))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i),e)||Object.getOwnPropertyDescriptor(i,e);return t&&typeof t.set=="function"}var Wx=(i,{latestValues:e},t,n=t)=>{let r=YL(i,n);!r&&(n.startsWith("data")||n.startsWith("aria"))&&(n=th(n));let s=rs[t]||rs[n];return r?()=>{i[n]=mo(e[t],rs[t])}:()=>{let o=mo(e[t],s);o==null?i.removeAttribute(n):i.setAttribute(n,String(o))}};var jL=i=>gi.has(i)||i.startsWith("origin")||aa(i),ZL=(i,e,t)=>{let{latestValues:n}=e;return t.startsWith("path")&&!gi.has(t)?t==="pathOffset"?()=>{i.setAttribute("pathLength","1"),i.setAttribute("stroke-dashoffset",`${-n.pathOffset}`)}:um(e,"dash",()=>()=>{let{pathLength:r=1,pathSpacing:s}=n;i.setAttribute("pathLength","1"),i.setAttribute("stroke-dasharray",`${r} ${s??1-Number(r)}`)}):t.startsWith("attr")?Wx(i,e,t,Jw(t)):t==="d"?()=>{let r=n.d?.replace(/path\(|["')]/g,"");r===void 0?i.removeAttribute(t):i.setAttribute(t,r)}:(jL(t)||t in i.style&&!(t==="offset"&&i.tagName==="stop")?Gx:Wx)(i,e,t)},KL=(i,e,t,n)=>e.set(t,n,ZL(i,e,t)),$w=(i,e)=>gi.has(e)?rs[e]?.default||0:aa(e)||Kw.includes(e)?hm(i,e)||i.getAttribute(th(e))||0:(e=Jw(e),i.getAttribute(th(e))??i.getAttribute(e)??void 0),Xx=Zl(KL,{nodes:jl});function Jw(i){return i.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function Qw({top:i,left:e,right:t,bottom:n}){return{x:{min:e,max:t},y:{min:i,max:n}}}function eT(i,e){if(!e)return i;let t=e({x:i.left,y:i.top}),n=e({x:i.right,y:i.bottom});return{top:t.y,left:t.x,bottom:n.y,right:n.x}}function tT(i,e){return Qw(eT(i.getBoundingClientRect(),e))}var $L=()=>(Object.assign(Hx,{test:Zw,read:hm}),Object.assign(Xx,{test:Ju,read:$w}),[Hx,Xx]),JL=$L();function QL(){return tT(this.current)}function nT(i){let e=JL[Ju(i)?1:0],t=jl.get(i)||e.node(i);return t.KeyframeResolver||(t.KeyframeResolver=rm,t.measureViewportBox=QL,t.read||(t.read=e.read)),t}function qx(i,e,t,n=nT(i),r){return _i.current?.track(i),om(s=>n.getValue(s,null),e,t,n,r)}var Yx=Zl((i,e,t,n)=>e.set(t,n,(r=n.get())=>{i[t]=r}),{test:i=>ia(i),read:(i,e)=>{let t=i[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0});var nh=i=>typeof i=="number"?i:parseFloat(i);var ih=new Set,iT=({timestamp:i})=>{ih.forEach(e=>e.tick(i))},fm=class extends pa{constructor(e){super(),this.state="idle",this.startTime=0,this.currentTime=0,this.started=!1,this.hasNextTarget=!1,this.nextTarget=0,this.stop=()=>{this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=e,this.factory=e.type,this.generator=this.factory(e);let{driver:t}=e;t&&(this.driver=t(n=>this.tick(n))),this.startTime=this.now(),this.state="running",this.driver?this.driver.start():(ih.size||Vt.update(iT,!0),ih.add(this))}setTarget(e,t){this.nextTarget=e,this.nextVelocity=t,this.hasNextTarget=!0}retarget(e,t){let{options:n,generator:r}=this;n.keyframes=e,n.velocity=t,this.startTime=this.now(),this.currentTime=0,r.retarget?r.retarget(e,t):this.generator=this.factory(n)}tick(e){let{options:t,hasNextTarget:n}=this,{delay:r=0,onUpdate:s,onPlay:o}=t;this.started||(this.startTime=Np(this.startTime,e));let a=Math.round(e-this.startTime)-r,l=this.currentTime=Math.max(0,a),c=this.generator.next(l),u=a<0?t.keyframes[0]:c.value;if(n){this.hasNextTarget=!1;let{keyframes:f}=t;f[0]=u,f[1]=this.nextTarget,this.retarget(f,this.nextVelocity??this.getGeneratorVelocity())}(n||!this.started)&&(this.started=!0,o?.()),this.state==="running"&&(s?.(u),c.done&&a>=0&&!n&&!this.hasNextTarget&&this.state==="running"&&(this.notifyFinished(),this.teardown(),this.state="finished",t.onComplete?.()))}getGeneratorVelocity(){return QM(this.generator,this.currentTime,this.options.velocity)}now(){return this.driver?this.driver.now():bt.now()}teardown(){this.state="idle",this.driver?this.driver.stop():(ih.delete(this),ih.size||ts(iT))}};var dm=i=>i.pointerType==="mouse"?typeof i.button!="number"||i.button<=0:i.isPrimary!==!1;var rT={x:!1,y:!1};function Kl(){return rT.x||rT.y}function pm(i,e){let t=eh(i),n=new AbortController,r={passive:!0,...e,signal:n.signal},s=Vx(()=>n.abort());return[t,r,s]}function eN(i){return!(i.pointerType==="touch"||Kl())}function jx(i,e,t={}){e=Qu(e);let[n,r,s]=pm(i,t);return n.forEach(o=>{let a=!1,l=!1,c,u=()=>{o.removeEventListener("pointerleave",p)},f=m=>{c&&(c(m),c=void 0),u()},h=m=>{a=!1,window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h),l&&(l=!1,f(m))},d=()=>{a=!0,window.addEventListener("pointerup",h,r),window.addEventListener("pointercancel",h,r)},p=m=>{if(m.pointerType!=="touch"){if(a){l=!0;return}f(m)}},g=m=>{if(!eN(m))return;l=!1;let _=e(o,m);typeof _=="function"&&(c=_,o.addEventListener("pointerleave",p,r))};o.addEventListener("pointerenter",g,r),o.addEventListener("pointerdown",d,r)}),s}var Zx=(i,e)=>e?i===e?!0:Zx(i,e.parentElement):!1;var tN=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function sT(i){return tN.has(i.tagName)||i.isContentEditable===!0}var rh=new WeakSet;function oT(i){return e=>{e.key==="Enter"&&i(e)}}function Kx(i,e){i.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}var aT=(i,e)=>{let t=!1,n=oT(()=>{t||rh.has(i)||(t=!0,Kx(i,"down"))}),r=oT(()=>{t&&(t=!1,Kx(i,"up"))});i.addEventListener("keydown",n,e),i.addEventListener("keyup",r,e),i.addEventListener("blur",()=>{i.removeEventListener("keydown",n),i.removeEventListener("keyup",r),t&&Kx(i,"cancel")},{...e,once:!0})};function nN(i){return dm(i)&&!Kl()}var lT=new WeakSet,iN=100,rN=8,cT=(i,e,t)=>Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY)>t,uT=i=>i.preventDefault();function $x(i,e,t={}){e=Qu(e);let[n,r,s]=pm(i,t),o=new WeakMap,a=l=>{let c=l.currentTarget;if(!nN(l)||lT.has(l))return;t.stopPropagation&&lT.add(l);let{count:u=1,countTimeout:f=.3,hold:h=0,repeat:d}=t,p=bt.now(),g=fn(h),m=fn(f),_=o.get(c);_?.expire(cT(_.event,l,iN))?_=void 0:_&&(ts(_.expire),o.delete(c));let v=_?_.count+1:1,y=v>=u,S=y&&(h||d),b=!h,w=0,x;if(rh.add(c),_)x=_.handlers;else{let G=e(c,l);x=typeof G=="function"?{onComplete:G}:G||{}}y&&b&&x.onActive?.();let M=fn(d),E=g||M,A=p+E,I=!0,L=()=>{if(r.signal.aborted)return ts(L);let G=Math.min(1-(A-bt.now())/E,1);I&&G<1&&(G=0),I=!1,x.onHold?.(G),!(G<1)&&(b?x.onRepeat?.(++w):(b=!0,x.onActive?.()),d?(I=!0,A+=E=M):ts(L))},D={...r,capture:!0},U=(G,N)=>{if(dm(G))if(window.removeEventListener("pointerup",B,D),window.removeEventListener("pointercancel",q,D),window.removeEventListener("pointermove",k,D),c.removeEventListener("contextmenu",uT),ts(L),rh.delete(c),Kl()&&(N=!1),N&&!y){let P=bt.now(),re=ge=>{let Te=r.signal.aborted;if(Te||ge===!0||bt.now()-P>m)return ts(re),o.delete(c),Te||x.onComplete?.(G,{success:!1}),!0};o.set(c,{count:v,event:l,handlers:x,expire:re}),Vt.update(re,!0)}else x.onComplete?.(G,{success:N&&b})},B=G=>{U(G,c===window||c===document||t.useGlobalTarget||Zx(c,G.target))},q=G=>{U(G,!1)},k=G=>{dm(G)&&((d||!b)&&cT(l,G,rN)||u>1&&Kl())&&q(G)};window.addEventListener("pointerup",B,D),window.addEventListener("pointercancel",q,D),(S||u>1)&&window.addEventListener("pointermove",k,D),S&&(Vt.update(L,!0),c.addEventListener("contextmenu",uT,{...r,passive:!1}))};return n.forEach(l=>{(t.useGlobalTarget?window:l).addEventListener("pointerdown",a,r),am(l)&&(l.addEventListener("focus",()=>aT(l,r),r),!sT(l)&&!l.hasAttribute("tabindex")&&(l.tabIndex=0))}),s}function fT(i,e,t){let n=i.get(),r=null,s,o=typeof n=="string"?n.replace(/[\d.-]+(?:e[-+]?\d+)?/gi,""):void 0,a=u=>s(o?u+o:u),l=()=>i.events?.animationStart?.notify(),c=()=>{r&&(r.stop(),r=null),i.animation=void 0};if(i.attach((u,f)=>{s=f;let h=nh(u);if(r?.state==="running"){r.setTarget(h,t.velocity);return}let d=nh(i.get()),p=r?r.getGeneratorVelocity():i.getVelocity();if(c(),d===h)return;let g={keyframes:[d,h],velocity:p,restDelta:.001,restSpeed:.01,...t,onUpdate:a},m=r=new fm({...g,onPlay:l});i.animation=m,m.then(()=>{r===m&&(r=null,i.animation=void 0,i.events?.animationComplete?.notify())})},c),Ir(e)){let u=t.skipInitialAnimation===!0,f=g=>{u?(u=!1,i.jump(hT(g,o),!1)):i.set(hT(g,o))},h=e.on("change",f),d=e.get();nh(d)-nh(i.get())&&f(d);let p=i.on("destroy",h);return()=>{h(),p(),c()}}return c}function hT(i,e){return e?i+e:i}function _o(i,e){let t=Ti(Ir(i)?i.get():i);return dT(t,i,e),t}function dT(i,e,t){return fT(i,e,{...t,type:ar})}function sh(i,e,t){ya();let n=Ir(i)?i:Ti(i);return n.run(nm(void 0,"",n,e,t)),n.animation}function oh(i){return typeof i=="object"&&!Array.isArray(i)}function mm(i,e,t,n){return i==null?[]:typeof i=="string"&&oh(e)?eh(i,t,n):i instanceof NodeList?Array.from(i):Array.isArray(i)?i.filter(r=>r!=null):[i]}function pT(i,e,t){return i*(e+1)+t*e}function Jx(i,e){if(e.has(i))return e.get(i);let[,t,n]=i.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(n)):void 0}function mT(i,e,t,n){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,i+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):Jx(e,n)??i}function sN(i,e,t){for(let n=0;n<i.length;n++){let r=i[n];r.at>e&&r.at<t&&(Ts(i,r),n--)}}function _T(i,e,t,n,r,s){let o=gT.get(i);if(o===void 0){o=-1/0;for(let{at:a}of i)a>o&&(o=a)}o>r&&sN(i,r,s);for(let a=0;a<e.length;a++){let l=Cr(r,s,n[a]);l>o&&(o=l),i.push({value:e[a],at:l,easing:Uu(t,a)})}gT.set(i,o)}var gT=new WeakMap;function xT(i,e,t=0){let n=e+1+e*t;for(let r=0;r<i.length;r++)i[r]=i[r]/n}function vT(i,e){return i.at===e.at?i.value===null?1:e.value===null?-1:0:i.at-e.at}var oN="easeInOut",aN=20;function MT(i,{defaultTransition:e={},...t}={},n,r,s){let o=e.duration||.3,a=new Map,l=new Map,c={},u=new Map,f=0,h=0,d=0,p=(_,v)=>{let y=v,S=b=>typeof b=="number"?v+b:mT(h,b,f,u);for(let b=0;b<_.length;b++){let w=_[b];if(typeof w=="string"){u.set(w,h);continue}else if(!Array.isArray(w)){let L=w.at===void 0?h:S(w.at);"sequence"in w?(f=h=L,h=p(w.sequence,L),f=L,y=Math.max(y,h)):u.set(w.name,L);continue}let[x,M,E={}]=w;E.at!==void 0&&(h=S(E.at));let A=0,I=(L,D,U,B=0,q=0)=>{let k=lN(L),{delay:G=0,times:N=fa(k),type:P=e.type||"keyframes",repeat:re,repeatType:ge,repeatDelay:Te=0,...j}=D,{ease:ue=e.ease||"easeOut",duration:J}=D;U.mixer||(U.mixer=D.mixer);let ie=typeof G=="function"?G(B,q):G,Q=k.length,ae=Sa(P)?P:r?.[P||"keyframes"];if(Q<=2&&ae){let Ce=100;if(Q===2&&hN(k)){let Le=k[1]-k[0];Ce=Math.abs(Le)}let le={...e,...j};J!==void 0&&(le.duration=fn(J));let we=ua(le,Ce,ae);ue=we.ease,J=we.duration}J??(J=o);let He=h+ie;N.length===1&&N[0]===0&&(N[1]=1);let fe=N.length-k.length;if(fe>0&&Fx(N,fe),k.length===1&&k.unshift(null),re&&typeof process<"u",re&&re<aN){let Ce=J>0?Te/J:0;J=pT(J,re,Te);let le=[...k],we=[...N];ue=Array.isArray(ue)?[...ue]:[ue];let Le=[...ue],Z=ge==="reverse"||ge==="mirror",Be=le,Ye=Le;Z&&(Be=[...le].reverse(),ge==="reverse"&&(Ye=[...Le].reverse().map(ke=>typeof ke=="function"?sa(ke):ke)));for(let ke=0;ke<re;ke++){let Ve=Z&&ke%2===0,it=Ve?Be:le,Ze=Ve?Ye:Le,z=(ke+1)*(1+Ce);Ce>0&&(k.push(k[k.length-1]),N.push(z),ue.push("linear")),k.push(...it);for(let Ue=0;Ue<it.length;Ue++)N.push(we[Ue]+z),ue.push(Ue===0?"linear":Uu(Ze,Ue-1))}xT(N,re,Ce)}let De=He+J;_T(U,k,ue,N,He,De),A=Math.max(ie+J,A),d=Math.max(De,d)};if(Ir(x)){let L=yT(x,l);I(M,E,ST("default",L))}else{let L=mm(x,M,n,c),D=L.length;for(let U=0;U<D;U++){M=M,E=E;let B=L[U],q=yT(B,l);for(let k in M)I(M[k],cN(E,k),ST(k,q),U,D)}}f=h,h+=A,y=Math.max(y,h)}return y};p(i,0),s&&(s.duration=d,s.labels=u);let{type:g,...m}=e;return l.forEach((_,v)=>{for(let y in _){let S=_[y];S.sort(vT);let b=[],w=[],x=[];for(let E=0;E<S.length;E++){let{at:A,value:I,easing:L}=S[E];b.push(I),w.push(ra(0,d,A)),x.push(L||"easeOut")}w[0]!==0&&(w.unshift(0),b.unshift(b[0]),x.unshift(oN)),w[w.length-1]!==1&&(w.push(1),b.push(null)),a.has(v)||a.set(v,{keyframes:{},transition:{}});let M=a.get(v);M.keyframes[y]=b,M.transition[y]={...m,duration:d,ease:x,times:w,mixer:S.mixer||e.mixer,...t}}}),a}function yT(i,e){return!e.has(i)&&e.set(i,{}),e.get(i)}function ST(i,e){return e[i]||(e[i]=[]),e[i]}function lN(i){return Array.isArray(i)?i:[i]}function cN(i,e){return i&&i[e]?{...i,...i[e]}:{...i}}var uN=i=>typeof i=="number",hN=i=>i.every(uN);function fN(i,e){return Ir(i)||typeof i=="number"||typeof i=="string"&&!oh(e)}function gm(i,e,t,n,r){let s=[];if(fN(i,e))s.push(sh(i,oh(e)&&e.default||e,t&&(t.default||t)));else{if(i==null)return s;let o=mm(i,e,n),a=o.length,l=r||{};for(let c=0;c<a;c++){let u=o[c],f=typeof t?.delay=="function"?{...t,delay:t.delay(c,a)}:t;u instanceof Element?s.push(...qx(u,e,f,void 0,l)):s.push(...kx(zx(u)??Yx,u,e,f,void 0,l))}r||l.animation?.start()}return s}function bT(i,e,t,n){let r=[],s=i.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){let u=c[0],f=Ti(0);return f.on("change",u),c.length===1?[f,[0,1]]:c.length===2?[f,[0,1],c[1]]:[f,c[1],c[2]]}return c}),o=MT(s,e,t,{spring:ar},n),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:c,transition:u},f)=>{r.push(...gm(f,c,{...u,reduceMotion:a},void 0,l))}),l.animation?.start(),r}var wT=0;function $l({repeat:i=0,repeatDelay:e=0,repeatType:t="loop",delay:n=0},r,s,o){let a=r+e,l=o===void 0;if(l){let c=Math.max(0,s-n);o=a&&c>0?Math.min(i,Math.ceil(c/a-1e-9)-1):0,s=Math.min(c-o*a,r)}return t!=="loop"&&o%2&&(s=r-s),[o,l?s:n+o*a+s]}function dN(i,e){let t=[...i],n=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[n]={...t[n],at:e},t}var TT=(i,e)=>e===void 0?i:{name:i,at:e};function AT(i){i.pause(),i.time=0,i.stop()}var ah=class i{constructor(e=[],t={},n){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=_i.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},ya(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(r=>this.add(r)),n?(this.isDirty=!1,this.isWrapped=!0,this.group=new Rl(n),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof i&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+wT++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+wT++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(n=>{n.item===e&&(n.at=t)}),this.invalidate()}remove(e){return e instanceof i&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),n=this.iterationDuration,r=this.time,[s]=$l(this.options,n,r),o=$l(this.options,n,t,s)[1],a=Math.abs(this.speed);return this.speed=o<r?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return vx(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(AT(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,n=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(n=t.animations.length?t.time:0,AT(t)),this.isRebuilding=!1);let{defaultTransition:r,onComplete:s,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:u,...f}=this.options,h={};u?.reduceMotion!==void 0&&(h.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(h.skipAnimations=u.skipAnimations),Object.assign(h,f);let d=new Map,p={},g=_i.current;_i.current=this.motionScope;let m;try{m=bT(this.toSequence(d),{defaultTransition:r,...h},u,p)}finally{_i.current=g}let _=p.labels,v=h.duration??p.duration,y=p.duration?v/p.duration:1;if(_.forEach((A,I)=>_.set(I,A*y)),this.markers=[],d.forEach((A,I)=>{A.time=_.get(I),_.delete(I),v=Math.max(v,A.time),this.markers.push(A)}),this.markers.sort((A,I)=>A.time-I.time),this.labels=_,this.totalDuration=v,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let A=this.clock=Ti(0);A.on("change",I=>A===this.clock&&this.onClock(I)),m.unshift(this.clockAnimation=sh(A,[0,v],{...h,duration:v,ease:"linear"}))}let S=this.group=new Rl(m),{delay:b=0,repeat:w=0,repeatDelay:x=0}=this.options,[M,E]=$l(this.options,e,n);n>b&&(n=$l(this.options,v,Math.min(E,v),M)[1]),this.isDone&&n<b+(w+1)*(v+x)-x&&this.newFinished(),this.scrollTimeline?this.detachScroll=S.attachTimeline(this.scrollTimeline):(S.speed=this.playbackSpeed,this.isPaused&&S.pause(),n&&(S.time=n)),this.repeatIndex=this.currentRepeat(),this.prevTime=n||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:n,marker:r})=>r?(e.set(r.name,r),TT(r.name,n)):t instanceof i?{sequence:t.toSequence(e),at:n}:typeof t=="string"?TT(t,n):n===void 0?t:Array.isArray(t)?dN(t,n):{...t,at:n})}resolve(e){return this.flush(),typeof e=="number"?e:Jx(e,this.labels)??this.time}currentRepeat(){return $l(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:n,onRepeat:r,repeatType:s="loop"}=this.options;n?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(s==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(t,c))return;this.repeatIndex+=a,r?.(),t=s==="loop"?l?-1:1/0:c}this.cross(t,e)}cross(e,t){if(e===t)return;let n=t>e,r=o=>n?o>e&&o<=t:o<e&&o>=t;this.stopAt!==void 0&&r(this.stopAt)&&(t=this.stopAt);let s=n?this.markers:[...this.markers].reverse();for(let o of s)if(r(o.time)&&(o.callback?.(n?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=$l(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:n}=this.options,r=this.speed<0&&n||t,s=this.resolveFinished;r?.(),s()})}newFinished(){this.isDone=!1,this.finished=new Promise(n=>{this.resolveFinished=n});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&Ts(e.animations,this)})}};function pN(i){return Array.isArray(i)&&i.some(e=>Array.isArray(e)||e?.sequence)}function ET(i={}){let{scope:e,reduceMotion:t,skipAnimations:n}=i;function r(s,o,a){let l=_i.current?.transition,c={};t!==void 0&&(c.reduceMotion=t),n!==void 0&&(c.skipAnimations=n);let u;if(pN(s)){let f={...c,...o,scope:e};l&&(f.defaultTransition={...l,...f.defaultTransition}),f.reduceMotion=o?.reduceMotion??f.defaultTransition?.reduceMotion??t,u=new ah(s,f)}else{let{onComplete:f,...h}=a||{},d={...c,...l,...h},{onUpdate:p}=h,g=typeof s=="number"||typeof s=="string"&&(typeof o=="string"||Array.isArray(o))?[p||(()=>{}),Array.isArray(o)?o:[s,o],{...d,onUpdate:void 0}]:[s,o,d];u=new ah([g],{...c,onComplete:f,scope:e},gm(s,o,d,e))}return u}return r}var Jl=Object.assign(ET(),{addEffect:Bx,removeEffect:sm});br.registerPlugin(pt);var lh={renta:[20,42.5,27.6],medida:[42.5,65.5,57],venta:[65.5,79.5,75.2],parques:[79.5,99,97]},Qx=-.08,tv=1.5;function mN(i){let e=i.textContent.trim();return i.setAttribute("aria-label",e),i.textContent="",e.split(/\s+/).map((t,n,r)=>{let s=document.createElement("span");return s.className="pal",s.setAttribute("aria-hidden","true"),s.textContent=t,i.append(s),n<r.length-1&&i.append(" "),s})}var ev=i=>{for(let e of i)e.classList.toggle("llena",+br.getProperty(e,"--r")>tv-.01)};function CT(i,{alCambiar:e}={}){let t=N=>i.querySelector(N),n=N=>[...i.querySelectorAll(N)],r={T:0},s=t(".hist__inicio h1"),o=t(".hist__inicio p"),a=t(".hist__pildora"),l=t(".hist__escena"),c=new Map(n("[data-palabras]").map(N=>[N,mN(N)])),u=[...c.values()].flat(),f=br.timeline({defaults:{ease:"none"},onUpdate(){ev(u),e?.(r.T)},scrollTrigger:{trigger:i,start:"top top",end:()=>"+="+(i.offsetHeight-l.offsetHeight),scrub:.55}});pt.config({ignoreMobileResize:!0}),f.to(r,{T:Uo,duration:Uo},0);let h=(N,P,re=1.5)=>f.fromTo(c.get(N),{"--r":Qx,y:16},{"--r":tv,y:0,duration:re,stagger:{amount:.9},immediateRender:!0},P),d=(N,P,re=1.2)=>f.to(c.get(N),{"--r":Qx,y:-14,duration:re,stagger:{amount:.6}},P),p=(N,P,re=18)=>N&&f.fromTo(N,{autoAlpha:0,y:re},{autoAlpha:1,y:0,duration:1.2,ease:"power2.out",immediateRender:!0},P),g=(N,P,re=-14)=>N&&f.to(N,{autoAlpha:0,y:re,duration:.9,ease:"power1.in"},P),m=(N,P,re,ge=1)=>{let Te=t(`[data-velo=${N}]`);f.to(Te,{opacity:ge,duration:1.6},P),f.to(Te,{opacity:0,duration:1.4},re)};f.fromTo(c.get(s),{"--r":tv,y:0},{"--r":Qx,y:-14,duration:1.6,stagger:{amount:.6},immediateRender:!0},3),f.set(s,{visibility:"hidden"},5.3),f.fromTo(o,{autoAlpha:1,y:0},{autoAlpha:0,y:-14,duration:1.1,immediateRender:!0},2.6);let _=(N,P,re,ge)=>{let Te=t(`[data-cap=${N}]`),j=Te.querySelector("h2"),ue=[Te.querySelector(".hist__placa"),Te.querySelector("p"),Te.querySelector(".hist__etapas"),Te.querySelector(".hist__botones")].filter(Boolean);br.set(Te,{autoAlpha:0}),f.set(Te,{autoAlpha:1},P-.05),h(j,P),ue.forEach((J,ie)=>p(J,P+.2+ie*.35)),re&&(d(j,re),ue.forEach(J=>g(J,re)),f.set(Te,{autoAlpha:0},re+2.2)),ge&&m(ge,P-.8,re+.2)};_("renta",23.6,30,"izq"),_("medida",46.6,63.6,"izq"),_("venta",69,76.8,"der"),_("parques",87,0,null),f.to(t("[data-velo=arriba]"),{opacity:1,duration:3},85);let v=t("[data-nota]");f.fromTo(v,{autoAlpha:0,y:22},{autoAlpha:1,y:0,duration:.9},33.6),f.to(v,{autoAlpha:0,y:-16,duration:.9},38.4);let y=n(".hist__nav a");y.forEach(N=>{let[P,re]=lh[N.dataset.ir];f.fromTo(N.querySelector("i"),{"--p":0},{"--p":1,duration:re-P},P)});let S=n(".hist__etapas li"),b=[44,47.2,48.8,54.4,57.6,60.2,63.4],w=null,x=N=>{N!==w&&(w=N,br.to(a,{autoAlpha:N?1:0,y:N?0:24,duration:N?.7:.35,ease:"power2.out",overwrite:"auto"}))},M=N=>{w!==null&&x(N<1.4),y.forEach(P=>{let[re,ge]=lh[P.dataset.ir],Te=N>=re&&N<ge;P._v!==Te&&(P._v=Te,P.classList.toggle("activo",Te),Te?P.setAttribute("aria-current","true"):P.removeAttribute("aria-current"))}),S.forEach((P,re)=>{let ge=N>=b[re+1]?2:N>=b[re]?1:0;P._c!==ge&&(P._c=ge,P.className=ge===2?"hecha":ge?"ahora":"")})};f.eventCallback("onUpdate",()=>{ev(u),M(r.T),e?.(r.T)}),M(0);let E=N=>{let P=f.scrollTrigger;return P.start+(P.end-P.start)*N/Uo},A=null,I=()=>{A?.kill(),A=null},L=N=>{let P={y:scrollY},re=E(N),ge=Math.abs(re-P.y)/innerHeight;I(),A=br.to(P,{y:re,duration:Math.min(9,Math.max(1.2,ge*1.15)),ease:"power1.inOut",onUpdate:()=>scrollTo({top:P.y,behavior:"instant"})})};["wheel","touchstart","keydown"].forEach(N=>addEventListener(N,I,{passive:!0})),n("[data-ir]").forEach(N=>N.addEventListener("click",P=>{P.preventDefault(),L(lh[N.dataset.ir][2])})),n(".hist__btn, .hist__pildora").forEach(N=>{jx(N,()=>(Jl(N,{scale:1.045},{type:"spring",stiffness:420,damping:18}),()=>Jl(N,{scale:1},{type:"spring",stiffness:420,damping:22}))),$x(N,()=>(Jl(N,{scale:.96},{type:"spring",stiffness:700,damping:30}),()=>Jl(N,{scale:1},{type:"spring",stiffness:420,damping:18})))});let D=()=>{i.classList.add("lista"),br.set(a,{y:24}),br.delayedCall(1.5,()=>x(r.T<1.4))},U=Ti(0),B=Ti(0),q=_o(U,{stiffness:60,damping:18}),k=_o(B,{stiffness:60,damping:18}),G={x:0,y:0,px:0,py:0,dentro:0,boton:!1};return matchMedia("(hover: hover) and (pointer: fine)").matches&&(i.addEventListener("pointermove",N=>{G.x=N.clientX/innerWidth*2-1,G.y=1-N.clientY/innerHeight*2,G.dentro=1,G.px=N.clientX,G.py=N.clientY,G.boton=!!N.target.closest?.("a, button"),U.set(G.x),B.set(G.y)},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{G.dentro=0,U.set(0),B.set(0)})),{est:r,tl:f,ir:L,presentar:D,quitar(){f.scrollTrigger?.kill(),f.kill(),i.querySelectorAll("[style]").forEach(N=>N.removeAttribute("style"))},punto:G,suave:()=>[q.get(),k.get()],fijar(N){f.scrollTrigger.disable(!1),f.progress(N/Uo),ev(u),M(N),br.set(a,{autoAlpha:N<1.4?1:0,y:0})}}}var _m=(i,e)=>i==="D"?Zt+e:-Zt-e,gN=93,_N=[{t:"Acceso controlado",p:[0,9.6,sn],de:93.5},{t:"Patios y andenes",p:[_m("I",yr[5]),.6,Bi(1)+11],de:94.4,min:560},{t:"Vialidad interna",p:[0,.6,-86],de:95.2,min:860},{t:"Oficinas",p:[_m("D",5),9.5,Bi(1)+1],de:96,min:860}],nv={D1:["Nave en renta","renta"],I1:["Nave en venta","venta"],I0:["Nave a la medida","medida"],D0:["Nave en renta","renta"],D2:["Nave a la medida","medida"],I2:["Nave en venta","venta"]};function RT(i,e,t){let n=i.querySelector(".hist__escena"),r=new Y,s=new Y,o=new Y,a=(y,S="")=>{let b=document.createElement("div");return b.className="hist__pin "+S,b.textContent=y,b.setAttribute("aria-hidden","true"),n.append(b),b},l=_N.map(y=>({...y,e:a(y.t),k:0,v:0})),c=Object.keys(nv).map(y=>{let S=Bi(+y[1]),b=_m(y[0],0),w=_m(y[0],Fi);return{k:y,x0:Math.min(b,w),x1:Math.max(b,w),z0:S-Ui,z1:S,y:0,v:0,g:e.naves[y]}}),u=a("","hist__pin--nave"),f=_o(0,{stiffness:380,damping:30}),h=_o(0,{stiffness:380,damping:30}),d=_o(0,{stiffness:420,damping:24}),p=null,g=!1,m=0;function _(y){let S=t.punto;if(!S.dentro)return null;o.set(S.x,S.y,.5).unproject(y).sub(y.position).normalize(),s.copy(y.position);let b=null,w=1e9;for(let x of c){let M=0,E=1e9;for(let[A,I,L,D]of[[s.x,o.x,x.x0,x.x1],[s.y,o.y,0,$0],[s.z,o.z,x.z0,x.z1]]){let U=(L-A)/I,B=(D-A)/I;M=Math.max(M,Math.min(U,B)),E=Math.min(E,Math.max(U,B))}M<E&&M<w&&(w=M,b=x)}return b}n.addEventListener("click",y=>{p&&g&&!y.target.closest("a, button")&&t.ir(lh[nv[p.k][1]][2])});function v(y,S,b,w,x,M){g=y>gN;let E=g&&!t.punto.boton?_(b):null;E!==p&&(E&&(u.textContent=nv[E.k][0],m=u.offsetWidth,p||(f.jump(t.punto.px),h.jump(t.punto.py))),p=E,d.set(E?1:0),n.style.cursor=E?"pointer":""),E&&(f.set(t.punto.px),h.set(t.punto.py));let A=d.get();(A>.005||u._v)&&(u._v=A>.005,u.style.opacity=Xt(A*1.4),u.style.transform=`translate3d(${(f.get()-m/2).toFixed(1)}px, ${(h.get()-58+(1-A)*14).toFixed(1)}px, 0) scale(${(.75+.25*A).toFixed(3)})`);for(let I of c){let L=I===p?4.4:0;if(!I.y&&!I.v&&!L)continue;let D=Math.max(1,Math.ceil(M/.008)),U=M/D;for(let B=0;B<D;B++)I.v+=((L-I.y)*150-I.v*17)*U,I.y+=I.v*U;!L&&Math.abs(I.y)<.004&&Math.abs(I.v)<.01&&(I.y=I.v=0),y<80&&(I.y=I.v=0),I.g.position.y=I.y}for(let I of l){let L=y>I.de?1:0,D=Math.min(M,.03);if(I.v+=((L-I.k)*170-I.v*19)*D,I.k+=I.v*D,I.k<.01&&!L){I.on&&(I.on=!1,I.e.style.opacity=0);continue}I.on=!0,r.set(...I.p).project(b);let U=I.w||(I.w=I.e.offsetWidth),B=(r.x*.5+.5)*w,q=(.5-r.y*.5)*x,k=B<U/2+8||B>w-U/2-8||w<(I.min||0);I.e.style.opacity=k?0:Xt(I.k*1.6),I.e.style.transform=`translate3d(${(B-U/2).toFixed(1)}px, ${(q-46+(1-I.k)*16).toFixed(1)}px, 0) scale(${(.7+.3*I.k).toFixed(3)})`}}return{mover:v,get sobre(){return p?.k},cajas:c,fijar(y){for(let S of l)S.k=y>S.de?1:0,S.v=0}}}var Lr=document.querySelector(".hist"),Ai=Lr.querySelector(".hist__lienzo"),xN=Lr.dataset.base||"",ch=new URLSearchParams(location.search),vN=matchMedia("(prefers-reduced-motion: reduce)").matches&&!ch.has("fijo"),Ql=matchMedia("(max-width: 860px), (pointer: coarse)").matches,iv=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};(vN||!iv())&&Lr.classList.add("hist--simple");iv()||Lr.classList.add("hist--sin3d");var Dr=null;function yN(i){if(ch.get("sombra")==="mano")return!1;let e=new gr(4,4,Li);e.compareFunction=Hc,e.minFilter=e.magFilter=nn;let t=new Pn(4,4,{depthTexture:e}),n=new Pn(1,1),r=new Uint8Array(4),s=i.getContext(),o=new Ha,a=new Rt(new fs(2,2),new Wt({uniforms:{s:{value:e}},depthTest:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2DShadow s; void main(){ gl_FragColor = vec4(texture(s, vec3(0.5, 0.5, 0.3)), texture(s, vec3(0.5, 0.5, 0.8)), textureLod(s, vec3(0.5, 0.5, 0.3), 0.0), 1.0); }"}));return a.frustumCulled=!1,o.add(a),i.setRenderTarget(t),s.clearDepth(.5),i.clear(),s.clearDepth(1),i.setRenderTarget(n),i.render(o,new Gn),i.readRenderTargetPixels(n,0,0,1,1,r),i.setRenderTarget(null),t.dispose(),n.dispose(),e.dispose(),a.geometry.dispose(),a.material.dispose(),r[0]>200&&r[1]<60&&r[2]>200}async function SN(){let i=Lr.classList.contains("hist--simple");if(Dr=i?null:CT(Lr),!iv())return;await new Promise(le=>setTimeout(le,0));let{atlas:e,mascara:t}=await g1(xN);lt.uAtlas.value=e,lt.uMascara.value=t;let n=new yd({canvas:Ai,antialias:!0,powerPreference:"high-performance"});n.setClearColor(16777215,1),n.shadowMap.enabled=!0;let r=yN(n);n.shadowMap.type=r?Ro:n0,n.info.autoReset=!1;let s=Ql?2048:4096,o=new Ha,a=new Gn(36,1,.3,1200),l=new Lc(16777215,1);l.castShadow=!0,l.shadow.mapSize.set(s,s),l.shadow.bias=-6e-4,l.shadow.normalBias=.06,l.shadow.radius=Ql?1.6:2.2,o.add(l,l.target);let c=performance.now(),u=Z1(o,{fino:!Ql}),f=J1(u),h=i?null:RT(Lr,u,Dr),d=performance.now()-c,p=new Pn(8,8,{type:Ni,samples:0});lt.uReflejo.value=p.texture,lt.uReflejoF.value=1;let g=0,m=0,_=Math.min(devicePixelRatio||1,2),v=ch.has("fijo"),y=i?{sy:.02}:null,S=i?97:+(ch.get("T")||0),b=0,w=2560*1600,x=()=>{g=Ai.clientWidth,m=Ai.clientHeight;let le=Math.min(_,Math.sqrt(w/(g*m)));n.setPixelRatio(le),n.setSize(g,m,!1);let we=Ai.width,Le=Ai.height;lt.uRes.value.set(we,Le),p.setSize(we>>1,Le>>1),a.aspect=g/m,b=1-un(.72,1.3,a.aspect),lt.uPix.value=le,lt.uReticula.value.z=24*le};x(),new ResizeObserver(()=>{(Ai.clientWidth!==g||Ai.clientHeight!==m)&&(x(),i&&Te(2e3))}).observe(Ai);let M=a.clone(),E=new Y,A=new Y,I=new Y,L=new Y,D=new Et;function U(){M.position.set(a.position.x,-a.position.y,a.position.z),a.matrixWorld.extractBasis(A,I,L),A.y*=-1,I.set(-I.x,I.y,-I.z),L.y*=-1,D.makeBasis(A,I,L),M.quaternion.setFromRotationMatrix(D),M.updateMatrixWorld(),M.projectionMatrix.copy(a.projectionMatrix),M.projectionMatrix.elements[9]*=-1,M.projectionMatrixInverse.copy(M.projectionMatrix).invert();let le=lt.uReticula.value.w;lt.uReticula.value.w=0,lt.uEspejo.value=1;let we=u.tapa.visible;u.suelo.visible=u.puntos.visible=u.tapa.visible=u.lejanos.visible=!1,n.shadowMap.autoUpdate=!1,n.setRenderTarget(p),n.clear(),n.render(o,M),n.setRenderTarget(null),lt.uReticula.value.w=le,lt.uEspejo.value=0,u.suelo.visible=u.puntos.visible=!0,u.tapa.visible=we,n.shadowMap.autoUpdate=!0}let B={x:0,y:0,f:0,lx:0,ly:0,lf:0},q=new Y,k=new Y,G=new Y;function N(le,we){if(!Dr||v)return;let[Le,Z]=Dr.suave(),Be=Math.hypot(le.px-le.tx,le.py-le.ty,le.pz-le.tz);a.matrixWorld.extractBasis(k,G,L),a.position.addScaledVector(k,Le*Be*.011).addScaledVector(G,Z*Be*.007),a.position.y=Math.max(a.position.y,.6),a.lookAt(le.tx,le.ty,le.tz),a.updateMatrixWorld();let Ye=Dr.punto;q.set(Ye.x,Ye.y,.5).unproject(a).sub(a.position).normalize();let ke=1-Math.exp(-we*9),Ve=0,it=0;if(Ye.dentro&&q.y<-.03){let Ze=-a.position.y/q.y,z=a.position.x+q.x*Ze,Ue=a.position.z+q.z*Ze;Ze<170&&(B.f<.02&&(B.x=z,B.y=Ue),B.x+=(z-B.x)*ke,B.y+=(Ue-B.y)*ke,Ve=1)}if(B.f+=(Ve-B.f)*ke,lt.uPuntero.value.set(B.x,B.y,B.f,2.3+a.position.y*.045),Ye.dentro&&u.letras.malla.visible&&q.z<-.1){let Ze=(dg-.4-a.position.z)/q.z,z=a.position.x+q.x*Ze,Ue=a.position.y+q.y*Ze;Ze>0&&Ue>0&&Ue<8&&Math.abs(z)<16&&(B.lf<.02&&(B.lx=z,B.ly=Ue),B.lx+=(z-B.lx)*ke,B.ly+=(Ue-B.ly)*ke,it=1)}B.lf+=(it-B.lf)*ke,u.letras.u.uRaton.value.set(B.lx,B.ly,B.lf,0)}let P=performance.now(),re=0,ge=v||i?1:0;function Te(le,we=null){let Le=we??(Dr&&!v?Dr.est.T:S),Z=le/1e3,Be=Xt(Z-re,0,.1);re=Z;let{c:Ye,a:ke}=f.aplicar(Le,Z,b);y&&(Object.assign(Ye,y),Object.assign(ke,y),y.b0&&lt.uBruma.value.set(ke.b0,ke.b1,0,0),y.fw&&(lt.uFoco.value.set(ke.fx,ke.fz,ke.fw,ke.fl),lt.uFocoF.value.set(ke.ff,ke.fs))),ge<1&&we===null&&(ge=Xt((le-P-150)/2300)),u.letras.u.uForma.value=ge,b&&m<720&&(Ye.sy+=.045*b),a.position.set(Ye.px,Ye.py,Ye.pz),a.lookAt(Ye.tx,Ye.ty,Ye.tz),a.fov=Ye.fov,Ye.sx||Ye.sy?a.setViewOffset(g,m,-Ye.sx*g,-Ye.sy*m,g,m):a.clearViewOffset(),a.updateProjectionMatrix(),a.updateMatrixWorld(),N(Ye,Be),a.getWorldDirection(E);let Ve=Math.hypot(E.x,E.z)||1,it=lt.uReticula.value;it.x=Math.round(-Math.atan2(E.x,-E.z)*Ai.height*.9)+Ai.width/2,it.y=Math.round(-E.y*Ai.height*.9)+Ai.height/2;let Ze=Sr(Ql?50:76,Math.hypot(Ye.tx-Ye.px,Ye.tz-Ye.pz),lt.uAltura.value);u.puntos.userData.centro.set(a.position.x+E.x/Ve*Ze,a.position.z+E.z/Ve*Ze),u.lejanos.visible=lt.uAltura.value>.56;let z=ke.os,Ue=2*z/s;l.target.position.set(Math.round(ke.ox/Ue)*Ue,0,Math.round(ke.oz/Ue)*Ue),l.position.copy(l.target.position).addScaledVector(lt.uSol.value,z*2.1);let $e=l.shadow.camera;$e.right!==z&&($e.left=$e.bottom=-z,$e.right=$e.top=z,$e.near=5,$e.far=z*4.2,$e.updateProjectionMatrix()),n.info.reset(),Ql?lt.uReflejoF.value=0:lt.uReflejoF.value>.01&&U(),n.render(o,a),h?.mover(Le,Z,a,g,m,Be)}let j=14,ue=-90,J=0,ie=!0,Q=0,ae=!0,He=Ql?1.2:.9,fe=_,De=le=>le>30&&le<37,Ce=le=>{if(!ie){J=0;return}if(J){let we=le-J;if(we<120&&++ue>0&&(j+=(we-j)*.05,ae&&ue>60&&j>21.5)){if(_>He)Q||(Q=j),_=Math.max(He,_*.86);else if(ae=!1,De(j)&&De(Q))_=fe;else return J=le,void Te(le);ue=-30,j=15,x()}}J=le,Te(le)};Ai.addEventListener("webglcontextlost",le=>le.preventDefault()),Ai.addEventListener("webglcontextrestored",()=>{x()}),new IntersectionObserver(([le])=>{ie=le.isIntersecting},{rootMargin:"80px"}).observe(Lr.querySelector(".hist__escena")),window.__hist={U:lt,mundo:u,guion:f,r:n,cam:a,ui:Dr,FIN:Uo,etiquetas:h,dibujar:Te,ir(le,we=2e3,Le=null){return v=!0,ge=1,S=le,y=Le,n.setAnimationLoop(null),Lr.classList.add("lista","fija"),Dr?.fijar(le),h?.fijar(le),Te(we-16),Te(we),n.info.render.triangles},info:()=>({tri:n.info.render.triangles,llamadas:n.info.render.calls,mundo:Math.round(d),dpr:+_.toFixed(2),sombra:r?"equipo":"mano",ms:+j.toFixed(1),W:g,H:m}),listo:!1};for(let le of[36,50,62,73,16,97,0])Te(0,le);P=performance.now(),re=0,window.__hist.listo=!0,v||i?v?window.__hist.ir(S,+ch.get("fijo")||2e3):(Te(2e3),Lr.classList.add("lista")):(Dr.presentar(),n.setAnimationLoop(Ce))}SN().catch(i=>{console.error(i),window.__error=String(i.stack||i),Dr?.quitar(),Lr.classList.add("hist--simple","hist--sin3d")});
